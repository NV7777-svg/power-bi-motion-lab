# Motion Lab

![Three patterns playing on the Motion Lab timeline](docs/player.gif)

A live library of 59 animation patterns for Power BI.
Hover to preview one, open it to slow it down or scrub it on a timeline, then copy a DAX measure that plays it in the HTML Content visual.
A converter turns an animated PowerPoint slide into the same kind of measure, without the file leaving the browser.

**Live app:** [power-bi-motion-lab on Streamlit](https://power-bi-motion-lab-nqzwh3smuddu5cpqiahdye.streamlit.app/)

All data in the app is sample data. The DAX is template code: replace the placeholder measure and column names with your own.

## How it works

```
data/patterns.json  ->  motionlab/codegen.py  ->  st.code and copy buttons
                    ->  motionlab/library.py  ->  filters, live counts, ranked search
                    ->  motionlab/components.py + assets/*.js  ->  live previews and the timeline player
```

- **Python holds the logic.** Data, code generation, filters, search and bookmarks are plain Python. `library.py` and `codegen.py` have no Streamlit calls, so they are fully tested.
- **Small custom components hold the motion.** The gallery and player are Streamlit components v2. One clock drives every CSS animation on the stage, which is what makes scrubbing possible.
- **Links work.** `?p=waterfall-steps` opens a pattern and `?c=trends` opens a collection.
- **Nothing is stored on a server.** Bookmarks stay in the visitor's browser, and the converter reads the .pptx there too.

34 patterns come with a DAX measure. The other 25 have HTML and CSS only, and 14 of those are meant for video.

### The motion style

Every pattern shares one set of rules: a fast start with a long settle, a spring that overshoots 6% and settles in 0.52 seconds, bars that light up as they grow, lines that thicken as they draw, and rows that slide in from the reading side.

## Run it

```bash
python -m venv .venv && source .venv/bin/activate    # Windows: .venv\Scripts\activate
pip install -r requirements.txt pytest
streamlit run streamlit_app.py
```

Built with Python 3.13 and Streamlit 1.69.0.

## Tests

```bash
python -m pytest -q
```

They check the generated code against a saved copy for every pattern in all 6 option sets, the filter and search rules, and that every page and pattern link opens.

`assets/converter.html` is generated from the [checked-in converter source](converter/) using `python tools/build_converter.py`. Run `python tools/build_converter.py --check` to detect drift. The source was reconstructed byte-for-byte from the already-public converter asset, not the original unpublished reference app.

See the [versioned release notes](RELEASE.md) for reproducibility and compatibility status.

## License

No license is granted for the patterns yet.
