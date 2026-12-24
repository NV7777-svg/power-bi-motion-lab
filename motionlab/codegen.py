"""Builds the DAX measure and the HTML/CSS snippet for a pattern.

Port of snippet(), measure(), share(), ONCE() and STILL() in reference/motion_lab.html.
Output must stay byte-identical to data/golden_code.json (see tests/test_codegen.py).
"""
import re

REPLAY = {"always": "Every redraw", "change": "Only when the numbers change", "once": "Once per page visit"}
VIDEO_GROUP = 3
TOKENS = {
    "#4C8DFF": "blue", "#8CC4F5": "sky", "#F5C542": "gold", "#39C47A": "green", "#EF6A6A": "red",
    "#1A3873": "panel", "#345596": "track", "#274680": "rule", "#C3D0E4": "soft",
}
_FONT = "font-family:'Segoe UI',Arial,sans-serif"
_HEX = re.compile(r"#[0-9A-F]{6}(?![0-9A-F])", re.I)


def _fill(text, p, dax):
    if dax:
        return re.sub(r"\{\{(\w+)\}\}", lambda m: f'" & {p["dax_vars"][m[1]]} & "', text)
    return re.sub(r"\{\{(\w+)\}\}", lambda m: p["sample"][m[1]], text)


def scoped_css(p):
    """Pattern CSS with '$' swapped for the namespace, plus the base rules."""
    c = f"wm-{p['id']}"
    base = (f".{c}{{color:#fff;font-family:'Segoe UI',Arial,sans-serif;font-variant-numeric:tabular-nums}}\n"
            f".{c} *{{box-sizing:border-box}}")
    return base + "\n" + p["css"].replace("$", c)


def markup(p, dax=False):
    return f"<div class='wm-{p['id']}'>{_fill(p['html'], p, dax)}</div>"


def _share(text):
    """Swap known colors for var(--ml-*). Only inside a quoted attribute or a CSS value,
    and never in SVG fill='' / stroke='' attributes, where var() does not resolve."""
    def sub(m):
        name, k = TOKENS.get(m[0].upper()), m.start()
        before = text[:k]
        q = max(before.rfind("'"), before.rfind('"'))
        in_attr = q > 0 and before[q - 1] == "="
        cut = max(before.rfind(ch) for ch in ";{}'\"")
        in_value = ":" in before[cut + 1:]
        if not name or not (in_attr or in_value or k == 0) or re.search(r"(fill|stroke)='$", before[-9:]):
            return m[0]
        return f"var(--ml-{name},{m[0]})"
    return _HEX.sub(sub, text).replace(_FONT, "font-family:var(--ml-font,'Segoe UI',Arial,sans-serif)", 1)


def _body(p, dax, replay, share):
    c = f"wm-{p['id']}"
    off = (f"@media (prefers-reduced-motion:reduce){{.{c} *,.{c} *::before,.{c} *::after"
           "{animation:none!important}}")
    control = replay != "always" and p["group"] != VIDEO_GROUP
    still = (f"\n.{c}.still *,.{c}.still *::before,.{c}.still *::after{{animation:none!important}}" if control else "")
    value = "e.innerHTML" if replay == "change" else "'seen'"
    once = (f"\n<script>(function(){{var s=window.__motionLab=window.__motionLab||{{}},e=document.querySelector('.{c}'),"
            f"v={value};if(s['{p['id']}']===v)e.classList.add('still');s['{p['id']}']=v}})()</script>" if control else "")
    t = _share if share else (lambda s: s)
    return t(f"<style>\n{scoped_css(p)}\n{off}") + still + "\n</style>\n" + t(markup(p, dax)) + once


def snippet(p, replay="always", share=False):
    return _body(p, False, replay, share)


def measure(p, replay="always", share=False):
    """None for patterns that have no DAX version."""
    if not p["dax"]:
        return None
    head = f"{p['dax']}\nRETURN\n" if p["dax"].strip() else ""
    tokens = "[HTML - Motion Tokens] &\n" if share else ""
    return f"HTML - {p['name'].replace(' / ', ' or ', 1)} =\n{head}{tokens}\"{_body(p, True, replay, share)}\""
