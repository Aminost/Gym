# Satz

A small offline training app (PWA) for the gym: a weekly plan for 3–6 days, an exercise library with animated demos, set logging and a light progress dashboard. All data stays on the phone.

**Open:** https://aminost.github.io/Gym/ → share menu → *Add to Home Screen*.

## Fortschritt (v6 – analytics)

- **Period switch:** 4 weeks, 12 weeks, 6 months or everything. Every figure compares itself with the period before.
- **Training calendar:** one square per day, shaded by how many sets you did, plus your current and longest run of weeks that met the plan.
- **What stands out:** up to four findings computed from your log, such as your biggest strength gain, a muscle group below its weekly minimum, an exercise that has stalled for three sessions, how closely you kept the plan, and new records.
- **Exercise over time:** estimated 1RM (Epley), top set or volume on a date axis, with records ringed, plus a table of your last five sessions.
- **Volume and workouts** per week (per month for long periods), and **sets per muscle** as a weekly average against the minimum.
- Workout time is recorded from v6 on (first to last ticked set, or start to finish). Older sessions simply have no time and are left out of the average.

The design pass follows the Hallmark rules: sentence-case labels (no spaced-out capitals), every colour, font and spacing value through tokens on a 4px scale, one radius per level, emoji icons replaced by line icons, and charts with bars from zero and a single accent series.

## Design (v5 – "Satz Dark")
Dark, high-contrast look with a lime accent (#C6F432), Space Grotesk for headings and numbers, Inter for text. Light and system themes in Profil → Design.
- **Heute:** greeting, week strip (✓ done, today marked), today's workout card with preview and progress, *Training starten / Weiter trainieren*, this week's workouts · sets · kg moved, latest personal record.
- **Training mode:** one exercise at a time – exercise strip on top, 🎯 target, sets as large cards with −/+ steppers for kg and reps, tick → rest timer with ring (+15 s / Los), *Tauschen* and *Nächste Übung*. *Training beenden* shows a summary (sets, duration, kg moved, new records) with *Teilen*. Closing or reloading resumes where you left off.
- **Tag bearbeiten:** tap an exercise to open it: sets stepper, rest, rep chips (6–8 / 8–12 / 12–15 / Eigene) and a kg field per set with Pyramide / Drop-Satz / Gleich.
- **Plan, Übungen, Fortschritt, Profil:** day cards that expand, sets per muscle, heaviest-set bar chart per exercise, personal bests, grouped profile settings with backup.
- **Welcome screen** for first start (no account needed – data stays on the phone; restore a backup from there).
- **Existing data is kept:** same storage key (`satz:v1`) and format; v5 only adds optional fields (`theme`, `profile.name`, UI state).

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
- **Library:** ~150 core exercises with a mannequin animation that highlights the target muscle, ~480 more from RepDB and ~630 more from Free Exercise DB (pictures + instructions), about 1,260 in all. Filters for source (favourites, animated, Satz, RepDB, Free Exercise DB), muscle and equipment; search by name in German or English, muscle or equipment (umlauts optional); 60 rows at a time with *Show more*. Extra exercises can be added to any day but are never auto-picked by the plan generator.
- **Favourites:** star an exercise in its detail sheet; the *Favourites* filter lists them (stored in `state.favs`, optional, old backups still load).
- **Mannequin animation (v7):** poses blend by joint angle with two-bone IK, so arms and legs keep their length and hands follow the bar or handle; a short pause at the top and bottom of each rep, smootherstep easing, a floor shadow; play/pause and slow motion in the detail sheet (with reduced motion the figure stays still until you press play).
- **Exercise pictures & instructions:** tap an exercise → start/peak picture (crossfaded), description, main/secondary muscles, step-by-step instructions and form tips in DE/EN (from RepDB), plus the mannequin animation as a toggle.
- **Plan your weights:** *Edit day* now has a *Plan kg* field per exercise. The planned weight shows in the Plan tab and is the 📋 target until you've logged the exercise; after that, 🎯 smart progression takes over.
- **Different weight per set:** under each exercise in *Edit day* → *Gewicht pro Satz / Different weight per set*: one kg field per set, plus shortcuts **Pyramid** (+2–5 kg each set, depending on equipment), **Drop set** (−10 % each set) and **Same for all**. Each set's field in the workout is pre-filled with its planned weight; the plan, the Plan tab and shared plans show e.g. `60/54/49/45 kg`. Per-set plans progress as a whole: reach the top of the rep range on every set and 🎯 suggests every set + the increment; **Update my plan / Plan übernehmen** writes it into your plan with one tap (also works for a single Plan kg).
- **Share a plan:** Plan tab → *Share plan* (or ↗ per day) sends the week as readable text plus a link. Opening the link in Satz shows a preview and *Use this plan* imports it (exercises, sets, reps, rest, planned kg). Logged workouts are kept.
- **Share a workout:** after ticking sets, *Share today's workout* sends what you lifted (e.g. `Bench press: 60×8, 62,5×6`) plus total sets and kg moved.
- **Log:** weight and reps per set, last-time values, rest timer. Progress tab shows workouts per week and the heaviest set per exercise over time.
- **Backup:** Profil → Export / Import (JSON file), or *Sicherung wiederherstellen* on the welcome screen.

## Files
- `js/figure.js` – mannequin renderer and animation loop
- `js/motions.js` – the two poses (A ↔ B) for every movement
- `js/library.js` – exercises, sub-muscles, equipment, DE/EN names and cues
- `js/repdb.js` – RepDB loader, our-id → RepDB-id mapping, extra exercises
- `js/fedb.js` – Free Exercise DB loader: pictures for core exercises RepDB lacks, extra exercises
- `js/plans.js` – splits, goals, sets/reps, exercise-choice and blocking rules
- `js/app.js` – UI, logging, dashboard, settings
- `sw.js` – offline cache (also caches RepDB data/pictures after first view). **Bump `VERSION` on every change** so phones pick up updates.

## Credits
**Exercise data by [RepDB](https://repdb.co)** – pictures, instructions, tips and muscle data from the free tier of [RepDB/exercise-dataset](https://github.com/RepDB/exercise-dataset), used under its free-tier license (attribution required). The dataset is **not** copied into this repository (license term 3: no redistribution as a dataset); the app loads it at runtime from exercise-dataset.com and the service worker caches it on the phone.

**More exercises from [Free Exercise DB](https://github.com/yuhonas/free-exercise-db)** (yuhonas/free-exercise-db) – exercise data released into the public domain under [The Unlicense](https://github.com/yuhonas/free-exercise-db/blob/main/LICENSE). Its photos come from an older upstream project and their copyright is not fully settled (the project says so itself), so they are **not** copied into this repository: the app loads data and photos at runtime from jsDelivr (fallback raw.githubusercontent.com), the service worker caches them after first view, and the app credits the source on screen. If you publish the app commercially, check the photo rights first or switch the photos off in `js/fedb.js`.

Other libraries checked and **not** used: hasaneyldrm/exercises-dataset (GIFs are © Gym visual, no licence), MoveKit exercise database (data CC BY 4.0, but the 3D videos are paid and only watermarked previews are free), harshvishu/free-exercise-db-with-videos (video source not stated), wger (CC-BY-SA pictures; a good candidate for later, not reachable from the build environment).

Exercise coverage and muscle targets were cross-checked against [hasaneyldrm/exercises-dataset](https://github.com/hasaneyldrm/exercises-dataset) (MIT-licensed data). Its GIFs/images (© Gym visual) are **not** used; all animations here are drawn in code.
