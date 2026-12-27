# GymLog — Changelog

The build-by-build log for GymLog (the phone app), newest first. Moved here
from `PROJECT_SUMMARY.md` on 13 December 2026 so that the summary stays short
enough to read every session. `PROJECT_SUMMARY.md` describes how the app works
now; this file says when and why each part changed. Program Builder changes
are logged in `builder/PROJECT_SUMMARY.md`.

**How to read it:** a newer section wins over an older one, and the code wins
over both. Each version's section starts with its status line: tested or
not, published (date), snapshot folder. Snapshot names before 13 December
2026 use the old `YYYYMMDD_Vn` form; `Snapshots\README.md` in OneDrive maps
them to the new folder names.

**Before changing a feature, read its section(s) here.** The feature index in
`PROJECT_SUMMARY.md` says which section to look for.

## Plan before the start, and History by program and week (Roadmap 2.10, v92, 27 December 2026)
In the same build as 2.8 and 2.9. Why: before the start the athlete could not see
the target RPE, the rest or the note without opening each exercise, and History
was one long list. Spec
`private docs/GymLog/specs/Feature Spec 2.10 Plan Before the Start and History by Program.md`.
**Built and tested in the browser (self-test 94 / 94 passed); published 27 December 2026, snapshot `2026-12-27 v92 b15`; the iPhone test is in ROADMAP "Open user tests".**

- **Today:** `quietLinesHTML()` adds the RPE and the rest to the last line of each
  entry until the workout starts (a pair: `unitRestSeconds()` on its second
  exercise). Notes show on one line (`.q-note.one`).
- **History:** `historyTree()` makes program > week > workout from the saved
  workouts at each drawing; nothing new is saved. `historyWeek()` reads the title
  first, because `ref.week` counts within a phase. Programs that are gone get
  their name from the note of `endProgram()`; workouts without a program go to the
  program that was current on their day. `historyTitle()` leaves out the program
  and the week. `historyFold` keeps what is open (not saved). The month headings
  (`monthHeading()`) are gone.
- **Tested:** new cases HIS-01 and HIS-02; also looked at with a real phone backup.

## One panel and one bar (Roadmap 2.9, v92, 27 December 2026)
In the same build as 2.8. Why: the exercise form and the bottom bar had a second
design on Queue and History. Spec
`private docs/GymLog/specs/Feature Spec 2.9 One Panel and One Bar.md`; approved
mock-up `Points 3, 4 and 6 - Now and Ideas.html` (point 3).
**Built and tested in the browser (self-test 94 / 94 passed); published 27 December 2026, snapshot `2026-12-27 v92 b15`; the iPhone test is in ROADMAP "Open user tests".**

- **Panel:** `panelLift()` works for the workout on the screen (Today, Queue view,
  Past Workout in edit mode). `renderExercisePanel()` gets `tw` = null outside
  Today, so there are no targets or set marks. `rowHTML()` replaces `cardHTML()`;
  `fieldsHTML()`, `groupRowHTML()` and `scrollExerciseToTop()` are gone. No
  exercise is open when a workout opens.
- **Bar:** one design; `#setBarWhat` is the line with the exercise on the other
  tabs. The pause button, the progress line and the Undo text are gone; Pause
  Rest and Undo Last Set are in the rest menu.
- **Tested:** new cases ONE-01 to ONE-04. Run the self-test at a normal zoom: at
  a zoom such as 152 % two size checks are off by less than 1 px.

## Number checks and focus start (Roadmap 2.8, v92, 27 December 2026)
`CACHE_NAME` and `APP_VERSION` are `gym-app-cache-v92`. Why: the fields took
-5 kg, 300 sets and "8-10" (and saved 8 without saying so), and focus mode
before set 1 had little to show. Spec
`private docs/GymLog/specs/Feature Spec 2.8 Number Checks and Focus Start.md`.
**Built and tested in the browser (self-test 94 / 94 passed); published 27 December 2026, snapshot `2026-12-27 v92 b15`; the iPhone test is in ROADMAP "Open user tests".**

- **One check for all fields:** `parseExerciseValue()`; the limits in words are
  `VALUE_HINTS`. A refused key puts the saved value back and shows a message.
- **Import:** `cleanImportExercise()` uses the same check. An impossible value is
  never saved: of a range the first number is saved, else the field stays empty;
  the text from the file goes into the note. Values already saved and Restore
  are not touched.
- **Focus mode** opens in `startSet()` at the first set of the workout, no longer
  in `startWorkoutFromBar()`. Start Workout stays on Today.
- **Tested:** new cases VAL-01, VAL-02, IMP-03; the cases that start a workout
  follow the new focus start, also in the Builder's self-test (XGL, RNP).

## Sheets, press feedback and sizes (Roadmap 2.7, v91, 27 December 2026)
`CACHE_NAME` and `APP_VERSION` are `gym-app-cache-v91`. Why: a review of v90
against two public sets of interface rules found seven small weak points. Spec
`private docs/GymLog/specs/Feature Spec 2.7 Sheets, Press Feedback and Sizes.md`;
approved mock-up `UI Polish v91 - Before and After.html`.
**Built and tested in the browser (self-test 85 / 85 passed); published 27 December 2026, snapshot `2026-12-27 v91 b15`; the iPhone self-test and a try of the swipe are in ROADMAP "Open user tests".**

- **Press feedback:** one CSS block at the end of the styles (`:active`). A new
  kind of button must be added there (SHT-06 finds a missing one). iOS needs
  the empty `touchstart` listener next to `swipeToClose()`.
- **Slide:** in CSS only. `.hidden` on `.sheet-overlay` / `.modal-overlay` still
  means closed, at once, but these two are never `display: none`: they turn
  invisible after the slide. The closed exercise panel keeps its fields for
  0.25 s, without their `data-id` (`panelClearTimer`). Reduce Motion: a fade.
- **Swipe down** (`swipeToClose()`, `SWIPE_ZONE`): menus and the exercise panel,
  from the handle or the title. Questions (`.modal-box`, `.sheet.ask`) have no
  handle and no swipe.
- **Scroll lock:** `body:has(> .sheet-overlay:not(.hidden))`.
- **Sizes:** fields of an open row 44 px (Queue view and editing a Past Workout);
  Past Workout headings 11 px and notes 13 px; the focus mode target line has
  room for the "g" of "kg", the ring does not move.
- **Not changed:** saved data, the import format, the Builder.
- **Tested:** self-test 85 / 85 (new: SHT-01 to SHT-07). Queue view, Past Workout,
  a question and Restore looked at with the baseline at 390 px. Not tested on
  the iPhone.

## Quiet list on Today (Roadmap 2.6, v90, 26 December 2026)
`CACHE_NAME` and `APP_VERSION` are `gym-app-cache-v90`. Why: the user found the
normal mode of Today too busy; it had 10 text sizes and 22 controls. Spec
`private docs/GymLog/specs/Feature Spec 2.6 Quiet List.md`; approved mock-up
`Normal Mode Rethink - Round 3.html` (option A1 with superset marker S1).
**Built and tested in the browser (self-test 78 / 78 passed); published 26 December 2026, snapshot `2026-12-26 v90 b13`; the iPhone self-test and one real workout are in ROADMAP "Open user tests".**

- **List** (`renderTodayExercises`, `quietRowHTML`): the whole workout in its own
  order, one row for each exercise, two text sizes (`--q-1` 17, `--q-2` 14).
  Finished rows are grey with a check mark. Replaces the large active exercise,
  "Up next", "n done", the set squares and "Tap to edit" of v88.
- **Active exercise:** highlighted only after the start, as a lighter band
  (`.q-now`): the line of the next set in white, the target RPE, 2 lines of the
  note, "2 of 4 sets started" and "Log RPE" (then "RPE 9, target 8"). It scrolls
  into view when it changes (`showActiveBand`, `bandSeenId`).
- **Superset:** one row (`data-id` first, `data-with` second exercise) with the
  word and a line at the left. It cannot be chosen for a new superset any more
  (before, that left the third exercise with half a superset).
- **Panel** (`#exPanel`, `renderExercisePanel`): a tap on a row opens the fields in
  a bottom sheet. `openExerciseId` says which one. Its cards are
  `.exercise.open` like the rows of the Queue view, so `onExerciseClick` and
  `onExerciseInput` serve both. The empty RPE field shows the target as its
  placeholder. A superset with two rest times in old data shows the one that the
  timer uses. Most ⋮ actions close the panel.
- **Bar on Today:** the rest time (a tap opens Pause Rest and Undo Last Set) and
  the green button. Undo Last Set is Back One Set. The other tabs keep the old
  top line.
- **Header:** title, and under it the description or "19:20 · 3 of 5 done".
- **Workout ⋮:** new there: Add Exercise, Workout Comment, Finish Workout. The
  Finish Workout question has a comment field.
- **Not changed:** saved data, focus mode, the Queue view, editing a Past Workout.
- **Tested:** self-test 78 / 78 (new: QLT-01 to QLT-08; changed with the screen:
  SAF-04, NRM, PLN, COR, TOD, LFT, REL-01). Screens looked at with the real
  Block 3 Wk9 D1 at 390 and 360 px, also the Queue view, a Past Workout with
  Edit, and the empty screen.

## Same lift as one exercise (Roadmap 2.5, v89, 25 December 2026)
`CACHE_NAME` and `APP_VERSION` are `gym-app-cache-v89`. Why: an import file has
a top set and its back-off sets as two entries, and GymLog showed two
exercises. Spec `private docs/GymLog/specs/Feature Spec 2.5 Same Lift as One
Exercise.md`; mock-up `Same Lift as One Exercise - Mock-up.html`.
**Built and tested in the browser (self-test 70 / 70 passed); published 25 December 2026, snapshot `2026-12-25 v89 b12`; iPhone self-test passed 26 December 2026 (68 / 70, 2 skipped as expected); one real workout is in ROADMAP "Open user tests".**

- **Display only.** Entries next to each other with the same name, none in a
  superset, show as one "lift" of several "parts" (`workoutLifts`,
  `liftOfUnit`, `liftTotal`, `liftCount`, `liftDone`). Saved data, backups, the
  import format, `ref` and the Builder do not change. Units, `startSet()` and
  `progress` still work per entry. Not chosen: an RPE, rest and note for each
  set group in the data (a real merge would lose data in all 29 cases of Block 3).
- **Today** (`todayLiftHTML`, `targetLinesHTML`): one row, one line per set
  group, squares and set numbers over the whole lift. In the rest after the top
  set the back-offs are already large (`shownUnit`).
- **RPE:** one for each part. The button stays on the top set until the
  back-offs start and names the weight ("200 kg · Target 9").
- **Notes** (`partNote`): pieces between ";" that an earlier part already has are
  hidden on Today, in focus mode, History and Last 3 Sessions. The fields show
  the full note.
- **⋮** works on the whole lift (change, move, delete, reset). Superset asks
  which part (`choosePart`). ✕ in the fields removes one part (`removePart`).
  Back One Set on the first back-off set goes back to the rest before it.
  `nextUnit` takes an unfinished part of the same lift first.
- **Focus mode:** "Exercise 2 of 5" and the squares count lifts; the Next box
  waits for the last set of the lift.
- **History table, Last 3 Sessions, All Sessions:** the name once, own RPE and
  rest per part; one entry per workout (`getRecentPerformance` now returns
  `{ date, entries }`). "n exercises" in lists counts a lift once (`exerciseCount`).
- **Not changed:** the Queue view and editing a Past Workout keep one row per entry.
- **Tested:** self-test 70 / 70 (new: LFT-01 to LFT-08, and PLN-01 and PLN-02 for
  the plan of a workout finished without Start; changed: TOD-01 to TOD-06).
  Builder self-test 150 / 150. Screens compared with the mock-up at 402 px. Also
  a scripted run of the real Block 3 at 360 px: imported through the app, all 61
  workouts done and finished (half in focus mode), a different RPE for each of the
  429 entries, 29 joined lifts. Saved data, plan, History table, set numbers and
  RPE button were right in every workout.

## Today screen, back-off rest, RPE target and logged (Roadmap 2.4, v88, 25 December 2026)
`CACHE_NAME` and `APP_VERSION` are `gym-app-cache-v88`. Why: a review of the
app as a powerlifter would use it, with the real Block 3. Spec `private
docs/GymLog/specs/Feature Spec 2.4 Today Screen, Rest and RPE.md`; mock-up
`Today Screen Redesign - Options.html`, Option A.
**Built and tested in the browser (self-test 60 / 60 passed); published 25 December 2026, snapshot `2026-12-25 v88 b8`; iPhone self-test passed 25 December 2026 (58 / 60, 2 skipped as expected); feature closed, one real workout is in ROADMAP "Open user tests".**

- **Today's Workout** (`renderTodayExercises`, `todayUnitHTML`,
  `todayCardHTML`, `targetHTML`): the active exercise is large at the top
  (`.now`), its target opens the fields (`fieldsHTML`, shared with
  `cardHTML`); the others are one line each under "Up next"; finished ones
  are folded into "n done" (`doneFoldOpen`). Every row starts closed. The
  Queue view and editing a Past Workout keep `cardHTML`.
- **Header:** one row. `positionTitle()` moves `#dayTitle` into
  `#eyebrowRow` on Today; `.started` makes it small and hides the
  description. No date label. Hold to Pause is gone; Pause and Resume
  Workout Clock are in the workout ⋮ (`toggleWorkoutTimer`).
- **Comment box:** after the exercises on Today, before them elsewhere.
- **Set bar:** two rows. The top one (time, what, pause) shows only for a
  rest, an Undo or "All sets done"; other tabs always show it. The set
  squares moved to the active exercise.
- **Colour:** solid accent colour on the main button only. Active tab, rest
  line, next-set mark and focus button are white. Focus mode keeps its green.
- **Same lift again** (`sameLiftNext`, `startSameLiftNext`): an import file
  has a top set and its back-off sets as two exercises with one name. The
  rest now runs between them, and one tap moves on and starts the first set
  ("Start Back-off Sets", or "Start Next Set" when the weight is not lower).
  Different exercises still get no rest.
- **RPE** (`rpeTarget`, `rpeLogged`, `logRpe`, `renderRpeButton`): the RPE
  button on Today and in focus mode shows "RPE" / "Target 8", then "RPE 9.5";
  red from 1 over. `ex.rpe` is the target until one is logged, so nothing
  logged counts as on target. `progress.rpe` marks the logged ones. Undo
  keeps a logged RPE (`putProgressBack`); Reset Workout puts it back.
- **Half steps:** RPE 1 to 10 in steps of 0.5 (`parseRpe`): field, picker,
  import check. This replaces the whole numbers of v73. Builder b8 does the same.
