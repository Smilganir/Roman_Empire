# Phone checks (390 px) that must pass before any go-live

Two features were lost across preview iterations because nothing re-checked them.
Run these at 390 px, touch emulation, before shipping a batch.

1. Timeline strip follows the selected year.
   The strip must scroll so the year pin sits in the middle, on first load and
   after any year change (arrows, ruler tap, event tap).
   How it broke once: the effect only listened to the arrow buttons, so every
   other path left the strip parked. Fixed by following the year itself.
   Check: pin centre within a few px of viewport centre; scroll position changes
   with the year.

2. City phone camera uses the authored compact zoom.
   A city with a curated compact camera must open at exactly that zoom.
   How it broke once: commit 5eeeba3 changed
   `compact?.zoom ?? (pilot.zoom - (narrow ? 0.6 : 0))`
   to `(compact?.zoom ?? pilot.zoom) + (narrow ? 0.6 : 0)`, adding 0.6 to every
   compact zoom and flipping the fallback.
   Check: Ostia 15.05, Carthago 14.50, Alexandria 14.60, Syracusae 14.90.

3. Map credit line does not cover the city.
   On phones the relief and source credit folds behind the Credits button; on
   desktop it stays open.

4. Labels stay inside the frame.
   No landmark or city label clipped by the viewport edge (open: Syracusae,
   Lugdunum).

5. Nothing appears before its date, and nothing is shown greyed out.
