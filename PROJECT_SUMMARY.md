# GymLog — Project Summary

**How to read this file:** it describes GymLog (the phone app) as it is
now: setup, design rules, data model, screens and limitations. The
build-by-build history (what changed in each version, why, how it was
tested, its status) is in `CHANGELOG.md`, newest first. The code wins over
both files.

## Feature index
Where each feature's details live. "CL" = the section with that heading in
`CHANGELOG.md`; read it before changing the feature.

| Feature | Version | Details |
|---|---|---|
| History by program and week; RPE, rest and note before the start (2.10) | v92 | CL "Plan before the start" |
| One exercise panel and one bar on every screen (2.9) | v92 | CL "One panel and one bar" |
| Number checks in the fields and the import, focus mode at the first set (2.8) | v92 | CL "Number checks and focus start" |
| Sheets that slide and swipe, press feedback, sizes (2.7) | v91 | CL "Sheets, press feedback and sizes" |
| Quiet list on Today, panel for the fields, rest menu (2.6) | v90 | CL "Quiet list on Today" |
| Same lift (top set, back-offs) shown as one exercise (2.5) | v89 | CL "Same lift as one exercise" |
| Today screen, back-off rest, RPE target and logged (2.4) | v88 | CL "Today screen, back-off rest, RPE target and logged" |
| Automated self-test, test mode (`?selftest`, Roadmap 1.12) | v87 | CL "Automated Self-Test"; `private docs/GymLog/GymLog Test Cases.md` |
| Restore by paste (backup via Send file to phone) | v85 | CL "Restore by paste" |
| Workout Focus Mode (Roadmap 1.3) | v83, v84, v86 | CL "Workout Focus Mode", "Focus Mode feedback", "Focus Mode note" |
| Set Corrections: Back One Set, Reset This Exercise (1.11) | v81, v82 | CL "Set Corrections", "Set Corrections follow-up" |
| Planned vs. Actual (`plan` field) (1.9) | v79 | CL "Planned vs. Actual Tracking" |
| Set Groups, compact exercise row (1.8) | v78 | CL "Set Groups and a compact exercise row" |
| Repeat Workout (History and Queue) | v76, v77, v80 | CL "Repeat Workout", "Repeat Workout from the Queue", "Builder references and Repeat asks" |
| UI/UX overhaul: set bar, screens, picker, backup, import check | v64–v75 | CL "UI/UX overhaul, stop 1" to "stop 9", "Phone-test fixes after v74" |
| Backup check, undo last restore, backup reminder | v72 | CL "UI/UX overhaul, stop 7: backup and restore" |
| Offline fix (`./` cached) | v63 | CL "Offline fix" |
| Superset Import (1.7) | v62 | CL "Superset Import" |
| Workout description and comment (1.5) | v60, v61 | CL "Workout Description and Comment" |
| Program Queue: current and next program (1.4) | v59 | CL "Program Queue" |
| Set progress squares (1.2) | v58 | CL "Set Progress Tracking" (replaced by the set bar in v69) |
| Global workout timer (1.1) | before v58 | CL "Global Workout Timer" and the three timer sections after it |
| Condensed History view, save indicator, rest overtime | before v58 | CL sections with those names |

## What this is
A free, offline-first workout tracker for personal phone use. Built as a
single-page web app (not a native app) so there's no App Store, no fees,
no subscriptions.

