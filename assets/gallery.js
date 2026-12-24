// Tile grid and feature panel with live previews. Port of nat(), thumb(), finish(), replay() from the reference.
const MARK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5h8v11l-4-3-4 3z"/></svg>';
const sizes = new Map();
const natural = (item) => {
  if (sizes.has(item.id)) return sizes.get(item.id);
  const d = document.createElement("div");
  d.style.cssText = "position:absolute;visibility:hidden;left:0;top:0;width:max-content";
  d.innerHTML = `<style>${item.css}</style>${item.html}`;
  const e = d.lastElementChild; e.style.maxWidth = "none";
  document.body.append(d);
  const r = [e.scrollWidth, e.scrollHeight]; d.remove(); sizes.set(item.id, r); return r;
};
const finish = (el) => { for (const a of el.getAnimations({ subtree: true })) { try { a.effect.getComputedTiming().iterations === Infinity ? a.cancel() : a.finish(); } catch {} } };
const still = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
const draw = (box, item) => {
  const [w, h] = natural(item);
  const z = Math.min((box.clientWidth - 28) / w, (box.clientHeight - 28) / h, box.dataset.max || 1.5);
  box.innerHTML = `<style>${item.css}</style><span class="ml-fit" inert style="width:${w + 2}px;height:${h}px;transform:translate(-50%,-50%) scale(${z.toFixed(3)})">${item.html}</span>`;
  box._an = null; finish(box);
};
const replay = (box) => {
  if (still()) return;
  if (!box._an) { const f = box.querySelector(".ml-fit"); if (!f) return; f.innerHTML = f.innerHTML; box._an = f.getAnimations({ subtree: true }); }
  for (const a of box._an) { a.currentTime = 0; a.play(); }
};
const put = async (text) => {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  const back = document.activeElement, a = document.createElement("textarea");
  a.value = text; a.style.cssText = "position:fixed;opacity:0"; document.body.append(a); a.select();
  let ok = false; try { ok = document.execCommand("copy"); } catch {}
  a.remove(); back?.focus?.(); return ok;
};
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

export default function ({ parentElement, data, setTriggerValue }) {
  const root = parentElement.querySelector(".ml-root");
  const live = root._ml ||= {};
  live.items = new Map(data.items.map((i) => [i.id, i])); live.send = setTriggerValue;
  const marks = () => root.querySelectorAll(".ml-save").forEach((b) => b.setAttribute("aria-pressed", live.items.get(b.dataset.id).saved));

  // Streamlit calls this again on every rerun. Same tiles: only refresh the bookmarks, so nothing flickers or loses focus.
  const sig = data.feature + "|" + data.items.map((i) => i.id).join();
  if (live.sig === sig) { marks(); return live.stop; }
  live.stop?.(); live.sig = sig;

  const link = (id, cls) => {
    const a = make("a", cls); a.href = `./?p=${encodeURIComponent(id)}`;
    a.onclick = (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; e.preventDefault(); live.send("open", id); };
    return a;
  };
  const copy = (i, cls, label) => {
    const b = make("button", cls, label); b.type = "button"; if (label === "Copy") b.setAttribute("aria-label", `Copy the ${i.dax ? "DAX" : "code"} for ${i.name}`);
    b.onclick = async () => { b.textContent = (await put(live.items.get(i.id).code)) ? "Copied" : "Blocked"; setTimeout(() => { b.textContent = label; }, 1800); };
    return b;
  };
  const tile = (i) => {
    const card = make("article", "ml-card"), a = link(i.id, "ml-tile"), t = make("span", "ml-th"); t.dataset.id = i.id;
    a.append(t, make("b", "", i.name), make("span", "ml-lead", i.lead)); a.onpointerenter = a.onfocus = () => replay(t);
    const quick = make("div", "ml-quick"), s = make("button", "ml-save"); s.type = "button"; s.dataset.id = i.id; s.innerHTML = MARK; s.setAttribute("aria-label", `Save ${i.name}`);
    s.onclick = () => live.send("save", i.id);
    quick.append(copy(i, "ml-quick-copy", "Copy"), s); card.append(a, quick); return card;
  };
  const spot = (i) => {
    const box = make("section", "ml-spot"), t = link(i.id, "ml-show"), text = make("div"), acts = make("div", "ml-acts"), open = link(i.id, "ml-open");
    t.dataset.id = i.id; t.dataset.max = 3; t.setAttribute("aria-label", `Open the pattern ${i.name}`); t.onpointerenter = t.onfocus = () => replay(t); open.textContent = "Open pattern";
    acts.append(copy(i, "ml-main", i.dax ? "Copy DAX" : "Copy code"), open); text.append(make("h2", "", i.name), make("p", "", i.lead), acts); box.append(t, text); return box;
  };
  root.className = data.feature ? "ml-root" : "ml-root ml-grid";
  root.replaceChildren(...data.items.map(data.feature ? spot : tile)); marks();

  const boxes = () => root.querySelectorAll(".ml-th,.ml-show");
  const lazy = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { lazy.unobserve(e.target); draw(e.target, live.items.get(e.target.dataset.id)); if (data.feature && !live.played) { live.played = true; replay(e.target); } } }, { rootMargin: "500px" });
  const watch = () => boxes().forEach((t) => lazy.observe(t));
  watch(); let w = root.clientWidth, timer;
  const size = new ResizeObserver(() => { if (root.clientWidth === w) return; w = root.clientWidth; clearTimeout(timer); timer = setTimeout(watch, 150); });
  size.observe(root);
  live.stop = () => { lazy.disconnect(); size.disconnect(); clearTimeout(timer); live.sig = null; };
  return live.stop;
}
