# Feature Spec 1.9: Planned vs. Actual Tracking

**Status:** Built in v79 (6 December 2026), awaiting the user's test
**Roadmap:** 1.9
**Mockup:** none needed (nothing new on screen)
**Data model change:** one optional field on a workout, `plan` (no migration)

## Goal
Keep a snapshot of what a workout *should have been* next to what *actually
happened*. The Program Builder stays the template; in GymLog the workout is
adapted on the day as needed. At the end of a program the Builder compares
the two from a backup (Epic 2.1, Phase 4).

What the comparison shows depends on the workout:
- A workout planned with RPE targets only: the actual weights are new data.
- A workout planned in kg: the comparison shows the deviations ("5 reps
  planned, 3 done").

## Decisions (user, 6 December 2026)
- **When the plan is taken:** when the workout starts. Edits before Start are
  part of the plan; edits after Start are the actual.
- **Which workouts:** every workout (program, ad-hoc and repeated).
- **What is compared:** sets, reps, weight and set groups, RPE, rest,
  skipped exercises, added exercises and changed (swapped) exercises.
- **Where it is shown:** in the Program Builder only. GymLog shows nothing
  new: Past Workouts, condensed History, Recent, the progress screen and
  Export Gym Log stay as they are.
- **Repeat Workout** copies the plan. A workout without a plan (all
  workouts from before this version) copies the logged values, as today.
- **Scope:** this spec is GymLog only. The Builder comparison screen gets its
  own spec under Epic 2.1, Phase 4.

## Data
A new optional field on a workout:

```js
plan: {
  takenAt: "2026-12-06T18:02:11",   // local time stamp, like other stamps
  when: "start",                   // "start" | "edit" | "finish" (below)
  provisional: true,               // only on an "edit" plan before Start
  exercises: [                     // a frozen copy, taken once
    { id, name, sets, reps, weight, rpe, rest, notes, supersetId, extraGroups }
  ]
}
```

`when` tells the Builder how the plan was taken (added during the build):
- `"start"`: at the first start (the normal case).
- `"edit"`: before the first change of a workout that was then finished
  without a start (logged after the fact).
- `"finish"`: finished with no start and no change, so plan = actual.

- The workout's own `exercises` are unchanged and are the **actual**.
- The copy is a deep copy (no shared objects), so later edits never change
  it.
- A workout without `plan` is saved and shown exactly as today. Old workouts
  and backups need no conversion.
- `plan` is part of Backup All Data and Restore, because it is a field of the
  workout.

### How the Builder reads the differences
Each exercise keeps its `id` in both copies, so the two lists can be matched:

| Plan | Actual | Meaning |
|---|---|---|
| id present | same id, same name | compare the values |
| id present | same id, other name | **swapped** (Change Exercise keeps the id) |
| id present | id missing | **skipped** (deleted from the workout) |
| id missing | id present | **added** on the day |

Order changes (Move Up/Down) and superset changes are visible from the order
and `supersetId` of the two lists.

## When the plan is taken
- **The first start:** Start Workout on the set bar, or starting a set or
  exercise from a row before Start Workout (both start the workout clock).
- **No start at all:** if the workout is finished without its clock ever
  starting, the plan is taken at the first change of any value of that
  workout, so a workout logged after the fact still has the original values.
- **Once only:** a workout that already has a plan keeps it. Restore to
  Queue and doing it again does not take a new one. Reset of the workout
  timer does not take a new one.
- **Repeat Workout** (`copyWorkoutForQueue()`): the copy starts without a
  plan and gets its own at its own start. Its values come from the source's
  `plan.exercises` when there is one (new exercise ids, superset pairs
  re-paired as today), otherwise from the logged values.
- **Edits in History:** editing a finished workout changes the actual only.

## Not changed
- Everything on screen in GymLog.
- Export Gym Log.
- The import format and `docs/Program Import Format.md`.
- The Program Builder (no builder revision for this step).

## Coordination with the Program Builder (Epic 2.1, Phase 4)
Recorded in `ROADMAP.md`, Epic 2.1, so the Builder side is ready for this data:
1. **Three layers, not two.** The Builder's own prescription (for example
   RPE 8 or 75 %), GymLog's `plan` (what was on the phone at Start, in kg
   when the Builder exported kg), and the actual.
2. **Finding the program and workout.** A backup workout has GymLog's
   program name and the workout label (for example "Block 2 - Wk1 D1"), but
   no Builder id, and the name can be changed on the import check screen.
   Open decision before Phase 4: match by program name and label, or add an
   optional Builder reference to the import file (an import format change:
   GymLog's import, `docs/Program Import Format.md` and the Builder's export
   and AI prompt change together).
3. **Set groups.** Until "Export set groups as one exercise" is built, one
   Builder exercise with two set groups arrives in GymLog as two exercise
   entries. The comparison has to join them again.
4. **Old workouts** (no `plan`) can still be shown as actual only.

## Tests
- Start Workout takes the plan; edits after Start do not change it.
- Starting a set from a row before Start Workout takes the plan.
- Edits before Start are in the plan.
- A workout finished without a start has a plan with the values from before
  the first edit.
- A workout with a plan keeps it after Restore to Queue and a second start,
  and after a timer reset.
- Change Exercise, Delete, a new exercise, Add New Set Group and ✕ on a
  group, Move Up/Down and Superset after Start: the plan is unchanged.
- Repeat Workout from History and from the Queue copies the plan values;
  from an old workout it copies the logged values.
- Backup All Data contains `plan`; Restore brings it back.
- The baseline backup (v58) restores and every screen looks as before.
- Past Workouts, condensed History, Recent, progress screen and Export Gym
  Log are unchanged for workouts with and without a plan.