- **Tested:** self-test 60 / 60 (new: TOD-01 to TOD-08; changed: NRM-05,
  NRM-09, COR-08). By screenshot with the real Block 3 (Wk6 D1) at 390 and
  360 px: top set and back-offs, RPE over the target, focus mode, open
  fields, a superset, the unfolded list. Found and fixed there: the title
  12 px off, "@ RPE" cut off in focus mode (removed), two supersets in a row
  that looked like one.
- **First iPhone run (25 December 2026): 52 / 60, FOC-04 red** (FOC-05 to
  FOC-09 only because they follow it). Not an app fault: the ring was 0.34 px
  off while the page behind focus mode still scrolled, and the check wanted an
  exact match. FOC-04 and FOC-06 now allow less than 1 px (`ringStays`); a
  planted 1 px jump still turns FOC-04 red. Only `selftest.html` changed, so
  the version stays v88. Published 25 December 2026, without a new snapshot (the
  app is the same as in `2026-12-25 v88 b8`). Second iPhone run passed: 58 / 60, 2 skipped.

## Automated Self-Test (Roadmap 1.12, v87, 19 December 2026)
`CACHE_NAME` and `APP_VERSION` are `gym-app-cache-v87`. Why: each build was
tested by hand, new feature only, so a change could break an older feature
unnoticed. Spec `OneDrive docs/GymLog/specs/Feature Spec 1.12 Automated
Self-Test.md`; every case with steps and expected results in `OneDrive
docs/GymLog/GymLog Test Cases.md`. Both steps (1 and 2) are in v87; step 2
changed only the test page and its data, not the app.
**Built and tested in the browser (self-test 52 / 52 passed); published 19 December 2026, snapshot `2026-12-19 v87 b3`; tested by the user on the iPhone (19 December 2026, passed). Done.**

- **Test mode** (only with `?selftest` in the address, never saved):
  - A script at the top of `<head>` runs before everything else. It patches
    `Storage.prototype` in the app's own window so any localStorage or
    sessionStorage key that does not start with `gymtest` is refused (a read
    gives `null`, a write or remove does nothing) and logged in
    `window.__selftest.blocked`. It also records browser dialogs
    (`alert`/`confirm`/`prompt`, which do nothing in test mode) and errors.
  - `storageKey()` maps the app's key names: `gymapp_x` → `gymtest_x`,
    `gymlogFocusOpen` → `gymtestFocusOpen`; outside test mode it changes
    nothing. All 17 direct `localStorage` / `sessionStorage` calls now go
    through `store` / `sessionStore`, which use it. Backup files keep the
    `gymapp_` names, so real backups restore into test mode unchanged.
  - Marker: `#testMark`, a 3 px orange frame (inset `box-shadow`) and a
    "TEST" label at the top right, `position: fixed`, top `z-index`,
    `pointer-events: none`: nothing moves and every tap goes through.
- **`selftest.html`** (repo root, not linked from the app, not in the
  offline cache): opens `index.html?selftest` in a 402 × 874 frame (iPhone
  17), taps through the cases, shows ✓/✗ per case with the failed step, a
  total line, Copy results; `?auto` starts on its own; the result is in
  `window.selftestResult`. Groups run their cases in order; each group
  starts from fresh test storage (seeded directly, or empty for IMP).
  Guard checks (GRD-01 to GRD-07) run after every case. Before and after the
  run it compares every non-test key (SAF-01) and deletes all test keys.
- **`selftest/program.json`**: the fake test program (Variety Day, Focus
  Day, Spare Day). The import format has no set groups, so the seeded data
  adds Test Bench's two set groups itself.
- Cases in step 1: SAF-01 to SAF-04, IMP-01 and IMP-02, NRM-01 to NRM-10,
  GRD-01 to GRD-07 (23). GRD-07 (no key refused by the lock) is new since
  the spec draft.
- Tested in the browser pane (local server `gymlog-repo`): 23 / 23 passed in
  8 s. Regression check: two planted faults (a superset round counting only
  the first exercise; the History key left unmapped) turned the run red at
  NRM-07, SAF-02 and GRD-07; the lock refused the unmapped key, and the
  localhost `gymapp_` data stayed unchanged (SAF-01 passed). Faults removed,
  file checked identical to before, run green again. Without `?selftest` the
  app shows no marker and `GYMLOG_TEST_MODE` is unset.
- **Step 2** (same day, `selftest.html` and `selftest/` only): cases COR-01 to
  COR-09 (Back One Set, Undo, Reset This Exercise, Start This Exercise,
  Reset Workout), FOC-01 to FOC-09 (Focus Day through focus mode: squares,
  Next box, 12 sets, set groups, the long note, ⋮, ✕ and back, Finish),
  REL-01 and REL-02 (reload mid-workout, normal and focus), BAK-01 to BAK-03
  (Back Up All Data, Restore by paste, Undo Last Restore, broken pastes),
  MIG-01 (a v58 backup), REP-01 to REP-03 (Redo, Ad-hoc, from the Queue) and
  REAL-01 and REAL-02 (the real baseline, restored and worked through, in
  test storage only). 52 cases in all.
  - The test page takes the Back Up file's text in the frame, so nothing is
    downloaded. A restore reloads the app; the page waits for it and keeps
    what the app logged before the reload for the guard checks.
  - `selftest/old-data-v58.json`: a fake v58 backup (old single
    `gymapp_program_v1` key, 2 queued, 3 in History). Not named "backup",
    which `.gitignore` blocks.
  - A case that cannot run is skipped (grey, counted in the total line as
    "n skipped", not a failure): REAL on any server without
    `/__baseline.json`, such as the live site.
  - Found while building (the test cases document now matches the app):
    the exercise ⋮ is on an open row only; Start This Exercise counts the
    exercise's first set at once; Repeat Workout from History puts the copy
    first (Today's Workout), from the Queue directly behind the workout; text
    that is not a backup gets the message "This file doesn't look like a
    gym data backup." (the "Restore failed" dialog is only for a failed
    save).
  - Tested in the browser pane: 52 / 52 passed in 30 s; with
    `/__baseline.json` hidden, 50 / 52 passed and 2 skipped (total green).
    Regression check: four planted faults (Back One Set drops the earlier
    rest; focus mode does not reopen after a reload; the migration keeps the
    old program key; Redo drops the exercise references) turned the run red
    at COR-01, REL-02, MIG-01 and REAL-01, and REP-01; SAF-01 stayed green.
    Faults removed, `index.html` checked identical to before.

## Focus Mode note: two lines, then scroll (Roadmap 1.3, v86, 17 December 2026)
`CACHE_NAME` and `APP_VERSION` are `gym-app-cache-v86`. Why: the user closed
the 1.3 phone test (17 December 2026, everything passed); the one piece of
feedback was that a long exercise note was cut off with … and could not be
read in full.
**Built and tested in the browser; published 17 December 2026, snapshot `2026-12-17 v86 b3`; tested by the user on the iPhone (17 December 2026, passed). Done.**

- `.f-note` in focus mode wraps to at most two lines (18 px line height,
  `max-height` 36 px) instead of one line with …; a longer note scrolls inside
  itself (`overflow-y: auto`, `overscroll-behavior: contain`, so the page
  does not move), and its bottom fades while there is more text
  (`.f-note.more`, `updateFocusNoteFade()`, called after each render of
  `#focusNow` and on scroll, caught in the capture phase since scroll does
  not bubble).
- Two lines fit in the fixed 128 px "now" zone, so the ring stays where it
  was. The zone is only rewritten when its text changes (`setBarHTML`), so a
  scrolled note keeps its place while the timer runs.
- Supersets still show no notes.
- Tested in the browser at 390 × 844 with the real baseline backup
  (Hamstring Curl Machine): a two-line note shows in full, no fade, zone
  128 px, ring top 196 px as before; a five-line note shows two lines with
  the fade, scrolls to the end (fade gone, page not scrolled); after Start
  Set 1 and 3 s of timer the note keeps its scroll position. No console
  errors.

## Restore by paste (v85 + Builder b3, 14 December 2026)
`CACHE_NAME` and `APP_VERSION` are `gym-app-cache-v85`. Why: the user moves to
a new managed iPhone, which cannot pick a backup file in GymLog. Last open part
of "Get files onto a managed iPhone" (ROADMAP section 6).
**Built and tested in the browser; published 14 December 2026, snapshot `2026-12-14 v85 b3`; tested by the user on an iPhone (14 December 2026, the paste path; the app needed one restart to load v85). Done.**

- **GymLog:** Settings → Restore from Backup opens a sheet like Import: paste
  box, Choose File (fills the box), Check Backup (`#restoreOverlay`,
  `openRestoreModal()`, `restoreFileName`). The text goes through the same
  `validateAllDataFile` and v72 restore check (`openRestoreCheck`); a paste is
  named "Pasted backup". Errors show in the sheet: empty box, cut-off text,
  not a backup.
- **Builder b3:** Send file to phone also takes a GymLog backup
  (`isGymLogBackup`: `_meta.app` or a `gymapp_` key; the builder only reads the
  file). The dialog shows the workout count, the date and the Restore steps.
  A backup is too large for a QR code: use Copy link and email it.
- **phone.html:** a backup link shows "GymLog backup", the counts, Copy Backup
  and the Restore steps (`isBackup`, `showBackup`).
- Tested in the browser with the user's real backup of 14 December 2026
  (72 KB, 48 workouts): link 10,519 characters; unpacked text equals the file;
  empty GymLog → paste → Check Backup → Replace All Data; after the reload
  History 48, Queue 9, Block 2 current, 59 exercises, Undo Last Restore
  offered. Empty, cut-off and wrong text give their messages. No console
  errors.

## Focus Mode feedback (Roadmap 1.3, v84, 14 December 2026)
`CACHE_NAME` and `APP_VERSION` are `gym-app-cache-v84`. From the user's
first real workout in focus mode (v83, 14 December 2026).
**Built and tested in the browser; published 14 December 2026, snapshot `2026-12-14 v84 b2`; tested by the user on the iPhone (17 December 2026, every check passed). Done. Follow-up: the long note, v86.**

- **Header copies Today's:** ✕ is a 32 px boxed button where the Focus
  button sits on Today (`.f-close`); the clock sits where Today's clock
  is (same font, 50% opacity when paused); ⋮ has no box and is Today's
  `header-menu-btn` (`.f-menu`). Measured: ✕ (16, 20), clock (68, 26),
  ⋮ (338, 12) on both screens at 390 × 844.
- **Note on its own line** under the exercise name (`.f-note`, italic,
  cut off with … when long). Supersets still show no notes.
- **Set squares under the ring** (`#focusSets`, `renderFocusSets()`);
  "Set n of total" past 12 sets also moved there. Zones are now header
  60 px, now 128 px, ring + squares 284 px.
- **Next box** sits at the bottom of its space (`align-self: end`) and
  shows only once the exercise's last set has started
  (`renderFocusNext(w, next, uDone)`).
- **RPE in focus mode:** an RPE button left of the main button
  (`#focusRpeBtn`, `renderFocusRpe()`) shows the exercise's RPE ("8 · 7"
  for a superset, "–" when empty) and is available at all times. It opens
  a sheet with 1–10 per exercise (`openFocusRpe()`, `pickFocusRpe()`). A
  tap sets `ex.rpe` (the same field as Today's RPE box) and saves with
  `saveQueue()`, so the 1.9 plan keeps the planned RPE; a second tap on
  the chosen number clears it. One exercise: the sheet closes; superset:
  it stays open, with Done. `openSheet()` now also takes `bodyHTML` and
  `cancelLabel` for option sheets.
- Tested in the browser (localhost:8126, baseline backup, 390 × 844 and
  375 × 667): header positions identical to Today; note line; squares
  under the ring through sets 1–3; Next box hidden on sets 1–2 and shown
  at the bottom on set 3; RPE 9 saved, shown on Today's RPE box, plan
  still 7; superset sheet (two blocks, stays open, both set to 10, a
  second tap clears one, button "– · 10"); All sets done screen; ⋮ sheet;
  no console errors.

## Workout Focus Mode (Roadmap 1.3, v83, 13 December 2026)
`CACHE_NAME` and `APP_VERSION` were `gym-app-cache-v83` (now v84). Spec:
`OneDrive docs/GymLog/specs/Feature Spec 1.3 Workout Focus Mode.md`
(section 8 lists the as-built differences); final mock-up
`OneDrive docs/GymLog/mockups/Workout Focus Mode - Round 7.html`.
**Built and tested in the browser; published 13 December 2026 in commit
`b834a8d`, snapshot `20261213_V2`; tested by the user on the iPhone (14 and 17 December 2026, every check passed). Done.**

- **What it is:** a full-screen overlay (`#focusScreen`, z-index 46: above
  the tab bar and set bar, below the picker, sheets and dialogs) showing
  Today's Workout while it runs. Fixed grid rows (header 56 px, now 136 px,
  ring 268 px, Next box, button), so the ring never moves. Only displays
  existing state (`w.timer`, `w.progress`, the exercises); no editing.
- **Open / close:** `openFocus()` from Start Workout
  (`startWorkoutFromBar()`) and from the Focus icon (`#focusOpenBtn`,
  replaces the date in Today's header once the workout has started,
  `syncFocusButton()`); `closeFocus()` from ✕ and at the start of
  `completeActiveWorkout()`. `renderFocus()` closes it by itself when
  Today's Workout changes or is no longer started.
