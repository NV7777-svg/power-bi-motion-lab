"""Runs every page in Python. The components' JavaScript needs a real browser, so it isn't covered here."""
from pathlib import Path

import pytest
from streamlit.testing.v1 import AppTest

from motionlab.library import load

APP = str(Path(__file__).parents[1] / "streamlit_app.py")
LIB = load()


def open_app(**query):
    at = AppTest.from_file(APP, default_timeout=30)
    for k, v in query.items():
        at.query_params[k] = v
    return at.run()


def texts(at):
    return [m.value for m in at.markdown]


def test_library():
    at = open_app()
    assert not at.exception and at.title[0].value == "Library" and "59 patterns" in texts(at)


def test_filters_narrow_the_library():
    at = open_app()
    at.checkbox(key="f-attention").check().run()
    assert "18 patterns" in texts(at)
    at.text_input(key="q").set_value("target").run()
    assert "1 pattern" in texts(at)
    at.text_input(key="q").set_value("nothing matches this").run()
    assert "No pattern fits these filters. Remove one above to see more." in texts(at)
    at.button(key="chip-clear").click().run()
    assert not at.exception and "59 patterns" in texts(at)


def test_zero_match_option_is_disabled_unless_selected():
    at = open_app()
    assert at.checkbox(key="f-tested-in-desktop").disabled
    at.checkbox(key="f-attention").check().run()
    at.text_input(key="q").set_value("count-up").run()
    assert not at.checkbox(key="f-attention").disabled


@pytest.mark.parametrize("c", LIB.collections, ids=lambda c: c["slug"])
def test_collection_link(c):
    at = open_app(c=c["slug"])
    assert not at.exception and at.title[0].value == c["name"]


@pytest.mark.parametrize("p", LIB.patterns, ids=lambda p: p["id"])
def test_pattern_link(p):
    at = open_app(p=p["id"])
    assert not at.exception and at.title[0].value == p["name"]
    assert [t.label for t in at.tabs] == (["DAX measure"] if p["dax"] else []) + ["HTML and CSS"]
    assert len(at.selectbox) == (0 if p["status"] == "Video only" else 1)


@pytest.mark.parametrize("query", [{"p": "nope"}, {"c": "nope"}, {"p": "<b>x</b>"}])
def test_unknown_link_shows_the_library(query):
    at = open_app(**query)
    assert not at.exception and at.title[0].value == "Library" and len(at.info) == 1


def test_code_options():
    at = open_app(p="exit-swap")
    at.checkbox(key="share").check().run()
    assert "[HTML - Motion Tokens] &" in at.code[0].value
    at.selectbox(key="replay").set_value("once").run()
    assert "'seen'" in at.code[0].value and any("Secure removes scripts" in t for t in texts(at))


def test_bookmark():
    at = open_app(p="exit-swap")
    at.button(key="save-off").click().run()
    assert at.session_state["saved"] == ["exit-swap"]
    at.button(key="save-on").click().run()
    assert at.session_state["saved"] == []


@pytest.mark.parametrize("view, title", [("saved", "Saved"), ("guide", "Guide"), ("converter", None)])
def test_other_pages(view, title):
    script = f"""
import streamlit as st
from motionlab.pages import all_pages
from motionlab.views import {view}
st.navigation(all_pages(), position="hidden")
{view}.show()
"""
    at = AppTest.from_string(script, default_timeout=30).run()
    assert not at.exception
    if title:
        assert at.title[0].value == title
