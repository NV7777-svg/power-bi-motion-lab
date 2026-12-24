"""The pattern library: load, filter, count, search and neighbors.

Pure functions with no Streamlit widget calls, so all of it is covered by tests/test_library.py.
"""
import json
from collections import Counter
from dataclasses import dataclass
from functools import cache
from pathlib import Path

DATA = Path(__file__).parents[1] / "data" / "patterns.json"
LEVELS = ("Quiet", "Attention")
STATUSES = ("Live in the Service", "Tested in Desktop", "Demo only")


@dataclass(frozen=True)
class Filters:
    query: str = ""
    collection: str | None = None  # collection key, such as "g7"
    levels: frozenset = frozenset()
    statuses: frozenset = frozenset()
    saved: tuple | None = None  # None means "not limited to saved patterns"

    @property
    def narrowed(self):
        """True when the visitor set something that shows as a removable chip."""
        return bool(self.query.strip() or self.levels or self.statuses)


class Library:
    def __init__(self, raw):
        self.tokens = raw["motion_tokens_measure"]
        self.powerpoint_map = raw["powerpoint_map"]
        self.collections = raw["collections"]
        self.by_id = {p["id"]: p for p in raw["patterns"]}
        self.by_key = {c["key"]: c for c in self.collections}
        self.by_slug = {c["slug"]: c for c in self.collections}
        self.patterns = [self.by_id[i] for c in self.collections for i in c["ids"]]  # display order
        self._text = {p["id"]: self._searchable(p) for p in self.patterns}

    def _searchable(self, p):
        parts = [p["name"], p["lead"], *p["facts"].values(), p["id"], self.by_key[p["collection"]]["name"]]
        return " ".join(parts).lower()

    def collection_of(self, p):
        return self.by_key[p["collection"]]

    def filter(self, f, skip=None):
        """Patterns that pass, in display order, or by rank when there is a query.

        skip leaves one group ("levels" or "statuses") out, which is how its own counts are made."""
        words = f.query.lower().split()
        hits = [
            p for p in self.patterns
            if (f.collection is None or p["collection"] == f.collection)
            and (f.saved is None or p["id"] in f.saved)
            and (skip == "levels" or not f.levels or level(p) in f.levels)
            and (skip == "statuses" or not f.statuses or status(p) in f.statuses)
            and all(w in self._text[p["id"]] for w in words)
        ]
        return sorted(hits, key=lambda p: _rank(p, words)) if words else hits

    def counts(self, f):
        """Count for each filter option, with every other filter applied."""
        by_level = Counter(level(p) for p in self.filter(f, skip="levels"))
        by_status = Counter(status(p) for p in self.filter(f, skip="statuses"))
        return {**{v: by_level[v] for v in LEVELS}, **{v: by_status[v] for v in STATUSES}}

    def sections(self, patterns):
        """(collection, its patterns) in display order, without empty collections."""
        groups = ((c, [p for p in patterns if p["collection"] == c["key"]]) for c in self.collections)
        return [(c, ps) for c, ps in groups if ps]

    def neighbors(self, pid, f):
        """Ids before and after pid in the filtered list. None at either end.

        A pattern outside the current filters, such as one opened from a link, uses the full order."""
        ids = [p["id"] for p in self.filter(f)]
        if pid not in ids:
            ids = [p["id"] for p in self.patterns]
        i = ids.index(pid)
        return (ids[i - 1] if i else None), (ids[i + 1] if i + 1 < len(ids) else None)

    def more_like(self, p, n=4):
        """The next n patterns in the same collection, wrapping around."""
        ids = self.collection_of(p)["ids"]
        i = ids.index(p["id"])
        return [self.by_id[x] for x in (ids[i + 1:] + ids[:i])[:n]]


def level(p):
    """Quiet, Attention, or None for the video patterns."""
    return next((v for v in LEVELS if (p["motion"] or "").startswith(v)), None)


def status(p):
    """The filter group a pattern belongs to. Video patterns count as demos."""
    return p["status"] if p["status"] in STATUSES else "Demo only"


def _rank(p, words):
    name, both = p["name"].lower(), f"{p['name']} {p['lead']}".lower()
    if name.startswith(" ".join(words)):
        return 0
    if all(w in name for w in words):
        return 1
    return 2 if all(w in both for w in words) else 3


@cache
def load():
    return Library(json.loads(DATA.read_text(encoding="utf-8")))
