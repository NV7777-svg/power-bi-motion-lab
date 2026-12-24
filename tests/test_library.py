import pytest

from motionlab.library import LEVELS, STATUSES, Filters, load, status

LIB = load()


def ids(**kw):
    return [p["id"] for p in LIB.filter(Filters(**kw))]


def test_display_order_follows_the_collections():
    assert ids() == [i for c in LIB.collections for i in c["ids"]]
    assert len(ids()) == 59


def test_filters_combine():
    assert len(ids(levels=frozenset({"Quiet"}))) == 27
    assert len(ids(levels=frozenset(LEVELS))) == 45
    assert ids(levels=frozenset({"Attention"}), statuses=frozenset({"Live in the Service"})) == ["overdue-cue"]
    assert ids(collection="g7") == LIB.by_key["g7"]["ids"]


def test_counts_use_the_other_filters_only():
    counts = LIB.counts(Filters())
    assert counts == {"Quiet": 27, "Attention": 18, "Live in the Service": 8, "Tested in Desktop": 0, "Demo only": 51}
    # Choosing Quiet must not change the count beside Attention, but it narrows the statuses.
    counts = LIB.counts(Filters(levels=frozenset({"Quiet"})))
    assert (counts["Quiet"], counts["Attention"]) == (27, 18)
    assert (counts["Live in the Service"], counts["Demo only"]) == (7, 20)


def test_zero_match_options_are_counted():
    counts = LIB.counts(Filters(collection="g3"))
    assert [counts[v] for v in (*LEVELS, *STATUSES)] == [0, 0, 0, 0, 14]
    assert set(LIB.counts(Filters(saved=())).values()) == {0}


def test_video_patterns_are_grouped_as_demos():
    assert status(LIB.by_id["zoom-in"]) == "Demo only"


def test_search_needs_every_word_and_ignores_case():
    assert ids(query="TARGET bar")[0] == "target-land"
    assert ids(query="target zzz") == []
    assert ids(query="   ") == ids()
    assert set(ids(query="from powerpoint")) >= set(LIB.by_key["g7"]["ids"])  # the collection name counts


def test_search_rank():
    # Name starts with the query, then the lead, in display order.
    assert ids(query="target") == ["target-land", "count-up", "toggle-roll"]
    found = ids(query="ring")
    assert found[:2] == ["ring-fill", "ring-number"]


@pytest.mark.parametrize("query", ["\\", "(", "<b>", "[x](y)", "%"])
def test_search_takes_any_text(query):
    ids(query=query)


def test_neighbors_follow_the_filtered_order():
    f = Filters(collection="g7")
    assert LIB.neighbors("morph-detail", f) == (None, "color-focus")
    assert LIB.neighbors("exit-swap", f) == ("path-milestone", None)
    assert LIB.neighbors("exit-swap", Filters()) == ("path-milestone", "fill-level")
    assert LIB.neighbors("exit-swap", Filters(collection="g3")) == ("path-milestone", "fill-level")


def test_more_like_wraps_around():
    assert [p["id"] for p in LIB.more_like(LIB.by_id["vital-few"])] == LIB.by_key["g6"]["ids"][:4]
    assert [p["id"] for p in LIB.more_like(LIB.by_id["exit-swap"])] == LIB.by_key["g7"]["ids"][:3]


def test_sections_skip_empty_collections():
    names = [c["key"] for c, _ in LIB.sections(LIB.filter(Filters(levels=frozenset({"Attention"}))))]
    assert "g3" not in names and names[0] == "g7"
