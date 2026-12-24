// Program Builder self-test: fake data. Every name and number here is invented.
// Test cases document, section "Test data", describes the same programs.
"use strict";
const testData = (() => {
  const MODIFIED = "2026-12-01T10:00:00.000Z";
  const copy = (v) => JSON.parse(JSON.stringify(v));

  // ---------- The current format (program file version 2) ----------
  const G = (o = {}) => ({ sets: 3, reps: 10, repsMax: null, loadType: "kg", load: null, rpe: null, rir: null, kg: null, rest: 90, setType: null, tempo: null, pause: null, note: null, off: false, ...o });
  // `weeks`: one list of set groups per week. `out`: weeks (0-based) that do not have the exercise.
  function E(n, name, weeks, o = {}) {
    const same = (g) => ({ kind: "same", type: g.loadType, amount: 0 });
    return {
      id: `ex_${n}`, name, notes: o.notes || "", patterns: o.patterns || weeks[0].map(same), supersets: o.supersets || weeks[0].map(() => null),
      weeks: weeks.map((groups, w) => ({ included: !(o.out || []).includes(w), edited: (o.edited || []).includes(w), groups }))
    };
  }
  const WK = (n, exercises, description = "") => ({ id: `wk_${n}`, description, exercises });
  const PH = (n, name, weeks, workouts) => ({ id: `ph_${n}`, name, weeks, workoutsPerWeek: workouts.length, workouts });
  const PROG = (name, phases, o = {}) => ({ format: "gym-program-builder", version: 2, name, source: null, profileUsed: null, phases, ...o });
  const ENTRY = (id, kind, program, o = {}) => ({ id: `lib_${id}`, name: program.name, kind, note: "", modified: MODIFIED, program, ...o });
  const weeksOf = (n, groups) => Array.from({ length: n }, () => copy(groups));

  const LIST = ["Test Bench", "Test Row", "Test Squat"];

  // "Edit Test": one phase, 4 weeks, 2 workouts, kg loads.
  function editTest() {
    return PROG("Edit Test", [PH(1, "Phase 1", 4, [
      WK(2, [E(3, "Test Squat", weeksOf(4, [G({ sets: 3, reps: 5, load: 100, rest: 180 })])), E(4, "Test Bench", weeksOf(4, [G({ sets: 3, reps: 8, load: 60, rest: 120 })]))], "First day"),
      WK(5, [E(6, "Test Row", weeksOf(4, [G()]))])
    ])]);
  }
  // "Pair Test": three exercises with 3, 3 and 6 sets and different rests.
  function pairTest() {
    return PROG("Pair Test", [PH(1, "Phase 1", 3, [WK(2, [
      E(3, "Test Bench", weeksOf(3, [G({ reps: 8, load: 60, rest: 120 })])),
      E(4, "Test Row", weeksOf(3, [G({ load: 50, rest: 60 })])),
      E(5, "Test Curl", weeksOf(3, [G({ sets: 6, reps: 12, load: 15, rest: 45 })]))
    ])])]);
  }
  // "Phase Test": 3 weeks, + 5 kg per week, the last week made lighter by hand.
  function phaseTest() {
    const squat = (load, note = null) => [G({ reps: 5, load, note })];
    return PROG("Phase Test", [PH(1, "Base", 3, [
      WK(2, [E(3, "Test Squat", [squat(100), squat(105, "Belt on"), squat(60, "Easy")], { patterns: [{ kind: "add", type: "kg", amount: 5 }], edited: [2] })], "Squat day"),
      WK(4, [E(5, "Test Row", weeksOf(3, [G({ load: 50 })]))])
    ])]);
  }

  const lift = (name, oneRm, trainingMax = null, base = "1rm") => ({ name, oneRm, trainingMax, base, updated: MODIFIED });
  // Squat 200 (1RM). Bench 1RM 150, but its training max 142.5 is the one in use.
  function athlete() {
    return {
      format: "gym-builder-profile", version: 1, id: "pf_testathlete", name: "Test Athlete", modified: MODIFIED, rounding: 2.5, notes: "Invented",
      unavailable: ["Test Sled"], lifts: [lift("Test Squat", 200), lift("Test Bench", 150, 142.5, "tm")]
    };
  }
  // "Percent Test": 2 weeks of % loads; Test Press is not a lift of the athlete, Test Sled is unavailable.
  function percentTest() {
    const pct = (load) => [G({ sets: 4, reps: 5, loadType: "pct", load })];
    return PROG("Percent Test", [PH(1, "Phase 1", 2, [WK(2, [
      E(3, "Test Squat", [pct(70), pct(72.5)], { patterns: [{ kind: "add", type: "pct", amount: 2.5 }] }),
      E(4, "Test Bench", [pct(72.5), pct(72.5)]),
      E(5, "Test Press", [pct(60), pct(60)]),
      E(6, "Test Sled", weeksOf(2, [G({ load: 50 })]))
    ])])]);
  }

  // "Self-Test Block": a program for Test Athlete with one of everything that goes to GymLog.
  // Test Dip stands between the two exercises of the superset on purpose.
  function block() {
    const squat = (load, kg, note, off) => [
      G({ sets: 4, reps: 5, loadType: "pct", load, kg, rest: 240, setType: "top", note }),
      G({ sets: 3, reps: 8, loadType: "pct", load: 60, kg: 120, rest: 180, off })
    ];
    const bench = (load) => [G({ sets: 3, reps: 8, repsMax: 10, load, rir: 2, tempo: "3-1-1-0", pause: 2 })];
    return PROG("Self-Test Block", [
      PH(1, "Build", 2, [
        WK(2, [
          E(3, "Test Squat", [squat(70, 140, null, false), squat(72.5, 145, "Belt on", true)], { notes: "Brace hard", patterns: [{ kind: "add", type: "pct", amount: 2.5 }, { kind: "same", type: "pct", amount: 0 }] }),
          E(4, "Test Bench", [bench(80), bench(82.5)], { patterns: [{ kind: "add", type: "kg", amount: 2.5 }], supersets: ["ss_7"] }),
          E(5, "Test Dip", weeksOf(2, [G({ sets: 2, reps: 12, rest: 60 })])),
          E(6, "Test Row", weeksOf(2, [G({ load: 50 })]), { supersets: ["ss_7"] })
        ], "Heavy"),
        WK(8, [E(9, "Test Curl", weeksOf(2, [G({ reps: 12, loadType: "rpe", load: 8, rest: 60 })]), { out: [1] })])
      ]),
      PH(10, "Taper", 1, [WK(11, [E(12, "Test Squat", [[G({ sets: 2, reps: 3, loadType: "rir", load: 4, rest: 180 })]])], "Easy")])
    ], {
      resultsId: "bp_selftest01",
      source: { templateId: null, templateName: "Self-Test Template", profileId: "pf_testathlete", profileName: "Test Athlete", generatedOn: MODIFIED },
      profileUsed: { rounding: 2.5, lifts: [{ name: "Test Squat", value: 200, extra: false }, { name: "Test Bench", value: 142.5, extra: false }] }
    });
  }
  // What GymLog must get for it. Written by hand from "Program Import Format.md", not made by the builder.
  function blockForGymLog() {
    const ref = (week, workout) => ({ program: "bp_selftest01", week, workout });
    const ex = (exercise, group = 0) => ({ exercise, group });
    const bench = (weight) => ({ name: "Test Bench", sets: 3, reps: 8, weight, rest: 90, notes: "RIR 2 · 8–10 reps · Tempo 3-1-1-0 · 2 s pause", superset: "A", ref: ex("ex_4") });
    const row = { name: "Test Row", sets: 3, reps: 10, weight: 50, rest: 90, superset: "A", ref: ex("ex_6") };
    const dip = { name: "Test Dip", sets: 2, reps: 12, rest: 60, ref: ex("ex_5") };
    return {
      program: { name: "Self-Test Block" },
      workouts: [
        { label: "Self-Test Block - Wk1 D1", description: "Heavy", ref: ref(1, "wk_2"), exercises: [
          { name: "Test Squat", sets: 4, reps: 5, weight: 140, rest: 240, notes: "Top set · Brace hard", ref: ex("ex_3") },
          { name: "Test Squat", sets: 3, reps: 8, weight: 120, rest: 180, ref: ex("ex_3", 1) },
          bench(80), row, dip
        ] },
        { label: "Self-Test Block - Wk1 D2", ref: ref(1, "wk_8"), exercises: [{ name: "Test Curl", sets: 3, reps: 12, rpe: 8, rest: 60, ref: ex("ex_9") }] },
        { label: "Self-Test Block - Wk2 D1", description: "Heavy", ref: ref(2, "wk_2"), exercises: [
          { name: "Test Squat", sets: 4, reps: 5, weight: 145, rest: 240, notes: "Top set · Belt on · Brace hard", ref: ex("ex_3") },
          bench(82.5), row, dip
        ] },
        { label: "Self-Test Block - Wk3 D1", description: "Easy", ref: ref(1, "wk_11"), exercises: [{ name: "Test Squat", sets: 2, reps: 3, rest: 180, notes: "RIR 4", ref: ex("ex_12") }] }
      ]
    };
  }

  // A GymLog backup with finished workouts of the block. GymLog keeps each value as JSON text.
  function gymlogBackup() {
    const X = (name, sets, reps, weight, o = {}) => ({ id: `x-${name}`, name, sets, reps, weight, rpe: "", rest: 90, notes: "", supersetId: null, ...o });
    const at = (exercise, group = 0) => ({ ref: { exercise, group } });
    const w = (id, week, workout, date, plan, exercises, o = {}) => ({ id, label: id, status: "completed", date, durationSec: 3600, comment: "", ref: { program: "bp_selftest01", week, workout }, plan: plan && { when: "start", exercises: plan }, exercises, ...o });
    const squatPlan = [X("Test Squat", 4, 5, 142.5, at("ex_3")), X("Test Squat", 3, 8, 120, at("ex_3", 1)), X("Test Bench", 3, 8, 80, at("ex_4")), X("Test Row", 3, 10, 50, at("ex_6")), X("Test Dip", 2, 12, 0, at("ex_5"))];
    const history = [
      // Week 1, day 1: start weight changed, a rep missed plus an extra set group, a swap, a skip, an exercise added.
      w("w-1", 1, "wk_2", "2026-12-07", squatPlan, [
        X("Test Squat", 4, 5, 142.5, at("ex_3")),
        X("Test Squat", 3, 6, 120, { ...at("ex_3", 1), extraGroups: [{ sets: 1, reps: 8, weight: 100 }] }),
        X("Test Pulldown", 3, 10, 50, at("ex_6")),
        X("Test Dip", 2, 12, 0, at("ex_5")),
        X("Test Plank", 2, 30, 0)
      ], { comment: "Felt good" }),
      // Week 1, day 2, done twice: the later one counts.
      w("w-2", 1, "wk_8", "2026-12-08", null, [X("Test Curl", 3, 12, 14, { ...at("ex_9"), rpe: 8 })]),
      w("w-3", 1, "wk_8", "2026-12-10", null, [X("Test Curl", 3, 12, 16, { ...at("ex_9"), rpe: 9, notes: "Heavier" })]),
      // The taper phase, a workout of another program, and one without a program.
      w("w-4", 1, "wk_11", "2026-12-21", null, [X("Test Squat", 2, 3, 130, at("ex_12"))]),
      w("w-5", 1, "wk_2", "2026-12-21", null, [], { ref: { program: "bp_somewhereelse", week: 1, workout: "wk_2" } }),
      { id: "w-6", label: "Ad-hoc", status: "completed", date: "2026-12-22", exercises: [X("Test Squat", 1, 1, 180)] }
    ];
    return { _meta: { app: "GymLog", exportedAt: "2026-12-23T10:00:00.000Z" }, gymapp_queue_v1: "[]", gymapp_history_v1: JSON.stringify(history), gymapp_exercise_list_v1: JSON.stringify(["Test Squat", " Test Plank ", "Test Squat", "", "Test Dip"]) };
  }

  // ---------- Older formats. Frozen: never bring these up to date with the builder. ----------
  // A program as Builder b3 saved it (version 1, no phases), for the athlete above.
  function b3Program() {
    const g = (o) => { const x = G(o); delete x.note; delete x.off; return x; };
    return {
      format: "gym-program-builder", version: 1, name: "Old Block", weeks: 2, workoutsPerWeek: 1, weekFlags: [null, "deload"], resultsId: "bp_oldblock01",
      source: { templateId: null, templateName: "Old Template", profileId: "pf_testathlete", profileName: "Test Athlete", generatedOn: MODIFIED },
      profileUsed: { rounding: 2.5, lifts: [{ name: "Test Squat", value: 200, extra: false }] },
      workouts: [WK(1, [
        E(2, "Test Squat", [[g({ sets: 5, reps: 3, loadType: "pct", load: 80, kg: 160, rest: 240 })], [g({ sets: 5, reps: 3, loadType: "pct", load: 60, kg: 120, rest: 240 })]], { edited: [1], notes: "Old note" }),
        E(3, "Test Bench", [[g({ load: 80, rpe: 8 })], [g({ load: 80, rpe: 8 })]], { supersets: ["ss_5"] }),
        E(4, "Test Row", [[g({ load: 50 })], [g({ load: 50 })]], { supersets: ["ss_5"] })
      ], "Old day")]
    };
  }
  // A program as Builder b6 saved it, with labels on three of its weeks.
  function b6Program() {
    const p = copy(phaseTest());
    p.name = "Labelled Block";
    p.phases[0].weekFlags = [null, "test", "deload"];
    p.phases.push({ ...PH(6, "Meet", 1, [WK(7, [E(8, "Test Squat", [[G({ sets: 1, reps: 1, load: 110 })]])])]), weekFlags: ["comp"] });
    return p;
  }
  function b3ForGymLog() {
    const ex = (exercise) => ({ exercise, group: 0 });
    const day = (week, weight, description) => ({
      label: `Old Block - Wk${week} D1`, description, ref: { program: "bp_oldblock01", week, workout: "wk_1" }, exercises: [
        { name: "Test Squat", sets: 5, reps: 3, weight, rest: 240, notes: "Old note", ref: ex("ex_2") },
        { name: "Test Bench", sets: 3, reps: 10, weight: 80, rpe: 8, rest: 90, superset: "A", ref: ex("ex_3") },
        { name: "Test Row", sets: 3, reps: 10, weight: 50, rest: 90, superset: "A", ref: ex("ex_4") }
      ]
    });
    return { program: { name: "Old Block" }, workouts: [day(1, 160, "Old day"), day(2, 120, "Old day")] };
  }
  // The oldest program files: a block number, one pattern, rest and superset per exercise, no coaching fields.
  function firstProgram() {
    const g = (load) => ({ sets: 3, reps: 5, loadType: "kg", load, rpe: null, kg: null });
    const e = (n, name, loads, o) => ({ id: `ex_${n}`, name, notes: "", supersetId: "ss_9", pattern: { kind: "same", type: "kg", amount: 0 }, rest: 150, weeks: loads.map(l => ({ included: true, edited: false, groups: [g(l)] })), ...o });
    return {
      format: "gym-program-builder", version: 1, name: "First Program", block: 2, weeks: 2, workoutsPerWeek: 1,
      workouts: [{ id: "wk_1", description: "", exercises: [e(2, "Test Squat", [100, 105], { pattern: { kind: "add", type: "kg", amount: 5 } }), e(3, "Test Bench", [70, 70], {})] }]
    };
  }

  return { copy, MODIFIED, G, E, WK, PH, PROG, ENTRY, LIST, editTest, pairTest, phaseTest, athlete, percentTest, block, blockForGymLog, gymlogBackup, b3Program, b3ForGymLog, b6Program, firstProgram };
})();
