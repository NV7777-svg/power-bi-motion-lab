"""Custom components (Streamlit components v2). Registered once, mounted many times.

isolate_styles=False is required: @property rules are ignored inside a shadow root, which would
freeze the counting numbers in count-up, ring-fill, kpi-count and ring-number at zero.
"""
from pathlib import Path

import streamlit as st

from . import state
from .codegen import markup, measure, scoped_css, snippet

ASSETS = Path(__file__).parents[1] / "assets"


def _read(name):
    return (ASSETS / name).read_text(encoding="utf-8")


def _register(name, **parts):
    return st.components.v2.component(f"motionlab_{name}", isolate_styles=False, **parts)


_gallery = _register("gallery", html='<div class="ml-root"></div>', css=_read("gallery.css"), js=_read("gallery.js"))
_player = _register("player", html=_read("player.html"), css=_read("player.css"), js=_read("player.js"))
_copy = _register("copy", html='<button type="button" class="ml-copy"></button>', css=_read("copy.css"), js=_read("copy.js"))
_saved = _register("saved", js=_read("saved.js"))


def code_for(p):
    """What the copy buttons copy: the measure, or the HTML and CSS when there is no DAX."""
    options = state.code_options()
    return measure(p, *options) or snippet(p, *options)


def _view(p):
    return {"id": p["id"], "name": p["name"], "lead": p["lead"], "css": scoped_css(p), "html": markup(p)}


def _tiles(patterns, key, feature):
    kept = set(state.saved())
    items = [_view(p) | {"code": code_for(p), "dax": bool(p["dax"]), "saved": p["id"] in kept} for p in patterns]
    return _gallery(data={"items": items, "feature": feature}, key=key, on_open_change=lambda: None,
                    on_save_change=lambda: state.toggle_saved(st.session_state[key].save)).open


def gallery(patterns, key):
    """Tile grid. Returns the id of a clicked tile, or None."""
    return _tiles(patterns, key, False)


def feature(p, key):
    """One large preview with its text and buttons. Returns the id when opened."""
    return _tiles([p], key, True)


def player(p):
    _player(data=_view(p), key=f"player-{p['id']}")


def copy_button(p):
    _copy(data={"label": "Copy DAX" if p["dax"] else "Copy code", "code": code_for(p)}, key=f"copy-{p['id']}",
          width="content")


def sync_saved():
    """Loads bookmarks from the browser once, then writes every change back."""
    ss = st.session_state
    r = _saved(data={"write": ss.get("saved")}, key="saved-store", on_ids_change=lambda: None)
    if "saved" not in ss and r.ids is not None:
        ss.saved = [i for i in r.ids if isinstance(i, str)]
        st.rerun()
