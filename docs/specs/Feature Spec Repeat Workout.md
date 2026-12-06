# Feature Spec: Repeat Workout

**Status:** Implemented in v76 (27 November 2026); From the Queue implemented in v77 (27 November 2026). Changed in v79 (copies the plan, 1.9) and v80 (a Program Builder workout asks Redo Program Workout or Ad-hoc Workout; spec "Feature Spec 2.1 Program Builder Phase 4 Results", section 3.2)
**Roadmap:** section 6, "Repeat a workout"
**Data model change:** none

## Goal
Do a past workout again. A copy of a History workout goes to the front of
the queue and becomes Today's Workout. The History entry stays as it is.

Use case: a workout went badly and you want to repeat it next time.

## Entry points
`Repeat Workout` sits directly above `Restore to Queue` in both History ⋮
menus:
- the History list row ⋮ menu (`openHistoryItemMenu`);
- the Past Workout header ⋮ menu (`headerMenuOptions`, History view).

Icon: a new `i-copy` symbol (two overlapping rectangles).

`Restore to Queue` is unchanged. It **moves** the workout (it leaves
History); `Repeat Workout` **copies** it.

## What the copy holds
| Field | Copy |
|---|---|
| `id` | new (`newId("wk")`) |
| `programId` | `null` (ad-hoc; see below) |
| `label`, `description` | same as the original |
| `exercises` | deep copy: same name, sets, reps, weight, RPE, rest and notes; new exercise ids; each superset pair gets a new `supersetId` |
| `status`, `date`, `order` | `"queued"`, `null`, `0` (front of the queue) |
| `comment`, `note`, `durationSec`, `timer`, `progress` | not copied |

**Values are the logged values.** GymLog keeps one value per field, so
the weight and reps in History are what you did, not the original
targets. Once Roadmap 1.9 (Planned vs. Actual Tracking) keeps the plan,
Repeat Workout should copy the plan instead.

**Ad-hoc (`programId: null`).** The copy is an extra workout, not part of
the program. So it never keeps a program Current, End Current Program does
not delete it, and the Queue row shows "Ad-hoc". It also works when the
original's program has ended.

## Behaviour
1. `blockIfTimerRunning()` first: while the workout timer runs, the usual
   "Pause the timer first" notice shows and nothing happens. Paused is
   allowed.
2. No confirm dialog. The copy is inserted at the front of the queue and
   orders are renumbered 0..n-1. The previous Today's Workout moves to
   second; its paused timer and set count are cleared (existing
   `clearStaleWorkoutTimers()` in `saveQueue()`).
3. If the queue save fails, nothing changes.
4. Message bar: `Repeated to Today: "<label>"` with **Undo**.
5. Where you land: from the History list you stay on the list; from the
   Past Workout header you land on Today's Workout (the copy).

**Undo** takes the copy out of the queue, puts the old orders back and
gives the previous Today's Workout back its paused timer and set count
(same as Restore's Undo). It does nothing if the copy has since been
finished or deleted, and it is blocked while the workout timer runs.

## From the Queue (v77)
`Repeat Workout` also sits in the Queue row ⋮ menu (after Move Down) and
in the workout header ⋮ for a queued workout (above Delete from Queue).

- The copy is made by the same `copyWorkoutForQueue()` (ad-hoc, new ids,
  no comment, timer or set count). It has the workout's current values.
- It goes **directly behind** the original; orders are renumbered.
- Today's Workout never changes, so there is no timer check: a running
  workout timer keeps running.
- No dialog. Message bar: `Repeated: "<label>"` with **Undo**, which
  removes the copy. Undo does nothing if the copy has been finished or
  deleted, and is blocked while the timer runs if the copy has since
  become Today's Workout.
- You stay where you are (the Queue list, or the workout you were viewing).

Acceptance tests (v77):
12. Queue row ⋮ → Repeat Workout: the copy is directly after the
    original and shows Ad-hoc; "workouts left" is unchanged.
13. Header ⋮ on Today's Workout with the timer running: the copy is
    second, the timer keeps running, and you stay on Today.
14. Undo removes the copy and puts the old order back.

## Not in scope
- Choosing where in the queue the copy goes from History (it always
  becomes Today's).
- Keeping the original targets (Roadmap 1.9).

## Acceptance tests
1. History list ⋮ → Repeat Workout: the copy is Today's Workout; the
   History entry is unchanged; the old Today's is second.
2. Same from the Past Workout header ⋮; you land on Today showing the copy.
3. The copy has the same exercises, values, exercise notes and
   description; no comment, no duration, no timer; Queue row says Ad-hoc.
4. A superset pair in the original is a pair in the copy; unpairing it in
   the copy does not change History.
5. Editing a weight in the copy does not change the History workout.
6. Timer running → "Pause the timer first", nothing copied. Timer paused
   → allowed; the old Today's timer is reset.
7. Undo → copy gone, old Today's back first with its paused timer and
   set count.
8. Empty queue → the copy becomes Today's.
9. Repeat twice → two independent copies.
10. Finishing the copy adds a new History entry; the original stays.
11. Backup and restore keep the copy (no new fields).
