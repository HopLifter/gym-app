# Feature Spec 2.1, Phase 4: Program Results (planned vs. actual)

**Status:** Built in GymLog v80 and Builder b2 (6 December 2026); awaiting the user's test with a real block (ROADMAP.md, "Open user tests")
**Roadmap:** Epic 2.1, Phase 4 "History", item "Planned vs. actual from GymLog backups"
**Depends on:** GymLog 1.9 (v79, the `plan` copy on each workout)
**Mockup:** `docs/mockups/Program Builder Results in the Grid - Round 2.html` (approved);
earlier options in `docs/mockups/Program Builder Results in the Grid - Options.html`
**Data model change:** yes, on both sides (section 4). Ships as GymLog **v80** and
Builder **b2** together, with one update of `docs/Program Import Format.md`.

## 1. Goal
After (or during) a program, see in the Builder what was prescribed, what was
on the phone at Start, and what was actually done, cell by cell in the
program grid. The template stays fixed; the workout was adapted on the day.

## 2. Decisions (user, 6 December 2026)
- **Matching:** exact, by Builder references written into the import file
  (no guessing by label or exercise order).
- **Only programs exported from now on** get results. No fallback for
  programs already on the phone.
- **Data in:** import a GymLog backup into the Builder; the results are
  **kept** with the program. A later import adds new workouts and updates
  changed ones.
- **Three layers:** Rx (the Builder's prescription), Start (GymLog's `plan`)
  and Done (the actual).
- **View:** in the program grid, behind a **Show results** switch in the
  editor header. On: read-only grid with results. Off: the editor as today.
- **Cell layout:** Option A with aligned columns (mockup round 2):
  - Columns in every cell: **Sets × reps · kg · RPE · %1RM**, the same
    positions in every cell, with a small header line per workout band.
  - **Rx** row always. **Start** row only when it differs from Rx. **Done**
    row always (or "not yet", or "Skipped").
  - A set group added in GymLog is an extra line under Done.
  - %1RM is filled on the Rx row for % loads only.
- **Colours:** green = matches, amber = changed on the day (only the part
  that changed), blue = new information (kg logged for an RPE or RIR set, a
  change before Start, an added exercise), red = skipped.
- **Swapped exercise:** the Done row reads `⇄ <new name>`, its values on the
  next line.
- **Added on the day:** an "Added on the day" row at the end of the workout
  band, filled in the weeks where it happened.
- **Details panel:** a click on a cell opens the panel on the right (where
  exercise settings normally show) with Rx / Start / Done for sets × reps,
  kg, RPE and **Rest**, the exercise note, the date, and **earlier
  attempts** (below).
- **Repeat Workout in GymLog asks** what the repeat is (section 3.2):
  - **Ad-hoc workout:** not part of the program; never shown in the Builder.
  - **Redo program workout:** counts for the same program cell. The grid
    shows the **latest** attempt; the panel lists the earlier attempt(s) for
    reference. No count badge in the grid, no extra week column.

## 3. GymLog v80

### 3.1 Import keeps the Builder references
- The import file may carry `ref` on a workout and on an exercise
  (section 4.1). `doImport()` copies them onto the saved workout and
  exercise unchanged. Files without `ref` import as today.
- Nothing is shown. The import check screen ignores `ref`.
- Change Exercise, set groups, Move, Superset keep the exercise object, so
  `ref` stays. A new exercise added on the day has no `ref`.
- `plan` (1.9) copies the exercises, so the plan carries the same refs.

### 3.2 Repeat Workout asks
- From History (row ⋮ and Past Workout ⋮) and from the Queue (v77): when the
  source workout has a `ref`, a choice sheet opens (the app's own sheet, no
  `confirm()`):
  - Title: `Repeat "Wk2 D1 · Squat + Heavy Bench"`
  - **Redo Program Workout** — "Counts as this program workout in the Program
    Builder. The Builder shows the latest attempt."
  - **Ad-hoc Workout** — "A copy outside the program."
  - Cancel.
- A source without `ref` (older and ad-hoc workouts) repeats at once, as
  today, with no sheet.
- **Redo:** the copy keeps the workout `ref` and each exercise `ref`.
- **Ad-hoc:** the copy drops every `ref`.
- Both: the copy copies the plan values (1.9), stays a GymLog ad-hoc workout
  (`programId: null`, so the GymLog program's queue count and ending are not
  affected), and gets its own `plan` at its own start. Undo as today.

### 3.3 Version
- `APP_VERSION` and `CACHE_NAME` to v80.

## 4. Data

### 4.1 Import file (`docs/Program Import Format.md`)
Two new optional fields, written by the Builder's Export for GymLog:

```json
{ "label": "Block 2 - Strength - Wk2 D1",
  "ref": { "program": "bp-m4x9k2-7q", "week": 2, "workout": "wk1" },
  "exercises": [
    { "name": "Back Squat", "sets": 4, "reps": 5, "weight": 145,
      "ref": { "exercise": "ex3", "group": 0 } }
  ] }
```

- `ref.program`: the program's results id (4.2). `week`: 1-based.
  `workout`: the Builder workout id. `exercise` / `group`: the Builder
  exercise id and its set-group index (one GymLog entry per set group, as
  today).
- Hand-written and AI-written files leave `ref` out. The AI prompt says so.

### 4.2 Builder program: a results id
- Builder ids (`wk1`, `ex3`) are only unique inside one program, so the
  program gets one new optional field, `resultsId` (random text, e.g.
  `bp-m4x9k2-7q`), created at its first Export for GymLog.
