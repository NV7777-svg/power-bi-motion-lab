"""Rebuild the embedded converter from its checked-in, auditable source.

The source was recovered from the public generated asset at commit 44ef8bc,
not from the original unpublished motion_lab.html. It is byte-preserving.
"""
import argparse
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "converter"
OUTPUT = ROOT / "assets" / "converter.html"
TOKEN = "{{SOURCE:converter.js}}"


def build(source=SOURCE):
    template = (source / "template.html").read_bytes()
    script = (source / "converter.js").read_bytes()
    marker = TOKEN.encode("ascii")
    if template.count(marker) != 1:
        raise ValueError("Expected exactly one converter script marker")
    return template.replace(marker, script)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Fail if generated asset is stale")
    options = parser.parse_args()
    rendered = build()
    if options.check:
        if OUTPUT.read_bytes() != rendered:
            raise SystemExit("Converter is out of date; run python tools/build_converter.py")
        print("Converter is reproducible")
    else:
        OUTPUT.write_bytes(rendered)
        print(f"Rebuilt {OUTPUT.relative_to(ROOT)} ({len(rendered)} bytes)")


if __name__ == "__main__":
    main()
