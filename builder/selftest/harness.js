// Program Builder self-test: the test environment. See ../selftest.html.
"use strict";
const selftest = (() => {
  const frame = document.getElementById("app");
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  // Lets the page finish what it is doing. Not setTimeout: a hidden tab slows that down to 1 s.
  const tick = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); });

  // ---------- Cases ----------
  // A group with `fresh` opens the builder again for each case, so its cases do not depend on each
  // other. In other groups the cases run in order and share the state.
  const groups = [];
  function group(id, title, setup, opts = {}) { groups.push({ id, title, setup, fresh: !!opts.fresh, cases: [] }); }
  function tc(id, title, fn) { groups[groups.length - 1].cases.push({ id, title, fn, status: "", error: "" }); }

  // ---------- Checks ----------
  class Fail extends Error {}
  class Skip extends Error {} // a case that cannot run here (grey, not red)
  function expect(cond, msg) { if (!cond) throw new Fail(msg); }
  // Compares values. The order of the keys in an object does not matter.
  function canon(v) {
    if (Array.isArray(v)) return v.map(canon);
    if (v && typeof v === "object") return Object.fromEntries(Object.keys(v).sort().filter(k => v[k] !== undefined).map(k => [k, canon(v[k])]));
    return v;
  }
  function firstDiff(a, e, path) {
    if (JSON.stringify(a) === JSON.stringify(e)) return null;
    if (a && e && typeof a === "object" && typeof e === "object" && Array.isArray(a) === Array.isArray(e)) {
      for (const k of new Set([...Object.keys(e), ...Object.keys(a)])) {
        const d = firstDiff(a[k], e[k], path + (Array.isArray(e) ? `[${k}]` : `.${k}`));
        if (d) return d;
      }
    }
    const cut = (v) => { const s = JSON.stringify(v); return s && s.length > 300 ? s.slice(0, 300) + "…" : String(s); };
    return `${path || "value"} expected ${cut(e)}, found ${cut(a)}`;
  }
  function eq(actual, expected, what) {
    const d = firstDiff(canon(actual), canon(expected), "");
    if (d) throw new Fail(`${what}: ${d}`);
  }
  async function waitFor(fn, what, ms = 3000) {
    const end = Date.now() + ms;
    for (;;) {
      let v = null;
      try { v = fn(); } catch (e) { /* not there yet */ }
      if (v) return v;
      if (Date.now() > end) throw new Fail(`Timed out waiting for: ${what}`);
      await sleep(20);
    }
  }

  // ---------- The stand-in storage ----------
  // One Map for the whole test page. It outlives a reload of the frame, as real storage does.
  const store = new Map();
  const control = { failWrites: false, breakInstall: false };
  const log = { dialogs: [], errors: [], keys: new Set() };
  function fakeStorage(map, record) {
    const use = (k) => { if (record) log.keys.add(String(k)); return String(k); };
    return {
      get length() { return map.size; },
      key: (i) => [...map.keys()][i] ?? null,
      getItem: (k) => { k = use(k); return map.has(k) ? map.get(k) : null; },
      setItem: (k, v) => { k = use(k); if (control.failWrites) throw new DOMException("Storage is full (self-test)", "QuotaExceededError"); map.set(k, String(v)); },
      removeItem: (k) => { map.delete(use(k)); },
      clear: () => map.clear()
    };
  }
  const saved = (key) => store.has(key) ? JSON.parse(store.get(key)) : null;

  // ---------- Files and the clipboard ----------
  const io = { downloads: [], nextFile: null, copied: null };
  function installIo(w) {
    const blobs = new Map();
    let n = 0;
    w.URL.createObjectURL = (blob) => { const u = `selftest-blob:${++n}`; blobs.set(u, blob); return u; };
    w.URL.revokeObjectURL = () => {};
    // A download is caught here instead of landing in the Downloads folder.
    const realA = w.HTMLElement.prototype.click;
    w.HTMLAnchorElement.prototype.click = function () {
      if (!this.hasAttribute("download")) return realA.call(this);
      const item = { name: this.getAttribute("download"), text: null };
      io.downloads.push(item);
      blobs.get(this.getAttribute("href")).text().then(t => { item.text = t; });
    };
    // A file picker gets the file that the case has put ready.
    w.HTMLInputElement.prototype.click = function () {
      if (this.type !== "file") return realA.call(this);
      if (!io.nextFile) { log.errors.push("A file picker opened that no case expected"); return; }
      const dt = new w.DataTransfer();
      dt.items.add(new w.File([io.nextFile.text], io.nextFile.name, { type: "application/json" }));
      io.nextFile = null;
      this.files = dt.files;
      this.dispatchEvent(new w.Event("change"));
    };
    stubClipboard(w);
  }
  function stubClipboard(w) {
    Object.defineProperty(w.navigator, "clipboard", { configurable: true, value: { writeText: (t) => { io.copied = t; return Promise.resolve(); } } });
  }
  async function download(what) {
    const item = await waitFor(() => io.downloads.find(d => d.text !== null), what || "a file download");
    io.downloads.length = 0;
    return item;
  }

  // Runs inside the frame before any line of the builder. Returns true only when the real storage is
  // out of reach; otherwise the frame turns the rest of the page into plain text and nothing runs.
  function install(w) {
    if (control.breakInstall) return false;
    const local = fakeStorage(store, true), session = fakeStorage(new Map(), true);
    Object.defineProperty(w, "localStorage", { configurable: true, value: local });
    Object.defineProperty(w, "sessionStorage", { configurable: true, value: session });
    if (w.localStorage !== local || w.sessionStorage !== session) return false;
    for (const name of ["alert", "confirm", "prompt"]) w[name] = (t) => { log.dialogs.push(`${name}(${t})`); return name === "confirm" ? false : null; };
    w.addEventListener("error", (e) => log.errors.push(e.message || "error"));
    w.addEventListener("unhandledrejection", (e) => log.errors.push(`Unhandled: ${e.reason && e.reason.message || e.reason}`));
    const real = w.console.error;
    w.console.error = (...a) => { log.errors.push(a.join(" ")); real.apply(w.console, a); };
    installIo(w);
    return true;
  }
  const HOOK = "<script>(function () { var ok = false; try { ok = parent.selftestInstall(window) === true; } catch (e) {} if (!ok) document.write('<plaintext>'); })();<" + "/script>";
  window.selftestInstall = install;

  // ---------- The frame ----------
  const W = () => frame.contentWindow;
  const D = () => frame.contentDocument;
  const $ = (sel, root) => (root || D()).querySelector(sel);
  const $$ = (sel, root) => [...(root || D()).querySelectorAll(sel)];
  let source = null;
  async function loadSource() {
    const res = await fetch(`index.html?run=${Date.now()}`, { cache: "no-store" });
    source = await res.text();
    expect(/<head>/.test(source), "builder/index.html has a <head> for the test environment");
  }
  function setFrame(put) {
    return new Promise((resolve) => { frame.onload = () => { frame.onload = null; resolve(); }; put(); });
  }
  const page = () => source.replace("<head>", () => "<head>" + HOOK);
  async function reload() {
    frame.style.width = "";
    await setFrame(() => { frame.srcdoc = page(); });
    await waitFor(() => W().startUp && $("#library").children.length > 0, "the builder to start", 8000);
  }
  // Opens the builder with these saved values: { storageKey: value }. A text is stored as it is.
  async function openBuilder(data = {}) {
    store.clear();
    control.failWrites = false;
    io.downloads.length = 0; io.nextFile = null; io.copied = null;
    for (const [k, v] of Object.entries(data)) store.set(k, typeof v === "string" ? v : JSON.stringify(v));
    await reload();
  }
  // Opens another page of the site in the frame (phone.html, GymLog in its own test mode).
  async function openPage(url, width) {
    frame.removeAttribute("srcdoc");
    frame.style.width = width ? `${width}px` : "";
    await setFrame(() => { frame.src = url; });
  }

  // ---------- Hands: click, type, choose ----------
  function visible(el) {
    if (!el || !el.isConnected) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && W().getComputedStyle(el).visibility !== "hidden";
  }
  const textOf = (el) => el.textContent.trim();
  function button(text, root) { return $$("button", root).find(b => visible(b) && textOf(b) === text) || null; }
  function byLabel(label, root) { return $$("[aria-label]", root).find(e => e.getAttribute("aria-label") === label && visible(e)) || null; }
  async function click(el, what) {
    if (typeof el === "string") { what = `"${el}"`; el = button(el, modal() || undefined); }
    expect(el, `Not found: ${what || "control"}`);
    expect(visible(el), `Not visible: ${what || textOf(el)}`);
    expect(!el.disabled, `Can not be used: ${what || textOf(el)}`);
    el.click();
    await tick();
  }
  async function clickLabel(label) { await click(byLabel(label), `"${label}"`); }
  // Types a value the way a person does: each change arrives as "input", leaving the box as "change".
  async function type(el, value, what) {
    if (typeof el === "string") { what = `the box "${el}"`; el = byLabel(el); }
    expect(el, `Not found: ${what || "text box"}`);
    el.focus();
    el.value = value;
    el.dispatchEvent(new (W().Event)("input", { bubbles: true }));
    el.dispatchEvent(new (W().Event)("change", { bubbles: true }));
    if (el.isConnected) el.dispatchEvent(new (W().Event)("blur"));
    await tick();
  }
  async function choose(el, value) {
    if (typeof el === "string") el = byLabel(el) || expect(false, `Not found: the list "${el}"`);
    el.value = value;
    expect(el.value === value, `The list has the choice "${value}"`);
    el.dispatchEvent(new (W().Event)("change", { bubbles: true }));
    await tick();
  }
  async function key(el, name, more = {}) {
    el.dispatchEvent(new (W().KeyboardEvent)("keydown", { key: name, bubbles: true, cancelable: true, ...more }));
    await tick();
  }
  const modal = () => $("#modal-overlay .modal");
  function dialog(title) {
    expect(modal(), `The dialog "${title}" is open`);
    eq(textOf($("h2", modal())), title, "Dialog title");
    return modal();
  }
  async function radio(label) {
    const opt = $$("label.opt", modal()).find(l => textOf(l).startsWith(label));
    expect(opt, `Not found: the choice "${label}"`);
    opt.querySelector("input").click();
    await tick();
  }
  async function stepper(label, times) { for (let i = 0; i < Math.abs(times); i++) await click(byLabel(`${times > 0 ? "Increase" : "Decrease"} ${label}`, modal()), label); }
  async function menu(anchor, item) {
    if (typeof anchor === "string") anchor = byLabel(anchor) || expect(false, `Not found: the menu "${anchor}"`);
    await click(anchor);
    const found = $$("#menu .menu-item").find(b => textOf(b) === item);
    expect(found, `Menu item "${item}" (the menu shows: ${$$("#menu .menu-item").map(textOf).join(", ")})`);
    await click(found, item);
  }
  const notice = () => $("#notice") ? textOf($("#notice")) : "";

  // ---------- Always-on checks (CHK), after every case ----------
  const guards = {
    "CHK-01": { title: "No browser alert(), confirm() or prompt()", fails: [] },
    "CHK-02": { title: "No error in the builder's console", fails: [] },
    "CHK-03": { title: "Dates and weights in the house style (no yyyy-mm-dd or lb on screen)", fails: [] },
    "CHK-04": { title: "No \"undefined\", \"NaN\", \"null\" or \"[object\" on screen", fails: [] },
    "CHK-05": { title: "Only storage keys that start with builder_", fails: [] },
    "CHK-06": { title: "What is saved is valid and equals what is open (nothing is lost at the next start)", fails: [] },
    "CHK-07": { title: "The page itself never scrolls sideways", fails: [] }
  };
  function screenText() {
    const boxes = $$("input, textarea").filter(visible).map(i => i.value);
    return D().body.innerText + "\n" + boxes.join("\n");
  }
  function checkScreen(where) {
    const text = screenText();
    const iso = text.match(/\b\d{4}-\d{2}-\d{2}\b/) || text.match(/\d\s*lbs?\b/i);
    if (iso) guards["CHK-03"].fails.push(`${where}: "${iso[0]}" on screen`);
    const bad = text.match(/\b(undefined|NaN|null)\b|\[object/);
    if (bad) guards["CHK-04"].fails.push(`${where}: "${bad[0]}" on screen`);
    const de = D().documentElement;
    if (de.scrollWidth > de.clientWidth + 1) guards["CHK-07"].fails.push(`${where}: page is ${de.scrollWidth} px wide`);
  }
  function checkSaved(where) {
    const w = W();
    if (control.failWrites || !w.draftSaved) return;
    const bad = (t) => guards["CHK-06"].fails.push(`${where}: ${t}`);
    const list = saved("builder_programs_v2") || [];
    // cleanLibraryEntry is the check the builder runs at its next start: what fails it disappears.
    list.forEach(e => {
      const name = e.name;
      if (!w.cleanLibraryEntry(JSON.parse(JSON.stringify(e)))) bad(`the program "${name}" would be refused at the next start`);
      else if (!w.idsAreUnique(e.program)) bad(`the program "${name}" has an id twice`);
    });
    const d = firstDiff(canon(list), canon(JSON.parse(JSON.stringify(w.library))), "library");
    if (d) bad(`saved and open library differ: ${d}`);
    const profs = saved("builder_profiles_v1") || [];
    profs.forEach(p => { if (!w.cleanProfile(p)) bad(`the athlete "${p.name}" would be refused at the next start`); });
    if (JSON.stringify(profs) !== JSON.stringify(w.profiles)) bad("saved and open athletes differ");
  }
  function runGuards(where) {
    if (log.dialogs.length) guards["CHK-01"].fails.push(`${where}: ${log.dialogs.join(", ")}`);
    if (log.errors.length) guards["CHK-02"].fails.push(`${where}: ${log.errors.join(" | ")}`);
    const keys = [...log.keys].filter(k => !k.startsWith("builder_"));
    if (keys.length) guards["CHK-05"].fails.push(`${where}: ${keys.join(", ")}`);
    log.dialogs.length = 0; log.errors.length = 0; log.keys.clear();
    if (!W() || !W().startUp) return;   // another page (phone.html, GymLog) is in the frame
    checkScreen(where);
    checkSaved(where);
  }

  // ---------- The real storage (ISO-01) ----------
  function realStorage() {
    const out = {};
    for (const [label, area] of [["local", localStorage], ["session", sessionStorage]]) {
      Object.keys(area).filter(k => !k.startsWith("gymtest")).forEach(k => { out[`${label}:${k}`] = area.getItem(k); });
    }
    return out;
  }
  // GymLog's own test mode (used by XGL) saves under "gymtest" names.
  function clearGymLogTestKeys() {
    for (const area of [localStorage, sessionStorage]) Object.keys(area).filter(k => k.startsWith("gymtest")).forEach(k => area.removeItem(k));
  }

  // ---------- Runner ----------
  const iso01 = { id: "ISO-01", title: "A test run leaves the real data unchanged", status: "", error: "" };
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rowHTML = (c) => `<div class="row ${c.status}"><span class="st">${{ pass: "✓", fail: "✗", skip: "–", run: "…" }[c.status] || ""}</span><span class="id">${c.id}</span><span class="t">${esc(c.title)}</span>${c.error ? `<span class="err">${esc(c.error)}</span>` : ""}</div>`;
  const guardRows = () => Object.entries(guards).map(([id, g]) => ({ id, title: g.title, status: g.status || "", error: g.fails.slice(0, 5).join("\n") }));
  const only = (new URLSearchParams(location.search).get("only") || "").split(",").filter(Boolean);
  const active = () => groups.filter(g => only.length === 0 || only.includes(g.id));
  function draw() {
    document.getElementById("results").innerHTML =
      active().map(g => `<div class="group">${g.id} · ${esc(g.title)}</div>` + g.cases.map(rowHTML).join("")).join("") +
      `<div class="group">CHK · Checked after every case</div>` + guardRows().map(rowHTML).join("") +
      `<div class="group">ISO · After the run</div>` + rowHTML(iso01);
  }
  async function runGroup(g) {
    let stop = null;   // { status, error } for the cases that can not run any more
    const failed = (e, c) => ({ status: e instanceof Skip ? "skip" : "fail", error: e instanceof Fail || e instanceof Skip ? e.message : `Script error: ${e && e.stack || e}`, c });
    const setup = async () => { try { await g.setup(); return null; } catch (e) { const f = failed(e); if (f.status === "fail") f.error = `Start of the group failed: ${f.error}`; return f; } };
    if (!g.fresh) stop = await setup();
    for (const c of g.cases) {
      if (g.fresh) stop = await setup();
      if (stop) { c.status = stop.status; c.error = stop.error; draw(); continue; }
      c.status = "run"; draw();
      try { await c.fn(); c.status = "pass"; }
      catch (e) {
        Object.assign(c, { status: failed(e).status, error: failed(e).error });
        if (!g.fresh) stop = { status: c.status, error: c.status === "skip" ? c.error : `${c.id} failed` };
      }
      try { runGuards(c.id); } catch (e) { guards["CHK-02"].fails.push(`${c.id}: the checks could not run: ${e.message}`); }
      draw();
    }
  }
  async function run() {
    const btn = document.getElementById("runAll");
    btn.disabled = true;
    document.getElementById("copy").disabled = true;
    window.selftestResult = null;
    const started = Date.now();
    groups.forEach(g => g.cases.forEach(c => { c.status = ""; c.error = ""; }));
    Object.values(guards).forEach(g => { g.fails = []; g.status = ""; });
    iso01.status = ""; iso01.error = "";
    clearGymLogTestKeys();
    const before = realStorage();
    draw();
    let version = "?";
    try {
      await loadSource();
      version = (source.match(/BUILDER_VERSION = '([^']+)'/) || [])[1] || "?";
      document.getElementById("appVersion").textContent = `Builder: ${version}`;
      for (const g of active()) await runGroup(g);
    } catch (e) { iso01.error = `Run stopped: ${e.message}`; }
    await openPage("about:blank");
    store.clear();
    clearGymLogTestKeys();
    const after = realStorage();
    const changed = [...new Set([...Object.keys(before), ...Object.keys(after)])].filter(k => before[k] !== after[k]);
    if (changed.length) iso01.error = [`Changed: ${changed.join(", ")}`, iso01.error].filter(Boolean).join("\n");
    iso01.status = iso01.error ? "fail" : "pass";
    Object.values(guards).forEach(g => { g.status = g.fails.length ? "fail" : "pass"; });
    draw();

    const rows = [...active().flatMap(g => g.cases), ...guardRows(), iso01];
    const n = (s) => rows.filter(r => r.status === s).length;
    const line = `${n("pass")} / ${rows.length} passed${n("skip") ? ` · ${n("skip")} skipped` : ""}${only.length ? ` · only ${only.join(", ")}` : ""} · ${version} · ${Math.round((Date.now() - started) / 1000)} s`;
    const total = document.getElementById("total");
    total.textContent = line;
    total.className = "total " + (n("fail") ? "fail" : "pass");
    const report = [`Program Builder self-test: ${line}`, `${new Date().toLocaleString("en-GB")} · ${navigator.userAgent}`]
      .concat(rows.map(r => `${r.status.toUpperCase()} ${r.id} ${r.title}${r.status !== "pass" && r.error ? ` — ${r.error}` : ""}`)).join("\n");
    window.selftestResult = { line, passed: n("pass"), total: rows.length, failed: rows.filter(r => r.status === "fail").map(r => ({ id: r.id, error: r.error })), skipped: n("skip"), report };
    document.getElementById("copy").disabled = false;
    btn.disabled = false;
  }
  function start() {
    document.getElementById("runAll").addEventListener("click", run);
    document.getElementById("copy").addEventListener("click", async (e) => {
      try { await navigator.clipboard.writeText(window.selftestResult.report); e.target.textContent = "Copied"; }
      catch (err) { e.target.textContent = "Copy failed"; }
      setTimeout(() => { e.target.textContent = "Copy results"; }, 2000);
    });
    draw();
    if (/[?&]auto\b/.test(location.search)) run();
  }

  return {
    start, group, tc, Fail, Skip, expect, eq, waitFor, sleep, tick, store, saved, control, io, download, stubClipboard, clearGymLogTestKeys,
    forgetKeys: () => log.keys.clear(),
    W, D, $, $$, frame, setFrame, page, source: () => source, reload, openBuilder, openPage, visible, textOf, button, byLabel,
    click, clickLabel, type, choose, key, modal, dialog, radio, stepper, menu, notice, screenText, checkScreen
  };
})();
