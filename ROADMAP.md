# GymLog – Future Features & Epics Roadmap

**Status:** Exploratory backlog  
**Last updated:** 27 December 2026 (GymLog v92 built and published 27 December 2026, snapshot `2026-12-27 v92 b15`: number checks and focus start, 2.8, one panel and one bar, 2.9, and plan before the start and History by program, 2.10; before that GymLog v91: sheets, press feedback and sizes, 2.7; before that Builder b15 on 26 December 2026: main lifts by workout on the Analysis page, tested by the user; published 26 December 2026 in b15, snapshot `2026-12-26 v90 b15`); 26 December 2026 (GymLog v90: 2.6 Quiet List on Today built and published 26 December 2026, snapshot `2026-12-26 v90 b13`); 26 December 2026 (Builder b13: kg box next to RPE and RIR loads, hint on export for exercises without a kg load; published 26 December 2026, snapshot `2026-12-26 v89 b13`); 25 December 2026 (GymLog v89: 2.5 Same Lift as One Exercise built and published 25 December 2026, snapshot `2026-12-25 v89 b12`); 25 December 2026 (Builder b12: Compare and Analysis pages, muscle volume, editable muscle table, review of what was done, built in b9 to b12; published 25 December 2026 in b12, snapshot `2026-12-25 v88 b12`); 25 December 2026 (planning: 1.6 Past Programs Screen moved from GymLog to the Program Builder as "Compare and review programs", spec drafted; Phase 6 Mobile moved to the end of the order); 25 December 2026 (2.4 Today screen, back-off rest, RPE target and logged: built in v88 and Builder b8; published 25 December 2026, snapshot `2026-12-25 v88 b8`; iPhone self-test passed; feature closed, one real workout listed in "Open user tests"); 25 December 2026 (Builder b7: week labels Deload, Test and Competition removed, Add phase can continue from any phase; published 25 December 2026, snapshot `2026-12-25 v87 b7`); 24 December 2026 (Builder b6: 0 kg in the results, self-test with a real program through both apps, open user tests shortened; published 24 December 2026, snapshot `2026-12-24 v87 b6`); 24 December 2026 (Program Builder self-test built, 92 lines, and Builder b5: templates in alphabetical order, week note fix; published 24 December 2026, snapshot `2026-12-24 v87 b5`); 23 December 2026 (Multi-phase programs built in Builder b4: phase tabs, notes per week, set groups left out of a week; Copy AI prompt removed; published 23 December 2026, snapshot `2026-12-23 v87 b4`; awaiting the user's test); 22 December 2026 (idea "Multi-phase programs" added to Epic 2.1: phases with their own weeks, workouts per week and exercises in one program, found with the 16-week Block 3); 19 December 2026 (1.12 Automated Self-Test done: the user's iPhone run passed; built in v87, steps 1 and 2: test mode, `selftest.html`, all 52 cases passing; published 19 December 2026, snapshot `2026-12-19 v87 b3`; plan cut to two steps); 18 December 2026 (1.12 Automated Self-Test added and made the next item; spec drafted, `private docs/GymLog/specs/Feature Spec 1.12 Automated Self-Test.md`); 17 December 2026 (1.3 Workout Focus Mode done: the user's iPhone test passed; v86: a long note in focus mode shows two lines and scrolls, built, published and tested on the iPhone); 14 December 2026 (v85 + Builder b3: restore by paste, for the move to a new managed iPhone; published and tested); 14 December 2026 (v84: Focus Mode feedback from the first real workout, built and published); 13 December 2026 (v83: 1.3 Workout Focus Mode built and published, awaiting the phone test; v82 published; 1.3 Workout Focus Mode spec written, `private docs/GymLog/specs/Feature Spec 1.3 Workout Focus Mode.md`, ready to build; specs and mock-ups moved to OneDrive docs); 12 December 2026 (v81: 1.11 Set Corrections published); 7 December 2026 (1.10 Missed Reps Logging closed: covered by 1.8 Set Groups and 1.9 Planned vs. Actual, reviewed in the Builder; no GymLog change); 6 December 2026 (v80 + Builder b2: Phase 4 program results built, spec `private docs/Program Builder/specs/Feature Spec 2.1 Program Builder Phase 4 Results.md`; "Open user tests" added to section 5; v79: 1.9 Planned vs. Actual Tracking built, spec `private docs/GymLog/specs/Feature Spec 1.9 Planned vs Actual.md`; builder Phase 4 item "Planned vs. actual from GymLog backups" added to Epic 2.1); 2 December 2026 (v78: 1.8 Set Groups and the compact exercise row built, spec `private docs/GymLog/specs/Feature Spec 1.8 Set Groups.md`); 1 December 2026 (1.8 rethought as Set Groups, with a compact exercise row; 1.10 may be covered by it; builder follow-up "Export set groups as one exercise" added to Epic 2.1; mockup `private docs/GymLog/mockups/GymLog Set Groups and Compact Row - Options.html`); 27 November 2026 (v77: Repeat Workout from the Queue; "Usage stats" marked done, v73); 27 November 2026 (v76: "Repeat a workout" built; note added to 1.9); 17 November 2026 (v75: fixes from the v74 phone test; GymLog UI/UX overhaul stops 8 and 9, v73 and v74, epic built; RPE whole numbers in GymLog and the builder; ideas "Get files onto a managed iPhone", "Exercise variants as their own names" and "Repeat a workout" added to section 6); 15 November 2026 (Program Builder UI/UX overhaul; ideas "kg loads from a template" and "the Exercise List as a global list" added to Epic 2.1); 8 November 2026 (Program Builder Phase 2 steps 1 to 4 built; real use starts); 6 November 2026 (Program Builder Phase 2 spec drafted; coach feedback on the Program Builder added to Epic 2.1); 5 November 2026 (Program Builder Phase 1 implemented and moved into this repo; 1.7 implemented, v62; smaller ideas merged in as section 6)  
**Purpose:** Capture future feature ideas, larger development initiatives (Epics), and their intended value before writing detailed requirements specifications.

## 1. Individual Features

These are relatively independent features that can be designed and implemented separately.

### 1.1 Global Workout Timer

**Goal:** Track the total time spent on an individual workout.

- Option to start a timer when selecting "Start Workout".
- Track elapsed workout time independently of the existing rest timer.
- Continue tracking accurately when switching apps or locking the phone.
- Display total workout duration in the workout interface.
- Status: implemented (v54, with follow-ups to v57).

**Complexity:** 2/5  
**UX/UI Improvement:** 4/5

### 1.2 Set Progress Tracking

**Goal:** Show which set the user is on while the rest timer is open, so they don't lose track during a workout.

- A row of numbered set squares in the rest timer bar (Option A, Numbered Sets).
- Reset moves to the next set; the final set shows an All Sets Complete state.
- A warning before an active set timer is closed or replaced.
- Out of scope: saving progress, recording reps/weight per set, tapping to mark sets complete, undoing a Reset.
- Status: implemented in v58 (spec 1.2).

**Complexity:** 3/5  
**UX/UI Improvement:** 5/5

### 1.3 Workout Focus Mode

**Goal:** Introduce a dedicated, distraction-free workout interface.

- Provide an optional full-screen or simplified workout experience.
- Hide unrelated information, including past and future workouts.
- Prioritize the current exercise and set progression.
- Integrate the rest timer and global workout timer.
- Retain the existing workout interface as an alternative.
- Design (December 2026, seven mockup rounds): a full-screen rest timer ring (round 1's style B, user choice), set target above it, a "Next" box with one set group per line, no −15 s / +15 s / Skip. Start Workout opens focus mode (from v92: the first set does); ✕ goes back to the normal Today screen, which keeps all editing. A superset shows the whole round (one Start Set tap counts a set of each exercise). Fixed zones so the ring never moves; set squares (no border) instead of "Set x of y"; ⋮ top right opens Back One Set / Reset This Exercise (no Exit Focus Mode, ✕ does that); no rest ring between exercises; "Start Set" also for supersets (not "Round"); Focus button on Today is a small icon the size of ✕; short Finish Workout text; sets × reps × weight on one line; Next box fits a superset followed by a superset. Needs 1.11 (done, v81). Final mockup round 7 (13 December 2026). Next box: when the list is longer than the space, it scrolls inside the box with a fade at the bottom (user choice, option A; 13 December 2026).
- Spec: `private docs/GymLog/specs/Feature Spec 1.3 Workout Focus Mode.md`. Status: **built in v83** (published 13 December 2026); first real workout 14 December 2026; **v84** applies that feedback (header like Today, note on its own line, set squares under the ring, Next box at the bottom and only from the last set, RPE button), built and tested in the browser, published 14 December 2026; **tested by the user on the iPhone (17 December 2026, all passed): done.** v86: a long note shows two lines and scrolls inside itself (the user's one remark from that test), published 17 December 2026; phone test passed (17 December 2026). Decided: reopens after a reload, keeps the screen on, no Android back handling.

**Complexity:** 4/5  
**UX/UI Improvement:** 5/5

### 1.4 Program Queue

**Goal:** Add a new program without replacing the current one; it waits behind the current program and takes over automatically when that finishes.

- One Current Program and at most one Next Program, shown on the Queue and Settings screens.
- Automatic switch when the Current Program has no queued workouts left.
- Remove Next Program, and End Current Program promotes the Next Program.
- A permanent saved list of programs (`gymapp_programs_v1`), including ended ones, with migration from the old single-program key.
- Out of scope: a Past Programs screen (see 1.6), more than one waiting program.
- Status: implemented in v59, published in build 20261103_V8 (cache v61).

**Complexity:** 3/5  
**UX/UI Improvement:** 4/5

### 1.5 Workout Description and Comment

**Goal:** Give each workout a short description (from the import file) and a journal-style comment written by the user.

- Optional `description` per workout in the import file, shown read-only under the title and on the Queue list.
- Editable, auto-saving workout comment at the top of the workout page; read-only on Past Workouts.
- Out of scope: editing the description in the app, adding either field to Export Gym Log, searching comments.
- Status: implemented in v60, wording tweaked in v61 (comment box has no label, placeholder "Leave a comment about this workout…"); published in build 20261103_V8.

**Complexity:** 2/5  
**UX/UI Improvement:** 4/5

### 1.6 Past Programs Screen

**Moved to the Program Builder (25 December 2026, decided by the user).** It is not a GymLog feature any more. See Epic 2.1, "Compare and review programs".

### 1.7 Superset Import

**Goal:** Let an import file define superset pairs, so the Program Builder's AI-prepared files can include them.

- Add an optional import field that pairs two adjacent exercises.
- Keep the shared rest time correct on import.
- Files without the field import as they do today.
- Status: implemented in v62 (build 20261104, spec 1.7). Needed for Program Builder Phase 1, which can now rely on it.

**Complexity:** 2/5  
**UX/UI Improvement:** 3/5

### 1.8 Set Groups (was Set-by-Set Logging)

**Goal:** Hold different weights and reps for one exercise within the same exercise box, without logging every set.

Rethought on 1 December 2026: logging each set is more than needed. Programs are written in groups ("4 × 5 @ 100, then 1 × 3 @ 110"), and the Program Builder already uses set groups.

- **Compact exercise row (comes with this feature):** Sets, Reps and Weight on one row; RPE and Rest underneath as small fields with the label beside them (option A, decided); no − and + buttons (tap and type is enough); a shorter header, a one-line Notes box that grows, and less space between rows. Goal: both exercises of an open superset pair fit on screen without scrolling.
- **Add New Set Group:** a new option in the exercise's ⋮ menu. It adds a line under the main values with its own sets, reps and weight, and a ✕ to remove it.
- RPE and Rest stay one per exercise (decided).
- A new group starts with 1 set and the reps and weight of the line above; the keypad opens on Weight. Removing a group (✕) has Undo in the message bar, no dialog. The menu option is plain (no accent), in title case like the other options.
- The set count is the total of all groups. On Today's Workout, finished groups turn grey, and each exercise of the active exercise or pair underlines the line of its next set in the accent colour (no extra text), also when the exercise has only one line. While resting before a new group, the set bar says "Next: 3 × 105 kg · Bench".
- **Summaries:** closed rows and the ⋮ sheet list the groups underneath one another, with RPE on the last group's line (no "+"); the note goes on its own line underneath, for every exercise. Condensed History adds one table row per group, with RPE and Rest on the last.
- **Supersets:** unchanged rule. A pair shares one set count, and runs as many rounds as its larger exercise. Example: Bench 4 × 5 + 1 × 3 (5 sets) with Concentration Curls 5 sets gives 5 rounds; round 5 uses Bench's second group.
- **Data:** an optional list of extra groups on an exercise. An exercise without it is saved as today, so old workouts and backups need no migration.
- Update: Volume, Recent, the progress screen (the heaviest group), condensed History, Export Gym Log, Repeat Workout.
- Not in this step: the import format. Builder files still bring each group as its own exercise entry (see "Export set groups as one exercise" in Epic 2.1).
- Status: **implemented in v78** (2 December 2026), spec `private docs/GymLog/specs/Feature Spec 1.8 Set Groups.md`, mockup `private docs/GymLog/mockups/GymLog Set Groups and Compact Row - Options.html`. Tested by the user and published; waits for the phone test. Foundation for 1.9, and covers 1.10.

**Complexity:** 3/5  
**UX/UI Improvement:** 5/5

### 1.9 Planned vs. Actual Tracking

**Goal:** Keep a snapshot of what a workout should have been next to what actually happened, so the Builder template stays fixed while the workout is adapted on the day.

- When a workout starts, GymLog saves a frozen copy of its exercises as `plan` on the workout (one optional field, no migration). Edits before Start are the plan; edits after Start are the actual (the workout's own exercises, unchanged). Every workout gets one, once only.
- Covers sets, reps, weight, set groups, RPE, rest, and skipped, added and changed exercises (matched by exercise id).
- GymLog shows nothing new (decided): Past Workouts, History and Export Gym Log stay as they are. The comparison is done in the Program Builder from a backup (Epic 2.1, Phase 4, see "Planned vs. actual from GymLog backups").
- Repeat Workout (v76) copies the plan, so a repeat starts from the original targets; workouts without a plan copy the logged values, as today.
- Status: **built in v79** (6 December 2026), awaiting the user's test. Spec `private docs/GymLog/specs/Feature Spec 1.9 Planned vs Actual.md`.

**Complexity:** 3/5  
**UX/UI Improvement:** 4/5

### 1.10 Missed Reps Logging

**Goal:** Record quickly when prescribed reps were not reached.

- Assume a set went as planned, so only exceptions need input.
- Enter the actual reps for a set with minimal tapping during a workout.
- Show missed reps in Past Workouts and Recent Performance.
- Set groups (1.8) may cover this: after 5, 5, 3 the user changes the main line to 2 × 5 and adds a group of 1 × 3. Decide after using 1.8 if a faster way is still needed.
- Status: **closed, not to be built** (decided 7 December 2026). Covered by 1.8 and 1.9: a missed set is logged by hand as an extra set group (after 5, 5, 3: 2 × 5 + 1 × 3), and the `plan` from 1.9 keeps the target. The miss shows in the Program Builder's results grid (Epic 2.1, Phase 4), which is enough.
- Decided by the user: the manual way stays, even if it takes a few taps; missed reps should be rare. No faster entry (a "Fewer reps" button in the set bar was discussed and dropped). GymLog shows nothing new for a miss; the user mentions it in the exercise notes, which the Builder's details panel shows.

**Complexity:** 3/5  
**UX/UI Improvement:** 5/5

### 1.11 Set Corrections

**Goal:** Take back a Start Set or a workout started by mistake, without side effects.

- **Back One Set** (exercise ⋮ of the active exercise): takes back the last Start Set tap at any time until the next one, also after the 6-second Undo. The rest that ran before the tap comes back. The clock is not touched.
- **Reset This Exercise** (exercise ⋮, any exercise with a set counted): its count goes to 0 and nothing starts. Replaces Restart This Exercise, which started a set (and the clock) at once.
- **Reset Workout** (workout ⋮; replaces Reset Workout Timer): clock, rest time and every set count go back to Start Workout; typed values stay. A plan taken at that start (1.9) is removed, so it is taken again at the real start.
- Spec: `private docs/GymLog/specs/Feature Spec 1.11 Set Corrections.md`. Status: implemented in v81 (published 12 December 2026); v82 adds the Reset confirmation and the run-out rest rule (published 13 December 2026). Tested in the browser and on the phone (user, 13 December 2026: all passed). Needed by 1.3 (focus mode uses Back One Set).

**Complexity:** 2/5  
**UX/UI Improvement:** 4/5

### 1.12 Automated Self-Test

**Goal:** A saved test that drives GymLog the way the user does and runs the same way before every build, so a change that breaks an older feature is caught before the user sees the build.

- A `selftest.html` page in the repo (no installs) loads the app in an iPhone 17-sized frame (402 × 874) and taps through scenarios, with a green or red line for each. Claude runs it in the browser pane before every build. The user tests nothing by hand; a phone run (open the link in Safari, Run all) is asked for only when a build touches something where Safari may differ.
- First version: a full workout with as much variety as possible (a single set, 12 sets, set groups, a superset followed by a superset, empty fields, a long note), in normal mode and in focus mode; Back One Set, Reset This Exercise, Reset Workout; reload in the middle of a workout; backup and restore round trip; old-backup migration; Repeat Workout. Checked throughout: no native dialogs, no console errors, dd/mm/yyyy and kg, cache version matches, nothing wider than the screen.
- Data: a fake test program in the repo; locally also the real baseline backup (never copied into the repo).
- The app gets a test mode, only through `?selftest` in the address (no Settings switch): every key under `gymtest_`, a lock that refuses any other key, an orange frame and a TEST label that change nothing else. Real data is safe in four layers: iPhone keeps the Home Screen app's storage apart from Safari, separate names, the lock, and a before/after check of every run.
- A failing test blocks the build: Claude fixes it before the build report. Every new feature or fix names its test case changes in its spec (rule in `docs/WORKFLOW.md`, in effect now).
- Spec: `private docs/GymLog/specs/Feature Spec 1.12 Automated Self-Test.md`; test cases: `private docs/GymLog/GymLog Test Cases.md` (52 cases). Status: **built in v87, steps 1 and 2** (19 December 2026): test mode, `selftest.html`, `selftest/program.json`, `selftest/old-data-v58.json`, all 52 cases (52 / 52 passed in the browser); published 19 December 2026, snapshot `2026-12-19 v87 b3`; the user's iPhone run passed (19 December 2026). **Done.** The user agreed to test mode in the app and a public test page with fake data only.

**Complexity:** 3/5  
**UX/UI Improvement:** 1/5 (no change for the user; fewer bugs reach the phone)

## 2. Epics

Epics are larger initiatives that must be broken down into smaller features and implementation steps.

### 2.1 Program Builder Epic

**Goal:** Allow users to create, manage, and reuse training programs, first in a desktop website and later directly within GymLog.

**Decisions so far:**

- Build a separate desktop website on GitHub Pages, in its own repo. Move it into GymLog only once it is stable.
- Save programs as a downloadable program file.
- Use the combined layout: a Program Grid (weeks across, workouts down) as the main view. Selecting an exercise opens a week-by-week table for that workout below it.
- Update the layout immediately when the number of weeks or workouts per week changes.
- Support mixed programming within one program: fixed kg, % of 1RM and RPE targets, with easy switching between them. Percentages are always % of 1RM.
- The builder keeps every load as written and does not convert it to kg.
- Offer progression as a pick list of patterns, similar to a Google Calendar series: same every week, a custom change per week, a percentage increase (kg only, with the rounding chosen by the user), +1 RPE per week (RPE only, capped at 10), or set each week manually. Each set group has its own pattern.
- Suggestions never change a program until the user approves them.
- Add no AI costs. (The prompt for a separate AI was removed in b4, 23 December 2026.)
- Support supersets. A superset pairs one set group of an exercise with one set group of another exercise, with equal set counts (a larger group can be split, e.g. Curls 6 sets into 3 + 3). In the GymLog import file each pair becomes two adjacent entries, so one exercise can appear several times in a workout.
- Each set group has its own load type (kg, % of 1RM or RPE) and its own rest time.
- A blank load stays blank, and later weeks show the planned change (for example `Set load + 5 kg`).
- Exercise names come from the GymLog Exercise List.
- Single user for now, but avoid choices that would block future users.
- Sets per muscle group is out of scope for now.
- Exercises usually run in every week, but can be added to or removed from individual weeks.
- Week 1 generates later weeks from the pattern, and any week can still be edited by hand.
- The review table is edited in the AI chat for now.
- Reopened programs show the kg value next to each prescription.

**Getting a program into GymLog:** "Export for GymLog" writes the import file (since Phase 2 step 4). The first design below used an AI prompt; that prompt was removed in b4 (23 December 2026).

1. The builder creates a prompt containing the program, for use with a separate AI.
2. The user adds their 1RMs and, optionally, a Backup All Data file.
3. The AI returns a readable, editable table showing each prescription and its suggested kg.
4. The user edits the table, and the AI asks for confirmation.
5. Once confirmed, the AI provides two files: the GymLog import file and a copy of the program for the builder, with the kg values added.

The builder does not export directly to GymLog.

**Phases:**

1. Core builder: create, edit, save and reopen programs, and copy the AI prompt. Status: implemented (5 November 2026) as a separate desktop page in the `builder/` folder of this repo, https://hoplifter.github.io/gym-app/builder/ (it began as its own repo, plain HTML/CSS/JS, no change to GymLog itself). Its own `PROJECT_SUMMARY.md` and spec describe it. The end-to-end run (AI prompt, GymLog import, reopening the AI's program file) is still being tried with a real block.
2. Reuse: templates, duplication and versions. Status: **steps 1 to 4 built** (8 November 2026), spec `private docs/Program Builder/specs/Feature Spec 2.1 Program Builder Phase 2.md`. Done: browser library with export and import of everything; the flat editor (workout bands, aligned weeks, settings panel, week flags (removed again in b7)); coaching fields (rep range, RPE or RIR target, RIR load type, set type, tempo, pause); athlete profiles (maxes, rounding, exercises the athlete cannot do); templates; Generate a program for an athlete from a template (kg calculated by matching the exercise name to the athlete's lift); Export for GymLog (the phone import file). Not built yet: step 5 progression tools (ramp, per-week table, back-offs, wave, rep range; deload scaling was dropped with the week labels in b7), step 6 duplication and versions, step 7 metrics charts. Dropped by the user: the per-exercise "reference lift". **UI/UX overhaul (15 November 2026):** the exercise settings panel is the one place to change an exercise (a week table and an inline progression replace the week editor and progression dialogs); Add exercise is a search box; one set of design tokens and SVG icons; a simpler editor header with a menu; the Library is a list with a details panel, and the athlete profile is edited in that panel; a program always belongs to an athlete (a program without one becomes a template); Generate and Export for GymLog repairs; "Add to all workouts" puts an exercise at the start or the end of every workout; a code cleanup. The overhaul is complete. Feedback after it (15 November 2026): a new athlete starts with no lifts, Tab works in the athlete's lifts table, and the library can be empty (no automatic "New Template"). Details: `builder/PROJECT_SUMMARY.md`, section "UI overhaul".
3. Analysis: weekly and per-exercise workload. Now part of "Compare and review programs" below.
4. History: import backups and compare planned with actual (best after 1.8 and 1.9; they also cover 1.10). Uses GymLog's `plan` field from 1.9. Spec drafted: `private docs/Program Builder/specs/Feature Spec 2.1 Program Builder Phase 4 Results.md` (see "Planned vs. actual from GymLog backups" below).
5. Suggestions: AI suggestions based on workout history, approved by the user.
6. Mobile: move the builder into GymLog. Not wanted at this time (user, 25 December 2026); last in the order.

**Coach feedback (6 November 2026, planning session).** An experienced powerlifting coach review of Phase 1 produced the items below. They are ideas, not approved specs; review them together before any build. Decisions made so far:

- **Templates and athlete profiles are one feature.** The builder stores a collection of block templates (structure and prescriptions, no kg). An athlete profile holds a name, a 1RM per main lift (optionally a training max) and the plate rounding (usually 2.5 kg). Generate = template + profile gives a populated program with kg values; the coach reviews and edits it, then the builder writes the GymLog import file directly. The AI round trip is no longer needed for percentage loads.
- **RPE and blank loads stay blank** after generation (decided). The athlete or coach fills them in. A labelled estimate from an RPE chart may come later.
- **Percentage reference lift (decided).** Each exercise gets a "% of which lift" field (for example pause squat: Squat; close-grip bench: Bench). Percent loads use that lift's 1RM (or training max).
- **Metrics on the programming screen.** Charts for sets, tonnage and average intensity per lift per week, updating as exercises and loads are added. The same metrics show on the template selection screen so templates can be compared. Bonus, later: a body diagram heat map by muscle group; it needs an exercise-to-muscle table with weights, so design the exercise data to allow it.
- **Progression tools for coaches** (agreed; order): 1) percentage ramp (start and end %, weeks in between fill linearly); 2) per-week table (percentage and reps for each week in one row); 3) deload week flag (**dropped in b7**, 25 December 2026: a deload is its own phase; idea for later: a start choice "As a deload of [phase]" in Add phase that lowers sets and loads); 4) top set plus back-offs (back-offs as a % of the top set); 5) wave loading; 6) rep progression in a range.
- **Coaching options to add slowly** (cheapest first): RIR, set-type labels (warm-up, top set, back-off, AMRAP, drop set), rep ranges, tempo, pause length, deload/test/competition week flags (built, then removed in b7). Later: cluster sets, band/chain tension, block phase names, autoregulation rules, training max (%TM).
- **Considered for the long term:** desktop-only layout limits (mobile is Phase 6); a safety net beyond one localStorage draft (version history, undo and redo); an automated test suite (done for both: GymLog 1.12, and the Builder on 24 December 2026, see below).
- **Richer Library rows (idea, 7 November 2026, not yet designed):** each program row gets a small picture at the top left with the title left-aligned underneath, the description to the right of the picture, and a few key stats between the description and the buttons. The stats stay the same for every program so programs can be compared quickly. Decided: the picture is a **preset icon** chosen from a small built-in library (no uploaded images, so nothing extra in the browser's 5 MB storage; the icon is stored as a short key, such as `barbell`, on the program or template, and drawn as inline SVG). A template shows its icon as a placeholder the user picks. Once a template is applied to a lifter, a small badge at the bottom right of the icon shows the first letter of the lifter's name (from the program's `source` in step 4). Stats for now: weeks and workouts per week only; more (total sets, average intensity from the Phase 2 metrics) can follow. The icon can be picked in both places: by clicking it on the Library row, and next to the program name in the editor. Still open: which icons are in the library. Show full-width mockups before building.
- **Kg for RPE and RIR loads: built in Builder b13** (published 26 December 2026, snapshot `2026-12-26 v89 b13`, awaiting the user's test). In an athlete's program the week table has a kg box next to an RPE or RIR load, and Export for GymLog names the exercises without a kg load. The export is not blocked.
- **Main lifts by workout: built in Builder b14 and b15** (tested by the user; published 26 December 2026 in b15, snapshot `2026-12-26 v90 b15`). For each phase, the Analysis page shows what each main lift does in each workout: Heavy, Volume, Moderate, Light or Variation. Spec: `private docs/Program Builder/specs/Feature Spec 2.1 Program Builder Lift Week.md`.
- **kg loads from a template (idea, 15 November 2026, not yet designed; less needed since 26 December 2026: templates should hold no kg, see the item above):** a template can hold loads in kg, and "Use for athlete" copies them to the athlete's program unchanged. Ideas: 1) the Generate dialog warns that some exercises have kg loads from the template and may need a change for this athlete; 2) the athlete's program marks those values until the coach changes or confirms them (this needs one new optional field on a set group, for example `preset: true`; a missing field means no mark, so old files still open); 3) the Generate dialog lets the coach type a value for each of those exercises at that moment. Discuss the data model before any build.
- **Idea to revisit (15 November 2026): the Exercise List as a global list.** Decide how the Exercise List works across the builder as a whole (and with GymLog): where it lives, how it is edited, and how exercise names stay the same in programs, templates and athletes' lifts. Not designed yet; discuss before any build.
- **Export set groups as one exercise: solved on the GymLog side by 2.5 (v89), no export change.** GymLog shows the entries as one exercise, because one entry has only one RPE, rest and note. Still open from this item: a superset pair with unequal set groups is still split. Original text (follow-up to GymLog 1.8, 1 December 2026): once GymLog has set groups, Export for GymLog can put an exercise's set groups in one exercise entry, and a superset pair no longer needs equal set groups (for example Bench 4 × 5 + 1 × 3 with Concentration Curls × 5 becomes one pair instead of two). Needs an import format change: `private docs/Program Import Format.md`, GymLog's import and the builder's export change together. Old files keep working.
- **Planned vs. actual from GymLog backups (Phase 4; follow-up to GymLog 1.9):** **built in GymLog v80 and Builder b2** (6 December 2026), awaiting the user's test with a real block (see "Open user tests" in section 5), `private docs/Program Builder/specs/Feature Spec 2.1 Program Builder Phase 4 Results.md`, mockup `private docs/Program Builder/mockups/Program Builder Results in the Grid - Round 2.html`. Ships as GymLog v80 + Builder b2 with one import format update. Decided:
  1. Exact matching by Builder references (`ref`) in the import file: a program `resultsId`, week, workout id, exercise id and set group. Only programs exported from b2 on get results.
  2. Import a GymLog backup into the Builder (Import > Import GymLog results); results are kept (`builder_results_v1`) and included in Back up everything.
  3. Shown in the program grid behind a Show results switch: Rx, Start (only when it differs) and Done in aligned columns (Sets × reps · kg · RPE · %1RM), coloured; swaps, skips and an "Added on the day" row; a click opens the details panel (rest, note, earlier attempts).
  4. GymLog Repeat Workout asks "Redo Program Workout" (keeps refs, the Builder shows the latest attempt) or "Ad-hoc Workout" (drops refs).
  5. When "Export set groups as one exercise" is built, a GymLog entry's extra groups map to the Builder's set groups by index; the `ref` then names the first group.
- **Compare and review programs (was 1.6 Past Programs Screen; also replaces Phase 2 step 7 Metrics charts and Phase 3 Analysis):** **all 5 steps built in Builder b9 to b12** (published 25 December 2026 in b12, snapshot `2026-12-25 v88 b12`; feature closed, the review with real results is in "Open user tests"): the Compare page with volume, intensity and muscles, the Analysis page for one program, the editable muscle table, and the review (planned or done, program history). Spec approved 25 December 2026, `private docs/Program Builder/specs/Feature Spec 2.1 Program Builder Review and Compare.md`; mock-up `private docs/Program Builder/mockups/Program Builder Compare and Analysis - Round 3.html`. Compare 2 to 4 templates or programs on volume and intensity for each main lift (Squat, Bench, Deadlift with variations); other measures behind "More measures". A body picture shows the volume (sets × reps × kg, or sets) for each muscle: a muscle table splits each exercise between its muscles, 100% in total (`private docs/Program Builder/Muscle Table.md`, estimates, editable). It also shows which exercises train a muscle, and how accessories support each main lift. The drawing is from muscle-map by Humanome (CC BY-SA 4.0, needs a credit line on the page). Reviewing done workouts follows as a later step. Decided: workouts from before b2 are not linked. An Analysis page shows one program or one workout by itself. `Squats` is the low-bar squat; another variation gets its own exercise name.
- **Harmonize the editor grid and the Show results grid (idea, 7 December 2026, not yet designed):** today the two views of the same program look different. The editor cell shows the exercise with its prescription in its own layout; Show results uses aligned columns (Sets × reps · kg · RPE · %1RM) with a column-name row per workout band and a wider column per week. Goal: one cell layout for both, so switching Show results on only adds the Start and Done rows under the same Rx line, and nothing moves. Things to decide: whether the editor takes the aligned columns (and the per-band column names), column widths when a program has many weeks, where coaching fields (rep range, RIR, set type, tempo, pause) go in the aligned layout, and whether the details panel and the exercise settings panel share one layout. Show full-width mockups of both views before any build.
- **Templates in alphabetical order:** **built in Builder b5** (24 December 2026, published 24 December 2026, snapshot `2026-12-24 v87 b5`; asked by the user). Sorted by name, ignoring capitals and reading numbers as numbers (Block 2 before Block 10), in the Library's Templates list and in the template choice of "New program for an athlete". Programs under an athlete stay newest first.
- **Automated self-test for the Builder:** **built** (24 December 2026, published 24 December 2026, snapshot `2026-12-24 v87 b5`), like GymLog's 1.12. `builder/selftest.html`, 98 lines in about 20 seconds, run before every Builder build report (`docs/WORKFLOW.md`, step 8). Test cases: `private docs/Program Builder/Program Builder Test Cases.md`. 98 / 98 passed on b6, 101 / 101 on b7.
- **Week labels removed, "Continue from" added:** **built in Builder b7** (25 December 2026, published 25 December 2026, snapshot `2026-12-25 v87 b7`; decided by the user). The labels Deload, Test and Competition repeated what the phase name says. A deload is now its own phase. Add phase > "The exercises of a phase" has a list "Continue from": after a deload, choose the phase before it. The new phase starts at the values of that phase's last week. Older files open as before, without their labels; the phone no longer gets "Deload week" in a workout description (write it in the description or a note).
- **Small bug fixed in Builder b6** (published 24 December 2026, snapshot `2026-12-24 v87 b6`; found with the real Block 3): Show results gave an exercise with a planned weight of 0 kg a "Start" row, as if the weight was changed.
- **Small bug fixed in Builder b5** (24 December 2026, published 24 December 2026, snapshot `2026-12-24 v87 b5`; found by the self-test, EDT-18): spaces around a week note were saved until the next change.
- **Multi-phase programs:** **built in Builder b4** (published 23 December 2026, awaiting the user's test, see "Open user tests" in section 5). Spec `private docs/Program Builder/specs/Feature Spec 2.1 Program Builder Multi-phase Programs.md`. One program holds phases one after another, each with its own weeks, workouts per week, workouts and exercises. GymLog did not change. Decided:
  1. A program is a list of phases (program file version 2). Older files, backups and the library become a program with one phase.
  2. At most 52 weeks for the whole program. Week numbers run on across the phases (Wk1 to Wk16), and the phase name stays in the Builder.
  3. Progressions stop at the end of a phase. A new phase can start from the values of the last week of any phase (b7; until b6: the last week without a flag of the last phase).
  4. A note per set group per week, and a set group can be left out of a week.
  5. Copy AI prompt is removed: Export for GymLog writes the phone file.
  Later, if needed: split or merge phases, add a program file as a phase, save one phase as a template.

- **Other quality-of-life ideas:** duplicate week, day or program; copy a day across weeks; drag-and-drop reordering; printable or PDF program for athletes; search in the exercise picker; comments per week; a multi-athlete dashboard.

Potential features:

- Program creation and editing interface.
- Configurable training variables, including sets, reps, weights, RPE and rest.
- Flexible program structures (programs, weeks, workouts and exercises).
- Weekly and per-exercise workload analysis.
- Multiple saved programs and reusable templates.
- Performance-informed program adjustments based on completed workouts.
- Program versioning and progression management.
- Recommendations and/or automatic progression based on workout history.

**Design decision:** Support both recommendations and predefined progression rules, through one flow where the user approves every change.

**Complexity:** 5/5  
**UX/UI Improvement:** 5/5

### 2.2 Native Capabilities & App Integrations Epic

**Goal:** Evolve GymLog beyond a standalone workout tracker by connecting it with phone capabilities and other applications.

Potential features:

- Reliable phone alarms and notifications when rest periods finish.
- Background timer functionality.
- Apple Shortcuts integration.
- Apple Books integration (e.g. reading during rest periods).
- Music and audio application integrations.
- Apple Health integration.
- External Bluetooth device support.
- Potential native iOS application or native wrapper.

**Important architectural consideration:** The current PWA has limitations around background execution, notifications and controlling other applications. Each desired capability should be evaluated independently before deciding whether native iOS development is necessary.

**Complexity:** 5/5  
**UX/UI Improvement:** 5/5

### 2.3 UI/UX Overhaul Epic

**Status:** Built. Stops 1 to 9 are done (v64, v66, v69, v70, v71, v72, v73, v74). Phone test of v74 (17 November 2026): layout fixes done in v75 (Past Workout table header and comment above it, "Start This Exercise" in the ⋮ menu, row opens scroll to the top, no header "Start Workout"); v75 waits for the phone test. Phone test of v72 (17 November 2026): the backup download and the storage line ("protected by the browser") work; the reminder did not show because a backup was recent; the restore check and Undo Last Restore are not tested (see "Get files onto a managed iPhone" in section 6).

**Purpose:** Make GymLog safe for the data and easy to use with one hand in the gym: flat screens with divider lines, large controls, design tokens, fewer taps for each set. Mockups: `private docs/GymLog/mockups/GymLog UI Overhaul - Workout Screen Options.html` (stops 2 to 4), `private docs/GymLog/mockups/GymLog UI Overhaul - Stop 5 Other Screens.html` (stop 5), `private docs/GymLog/mockups/GymLog UI Overhaul - Stop 6 Exercise Picker.html` (stop 6), `private docs/GymLog/mockups/GymLog UI Overhaul - Stop 7 Backup and Restore.html` (stop 7) and `private docs/GymLog/mockups/GymLog UI Overhaul - Stop 8 Import and Progress.html` (stop 8).

**Stops:**

1. Protect the data: safe storage helpers, failed-save rollback, text escaping (done, v64).
2. Mockups for the Workout screen, the bottom bar and the History list (done).
3. New Workout screen: flat rows with one open row, − and + buttons, history button, superset pair opens as one, timer bar tap goes to its exercise (done, v66).
4. Set bar that replaces the rest timer bar: one button ("Start Workout", "Start Set 1" …, "Next Exercise", "Finish Workout") and a small pause button, saved rest time and set count, active exercise, "Start This Exercise" and "Restart This Exercise" in the rows (done, v69). This stop replaces feature 1.2's set squares and prepares feature 1.8.
5. Other screens: Queue, History with month headings, Settings, Exercise List, dialogs and menus as bottom sheets, one message bar for Undo, Restore to Queue with Undo instead of a dialog (deletes keep their dialog) (done, v70).
6. Exercise picker: full screen, search, recent exercises, values from the last session; new names always go on the Exercise List; the row is made only after a pick (done, v71).
7. Backup and restore: last backup date and reminder after Finish Workout (with ✕), file check before a restore (file next to phone), undo copy and Undo Last Restore, restore keeps data that is not in the file, backup metadata (_meta), storage protection request, reload when another open copy saves (done, v72).
8. Import preview and a progress screen for each exercise: Check Import screen (program name, names to check with the list name for the same name in another spelling, values to check, workouts), new names go on the Exercise List, Undo after import; progress screen with a line chart of the heaviest weight of each day and every session, from the Exercise List and from "All Sessions" in a workout row; RPE is a whole number from 1 to 10 in GymLog and the Program Builder (done, v73).
9. Clean-up: dead code (`calcVolume`, `formatDateBadge`, `buildGymLogExportText`, the `.status.saved` class), old token names (`--text-dim`, `--hist-superset`), web app manifest, home-screen icon, theme colour, documents (done, v74).

**Complexity:** 4/5  
**UX/UI Improvement:** 5/5

### 2.4 Today Screen, Back-off Rest, RPE Target and Logged

**Goal:** Fix the three biggest problems found in a review of the app as a powerlifter would use it (25 December 2026).

- **Calm Today screen:** the active exercise large at the top, the others one line each, finished ones folded away, one green button.
- **Rest between a top set and its back-off sets:** the prescribed rest runs, and one tap starts the back-offs. This was missing in 26 of the 61 workouts of Block 3.
- **RPE:** the target stays visible next to the logged RPE; half steps (8.5); nothing logged counts as on target.
- Spec: `private docs/GymLog/specs/Feature Spec 2.4 Today Screen, Rest and RPE.md`. Status: **built in v88 and Builder b8** (25 December 2026), self-tests 60 / 60 and 101 / 101 passed; published 25 December 2026, snapshot `2026-12-25 v88 b8`; iPhone self-test passed. **Done**; one real workout is listed in "Open user tests" (section 5).
- Idea for later: show target and logged RPE side by side in History (both are already saved).

**Complexity:** 3/5  
**UX/UI Improvement:** 5/5

### 2.5 Same Lift as One Exercise

**Goal:** Show a top set and its back-off sets as one exercise on Today, in focus mode and in History. Each set group keeps its own RPE, rest and note.

- Display only: no change to saved data, the import format or the Builder.
- Spec: `private docs/GymLog/specs/Feature Spec 2.5 Same Lift as One Exercise.md`. Status: **built in v89** (25 December 2026), self-test 70 / 70 passed, all 61 workouts of Block 3 done in a scripted run; published 25 December 2026, snapshot `2026-12-25 v89 b12`. iPhone self-test passed 26 December 2026. One real workout is in "Open user tests" (section 5).

**Complexity:** 3/5  
**UX/UI Improvement:** 4/5

### 2.6 Quiet List on Today (Normal Mode)

**Goal:** A calm Today screen: one list in workout order, two text sizes, one green button. Fields, notes and rare actions move into a panel or a menu.

- Display only: no change to saved data, focus mode, the import format or the Builder.
- Spec: `private docs/GymLog/specs/Feature Spec 2.6 Quiet List.md`. Status: **built in v90** (26 December 2026), self-test 78 / 78 passed; published 26 December 2026, snapshot `2026-12-26 v90 b13`. The iPhone self-test and one real workout are in "Open user tests" (section 5).

**Complexity:** 3/5  
**UX/UI Improvement:** 5/5

### 2.7 Sheets, Press Feedback and Sizes

**Goal:** Fix seven small weak points that a review of v90 found: press feedback, the cut "g" in focus mode, small text and fields, and menus that slide in, close with a swipe and keep the page behind still.

- Display only: no change to saved data, the import format or the Builder.
- Spec: `private docs/GymLog/specs/Feature Spec 2.7 Sheets, Press Feedback and Sizes.md`. Status: **built in v91** (27 December 2026), self-test 85 / 85 passed; published 27 December 2026, snapshot `2026-12-27 v91 b15`. The iPhone test is in "Open user tests" (section 5).

**Complexity:** 2/5  
**UX/UI Improvement:** 3/5

### 2.10 Plan Before the Start and History by Program

**Goal:** See the target RPE, the rest and the note before the workout starts, and find an old workout by program and week.

- Display only: no change to saved data, the import format or the Builder.
- Spec: `private docs/GymLog/specs/Feature Spec 2.10 Plan Before the Start and History by Program.md`. Status: **built in v92** (27 December 2026); published 27 December 2026, snapshot `2026-12-27 v92 b15`. The iPhone test is in "Open user tests" (section 5).

**Complexity:** 2/5
**UX/UI Improvement:** 4/5

### 2.9 One Panel and One Bar

**Goal:** Change an exercise in the same panel on Today, in the Queue and in History, and see the same bar on every tab.

- Display only: no change to saved data, the import format or the Builder.
- Spec: `private docs/GymLog/specs/Feature Spec 2.9 One Panel and One Bar.md`. Status: **built in v92** (27 December 2026); published 27 December 2026, snapshot `2026-12-27 v92 b15`. The iPhone test is in "Open user tests" (section 5).

**Complexity:** 2/5
**UX/UI Improvement:** 3/5

### 2.8 Number Checks and Focus Start

**Goal:** No impossible numbers in the workouts (negative, a range, too large), typed or imported. Focus mode opens at the first set, not at Start Workout.

- Spec: `private docs/GymLog/specs/Feature Spec 2.8 Number Checks and Focus Start.md`. Status: **built in v92** (27 December 2026), self-test 94 / 94 passed; published 27 December 2026, snapshot `2026-12-27 v92 b15`. The iPhone test is in "Open user tests" (section 5).

**Complexity:** 2/5  
**UX/UI Improvement:** 3/5

## 3. Suggested Development Order

An initial suggested sequence, subject to further exploration:

1. Global Workout Timer (done).
2. Set Progress Tracking (done).
3. Program Queue (done).
4. Workout Description and Comment (done).
5. Superset Import (done).
6. Program Builder Epic, Phases 1 to 3 (Phase 1 done; Phase 2 steps 1 to 4 done, steps 5 to 7 left; multi-phase programs built, b4, awaiting test).
   The UI/UX Overhaul Epic (2.3) is built (stops 1 to 9, v74); it came before the items below.
7. Set Groups, with the compact exercise row (was Set-by-Set Logging) (done, v78).
8. Planned vs. Actual Tracking (built, v79; Repeat asks Redo or Ad-hoc in v80; awaiting test).
9. Missed Reps Logging (closed 7 December 2026: covered by Set Groups and Planned vs. Actual; not to be built).
10. Program Builder Epic, Phases 4 and 5 (Phase 4 program results built: GymLog v80 and Builder b2; awaiting test).
11. Set Corrections (done, v81 + v82; phone test passed), then Workout Focus Mode (done, v83 + v84; phone test passed 17 December 2026; v86 long-note fix, tested).
12. Automated Self-Test (done, v87; phone run passed 19 December 2026). Comes before new features, so every later build is checked against the ones before.
13. Today Screen, Back-off Rest, RPE Target and Logged (2.4; done, v88 and b8; iPhone self-test passed 25 December 2026).
    - Then Same Lift as One Exercise (2.5; done, v89).
    - Then Quiet List on Today (2.6; done, v90).
    - Then Sheets, Press Feedback and Sizes (2.7; done, v91).
    - Then Number Checks and Focus Start (2.8; done, v92).
    - Then One Panel and One Bar (2.9; done, v92).
    - Then Plan Before the Start and History by Program (2.10; done, v92).
14. **Program Builder: Compare and review programs** (done: built in b9 to b12, published 25 December 2026; see Epic 2.1). Was 1.6 Past Programs Screen.
15. Native Capabilities & App Integrations Epic (for another time).
16. Program Builder Epic, Phase 6 Mobile (not wanted at this time).

Superset Import comes first because Builder Phase 1 needs it. Features 1.8 and 1.9 (which also cover 1.10) come before Builder Phases 4 and 5, because good suggestions depend on accurate workout data. Workout Focus Mode follows them, so it is designed around set groups.

Each different weight and rep combination is a separate exercise entry in the GymLog import file. From v89, GymLog shows neighbouring entries of the same lift as one exercise (2.5).

## 4. Roadmap Principles

- Keep GymLog offline-first, mobile-first and simple to operate in the gym.
- Prioritize practical improvements over unnecessary complexity.
- Keep individual features modular and maintainable.
- Discuss architecture and data implications before writing feature specifications.
- Break Epics into smaller, independently implementable features.
- Preserve existing functionality unless a change is explicitly intended.
- Do not commit to native iOS development until actual integration requirements justify it.

## 5. Backlog Status

All items in this document are exploratory ideas, not approved implementation requirements.

New ideas should first be discussed and refined, then added to this roadmap. Detailed feature specifications should only be created once the underlying problem, desired behavior and scope are sufficiently clear.

### Open user tests

Built and tested by Claude in the browser (script and screenshots), but **not yet tested by the user on the phone or with real data**. The user plans to test them with the next training block. When a bug is reported, check this list first: it may come from one of these untested paths. Remove an item once the user has tested it.

**Shortened on 24 December 2026.** The self-tests now cover most of this list, also with the real Block 3 and a real phone backup (Builder self-test, group RNP: import, export, phone page, Add Next Program after Block 2, End Current Program, the first workout of every phase, results back). Left for the user, with Block 3:

1. Send the real link to the phone, and import it there.
2. After the first workouts: Back Up All Data on the phone, Import GymLog results in the Builder, and compare the numbers with what was really done.
3. **2.5 Same lift as one exercise (v89):** one real workout with a top set and back-off sets. (The iPhone self-test passed on 26 December 2026.)
4. **2.4 Today screen (v88):** one real workout with a top set and back-off sets. The rest timer runs after the top set, and "Start Back-off Sets" starts the first back-off set. A logged RPE shows next to the target (v90: "Log RPE" under the exercise); with nothing logged, the target goes into History. (The iPhone self-test passed on 25 December 2026.)

5. **Compare and Analysis pages (Builder b12):** compare your own blocks. Do the numbers and the charts help you to choose between programs? Do the muscle numbers help you to choose accessories, and do the splits look right to you? After the first real workouts of Block 3: import the results and look at Done and the program history (tested with invented results only).

6. **Kg for RPE loads (Builder b13):** fill in the kg of your own Block 3 accessories and export. Is one number per phase quick enough, and is the hint clear?

7. **2.6 Quiet list (v90):** run the self-test on the iPhone (layout and scrolling changed). Then one real workout in normal mode, with a superset: is the list calm, and is the panel comfortable to type in with the keyboard open?

8. **2.7 Sheets and press feedback (v91):** run the self-test on the iPhone (layout, scrolling and touch changed). Then in the app: swipe a menu and the exercise panel down, also with the keyboard open. Does it feel right, and does the page behind stay still?
9. **2.8 to 2.10 (v92):** the same self-test run on the iPhone covers this build too. Then one real workout: focus mode opens at the first set, and the rest time and the green button show on every tab. In History, is each old workout in the program where you expect it?

A workout finished without Start gets the right `plan`: covered by self-test cases PLN-01 and PLN-02 (25 December 2026).

The list before that date, as a place to look when a bug is reported:

- **1.8 Set Groups (v78):** the phone test.
- **1.9 Planned vs. Actual (v79):** on the phone, a real workout gets a `plan` at Start (Start Workout, or a set started from a row); edits before Start are in the plan; a workout logged afterwards without Start; Repeat Workout copies the plan values.
- **Builder references (v80 + b2):** Export for GymLog of a real program, then Send to phone (the QR link is longer with refs) or the file, then Import on the phone: every workout and exercise keeps its `ref` (check in a Back Up All Data file).
- **Repeat asks (v80):** on the phone, from History (row ⋮ and Past Workout ⋮) and from the Queue ⋮: the sheet for a program workout, Redo and Ad-hoc, Undo after each, no sheet for an older or ad-hoc workout.
- **Import GymLog results (b2):** a real Back Up All Data file from the phone (size, speed); the message; a second import later in the block adds the new workouts without duplicates.
- **Show results grid (b2):** a real block over several weeks, a missed set logged as an extra set group (shown as a miss against the plan, since 1.10 relies on this), many weeks scrolling sideways with the panel open, supersets, a workout removed from a week, a program edited after its export (Rx shows the current prescription), an exercise deleted after export (shows as Added on the day).
- **Details panel and Clear results (b2):** a redo with its earlier attempt, notes and the workout comment; Clear results, then import again.
- **Back up everything / Restore backup (b2):** the file includes the results; Restore with Replace and with Add as copies.
- **Multi-phase programs (b4):** your own library opens as before after the update (make a backup first); the phase tabs, Edit phase and Add phase (with "Continue from", b7); a note for one week; a set group left out of a week; results of a real logged workout in a later phase.

## 6. Smaller ideas

Small or unscheduled ideas that came out of building GymLog. They are not ordered. Move one into section 1 when it is ready to specify.

- **Unit conversion (kg ⇄ lb) toggle in Settings** — all weight data is
  currently assumed/stored in kg with no stored unit; a Settings-level
  toggle to display (and enter) everything in lb was floated as a
  future idea, not built.
- Superset groups of more than two exercises
- Dedicated superset-level editing controls (e.g. editing rest once at
  the group level instead of via either member's field)
- Restore from Backup: add a "merge" mode as an alternative to the
  current full-replace-only behavior
- Cloud backup/sync (e.g. auto-upload the same Backup JSON shape to a
  cloud storage endpoint)
- Rename an existing standardized exercise (currently: remove + re-add)
- Merge two standardized exercises into one
- Aliases/synonyms for a standardized exercise
- Search/filter within the Exercise List page or the name dropdown
- Import/export the exercise list
- Usage stats (how often each standardized exercise is used): done in
  v73. Each Exercise List row shows its session count and last date.
- Search past workouts / filter by exercise
- Show personal records / estimated 1RM / volume trends (the heaviest
  weight and its date show on the progress screen since v73; estimated
  1RM, rep records and volume trends are not built)
- Match recent performance by a stable exercise ID instead of name
- Bulk export of all workout history (not tied to a single program)
- Automatic timer start after completing a set
- Audio/vibration alert when the rest timer finishes
- Extend the "leave without saving?" edit-mode guard to the ⋮ menu's
  Restore/Delete actions, if that gap ever causes confusion in practice
- Confirm with the user whether the Export Gym Log's target sheet
  actually expects comma decimals and adjust `formatDecimalForExport()`
  if not
- Dedicated workout-sharing/export image, custom screenshot themes, or
  GymLog branding on top of the condensed History view
- **Get files onto a managed iPhone** (idea, 17 November 2026): find a
  better way to get program files, backups and other files into GymLog
  when a corporate iPhone cannot easily pick files.
  - Program files: done in the Program Builder (18 November 2026,
    "Send to phone"): a QR code holds a link to `builder/phone.html` with
    the program packed after `#`; the page has one Copy button for
    GymLog's Import paste box. Tested on the phone. A share-sheet
    target is not possible for an iPhone web app.
  - Backups: **built in v85 + Builder b3** (published and tested 14 December 2026).
    Steps (1) to (3) of the plan below. Done.
    Plan (18 November 2026):
    - Size: the baseline backup is 42 KB; packed, its link is about
      6,900 characters. That is too large for one QR code (about 2,900),
      but fine as a link sent by email. A backup grows with every logged
      workout.
    - Recommended: reuse Send to phone. (1) "Send file to phone" in the
      Builder also accepts a GymLog backup file and offers Copy link for
      it (no QR code when the link is too long). (2) `phone.html` knows the
      backup format and says "Copy Backup". (3) GymLog's Restore from
      Backup gets a paste box next to "Choose File", like Import has. The
      paste goes through the same v72 restore check. This is a GymLog
      change, so it needs a version bump.
    - Other ways, kept for later: several QR codes in a row read by a
      camera scanner in GymLog (much more work), or cloud sync (see
      "Cloud backup/sync" above; needs a service and an account).
    - Questions for the user first: how does a backup get from the phone
      to the PC today (the other direction)? Is a restore on the phone
      needed often, or only to test?
  - A "Paste" button in GymLog's Import box is a small possible extra.
- **Exercise variants as their own names** (reminder, 17 November 2026):
  the progress screen and Recent find sessions by name. Variants that
  are only in the notes (for example Squats high bar, paused, beltless)
  mix into one line. Decide later if each variant gets its own name (for
  example "Squats – High Bar Paused"), or if a variant field is worth a
  data model change. The user wants the paused squat as its own exercise
  at some point (26 December 2026). In the Builder it then becomes a
  Variation on the Analysis page, and its % needs its own max.
- **Repeat a workout** (idea, 17 November 2026): copy a workout from
  History or from the Queue and add the copy to the Queue, for example to
  do the same workout again. **From History: built in v76** (27 November
  2026, spec `private docs/GymLog/specs/Feature Spec Repeat Workout.md`); the copy
  becomes Today's Workout. **From the Queue: built in v77** (27 November
  2026); the copy goes directly behind the original, as an Ad-hoc
  workout.
