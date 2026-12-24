// Python can't reach the visitor's clipboard, so copying happens here.
async function put(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  const back = document.activeElement, a = document.createElement("textarea");
  a.value = text; a.style.cssText = "position:fixed;opacity:0"; document.body.append(a); a.select();
  let ok = false; try { ok = document.execCommand("copy"); } catch {}
  a.remove(); back?.focus?.(); return ok;
}
export default function ({ parentElement, data }) {
  const b = parentElement.querySelector(".ml-copy"); let timer;
  b.textContent = data.label;
  b.onclick = async () => { b.textContent = (await put(data.code)) ? "Copied" : "Copy blocked"; clearTimeout(timer); timer = setTimeout(() => { b.textContent = data.label; }, 1800); };
  return () => clearTimeout(timer);
}
