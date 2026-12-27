// Program Builder self-test: the test cases. IDs, steps and expected results are in
// private docs/Program Builder/Program Builder Test Cases.md; change both together.
"use strict";
(() => {
  const {
    group, tc, Skip, expect, eq, waitFor, sleep, tick, store, saved, control, io, download, stubClipboard, clearGymLogTestKeys,
    W, D, $, $$, setFrame, page, source, reload, openBuilder, openPage, visible, textOf, button, byLabel,
    click, clickLabel, type, choose, key, modal, dialog, radio, stepper, menu, notice, screenText, checkScreen
  } = selftest;
  const T = testData, copy = T.copy;

  // ---------- Reading what is saved and what is on screen ----------
  const PROGRAMS = "builder_programs_v2", PROFILES = "builder_profiles_v1", RESULTS = "builder_results_v1", NAMES = "builder_exercise_list_v1";
  const library = () => saved(PROGRAMS);
  const entry = (name) => library().find(e => e.name === name) || expect(false, `"${name}" is in the library (it holds: ${library().map(e => e.name).join(", ")})`);
  const prog = (name) => entry(name).program;
  const open = () => library().find(e => e.id === W().currentId).program;                 // the program in the editor
  const phase = () => open().phases[W().phaseIndex];
  const ex = (name) => phase().workouts.flatMap(w => w.exercises).find(e => e.name === name) || expect(false, `"${name}" is in the program`);
  const values = (name, field, k = 0) => ex(name).weeks.map(w => w.groups[k] ? w.groups[k][field] : undefined);   // one value per week
  const edited = (name) => ex(name).weeks.map(w => w.edited);
  const names = (wi = 0) => phase().workouts[wi].exercises.map(e => e.name);

  const boxes = (name) => $$("#grid .ex").filter(b => textOf($(".ex-name", b)) === name);
  // What the grid shows for an exercise: per box (week) its lines, such as "A1 3 × 8 | 60 kg".
  const grid = (name) => boxes(name).map(b => $$(".ex-group", b).map(l => {
    const label = $(".ex-label", l);
    return (label ? textOf(label) + " " : "") + textOf($(".ex-scheme", l)) + " | " + textOf($(".ex-load", l));
  }).join(" / ") + ($(".ex-edited", b) ? " (edited)" : ""));
  const weekHeads = () => $$("#grid thead th").map(textOf);
  const tabs = () => $$("#phases .phase-tab").map(t => textOf($("b", t)) + ": " + textOf($("span", t)));

  // ---------- Finding the way around ----------
  const row = (name) => $$("#library .lib-row").find(r => textOf($("b", r)) === name) || expect(false, `"${name}" is in the Library list`);
  // (Not clicked when it is selected already: two quick clicks would open it.)
  async function select(name) { if (!row(name).classList.contains("sel")) await click(row(name), name); }
  async function edit(name) {   // a double click opens the editor
    if ($("#library").hidden) await toLibrary();
    await click(row(name), name);
    if (!$("#library").hidden) await click(row(name), name);
    expect(visible($("#name-input")), "The editor is open");
    eq($("#name-input").value, name, "Program in the editor");
  }
  async function toLibrary() { await click(button("Library", $("#header")), "Library"); }
  async function panel(name) { await click(boxes(name)[0], name); expect(!$("#detail").hidden, "The settings panel is open"); }
  const tab = async (name) => click($$("#phases .phase-tab").find(t => textOf($("b", t)) === name), `the phase ${name}`);
  const phaseMenu = async (item) => menu($("#phases .icon-btn"), item);
  const editorMenu = async (item) => menu("More actions for this program", item);
  const importMenu = async (item, file) => {
    if (file !== undefined) io.nextFile = { name: "selftest.json", text: typeof file === "string" ? file : JSON.stringify(file) };
    await menu(button("Import", $("#library")), item);
  };

  // ---------- The boxes of the settings panel ----------
  const load = (week, value, unit = "kg", k = 1) => type(`Load in ${unit}, Week ${week}, set group ${k}`, value);
  const loadBox = (week, unit = "kg", k = 1) => byLabel(`Load in ${unit}, Week ${week}, set group ${k}`);
  async function openReps(week, k) {   // a later week shows its sets and reps as text until it is clicked
    const b = $$("#detail .sr-btn").find(x => x.getAttribute("aria-label").startsWith(`Sets and reps, Week ${week}, set group ${k}:`));
    if (b) await click(b);
  }
  async function sets(week, value, k = 1) { await openReps(week, k); await type(`Sets, Week ${week}, set group ${k}`, value); }
  async function reps(week, value, k = 1) { await openReps(week, k); await type(`Reps (a number, or a range such as 8-10), Week ${week}, set group ${k}`, value); }
  const loadType = (text) => click(button(text, $('#detail [aria-label="Load type"]')), `load type ${text}`);
  const progression = (kind, k = 1) => choose(`Change of the load each week, set group ${k}`, kind);
  const amount = (value, k = 1) => type(`Amount each week, set group ${k}`, value);
  async function refused(action, message, read) {   // a wrong value: a message, and nothing changes
    const before = JSON.stringify(library());
    if ($("#notice")) $("#notice").remove();
    await action();
    eq(notice(), message, "Message");
    eq(JSON.stringify(library()), before, "The saved library after a refused value");
    if (read) read();
  }

  const seed = (programs, more = {}) => ({ [PROGRAMS]: programs, [NAMES]: T.LIST, builder_lastexport_v1: new Date().toISOString(), ...more });
  const template = (p) => T.ENTRY("tpl1", "template", p);
  const withAthlete = (programs) => seed(programs, { [PROFILES]: [T.athlete()] });

  // =====================================================================
  // ISO: the test environment keeps away from real data
  // =====================================================================
  group("ISO", "The real data is never touched", () => openBuilder(seed([template(T.editTest())])), { fresh: true });
  tc("ISO-02", "The builder in the frame cannot reach the real storage", async () => {
    const KEY = "selftest_builder_probe";
    localStorage.setItem(KEY, "kept");
    try {
      eq(W().localStorage.getItem(KEY), null, "The real key, read inside the frame");
      W().localStorage.setItem(KEY + "2", "x");
      W().localStorage.removeItem(KEY);
      W().sessionStorage.setItem(KEY + "2", "x");
      eq([localStorage.getItem(KEY), localStorage.getItem(KEY + "2"), sessionStorage.getItem(KEY + "2")], ["kept", null, null], "The real storage afterwards");
      await edit("Edit Test");
      await type($("#name-input"), "Changed in the test", "the program name");
      eq(library()[0].name, "Changed in the test", "Name in the stand-in storage");
      expect(!(localStorage.getItem(PROGRAMS) || "").includes("Changed in the test"), "The edit is not in the real library");
    } finally { localStorage.removeItem(KEY); store.delete(KEY + "2"); }
    selftest.forgetKeys();   // the probe keys above do not count for CHK-05
  });
  tc("ISO-03", "Without the stand-in storage the builder does not start", async () => {
    control.breakInstall = true;
    try {
      await setFrame(() => { selftest.frame.srcdoc = page(); });
      eq([typeof W().startUp, typeof W().library], ["undefined", "undefined"], "The builder's code in the frame");
    } finally { control.breakInstall = false; }
  });
  tc("ISO-04", "The builder holds no test code", async () => {
    expect(!/selftest|test mode/i.test(source()), "builder/index.html does not mention the self-test");
  });

  // =====================================================================
  // LIB: the Library (cases run in order)
  // =====================================================================
  group("LIB", "Library", () => openBuilder());
  tc("LIB-01", "First visit: an empty library", async () => {
    const text = screenText();
    for (const t of ["No templates yet", "No athletes yet", "Last backup: never", `Program Builder ${W().BUILDER_VERSION}`]) expect(text.includes(t), `The Library shows "${t}"`);
    eq(library(), [], "Saved library");
  });
  tc("LIB-02", "New template", async () => {
    await click(button("New template"), "New template");
    dialog("New template");
    await type("Template name", "  ");
    await click("Create");
    expect(screenText().includes("Enter a name."), "A blank name is refused");
    await type("Template name", "Alpha");
    await stepper("Weeks", 1);
    await stepper("Workouts / week", -1);
    await click("Create");
    expect(!modal() && $("#library").hidden, "The editor opens");
    eq(entry("Alpha").kind, "template", "Kind");
    eq([open().phases.length, phase().weeks, phase().workoutsPerWeek, phase().workouts.length], [1, 5, 2, 2], "Phases, weeks, workouts per week, workouts");
    eq(weekHeads(), ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"], "Week headings");
    eq($$("#grid .band .t").map(textOf), ["Workout 1", "Workout 2"], "Workout bands");
    expect(button("Use for athlete", $("#header")) && !button("Export for GymLog", $("#header")), "A template offers Use for athlete, not Export for GymLog");
  });
  tc("LIB-03", "One click selects, a double click opens", async () => {
    await toLibrary();
    await sleep(420);   // longer than the double-click time
    await click(row("Alpha"), "Alpha");
    expect(!$("#library").hidden, "One click stays in the Library");
    expect(row("Alpha").classList.contains("sel"), "The row is selected");
    await click(row("Alpha"));
    expect($("#library").hidden, "The second click opens the editor");
  });
  tc("LIB-04", "Rename and Duplicate", async () => {
    await toLibrary();
    await menu("More actions for Alpha", "Rename");
    dialog("Rename program");
    await type("Program name", "Beta");
    await click("Save");
    eq([entry("Beta").name, entry("Beta").program.name], ["Beta", "Beta"], "Both names");
    await menu("More actions for Beta", "Duplicate");
    eq(library().map(e => e.name), ["Beta", "Beta copy"], "Library");
    expect(library()[0].id !== library()[1].id, "The copy has its own id");
    eq({ ...prog("Beta copy"), name: "" }, { ...prog("Beta"), name: "" }, "The copy's contents");
  });
  tc("LIB-05", "Reload keeps everything and starts on the Library", async () => {
    const before = JSON.stringify(library());
    await reload();
    eq(JSON.stringify(library()), before, "Library after a reload");
    expect(!$("#library").hidden && $("#workspace").hidden, "The builder starts on the Library");
    row("Beta"); row("Beta copy");
  });
  tc("LIB-06", "Delete, also the last one", async () => {
    await select("Beta copy");
    await menu("More actions for Beta copy", "Delete");
    dialog('Delete "Beta copy"?');
    await click("Cancel");
    eq(library().length, 2, "Programs after Cancel");
    for (const name of ["Beta copy", "Beta"]) {
      await select(name);
      await menu(`More actions for ${name}`, "Delete");
      await click("Delete");
      expect(!library().some(e => e.name === name), `${name} is deleted`);
    }
    await reload();
    eq(library(), [], "An emptied library stays empty after a reload");
    expect(screenText().includes("No templates yet"), "The Library says it is empty");
  });
  tc("LIB-07", "Templates by name, an athlete's programs newest first", async () => {
    const on = (day) => ({ modified: `2026-12-${day}T10:00:00.000Z` });
    const tpl = (id, name, day) => T.ENTRY(id, "template", { ...T.editTest(), name }, on(day));
    const own = (id, name, day) => T.ENTRY(id, "program", { ...T.block(), name, resultsId: `bp_sorting${id}` }, on(day));
    await openBuilder(withAthlete([
      tpl("t1", "Block 10", "09"), tpl("t2", "block 2", "01"), tpl("t3", "Zebra", "20"), tpl("t4", "Block 1", "03"), tpl("t5", "alpha", "05"),
      own("p1", "A older", "02"), own("p2", "B newer", "08")
    ]));
    const order = ["alpha", "Block 1", "block 2", "Block 10", "Zebra"];
    const shown = () => $$("#library .lib-row:not([data-ath]) b").map(textOf);
    await select("Test Athlete");   // also shows the athlete's programs
    eq(shown(), [...order, "B newer", "A older"], "The Library");
    await click(button("Program from template", $("#library")), "Program from template");
    const list = $$("select", dialog("New program for an athlete"))[0];
    eq([...list.options].map(textOf), order, "The templates in New program for an athlete");
    await click("Cancel");
    await select("Zebra");
    await menu("More actions for Zebra", "Rename");
    await type("Program name", "Block 3");
    await click("Save");
    eq(shown().slice(0, 5), ["alpha", "Block 1", "block 2", "Block 3", "Block 10"], "After a rename");
  });

  // =====================================================================
  // EDT: editing a program
  // =====================================================================
  group("EDT", "Editing exercises", async () => { await openBuilder(seed([template(T.editTest())])); await edit("Edit Test"); }, { fresh: true });
  const addBox = (wi) => $(`#grid .add-input[data-wi="${wi}"]`);
  async function typeAdd(wi, text) { const b = addBox(wi); b.focus(); b.value = text; b.dispatchEvent(new (W().Event)("input", { bubbles: true })); await tick(); return b; }
  const addMenu = () => $$("#add-menu button").map(textOf);
  tc("EDT-01", "Add a new exercise", async () => {
    const box = await typeAdd(1, "Test Lunge");
    eq(addMenu(), ['Create "Test Lunge"'], "Choices");
    await key(box, "Enter");
    eq(names(1), ["Test Row", "Test Lunge"], "Workout 2");
    eq(ex("Test Lunge").weeks, Array(4).fill({ included: true, edited: false, groups: [T.G()] }), "3 × 10, no load, 90 s rest in every week");
    eq(grid("Test Lunge"), Array(4).fill("3 × 10 | Set load"), "Grid");
    eq(saved(NAMES), [...T.LIST, "Test Lunge"], "Exercise List");
    eq(textOf($("#detail .ph b")), "Test Lunge", "The settings panel opens on it");
    expect(D().activeElement === addBox(1), "The cursor is back in the Add exercise box");
  });
  tc("EDT-02", "Add an exercise from the Exercise List", async () => {
    const box = await typeAdd(1, "test S");
    eq(addMenu(), ["Test Squat", 'Create "test S"'], "Choices");
    await key(box, "ArrowDown"); await key(box, "ArrowUp"); await key(box, "Enter");
    eq(names(1), ["Test Row", "Test Squat"], "Workout 2");
    await typeAdd(1, "TEST BENCH");
    eq(addMenu(), ["Test Bench"], "The same name in capitals is not offered as new");
    await key(addBox(1), "Escape");
    eq([addMenu(), addBox(1).value], [[], ""], "Escape closes the choices and empties the box");
    eq(saved(NAMES), T.LIST, "The Exercise List has no duplicates");
  });
  tc("EDT-03", "A value in Week 1 goes to every week", async () => {
    await panel("Test Squat");
    await load(1, "102,5");
    await sets(1, "5");
    await reps(1, "6-8");
    eq([values("Test Squat", "load"), values("Test Squat", "sets"), values("Test Squat", "reps"), values("Test Squat", "repsMax")], [Array(4).fill(102.5), Array(4).fill(5), Array(4).fill(6), Array(4).fill(8)], "Load, sets, reps and range per week");
    eq(grid("Test Squat"), Array(4).fill("5 × 6–8 | 102.5 kg"), "Grid");
    eq(values("Test Bench", "load"), Array(4).fill(60), "Test Bench is not changed");
  });
  tc("EDT-04", "A value in a later week changes that week only", async () => {
    await panel("Test Squat");
    await load(3, "110");
    await sets(3, "2");
    eq([values("Test Squat", "load"), values("Test Squat", "sets"), edited("Test Squat")], [[100, 100, 110, 100], [3, 3, 2, 3], [false, false, true, false]], "Loads, sets, edited");
    eq(grid("Test Squat")[2], "2 × 5 | 110 kg (edited)", "Week 3 in the grid");
    await sets(3, "3");
    await load(3, "100");
    eq(edited("Test Squat")[2], false, "Typing the old values back clears the mark");
    await load(3, "110");
    await clickLabel("Use the Week 1 and progression values again for Week 3");
    eq([values("Test Squat", "load"), edited("Test Squat")], [Array(4).fill(100), Array(4).fill(false)], "After the reset arrow");
  });
  tc("EDT-05", "Wrong values are refused", async () => {
    await panel("Test Squat");
    const S = "Sets must be a whole number from 1 to 99.", R = "Reps must be a whole number from 1 to 999, or a range such as 8-10.";
    for (const v of ["0", "100", "2.5", "", "x"]) await refused(() => sets(1, v), S, () => eq(byLabel("Sets, Week 1, set group 1").value, "3", "The box"));
    for (const v of ["0", "1000", "five"]) await refused(() => reps(1, v), R);
    await refused(() => reps(1, "10-8"), "In a rep range, the second number must be larger than the first.");
    for (const v of ["2001", "-5", "abc", "1e3"]) await refused(() => load(1, v), "Load must be a number from 0 to 2000 (kg), or left blank.", () => eq(loadBox(1).value, "100", "The box"));
    for (const v of ["8.3", "11", "0", "0.5"]) await refused(() => type("Target RPE, set group 1", v), "Target RPE must be a number from 1 to 10 in steps of 0.5, or left blank.");
  });
  tc("EDT-06", "Change the load type", async () => {
    await panel("Test Squat");
    await load(3, "110");
    await loadType("%");
    dialog("Change load type?");
    await click("Cancel");
    eq(values("Test Squat", "loadType"), Array(4).fill("kg"), "After Cancel");
    await loadType("%");
    await radio("Keep the edited weeks");
    await click("Change");
    eq([values("Test Squat", "loadType"), values("Test Squat", "load")], [["pct", "pct", "kg", "pct"], [null, null, 110, null]], "Keep the edited weeks");
    await loadType("RPE");
    await radio("Clear the edited weeks too");
    await click("Change");
    eq([values("Test Squat", "loadType"), values("Test Squat", "load"), edited("Test Squat")], [Array(4).fill("rpe"), Array(4).fill(null), Array(4).fill(false)], "Clear the edited weeks too");
    for (const v of ["8.3", "0", "11"]) await refused(() => load(1, v, "RPE"), "RPE must be a number from 1 to 10 in steps of 0.5, or left blank.");
    await load(1, "8,5", "RPE");
    eq(grid("Test Squat")[0], "3 × 5 | RPE 8.5", "Grid (half steps, a comma works)");
    await loadType("RIR");
    await click("Change");
    await load(1, "1,5", "RIR");
    eq([values("Test Squat", "load"), grid("Test Squat")[3]], [Array(4).fill(1.5), "3 × 5 | RIR 1.5"], "RIR keeps half steps");
  });
  tc("EDT-07", "Rest, target, set type, tempo and pause", async () => {
    await panel("Test Squat");
    await type("Rest in minutes, set group 1", "2,5");
    await type("Target RPE, set group 1", "8.5");
    eq(grid("Test Squat")[1], "3 × 5 @ RPE 8.5 | 100 kg", "RPE target in the grid");
    await click(button("RIR", $("#detail .tgt")), "RIR");
    eq([ex("Test Squat").weeks[0].groups[0].rpe, ex("Test Squat").weeks[0].groups[0].rir], [null, null], "The number is not carried over to RIR");
    await type("Target RIR, set group 1", "2");
    for (const t of ["+ Set type", "+ Tempo", "+ Pause"]) await click(button(t, $("#detail")), t);
    await choose("Set type, set group 1", "top");
    await type("Tempo, set group 1", "3-1-1-0");
    await type("Pause in seconds, set group 1", "2");
    await refused(() => type("Pause in seconds, set group 1", "31"), "Pause must be a whole number of seconds from 0 to 30.");
    const want = T.G({ sets: 3, reps: 5, load: 100, rest: 150, rir: 2, setType: "top", tempo: "3-1-1-0", pause: 2 });
    eq(ex("Test Squat").weeks.map(w => w.groups[0]), Array(4).fill(want), "Every week");
    const box = textOf(boxes("Test Squat")[3]);
    for (const t of ["3 × 5 @ RIR 2", "Top", "Tempo 3-1-1-0 · 2 s pause"]) expect(box.includes(t), `The grid shows "${t}"`);
    await clickLabel("Remove Tempo");
    eq(values("Test Squat", "tempo"), Array(4).fill(null), "Tempo after its cross");
  });
  tc("EDT-08", "Set groups: add, leave out of a week, delete", async () => {
    await panel("Test Squat");
    await click(button("+ Add set group", $("#detail")), "+ Add set group");
    eq(ex("Test Squat").weeks.map(w => w.groups.length), [2, 2, 2, 2], "Set groups per week");
    eq(ex("Test Squat").weeks[0].groups[1], T.G({ sets: 3, reps: 5, rest: 180 }), "The new group copies sets, reps and rest, not the load");
    await load(1, "80", "kg", 2);
    await clickLabel("Leave set group 2 out of Week 4");
    eq([values("Test Squat", "off", 1), edited("Test Squat")], [[false, false, false, true], Array(4).fill(false)], "Left out of Week 4, which is not \"edited\"");
    eq(grid("Test Squat").slice(2), ["3 × 5 | 100 kg / 3 × 5 | 80 kg", "3 × 5 | 100 kg"], "Weeks 3 and 4 in the grid");
    await click($("#detail .ps-fold"), "set group 1");
    expect(byLabel("Leave set group 1 out of Week 4").disabled, "The only set group of a week can not be left out");
    await click(button("Delete", $("#detail")), "Delete");
    dialog("Delete set group 1?");
    await click("Delete");
    eq([values("Test Squat", "load"), ex("Test Squat").weeks.map(w => w.included), values("Test Squat", "off")], [Array(4).fill(80), [true, true, true, false], Array(4).fill(false)], "Week 4 had only the deleted group, so the exercise leaves it");
  });
  tc("EDT-09", "A note for one week", async () => {
    await panel("Test Squat");
    await clickLabel("Add a note for Week 2, set group 1");
    await type("Note for Week 2, set group 1", "Belt on\nlast set");
    eq([values("Test Squat", "note"), edited("Test Squat")], [[null, "Belt on last set", null, null], Array(4).fill(false)], "Notes (a line break becomes a space), and the week is not \"edited\"");
    await waitFor(() => textOf(boxes("Test Squat")[1]).includes("Belt on last set"), "the note in the grid");
    await load(1, "105");
    eq(values("Test Squat", "note"), [null, "Belt on last set", null, null], "The note stays when Week 1 changes");
  });
  tc("EDT-10", "Move and delete an exercise", async () => {
    await panel("Test Bench");
    expect(byLabel("Move down in the workout") === null || byLabel("Move down in the workout").disabled, "The last exercise can not move down");
    await clickLabel("Move up in the workout");
    eq(names(), ["Test Bench", "Test Squat"], "Order");
    await click(button("Delete exercise", $("#detail")), "Delete exercise");
    dialog("Delete Test Bench?");
    await click("Cancel");
    eq(names().length, 2, "Exercises after Cancel");
    await click(button("Delete exercise", $("#detail")), "Delete exercise");
    await click("Delete");
    eq([names(), $("#detail").hidden], [["Test Squat"], true], "Deleted, and the panel closes");
  });
  tc("EDT-11", "Take an exercise out of a week and put it back", async () => {
    await panel("Test Squat");
    await load(2, "110");
    await clickLabel("Remove from Week 2");
    eq([ex("Test Squat").weeks.map(w => w.included), boxes("Test Squat").length], [[true, false, true, true], 3], "Weeks and boxes in the grid");
    await clickLabel("Add to Week 2");
    eq([values("Test Squat", "load"), edited("Test Squat")], [Array(4).fill(100), Array(4).fill(false)], "It comes back with the progression value");
    for (const w of [2, 3, 4]) await clickLabel(`Remove from Week ${w}`);
    await clickLabel("Remove from Week 1");
    dialog("Delete Test Squat?");
    await click("Delete");
    eq(names(), ["Test Bench"], "Out of the last week means deleted, after asking");
  });
  tc("EDT-12", "Remove a workout from a week and restore it", async () => {
    await click($$("#grid button").filter(b => textOf(b) === "Remove from week")[1], "Remove from week (Week 2)");
    dialog("Remove Workout 1 from Week 2?");
    await click("Remove");
    eq(phase().workouts[0].exercises.map(e => e.weeks.map(w => w.included)), [[true, false, true, true], [true, false, true, true]], "Both exercises are out of Week 2");
    expect(screenText().includes("No workout this week"), "The grid says so");
    await click(button("Restore", $("#grid")), "Restore");
    eq(open(), { ...T.editTest() }, "After Restore the program is as before");
  });
  tc("EDT-13", "Add to all workouts", async () => {
    await panel("Test Bench");
    await click(button("Add to all workouts…", $("#detail")), "Add to all workouts…");
    dialog("Add Test Bench to all workouts");
    await radio("At the start");
    await click("Add to all workouts");
    eq([names(0), names(1)], [["Test Bench", "Test Squat"], ["Test Bench", "Test Row"]], "Both workouts");
    const [a, b] = phase().workouts.map(w => w.exercises[0]);
    expect(a.id !== b.id, "The copy has its own id");
    eq({ ...b, id: "" }, { ...a, id: "" }, "The copy's settings");
  });
  tc("EDT-14", "Texts are kept", async () => {
    await type($("#name-input"), "New name", "the program name");
    await type("Description for Workout 2", "Back day");
    await panel("Test Row");
    await type("Notes for Test Row", "Slow down");
    const before = copy(open());
    eq([before.name, before.phases[0].workouts[1].description, ex("Test Row").notes], ["New name", "Back day", "Slow down"], "Saved");
    await reload();
    await edit("New name");
    eq(open(), before, "The program after a reload");
  });
  tc("EDT-15", "Text that looks like HTML is shown as text", async () => {
    const evil = '<img src=x onerror="window.hacked=1"><b>x</b>';
    await key(await typeAdd(1, evil), "Enter");
    await type($("#name-input"), evil, "the program name");
    await type("Description for Workout 1", evil);
    await toLibrary();
    await menu(`More actions for ${evil}`, "Delete");
    expect(textOf(modal()).includes(evil), "The dialog shows the text itself");
    await sleep(50);
    eq([$$("img").length, typeof W().hacked], [0, "undefined"], "No image was made and no code ran");
    await click("Cancel");
  });
  tc("EDT-16", "A warning when the browser can not save", async () => {
    await panel("Test Squat");
    control.failWrites = true;
    await load(1, "120");
    expect(visible($("#save-warning")), "The warning shows");
    eq([values("Test Squat", "load")[0], W().program.phases[0].workouts[0].exercises[0].weeks[0].groups[0].load], [100, 120], "Saved value and open value");
    control.failWrites = false;
    await load(1, "125");
    expect(!visible($("#save-warning")), "The warning goes away at the next change that is saved");
    eq(values("Test Squat", "load"), Array(4).fill(125), "Saved");
  });
  tc("EDT-17", "Keyboard: Tab in the week table, Escape in dialogs and menus", async () => {
    await panel("Test Squat");
    const box = loadBox(1);
    box.focus(); box.value = "101";
    await key(box, "Tab");
    box.dispatchEvent(new (W().Event)("change", { bubbles: true }));
    await waitFor(() => D().activeElement.isConnected && D().activeElement !== D().body, "the cursor after Tab");
    expect($("#detail").contains(D().activeElement), "After a change and Tab the cursor is still in the panel");
    eq(D().activeElement.getAttribute("aria-label"), "Add a note for Week 1, set group 1", "The next control after the Week 1 load");
    await click(button("Delete exercise", $("#detail")), "Delete exercise");
    await key(D(), "Escape");
    expect(!modal() && names().includes("Test Squat"), "Escape closes the dialog and deletes nothing");
    await clickLabel("More actions for this program");
    await key(D(), "Escape");
    expect(!$("#menu"), "Escape closes the menu");
  });

  tc("EDT-18", "Spaces around a week note are not saved", async () => {
    await panel("Test Squat");
    await clickLabel("Add a note for Week 2, set group 1");
    await type("Note for Week 2, set group 1", "  Belt on  ");
    const note = values("Test Squat", "note")[1];
    await load(1, "105");   // the next change saves everything again
    eq(note, "Belt on", "The saved note after leaving the box");
  });

  // =====================================================================
  // PRG: progressions
  // =====================================================================
  group("PRG", "Progressions", async () => { await openBuilder(seed([template(T.editTest())])); await edit("Edit Test"); await panel("Test Squat"); }, { fresh: true });
  tc("PRG-01", "Add kg each week", async () => {
    await progression("add");
    eq(values("Test Squat", "load"), [100, 102.5, 105, 107.5], "+2.5 kg (the default)");
    await amount("-5");
    eq(values("Test Squat", "load"), [100, 95, 90, 85], "−5 kg");
    await amount("0,1");
    eq(values("Test Squat", "load"), [100, 100.1, 100.2, 100.3], "+0.1 kg, without rounding dust");
    await progression("same");
    eq(values("Test Squat", "load"), [100, 100, 100, 100], "No change");
  });
  tc("PRG-02", "Add a percentage, with rounding", async () => {
    await progression("percent");
    eq(values("Test Squat", "load"), [100, 105, 110, 115], "+5%, to the nearest 2.5 kg");
    await choose("Rounding direction, set group 1", "up");
    eq(values("Test Squat", "load"), [100, 105, 112.5, 120], "Up to 2.5 kg");
    await choose("Rounding direction, set group 1", "down");
    eq(values("Test Squat", "load"), [100, 105, 110, 115], "Down to 2.5 kg");
    await type("Round to kg, set group 1", "1");
    eq(values("Test Squat", "load"), [100, 105, 110, 115], "Down to 1 kg");
    await choose("Rounding direction, set group 1", "up");
    eq(values("Test Squat", "load"), [100, 105, 111, 117], "Up to 1 kg");
  });
  tc("PRG-03", "RPE and RIR stop at their limits", async () => {
    await loadType("RPE"); await click("Change");
    await load(1, "8", "RPE");
    await progression("add");
    eq(values("Test Squat", "load"), [8, 9, 10, 10], "RPE 8, +1 each week");
    await refused(() => amount("0.3"), "The RPE change must be a number from -10 to 10, in steps of 0.5.");
    await amount("0.5");
    eq(values("Test Squat", "load"), [8, 8.5, 9, 9.5], "RPE 8, +0.5 each week");
    await loadType("RIR"); await click("Change");
    await load(1, "2", "RIR");
    await progression("add");
    eq(values("Test Squat", "load"), [2, 1, 0, 0], "RIR 2, −1 each week");
  });
  tc("PRG-04", "A week edited by hand does not move the weeks after it", async () => {
    await progression("add");
    await load(2, "110");
    eq(values("Test Squat", "load"), [100, 110, 105, 107.5], "Loads");
    await load(1, "90");
    await sets(1, "5");
    eq([values("Test Squat", "load"), values("Test Squat", "sets")], [[90, 110, 95, 97.5], [5, 5, 5, 5]], "A new Week 1: the edited load stays, its sets follow");
    await clickLabel("Use the Week 1 and progression values again for Week 2");
    eq([values("Test Squat", "load"), edited("Test Squat")], [[90, 92.5, 95, 97.5], Array(4).fill(false)], "After the reset arrow");
  });
  tc("PRG-05", "A blank load shows the planned change", async () => {
    await progression("add");
    await load(1, "");
    eq(grid("Test Squat"), ["3 × 5 | Set load", "3 × 5 | Set load + 2.5 kg", "3 × 5 | Set load + 5 kg", "3 × 5 | Set load + 7.5 kg"], "Grid");
    eq(values("Test Squat", "load"), Array(4).fill(null), "Nothing is filled in");
  });
  tc("PRG-06", "Wrong amounts are refused", async () => {
    await progression("add");
    for (const v of ["101", "-101", "", "x"]) await refused(() => amount(v), "The amount must be a number from -100 to 100.");
    await progression("percent");
    for (const v of ["0", "51", "-5"]) await refused(() => amount(v), "The percentage must be a number above 0, up to 50.");
    for (const v of ["0", "51"]) await refused(() => type("Round to kg, set group 1", v), "The rounding step must be a number above 0, up to 50.");
  });
  tc("PRG-07", "Each set group has its own progression", async () => {
    await progression("add");
    await click(button("+ Add set group", $("#detail")), "+ Add set group");
    await load(1, "80", "kg", 2);
    await progression("add", 2);
    await amount("5", 2);
    eq([values("Test Squat", "load", 0), values("Test Squat", "load", 1)], [[100, 102.5, 105, 107.5], [80, 85, 90, 95]], "Both groups");
  });

  // =====================================================================
  // SUP: supersets
  // =====================================================================
  group("SUP", "Supersets", async () => { await openBuilder(seed([template(T.pairTest())])); await edit("Pair Test"); await panel("Test Bench"); }, { fresh: true });
  async function pair(partner) {   // 0 = Test Row, 1 = Test Curl (the order in the dialog)
    await click(button("Superset with…", $("#detail")), "Superset with…");
    dialog("Superset");
    await choose($("select", modal()), String(partner));
    await click(partner === 0 ? "Superset" : "Split and superset");
  }
  const pairIds = () => ["Test Bench", "Test Row", "Test Curl"].map(n => ex(n).supersets);
  tc("SUP-01", "Pair two exercises with the same number of sets", async () => {
    await pair(0);
    const [[a], [b], [c]] = pairIds();
    expect(a && a === b && c === null, "Test Bench and Test Row share a pair, Test Curl has none");
    eq([values("Test Bench", "rest"), values("Test Row", "rest")], [Array(3).fill(120), Array(3).fill(120)], "Both use the rest of the first one");
    eq([grid("Test Bench"), grid("Test Row")], [Array(3).fill("A1 3 × 8 | 60 kg"), Array(3).fill("A2 3 × 10 | 50 kg")], "Labels in every week");
  });
  tc("SUP-02", "Sets and rest stay equal in a pair", async () => {
    await pair(0);
    await sets(1, "5");
    eq(values("Test Row", "sets"), [5, 5, 5], "The partner's sets after a change in Week 1");
    await sets(2, "4");
    eq([values("Test Bench", "sets"), values("Test Row", "sets")], [[5, 4, 5], [5, 4, 5]], "After a change in Week 2 only");
    await panel("Test Row");
    await type("Rest in minutes, set group 1", "3");
    eq([values("Test Bench", "rest"), values("Test Row", "rest")], [Array(3).fill(180), Array(3).fill(180)], "Rest, changed on the partner");
  });
  tc("SUP-03", "Different numbers of sets: the larger group is split", async () => {
    await pair(1);
    eq([values("Test Curl", "sets", 0), values("Test Curl", "sets", 1)], [[3, 3, 3], [3, 3, 3]], "Test Curl's 6 sets become 3 + 3");
    eq([values("Test Curl", "rest", 0), values("Test Curl", "rest", 1)], [[120, 120, 120], [45, 45, 45]], "Only the paired half takes over the rest");
    expect(ex("Test Curl").supersets[0] === ex("Test Bench").supersets[0] && ex("Test Curl").supersets[1] === null, "The first half is paired");
  });
  tc("SUP-04", "One of the two is not in a week", async () => {
    await pair(0);
    await clickLabel("Remove from Week 2");
    eq([grid("Test Bench"), grid("Test Row")], [["A1 3 × 8 | 60 kg", "A1 3 × 8 | 60 kg"], ["A2 3 × 10 | 50 kg", "3 × 10 | 50 kg", "A2 3 × 10 | 50 kg"]], "No label for the other one in Week 2");
  });
  tc("SUP-05", "Remove a pair, or delete one of the two", async () => {
    await pair(0);
    await click(button("Remove", $("#detail")), "Remove");
    eq(pairIds(), [[null], [null], [null]], "After Remove");
    await pair(0);
    await click(button("Delete exercise", $("#detail")), "Delete exercise");
    await click("Delete");
    eq([names(), ex("Test Row").supersets], [["Test Row", "Test Curl"], [null]], "The partner stays, without a pair");
  });

  // =====================================================================
  // PHA: phases
  // =====================================================================
  group("PHA", "Phases", async () => { await openBuilder(seed([template(T.phaseTest())])); await edit("Phase Test"); }, { fresh: true });
  async function addPhase(name, start, more) {
    await click(button("+ Add phase", $("#phases")), "+ Add phase");
    dialog("Add phase");
    await type("Phase name", name);
    await radio(start);
    if (more) await more();
    await click("Add phase");
  }
  const allIds = () => open().phases.flatMap(p => [p.id, ...p.workouts.flatMap(w => [w.id, ...w.exercises.map(e => e.id)])]);
  const uniqueIds = () => eq(new Set(allIds()).size, allIds().length, "Every id is used once");
  tc("PHA-01", "A new phase goes on from the last week of the last phase", async () => {
    await addPhase("Build", "The exercises of a phase");
    eq(tabs(), ["Base: Weeks 1–3 · 2 workouts per week", "Build: Weeks 4–7 · 2 workouts per week"], "Phase tabs");
    eq(weekHeads(), ["Week 4", "Week 5", "Week 6", "Week 7"], "Week headings run on");
    eq([values("Test Squat", "load"), edited("Test Squat")], [[60, 65, 70, 75], Array(4).fill(false)], "From Week 3 (60 kg)");
    eq(phase().workouts[0].description, "Squat day", "The description comes along");
    eq(values("Test Squat", "note"), Array(4).fill(null), "The note of Week 3 belongs to that week only");
    uniqueIds();
    eq(open().phases[0], T.phaseTest().phases[0], "The first phase is not changed");
  });
  tc("PHA-02", "An exact copy of a phase", async () => {
    await addPhase("Base again", "An exact copy");
    const strip = (p) => JSON.parse(JSON.stringify({ ...p, name: "" }).replace(/"(ph|wk|ex)_\d+"/g, '"id"'));
    eq(strip(open().phases[1]), strip(T.phaseTest().phases[0]), "The copy, apart from its name and ids");
    uniqueIds();
    await phaseMenu("Duplicate");
    eq(open().phases.map(p => p.name), ["Base", "Base again", "Base again copy"], "Duplicate in the phase menu");
    uniqueIds();
  });
  tc("PHA-03", "An empty phase, and a name is needed", async () => {
    await click(button("+ Add phase", $("#phases")), "+ Add phase");
    await type("Phase name", " ");
    await click("Add phase");
    expect(modal() && textOf(modal()).includes("Enter a name."), "A blank name is refused");
    await type("Phase name", "Test week");
    await radio("Empty workouts");
    await stepper("Weeks", -3);
    await stepper("Workouts / week", 1);
    await click("Add phase");
    eq([phase().weeks, phase().workouts.map(w => w.exercises.length)], [1, [0, 0, 0]], "One week, three empty workouts");
    eq(tabs()[1], "Test week: Week 4 · 3 workouts", "Tab of a one-week phase");
  });
  tc("PHA-04", "An edit in one phase leaves the others alone", async () => {
    await addPhase("Copy", "An exact copy");
    const first = copy(open().phases[0]);
    await panel("Test Squat");
    await load(4, "150");
    eq([values("Test Squat", "load"), open().phases[0]], [[150, 155, 60], first], "New loads in the copy, and the first phase");
    await tab("Base");
    eq(grid("Test Squat")[0], "3 × 5 | 100 kg", "The first phase in the grid");
  });
  tc("PHA-05", "Move a phase", async () => {
    await addPhase("Second", "Empty workouts", () => stepper("Weeks", -2));
    await phaseMenu("Move earlier");
    eq(tabs(), ["Second: Weeks 1–2 · 2 workouts per week", "Base: Weeks 3–5 · 2 workouts per week"], "Moved to the front");
    await phaseMenu("Move later");
    eq(tabs(), ["Base: Weeks 1–3 · 2 workouts per week", "Second: Weeks 4–5 · 2 workouts per week"], "Moved back");
  });
  tc("PHA-06", "More weeks: continue the progression, or blank", async () => {
    await phaseMenu("Edit phase…");
    dialog("Edit phase");
    await stepper("Weeks", 1);
    await radio("Extend existing");
    await click("Save");
    eq(values("Test Squat", "load"), [100, 105, 60, 115], "Week 4 follows the progression, not the edited Week 3");
    await phaseMenu("Edit phase…");
    await stepper("Weeks", 1);
    await radio("Leave the new weeks blank");
    await click("Save");
    eq(ex("Test Squat").weeks.map(w => w.included), [true, true, true, true, false], "Week 5 is blank");
  });
  tc("PHA-07", "Fewer weeks or workouts asks first when work is lost", async () => {
    await phaseMenu("Edit phase…");
    await stepper("Weeks", -1);
    await stepper("Workouts / week", -1);
    const text = textOf(modal());
    expect(text.includes("Week 3 will be removed.") && text.includes("Workout 2 will be removed."), "The dialog says what goes");
    await click("Save");
    dialog("Remove from the phase?");
    await click("Cancel");
    eq(open(), T.phaseTest(), "After Cancel nothing changed");
    await phaseMenu("Edit phase…");
    await stepper("Weeks", -1);
    await stepper("Workouts / week", -1);
    await click("Save");
    await click("Remove");
    eq([phase().weeks, phase().workouts.length, values("Test Squat", "load")], [2, 1, [100, 105]], "After Remove");
  });
  tc("PHA-08", "At most 52 weeks", async () => {
    await addPhase("Long", "Empty workouts", async () => {
      await stepper("Weeks", 45);
      expect(byLabel("Increase Weeks", modal()).disabled, "The dialog stops at the 49 weeks that are left");
    });
    eq(open().phases.map(p => p.weeks), [3, 49], "Weeks per phase");
    expect(button("+ Add phase", $("#phases")).disabled, "No room for another phase");
    await click($("#phases .icon-btn"));
    expect($$("#menu .menu-item").find(b => textOf(b) === "Duplicate").disabled, "Nor for a copy");
    W().closeMenu();
  });
  tc("PHA-09", "Delete a phase", async () => {
    await click($("#phases .icon-btn"));
    expect($$("#menu .menu-item").find(b => textOf(b) === "Delete…").disabled, "The only phase can not be deleted");
    W().closeMenu();
    await addPhase("Second", "The exercises of a phase");
    await tab("Base");
    await phaseMenu("Delete…");
    dialog('Delete the phase "Base"?');
    await click("Delete");
    eq(tabs(), ["Second: Weeks 1–4 · 2 workouts per week"], "The other phase now starts at Week 1");
  });
  tc("PHA-10", "Continue from an earlier phase, after a deload", async () => {
    await addPhase("Volume", "The exercises of a phase");
    await addPhase("Deload", "The exercises of a phase", async () => { await stepper("Weeks", -3); await stepper("Workouts / week", -1); });
    await panel("Test Squat");
    await load(8, "40");
    const earlier = copy(open().phases);
    await addPhase("Strength", "The exercises of a phase", async () => {
      const list = byLabel("Continue from", modal());
      eq([Array.from(list.options).map(textOf), textOf(list.selectedOptions[0])], [["Base", "Volume", "Deload"], "Deload"], "Every phase, the last one chosen");
      expect(textOf(modal()).includes("Starts at the values of Week 8."), "The week of the deload");
      await choose(list, "1");
      expect(textOf(modal()).includes("Starts at the values of Week 7."), "The last week of Volume");
      await radio("Empty workouts");
      expect(!byLabel("Continue from", modal()), "No list for empty workouts");
      await radio("The exercises of a phase");
      expect(textOf(modal()).includes("Starts at the values of Week 7."), "The choice is kept");
    });
    eq(tabs().slice(2), ["Deload: Week 8 · 1 workout", "Strength: Weeks 9–12 · 2 workouts per week"], "Workouts per week come from Volume, not from the deload");
    eq(values("Test Squat", "load"), [75, 80, 85, 90], "From the 75 kg of Volume, not the 40 kg of the deload");
    eq(open().phases.slice(0, 3), earlier, "The earlier phases are not changed");
    uniqueIds();
  });
  tc("PHA-11", "Continue from an earlier phase when the last one is empty", async () => {
    await addPhase("Blank", "Empty workouts");
    await addPhase("Next", "The exercises of a phase", () => {
      eq(Array.from(byLabel("Continue from", modal()).options).map(textOf), ["Base"], "Only phases with exercises");
    });
    eq(values("Test Squat", "load"), [60, 65, 70, 75], "From Base");
  });

  // =====================================================================
  // ATH: athletes and programs made for them
  // =====================================================================
  group("ATH", "Athletes and their programs", () => openBuilder(withAthlete([template(T.percentTest())])), { fresh: true });
  async function use(extraMax) {
    await select("Percent Test");
    await click(button("Use for athlete", $("#library")), "Use for athlete");
    dialog("New program for an athlete");
    if (extraMax) await type("Max in kg for Test Press", extraMax);
    await click("Create program");
  }
  const MADE = "Percent Test - Test Athlete";
  tc("ATH-01", "New athlete", async () => {
    await click(button("New athlete"), "New athlete");
    await type("Athlete name", "Sam Sample");
    await click(button("Add lift"), "Add lift");
    await type("Lift name", "Test Deadlift");
    await type(byLabel("1RM, Test Deadlift") || byLabel("1RM, lift"), "222,5", "1RM");
    await type("Round loads to", "1");
    const sam = () => saved(PROFILES).find(p => p.name === "Sam Sample");
    eq([sam().lifts.map(l => [l.name, l.oneRm, l.trainingMax, l.base]), sam().rounding], [[["Test Deadlift", 222.5, null, "1rm"]], 1], "Lift and rounding");
    await type(byLabel("1RM, Test Deadlift") || byLabel("1RM, lift"), "2001", "1RM");
    eq([notice(), sam().lifts[0].oneRm], ["A max must be a number from 0 to 2000 kg, or left blank.", 222.5], "A wrong max is refused");
    await type("Round loads to", "0.1");
    eq([notice(), sam().rounding], ["Rounding must be a number from 0.5 to 10 kg.", 1], "A wrong rounding is refused");
    const before = saved(PROFILES);
    await reload();
    eq(saved(PROFILES), before, "After a reload");
    expect(textOf(row("Sam Sample")).includes("Test Deadlift 222.5 · 1 kg steps"), "The list shows the max");
  });
  tc("ATH-08", "Body weight of an athlete", async () => {
    await select("Test Athlete");
    const weight = () => saved(PROFILES)[0].bodyweight;
    eq([weight(), byLabel("Body weight").value], [undefined, ""], "An athlete of an older builder has none");
    await type("Body weight", "83,5");
    eq(weight(), 83.5, "Saved");
    await type("Body weight", "500");
    eq([notice(), weight()], ["Body weight must be a number from 20 to 300 kg, or left blank.", 83.5], "A wrong value is refused");
    await reload();
    await select("Test Athlete");
    eq(byLabel("Body weight").value, "83.5", "After a reload");
    await type("Body weight", "");
    eq(weight(), null, "Left blank");
  });
  tc("ATH-02", "Use a template for an athlete", async () => {
    const tpl = copy(entry("Percent Test"));
    await select("Percent Test");
    await click(button("Use for athlete", $("#library")), "Use for athlete");
    const text = () => textOf(modal());
    expect(text().includes("4 of 6 percentage loads will get a kg value."), "Count before a max is typed");
    expect(text().includes("Test Sled: not available for Test Athlete"), "The unavailable exercise is named");
    await type("Max in kg for Test Press", "x");
    expect(text().includes("A max must be a number from 0 to 2000 kg."), "A wrong max is refused");
    await type("Max in kg for Test Press", "81");
    expect(text().includes("6 of 6 percentage loads"), "Count after the max");
    await click("Create program");
    eq([entry(MADE).kind, open().source.profileId, open().source.templateId], ["program", "pf_testathlete", tpl.id], "The program belongs to the athlete and knows its template");
    eq([values("Test Squat", "kg"), values("Test Bench", "kg"), values("Test Press", "kg"), values("Test Sled", "kg")], [[140, 145], [102.5, 102.5], [47.5, 47.5], [null, null]], "kg: Squat of 200, Bench of its training max 142.5, Press of 81, rounded to 2.5");
    eq(grid("Test Squat")[1], "4 × 5 | 72.5% · 145 kg", "Grid");
    eq(entry("Percent Test"), tpl, "The template is not changed");
  });
  tc("ATH-03", "kg follows a changed percentage", async () => {
    await use("81");
    await panel("Test Squat");
    await load(1, "75", "%");
    eq([values("Test Squat", "load"), values("Test Squat", "kg")], [[75, 77.5], [150, 155]], "% and kg");
    eq(entry("Percent Test").program, T.percentTest(), "The template is not changed");
  });
  tc("ATH-04", "A new max: Recalculate or Dismiss", async () => {
    await use("81");
    const newMax = async (v) => { await toLibrary(); await select("Test Athlete"); await type("1RM, Test Squat", v); await edit(MADE); };
    await newMax("210");
    expect(textOf($("#profile-changed")).includes("Test Athlete's profile has changed"), "The bar shows");
    eq(values("Test Squat", "kg"), [140, 145], "Nothing changes by itself");
    await click(button("Recalculate", $("#profile-changed")), "Recalculate");
    eq([values("Test Squat", "kg"), values("Test Press", "kg"), $("#profile-changed").hidden], [[147.5, 152.5], [47.5, 47.5], true], "After Recalculate (the extra max stays)");
    await newMax("220");
    await click(button("Dismiss", $("#profile-changed")), "Dismiss");
    eq([values("Test Squat", "kg"), $("#profile-changed").hidden], [[147.5, 152.5], true], "After Dismiss");
  });
  tc("ATH-05", "Exercises an athlete can't do", async () => {
    await use("81");
    await toLibrary();
    expect(textOf($("#library .lib-det")).includes("Test Athlete can't do: Test Sled"), "The program's panel warns");
    await select("Test Athlete");
    const tick1 = byLabel("Test Row");
    tick1.click();
    await tick();
    await type("Search exercises", "Test Rope");
    await click(button('Add "Test Rope" as unavailable'), "Add as unavailable");
    eq(saved(PROFILES)[0].unavailable, ["Test Sled", "Test Row", "Test Rope"], "Saved list");
  });
  tc("ATH-06", "Save a program as a template", async () => {
    await openBuilder(withAthlete([T.ENTRY("prg1", "program", T.block())]));
    await edit("Self-Test Block");
    await editorMenu("Save as template");
    const t = entry("Self-Test Block (template)");
    eq([t.kind, t.program.source, t.program.profileUsed, t.program.resultsId], ["template", null, null, undefined], "Nothing of the athlete stays");
    const groups = t.program.phases.flatMap(p => p.workouts.flatMap(w => w.exercises.flatMap(e => e.weeks.flatMap(k => k.groups))));
    expect(groups.every(g => g.kg === null), "No calculated kg stays");
    expect(groups.some(g => g.load === 82.5 && g.loadType === "kg"), "A load typed in kg stays");
    eq(prog("Self-Test Block"), T.block(), "The program itself is not changed");
  });
  // 4 weeks: a dip with an RPE load, a curl with an RIR load, and an exercise in kg.
  const effortTest = () => T.PROG("Effort Test", [T.PH(1, "Phase 1", 4, [T.WK(2, [
    T.E(3, "Test Dip", weeksOf(4, [G({ loadType: "rpe", load: 8 })])),
    T.E(4, "Test Curl", weeksOf(4, [G({ loadType: "rir", load: 2 })])),
    T.E(5, "Test Row", weeksOf(4, [G({ load: 50 })]))
  ])])]);
  const kgBox = (week, k = 1) => byLabel(`Weight in kg, Week ${week}, set group ${k}`);
  const typeKg = (week, value) => type(`Weight in kg, Week ${week}, set group 1`, value);
  async function useEffortTest() {
    await openBuilder(withAthlete([template(effortTest())]));
    await select("Effort Test");
    await click(button("Use for athlete", $("#library")), "Use for athlete");
    await click("Create program");
  }
  tc("ATH-09", "A kg next to an RPE or RIR load", async () => {
    await openBuilder(withAthlete([template(effortTest())]));
    await edit("Effort Test");
    await panel("Test Dip");
    expect(!kgBox(1), "A template has no kg box");
    await useEffortTest();
    await panel("Test Dip");
    await typeKg(1, "40");
    eq(values("Test Dip", "kg"), [40, 40, 40, 40], "One number fills the weeks after it");
    await typeKg(3, "42,5");
    eq(values("Test Dip", "kg"), [40, 40, 42.5, 42.5], "From week 3 on");
    await typeKg(1, "35");
    eq([values("Test Dip", "kg"), edited("Test Dip")], [[35, 35, 42.5, 42.5], Array(4).fill(false)], "Weeks with another kg stay, and no week is marked as edited");
    eq(grid("Test Dip")[2], "3 × 10 | RPE 8 · 42.5 kg", "Grid");
    await refused(() => typeKg(1, "heavy"), "The kg must be a number from 0 to 2000, or left blank.");
    await load(1, "7", "RPE");
    eq([values("Test Dip", "load"), values("Test Dip", "kg")], [Array(4).fill(7), [35, 35, 42.5, 42.5]], "A changed RPE keeps the kg");
    await load(4, "9", "RPE");
    eq([values("Test Dip", "load"), values("Test Dip", "kg")], [[7, 7, 7, 9], [35, 35, 42.5, 42.5]], "Also in one week only");
    await panel("Test Curl");
    await typeKg(1, "0");
    eq(values("Test Curl", "kg"), [0, 0, 0, 0], "0 kg next to an RIR load");
    await panel("Test Row");
    expect(!kgBox(1), "A kg load has no second kg box");
    const before = copy(open());
    await reload();
    eq(prog("Effort Test - Test Athlete"), before, "After a reload");
    await edit("Effort Test - Test Athlete");
    await panel("Test Dip");
    await typeKg(3, "");
    eq(values("Test Dip", "kg"), [35, 35, null, null], "Left blank");
    await editorMenu("Save as template");
    const t = prog("Effort Test - Test Athlete (template)");
    expect(t.phases[0].workouts[0].exercises.every(e => e.weeks.every(w => w.groups[0].kg === null)), "Save as template leaves the typed kg out");
  });
  tc("ATH-07", "Delete an athlete who has a program", async () => {
    await use("81");
    const remove = async (choice) => { await toLibrary(); await select("Test Athlete"); await menu("More actions for Test Athlete", "Delete"); dialog('Delete "Test Athlete"?'); await radio(choice); await click("Delete"); };
    await remove("Keep the 1 program");
    eq([saved(PROFILES), entry(MADE).kind, entry(MADE).program.source], [[], "template", null], "Keep: the program becomes a template");
    await openBuilder(withAthlete([template(T.percentTest())]));
    await use("81");
    await remove("Delete the 1 program too");
    eq([saved(PROFILES), library().map(e => e.name)], [[], ["Percent Test"]], "Delete too: only the template stays");
  });

  // =====================================================================
  // EXP: Export for GymLog
  // =====================================================================
  const blockSeed = () => withAthlete([T.ENTRY("prg1", "program", T.block())]);
  group("EXP", "Export for GymLog", () => openBuilder(blockSeed()), { fresh: true });
  const startExport = () => click(button("Export for GymLog", $("#header")), "Export for GymLog");
  tc("EXP-01", "The file for GymLog", async () => {
    await edit("Self-Test Block");
    await startExport();
    const text = textOf(dialog("Export for GymLog"));
    for (const t of ["4 workouts and 11 exercise entries", "Self-Test Block - Wk1 D1", "4 × 5 · 140 kg · rest 4 min", "Superset A"]) expect(text.includes(t), `The preview shows "${t}"`);
    await click("Download file");
    const file = await download();
    eq(file.name, "Self-Test Block.gymlog.json", "File name");
    eq(JSON.parse(file.text), T.blockForGymLog(), "File");
  });
  tc("EXP-02", "A max is missing", async () => {
    await openBuilder(withAthlete([template(T.percentTest())]));
    await use();
    await startExport();
    const text = textOf(dialog("Can't export yet"));
    expect(text.includes("Test Press") && text.includes("2 percentage loads in 2 weeks have no kg value"), "The dialog names the exercise");
    await click("Calculate kg");
    expect(textOf(modal()).includes("Enter a max for one exercise or more."), "A blank max is refused");
    await type("Max in kg for Test Press", "81");
    await click("Calculate kg");
    expect(textOf(dialog("Export for GymLog")).includes("Test Athlete can't do: Test Sled."), "The export goes on and warns about the unavailable exercise");
    eq(values("Test Press", "kg"), [47.5, 47.5], "kg");
    await click("Export anyway");
    const file = JSON.parse((await download()).text);
    eq(file.workouts[0].exercises.map(e => e.weight), [140, 102.5, 47.5, 50], "Weights in the file");
  });
  tc("EXP-03", "Nothing to export", async () => {
    const p = T.block();
    p.phases.forEach(ph => ph.workouts.forEach(w => { w.exercises = []; }));
    await openBuilder(withAthlete([T.ENTRY("prg1", "program", p)]));
    await edit("Self-Test Block");
    await startExport();
    expect(textOf(dialog("Export for GymLog")).includes("There is nothing to export yet."), "The message");
    eq(io.downloads, [], "Downloads");
  });
  tc("EXP-04", "The results id", async () => {
    const p = T.block();
    delete p.resultsId;
    await openBuilder(withAthlete([T.ENTRY("prg1", "program", p)]));
    await edit("Self-Test Block");
    const once = async () => { await startExport(); await click("Download file"); return JSON.parse((await download()).text); };
    const a = await once(), b = await once();
    const rid = open().resultsId;
    expect(/^bp_[a-z0-9]{6,40}$/.test(rid), "The first export gives the program its results id");
    eq([a.workouts.every(w => w.ref.program === rid), b], [true, a], "Both files carry it");
    await toLibrary();
    await menu("More actions for Self-Test Block", "Duplicate");
    eq(prog("Self-Test Block copy").resultsId, undefined, "A copy does not share it");
  });
  tc("EXP-06", "The hint for exercises without a kg load", async () => {
    await useEffortTest();
    await startExport();
    const hint = () => $(".export-hint", dialog("Export for GymLog"));
    const text = textOf(hint());
    for (const t of ["2 exercises have no kg load", "Test Dip", "Test Curl", "Week 1–4"]) expect(text.includes(t), `The hint shows "${t}" (${text})`);
    expect(!text.includes("Test Row"), "An exercise with a kg load is not named");
    await click("Download file");
    eq(JSON.parse((await download()).text).workouts[0].exercises.map(e => e.weight), [undefined, undefined, 50], "The export still works, with a blank weight");
    await panel("Test Dip");
    await typeKg(1, "40");
    await typeKg(3, "");
    await typeKg(4, "45");
    await panel("Test Curl");
    await typeKg(1, "0");
    await startExport();
    const later = textOf(hint());
    expect(later.includes("1 exercise has no kg load") && later.includes("Week 3") && !later.includes("Test Curl"), `Only the missing week is left, and 0 kg counts as a weight (${later})`);
    await click("Cancel");
    await panel("Test Dip");
    await typeKg(3, "42.5");
    await startExport();
    expect(!hint(), "No hint when every exercise has a kg load");
    await click("Download file");
    const file = JSON.parse((await download()).text);
    eq(file.workouts.map(w => w.exercises.map(e => [e.weight, e.rpe])), [40, 40, 42.5, 45].map(kg => [[kg, 8], [0, undefined], [50, undefined]]), "Weights and RPE in the file");
  });
  tc("EXP-05", "A program name that is not a file name", async () => {
    await edit("Self-Test Block");
    await type($("#name-input"), ' ..Block 3: "Peak" 50/50?  ', "the program name");
    await editorMenu("Export program file");
    eq((await download()).name, "Block 3 Peak 5050.program.json", "File name");
  });

  // =====================================================================
  // FIL: program files, backup and restore
  // =====================================================================
  const fullSeed = () => ({ ...withAthlete([T.ENTRY("prg1", "program", T.block()), T.ENTRY("tpl2", "template", T.phaseTest(), { note: "A note" })]), [RESULTS]: { bp_selftest01: { importedAt: T.MODIFIED, workouts: {} } } });
  group("FIL", "Files, backup and restore", () => openBuilder(fullSeed()), { fresh: true });
  const everything = () => ({ programs: library(), profiles: saved(PROFILES), results: saved(RESULTS), list: saved(NAMES) });
  async function backup() { await click(button("Back up everything", $("#library")), "Back up everything"); return download(); }
  async function restore(text, choice) {
    await importMenu("Restore backup", text);
    await waitFor(modal, "the Restore backup dialog");
    dialog("Restore backup");
    await radio(choice);
    await click("Import");
  }
  tc("FIL-01", "Program file: export and import", async () => {
    await select("Phase Test");
    await menu("More actions for Phase Test", "Export program file");
    const file = await download();
    eq([file.name, JSON.parse(file.text)], ["Phase Test.program.json", T.phaseTest()], "File");
    await openBuilder();
    await importMenu("Import program file", file.text);
    await waitFor(() => library().length === 1, "the imported program");
    eq([library()[0].kind, library()[0].program], ["template", T.phaseTest()], "Imported as a template, the same in every detail");
  });
  tc("FIL-02", "Damaged and wrong files are refused", async () => {
    const before = JSON.stringify(everything());
    const change = (fn) => { const p = T.phaseTest(); fn(p, p.phases[0], p.phases[0].workouts[0].exercises[0]); return p; };
    const bad = {
      "text that is not JSON": "{oops", "an empty file": "", "a list": [], "null": "null", "a GymLog file": T.blockForGymLog(),
      "a newer version": change(p => { p.version = 3; }), "no phases": change(p => { p.phases = []; }), "53 weeks": change((p, ph) => { ph.weeks = 53; }),
      "a week too few": change((p, ph, e) => { e.weeks.pop(); }), "0 sets": change((p, ph, e) => { e.weeks[0].groups[0].sets = 0; }),
      "a text as load": change((p, ph, e) => { e.weeks[0].groups[0].load = "100"; }), "an unknown load type": change((p, ph, e) => { e.weeks[1].groups[0].loadType = "lb"; }),
      "an id twice": change((p, ph, e) => { e.id = "ex_5"; }), "every set group left out": change((p, ph, e) => { e.weeks[0].groups[0].off = true; })
    };
    for (const [what, file] of Object.entries(bad)) {
      await importMenu("Import program file", file);
      await waitFor(modal, `an answer to ${what}`);
      expect(textOf(modal()).includes("This file can't be opened."), `Refused: ${what}`);
      await click("Close");
      eq(JSON.stringify(everything()), before, `Saved data after ${what}`);
    }
    for (const file of ["{oops", T.phaseTest(), { format: "gym-builder-library", version: 3, programs: [] }, { format: "gym-builder-library", version: 2, programs: [T.ENTRY("a", "template", change(p => { p.phases = []; }))] }]) {
      await importMenu("Restore backup", file);
      await waitFor(modal, "an answer to a wrong backup");
      expect(textOf(modal()).includes("This file can't be opened."), "A wrong backup is refused");
      await click("Close");
    }
    eq(JSON.stringify(everything()), before, "Saved data at the end");
  });
  tc("FIL-03", "Back up everything, then restore on an empty browser", async () => {
    const before = everything();
    store.delete("builder_lastexport_v1");
    const file = await backup();
    expect(/^GymLog-Builder-Library-\d{8}\.json$/.test(file.name), `File name (${file.name})`);
    expect(screenText().includes("(today)"), "Last backup says today");
    await openBuilder();
    await restore(file.text, "Replace everything");
    dialog("Replace everything?");
    await click("Replace");
    eq(everything(), before, "Programs, athletes, results and Exercise List");
    await reload();
    eq(everything(), before, "The same after a reload");
  });
  tc("FIL-04", "Restore as copies", async () => {
    const before = everything();
    const file = await backup();
    await restore(file.text, "Add as copies");
    eq(library().slice(0, 2), before.programs, "What was there is not changed");
    eq(library().map(e => e.name), ["Self-Test Block", "Phase Test", "Self-Test Block (imported)", "Phase Test (imported)"], "Library");
    const [old, added] = saved(PROFILES);
    eq([old, added.name], [before.profiles[0], "Test Athlete (imported)"], "Athletes");
    const p = prog("Self-Test Block (imported)");
    eq([p.source.profileId, p.resultsId, entry("Phase Test (imported)").note], [added.id, undefined, "A note"], "The copy belongs to the copied athlete and has no results id");
    eq(new Set([...library(), ...saved(PROFILES)].map(x => x.id)).size, 6, "Every id is used once");
  });
  tc("FIL-05", "Replace everything, but Cancel", async () => {
    const before = everything();
    await restore({ format: "gym-builder-library", version: 2, programs: [] }, "Replace everything");
    await click("Cancel");
    eq(everything(), before, "Saved data");
  });
  tc("FIL-06", "Import the Exercise List from a GymLog backup", async () => {
    await importMenu("Import exercise list", T.gymlogBackup());
    await waitFor(() => notice() === "3 exercises loaded.", `the message (shows "${notice()}")`);
    eq(saved(NAMES), ["Test Squat", "Test Plank", "Test Dip"], "Exercise List, without blanks and duplicates");
    await importMenu("Import exercise list", T.phaseTest());
    await waitFor(modal, "an answer to a wrong file");
    expect(textOf(modal()).includes("This file doesn't contain an Exercise List."), "A file without a list is refused");
    await click("Close");
    eq(saved(NAMES).length, 3, "The list stays");
  });

  // =====================================================================
  // MIG: data from older builders
  // =====================================================================
  group("MIG", "Data from older builders", () => openBuilder(), { fresh: true });
  const oldLibrary = () => [T.ENTRY("old1", "program", T.b3Program())];
  function checkOldBlock(p) {
    eq([p.version, p.weeks, p.workouts, p.phases.length], [2, undefined, undefined, 1], "Version 2, one phase");
    eq([p.phases[0].name, p.phases[0].weeks, p.phases[0].workoutsPerWeek, "weekFlags" in p.phases[0]], ["Phase 1", 2, 1, false], "The phase, without week labels");
    eq(JSON.parse(JSON.stringify(W().buildGymLogFile(p))), T.b3ForGymLog(), "The file for GymLog");
  }
  tc("MIG-01", "A library saved by b3", async () => {
    const old = JSON.stringify(oldLibrary());
    await openBuilder({ builder_programs_v1: old, [PROFILES]: [T.athlete()] });
    eq(library().map(e => [e.id, e.name, e.kind, e.modified]), [["lib_old1", "Old Block", "program", T.MODIFIED]], "New library");
    checkOldBlock(prog("Old Block"));
    eq(store.get("builder_programs_v1"), old, "The old library stays as it was");
    await edit("Old Block");
    await type($("#name-input"), "Old Block 2", "the program name");
    await reload();
    eq(library().map(e => e.name), ["Old Block 2"], "The old library is read only once");
  });
  tc("MIG-02", "A backup made by b3", async () => {
    await restore({ format: "gym-builder-library", version: 1, exportedOn: T.MODIFIED, programs: oldLibrary(), templates: [], profiles: [T.athlete()], versions: [], exerciseList: T.LIST }, "Replace everything");
    await click("Replace");
    checkOldBlock(prog("Old Block"));
    eq(saved(PROFILES), [T.athlete()], "Athletes");
  });
  tc("MIG-03", "A program file of the first builder", async () => {
    await importMenu("Import program file", T.firstProgram());
    await waitFor(() => library().length === 1, "the imported program");
    await edit("First Program");
    eq([values("Test Squat", "load"), values("Test Squat", "rest"), ex("Test Squat").patterns], [[100, 105], [150, 150], [{ kind: "add", type: "kg", amount: 5 }]], "Loads, rest and progression");
    eq(grid("Test Bench"), ["A2 3 × 5 | 70 kg", "A2 3 × 5 | 70 kg"], "The superset is kept");
  });
  tc("MIG-04", "The single draft of Phase 1", async () => {
    await openBuilder({ builder_draft_v1: T.firstProgram() });
    eq(library().map(e => [e.name, e.kind]), [["First Program", "template"]], "The draft moves into the library");
    await menu("More actions for First Program", "Delete");
    await click("Delete");
    await reload();
    eq(library(), [], "A deleted draft does not come back");
  });
  tc("MIG-05", "One damaged program in the library", async () => {
    const broken = T.ENTRY("bad", "template", T.phaseTest());
    broken.program.phases[0].weeks = "three";
    await openBuilder(seed([template(T.editTest()), broken]));
    row("Edit Test");
    eq($$("#library .lib-row").length, 1, "Only the good program shows");
    await openBuilder({ [PROGRAMS]: "{broken", [PROFILES]: "nonsense", [RESULTS]: "[", builder_open_v1: "?" });
    expect(screenText().includes("No templates yet"), "Unreadable storage: the builder still starts");
    await openBuilder();   // the checks after the case can not read broken storage
  });
  tc("MIG-06", "Week labels of b6 are dropped, everything else stays", async () => {
    const old = T.b6Program();
    const now = T.b6Program();
    now.phases.forEach(p => { delete p.weekFlags; });
    await openBuilder(seed([template(old)]));
    await edit("Labelled Block");
    eq(copy(W().program), now, "Opened from the library");
    await type($("#name-input"), "Labelled Block 2", "the program name");
    eq(open(), { ...now, name: "Labelled Block 2" }, "Saved with the next change");
    await toLibrary();
    await restore({ format: "gym-builder-library", version: 2, exportedOn: T.MODIFIED, programs: [template(old)], templates: [], profiles: [], versions: [], exerciseList: [] }, "Replace everything");
    await click("Replace");
    eq(prog("Labelled Block"), now, "From a backup");
    await importMenu("Import program file", old);
    await waitFor(() => library().length === 2, "the imported program");
    eq(library().map(e => e.program.phases), [now.phases, now.phases], "From a program file");
  });

  // =====================================================================
  // RES: GymLog results
  // =====================================================================
  group("RES", "GymLog results", () => openBuilder(blockSeed()), { fresh: true });
  async function importResults(file = T.gymlogBackup()) {
    await importMenu("Import GymLog results", file);
    await waitFor(modal, "the answer to the import");
    const text = textOf(dialog("Import GymLog results"));
    await click("Close");
    return text;
  }
  async function showResults() { await edit("Self-Test Block"); await click($("#header .switch-btn"), "Show results"); }
  // The rows of an exercise's results in a week of the open phase: ["Rx|4 × 5|140||70%", ...]
  const resultRows = (name, week, n = 0) => $$("#grid tr.slot").map(tr => tr.children[week - 1]).filter(Boolean).flatMap(td => $$(".ex", td)).filter(b => $(".ex-name", b) && textOf($(".ex-name", b)) === name).slice(n)[0];
  const rowsOf = (box) => $$("tr", box).map(tr => $$("td", tr).map(textOf).join("|"));
  tc("RES-01", "Import results from a GymLog backup", async () => {
    expect((await importResults()).includes('Results added: 4 workouts for "Self-Test Block".'), "The message counts the workouts of this program");
    eq(Object.keys(saved(RESULTS).bp_selftest01.workouts), ["w-1", "w-2", "w-3", "w-4"], "Saved workouts");
    await importResults();
    eq(Object.keys(saved(RESULTS).bp_selftest01.workouts).length, 4, "Importing again adds nothing twice");
    expect((await importResults(T.phaseTest())).includes("This file can't be opened."), "Another file is refused");
    await edit("Self-Test Block");
    expect(textOf($("#header .res-info")).includes("3 of 4 workouts"), "The header counts a workout done twice once");
  });
  tc("RES-02", "Results in the grid", async () => {
    await importResults();
    await showResults();
    eq(rowsOf(resultRows("Test Squat", 1)), [
      "Rx|4 × 5|140||70%", "Start|4 × 5|142.5||", "Done|4 × 5|142.5||",
      "Rx|3 × 8|120||60%", "Done|3 × 6|120||", "|1 × 8|100||"
    ], "Test Squat: another weight at the start; missed reps with an extra set group");
    eq(rowsOf(resultRows("Test Bench", 1)), ["Rx|3 × 8–10|80||", "Done|Skipped"], "Test Bench: skipped");
    eq(rowsOf(resultRows("Test Row", 1)), ["Rx|3 × 10|50||", "Done|⇄ Test Pulldown", "|3 × 10|50||"], "Test Row: swapped");
    eq(rowsOf(resultRows("Test Dip", 1)), ["Rx|2 × 12|–||", "Done|2 × 12|–||"], "Test Dip: no weight");
    eq(rowsOf(resultRows("Added on the day", 1)), ["|Test Plank", "Done|2 × 30|–||"], "Test Plank: added");
    eq(rowsOf(resultRows("Test Squat", 2)), ["Rx|4 × 5|145||72.5%", "Done|not yet"], "Week 2: not yet, and the set group that is left out does not show");
    const cls = (box, r) => $$("td span, td", $$("tr", box)[r]).filter(x => /\d/.test(textOf(x)) && !x.children.length).map(x => x.className);
    eq(cls(resultRows("Test Squat", 1), 4), ["ok", "chg", "ok"], "Colours of 3 × 6 at 120 kg");
    expect(!$("#grid .add-input"), "The results are read-only");
    await click($("#header .switch-btn"), "Show results");
    expect($("#grid .add-input"), "Switched off, the editor is back");
  });
  tc("RES-03", "Details of a result, done twice", async () => {
    await importResults();
    await showResults();
    await click(resultRows("Test Curl", 1), "Test Curl");
    const text = textOf($("#detail"));
    for (const t of ["Test Curl · Week 1", "latest: 10/12/2026 (redo)", "Earlier attempt", "08/12/2026", "Heavier", "not recorded (finished before GymLog v79)"]) expect(text.includes(t), `The panel shows "${t}"`);
    eq(rowsOf($("#detail .pt")).slice(1, 2).concat(rowsOf($("#detail .pt")).slice(-1)), ["Rx|3 × 12|–|8|1:00", "Done|3 × 12|16|9|1:30"], "The latest attempt");
    await click(resultRows("Test Squat", 1), "Test Squat");
    expect(textOf($("#detail")).includes("Workout comment: Felt good"), "The workout comment");
  });
  tc("RES-04", "Results stay with their phase", async () => {
    await importResults();
    await edit("Self-Test Block");
    await phaseMenu("Edit phase…");
    await stepper("Weeks", 1);
    await click("Save");
    await click($("#header .switch-btn"), "Show results");
    await tab("Taper");
    eq(weekHeads(), ["Week 4"], "The taper is now Week 4");
    eq(rowsOf(resultRows("Test Squat", 1)), ["Rx|2 × 3|–||", "Done|2 × 3|130||"], "Its result is still there");
  });
  tc("RES-06", "The program is edited after its export", async () => {
    await importResults();
    await edit("Self-Test Block");
    await panel("Test Squat");
    await load(1, "75", "%");
    await panel("Test Dip");
    await click(button("Delete exercise", $("#detail")), "Delete exercise");
    await click("Delete");
    await click($("#header .switch-btn"), "Show results");
    eq(rowsOf(resultRows("Test Squat", 1)).slice(0, 3), ["Rx|4 × 5|150||75%", "Start|4 × 5|142.5||", "Done|4 × 5|142.5||"], "Rx shows the program as it is now; Start and Done stay");
    const added = $$("#grid .ex").filter(b => /Added on the day/.test(textOf(b))).map(textOf).join(" ");
    expect(added.includes("Test Dip") && added.includes("Test Plank"), "The deleted exercise shows as added on the day");
  });
  tc("RES-07", "A planned weight of 0 kg is the same as no weight", async () => {
    await importResults();
    await edit("Self-Test Block");
    await panel("Test Dip");
    await load(1, "0");
    await click($("#header .switch-btn"), "Show results");
    eq(rowsOf(resultRows("Test Dip", 1)), ["Rx|2 × 12|–||", "Done|2 × 12|–||"], "Test Dip: no Start row");
  });
  tc("RES-05", "Clear results", async () => {
    await importResults();
    await showResults();
    await editorMenu("Clear results…");
    dialog("Clear results?");
    await click("Clear results");
    eq([saved(RESULTS), !!$("#header .switch-btn"), prog("Self-Test Block")], [{}, false, T.block()], "Results, switch and program");
  });

  // =====================================================================
  // PHN: Send to phone
  // =====================================================================
  group("PHN", "Send to phone", () => openBuilder(blockSeed()), { fresh: true });
  async function unpack(link) {
    const b64 = link.split("#1.")[1].replace(/-/g, "+").replace(/_/g, "/");
    const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    return JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text());
  }
  // The QR library comes from the internet. A stand-in keeps the test offline; `fits` false = too long.
  function fakeQr(fits) { W().qrcode = () => ({ addData() {}, make() { if (!fits) throw new Error("too long"); }, getModuleCount: () => 21, isDark: (r, c) => (r + c) % 2 === 0 }); }
  async function getLink() {
    await waitFor(() => modal() && textOf($("h2", modal())) === "Send to phone", "the Send to phone dialog");
    io.copied = null;
    await click("Copy link");
    return waitFor(() => io.copied, "the copied link");
  }
  tc("PHN-01", "The link holds the program", async () => {
    fakeQr(true);
    await edit("Self-Test Block");
    await startExport();
    await click("Send to phone");
    const link = await getLink();
    expect(link.startsWith("https://hoplifter.github.io/gym-app/builder/phone.html#1."), "The link opens the live phone page");
    eq(await unpack(link), T.blockForGymLog(), "The program in the link");
    expect($("canvas", modal()), "A QR code shows");
  });
  tc("PHN-02", "Too long for a QR code; a file made elsewhere; a backup", async () => {
    fakeQr(false);
    const send = async (file) => { io.nextFile = { name: "x.json", text: JSON.stringify(file) }; await click(button("Send file to phone", $("#library")), "Send file to phone"); };
    await send(T.blockForGymLog());
    eq(await unpack(await getLink()), T.blockForGymLog(), "A program file");
    expect(!$("canvas", modal()) && /Use Copy link/.test(textOf(modal())), "Without a QR code the dialog points to Copy link");
    await click("Close");
    await send(T.gymlogBackup());
    eq(await unpack(await getLink()), T.gymlogBackup(), "A GymLog backup");
    const text = textOf(modal());
    expect(text.includes("6 workouts in History · made 23/12/2026") && text.includes("Restore from Backup"), "The dialog describes the backup");
    await click("Close");
    await send(T.phaseTest());
    await waitFor(modal, "an answer to a wrong file");
    expect(textOf(modal()).includes("This is not a GymLog import file or a GymLog backup."), "A builder file is refused");
  });
  tc("PHN-03", "The phone page", async () => {
    const code = await W().packForLink(T.blockForGymLog()), backupCode = await W().packForLink(T.gymlogBackup());
    let n = 0;
    const phone = (hash) => openPage(`phone.html?run=${Date.now()}-${++n}${hash}`, 402);
    await phone("#1." + code);
    stubClipboard(W());
    await waitFor(() => visible($("#ready")), "the phone page");
    eq([textOf($("#progName")), textOf($("#progFacts"))], ["Self-Test Block", "4 workouts · 11 exercise entries"], "Name and counts");
    await click($("#copyBtn"), "Copy Program");
    eq(JSON.parse(io.copied), T.blockForGymLog(), "The copied text");
    await phone("#1." + backupCode);
    await waitFor(() => visible($("#ready")), "the phone page for a backup");
    eq([textOf($("#copyBtn")), textOf($("#progFacts"))], ["Copy Backup", "6 workouts in History · made 23/12/2026"], "A backup");
    for (const [hash, message] of [["", "no program in it"], ["#1." + code.slice(0, 60), "This link is broken"], ["#1.%%%", "This link is broken"]]) {
      await phone(hash);
      await waitFor(() => visible($("#error")) && textOf($("#error")).includes(message), `"${message}"`);
    }
  });

  // =====================================================================
  // XGL: with the real GymLog app, in its own test mode (cases run in order)
  // =====================================================================
  let exported = null, gymlogFile = null, builderStore = null;
  const gym = (name) => JSON.parse(localStorage.getItem(`gymtest_${name}`) || "null");
  // Does the workout on GymLog's Today screen, every set as planned, and finishes it.
  async function doTodaysWorkout() {
    const before = gym("history_v1").length;
    await click($("#bottomNavToday"), "Today");
    await click($("#setDoneBtn"), "Start Workout");
    await click($("#setDoneBtn"), "Start Set 1"); // the first set opens focus mode (GymLog v92)
    await waitFor(() => visible($("#focusScreen")), "focus mode");
    for (let i = 0; i < 200 && textOf($("#focusBtn")) !== "Finish Workout"; i++) { await click($("#focusBtn"), "the set button"); await sleep(10); }
    await click($("#focusBtn"), "Finish Workout");
    await waitFor(() => visible($("#confirmDangerBtn")), "the Finish Workout dialog");
    await click($("#confirmDangerBtn"), "Finish Workout");
    await waitFor(() => gym("history_v1").length === before + 1, "the workout in GymLog's History");
  }
  // Settings > Back Up All Data; returns the text of the file.
  async function gymBackup() {
    const w = W();
    let text = null;
    w.URL.createObjectURL = (blob) => { blob.text().then(t => { text = t; }); return "about:blank#selftest"; };
    w.HTMLAnchorElement.prototype.click = function () {};
    await click($("#bottomNavSettings"), "Settings");
    await click(await waitFor(() => $("#settingsExportAllDataBtn"), "Back Up All Data"), "Back Up All Data");
    return waitFor(() => text, "GymLog's backup file");
  }
  group("XGL", "Together with GymLog", async () => {
    await openBuilder(blockSeed());
    await edit("Self-Test Block");
    await startExport();
    await click("Download file");
    exported = (await download()).text;
    builderStore = new Map(store);
    clearGymLogTestKeys();
    for (const k of ["programs_v1", "queue_v1", "history_v1", "exercise_list_v1"]) localStorage.setItem(`gymtest_${k}`, "[]");
    await openPage(`../index.html?selftest&run=${Date.now()}`, 402);
    if (!$("#bottomNav")) throw new Skip("GymLog (../index.html) is not here");
    expect(W().GYMLOG_TEST_MODE === true, "GymLog runs in its test mode");
  });
  tc("XGL-01", "GymLog imports the exported file", async () => {
    await sleep(150);
    await click($("#emptyImportBtn"), "Start New Program");
    await type($("#importTextarea"), exported, "the paste box");
    await click($("#importConfirmBtn"), "Check File");
    await waitFor(() => visible($("#importCheckScreen")), "Check Import");
    expect(!textOf($("#importCheckScreen")).includes("Values to Check"), "GymLog finds no value to check");
    await click($("#importCheckConfirmBtn"), "Start New Program");
    await waitFor(() => (gym("programs_v1") || []).length === 1, "the program in GymLog");
    const queue = gym("queue_v1").sort((a, b) => a.order - b.order), want = T.blockForGymLog();
    eq(queue.map(w => [w.label, w.description, w.ref]), want.workouts.map(w => [w.label, w.description, w.ref]), "Workouts, descriptions and references");
    const num = (v) => v === "" || v === undefined ? null : Number(v);
    eq(queue.map(w => w.exercises.map(e => [e.name, e.sets, e.reps, num(e.weight) || 0, num(e.rpe), e.rest, e.notes || "", !!e.supersetId, e.ref])),
      want.workouts.map(w => w.exercises.map(e => [e.name, e.sets, e.reps, e.weight || 0, num(e.rpe), e.rest, e.notes || "", !!e.superset, e.ref])), "Every exercise");
    const [, , bench, rowEx] = queue[0].exercises;
    expect(bench.supersetId === rowEx.supersetId, "Test Bench and Test Row are one superset in GymLog");
  });
  tc("XGL-02", "A workout done in GymLog comes back as a result", async () => {
    await doTodaysWorkout();
    eq(gym("history_v1").length, 1, "Workouts in GymLog's History");
    gymlogFile = await gymBackup();

    await openBuilder(Object.fromEntries(builderStore));
    expect((await importResults(gymlogFile)).includes('Results added: 1 workout for "Self-Test Block".'), "The builder finds the workout");
    await showResults();
    eq(rowsOf(resultRows("Test Squat", 1)), ["Rx|4 × 5|140||70%", "Done|4 × 5|140||", "Rx|3 × 8|120||60%", "Done|3 × 8|120||"], "Test Squat: done as planned");
    eq(["Test Bench", "Test Row", "Test Dip"].map(n => rowsOf(resultRows(n, 1))[1]), ["Done|3 × 8|80||", "Done|3 × 10|50||", "Done|2 × 12|–||"], "The other exercises");
  });

  // =====================================================================
  // MET: volume and intensity of the main lifts (calculations)
  // =====================================================================
  const G = T.G, weeksOf = (n, groups) => Array.from({ length: n }, () => copy(groups));
  // One phase with one workout. `exercises`: [name, list of weeks (each a list of set groups), options].
  const liftProgram = (name, weeks, exercises, o) => T.PROG(name, [T.PH(1, "Phase 1", weeks, [T.WK(2, exercises.map(([n, w, more], i) => T.E(3 + i, n, w, more)))])], o);
  const metrics = (p, lift, o = {}) => W().liftMetrics(p, lift, { phase: null, snap: null, ...o });
  const near = (actual, expected, what) => expect(actual !== null && Math.abs(actual - expected) < 0.005, `${what}: expected ${expected}, found ${actual}`);
  group("MET", "Volume and intensity of the main lifts", () => openBuilder());
  tc("MET-01", "Sets, reps, kg and % of a week", async () => {
    const m = metrics(liftProgram("A", 1, [["Squats", [[G({ reps: 5, loadType: "pct", load: 50, kg: 100 })]]]]), "Squat");
    eq([m.volume, m.sets, m.reps, m.pct, m.kgSets, m.pctSets, m.days, m.weekCount], [1500, 3, 15, 50, 3, 3, 1, 1], "3 × 5 × 100 kg at 50%");
  });
  tc("MET-02", "A rep range counts with its lower number", async () => {
    eq(metrics(liftProgram("A", 1, [["Bench", [[G({ reps: 8, repsMax: 12, load: 50 })]]]]), "Bench").reps, 24, "3 × 8–12");
  });
  tc("MET-03", "Warm-ups, left-out set groups and weeks without the exercise do not count", async () => {
    const work = G({ reps: 5, load: 100 }), p = liftProgram("A", 2, [["Squats", [[G({ load: 60, setType: "warmup" }), work], [work, G({ load: 90, off: true })]]], ["Front Squats", weeksOf(2, [G({ load: 80 })]), { out: [0, 1] }]]);
    const m = metrics(p, "Squat");
    eq([m.sets, m.volume, m.names], [6, 3000, [{ name: "Squats", sets: 6 }]], "Sets, kg and exercises");
  });
  tc("MET-04", "RPE loads give no % and no kg", async () => {
    const m = metrics(liftProgram("A", 1, [["Squats", [[G({ loadType: "rpe", load: 8 })]]]]), "Squat");
    eq([m.pct, m.pctSets, m.kgSets, m.sets, m.rpe], [null, 0, 0, 3, 8], "%, sets with a %, sets with kg, sets, RPE");
  });
  tc("MET-05", "The average % is weighted by reps", async () => {
    const pct = (sets, reps, load) => G({ sets, reps, loadType: "pct", load });
    near(metrics(liftProgram("A", 1, [["Squats", [[pct(5, 5, 80), pct(5, 10, 60)]]]]), "Squat").pct, 66.667, "5 × 5 at 80% and 5 × 10 at 60%");
  });
  tc("MET-06", "RIR 2 counts as RPE 8, and heavy sets start at 85%", async () => {
    const m = metrics(liftProgram("A", 1, [["Squats", [[G({ loadType: "rir", load: 2 }), G({ sets: 1, load: 100, rpe: 9 }), G({ sets: 2, loadType: "pct", load: 85 }), G({ sets: 4, loadType: "pct", load: 84.5 })]]]]), "Squat");
    eq([m.rpe, m.heavySets], [8.25, 2], "Average RPE (3 sets at 8, 1 set at 9) and sets at 85% or more");
  });
  tc("MET-07", "Per week: 4 and 8 equal weeks give the same numbers", async () => {
    const of = (n) => { const m = metrics(liftProgram("A", n, [["Bench", weeksOf(n, [G({ load: 60 })])]]), "Bench"); return [m.volume / m.weekCount, m.sets / m.weekCount, m.days / m.weekCount]; };
    eq(of(8), of(4), "kg, sets and days per week");
  });
  tc("MET-08", "kg and % from the maxes of the athlete", async () => {
    const snap = (value) => ({ rounding: 2.5, lifts: [{ name: " squats", value, extra: false }] });
    const kg = [["Squats", [[G({ load: 100 })]]]], pct = [["Squats", [[G({ reps: 5, loadType: "pct", load: 71 })]]]];
    eq(metrics(liftProgram("A", 1, kg, { profileUsed: snap(200) }), "Squat").pct, 50, "100 kg with a max of 200 kg");
    eq(metrics(liftProgram("A", 1, kg), "Squat").pct, null, "100 kg without a max");
    eq(metrics(liftProgram("A", 1, pct), "Squat", { snap: snap(200) }).volume, 15 * 142.5, "71% of 200 kg in steps of 2.5 kg, for a template");
    eq(metrics(liftProgram("A", 1, kg, { profileUsed: snap(200) }), "Squat", { snap: snap(400) }).pct, 50, "A program made for an athlete keeps its own maxes");
  });
  tc("MET-09", "Variations are in their lift, other exercises are not", async () => {
    eq(["Squats", " high-bar squats ", "Front Squats", "Bench", "Close-Grip Bench", "Incline Bench", "Conv. Deadlift", "Sumo Deadlift", "Romanian Deadlifts"].map(n => W().liftOf(n)),
      ["Squat", "Squat", "Squat", "Bench", "Bench", "Bench", "Deadlift", "Deadlift", "Deadlift"], "Lift of each exercise");
    eq(["DB Bench", "Hack Squat", "Leg Press", "constructor"].map(n => W().liftOf(n)), [null, null, null, null], "Accessories");
  });
  tc("MET-10", "One phase counts only its own weeks", async () => {
    const day = (n, load) => [T.WK(n, [T.E(n + 1, "Squats", weeksOf(2, [G({ load })]))])];
    const p = T.PROG("A", [T.PH(1, "One", 2, day(2, 100)), T.PH(10, "Two", 2, day(11, 50))]);
    eq(metrics(p, "Squat", { phase: 1 }).weeks.map(w => [w.week, w.volume]), [[3, 1500], [4, 1500]], "Program weeks of the second phase");
    eq(metrics(p, "Squat").volume, 9000, "The whole program");
  });

  // =====================================================================
  // MUS: the volume of each muscle
  // =====================================================================
  const muscles = (p, o = {}) => W().muscleVolume(p, { phase: null, snap: null, bodyweight: null, ...o });
  const kgOf = (v, ...keys) => keys.map(k => Math.round(v.muscles[k].kg.all * 100) / 100);
  const setsOf = (v, ...keys) => keys.map(k => Math.round(v.muscles[k].sets.all * 100) / 100);
  const total = (v, unit) => Object.values(v.muscles).reduce((n, m) => n + m[unit].all, 0);
  group("MUS", "The volume of each muscle", () => openBuilder());
  tc("MUS-01", "Preacher Curls: 95% biceps, 5% forearms", async () => {
    const v = muscles(liftProgram("A", 1, [["Preacher Curls", [[G({ load: 20 })]]]]));
    eq([kgOf(v, "biceps", "forearms"), setsOf(v, "biceps", "forearms"), total(v, "kg")], [[570, 30], [2.85, 0.15], 600], "3 × 10 × 20 kg");
  });
  tc("MUS-02", "Low-bar, high-bar and front squats differ", async () => {
    const of = (name) => kgOf(muscles(liftProgram("A", 1, [[name, [[G({ sets: 1, load: 100 })]]]])), "quads", "glutes", "adductors", "lowerback", "upperback");
    eq([of("Squats"), of("High-bar Squats"), of("Front Squats")], [[250, 300, 200, 150, 0], [400, 250, 150, 100, 0], [500, 200, 100, 50, 100]], "Quads, glutes, adductors, lower back, upper back");
    eq(of("low-bar squat"), of("Squats"), "Another name for the low-bar squat");
  });
  tc("MUS-03", "The parts of a support bar add up to the muscle", async () => {
    const s = muscles(liftProgram("A", 1, [["Squats", [[G({ load: 100 })]]], ["Conv. Deadlift", [[G({ load: 100 })]]], ["Back Extension", [[G({ load: 10 })]]]])).muscles.lowerback.kg;
    eq(s.byLift, { Squat: 450, Deadlift: 750, other: 150 }, "Lower back by lift");
    eq([s.all, { ...s.by }], [1350, { "Squats": 450, "Conv. Deadlift": 750, "Back Extension": 150 }], "Total, and by exercise");
  });
  tc("MUS-04", "An exercise without muscles is named and does not count", async () => {
    const v = muscles(liftProgram("A", 1, [["Test Sled", [[G({ load: 50 })]]], ["Bench", [[G({ load: 50 })]]]]));
    eq([v.missing, v.sets, total(v, "kg")], [["Test Sled"], 3, 1500], "Missing, sets, kg");
  });
  tc("MUS-07", "Every exercise of the table adds up to 100%", async () => {
    const known = W().MUSCLES.map(m => m[0]), table = Object.values(W().EXERCISE_TABLE);
    eq(table.length, W().BUILT_IN_EXERCISES.length, "No exercise is in the table twice");
    for (const x of table) {
      eq(Object.values(x.m).reduce((a, b) => a + b, 0), 100, x.name);
      expect(Object.keys(x.m).every(k => known.includes(k)) && [null, "Squat", "Bench", "Deadlift"].includes(x.lift) && ["", "x2", "bw", "bw65"].includes(x.load), `${x.name} has known muscles, lift and load`);
    }
    expect(Object.values(W().EXERCISE_ALIASES).every(n => W().EXERCISE_TABLE[n]), "Every other name points to an exercise of the table");
    for (const view of ["front", "back"]) expect(W().ANATOMY[view].parts.every(p => p[0] === "" || known.includes(p[0])), `The ${view} picture has known muscles`);
    const drawn = new Set([...W().ANATOMY.front.parts, ...W().ANATOMY.back.parts].map(p => p[0]));
    eq(known.filter(k => !drawn.has(k)), [], "Muscles without a place in the picture");
  });
  tc("MUS-08", "All muscles together equal all exercises", async () => {
    const v = muscles(liftProgram("A", 2, [["Squats", weeksOf(2, [G({ reps: 5, load: 100 })])], ["Bench", weeksOf(2, [G({ load: 60 }), G({ load: 40, setType: "warmup" })])], ["Seated Rows", weeksOf(2, [G({ load: 50 })]), { out: [1] }]]));
    near(total(v, "kg"), 3000 + 3600 + 1500, "kg");
    near(total(v, "sets"), 15, "Sets");
    eq([v.sets, v.weekCount], [15, 2], "Counted sets and weeks");
  });
  tc("MUS-09", "Dumbbells count two times, pull-ups with the body weight", async () => {
    const one = (name, g, bodyweight = null) => total(muscles(liftProgram("A", 1, [[name, [[G({ sets: 1, ...g })]]]]), { bodyweight }), "kg");
    near(one("DB Bench", { load: 30 }), 600, "DB Bench 1 × 10 × 30 kg");
    near(one("Pullups", { load: 10 }, 80), 900, "Pullups + 10 kg with a body weight of 80 kg");
    near(one("Pullups", { load: 0 }, 80), 800, "Pullups without added kg");
    near(one("Pushups", { load: 0 }, 80), 520, "Pushups: 65% of the body weight");
    near(one("Pullups", { load: 10 }), 100, "Pullups without a known body weight");
    expect(muscles(liftProgram("A", 1, [["Dips", [[G({ load: 10 })]]]])).needsBodyweight, "A missing body weight is reported");
  });
  tc("MUS-10", "A set without kg counts in sets only", async () => {
    const v = muscles(liftProgram("A", 1, [["Bench", [[G({ load: 100, sets: 1 }), G({ loadType: "rpe", load: 8 })]]]]));
    eq([v.sets, v.kgSets, kgOf(v, "chest"), setsOf(v, "chest")], [4, 1, [500], [2]], "Sets, sets with kg, kg and sets of the chest");
  });

  // =====================================================================
  // CMP: the Compare page
  // =====================================================================
  const heavy = () => T.PROG("Heavy Plan", [
    T.PH(1, "Build", 2, [T.WK(2, [T.E(3, "Squats", weeksOf(2, [G({ reps: 5, load: 100 })])), T.E(4, "Hack Squat", weeksOf(2, [G({ load: 80 })]))])]),
    T.PH(10, "Peak", 1, [T.WK(11, [T.E(12, "Squats", [[G({ sets: 2, reps: 5, load: 160 })]])])])
  ]);
  const light = () => liftProgram("Light Plan", 2, [["Squats", weeksOf(2, [G({ sets: 4, reps: 5, load: 80 })])]]);
  const rpePlan = () => liftProgram("RPE Plan", 1, [["Squats", [[G({ loadType: "rpe", load: 8 })]]]]);
  const pctPlan = () => liftProgram("Percent Plan", 1, [["Test Squat", [[G()]]], ["Squats", [[G({ reps: 5, loadType: "pct", load: 70 })]]]]);
  const five = () => [heavy(), light(), rpePlan(), pctPlan(), { ...light(), name: "Fifth Plan" }].map((p, i) => T.ENTRY(`c${i}`, "template", p));
  const pickRow = (name) => $$(".cmp-pick", modal()).find(r => textOf($(".t", r)) === name) || expect(false, `"${name}" is in the list`);
  async function pick(...list) { for (const n of list) await click($("input", pickRow(n)), n); }
  async function compareThem(...list) { await click(button("Compare…", $("#library")), "Compare…"); await pick(...list); await click("Compare"); }
  const heads = () => $$("#compare .cmp-head b").map(textOf);
  const main = (lift) => { const all = $$("#compare .cmp-cell"), n = heads().length, i = ["Squat", "Bench", "Deadlift"].indexOf(lift); return all.slice(i * n, i * n + n).map(c => $(".cmp-main", c) ? $$(".cmp-main span", c).map(textOf).join(" ") : textOf(c)); };
  const cellOf = (i) => $$("#compare .cmp-cell")[i];
  group("CMP", "Compare programs", async () => {
    const who = { ...T.athlete(), lifts: [{ ...T.athlete().lifts[0], name: "Squats", oneRm: 200 }] };
    await openBuilder(seed(five(), { [PROFILES]: [who] }));
  }, { fresh: true });
  tc("CMP-01", "Two programs: the numbers match a calculation by hand", async () => {
    await compareThem("Heavy Plan", "Light Plan");
    eq(heads(), ["Heavy Plan", "Light Plan"], "Columns");
    // Heavy: (1,500 + 1,500 + 1,600) ÷ 3 weeks. Light: 1,600 a week.
    eq(main("Squat"), ["1,533 kg –", "1,600 kg +4% –"], "Squat");
    eq(main("Bench"), ["Not in this program", "Not in this program"], "Bench");
    expect(cellOf(0).textContent.includes("2.7 sets: Squats 2.7") && cellOf(0).textContent.includes("% from 0 of 8 sets"), "Sets, exercises and the sets without a %");
    expect($("#compare-body").textContent.includes("Counted as accessories, not in a main lift: Hack Squat."), "Hack Squat is named as not counted");
    await click(button("Sets", $("#compare")), "Sets");
    eq(main("Squat"), ["2.7 sets –", "4 sets +1.3 –"], "Squat in sets");
  });
  tc("CMP-02", "2 to 4 programs, in the order of the ticks", async () => {
    await click(button("Compare…", $("#library")), "Compare…");
    const go = () => button("Compare", modal());
    await pick("RPE Plan");
    expect(go().disabled, "One program is not enough");
    await pick("Light Plan", "Heavy Plan", "Percent Plan");
    expect($("input", pickRow("Fifth Plan")).disabled, "A fifth program can not be ticked");
    await pick("Light Plan");
    expect(!$("input", pickRow("Fifth Plan")).disabled, "After one is taken away there is room again");
    await click("Compare");
    eq(heads(), ["RPE Plan", "Heavy Plan", "Percent Plan"], "Columns");
    await click(button("Library", $("#compare")), "Library");
    expect(!$("#library").hidden && $("#compare").hidden, "Back in the Library");
    await select("Light Plan");
    await menu("More actions for Light Plan", "Compare with…");
    expect($("input", pickRow("Light Plan")).checked, "The program is ticked already");
    await key(D(), "Escape");
  });
  tc("CMP-03", "One phase changes only its own column", async () => {
    await compareThem("Light Plan", "Heavy Plan");
    const before = main("Squat")[0];
    await choose("Phase of Heavy Plan", "1");
    eq(main("Squat"), [before, "1,600 kg same –"], "Squat with only the Peak phase");
    eq($$(".wk-no", cellOf(1)).map(textOf), ["3"], "Week number in the chart");
  });
  tc("CMP-04", "More measures", async () => {
    await compareThem("Heavy Plan", "RPE Plan");
    eq($$("#compare .cmp-more").length, 0, "Extra rows at the start");
    await click(button("More measures", $("#compare")), "More measures");
    const cells = $$("#compare .cmp-more").slice(0, 12).map(c => textOf(c));
    eq(cells, ["Reps per week", "13.3", "30+16.7", "Sets at 85% or more per week", "–", "–", "Average RPE", "–", "8", "Days per week", "1", "1same"], "The rows of the squat");
    await click(button("More measures", $("#compare")), "More measures");
    eq($$("#compare .cmp-more").length, 0, "Extra rows after the second click");
  });
  tc("CMP-05", "The page changes no saved data", async () => {
    const before = JSON.stringify([...store]);
    await compareThem("Heavy Plan", "Percent Plan");
    await choose("Show templates for athlete", "pf_testathlete");
    await choose("Phase of Heavy Plan", "0");
    await click(button("Library", $("#compare")), "Library");
    eq(JSON.stringify([...store]), before, "Everything that is saved");
  });
  tc("CMP-06", "The program names stay at the top", async () => {
    await compareThem("Heavy Plan", "Light Plan");
    await click(button("More measures", $("#compare")), "More measures");
    const body = $("#compare-body");
    body.style.flex = "0 0 300px";   // a low window
    body.scrollTop = 9999;
    await tick();
    expect(body.scrollTop > 100, "The page scrolls");
    near($("#compare .cmp-head").getBoundingClientRect().top, body.getBoundingClientRect().top, "Top of the names");
  });
  tc("CMP-07", "Sets when most sets have no kg; an athlete gives a template kg", async () => {
    await compareThem("Percent Plan", "Light Plan");
    expect($(".cmp-note") && textOf($(".cmp-note")).includes("Percent Plan"), "The page says why it shows sets");
    eq(main("Squat"), ["3 sets 70%", "4 sets +1 –"], "In sets");
    await choose("Show templates for athlete", "pf_testathlete");
    expect(!$(".cmp-note"), "No message any more");
    eq(main("Squat"), ["2,100 kg 70%", "1,600 kg −24% 40% −30"], "In kg, with a max of 200 kg");
    await click(button("Library", $("#compare")), "Library");
    await compareThem("Heavy Plan", "RPE Plan");
    await click(button("kg", $("#compare")), "kg");
    eq(main("Squat"), ["1,533 kg –", "no kg –"], "A program without kg shows no kg and no difference");
  });
  tc("CMP-08", "The chart shows the % of each week", async () => {
    await compareThem("Percent Plan", "Light Plan");
    eq($$(".pc", cellOf(0)).map(textOf), ["70%"], "% at the points of the first program");
    eq($$(".pc", cellOf(1)).map(textOf), [], "No % without a max");
    await choose("Show templates for athlete", "pf_testathlete");
    eq($$(".pc", cellOf(1)).map(textOf), ["40%", "40%"], "% of both weeks");
    eq(textOf($("title", cellOf(1))), "Week 1: 4 sets · 1,600 kg · 40%", "Words of the first bar");
    await click(button("Library", $("#compare")), "Library");
    // A long block next to three others still shows every week.
    W().library.push(T.ENTRY("long", "template", liftProgram("Long Plan", 16, [["Squats", weeksOf(16, [G({ loadType: "pct", load: 75 })])]])));
    W().saveLibrary();
    await compareThem("Heavy Plan", "Light Plan", "RPE Plan", "Long Plan");
    eq($$(".pc", cellOf(3)).map(textOf), Array(16).fill("75"), "% of all 16 weeks with four programs");
  });

  const musclePlans = () => [
    liftProgram("Curl Plan", 1, [["Preacher Curls", [[G({ load: 20 })]]], ["Squats", [[G({ load: 100 })]]], ["Back Extension", [[G({ load: 10 })]]], ["Test Sled", [[G({ load: 50 })]]]]),
    liftProgram("Pull Plan", 1, [["Conv. Deadlift", [[G({ load: 100 })]]], ["Pullups", [[G({ load: 10 })]]]])
  ].map((p, i) => T.ENTRY(`m${i}`, "template", p));
  async function openMuscles(who = {}) {
    await openBuilder(seed(musclePlans(), { [PROFILES]: [{ ...T.athlete(), ...who }] }));
    await compareThem("Curl Plan", "Pull Plan");
  }
  // The row of a muscle in the list "All muscles" (the last one with that name): the numbers of the programs.
  const muscleRow = (name) => { const b = $$("#compare .mus-btn").filter(x => textOf(x) === name).pop(); const out = []; for (let c = b.parentNode.nextElementSibling; c && $(".v", c); c = c.nextElementSibling) out.push(textOf($(".v", c))); return out; };
  const muscleDetail = () => $$("#compare .cmp-mus-det").map(c => [...c.children].map(textOf).join(" | "));
  tc("CMP-09", "The body picture and the list show the volume of each muscle", async () => {
    await openMuscles();
    eq($$("#compare .cmp-body svg").length, 4, "A front and a back for each program");
    eq([muscleRow("Biceps"), muscleRow("Lower back"), muscleRow("Calves")], [["570", "60"], ["600", "750"], ["0", "0"]], "kg per week in the list");
    const part = $('#compare .cmp-body [data-muscle="biceps"]');
    eq(textOf($("title", part)), "Biceps: 570 kg", "Words on the picture");
    expect(part.classList.contains("m1"), "570 kg has the second colour");
    await click(button("Sets", $("#compare")), "Sets");
    eq(muscleRow("Biceps"), ["2.9", "0.6"], "Sets per week in the list");
  });
  tc("CMP-10", "A click on a muscle shows where the volume comes from", async () => {
    await openMuscles();
    eq(muscleDetail().slice(1), ["600kg | Squats 450 | Back Extension 150", "750kg | Conv. Deadlift 750"], "Lower back, at the start");
    const list = $$("#compare .mus-ex > div").map(textOf);
    eq(list[0], "Back Extension50%50 kg", "The first exercise for the lower back");
    $('#compare .cmp-body [data-muscle="biceps"]').dispatchEvent(new (W().MouseEvent)("click", { bubbles: true }));
    await tick();
    eq(muscleDetail().map(t => t.split(" | ")[0]), ["Biceps", "570kg", "60kg"], "After a click on the picture");
    expect(textOf($$("#compare .mus-ex > div")[0]).startsWith("Preacher Curls95%"), "Preacher Curls is first for the biceps");
    const quads = $$("#compare .mus-btn").find(b => textOf(b) === "Quads");
    quads.focus();
    await click(quads, "Quads");
    eq([textOf($("#compare .cmp-mus-det b")), textOf(D().activeElement)], ["Quads", "Quads"], "After a click in the list; the cursor stays there");
  });
  tc("CMP-11", "Support for a main lift", async () => {
    await openMuscles();
    const lift = () => $$("#compare .lift-btn").find(b => textOf(b) === "Squat");
    await click(lift(), "Squat");
    expect($("#compare").textContent.includes("Support for the squat"), "The part opens");
    eq($$("#compare .mus-btn").slice(0, 4).map(textOf), ["Quads", "Glutes", "Adductors", "Lower back"], "Its muscles");
    const bars = $$("#compare .cmp-mus").filter(c => $(".mus-bar", c)).slice(6, 8).map(c => $$(".mus-bar i", c).map(i => i.className));
    eq(bars, [["own", "acc"], ["other"]], "Lower back: squat and accessory; only another main lift");
    await click(lift(), "Squat");
    expect(!$("#compare").textContent.includes("Support for the squat"), "A second click closes it");
  });
  tc("CMP-12", "What is missing is named, and the picture has its credit", async () => {
    await openMuscles({ bodyweight: 80 });
    const text = () => $("#compare-body").textContent;
    expect(text().includes("1 exercise has no muscles yet and does not count here: Test Sled."), "The exercise without muscles");
    expect(text().includes("Pull-ups, dips and push-ups count only the added kg"), "The missing body weight");
    expect(text().includes("Muscle map: Humanome (humanome.co), from Z-Anatomy and BodyParts3D, CC BY-SA 4.0"), "The credit line");
    await choose("Show templates for athlete", "pf_testathlete");
    expect(!text().includes("count only the added kg"), "No message with a body weight");
    eq(muscleRow("Lats"), ["0", "1,635"], "Lats: 5% of 3,000 kg deadlift and 55% of 3 × 10 × 90 kg");
  });

  // =====================================================================
  // MTE: the muscle table that the user can change
  // =====================================================================
  const MUSCLE_KEY = "builder_muscles_v1";
  const tablePlans = () => [liftProgram("Table Plan", 1, [["Preacher Curls", [[G({ load: 20 })]]], ["Test Sled", [[G({ load: 50 })]]]]), liftProgram("Other Plan", 1, [["Bench", [[G({ load: 50 })]]]])].map((p, i) => T.ENTRY(`t${i}`, "template", p));
  group("MTE", "Change the muscle table", () => openBuilder(seed(tablePlans())), { fresh: true });
  const mtRow = (name) => $$(".mt-row", modal()).find(r => textOf($("b", r)) === name) || expect(false, `"${name}" is in the muscle table`);
  const mtTotal = () => textOf($(".mt-acts > b", modal()));
  async function openTable(name) { await click(button("Muscle table…", $("#compare")), "Muscle table…"); dialog("Muscle table"); if (name) await click(mtRow(name), name); }
  tc("MTE-01", "Change an exercise, and go back to the built-in numbers", async () => {
    await compareThem("Table Plan", "Other Plan");
    await click(button("kg", $("#compare")), "kg");
    eq(muscleRow("Forearms"), ["30", "0"], "Before");
    await openTable("Preacher Curls");
    eq([byLabel("Biceps %").value, byLabel("Forearms %").value, mtTotal(), button("Save", modal()).disabled], ["95", "5", "Total 100%", true], "The built-in numbers");
    const editor = $(".mt-edit", modal());
    expect(byLabel("Biceps %").offsetWidth < 80 && editor.scrollWidth <= editor.clientWidth, "The number boxes are small and fit in the dialog");
    expect(button("Save", modal()).getBoundingClientRect().bottom <= editor.getBoundingClientRect().bottom + 1, "Save is in view without scrolling");
    await type("Biceps %", "80");
    eq([mtTotal(), button("Save", modal()).disabled], ["Total 85% · 15% to go", true], "Save waits for 100%");
    await type("Forearms %", "2.5");
    eq([mtTotal(), button("Save", modal()).disabled], ["Use whole numbers from 0 to 100", true], "Only whole numbers");
    await type("Forearms %", "20");
    await click("Save");
    eq(saved(MUSCLE_KEY), { "preacher curls": { name: "Preacher Curls", lift: null, load: "", m: { biceps: 80, forearms: 20 } } }, "Only the changed exercise is saved");
    await click("Close");
    eq(muscleRow("Forearms"), ["120", "0"], "The page uses the new numbers");
    await reload();
    await compareThem("Table Plan", "Other Plan");
    await click(button("kg", $("#compare")), "kg");
    eq(muscleRow("Forearms"), ["120", "0"], "After a reload");
    await openTable("Preacher Curls");
    await click("Back to the built-in numbers");
    eq([saved(MUSCLE_KEY), byLabel("Biceps %").value], [{}, "95"], "Back to the built-in numbers");
    await click("Close");
    eq(muscleRow("Forearms"), ["30", "0"], "The page too");
  });
  tc("MTE-02", "Give muscles to an exercise that has none", async () => {
    await compareThem("Table Plan", "Other Plan");
    await click(button("Add the muscles", $("#compare")), "Add the muscles");
    eq(textOf($(".mt-edit .cmp-title", modal())), "Test Sled", "The exercise without muscles opens");
    await choose("Copy from", "Squats");
    eq([byLabel("Lift group").value, byLabel("Glutes %").value, mtTotal()], ["Squat", "30", "Total 100%"], "Copied from Squats");
    await choose("Lift group", "");
    await choose("How the kg counts", "x2");
    await click("Save");
    eq(saved(MUSCLE_KEY)["test sled"].load, "x2", "Saved");
    await click("Close");
    expect(!$("#compare-body").textContent.includes("no muscles yet"), "Nothing is missing any more");
    await click(button("kg", $("#compare")), "kg");
    eq(muscleRow("Glutes")[0], "900", "30% of 3 × 10 × 2 × 50 kg");
  });
  tc("MTE-03", "Search, another name, and a change that is not saved", async () => {
    await compareThem("Table Plan", "Other Plan");
    await openTable();
    await type("Search exercise", "paused bench");
    expect(textOf(mtRow("paused bench")).includes("Counts as Bench now"), "Another name says what it counts as");
    await type("Search exercise", "curl");
    expect($$(".mt-row b", modal()).map(textOf).includes("Hammer Curls") && !$$(".mt-row b", modal()).map(textOf).includes("Bench"), "The search makes the list shorter");
    await click(mtRow("Hammer Curls"), "Hammer Curls");
    await type("Biceps %", "60");
    await click(mtRow("Preacher Curls"), "Preacher Curls");
    eq(textOf($(".mt-edit .cmp-title", modal())), "Hammer Curls", "The exercise with the change stays open");
    await click("Close");
    expect(textOf(modal()).includes("Save or discard the changes to Hammer Curls first."), "The reason is on the screen");
    await click("Discard");
    eq(byLabel("Biceps %").value, "65", "Discard");
    await click("Close");
    expect(!modal() && !saved(MUSCLE_KEY), "Closed, nothing saved");
  });
  tc("MTE-04", "Backup and restore; wrong numbers in a file are left out", async () => {
    const good = { name: "Preacher Curls", lift: null, load: "", m: { biceps: 80, forearms: 20 } };
    await openBuilder(seed(tablePlans(), { [MUSCLE_KEY]: { "preacher curls": good } }));
    const file = await backup();
    const data = JSON.parse(file.text);
    eq(data.muscles, { "preacher curls": good }, "In the backup file");
    Object.assign(data.muscles, {
      "a": { lift: null, load: "", m: { tail: 100 } }, "b": { lift: null, load: "", m: { chest: 90 } }, "c": { lift: "Row", load: "", m: { chest: 100 } },
      "d": { lift: null, load: "x3", m: { chest: 100 } }, "e": 5, "Good One": { lift: "Bench", load: "x2", m: { chest: 100 } }
    });
    await openBuilder();
    await restore(JSON.stringify(data), "Replace everything");
    await click("Replace");
    eq([library().length, Object.keys(saved(MUSCLE_KEY))], [2, ["preacher curls", "good one"]], "Only the right ones");
    const mine = { "preacher curls": { ...good, m: { biceps: 100 } } };
    await openBuilder(seed([], { [MUSCLE_KEY]: mine }));
    await restore(JSON.stringify(data), "Add as copies");
    eq([saved(MUSCLE_KEY)["preacher curls"].m, Object.keys(saved(MUSCLE_KEY)).length], [{ biceps: 100 }, 2], "Add keeps your own numbers and brings the others");
    delete data.muscles;
    await restore(JSON.stringify(data), "Replace everything");
    await click("Replace");
    eq(Object.keys(saved(MUSCLE_KEY)).length, 2, "A backup without a muscle table changes nothing in it");
  });

  // =====================================================================
  // ANA: the Analysis page
  // =====================================================================
  const twoDays = () => T.PROG("Two Days", [
    T.PH(1, "Build", 2, [
      T.WK(2, [T.E(3, "Squats", weeksOf(2, [G({ reps: 5, load: 100 })])), T.E(4, "Test Sled", weeksOf(2, [G({ load: 50 })]))], "Leg day"),
      T.WK(5, [T.E(6, "Bench", weeksOf(2, [G({ load: 60 })])), T.E(7, "Preacher Curls", weeksOf(2, [G({ load: 20 })]))], "Press day"),
      T.WK(8, [T.E(9, "Conv. Deadlift", weeksOf(2, [G({ reps: 5, loadType: "rpe", load: 8 })]))], "Pull day")
    ]),
    T.PH(10, "Peak", 1, [T.WK(11, [T.E(12, "Squats", [[G({ sets: 1, reps: 1, load: 180 })]])])])
  ]);
  group("ANA", "Analysis page", () => openBuilder(seed([template(twoDays()), T.ENTRY("m1", "template", musclePlans()[0].program)])), { fresh: true });
  const analyse = async (name) => { await select(name); await menu(`More actions for ${name}`, "Analysis"); await click(button("kg", $("#compare")), "kg"); };
  const anaRows = () => $("#compare .ana-top .ana-table") ? $$("tbody tr", $("#compare .ana-top .ana-table")).map(tr => $$("td", tr).slice(0, 4).map(textOf).join("|")) : [];
  const dayRow = (name) => $$("#compare .ana-days tbody tr").find(tr => textOf(tr.children[0]) === name);
  const lifts = () => $$("#compare .ana-lifts > div").map(c => $(".cmp-main", c) ? textOf($(".cmp-main .big, .cmp-main .dim", c)) : textOf(c.lastElementChild));
  tc("ANA-01", "All workouts together equal the whole week", async () => {
    await analyse("Two Days");
    await choose("Phase", "0");
    eq(anaRows(), ["Squats|3|5|1,500", "Bench|3|10|1,800", "Conv. Deadlift|3|5|no kg", "Test Sled|3|10|1,500", "Preacher Curls|3|10|600"], "Exercises, the main lifts first");
    for (const o of [{ phase: 0 }, { phase: null }]) {
      const all = muscles(twoDays(), o), days = [0, 1, 2].map(workout => muscles(twoDays(), { ...o, workout }));
      for (const unit of ["kg", "sets"]) near(days.reduce((n, d) => n + total(d, unit), 0), total(all, unit), `${unit}, phase ${o.phase}`);
    }
    eq([...dayRow("Glutes").children].map(textOf), ["Glutes", "450", "–", "no kg", "450", "2"], "Glutes by workout");
  });
  tc("ANA-02", "One workout, and one phase", async () => {
    await analyse("Two Days");
    eq(button("Workout 3", $("#compare")) !== null && $("#compare .ana-top").textContent.includes("average of 3 weeks"), true, "All phases: three workouts, three weeks");
    await choose("Phase", "0");
    await click(button("Workout 2", $("#compare")), "Workout 2");
    eq(anaRows(), ["Bench|3|10|1,800", "Preacher Curls|3|10|600"], "Only the exercises of workout 2");
    expect($("#compare .ana-top").textContent.includes("Workout 2: Press day · average of 2 weeks"), "Its description and weeks");
    eq(lifts(), ["Not in this workout", "1,800", "Not in this workout"], "Main lifts");
  });
  tc("ANA-03", "A lift without kg", async () => {
    await analyse("Two Days");
    await choose("Phase", "0");
    await click(button("Workout 3", $("#compare")), "Workout 3");
    eq([anaRows(), lifts()[2]], [["Conv. Deadlift|3|5|no kg"], "no kg"], "no kg, never 0");
    eq($$("#compare .cmp-body svg").length, 2, "The body is drawn");
  });
  tc("ANA-04", "One phase: no list of phases", async () => {
    await analyse("Curl Plan");
    eq([byLabel("Phase"), button("Workout 2", $("#compare"))], [null, null], "No phase list and no second workout");
    await choose("Program", "lib_tpl1");
    expect(byLabel("Phase"), "Another program from the list has its phases");
  });
  tc("ANA-05", "A phase with fewer workouts goes back to the whole week", async () => {
    await analyse("Two Days");
    await click(button("Workout 3", $("#compare")), "Workout 3");
    await choose("Phase", "1");
    eq([byLabel("Workout").querySelector(".on").textContent, anaRows()], ["Whole week", ["Squats|1|1|180"]], "Peak has one workout");
  });
  tc("ANA-06", "A click on a muscle marks its exercises", async () => {
    await analyse("Two Days");
    const marked = () => $$("#compare .ana-table tr.on").map(tr => textOf(tr.children[0]));
    eq(marked(), ["Squats", "Conv. Deadlift"], "Lower back, at the start");
    await click(button("Biceps 95%", $("#compare")), "Biceps 95%");
    eq(marked(), ["Preacher Curls"], "Biceps");
    expect($("#compare").textContent.includes("Exercises for this muscle: biceps"), "The list for the muscle");
    await click(button("Add the muscles", $("#compare .ana-top")), "Add the muscles");
    eq(textOf($(".mt-edit .cmp-title", modal())), "Test Sled", "An exercise without muscles opens the muscle table");
    await click("Close");
  });
  tc("ANA-07", "From the editor and back; Compare with; nothing is saved", async () => {
    const before = JSON.stringify([...store]);
    await edit("Two Days");
    const opened = JSON.stringify([...store]);
    await click(button("Analysis", $("#header")), "Analysis");
    expect(visible($("#compare")) && !visible($("#header")), "The page opens");
    await click(button("More measures", $("#compare")), "More measures");
    await click(button("Editor", $("#compare")), "Editor");
    eq([visible($("#name-input")), $("#name-input").value], [true, "Two Days"], "Back in the editor");
    await click(button("Analysis", $("#header")), "Analysis");
    await click(button("Compare with…", $("#compare")), "Compare with…");
    await pick("Curl Plan");
    await click("Compare");
    eq(heads(), ["Two Days", "Curl Plan"], "This program is the first");
    await click(button("Library", $("#compare")), "Library");
    expect(visible($("#library")), "Back in the Library");
    eq(JSON.stringify([...store]), opened, "Saved data");
    expect(before.length > 0, "There was data");
  });

  tc("ANA-08", "The order: main lifts, main lifts by workout, muscles by workout, body and exercises", async () => {
    await analyse("Two Days");
    eq($$("#compare .ana-title").map(textOf), ["Main lifts", "Main lifts by workout", "Muscles by workout", "Body and exercises"], "Titles");
    const tops = [".ana-lifts", ".lift-week", ".ana-days", ".ana-top"].map(s => $("#compare " + s).getBoundingClientRect().top);
    expect(tops.every((t, i) => i === 0 || t > tops[i - 1]), `Their place on the page (${tops.map(Math.round).join(", ")})`);
  });
  // One phase of two weeks, a workout for each list of [exercise, set groups].
  const liftPlan = (...days) => T.PROG("Lift Week", [T.PH(1, "Base", 2, days.map((list, i) => T.WK(10 + i, list.map(([name, groups], k) => T.E(100 + i * 10 + k, name, weeksOf(2, groups))), "")))]);
  const pc = (sets, reps, load, more = {}) => G({ sets, reps, loadType: "pct", load, ...more });
  const dayTypes = (prog, lift, o = {}) => W().liftDays(prog, lift, { phase: 0, snap: null, ...o }).map(d => d && d.type);
  const squatDays = (...groups) => dayTypes(liftPlan(...groups.map(g => [["Squats", [g]]])), "Squat");
  tc("ANA-09", "Main lifts by workout: the name of each day", async () => {
    eq(squatDays(pc(5, 5, 80), pc(4, 8, 65), pc(3, 5, 68), pc(3, 3, 60)), ["Heavy", "Volume", "Moderate", "Light"], "The four names");
    eq(squatDays(pc(3, 3, 80), pc(3, 3, 75), pc(3, 3, 74.9), pc(3, 3, 65.1), pc(3, 3, 65)), ["Heavy", "Heavy", "Moderate", "Moderate", "Light"], "5 points and 15 points below the heaviest day");
    eq(squatDays(pc(3, 5, 70), pc(3, 5, 69)), ["Heavy", "Moderate"], "Heavy starts at 70%");
    eq(squatDays(pc(5, 5, 60), pc(3, 5, 65), pc(3, 5, 59)), ["Volume", "Moderate", "Light"], "No heavy day");
    eq(squatDays(pc(3, 5, 80, { rpe: 6 }), pc(3, 5, 72, { rpe: 6.5 })), ["Light", "Heavy"], "RPE 6 is Light, and is not the heaviest day");
    eq(squatDays(pc(3, 3, 80), G({ sets: 3, reps: 8, loadType: "rpe", load: 9 }), G({ sets: 1, reps: 3, loadType: "rir", load: 1 })), ["Heavy", "Volume", "Moderate"], "Without a % never Heavy");
    eq(squatDays(pc(5, 4, 80), pc(5, 4, 65), pc(5, 5, 65)), ["Heavy", "Light", "Volume"], "Volume needs 5 reps per set and more reps than the heaviest day");
    const p = liftPlan([["Squats", [pc(1, 5, 95, { setType: "warmup" }), pc(2, 5, 65)]]], [], [["Squats", [pc(1, 1, 85, { setType: "top" }), pc(3, 3, 75)]]]);
    p.phases[0].workouts[2].exercises[0].weeks[1].groups[0].load = 89;
    eq([dayTypes(p, "Squat"), W().liftDays(p, "Squat", { phase: 0, snap: null })[2].top], [["Light", null, "Heavy"], 87], "A warm-up does not count (its reps would make it Volume), the top set is the average of the weeks");
  });
  tc("ANA-10", "Main lifts by workout: variations", async () => {
    const p = liftPlan([["Front Squats", [pc(3, 5, 90)]], ["Close-Grip Bench", [pc(3, 8, 70)]], ["Romanian Deadlifts", [pc(3, 8, 70)]]], [["Squats", [pc(3, 5, 75)]], ["Front Squats", [pc(3, 5, 95)]], ["Bench", [pc(3, 5, 75)]], ["Sumo Deadlift", [pc(3, 5, 75)]]]);
    for (const lift of ["Squat", "Bench", "Deadlift"]) eq(dayTypes(p, lift), ["Variation", "Heavy"], lift);
    eq(W().liftDays(p, "Squat", { phase: 0, snap: null })[1].top, 75, "On a day with both, only the main exercise counts");
    const main = ["Squats", "back squat", "Low-bar Squat", "Bench Press", "Paused Bench", "Deadlift", "Conv. Deadlift", "Sumo Deadlift "];
    const other = ["High-bar Squats", "Front Squat", "Paused Squat", "Incline Bench", "Paused Deadlift", "Deficit Deadlift", "Romanian Deadlift"];
    eq([main.filter(n => !W().isMainExercise(n)), other.filter(W().isMainExercise)], [[], []], "Other names");
    await openBuilder(seed([template(twoDays())], { [MUSCLE_KEY]: { "box squat": { name: "Box Squat", lift: "Squat", load: "", m: { glutes: 100 } } } }));
    eq(dayTypes(liftPlan([["Box Squat", [pc(3, 5, 80)]]]), "Squat"), ["Variation"], "An exercise that the user added to a lift");
  });
  const weekCells = (n = 0) => $$("tbody tr", $$("#compare .day-table")[n]).map(tr => $$("td", tr).slice(1).map(td => $(".day-cell", td) ? [...$(".day-cell", td).children].map(textOf).join(" / ") : textOf(td)));
  tc("ANA-11", "Main lifts by workout: the table", async () => {
    const p = liftPlan([["Squats", [pc(1, 1, 85, { setType: "top" }), pc(3, 5, 72.5)]]], [["Bench", [pc(3, 8, 70)]], ["Close-Grip Bench", [G({ sets: 3, reps: 8, loadType: "rpe", load: 8 })]]]);
    const [w1, w2] = p.phases[0].workouts[0].exercises[0].weeks;
    w1.groups[0].off = true;
    Object.assign(w2.groups[1], { sets: 2, load: 77.5 });
    p.phases[0].workouts[1].exercises[1].weeks[0].included = false;
    await openBuilder(seed([template(twoDays()), T.ENTRY("m1", "template", p)]));
    await analyse("Two Days");
    eq($$("#compare .day-phase > div").map(textOf), ["Build 2 weeks", "Peak 1 week"], "All phases: a table for each");
    eq([weekCells(0)[0], weekCells(1)[0]], [["Moderate / 100 kg", "–", "–"], ["Moderate / 180 kg"]], "kg when there is no %");
    expect(textOf($("#compare .lift-week")).includes("Some days have no %1RM"), "The page says that a % is missing");
    await choose("Phase", "0");
    await click(button("Workout 2", $("#compare")), "Workout 2");
    eq([$$("#compare .day-table").length, textOf($("#compare .day-table .cur")), weekCells()[2]], [1, "Workout 2", ["–", "–", "Moderate / RPE 8"]], "One phase; the whole week stays, workout 2 is marked");
    const before = JSON.stringify([...store]);
    await choose("Program", "lib_m1");
    eq(weekCells().slice(0, 2), [
      ["Heavy / 72.5% → 85%", "–"],
      ["–", "Heavy / 70%"]
    ], "The heaviest set, from the first to the last week; the main exercise counts, no exercise names");
    eq($$("#compare .day-table tbody td[title]").map(td => td.title), ["Week 1: Squats 3×5 · 72.5%\nWeek 2: Squats 1×1 · 85%, Squats 2×5 · 77.5%", "Week 1: Bench 3×8 · 70%\nWeek 2: Bench 3×8 · 70%, Close-Grip Bench 3×8 · RPE 8"], "The sets are in the tooltip");
    eq(JSON.stringify([...store]), before, "Nothing is saved");
  });
  // =====================================================================
  // REV: review what was done
  // =====================================================================
  // Two weeks with two workouts. Done: week 1 completely, the first workout of week 2.
  const reviewPlan = () => T.PROG("Review Plan", [T.PH(1, "Phase 1", 2, [
    T.WK(2, [T.E(3, "Squats", weeksOf(2, [G({ sets: 1, reps: 5, load: 60, setType: "warmup" }), G({ reps: 5, load: 100 })]))]),
    T.WK(5, [T.E(6, "Bench", weeksOf(2, [G({ reps: 5, load: 80 })])), T.E(7, "Pullups", weeksOf(2, [G({ load: 10 })]))])
  ])], { resultsId: "bp_review001", source: { templateId: null, templateName: "", profileId: "pf_testathlete", profileName: "Test Athlete", generatedOn: T.MODIFIED }, profileUsed: { rounding: 2.5, lifts: [{ name: "Squats", value: 200, extra: false }] } });
  const did = (exercise, group, name, sets, reps, weight, rpe, more = {}) => ({ name, sets, reps, weight, rpe, rest: 90, notes: "", ref: { exercise, group }, ...more });
  const session = (week, workout, date, actual) => ({ ref: { week, workout }, date, seq: 0, durationSec: 3600, comment: "", plan: null, actual });
  const reviewResults = () => ({ bp_review001: { importedAt: T.MODIFIED, workouts: {
    "r-1": session(1, "wk_2", "2026-12-07", [did("ex_3", 0, "Squats", 1, 5, 60, null), did("ex_3", 1, "Squats", 3, 5, 140, 8, { extraGroups: [{ sets: 1, reps: 5, weight: 100 }] })]),
    "r-2": session(1, "wk_5", "2026-12-09", [did("ex_6", 0, "Close-Grip Bench", 3, 8, 60, 9), did("ex_7", 0, "Pullups", 2, 10, 0, null)]),
    "r-3": session(2, "wk_2", "2026-12-14", [did("ex_3", 1, "Squats", 2, 5, 150, 8)])
  } } });
  const reviewSeed = () => ({ ...seed([T.ENTRY("rev", "program", reviewPlan()), T.ENTRY("m1", "template", musclePlans()[0].program)], { [PROFILES]: [{ ...T.athlete(), bodyweight: 80 }] }), [RESULTS]: reviewResults() });
  group("REV", "Review what was done", () => openBuilder(reviewSeed()), { fresh: true });
  const planOf = () => W().findEntry("lib_rev").program;
  tc("REV-01", "The done sets count, not the plan", async () => {
    const m = metrics(planOf(), "Squat", { done: true });
    eq([m.sets, m.volume, m.weekCount, m.weeks.map(w => w.volume), m.names], [6, 2100 + 500 + 1500, 2, [2600, 1500], [{ name: "Squats", sets: 6 }]], "Squat: extra sets count, the warm-up does not");
    near(m.pct, (15 * 70 + 5 * 50 + 10 * 75) / 30, "%1RM from the maxes of the program");
    eq(metrics(planOf(), "Bench", { done: true }).names, [{ name: "Close-Grip Bench", sets: 3 }], "A swapped exercise counts with its own name");
    near(muscles(planOf(), { done: true, bodyweight: 80 }).muscles.lats.kg.all, 2 * 10 * 80 * 0.55, "Pullups without weight count with the body weight");
    eq(metrics(planOf(), "Squat").volume, 3000, "The plan did not change");
  });
  tc("REV-02", "Weeks that are still to come do not make the average lower", async () => {
    const r = reviewResults();
    delete r.bp_review001.workouts["r-3"];
    await openBuilder({ ...reviewSeed(), [RESULTS]: r });
    const m = metrics(planOf(), "Squat", { done: true });
    eq([m.weekCount, m.weeks.length, m.volume / m.weekCount], [1, 2, 2600], "One finished week of two");
    await openBuilder({ ...reviewSeed(), [RESULTS]: {} });
    eq(metrics(planOf(), "Squat", { done: true }).weekCount, 1, "Without results nothing is divided by 0");
  });
  tc("REV-03", "The estimated 1RM", async () => {
    const e = (kg, reps, rpe) => W().estimatedMax(kg, reps, rpe);
    near(e(140, 5, 8), 168, "140 kg × 5 at RPE 8");
    near(e(200, 1, 10), 200, "A single at RPE 10 is the 1RM");
    eq([e(100, 9, 8), e(100, 5, null), e(null, 5, 8)], [null, null, null], "11 reps in total, no RPE, no kg");
    eq(W().liftProgress(planOf(), "Squat"), { name: "Squats", first: 168, last: 180, weeks: 2 }, "Squat: week 1 and week 2");
    eq(W().liftProgress(planOf(), "Deadlift"), null, "A lift that was not done");
  });
  tc("REV-04", "Planned or Done on the Compare page", async () => {
    await compareThem("Review Plan", "Curl Plan");
    await click(button("kg", $("#compare")), "kg");
    eq($$("#compare .cmp-head").map(c => !!button("Done", c)), [false, true, false], "Only a program with results has the switch");
    expect(main("Squat")[0].startsWith("1,500 kg"), "Planned");
    await click(button("Done", $("#compare")), "Done");
    expect(main("Squat")[0].startsWith("2,050 kg"), `Done (${main("Squat")[0]})`);
    expect(textOf($$("#compare .cmp-head")[1]).includes("3 of 4 workouts done"), "How much of it is done");
    eq(main("Deadlift")[0], "Not done", "A lift that was not done");
  });
  tc("ANA-12", "Main lifts by workout: what was done", async () => {
    const at = (o) => W().liftDays(planOf(), "Squat", { phase: 0, snap: null, ...o })[0];
    eq([at({}).top, at({ done: true }).top], [50, 72.5], "Squat: 100 kg planned; 140 and 150 kg done, of 200");
    eq(W().liftDays(planOf(), "Bench", { phase: 0, snap: null, done: true }).map(d => d && d.type), [null, "Variation"], "A swapped exercise counts as what was done");
    await select("Review Plan");
    await menu("More actions for Review Plan", "Analysis");
    eq(textOf($("#compare .day-table .day-chip")), "Light", "Planned");
    await click(button("Done", $("#compare")), "Done");
    eq(textOf($("#compare .day-table .day-chip")), "Heavy", "Done");
  });
  tc("REV-05", "Program history of an athlete", async () => {
    await select("Test Athlete");
    const cells = $$("#library .hist tbody tr").map(tr => [...tr.children].map(textOf));
    eq(cells, [["Review Plan", "07/12/2026 – 14/12/2026", "3 of 4", "168 → 180 kgSquats · +12 kg", "77 kgClose-Grip Bench", "–"]], "The history");
    await click(button("Review Plan", $("#library .hist")), "Review Plan");
    eq([textOf($("#compare .title")), byLabel("Planned or done").querySelector(".on").textContent], ["Analysis", "Done"], "A click opens the Analysis page with what was done");
    await openBuilder({ ...reviewSeed(), [RESULTS]: {} });
    await select("Test Athlete");
    expect(!$("#library .hist"), "No history without results");
  });

  // =====================================================================
  // RLB: the real library (local only)
  // =====================================================================
  let realText = null;
  group("RLB", "The real library (local only)", async () => {
    let res = null;
    try { res = await fetch(`/__builder-library.json?run=${Date.now()}`, { cache: "no-store" }); } catch (e) { /* not here */ }
    if (!res || !res.ok) throw new Skip("No /__builder-library.json here (only the local test server has it)");
    realText = await res.text();
    await openBuilder();
  });
  tc("RLB-01", "Restore it and open every program", async () => {
    const file = JSON.parse(realText);
    await restore(realText, "Replace everything");
    await click("Replace");
    eq([library().map(e => e.id), saved(PROFILES)], [file.programs.map(e => e.id), file.profiles], "Every program and athlete of the file");
    for (const e of library()) {
      W().openFromLibrary(W().findEntry(e.id));
      for (let i = 0; i < e.program.phases.length; i++) { W().openPhase(i); checkScreen(`RLB-01 program ${library().indexOf(e) + 1}, phase ${i + 1}`); }
      await tick();
    }
    const before = JSON.stringify(library());
    await reload();
    eq(JSON.stringify(library()), before, "The library after a reload");
  });
  tc("RLB-03", "Compare them: every exercise has muscles, nothing is lost", async () => {
    for (const e of library()) {
      const v = W().muscleVolume(e.program, { phase: null, snap: null, bodyweight: 80 });
      eq(v.missing, [], `Exercises without muscles in program ${library().indexOf(e) + 1}`);
      near(Object.values(v.muscles).reduce((n, m) => n + m.sets.all, 0), v.sets, "Sets of all muscles");
    }
    W().openCompare(library().slice(0, 4).map(e => e.id));
    await click(button("kg", $("#compare")), "kg");
    checkScreen("RLB-03 in kg");
    await click(button("Library", $("#compare")), "Library");
  });
  tc("RLB-02", "Every program survives a file, and gives GymLog a correct file", async () => {
    library().forEach((e, i) => {
      const where = `Program ${i + 1}`, w = W();
      eq(w.parseProgramFile(JSON.stringify(e.program)), e.program, `${where}: written to a file and read back`);
      const file = JSON.parse(JSON.stringify(w.buildGymLogFile(e.program)));
      file.workouts.forEach(wo => {
        const by = {};
        wo.exercises.forEach((x, k) => {
          expect(x.name && Number.isInteger(x.sets) && Number.isInteger(x.reps) && x.rest >= 0, `${where}, ${wo.label}: "${x.name}" has a name, sets, reps and rest`);
          expect(Object.values(x).every(v => v !== null), `${where}, ${wo.label}: "${x.name}" has no empty field`);
          if (x.superset) (by[x.superset] = by[x.superset] || []).push(k);
        });
        Object.values(by).forEach(ks => expect(ks.length === 2 && ks[1] === ks[0] + 1, `${where}, ${wo.label}: a superset is two exercises next to each other`));
      });
    });
  });

  // =====================================================================
  // RNP: the newest real program, through both apps (local only, cases run in order)
  // =====================================================================
  let realProgram = null, phoneBackup = null, realFile = null, realStore = null, realName = "";
  async function localFile(name) {
    let res = null;
    try { res = await fetch(`/${name}?run=${Date.now()}`, { cache: "no-store" }); } catch (e) { /* not here */ }
    if (!res || !res.ok) throw new Skip(`No /${name} here (only the local test server has it)`);
    return res.text();
  }
  async function openGymLog() {
    await openPage(`../index.html?selftest&run=${Date.now()}`, 402);
    if (!$("#bottomNav")) throw new Skip("GymLog (../index.html) is not here");
    expect(W().GYMLOG_TEST_MODE === true, "GymLog runs in its test mode");
    await sleep(150);
  }
  const gymQueue = () => gym("queue_v1").sort((a, b) => a.order - b.order);
  group("RNP", "The newest real program, through both apps (local only)", async () => {
    realProgram = await localFile("__new-program.json");
    phoneBackup = await localFile("__phone-backup.json");
    realName = JSON.parse(realProgram).name;
    await openBuilder(seed([], { [PROFILES]: [T.athlete()] }));
  });
  tc("RNP-01", "Import the program, use it for an athlete, export it", async () => {
    await importMenu("Import program file", realProgram);
    await waitFor(() => library().length === 1, "the imported program");
    const file = JSON.parse(realProgram);
    file.phases.forEach(ph => { delete ph.weekFlags; });   // files made up to b6 can have week labels
    eq(library()[0].program, file, "The program in the library");
    await select(realName);
    await click(button("Use for athlete"), "Use for athlete");
    for (const box of $$("input", modal()).filter(b => /^Max in kg for /.test(b.getAttribute("aria-label")))) await type(box, "200", "a max");
    await click("Create program");
    realName = `${realName} - Test Athlete`;
    const p = prog(realName);
    p.phases.forEach((ph, i) => { W().openPhase(i); checkScreen(`RNP-01 phase ${i + 1}`); });
    await startExport();
    expect(textOf($("h2", modal())) !== "Can't export yet", "Every percentage load has a kg value");
    await click(button("Download file", modal()) ? "Download file" : "Export anyway");
    realFile = (await download()).text;
    const weeks = new Set(JSON.parse(realFile).workouts.map(w => w.label.match(/ - Wk(\d+) D\d+$/)[1]));
    eq(weeks.size, p.phases.reduce((n, ph) => n + ph.weeks, 0), "Weeks with a workout in the file");
    realStore = new Map(store);
  });
  tc("RNP-02", "It arrives on the phone page", async () => {
    const code = await W().packForLink(JSON.parse(realFile));
    await openPage(`phone.html?run=${Date.now()}#1.${code}`, 402);
    stubClipboard(W());
    await waitFor(() => visible($("#ready")), "the phone page");
    await click($("#copyBtn"), "Copy Program");
    eq(JSON.parse(io.copied), JSON.parse(realFile), "The copied text");
  });
  tc("RNP-03", "GymLog adds it after the program that runs on the phone", async () => {
    clearGymLogTestKeys();
    for (const [k, v] of Object.entries(JSON.parse(phoneBackup))) if (k.startsWith("gymapp_") && typeof v === "string") localStorage.setItem(k.replace("gymapp_", "gymtest_"), v);
    await openGymLog();
    const before = gymQueue(), past = gym("history_v1"), running = gym("programs_v1").find(p => p.status === "current");
    await click($("#bottomNavSettings"), "Settings");
    await click(await waitFor(() => $("#settingsStartProgramBtn"), "Add Next Program"), "Add Next Program");
    await type($("#importTextarea"), realFile, "the paste box");
    await click($("#importConfirmBtn"), "Check File");
    await waitFor(() => visible($("#importCheckScreen")), "Check Import");
    expect(!textOf($("#importCheckScreen")).includes("Values to Check"), "GymLog finds no value to check");
    eq(textOf($("#importCheckConfirmBtn")), running ? "Add Next Program" : "Start New Program", "Button");
    await click($("#importCheckConfirmBtn"), "the import button");
    const want = JSON.parse(realFile).workouts;
    await waitFor(() => gymQueue().length === before.length + want.length, "the workouts in the queue");
    const queue = gymQueue(), num = (v) => v === "" || v === undefined || v === null ? null : Number(v);
    eq(queue.slice(0, before.length), before, "The workouts that were waiting stay first, unchanged");
    eq(queue.slice(before.length).map(w => [w.label, w.ref, w.exercises.map(e => [e.sets, e.reps, num(e.weight) || 0, num(e.rpe), e.rest, e.notes || "", !!e.supersetId, e.ref])]),
      // A superset has one rest in GymLog, taken from its first exercise (Program Import Format).
      want.map(w => [w.label, w.ref, w.exercises.map((e, i) => [e.sets, e.reps, e.weight || 0, num(e.rpe), e.superset && i > 0 && w.exercises[i - 1].superset === e.superset ? w.exercises[i - 1].rest : e.rest, e.notes || "", !!e.superset, e.ref])]), "Every new workout");
    if (!running) return;
    await click($("#bottomNavSettings"), "Settings");
    await click(await waitFor(() => $("#settingsEndProgramBtn"), "End Current Program"), "End Current Program");
    await waitFor(() => visible($("#confirmDangerBtn")), "the End Program dialog");
    await click($("#confirmDangerBtn"), "End Program");
    await waitFor(() => gymQueue().length === want.length, "only the new workouts in the queue");
    eq(gym("programs_v1").filter(p => p.status === "current").map(p => p.name), [JSON.parse(realFile).program.name], "The current program");
    const logged = (list) => list.map(w => [w.id, w.date, w.exercises]);
    eq(logged(gym("history_v1")), logged(past), "The finished workouts stay in History");
  });
  tc("RNP-04", "The first workout of every phase comes back as results", async () => {
    const phases = JSON.parse(realStore.get(PROGRAMS)).find(e => e.name === realName).program.phases;
    const already = gym("history_v1").length, files = [];
    for (let i = 0; i < phases.length; i++) {
      // Brings the first workout of this phase to the front, straight in the test storage.
      const ids = phases[i].workouts.map(w => w.id), queue = gymQueue();
      queue.find(w => ids.includes(w.ref.workout)).order = queue[0].order - 1;
      localStorage.setItem("gymtest_queue_v1", JSON.stringify(queue));
      await openGymLog();
      await doTodaysWorkout();
      eq(gym("history_v1").length, already + i + 1, "Workouts in History");
      if (i === 0 || i === phases.length - 1) files.push(await gymBackup());
    }
    await openBuilder(Object.fromEntries(realStore));
    expect((await importResults(files[0])).includes("Results added: 1 workout for"), "The first backup brings 1 workout");
    await importResults(files[files.length - 1]);
    eq(Object.keys(saved(RESULTS)[prog(realName).resultsId].workouts).length, phases.length, "The later backup adds the others, nothing twice");
    await edit(realName);
    await click($("#header .switch-btn"), "Show results");
    for (let i = 0; i < phases.length; i++) {
      await click($$("#phases .phase-tab")[i], `phase ${i + 1}`);
      checkScreen(`RNP-04 results of phase ${i + 1}`);
      const first = phases[i].workouts.find(w => w.exercises.some(e => e.weeks[0].included));
      first.exercises.filter(e => e.weeks[0].included).forEach((e, k) => {
        const rows = rowsOf(resultRows(e.name, 1));
        expect(rows.some(r => r.startsWith("Done|")) && !rows.some(r => /^Start|not yet|Skipped|⇄/.test(r)), `Phase ${i + 1}, exercise ${k + 1} shows as done (${rows.join(" / ")})`);
      });
      eq($$("#grid .chg").length, 0, `Phase ${i + 1}: values that differ from the plan`);
    }
  });
})();