- **Duplicate**, **Save as template** and **Use for athlete** give the copy no
  `resultsId` (it gets its own at its first export). Export/Import of program
  files and of everything keeps it. `isValidProgram` accepts it.

### 4.3 Builder results store: `builder_results_v1`
One object per `resultsId`, only for workouts that match a program in the
library:

```js
{ "bp-m4x9k2-7q": {
    importedAt: "2026-12-05T20:14:00",
    workouts: {                      // key: the GymLog workout id
      "wk_abc": { ref: { week, workout }, date: "2026-11-25",
                  durationSec, comment,
                  plan: [ ...exercises ], actual: [ ...exercises ] }
    } } }
```

- Exercises keep only what the grid and panel use: `ref`, `name`, `sets`,
  `reps`, `weight`, `rpe`, `rest`, `notes`, `extraGroups`, `supersetId`.
- Re-import: workouts are added or replaced by GymLog workout id; nothing is
  deleted. Results of a deleted program stay until **Clear results** (4.5).
- Included in **Back up everything** and **Restore backup**.
- Size: about 2 KB per workout; a 12-week, 4-a-week block is about 100 KB.

## 5. Builder b2

### 5.1 Import GymLog results
- New option in the Library's `Import` menu: **Import GymLog results**
  (after Import exercise list). Reads a GymLog **Backup All Data** file
  (the same file Import exercise list reads).
- Takes history workouts whose `ref.program` matches a library program.
  Queued workouts are ignored.
- Message: `Results added: 6 workouts for "Block 2 - Strength"`, one line per
  program; `No workouts in this backup belong to a program in the library.`
  when nothing matched.
- A workout with no `plan` (finished in GymLog before v79) still imports;
  its Start row is never shown.

### 5.2 Show results
- The editor header gets a **Show results** switch, only when the open
  program has results, with `Results from backup 05/12/2026 · 6 of 8
  workouts` next to it (date of the last import; done / exported workouts).
- On: the grid is read-only (no panel for settings, no Add exercise, no
  edits), cells as in section 2. Off: as today. Remembered per program in
  the session only.

### 5.3 Matching a cell
For week *w*, workout *W*, exercise *E*, set group *g*:
1. Attempts: result workouts with `ref.week = w` and `ref.workout = W`,
   newest date first. The **latest** is shown; the others are "earlier
   attempts" in the panel.
2. **Done:** the actual exercise with `ref = { E, g }`.
   - Missing, but in the plan: **Skipped**.
   - Name differs from the plan's: **swapped** (`⇄ name`).
   - `extraGroups`: extra lines under Done.
3. **Start:** the plan exercise with the same ref; shown only when its sets,
   reps, kg or RPE differ from Rx.
4. **Rx:** the program's current prescription for that week and group (kg =
   the load or the calculated kg; RPE = the load or the target).
5. **Added on the day:** actual exercises without `ref` (or whose ref is not
   in the program any more), in the workout's "Added on the day" row.
6. Not done yet: no attempt for that week and workout: `not yet`.
- Comparisons: sets, reps and kg as numbers; RPE as a whole number; a blank
  Rx kg with a Done kg is "new" (blue), never "changed".

### 5.4 Details panel
- Title `<exercise> · Week n`, `Workout n · <date>` (and `(redo)` when there
  are earlier attempts).
- Table: Rx / Start (or "same as Rx") / Done, columns Sets × reps, kg, RPE,
  Rest; the exercise note from GymLog.
- **Earlier attempt(s):** date, the Done row and the note of each, newest
  first.

### 5.5 Clear results
- In the editor's `⋯` menu when the program has results: **Clear results**
  (confirmation dialog, no `confirm()`): removes `builder_results_v1` entry
  for this program. The GymLog backup can be imported again.

### 5.6 Revision
- `BUILDER_VERSION` to `b2`.

## 6. Not in this phase
- Charts, per-exercise trends, a program summary, adherence numbers (the
  user chose the grid only; these can follow in Phase 5 with suggestions).
- Matching programs exported before b2.
- Editing results in the Builder.

## 7. Build order (stops for the user's test)
1. **Refs end to end:** Builder `resultsId` and refs in Export for GymLog;
   import format document and AI prompt; GymLog v80 keeps refs on import.
   Test: export a real program, import on the phone, back up, check the refs.
2. **Repeat Workout asks** (GymLog v80, same version as stop 1 if published
   together).
3. **Import GymLog results** and `builder_results_v1`, in Back up everything.
4. **Show results grid** with the aligned cells and the Added row.
5. **Details panel** with earlier attempts; **Clear results**.

## 8. Tests
- Export: every workout and exercise entry has a `ref`; `resultsId` is
  created once and kept on re-export; Duplicate / Save as template / Use
  for athlete get none.
- GymLog import keeps `ref`; old files without `ref` import as before.
- Repeat Workout with a `ref`: the sheet; Redo keeps refs, Ad-hoc drops them,
  Cancel does nothing; without a `ref`: no sheet.
- Builder import: matched workouts only, message per program, re-import
  replaces by id, no duplicates; a backup with no matches.
- Grid: as planned, missed reps, extra set group, change before Start, RPE
  only with kg logged, higher RPE, swap, skip, added exercise, not yet, a
  redo (latest shown, earlier in the panel), a workout without `plan`.
- Columns line up in every cell; %1RM only on % loads.
- Show results off: the editor exactly as before. On: nothing can be edited.
- Back up everything and Restore include the results; Clear results.
- The GymLog baseline backup (v58) restores in GymLog v80 and every screen
  looks as before.
