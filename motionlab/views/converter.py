import streamlit as st

from ..components import ASSETS


def show():
    # Not st.file_uploader: the file is read inside this frame, so it never reaches the server.
    st.iframe(ASSETS / "converter.html", height="content", alt="PowerPoint slide converter")
