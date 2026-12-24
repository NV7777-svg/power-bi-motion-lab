"""Session state shared by the pages: filters, code options and bookmarks."""
import streamlit as st

from .library import LEVELS, STATUSES, Filters, load


def option_key(value):
    return "f-" + value.lower().replace(" ", "-")


def saved():
    """Bookmarked ids in the order they were saved. Unknown ids from an old browser copy are dropped."""
    known = load().by_id
    return [i for i in st.session_state.get("saved") or [] if i in known]


def toggle_saved(pid):
    now = saved()
    on = pid not in now
    st.session_state.saved = [*now, pid] if on else [i for i in now if i != pid]
    st.toast("Saved" if on else "Removed from Saved")


def filters(collection=None, only_saved=False):
    ss = st.session_state
    return Filters(
        query=ss.get("q") or "",
        collection=collection,
        levels=frozenset(v for v in LEVELS if ss.get(option_key(v))),
        statuses=frozenset(v for v in STATUSES if ss.get(option_key(v))),
        saved=tuple(saved()) if only_saved else None,
    )


def clear_filters():
    st.session_state.q = ""
    for v in (*LEVELS, *STATUSES):
        st.session_state[option_key(v)] = False


def clear_one(key):
    st.session_state[key] = "" if key == "q" else False


def code_options():
    """Replay and sharing choices. They apply to every copy button."""
    return st.session_state.get("replay") or "always", bool(st.session_state.get("share"))
