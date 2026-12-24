// One clock drives every CSS animation on the stage. Port of mount(), seek(), setPlay(), step().
export default function ({ parentElement, data }) {
  const root = parentElement.querySelector(".ml-player"), $ = (s) => root.querySelector(s);
  // A rerun with the same pattern, such as changing a code option, must not restart the animation.
  if (root._stop && root._id === data.id) return root._stop;
  root._stop?.(); root._id = data.id; root.closest('[data-testid="stMain"]')?.scrollTo(0, 0);
  const stage = $(".ml-stage"), rm = $("[data-rm]"), play = $("[data-play]"), scrub = $(".ml-scrub");
  let anims = [], total = 1, t = 0, speed = 1, playing = false, last = 0, raf = 0;
  const seek = (x) => { t = Math.max(0, Math.min(total, x)); for (const a of anims) a.currentTime = t; const f = t / total; $(".ml-head").style.left = f * 100 + "%"; scrub.value = f * 1000; $(".ml-clock").textContent = `${(t / 1000).toFixed(2)} of ${(total / 1000).toFixed(2)} s`; };
  const setPlay = (v) => { playing = v; play.textContent = v ? "Pause" : t >= total ? "Replay" : "Play"; cancelAnimationFrame(raf); if (v) { last = performance.now(); raf = requestAnimationFrame(step); } };
  const step = (n) => { seek(t + (n - last) * speed); last = n; if (t >= total) setPlay(false); else raf = requestAnimationFrame(step); };
  const start = () => { $(".ml-still").hidden = !rm.checked; seek(rm.checked ? total : 0); setPlay(!rm.checked); };

  stage.innerHTML = `<style>${data.css}</style>${data.html}`;
  const el = stage.lastElementChild, ps = getComputedStyle(stage);
  const W = stage.clientWidth - 2 * parseFloat(ps.paddingLeft), H = stage.clientHeight - 2 * parseFloat(ps.paddingTop);
  for (let z = Math.min(1.6, W / el.scrollWidth, H / el.scrollHeight), i = 0; i < 40; i++, z *= 0.96) { el.style.zoom = z; const q = el.getBoundingClientRect(); if (q.width <= W + 2 && q.height <= H + 2 && el.scrollWidth <= el.clientWidth + 1) break; }
  anims = stage.getAnimations({ subtree: true }).filter((a) => a.animationName); anims.forEach((a) => a.pause());
  const by = new Map(); total = 0;
  for (const a of anims) { const c = a.effect.getComputedTiming(), n = a.animationName.replace(`wm-${data.id}-`, ""), d = +c.duration; if (!by.has(n)) by.set(n, []); by.get(n).push([c.delay, d]); total = Math.max(total, c.delay + d * (c.iterations === Infinity ? 1 : c.iterations)); }
  total = Math.max(total + 80, 400);
  $(".ml-names").replaceChildren(); $(".ml-rows").replaceChildren();
  for (const [n, list] of by) {
    const h = Math.max(20, Math.min(66, list.length * 4)), ph = list.length === 1 ? 8 : Math.max(1, h / list.length - 1);
    const a = document.createElement("div"); a.style.height = a.style.lineHeight = h + "px"; a.textContent = (n[0].toUpperCase() + n.slice(1)).replace(/-/g, " "); $(".ml-names").append(a);
    const r = document.createElement("div"); r.className = "ml-row"; r.style.height = h + "px";
    for (const [s, d] of list) { const i = document.createElement("i"); i.style.cssText = `height:${ph}px;margin-left:${s / total * 100}%;width:${d / total * 100}%`; r.append(i); }
    $(".ml-rows").append(r);
  }
  const st = [100, 200, 250, 500, 1000, 2000, 5000].find((s) => total / s <= 6) || 10000;
  let k = ""; for (let x = 0; x < total - st * 0.3; x += st) k += `<span style="left:${x / total * 100}%">${x / 1000}</span>`; $(".ml-ticks").innerHTML = k;
  play.onclick = () => { if (playing) return setPlay(false); if (rm.checked) { rm.checked = false; $(".ml-still").hidden = true; seek(0); } if (t >= total) seek(0); setPlay(true); };
  scrub.oninput = (e) => { const v = e.target.value / 1000 * total; setPlay(false); seek(v); play.textContent = t >= total ? "Replay" : "Play"; };
  root.querySelectorAll("[data-s]").forEach((b) => { b.setAttribute("aria-pressed", b.dataset.s === "1"); b.onclick = () => { speed = +b.dataset.s; root.querySelectorAll("[data-s]").forEach((x) => x.setAttribute("aria-pressed", x === b)); if (!rm.checked) { seek(0); setPlay(true); } }; });
  rm.checked = matchMedia("(prefers-reduced-motion:reduce)").matches; rm.onchange = start; start();
  root._stop = () => { cancelAnimationFrame(raf); root._stop = null; };
  return root._stop;
}
