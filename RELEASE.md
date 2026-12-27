# Motion Lab v1.0.0 — reproducible converter source

- 59 existing patterns and 34 DAX templates; no design or output changes.
- Checked-in converter source recovered from the already-public generated HTML.
- Deterministic build and stale-asset check.
- Converter regression checks: sample slide, DAX/HTML output modes, Morph mode,
  client-side synthetic PPTX parsing and invalid-file handling.

This is a source version record, not a claim of a new compatibility certification.
The browser checks exercise the converter; native Power BI Desktop, Service,
Mobile and export rendering are separate environments. The HTML Content Secure
renderer can strip scripts. PPTX conversion is a supported-subset approximation,
not a full PowerPoint rendering engine. Existing pattern licensing is unchanged.

## Verify

```sh
python tools/build_converter.py --check
python -m pytest -q
python -m pip install playwright
python -m playwright install chromium
python -m pytest -q tests/browser
```