## Live setup
- Hosted on GitHub Pages: https://hoplifter.github.io/gym-app/
- Repo: github.com/HopLifter/gym-app (local clone `C:\Projects\GymLog\gym-app`; sessions start in `C:\Projects\GymLog`, see `docs/WORKFLOW.md` "Folders").
  It holds both GymLog and the Program Builder. Git history and the repo
  files are the source of truth; the folders in OneDrive `Snapshots\` are
  only a read-only archive. Read `docs/WORKFLOW.md` for the working rules.
- Repo layout: `index.html` (the whole app) + `sw.js` (offline caching) +
  `manifest.json` and `icon-180.png`, `icon-192.png`, `icon-512.png`
  (home-screen name and icon, v74); `builder/` (Program Builder, own `PROJECT_SUMMARY.md`); `ROADMAP.md`;
  `PROJECT_SUMMARY.md` (this file); `CHANGELOG.md` (GymLog's
  build-by-build history); `CLAUDE.md`; `docs/WORKFLOW.md`;
  `selftest.html`, `selftest/program.json` and `selftest/old-data-v58.json`
  (the automated self-test, v87; fake data only);
  `tools/snapshot.ps1` (copies an approved build to OneDrive `Snapshots\`).
  Specs, mock-ups, `Program Import Format.md` and reference files live
  outside the repo, in
  `C:\Projects\GymLog\private\docs\` ("private
  docs/": `GymLog/`, `Program Builder/`, `reference/`; in OneDrive until 19 December 2026).
- No backend/server — all data lives in the browser's localStorage on the phone
- Cache version: `gym-app-cache-v92` — **bump this every time `index.html`
  changes**, or the phone will keep serving the old cached copy. This is
  the single most common thing to forget when wrapping up a session.
  There's also an `APP_VERSION` constant near the top of `index.html`'s
  script (shown on the Settings → About screen) — **keep it in sync with
  `CACHE_NAME` in `sw.js`, both need bumping together.**

## Why these tech choices
- **Plain HTML/CSS/JavaScript**, no frameworks — simplest possible setup for a
  first project, no build tools needed
- **GitHub Pages** instead of local file storage — the phone is a corporate
  device with MDM restrictions that blocked local file access (Files app,
  Shortcuts, Safari were all locked down). Hosting online sidesteps that.
- **Service worker** (`sw.js`) caches the page so it loads with zero signal
  after the first visit — this is what makes it usable at the gym.
- **localStorage** for notes/data — persists between sessions on the same
  phone, no login or database needed.
- **Custom modals instead of `window.confirm()`/`alert()`** — native browser
  dialogs are unreliable (often silently no-op) on iOS when the app is
  launched from the home screen, which is how this app is used. Any future
  confirmation prompts should follow the same custom-modal pattern rather
  than native dialogs. The shared confirm modal (`openConfirm()`) takes an
  optional button label and a `danger` flag — `danger: true` gives a red
  destructive button (delete, end program, replace, leave without saving),
  `danger: false` gives an accent/primary button (restore, finish workout)
  for reversible or positive actions.
- **Custom dd/mm/yyyy text fields instead of native `<input type="date">`**
  — native date pickers display in whatever format the phone's OS/browser
  locale uses (often mm/dd/yyyy), and there's no way to force that. Any
  future date input should follow the same pattern (see "Date Handling"
  below) rather than reaching for `type="date"`.

## Name
The app is called **GymLog** everywhere (page title and Settings → About changed from "Today's Lift" in v63; the home-screen label of an already installed shortcut keeps its old name until it is re-added).

## Data model
localStorage keys. Optional fields (`timer`, `durationSec`, `description`,
`comment`) need no migration: absent means idle / no duration / empty, so old
data and old backups load unchanged.
- `gymapp_programs_v1` — array of every imported program:
  `{ id, name, importedAt, status: "current"|"next"|"ended", endedAt? }`
  (see "Program Queue" in `CHANGELOG.md`). It replaced the old single `gymapp_program_v1`,
  which is migrated and removed at startup; restoring a pre-v59 backup
  still works.
- `gymapp_queue_v1` — array of planned workouts, each:
  `{ id, programId, label, description?, comment?, date, status: "queued",
  order, exercises, timer? }` where `timer` is
  `{ status: "running" | "paused", startedAt: <ms epoch> | null,
  accumulatedMs }` (absent = idle).
  `order` determines queue position (ascending); the lowest `order` is the
  "Today's Workout" / active workout. `date` is `null` until the workout is
  completed. `programId` is `null` for ad-hoc workouts.
- `gymapp_history_v1` — array of completed workouts, each:
  `{ id, programId, label, description?, comment?, date, status:
  "completed", note, exercises, durationSec? }` (no `order` field — history is sorted by `date`, newest
  first). `durationSec` is the workout timer's total, absent if never started.
- `gymapp_exercise_list_v1` — flat array of strings, the standardized
  exercise list. Always kept sorted alphabetically by the code that writes it.
- Each exercise: `{ id, name, sets, reps, weight, rpe, rest, notes, supersetId, extraGroups? }`.
  `extraGroups` (v78, Roadmap 1.8) is an optional array of set groups
  `{ sets, reps, weight }` after the main line; absent = none.
  `rest` is stored **in seconds** internally (see "Rest Timer" below).
  `sets`/`reps`/`weight`/`rpe`/`rest` can individually be `""` (an empty
  field the user cleared) — the condensed History view renders any of
  these as "–" rather than leaving a blank cell.
  For superset pairs, both exercises' `rest` values are kept equal by
  the app's code whenever either is edited or the pair is first created
  — but this isn't structurally enforced (no schema-level shared field),
  so anything that writes to `rest` outside the normal UI flow (e.g. a
  hand-edited import file) could still leave them mismatched until one
  is edited again.
  All date values in the data model are stored as ISO `yyyy-mm-dd` strings
  regardless of how they're displayed (see "Date Handling" below).
- Weight is assumed to always be entered/stored in **kg** — see Backlog
  for a floated (not yet built) unit-conversion idea.
- Added later (details in `CHANGELOG.md`; none needs a migration):
  - `progress` (v69) on Today's Workout only: `{ activeId, done:
    { [exerciseId]: sets }, rest: { endAt, duration } | { pausedLeft,
    duration } | null, rpe?: { [exerciseId]: target } }` (`rpe`, v88: the
    exercises with a logged RPE; until then `exercise.rpe` is the target,
    and it counts as the RPE when nothing is logged). Removed on Finish, on Restore from History, or
    when the workout stops being first in the queue. History never holds it.
  - `plan` (v79) on a queued or completed workout: `{ takenAt, when:
    "start"|"edit"|"finish", provisional?, exercises }`, a frozen copy of
    the planned exercises; the workout's own `exercises` are the actual.
  - Backup file `_meta` (v72): `{ app, appVersion, exportedAt, counts }`;
    restore ignores it.
  - Phone-only keys, never in a backup: `gymapp_last_backup_v1`
    (`{ at, file }`), `gymapp_before_restore_v1` (undo copy of the last
    restore), `sessionStorage` flag `gymapp_after_restore`, and
    `gymlogFocusOpen` (v83, the open focus-mode workout id; no `gymapp_`
    prefix on purpose).
  - Test mode (v87, only with `?selftest`): every key above is saved as
    `gymtest_...` (`gymlogFocusOpen` as `gymtestFocusOpen`) through
    `storageKey()`; a lock refuses every other key. New storage code must
    use `store` / `sessionStore`, never `localStorage` directly, and a new
    key must start with `gymapp_` (or be added to `storageKey()`), or the
    self-test fails (GRD-07).

## Date Handling
Every date the app displays now reads **dd/mm/yyyy** consistently,
regardless of the phone's OS/browser locale:
- **Read-only display**: `isoToDMY(iso)` → `dd/mm/yyyy`, used by
  `formatDateBadge()` (Today's Workout date badge). `formatDateDisplay()`
  (History list, Recent Performance rows, and the condensed History
  view's date line) uses the same day-first convention but spells out
  the weekday/month (`Weekday, D Mon YYYY`).
- **Editable date fields**: native `<input type="date">` was replaced
  everywhere with a plain text field (`inputmode="numeric"`,
  `placeholder="dd/mm/yyyy"`), since native date pickers render in
  whatever format the phone's locale dictates and that can't be
  overridden. Affects three fields: the Past Workout date editor
  (`#dateInput`, shown only while a Past Workout is in edit mode — see
  Navigation section), and Export Gym Log's From/To range
  (`#exportGymLogFrom` / `#exportGymLogTo`).
