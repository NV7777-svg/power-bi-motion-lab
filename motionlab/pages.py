"""The four pages. Built in one place so any view can link to another."""
import streamlit as st


def _library():
    from .views import library, pattern
    pid = st.query_params.get("p")
    pattern.show(pid) if pattern.exists(pid) else library.show()


def _saved():
    from .views import saved
    saved.show()


def _converter():
    from .views import converter
    converter.show()


def _guide():
    from .views import guide
    guide.show()


_PAGES = {
    "library": (_library, "Library", ":material/grid_view:"),
    "saved": (_saved, "Saved", ":material/bookmark:"),
    "converter": (_converter, "Converter", ":material/swap_horiz:"),
    "guide": (_guide, "Guide", ":material/article:"),
}


def page(name):
    run, title, icon = _PAGES[name]
    return st.Page(run, title=title, icon=icon, url_path=name, default=name == "library")


def all_pages():
    return [page(name) for name in _PAGES]


def open_pattern(pid):
    st.switch_page(page("library"), query_params={"p": pid})
