/* Satz – programs per goal, exercise choice, time fitting, routines and user edits. */
(function () {
  const { SM, LIST, BY_ID } = window.SatzLib;

  // ---------- goals ----------
  // eq: how much this goal likes each equipment type. lvl2: penalty for harder lifts for beginners.
  // rx: [main compound, other compound, isolation] → [reps, rest s]. work: seconds per set.
  const GOALS = {
    glutes: { en: 'Glutes & legs', de: 'Po & Beine', den: 'Mostly lower body with a glute focus, upper body still covered', dde: 'Überwiegend Unterkörper mit Po-Fokus, Oberkörper trotzdem abgedeckt',
      eq: { bb: 3, smith: 3, machine: 3, cable: 3, db: 2, band: 2, kb: 2, bw: 1, cardio: 0 }, lvl2: 10,
      rx: [['8–12', 90], ['10–12', 75], ['12–20', 60]], work: 40, mainSets: [3, 4], sets: [3, 3], vary: true },
    build: { en: 'Build muscle', de: 'Muskelaufbau', den: 'Bodybuilding split, 6–15 reps, more volume', dde: 'Bodybuilding-Split, 6–15 Wdh., mehr Volumen',
      eq: { bb: 3, db: 3, machine: 3, cable: 3, smith: 2, bw: 1, kb: 1, band: 0, cardio: 0 }, lvl2: 10,
      rx: [['6–10', 120], ['8–12', 90], ['10–15', 60]], work: 40, mainSets: [3, 4], sets: [2, 3], vary: true },
    toned: { en: 'Toned & fit', de: 'Straff & fit', den: 'Dumbbells, cables & bodyweight, 12–15 reps, cardio finish', dde: 'Kurzhanteln, Kabel & Körpergewicht, 12–15 Wdh., Cardio am Ende',
      eq: { db: 4, cable: 4, bw: 3, kb: 3, band: 3, machine: 2, bb: 1, smith: 1, cardio: 0 }, lvl2: 10,
      rx: [['10–12', 60], ['12–15', 45], ['12–15', 45]], work: 40, mainSets: [3, 3], sets: [2, 3], vary: true, finisher: 10 },
    strength: { en: 'Strength', de: 'Kraft', den: 'Barbell basics: squat, bench, deadlift, press – heavy & few reps', dde: 'Langhantel-Basics: Kniebeuge, Bank, Kreuzheben, Drücken – schwer & wenige Wdh.',
      eq: { bb: 5, db: 2, machine: 2, cable: 2, bw: 1, smith: 1, kb: 1, band: 0, cardio: 0 }, lvl2: 2, minRest: 120,
      rx: [['3–5', 180], ['6–8', 120], ['8–12', 75]], work: 35, mainSets: [4, 5], sets: [2, 3], vary: false },
    fatloss: { en: 'Fat loss', de: 'Fettabbau', den: 'Full-body machines & dumbbells, short rests, cardio every session', dde: 'Ganzkörper an Maschinen & Kurzhanteln, kurze Pausen, Cardio in jeder Einheit',
      eq: { machine: 4, db: 4, kb: 4, cable: 3, bw: 3, band: 2, smith: 2, bb: 1, cardio: 0 }, lvl2: 10,
      rx: [['10–12', 45], ['12–15', 40], ['15–20', 30]], work: 40, mainSets: [3, 3], sets: [2, 3], vary: true, finisher: 15 }
  };

  // Preferred exercises for main lifts per goal (tried first, in order).
  const PREF = {
    strength: { QV: ['back_squat', 'front_squat'], HH: ['deadlift', 'rdl_bb'], CM: ['bench_bb', 'bench_db'], CU: ['incline_bb'], DF: ['ohp', 'db_press'],
      MB: ['bb_row', 'tbar'], LT: ['pullup', 'pullup_assist'], GMX: ['hip_thrust'], AD: ['sumo_dl'] },
    glutes: { GMX: ['hip_thrust', 'hip_thrust_smith', 'hip_thrust_m', 'bss', 'reverse_lunge'], GMD: ['abduction_m', 'abduction_lean', 'cable_abd'], HH: ['rdl_bb', 'rdl_db', 'sl_rdl'] },
    build: { QV: ['back_squat', 'hack_squat', 'leg_press'], CM: ['bench_bb', 'bench_db', 'chest_press_m'], HH: ['rdl_bb', 'rdl_db'], MB: ['bb_row', 'cable_row', 'chest_row'] }
  };

  // ---------- programs (slot order = priority; '*' = main lift) ----------
  const D = (en, de, s) => ({ en, de, s });
  const PROGRAMS = {
    build: {
      3: [D('Full body A', 'Ganzkörper A', 'QV* CM* LT* HH DS TT BL AB CG'), D('Full body B', 'Ganzkörper B', 'HH* CU* MB* QV DR BB TL OB AD'), D('Full body C', 'Ganzkörper C', 'GMX* DF* LT* QR CM HC DS BS ST CS')],
      4: [D('Upper body A', 'Oberkörper A', 'CM* MB* DF LT DS TT BL CU DR'), D('Lower body A', 'Unterkörper A', 'QV* HH* CG QR HC AB GMX AD'),
        D('Upper body B', 'Oberkörper B', 'CU* LT* DF CM MB BL TL DS DR'), D('Lower body B', 'Unterkörper B', 'QV* GMX* HH CS HC ST LB GMD')],
      5: [D('Upper body', 'Oberkörper', 'CM* MB* DF LT DS TT BL DR'), D('Lower body', 'Unterkörper', 'QV* HH* CG QR HC AB GMX'), D('Push', 'Drücken', 'CU* DF* CM DS TL TT OB'),
        D('Pull', 'Ziehen', 'LT* MB* DR TR BS BB LB'), D('Legs', 'Beine', 'GMX* QV* HC QR GMD AD CS ST')],
      6: [D('Push A', 'Drücken A', 'CM* DF* CU DS TT TL AB'), D('Pull A', 'Ziehen A', 'LT* MB* DR BL BB TR LB'), D('Legs A', 'Beine A', 'QV* HH* QR HC CG OB GMX'),
        D('Push B', 'Drücken B', 'CU* DF* CM DS TL TT ST'), D('Pull B', 'Ziehen B', 'MB* LT* DR BS BB TR AB'), D('Legs B', 'Beine B', 'GMX* QV* HC GMD AD CS OB')]
    },
    strength: {
      3: [D('Squat & bench', 'Kniebeuge & Bank', 'QV* CM* MB* HH AB TT DR'), D('Deadlift & press', 'Kreuzheben & Drücken', 'HH* DF* LT* QV ST BL GMD'), D('Squat & bench (volume)', 'Kniebeuge & Bank (Volumen)', 'QV* CM* MB* GMX OB TL CG')],
      4: [D('Upper – heavy', 'Oberkörper – schwer', 'CM* MB* DF LT TT BL DR'), D('Lower – heavy', 'Unterkörper – schwer', 'QV* HH* GMX CG AB HC'),
        D('Upper – volume', 'Oberkörper – Volumen', 'DF* LT* CU MB TL BB DS'), D('Lower – volume', 'Unterkörper – Volumen', 'HH* QV* QR HC ST CS GMD')],
      5: [D('Squat day', 'Kniebeugen-Tag', 'QV* QR HC CG AB GMD'), D('Bench day', 'Bankdrück-Tag', 'CM* DF TT DS CU DR'), D('Deadlift day', 'Kreuzheb-Tag', 'HH* MB* LT LB BL OB'),
        D('Press day', 'Schulterdrück-Tag', 'DF* CU* TL DS DR ST'), D('Squat & row', 'Kniebeuge & Rudern', 'QV* MB* GMX LT BB AD')],
      6: [D('Push – heavy', 'Drücken – schwer', 'CM* DF* TT DS AB'), D('Pull – heavy', 'Ziehen – schwer', 'HH* LT* MB BL DR'), D('Legs – heavy', 'Beine – schwer', 'QV* GMX QR HC CG'),
        D('Push – volume', 'Drücken – Volumen', 'DF* CU* CM TL DS ST'), D('Pull – volume', 'Ziehen – Volumen', 'MB* LT* DR BS TR OB'), D('Legs – volume', 'Beine – Volumen', 'QV* HH* HC AD CS LB')]
    },
    glutes: {
      3: [D('Glutes & full body A', 'Po & Ganzkörper A', 'GMX* QV* LT* HC GMD DS TT AB CG'), D('Glutes & full body B', 'Po & Ganzkörper B', 'HH* GMX* CM* QR AD MB OB BL'),
        D('Glutes & full body C', 'Po & Ganzkörper C', 'GMX* QV* DF* HC GMD LT CS ST DR')],
      4: [D('Glutes & hamstrings', 'Po & Beinbeuger', 'GMX* HH* GMD HC AB LB AD'), D('Upper body A', 'Oberkörper A', 'LT* CM* DS MB TT BL DR'),
        D('Quads & glutes', 'Beine & Po', 'QV* GMX* QR AD GMD CG OB'), D('Upper body B + glutes', 'Oberkörper B + Po', 'MB* DF* GMX CU DR TL ST BB')],
      5: [D('Glutes & hamstrings', 'Po & Beinbeuger', 'GMX* HH* HC GMD AB AD'), D('Upper body', 'Oberkörper', 'LT* CM* DS MB TT BL'), D('Quads & glutes', 'Beine & Po', 'QV* GMX* QR AD CG OB GMD'),
        D('Upper body B', 'Oberkörper B', 'MB* DF* CU DR TL ST BB'), D('Glutes & full body', 'Po & Ganzkörper', 'GMX* QV* HC GMD LT AB CS')],
      6: [D('Glutes', 'Po', 'GMX* HH* GMD HC AB AD'), D('Push', 'Drücken', 'CM* DF* DS TT ST CU'), D('Quads', 'Beine', 'QV* QR AD CG OB GMX'),
        D('Pull', 'Ziehen', 'LT* MB* DR BL BB TR'), D('Glutes & hamstrings', 'Po & Beinbeuger', 'GMX* HH* HC GMD CS ST'), D('Upper mix', 'Oberkörper gemischt', 'CU* LT* DS TL AB MB')]
    },
    toned: {
      3: [D('Full body – legs first', 'Ganzkörper – Beine zuerst', 'QV* MB* CM GMX DS AB HC TT'), D('Full body – glutes & back', 'Ganzkörper – Po & Rücken', 'GMX* LT* DF QR DR OB BL AD'),
        D('Full body – hinge & press', 'Ganzkörper – Hüfte & Drücken', 'HH* CU* MB GMD DS ST CS TL')],
      4: [D('Upper body tone', 'Oberkörper straffen', 'LT* CM* DS MB TT BL AB'), D('Lower body tone', 'Unterkörper straffen', 'GMX* QV* HC GMD CG OB AD'),
        D('Arms, shoulders & back', 'Arme, Schultern & Rücken', 'MB* DF* CU DR TL BB ST'), D('Legs & core', 'Beine & Bauch', 'HH* QV* QR AD GMX CS AB')],
      5: [D('Full body A', 'Ganzkörper A', 'QV* MB* CM GMX DS AB'), D('Upper body', 'Oberkörper', 'LT* CM* DS TT BL DR OB'), D('Lower body', 'Unterkörper', 'GMX* HH* QR GMD CG ST'),
        D('Shoulders & arms', 'Schultern & Arme', 'DF* MB* CU BB TL AB'), D('Full body B', 'Ganzkörper B', 'QV* GMX* HC AD LT OB')],
      6: [D('Push', 'Drücken', 'CM* DF* CU DS TT AB'), D('Pull', 'Ziehen', 'LT* MB* DR BL BB OB'), D('Legs', 'Beine', 'QV* HH* QR HC CG ST'),
        D('Upper mix', 'Oberkörper gemischt', 'CU* LT* DS TL BS AB'), D('Glutes & core', 'Po & Bauch', 'GMX* GMD AD HC OB ST'), D('Full body', 'Ganzkörper', 'QV* MB* DF GMX DR CS')]
    },
    fatloss: {
      3: [D('Full body circuit A', 'Ganzkörper-Zirkel A', 'QV* LT* CM* GMX DS AB HC'), D('Full body circuit B', 'Ganzkörper-Zirkel B', 'HH* MB* DF* QV OB TT GMD'),
        D('Full body circuit C', 'Ganzkörper-Zirkel C', 'GMX* CU* LT QR DR ST BL')],
      4: [D('Full body A', 'Ganzkörper A', 'QV* CM* MB* GMX AB DS'), D('Full body B', 'Ganzkörper B', 'HH* LT* DF* QR OB TT'), D('Full body C', 'Ganzkörper C', 'GMX* CU* MB HC ST BL'),
        D('Full body D', 'Ganzkörper D', 'QV* LT* CM GMD AB DR')],
      5: [D('Full body A', 'Ganzkörper A', 'QV* CM* MB* GMX AB DS'), D('Full body B', 'Ganzkörper B', 'HH* LT* DF* QR OB TT'), D('Full body C', 'Ganzkörper C', 'GMX* CU* MB HC ST BL'),
        D('Full body D', 'Ganzkörper D', 'QV* LT* CM GMD AB DR'), D('Full body E', 'Ganzkörper E', 'HH* DF* MB AD OB CS')],
      6: [D('Full body A', 'Ganzkörper A', 'QV* CM* MB* GMX AB DS'), D('Full body B', 'Ganzkörper B', 'HH* LT* DF* QR OB TT'), D('Full body C', 'Ganzkörper C', 'GMX* CU* MB HC ST BL'),
        D('Full body D', 'Ganzkörper D', 'QV* LT* CM GMD AB DR'), D('Full body E', 'Ganzkörper E', 'HH* DF* MB AD OB CS'), D('Full body F', 'Ganzkörper F', 'GMX* CM* LT QR ST TT')]
    }
  };

  // ---------- classic splits (user can choose; 'auto' = the goal's own program) ----------
  // slot code: SM[*][=exerciseId]; day.int: h/m/v = heavy / moderate / volume for main lifts
  const DI = (en, de, s, int) => ({ en, de, s, int });
  const UPPER_R = 'CM* MB* LT DF DS BS BB TT', LOWER_R = 'QV* HH* GMX HC CG AB AD';
  const SPLITS = {
    auto: { en: 'Recommended for my goal', de: 'Empfohlen für mein Ziel', den: 'Built around your goal', dde: 'Auf dein Ziel zugeschnitten', days: [3, 4, 5, 6] },
    fb: { en: 'Full body', de: 'Ganzkörper', den: 'Whole body each session – best for beginners, lots of cardio, less soreness', dde: 'Ganzer Körper pro Einheit – ideal für Einsteiger, viel Cardio, weniger Muskelkater', days: [3, 4],
      tpl: n => [D('Full body 1', 'Ganzkörper 1', 'LT* QV* MB CU HC BB TT DS'), D('Full body 2', 'Ganzkörper 2', 'DF* MB* HH QV CM TL BL CS'),
        D('Full body 3', 'Ganzkörper 3', 'GMX* LT* CM TR DR CG AB'), D('Full body 4', 'Ganzkörper 4', 'HH* CM* LT GMD DS BS OB')].slice(0, n) },
    ppl: { en: 'Push / Pull / Legs', de: 'Push / Pull / Beine', den: 'Focused sessions – for 6–18 months of training', dde: 'Fokussierte Einheiten – ab ca. 6–18 Monaten Training', days: [3, 6],
      tpl: n => { const a = [D('Push', 'Drücken', 'CM* CU* DF=db_press DS TT TL ST'), D('Pull', 'Ziehen', 'MB* LT* TR BS BB DR'), D('Legs & abs', 'Beine & Bauch', 'QV* HH* QR HC CS AB GMX')];
        return n === 6 ? a.concat([D('Push B', 'Drücken B', 'CU* CM* DF=db_press DS TL TT OB'), D('Pull B', 'Ziehen B', 'LT* MB* DR BL BB TR LB'), D('Legs B', 'Beine B', 'GMX* QV* HC GMD CG AD')]) : a; } },
    ul: { en: 'Upper / Lower', de: 'Ober- / Unterkörper', den: 'Simplest structure: two workouts to learn and repeat', dde: 'Einfachste Struktur: zwei Trainings lernen und wiederholen', days: [3, 4],
      // 3 days rotates: week A upper-lower-upper, week B lower-upper-lower
      tpl: (n, parity) => n === 4 ? [D('Upper A', 'Oberkörper A', UPPER_R), D('Lower A', 'Unterkörper A', LOWER_R), D('Upper B', 'Oberkörper B', 'CU* LT* DF=db_press MB DR BL TL'), D('Lower B', 'Unterkörper B', 'GMX* QV* HH QR HC CS ST')]
        : parity === 'B' ? [D('Lower', 'Unterkörper', LOWER_R), D('Upper', 'Oberkörper', UPPER_R), D('Lower', 'Unterkörper', LOWER_R)]
          : [D('Upper', 'Oberkörper', UPPER_R), D('Lower', 'Unterkörper', LOWER_R), D('Upper', 'Oberkörper', UPPER_R)], rotates: n => n === 3 },
    ulu: { en: 'Upper / Lower / Upper', de: 'Ober / Unter / Ober', den: 'More upper-body focus, one leg day', dde: 'Mehr Oberkörper-Fokus, ein Beintag', days: [3],
      tpl: () => [D('Upper 1', 'Oberkörper 1', 'CM* MB* DF=db_press TR DS DR'), D('Lower', 'Unterkörper', 'QV* HH* GMX HC CG AB'), D('Upper 2', 'Oberkörper 2', 'LT* CU* BS BB TT TL')] },
    str: { en: 'Strength: heavy / moderate / volume', de: 'Kraft: schwer / mittel / Volumen', den: 'Squat, bench, deadlift, press at three intensities', dde: 'Kniebeuge, Bank, Kreuzheben, Drücken in drei Intensitäten', days: [3], sameMain: true,
      tpl: () => [DI('Heavy day', 'Schwerer Tag', 'QV*=back_squat CM*=bench_bb HH*=deadlift DF*=ohp', 'h'),
        DI('Moderate day', 'Mittlerer Tag', 'QV*=back_squat CM*=bench_bb MB*=bb_row DF*=ohp HH*=rdl_bb', 'm'),
        DI('Volume day', 'Volumentag', 'QV*=back_squat CM*=bench_bb MB*=bb_row DF*=ohp BL TT AB', 'v')] },
    bro: { en: 'Bodybuilder split', de: 'Bodybuilding-Split', den: 'Chest-shoulders-triceps / back-biceps / legs-abs', dde: 'Brust-Schulter-Trizeps / Rücken-Bizeps / Beine-Bauch', days: [3],
      tpl: () => [D('Chest, shoulders, triceps', 'Brust, Schultern, Trizeps', 'CM* CU* DF=db_press DS TT TL'), D('Back & biceps', 'Rücken & Bizeps', 'MB* LT* TR BS BB DR'), D('Legs & abs', 'Beine & Bauch', 'QV* HH* QR CS AB GMX')] }
  };
  const INTENSITY = { h: { reps: '4–6', sets: 4, rest: 180 }, m: { reps: '6–8', sets: 4, rest: 150 }, v: { reps: '8–12', sets: 3, rest: 120 } };
  function splitsFor(days) { return Object.keys(SPLITS).filter(k => SPLITS[k].days.includes(+days)); }
  function recommendedSplit(profile) {
    if (+profile.days !== 3) return 'auto';
    if (profile.goal === 'strength') return 'str';
    return profile.level === 'int' ? 'ppl' : 'fb';
  }
  const WEEKDAYS = { 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 4, 5], 6: [0, 1, 2, 3, 4, 5] };
  const WARM_MIN = 7, COOL_MIN = 4;

  // ---------- prescriptions ----------
  function defaultRx(ex, main, profile) {
    const g = GOALS[profile.goal] || GOALS.build;
    const beg = profile.level !== 'int';
    if (ex.cardio) return { sets: 1, reps: '10', rest: 0 };
    const grp = SM[ex.sm].g;
    const tier = main && ex.comp ? 0 : ex.comp ? 1 : 2;
    let [reps, rest] = g.rx[tier];
    let sets = main && ex.comp ? g.mainSets[beg ? 0 : 1] : g.sets[beg ? 0 : 1];
    const lowerG = ['glutes', 'hams', 'quads', 'adductors'].includes(grp);
    if (profile.goal === 'glutes' && lowerG && !main) sets = Math.min(4, sets + (beg ? 0 : 1));
    if (profile.goal === 'glutes' && !lowerG && !main && grp !== 'core') sets = 2;
    if (grp === 'core' || grp === 'calves') { reps = profile.goal === 'strength' ? '10–15' : '12–20'; rest = Math.min(rest, 60); }
    if (ex.time) { reps = beg ? '30–45 s' : '45–60 s'; rest = Math.min(rest, 45); }
    return { sets, reps, rest };
  }

  // seconds for one item
  function itemSeconds(it, profile) {
    const ex = BY_ID[it.id];
    if (!ex) return 0;
    if (ex.cardio) return (parseFloat(it.reps) || 10) * 60;
    const g = GOALS[profile.goal] || GOALS.build;
    const work = ex.time ? 45 : g.work * (ex.side ? 1.7 : 1);
    return it.sets * (work + (it.rest || 0)) + 75;
  }
  function minutesOf(items, profile) {
    return Math.round((WARM_MIN + COOL_MIN) + items.reduce((a, it) => a + itemSeconds(it, profile), 0) / 60);
  }

  // ---------- exercise choice ----------
  function score(ex, slot, profile, goal) {
    const g = GOALS[goal];
    const beg = profile.level !== 'int';
    let s = (g.eq[ex.cat] || 0);
    if (ex.lvl === 2) s -= beg ? g.lvl2 : (slot.main ? -1 : (goal === 'toned' || goal === 'fatloss' ? 3 : 0));
    if (slot.main && ex.comp) s += 4;
    if (slot.main && !ex.comp) s -= 3;
    if (!slot.main && !ex.comp) s += 1;
    const pref = (PREF[goal] || {})[slot.sm];
    if (slot.main && pref) { const i = pref.indexOf(ex.id); if (i >= 0) s += 8 - i; }
    return s;
  }
  function pick(slot, profile, goal, usedWeek, sameMain) {
    const g = GOALS[goal];
    if (slot.id && BY_ID[slot.id]) return BY_ID[slot.id];
    const c = LIST.filter(e => e.sm === slot.sm && !e.cardio && !e.extra).map((e, i) => ({ e, s: score(e, slot, profile, goal) - i * 0.01 }));
    c.sort((a, b) => b.s - a.s);
    if (!c.length) return null;
    // strength repeats its main lifts on purpose; other goals vary within ~4 points
    if ((!g.vary || sameMain) && slot.main) return c[0].e;
    const fresh = c.find(x => !usedWeek.has(x.e.id) && x.s >= c[0].s - 4);
    return (fresh || c[0]).e;
  }

  const parse = s => s.split(' ').map(c => { const [code, id] = c.split('='); return { sm: code.replace('*', ''), main: code.endsWith('*'), id }; });

  // Routines: [{id, pos:'start'|'end', amount, reps, days:'all'|[dayIdx]}]
  function routineItems(routines, dayIdx, pos) {
    return (routines || []).filter(r => r.pos === pos && BY_ID[r.id] && (r.days === 'all' || (Array.isArray(r.days) && r.days.includes(dayIdx))))
      .map(r => { const ex = BY_ID[r.id]; return ex.cardio ? { id: r.id, sets: 1, reps: String(r.amount || 10), rest: 0, fixed: true } : { id: r.id, sets: r.amount || 2, reps: r.reps || '12', rest: 45, fixed: true }; });
  }

  // Generate one week fitted to the profile's time window.
  function weekdays(profile) {
    const w = profile.wdays;
    return Array.isArray(w) && w.length === +profile.days ? w.slice().sort((a, b) => a - b) : WEEKDAYS[profile.days];
  }
  function generate(profile, routines, opts) {
    opts = opts || {};
    const goal = PROGRAMS[profile.goal] ? profile.goal : 'build';
    const g = GOALS[goal];
    const sp = SPLITS[profile.split] && SPLITS[profile.split].tpl && SPLITS[profile.split].days.includes(+profile.days) ? SPLITS[profile.split] : null;
    const tpl = sp ? sp.tpl(+profile.days, opts.parity || 'A') : (PROGRAMS[goal][profile.days] || PROGRAMS[goal][4]);
    const wds = weekdays(profile);
    const tmin = profile.tmin || 45, tmax = Math.max(profile.tmax || 60, tmin);
    const usedWeek = new Set();
    const hasCardioRoutine = d => (routines || []).some(r => BY_ID[r.id] && BY_ID[r.id].cardio && (r.days === 'all' || (r.days || []).includes(d)));
    const days = tpl.map((d, i) => {
      const fixed = [...routineItems(routines, i, 'start'), ...routineItems(routines, i, 'end')];
      const fixedSec = fixed.reduce((a, it) => a + itemSeconds(it, profile), 0);
      const budget = s => (WARM_MIN + COOL_MIN) * 60 + fixedSec + s;
      const slots = parse(d.s);
      const items = [], taken = new Set();
      let sec = 0;
      const cap = tmax * 60;
      const shrink = extra => { // make room evenly: fewer sets on the biggest item, then shorter rests
        const pool = [...items, extra];
        const steps = [
          () => pool.filter(it => it.sets > (it.main ? 4 : 2)).sort((x, y) => y.sets - x.sets)[0],
          () => pool.filter(it => it.main && it.rest > 150)[0],
          () => pool.filter(it => it.main && it.sets > 3).sort((x, y) => y.sets - x.sets)[0],
          () => pool.filter(it => it.main && it.rest > (g.minRest || 75))[0]
        ];
        for (let k = 0; k < steps.length; k++) {
          const c = steps[k]();
          if (!c) continue;
          const b0 = itemSeconds(c, profile);
          if (k === 1 || k === 3) c.rest -= 30; else c.sets--;
          if (c !== extra) sec += itemSeconds(c, profile) - b0;
          return true;
        }
        return false;
      };
      slots.forEach((slot, si) => {
        if (taken.has(slot.sm)) return;
        const ex = pick(slot, profile, goal, usedWeek, sp && sp.sameMain);
        if (!ex) return;
        const rx = defaultRx(ex, slot.main, profile);
        if (d.int && slot.main && ex.comp) Object.assign(rx, INTENSITY[d.int]);
        const it = { id: ex.id, sets: rx.sets, reps: rx.reps, rest: rx.rest, main: slot.main && !!ex.comp, sm: slot.sm, pri: si };
        if (budget(sec + itemSeconds(it, profile)) > cap && !it.main && it.sets > 2) it.sets = 2;
        if (si < ((goal === 'strength' || d.int) && tmax >= 60 ? 5 : 3)) { let k = 0; while (budget(sec + itemSeconds(it, profile)) > cap && k++ < 30 && shrink(it)); }
        else if (budget(sec + itemSeconds(it, profile)) > cap) return;
        items.push(it); taken.add(slot.sm); usedWeek.add(ex.id); sec += itemSeconds(it, profile);
      });
      // fill up to the minimum: more sets (goal's focus first), then a cardio finisher
      const focusLower = goal === 'glutes';
      const isLower = it => ['glutes', 'hams', 'quads', 'adductors'].includes(SM[BY_ID[it.id].sm].g);
      let guard = 0;
      while (budget(sec) < tmin * 60 && guard++ < 30) {
        const cand = items.filter(it => !it.main && it.sets < 4)
          .sort((a, b) => (focusLower ? (isLower(b) - isLower(a)) : 0) || a.sets - b.sets)[0];
        if (!cand) break;
        const before = itemSeconds(cand, profile); cand.sets++; const after = itemSeconds(cand, profile);
        if (budget(sec - before + after) > cap) { cand.sets--; break; }
        sec += after - before;
      }
      if (!hasCardioRoutine(i)) {
        const room = Math.floor((tmax * 60 - budget(sec)) / 60);
        const short = Math.ceil((tmin * 60 - budget(sec)) / 60);
        const want = g.finisher ? Math.min(g.finisher, room) : (short > 0 ? Math.min(Math.max(short, 5), room, 20) : 0);
        if (want >= 5) {
          const cardioId = ['walk', 'bike', 'stairs', 'rower', 'elliptical'][i % 5];
          const it = { id: cardioId, sets: 1, reps: String(want), rest: 0, finisher: true };
          items.push(it); sec += itemSeconds(it, profile);
        }
      }
      return { i, en: d.en, de: d.de, wd: wds[i], int: d.int, items, slots };
    });
    cover(days, profile, goal, usedWeek);
    return days;
  }

  // Make sure every main muscle group shows up at least once a week: swap in a skipped slot
  // for the lowest-priority accessory whose group is already trained on another day.
  const KEY_GROUPS = ['glutes', 'quads', 'hams', 'chest', 'back', 'shoulders', 'biceps', 'triceps', 'core'];
  function cover(days, profile, goal, usedWeek) {
    const grpOf = it => SM[BY_ID[it.id].sm].g;
    const count = () => { const c = {}; days.forEach(d => d.items.forEach(it => { if (!BY_ID[it.id].cardio) c[grpOf(it)] = (c[grpOf(it)] || 0) + 1; })); return c; };
    for (const g of KEY_GROUPS) {
      const c = count();
      if (c[g]) continue;
      for (const d of days) {
        const taken = new Set(d.items.map(it => it.sm));
        const slot = d.slots.find(sl => SM[sl.sm].g === g && !taken.has(sl.sm));
        if (!slot) continue;
        const victim = d.items.filter(it => !it.main && !BY_ID[it.id].cardio && c[grpOf(it)] > 1).sort((a, b) => b.pri - a.pri)[0];
        if (!victim) continue;
        const ex = pick({ sm: slot.sm, main: false }, profile, goal, usedWeek);
        if (!ex) continue;
        const rx = defaultRx(ex, false, profile);
        Object.assign(victim, { id: ex.id, sets: Math.min(victim.sets, rx.sets), reps: rx.reps, rest: rx.rest, sm: slot.sm });
        usedWeek.add(ex.id);
        break;
      }
    }
  }

  // Generated week + user edits + routines → what the app shows.
  function resolve(profile, edits, routines, opts) {
    opts = opts || {};
    const gen = generate(profile, routines, opts);
    return gen.map(d => {
      const ed = edits && edits[d.i];
      const core = (ed ? ed : d.items).filter(it => BY_ID[it.id]).map(it => Object.assign({}, it));
      if (opts.deload) core.forEach(it => { if (!BY_ID[it.id].cardio) it.sets = Math.max(1, Math.ceil(it.sets / 2)); });
      const items = [...routineItems(routines, d.i, 'start'), ...core, ...routineItems(routines, d.i, 'end')]
        .map(it => Object.assign(it, { ex: BY_ID[it.id] }));
      return Object.assign({}, d, { items, edited: !!ed, minutes: minutesOf(items, profile) });
    });
  }


  // Planned weekly sets per muscle group, with simple targets (≥10 large, ≥5 small).
  const TARGETS = { chest: 10, back: 10, quads: 10, glutes: 10, hams: 8, shoulders: 6, biceps: 5, triceps: 5, calves: 5, core: 5, adductors: 3 };
  function weeklyVolume(days) {
    const v = {}; Object.keys(TARGETS).forEach(k => { v[k] = 0; });
    days.forEach(d => d.items.forEach(it => { const ex = it.ex || BY_ID[it.id]; if (!ex || ex.cardio) return; const g = SM[ex.sm].g; v[g] = (v[g] || 0) + (+it.sets || 0); }));
    return v;
  }

  // Picker options for adding/swapping in a day. Exercises hitting a sub-muscle already in the day are blocked.
  function options(day, replaceIdx) {
    const others = {};
    day.items.forEach((it, i) => { if (i !== replaceIdx && !it.fixed && !it.ex.cardio) others[it.ex.sm] = it.ex; });
    return LIST.map(e => ({ ex: e, blockedBy: !e.cardio && others[e.sm] ? others[e.sm] : null, current: replaceIdx != null && !!day.items[replaceIdx] && day.items[replaceIdx].id === e.id }));
  }

  window.SatzPlans = { GOALS, PROGRAMS, SPLITS, TARGETS, splitsFor, recommendedSplit, weeklyVolume, weekdays, WEEKDAYS, generate, resolve, options, defaultRx, minutesOf, itemSeconds, WARM_MIN, COOL_MIN };
})();
