import streamlit as st

from ..library import load

BEFORE = """
## Before you build
- Native visuals, page tabs and the left navigation can't use these.
- HTML Content Secure is the certified version. Use it if your tenant blocks uncertified visuals, or if people export to PDF or PowerPoint.
- Power BI redraws the visual on every filter change, so the motion replays. On pages people filter often, set Replay to "Only when the numbers change" before you copy.
- Allow one attention pattern per page. Everything else should be quiet or still. Each pattern lists its motion level.
- Every pattern plays once. The live dot on the schedule chip is the one status loop.
- Each one shows its finished state when Windows reports reduced motion.
- Check it in Desktop and in the Service. A demo here is not proof.

## Share colors and fonts
Create this measure once, then tick "Share colors and fonts" before you copy a pattern. Change a color here and every pattern built that way follows.
"""
EFFECTS = """
## What each PowerPoint effect becomes
Power BI can't run a slide's animations, so each one is rebuilt as CSS inside a measure. The motion stays the same and the numbers follow the filters. A GIF of the slide also works, but its numbers never change.

| In PowerPoint | In Power BI | Pattern to start from |
|---|---|---|
"""
REST = """
## Making a video
1. **Storyboard.** Agree the order of the shots first, because changes cost more at each later step.
2. **Frame sheet.** Lay out the key frames as stills and approve them.
3. **Render.** The PowerPoint reel chains ten moves into 15 Morph keyframes, about 24 seconds, and exports to MP4.

Swap the sample values for approved figures before you share a reel.

## Keyboard
| Key | What it does |
|---|---|
| Tab | Move between patterns and controls. A pattern plays when it gets focus |
| Enter | Open the pattern or press the button in focus |
| Space | Press the button in focus, such as Play or Pause |
| Left and Right | Move through the animation when the position slider is in focus |
"""


def _row(effect, version, name, pid):
    link = "" if not pid else f"[{name}]({'./converter' if pid in ('my-slide', 'convert') else f'./?p={pid}'})"
    return f"| {effect} | {version} | {link} |"


def show():
    lib = load()
    with st.container(key="guide"):
        st.title("Guide", anchor=False)
        st.markdown("Copy a measure, swap in your names, and put it in the Values field of an HTML Content visual. "
                    "These are the limits to know first.")
        st.markdown(BEFORE)
        st.code(lib.tokens, language=None)
        st.markdown(EFFECTS + "\n".join(_row(*r) for r in lib.powerpoint_map))
        st.markdown(REST)
