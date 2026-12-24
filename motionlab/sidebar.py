"""Navigation, collections and filters. The same on every page except the filters."""
import streamlit as st

from . import state
from .library import LEVELS, STATUSES, load
from .pages import page


def _link(name, label, active, query=None, icon="", kind="nav"):
    # The key carries the look: assets/app.css styles .st-key-<kind>-on and .st-key-<kind>-off-*.
    ident = "-".join([kind, "on"] if active else [kind, "off", *(query or {"n": name}).values()])
    with st.container(key=ident):
        st.page_link(page(name), label=label, icon=icon, query_params=query, width="stretch")


def _filter_group(title, options, chosen, counts):
    st.markdown(title)
    for v in options:
        off = not counts[v] and v not in chosen
        st.checkbox(f"{v} :gray[{counts[v]}]", key=state.option_key(v), disabled=off,
                    persist_state="session", width="stretch")


def show(current):
    lib = load()
    pattern = lib.by_id.get(st.query_params.get("p")) if current == "library" else None
    col = lib.by_slug.get(st.query_params.get("c")) if current == "library" and not pattern else None
    listing = current in ("library", "saved") and not pattern

    with st.sidebar:
        st.markdown("**Motion Lab**")
        with st.container(key="side-main"):
            saved = len(state.saved())
            _link("library", "Library", current == "library" and not pattern and not col, icon=":material/grid_view:")
            _link("saved", f"Saved :gray[{saved}]" if saved else "Saved", current == "saved", icon=":material/bookmark:")
            _link("converter", "Converter", current == "converter", icon=":material/swap_horiz:")
            _link("guide", "Guide", current == "guide", icon=":material/article:")
        with st.container(key="side-collections"):
            st.markdown("Collections")
            for c in lib.collections:
                _link("library", f"{c['name']} :gray[{len(c['ids'])}]", c is col, {"c": c["slug"]})
                if pattern and pattern["collection"] == c["key"]:
                    for pid in c["ids"]:
                        _link("library", lib.by_id[pid]["name"], pid == pattern["id"], {"p": pid}, kind="sub")
        if listing:
            f = state.filters(col and col["key"], current == "saved")
            counts = lib.counts(f)
            with st.container(key="side-filters"):
                _filter_group("Motion level", LEVELS, f.levels, counts)
                _filter_group("Status", STATUSES, f.statuses, counts)
