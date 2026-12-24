import json
from pathlib import Path

import pytest

from motionlab.codegen import measure, snippet

DATA = Path(__file__).parents[1] / "data"
LIB = json.loads((DATA / "patterns.json").read_text(encoding="utf-8"))
GOLD = json.loads((DATA / "golden_code.json").read_text(encoding="utf-8"))


def test_counts():
    assert len(LIB["patterns"]) == 59
    assert sum(1 for p in LIB["patterns"] if p["dax"]) == 34
    assert len({p["id"] for p in LIB["patterns"]}) == 59


@pytest.mark.parametrize("mode", GOLD)
@pytest.mark.parametrize("p", LIB["patterns"], ids=lambda p: p["id"])
def test_matches_golden(p, mode):
    replay, share = mode.split("+")[0], mode.endswith("+tokens")
    assert snippet(p, replay, share) == GOLD[mode][p["id"]]["html"]
    assert measure(p, replay, share) == GOLD[mode][p["id"]]["dax"]