- **Rendering:** `renderFocus()` every 250 ms while open and visible
  (`syncFocusInterval()`), and from `refreshAfterProgress()`. Parts:
  `renderFocusNow()` (exercise x of y, name and note, set squares or
  "Set n of total" past 12, target via `focusTargetLine()` = `groupLine()`
  of the next set's group; superset rows with "Done"), `renderFocusRing()`
  (Ready / Next set in / Paused / Rest over + "Over 5:00" / No rest / All
  done), `renderFocusNext()` (scrolls; `.more` fade while not at the end).
- **Shared with the set bar:** `barButtonText()` and `barPrimaryAction()`
  (the bar's click handler now calls it), `unitRestSeconds()` (also used by
  `startSet()`). The ⋮ sheet (`openFocusMenu()`) offers only Back One Set
  and Reset This Exercise; ⋮ is invisible when neither applies. Messages
  sit above the focus button (`positionMessageBar()`).
- **Reopen after reload:** `localStorage["gymlogFocusOpen"]` = the workout
  id (no `gymapp_` prefix, so other tabs do not reload; not in backups).
  Checked once at startup.
- **Screen stays on:** `requestFocusWakeLock()` / `releaseFocusWakeLock()`
  (Screen Wake Lock; asked again on `visibilitychange`). Refused by the
  preview browser, so untested; to check on the iPhone (iOS 18.4+).
- **Finish Workout dialog** (both screens): "Workout will be moved into
  History." plus the duration; the incomplete-exercises line stays.
- Tested in the browser (localhost:8151, baseline backup with two
  supersets and set groups added, 390 × 844 and 375 × 667): every ring
  state, ring top identical (206 px) on all screens and both sizes, set
  group targets, Done lines, Start Set wording for supersets, Next box
  scroll and fade, ⋮ Back One Set (rest restored) and Reset (dialog,
  Ready, ⋮ hidden), reopen after reload, ✕ and the header icon, Finish
  (short text, focus closed, History). One bug found and fixed: a hidden
  Next box let the button move up on the last screen.

## Set Corrections follow-up (Roadmap 1.11, v82, 13 December 2026)
`CACHE_NAME` and `APP_VERSION` were `gym-app-cache-v82` (now v83). From the focus mode
(1.3) mockup round 7, applied to the normal Today screen at the user's
request:

- **Reset This Exercise asks first:** `requestResetExercise()` opens the
  confirm modal ("Reset Name?", "Set count goes back to 0.", Reset);
  `resetExercise()` is unchanged (still shows the Undo message).
- **Back One Set after the rest ran out:** `backOneSet()` restores
  `progress.back.rest` only if it is paused or still running; a rest whose
  `endAt` has passed becomes `null`, so the bar shows no overtime and waits
  at Start Set.
- v81 published in commit `441e617` (12 December 2026).
- Tested in the browser with the baseline backup (localhost:8150): back
  with the rest running (rest kept, Start Set 2) and run out (rest null,
  Start Set 2, clock still running); Reset via the menu → dialog → 0/3,
  Start Set 1, Undo message; Cancel keeps the count. Committed and published 13 December 2026
  in commit `2a7e4be`; snapshot `20261213`. Phone test passed (user, 13 December 2026).
- Focus mode design decision (1.3): the Next box scrolls with a bottom fade
  when its list is longer than the space (option A).
- 1.3 spec drafted 13 December 2026: `OneDrive docs/GymLog/specs/Feature Spec 1.3 Workout
  Focus Mode.md`. Not built. Reopen after reload and Screen Wake Lock: yes
  (user, 13 December 2026); Android back skipped (iPhone only). Spec and mock-ups
  moved to OneDrive docs the same day. Docs move: commit `10fc31c`.

## Set Corrections (Roadmap 1.11, v81, 11 December 2026)
`CACHE_NAME` and `APP_VERSION` were `gym-app-cache-v81` (now v82). Spec:
`OneDrive docs/GymLog/specs/Feature Spec 1.11 Set Corrections.md`. Built and tested in the
browser with the baseline backup. On 12 December 2026 the user agreed the
two defaults (Reset Workout removes the start plan; Back One Set goes back
one set only) and asked to publish: committed and published 12 December
2026; snapshot `20261212`. Phone test passed 13 December 2026. Came out of the
Workout Focus Mode (1.3) design
rounds: a mistaken Start Set could only be taken back for 6 seconds.

- **Back One Set** (exercise ⋮, active unit): `canGoBackOneSet()`,
  `backOneSet()`. `startSet()` now writes `progress.back = { id, n, rest }`
  (the rest before the tap); Back One Set lowers the count by one for every
  exercise of the unit, puts that rest back and deletes `back` (once per
  tap). The clock is never touched. Message with Undo
  (`restoreProgress()`).
- **Reset This Exercise** (exercise ⋮, any unit with a set counted):
  `resetExercise()` clears the unit's counts; on the active unit the rest
  and `back` go too. Replaces "Restart This Exercise", which started a set
  at once. Start This Exercise now shows only for a unit with no set
  counted. Message with Undo.
- **Reset Workout** (workout ⋮, replaces Reset Workout Timer; action id
  still `reset-timer`): shown when the clock runs or a set is counted.
  Deletes `timer`, `progress` and a `plan` with `when: "start"` (1.9), so
  the bar says Start Workout and the plan is taken again at the real start.
  The dialog lists what it clears.
- **Known limit:** a workout restored from History keeps its old plan; if it
  is started and then reset, that plan (taken at its first run) is removed
  and a new one is taken at the next start.
- **Tested (browser, baseline v58, 390 × 844):** Back One Set after the
  Undo (count and rest back, not offered twice), after the last set (Next
  Exercise becomes Start Set 3), on a superset pair (both counts), bar Undo
  still works; Reset This Exercise on the active unit (bar Start Set 1,
  clock running) and on a finished unit (active unit and rest kept); Reset
  Workout (bar Start Workout, no timer, progress or plan), an edit after it
  goes into the new plan at the real start; the real menus and dialog. Not
  tested on the phone.

## Docs update: 1.10 Missed Reps Logging closed (7 December 2026)
Decided not to build Roadmap 1.10. Set Groups (1.8) and Planned vs. Actual
(1.9) already cover it: a missed set is logged by hand as an extra set
group (after 5, 5, 3: 2 × 5 + 1 × 3), the workout's `plan` keeps the
target, and the Program Builder's results grid shows the miss. The user
accepts the few extra taps (missed reps should be rare) and mentions a
miss in the exercise notes; GymLog shows nothing new. `index.html` and
`sw.js` are unchanged, so the cache version stays `gym-app-cache-v80`.

## Builder references and Repeat asks (v80, 6 December 2026)
`CACHE_NAME` and `APP_VERSION` were `gym-app-cache-v80` (now v81). Spec:
`OneDrive docs/Program Builder/specs/Feature Spec 2.1 Program Builder Phase 4 Results.md`
(section 3). Ships with Program Builder b2. Built and tested in the browser
(script plus the real Repeat sheet); **not tested on the phone** (see
ROADMAP.md, "Open user tests"). Committed and published on 7 December 2026
(`ecd3fd2`, with v79 and Builder b2); snapshot `20261207`.

- **Import keeps `ref`:** `importedWorkoutRef()` / `importedExerciseRef()`
  copy an optional `ref` from the import file onto the workout
  (`{ program, week, workout }`) and the exercise (`{ exercise, group }`).
  Anything in another shape is dropped. Never shown. Change Exercise, set
  groups, Move and Superset keep the exercise object, so the ref stays;
  `plan` (1.9) copies it too.
- **Repeat Workout asks** (`askRepeatKind()`): when the source workout has a
  `ref`, a sheet offers **Redo Program Workout** (the copy keeps every ref,
  so the Builder counts it as that program workout and shows the latest
  attempt) or **Ad-hoc Workout** (every ref dropped). From History (row ⋮,
  Past Workout ⋮) and from the Queue. A workout without `ref` repeats at
  once, as before. `repeatWithUndo()` / `repeatQueuedWithUndo()` take a
  third argument `keepRefs`; `copyWorkoutForQueue(src, keepRefs)`. The copy
  stays a GymLog ad-hoc workout (`programId: null`) either way.
- **Tested:** refs kept on import; old files and malformed refs; the sheet
  (text, Redo, Ad-hoc); no sheet without a ref; the baseline v58 backup
  restores and repeats as before; no console errors.

## Planned vs. Actual Tracking (Roadmap 1.9, v79, 6 December 2026)
`CACHE_NAME` and `APP_VERSION` were `gym-app-cache-v79` (now v80). Spec:
`OneDrive docs/GymLog/specs/Feature Spec 1.9 Planned vs Actual.md`. Built and tested in
the browser with the baseline backup; awaiting the user's test. Published
(`a307dc0`); no snapshot of its own (included in `20261207`). Nothing new
on screen (user decision: the comparison lives in the Program Builder).

- **Data model:** one optional field on a workout, `plan: { takenAt, when,
  exercises }`, a frozen deep copy of the exercises. The workout's own
  `exercises` are the actual. No migration; old workouts have no `plan`.
- **When:** `"start"` at the first start of the clock (Start Workout, or a
  set started from a row); `"edit"` just before the first change of a
  workout that has not started, marked `provisional` and replaced at the
  start, so edits before Start belong to the plan; `"finish"` for a workout
  finished with no start and no change. Finishing removes `provisional`; a
  plan without it is never replaced (Restore to Queue, a second start).
- **How:** `takePlans()` runs inside `saveQueue()` and compares every
  queued workout with the exercises it last saved (`savedQueueExercises`,
  refreshed by `rememberSavedQueue()`), so every kind of change counts
  (fields, Change Exercise, Delete, Add, set groups, Move, Superset) with
  one hook. A failed save puts the plans back. History edits never touch
  the plan (they use `saveHistory()`). `completeActiveWorkout()` finalises
  the plan.
- **Repeat Workout:** `copyWorkoutForQueue()` copies `plan.exercises` when
  there is one, else the logged values (as before). The copy has no plan.
- **Backups:** `plan` is part of the queue and history keys, so Backup All
  Data and Restore carry it unchanged.
- **Tested (browser, baseline v58):** edit before start (plan keeps 150 kg,
  actual 142.5), typing in the real field, Start Workout and Start This
  Exercise take a `"start"` plan, edits after start (weight, set group,
  Change Exercise keeps the id, Delete) leave the plan, Finish keeps it,
  finish without start or change (`"finish"`, equal to actual), edited then
  finished then restored and started (plan kept), Repeat from a planned and
  from an old workout, stored in localStorage, Past Workout unchanged, no
  console errors. Not tested on the phone.

## Set Groups and a compact exercise row (Roadmap 1.8, v78, 2 December 2026)
`CACHE_NAME` and `APP_VERSION` were `gym-app-cache-v78` (now v79). Spec:
`OneDrive docs/GymLog/specs/Feature Spec 1.8 Set Groups.md`. Mockup (approved after three
rounds): `OneDrive docs/GymLog/mockups/GymLog Set Groups and Compact Row - Options.html`.
Tested and approved by the user, committed and published; snapshot
`20261202`. Waits for the phone test.

- **Rethought 1.8:** instead of logging every set, an exercise can hold
  **set groups**: the main line plus extra lines, each with its own sets,
  reps and weight ("4 × 8 @ 70 kg, then 1 × 5 @ 80 kg"). RPE, Rest and
  Notes stay one per exercise (user decision).
- **Data model:** one optional field, `extraGroups: [{ sets, reps, weight }]`.
  The main line stays in the exercise's own `sets` / `reps` / `weight`.
  Absent = no groups; an exercise without groups is saved exactly as
  before (`tidyExtraGroups()` deletes an empty array), so no migration.
  Helpers: `extraGroupsOf()` (read, bad entries skipped),
  `ensureExtraGroups()` (change, cleans in place so indexes match the
  screen), `exerciseGroups()` (main line + extras), `copyExtraGroups()`
  (copies never share group objects), `groupSetCount()`,
  `groupIndexOfSet()`.
- **Set count:** `setsTotal()` is the sum of all lines (a line without Sets
  counts 1). Supersets keep their rule (one shared count, as many rounds as
  the larger exercise).
- **Compact open row:** header 48 px; Sets · Reps · Weight in one grid row
  of 40 px fields (`groupRowHTML()`, `.ex-grid`, labels only on the main
  line); each set group one more row with a ✕ (`.grp-x`); RPE and Rest as
  small fields with the label beside them (`.ex-minor`, option A); Notes
  one line that grows (`autoSize` on render and input). The − and +
  buttons are gone (`stepperHTML`, `STEP_SIZE`, the `step` action, the
  `i-minus` icon removed). An open superset pair now fits between the
  header and the set bar on a 390 × 844 phone (measured: 254 + 214 px with
  one extra group, was 292 px per exercise).
- **Add New Set Group** (exercise ⋮, after Change Exercise): a new line
  with 1 set and the reps and weight of the line above; focus on its
  Weight. **✕** removes a line at once; message "Set group removed" with
  Undo (`removeSetGroup()`).
- **Today's Workout marks** (`groupMarks()`): a line whose sets are all
  counted is grey (`.done`); in the active exercise or pair, each exercise
  underlines the line of its next set in the accent colour (`.next`), also
  with only one line. `refreshGroupMarks()` updates marks and counts in
  place when Sets is typed (no re-render, the keyboard stays).
- **Set bar hint** (`nextGroupHint()`): when the next set starts a new group,
  the bar text is "Next: 5 × 80 kg · Incline Bench" in the accent colour,
  without "set 4 of 5" (the pips show it). Values first because a 390 px
  phone cuts the end (changed from the mockup during testing).
- **Summaries:** closed rows (`exerciseSummaryHTML()`) and the ⋮ sheet
  subtitle (`exerciseSummaryText()`, `.sheet-sub` is `pre-line`) list the
  groups underneath one another, RPE on the last, then the note on its own
  italic line for **every** exercise. Picker and import check use one line,
  groups joined with ", " (`exerciseSummary()`). Recent, the progress screen
  (heaviest group = the day's top, "Best" on that line) and condensed
  History (one table row per group, name on the first, RPE and Rest on the
  last) show one line per group.
- **Export Gym Log:** one row per group; Comments, Rest and RPE on the last
  row; the "(Superset A)" tag on every row.
- **Copies:** the picker copies the last session's set groups;
  `copyWorkoutForQueue()` (Repeat Workout) copies them, not shares them.
- **Not changed:** the import format and the Program Builder (builder files
  still bring each group as its own exercise; follow-up "Export set groups
  as one exercise" in ROADMAP Epic 2.1).
- **Tested** in the desktop browser at 390 × 844 with the restored baseline
  backup: superset of Incline Bench (4 × 8 @ 70 + 1 × 5 @ 80) and Tricep
  Pulldowns (5 sets); menu order; Add New Set Group and focus; typing Sets
  updates counts; marks after sets 1 to 5; hint after a reload; ✕ and
  Undo; closed rows and notes; Finish; condensed History; Export rows;
  progress top and Best; Recent; Repeat copy is independent; picker copy.
  Not tested on the phone. The preview pane cannot register the service
  worker (same file as before apart from the name).

## Repeat Workout from the Queue (v77, 27 November 2026)
`CACHE_NAME` and `APP_VERSION` were `gym-app-cache-v77` (now v78). Spec:
`OneDrive docs/GymLog/specs/Feature Spec Repeat Workout.md` (section "From the Queue").
No data model change. Approved by the user, committed and published;
snapshot `20261127_V2`. Waits for the phone test.

- **What:** `Repeat Workout` is now also in the Queue row ⋮ menu (after
  Move Down) and in the workout header ⋮ for any queued workout (above
  Delete from Queue). It puts a copy (`copyWorkoutForQueue()`, the same
  as v76: ad-hoc, new ids, no comment or timer) **directly behind** the
  original. The copy has the workout's current values.
- **Flow** (`repeatQueuedWithUndo()`): Today's Workout never changes,
  because the copy is at least second, so there is no timer check and a
  running timer keeps running. No dialog. Message `Repeated: "X"` with
  Undo, which removes the copy (blocked only if the copy has since become
  Today's and the timer runs). You stay where you are.
- **Decided with the user:** copy goes right after the original; Ad-hoc,
  not part of the program; in both menus.
- **Tested** in the desktop browser with the restored baseline backup:
  Queue row and header entry points, order and "Ad-hoc" label, "2
  workouts left" unchanged, copy values equal and ids new, Undo, running
  timer untouched. Not tested on the phone.
- **Roadmap clean-up:** "Usage stats" marked done (v73, Exercise List
  rows); the heaviest weight on the progress screen noted under
  "personal records".

## Repeat Workout (v76, 27 November 2026)
`CACHE_NAME` and `APP_VERSION` were `gym-app-cache-v76` (now v77). Spec:
`OneDrive docs/GymLog/specs/Feature Spec Repeat Workout.md`. No data model change. Approved by the
user, committed and published; snapshot `20261127`. Waits for the phone
test.

- **What:** `Repeat Workout` (new `i-copy` icon) sits above `Restore to
  Queue` in both History ⋮ menus (History list row, Past Workout header).
  It puts a **copy** of the workout at the front of the queue, so it is
  Today's Workout; the History entry stays. Restore to Queue still
  **moves** the workout.
- **The copy** (`copyWorkoutForQueue()`): new workout and exercise ids, a
  new shared `supersetId` per pair, `programId: null` (ad-hoc, so it never
  keeps a program Current and End Current Program does not delete it),
  same label, description, exercise values and exercise notes. No
  `comment`, `note`, `durationSec`, `timer` or `progress`.
- **Logged values, not targets:** GymLog keeps one value per field, so the
  copy has what was done. Roadmap 1.9 (Planned vs. Actual) would let it
  copy the plan; noted there.
- **Flow** (`repeatWithUndo()`, modelled on `restoreWithUndo()`):
  `blockIfTimerRunning()` first; no dialog; the old Today's moves to
  second and loses its paused timer and set count (`saveQueue()` →
  `clearStaleWorkoutTimers()`). Message `Repeated to Today: "X"` with
  Undo, which removes the copy and gives the old Today's its timer and set
  count back. From the History list you stay there; from the Past Workout
  header you land on the copy.
- **Tested** in the desktop browser with the restored baseline backup:
  both entry points, copy fields and independence (editing the copy leaves
  History alone), superset re-pairing, blocked while running, paused timer
  reset and Undo, empty queue, two repeats, finishing the copy adds a new
  History entry, menu layout at 375 px. Not tested on the phone.

## Phone-test fixes after v74 (v75, 17 November 2026)
`CACHE_NAME` and `APP_VERSION` were `gym-app-cache-v75` (now v76). Changes from the
user's phone test of v74. No data model change. Committed and published
at the user's request; snapshot `20261117_V3`. Waits for the phone test.

- **Past Workout table:** the header row ("SETS × REPS" …) has 14 px
  above it, so it no longer touches the line under the date. The workout
  comment (`#condensedComment`) now sits **above** the table.
- **"Start This Exercise" button removed** from open rows (it took too
  much room). It is now the first item in the exercise ⋮ menu, on Today's
  Workout only, with the same rules as the old button: "Restart This
  Exercise" on a completed unit, hidden on the active unit while it is in
  the middle of its sets, the "Replace set timer?" dialog when another
  unit is mid-sets. `cardHTML()` lost its `startBtn` option.
- **History (clock) button** sits closer to the ⋮ button
  (`.ex-head .hist-btn` margin-right −16 px; the tap areas overlap a
  little, and ⋮ wins the overlap).
- **Opening a row scrolls it** to just below the sticky header, like a tap
  on the set bar. Both use the new `scrollExerciseToTop(id)` (a superset
  pair scrolls as one). Closing a row does not scroll.
- **Header "Start Workout" button hidden** until the workout clock exists;
  the set bar's "Start Workout" starts it. Once started, the clock and
  "Hold to Pause" / "Resume" show in the header as before.
- **Shake to undo (iOS "Undo Typing"):** not changed in code. It is an
  iOS system feature that a web app cannot turn off; the user can turn it
  off in iOS Settings → Accessibility → Touch → Shake to Undo.
- **Tested** in the desktop browser at 375 px with the restored baseline:
  row open and scroll, menu start (workout clock and Hold to Pause
  appear), header with no button before the start, Past Workout table
  with and without a comment.

## UI/UX overhaul, stop 9: clean-up (v74, 17 November 2026)
`CACHE_NAME` and `APP_VERSION` were `gym-app-cache-v74` (now v75). Built directly
after stop 8 (v73) at the user's request, before the phone test of v73;
both are committed together and published at the user's request, and
not yet tested on the phone. No data model change. This ends the UI/UX
overhaul (Epic 2.3).

- **Dead code removed:** `calcVolume()`, `formatDateBadge()`,
  `buildGymLogExportText()` (no callers), and the unused `saved` class in
  the edit-mode status line. Two comments that named the old rest timer
  now name the set bar.
- **Old token names removed:** `--text-dim` is now `--text-2` (it was the
  same colour); `--hist-superset` (#4B524C) is now `--control` (#5E675F),
  so the superset line in the condensed Past Workout table is a little
  lighter. Only the design tokens are left in `:root`.
- **Home-screen name, icon and theme colour:** new `manifest.json` (name
  and short name "GymLog", `start_url` and `scope` "./", standalone,
  portrait, background and theme colour #0B0D0C) and three PNG icons
  (`icon-180.png` for iOS, `icon-192.png`, `icon-512.png`): the barbell of
  the Today tab in the accent colour on the dark background, drawn inside
  the safe zone so Android can mask it. `index.html` has `theme-color`,
  `apple-mobile-web-app-title`, the manifest link, a favicon and
  `apple-touch-icon`. `sw.js` caches the four new files (a missing file
  would stop the service worker install, so they must stay in the repo
  root).
- **Caution (iOS):** an app that is already on the home screen keeps its
  old icon; iOS reads the icon only when the app is added. A home-screen
  app keeps its own data, so do not remove and re-add it before a backup
  and a working restore on that phone (see "Known limitations").
- **Documents:** this file (how to read it, cache version, repo layout,
  limits), `docs/WORKFLOW.md` (snapshot contents), ROADMAP.md (stop 9 and
  the epic done; the `.status.saved` item done).
- **Tested** in the desktop browser at 375 px with the restored baseline:
  start, Settings (v74), condensed Past Workout table with supersets,
  progress screen, Export Gym Log, manifest and icons load (all 200). The
  local test server cannot register the service worker (as before), so
  the offline cache of the new files is checked only on the phone.

## Builder "Send to phone" (18 November 2026, no GymLog change)
GymLog is unchanged (still v75). To get a program onto the managed iPhone,
the Program Builder shows a QR code of a link to `builder/phone.html` with
the import file packed after `#`. That page has a Copy Program button; the
user pastes into GymLog's existing Import box. See
`builder/PROJECT_SUMMARY.md` ("Send to phone").

## UI/UX overhaul, stop 8: import check and progress screen (v73, 17 November 2026)
`CACHE_NAME` and `APP_VERSION` were `gym-app-cache-v73` (now v74, see stop
9). Committed and published with v74; the user has not tested it yet. No data model change (the import file format
and the saved data are the same; old backups work). Mockups:
`OneDrive docs/GymLog/mockups/GymLog UI Overhaul - Stop 8 Import and Progress.html`.

- **Decisions (user accepted I1 to I5, P1, P2 and option A):** a check
  screen before every program import; names that differ only in spelling
  use the list name; new names go on the Exercise List; values that are
  not valid are shown, the import can still continue; Undo after import;
  a progress screen for each exercise with a line chart of the heaviest
  weight of each day. RPE is a whole number from 1 to 10 (user).
- **v72 phone test (user):** backup download and the About line
  ("protected by the browser") work; the reminder did not show (a backup
  was recent); the restore check and Undo Last Restore are not tested,
  because files are hard to pick on a corporate iPhone (roadmap
  section 6).
- **Import sheet:** paste field first, then "Choose File"; the button is
  "Check File". Errors stay in the sheet. A waiting Next Program still
  shows the notice.
- **Check Import** (`#importCheckScreen`, z-index 47, under the picker):
  `openImportCheck(data)`, `renderImportCheck()`, `closeImportCheck()`,
  `importPlace()` ("current", "end-current", "next" or null; the current
  program ends only when the user confirms), `checkImportValues()`,
  `importNewNames()`. Program name field (`#importProgName`; empty means
  the file name). "Names to Check": `kind` "same" (on the list ignoring
  capitals: list spelling, no row), "near" (`nameNorm()`: lowercase,
  only a–z and 0–9, no last "s"), "new" (with `similarListName()`, most
  shared words). A tap opens the picker in a new mode `"import"`
  (`openImportNamePicker(key)`: title 'Name for "…"', search starts with
  the file name, first row 'Keep "…"'); the pick changes only the plan.
  "Values to Check": RPE not a whole number 1 to 10, sets or reps not a
  whole number 1 to 100, weight or rest not a number ≥ 0. Workouts: one
  row each (description, exercise count, superset count); a tap shows the
  exercises, changed names in the accent colour. Fixed footer button
  "Start New Program" / "Add Next Program" with "N names will go on your
  Exercise List."
- **Import:** `doImport()` is unchanged; the confirm handler gives it a
  copy of the file with the chosen program name and exercise names, then
  adds the new names to the Exercise List. Before v73 an import did not
  add names to the list.
- **Undo after import:** the message bar "Added: Block 2 – Strength · 12
  workouts" with Undo puts back the programs and the Queue (copies made
  just before the import) and removes the added names. It is refused
  ("Cannot undo") when the Queue or the programs changed since.
- **Progress screen** (`#progressScreen`, z-index 48): `openProgress(name,
  backLabel)`, `renderProgress()`, `progressDays()`,
  `progressChartSVG()`, `closeProgress()`. Opens from the Exercise List
  (tap a name; the rows now show "25 sessions · last 1 Nov" or "No
  sessions yet") and from "All Sessions · 24" at the bottom of "Last 3
  Sessions" in a workout row (`data-action="open-progress"`). Matched by
  name like Recent. Top: Heaviest (first day with the top weight), Last,
  Days (without any weight: Last date and Days only). Chart: SVG drawn at
  the real width, time on the x axis, month names at the first day of
  each month, 2 to 4 guide lines, filled dots for the last and the best
  day; only with 2 or more days that have a weight. List: one entry for
  each day, newest first, all rows of that day, the notes, "Best" on the
  heaviest row.
- **RPE field:** `inputmode="numeric"`; only a whole number from 1 to 10.
  A key that makes the value invalid is ignored (the field shows the old
  value). Old saved values such as 7.5 or 20 stay until the user types.
- **Other:** `fullScreenOpen()` keeps the page from scrolling while any
  full screen is open; Escape closes the progress screen or the check
  screen (capture listener, after the picker).
- **Program Builder** (no version bump): a target RPE and an RPE load
  accept only a whole number from 1 to 10; an "add" pattern on RPE needs
  a whole amount and stays between 1 and 10; the AI prompt says RPE is a
  whole number. Old programs with half steps still open. RIR keeps half
  steps.
- **Documents:** `OneDrive docs/Program Import Format.md` (check screen, RPE whole
  number, examples), ROADMAP.md (stop 8 done; reminders for variant
  names, file transfer on a managed iPhone, repeat a workout).
- **Tested** in the desktop browser at 375 px with the restored baseline:
  progress screens for Squats, Bench, Dips, Pullups (flat line) and an
  exercise without sessions; the All Sessions link; the Exercise List
  rows; RPE input (1, 10, 11, 0, 7.5, letters); a check with all name and
  value kinds and HTML in a name; the picker in import mode; import as
  Next Program and as Current Program; both Undos and the refused Undo;
  the notice for a second waiting program; builder RPE checks. Not run on
  a phone.

## UI/UX overhaul, stop 7: backup and restore (v72, 17 November 2026)
`CACHE_NAME` and `APP_VERSION` are `gym-app-cache-v72`. Committed and
published at the user's request; the user has not tested it on the phone
yet. Mockups: `OneDrive docs/GymLog/mockups/GymLog UI Overhaul - Stop 7 Backup and Restore.html`.

- **Data model (user accepted D1 to D4).** Old backups and saved data
  work unchanged; no migration.
  - D1: the backup file has `_meta: { app, appVersion, exportedAt
    ("2026-11-17T19:42:10", local time), counts: { history, queue,
    programs, exercises } }`. Restore ignores `_meta` (and older app
    versions do too, because they read only the data keys).
  - D2: `gymapp_last_backup_v1` = `{ at, file }`, written when the backup
    file is made. Only on this phone, never in the file.
  - D3: `gymapp_before_restore_v1` = `{ at, label, data: { <key>: <text or
    null> } }`: all data keys as they were just before the last restore.
    One copy; the next restore replaces it. Only on this phone.
  - D4: a restore writes only the keys that are in the file
    (`inBackupFile()`); a `null` value still removes the key ("none at
    backup time"). Before v72 a key that was not in the file was deleted.
    The two program keys count as one kind of data: an old (pre-v59) file
    with only `gymapp_program_v1` clears `gymapp_programs_v1`, so the
    start-up migration builds the programs from the file, as before
    (tested with the v58 baseline).
- **Settings, Data:** "Back Up All Data" (renamed from "Backup All Data")
  with "Last backup: 12 days ago (5 Nov)" below it, red when more than 7
  days old or never (`backupStatus()`). "Undo Last Restore" shows when an
  undo copy exists. About shows the storage protection answer.
- **Backup:** `exportAllData()` adds `_meta`, saves D2 and shows "Backup
  file made: gym-data-2026-11-17.json". R4: the app cannot know if the file
  was saved.
- **Reminder (R1):** after Finish Workout, `maybeRemindBackup()` shows
  "Last backup: 12 days ago" with "Back Up" and a ✕ at the right edge
  (user feedback). It comes back after each workout while a backup is due.
  `showMessage()` has a new `{ close: true }` option (`#msgClose`).
- **Restore check:** after a file is chosen, `openRestoreCheck()` shows a
  sheet "Replace All Data?" with the file name, when it was made and the
  version (or "made: unknown (older backup file)"), and a table In the File
  / On This Phone: History, Newest, Queue, Program, Exercises
  (`summarizeData()`). Smaller values in the file are red; "Not in file
  (kept)" for missing keys; a red line when the file has fewer History
  workouts. `openSheet()` now also takes `bodyHTML` and `confirm`.
- **After a restore** the app reloads, opens Settings and shows
  "Restored: backup from 5 Nov" with Undo (one-time `sessionStorage` flag
  `gymapp_after_restore`). **Undo Last Restore** (`confirmUndoLastRestore()`)
  swaps the undo copy and the current data, so the undo can be undone.
  `doImportAllData(data, label, doneText)` keeps the old one-argument use
  (the test helper).
- **R2:** `navigator.storage.persisted()` / `persist()` once at start, no
  question to the user; `storageProtected` is shown in About ("protected",
  "not protected … Back up often.", or "no answer"). The desktop test
  browser answers "not protected".
- **R3:** a `storage` event for a `gymapp_` key (another open copy saved)
  reloads this copy.
- **Tested** in the desktop browser at 375 px with the baseline: restore
  of the v58 file (programs rebuilt, 36 workouts), backup file content and
  `_meta` (download captured, not saved), Settings lines, restore check with
  a file that has 2 fewer workouts and no Queue (red values, "Not in file
  (kept)", Queue kept after the restore), message after restore, Undo Last
  Restore and the swap, reminder after Finish Workout with 12-day-old
  backup, the ✕, the storage event reload. Not run on a phone; the file
  download and the storage protection answer can only be checked there.

## UI/UX overhaul, stop 6: exercise picker (v71, 17 November 2026)
`CACHE_NAME` and `APP_VERSION` are `gym-app-cache-v71`. Approved by the user,
committed and published. No data model change. Mockups:
`OneDrive docs/GymLog/mockups/GymLog UI Overhaul - Stop 6 Exercise Picker.html`.

- **Decisions (user accepted Q1 to Q5):** a new name always goes on the
  Exercise List; "Add Exercise" fills sets, reps, weight, RPE and rest from
  the last session (not the notes); "Change Exercise" changes only the
  name; the row is made only after a pick; the search field is not active
  when the picker opens.
- **Picker** (`openPicker(mode, ex)`, `closePicker()`, `renderPicker()`,
  `pickExercise(name, isNew)`): one full screen (`#pickerScreen`, z-index
  48, over the tab bar and set bar, under sheets) for "Add Exercise",
  "Change Exercise", and "Choose Exercise" (an old saved row without a
  name). It opens only when the workout can be edited; in a Past Workout
  in edit mode it adds to the edit draft.
- **Data from History** (`lastSessionIndex()`): name (trimmed,
  case-insensitive) to the values of the newest workout with that name; if
  that workout has the name two times, the first row is used. "Recent" is
  the 8 newest names. Rows show "3 × 15 · 24 kg · RPE 7 · 2 Nov" or "No
  history yet".
- **List without search:** Recent, then the Exercise List A to Z with a
  heading for each letter ("All Exercises · A", "B", …).
- **Search:** a name matches when it contains every typed word ("db curl"
  finds "Alternating DB Curls"); names with history come first, newest
  first. The search also finds names that are only in History (for
  example "Conv. Deadlifts"). If no name has all the words, names with any
  word show as similar names. Found words are in the accent colour
  (`highlightHTML()`, escaped piece by piece). The row 'Add "…"' shows
  when no known name is the same (case-insensitive, `isDuplicateExerciseName`);
  it is first when there is no match and last when there are matches, so a
  part of a name is not added by mistake (a change from the mockup).
- **After "Add Exercise":** the row is open at the end of the workout, and
  the message bar says 'Added: "Face Pulls" · values from 2 Nov' with
  Undo. Undo removes the row and, if the pick added a new name, removes it
  from the Exercise List again.
- **Removed:** the name dropdown and its custom-name field
  (`nameFieldHTML`, `CUSTOM_NAME_VALUE`, `customNameEditingIds`,
  `renamingIds`, `findCanonicalMatch`, `normalizeExerciseName`, the
  change/mousedown/focusout/keydown handlers, the `add-to-exercise-list`
  action and the `.name-input`, `.name-select`, `.add-to-list-btn` CSS).
- **Tested** in the desktop browser at 375 px with the restored baseline:
  Recent order and values, letter headings, search ("curl", "db curl",
  "Hip Thrust", "face pulls"), HTML in the search text, add with values
  from the last session, add a new name (on the list and saved), both
  Undos, Change Exercise (values kept), a row without a name, a read-only
  Past Workout (picker does not open), edit mode (adds to the draft only).
  Not run on a phone; the keyboard behaviour can only be checked there.

## UI/UX overhaul, stop 5: other screens (v70, 16 November 2026)
`CACHE_NAME` and `APP_VERSION` are `gym-app-cache-v70`. Approved by the user,
committed and published. No data model change. Mockups:
`OneDrive docs/GymLog/mockups/GymLog UI Overhaul - Stop 5 Other Screens.html`.

- **Decisions (user, after the mockups):** P1 only in part: Restore to
  Queue acts at once with Undo, but Delete from Queue and Delete from
  History keep their confirm dialog (after the Undo time the workout is
  gone for good). P2 yes: menus and dialogs are bottom sheets. P3 yes: the
  set bar keeps its own Undo for sets.
- **Bottom sheet menus** (`openSheet({ title, sub, options })`,
  `closeSheet()`): one sheet replaces every ⋮ dropdown (workout header,
  exercise row, Queue row, History row). The sheet names the item; options
  are 56 px; Move Up / Move Down are grey when they cannot move. Old state
  (`openMenuId`, `headerMenuOpen`, `openItemMenuId`) and the dropdown CSS
  are removed. Header menu: `headerMenuOptions()` + `runHeaderAction()`;
  exercise menu: `openExerciseMenu()` + `runExerciseAction()`.
- **Dialogs** (`openConfirm`, `openNotice`, Import, Export Gym Log) use the
  same sheet look: they come up from the bottom, buttons are full width,
  the action on top and Cancel below (`.modal-actions` is
  `column-reverse`). No change to their JavaScript.
- **Message bar** (`showMessage(text, actionLabel, onAction)`,
  `hideMessage()`, `positionMessageBar()`): one message at a time for 8 s,
  just above the set bar (or the tab bar). It replaces the old Undo banner
  below the header (`showUndo`, `positionUndoBanner`, `lastDeleted` are
  removed). Used for "Deleted: …" (exercise) and "Restored to Today: …".
  `renderSetBar()` calls `positionMessageBar()`.
- **Restore to Queue with Undo** (`restoreWithUndo(id, after)`): no
  dialog. Undo puts the original History entry back at the same index,
  removes the workout from the queue, puts the old queue order back, and
  gives the old Today's Workout back the `timer` and `progress` that the
  restore cleared. History is saved first, so a workout is never in
  neither place. Undo does nothing if the workout was finished or deleted
  since, and it is blocked while the workout timer runs.
  `restoreWorkoutToQueue()` now returns `true`/`false`;
  `restoreConfirmText()` is removed.
- **Queue:** program block at the top ("2 workouts left · No next
  program"), flat rows, the next workout has the accent bar and a "Next"
  label, "Add Workout" is the last row. The second line is "6 exercises"
  (plus "Ad-hoc"); the workout description no longer shows in the list.
- **History:** a heading for each month with the number of workouts
  (`monthHeading()`); rows show "Mon 2 Nov · 5 exercises · Ad-hoc"
  (`workoutListSub()`, `formatDayShort()`). Ad-hoc is still
  `programId === null`.
- **Settings:** sections Program, Data, Exercises, About (About moved to
  the bottom, version shown as "v70"). Rows with a chevron open a screen,
  a sheet or a file; red rows end or remove something.
- **Exercise List:** back button "‹ Settings", flat add row, flat rows with
  a grey "Remove" (the confirm sheet has the red button).
- **Shared list CSS:** `.list-row`, `.list-main`, `.list-name`,
  `.list-sub`, `.list-head`, `.list-block`, `.label`, `.screen-head`. The
  old `.history-item`, `.pill-btn`, `.program-bar*`, `.settings-*`,
  `.add-btn` and the tokens `--surface`, `--surface-2`, `--accent-dim`,
  `--done` are removed. `--text-dim` and `--hist-superset` remain for the
  condensed Past Workout table.
- **Tested** in the desktop browser at 375 px with the restored baseline:
  Queue, History (5 month groups, 2 Ad-hoc rows), Settings, Exercise List,
  all four sheets, Move Up/Down, the delete dialog, Restore to Queue and
  Undo (from the list and from the Past Workout view, with the timer
  running and paused), exercise delete and Undo above the set bar, Import
  and Export sheets, HTML in a workout name. Not run on a phone.

## UI/UX overhaul, stop 4: set bar (v69, 16 November 2026)
`CACHE_NAME` and `APP_VERSION` are `gym-app-cache-v69`. Committed (8c176ff)
and published.
v67 and v68 were earlier builds of this stop; v69 is the flow that the
user specified after two tests. The old rest timer (Pause, Reset, ✕, set
squares, "Start Rest Timer") is removed. Older sections that describe it
describe the old screen.

- **Data model (small change):** Today's Workout can hold
  `progress: { activeId, done: { [exerciseId]: sets }, rest: { endAt, duration } | null }`
  (a paused rest is `{ pausedLeft, duration }`). It is saved with the
  queue. It is removed when the workout is finished, restored from History,
  or stops being first in the queue (`clearStaleWorkoutTimers()`). History
  never holds it. Old backups have no `progress` and need no migration.
- **Bar** (`renderSetBar()`): one row above the tab bar, with one text
  button and a small pause button to its left (shown only while a rest
  time counts down or is paused). The button, in order:
  1. "Start Workout": starts the workout clock only (`startWorkoutFromBar()`).
  2. "Start Set 1", "Start Set 2", …: counts the set and starts the rest
     time (`startSet()`). When the rest time is over it turns red and
     counts up ("Over 5:00" cap).
  3. After the last set is started: no rest time, button "Next Exercise"
     (`startNextExercise()`). The tap gives the exercise its check mark
     and makes the next unit with sets left active.
  4. No unit with sets left: "All Done", button "Finish Workout".
  "Undo" shows for 6 s after each "Start Set" tap. A tap on the text goes
  to the active exercise.
- **Active exercise** (`activeUnit()`): accent bar at the left edge. A
  superset pair is one unit with one count. The app never changes the
  active exercise by itself.
- **Rows** show "2/5", then a check mark (after "Next Exercise", or when
  no unit with sets left remains).
- **"Start This Exercise"** (`requestStartExercise()`; since v75 an item in the exercise ⋮ menu, before that a button) shows for each
  row, also on the first exercise before the workout starts. It is hidden
  only on the active exercise while it is in the middle of its sets. It
  makes the unit active and starts its next set. On a completed exercise
  the button is "Restart This Exercise": the count goes back to 0 (the
  check mark is removed) and set 1 starts. If a different exercise is in
  the middle of its sets, the "Replace set timer?" dialog comes first (old
  text, kept at the user's request).
- **Removed after the user's test:** the automatic move to the next
  exercise (v67) and the "Sets Done − 2/5 +" control (v68).
- **Finish Workout** dialog says how many exercises are not complete (only
  if the set count was used).
- **Tested** in the desktop browser at 375 px with the baseline: Start
  Workout, Start Set, last set, Next Exercise, check marks, jump with the
  dialog, Restart, Undo, pause. Not run on a phone.

## UI/UX overhaul, stop 3 feedback: Today screen changes (v66, 16 November 2026)
Changes from the user's test of v65 (v65 was not committed or published).
`CACHE_NAME` and `APP_VERSION` are `gym-app-cache-v66`. No data model change.
Where this section and the v65 section below disagree, this section is correct.

- **Reps before Weight** in the open row (Reps left, Weight right).
- **History button:** the "Last time" line is gone. A clock button to the
  left of the ⋮ menu shows or hides the "Last 3 Sessions" panel
  (`toggle-history`, `expandedHistoryIds`); the button is green while the
  panel shows. `lastTimeText()` is removed.
- **Superset pair:** both rows open and close as one, and both can be
  edited (`cardHTML(ex, { open, timerBtn })`, set in `renderExercises()`).
  One "Start Rest Timer" button is below the second row. It uses the rest
  time and sets of the second exercise; if that exercise has no rest time,
  it uses the first. The timer bar shows the names in workout order
  (`pairNames()`).
- **Timer bar tap:** a tap on the rest timer bar (not on its buttons) goes
  back to the timer's exercise (`goToTimerExercise()`): the workout shows,
  the row opens and scrolls to just below the header. The timer now stores
  `exerciseId` and `workoutId` (in memory only). If the timer belongs to a
  past workout, its read-only view opens.
- **"Replace set timer?" dialog:** the user confirmed it stays as it is. In
  stop 4, "Start This Exercise" uses this same dialog; the wording planned
  earlier ("Squats is not finished…") is dropped.
- **Tested** in the desktop browser at 375 px with the restored baseline and
  a temporary superset. Not run on a phone.

## UI/UX overhaul, stop 3: New workout screen (v65, 16 November 2026)
Stop 2 was the mockups (`OneDrive docs/GymLog/mockups/GymLog UI Overhaul - Workout Screen
Options.html`; option A was chosen). Stop 3 rebuilds the Workout screen to
that mockup. `CACHE_NAME` and `APP_VERSION` are `gym-app-cache-v65`. No data
model change. Sections further down that describe exercise cards, the date
badge, the 📊/⏱ buttons, Volume and "last-tapped highlighting" describe the
old screen.

- **Design tokens** at the top of the CSS (`:root`): 8 colours (`--bg`,
  `--raised`, `--line`, `--control`, `--text`, `--text-2`, `--accent`,
  `--danger`), 5 font sizes, a spacing scale, 2 radii. Rules: flat screens,
  divider lines, no boxes, one accent action per screen, controls at least
  44 px high (48 px where there is room), 16 px text in fields. New work
  uses these tokens only. The old names (`--surface`, `--surface-2`,
  `--text-dim`, `--accent-dim`, `--done`) remain for Queue, History,
  Settings, the dialogs and the condensed table until stop 5.
- **Icons:** one inline SVG sprite at the top of `<body>`; use
  `<svg class="icon"><use href="#i-name"/></svg>`. No emoji icons.
- **Exercise rows** (`cardHTML()`): each exercise is a flat row. One row is
  open at a time (`openExerciseId`; a workout opens with its first row
  open). A closed row shows the name and a one-line summary
  (`exerciseSummary()`). A tap opens a row; a tap on the name of the open
  row closes it. The open row has a "Last time" line (a tap shows the last
  3 sessions), Weight and Reps with − and + buttons (2.5 kg and 1 rep), Sets,
  RPE, Rest, Notes and a "Start Rest Timer" button. A tap on a number field
  selects its value. Sets and Reps are now text fields with a numeric
  keyboard (parsed with `parseInt`).
- **Exercise menu:** Change Exercise, Move Up, Move Down, Superset, Delete
  (last). The name is plain text; the name picker shows only for an exercise
  with no name or after "Change Exercise" (`renamingIds`). Stop 6 replaces
  the picker.
- **Click handling** reads the action with `e.target.closest("[data-action]")`,
  because buttons now hold icons and spans.
- **Header:** label "Today · 16 Nov" (only the date while a workout timer
  exists), the workout clock and Start/Hold to Pause button, and the ⋮ menu
  in one row. The title is a one-line `<textarea>` that grows, so long
  titles wrap. The date badge is gone.
- **Finish Workout** is a button at the end of the exercise list (Today's
  Workout only), with the same confirm dialog. It is no longer in the ⋮ menu.
- **Removed from the screen:** Volume, the 📊 and ⏱ icon buttons, the
  last-tapped highlight. `calcVolume()` and `formatDateBadge()` are now
  unused (clean-up in stop 9).
- **Tab bar:** solid background, full width, icon plus label, 56 px plus the
  bottom safe area. The rest timer bar is attached above it (same content as
  before; stop 4 replaces it with the "Set Done" bar).
- **Viewport:** `viewport-fit=cover` with `env(safe-area-inset-*)` padding;
  `user-scalable=no` removed (`maximum-scale=1` stays, to stop the zoom on
  focus on iOS); `touch-action: manipulation` on the body.
- **Decisions for stop 4 (agreed):** small data model ("set 3 of 5 done"
  for today's workout only, room left for set-by-set logging later); one
  bottom bar with one button ("Set 3 Done"), no Pause and no ✕; a tap on a
  closed row opens it but does not change the active exercise; "Start This
  Exercise" makes it active, with a confirm dialog if the active exercise
  still has sets that are not done; Finish Workout is always active and its
  dialog names exercises that are not complete.
- **Testing limits:** desktop browser at 375, 360 and 768 px with the
  restored baseline: open/close rows, steppers, typed values with a comma,
  Recent sessions, menu actions, Change Exercise, delete and undo, Add
  Exercise, rest timer, Finish dialog, peeked queue workout, Past Workout
  view and edit mode, Queue, History and Settings screens. Not run on a
  phone; safe-area padding can only be checked there.

## UI/UX overhaul, stop 1: Protect the data (v64, 16 November 2026)
First stop of a 9-stop overhaul (assessment of UX, visual design, code and
data safety done in the same session). Nothing looks different in this stop.
`CACHE_NAME` and `APP_VERSION` are `gym-app-cache-v64`. No data model change;
old backups and saved data load unchanged (tested with the baseline backup).

- **Safe storage helpers.** All reads and writes of localStorage go through
  `readKey()`, `writeKey()` and `loadArray()`. New code must use them and
  never call `localStorage` directly (the only exceptions are the rescue
  copy and `doImportAllData()`).
- **A failed save shows a message.** `writeKey()` returns `true`/`false` and
  shows "Could not save" once per failure streak. `saveQueue()` and
  `saveHistory()` return the same value and flash the save icon only on
  success.
- **Unreadable data is never overwritten.** If a key holds text that is not a
  JSON array, `loadArray()` copies the raw text to
  `<key>_rescue_<timestamp>` and the app continues with empty data for that
  key (the Exercise List falls back to the seed list). A notice names the
  unreadable keys and points to Restore from Backup. If the rescue copy
  cannot be saved, `storageLocked` blocks every write. An unreadable queue no
  longer triggers the first-run "Push Day" seed. Rescue keys are not part of
  Backup All Data.
- **`cleanWorkouts()`** drops entries that are not objects and gives every
  workout an `exercises` array at load time.
- **Save order.** Finish Workout saves history first, then the queue; Restore
  to Queue saves the queue first, then history. If the first save fails the
  action is cancelled, so a workout can never be in neither place.
- **Restore from Backup rolls back** if a write fails part-way.
- **Escaping.** `escapeHtml()` now escapes `& < > " '` and accepts any value
  (numbers included); `escapeAttr` is the same function. Sets, reps, weight,
  RPE, ids and Recent Performance values are now escaped (an import file with
  HTML in a number field could run code before).
- **Ids.** `newId()` is the time in ms plus a 4-digit counter (was a random
  number below 1000, which gave equal ids inside one import). Existing equal
  ids in old data are harmless (lookups are per workout) and are left as-is.
- **Dates.** `todayISO()` uses the local calendar date, not UTC.
- **Testing limits:** desktop browser with the restored baseline: migration,
  import of 40 exercises with HTML in every field (no code ran, ids unique),
  Finish and Restore to Queue with a simulated failed save, Restore from
  Backup rollback, unreadable queue and history (rescue keys, notice, no
  seed). Not run on a phone. The service worker does not register in the
  local test browser.
- **Still planned (stop 7):** full backup file check, restore without
  deleting missing keys, "before restore" undo copy, backup metadata and
  reminder, `navigator.storage.persist()`, `storage` event reload.

## Docs-only build 20261108: Program Builder Phase 2 steps 1 to 4 built (Roadmap 2.1)
`index.html` and `sw.js` (GymLog) are unchanged, so the cache version stays
`gym-app-cache-v63`. The Program Builder (`builder/`) gained a browser library,
templates, athlete profiles, Generate-for-an-athlete and Export for GymLog (the
phone import file). See `builder/PROJECT_SUMMARY.md` ("Current status") for the
full state, and `ROADMAP.md` (Epic 2.1, Phase 2). GymLog's import format is
unchanged: the builder's Export for GymLog writes it.

## Offline fix (v63, 5 November 2026) — still to be tested on the iPhone
`sw.js` cached `index.html` but not the folder address `https://hoplifter.github.io/gym-app/`
(which ends in `/`, not `index.html`). The service worker looks up cached
files by exact address, so opening the folder address with no signal could
fail while `/gym-app/index.html` worked. Reproduced as: a cache holding
`index.html` and `sw.js` answers a lookup for `/index.html` but not for `/`;
adding `./` to the cache makes `/` match too (checked with the Cache API in a
desktop Chromium-based browser; a full airplane-mode run was done only on
desktop). Fix: `FILES_TO_CACHE` in `sw.js` now also lists `"./"`, and
`CACHE_NAME` and `APP_VERSION` are both `gym-app-cache-v63`. No other
behaviour changed.

**Still needs testing on the iPhone:** open the app once with signal (so the
new version installs, Settings → About shows v63), turn on airplane mode, close
the app fully and reopen it from the home-screen shortcut. It should load.

## Docs-only build 20261105: Program Builder Phase 1 built (Roadmap 2.1)
`index.html` and `sw.js` are unchanged from 20261104, so the cache version
stays `gym-app-cache-v62`. `ROADMAP.md` is updated (Phase 1 implemented,
builder decisions refreshed, order updated).

The Program Builder is a **separate desktop page**, not part of the GymLog
app (a different `index.html`, no shared code). It was built in its own repo
(`HopLifter/gym-program-builder`) and then moved into this repo, with its
history, as the `builder/` folder:
- Live: https://hoplifter.github.io/gym-app/builder/ (after the move is
  pushed; the old address `hoplifter.github.io/gym-program-builder/` is the
  previous home). Plain HTML/CSS/JS in one `index.html`, no service worker.
  `builder/PROJECT_SUMMARY.md` (data model, behaviour, testing limits) and
  `OneDrive docs/Program Builder/specs/Feature Spec 2.1 Program Builder Phase 1.md` are the hand-over
  documents for it.
- GymLog's service worker covers the whole `/gym-app/` path, but it only
  caches `index.html` and `sw.js`; any other request, including the builder,
  goes to the network as normal.
- **Storage:** it shares the origin `hoplifter.github.io` with GymLog, so it
  must never touch GymLog's `gymapp_` keys, and does not. Its own keys all
  start with `builder_` (`builder_draft_v1`, `builder_exercise_list_v1`,
  `builder_detail_height_v1`). The only thing it reads from GymLog is a
  Backup All Data file the user picks: just `gymapp_exercise_list_v1`, kept as
  `builder_exercise_list_v1` and used for the exercise name dropdown.
- **What it hands to GymLog:** the builder copies an AI prompt. The AI
  returns an import file in the existing Program Import Format (including the
  `superset` field from 1.7) plus a copy of the program with kg values for the
  builder. Nothing new is needed in GymLog.
- **Things worth knowing when reading its import files:** each set group is
  its own exercise entry, in order. A superset pairs one set group with one
  set group of another exercise (equal set counts), so one exercise name can
  appear in several entries and several pairs in a workout, with the pair
  next to each other. Rest is per entry. Load types can differ between set
  groups of one exercise; the file only holds kg weights. This matches the
  note in `ROADMAP.md` that until 1.8 each different weight and rep
  combination is a separate entry.
- **Status:** all built steps and the scripted acceptance tests pass. A real
  block going through the AI prompt, into GymLog, and back into the builder
  (spec tests 23, 39-41, 45 (Open file warning), 46-47 and 51-54) was being
  tried when this was written.

## Superset Import (Roadmap 1.7, v62, build 20261104)
Source: Feature Spec 1.7. All in `index.html`; `sw.js` only has the version
bump to `gym-app-cache-v62` (`APP_VERSION` matches).

- **Import field:** an exercise may carry an optional `superset` text value.
  Within one workout, a value (trimmed) shared by exactly two *adjacent*
  exercises makes a pair: both get one new `supersetId` (`newId("grp")`) and
  the second exercise's `rest` is set to the first's (same as
  `pairSuperset()`). A value used once, by 3+ exercises, by non-adjacent
  exercises, or blank/whitespace/non-text imports unpaired, silently. The
  value only matters within its workout; the same letter in another workout
  is a separate pair.
- **Code:** `doImport()` now builds exercises via `buildImportedExercises()`,
  which maps the defs as before and then calls `applyImportedSupersets()`.
  The `superset` field itself is not saved; only `supersetId`. No new
  storage key, no migration. Everything after import (group rendering,
  Move Up/Down, Remove Superset, shared rest, Rest Timer, Export tag,
  Backup) already works from `supersetId` and adjacency, unchanged.
- **`Program Import Format.md`:** `superset` added to the Exercise table;
  "Supersets" removed from "What can't be imported".
- **Testing limits:** run in a desktop browser against a local server with
  the restored real backup: helper scenarios (pair, two pairs, trimmed
  value, three, one, non-adjacent, blank/whitespace/non-text, no field, field
  not saved, distinct group ids), a real `doImport()` with the same letter
  in two workouts, group box and shared rest on the Workout screen (375px
  screenshot), `(Superset A)` Export Gym Log tag, and `supersetId`
  persisting in storage. Not re-run by hand this session (existing
  behaviour, unchanged code): Move Up/Down, Remove Superset, Rest Timer
  naming, condensed History line, backup/restore round trip. Not run on a
  phone.

## Docs update, 4 November 2026
`ROADMAP.md` updated: added 1.7 Superset Import, 1.8 Set-by-Set Logging,
1.9 Planned vs. Actual Tracking and 1.10 Missed Reps Logging, recorded the
Program Builder Epic decisions and phases, and refreshed the development
order. Specs for 1.7 Superset Import and Program Builder Phase 1 were
written. `index.html` and `sw.js` are unchanged, so the cache version stays
`gym-app-cache-v61`.

## Docs-only build 20261103_V9
`ROADMAP.md` updated (1.1, 1.2, 1.4 and 1.5 marked implemented, 1.6 Past
Programs Screen added, order refreshed). `index.html` and `sw.js` are
unchanged from V8, so the cache version stays `gym-app-cache-v61`.

## Tweak after testing (v61): comment box wording
On editable workout pages the "Workout comment" label above the box was
removed (it keeps an `aria-label`) and the placeholder is now "Leave a
comment about this workout…" (was "How did today go?"). The read-only Past
Workout view still shows the "Workout comment" label, so the text is
identified there. Supersedes the label/placeholder wording in the 1.5
section below. Cache version is `gym-app-cache-v61`.

## Workout Description and Comment (Roadmap 1.5, v60)
Source: Feature Spec 1.5 (Option B, comment at top of page). All in
`index.html`; `sw.js` only has the version bump. Builds on v59 (Program
Queue, unpublished at the time of this build).

- **Data model:** two optional text fields on queue and history workouts,
  `description` and `comment`. No new key, no migration; missing = empty.
  `comment` is deliberately separate from `note` (`endProgram()`
  overwrites `note`, `restoreWorkoutToQueue()` deletes it). Both fields ride
  along in Backup/Restore with no code change; Export Gym Log and Recent
  Performance are unchanged.
- **Description:** optional `description` string per workout in the import
  file; `doImport()` saves it trimmed, and only when it is a non-empty
  string. Shown read-only (13px, `--text-dim`) in `#workoutDesc` directly
  under the title inside the sticky header, on Today's, peeked queued and
  Past Workouts (also in History edit mode); hidden when empty so header
  height is unchanged (`positionUndoBanner()` measures the real height).
  Queue list second line shows it, falling back to `Program workout` /
  `Ad-hoc`. History list unchanged.
- **Comment (editable views):** static `#commentBox` (label "Workout
  comment", textarea, placeholder "How did today go?") in `#workoutBody`
  above `#workout`, so it scrolls away with the page and is not rebuilt by
  `renderExercises()`. `renderCommentBox()` only writes the value when it
  lacks focus (dayTitle pattern). The input handler writes
  `getActiveWorkout().comment` and calls `saveActiveWorkout()` (History
  edit goes through `historyEditDraft`; Save keeps, Leave discards); it
  never calls `render()`. `autoSizeComment()` sets the height from
  `scrollHeight` (reset first so it shrinks), on input, on render and on
  window resize; `resize: none`.
- **Comment (Past Workout, viewing):** `#commentBox` is hidden in
  `isCondensedHistoryView()`; `renderCondensedExercises()` fills
  `#condensedComment` above the table since v75 (also in the "No exercises logged."
  case), `pre-wrap`, via `escapeHtml()`; whitespace-only = hidden. It is a
  separate element so the table's `:last-child` border rule is unaffected.
- **Testing limits:** scenarios run in a desktop browser against a local
  server with a restored copy of a real backup, and 375px layout checked
  by screenshot: import (trim/blank/non-text/missing), queue second line,
  peek header, typing/persist/focus/grow/shrink, finish → Past view
  comment, History edit draft isolation, restore keeps comment. Not run
  on a phone: the iOS keyboard with the comment box, History Save/Leave
  buttons by tap, full-reload persistence and backup round trip of the new
  fields on-device.

## Program Queue (Roadmap 1.4, v59)
Add a new program without replacing the current one. Source: Feature Spec
1.4. All code in `index.html`; `sw.js` only has the version bump.

- **Data model:** new key `gymapp_programs_v1`, an array of
  `{ id, name, importedAt, status: "current"|"next"|"ended", endedAt? }`.
  Replaces the old single `gymapp_program_v1`. Queue/history workouts are
  unchanged; `programId` still links a workout to its program. Helpers:
  `currentProgram()`, `nextProgram()`, `queuedCountFor(id)`,
  `savePrograms()`.
- **Migration (startup):** if `gymapp_programs_v1` is missing, the old
  program becomes `current` (or the list is empty), `gymapp_program_v1` is
  removed, then `syncProgramState()` runs. Programs ended before v59 were
  never saved and cannot be recovered; workouts with an unknown
  `programId` display normally.
- **Import:** an empty `workouts` array shows "This file has no workouts."
  Otherwise: no current → import is Current; current has no queued
  workouts → it is marked ended and the import is Current; current has
  queued workouts and no next → import is Next; a Next already exists →
  `openNotice()` (Settings hides the button, so normally unreachable).
  The old "Replace current program?" confirm is **removed** (superseded).
  Workouts append to the end of the queue; `doImport(data, status)`.
- **`syncProgramState()`:** runs at startup and after Finish Workout
  (`completeActiveWorkout()`) and Delete from Queue
  (`confirmDeleteFromQueue()`). Next with no queued workouts → ended if it
  has history, else dropped from the list; Current with no queued
  workouts → ended; if no Current, Next is promoted. No pop-up, no note on
  the last workout. Ad-hoc workouts never count. Reordering never changes
  which program is Current. Restore from History never changes a
  program's status.
- **Remove Next Program** (Settings, red button): blocked by
  `blockIfTimerRunning()` if Today's Workout belongs to it; confirm
  "Remove next program?" then deletes its queued workouts and syncs.
- **End Current Program:** now marks the program ended (kept in the list)
  and promotes Next; confirm text gets `"Next" becomes your current
  program.` when one exists. Timer guard and `Program "X" ended here.`
  note unchanged.
- **Screens:** Settings shows Current/Next with `Start New Program` /
  `Add Next Program` / `Remove Next Program` / `End Current Program` per
  state. Queue program bar shows Next below Current; names wrap
  (`overflow-wrap: anywhere`).
- **Backup:** `ALL_DATA_KEYS` now includes `gymapp_programs_v1` and keeps
  `gymapp_program_v1`, so a pre-v59 backup restores (programs key absent
  → removed) and migrates on reload; new backups hold null for the old key.
- **Testing limits:** logic scenarios (migration, import → next, finish
  last workout switch, delete-all-next, remove next, end with next,
  reorder, ad-hoc) were run in a desktop browser against a local server,
  and the Queue bar was checked at 375px. Not run on a phone/iOS home-screen
  install; confirm dialog flows by tap, the undo-banner position under the
  taller Queue header, and restoring a real v58 backup file on-device.

## Set Progress Tracking (Roadmap 1.2, v58)
Shows which set you are on while the rest timer bar is open. All in
`index.html`; nothing is saved (in-memory only, lost on full app close).

- Tapping ⏱ reads `ex.sets` and adds `totalSets`, `currentSet`,
  `allSetsComplete` to the in-memory `restTimer`. A row of numbered 30×30
  squares (done / current / upcoming) sits above the existing bar content
  (the bar is now a column: `.rest-timer-sets` + `.rest-timer-main`).
  Squares are display only and wrap to a second row (10 sets fit 2 rows at
  375px).
- **Reset** (any state: running, paused, Rest Complete, overtime) moves to
  the next set and restarts the countdown. On the final set it enters **All
  Sets Complete**: all squares done, text "All sets complete", interval
  stopped (no overtime), Pause and Reset hidden, accent border, no pulse.
- **Warnings** (`openConfirm`, red Confirm): ✕ on an *active set timer*
  (has squares, not All Sets Complete) → "Close set timer?"; ⏱ on any
  exercise during an active set timer → "Replace set timer?". Helpers:
  `hasActiveSetTimer()`, `requestDismissRestTimer()`,
  `requestStartRestTimer(ex)`. No warning in All Sets Complete or when the
  exercise has blank/0 sets (timer behaves exactly as before, no squares).
- **Supersets**: one timer per round; square count comes from the tapped
  exercise; label is "Tapped + Partner" (ellipsis if long).
- The total is fixed when the timer starts (editing Sets mid-timer doesn't
  change the open bar).
- Body bottom padding raised (+190px) so a taller bar never covers Add
  Exercise / the last item.
- Cache/`APP_VERSION`: `gym-app-cache-v58`.
- **Testing limits**: verified by scripted browser-pane tests (acceptance
  tests 1–19, 21 and the 375px layout). Not tested on a real phone:
  backgrounding/lock-screen behaviour (test 20) — logic is timestamp-based
  as before and All Sets Complete has no running interval. Test 22 was
  checked only by not touching those areas.

## Workout Timer Resets When Its Workout Stops Being Today's
**Why**: a paused timer used to stay attached to its workout after another
workout was put in front of it (reorder, or restoring from History). When
that workout became Today's again it still showed the old elapsed time.
That is no longer wanted: the timer now belongs to Today's Workout only.

**Behavior**: any queued workout that is not first has its `timer`
discarded, so it starts from idle ("Start Workout", 0) the next time it is
Today's. Implemented as `clearStaleWorkoutTimers()`, called at the top of
`saveQueue()` (so every path that reorders the queue is covered: Move
Up/Down, Restore to Queue, etc.) and once at startup (cleans up timers
saved by v54–v56, e.g. on the phone). It is a no-op for Today's own timer.
The running-timer guard is unchanged: it still blocks changing Today's
Workout while *running*, so in practice only a *paused* timer is discarded.
Deleting a workout still deletes its timer with it.

**Supersedes** the earlier note that a paused timer "stays attached... and
reappears if that workout becomes Today's again" (Restore section below,
and the original 1.1 spec's "Paused timer" paragraph): it no longer does.
The restore confirm adds "Its paused workout timer will be reset." when
the current Today's Workout has a timer. Moving items in the Queue has no
confirm, so a paused timer is discarded silently there.

**Tested** (browser, copy of the real backup): pause A, restore a History
workout in front, finish it, come back to A: A shows Start Workout and no
clock; same after moving Today's down then back up while paused; a running
Today's timer is untouched by saves; a stale timer planted on a
non-first workout is removed on reload (memory and localStorage).

## Restore to Queue Now Becomes Today's Workout
**Behavior change**: "Restore to Queue" (History list ⋮ menu and the Past
Workout header ⋮ menu) used to append the workout to the *end* of the queue.
It now makes the restored workout **Today's Workout** (front of the queue);
the previous Today's Workout moves to second. `restoreWorkoutToQueue()`
inserts at the front and renumbers `order` 0..n-1 (same renumbering
approach as Add Workout). If the queue is empty it simply becomes Today's.

**Guard**: because this changes Today's Workout, both entry points now call
`blockIfTimerRunning()` first. While the workout timer is *running* the user
gets the same one-button "Pause the timer first" notice and nothing is
restored. While *paused* it is allowed. (Superseded in v57: the previous
Today's paused timer is now reset. In v56 it stayed attached to its workout,
hidden, and reappeared if that workout became Today's again.) Restore was
previously listed as "not blocked" because it appended to the end; that is
no longer true.

**Other details**
- The restore confirm now reads `"X" will become Today's Workout. "Y"
  moves to second in the queue.` (`restoreConfirmText()`).
- Restored workouts still start with no timer and no `durationSec`.
- From the Past Workout header menu, confirming lands on the restored
  workout as Today's; from the History list you stay on the History list.

**Tested** (browser, against a copy of the real backup): blocked from both
entry points while running; allowed while paused; order/renumbering; the
restored workout carries no timer or duration; the previous Today's paused
timer is preserved (superseded in v57: it is now reset); History list path
with no timer.

## Workout Timer Reset + Hold-to-Pause (follow-up to 1.1)
**Why**: found while using v54 on the phone. Starting the timer by accident
(e.g. checking the day's program in the morning, gym in the afternoon) had
no undo, and an accidental Pause silently stops the clock mid-workout.

**Changes** (all in `index.html`; no data model change)
- **Reset Workout Timer**: a red item in the header ⋮ menu, shown only on
  Today's Workout while a timer exists (running *or* paused). Opens a
  confirm ("The elapsed time (M:SS) will be discarded...") and, on
  confirm, deletes `workout.timer` so it goes back to idle ("Start
  Workout"). The workout's exercises are untouched. Not blocked by the
  running-timer guard, since it doesn't change Today's Workout. Chosen
  over an always-visible button so it can't be hit by accident at the gym.
- **Hold-to-Pause**: while running, the button reads "Hold to Pause" and
  needs a ~0.7s press (`HOLD_TO_PAUSE_MS`) with a fill animation. A quick
  tap does nothing; releasing early, sliding off the button or a
  scroll/cancel aborts it. Start and Resume stay single-tap. After a
  completed hold, the trailing `click` is ignored for 500ms
  (`holdFiredAt`) so it can't be read as an instant Resume. The button
  disables long-press callout/selection (`-webkit-touch-callout`,
  `user-select`, `contextmenu`).
- Start Workout is deliberately unprotected (Reset covers a wrong start).

**Limitations**: hold-to-pause is pointer/touch only (the keyboard can't
pause); it was tested with synthetic pointer events in the browser pane,
not yet with a real finger on the phone (gloves/sweaty hands untested).

## Global Workout Timer (Roadmap 1.1)
**What**: tracks total time spent on Today's Workout, separate from the
rest timer. Explicit Start / Pause / Resume on Today's Workout only; the
elapsed clock sits in the sticky header on the same row as the date badge
(badge left, clock + pill button right). Finish Workout stops it and
stores the duration on the history entry.

**Behavior**
- Elapsed = `accumulatedMs` + (running ? `now - startedAt` : 0), always
  derived from timestamps (never counted from ticks), so it is right after
  backgrounding, phone lock or a full app close. State is saved with the
  workout via `saveQueue()` on Start/Pause/Resume/Finish only.
- Format `M:SS`, or `H:MM:SS` from one hour; paused clock is dimmed.
- Shown only on Today's Workout (front of queue): hidden on peeked queued
  workouts, Past Workouts, the empty state and the Queue list. Navigating
  to other screens never pauses it. The 1s refresh interval only runs
  while it is running and Today's Workout is on screen
  (`syncWorkoutTimerInterval()`); a `visibilitychange` handler refreshes
  immediately on return.
- **Guard**: while the timer is *running*, anything that would change
  Today's Workout shows a one-button notice ("Pause the timer first")
  and changes nothing: moving the first Queue item down or the second up,
  deleting Today's Workout (Queue list or header ⋮ menu), and End Current
  Program when Today's Workout belongs to that program. Paused is treated
  as stopped, so none of this applies while paused. Notice is
  `openNotice()` (confirm modal with the Cancel button hidden); the guard
  helper is `blockIfTimerRunning()`.
- **Finish Workout** now lands on the finished workout's Past Workout
  view (`viewSource = "history"`, History tab highlighted) instead of the
  next queued workout; the Today tab then shows the next one. The confirm
  text appends "Duration: H:MM:SS" when a timer exists. Pause then Finish
  records only the time up to the pause.
- **Condensed History**: "Total Workout Time: 1h 12m" line directly under
  the date (`<1m` under a minute); omitted if the timer was never started.
- **History edit mode**: "Duration (min)" field beside the date field,
  editing `historyEditDraft.durationSec` in whole minutes (empty clears
  it). Save commits; "Leave" discards, like every other field.
- **Add Workout behavior change**: the new ad-hoc workout now inserts
  directly *after* Today's Workout (second position), always; if the
  queue is empty it becomes Today's Workout. Queue `order` values are
  renumbered 0..n-1 on insert. It opens as a peeked workout with the
  Queue tab highlighted (title focused).
- Restore to Queue deletes `durationSec` and never creates a timer. (As of
  v56 it also puts the workout at the front of the queue and is blocked
  while the timer is running — see the "Restore to Queue" section.)
- Not in Export Gym Log; no auto-start, notification or sound.

**Header height**: `.date-row` has `min-height: 34px` so the header is the
same height in idle/running/paused (measured 147px at 375px wide), keeping
`positionUndoBanner()` correct.

**Tested** (browser, scripted against the spec's acceptance list): start/
pause/resume, reload while running, blocked actions while running and
allowed while paused, Finish while paused, History view/edit/Save/Leave/
clear, Restore, End Program guard, Add Workout position and empty queue,
header height. Not tested on a real phone: lock screen / app-kill timing.

## Rest Timer Overtime Display
**Why**: a PWA can't notify the user when the timer ends while another app
is in the foreground, so the timer now shows how long ago it finished when
the user comes back to GymLog.

**Behavior** (after the countdown reaches zero; all derived from
`Date.now() - restTimer.endAt`, where `endAt` is the completion timestamp):
- 0-15s: `Rest Complete` (existing pulse animation, accent border).
- 15s to <5:00: red `+MM:SS`, the *total* time since completion (not since
  the 15s mark), red border, pulse stops.
- 5:00 and later: red `Over 5:00`, counter stops. Stays until Reset, a new
  timer, or dismissing the bar.
- Correct immediately after backgrounding/locking, since nothing depends on
  interval ticks having run.

**What changed** - all in `index.html`'s rest timer code:
- New constants `REST_COMPLETE_GRACE_MS` (15000) and
  `REST_OVERTIME_LIMIT_MS` (300000).
- `tickRestTimer()` no longer clears the interval at zero. It keeps `endAt`
  as the completion time and only stops the interval at the 5:00 cap.
- `renderRestTimer()` picks the text/state from elapsed time since `endAt`
  and toggles a new `.overtime` CSS class (red border and time text, pulse
  off).
- `visibilitychange` handler now also ticks while `finished`, not only while
  `running`.
- New `finishRestTimerNow()`: a 0-second timer (from Start or Reset) counts
  as completed "now" and starts the overtime flow like any other.
- Start/Reset needed no overtime-specific code: both rebuild or reset the
  timer state, so previous overtime never carries over.
- "Rest complete" text is now "Rest Complete".

**Architecture note**: no new state fields; `endAt` already held the
completion time once the countdown ended.

**Limitations**: no background notification, sound, or vibration (still in
the backlog). Overtime is not persisted, so it's lost if the app is fully
closed (same as the rest of the timer).

## Removed Automatic-Save Notice, Added Animated Save Indicator
**Why**: the permanent "Changes save automatically on this phone" line at
the bottom of the Workout screen was no longer needed and just added
visual clutter. But its replacement — a brief "Saved just now" text flash
— was easy to miss, since it appeared at the bottom of the screen, far
from where most edits happen (the exercise cards / header area).

**What changed** — all in `index.html`:
- **Removed the default autosave text.** The `#status` div now starts
  empty and `hidden` instead of showing "Changes save automatically on
  this phone". Since `.hidden` is `display: none`, the div's own
  `margin-top: 24px` collapses to nothing when empty — no leftover gap
  at the bottom of the page.
- **`flashSaved()` no longer writes text at all.** Every save
  (`saveQueue()`/`saveHistory()`) now triggers a small animated
  **save indicator icon** instead — a floppy-disk icon, in the accent
  green color, that flashes (fades in/out) three times over 1.2 seconds
  via a CSS `@keyframes` animation (`saveIndicatorFlash`), then returns
  to fully transparent. Rapid saves restart the flash cleanly (remove
  the animation class, force a reflow, re-add it — the standard way to
  restart a CSS animation).
- **Icon placement**: the icon (`#saveIndicator`, an inline `<svg>`)
  lives in the header controls, always at a fixed 16px width in the flex
  row (only its opacity changes), so it never shifts the ⋮ menu or Edit
  button when it flashes — nothing has to be pushed out of the way.
  - **Today's Workout / a peeked Queued Workout**: sits immediately to
    the left of the ⋮ menu button, inside `#navRight`.
  - **A History subpage** (viewing or editing a Past Workout): sits
    immediately to the left of the **Edit/Save** button instead — a
    deliberate swap from the default position, since the Edit/Save
    button is the more relevant thing to have the indicator's attention
    land near there. The ⋮ menu still follows after Edit/Save, same as
    before.
  - New **`positionSaveIndicator()`** helper decides which slot the icon
    belongs in (based on `viewSource === "history"`) and moves the
    existing DOM node there — mirrors the existing `positionHeaderMenu()`
    pattern used to relocate `#navRight` itself. Called right after
    `positionHeaderMenu()` in both `renderWorkoutHeader()` and
    `renderEmptyHeader()`.
- **The "Editing — press Save to keep changes" status message is
  unaffected** — it still uses the same `#status` div as before, still
  shows while a History edit is in progress, still hides once editing
  ends. Only the *default idle* text and the *save confirmation* text
  were removed/replaced; this message was never part of either.

**Architecture note**: no new state was introduced — this is a
presentation-only change. The icon's visibility is driven purely by a
CSS class (`.flashing`) toggled by `flashSaved()`, the same function
every save path already called. `.status.saved` (the old CSS class used
to color the "Saved just now" text) is now dead/unused CSS — left in
place since removing it has no functional effect and isn't worth the
risk of touching adjacent styles.

**Testing performed**: edited a field on Today's Workout → icon flashes
three times next to the ⋮ menu, ⋮ menu position unchanged before/during/
after. Edited a field while editing a Past Workout → icon flashes next
to the Edit/Save button (not the ⋮ menu), button positions unchanged.
Rapid consecutive edits → flash restarts cleanly each time, no stuck
half-flashed state. Left History edit mode (Leave without saving) →
"Editing…" text disappears as before, unaffected by the icon change.
Confirmed no residual "Changes save automatically" text anywhere and no
blank gap at the bottom of the Workout screen when idle.

**Limitations**: the save indicator (like the old status line) only
exists inside `#workoutScreen` — a save triggered while viewing Queue/
History/Settings still fires the flash, but it's invisible until the
user returns to the Workout screen (same limitation the old text status
had; not a regression).

## Bug fix: Unsaved History Edits Persisted After "Leave"
**Why**: editing a completed (History) workout and then choosing "Leave
without saving" on the unsaved-changes prompt didn't actually discard
anything — the workout kept whatever changes had been made.

**Root cause**: every field-input handler called `saveActiveWorkout()`
on every keystroke, which wrote straight through to the real `history`
array and `localStorage`, regardless of `editMode`. `editMode` only
controlled which UI was shown (editable cards vs. condensed table) — it
never isolated the data itself. So by the time "Leave" was pressed, the
edits were already saved; "Leave" only reset `editMode` back to `false`,
with nothing left to discard.

**What changed** — all in `index.html`:
- New `historyEditDraft` variable: a deep copy of the workout, created
  only when entering edit mode on a Past Workout.
- `getActiveWorkout()` now returns `historyEditDraft` instead of the
  real `history` entry whenever `viewSource === "history" && editMode`.
  Every existing read/write path (name/sets/reps/weight/rpe/rest/notes
  inputs, add/delete/reorder, superset pairing, title, date) already
  goes through `getActiveWorkout()`/`findExercise()`, so this one change
  isolates all of them automatically — no per-field changes needed.
- `saveActiveWorkout()` now no-ops for History while `editMode` is true
  (the draft is already mutated in place by reference; nothing to
  persist yet).
- New `commitHistoryEditDraft()`: writes the draft back into the real
  `history` array by id and calls `saveHistory()`. Only called from the
  Save path.
- **Edit** button: now snapshots `history.find(...)` into
  `historyEditDraft` (deep copy via `JSON.parse(JSON.stringify(...))`)
  before setting `editMode = true`.
- **Save** button: calls `commitHistoryEditDraft()` (persists the draft)
  before setting `editMode = false`.
- **Leave** (in the existing `guardLeavingEdit()` "Leave without
  saving?" confirm): now also clears `historyEditDraft = null` — so the
  draft, and everything typed into it, is simply thrown away. The real
  `history` entry was never touched, so it's already back to its
  pre-edit state with no extra work.
- Status line — at the time this was written, showed "Changes save
  automatically on this phone" by default; now shows nothing by default
  (see "Removed Automatic-Save Notice" above) — still shows "Editing —
  press Save to keep changes" while a History edit is in progress,
  since autosave genuinely isn't happening until Save is pressed —
  reverts automatically once editing ends.

**Architecture note**: no new data model or storage key — this is
purely an in-memory isolation layer between the UI and `history`/
localStorage during History edit mode. Today's Workout and Queue
editing are untouched (they still autosave on every change, as
intended — only History edit mode ever needed "discardable" edits, per
the Edit/Save toggle design already in place).

**Testing performed**: edited weight on a past workout, chose Leave,
reopened — original weight intact. Edited notes, chose Leave — original
notes intact. Made several edits across multiple fields (name, sets,
rest, added/deleted an exercise, paired a superset) in one edit
session, chose Leave — all discarded, workout identical to before
editing. Chose Stay after the warning — edits still present, still
editable. Edited then chose Save — change persisted after navigating
away and reopening. Edited nothing, then navigated away via bottom nav
— no warning shown (unchanged from before). Confirmed Today's Workout
and Queue editing still autosave exactly as before (unaffected by this
change, since they don't go through `historyEditDraft`).

**Limitations**: unchanged pre-existing gap — the edit-mode guard still
only covers the bottom tab bar, not the header ⋮ menu's Restore
to Queue / Delete from History actions while mid-edit (these have their
own separate confirms already, but won't offer to discard/keep the
in-progress draft). Not addressed here — same scope boundary as before.

## Timer Reset Automatically Restarts
**Why**: pressing Reset on the rest timer used to just zero the clock and
stop — you then had to tap Resume/Start separately to actually begin
resting again. That's an extra tap every time you want to restart a
timer (e.g. you moved too soon and want to redo the rest period).

**What changed** — all in `index.html`'s `resetRestTimer()`:
- Reset now immediately begins a fresh countdown instead of leaving the
  timer stopped: it re-arms the timestamp-based interval
  (`runRestTimerInterval()`) the same way `startRestTimer()` does,
  rather than only resetting `remaining` and setting `running = false`.
- The duration Reset restarts at is `restTimer.duration` — this already
  held the duration of whichever exercise's timer was **most recently
  started** (it's set once inside `startRestTimer(ex)` and nothing else
  touches it afterward), so no new state was needed to "remember" the
  last-used duration. Starting a different exercise's timer replaces
  `restTimer` entirely, which naturally updates what Reset uses next.
- A 0-second duration still resets to the immediate "Rest complete"
  state rather than starting a countdown, matching `startRestTimer()`'s
  existing handling of that edge case.

**Architecture note**: no new data structure or persistent state was
needed — `restTimer.duration` was already exactly "the last-started
timer's duration" by construction, since the whole `restTimer` object is
replaced on every `startRestTimer()` call. The existing timestamp-based
countdown (`endAt` computed from `Date.now()`) is untouched; Reset just
calls the same re-arming path Start already uses. Pause and completion
behavior are unchanged — only Reset's own behavior changed.

**Testing performed**: started a 90s timer → Reset → restarted counting
from 90s immediately; started a 120s timer on a second exercise → Reset
→ restarted from 120s; reset while running; reset after completion
(rest complete → Reset → fresh countdown); paused then reset (goes
straight to a running countdown, not paused); backgrounded/foregrounded
mid-restarted-timer and confirmed the remaining time still recalculates
correctly via the existing `visibilitychange` handler.

**Limitations**: none identified — this was a small, isolated change to
one function.

## Condensed History (Past Workout) View
**Why**: opening a completed workout from History reused the same
card-based layout as Today/Queue — editable-looking input boxes, one tall
card per exercise, lots of scrolling for anything but the shortest
workout. Reviewing a finished workout, or screenshotting it to share, was
awkward because the layout was built for editing, not for reading at a
glance.

**What it is**: a dedicated, read-only, condensed table presentation
shown automatically whenever a completed workout is opened from History
and **not** being edited. It replaces the exercise cards with a compact
grid (Exercise / Sets × Reps / Wt (kg) / RPE / Rest (min)), aiming to fit
a typical workout on one screen for a clean screenshot.

**Design process**: three initial layout concepts were mocked up
(compact list, table, condensed cards) with realistic sample data; the
table was selected, then refined over several rounds of feedback —
header wording/layout, unit labels moved into the column headers,
missing-value handling, column alignment, and — after two earlier
attempts (a bordered box, then a padding-based side line that broke
column alignment) — the current superset indicator, which is a
zero-layout-impact overlay rather than anything that affects row width.

**What changed** — all in `index.html`:
- **`isCondensedHistoryView()`** (new helper): true only when
  `viewSource === "history" && !editMode`. This is the single switch
  everything below branches on.
- **`render()`**: now calls `renderCondensedExercises()` (populates the
  new `#condensedTable`) when condensed, or the existing
  `renderExercises()` (populates `#workout`, unchanged) otherwise.
  `toggleCondensedVisibility()` shows/hides whichever container applies.
  `#addBtn` was already hidden whenever `!isEditable()`, which is exactly
  the condensed case, so no extra logic was needed there.
- **Header**: no structural change needed — the title-inline-with-
  Edit/⋮-menu layout for a Past Workout already existed from a previous
  session. The date row now branches: editing shows the existing
  editable dd/mm/yyyy field; the condensed view shows a new plain-text
  date (`#dateText`, using `formatDateDisplay()`) with no input-box
  styling, since it's not editable here.
- **`renderCondensedExercises()` / `condensedRowHTML()`** (new): build
  the table as a CSS grid (`.condensed-cols` etc.), one row per
  exercise. Notes render directly under their own exercise's row (not a
  separate footnote block). Missing Sets/Reps/Weight/RPE/Rest show as
  "–" (`fmtOrDash()`) instead of a blank cell. Weight is bold; every
  other stat column (including a "–") shares one consistent
  size/weight/color so the row doesn't look inconsistently styled.
  Column headers ("Sets × / Reps", "Wt / (kg)", "Rest / (min)") wrap to
  two lines deliberately, sized for that. A long exercise name wraps to
  a second line with plain text wrapping only — no indent/hanging-tab —
  so row separation always comes from the border under each row, not
  from indentation, regardless of how long a name gets.
- **Superset indicator**: a thin gray line (`--hist-superset` token) in
  the page's own right-hand padding gutter, drawn via an absolutely-
  positioned `::after` overlay on `.condensed-superset-wrap` rather than
  border/padding on the row. This was a deliberate fix: an earlier
  version added right-padding to make room for the line, which shrank
  that row's grid width relative to every other row and threw the
  columns out of alignment. The overlay approach adds no layout width at
  all, so the superset rows are always pixel-identical in width to
  every other row.
- Empty workout (no exercises logged): condensed view shows a plain "No
  exercises logged." message instead of an empty table.

**Editing**: pressing the existing **Edit** button sets `editMode = true`,
which makes `isCondensedHistoryView()` false and `render()` falls
through to the regular, already-editable exercise cards — no new editing
UI was built. **Save** reverses it exactly as before. This was the
explicit design goal: History → Condensed View → Edit → the same
Regular Workout Edit View that Queue/Today already use.

**Bug fix (same session)**: a note was rendering as a separate sibling
row at the table level, positioned after its own exercise's stat row in
markup but with no structural link tying it there — combined with a
`:last-of-type` border rule that matches by tag name (`<div>`), not
class, this was fragile enough that a note could read as attached to
the wrong row. Fixed by nesting each note **inside** its own exercise's
`.condensed-entry` container (stat row, then note, both inside one
block) instead of as a table-level sibling, and switching the
"last row, no border" logic from `:last-of-type` to `:last-child`
(which checks actual DOM position, not tag name) — both in
`condensedRowHTML()`/`.condensed-entry` CSS.

**Styling tweak (same session)**: all column headers and stat values
(Sets × Reps, Wt, RPE, Rest) are left-justified instead of centered, to
match the exercise name column. The exercise name itself has no
left padding/indent — it sits flush with the other columns' left edge.

**Data model**: no changes were needed for the condensed History view —
it's purely a new read-only presentation layer over the existing
`exercises` array. The empty-string states for sets/reps/weight/rpe/rest
that the data model already supported are just formatted differently
(as "–") for display, nothing new was added to support it.

## Feature added: Superset State Consistency and Group Behavior
**Why**: supersets had three related problems — removing a superset left
the *other* exercise's `supersetId` stale (so it kept showing "Remove
Superset" even though it was no longer paired), the two exercises'
rest times were fully independent even though they rest together in
practice, and reordering only moved one exercise at a time, which could
separate a pair or interleave it with another pair.

**Architecture note**: no data-model change was needed. Supersets are
still just a shared `supersetId` string on each exercise, with adjacency
in the `exercises` array being what makes them render as a paired group.
Only pairs are supported (matches existing scope — nothing creates
groups of 3+).

**What changed** — all in `index.html`'s exercise-card click/input
handlers:
- **Removing a superset** (⋮ menu → "Remove Superset") now looks up the
  partner exercise (`findSupersetPartner()`, matches by `supersetId`,
  excludes self) and clears `supersetId` on both, in one save.
- **Shared rest time**: pairing two exercises (`pairSuperset()`) now
  copies the first exercise's rest onto the second immediately. After
  that, editing rest on either exercise's input finds the partner and
  mirrors the new value onto both the partner's data *and* its
  on-screen input (direct DOM update, not a re-render, so it doesn't
  steal focus). Works through the existing `parseDecimalInput()`/
  comma-decimal path unchanged.
- **Group reordering**: Move Up / Move Down on a superset member now
  moves both exercises together as one 2-item block
  (`moveSupersetGroup()`), preserving their internal order, and hops
  over the correct number of items whether the adjacent slot is a lone
  exercise or another superset pair.
- Since Today's Workout, a peeked Queued Workout, and an editing Past
  Workout all render through the same `cardHTML()`/`renderExercises()`
  and share one set of container-level event listeners, all three fixes
  apply everywhere superset editing is possible.

## Bug fix (earlier)
- **"New Exercise" option was unresponsive on a brand-new exercise.** A
  freshly added exercise has `name: ""`, and the name dropdown always
  lists "New Exercise" as its first `<option>` — so with nothing else
  selected, the browser auto-selects it by default. Tapping "New
  Exercise" again therefore didn't change the `<select>`'s value, so the
  code that opens the free-text input (`customNameEditingIds`) never
  ran. **Fix**: `nameFieldHTML()` now gives a nameless exercise a
  hidden, disabled placeholder `<option value="">` as its true starting
  selection (instead of "New Exercise" itself), so picking "New
  Exercise" is always a real value change from `""` → `__custom__`.

