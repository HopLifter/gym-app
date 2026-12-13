# Feature Spec 1.11: Set Corrections

Status: Implemented in v81 (published 12 December 2026); v82 (published 13 December 2026) adds the Reset confirmation and the run-out rest rule from the focus mode design. Tested in the browser; awaiting the user's test on the phone.

## 1. Problem

A Start Set tapped too early could only be taken back during the 6 seconds that Undo shows. After that:

- There was no way back one set.
- Reset Workout Timer cleared the clock but kept every set count, so the bar said "Start Set 2" and that tap restarted the clock.
- Restart This Exercise (only on a finished exercise) cleared its count and then started a set at once, which also started the rest time and, if needed, the clock.

Workout Focus Mode (1.3) needs a simple "go back a set" too.

## 2. Behaviour

### Back One Set (exercise ⋮)

- Shown on Today's Workout, for the active exercise (or superset pair), when its last Start Set tap has not been taken back yet.
- Takes back that tap: the set count goes down by one (for both exercises of a pair). If the rest that ran before the tap is still running, it comes back. If it has run out in the meantime (v82), no rest shows: the bar waits at Start Set, and the countdown starts again with that tap. The workout clock is not touched.
- Once per tap: after going back, Back One Set is not offered again until the next Start Set.
- Message "Back to set 1 of 3" (or "No set started") with Undo.
- The 6-second Undo on the bar stays as it was.

### Reset This Exercise (exercise ⋮)

- Shown for any exercise (or pair) with a set counted. Replaces Restart This Exercise.
- Asks first (v82): "Reset Name?", "Set count goes back to 0.", Cancel / Reset.
- Its set count goes to 0 and nothing starts. On the active exercise the rest time stops.
- A finished exercise can then be started again with Start This Exercise.
- Message `Reset: "Name"` with Undo.

### Reset Workout (workout ⋮)

- Replaces Reset Workout Timer. Shown on Today's Workout when the clock runs or a set is counted.
- One dialog, then the clock, the rest time and every set count are gone, so the bar says Start Workout. Typed values stay.
- A plan taken at that start (1.9, `when: "start"`) is removed, so the plan is taken again at the real start. A provisional plan, or a plan of another kind, is kept.

### What the bar shows

Start Workout only when the clock is not running and no set is counted (unchanged). Back One Set alone leaves the clock running, so the bar then says Start Set 1; Reset Workout clears both.

## 3. Data

One optional field in the saved set progress of Today's Workout (`progress`, already temporary: deleted at Finish and when the workout stops being first in the queue):

```
progress.back = { id, n, rest }
```

- `id`: the first exercise id of the unit the last Start Set counted.
- `n`: the set number that tap counted.
- `rest`: a copy of the rest that ran before the tap (or `null`).

Written by every Start Set, removed by Back One Set and by Reset This Exercise on that unit. No migration: without it, Back One Set is simply not offered until the next tap.

## 4. Out of scope

- Going back more than one set in a row (Reset This Exercise covers bigger mistakes).
- Any change to Next Exercise.
- Focus mode itself (1.3).
