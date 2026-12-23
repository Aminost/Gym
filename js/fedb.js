/* Satz – Free Exercise DB (https://github.com/yuhonas/free-exercise-db).
   The exercise data is public domain (The Unlicense). The photos come from an older upstream project
   whose copyright is not settled (see the project's issue #13), so they are loaded from the project's own
   hosting at runtime, never copied into this repository, and credited on screen.

   What it adds:
   - start and end photo (crossfaded) plus English instructions for Satz exercises that RepDB has no picture for
   - its strength, cardio and power exercises that Satz and RepDB do not already have, marked "Free Exercise DB";
     like RepDB extras they appear in the library and picker and are never picked by the plan generator */
(function () {
  const REPO = 'yuhonas/free-exercise-db';
  const CDN = 'https://cdn.jsdelivr.net/gh/' + REPO + '@main/';
  const RAW = 'https://raw.githubusercontent.com/' + REPO + '/main/';
  const SITE = 'https://github.com/' + REPO;

  // our exercise id → Free Exercise DB id (only where the movement really matches)
  const MAP = {
    leg_curl_stand: 'Standing_Leg_Curl', cable_add: 'Cable_Hip_Adduction', calf_lp: 'Calf_Press_On_The_Leg_Press_Machine',
    calf_seated_db: 'Dumbbell_Seated_One-Leg_Calf_Raise', low_high_fly: 'Low_Cable_Crossover', woodchop: 'Standing_Cable_Wood_Chop'
  };
  const MUSCLE_SM = {
    quadriceps: 'QV', shoulders: 'DS', abdominals: 'AB', chest: 'CM', hamstrings: 'HH', triceps: 'TT', biceps: 'BL', lats: 'LT',
    'middle back': 'MB', calves: 'CG', 'lower back': 'LB', forearms: 'BB', glutes: 'GMX', traps: 'TR', adductors: 'AD', neck: 'TR', abductors: 'GMD'
  };
  const MUSCLE_NAME = {
    quadriceps: ['Quads', 'Quadrizeps'], shoulders: ['Shoulders', 'Schultern'], abdominals: ['Abs', 'Bauch'], chest: ['Chest', 'Brust'],
    hamstrings: ['Hamstrings', 'Beinbeuger'], triceps: ['Triceps', 'Trizeps'], biceps: ['Biceps', 'Bizeps'], lats: ['Lats', 'Latissimus'],
    'middle back': ['Middle back', 'Mittlerer Rücken'], calves: ['Calves', 'Waden'], 'lower back': ['Lower back', 'Unterer Rücken'],
    forearms: ['Forearms', 'Unterarme'], glutes: ['Glutes', 'Gesäß'], traps: ['Traps', 'Trapez'], adductors: ['Adductors', 'Adduktoren'],
    neck: ['Neck', 'Nacken'], abductors: ['Abductors', 'Abduktoren']
  };
  const EQUIP = { 'body only': 'bw', barbell: 'bb', 'e-z curl bar': 'bb', dumbbell: 'db', cable: 'cable', machine: 'machine', kettlebells: 'kb', bands: 'band', 'medicine ball': 'bw', 'exercise ball': 'bw' };

  let data = null, base = CDN, loading = null;
  const listeners = [];
  function get(url) { return fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function load() {
    if (data) return Promise.resolve(data);
    if (loading) return loading;
    loading = get(CDN + 'dist/exercises.json').catch(() => { base = RAW; return get(RAW + 'dist/exercises.json'); }).then(list => {
      data = {};
      (Array.isArray(list) ? list : []).forEach(e => { if (e && e.id) data[e.id] = e; });
      listeners.splice(0).forEach(fn => { try { fn(data); } catch (e) { } });
      return data;
    }).catch(err => { loading = null; throw err; });
    return loading;
  }
  const ready = () => !!data;
  const recFor = ex => (data && ex ? (ex.fedb ? data[ex.fedb] : data[MAP[ex.id]]) || null : null);
  const images = rec => (rec && rec.images ? rec.images.slice(0, 2).map(p => base + 'exercises/' + p) : []);
  const muscleName = (m, lang) => (MUSCLE_NAME[m] ? MUSCLE_NAME[m][lang === 'de' ? 1 : 0] : m);

  // same movement, written differently: "Dumbbell Flyes" = "DB fly"
  const norm = s => String(s || '').toLowerCase().replace(/dumbbells?/g, 'db').replace(/barbells?/g, 'bb').replace(/kettlebells?/g, 'kb')
    .replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').split(' ').filter(Boolean).map(w => (w.length > 3 ? w.replace(/(es|s)$/, '') : w)).join(' ');

  // Exercises nobody else in the app has yet, in our library format. `have` = names already in the library.
  function extras(have) {
    if (!data) return [];
    const seen = new Set([...(have || [])].map(norm));
    const used = new Set(Object.values(MAP));
    const out = [];
    for (const id in data) {
      const e = data[id];
      if (used.has(id) || e.category === 'stretching' || !e.images || !e.images.length || !e.primaryMuscles || !e.primaryMuscles.length) continue;
      const n = norm(e.name); if (seen.has(n)) continue; seen.add(n);
      const cardio = e.category === 'cardio';
      const sm = cardio ? 'CA' : MUSCLE_SM[e.primaryMuscles[0]];
      if (!sm) continue;
      out.push({ id: 'f:' + id, fedb: id, sm, m: null, cat: cardio ? 'cardio' : (EQUIP[e.equipment] || 'machine'), lvl: e.level === 'beginner' ? 1 : 2,
        comp: e.mechanic === 'compound' ? 1 : 0, en: e.name, de: e.name, cues: [], extra: true, src: 'fedb',
        side: /one[- ]?(arm|leg)|single[- ]?(arm|leg)|alternat/i.test(e.name) ? 1 : 0, time: e.force === 'static' ? 1 : 0, cardio: cardio ? 1 : 0 });
    }
    return out.sort((a, b) => a.en.localeCompare(b.en));
  }

  window.SatzFEDB = { SITE, MAP, load, ready, recFor, images, muscleName, extras, norm };
})();