- **Supporting helpers** (all reusable for any future date field):
  - `isoToDMY(iso)` — ISO → `dd/mm/yyyy` display string.
  - `parseDMYToISO(str)` — parses `dd/mm/yyyy` text back to ISO, with
    real validation (month range, day-of-month range including leap
    years); returns `null` if invalid/incomplete.
  - `applyDateMask(el)` — live-formats a text field as the user types or
    pastes: strips non-digits, caps at 8 digits, re-inserts the two `/`
    separators. Wired to each field's `input` event.
  - Each field also has a `blur` handler: empty → defaults sensibly
    (e.g. today's date for the workout editor); valid `dd/mm/yyyy` →
    parses and saves; invalid/incomplete → silently reverts the display
    back to the last valid stored value, so bad input can't get saved.

## Navigation & screen structure
**Bottom tab bar** (`#bottomNav`) — History / Today / Queue / Settings,
fixed to the bottom of the screen, the only way to switch between the
four top-level screens (no back buttons or ⋮-menu shortcuts to them
exist anymore anywhere in the app).
- Visible on all four top-level screens (Workout, Queue, History,
  Settings). Hidden only on the Exercise List sub-page.
- **Buttons sit flush to the true bottom edge** (`bottom: 0`, no gap
  below the bar) so the button background/border always reach the
  screen edge and nothing scrolled ever shows through underneath. The
  label itself is lifted up for thumb reach via the button's own
  generous **bottom padding** (`calc(env(safe-area-inset-bottom) +
  var(--bottom-nav-gap))`) rather than an external offset.
- **Buttons touch edge-to-edge with no gap between them** and have a
  flat, unrounded bottom edge (`border-radius: 14px 14px 0 0;
  border-bottom: none`) — only the top corners round.
- Active tab turns accent-green (border + text). Active-tab logic
  reflects where the content actually lives, not just which screen is
  showing: while on the Workout screen, peeking a **non-next** Queued
  Workout keeps **Queue** highlighted (not Today), and viewing a Past
  Workout keeps **History** highlighted.
- "Today" always calls `goHome()` (resets to the front-of-queue
  workout). Queue/History/Settings call `navigateTo(view)`, a thin
  wrapper around `showScreen(view)`.

**Sticky headers** — the top part of Workout, Queue, and History stays
fixed in place while the content below it scrolls.
- Shared `.sticky-header` class (`position: sticky; top: 0`) used by all
  three. **Important CSS detail**: it also cancels out the body's own
  20px top padding via `margin-top: -20px; padding-top: 20px`, moving
  that space *inside* the sticky box.
- **Workout screen**: sticky zone = eyebrow row (label + ⋮ menu) + title
  row + date badge/input/text, wrapped in `#workoutStickyHeader`.
- **Queue screen**: sticky zone = `<h1>Queue</h1>` + the program-info
  bar, wrapped in `#queueStickyHeader`.
- **History screen**: sticky zone = just `<h1>History</h1>`, wrapped in
  `#historyStickyHeader` with the `.sticky-header--gap` modifier.

**Workout screen header — no back button.** The bottom tab bar's
Queue/History tabs handle returning to those screens. Header layout for
the two "peek" states (a non-next Queued Workout, or a Past Workout):
- **Today's Workout / empty state** (`backNavTarget === null`):
  one row (`#eyebrowRow`): at the left (`#todayHead`, v90) the editable title
  with the description under it, or after the start the clock and "3 of 5
  done"; at the right the save indicator, Focus button (after the start) and
  ⋮. `positionTitle()` moves the title and description. The empty state has
  an eyebrow label.
- **Peeked Queued Workout / Past Workout** (`backNavTarget` set): the
  eyebrow row is hidden entirely, and the title moves up into a single
  row alongside the ⋮ menu: `[title (flex, fills space)]
  [save indicator, History only] [Edit/Save button, History only]
  [save indicator, non-History peek] [⋮ menu]`. This same row layout is
  what the condensed History view uses too — no separate "History ·
  Completed" label, just the title inline with Edit and ⋮.
- Below the title row: while editing a Past Workout, the existing
  editable dd/mm/yyyy date field shows; while viewing the condensed
  (non-edit) History presentation, a new plain-text date line
  (`#dateText`, weekday + full date, no box styling) shows instead —
  see "Condensed History (Past Workout) View" in `CHANGELOG.md`.
- **`#navRight`** (the ⋮ menu button + dropdown) is a single DOM node
  reparented by `positionHeaderMenu()` between `#eyebrowRow` (Today) and
  `#titleRow` (peek views/condensed History) — one menu, one set of
  listeners, just moved.
- **`#saveIndicator`** (the small animated save icon, see "Removed
  Automatic-Save Notice" in `CHANGELOG.md`) is a separate single DOM node reparented
  by `positionSaveIndicator()` — sits just before the ⋮ menu button
  normally (Today's Workout, a peeked Queued Workout), or just before
  the Edit/Save button on any History subpage. Called right after
  `positionHeaderMenu()` in both `renderWorkoutHeader()` and
  `renderEmptyHeader()`, so it always resolves to the correct slot
  whenever the header re-renders.

**Edit/Save toggle button** (`#editToggleBtn`, History only) — sits in
`#titleRow`, with the save indicator immediately to its left and the ⋮
menu immediately after it. Reads "Edit" when showing the condensed
presentation (click enters edit mode, switching to the regular editable
cards); reads "Save" while editing (click saves, exits edit mode,
returns to the condensed presentation). Hidden entirely for Queue
workouts, which have no read-only/edit-mode concept.

**Edit-mode guard** — editing a Past Workout is a bounded, deliberate
action. The only way to leave the Workout screen while
`viewSource === "history" && editMode` is the bottom tab bar, so
`guardLeavingEdit()` wraps all four bottom-nav click handlers: mid-edit,
it opens a "Leave without saving?" confirm before proceeding.

**Queue screen wording** — "Add Workout" (both the Queue screen's button
and the Workout screen's empty-state button).

**Settings screen** — spacing added between the `<h1>Settings</h1>`
title and the first section box below it.

**Exercise List** — a Settings sub-page (`#exerciseListScreen`), reached
only via Settings, with its own hardcoded "Back to Settings" button.
Does **not** get the bottom tab bar or a sticky header.

**Bottom sheets** (v91): menus (`openSheet`) and the exercise panel slide in,
and close with a swipe down on the handle or the title. Questions
(`openConfirm`, a sheet with `confirm`, the Import/Export forms) have no handle
and no swipe. The page behind does not scroll. Every button has press feedback
(the `:active` block at the end of the styles).

## Screen-by-screen summary
**Workout screen** (Today's Workout / peeked Queued Workout / Past
Workout / empty state) — see "Navigation & screen structure" above for
header behavior. Sticky header; content scrolls beneath it.
- **Today's Workout** (v90, `renderTodayExercises()`): a quiet list of the whole
  workout in its own order, two text sizes (17 and 14). Before the start each row
  has the target RPE, the rest and the note (v92). After the start the
  active exercise is a lighter band with the next set in white, the note and
  "Log RPE". A superset is one row with a line at the left. A tap on a row opens
  the panel (`#exPanel`) with the fields, the note, the last 3 sessions (clock
  icon) and the exercise ⋮. Add Exercise, Workout Comment and Finish Workout are
  in the workout ⋮. Solid accent colour is only on the bar's button.
- **Same lift** (v89, `workoutLifts()`): neighbouring entries with the same
  name, not in a superset, show as one exercise on Today, in focus mode, in the
  condensed History table and in Last 3 Sessions. Screen only: each entry keeps
  its own data, RPE, rest, note, `ref` and set count. Code that shows or counts
  exercises uses lifts; code that saves uses entries.
- **Queue / editing a Past Workout**: the regular,
  editable exercise cards (`renderExercises()` → `#workout`). Superset ⋮
  menu items ("Superset" / "Remove Superset", Move Up/Down) operate on
  the pair as a unit where relevant.
- **Viewing a Past Workout (not editing)**: the new condensed table
  presentation (`renderCondensedExercises()` → `#condensedTable`) — see
  "Condensed History (Past Workout) View" in `CHANGELOG.md`. Read-only; "Edit"
  switches to the regular cards above.

**Queue screen** — plan future workouts.
- Sticky: `<h1>Queue</h1>` + "Current Program" info bar.
- Scrolls: "Add Workout" button + the queue list.
- Queue item ⋮ menu: Move Up, Move Down, Delete from Queue.
- No back button, no screen-level ⋮ menu — use the bottom tab bar.

**History screen** — review completed workouts.
- Sticky: `<h1>History</h1>` only, with a small gap before the list.
- Program > week > workout, newest first (`historyTree()`, v92). Only the newest
  week is open at first; what is open is not saved.
- Tapping an item opens it as a read-only Past Workout, now shown in the
  condensed table presentation by default.
- List item ⋮ menu: Restore to Queue, Delete from History.
- No back button, no screen-level ⋮ menu — use the bottom tab bar.

**Settings screen** — infrequent admin actions, reached via the bottom
tab bar's "Settings" button from anywhere:
- **About** — app name, `APP_VERSION`, short description
- **Program Management** — current and next program names, with "Start
  New Program" (none), "Add Next Program" (current only), "Remove Next
  Program" (next exists) and "End Current Program" (current exists)
- **Data** — "Export Gym Log", "Backup All Data", "Restore from Backup"
- **Exercise List** — count of standardized exercises + "Manage
  Exercise List" button
- No back button, no ⋮ menu — use the bottom tab bar.

**Delete action naming and styling** — "Delete from Queue" / "Delete
from History" everywhere, both entry points per destination sharing one
confirm helper and one `data-action` name each.

## Current features
A quick list, kept from before v64 and only partly updated since. The
feature index at the top and `CHANGELOG.md` cover the newer features
(set bar, set groups, corrections, focus mode, repeat, planned vs. actual).

**Program & Queue**
- Import a program from JSON — Settings → Program Management → "Start
  New Program" / "Add Next Program", or the Workout empty-state's "Start
  New Program" button. A second program waits as Next and takes over
  automatically (see "Program Queue" in `CHANGELOG.md`).
- "End Current Program" clears remaining queued workouts (completed ones
  stay in history), annotates the last completed workout and promotes the
  Next Program.
- Queue screen lists all planned workouts in order; reorder, delete, or
  add a one-off "Add Workout" ad-hoc entry (inserted right after Today's
  Workout).
- Each workout can carry a read-only `description` (from the import file,
  shown under the title and on the Queue list) and an auto-saving
  `comment` written by the user (Today: workout ⋮ and the Finish Workout
  question, v90; read-only on Past Workouts). See
  "Workout Description and Comment" in `CHANGELOG.md`.
- Set bar (v69, replaced the set squares of v58): one button above the tab
  bar runs the workout: Start Workout, Start Set n, rest countdown. On every tab a
  tap on the rest time opens Pause Rest and Undo Last Set (v90). (See
  "UI/UX overhaul, stop 4: set bar" in `CHANGELOG.md`).
- Global workout timer on Today's Workout (Start; Pause, Resume and
  Reset from the ⋮ menu; duration saved on Finish, shown in Past Workouts
  and editable there) — see the "Global Workout Timer" sections in `CHANGELOG.md`.
- The active workout screen always shows the front-of-queue workout
  unless you've navigated into another queued or past workout to peek
  at it.

**Exercise editing** (Today/Queue, or a Past Workout in edit mode)
- Editable fields: name, sets, reps, weight, RPE, rest time (displayed/
  edited in minutes, stored in seconds).
- Decimal fields (Weight, RPE, Rest) accept both `.` and `,` as the
  decimal separator on input (`parseDecimalInput()`).
- Auto-calculated Volume (sets × reps × weight), Notes field, add/delete
  (6s undo), reorder, superset pairing.
- New exercises start directly in the name **dropdown** (first option
  "New Exercise"), not the free-text input.

**Supersets**
- Pair two exercises via the ⋮ menu's "Superset" action, then tap the
  exercise to pair with; they render in a shared bordered group (in the
  editable card view) or with a thin right-edge gray line (in the
  condensed History view — see below).
- Removing a superset clears the pairing on **both** exercises.
- The two exercises in a pair **share one rest time**: set on either
  one, it updates on both immediately.
- Move Up / Move Down on a superset member moves **both** exercises
  together as one block.
- Still pairs only (no 3+ groupings) — matches existing scope.

**Condensed History (Past Workout) View**
- Opening a completed workout from History shows a compact, read-only
  table instead of the regular exercise cards — title inline with Edit
  and the ⋮ menu, plain-text date below, then a table of Exercise /
  Sets × Reps / Wt (kg) / RPE / Rest (min).
- Missing values show as "–"; notes appear directly under their
  exercise; superset pairs are marked with a thin gray line along the
  table's right edge.
- Optimized to fit a typical workout on one screen for screenshotting,
  without scrolling to read a longer workout.
- "Edit" switches to the regular, already-editable card layout; "Save"
  returns to the condensed view. No separate editing UI was built.

**Save Indicator**
- Replaces the old permanent "Changes save automatically on this phone"
  text and its "Saved just now" flash. A small floppy-disk icon in the
  accent green color flashes three times over 1.2 seconds next to the
  header controls whenever a change is saved.
- Sits next to the ⋮ menu on Today's Workout / a peeked Queued Workout;
  sits next to the Edit/Save button instead on any History subpage.
  Reserves a fixed slot so nothing shifts when it appears.

**Backup All Data / Restore from Backup**
- Settings → "Backup All Data" downloads a single date-stamped JSON file
  containing everything (Program, Queue, History, Exercise List).
- Settings → "Restore from Backup" (v85: paste box or Choose File) reads that file on any
  device/browser and fully replaces current data with it, after a
  confirm modal. Full replace only.

**Export Gym Log**
- Settings → "Export Gym Log" opens a modal generating tab-separated
  text of completed workouts, formatted to paste directly into the
  user's external Excel gym log.
- Column order: Day, Lift, Sets, Reps, Weight, *(blank — Volume formula
  column)*, Comments, Rest Time (min), RPE.
- Weight/RPE/Rest values export with a comma decimal separator to
  prevent Excel misreading them as dates.
- From/To range fields are custom dd/mm/yyyy text fields, not native
  date pickers.
- Superset pairs get a `(Superset A/B/…)` tag on the Rest Time cell.
- Read-only; tries to auto-copy to clipboard, textarea shown as fallback.

**Recent Performance** — 📊 button on each exercise card, expands the last 3
workouts with that exercise name, one line per entry (date, sets×reps@weight, RPE,
rest, notes). Matches by trimmed/lowercased name only, no stable ID.

**Exercise Name Standardization** — dropdown of the standardized list
(`exerciseList`, persisted) with "New Exercise" pinned first; picking it
switches to a free-text input + "Add to Exercise List" button.

**Exercise List Management** — Settings → Exercise List sub-page: full
CRUD over the standardized list, exact-duplicate detection (not fuzzy).

**Rest Timer** — per-exercise ⏱ button, single persistent floating timer
bar above the bottom tab bar, timestamp-based so it survives
backgrounding. Doesn't survive the app being fully closed. Reset
immediately restarts the countdown at the last-used duration. After
  it hits zero: `Rest Complete` for 15s, then a red `+MM:SS` overtime
  counter, then `Over 5:00` at the 5-minute cap.

**Active workout date** — Today's Workout shows a read-only `dd/mm/yyyy`
date badge (informational only, not stored until the workout completes).

**Workout history** — editable workout name/date (in edit mode);
"Finish Workout" (⋮ menu) moves today's workout into History; Past
Workouts open in the condensed presentation by default, "Edit" enters
edit mode, same button becomes "Save" to exit; "Delete from History" /
"Restore to Queue" available from both the History list and the Workout
screen's ⋮ menu.

**Last-tapped exercise highlighting** — tapping an exercise gives it a
green border via direct DOM class toggle (editable card view only).

**General**
- Installable as a home screen shortcut via browser (Add to Home Screen)
- Works fully offline after first load, including all history/queue features

## Known limitations / things to know
- No login/accounts — data is local to one phone only, not backed up
  anywhere unless you use Backup All Data.
- Superset pairing still supports pairs only (no 3+ groupings) — by
  design, matches current scope.
- Shared superset rest time is enforced by app code on every edit/pair
  action, not by the storage schema.
- Since v69 the rest time and the set count are saved with Today's
  Workout, so they survive a reload or a closed app, like the workout
  timer.
- Home-screen icon and name (v74): iOS reads them only when the app is
  added to the home screen. An app that is already there keeps its old
  icon. On iOS, a home-screen app keeps its own data: removing it can
  delete that data, and a new one starts empty. Back up first, and make
  sure that a restore works on that phone before you re-add the app.
- Workout timer: no cap or warning if you forget to finish (it keeps
  running overnight; fix the total in History edit). It uses `Date.now()`,
  so changing the phone clock mid-workout distorts the time.
- Export Gym Log assumes weight is always entered in kg — no unit
  conversion (see Backlog). The comma-decimal export fix assumes the
  target sheet's regional settings use comma decimals.
- `APP_VERSION` (shown on Settings → About) is a separate constant from
  `CACHE_NAME` in `sw.js` — both must be bumped together by hand.
- The edit-mode "leave without saving?" guard only covers the bottom tab
  bar, not the ⋮ menu's Restore/Delete actions (those have their own
  confirm dialogs already).
- Queue workouts have no Edit/read-only concept (always fully editable),
  so the Edit/Save button pattern used on Past Workouts doesn't apply
  there — intentional.
- The condensed History view's superset line sits 9px into the page's
  own right-hand padding (a 16px gutter) — if that body padding is ever
  reduced significantly, the offset would need revisiting so the line
  doesn't get clipped or collide with the page edge.
- The save indicator (like the old status text before it) only exists
  inside the Workout screen's DOM — a save triggered while on Queue/
  History/Settings still fires, but isn't visible until returning to
  the Workout screen.

## Backlog / ideas not yet built
The backlog now lives in `ROADMAP.md` (section 6, "Smaller ideas"), together
with the features and epics, so there is one list. Add new ideas there.

## How to resume work
1. Open Claude Code in `C:\Projects\GymLog` and say which project the
   session is for: GymLog, Program Builder, or planning.
2. Claude reads `CLAUDE.md`, `docs/WORKFLOW.md` and this file (and
   `builder/PROJECT_SUMMARY.md` for builder work). Nothing needs uploading.
3. Say what you want to change or add next.

## Working preferences (apply every session)
- This is my first project — explain new technical concepts at a first-year
  university student level as they come up.
- If anything is ambiguous, ask clarifying questions before proceeding.
- Prefer custom in-app modals/banners over native `window.confirm()` /
  `alert()` / `prompt()` for any new confirmation UI.
- Prefer custom dd/mm/yyyy text fields over native `<input type="date">`
  for any new date input (see "Date Handling" above).
- For any layout/visual design decision of real substance, propose
  multiple concrete mockup options with realistic sample data before
  implementing, and iterate on feedback before writing it into the app.
- **When wrapping up a session, all hand-over docs must be updated before
  ending, without being asked:**
  1. Provide a git commit message for the session's changes.
  2. Add the build's section to `CHANGELOG.md`, update this file
     (`PROJECT_SUMMARY.md`) to reflect the current state
     of the app — new features, data model changes, updated limitations —
     and update `ROADMAP.md` (and `builder/PROJECT_SUMMARY.md` for builder
     work). Claude has no memory between sessions, so these files are the
     only thing that carries context forward — they must stay accurate or
     the next session starts from stale information.
