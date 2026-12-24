import streamlit as st

from .. import state
from ..codegen import REPLAY, measure, snippet
from ..components import copy_button, gallery, player
from ..library import load
from ..pages import open_pattern, page

VIDEO_ONLY = "Video only"


def exists(pid):
    return pid in load().by_id


def show(pid):
    lib = load()
    p = lib.by_id[pid]
    _bar(lib, p)
    with st.container(key="bench"):
        left, right = st.columns([7, 3], gap="large")
        with left:
            player(p)
            _code(p)
        with right:
            _about(p)
    col = lib.collection_of(p)
    with st.container(key="more"):
        st.markdown(f"## More in {col['name']}", anchors=False)
        if hit := gallery(lib.more_like(p), key=f"more-{pid}"):
            open_pattern(hit)


def _bar(lib, p):
    col, pid = lib.collection_of(p), p["id"]
    prev, following = lib.neighbors(pid, state.filters(*st.session_state.get("scope", (None, False))))
    kept = pid in state.saved()
    # The button labels are there for screen readers. assets/app.css shows only the icons.
    with st.container(key="bar", horizontal=True, vertical_alignment="center"):
        with st.container(key="crumb", horizontal=True, vertical_alignment="center"):
            st.page_link(page("library"), label="Library", icon="")
            st.markdown("/", width="content")
            st.page_link(page("library"), label=col["name"], icon="", query_params={"c": col["slug"]})
            st.markdown("/", width="content")
            st.markdown(p["name"], width="content")
        if st.button("Previous pattern", key="prev", icon=":material/chevron_left:", disabled=not prev):
            open_pattern(prev)
        if st.button("Next pattern", key="next", icon=":material/chevron_right:", disabled=not following):
            open_pattern(following)
        st.button("Remove from Saved" if kept else "Save", key="save-on" if kept else "save-off",
                  icon=":material/bookmark:", on_click=state.toggle_saved, args=(pid,))
        copy_button(p)


def _about(p):
    with st.container(key="about"):
        st.title(p["name"], anchor=False)
        st.markdown(p["lead"])
    rows = {
        "Status": p["status"],
        "Motion level": p["motion"],
        "Length": f"{float(p['length_s'])} seconds",
        "Smallest size": p["min_size"],
        "Plays in": p["plays_in"],
    }
    rows = "".join(f"<dt>{k}</dt><dd>{v}</dd>" for k, v in rows.items() if v)
    facts = "".join(f"<dt>{k}</dt><dd>{v}</dd>" for k, v in p["facts"].items())
    st.html(f'<dl class="ml-props">{rows}</dl><dl class="ml-facts">{facts}</dl>')


def _code(p):
    with st.container(key="code"):
        names = ["DAX measure", "HTML and CSS"] if p["dax"] else ["HTML and CSS"]
        if p["status"] != VIDEO_ONLY:
            with st.container(key="options", horizontal=True, vertical_alignment="center"):
                st.selectbox("Replay", REPLAY, format_func=REPLAY.get, key="replay", width=280,
                             persist_state="session")
                st.checkbox("Share colors and fonts", key="share", persist_state="session")
        options = state.code_options()
        for tab, name in zip(st.tabs(names), names):
            dax = name == "DAX measure"
            tab.code(measure(p, *options) if dax else snippet(p, *options), language=None if dax else "html",
                     wrap_lines=True, height=480)
        notes = []
        if p["status"] != VIDEO_ONLY:
            if options[0] != "always":
                notes.append("Replay control uses a short script. HTML Content Secure removes scripts, "
                             "so there it plays on every redraw.")
            if options[1]:
                notes.append("Create the measure HTML - Motion Tokens first. Its code is in the Guide.")
        st.markdown("\n\n".join([*notes, p["note"]]))
