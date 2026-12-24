// Keeps bookmarks in this browser. Python owns the list after the first read.
const KEY = "motionlab-saved";
export default function ({ data, setStateValue }) {
  try {
    if (data.write !== null) localStorage.setItem(KEY, JSON.stringify(data.write));
    else setStateValue("ids", JSON.parse(localStorage.getItem(KEY)) || []);
  } catch { if (data.write === null) setStateValue("ids", []); }
}
