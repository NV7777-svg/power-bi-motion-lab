# Converter source (reproducible)

This is a sanitized, byte-preserving extraction of the **already-public**
`assets/converter.html` from commit `44ef8bc9ddc4a1462f652d06fc8aa1bff9c0431a`.
It is not the original unpublished full Motion Lab reference app; that input
is not in this repository. The extraction separates the editable HTML/CSS
(`template.html`) from its embedded JS (`converter.js`).

Make changes here, then run:

```sh
python tools/build_converter.py
python tools/build_converter.py --check
python -m pytest -q
```

The builder produces the same self-contained iframe HTML without downloading
dependencies. No uploaded slide is stored by the build or fixture tests.
Source and generated asset must stay byte-identical across platforms;
.gitattributes preserves existing line endings. No license is newly granted.
