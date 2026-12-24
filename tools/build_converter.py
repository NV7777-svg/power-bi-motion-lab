"""Makes assets/converter.html from reference/motion_lab.html.

Only the converter is left visible, and it opens straight away. The file reading stays in the
browser, so a visitor's .pptx is never sent to the Streamlit server.
Run: python tools/build_converter.py
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).parents[1]
CSS = """<style id="embed">
:root{--side:0px}html,body{background:#0F1D3D}body{overflow-x:hidden}
.u-side,.u-bar,.u-shade,#library,#guide,#more,#pal{display:none!important}
.u-main{margin-left:0;min-height:0}.u-wrap{max-width:none;padding-inline:0}
.u-crumb{position:static;background:none}.u-crumb p{visibility:hidden}.u-info{position:static}
.u-bench{padding-bottom:8px}
</style></head>
<body>
<header class="u-bar">"""


MOVE = "cubic-bezier(.5,0,.1,1)"


def _curve(name, kind):
    """The shared curve, read from the pattern data so the two can't drift apart."""
    css = "".join(p["css"] for p in json.loads((ROOT / "data/patterns.json").read_text(encoding="utf-8"))["patterns"])
    found = set(re.findall(rf"var\(--{name},{kind}\([^)]*\)\)", css))
    assert len(found) == 1 and MOVE in css, found
    return found.pop()


def swap(text, old, new):
    assert text.count(old) == 1, f"expected exactly one match: {old[:60]!r}"
    return text.replace(old, new)


def build(html):
    html = swap(html, '</style></head>\n<body>\n<header class="u-bar">', "</style>\n" + CSS)
    html = swap(html, "location.hash.slice(1)||'library',p=byId", "'convert',p=byId")
    # Drop the 59 library patterns (the app has them in data/patterns.json) and what depends on them.
    a, b = html.index("/* ---- from PowerPoint ---- */"), html.index("];\nconst G=[")
    html = html[:a] + html[b:]
    a = html.index("$('carry').innerHTML=")
    html = html[:a] + html[html.index("$('p-file').onchange", a):]
    a, b = html.index('<main id="guide" hidden>'), html.index("</main>", html.index('<main id="guide" hidden>'))
    html = html[:a] + '<main id="guide" hidden><pre id="tokens"></pre><button id="copy-t"></button>' + html[b:]
    # The library hero and page transitions are gone, so nothing may call them.
    html = swap(html, "hero();route();if(!sys.matches&&!$('library').hidden)setTimeout(()=>replay($('show')),250);", "route();")
    html = swap(html, "thumbs($('more'));hero()}", "thumbs($('more'))}")
    html = swap(html, "if(!document.startViewTransition||sys.matches)return run();", "return run();")
    # The frame has no sidebar of its own, so it can keep two columns down to a narrower width.
    html = swap(html, "@media(max-width:1180px)", "@media(max-width:932px)")
    html = re.sub(r'<meta name="[\w-]+:search"[^>]*>\n', "", html)
    # Collection texts are unused here. Keep them in step with data/patterns.json.
    html = re.sub(r"(\['g0',)'[^']*','[^']*'", r"\1'Used in a live report',''", html)
    html = html.replace("Collections", "Requests")
    html = re.sub(r"Numbers and \w+", "Numbers and levels", html)
    html = re.sub(r"One figure or one \w+,", "One figure or one level,", html)
    html = re.sub(r"/\* fewer, \w+ \*/", "/* fewer, done */", html)
    html = swap(html, "Use the report's easing", "Use the Motion Lab easing")
    # The same curves as the patterns.
    html = re.sub(r"EASE='[^']*'", f"EASE='{_curve('m-ease', 'cubic-bezier')}'", html, count=1)
    html = re.sub(r"SPR='[^']*'", f"SPR='{_curve('m-spring', 'linear')}'", html, count=1)
    html = re.sub(r"\bIO='[^']*'", f"IO='{MOVE}'", html, count=1)
    html = re.sub(r"(cur\.g===0\?)'[^']*'", r"\1''", html)
    return html


if __name__ == "__main__":
    out = build((ROOT / "reference/motion_lab.html").read_text(encoding="utf-8"))
    (ROOT / "assets/converter.html").write_text(out, encoding="utf-8")
    print("assets/converter.html", len(out))
