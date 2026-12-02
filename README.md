# Satz

A small offline training app (PWA) for the gym: a weekly plan for 3–6 days, an exercise library with animated demos, set logging and a light progress dashboard. All data stays on the phone.

**Open:** https://aminost.github.io/Gym/ → share menu → *Add to Home Screen*.

## How it works
- **Setup:** female/male (sets the default goal), goal (glutes & legs, build muscle, toned & fit, strength, fat loss), level (beginner / intermediate), days per week, language (DE / EN).
- **Programs per goal:** each goal has its own splits, exercise style and set/rep scheme (strength = barbell basics 3–5 reps; build muscle = bodybuilding split; glutes & legs = glute focus; toned = dumbbells/cables + cardio finish; fat loss = full-body circuits + cardio).
- **Time window:** set a minimum and maximum workout length; the generator adds or removes exercises and sets to fit (warm-up, cool-down and routines included). Every main muscle group is covered each week.
- **Edit anything:** open a day → *Edit day*: reorder, swap, remove, add any exercise from the library, change sets/reps/rest. *Reset* restores the suggestion. Exercises hitting a muscle part already in the workout are greyed out.
- **Fixed routines:** e.g. incline treadmill walk 10 min after every workout – set in Profile, added to every (or chosen) workout.
- **Splits:** recommended-for-goal or a classic split – full body, push/pull/legs, upper/lower (3 days rotates weekly), upper/lower/upper, strength heavy/moderate/volume, bodybuilder split. Pick your own training weekdays (warning for back-to-back days).
- **Smart progression:** 🎯 shows today's target from last time (reps first, then +2.5 kg upper / +5 kg legs), plus warm-up sets for the main lifts.
- **8-week cycle:** week counter, deload suggestion in week 8 (half the sets), weekly sets per muscle vs. minimum targets, protein target from body weight.
- **Plan tab:** the whole week as a program sheet (exercise · sets · reps), like a printed workout plan.
- **Library:** ~150 exercises, each with a mannequin animation that highlights the target muscle, plus equipment filters.
- **Log:** weight and reps per set, last-time values, rest timer. Progress tab shows workouts per week and the heaviest set per exercise over time.
- **Backup:** Settings → Export / Import (JSON file).

## Files
- `js/figure.js` – mannequin renderer and animation loop
- `js/motions.js` – the two poses (A ↔ B) for every movement
- `js/library.js` – exercises, sub-muscles, equipment, DE/EN names and cues
- `js/plans.js` – splits, goals, sets/reps, exercise-choice and blocking rules
- `js/app.js` – UI, logging, dashboard, settings
- `sw.js` – offline cache. **Bump `VERSION` on every change** so phones pick up updates.

## Credits
Exercise coverage and muscle targets were cross-checked against [hasaneyldrm/exercises-dataset](https://github.com/hasaneyldrm/exercises-dataset) (MIT-licensed data). Its GIFs/images (© Gym visual) are **not** used; all animations here are drawn in code.
