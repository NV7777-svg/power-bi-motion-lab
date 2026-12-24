"""Motion Lab: a live library of animation patterns for Power BI."""
import streamlit as st

from motionlab import sidebar
from motionlab.components import ASSETS, sync_saved
from motionlab.pages import all_pages

st.set_page_config("Motion Lab", page_icon=":material/animation:", layout="wide", initial_sidebar_state=248)
st.html(ASSETS / "app.css")
current = st.navigation(all_pages(), position="hidden")
with st.container(key="store"):
    sync_saved()
sidebar.show(current.url_path or "library")
current.run()
