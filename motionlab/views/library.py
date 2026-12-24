import streamlit as st

from .. import state
from ..components import feature, gallery
from ..library import LEVELS, STATUSES, load
from ..pages import open_pattern

FEATURED = "waterfall-steps"
INTRO = "Live motion for Power BI. Hover to play a pattern, open it to slow it down, then copy its DAX."


def show():
    lib = load()
    slug = st.query_params.get("c")
    col = lib.by_slug.get(slug)
    if st.query_params.get("p") is not None:
        st.info("That pattern doesn't exist. Here is the full library.")
    elif slug is not None and not col:
        st.info("That collection doesn't exist. Here is the full library.")
    listing(col["name"] if col else "Library", col["desc"] if col else INTRO, col=col)


def listing(title, intro, col=None, only_saved=False):
    """The library page, also used for one collection and for saved patterns."""
    lib = load()
    f = state.filters(col and col["key"], only_saved)
    st.session_state.scope = f.collection, only_saved  # previous and next on a pattern follow this list
    found = lib.filter(f)

    with st.container(key="head", horizontal=True, vertical_alignment="bottom"):
        with st.container():
            st.title(title, anchor=False)
            st.markdown(intro)
        st.markdown(f"{len(found)} pattern{'' if len(found) == 1 else 's'}", width="content")

    if not only_saved or f.saved:
        st.text_input("Search patterns", key="q", type="search", placeholder="Search patterns", live=True,
                      icon=":material/search:", label_visibility="collapsed", persist_state="session")
    if f.narrowed:
        _chips(f)

    if not found:
        st.markdown("No pattern fits these filters. Remove one above to see more." if f.narrowed or not only_saved
                    else "Nothing saved yet. Use the bookmark on any pattern to keep it here.")
        return

    hit = None
    if not (f.narrowed or col or only_saved):
        hit = feature(lib.by_id[FEATURED], key="feature")
    if col or f.query.strip():  # a search is ranked, so it is one list instead of sections
        hit = gallery(found, key="grid-one") or hit
    else:
        for c, patterns in lib.sections(found):
            with st.container(key=f"section-{c['key']}"):
                st.markdown(f"## {c['name']}\n{c['desc']}", anchors=False)
                hit = gallery(patterns, key=f"grid-{c['key']}") or hit
    if hit:
        open_pattern(hit)


def _chips(f):
    with st.container(key="chips", horizontal=True):
        chips = [("q", f'Matches "{_plain(f.query)}"')] if f.query.strip() else []
        chips += [(state.option_key(v), v) for v in (*LEVELS, *STATUSES) if v in f.levels | f.statuses]
        for key, label in chips:
            st.button(label, key=f"chip-{key}", icon=":material/close:", icon_position="right",
                      on_click=state.clear_one, args=(key,))
        st.button("Clear all", key="chip-clear", type="tertiary", on_click=state.clear_filters)


def _plain(text):
    """Button labels are Markdown, so escape what a visitor typed."""
    return "".join("\\" + ch if ch in r"\`*_{}[]()#+-.!~:$<>|" else ch for ch in text.strip()[:60])
