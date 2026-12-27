"""Exercise the generated converter in Chromium using a synthetic OOXML deck.

No service, external URL, or user file is required.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
from pathlib import Path
from threading import Thread
from zipfile import ZIP_DEFLATED, ZipFile

import pytest

pw = pytest.importorskip("playwright.sync_api")
ROOT = Path(__file__).resolve().parents[2]


@pytest.fixture(scope="module")
def browser():
    with pw.sync_playwright() as p:
        b = p.chromium.launch()
        yield b
        b.close()


@pytest.fixture(scope="module")
def url():
    server = ThreadingHTTPServer(
        ("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT))
    )
    worker = Thread(target=server.serve_forever, daemon=True)
    worker.start()
    yield f"http://127.0.0.1:{server.server_port}/assets/converter.html"
    server.shutdown()
    server.server_close()
    worker.join()


@pytest.fixture
def page(browser, url):
    context = browser.new_context(reduced_motion="reduce")
    page = context.new_page()
    errors = []
    external = []
    page.on("pageerror", lambda error: errors.append(str(error)))

    def route(request_route):
        if request_route.request.url.startswith(url.rsplit("/", 1)[0] + "/"):
            request_route.continue_()
        else:
            external.append(request_route.request.url)
            request_route.abort()

    page.route("**/*", route)
    page.goto(url)
    page.wait_for_function("window.__lab !== undefined")
    yield page
    assert errors == [], errors
    assert external == [], external
    context.close()


def test_sample_and_code_modes(page):
    pw.expect(page.locator("#name")).to_have_text("Bring in a PowerPoint slide")
    page.locator("#p-sample").click()
    pw.expect(page.locator("#p-file-name")).to_have_text("Sample slide")
    pw.expect(page.locator("#stage")).to_be_visible()
    page.locator("#t-dax").click()
    assert page.locator("#code").inner_text().startswith("HTML - ")
    page.locator("#t-css").click()
    assert "<style>" in page.locator("#code").inner_text()
    assert "Friday carried the week" in page.locator("#stage").inner_text()
    page.locator("#p-mode").select_option("morph")
    pw.expect(page.locator("#p-dur")).to_be_visible()
    pw.expect(page.locator("#p-steps")).to_be_hidden()
    page.locator("#p-slide").select_option("1")
    pw.expect(page.locator("#p-mode")).to_have_value("play")


def synthetic_deck():
    stream = BytesIO()
    with ZipFile(stream, "w", compression=ZIP_DEFLATED) as z:
        z.writestr("ppt/presentation.xml", """<p:presentation
          xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"
          xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
          <p:sldIdLst><p:sldId id="256" r:id="rId1"/></p:sldIdLst>
          <p:sldSz cx="12192000" cy="6858000"/></p:presentation>""")
        z.writestr("ppt/_rels/presentation.xml.rels", """<Relationships
          xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
          <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide"
          Target="slides/slide1.xml"/></Relationships>""")
        z.writestr("ppt/slides/slide1.xml", """<p:sld
          xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"
          xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
          <p:cSld><p:spTree><p:sp><p:nvSpPr><p:cNvPr id="2" name="Fixture title"/>
          <p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="10000" y="10000"/>
          <a:ext cx="8000000" cy="900000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/>
          </a:prstGeom></p:spPr><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r>
          <a:rPr sz="2400"/><a:t>Local fixture only</a:t></a:r></a:p></p:txBody></p:sp>
          </p:spTree></p:cSld></p:sld>""")
    return stream.getvalue()


def test_local_pptx_and_invalid_file(page):
    page.locator("#p-file").set_input_files({
        "name": "fixture.pptx", "mimeType": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        "buffer": synthetic_deck(),
    })
    pw.expect(page.locator("#p-file-name")).to_have_text("fixture.pptx")
    assert "Local fixture only" in page.locator("#stage").inner_text()
    assert page.locator("#p-slide option").count() == 1
    pw.expect(page.locator("#p-mode option[value=morph]")).to_be_disabled()
    page.locator("#p-file").set_input_files({
        "name": "invalid.pptx", "mimeType": "application/octet-stream",
        "buffer": b"not a zip!",
    })
    pw.expect(page.locator("#p-note")).to_contain_text("not a .pptx")
    pw.expect(page.locator("#p-file-name")).to_have_text("fixture.pptx")
