from pathlib import Path

import pytest

from tools.build_converter import OUTPUT, SOURCE, build


def test_generated_converter_matches_source():
    assert build() == OUTPUT.read_bytes()


def test_source_marker_is_required(tmp_path):
    (tmp_path / "converter.js").write_bytes((SOURCE / "converter.js").read_bytes())
    (tmp_path / "template.html").write_text("<html></html>", encoding="utf-8")
    with pytest.raises(ValueError, match="exactly one"):
        build(tmp_path)
