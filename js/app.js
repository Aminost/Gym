/* Satz – app shell: setup, training, library, progress, settings. All data stays on this device. */
(function () {
  const { SM, GROUPS, EQUIP, LIST, BY_ID } = window.SatzLib;
  const { GOALS, SPLITS, TARGETS, splitsFor, recommendedSplit, weeklyVolume, weekdays, resolve, options, defaultRx, WARM_MIN, COOL_MIN } = window.SatzPlans;
  const MOT = window.SatzMotions;
  const FIG = window.SatzFigure;
  const RDB = window.SatzRepDB;
  const FE = window.SatzFEDB;
  const KEY = 'satz:v1';

  // ---------- text ----------
  const TX = {
    l_search: ['Name, muscle or equipment', 'Name, Muskel oder Gerät'], l_favs: ['Favourites', 'Favoriten'], l_anim: ['With animation', 'Mit Animation'],
    l_animShort: ['animated', 'animiert'], l_more: ['Show more ({n} left)', 'Mehr anzeigen ({n} weitere)'], l_none: ['Nothing matches these filters.', 'Nichts passt zu diesen Filtern.'],
    l_noFavs: ['No favourites yet. Open an exercise and tap the star.', 'Noch keine Favoriten. Öffne eine Übung und tippe auf den Stern.'],
    l_fav: ['Favourite', 'Favorit'], l_faved: ['Saved as favourite', 'Als Favorit gemerkt'], l_play: ['Play', 'Abspielen'], l_pause: ['Pause', 'Pause'], l_slow: ['Slow motion', 'Zeitlupe'],
    creditFe: ['More exercises, photos and instructions from', 'Weitere Übungen, Fotos und Anleitungen aus'],
    creditFePics: ['Its data is public domain; the photo rights are not fully settled.', 'Die Daten sind gemeinfrei; die Bildrechte sind nicht abschließend geklärt.'],
    r_4w: ['4 wk', '4 Wo.'], r_12w: ['12 wk', '12 Wo.'], r_6m: ['6 mo', '6 Mon.'], r_all: ['All', 'Alles'], rangeLbl: ['Period', 'Zeitraum'],
    vsPrev: ['vs. before', 'ggü. davor'], a_volume: ['Volume', 'Volumen'], a_avgMin: ['Avg. time', 'Ø Dauer'],
    a_cal: ['Training calendar', 'Trainingskalender'], a_since: ['since {d}', 'seit {d}'], a_less: ['less', 'weniger'], a_more: ['more', 'mehr'],
    a_calAria: ['{n} training days in the last {w} weeks', '{n} Trainingstage in den letzten {w} Wochen'],
    a_streak: ['weeks in a row with {n} workouts', 'Wochen in Folge mit {n} Trainings'], a_bestStreak: ['your longest run', 'deine längste Serie'],
    a_insights: ['What stands out', 'Was auffällt'],
    a_insGain: ['{ex}: estimated 1RM up {x} kg since {d}', '{ex}: geschätztes 1RM {x} kg höher als am {d}'],
    a_insMuscle: ['{m}: {n} sets a week on average, the minimum is {t}', '{m}: im Schnitt {n} Sätze pro Woche, Minimum ist {t}'],
    a_insStall: ['{ex}: no increase for 3 sessions. Add a rep per set, or take a lighter week.', '{ex}: seit 3 Einheiten keine Steigerung. Eine Wiederholung pro Satz mehr, oder eine leichtere Woche.'],
    a_insPlan: ['Plan kept to {p} %: {a} of {b} workouts in full weeks', 'Plan zu {p} % erfüllt: {a} von {b} Trainings in vollen Wochen'],
    a_insPr: ['{n} new personal bests in this period', '{n} neue Bestleistungen im Zeitraum'], a_insPr1: ['1 new personal best in this period', '1 neue Bestleistung im Zeitraum'],
    a_insNone: ['After a few more workouts, patterns from your log show up here.', 'Nach ein paar weiteren Trainings stehen hier Muster aus deinem Log.'],
    a_exercise: ['Exercise over time', 'Übung im Verlauf'], a_metric: ['Measure', 'Messgröße'],
    a_m_e1: ['Est. 1RM', 'Gesch. 1RM'], a_m_top: ['Top set', 'Top-Satz'], a_m_vol: ['Volume', 'Volumen'],
    a_e1Help: ['Estimated max for one rep, from your best set (Epley).', 'Geschätztes Maximum für eine Wiederholung, aus deinem besten Satz (Epley).'],
    a_axisFrom: ['The axis starts at {x}.', 'Die Achse beginnt bei {x}.'], a_dotPr: ['Rings mark personal bests.', 'Ringe markieren Bestleistungen.'],
    a_best: ['best', 'Bestwert'], a_change: ['change', 'Veränderung'], a_lastSess: ['last, {d}', 'zuletzt, {d}'], a_date: ['Date', 'Datum'],
    a_noneInRange: ['No weights logged in this period.', 'In diesem Zeitraum sind keine Gewichte eingetragen.'],
    a_volWeek: ['Volume per week', 'Volumen pro Woche'], a_volMonth: ['Volume per month', 'Volumen pro Monat'], a_avg: ['avg. {x}', 'Ø {x}'],
    a_perMonth: ['Workouts per month', 'Trainings pro Monat'], a_lineTarget: ['line = plan', 'Linie = Plan'],
    a_muscleAvg: ['Sets per muscle, weekly average', 'Sätze pro Muskel, Ø pro Woche'], a_inRange: ['{n} in this period', '{n} im Zeitraum'],
    exAdded: ['{x} added', '{x} hinzugefügt'],
    split: ['Split', 'Trainingsaufteilung'], recommended: ['recommended', 'empfohlen'],
    splitHelp: ['“Recommended for my goal” uses the program built for your goal. Or pick a classic split.', '„Empfohlen für mein Ziel“ nutzt das Programm zu deinem Ziel. Oder wähle einen klassischen Split.'],
    trainDays: ['Training days', 'Trainingstage'], pickDays: ['Pick {n} days', 'Wähle {n} Tage'],
    b2b: ['Back-to-back days – 36–48 h between workouts recovers better.', 'Tage direkt hintereinander – 36–48 Std. Pause zwischen Trainings erholt besser.'],
    bw: ['Body weight (optional)', 'Körpergewicht (optional)'], bwHelp: ['Only used for your protein target.', 'Nur für dein Protein-Ziel.'],
    target: ['Today', 'Heute'], addKg: ['+{x} kg – you hit the top of the range', '+{x} kg – obere Wdh.-Zahl geschafft'], addRep: ['+1 rep per set', '+1 Wdh. pro Satz'],
    holdW: ['same weight, reach {r} reps on every set', 'gleiches Gewicht, {r} Wdh. in jedem Satz schaffen'],
    warmupSets: ['Warm-up sets', 'Aufwärmsätze'], warmupFirst: ['1–2 light sets first', 'Erst 1–2 leichte Sätze'],
    rir: ['Stop each set 1–2 reps before failure.', 'Jeden Satz 1–2 Wdh. vor dem Muskelversagen beenden.'],
    cycle: ['Week {w} of 8', 'Woche {w} von 8'], deload: ['Deload week', 'Entlastungswoche'],
    deloadOn: ['Deload this week: half the sets, same weights. Recover, then start week 1 heavier.', 'Diese Woche entlasten: halbe Sätze, gleiche Gewichte. Erholen, dann Woche 1 stärker starten.'],
    deloadSuggest: ['Week 8 – time for an easier week?', 'Woche 8 – Zeit für eine leichtere Woche?'],
    deloadBtn: ['Deload this week', 'Diese Woche entlasten'], deloadOff: ['Train normally', 'Normal trainieren'],
    volTitle: ['Sets per muscle / week', 'Sätze pro Muskel / Woche'], volHelp: ['Line = minimum for growth (≥10 big muscles, ≥5 small).', 'Linie = Minimum für Muskelaufbau (≥10 große, ≥5 kleine Muskeln).'],
    volDone: ['Sets done this week', 'Diese Woche geschafft'],
    noteRir: ['Effort: stop 1–2 reps short of failure (for muscle: 1–3).', 'Intensität: 1–2 Wdh. vor dem Versagen aufhören (für Muskelaufbau: 1–3).'],
    noteStick: ['Stick with the plan 6–8 weeks before changing it. Deload in week 8.', 'Bleib 6–8 Wochen beim Plan, bevor du wechselst. In Woche 8 entlasten.'],
    noteRecover: ['Keep 36–48 h between workouts; avoid back-to-back days.', '36–48 Std. zwischen Trainings; keine Tage direkt hintereinander.'],
    noteCardio: ['Cardio is optional: 20–30 min easy (bike, rower, walk) on off days or after lifting.', 'Cardio ist optional: 20–30 Min locker (Rad, Rudern, Gehen) an freien Tagen oder nach dem Training.'],
    noteProtein: ['Protein: 1.6–2.2 g per kg', 'Protein: 1,6–2,2 g pro kg'], perDay: ['per day', 'pro Tag'],
    whoFor: ['Who it suits', 'Für wen'], cycleLbl: ['Cycle', 'Zyklus'],
    nav_train: ['Workout', 'Training'], nav_plan: ['Plan', 'Plan'], nav_library: ['Library', 'Übungen'], nav_progress: ['Progress', 'Fortschritt'], nav_settings: ['Profile', 'Profil'],
    plan: ['Your program', 'Dein Programm'], weekWord: ['week', 'Woche'], timePer: ['Time per workout', 'Zeit pro Training'], exercise: ['Exercise', 'Übung'], openDay: ['Open', 'Öffnen'],
    notes: ['Notes', 'Hinweise'], noteRest: ['Rest ~60–90 s; heavy compound lifts up to 2–3 min, small exercises less.', 'Pause ~60–90 s; schwere Grundübungen bis 2–3 Min, kleine Übungen weniger.'],
    noteEdit: ['Change anything: open a day → ✎ Edit day. Your changes stay until you tap ↺ Reset.', 'Alles änderbar: Tag öffnen → ✎ Tag bearbeiten. Änderungen bleiben, bis du ↺ Zurücksetzen tippst.'],
    timeWindow: ['Workout length', 'Trainingsdauer'], minLbl: ['Minimum', 'Minimum'], maxLbl: ['Maximum', 'Maximum'],
    timeHelp: ['Including warm-up, cool-down and your fixed routines. The plan adds or removes exercises and sets to fit.', 'Inklusive Aufwärmen, Abwärmen und festen Routinen. Der Plan passt Übungen und Sätze daran an.'],
    editDay: ['Edit day', 'Tag bearbeiten'], editDone: ['Done', 'Fertig'], editedTag: ['edited', 'angepasst'], resetDone: ['Back to the suggested day', 'Vorschlag wiederhergestellt'],
    editHint: ['Tap an exercise to change sets, reps, rest and kg per set. ↑ ↓ reorder, ⇄ swap, ✕ remove. Time updates live.', 'Tippe auf eine Übung, um Sätze, Wdh., Pause und kg pro Satz zu ändern. ↑ ↓ sortieren, ⇄ tauschen, ✕ entfernen. Die Zeit passt sich an.'],
    addExercise: ['Add exercise', 'Übung hinzufügen'], remove: ['Remove', 'Entfernen'], moveUp: ['Move up', 'Nach oben'], moveDown: ['Move down', 'Nach unten'],
    routine: ['Routine', 'Routine'], finisher: ['Finisher', 'Finisher'], routines: ['Fixed routines', 'Feste Routinen'],
    routinesHelp: ['Added to every workout (or chosen days) and counted in the time. Example: incline walk after training.', 'Werden jedem Training (oder gewählten Tagen) hinzugefügt und in die Zeit eingerechnet. Beispiel: Gehen mit Steigung nach dem Training.'],
    noRoutines: ['No fixed routines yet.', 'Noch keine festen Routinen.'], routineOther: ['Other exercise as routine', 'Andere Übung als Routine'], routinePick: ['Choose a routine exercise', 'Übung für Routine wählen'],
    atStart: ['At the start', 'Am Anfang'], atEnd: ['At the end', 'Am Ende'], everyWorkout: ['Every workout', 'Jedes Training'], when: ['When', 'Wann'], which: ['Which workouts', 'Welche Trainings'],
    train: ['Training', 'Training'], library: ['Library', 'Bibliothek'], progress: ['Progress', 'Fortschritt'], settings: ['Settings', 'Einstellungen'],
    setupTitle: ['Your training', 'Dein Training'],
    setupLead: ['Five questions and your week is ready. You can change everything later.', 'Fünf Fragen und deine Woche steht. Alles lässt sich später ändern.'],
    sex: ['Training for', 'Training für'], female: ['Female', 'Frau'], male: ['Male', 'Mann'],
    sexHelp: ['Only sets the default goal.', 'Legt nur das Standardziel fest.'],
    goal: ['Goal', 'Ziel'], level: ['Experience', 'Erfahrung'],
    beg: ['Beginner', 'Einsteiger'], int: ['Intermediate', 'Fortgeschritten'],
    levelHelp: ['Beginner: easier-to-learn exercises, fewer sets. Intermediate: barbell lifts, more sets.', 'Einsteiger: leicht erlernbare Übungen, weniger Sätze. Fortgeschritten: Langhantelübungen, mehr Sätze.'],
    days: ['Days per week', 'Tage pro Woche'], lang: ['Language', 'Sprache'],
    start: ['Build my week', 'Woche erstellen'], save: ['Save', 'Speichern'],
    rest: ['Rest', 'Pause'], restDay: ['Rest', 'Ruhe'], done: ['Done', 'Fertig'], next: ['Next', 'Als Nächstes'],
    day: ['Day', 'Tag'], of: ['of', 'von'], min: ['min', 'Min'], exercises: ['exercises', 'Übungen'], sets: ['sets', 'Sätze'],
    warmup: ['Warm-up', 'Aufwärmen'], cooldown: ['Cool-down', 'Abwärmen'], main: ['Workout', 'Training'],
    resetDay: ['Reset', 'Zurücksetzen'],
    swap: ['Swap', 'Tauschen'], howto: ['How to', 'Ausführung'],
    last: ['Last time', 'Letztes Mal'], noLast: ['First time – pick a weight with 2 reps left in the tank.', 'Erstes Mal – wähle ein Gewicht, bei dem noch 2 Wdh. gehen würden.'],
    perSide: ['/ side', '/ Seite'], pause: ['rest', 'Pause'],
    swapTitle: ['Swap exercise', 'Übung tauschen'], current: ['Current', 'Aktuell'],
    blockedBy: ['Same muscle part as', 'Gleicher Muskelteil wie'], usedOn: ['also on', 'auch am'],
    all: ['All', 'Alle'], search: ['Search exercises', 'Übungen suchen'],
    targets: ['Targets', 'Trainiert'], equipment: ['Equipment', 'Gerät'],
    thisWeek: ['this week', 'diese Woche'], workouts: ['workouts', 'Trainings'], last4: ['last 4 weeks', 'letzte 4 Wochen'], volume: ['kg moved this week', 'kg diese Woche bewegt'],
    perWeek: ['Workouts per week', 'Trainings pro Woche'], exProgress: ['Exercise progress', 'Übungsfortschritt'],
    topSet: ['heaviest set per session', 'schwerster Satz pro Einheit'], bests: ['Personal bests', 'Bestleistungen'],
    noData: ['Log a few sets and your progress shows up here.', 'Trag ein paar Sätze ein, dann siehst du hier deinen Fortschritt.'],
    profile: ['Profile', 'Profil'], backup: ['Backup', 'Sicherung'],
    exportBtn: ['Export backup', 'Sicherung exportieren'], importBtn: ['Import backup', 'Sicherung importieren'],
    backupHelp: ['Your data lives only on this phone. Export a backup before switching phones.', 'Deine Daten sind nur auf diesem Handy. Exportiere eine Sicherung, bevor du das Handy wechselst.'],
    imported: ['Backup imported', 'Sicherung importiert'], importFail: ['That file is not a Satz backup.', 'Diese Datei ist keine Satz-Sicherung.'],
    resetAll: ['Delete all data', 'Alle Daten löschen'], resetSure: ['Tap again to delete everything', 'Nochmal tippen, um alles zu löschen'],
    saved: ['Saved', 'Gespeichert'], install: ['Install: open the share menu and choose “Add to Home Screen”.', 'Installieren: Teilen-Menü öffnen und „Zum Home-Bildschirm“ wählen.'],
    restDone: ['Rest over – next set', 'Pause vorbei – nächster Satz'], nextSet: ['Next: set', 'Als Nächstes: Satz'], nextEx: ['Next:', 'Als Nächstes:'],
    blockNote: ['All exercises are open. Greyed-out ones hit a muscle part already in this workout.', 'Alle Übungen stehen offen. Ausgegraute treffen einen Muskelteil, der heute schon drin ist.'],
    progression: ['How to progress', 'So steigerst du dich'],
    prog1: ['Add reps first. Top of the rep range on every set → add weight (≈ +2.5 kg upper body, +5 kg legs) and start again at the bottom. The target line does this for you.', 'Erst Wdh. steigern. Obere Wdh.-Zahl in allen Sätzen → mehr Gewicht (≈ +2,5 kg Oberkörper, +5 kg Beine) und wieder unten anfangen. Die Ziel-Zeile rechnet das für dich.'],
    prog2: ['Every 8th week: deload – half the sets, same weights.', 'Jede 8. Woche: Entlastung – halbe Sätze, gleiche Gewichte.'],
    planKg: ['Plan kg', 'Plan-kg'], perSet: ['Different weight per set', 'Gewicht pro Satz'], setN: ['Set', 'Satz'],
    pyramid: ['Pyramid', 'Pyramide'], dropSet: ['Drop set', 'Drop-Satz'], sameKg: ['Same for all', 'Alle gleich'],
    needKg: ['Enter a weight for set 1 first', 'Erst ein Gewicht für Satz 1 eintragen'], repsLong: ['Reps', 'Wiederholungen'],
    perSetHelp: ['Pyramid: +{x} kg each set. Drop set: −10 % each set. Empty fields use Plan kg.', 'Pyramide: +{x} kg pro Satz. Drop-Satz: −10 % pro Satz. Leere Felder nutzen Plan-kg.'],
    addKgAll: ['+{x} kg on every set – you hit the top of the range', '+{x} kg auf jeden Satz – obere Wdh.-Zahl geschafft'],
    applyPlan: ['Update my plan', 'Plan übernehmen'], planUpdated: ['Plan updated', 'Plan aktualisiert'],
    perSetWhy: ['planned per set – placeholders show each set', 'pro Satz geplant – die Felder zeigen jeden Satz'], planned: ['Planned', 'Geplant'], planKgHelp: ['Optional: your planned weight. Used as the target until you have logged this exercise.', 'Optional: dein geplantes Gewicht. Gilt als Ziel, bis du die Übung einmal eingetragen hast.'],
    share: ['Share', 'Teilen'], shareWorkout: ['Share today’s workout', 'Heutiges Training teilen'], moved: ['moved', 'bewegt'], sharePlan: ['Share plan', 'Plan teilen'], shareDay: ['Share this day', 'Diesen Tag teilen'], editInPlan: ['Edit', 'Bearbeiten'],
    copied: ['Copied – paste it into any chat', 'Kopiert – in einen Chat einfügen'], copyHere: ['Copy this text and link:', 'Diesen Text und Link kopieren:'],
    myPlan: ['My training plan', 'Mein Trainingsplan'], sharedPlan: ['Shared training plan', 'Geteilter Trainingsplan'],
    sharedLead: ['Someone shared this plan with you. Use it as your week? Your logged workouts stay.', 'Jemand hat diesen Plan mit dir geteilt. Als deine Woche übernehmen? Deine eingetragenen Trainings bleiben.'],
    usePlan: ['Use this plan', 'Plan übernehmen'], cancel: ['Cancel', 'Abbrechen'], planImported: ['Plan imported – change anything with ✎ Edit day', 'Plan übernommen – mit ✎ Tag bearbeiten alles änderbar'],
    badLink: ['This share link is broken.', 'Dieser Link ist fehlerhaft.'], shareHelp: ['Sends the whole week (exercises, sets, reps, rest and planned kg) as text plus a link. Opening the link in Satz imports the plan.', 'Schickt die ganze Woche (Übungen, Sätze, Wdh., Pause und geplante kg) als Text plus Link. Wer den Link in Satz öffnet, kann den Plan übernehmen.'],
    instructions: ['Step by step', 'Schritt für Schritt'], tips: ['Form tips', 'Technik-Tipps'], quick: ['Quick cues', 'Kurz-Hinweise'],
    primary: ['Main muscles', 'Hauptmuskeln'], secondary: ['Also works', 'Auch beteiligt'],
    photo: ['Picture', 'Bild'], anim: ['Muscle animation', 'Muskel-Animation'], rdbOffline: ['Exercise pictures need internet once – they load next time you are online.', 'Übungsbilder brauchen einmal Internet – sie laden, sobald du online bist.'],
    loadingData: ['Loading exercise pictures…', 'Lade Übungsbilder…'],
    credit: ['Exercise pictures & instructions by', 'Übungsbilder & Anleitungen von'], moreEx: ['RepDB exercises', 'RepDB-Übungen'],
    kg: ['kg', 'kg'], reps: ['reps', 'Wdh.'], minutes: ['min', 'Min'], plus15: ['+15 s', '+15 s'],
    finishHint: ['Tick a set when it’s done – the rest timer starts. Stop each set 1–2 reps before failure.', 'Hake einen Satz ab, wenn er fertig ist – der Pausentimer startet. Jeden Satz 1–2 Wdh. vor dem Versagen beenden.'],
    // v5 design
    nav_today: ['Today', 'Heute'], today: ['Today', 'Heute'],
    helloLower: ['Ready for leg day?', 'Bereit für den Beintag?'], helloUpper: ['Ready for upper body?', 'Bereit für Oberkörper?'],
    helloDone: ['Strong – workout done!', 'Stark – Training erledigt!'], helloRest: ['Rest day – recover well.', 'Ruhetag – gut erholen.'],
    startWorkout: ['Start workout', 'Training starten'], continueWorkout: ['Continue workout', 'Weiter trainieren'], viewWorkout: ['View workout', 'Training ansehen'],
    moreEx: ['+ {n} more exercises, {s} sets', '+ {n} weitere Übungen, {s} Sätze'], setsDone: ['{a} of {b} sets done', '{a} von {b} Sätzen geschafft'],
    setsWord: ['Sets', 'Sätze'], trainingsWord: ['Workouts', 'Trainings'], movedWord: ['moved', 'bewegt'],
    newPr: ['New record: {x}', 'Neuer Rekord: {x}'], noPrYet: ['Records show up here', 'Hier erscheinen deine Rekorde'], noPrHelp: ['Log sets – every new heaviest set counts.', 'Trag Sätze ein – jeder neue schwerste Satz zählt.'],
    exNofM: ['Exercise {a} of {b}', 'Übung {a} von {b}'], seeHow: ['See how it’s done', 'Ausführung ansehen'],
    nextExercise: ['Next exercise', 'Nächste Übung'], finishWorkout: ['Finish workout', 'Training beenden'], closeWorkout: ['Close workout', 'Training schließen'],
    doneLbl: ['Done', 'Erledigt'], currentSet: ['Current set', 'Aktueller Satz'], lastTimeShort: ['last time', 'letztes Mal'],
    restThen: ['Rest · then {x}', 'Pause · dann {x}'], setX: ['set {n}', 'Satz {n}'], go: ['Go', 'Los'],
    summary: ['Workout summary', 'Zusammenfassung'], durationLbl: ['Duration', 'Dauer'], greatJob: ['Great work!', 'Starke Leistung!'], notAll: ['{n} sets still open – you can come back any time today.', 'Noch {n} Sätze offen – du kannst heute jederzeit weitermachen.'],
    back: ['Back', 'Zurück'], fits: ['fits {a}–{b}', 'passt in {a}–{b}'], notFits: ['outside {a}–{b}', 'außerhalb {a}–{b}'],
    custom: ['Custom', 'Eigene'], kgPerSet: ['Weight per set (kg)', 'Gewicht pro Satz (kg)'], same: ['Same', 'Gleich'], addEx: ['Exercise', 'Übung'],
    editPerSetHelp: ['Type each set’s weight, or fill them: Pyramid +{x} kg per set, Drop set −10 % per set, Same = all like set 1.', 'Gewicht je Satz eintragen oder füllen: Pyramide +{x} kg pro Satz, Drop-Satz −10 % pro Satz, Gleich = alle wie Satz 1.'],
    yourPlan: ['Your plan', 'Dein Plan'], weekN: ['Week {w} of 8', 'Woche {w} von 8'], perWeekShort: ['{n}× a week', '{n}× pro Woche'],
    setsPerMuscle: ['Sets per muscle', 'Sätze pro Muskel'], lineMin: ['Line = minimum', 'Linie = Minimum'], details: ['Details', 'Details'],
    last8: ['last 8 weeks', 'letzte 8 Wochen'], heaviest: ['Heaviest set', 'Schwerster Satz'], last8s: ['last {n} sessions', 'letzte {n} Einheiten'],
    trainingSect: ['Training', 'Training'], appSect: ['App', 'App'], dataSect: ['Your data', 'Deine Daten'], adjust: ['Adjust training', 'Training anpassen'],
    theme: ['Look', 'Design'], dark: ['Dark', 'Dunkel'], light: ['Light', 'Hell'], system: ['System', 'System'],
    name: ['Your name (optional)', 'Dein Name (optional)'], nameHelp: ['Only shown in the app.', 'Wird nur in der App angezeigt.'], athlete: ['Athlete', 'Sportler:in'],
    welcomeTitle: ['Your training.\nSet by set.', 'Dein Training.\nSatz für Satz.'],
    welcomeLead: ['Build a plan, plan your weights, see your progress – and share your plan with friends.', 'Plan erstellen, Gewichte planen, Fortschritt sehen – und deinen Plan mit Freunden teilen.'],
    letsGo: ['Let’s go', 'Los geht’s'], restore: ['Restore backup', 'Sicherung wiederherstellen'],
    welcomeNote: ['No account needed – your data stays on this phone.', 'Kein Konto nötig – deine Daten bleiben auf diesem Handy.'],
    benchEx: ['Bench press, 8 weeks', 'Bankdrücken, 8 Wochen'], exportedOk: ['Backup saved', 'Sicherung gespeichert']
  };
  const WD = { en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], de: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'] };
  const WARM = {
    lower: [['Bike or incline walk', 'Rad oder Gehen mit Steigung', '5 min'], ['Bodyweight squats', 'Kniebeugen ohne Gewicht', '10'], ['Glute bridges', 'Glute Bridges', '10'], ['Leg swings', 'Beinschwingen', '8 / side'], ['Light set of the first exercise', 'Leichter Satz der ersten Übung', '1 × 8']],
    upper: [['Rower or cross trainer', 'Rudergerät oder Crosstrainer', '5 min'], ['Arm circles, both ways', 'Armkreisen, beide Richtungen', '10'], ['Band pull-aparts', 'Band Pull-Aparts', '12'], ['Push-ups on a bench', 'Liegestütze an der Bank', '8'], ['Light set of the first exercise', 'Leichter Satz der ersten Übung', '1 × 8']]
  };
  const COOL = {
    lower: [['Hip flexor stretch', 'Hüftbeuger-Dehnung', '30 s / side'], ['Figure-4 glute stretch', 'Gesäßdehnung (Figur 4)', '30 s / side'], ['Hamstring stretch', 'Beinbeuger-Dehnung', '30 s / side'], ["Child's pose", 'Kindhaltung', '45 s']],
    upper: [['Chest stretch in a doorway', 'Brustdehnung im Türrahmen', '30 s / side'], ['Lat stretch on a bench', 'Latissimus-Dehnung an der Bank', '30 s'], ['Cross-body shoulder stretch', 'Schulterdehnung quer', '30 s / side'], ["Child's pose", 'Kindhaltung', '45 s']]
  };

  // ---------- state ----------
  let state = { profile: null, edits: {}, routines: [], log: {}, ui: { tab: 'train', day: null } };
  try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') state = Object.assign(state, s); } catch (e) { }
  state.ui = Object.assign({ tab: 'train', day: null }, state.ui || {});
  state.edits = state.edits || {}; state.routines = state.routines || []; state.deload = state.deload || {}; delete state.choices;
  state.exCache = state.exCache || {};
  state.favs = Array.isArray(state.favs) ? state.favs.filter(x => typeof x === 'string') : [];
  for (const id in state.exCache) { const ex = state.exCache[id]; if (!BY_ID[id] && ex && ex.id === id && SM[ex.sm]) { BY_ID[id] = ex; LIST.push(ex); } }
  // remember RepDB-only exercises that the plan or routines use, so they survive offline starts
  function cacheExtras() {
    const ids = new Set();
    for (const k in state.edits) for (const d in state.edits[k]) (state.edits[k][d] || []).forEach(it => it && ids.add(it.id));
    (state.routines || []).forEach(r => ids.add(r.id));
    const keep = {};
    ids.forEach(id => { if (typeof id === 'string' && (id.startsWith('r:') || id.startsWith('f:'))) { const ex = BY_ID[id] || state.exCache[id]; if (ex) keep[id] = ex; } });
    state.exCache = keep;
  }
  function save() { cacheExtras(); try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { } }
  function applyTheme() {
    const th = ['dark', 'light', 'auto'].includes(state.theme) ? state.theme : 'dark';
    document.documentElement.dataset.theme = th;
    const light = th === 'light' || (th === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches);
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', light ? '#F4F5F7' : '#0E0F12');
  }
  applyTheme();
  try { matchMedia('(prefers-color-scheme: light)').addEventListener('change', applyTheme); } catch (e) { }

  const lang = () => (state.profile && state.profile.lang) || state.tmpLang || ((navigator.language || 'de').slice(0, 2) === 'de' ? 'de' : 'en');
  const t = k => (TX[k] ? TX[k][lang() === 'de' ? 1 : 0] : k);
  const L = o => (o ? (o[lang()] || o.en) : '');
  const nameOf = ex => (lang() === 'de' ? ex.de : ex.en);
  const amt = s => (lang() === 'de' ? s.replace('/ side', '/ Seite') : s);
  const planKey = () => { const p = state.profile; const sp = p.split && p.split !== 'auto' && SPLITS[p.split] && SPLITS[p.split].days.includes(+p.days) ? p.split : ''; return `${p.days}-${p.goal}-${p.level}` + (sp ? '-' + sp + (SPLITS[sp].rotates && SPLITS[sp].rotates(+p.days) ? '-' + parity() : '') : ''); };
  // program cycle: week 1–8 since program start, week 8 = deload
  function weekNo() { const st = state.programStart || thisMonday(); return Math.max(1, Math.floor((new Date(thisMonday() + 'T12:00:00') - new Date(mondayOf(st) + 'T12:00:00')) / 6048e5) + 1); }
  const cycleWeek = () => ((weekNo() - 1) % 8) + 1;
  const parity = () => (weekNo() % 2 ? 'A' : 'B');
  function deloadNow() { const v = (state.deload || {})[thisMonday()]; return v == null ? false : v; }

  // ---------- dates ----------
  const pad2 = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  const today = () => iso(new Date());
  function mondayOf(dstr) { const d = new Date(dstr + 'T12:00:00'); const wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd); return iso(d); }
  const thisMonday = () => mondayOf(today());

  // ---------- DOM helper ----------
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (k.startsWith('aria-') && typeof v === 'boolean') { e.setAttribute(k, String(v)); continue; }
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (k === 'html') e.innerHTML = v;
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c));
    return e;
  }
  // exercise photo (RepDB, else Free Exercise DB): start and end pose crossfaded
  function photo(ex, big) {
    let src = RDB.images(RDB.recFor(ex));
    if (!src.length) src = FE.images(FE.recFor(ex));
    const box = h('span', { class: 'ph' + (big ? ' big' : '') + (src.length > 1 ? ' two' : '') });
    if (!src.length) { box.classList.add('empty'); box.append(ic(I.lib)); return box; }
    src.slice(0, 2).forEach((u, i) => box.append(h('img', { src: u, alt: i ? '' : nameOf(ex), loading: 'lazy', decoding: 'async', draggable: 'false' })));
    return box;
  }
  function figure(ex) {
    if (!ex.m || !MOT[ex.m]) return photo(ex);
    const f = FIG.createFigure(ex, MOT[ex.m]);
    FIG.mount(f);
    f.svg._fig = f;
    return f.svg;
  }
  const app = document.getElementById('app');

  // ---------- library helpers: source, search, favourites ----------
  const srcOf = ex => (ex.src === 'fedb' || (ex.id || '').startsWith('f:') ? 'fedb' : ex.extra ? 'repdb' : 'satz');
  const SRC_NAME = { satz: 'Satz', repdb: 'RepDB', fedb: 'Free Exercise DB' };
  // "Gesäß" is found as gesäß, gesass or gesaess
  const fold = x => String(x || '').toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const foldAe = x => fold(String(x || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue'));
  const HAY = new WeakMap();
  const both = o => (o ? `${o.en} ${o.de}` : '');
  function hay(ex) {
    let v = HAY.get(ex);
    if (!v) { const sm = SM[ex.sm] || {}; const raw = [ex.en, ex.de, both(sm), both(GROUPS[sm.g]), both(EQUIP[ex.cat]), SRC_NAME[srcOf(ex)]].join(' '); v = fold(raw) + ' ' + foldAe(raw); HAY.set(ex, v); }
    return v;
  }
  // every word must appear somewhere: name (EN/DE), muscle, group, equipment or source
  const matches = (ex, q) => { const ws = fold(q).split(/\s+/).filter(Boolean); if (!ws.length) return true; const v = hay(ex); return ws.every(w => v.includes(w)); };
  const isFav = id => state.favs.includes(id);
  function toggleFav(id) { const i = state.favs.indexOf(id); if (i >= 0) state.favs.splice(i, 1); else state.favs.push(id); save(); }

  // ---------- log helpers ----------
  const sessKey = (date, day) => `${date}#${day}`;
  function sessionsFor(day) { return Object.keys(state.log).filter(k => k.endsWith('#' + day)); }
  function isDoneSet(s) { return s && s.done; }
  function sessionHasWork(sess) { return Object.values(sess.sets || {}).some(arr => arr.some(isDoneSet)); }
  function lastFor(exId, exceptKey) {
    const keys = Object.keys(state.log).filter(k => k !== exceptKey && state.log[k].sets && state.log[k].sets[exId] && state.log[k].sets[exId].some(isDoneSet)).sort().reverse();
    return keys.length ? state.log[keys[0]].sets[exId].filter(isDoneSet) : null;
  }
  function doneDaysThisWeek() {
    const mon = thisMonday(), done = new Set();
    for (const k in state.log) { const [d, day] = k.split('#'); if (mondayOf(d) === mon && sessionHasWork(state.log[k])) done.add(+day); }
    return done;
  }

  // ---------- render root ----------
  // mode: 'tabs' (bottom nav), 'full' (own bottom bar: workout, edit day), 'bare' (welcome, setup)
  function setMode(m) {
    document.body.classList.toggle('mode-full', m === 'full');
    document.body.classList.toggle('mode-bare', m === 'bare');
    renderNav(m === 'tabs');
    if (m !== 'full') { const b = document.getElementById('bar'); if (b) b.remove(); }
  }
  function render(keepScroll) {
    const y = window.scrollY;
    FIG.sweep();
    app.innerHTML = '';
    document.documentElement.lang = lang();
    if (!state.profile) {
      if (state.ui.setup) { app.append(renderSetup(false)); setMode('bare'); }
      else { app.append(renderWelcome()); setMode('bare'); }
      return;
    }
    const tab = state.ui.tab;
    if (tab === 'train' && state.ui.wo) { app.append(renderWorkout()); setMode('full'); }
    else if (tab === 'train' && state.ui.editing) { app.append(renderEdit()); setMode('full'); }
    else {
      const view = tab === 'plan' ? renderPlan() : tab === 'library' ? renderLibrary() : tab === 'progress' ? renderProgress() : tab === 'settings' ? renderSettings() : renderHome();
      app.append(view);
      setMode('tabs');
    }
    if (keepScroll) window.scrollTo(0, y);
    requestAnimationFrame(FIG.sweep);
  }
  // fixed bottom action bar for full-screen modes
  function bottomBar(...btns) {
    let bar = document.getElementById('bar');
    if (bar) bar.remove();
    bar = h('div', { class: 'bar-fixed', id: 'bar' }, h('div', { class: 'in' + (btns.filter(Boolean).length === 1 ? ' one' : '') }, btns));
    if (btns.filter(Boolean).length === 1) bar.firstChild.style.gridTemplateColumns = 'minmax(0,1fr)';
    document.body.append(bar);
  }
  const ic = (d, cls) => h('span', { 'aria-hidden': 'true', style: 'display:contents', html: `<svg class="${cls || ''}" viewBox="0 0 24 24">${d}</svg>` });
  const I = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    plan: '<path d="M4 5h16v15H4zM4 9h16M9 3v4M15 3v4"/>',
    lib: '<path d="M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12"/>',
    prog: '<path d="M4 19h16M7 16v-5M12 16V7M17 16v-8"/>',
    prof: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0"/>',
    share: '<path d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    swap: '<path d="M7 7h12l-3-3M17 17H5l3 3"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    back: '<path d="m15 6-6 6 6 6"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    up: '<path d="m6 15 6-6 6 6"/>', down: '<path d="m6 9 6 6 6-6"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    trend: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
    reset: '<path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    flat: '<path d="M4 12h14M14 8l4 4-4 4"/>',
    star: '<path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.6L12 16.5l-5.1 2.7 1-5.6-4.1-4 5.7-.8z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>'
  };
  const chev = () => h('span', { 'aria-hidden': 'true', style: 'display:contents', html: `<svg class="chev" viewBox="0 0 24 24">${I.chev}</svg>` });
  function renderNav(show) {
    let nav = document.getElementById('nav');
    if (!show) { if (nav) nav.hidden = true; return; }
    if (!nav) { nav = h('nav', { id: 'nav', class: 'nav', 'aria-label': 'Main' }); document.body.append(nav); }
    nav.hidden = false;
    nav.innerHTML = '';
    const inner = h('div', { class: 'in' });
    const icons = { train: I.home, plan: I.plan, library: I.lib, progress: I.prog, settings: I.prof };
    for (const k of ['train', 'plan', 'library', 'progress', 'settings']) {
      inner.append(h('button', { type: 'button', id: 'nav-' + k, 'aria-current': state.ui.tab === k ? 'page' : null,
        onclick: () => { state.ui.tab = k; state.ui.editing = false; save(); render(); window.scrollTo(0, 0); } },
        h('span', { html: `<svg viewBox="0 0 24 24">${icons[k]}</svg>` }), k === 'train' ? t('nav_today') : t('nav_' + k)));
    }
    nav.append(inner);
  }

  // ---------- welcome (first start, no profile yet) ----------
  function renderWelcome() {
    const root = h('div', { class: 'wrap welcome', id: 'welcome' });
    root.append(h('div', { class: 'wtop' }, segment('wlang', [['de', 'DE'], ['en', 'EN']], lang(), v => { state.tmpLang = v; render(); })));
    root.append(h('div', { class: 'wart', 'aria-hidden': 'true' }, h('span', { class: 'k' }, t('benchEx')), h('span', { class: 'v' }, '+12,5 kg'),
      h('div', { class: 'wbars' }, [34, 40, 44, 52, 50, 62, 74, 96].map(v => h('i', { style: `height:${v}%` })))));
    const [l1, l2] = t('welcomeTitle').split('\n');
    root.append(h('div', null, h('div', { class: 'brand' }, 'Satz', h('i', null, '.')), h('h1', { style: 'margin-top:10px' }, l1, h('br'), l2), h('p', { class: 'lead' }, t('welcomeLead'))));
    root.append(h('div', { class: 'wbtns' },
      h('button', { type: 'button', class: 'btn big', id: 'start-setup', onclick: () => { state.ui.setup = true; render(); window.scrollTo(0, 0); } }, t('letsGo'), ic(I.chev)),
      h('button', { type: 'button', class: 'btn ghost', id: 'restore', onclick: () => importFile() }, t('restore')),
      h('p', { class: 'wnote' }, t('welcomeNote'))));
    return root;
  }

  // ---------- setup / profile form ----------
  function segment(id, options, value, onPick) {
    const wrap = h('div', { class: 'seg', role: 'group', id });
    for (const [v, label] of options) {
      wrap.append(h('button', { type: 'button', id: id + '-' + v, 'aria-pressed': String(v) === String(value), onclick: () => onPick(v) }, label));
    }
    return wrap;
  }
  function renderSetup(isEdit) {
    const draft = Object.assign({ sex: 'f', goal: 'glutes', level: 'beg', days: 4, tmin: 45, tmax: 60, split: 'auto', lang: lang() }, state.profile || {});
    if (!Array.isArray(draft.wdays) || draft.wdays.length !== +draft.days) draft.wdays = weekdays(draft).slice();
    const root = h('div', { class: 'wrap' });
    const draw = () => {
      root.innerHTML = '';
      if (!isEdit) root.append(h('div', { class: 'top' }, h('button', { type: 'button', class: 'iconbtn', id: 'setup-back', 'aria-label': tl('back'), onclick: () => { state.ui.setup = false; render(); } }, ic(I.back)), h('div', { class: 'brand' }, 'Satz', h('i', null, '.'))),
        h('div', { class: 'setup-hero' }, h('h1', null, tl('setupTitle')), h('p', null, tl('setupLead'))));
      const form = h('div', { class: 'form' });
      const nmIn = h('input', { class: 'search', id: 'pname', autocomplete: 'given-name', maxlength: 30, value: draft.name || '' });
      nmIn.addEventListener('input', () => { draft.name = nmIn.value.trim().slice(0, 30); });
      form.append(h('div', { class: 'q' }, h('span', { class: 'ql' }, tl('name')), nmIn, h('span', { class: 'help' }, tl('nameHelp'))));
      form.append(h('div', { class: 'q' }, h('span', { class: 'ql' }, tl('lang')),
        segment('lang', [['de', 'Deutsch'], ['en', 'English']], draft.lang, v => { draft.lang = v; draw(); })));
      form.append(h('div', { class: 'q' }, h('span', { class: 'ql' }, tl('sex')),
        segment('sex', [['f', tl('female')], ['m', tl('male')]], draft.sex, v => { draft.sex = v; if (!isEdit || !draft.goalTouched) draft.goal = v === 'f' ? 'glutes' : 'build'; draw(); }),
        h('span', { class: 'help' }, tl('sexHelp'))));
      const gl = h('div', { class: 'goal-list', id: 'goal' });
      for (const k of Object.keys(GOALS)) {
        const g = GOALS[k];
        gl.append(h('button', { type: 'button', class: 'goal', id: 'goal-' + k, 'aria-pressed': draft.goal === k, onclick: () => { draft.goal = k; draft.goalTouched = true; draw(); } },
          h('b', null, draft.lang === 'de' ? g.de : g.en), h('span', null, draft.lang === 'de' ? g.dde : g.den)));
      }
      form.append(h('div', { class: 'q' }, h('span', { class: 'ql' }, tl('goal')), gl));
      form.append(h('div', { class: 'q' }, h('span', { class: 'ql' }, tl('level')),
        segment('level', [['beg', tl('beg')], ['int', tl('int')]], draft.level, v => { draft.level = v; draw(); }), h('span', { class: 'help' }, tl('levelHelp'))));
      form.append(h('div', { class: 'q' }, h('span', { class: 'ql' }, tl('days')),
        segment('days', [[3, '3'], [4, '4'], [5, '5'], [6, '6']], draft.days, v => { draft.days = +v; draft.wdays = weekdays({ days: +v }).slice(); if (!SPLITS[draft.split] || !SPLITS[draft.split].days.includes(+v)) draft.split = 'auto'; draw(); })));
      // training weekdays
      const wdBox = h('div', { class: 'seg wdays', id: 'wdays' });
      WD[draft.lang].forEach((n, i) => wdBox.append(h('button', { type: 'button', id: 'wd-' + i, 'aria-pressed': draft.wdays.includes(i), onclick: () => {
        if (draft.wdays.includes(i)) draft.wdays = draft.wdays.filter(x => x !== i); else if (draft.wdays.length < draft.days) draft.wdays = draft.wdays.concat(i).sort();
        draw(); } }, n)));
      const ws = draft.wdays.slice().sort();
      const b2b = draft.days <= 4 && ws.length === +draft.days && ws.some((d, k) => k > 0 && d - ws[k - 1] === 1);
      form.append(h('div', { class: 'q' }, h('span', { class: 'ql' }, tl('trainDays')), wdBox,
        ws.length !== +draft.days ? h('span', { class: 'help warnt' }, tl('pickDays').replace('{n}', draft.days)) : b2b ? h('span', { class: 'help warnt' }, tl('b2b')) : null));
      // split
      const rec = recommendedSplit(draft);
      const sl = h('div', { class: 'goal-list', id: 'split' });
      for (const k of splitsFor(draft.days)) {
        const sp = SPLITS[k];
        sl.append(h('button', { type: 'button', class: 'goal', id: 'split-' + k, 'aria-pressed': draft.split === k, onclick: () => { draft.split = k; draw(); } },
          h('b', null, draft.lang === 'de' ? sp.de : sp.en, k === rec ? h('span', { class: 'rec' }, tl('recommended')) : null), h('span', null, draft.lang === 'de' ? sp.dde : sp.den)));
      }
      if (splitsFor(draft.days).length > 1) form.append(h('div', { class: 'q' }, h('span', { class: 'ql' }, tl('split')), sl, h('span', { class: 'help' }, tl('splitHelp'))));
      const tsel = (id, val, on) => { const e = h('select', { class: 'sel', id, style: 'margin:0' }, TIME_OPTS.map(v => h('option', { value: v, selected: v === val }, v + ' ' + tl('min')))); e.addEventListener('change', () => on(+e.value)); return e; };
      form.append(h('div', { class: 'q' }, h('span', { class: 'ql' }, tl('timeWindow')),
        h('div', { class: 'trow' }, h('label', null, h('span', null, tl('minLbl')), tsel('tmin', draft.tmin, v => { draft.tmin = v; if (draft.tmax < v) draft.tmax = v; draw(); })),
          h('label', null, h('span', null, tl('maxLbl')), tsel('tmax', draft.tmax, v => { draft.tmax = v; if (draft.tmin > v) draft.tmin = v; draw(); }))),
        h('span', { class: 'help' }, tl('timeHelp'))));
      const bwIn = h('input', { class: 'search', id: 'bw', inputmode: 'decimal', placeholder: 'kg', value: draft.bw || '' });
      bwIn.addEventListener('change', () => { draft.bw = num(bwIn.value) || null; });
      form.append(h('div', { class: 'q' }, h('span', { class: 'ql' }, tl('bw')), bwIn, h('span', { class: 'help' }, tl('bwHelp'))));
      form.append(h('button', { type: 'button', class: 'btn accent', id: 'save-profile', onclick: () => {
        const bwv = document.getElementById('bw'); if (bwv) draft.bw = num(bwv.value) || null;
        const wd = draft.wdays.length === +draft.days ? draft.wdays.slice().sort() : weekdays({ days: draft.days }).slice();
        const p = { sex: draft.sex, goal: draft.goal, level: draft.level, days: draft.days, tmin: draft.tmin, tmax: draft.tmax, split: draft.split, wdays: wd, bw: draft.bw || null, lang: draft.lang };
        if (draft.name) p.name = draft.name;
        const changedPlan = !state.profile || state.profile.days !== p.days || state.profile.goal !== p.goal || state.profile.split !== p.split;
        if (changedPlan || !state.programStart) state.programStart = thisMonday();
        state.profile = p; if (changedPlan) state.ui.day = null; state.ui.setup = false; delete state.tmpLang;
        if (isEdit) { closeSheet(); save(); render(true); toast(t('saved')); return; }
        state.ui.tab = 'train'; save(); render(); window.scrollTo(0, 0);
      } }, isEdit ? tl('save') : tl('start')));
      root.append(form);
    };
    const tl = k => (TX[k] ? TX[k][draft.lang === 'de' ? 1 : 0] : k);
    draw();
    return root;
  }

  // ---------- training ----------
  const TIME_OPTS = [30, 45, 60, 75, 90, 120];
  function prof() { return Object.assign({ tmin: 45, tmax: 60, split: 'auto' }, state.profile); }
  function edits() { const k = planKey(); return state.edits[k] || (state.edits[k] = {}); }
  function week() { return resolve(prof(), state.edits[planKey()] || {}, state.routines, { parity: parity(), deload: deloadNow() }); }
  const coreOf = day => day.items.filter(it => !it.fixed).map(it => Object.assign({ id: it.id, sets: it.sets, reps: it.reps, rest: it.rest, main: !!it.main, finisher: !!it.finisher }, it.kg ? { kg: it.kg } : {}, it.kgs ? { kgs: it.kgs.slice() } : {}));
  // planned weight per set: per-set value if set, else the exercise's plan kg
  const planAt = (it, s) => (it.kgs && +it.kgs[s] > 0 ? +it.kgs[s] : (+it.kg || 0));
  const perSetPlan = it => { if (!it.kgs) return null; const n = +it.sets || 1; const a = []; for (let i = 0; i < n; i++) a.push(planAt(it, i)); return a.some(x => x) && a.some(x => x !== a[0]) ? a : null; };
  const kgText = it => { const a = perSetPlan(it); if (a) return a.map(x => (x ? fmtKg(x) : '–')).join('/'); const k = planAt(it, 0); return k ? fmtKg(k) : ''; };
  function setCore(dayIdx, core) {
    // exercises whose data isn't loaded yet are not shown, so carry them over instead of losing them
    const missing = (edits()[dayIdx] || []).filter(it => it && !BY_ID[it.id]);
    edits()[dayIdx] = core.concat(missing); save(); render(true);
  }
  function dayKind(day) {
    let lo = 0, up = 0;
    for (const it of day.items) { const g = SM[it.ex.sm].g; if (['glutes', 'quads', 'hams', 'adductors', 'calves'].includes(g)) lo++; else if (g !== 'core' && g !== 'cardio') up++; }
    return lo >= up ? 'lower' : 'upper';
  }
  const rxText = it => (it.ex.cardio ? `${it.reps} ${t('minutes')}` : `${it.sets} × ${it.reps}${it.ex.side ? ' ' + t('perSide') : ''}${kgText(it) ? ' @ ' + kgText(it) + ' kg' : ''}`);
  const fmtKg = x => String(x).replace('.', lang() === 'de' ? ',' : '.');

  // ---------- shared numbers ----------
  const nSets = it => (it.ex.cardio ? 1 : (+it.sets || 1));
  const liftSets = day => day.items.reduce((a, it) => a + (it.ex.cardio ? 0 : +it.sets || 0), 0);
  const doneOf = (key, it) => { const s = state.log[key]; return s && s.sets[it.id] ? s.sets[it.id].filter(isDoneSet).length : 0; };
  function dayProgress(day) {
    const key = sessKey(today(), day.i);
    let a = 0, b = 0;
    day.items.forEach(it => { const n = nSets(it); b += n; a += Math.min(n, doneOf(key, it)); });
    return { a, b };
  }
  function weekStats() {
    const mon = thisMonday(); let sets = 0, vol = 0;
    for (const k in state.log) {
      const s = state.log[k]; if (mondayOf(k.split('#')[0]) !== mon || !sessionHasWork(s)) continue;
      for (const arr of Object.values(s.sets)) for (const x of arr) if (isDoneSet(x)) { sets++; vol += (+x.kg || 0) * (+x.reps || 0); }
    }
    return { sets, vol };
  }
  const fmtVol = v => (v >= 1000 ? fmtKg((Math.round(v / 100) / 10).toFixed(1)) + ' t' : Math.round(v) + ' kg');
  const ddmm = d => d.slice(8, 10) + '.' + d.slice(5, 7) + '.';
  // personal records: every time the heaviest set of an exercise beats the previous best
  function records() {
    const keys = Object.keys(state.log).filter(k => sessionHasWork(state.log[k])).sort();
    const best = {}, events = [];
    for (const k of keys) {
      const d = k.split('#')[0];
      for (const [id, arr] of Object.entries(state.log[k].sets)) {
        const ex = BY_ID[id]; if (!ex || ex.cardio) continue;
        let top = null;
        for (const s of arr) if (isDoneSet(s) && +s.kg > 0 && (!top || +s.kg > +top.kg || (+s.kg === +top.kg && (+s.reps || 0) > (+top.reps || 0)))) top = s;
        if (!top) continue;
        const b = best[id], kg = +top.kg, reps = +top.reps || 0;
        if (!b || kg > b.kg || (kg === b.kg && reps > b.reps)) { const ev = { id, d, kg, reps, first: !b }; best[id] = ev; events.push(ev); }
      }
    }
    return { best, events };
  }
  const initial = () => { const n = state.profile && state.profile.name; return n ? n.trim().charAt(0).toUpperCase() : h('span', { style: 'display:contents', html: `<svg viewBox="0 0 24 24">${I.prof}</svg>` }); };
  const todayWd = () => (new Date().getDay() + 6) % 7;
  function stat(v, l) { return h('div', { class: 'stat' }, h('b', null, v), h('span', null, l)); }

  // ---------- Heute (home) ----------
  function pickDay(w) {
    const done = doneDaysThisWeek();
    if (state.ui.day == null || state.ui.day >= w.length || state.ui.dayDate !== today()) {
      const wd = todayWd();
      const nxt = w.find(d => d.wd === wd) || w.find(d => !done.has(d.i) && d.wd > wd) || w.find(d => !done.has(d.i)) || w[0];
      state.ui.day = nxt.i; state.ui.dayDate = today();
    }
    return w[state.ui.day];
  }
  function renderHome() {
    const w = week();
    const done = doneDaysThisWeek();
    const day = pickDay(w);
    const p = prof();
    const root = h('div', { class: 'wrap', id: 'home' });
    root.append(h('div', { class: 'top' }, h('div', { class: 'brand' }, 'Satz', h('i', null, '.')),
      h('button', { type: 'button', class: 'avatar', id: 'profile-pill', 'aria-label': t('profile'), onclick: () => { state.ui.tab = 'settings'; save(); render(); window.scrollTo(0, 0); } }, initial())));
    const prog = dayProgress(day);
    const wd = todayWd(), restToday = !w.some(d => d.wd === wd);
    const hello = prog.b && prog.a >= prog.b ? t('helloDone') : restToday && day.wd !== wd ? t('helloRest') : dayKind(day) === 'lower' ? t('helloLower') : t('helloUpper');
    const dstr = new Date().toLocaleDateString(lang() === 'de' ? 'de-DE' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    root.append(h('div', { class: 'hello' }, h('p', null, `${dstr}, ${t('cycle').replace('{w}', cycleWeek())}`), h('h1', null, hello)));
    root.append(weekStrip(w, done, d => { state.ui.day = d.i; state.ui.dayDate = today(); save(); render(true); }));

    const inRange = day.minutes <= p.tmax + 2 && day.minutes >= p.tmin - 5;
    const lift = liftSets(day);
    const label = prog.b && prog.a >= prog.b ? t('viewWorkout') : prog.a ? t('continueWorkout') : t('startWorkout');
    root.append(h('section', { class: 'today', id: 'today-card' },
      h('h2', null, L(day), day.edited ? h('span', { class: 'tag plain edited' }, t('editedTag')) : null),
      h('div', { class: 'th' }, h('p', { class: 'meta-l' }, `${day.wd === wd ? t('today') : WD[lang()][day.wd]}, ${t('day')} ${day.i + 1} ${t('of')} ${w.length}`),
        h('span', { class: inRange ? '' : 'warn' }, `~${day.minutes} ${t('min')}`)),
      h('div', { class: 'preview' }, day.items.slice(0, 3).map(it => h('div', { class: 'pv' }, h('span', null, nameOf(it.ex)), h('span', null, rxText(it)))),
        h('small', null, day.items.length > 3 ? t('moreEx').replace('{n}', day.items.length - 3).replace('{s}', lift) : `${lift} ${t('sets')}`)),
      prog.a ? h('div', { class: 'prog-line' }, h('span', null, t('setsDone').replace('{a}', prog.a).replace('{b}', prog.b)), h('div', { class: 'pbar' }, h('i', { style: `width:${(100 * prog.a / prog.b).toFixed(1)}%` }))) : null,
      h('button', { type: 'button', class: 'btn big', id: 'start-workout', onclick: () => startWorkout(day) }, ic(I.play, 'play'), label),
      h('div', { class: 'today-acts' },
        h('button', { type: 'button', class: 'btn-s', id: 'edit-day', onclick: () => { state.ui.editing = true; state.ui.eOpen = null; save(); render(); window.scrollTo(0, 0); } }, ic(I.edit), t('editDay')),
        h('button', { type: 'button', class: 'btn-s', id: 'share-day', onclick: () => sharePlan(day.i) }, ic(I.share), t('share')),
        day.edited ? h('button', { type: 'button', class: 'btn-s', id: 'reset-day', onclick: () => { delete edits()[day.i]; save(); render(true); toast(t('resetDone')); } }, ic(I.reset), t('resetDay')) : null)));

    if (deloadNow()) root.append(h('div', { class: 'banner' }, h('b', null, t('deload')), h('span', null, t('deloadOn')), h('button', { type: 'button', class: 'btn-s', id: 'deload-off', onclick: () => setDeload(false) }, t('deloadOff'))));
    else if (cycleWeek() === 8 && (state.deload || {})[thisMonday()] == null) root.append(h('div', { class: 'banner' }, h('b', null, t('deloadSuggest')), h('span', null, t('deloadOn')), h('button', { type: 'button', class: 'btn-s on', id: 'deload-on', onclick: () => setDeload(true) }, t('deloadBtn'))));

    const ws = weekStats();
    root.append(h('div', { class: 'stats', id: 'week-stats' }, stat(`${done.size}/${p.days}`, t('trainingsWord')), stat(String(ws.sets), t('setsWord')), stat(fmtVol(ws.vol), t('movedWord'))));
    const rec = records().events.filter(e => !e.first).pop();
    root.append(h('button', { type: 'button', class: 'linkcard', id: 'pr-card', onclick: () => { state.ui.tab = 'progress'; if (rec) state.ui.progEx = rec.id; save(); render(); window.scrollTo(0, 0); } },
      h('span', { class: 'ic' }, ic(I.trophy)),
      h('span', { class: 'tx' }, h('b', null, rec ? t('newPr').replace('{x}', nameOf(BY_ID[rec.id])) : t('noPrYet')), h('span', null, rec ? `${fmtKg(rec.kg)} kg × ${rec.reps}, ${ddmm(rec.d)}` : t('noPrHelp'))),
      chev()));
    root.append(h('details', { class: 'block', id: 'prog' }, h('summary', null, h('h3', null, t('progression')), h('span', null, chev())),
      h('ul', { class: 'simple' }, h('li', null, t('prog1')), h('li', null, t('prog2')))));
    return root;
  }
  function startWorkout(day) {
    const old = state.ui.wo;
    const same = old && old.day === day.i && old.date === today();
    let first = day.items.findIndex(it => doneOf(sessKey(today(), day.i), it) < nSets(it));
    state.ui.wo = { day: day.i, ex: same ? old.ex : Math.max(0, first), date: today(), start: same ? old.start : Date.now() };
    state.ui.editing = false;
    save(); render(); window.scrollTo(0, 0);
  }

  function setDeload(v) { state.deload = state.deload || {}; state.deload[thisMonday()] = v; save(); render(); }

  // ---------- progression (double progression: reps first, then weight) ----------
  function range(r) { const m = String(r).match(/^(\d+)\s*[–-]\s*(\d+)$/); if (m) return [+m[1], +m[2]]; const n = parseInt(r, 10); return isFinite(n) && !/s/.test(r) ? [n, n] : null; }
  const roundTo = (x, st) => Math.round(x / st) * st;
  function increment(ex) {
    const lower = ['quads', 'hams', 'glutes', 'adductors', 'calves'].includes(SM[ex.sm].g);
    if (ex.cat === 'db' || ex.cat === 'kb') return 2;
    if (ex.cat === 'bb' || ex.cat === 'smith' || ex.cat === 'machine') return lower ? 5 : 2.5;
    return 2.5;
  }
  function suggest(it, last) {
    const ex = it.ex, rg = range(it.reps);
    if (!last || !last.length || !rg || ex.cardio || ex.time) return null;
    const kgs = last.map(s => +s.kg || 0), kg = Math.max(...kgs);
    const reps = last.filter(s => (+s.kg || 0) === kg).map(s => +s.reps || 0);
    if (!kg) return null;
    const enough = last.length >= Math.min(+it.sets || 1, 3);
    if (enough && reps.every(r => r >= rg[1])) { const inc = increment(ex); return { kg: kg + inc, reps: rg[0], why: t('addKg').replace('{x}', String(inc).replace('.', lang() === 'de' ? ',' : '.')), up: true }; }
    if (reps.some(r => r < rg[0])) return { kg, reps: rg[0], why: t('holdW').replace('{r}', rg[0]) };
    return { kg, reps: Math.min(rg[1], Math.min(...reps) + 1), why: t('addRep') };
  }
  // Per-set plans progress as a whole: top of the range on every set → every set +increment.
  function suggestPerSet(it, last, pss) {
    const rg = range(it.reps);
    if (!last || !last.length || !rg || it.ex.cardio || it.ex.time) return null;
    const n = pss.length, inc = increment(it.ex);
    const reps = last.slice(0, n).map(x => +x.reps || 0);
    const base = { kgs: pss, kg: pss[0], txt: kgText(it) };
    if (last.length >= n && reps.every(r => r >= rg[1])) {
      const a = pss.map((x, i) => { const b = (last[i] && +last[i].kg) || x; return b ? b + inc : x; });
      return { kgs: a, kg: a[0], txt: a.map(x => (x ? fmtKg(x) : '–')).join('/'), reps: rg[0], why: t('addKgAll').replace('{x}', fmtKg(inc)), up: true };
    }
    if (reps.some(r => r < rg[0])) return Object.assign(base, { reps: rg[0], why: t('holdW').replace('{r}', rg[0]) });
    return Object.assign(base, { reps: Math.min(rg[1], Math.min(...reps) + 1), why: t('addRep') });
  }
  function warmup(ex, kg) {
    if (!kg) return null;
    const bar = ex.cat === 'bb' || ex.cat === 'smith';
    const steps = bar ? [[0, 10], [0.6, 5], [0.8, 2]] : [[0.5, 8], [0.75, 3]];
    const out = [];
    for (const [f, r] of steps) {
      const w = f === 0 ? 20 : Math.max(bar ? 20 : 2, roundTo(kg * f, bar ? 2.5 : 1));
      if (w >= kg || (out.length && out[out.length - 1][0] >= w)) continue;
      out.push([w, r]);
    }
    return out.length ? out.map(([w, r]) => `${w}×${r}`).join(', ') : null;
  }

  function weekStrip(w, done, onPick) {
    const strip = h('div', { class: 'week', id: 'week' });
    const wdNow = todayWd();
    for (let i = 0; i < 7; i++) {
      const d = w.find(x => x.wd === i);
      const now = i === wdNow ? ' now' : '';
      if (!d) { strip.append(h('div', { class: 'wd' + now, title: t('restDay') }, h('span', { class: 'dn' }, WD[lang()][i]), h('span', { class: 'num' }))); continue; }
      const isDone = done.has(d.i), sel = d.i === state.ui.day;
      strip.append(h('button', { type: 'button', class: 'wd' + (isDone ? ' done' : '') + now, id: 'day-' + d.i, 'aria-pressed': sel, 'aria-label': `${WD[lang()][i]} · ${t('day')} ${d.i + 1}${isDone ? ' ✓' : ''}`, onclick: () => onPick(d) },
        h('span', { class: 'dn' }, WD[lang()][i]), h('span', { class: 'num' }, isDone && !sel ? ic(I.check) : String(d.i + 1))));
    }
    return strip;
  }

  function listBlock(title, meta, rows, id) {
    const d = h('details', { class: 'block', id });
    d.append(h('summary', null, h('h3', null, title), h('span', null, meta, chev())));
    const ul = h('ul', { class: 'simple' });
    for (const r of rows) ul.append(h('li', null, h('span', null, lang() === 'de' ? r[1] : r[0]), h('span', { class: 'amt' }, amt(r[2]))));
    d.append(ul);
    return d;
  }

  // ---------- workout mode: one exercise at a time ----------
  function clock() {
    const st = (state.ui.wo && state.ui.wo.start) || Date.now();
    const s = Math.max(0, Math.floor((Date.now() - st) / 1000)), hh = Math.floor(s / 3600);
    return (hh ? hh + ':' + pad2(Math.floor(s / 60) % 60) : String(Math.floor(s / 60))) + ':' + pad2(s % 60);
  }
  setInterval(() => { const c = document.getElementById('wo-clock'); if (c) c.textContent = clock(); }, 1000);
  function goEx(i) { const wo = state.ui.wo; wo.ex = i; delete wo.set; save(); render(); window.scrollTo(0, 0); }
  function bigStep(id, value, unit, dec, inc, set, mode) {
    const inp = h('input', { id, inputmode: mode, autocomplete: 'off', enterkeyhint: 'done', value: value === '' ? '' : (mode === 'decimal' ? fmtKg(value) : String(value)), placeholder: '–', 'aria-label': unit });
    inp.addEventListener('change', () => set(num(inp.value)));
    inp.addEventListener('focus', () => inp.select());
    return h('div', { class: 'bstep' }, h('button', { type: 'button', id: id + '-dec', 'aria-label': '− ' + unit, onclick: dec }, '−'), h('label', null, inp, h('span', null, unit)), h('button', { type: 'button', id: id + '-inc', 'aria-label': '+ ' + unit, onclick: inc }, '+'));
  }
  function renderWorkout() {
    const w = week();
    const wo = state.ui.wo;
    if (wo.date !== today()) { wo.date = today(); wo.start = Date.now(); }
    const day = w[wo.day] || w[0];
    if (!(wo.ex >= 0 && wo.ex < day.items.length)) wo.ex = 0;
    const idx = wo.ex, it = day.items[idx], ex = it.ex;
    const key = sessKey(today(), day.i);
    let coreIdx = -1;
    { let c = -1; day.items.forEach((x, i) => { if (!x.fixed) c++; if (i === idx && !x.fixed) coreIdx = c; }); }
    const prog = dayProgress(day);
    const root = h('div', { class: 'wrap', id: 'workout' });
    root.append(h('div', { class: 'wo-head' },
      h('button', { type: 'button', class: 'iconbtn', id: 'wo-close', 'aria-label': t('closeWorkout'), onclick: () => { state.ui.wo = null; save(); render(); window.scrollTo(0, 0); } }, ic(I.x)),
      h('div', { class: 'ttl' }, h('div', { class: 'tl' }, h('span', null, L(day)), h('span', { id: 'wo-clock' }, clock())),
        h('div', { class: 'pbar' }, h('i', { style: `width:${prog.b ? (100 * prog.a / prog.b).toFixed(1) : 0}%` })))));
    root.append(h('div', { class: 'wo-strip', id: 'wo-strip' }, day.items.map((x, i) => {
      const dn = doneOf(key, x) >= nSets(x);
      return h('button', { type: 'button', id: 'wo-go-' + i, class: dn ? 'done' : '', 'aria-current': i === idx ? 'step' : null, 'aria-label': `${i + 1}. ${nameOf(x.ex)}${dn ? ' ✓' : ''}`, onclick: () => goEx(i) }, dn && i !== idx ? ic(I.check) : String(i + 1));
    })));
    root.append(h('div', { class: 'wo-ex' },
      h('button', { type: 'button', class: 'thumb', 'aria-label': t('howto') + ': ' + nameOf(ex), onclick: () => openDetail(ex) }, figure(ex)),
      h('div', null, h('h2', null, nameOf(ex)),
        h('p', { class: 'meta-l' }, t('exNofM').replace('{a}', idx + 1).replace('{b}', day.items.length),
          it.fixed ? h('span', { class: 'badge fix' }, t('routine')) : (it.finisher ? h('span', { class: 'badge' }, t('finisher')) : null)),
        h('button', { type: 'button', class: 'linkbtn', id: 'wo-how', onclick: () => openDetail(ex) }, t('seeHow')))));
    root.append(h('div', { class: 'wo-rx' }, h('span', { class: 'tag plain', id: 'wo-rx' }, rxText(it)), it.rest && !ex.cardio ? h('span', { class: 'tag plain' }, `${it.rest} s ${t('pause')}`) : null, h('span', { class: 'tag plain' }, L(SM[ex.sm]))));

    // target for today (progression / planned weights)
    const last = lastFor(ex.id, key);
    const hasPlan = !ex.cardio && !!kgText(it);
    const pss = perSetPlan(it);
    const sug = (pss ? suggestPerSet(it, last, pss) : suggest(it, last)) || (hasPlan && !(last && last.length) ? { kg: planAt(it, 0), txt: kgText(it), reps: (range(it.reps) || [''])[0], why: pss ? t('perSetWhy') : t('planned'), plan: true } : null);
    const same = sug && (sug.kgs ? pss && sug.kgs.every((x, i) => x === pss[i]) : planAt(it, 0) >= sug.kg);
    const canApply = hasPlan && sug && sug.up && !same && coreIdx >= 0;
    if (sug) root.append(h('div', { class: 'sug' + (sug.up ? ' up' : ''), id: 'wo-sug' },
      h('b', null, ic(sug.up ? I.trend : I.target), `${t('target')}: ${sug.txt || fmtKg(sug.kg)} kg${sug.reps ? ' × ' + sug.reps : ''}`), h('span', null, sug.why),
      canApply ? h('button', { type: 'button', class: 'btn-s on apply', id: `apply-${idx}`, onclick: () => {
        const c = coreOf(day), item = c[coreIdx]; if (!item) return;
        if (sug.kgs) { item.kgs = sug.kgs.slice(); item.kg = sug.kgs[0]; } else { item.kg = sug.kg; delete item.kgs; }
        setCore(day.i, c); toast(t('planUpdated'));
      } }, t('applyPlan')) : null));
    const firstMain = day.items.findIndex(x => x.main && !x.fixed) === idx;
    const wu = it.main && (firstMain || ((range(it.reps) || [9])[0] <= 6)) ? (sug ? warmup(ex, sug.kg) : (firstMain ? t('warmupFirst') : null)) : null;
    const planLine = hasPlan && sug && !sug.plan && (sug.up || !sug.kgs) ? `${t('planned')}: ${kgText(it)} kg` : null;
    const lastTxt = last ? `${t('last')}: ${last.map(s => (s.kg ? fmtKg(s.kg) + ' kg × ' : '') + (s.reps || '–')).join(', ')}` : (ex.cardio ? '' : t('noLast'));
    if (planLine || wu || lastTxt) root.append(h('div', { class: 'wo-meta' }, planLine ? h('span', null, planLine) : null, wu ? h('span', null, `${t('warmupSets')}: ${wu}`) : null, lastTxt ? h('span', null, lastTxt) : null));
    if (idx === 0) root.append(listBlock(t('warmup'), `~${WARM_MIN} ${t('min')}`, WARM[dayKind(day)], 'warm'));

    // sets
    const n = nSets(it);
    const rowsNow = () => ((state.log[key] && state.log[key].sets[ex.id]) || []);
    const ph = s => (last && last[Math.min(s, last.length - 1)]) || {};
    const kgPh = s => (ex.cardio ? '' : sug && sug.kgs ? (sug.kgs[s] || '') : pss ? planAt(it, s) : sug ? sug.kg : (ph(s).kg || ''));
    const repPh = s => (ex.cardio ? (parseInt(it.reps, 10) || '') : sug ? sug.reps : (ph(s).reps || (range(it.reps) || [''])[0]));
    const has = v => v !== '' && v != null;
    const kgOf = s => { const r = rowsNow()[s] || {}; return has(r.kg) ? r.kg : kgPh(s); };
    const repOf = s => { const r = rowsNow()[s] || {}; return has(r.reps) ? r.reps : repPh(s); };
    const write = (s, patch) => {
      const ss = state.log[key] || (state.log[key] = { sets: {} });
      const arr = ss.sets[ex.id] || (ss.sets[ex.id] = []);
      arr[s] = Object.assign({}, arr[s] || {}, patch);
      for (let i = 0; i < arr.length; i++) if (!arr[i]) arr[i] = {};
      if (patch.done) { const now = Date.now(); if (!ss.t0) ss.t0 = now; ss.t1 = now; }
      save();
    };
    const rows = rowsNow();
    const firstOpen = from => { for (let i = from; i < n; i++) if (!(rowsNow()[i] || {}).done) return i; for (let i = 0; i < n; i++) if (!(rowsNow()[i] || {}).done) return i; return -1; };
    const cur = wo.set != null && wo.set < n ? wo.set : firstOpen(0);
    const step = ex.cat === 'db' || ex.cat === 'kb' ? 1 : 2.5;
    const setsEl = h('div', { class: 'sets', id: 'wo-sets' });
    for (let s = 0; s < n; s++) {
      const r = rows[s] || {};
      const isDone = !!r.done, isCur = s === cur;
      const k = kgOf(s), rp = repOf(s);
      const main = ex.cardio ? `${has(rp) ? rp : '–'} ${t('minutes')}` : has(k) && +k ? `${fmtKg(k)} kg × ${has(rp) ? rp : '–'}` : `${has(rp) ? rp : '–'} ${t('reps')}`;
      const ls = last && last[s] ? `${t('lastTimeShort')} ${last[s].kg ? fmtKg(last[s].kg) + ' × ' : ''}${last[s].reps || '–'}` : '';
      const sub = [isDone ? t('doneLbl') : isCur ? t('currentSet') : t('planned'), ls].filter(Boolean).join(', ');
      const tick = h('button', { type: 'button', class: 'tick', id: `tick-${idx}-${s}`, 'aria-pressed': isDone, 'aria-label': `${t('setN')} ${s + 1} ✓`, html: `<svg viewBox="0 0 24 24">${I.check}</svg>`, onclick: () => {
        const nowDone = !(rowsNow()[s] || {}).done;
        const patch = { done: nowDone };
        if (nowDone) { patch.kg = ex.cardio ? '' : num(kgOf(s)); patch.reps = num(repOf(s)); }
        write(s, patch);
        if (nowDone) {
          wo.set = firstOpen(s + 1);
          if (it.rest) {
            if (s < n - 1) startRest(it.rest, nameOf(ex), t('restThen').replace('{x}', t('setX').replace('{n}', s + 2)));
            else if (idx < day.items.length - 1) startRest(it.rest, nameOf(ex), t('restThen').replace('{x}', nameOf(day.items[idx + 1].ex)));
          }
        } else wo.set = s;
        save(); render(true);
      } });
      const card = h('div', { class: 'setc' + (isDone ? ' done' : '') + (isCur ? ' cur' : ''), id: `set-${idx}-${s}` },
        h('div', { class: 'sr0' }, h('span', { class: 'n' }, String(s + 1)),
          h('button', { type: 'button', class: 'val', id: `setv-${idx}-${s}`, 'aria-expanded': isCur, onclick: () => { wo.set = isCur ? -1 : s; save(); render(true); } }, h('b', null, main), h('small', null, sub)),
          tick));
      if (isCur) {
        const kv = () => num(kgOf(s)) || 0, rv = () => num(repOf(s)) || 0;
        const setK = (v, re) => { write(s, { kg: v === '' ? '' : Math.max(0, Math.round(v * 100) / 100) }); if (re) render(true); };
        const setR = (v, re) => { write(s, { reps: v === '' ? '' : Math.max(0, Math.round(v)) }); if (re) render(true); };
        card.append(h('div', { class: 'steps2' + (ex.cardio ? ' one' : '') },
          ex.cardio ? null : bigStep(`kg-${idx}-${s}`, has(k) ? num(k) : '', t('kg'), () => setK(Math.max(0, kv() - step), 1), () => setK(kv() + step, 1), v => setK(v), 'decimal'),
          bigStep(`reps-${idx}-${s}`, has(rp) ? num(rp) : '', ex.cardio ? t('minutes') : t('reps'), () => setR(Math.max(0, rv() - 1), 1), () => setR(rv() + 1, 1), v => setR(v), 'numeric')));
      }
      setsEl.append(card);
    }
    root.append(setsEl);
    if (idx === 0) root.append(h('p', { class: 'muted', style: 'font-size:13px;margin:12px 2px 0' }, t('finishHint')));
    if (idx === day.items.length - 1) root.append(listBlock(t('cooldown'), `~${COOL_MIN} ${t('min')}`, COOL[dayKind(day)], 'cool'));

    const isLast = idx === day.items.length - 1;
    bottomBar(
      coreIdx >= 0 ? h('button', { type: 'button', class: 'btn ghost', id: `swap-${idx}`, onclick: () => openPicker(day.i, coreIdx) }, t('swap'))
        : h('button', { type: 'button', class: 'btn ghost', id: 'wo-prev', disabled: idx === 0, onclick: () => goEx(idx - 1) }, t('back')),
      isLast ? h('button', { type: 'button', class: 'btn', id: 'wo-finish', onclick: () => finishWorkout(day) }, t('finishWorkout'))
        : h('button', { type: 'button', class: 'btn', id: 'wo-next', onclick: () => goEx(idx + 1) }, t('nextExercise')));
    return root;
  }
  function finishWorkout(day) {
    const prog = dayProgress(day);
    const sess = state.log[sessKey(today(), day.i)] || { sets: {} };
    let vol = 0;
    for (const it of day.items) for (const x of (sess.sets[it.id] || [])) if (isDoneSet(x)) vol += (+x.kg || 0) * (+x.reps || 0);
    const mins = Math.max(1, Math.round((Date.now() - ((state.ui.wo && state.ui.wo.start) || Date.now())) / 60000));
    const ids = new Set(day.items.map(it => it.id));
    const prs = records().events.filter(e => !e.first && e.d === today() && ids.has(e.id));
    if (state.log[sessKey(today(), day.i)] && state.ui.wo && state.ui.wo.start) state.log[sessKey(today(), day.i)].min = mins;
    const end = () => { state.ui.wo = null; save(); closeSheet(); stopRest(); render(); window.scrollTo(0, 0); };
    const body = h('div', null,
      h('div', { class: 'sumbig' }, h('b', null, `${prog.a}/${prog.b}`), h('span', null, t('setsWord'))),
      h('div', { class: 'stats' }, stat(`${mins} ${t('min')}`, t('durationLbl')), stat(fmtVol(vol), t('movedWord')), stat(String(prs.length), t('bests'))),
      prs.map(e => h('div', { class: 'pr' }, h('span', { class: 'ic' }, ic(I.trophy)), h('span', null, nameOf(BY_ID[e.id])), h('b', null, `${fmtKg(e.kg)} kg × ${e.reps}`))),
      prog.a < prog.b ? h('p', { class: 'hint' }, t('notAll').replace('{n}', prog.b - prog.a)) : null,
      h('div', { class: 'btn-row', style: 'margin-top:16px' },
        prog.a ? h('button', { type: 'button', class: 'btn ghost', id: 'share-workout', onclick: () => shareWorkout(day) }, ic(I.share), t('share')) : null,
        h('button', { type: 'button', class: 'btn', id: 'wo-end', onclick: end }, t('done'))));
    openSheet(prog.a >= prog.b ? t('greatJob') : t('summary'), body, 'summary');
  }
  const num = v => { const x = parseFloat(String(v).replace(',', '.')); return isFinite(x) ? x : ''; };

  // ---------- edit a day ----------
  function endEdit() { state.ui.editing = false; state.ui.eOpen = null; state.ui.repCustom = null; save(); render(); window.scrollTo(0, 0); }
  function renderEdit() {
    const w = week();
    if (state.ui.day == null || state.ui.day >= w.length) state.ui.day = 0;
    const day = w[state.ui.day];
    const p = prof();
    const inRange = day.minutes <= p.tmax + 2 && day.minutes >= p.tmin - 5;
    const root = h('div', { class: 'wrap', id: 'edit' });
    root.append(h('div', { class: 'ed-head' },
      h('button', { type: 'button', class: 'iconbtn', id: 'edit-back', 'aria-label': t('back'), onclick: endEdit }, ic(I.back)),
      h('div', null, h('h2', null, L(day)), h('p', null, `${WD[lang()][day.wd]} · ${day.items.length} ${t('exercises')} · `,
        h('b', { class: inRange ? '' : 'warn', id: 'edit-time' }, `~${day.minutes} ${t('min')}, ${(inRange ? t('fits') : t('notFits')).replace('{a}', p.tmin).replace('{b}', p.tmax)}`))),
      day.edited ? h('button', { type: 'button', class: 'iconbtn', id: 'reset-day', 'aria-label': t('resetDay'), title: t('resetDay'), onclick: () => { delete edits()[day.i]; state.ui.eOpen = null; save(); render(true); toast(t('resetDone')); } }, ic(I.reset)) : h('span')));
    root.append(h('p', { class: 'hint' }, t('editHint')));
    const cards = h('div', { class: 'cards' });
    let ci = 0;
    day.items.forEach((it, idx) => { cards.append(editCard(day, it, idx, it.fixed ? -1 : ci)); if (!it.fixed) ci++; });
    root.append(cards);
    bottomBar(h('button', { type: 'button', class: 'btn ghost', id: 'add-ex', onclick: () => openPicker(day.i, null) }, '+ ' + t('addEx')),
      h('button', { type: 'button', class: 'btn', id: 'edit-done', onclick: endEdit }, t('editDone')));
    return root;
  }
  // planned kg for set s; keeps a single kg when all sets are the same
  function setKgAt(item, s, v, n) {
    const a = []; for (let i = 0; i < n; i++) a.push(planAt(item, i));
    a[s] = v > 0 ? v : 0;
    if (a.every(x => !x)) { delete item.kg; delete item.kgs; return; }
    if (a.every(x => x === a[0])) { item.kg = a[0]; delete item.kgs; return; }
    item.kgs = a; if (a[0]) item.kg = a[0]; else delete item.kg;
  }
  const REPS = ['6–8', '8–12', '12–15'];
  function editCard(day, it, idx, coreIdx) {
    const ex = it.ex;
    const okey = day.i + ':' + idx;
    const open = state.ui.eOpen === okey && !it.fixed;
    const el = h('article', { class: 'ecard' + (open ? ' open' : '') + (it.fixed ? ' fixed' : ''), id: 'ecard-' + idx });
    el.append(h('button', { type: 'button', class: 'ehd', id: 'ehd-' + idx, 'aria-expanded': it.fixed ? null : open, onclick: () => {
      if (it.fixed) { state.ui.tab = 'settings'; state.ui.editing = false; save(); render(); setTimeout(() => { const r = document.getElementById('routines'); if (r) r.scrollIntoView(); }, 50); return; }
      state.ui.eOpen = open ? null : okey; save(); render(true);
    } }, h('span', { class: 'mini' }, figure(ex)), h('span', null, h('b', null, nameOf(ex)), h('small', null, (it.fixed ? t('routine') + ', ' : '') + rxText(it))), chev()));
    if (!open) return el;
    const n = coreOf(day).length;
    const mut = fn => { const c = coreOf(day); fn(c); setCore(day.i, c); };
    const body = h('div', { class: 'ebody' });
    body.append(h('div', { class: 'eact' },
      h('button', { type: 'button', class: 'ib', id: `up-${idx}`, 'aria-label': t('moveUp'), disabled: coreIdx === 0, onclick: () => { state.ui.eOpen = day.i + ':' + (idx - 1); mut(c => { [c[coreIdx - 1], c[coreIdx]] = [c[coreIdx], c[coreIdx - 1]]; }); } }, ic(I.up)),
      h('button', { type: 'button', class: 'ib', id: `down-${idx}`, 'aria-label': t('moveDown'), disabled: coreIdx === n - 1, onclick: () => { state.ui.eOpen = day.i + ':' + (idx + 1); mut(c => { [c[coreIdx + 1], c[coreIdx]] = [c[coreIdx], c[coreIdx + 1]]; }); } }, ic(I.down)),
      h('span', { class: 'sp' }),
      h('button', { type: 'button', class: 'ib', id: `eswap-${idx}`, 'aria-label': t('swap'), onclick: () => openPicker(day.i, coreIdx) }, ic(I.swap)),
      h('button', { type: 'button', class: 'ib del', id: `del-${idx}`, 'aria-label': t('remove'), onclick: () => { state.ui.eOpen = null; mut(c => { c.splice(coreIdx, 1); }); } }, ic(I.x))));
    if (ex.cardio) {
      body.append(h('div', { class: 'ectl' }, stepper(t('minutes'), +it.reps || 10, 5, 60, 5, v => mut(c => { c[coreIdx].reps = String(v); }), `min-${idx}`)));
      el.append(body); return el;
    }
    const restSel = h('select', { class: 'tin', id: `erest-${idx}`, 'aria-label': t('pause') }, [30, 45, 60, 75, 90, 120, 150, 180].map(v => h('option', { value: v, selected: +it.rest === v }, v + ' s')));
    restSel.addEventListener('change', () => mut(c => { c[coreIdx].rest = +restSel.value; }));
    body.append(h('div', { class: 'ectl' }, stepper(t('setsWord'), +it.sets || 3, 1, 8, 1, v => mut(c => { c[coreIdx].sets = v; }), `sets-${idx}`), h('label', { class: 'ef' }, h('span', null, t('pause')), restSel)));
    // reps: presets or custom
    const curR = String(it.reps).replace(/\s*[-–]\s*/, '–').trim();
    const custom = !REPS.includes(curR) || state.ui.repCustom === okey;
    const rc = h('div', { class: 'repchips', role: 'group', 'aria-label': t('repsLong') },
      REPS.map((r, i) => h('button', { type: 'button', id: `rp-${idx}-${i}`, 'aria-pressed': !custom && curR === r, onclick: () => { state.ui.repCustom = null; mut(c => { c[coreIdx].reps = r; }); } }, r)),
      h('button', { type: 'button', id: `rp-${idx}-c`, 'aria-pressed': custom, onclick: () => { state.ui.repCustom = okey; save(); render(true); const e = document.getElementById(`ereps-${idx}`); if (e) e.focus(); } }, t('custom')));
    const repsBox = h('div', { class: 'ef' }, h('span', null, t('repsLong')), rc);
    if (custom) {
      const repsIn = h('input', { class: 'tin', id: `ereps-${idx}`, value: it.reps, 'aria-label': t('repsLong'), placeholder: '10 · 8–12 · 45 s' });
      repsIn.addEventListener('change', () => mut(c => { c[coreIdx].reps = repsIn.value.trim() || it.reps; }));
      repsBox.append(repsIn);
    }
    body.append(repsBox);
    // weight per set
    const nS = +it.sets || 1;
    const lastW = (lastFor(ex.id) || []).reduce((m, s) => Math.max(m, +s.kg || 0), 0);
    const kstep = ex.cat === 'db' || ex.cat === 'kb' ? 1 : 2.5;
    const inc = increment(ex);
    const grid = h('div', { class: 'psgrid' });
    for (let s = 0; s < nS; s++) {
      const v = planAt(it, s);
      const inp = h('input', { id: `pskg-${idx}-${s}`, inputmode: 'decimal', autocomplete: 'off', value: v ? fmtKg(v) : '', placeholder: s === 0 && lastW ? fmtKg(lastW) : '–', 'aria-label': `${t('setN')} ${s + 1} ${t('kg')}` });
      inp.addEventListener('change', () => mut(c => setKgAt(c[coreIdx], s, num(inp.value), nS)));
      inp.addEventListener('focus', () => inp.select());
      grid.append(h('label', null, h('span', null, `${t('setN')} ${s + 1}`), inp));
    }
    const pss = perSetPlan(it);
    const mode = !pss ? (planAt(it, 0) ? 'same' : '') : pss.every((x, i) => i === 0 || x > pss[i - 1]) ? 'pyr' : pss.every((x, i) => i === 0 || x < pss[i - 1]) ? 'drop' : '';
    const fill = fn => { const b = planAt(it, 0) || lastW; if (!b) { toast(t('needKg')); return; } mut(c => { const a = []; for (let s = 0; s < nS; s++) a.push(Math.max(kstep, roundTo(fn(b, s), kstep))); c[coreIdx].kgs = a; c[coreIdx].kg = a[0]; }); };
    body.append(h('div', { class: 'ef' }, h('span', null, t('kgPerSet')), grid,
      h('div', { class: 'modes', role: 'group' },
        h('button', { type: 'button', id: `pyr-${idx}`, 'aria-pressed': mode === 'pyr', onclick: () => fill((b, s) => b + s * inc) }, '↗ ' + t('pyramid')),
        h('button', { type: 'button', id: `drop-${idx}`, 'aria-pressed': mode === 'drop', onclick: () => fill((b, s) => b * Math.pow(0.9, s)) }, '↘ ' + t('dropSet')),
        h('button', { type: 'button', id: `same-${idx}`, 'aria-pressed': mode === 'same', onclick: () => mut(c => { const x = c[coreIdx]; const k = planAt(x, 0) || (x.kgs || []).find(y => +y > 0) || lastW; if (k) x.kg = k; delete x.kgs; }) }, '= ' + t('same'))),
      h('p', { class: 'pshelp' }, t('editPerSetHelp').replace('{x}', fmtKg(inc)))));
    el.append(body);
    return el;
  }
  function stepper(label, value, min, max, step, onSet, id) {
    return h('div', { class: 'ef' }, h('span', null, label),
      h('div', { class: 'stp' },
        h('button', { type: 'button', class: 'ib', id: id + '-dec', 'aria-label': '− ' + label, disabled: value <= min, onclick: () => onSet(Math.max(min, value - step)) }, '−'),
        h('b', { class: 'mono' }, String(value)),
        h('button', { type: 'button', class: 'ib', id: id + '-inc', 'aria-label': '+ ' + label, disabled: value >= max, onclick: () => onSet(Math.min(max, value + step)) }, '+')));
  }

  // ---------- sheets ----------
  let sheetEls = null;
  function openSheet(title, body, id) {
    closeSheet();
    const scrim = h('div', { class: 'scrim', onclick: closeSheet });
    const sh = h('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': title, id: id || 'sheet' },
      h('div', { class: 'wrap' }, h('div', { class: 'grab' }),
        h('div', { class: 'sheet-h' }, h('h3', null, title), h('button', { type: 'button', class: 'close', 'aria-label': lang() === 'de' ? 'Schließen' : 'Close', onclick: closeSheet }, '×')),
        body));
    document.body.append(scrim, sh);
    document.body.style.overflow = 'hidden';
    sheetEls = [scrim, sh];
  }
  function closeSheet() {
    if (!sheetEls) return;
    sheetEls.forEach(e => e.remove()); sheetEls = null; document.body.style.overflow = '';
    FIG.sweep();
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

  function openDetail(ex) {
    const rec = RDB.recFor(ex);
    const frec = rec ? null : FE.recFor(ex);
    const lg = lang();
    const hasAnim = ex.m && MOT[ex.m];
    const hasPic = (rec ? RDB.images(rec) : FE.images(frec)).length > 0;
    let mode = state.ui.detailMode === 'anim' && hasAnim ? 'anim' : (hasPic ? 'pic' : 'anim');
    const stage = h('div', { class: 'bigfig' });
    let fig = null;
    const ctl = h('div', { class: 'animctl' });
    const drawCtl = () => {
      ctl.innerHTML = '';
      if (!fig) return;
      ctl.append(
        h('button', { type: 'button', class: 'btn-s', id: 'anim-play', 'aria-pressed': !fig.paused, onclick: () => { fig.paused = !fig.paused; fig.force = true; drawCtl(); document.getElementById('anim-play').focus(); } },
          ic(fig.paused ? I.play : I.pause), fig.paused ? t('l_play') : t('l_pause')),
        h('button', { type: 'button', class: 'btn-s', id: 'anim-slow', 'aria-pressed': fig.speed < 1, onclick: () => { fig.speed = fig.speed < 1 ? 1 : 0.4; fig.force = true; fig.paused = false; drawCtl(); document.getElementById('anim-slow').focus(); } },
          t('l_slow')));
    };
    const drawStage = () => {
      stage.innerHTML = '';
      const el = mode === 'pic' || !hasAnim ? photo(ex, true) : figure(ex);
      fig = el._fig || null;
      stage.append(el); drawCtl(); FIG.sweep();
    };
    const toggle = hasAnim && hasPic ? segment('detail-mode', [['pic', t('photo')], ['anim', t('anim')]], mode, v => { mode = v; state.ui.detailMode = v; save(); toggle.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.id === 'detail-mode-' + v))); drawStage(); }) : null;
    drawStage();
    const favBtn = h('button', { type: 'button', class: 'btn-s fav', id: 'fav-toggle', 'aria-pressed': isFav(ex.id), onclick: () => {
      toggleFav(ex.id); favBtn.setAttribute('aria-pressed', String(isFav(ex.id)));
      favBtn.lastChild.textContent = isFav(ex.id) ? t('l_faved') : t('l_fav');
    } }, ic(I.star), h('span', null, isFav(ex.id) ? t('l_faved') : t('l_fav')));
    const src = srcOf(ex);
    const tags = [h('span', { class: 'tag' }, L(SM[ex.sm])), h('span', { class: 'tag plain' }, L(EQUIP[ex.cat])), ex.lvl ? h('span', { class: 'tag plain' }, ex.lvl === 2 ? t('int') : t('beg')) : null,
      src !== 'satz' ? h('span', { class: 'tag plain' }, SRC_NAME[src]) : null];
    const body = h('div', null, stage, h('div', { class: 'dtoggle' }, toggle, ctl), h('div', { class: 'meta' }, tags), h('div', { class: 'dact' }, favBtn));
    const mrow = (name, sec) => h('div', { class: 'mb' }, h('span', null, name), h('div', { class: 'vt' }, h('div', { class: 'vf' + (sec ? ' sec' : ''), style: `width:${sec ? 45 : 100}%` })));
    if (rec) {
      const desc = RDB.loc(rec, 'description', lg);
      if (desc) body.append(h('p', { class: 'desc' }, desc));
      const prim = rec.primary_muscles || [], secd = rec.secondary_muscles || [];
      if (prim.length || secd.length) body.append(h('h4', { class: 'dh' }, t('primary') + (secd.length ? ' / ' + t('secondary') : '')), h('div', { class: 'mbars', id: 'muscles' }, prim.map(m => mrow(RDB.muscleName(m, lg))), secd.map(m => mrow(RDB.muscleName(m, lg), true))));
      const ins = RDB.loc(rec, 'instructions', lg) || [];
      if (ins.length) body.append(h('h4', { class: 'dh' }, t('instructions')), h('ol', { class: 'cues' }, ins.map(c => h('li', null, c))));
      const tips = RDB.loc(rec, 'tips', lg) || [];
      if (tips.length) body.append(h('h4', { class: 'dh' }, t('tips')), h('ul', { class: 'cues tips' }, tips.map(c => h('li', null, c))));
    } else if (frec) {
      const prim = frec.primaryMuscles || [], secd = frec.secondaryMuscles || [];
      if (prim.length || secd.length) body.append(h('h4', { class: 'dh' }, t('primary') + (secd.length ? ' / ' + t('secondary') : '')), h('div', { class: 'mbars', id: 'muscles' }, prim.map(m => mrow(FE.muscleName(m, lg))), secd.map(m => mrow(FE.muscleName(m, lg), true))));
      const ins = frec.instructions || [];
      if (ins.length) body.append(h('h4', { class: 'dh' }, t('instructions') + (lg === 'de' ? ' (Englisch)' : '')), h('ol', { class: 'cues', lang: 'en' }, ins.map(c => h('li', null, c))));
    } else if ((!RDB.ready() && RDB.MAP[ex.id]) || (!FE.ready() && (FE.MAP[ex.id] || ex.fedb))) body.append(h('p', { class: 'muted', style: 'font-size:13px' }, t('loadingData')));
    if (ex.cues.length) body.append(h('h4', { class: 'dh' }, t('quick')), h('ol', { class: 'cues' }, ex.cues.map(c => h('li', null, lg === 'de' ? c[1] : c[0]))));
    if (rec) body.append(credit('repdb')); else if (frec) body.append(credit('fedb'));
    openSheet(nameOf(ex), body, 'detail');
  }
  function credit(src) {
    if (src === 'fedb') return h('p', { class: 'credit' }, t('creditFe') + ' ', h('a', { href: FE.SITE, target: '_blank', rel: 'noopener nofollow' }, 'Free Exercise DB'), '. ' + t('creditFePics'));
    return h('p', { class: 'credit' }, t('credit') + ' ', h('a', { href: 'https://repdb.co', target: '_blank', rel: 'noopener nofollow' }, 'RepDB (repdb.co)'));
  }

  // Exercise picker: whole library with muscle, equipment and search filters.
  // mode 'day': add (replaceCore=null) or swap; mode 'routine': pick an exercise for a routine.
  function openPicker(dayIdx, replaceCore, mode) {
    mode = mode || 'day';
    const w = week();
    const day = dayIdx != null ? w[dayIdx] : null;
    let replaceIdx = null;
    if (day && replaceCore != null) { let c = -1; day.items.forEach((it, i) => { if (!it.fixed) { c++; if (c === replaceCore) replaceIdx = i; } }); }
    const opts = day ? options(day, replaceIdx) : LIST.map(e => ({ ex: e, blockedBy: null, current: false }));
    const usedOn = {};
    w.forEach(d => d.items.forEach(it => { if (!it.fixed && d.i !== dayIdx) (usedOn[it.id] = usedOn[it.id] || []).push(d.i); }));
    let grp = mode === 'routine' ? 'cardio' : (replaceIdx != null ? SM[day.items[replaceIdx].ex.sm].g : 'all');
    let eq = 'all', term = '', limit = PAGE;
    const list = h('div');
    const gChips = h('div', { class: 'chips', id: 'pick-groups' });
    const eChips = h('div', { class: 'chips', id: 'pick-eq', style: 'margin-top:6px' });
    const q = h('input', { class: 'search', id: 'pick-search', type: 'search', placeholder: t('search') });
    q.addEventListener('input', () => { term = q.value; limit = PAGE; drawList(); });
    const drawChips = () => {
      gChips.innerHTML = ''; eChips.innerHTML = '';
      for (const g of ['all', ...Object.keys(GROUPS)]) gChips.append(h('button', { type: 'button', class: 'chip', 'aria-pressed': grp === g, onclick: () => { grp = g; limit = PAGE; drawChips(); drawList(); } }, g === 'all' ? t('all') : L(GROUPS[g])));
      for (const c of ['all', ...Object.keys(EQUIP)]) eChips.append(h('button', { type: 'button', class: 'chip', 'aria-pressed': eq === c, onclick: () => { eq = c; limit = PAGE; drawChips(); drawList(); } }, c === 'all' ? t('all') : L(EQUIP[c])));
    };
    const choose = ex => {
      if (mode === 'routine') { closeSheet(); openRoutineForm({ id: ex.id, pos: 'end', amount: ex.cardio ? 10 : 2, reps: '12', days: 'all' }, null); return; }
      const c = coreOf(day);
      const keepMain = replaceCore != null && c[replaceCore] && c[replaceCore].main;
      const rx = defaultRx(ex, keepMain, prof());
      const item = { id: ex.id, sets: rx.sets, reps: rx.reps, rest: rx.rest, main: !!(keepMain && ex.comp) };
      if (replaceCore != null) c[replaceCore] = item; else c.push(item);
      closeSheet(); setCore(day.i, c); toast(t('exAdded').replace('{x}', nameOf(ex)));
    };
    const drawList = () => {
      list.innerHTML = '';
      const bySm = {};
      for (const o of opts) {
        if (grp !== 'all' && SM[o.ex.sm].g !== grp) continue;
        if (eq !== 'all' && o.ex.cat !== eq) continue;
        if (!matches(o.ex, term)) continue;
        (bySm[o.ex.sm] = bySm[o.ex.sm] || []).push(o);
      }
      const rank = sm => (bySm[sm].every(o => o.blockedBy) ? 1 : 0);
      const keys = Object.keys(bySm).sort((a, b) => rank(a) - rank(b));
      if (!keys.length) list.append(h('div', { class: 'empty' }, t('l_none')));
      let shown = 0, total = 0;
      keys.forEach(k => { total += bySm[k].length; });
      for (const sm of keys) {
        if (shown >= limit) break;
        const items = bySm[sm].slice(0, limit - shown); shown += items.length;
        const g = h('div', { class: 'lib-group' }, h('h3', null, L(SM[sm]), h('span', null, String(bySm[sm].length))));
        const rows = h('div', { class: 'rows' });
        for (const o of items) {
          const blocked = !!o.blockedBy;
          const used = usedOn[o.ex.id] || [];
          const eqTxt = L(EQUIP[o.ex.cat]) + (srcOf(o.ex) !== 'satz' ? ', ' + SRC_NAME[srcOf(o.ex)] : '');
          const why = blocked ? `${t('blockedBy')} ${nameOf(o.blockedBy)}` : (used.length ? `${eqTxt}, ${t('usedOn')} ${used.map(d => WD[lang()][w[d].wd]).join(', ')}` : eqTxt);
          rows.append(h('button', { type: 'button', class: 'row' + (blocked ? ' blocked' : ''), disabled: blocked, id: 'opt-' + o.ex.id, onclick: () => choose(o.ex) },
            h('span', { class: 'mini' }, figure(o.ex)),
            h('span', null, h('b', null, nameOf(o.ex)), h('small', { class: blocked ? 'why' : '' }, why)),
            o.current ? h('span', { class: 'badge cur' }, t('current')) : h('span', { class: 'badge' }, o.ex.lvl === 2 ? t('int') : t('beg'))));
        }
        g.append(rows); list.append(g);
      }
      if (total > shown) list.append(h('button', { type: 'button', class: 'btn ghost more', id: 'pick-more', onclick: () => { limit += PAGE; drawList(); } }, t('l_more').replace('{n}', total - shown)));
      FIG.sweep();
    };
    drawChips(); drawList();
    const body = h('div', null, mode === 'day' ? h('p', { class: 'muted', style: 'margin:0 0 10px;font-size:14px' }, t('blockNote')) : null, q, h('div', { style: 'height:8px' }), gChips, eChips, list);
    openSheet(mode === 'routine' ? t('routinePick') : replaceCore != null ? t('swapTitle') : t('addExercise'), body, 'picker');
  }

  // ---------- plan overview (program sheet) ----------
  function renderPlan() {
    const w = week();
    const p = prof();
    const g = GOALS[p.goal];
    const wdNow = todayWd();
    const root = h('div', { class: 'wrap', id: 'plan' });
    root.append(h('div', { class: 'top' }, h('h2', null, t('yourPlan')),
      h('button', { type: 'button', class: 'pill', id: 'share-plan-top', onclick: () => sharePlan(null) }, ic(I.share), t('share'))));
    root.append(h('div', { class: 'tags' }, h('span', { class: 'tag' }, L(g)), h('span', { class: 'tag plain' }, t('perWeekShort').replace('{n}', p.days)),
      h('span', { class: 'tag plain' }, `${p.tmin}–${p.tmax} ${t('min')}`), h('span', { class: 'tag plain' }, t('weekN').replace('{w}', cycleWeek())),
      deloadNow() ? h('span', { class: 'tag warn' }, t('deload')) : null));
    if (state.ui.planOpen === undefined) { const td = w.find(d => d.wd === wdNow); state.ui.planOpen = td ? td.i : null; }
    const list = h('div', { class: 'dcards' });
    for (const d of w) {
      const open = state.ui.planOpen === d.i;
      const card = h('section', { class: 'dcard' + (d.wd === wdNow ? ' now' : '') + (open ? ' open' : ''), id: 'plan-day-' + d.i },
        h('button', { type: 'button', class: 'dch', id: 'plan-toggle-' + d.i, 'aria-expanded': open, onclick: () => { state.ui.planOpen = open ? null : d.i; save(); render(true); } },
          h('span', { class: 'dbadge' }, h('b', null, WD[lang()][d.wd]), h('span', null, `${t('day')} ${d.i + 1}`)),
          h('span', null, h('strong', null, L(d)), h('small', null, `${d.edited ? t('editedTag') + ', ' : ''}${d.items.length} ${t('exercises')}, ${liftSets(d)} ${t('sets')}, ~${d.minutes} ${t('min')}`)),
          chev()));
      if (open) {
        card.append(h('div', { class: 'dbody' },
          h('ul', { class: 'simple' }, d.items.map(it => h('li', null, h('button', { type: 'button', class: 'tlink', onclick: () => openDetail(it.ex) }, nameOf(it.ex) + (it.fixed ? ` (${t('routine')})` : '')), h('span', { class: 'amt' }, rxText(it).replace(/ \/ (side|Seite)/, ''))))),
          h('div', { class: 'dacts' },
            h('button', { type: 'button', class: 'btn-s on', id: 'plan-open-' + d.i, onclick: () => { state.ui.tab = 'train'; state.ui.day = d.i; state.ui.dayDate = today(); state.ui.editing = false; save(); render(); window.scrollTo(0, 0); } }, t('openDay')),
            h('button', { type: 'button', class: 'btn-s', id: 'plan-edit-' + d.i, onclick: () => { state.ui.tab = 'train'; state.ui.day = d.i; state.ui.dayDate = today(); state.ui.editing = true; state.ui.wo = null; state.ui.eOpen = null; save(); render(); window.scrollTo(0, 0); } }, ic(I.edit), t('editInPlan')),
            h('button', { type: 'button', class: 'btn-s', id: 'plan-share-' + d.i, onclick: () => sharePlan(d.i) }, ic(I.share), t('share')))));
      }
      list.append(card);
    }
    root.append(list);
    root.append(h('section', { class: 'panel', id: 'volume' }, h('div', { class: 'ph-h' }, h('h3', null, t('setsPerMuscle')), h('span', null, t('lineMin'))), volBars(weeklyVolume(w)),
      h('p', { class: 'muted', style: 'font-size:12px;margin:10px 0 0' }, t('volHelp'))));
    root.append(h('div', { class: 'btn-row', style: 'margin-top:14px' },
      h('button', { type: 'button', class: 'btn ghost', id: 'plan-deload', onclick: () => setDeload(!deloadNow()) }, deloadNow() ? t('deloadOff') : t('deloadBtn')),
      h('button', { type: 'button', class: 'btn', id: 'share-plan', onclick: () => sharePlan(null) }, ic(I.share), t('sharePlan'))));
    root.append(h('p', { class: 'muted', style: 'font-size:13px;margin:10px 2px 0' }, t('shareHelp')));
    const eqs = [...new Set(w.flatMap(d => d.items.map(it => it.ex.cat)))].map(c => L(EQUIP[c]));
    const mins = w.map(d => d.minutes);
    root.append(h('details', { class: 'block', id: 'plan-details' }, h('summary', null, h('h3', null, t('details')), h('span', null, chev())),
      h('div', null, h('p', { class: 'muted', style: 'margin:0 0 12px;font-size:14px' }, L({ en: g.den, de: g.dde })),
        h('div', { class: 'facts' },
          fact(t('split'), L(SPLITS[SPLITS[p.split] && SPLITS[p.split].days.includes(+p.days) ? p.split : 'auto'])), fact(t('level'), t(p.level)),
          fact(t('cycleLbl'), t('cycle').replace('{w}', cycleWeek()) + (deloadNow() ? ' · ' + t('deload') : '')), fact(t('timePer'), `${Math.min(...mins)}–${Math.max(...mins)} ${t('min')}`),
          fact(t('equipment'), eqs.join(', '), true)))));
    const prot = p.bw ? ` → ${Math.round(p.bw * 1.6)}–${Math.round(p.bw * 2.2)} g ${t('perDay')}` : '';
    root.append(h('details', { class: 'block', id: 'plan-notes' }, h('summary', null, h('h3', null, t('notes')), h('span', null, chev())),
      h('ul', { class: 'simple' }, h('li', null, t('noteRest')), h('li', null, t('noteRir')), h('li', null, t('prog1')), h('li', null, t('prog2')),
        h('li', null, t('noteStick')), h('li', null, t('noteRecover')), h('li', null, t('noteCardio')), h('li', null, t('noteProtein') + prot), h('li', null, t('noteEdit')))));
    return root;
  }

  // horizontal bars: sets per muscle group with the minimum target as a tick
  function volBars(vol, fmt) {
    const keys = Object.keys(TARGETS);
    const max = Math.max(20, ...keys.map(k => vol[k] || 0));
    const box = h('div', { class: 'vbars' });
    for (const k of keys) {
      const v = vol[k] || 0, tg = TARGETS[k], ok = v >= tg;
      box.append(h('div', { class: 'vb' }, h('span', { class: 'vl' }, L(GROUPS[k])),
        h('div', { class: 'vt' }, h('div', { class: 'vf' + (ok ? ' ok' : '') , style: `width:${(100 * v / max).toFixed(1)}%` }), h('div', { class: 'vm', style: `left:${(100 * tg / max).toFixed(1)}%` })),
        h('b', { class: 'mono' }, fmt ? fmt(v) : String(v))));
    }
    return box;
  }
  function fact(k, v, wide) { return h('div', { class: 'fact' + (wide ? ' wide' : '') }, h('span', null, k), h('b', null, v)); }

  // ---------- routines (settings) ----------
  function routineText(r) {
    const ex = BY_ID[r.id];
    const amtTxt = ex.cardio ? `${r.amount} ${t('minutes')}` : `${r.amount} × ${r.reps}`;
    const days = r.days === 'all' ? t('everyWorkout') : `${t('day')} ${r.days.map(d => d + 1).join(', ')}`;
    return `${r.pos === 'start' ? t('atStart') : t('atEnd')}, ${amtTxt}, ${days}`;
  }
  function renderRoutines() {
    const box = h('section', { class: 'panel', id: 'routines' }, h('h3', null, t('routines')), h('p', { class: 'muted', style: 'font-size:14px;margin:0 0 10px' }, t('routinesHelp')));
    if (!state.routines.length) box.append(h('div', { class: 'muted', style: 'font-size:14px;padding:6px 0 10px' }, t('noRoutines')));
    state.routines.forEach((r, i) => {
      const ex = BY_ID[r.id]; if (!ex) return;
      box.append(h('div', { class: 'rrow' },
        h('span', { class: 'mini' }, figure(ex)),
        h('button', { type: 'button', class: 'rtxt', onclick: () => openRoutineForm(Object.assign({}, r), i) }, h('b', null, nameOf(ex)), h('small', null, routineText(r))),
        h('button', { type: 'button', class: 'ib del', id: 'rdel-' + i, 'aria-label': t('remove'), onclick: () => { state.routines.splice(i, 1); save(); render(); } }, ic(I.x))));
    });
    const quick = [
      { id: 'walk', pos: 'end', amount: 10, days: 'all', en: '+ Incline walk 10 min after every workout', de: '+ 10 Min Gehen mit Steigung nach jedem Training' },
      { id: 'bike', pos: 'start', amount: 5, days: 'all', en: '+ Bike 5 min before every workout', de: '+ 5 Min Rad vor jedem Training' },
      { id: 'plank', pos: 'end', amount: 2, reps: '45 s', days: 'all', en: '+ Plank 2 × 45 s at the end', de: '+ Unterarmstütz 2 × 45 s am Ende' }
    ].filter(qk => !state.routines.some(r => r.id === qk.id && r.pos === qk.pos));
    const qb = h('div', { class: 'quick' });
    for (const qk of quick) qb.append(h('button', { type: 'button', class: 'chip', id: 'quick-' + qk.id, onclick: () => { state.routines.push({ id: qk.id, pos: qk.pos, amount: qk.amount, reps: qk.reps || '12', days: qk.days }); save(); render(); toast(t('saved')); } }, L(qk)));
    box.append(qb, h('button', { type: 'button', class: 'btn ghost', id: 'add-routine', style: 'margin-top:10px', onclick: () => openPicker(null, null, 'routine') }, '+ ' + t('routineOther')));
    return box;
  }
  function openRoutineForm(r, index) {
    const ex = BY_ID[r.id];
    const p = prof();
    const body = h('div', null);
    const draw = () => {
      body.innerHTML = '';
      body.append(h('div', { class: 'ehead', style: 'margin-bottom:14px' }, h('span', { class: 'mini' }, figure(ex)), h('div', { class: 'ename' }, h('b', null, nameOf(ex)), h('small', null, L(SM[ex.sm])))));
      const form = h('div', { class: 'form', style: 'padding-block:0 10px' });
      form.append(h('div', { class: 'q' }, h('span', { class: 'ql' }, t('when')), segment('rpos', [['start', t('atStart')], ['end', t('atEnd')]], r.pos, v => { r.pos = v; draw(); })));
      if (ex.cardio) form.append(h('div', { class: 'q' }, h('span', { class: 'ql' }, t('minutes')), segment('ramt', [5, 10, 15, 20, 30].map(v => [v, String(v)]), r.amount, v => { r.amount = +v; draw(); })));
      else {
        form.append(h('div', { class: 'q' }, h('span', { class: 'ql' }, t('sets')), segment('ramt', [1, 2, 3, 4].map(v => [v, String(v)]), r.amount, v => { r.amount = +v; draw(); })));
        const ri = h('input', { class: 'search', id: 'rreps', value: r.reps || '12' }); ri.addEventListener('change', () => { r.reps = ri.value.trim() || '12'; });
        form.append(h('div', { class: 'q' }, h('span', { class: 'ql' }, t('reps')), ri));
      }
      const dayOpts = [['all', t('everyWorkout')]].concat(Array.from({ length: p.days }, (_, i) => [i, `${t('day')} ${i + 1}`]));
      const sel = r.days === 'all' ? ['all'] : r.days;
      const ds = h('div', { class: 'seg', id: 'rdays' });
      for (const [v, lab] of dayOpts) ds.append(h('button', { type: 'button', 'aria-pressed': sel.includes(v), onclick: () => {
        if (v === 'all') r.days = 'all';
        else { let arr = r.days === 'all' ? [] : r.days.slice(); arr = arr.includes(v) ? arr.filter(x => x !== v) : arr.concat(v).sort(); r.days = arr.length ? arr : 'all'; }
        draw();
      } }, lab));
      form.append(h('div', { class: 'q' }, h('span', { class: 'ql' }, t('which')), ds));
      form.append(h('button', { type: 'button', class: 'btn accent', id: 'rsave', onclick: () => {
        const ri = document.getElementById('rreps'); if (ri) r.reps = ri.value.trim() || '12';
        if (index == null) state.routines.push(r); else state.routines[index] = r;
        save(); closeSheet(); render(); toast(t('saved'));
      } }, t('save')));
      body.append(form);
    };
    draw();
    openSheet(t('routine'), body, 'routine-form');
  }

  // ---------- library ----------
  function renderLibrary() {
    const root = h('div', { class: 'wrap', id: 'library' });
    const ui = state.ui;
    ui.libGroup = ui.libGroup || 'all'; ui.libEq = ui.libEq || 'all'; ui.libSrc = ui.libSrc || 'all';
    const count = h('span', { class: 'pill mono', id: 'lib-count' });
    root.append(h('div', { class: 'top' }, h('h2', null, t('library')), count));
    const q = h('input', { class: 'search', id: 'lib-search', type: 'search', placeholder: t('l_search'), 'aria-label': t('search'), value: ui.libQ || '' });
    const sChips = h('div', { class: 'chips', id: 'lib-src', style: 'margin-top:12px' });
    const gChips = h('div', { class: 'chips', id: 'lib-groups', style: 'margin-top:8px' });
    const eChips = h('div', { class: 'chips', id: 'lib-eq', style: 'margin-top:8px' });
    const list = h('div', { id: 'lib-list' });
    let limit = PAGE;
    const SRCS = [['all', t('all')], ['fav', t('l_favs')], ['anim', t('l_anim')], ['satz', 'Satz'], ['repdb', 'RepDB'], ['fedb', 'Free Exercise DB']];
    const pass = ex => {
      const s = ui.libSrc;
      if (s === 'fav' && !isFav(ex.id)) return false;
      if (s === 'anim' && !(ex.m && MOT[ex.m])) return false;
      if ((s === 'satz' || s === 'repdb' || s === 'fedb') && srcOf(ex) !== s) return false;
      if (ui.libGroup !== 'all' && SM[ex.sm].g !== ui.libGroup) return false;
      if (ui.libEq !== 'all' && ex.cat !== ui.libEq) return false;
      return matches(ex, ui.libQ);
    };
    const chipRow = (box, items, cur, set) => { box.innerHTML = ''; for (const [k, lbl] of items) box.append(h('button', { type: 'button', class: 'chip', id: box.id + '-' + k, 'aria-pressed': cur === k, onclick: () => { set(k); limit = PAGE; save(); draw(); } }, lbl)); };
    const draw = () => {
      chipRow(sChips, SRCS, ui.libSrc, k => { ui.libSrc = k; });
      chipRow(gChips, [['all', t('all')], ...Object.keys(GROUPS).map(g => [g, L(GROUPS[g])])], ui.libGroup, k => { ui.libGroup = k; });
      chipRow(eChips, [['all', t('all')], ...Object.keys(EQUIP).map(c => [c, L(EQUIP[c])])], ui.libEq, k => { ui.libEq = k; });
      const hits = LIST.filter(pass);
      count.textContent = hits.length === LIST.length ? String(LIST.length) : `${hits.length} / ${LIST.length}`;
      list.innerHTML = '';
      if (!hits.length) { list.append(h('div', { class: 'empty' }, ui.libSrc === 'fav' && !state.favs.length ? t('l_noFavs') : t('l_none'))); return; }
      list.append(exGroups(hits, limit, ex => openDetail(ex), () => { limit += PAGE; draw(); }, 'lib-more'));
      FIG.sweep();
    };
    q.addEventListener('input', () => { ui.libQ = q.value; limit = PAGE; draw(); });
    root.append(q, sChips, gChips, eChips, list);
    draw();
    root.append(sourceCredits());
    return root;
  }
  const PAGE = 60;
  // grouped by muscle, at most `limit` rows, then a button for the rest
  function exGroups(hits, limit, onPick, onMore, moreId, rowOf) {
    const box = h('div');
    const bySm = {}, keys = [];
    for (const ex of hits) { if (!bySm[ex.sm]) { bySm[ex.sm] = []; keys.push(ex.sm); } bySm[ex.sm].push(ex); }
    let shown = 0;
    for (const sm of keys) {
      if (shown >= limit) break;
      const items = bySm[sm].slice(0, limit - shown); shown += items.length;
      const g = h('div', { class: 'lib-group' }, h('h3', null, L(SM[sm]), h('span', null, String(bySm[sm].length))));
      const rows = h('div', { class: 'rows' });
      for (const ex of items) rows.append(rowOf ? rowOf(ex) : exRow(ex, onPick));
      g.append(rows); box.append(g);
    }
    if (hits.length > shown) box.append(h('button', { type: 'button', class: 'btn ghost more', id: moreId, onclick: onMore }, t('l_more').replace('{n}', hits.length - shown)));
    return box;
  }
  function exRow(ex, onPick) {
    const src = srcOf(ex);
    return h('button', { type: 'button', class: 'row', id: 'lib-' + ex.id.replace(/[^\w-]/g, '_'), onclick: () => onPick(ex) },
      h('span', { class: 'mini' }, figure(ex)),
      h('span', null, h('b', null, nameOf(ex), isFav(ex.id) ? h('span', { class: 'fav-mark', 'aria-label': t('l_fav') }, ic(I.star)) : null),
        h('small', null, L(EQUIP[ex.cat]) + (src !== 'satz' ? ', ' + SRC_NAME[src] : ex.m && MOT[ex.m] ? ', ' + t('l_animShort') : ''))),
      h('span', { class: 'badge' }, ex.lvl === 2 ? t('int') : t('beg')));
  }
  function sourceCredits() {
    const box = h('div', { class: 'credits' });
    box.append(RDB.ready() ? credit('repdb') : h('p', { class: 'credit' }, rdbFailed ? t('rdbOffline') : t('loadingData')));
    if (FE.ready()) box.append(credit('fedb'));
    return box;
  }

  // ---------- progress ----------
  // ---------- Fortschritt (analytics) ----------
  const RANGES = [['4w', 4], ['12w', 12], ['6m', 26], ['all', 0]];
  const MON = { en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], de: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'] };
  // Epley estimate of the one-rep max; a single rep is the max itself, long sets are capped at 15 reps
  const e1rm = (kg, reps) => (kg > 0 && reps > 0 ? (reps === 1 ? kg : kg * (1 + Math.min(reps, 15) / 30)) : 0);
  const addDays = (dstr, n) => { const d = new Date(dstr + 'T12:00:00'); d.setDate(d.getDate() + n); return iso(d); };
  const weeksBetween = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 6048e5);
  const r1 = x => Math.round(x * 10) / 10;
  const f1 = x => fmtKg(String(r1(x)));
  const signed = (d, f) => (d > 0 ? '+' : d < 0 ? '−' : '±') + f(Math.abs(d));
  function sessionMinutes(s) {
    if (+s.min > 0) return +s.min;
    if (s.t0 && s.t1 && s.t1 - s.t0 >= 5 * 60000) return Math.round((s.t1 - s.t0) / 60000);
    return 0;
  }
  // one pass over the log: totals per session, best set and estimated 1RM per exercise, sets per muscle group
  function sessionRows() {
    const rows = [];
    for (const k of Object.keys(state.log).sort()) {
      const s = state.log[k]; if (!sessionHasWork(s)) continue;
      const row = { k, d: k.split('#')[0], sets: 0, vol: 0, min: sessionMinutes(s), ex: {}, groups: {} };
      for (const [id, arr] of Object.entries(s.sets)) {
        const done = arr.filter(isDoneSet); if (!done.length) continue;
        const e = { sets: done.length, vol: 0, top: null, e1: 0 };
        for (const x of done) {
          const kg = +x.kg || 0, reps = +x.reps || 0;
          e.vol += kg * reps;
          if (kg > 0 && (!e.top || kg > e.top.kg || (kg === e.top.kg && reps > e.top.reps))) e.top = { kg, reps };
          e.e1 = Math.max(e.e1, e1rm(kg, reps));
        }
        row.sets += done.length; row.vol += e.vol; row.ex[id] = e;
        const ex = BY_ID[id];
        if (ex && !ex.cardio) { const g = SM[ex.sm].g; row.groups[g] = (row.groups[g] || 0) + done.length; }
      }
      rows.push(row);
    }
    return rows;
  }
  function progRange(rows) {
    const key = RANGES.some(r => r[0] === state.ui.progRange) ? state.ui.progRange : '12w';
    const mon = thisMonday();
    let n = RANGES.find(r => r[0] === key)[1];
    if (!n) n = Math.max(4, (rows.length ? weeksBetween(mondayOf(rows[0].d), mon) : 0) + 1);
    const from = addDays(mon, -7 * (n - 1));
    return { key, n, mon, from, prevFrom: addDays(from, -7 * n) };
  }
  // chart buckets: weeks up to half a year, months beyond
  function buckets(R) {
    const out = [];
    if (R.n <= 26) {
      for (let i = 0; i < R.n; i++) { const a = addDays(R.from, 7 * i); out.push({ a, b: addDays(a, 7), label: ddmm(a), now: a === R.mon, weeks: 1 }); }
      return { list: out, unit: 'week' };
    }
    let y = +R.from.slice(0, 4), m = +R.from.slice(5, 7);
    const end = today().slice(0, 7);
    for (;;) {
      const a = `${y}-${pad2(m)}-01`, ny = m === 12 ? y + 1 : y, nm = m === 12 ? 1 : m + 1, b = `${ny}-${pad2(nm)}-01`;
      const a2 = a < R.from ? R.from : a;
      out.push({ a: a2, b, label: MON[lang()][m - 1], now: a.slice(0, 7) === end, weeks: (new Date(b + 'T12:00:00') - new Date(a2 + 'T12:00:00')) / 6048e5 });
      if (a.slice(0, 7) >= end) break;
      y = ny; m = nm;
    }
    return { list: out, unit: 'month' };
  }
  // weeks in a row that met the planned number of workouts (this week counts once it is met)
  function streaks(rows) {
    const per = {}; rows.forEach(r => { const m = mondayOf(r.d); per[m] = (per[m] || 0) + 1; });
    const need = +state.profile.days || 3, mon = thisMonday();
    let cur = 0, m = (per[mon] || 0) >= need ? mon : addDays(mon, -7);
    while ((per[m] || 0) >= need) { cur++; m = addDays(m, -7); }
    let best = 0, run = 0;
    const ms = Object.keys(per).sort();
    if (ms.length) for (let x = ms[0]; x <= mon; x = addDays(x, 7)) { if ((per[x] || 0) >= need) { run++; best = Math.max(best, run); } else run = 0; }
    return { cur, best, per, need };
  }

  function renderProgress() {
    const root = h('div', { class: 'wrap', id: 'progress' });
    const rows = sessionRows();
    const R = progRange(rows);
    const range = h('div', { class: 'seg sm range', role: 'group', 'aria-label': t('rangeLbl') }, RANGES.map(([k]) => h('button', { type: 'button', id: 'prog-range-' + k, 'aria-pressed': R.key === k,
      onclick: () => { state.ui.progRange = k; save(); render(true); const b = document.getElementById('prog-range-' + k); if (b) b.focus({ preventScroll: true }); } }, t('r_' + k))));
    root.append(h('div', { class: 'top' }, h('h2', null, t('progress'))), range);

    const inR = rows.filter(r => r.d >= R.from), prev = rows.filter(r => r.d >= R.prevFrom && r.d < R.from);
    const sum = (a, f) => a.reduce((x, r) => x + f(r), 0);
    const timed = inR.filter(r => r.min > 0), prevTimed = prev.filter(r => r.min > 0);
    const avgMin = timed.length ? Math.round(sum(timed, r => r.min) / timed.length) : 0;
    const hasPrev = prev.length > 0 && R.key !== 'all';
    const cmp = (cur, old, f) => (hasPrev ? h('small', { class: 'cmp' }, `${signed(cur - old, f)} ${t('vsPrev')}`) : null);
    const st = (v, l, c) => { const el = stat(v, l); if (c) el.append(c); return el; };
    root.append(h('div', { class: 'stats four', id: 'prog-stats' },
      st(String(inR.length), t('trainingsWord'), cmp(inR.length, prev.length, String)),
      st(String(sum(inR, r => r.sets)), t('setsWord'), cmp(sum(inR, r => r.sets), sum(prev, r => r.sets), String)),
      st(fmtVol(sum(inR, r => r.vol)), t('a_volume'), cmp(sum(inR, r => r.vol), sum(prev, r => r.vol), fmtVol)),
      st(avgMin ? `${avgMin} ${t('min')}` : '–', t('a_avgMin'), avgMin && prevTimed.length && hasPrev ? cmp(avgMin, Math.round(sum(prevTimed, r => r.min) / prevTimed.length), x => `${x} ${t('min')}`) : null)));
    if (!rows.length) { root.append(h('div', { class: 'panel' }, h('div', { class: 'empty' }, t('noData')))); return root; }

    // training calendar and streak
    const S = streaks(rows);
    const calWeeks = Math.max(12, Math.min(26, R.n));
    root.append(h('section', { class: 'panel', id: 'prog-cal' },
      h('div', { class: 'ph-h' }, h('h3', null, t('a_cal')), h('span', null, t('a_since').replace('{d}', ddmm(addDays(R.mon, -7 * (calWeeks - 1)))))),
      calendar(rows, calWeeks),
      h('div', { class: 'streak' },
        h('div', null, h('b', null, String(S.cur)), h('span', null, t('a_streak').replace('{n}', S.need))),
        h('div', null, h('b', null, String(S.best)), h('span', null, t('a_bestStreak'))))));

    // findings computed from the log, never more than four
    const firstMon = mondayOf(rows[0].d);
    const avgFrom = R.from > firstMon ? R.from : firstMon;
    const full = weeksBetween(avgFrom, R.mon);
    const avgRows = full > 0 ? rows.filter(r => r.d >= avgFrom && r.d < R.mon) : rows.filter(r => r.d >= R.mon);
    const avgWeeks = Math.max(1, full);
    const groupAvg = {};
    avgRows.forEach(r => { for (const g in r.groups) groupAvg[g] = (groupAvg[g] || 0) + r.groups[g]; });
    for (const g in groupAvg) groupAvg[g] /= avgWeeks;
    const rec = records();
    const prsIn = rec.events.filter(e => !e.first && e.d >= R.from);
    const exRows = id => inR.filter(r => r.ex[id] && r.ex[id].e1 > 0);
    const liftIds = [...new Set(inR.flatMap(r => Object.keys(r.ex)))].filter(id => BY_ID[id] && !BY_ID[id].cardio && exRows(id).length);
    const ins = [];
    let gain = null;
    for (const id of liftIds) { const a = exRows(id); if (a.length < 2) continue; const d = a[a.length - 1].ex[id].e1 - a[0].ex[id].e1; if (d > 0.5 && (!gain || d > gain.d)) gain = { id, d, from: a[0].d }; }
    if (gain) ins.push({ i: I.trend, c: 'up', txt: t('a_insGain').replace('{ex}', nameOf(BY_ID[gain.id])).replace('{x}', f1(gain.d)).replace('{d}', ddmm(gain.from)) });
    const gaps = Object.keys(TARGETS).map(g => ({ g, v: groupAvg[g] || 0, tg: TARGETS[g] })).filter(x => x.v < x.tg * 0.7).sort((a, b) => a.v / a.tg - b.v / b.tg);
    if (gaps.length && avgRows.length) ins.push({ i: I.target, c: 'warn', txt: t('a_insMuscle').replace('{m}', L(GROUPS[gaps[0].g])).replace('{n}', f1(gaps[0].v)).replace('{t}', gaps[0].tg) });
    const stall = liftIds.map(id => ({ id, a: exRows(id) })).filter(x => x.a.length >= 4).find(x => {
      const before = Math.max(...x.a.slice(0, -3).map(r => r.ex[x.id].e1)), last3 = Math.max(...x.a.slice(-3).map(r => r.ex[x.id].e1));
      return last3 <= before;
    });
    if (stall) ins.push({ i: I.flat, c: '', txt: t('a_insStall').replace('{ex}', nameOf(BY_ID[stall.id])) });
    if (full > 0) {
      const planned = (+state.profile.days || 3) * full, doneN = avgRows.length;
      ins.push({ i: I.plan, c: doneN >= planned ? 'up' : '', txt: t('a_insPlan').replace('{p}', Math.min(100, Math.round(100 * doneN / planned))).replace('{a}', doneN).replace('{b}', planned) });
    }
    if (prsIn.length) ins.push({ i: I.trophy, c: 'pr', txt: (prsIn.length === 1 ? t('a_insPr1') : t('a_insPr')).replace('{n}', prsIn.length) });
    root.append(h('section', { class: 'panel', id: 'prog-insights' }, h('div', { class: 'ph-h' }, h('h3', null, t('a_insights'))),
      ins.length ? h('ul', { class: 'ins' }, ins.slice(0, 4).map(x => h('li', null, h('span', { class: 'ic ' + x.c }, ic(x.i)), h('span', null, x.txt))))
        : h('p', { class: 'muted', style: 'margin:0;font-size:14px' }, t('a_insNone'))));

    // one exercise over time
    const exIds = liftIds.filter(id => inR.some(r => r.ex[id] && r.ex[id].top)).sort((a, b) => exRows(b).length - exRows(a).length);
    if (exIds.length) {
      if (!exIds.includes(state.ui.progEx)) state.ui.progEx = exIds[0];
      if (!['e1', 'top', 'vol'].includes(state.ui.progM)) state.ui.progM = 'e1';
      const sel = h('select', { id: 'prog-ex', 'aria-label': t('exProgress') }, exIds.map(id => h('option', { value: id, selected: id === state.ui.progEx }, nameOf(BY_ID[id]))));
      const mseg = h('div', { class: 'seg sm', role: 'group', 'aria-label': t('a_metric') });
      const holder = h('div'), figs = h('div', { class: 'figs' }), cap = h('p', { class: 'cap' }), tbl = h('div', { class: 'tblw' });
      const draw = () => {
        const id = state.ui.progEx, m = state.ui.progM;
        mseg.innerHTML = '';
        for (const k of ['e1', 'top', 'vol']) mseg.append(h('button', { type: 'button', id: 'prog-m-' + k, 'aria-pressed': m === k, onclick: () => { state.ui.progM = k; save(); draw(); document.getElementById('prog-m-' + k).focus(); } }, t('a_m_' + k)));
        const prDays = new Set(rec.events.filter(e => e.id === id && !e.first).map(e => e.d));
        const a = inR.filter(r => r.ex[id] && r.ex[id].top);
        const val = e => (m === 'e1' ? r1(e.e1) : m === 'top' ? e.top.kg : Math.round(e.vol));
        const fmt = m === 'vol' ? fmtVol : x => `${f1(x)} kg`;
        const pts = a.map(r => ({ d: r.d, v: val(r.ex[id]), mark: m !== 'vol' && prDays.has(r.d) }));
        const ch = lineChart(pts, { fmt: m === 'vol' ? fmtVol : f1, label: `${nameOf(BY_ID[id])}, ${t('a_m_' + m)}` });
        holder.innerHTML = ''; holder.append(ch.svg);
        const vs = pts.map(p => p.v), last = pts[pts.length - 1];
        figs.innerHTML = '';
        figs.append(h('div', null, h('b', null, fmt(Math.max(...vs))), h('span', null, t('a_best'))),
          h('div', null, h('b', null, pts.length > 1 ? signed(last.v - pts[0].v, fmt) : '–'), h('span', null, t('a_change'))),
          h('div', null, h('b', null, fmt(last.v)), h('span', null, t('a_lastSess').replace('{d}', ddmm(last.d)))));
        cap.textContent = [m === 'e1' ? t('a_e1Help') : '', ch.y0 > 0 ? t('a_axisFrom').replace('{x}', fmt(ch.y0)) : '', prDays.size && m !== 'vol' ? t('a_dotPr') : ''].filter(Boolean).join(' ');
        tbl.innerHTML = '';
        tbl.append(h('table', { class: 'tbl' }, h('thead', null, h('tr', null, h('th', null, t('a_date')), h('th', null, t('a_m_top')), h('th', { class: 'num' }, t('setsWord')), h('th', { class: 'num' }, t('a_m_e1')))),
          h('tbody', null, a.slice(-5).reverse().map(r => { const e = r.ex[id]; return h('tr', null, h('td', null, ddmm(r.d)), h('td', null, `${fmtKg(e.top.kg)} kg × ${e.top.reps || '–'}`), h('td', { class: 'num' }, String(e.sets)), h('td', { class: 'num' }, e.e1 ? f1(e.e1) : '–')); }))));
      };
      sel.addEventListener('change', () => { state.ui.progEx = sel.value; save(); draw(); });
      draw();
      root.append(h('section', { class: 'panel', id: 'prog-chart' }, h('div', { class: 'ph-h' }, h('h3', null, t('a_exercise'))), h('div', { class: 'exsel' }, sel), mseg, holder, cap, figs, tbl));
    } else root.append(h('section', { class: 'panel', id: 'prog-chart' }, h('div', { class: 'ph-h' }, h('h3', null, t('a_exercise'))), h('p', { class: 'muted', style: 'margin:0;font-size:14px' }, t('a_noneInRange'))));

    const today0 = Object.keys(state.log).find(k => k.startsWith(today() + '#') && sessionHasWork(state.log[k]));
    if (today0) {
      const d = week()[+today0.split('#')[1]];
      if (d) root.append(h('button', { type: 'button', class: 'btn big', id: 'share-workout', style: 'margin-top:16px', onclick: () => shareWorkout(d) }, ic(I.share), t('shareWorkout')));
    }

    // volume and workouts per week (or month)
    const B = buckets(R);
    const inB = (r, b) => r.d >= b.a && r.d < b.b;
    const volData = B.list.map(b => ({ label: b.label, now: b.now, v: sum(rows.filter(r => inB(r, b)), r => r.vol) }));
    const fullVol = volData.filter(x => !x.now), avgVol = fullVol.length ? sum(fullVol, x => x.v) / fullVol.length : 0;
    root.append(h('section', { class: 'panel', id: 'prog-volume' },
      h('div', { class: 'ph-h' }, h('h3', null, B.unit === 'week' ? t('a_volWeek') : t('a_volMonth')), avgVol ? h('span', null, t('a_avg').replace('{x}', fmtVol(avgVol))) : null),
      bars(volData, { fmt: fmtVol, label: B.unit === 'week' ? t('a_volWeek') : t('a_volMonth') })));
    const days = +state.profile.days || 3;
    const cntData = B.list.map(b => ({ label: b.label, now: b.now, v: rows.filter(r => inB(r, b)).length }));
    const tgt = B.unit === 'week' ? days : Math.round(days * 4.35);
    root.append(h('section', { class: 'panel', id: 'prog-weeks' },
      h('div', { class: 'ph-h' }, h('h3', null, B.unit === 'week' ? t('perWeek') : t('a_perMonth')), h('span', null, B.unit === 'week' ? `${S.per[R.mon] || 0}/${days} ${t('thisWeek')}` : t('a_lineTarget'))),
      bars(cntData, { target: tgt, fmt: String, label: t('perWeek') })));

    // muscle balance, weekly average against the minimum
    root.append(h('section', { class: 'panel', id: 'prog-muscles' }, h('div', { class: 'ph-h' }, h('h3', null, t('a_muscleAvg')), h('span', null, t('lineMin'))), volBars(groupAvg, f1)));

    // records
    const bests = Object.values(rec.best).filter(x => BY_ID[x.id]).sort((a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : 0)).slice(0, 8);
    if (bests.length) {
      root.append(h('div', { class: 'sec-row' }, h('h3', { class: 'sec-h' }, t('bests')), prsIn.length ? h('span', { class: 'muted' }, t('a_inRange').replace('{n}', prsIn.length)) : null));
      for (const x of bests) root.append(h('div', { class: 'pr' }, h('span', { class: 'ic' }, ic(I.trophy)), h('span', null, nameOf(BY_ID[x.id]), h('small', null, ddmm(x.d))), h('b', null, `${fmtKg(x.kg)} kg × ${x.reps || '–'}`)));
    }
    return root;
  }

  // sets per day as a calendar: one column per week, Monday on top, shade by quartile of the user's own days
  function calendar(rows, weeksN) {
    const mon = thisMonday(), start = addDays(mon, -7 * (weeksN - 1)), td = today();
    const byDay = {}; rows.forEach(r => { byDay[r.d] = (byDay[r.d] || 0) + r.sets; });
    const vals = Object.values(byDay).sort((a, b) => a - b);
    const q = p => vals[Math.min(vals.length - 1, Math.floor(p * vals.length))] || 1;
    const t1 = q(0.25), t2 = q(0.5), t3 = q(0.75);
    const lvl = v => (!v ? 0 : v <= t1 ? 1 : v <= t2 ? 2 : v <= t3 ? 3 : 4);
    let n = 0;
    const grid = h('div', { class: 'cal', style: `--weeks:${weeksN}` });
    for (let w = 0; w < weeksN; w++) for (let d = 0; d < 7; d++) {
      const day = addDays(start, 7 * w + d), v = day <= td ? byDay[day] || 0 : 0;
      if (v) n++;
      grid.append(h('i', { class: `l${lvl(v)}${day === td ? ' td' : ''}${day > td ? ' fut' : ''}`, title: v ? `${ddmm(day)}: ${v} ${t('sets')}` : ddmm(day) }));
    }
    const wd = WD[lang()];
    return h('div', { class: 'calw', role: 'img', 'aria-label': t('a_calAria').replace('{n}', n).replace('{w}', weeksN) },
      h('div', { class: 'cal-wd', 'aria-hidden': 'true' }, wd.map((x, i) => h('span', null, i % 2 ? '' : x))),
      grid,
      h('div', { class: 'cal-key', 'aria-hidden': 'true' }, h('span', null, t('a_less')), [0, 1, 2, 3, 4].map(i => h('i', { class: 'l' + i })), h('span', null, t('a_more'))));
  }

  const SVGNS = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs, parent) { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  function niceStep(span) { const raw = span / 3, p = Math.pow(10, Math.floor(Math.log10(raw || 1))), m = raw / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
  // bars from zero, at most 24 units thick; values on the current and the highest bar
  function bars(data, opts) {
    const W = 320, H = 150, pt = 18, pb = 20;
    const max = Math.max(opts.target || 0, ...data.map(d => d.v), 1);
    const s = svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart', role: 'img', 'aria-label': opts.label });
    const y = v => pt + (H - pt - pb) * (1 - v / max);
    const slot = W / data.length, bw = Math.min(24, slot * 0.7);
    svg('line', { x1: 0, x2: W, y1: y(0), y2: y(0), class: 'grid' }, s);
    const hi = data.reduce((a, d, i) => (d.v > data[a].v ? i : a), 0);
    const every = Math.ceil(data.length / 7);
    data.forEach((d, i) => {
      const x = i * slot + (slot - bw) / 2;
      if (d.v) svg('rect', { x, y: y(d.v), width: bw, height: y(0) - y(d.v), rx: 2, class: 'barc' + (d.now ? ' now' : '') }, s);
      if (d.v && (data.length <= 8 || d.now || i === hi)) { const tv = svg('text', { x: x + bw / 2, y: y(d.v) - 5, 'text-anchor': 'middle', class: 'val' + (d.now ? ' now' : '') }, s); tv.textContent = opts.fmt(d.v); }
      if ((data.length - 1 - i) % every === 0) { const tx = svg('text', { x: x + bw / 2, y: H - 4, 'text-anchor': 'middle', class: 'ax' }, s); tx.textContent = d.label; }
    });
    if (opts.target) svg('line', { x1: 0, x2: W, y1: y(opts.target), y2: y(opts.target), class: 'tg' }, s);
    return s;
  }
  // one series over time on a date axis; ringed points are records, the filled point is the latest
  function lineChart(pts, opts) {
    const W = 320, H = 180, pl = 40, pr = 14, pt = 16, pb = 22;
    const vs = pts.map(p => p.v), lo = Math.min(...vs), hi = Math.max(...vs);
    const step = niceStep(Math.max(hi - lo, hi * 0.15, 1));
    let y0 = Math.floor(lo / step) * step; if (y0 === lo && y0 > 0) y0 -= step; if (y0 < 0) y0 = 0;
    let y1 = Math.ceil(hi / step) * step; if (y1 <= y0) y1 = y0 + step;
    const s = svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart line', role: 'img', 'aria-label': opts.label });
    const y = v => pt + (H - pt - pb) * (1 - (v - y0) / (y1 - y0));
    const ts = pts.map(p => new Date(p.d + 'T12:00:00').getTime()), t0 = ts[0], tN = ts[ts.length - 1];
    const x = i => (pts.length === 1 ? (pl + W - pr) / 2 : pl + (W - pl - pr) * (ts[i] - t0) / ((tN - t0) || 1));
    for (let v = y0; v <= y1 + 1e-9; v += step) {
      svg('line', { x1: pl, x2: W, y1: y(v), y2: y(v), class: 'grid' }, s);
      const tl = svg('text', { x: 0, y: y(v) + 3, class: 'ax' }, s); tl.textContent = opts.fmt(v);
    }
    if (pts.length > 1) svg('path', { d: pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(''), class: 'ln' }, s);
    pts.forEach((p, i) => { if (p.mark && i < pts.length - 1) svg('circle', { cx: x(i), cy: y(p.v), r: 4, class: 'mk' }, s); });
    const li = pts.length - 1;
    svg('circle', { cx: x(li), cy: y(pts[li].v), r: 5, class: 'mk now' }, s);
    const d0 = svg('text', { x: pl, y: H - 4, class: 'ax' }, s); d0.textContent = ddmm(pts[0].d);
    if (pts.length > 1) { const d1 = svg('text', { x: W - pr, y: H - 4, 'text-anchor': 'end', class: 'ax' }, s); d1.textContent = ddmm(pts[li].d); }
    return { svg: s, y0 };
  }

  // ---------- settings ----------
  function renderSettings() {
    const p = prof();
    const root = h('div', { class: 'wrap', id: 'profile' });
    root.append(h('div', { class: 'top' }, h('h2', null, t('profile'))));
    root.append(h('div', { class: 'phead' }, h('span', { class: 'avatar lg' }, initial()),
      h('div', { class: 'tx' }, h('b', null, p.name || t('athlete')), h('span', null, `${t('perWeekShort').replace('{n}', p.days)}, ${L(GOALS[p.goal])}`)),
      h('button', { type: 'button', class: 'btn-s', id: 'edit-profile', onclick: openProfileForm }, ic(I.edit), t('editInPlan'))));

    root.append(h('h3', { class: 'sec-h' }, t('trainingSect')));
    const sp = SPLITS[SPLITS[p.split] && SPLITS[p.split].days.includes(+p.days) ? p.split : 'auto'];
    const wds = weekdays(p).slice().sort((a, b) => a - b).map(i => WD[lang()][i]).join(', ');
    const row = (k, v, id) => h('button', { type: 'button', class: 'gi', id, onclick: openProfileForm }, h('span', null, k), h('span', { class: 'v' }, v), chev());
    root.append(h('div', { class: 'glist' },
      row(t('goal'), L(GOALS[p.goal]), 'pf-goal'), row(t('trainDays'), wds, 'pf-days'), row(t('timeWindow'), `${p.tmin}–${p.tmax} ${t('min')}`, 'pf-time'),
      row(t('split'), L(sp), 'pf-split'), row(t('level'), t(p.level), 'pf-level'), row(t('bw'), p.bw ? fmtKg(p.bw) + ' kg' : '–', 'pf-bw')));
    root.append(renderRoutines());

    root.append(h('h3', { class: 'sec-h' }, t('appSect')));
    root.append(h('div', { class: 'glist' },
      h('div', { class: 'gi col' }, h('span', null, t('lang')), segment('applang', [['de', 'Deutsch'], ['en', 'English']], lang(), v => { state.profile.lang = v; save(); render(true); })),
      h('div', { class: 'gi col' }, h('span', null, t('theme')), segment('theme', [['dark', t('dark')], ['light', t('light')], ['auto', t('system')]], state.theme || 'dark', v => { state.theme = v; save(); applyTheme(); render(true); }))));

    root.append(h('h3', { class: 'sec-h' }, t('dataSect')));
    let armed = false;
    const del = h('button', { type: 'button', class: 'gi danger', id: 'delete-all' }, t('resetAll'));
    del.addEventListener('click', () => {
      if (!armed) { armed = true; del.textContent = t('resetSure'); setTimeout(() => { armed = false; del.textContent = t('resetAll'); }, 4000); return; }
      try { localStorage.removeItem(KEY); } catch (e) { }
      stopRest();
      state = { profile: null, edits: {}, routines: [], log: {}, deload: {}, exCache: {}, ui: { tab: 'train', day: null } }; render(); window.scrollTo(0, 0);
    });
    root.append(h('div', { class: 'glist' },
      h('div', { class: 'gi col' }, h('span', { class: 'muted', style: 'font-size:14px' }, t('backupHelp')),
        h('div', { class: 'btn-row' }, h('button', { type: 'button', class: 'btn ghost', id: 'export', onclick: exportData }, t('exportBtn')),
          h('button', { type: 'button', class: 'btn ghost', id: 'import', onclick: () => importFile() }, t('importBtn')))),
      del));
    root.append(h('p', { class: 'muted', style: 'font-size:13px;margin:22px 2px 8px' }, t('install')));
    root.append(sourceCredits());
    root.append(h('p', { class: 'muted', style: 'font-size:12px;margin:0 0 20px' }, 'Satz v6'));
    return root;
  }
  function openProfileForm() { openSheet(t('adjust'), renderSetup(true), 'profile-form'); }
  function importFile() {
    const file = h('input', { type: 'file', accept: 'application/json,.json', id: 'import-file', hidden: true });
    file.addEventListener('change', () => {
      const f = file.files && file.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const d = JSON.parse(r.result);
          if (!d || d.app !== 'satz' || !d.data || typeof d.data !== 'object') throw new Error('bad');
          state = Object.assign({ profile: null, edits: {}, routines: [], log: {}, deload: {}, exCache: {}, ui: { tab: 'train' } }, d.data);
          state.ui = Object.assign({}, state.ui, { tab: 'train', wo: null, editing: false, setup: false, dayDate: null });
          for (const id in state.exCache || {}) { const ex = state.exCache[id]; if (!BY_ID[id] && ex && ex.id === id && SM[ex.sm]) { BY_ID[id] = ex; LIST.push(ex); } }
          save(); applyTheme(); render(); window.scrollTo(0, 0); toast(t('imported'));
        } catch (e) { toast(t('importFail')); }
        file.remove();
      };
      r.readAsText(f);
    });
    document.body.append(file);
    file.click();
  }

  function exportData() {
    const blob = new Blob([JSON.stringify({ app: 'satz', v: 1, exported: new Date().toISOString(), data: state }, null, 1)], { type: 'application/json' });
    const a = h('a', { href: URL.createObjectURL(blob), download: `satz-backup-${today()}.json` });
    document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    toast(t('exportedOk'));
  }

  // ---------- toast ----------
  let toastT = null;
  function toast(msg) {
    let el = document.getElementById('toast');
    if (!el) { el = h('div', { id: 'toast', class: 'toast', role: 'status' }); document.body.append(el); }
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 2600);
  }

  // ---------- rest timer ----------
  let tEnd = 0, tTotal = 0, tInt = null, rang = false, wake = null;
  const RC = 2 * Math.PI * 20;
  function timerEl() {
    let el = document.getElementById('timer');
    if (el) return el;
    el = h('div', { class: 'timer', id: 'timer', hidden: true, role: 'timer' },
      h('div', { class: 'in' },
        h('span', { style: 'display:contents', html: `<svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle class="bg" cx="24" cy="24" r="20"/><circle class="fg" id="tring" cx="24" cy="24" r="20" stroke-dasharray="${RC.toFixed(2)}" stroke-dashoffset="0"/></svg>` }),
        h('div', { class: 't', id: 'tt' }, '0:00'), h('div', { class: 'what', id: 'tw' }),
        h('button', { type: 'button', id: 'tplus', onclick: () => { tEnd += 15000; tTotal += 15; rang = false; el.classList.remove('over'); tick(); } }, t('plus15')),
        h('button', { type: 'button', id: 'tskip', onclick: stopRest }, t('go'))));
    document.body.append(el);
    return el;
  }
  const fmt = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + pad2(s % 60); };
  function startRest(sec, name, next) {
    const el = timerEl();
    el.querySelector('#tplus').textContent = t('plus15'); el.querySelector('#tskip').textContent = t('go');
    tTotal = sec; tEnd = Date.now() + sec * 1000; rang = false;
    el.hidden = false; el.classList.remove('over'); document.body.classList.add('timer-on');
    const tw = el.querySelector('#tw'); tw.innerHTML = ''; tw.append(h('span', null, next), h('small', null, name));
    clearInterval(tInt); tInt = setInterval(tick, 250); tick();
    try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(l => { wake = l; }).catch(() => { }); } catch (e) { }
  }
  function tick() {
    const el = timerEl();
    const left = (tEnd - Date.now()) / 1000;
    el.querySelector('#tt').textContent = left > 0 ? fmt(left) : t('go');
    el.querySelector('#tring').setAttribute('stroke-dashoffset', (RC * Math.min(1, Math.max(0, 1 - left / tTotal))).toFixed(2));
    if (left <= 0 && !rang) {
      rang = true; el.classList.add('over'); beep();
      el.querySelector('#tw').firstChild.textContent = t('restDone');
      setTimeout(() => { if (rang) stopRest(); }, 8000);
    }
  }
  function stopRest() {
    clearInterval(tInt); rang = false;
    const el = document.getElementById('timer'); if (el) el.hidden = true;
    document.body.classList.remove('timer-on');
    try { if (wake) { wake.release(); wake = null; } } catch (e) { }
  }

  let actx = null;
  function beep() {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.25].forEach(off => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.frequency.value = 880; o.connect(g); g.connect(actx.destination);
        const t0 = actx.currentTime + off; g.gain.setValueAtTime(0.18, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.2);
        o.start(t0); o.stop(t0 + 0.22);
      });
    } catch (e) { }
    try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) { }
  }
  // unlock audio on first touch (iOS)
  document.addEventListener('touchend', function once() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); } catch (e) { } document.removeEventListener('touchend', once); }, { passive: true });

  // ---------- share a plan (text + link with the plan in the URL hash) ----------
  const b64e = str => btoa(unescape(encodeURIComponent(str))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const b64d = str => decodeURIComponent(escape(atob(str.replace(/-/g, '+').replace(/_/g, '/'))));
  function planPayload() {
    const p = prof();
    return { v: 1, p: { goal: p.goal, level: p.level, days: +p.days, split: p.split, wdays: weekdays(p), tmin: p.tmin, tmax: p.tmax },
      d: week().map(d => d.items.filter(it => !it.fixed).map(it => [it.id, +it.sets || 1, String(it.reps), +it.rest || 0, perSetPlan(it) || planAt(it, 0), (it.main ? 1 : 0) | (it.finisher ? 2 : 0)])) };
  }
  function planText(onlyDay) {
    const p = prof(), w = week();
    const lines = [`Satz – ${t('myPlan')} (${L(GOALS[p.goal])}, ${p.days}× / ${t('weekWord')})`];
    for (const d of w) {
      if (onlyDay != null && d.i !== onlyDay) continue;
      lines.push('', `${t('day')} ${d.i + 1} · ${WD[lang()][d.wd]} – ${L(d)} (~${d.minutes} ${t('min')})`);
      for (const it of d.items) lines.push(`• ${nameOf(it.ex)} – ${rxText(it)}${it.rest && !it.ex.cardio ? ` · ${it.rest} s ${t('pause')}` : ''}`);
    }
    return lines.join('\n');
  }
  async function sharePlan(onlyDay) {
    const url = location.origin + location.pathname + '#plan=' + b64e(JSON.stringify(planPayload()));
    const text = planText(onlyDay);
    if (navigator.share) {
      try { await navigator.share({ title: 'Satz – ' + t('myPlan'), text, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(text + '\n\n' + url); toast(t('copied')); return; } catch (e) { }
    const ta = h('textarea', { class: 'search sharebox', readonly: true, rows: 10 });
    ta.value = text + '\n\n' + url;
    openSheet(t('sharePlan'), h('div', null, h('p', { class: 'muted' }, t('copyHere')), ta), 'share');
    ta.select();
  }
  function workoutText(day) {
    const sess = state.log[sessKey(today(), day.i)] || { sets: {} };
    const lines = [`Satz – ${L(day)} · ${new Date().toLocaleDateString(lang() === 'de' ? 'de-DE' : 'en-GB')}`, ''];
    let vol = 0, n = 0;
    for (const it of day.items) {
      const done = (sess.sets[it.id] || []).filter(isDoneSet);
      if (!done.length) continue;
      n += done.length;
      done.forEach(x => { vol += (+x.kg || 0) * (+x.reps || 0); });
      lines.push(`• ${nameOf(it.ex)}: ` + (it.ex.cardio ? `${done[0].reps || it.reps} ${t('minutes')}` : done.map(x => (x.kg ? fmtKg(x.kg) + '×' : '') + (x.reps || '–')).join(', ')));
    }
    lines.push('', `${n} ${t('sets')}${vol ? ` · ${Math.round(vol).toLocaleString(lang() === 'de' ? 'de-DE' : 'en-GB')} kg ${t('moved')}` : ''} 💪`);
    return lines.join('\n');
  }
  async function shareWorkout(day) {
    const text = workoutText(day);
    if (navigator.share) { try { await navigator.share({ title: 'Satz', text }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(text); toast(t('copied')); return; } catch (e) { }
    const ta = h('textarea', { class: 'search sharebox', readonly: true, rows: 10 }); ta.value = text;
    openSheet(t('shareWorkout'), h('div', null, h('p', { class: 'muted' }, t('copyHere')), ta), 'share'); ta.select();
  }
  function checkSharedPlan() {
    const m = location.hash.match(/^#plan=([A-Za-z0-9_-]+)$/);
    if (!m) return;
    const clear = () => { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; } };
    let pl;
    try {
      pl = JSON.parse(b64d(m[1]));
      if (!pl || pl.v !== 1 || !pl.p || !Array.isArray(pl.d) || !GOALS[pl.p.goal] || ![3, 4, 5, 6].includes(pl.d.length) || pl.d.length !== +pl.p.days) throw 0;
      if (!pl.d.every(items => Array.isArray(items) && items.length <= 30 && items.every(r => Array.isArray(r) && typeof r[0] === 'string' && r[0].length < 80))) throw 0;
      const w = pl.p.wdays;
      if (!(Array.isArray(w) && w.length === pl.d.length && w.every(x => Number.isInteger(x) && x >= 0 && x <= 6) && new Set(w).size === w.length)) pl.p.wdays = null;
      const tm = x => (Number.isFinite(+x) && +x >= 15 && +x <= 240 ? +x : null);
      pl.p.tmin = tm(pl.p.tmin) || 45; pl.p.tmax = Math.max(tm(pl.p.tmax) || 60, pl.p.tmin);
      if (!(SPLITS[pl.p.split] && SPLITS[pl.p.split].days.includes(pl.d.length))) pl.p.split = 'auto';
    }
    catch (e) { clear(); toast(t('badLink')); return; }
    const nm = id => (BY_ID[id] ? nameOf(BY_ID[id]) : id.replace(/^[rf]:/, '').replace(/[-_]/g, ' '));
    const wds = pl.p.wdays ? pl.p.wdays.slice().sort((a, b) => a - b) : weekdays({ days: pl.d.length });
    const body = h('div', null, h('p', { class: 'muted', style: 'margin:0 0 10px' }, t('sharedLead')),
      h('div', { class: 'facts' }, fact(t('goal'), L(GOALS[pl.p.goal])), fact(t('days'), `${pl.p.days}× / ${t('weekWord')}`)),
      pl.d.map((items, i) => h('section', { class: 'panel pday' }, h('p', { class: 'meta-l' }, `${t('day')} ${i + 1}, ${WD[lang()][wds[i]]}`),
        h('ul', { class: 'simple' }, items.map(r => h('li', null, h('span', null, nm(r[0])), h('span', { class: 'amt' }, `${r[1]} × ${r[2]}${Array.isArray(r[4]) ? ' @ ' + r[4].map(x => (+x ? fmtKg(+x) : '–')).join('/') + ' kg' : r[4] ? ' @ ' + fmtKg(r[4]) + ' kg' : ''}`)))))),
      h('div', { class: 'btn-row', style: 'margin-top:12px' },
        h('button', { type: 'button', class: 'btn ghost', id: 'shared-cancel', onclick: () => { clear(); closeSheet(); } }, t('cancel')),
        h('button', { type: 'button', class: 'btn accent', id: 'shared-use', onclick: () => {
          const base = Object.assign({ sex: 'f', lang: lang(), bw: null }, state.profile || {});
          state.profile = Object.assign(base, { goal: pl.p.goal, level: pl.p.level === 'int' ? 'int' : 'beg', days: pl.d.length, split: pl.p.split,
            wdays: wds.slice(), tmin: pl.p.tmin, tmax: pl.p.tmax });
          state.programStart = thisMonday();
          const ed = {};
          pl.d.forEach((items, i) => { ed[i] = items.filter(r => r && typeof r[0] === 'string').map(r => Object.assign({ id: r[0], sets: Math.max(1, Math.min(10, +r[1] || 3)), reps: String(r[2] || '10'), rest: +r[3] || 60, main: !!(r[5] & 1), finisher: !!(r[5] & 2) }, Array.isArray(r[4]) ? { kg: +r[4][0] || 0, kgs: r[4].slice(0, 10).map(x => Math.max(0, +x || 0)) } : +r[4] > 0 ? { kg: +r[4] } : {})); });
          state.edits[planKey()] = ed;
          state.ui.tab = 'train'; state.ui.day = 0; state.ui.dayDate = today(); state.ui.editing = false; state.ui.wo = null; state.ui.setup = false;
          save(); clear(); closeSheet(); render(); window.scrollTo(0, 0); toast(t('planImported'));
        } }, t('usePlan'))));
    openSheet(t('sharedPlan'), body, 'shared');
    sheetEls[0].addEventListener('click', clear); sheetEls[1].querySelector('.close').addEventListener('click', clear);
  }

  // ---------- RepDB: extra exercises, pictures, instructions ----------
  function mergeRepDB() {
    for (const ex of RDB.extras()) if (!BY_ID[ex.id]) { BY_ID[ex.id] = ex; LIST.push(ex); }
  }
  function mergeFE() {
    for (const ex of FE.extras(LIST.map(e => e.en))) if (!BY_ID[ex.id]) { BY_ID[ex.id] = ex; LIST.push(ex); }
  }
  function boot() {
    Promise.allSettled([RDB.load(), FE.load()]).then(([a, b]) => {
      if (a.status === 'fulfilled') mergeRepDB(); else rdbFailed = true;
      if (b.status === 'fulfilled') mergeFE();
      const el = document.activeElement;
      const typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT');
      if (!sheetEls && !typing) render();
      else if (sheetEls && sheetEls[1].id === 'shared') checkSharedPlan();
    });
  }
  let rdbFailed = false;
  window.addEventListener('online', () => { if (!RDB.ready() || !FE.ready()) { rdbFailed = false; boot(); } });

  render();
  checkSharedPlan();
  window.addEventListener('hashchange', checkSharedPlan);
  boot();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
  }
})();
