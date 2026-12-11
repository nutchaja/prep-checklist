(function () {
  var STORE = "prepcoop-checklist-v1";
  var LABEL = { ok: "✅ มีแล้ว", part: "🟡 บางส่วน", todo: "⬜ รอพัฒนา", new: "🆕 เสนอใหม่", decide: "🔴 รอเคาะ", hold: "⏸ พักไว้" };
  var state = { done: {}, notes: {} };
  var filter = { status: null, src: "", q: "", hideDone: false };

  try { var raw = localStorage.getItem(STORE); if (raw) state = Object.assign(state, JSON.parse(raw)); } catch (e) {}
  function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} }

  var $ = function (s) { return document.querySelector(s); };
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }

  function matches(it) {
    if (filter.status && it.status !== filter.status) return false;
    if (filter.src && it.src !== filter.src) return false;
    if (filter.hideDone && state.done[it.id]) return false;
    if (filter.q) {
      var hay = (it.title + " " + (it.refs || "") + " " + (it.note || "") + " " + (it.newCode || "") + " " + it.cat).toLowerCase();
      if (hay.indexOf(filter.q.toLowerCase()) < 0) return false;
    }
    return true;
  }

  function renderStats() {
    $("#total").textContent = ITEMS.length;
    var total = ITEMS.length, done = ITEMS.filter(function (i) { return state.done[i.id]; }).length;
    var pct = Math.round((done / total) * 100);
    $("#pct").textContent = done + " / " + total + " (" + pct + "%)";
    $(".fill").style.width = pct + "%";
    var box = $("#stats"); box.innerHTML = "";
    Object.keys(LABEL).forEach(function (k) {
      var n = ITEMS.filter(function (i) { return i.status === k; }).length;
      if (!n) return;
      var c = el("button", "chip s-" + k, LABEL[k] + " " + n);
      c.setAttribute("aria-pressed", filter.status === k ? "true" : "false");
      c.onclick = function () { filter.status = filter.status === k ? null : k; render(); };
      box.appendChild(c);
    });
  }

  function renderList() {
    var root = $("#list"); root.innerHTML = "";
    var any = false;
    PHASES.forEach(function (p) {
      var all = ITEMS.filter(function (i) { return i.phase === p.id; });
      var shown = all.filter(matches);
      if (!shown.length) return;
      any = true;
      var d = el("details", "phase"); d.open = true;
      var done = all.filter(function (i) { return state.done[i.id]; }).length;
      var s = el("summary"); s.appendChild(el("span", "", p.name));
      s.appendChild(el("span", "cnt", done + "/" + all.length));
      d.appendChild(s);
      shown.forEach(function (it) {
        var row = el("div", "item" + (state.done[it.id] ? " done" : ""));
        var cb = el("input"); cb.type = "checkbox"; cb.checked = !!state.done[it.id];
        cb.setAttribute("aria-label", it.title);
        cb.onchange = function () { state.done[it.id] = cb.checked; save(); render(); };
        row.appendChild(cb);
        var body = el("div");
        body.appendChild(el("span", "t", it.id + ". " + it.title));
        var meta = el("div", "meta");
        meta.appendChild(el("span", "tag s-" + it.status, LABEL[it.status]));
        meta.appendChild(el("span", "src src-" + it.src, SOURCES[it.src]));
        meta.appendChild(el("span", "", it.cat));
        if (it.newCode) meta.appendChild(el("span", "code", "เสนอ: " + it.newCode));
        if (it.refs && it.refs !== "—") meta.appendChild(el("span", "code", it.refs));
        body.appendChild(meta);
        if (it.note) body.appendChild(el("div", "note", it.note));
        var ta = el("input", "noted"); ta.type = "text"; ta.placeholder = "บันทึกของทีม / คำตอบจากอาจารย์…";
        ta.value = state.notes[it.id] || "";
        ta.onchange = function () { state.notes[it.id] = ta.value; save(); };
        body.appendChild(ta);
        row.appendChild(body);
        d.appendChild(row);
      });
      root.appendChild(d);
    });
    if (!any) root.appendChild(el("div", "empty", "ไม่พบรายการที่ตรงกับตัวกรอง"));
  }

  function renderConflicts() {
    var tb = $("#conflicts tbody"); tb.innerHTML = "";
    CONFLICTS.forEach(function (c) {
      var tr = el("tr");
      [c.n, c.title, c.old, c.neu, c.impact].forEach(function (v) { tr.appendChild(el("td", "", String(v))); });
      tb.appendChild(tr);
    });
  }

  function render() { renderStats(); renderList(); }

  $("#q").oninput = function (e) { filter.q = e.target.value; renderList(); };
  var srcSel = $("#src");
  Object.keys(SOURCES).forEach(function (k) {
    var n = ITEMS.filter(function (i) { return i.src === k; }).length;
    var o = el("option", "", SOURCES[k] + " (" + n + ")"); o.value = k; srcSel.appendChild(o);
  });
  srcSel.onchange = function (e) { filter.src = e.target.value; renderList(); };
  $("#hideDone").onchange = function (e) { filter.hideDone = e.target.checked; renderList(); };
  $("#reset").onclick = function () {
    if (confirm("ล้างการติ๊กและบันทึกทั้งหมด?")) { state = { done: {}, notes: {} }; save(); render(); }
  };
  $("#export").onclick = function () {
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    var a = el("a"); a.href = URL.createObjectURL(blob); a.download = "checklist-progress.json"; a.click();
  };
  $("#import").onchange = function (e) {
    var f = e.target.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () { try { var j = JSON.parse(r.result); state = { done: j.done || {}, notes: j.notes || {} }; save(); render(); } catch (err) { alert("ไฟล์ไม่ถูกต้อง"); } };
    r.readAsText(f);
  };
  $("#print").onclick = function () { window.print(); };
  $("#theme").onclick = function () {
    var r = document.documentElement, cur = r.getAttribute("data-theme");
    var dark = cur ? cur === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    r.setAttribute("data-theme", dark ? "light" : "dark");
  };

  renderConflicts();
  render();
})();
