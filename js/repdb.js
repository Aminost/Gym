/* Satz – RepDB exercise data (https://repdb.co), free tier, used with attribution.
   The dataset itself is NOT bundled in this repository (RepDB license term 3: no redistribution as a dataset).
   It is loaded at runtime from RepDB's own public mirror and cached on the phone by the service worker,
   so it keeps working offline after the first load.

   What it adds:
   - pictures (start + peak pose, crossfaded) and step-by-step instructions + form tips (EN/DE) for our exercises
   - ~400 extra exercises in the library and picker (marked "RepDB"); they are never auto-picked by the generator */
(function () {
  const BASE = 'https://exercise-dataset.com/';

  // our exercise id → RepDB id (only where the movement really matches)
  const MAP = {
    hip_thrust: 'hip-thrust', hip_thrust_smith: 'smith-machine-hip-thrust', hip_thrust_m: 'plate-loaded-glute-drive',
    glute_bridge_bb: 'barbell-glute-bridge', sl_bridge: 'single-leg-glute-bridge', kickback_cable: 'cable-kickback',
    pull_through: 'cable-pull-through', glute_backext: 'back-extension', reverse_lunge: 'reverse-lunge',
    bss: 'bulgarian-split-squat', step_up: 'step-ups', abduction_m: 'hip-abduction', abduction_lean: 'hip-abduction',
    band_walk: 'banded-lateral-walk', side_lying_abd: 'side-lying-hip-abduction', cable_abd: 'standing-hip-abduction',
    back_squat: 'squat', front_squat: 'front-squat', goblet_squat: 'db-goblet-squat', smith_squat: 'smith-machine-squat',
    hack_squat: 'hack-squat', leg_press: 'leg-press', walking_lunge: 'walking-lunge', split_squat: 'dumbbell-split-squat',
    heel_squat: 'heel-elevated-squat', leg_ext: 'leg-extension', leg_ext_1: 'single-leg-extension', sissy_squat: 'sissy-squat',
    rev_nordic: 'reverse-nordic-curl', rdl_bb: 'romanian-deadlift', rdl_db: 'dumbbell-romanian-deadlift',
    sl_rdl: 'single-leg-romanian-deadlift', good_morning: 'good-morning', deadlift: 'deadlift', kb_swing: 'kettlebell-swing',
    leg_curl_lying: 'leg-curl', leg_curl_seated: 'seated-leg-curl', nordic: 'nordic-hamstring-curl', ball_curl: 'ball-leg-curl',
    adduction_m: 'hip-adduction', sumo_squat: 'db-sumo-squat', sumo_dl: 'sumo-deadlift', copenhagen: 'copenhagen-plank',
    calf_stand: 'standing-calf-raise', calf_smith: 'smith-machine-calf-raise', calf_sl: 'single-leg-calf-raise',
    calf_seated: 'seated-calf-raise', bench_bb: 'bench-press', bench_db: 'db-bench-press', bench_smith: 'smith-machine-bench-press',
    chest_press_m: 'chest-press-machine', pec_deck: 'pec-deck', cable_fly: 'cable-fly', flat_fly: 'db-fly', pushup: 'push-up',
    knee_pushup: 'knee-push-ups', dips_chest: 'dips', incline_bb: 'incline-bench-press', incline_db: 'incline-db-press',
    incline_smith: 'smith-machine-incline-bench-press', incline_fly: 'incline-dumbbell-fly', pulldown: 'lat-pulldown',
    pulldown_close: 'close-grip-lat-pulldown', pulldown_1: 'one-arm-lat-pulldown', pullup: 'pull-up',
    pullup_assist: 'assisted-pull-ups', straight_arm: 'straight-arm-pulldown', pullover: 'db-pullover', cable_row: 'seated-cable-row',
    chest_row: 'chest-supported-machine-row', db_row: 'single-arm-db-row', bb_row: 'barbell-row', db_bent_row: 'bent-over-db-row',
    tbar: 't-bar-row', inv_row: 'inverted-row', back_ext: 'back-extension', superman: 'superman', shrug_db: 'db-shrug',
    shrug_bb: 'shrug', db_press: 'seated-db-press', ohp: 'ohp', press_m: 'machine-shoulder-press', arnold: 'arnold-press',
    front_raise: 'dumbbell-front-raise', landmine: 'landmine-press', lateral: 'lateral-raise', cable_lateral: 'cable-lateral-raise',
    lateral_m: 'plate-loaded-lateral-raise', upright_row: 'cable-upright-row', face_pull: 'face-pull', rev_deck: 'machine-reverse-fly',
    bent_rev_fly: 'rear-delt-fly', cable_rear: 'cable-reverse-fly', pull_apart: 'band-pull-apart', incline_curl: 'incline-db-curl',
    drag_curl: 'drag-curl', curl_db: 'bicep-curl', close_curl: 'close-grip-barbell-curl', preacher: 'preacher-curl',
    spider: 'spider-curl', concentration: 'concentration-curl', wide_curl: 'barbell-curl', curl_m: 'machine-bicep-curl',
    hammer: 'hammer-curl', rope_hammer: 'cable-hammer-curl', reverse_curl: 'reverse-curl', cross_hammer: 'cross-body-hammer-curl',
    oh_ext_db: 'overhead-tricep-extension', oh_cable: 'cable-overhead-tricep-extension', skull: 'skull-crusher',
    pushdown_rope: 'tricep-pushdown', pushdown_bar: 'tricep-pushdown', pushdown_rev: 'single-arm-tricep-pushdown',
    bench_dip: 'bench-dips', close_bench: 'close-grip-bench-press', kickback_tri: 'tricep-kickback', dips_tri: 'dips',
    cable_crunch: 'cable-crunch', crunch: 'crunches', ab_machine: 'machine-seated-crunch', hang_knee: 'hanging-knee-raise',
    rev_crunch: 'reverse-crunches', leg_raise: 'lying-leg-raise', russian: 'russian-twist', side_plank: 'side-plank',
    side_bend: 'dumbbell-side-bend', plank: 'plank', deadbug: 'dead-bug', ab_wheel: 'ab-wheel-rollout', pallof: 'cable-pallof-press',
    bird_dog: 'bird-dog', hollow: 'hollow-body-hold', walk: 'incline-treadmill-walk', bike: 'stationary-bike', stairs: 'stair-climber',
    rower: 'rowing-machine', elliptical: 'elliptical-trainer'
  };

  // RepDB primary muscle → our sub-muscle code (for the extra exercises)
  const MUSCLE_SM = {
    gluteus_maximus: 'GMX', gluteus_medius: 'GMD', abductors: 'GMD', quadriceps: 'QV', hip_flexors: 'QR', hamstrings: 'HH',
    adductors: 'AD', gastrocnemius: 'CG', soleus: 'CS', tibialis_anterior: 'CS', pectoralis_major: 'CM', latissimus_dorsi: 'LT',
    rhomboids: 'MB', erector_spinae: 'LB', quadratus_lumborum: 'LB', trapezius: 'TR', anterior_deltoid: 'DF', lateral_deltoid: 'DS',
    posterior_deltoid: 'DR', infraspinatus_teres_minor: 'DR', biceps_brachii: 'BL', brachialis: 'BB', brachioradialis: 'BB',
    forearm_flexors: 'BB', forearm_extensors: 'BB', triceps_brachii: 'TT', rectus_abdominis: 'AB', obliques: 'OB', transverse_abdominis: 'ST'
  };
  const MUSCLE_NAME = {
    gluteus_maximus: ['Glute max', 'Großer Gesäßmuskel'], gluteus_medius: ['Glute med', 'Mittlerer Gesäßmuskel'], abductors: ['Abductors', 'Abduktoren'],
    quadriceps: ['Quads', 'Quadrizeps'], hip_flexors: ['Hip flexors', 'Hüftbeuger'], hamstrings: ['Hamstrings', 'Beinbeuger'], adductors: ['Adductors', 'Adduktoren'],
    gastrocnemius: ['Calves', 'Waden'], soleus: ['Soleus', 'Schollenmuskel'], tibialis_anterior: ['Shin', 'Schienbeinmuskel'], pectoralis_major: ['Chest', 'Brust'],
    latissimus_dorsi: ['Lats', 'Latissimus'], rhomboids: ['Rhomboids', 'Rautenmuskeln'], erector_spinae: ['Lower back', 'Rückenstrecker'],
    quadratus_lumborum: ['Quadratus lumborum', 'Quadratischer Lendenmuskel'], trapezius: ['Traps', 'Trapez'], anterior_deltoid: ['Front delts', 'Vordere Schulter'],
    lateral_deltoid: ['Side delts', 'Seitliche Schulter'], posterior_deltoid: ['Rear delts', 'Hintere Schulter'], infraspinatus_teres_minor: ['Rotator cuff', 'Rotatorenmanschette'],
    biceps_brachii: ['Biceps', 'Bizeps'], brachialis: ['Brachialis', 'Oberarmmuskel'], brachioradialis: ['Brachioradialis', 'Oberarmspeichenmuskel'],
    forearm_flexors: ['Forearm flexors', 'Unterarmbeuger'], forearm_extensors: ['Forearm extensors', 'Unterarmstrecker'], triceps_brachii: ['Triceps', 'Trizeps'],
    rectus_abdominis: ['Abs', 'Gerader Bauch'], obliques: ['Obliques', 'Seitlicher Bauch'], transverse_abdominis: ['Deep core', 'Querer Bauchmuskel']
  };
  function equipCat(e) {
    const q = e.equipment || '';
    if (['barbell', 'ez_bar', 'trap_bar', 'plates'].includes(q)) return 'bb';
    if (q === 'dumbbell') return 'db';
    if (q === 'kettlebell') return 'kb';
    if (q === 'cable') return 'cable';
    if (q === 'smith_machine') return 'smith';
    if (q === 'resistance_band' || q === 'loop_band') return 'band';
    if (['treadmill', 'stationary_bike', 'bicycle', 'elliptical', 'rower', 'stair_climber', 'ski_erg', 'air_bike', 'jump_rope'].includes(q)) return 'cardio';
    if (!q || ['pull_up_bar', 'dip_station', 'flat_bench', 'rings', 'suspension_trainer', 'bosu_ball', 'stability_ball', 'plyo_box', 'ab_wheel'].includes(q)) return 'bw';
    return 'machine';
  }

  let data = null;         // RepDB id → record
  let loading = null;
  const listeners = [];
  const STORE = 'satz:repdb-ok';

  function load() {
    if (data) return Promise.resolve(data);
    if (loading) return loading;
    loading = fetch(BASE + 'exercises.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(j => {
      data = {};
      (j.exercises || []).forEach(e => { data[e.id] = e; });
      try { localStorage.setItem(STORE, '1'); } catch (e) { }
      listeners.splice(0).forEach(fn => { try { fn(data); } catch (e) { } });
      return data;
    }).catch(err => { loading = null; throw err; });
    return loading;
  }
  const ready = () => !!data;
  const onReady = fn => { if (data) fn(data); else listeners.push(fn); };
  const recFor = ex => (data && ex ? (ex.repdb ? data[ex.repdb] : data[MAP[ex.id]]) : null);
  const img = p => (p ? BASE + p : null);
  function images(rec) {
    const f = rec && rec.images && rec.images.flat;
    if (!f) return [];
    return [f.start, f.peak, f.main].filter(Boolean).map(img);
  }
  const loc = (rec, field, lang) => rec[field + '_' + (lang === 'de' ? 'de' : 'en')] || rec[field + '_en'];
  const muscleName = (m, lang) => (MUSCLE_NAME[m] ? MUSCLE_NAME[m][lang === 'de' ? 1 : 0] : m.replace(/_/g, ' '));

  // Extra exercises (RepDB records we don't already have), in our library format.
  function extras() {
    if (!data) return [];
    const used = new Set(Object.values(MAP));
    const out = [];
    for (const id in data) {
      const e = data[id];
      if (used.has(id) || e.category === 'stretching' || !e.primary_muscles || !e.primary_muscles.length) continue;
      const cat = equipCat(e);
      const sm = cat === 'cardio' || e.category === 'cardio' ? 'CA' : MUSCLE_SM[e.primary_muscles[0]];
      if (!sm) continue;
      out.push({ id: 'r:' + id, repdb: id, sm, m: null, cat: sm === 'CA' ? 'cardio' : cat, lvl: e.difficulty === 'beginner' ? 1 : 2,
        comp: e.mechanic === 'compound' ? 1 : 0, en: e.name_en, de: e.name_de || e.name_en, cues: [], extra: true,
        side: e.is_unilateral ? 1 : 0, time: e.force_type === 'static' ? 1 : 0, cardio: sm === 'CA' ? 1 : 0 });
    }
    return out.sort((a, b) => a.en.localeCompare(b.en));
  }

  window.SatzRepDB = { BASE, MAP, load, ready, onReady, recFor, images, loc, muscleName, extras, wasLoaded: () => { try { return !!localStorage.getItem(STORE); } catch (e) { return false; } } };
})();
