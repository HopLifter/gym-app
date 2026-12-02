# Feature Spec 1.8: Set Groups and a Compact Exercise Row

**Status:** Implemented in v78 (2 December 2026)
**Roadmap:** 1.8 (was "Set-by-Set Logging", rethought on 1 December 2026)
**Mockup:** `docs/mockups/GymLog Set Groups and Compact Row - Options.html` (approved after three rounds, 2 December 2026)
**Data model change:** one optional field on an exercise, `extraGroups` (no migration)

## Goal
One exercise box can hold different sets, reps and weights, written the way
programs are written: "4 × 5 @ 90 kg, then 1 × 3 @ 105 kg". Logging every set
on its own was more than needed.

With it, the open exercise row gets smaller, so both exercises of an open
superset pair fit on the screen without scrolling.

## Decisions (user)
- Sets, Reps and Weight on one row; RPE and Rest underneath.
- No − and + buttons: tap a value and type.
- RPE and Rest: small fields with the label beside them (mockup option A).
- RPE and Rest stay **one per exercise**.
- New ⋮ menu option **Add New Set Group** (title case, plain style, no accent).
- On Today's Workout the line of the next set is underlined in the accent
  colour, in every exercise of the active exercise or pair, also when an
  exercise has only one line. No extra text ("Next: set 5" was dropped).
- Summaries list the groups **underneath one another**, never joined with
  "+". RPE goes on the last group's line. In closed rows the note goes on
  its own line under the groups, for every exercise.
- The import format does not change. Builder files still bring each group
  as its own exercise entry (roadmap follow-up "Export set groups as one
  exercise", Epic 2.1).

## Data model
An exercise keeps its main line in `sets`, `reps` and `weight`, as today.
Extra lines are in an optional array:

```
extraGroups: [ { sets, reps, weight }, ... ]
```

- Absent or empty = no extra groups. Old workouts, History and backups load
  unchanged; an exercise without set groups is saved exactly as before.
- Each value follows the main-line rules: `sets` and `reps` whole numbers or
  `""`, `weight` a number (decimal allowed) or `""`.
- Anything that is not an object in the array is ignored when read.
- Copies (Repeat Workout, the picker's last values, the History edit draft)
  copy the array, never share it.

**Groups of an exercise** = the main line, then `extraGroups` in order.
**Set count** = the sum of each group's sets; a group with no Sets value
counts as 1 set (as an exercise does today).

## Open row (compact)
| Part | Before (v77) | Now |
|---|---|---|
| Header | 56 px | 48 px (⋮ and history buttons keep 44 px) |
| Sets · Reps · Weight | Reps and Weight with − and +; Sets in the second row | one row, three 40 px fields, labels above |
| Extra groups | – | one 40 px row each, no labels, same columns, ✕ at the right |
| RPE · Rest | 48 px fields with labels above | one row: label, then a narrow 32 px field |
| Notes | 2 lines | 1 line, grows as you type |
| Bottom space | 16 px | 12 px |

All value lines share one grid (Sets, Reps, Weight, ✕ column), so the
numbers line up. The main line has no ✕.

## Add New Set Group
- In the exercise ⋮ menu, after Change Exercise. Only where the row can be
  edited (not in the read-only Past Workout view).
- Adds a line under the last one: **1 set**, the reps and weight of the line
  above. Focus goes to its Weight field.
- The set count goes up by 1. On Today's Workout the set bar updates.

## Remove a group (✕)
- Removes that line at once, no dialog.
- Message bar: "Set group removed" with Undo (puts it back in the same
  place, while the same workout is shown).
- If sets of the removed group were already counted on Today's Workout, the
  count is capped at the new total (as when Sets is lowered today).

## Today's Workout: where you are
A set counts as done when its "Start Set" is tapped, as the set bar counts
it now (`progress.done`).
- **Done lines:** a line whose sets are all counted shows grey values and a
  grey underline.
- **Highlight:** in the active exercise or pair, each exercise underlines
  the line of its next set (set number done + 1) in the accent colour. An
  exercise whose sets are all counted has no highlight.
- Supersets: the pair shares one set count (unchanged). Bench 4 × 5 + 1 × 3
  (5 sets) with Concentration Curls × 5 runs 5 rounds; after set 4, Bench's
  105 kg line and Curls' only line are highlighted.
- **Set bar hint:** when the next set starts a new group in any exercise of
  the active unit (and at least one set is counted), the set bar's text
  reads "Next: 3 × 105 kg · Bench" (accent colour), in place of the
  exercise name and "set 4 of 5" (the pips still show the count). The
  values come first because a 390 px phone cuts the end of the text (found
  in testing). Both exercises are listed, joined with " + ", if both
  change.
- Marks update when a value is typed (no re-render, so the keyboard stays).

## Summaries
- **Closed row and ⋮ sheet subtitle:** one line per group, e.g.
  `4 × 5 · 90 kg` / `1 × 3 · 105 kg · RPE 8`, then the note on its own line
  (also for exercises without set groups).
- **Picker** ("Now:" and the last-session line under each name): one line,
  groups separated by ", ".
- **Recent (Last 3 Sessions):** one line per group; RPE and rest on the
  last.
- **Progress screen:** one line per group; the day's heaviest weight is the
  heaviest group; "Best" marks that group's line.
- **Condensed History (Past Workout):** one table row per group, the name
  only on the first; RPE and Rest only on the last row.
- **Export Gym Log:** one row per group (Day and Lift repeated); Comments,
  Rest and RPE only on the last row.

## Other
- Picker "Add Exercise" copies the last session's set groups too.
- Repeat Workout copies the set groups (deep copy).
- The import format and the Program Builder are unchanged.

## Not in this step
- RPE or Rest per group.
- Set groups in the import file (builder follow-up).
- Planned vs. actual (1.9).
