/* RuNgee cute clay — "ถ้าทุกคนบนโลก ตดพร้อมกัน" (series ถ้า... จะเป็นยังไง), ~147 s.
   Build: node build.js tod-phromkan.js tod-phromkan.html --kit fact,clay,cute */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, P = KC.pal, O = P.orange, BR = P.brown, GR = '#5aa83c';
  const T0 = 17, PEAK = 70, SP0 = 70.4, SP1 = 84.6, RW1 = 87.4, FACT = 87.6;
  const cl = U.clamp, ez = U.easeIO, eo = U.easeOut, win = (t, a, b) => t >= a && t < b, ph = (t, a, b) => cl((t - a) / (b - a));
  /* gag time: plays forward until the space beat, rewinds fast after it, then stays at the calm pre-fart state for the facts */
  const gT = (t) => t < SP1 ? t : t < RW1 ? U.lerp(69, 6, ez(ph(t, SP1, RW1))) : 6;
  /* voice-over: design timeline (all times below) -> real timeline grown per beat to fit each voice clip (VE.beats) */
  const VO = window.DATA && DATA.vo;
  const SPAN = [['cover', 0, 2.5], ['b1', 2.5, 6.7], ['b2', 6.7, 10.7], ['b3', 10.7, 14.2], ['count', 14.2, 17.0], ['pop', 17.0, 21.1], ['s5', 21.1, 25.7], ['gauge', 25.7, 30.1],
    ['s15', 30.1, 35.1], ['cars', 35.1, 39.7], ['bird', 39.7, 44.1], ['cake', 44.1, 49.7], ['flare', 49.7, 58.1], ['news', 58.1, 63.1], ['spray', 63.1, 70.5], ['sp60', 70.5, 75.1],
    ['ufo', 75.1, 79.7], ['name', 79.7, 84.6], ['wait', 84.6, 88.1], ['pools', 88.1, 93.5], ['air', 93.5, 99.5], ['fade', 99.5, 104.5], ['noboom', 104.5, 110.1], ['db', 110.1, 115.1],
    ['sleep', 115.1, 120.1], ['gas', 120.1, 125.7], ['ch4', 125.7, 131.1], ['avg', 131.1, 137.5], ['ask', 137.5, 145.5], ['end', 145.5, 147]];
  const B = VE.beats(SPAN.map(([id, a, b]) => [id, id === 'count' ? 1.9 : +(b - a).toFixed(2)]), VO);
  const RS = SPAN.map(([id, a, b]) => [a, b, B.at(id), B.end(id)]);
  const Rt = (d) => { for (const [a, b, r0, r1] of RS) if (d <= b) return r0 + (r1 - r0) * Math.max(0, Math.min(1, (d - a) / (b - a))); return B.DUR; };
  const Dt = (t) => { for (const [a, b, r0, r1] of RS) if (t <= r1) return a + (b - a) * Math.max(0, Math.min(1, (t - r0) / (r1 - r0))); return 147; };
  const mapCaps = (L) => L.map((c) => Object.assign({}, c, { t0: Rt(c.t0), t1: Rt(c.t1) }));
  const mapAud = (L) => L.map((a) => [Rt(a[0])].concat(a.slice(1)));
  const VOICE = VE.voice(VO, B);
  const LK = [0.4, 2.3, 0.4], C = (az, el, d, lk, t, fov) => ({ t, pos: KC.cam(az, el, d, lk), look: lk, fov: fov || 30 });
  const PL = [0, 80, 0];
  const CAM = [
    C(0.5, 0.4, 29, LK, 0), C(0.48, 0.38, 28, [0.2, 2.3, 0.2], 6), C(0.4, 0.34, 22, [-1.2, 2.5, -0.5], 11.5), C(0.46, 0.38, 26, [0, 2.4, 0.2], 16.6), C(0.47, 0.38, 26.5, [0, 2.4, 0.2], 17.35),
    C(0.5, 0.62, 100, [0, 0, 1.5], 19.1), C(0.56, 0.64, 108, [0, 0, 1.5], 20.7), C(0.34, 0.34, 25, [-2.8, 2.8, -0.4], 22.4), C(0.5, 0.42, 30, [0, 3.0, 0], 27),
    C(0.42, 0.5, 30, [-3, 3.2, -1.5], 31), C(-1.0, 0.3, 24, [-8.5, 2.6, -0.5], 35.6), C(-0.86, 0.32, 24, [-9.3, 3.0, 0], 43.6),
    C(0.5, 0.38, 25, [1.0, 2.2, 0.3], 45.5), C(0.44, 0.34, 20, [-0.6, 2.4, 0], 50), C(0.46, 0.36, 23, [-0.4, 2.5, 0], 57),
    C(0.05, 0.5, 12, [-3.85, 1.7, -4.4], 60.5), C(0.08, 0.52, 13.2, [-3.8, 1.8, -4.4], 69.9),
    { t: 70.39, pos: [0, PL[1] - 1, 64], look: [0, PL[1] - 1, 0], fov: 30 }, { t: 70.41, pos: [0, PL[1] - 1, 64], look: [0, PL[1] - 1, 0], fov: 30 },
    { t: 75.5, pos: [-2, PL[1], 56], look: [-2.5, PL[1] - 0.5, 0], fov: 30 }, { t: 79.4, pos: [0, PL[1] - 1, 62], look: [0, PL[1] - 1, 0], fov: 30 },
    { t: 84.59, pos: [0, PL[1] - 1, 62], look: [0, PL[1] - 1, 0], fov: 30 }, C(0.5, 0.42, 31, [0.4, 2.6, 0.2], 84.61),
    C(0.5, 0.4, 30, [0.4, 3.1, 0.5], 88.5), C(0.48, 0.38, 29, [0.4, 2.6, 0.4], 100), C(0.42, 0.36, 28, [0.4, 2.6, 0.2], 112),
    C(0.5, 0.62, 18, [0.4, 1.3, 0.9], 121), C(0.44, 0.36, 27, [0.8, 2.6, -0.4], 126.5), C(0.5, 0.4, 29, [0.4, 2.6, 0.4], 131.5),
    C(0.54, 0.4, 30, [0.2, 2.4, 0.6], 138), C(0.58, 0.42, 31, [0.2, 2.5, 0.6], 147),
  ];
  const LANG = ['ปู้ด!', 'PFFT!', 'プッ!', '噗!', 'BRRRT!', 'PRRR!'];
  const LANGP = [[-3.6, 4.4, -2.6], [2.8, 4.6, -3.2], [-0.4, 5.0, -2.6], [4.2, 3.8, 1.0], [-4.2, 3.6, 2.4], [1.0, 3.6, 3.6]];
  const HUM = ['gp', 'dad', 'mom', 'boy', 'girl'];
  const CROWD_LANG = ['ปู้ด!', 'PFFT!', 'プッ!', '噗!', 'PUPS!', 'ПУК!', 'PRRR!', 'BRRRT!', 'ปู้ดดด!'];
  const CROWD_LP = [[-9, 8, 13], [5, 8.5, 15], [11, 8, -2], [9, 9, -13], [-2, 10, -15], [-12, 9, -8], [-3, 11, 17], [12, 7.5, 7], [-11, 8, 4]];

  VE.run({
    DUR: B.DUR, file: 'tod-phromkan', title: 'ถ้าทุกคนบนโลก ตดพร้อมกัน', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'ถ้า... จะเป็นยังไง', color: '#2ee6c5', icon: 'globe', bg: ['#0f1630', '#1b2a55'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
    capStyle: KC.CAP, vignette: KC.VIGNETTE,
    post: KC.post(KC.focusOn((S) => S.foc, 0)),
    setup({ scene, renderer }) {
      FK.softSfx(); KC.seed(11);
      const AU = VE.audio, R = VE.registerSfx;
      R('fart', (t, o) => { const n = (o && o.n) || 14, v = (o && o.vol) || 0.05; for (let i = 0; i < n; i++) AU.tone(t + i * 0.034, 175 + (i % 2) * 34 - i * 2.5, 0.04, { type: 'triangle', vol: v, rel: 0.02 }); AU.noise(t, n * 0.034 + 0.1, { type: 'bandpass', f: 320, f2: 180, q: 2, vol: v * 0.7 }); });
      R('pfft', (t) => AU.noise(t, 0.28, { type: 'bandpass', f: 1800, f2: 800, q: 1.1, vol: 0.04 }));
      R('tummy', (t) => { AU.tone(t, 170, 0.28, { f2: 260, vol: 0.04, rel: 0.08 }); AU.tone(t + 0.3, 240, 0.3, { f2: 140, vol: 0.035, rel: 0.1 }); });
      R('flare', (t) => AU.noise(t, 0.7, { type: 'bandpass', f: 500, f2: 2600, q: 0.7, vol: 0.05, att: 0.05 }));
      R('rewind', (t) => { for (let i = 0; i < 12; i++) AU.tone(t + i * 0.22, 900 - i * 40, 0.08, { type: 'triangle', vol: 0.03, rel: 0.05 }); });
      R('beep', (t) => AU.tone(t, 880, 0.12, { vol: 0.045, rel: 0.1 }));
      KC.lights(T, scene, renderer);
      const S = {}, add = (o, x, y, z, ry, par) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; (par || scene).add(o); return o; };
      const room = KC.room(T); scene.add(room.g); S.room = room;
      add(KC.rug(T, 2.6, '#ffe39a'), 0.4, 0, 0.9);
      S.table = add(KC.table(T, 1.4, 0.85), 0.4, 0, 0.9);
      // dinner: som tam plate + bean bowl
      const plate = KC.mesh(T, new T.CylinderGeometry(0.42, 0.36, 0.08, 28), KC.mat(T, '#ffffff'), 0.9, 0.9, 0.5, scene); KC.mesh(T, new T.SphereGeometry(0.28, 18, 10, 0, PI * 2, 0, PI / 2), KC.mat(T, '#ffb35c'), 0.9, 0.92, 0.5, scene).scale.y = 0.45;
      KC.mesh(T, new T.CylinderGeometry(0.3, 0.22, 0.22, 24), KC.mat(T, '#9fd3ff'), -0.1, 0.96, 1.4, scene); for (let i = 0; i < 9; i++) KC.mesh(T, new T.SphereGeometry(0.07, 10, 8), KC.mat(T, '#c9854a'), -0.1 + Math.cos(i * 2.4) * 0.15 * (i % 3) / 2, 1.09, 1.4 + Math.sin(i * 2.4) * 0.15 * (i % 3) / 2, scene);
      S.plant = add(KC.plant(T, 1.1), -4.4, 0, 3.4);
      S.cur = [add(KC.curtain(T, '#ffd5e1', 3.4, 1.0), -4.9, 5.6, 0.85), add(KC.curtain(T, '#ffd5e1', 3.4, 1.0), -4.9, 5.6, -3.05)];
      S.tv = add(KC.tv(T), -3.85, 0, -4.5);
      // cast
      S.gp = add(KC.cast(T, 'grandpa'), -1.5, 0, -0.9, 0.25); S.dad = add(KC.cast(T, 'dad'), 1.2, 0, -0.9, -0.05); S.mom = add(KC.cast(T, 'mom'), 3.7, 0, -0.4, -0.45);
      S.boy = add(KC.cast(T, 'boy'), -1.9, 0, 2.6, 0.45); S.girl = add(KC.cast(T, 'girl'), 2.7, 0, 2.7, -0.35);
      S.dog = add(KC.cast(T, 'dog'), -3.7, 0, 1.3, 0.6); S.dog.scale.setScalar(1.2); S.cat = add(KC.cast(T, 'cat'), 4.1, 0, 3.6, -0.5); S.cat.scale.setScalar(1.2);
      HUM.forEach((k) => { S[k].userData.p0 = S[k].position.clone(); });
      S.belly = KC.mesh(T, new T.SphereGeometry(0.32, 24, 18), KC.mat(T, '#8fb7d8'), 0, 0.92, 0.16, S.gp);
      // soot afro on grandpa's head (after the cake flare)
      S.soot = new T.Group(); S.gp.userData.head.add(S.soot); const sm = KC.mat(T, '#3d3838');
      [[0, 0.62, 0, 0.34], [0.3, 0.5, 0.05, 0.26], [-0.3, 0.5, 0.05, 0.26], [0.12, 0.7, -0.25, 0.26], [-0.15, 0.68, -0.22, 0.26], [0.0, 0.45, 0.28, 0.2]].forEach(([x, y, z, r]) => KC.mesh(T, new T.SphereGeometry(r, 16, 12), sm, x, y, z, S.soot)); S.soot.visible = false;
      // fart puffs behind each person, language bubbles
      S.puffs = HUM.concat(['dog', 'cat']).map((k, i) => { const p = KC.puff(T, '#b2e07c', 0.85); p.visible = false; scene.add(p); return { k, p, d: i * 0.09 }; });
      S.lang = LANG.map((s, i) => { const l = KC.label(T, s, { px: 70, h: 0.95, tail: true, color: i % 2 ? GR : O }); l.position.set(...LANGP[i]); l.visible = false; scene.add(l); return l; });
      // green fog inside + stream out of the window
      S.fog = [[-2.5, 6.2, -3.5, 3.2], [1.5, 6.8, -3.8, 3.4], [-4.0, 4.8, 0.5, 2.6], [3.6, 5.6, -1.5, 2.8], [0.0, 7.6, -1.0, 3.0], [-1.2, 5.4, -4.2, 2.6]].map(([x, y, z, s]) => { const p = add(KC.puff(T, '#b6e38a', 0), x, y, z); p.userData.s = s; p.visible = false; return p; });
      S.stream = []; for (let i = 0; i < 9; i++) { const p = KC.puff(T, '#b6e38a', 0.6); p.visible = false; scene.add(p); S.stream.push(p); }
      // outside: bird
      S.bird = KC.bird(T); S.bird.scale.setScalar(2.0); S.bird.visible = false; scene.add(S.bird);
      S.dz = []; for (let i = 0; i < 3; i++) { const s = KC.mesh(T, new T.SphereGeometry(0.09, 10, 8), new T.MeshBasicMaterial({ color: '#ffd84a' }), 0, 0, 0, scene); s.visible = false; S.dz.push(s); }
      // cake + flare
      S.cake = KC.cake(T); S.cake.visible = false; scene.add(S.cake);
      S.fire = new T.Group(); KC.mesh(T, new T.SphereGeometry(0.5, 20, 14), new T.MeshBasicMaterial({ color: '#ff9a3c', transparent: true, opacity: 0.85, depthWrite: false }), 0, 0, 0, S.fire); KC.mesh(T, new T.SphereGeometry(0.32, 18, 12), new T.MeshBasicMaterial({ color: '#ffe066' }), 0, -0.05, 0.05, S.fire); S.fire.visible = false; scene.add(S.fire);
      S.smoke = []; for (let i = 0; i < 4; i++) { const p = KC.puff(T, '#9a9a9a', 0.6); p.scale.setScalar(0.4); p.visible = false; scene.add(p); S.smoke.push(p); }
      // space: planet, green halo, ring, ufo, stars, sign
      S.sp = new T.Group(); S.sp.position.set(...PL); scene.add(S.sp);
      S.sp.add(KC.planet(T, 5));
      S.halo = KC.mesh(T, new T.SphereGeometry(6.0, 40, 28), new T.MeshBasicMaterial({ color: '#9be36a', transparent: true, opacity: 0, depthWrite: false }), 0, 0, 0, S.sp);
      S.ring = KC.mesh(T, new T.TorusGeometry(7.4, 0.45, 12, 60), new T.MeshBasicMaterial({ color: '#b6ef7c', transparent: true, opacity: 0, depthWrite: false }), 0, 0, 0, S.sp); S.ring.rotation.set(1.25, 0, 0.3);
      for (let i = 0; i < 60; i++) KC.mesh(T, new T.SphereGeometry(0.06 + KC.rnd() * 0.08, 8, 6), new T.MeshBasicMaterial({ color: '#fff6d8' }), (KC.rnd() - 0.5) * 60, (KC.rnd() - 0.5) * 40, -14 - KC.rnd() * 10, S.sp);
      S.ufo = KC.ufo(T); S.ufo.scale.setScalar(2.4); S.sp.add(S.ufo);
      S.sign = KC.label(T, 'ดาวตด', { px: 96, h: 2.4, color: GR }); S.sign.position.set(0, -6.6, 2); S.sp.add(S.sign);
      S.sp.visible = false;
      // facts: pools, rings, jars, labels, tally puffs
      S.pools = []; for (let i = 0; i < 70; i++) { const p = KC.pool(T), c = i % 7, r = Math.floor(i / 7); p.userData.h = [0.4 + (c - 3) * 0.46, 5.0 + (r % 2) * 0.04, 1.2 + (r - 4.5) * 0.3]; p.visible = false; scene.add(p); S.pools.push(p); }
      S.rings = []; for (let i = 0; i < 15; i++) { const r = KC.mesh(T, new T.TorusGeometry(1, 0.07, 8, 48), new T.MeshBasicMaterial({ color: '#fff8ec', transparent: true, opacity: 0.9, depthWrite: false }), 0, 0, 0, scene); r.visible = false; S.rings.push(r); }
      S.db = KC.label(T, '+10 dB', { px: 80, h: 0.9 }); S.db.position.set(0.4, 4.9, 0.6); S.db.visible = false; scene.add(S.db);
      S.zz = ['dad', 'boy', 'girl'].map((k) => { const l = KC.label(T, 'Zzz', { px: 60, h: 0.6, bg: null, color: '#7aa7e8' }); l.visible = false; scene.add(l); return { k, l }; });
      const JAR = [['N2', '#b9c7ff'], ['O2', '#a8e6ff'], ['CO2', '#d6d6d6'], ['H2', '#ffe9a8'], ['CH4', '#ffd1a8'], ['H2S', '#a8e07a']];
      S.jars = JAR.map(([n, c], i) => { const s = i === 5 ? 0.6 : 1, j = add(KC.jar(T, c, s), -0.75 + i * 0.46, 0.87, 0.95); j.visible = false; const l = KC.label(T, n, { px: 48, h: 0.36, color: i === 5 ? GR : BR }); l.position.set(-0.75 + i * 0.46, 1.66 + (i % 2) * 0.32, 0.95); l.visible = false; scene.add(l); return { j, l }; });
      S.noSmell = KC.label(T, '5 ก๊าซนี้ ไม่มีกลิ่น', { px: 52, h: 0.5 }); S.noSmell.position.set(0.0, 2.55, 0.95); S.noSmell.visible = false; scene.add(S.noSmell);
      S.stink = KC.label(T, 'เหม็น!', { px: 52, h: 0.5, color: GR }); S.stink.position.set(1.75, 2.55, 0.95); S.stink.visible = false; scene.add(S.stink);
      S.ch4 = [['gp', 'มีมีเทน'], ['dad', 'ไม่มี'], ['mom', 'ไม่มี']].map(([k, s], i) => { const l = KC.label(T, s, { px: 60, h: 0.85, tail: true, color: i ? BR : O }); l.visible = false; scene.add(l); return { k, l }; });
      S.tally = []; for (let i = 0; i < 32; i++) { const p = KC.puff(T, i % 2 ? '#b2e07c' : '#d8f0a8', 0.85); const a = i / 32 * PI * 2; p.userData.h = [0.4 + Math.cos(a) * 3.6, 5.6 + 0.35 * Math.sin(i * 1.7), 0.4 + Math.sin(a) * 2.8]; p.visible = false; scene.add(p); S.tally.push(p); }
      S.miniP = HUM.map((k) => { const p = KC.puff(T, '#c6ea9a', 0.7); p.visible = false; scene.add(p); return { k, p }; });
      S.notme = KC.label(T, 'ผมเปล่านะ...', { px: 60, h: 0.85, tail: true }); S.notme.visible = false; scene.add(S.notme);
      // neighbourhood + crowd for the wide shot at the pop
      KC.box(T, 46, 0.4, 46, P.grass, 0.2, scene, -1, -0.47, 0);
      KC.box(T, 46, 0.08, 2.4, '#a7b0bb', 0.04, scene, -1, -0.24, 9.0);
      [[-13, -15, '#fff3e0', '#7cc95c'], [12, -16, '#ffe8f0', '#ff8a65'], [16, 14, '#e8f4ff', '#c9a6ff'], [-16, 15, '#fff3e0', '#ffd166'], [17, -3, '#fff8e0', '#7aa7e8']].forEach(([x, z, c, r], i) => { const h = KC.house(T, c, r); h.position.set(x, -0.25, z); h.rotation.y = i * 0.7; h.scale.setScalar(1.3); scene.add(h); });
      [[-18, -6], [18, 7], [-4, 18], [8, 18], [-19, 4], [3, -17], [18, -11]].forEach(([x, z], i) => { const tr = KC.tree(T, 1.1 + 0.2 * (i % 3)); tr.position.set(x, -0.25, z); scene.add(tr); });
      const TOPS = ['#a9cdf0', '#ffc4a8', '#9fdcc0', '#c9b8f0', '#ffd166', '#ff9fb2', '#7cc95c', '#f3e3c8'], IDS = ['boy', 'girl', 'dad', 'mom', 'grandpa', 'grandma'];
      const ZONES = [[-14, 14, 11, 19], [9, 17, -13, 7], [-9, 13, -19, -10.5], [-19, -12.5, -13, -5]];
      S.crowd = []; let tries = 0;
      while (S.crowd.length < 56 && tries++ < 3000) {
        const zn = ZONES[S.crowd.length % ZONES.length], x = zn[0] + KC.rnd() * (zn[1] - zn[0]), z = zn[2] + KC.rnd() * (zn[3] - zn[2]);
        if (S.crowd.some((q) => Math.hypot(q.position.x - x, q.position.z - z) < 1.9)) continue;
        if (Math.abs(z - 9.0) < 1.3 || Math.abs(z + 8.6) < 1.2) continue; { const an = Math.atan2(x - 0.4, z - 0.4); if (z > 0 && an > -0.05 && an < 1.05) continue; } // keep the room cameras' foreground clear
        const id = IDS[Math.floor(KC.rnd() * IDS.length)], c = KC.cast(T, id, { top: TOPS[Math.floor(KC.rnd() * TOPS.length)], bottom: KC.pal.candy[Math.floor(KC.rnd() * 6)] });
        c.position.set(x, -0.25, z); c.rotation.y = Math.atan2(-x, 6 - z) + (KC.rnd() - 0.5) * 0.8; c.userData.d = Math.hypot(x, z) / 22 * 1.1 + KC.rnd() * 0.25; c.userData.y0 = -0.25;
        const pf = KC.puff(T, KC.rnd() > 0.5 ? '#b2e07c' : '#c6ea9a', 0.85); pf.visible = false; scene.add(pf); c.userData.puff = pf;
        scene.add(c); S.crowd.push(c);
      }
      S.clang = CROWD_LANG.map((s2, i) => { const l = KC.label(T, s2, { px: 72, h: 3.4, tail: true, color: i % 2 ? GR : O }); l.position.set(...CROWD_LP[i]); l.visible = false; scene.add(l); return l; });
      S.foc = new T.Object3D(); scene.add(S.foc);
      KC.shadows(scene, room.noCast);
      S.v = new T.Vector3();
      return S;
    },
    update(tR, S, { camera }) {
      const t = Dt(tR);
      const g = gT(t), fact = t >= RW1, inSpace = win(t, SP0, SP1);
      VE.camAt(CAM, t, camera, 0.1);
      if (win(t, T0, T0 + 1.2)) { const k = 1 - ph(t, T0, T0 + 1.2); camera.position.x += 0.25 * k * Math.sin(t * 60); camera.position.y += 0.18 * k * Math.cos(t * 53); }
      if (win(t, 49.9, 50.8)) { const k = 1 - ph(t, 49.9, 50.8); camera.position.x += 0.18 * k * Math.sin(t * 57); }
      // focus target
      const hp = (o, dy) => { o.getWorldPosition(S.v); S.v.y += dy; return S.v; };
      let F = hp(S.gp, 2.4).clone();
      if (win(t, 17.5, 21.6)) F.set(0, 0.5, 3); else if (win(t, 21.6, 26)) F.set(-4.3, 3.0, -1.0); else if (win(t, 26, 31)) F.set(0, 3.2, 0); else if (win(t, 31, 35.2)) F.set(-4, 3.5, -1.1); else if (win(t, 35.2, 44.2)) F.set(-8.5, 2.6, -1.5); else if (win(t, 58, SP0)) F.set(-3.85, 1.8, -4.4); else if (inSpace) F.set(PL[0], PL[1], PL[2] + 5); else if (win(t, 88, 99.6)) F.set(0.4, 3.6, 0.6); else if (win(t, 120.2, 126)) F.set(0.4, 1.3, 0.95);
      S.foc.position.copy(F);
      // ---------- people ----------
      const belly = fact ? 0 : t < 2.4 ? 1 : g < T0 ? ez(ph(g, 7, T0 - 0.2)) : 1 - eo(ph(g, T0, T0 + 0.5));
      S.belly.scale.setScalar(0.85 + 0.75 * belly + (g > 10 && g < T0 ? 0.04 * Math.sin(t * 14) : 0));
      const exprOf = (k) => {
        if (t < 2.4) return 'worried';
        if (fact) { if (win(t, 115.2, 120) && (k === 'dad' || k === 'boy' || k === 'girl')) return 'sleepy'; if (t >= 137.6 || win(t, 99.6, 104.4) || win(t, 131.2, 137.4)) return 'giggle'; return 'happy'; }
        if (g < 10.8) return 'happy'; if (g < T0) return k === 'gp' ? 'worried' : (k === 'boy' || k === 'girl') ? 'giggle' : 'worried';
        if (g < 21) return (k === 'boy' || k === 'girl') ? 'giggle' : k === 'gp' ? 'happy' : 'worried';
        if (win(g, 49.9, 53.8)) return k === 'gp' ? 'cry' : 'worried';
        if (win(g, 53.8, 58)) return 'giggle';
        return (k === 'boy' || k === 'girl') && Math.sin(g * 0.9 + (k === 'boy' ? 0 : 2)) > 0.4 ? 'giggle' : 'sick';
      };
      HUM.forEach((k, i) => {
        const c = S[k], ud = c.userData; c.position.copy(ud.p0);
        if (!fact) { const u = ph(g, T0 + i * 0.07, T0 + 0.9 + i * 0.07); if (u > 0 && u < 1) c.position.y = 1.3 * Math.sin(PI * u) * (k === 'gp' ? 1.2 : 1); }
        if (k === 'gp' && !fact && win(g, 48.6, 58)) { const u = ez(ph(g, 48.6, 49.6)) * (1 - ez(ph(g, 56, 58))); c.position.x += 0.35 * u; c.position.z += 0.5 * u; c.rotation.x = 0.22 * u; } else if (k === 'gp') c.rotation.x = 0;
        if (k === 'mom' && !fact && win(g, 44, 60)) { const u = ez(ph(g, 44.4, 46.8)) * (1 - ez(ph(g, 56, 59))); c.position.x -= 0.9 * u; c.position.z += 0.5 * u; }
        ud.setExpr(exprOf(k)); ud.tick(t, { wave: (t > 2.6 && t < 5 && k === 'girl') || (t > 138 && k === 'boy') });
        if (!fact && win(g, T0, T0 + 1.4)) { ud.arm1.rotation.z = 2.3; ud['arm-1'].rotation.z = -2.3; }
        if (k === 'gp' && t >= 138.2 && t < 145) { ud['arm-1'].rotation.z = -1.45; ud['arm-1'].rotation.x = -0.4; }
        if (k === 'mom' && !fact && win(g, 44.2, 48.6)) { ud.arm1.rotation.z = 0.9; ud['arm-1'].rotation.z = -0.9; ud.arm1.rotation.x = ud['arm-1'].rotation.x = -1.1; } else if (k === 'mom') ud.arm1.rotation.x = ud['arm-1'].rotation.x = 0;
        KC.groundBlob(c);
      });
      S.soot.visible = !fact && win(g, 50.35, 60);
      S.crowd.forEach((c, i) => { const ud = c.userData, s0 = T0 + 0.25 + ud.d, u = fact ? 0 : ph(g, s0, s0 + 0.8);
        c.position.y = ud.y0 + (u > 0 && u < 1 ? 1.2 * Math.sin(PI * u) : 0);
        ud.setExpr(fact || g < T0 ? 'happy' : g < 22 ? (i % 3 ? 'giggle' : 'worried') : 'sick'); ud.tick(t, { wave: false });
        if (!fact && win(g, s0, s0 + 1.0)) { ud.arm1.rotation.z = 2.3; ud['arm-1'].rotation.z = -2.3; }
        KC.groundBlob(c, ud.y0);
        const p = ud.puff, s = g - s0, on = !fact && s > 0 && s < 4.5; p.visible = on; if (on) { p.position.set(c.position.x - 0.3 * Math.sin(c.rotation.y), ud.y0 + 0.7 + s * 0.5, c.position.z - 0.8 * Math.cos(c.rotation.y)); p.scale.setScalar(0.4 + 1.4 * eo(cl(s / 1.0)) + s * 0.12); p.userData.mat.opacity = 0.85 * (1 - cl((s - 2.5) / 2)); } });
      S.clang.forEach((l, i) => { const s = g - (T0 + 0.9 + i * 0.25), on = !fact && s > 0 && g < 21.4; l.visible = on; if (!on) return; const k = U.easeBack(cl(s / 0.35)) * (1 - cl((g - 21.0) / 0.4)), b = l.userData.base; l.scale.set(b[0] * k, b[1] * k, 1); l.position.y = CROWD_LP[i][1] + 0.3 * Math.sin(t * 3 + i); });
      // dog plays dead, cat puffs up
      const dead = !fact && win(g, T0 + 0.4, 69.5) ? ez(ph(g, T0 + 0.4, T0 + 1.0)) : 0;
      S.dog.rotation.set(0, 0.6 + (t >= 138 ? 0.3 * Math.sin(t * 4) : 0), dead * PI / 2); S.dog.position.y = dead * 0.45;
      const puffC = !fact && g >= T0 ? 1 + 0.32 * eo(ph(g, T0, T0 + 0.4)) + 0.03 * Math.sin(t * 30) : 1;
      const cj = !fact ? ph(g, T0 + 0.1, T0 + 0.9) : 0; S.cat.position.y = cj > 0 && cj < 1 ? 1.6 * Math.sin(PI * cj) : 0; S.cat.scale.set(1.2 * puffC, 1.2 * puffC * (1 + 0.1 * (puffC - 1)), 1.2 * puffC);
      S.cat.rotation.y = -0.5 + (g > T0 && !fact ? 0.2 * Math.sin(t * 7) : 0);
      // fart puffs + language bubbles
      S.puffs.forEach(({ k, p, d }) => { const c = S[k], s = g - T0 - d, on = !fact && s > 0 && s < 6; p.visible = on; if (!on) return; c.getWorldPosition(S.v); p.position.set(S.v.x - 0.2, 0.6 + s * 0.45, S.v.z - 0.75); p.scale.setScalar(0.3 + 1.1 * eo(cl(s / 1.2)) + s * 0.1); p.userData.mat.opacity = 0.85 * (1 - cl((s - 3) / 3)); });
      if (t < 2.4) { const p = S.puffs[0].p; p.visible = true; p.position.set(-1.8, 1.0, -1.7); p.scale.setScalar(0.7); p.userData.mat.opacity = 0.75; }
      S.lang.forEach((l, i) => { const s = g - (T0 + 0.3 + i * 0.5), on = !fact && s > 0 && s < 3.4; l.visible = on; if (!on) return; const k = U.easeBack(cl(s / 0.35)) * (1 - cl((s - 3.0) / 0.4)), b = l.userData.base; l.scale.set(b[0] * k, b[1] * k, 1); l.position.y = LANGP[i][1] + 0.15 * Math.sin(t * 3 + i); });
      // curtains + plant wilt
      const smell = fact ? 0 : cl((g - 20.8) / 1.2);
      S.cur.forEach((c, i) => c.userData.sway(smell * 0.35, t + i, i ? -1 : 1));
      const wl = fact ? 0 : ez(ph(g, 22, 24.5)); S.plant.rotation.z = -0.55 * wl; S.plant.scale.set(1.1, 1.1 * (1 - 0.3 * wl), 1.1);
      // fog inside + stream out of the window
      S.fog.forEach((p, i) => { const a = fact ? 0 : ez(ph(g, 26 + i * 0.6, 31 + i * 0.6)) * (1 - ez(ph(g, 66, 69.5))); p.visible = a > 0.01; if (!p.visible) return; p.userData.mat.opacity = 0.2 * a; p.scale.setScalar(p.userData.s * (0.6 + 0.4 * a)); p.position.x += 0.002 * Math.sin(t + i); });
      S.stream.forEach((p, i) => { const on = !fact && win(g, 30.5, 69.5); p.visible = on; if (!on) return; const u = ((g - 30.5) * 0.22 + i / 9) % 1, a = cl((g - 30.5) / 1.5); p.position.set(-4.6 - u * 9, 3.6 + u * 3 + 0.4 * Math.sin(u * 9 + i), -1.1 + (i % 3 - 1) * 1.1 * u); p.scale.setScalar((0.6 + u * 1.8) * a); p.userData.mat.opacity = 0.6 * (1 - u) * a; });
      // outside: cars stop, trees lean away
      const cars = S.room.outs.cars; cars[0].position.x = fact || g < 30 ? 2.6 : U.lerp(10, 2.6, eo(ph(g, 30, 36))); cars[0].rotation.z = !fact && win(g, 35.5, 36.6) ? -0.08 * Math.sin(ph(g, 35.5, 36.6) * PI) : 0;
      cars[1].position.z = fact || g < 30 ? 2.2 : U.lerp(9, 2.2, eo(ph(g, 30.5, 36.5)));
      const lean = fact ? 0 : ez(ph(g, 35.2, 37.5)) * (1 - ez(ph(g, 66, 69.5)));
      S.room.outs.trees.forEach((tr, i) => { tr.rotation.z = (tr.position.x < -6 ? 0.38 : 0) * lean * (1 + 0.1 * Math.sin(t * 3 + i)); tr.rotation.x = (tr.position.z < -6 ? -0.38 : 0) * lean; });
      // bird gag
      const bOn = !fact && win(g, 37.6, 44.4); S.bird.visible = bOn; S.dz.forEach((d) => (d.visible = false));
      if (bOn) {
        const b = S.bird, w = b.userData.wings; let x, y, z, flap = 1;
        if (g < 40.2) { const u = ph(g, 37.6, 40.2); x = U.lerp(-15, -8.8, u); y = 6 - u * 0.3; z = U.lerp(-6, -2.4, u); b.rotation.set(0, PI / 2 - 0.3, 0); }
        else if (g < 41.4) { const u = ph(g, 40.2, 41.4); x = -8.6; y = U.lerp(5.7, 2.4, u * u); z = -2.1; b.rotation.set(u * 3, PI / 2, u * 2); flap = 0; }
        else if (g < 42.4) { x = -8.3; y = 2.6 + 0.05 * Math.sin(t * 8); z = -1.6; b.rotation.set(0, 0.8, 0.25); flap = 0;
          S.dz.forEach((d, i) => { d.visible = true; const a = t * 5 + i * 2.1; d.position.set(x + Math.cos(a) * 0.55, y + 1.0, z + Math.sin(a) * 0.55); }); }
        else { const u = ph(g, 42.4, 44.4); x = U.lerp(-8.3, -15, u); y = 2.6 + u * 4 + 0.5 * Math.sin(u * 14); z = U.lerp(-1.6, 3, u); b.rotation.set(0, -PI / 2 + 0.4 * Math.sin(t * 6), 0.4 * Math.sin(t * 7)); }
        b.position.set(x, y, z); w[0].rotation.z = flap * 0.6 * Math.sin(t * 22); w[1].rotation.z = -w[0].rotation.z;
      }
      // cake + flare + soot smoke
      const cOn = !fact && win(g, 44.2, 69.5); S.cake.visible = cOn;
      if (cOn) { const pop = U.easeBack(cl((g - 44.2) / 0.35)), u = ez(ph(g, 46.8, 48.4)); S.mom.getWorldPosition(S.v); S.cake.position.set(U.lerp(S.v.x - 0.2, -0.15, u), U.lerp(1.55, 0.86, u) + 0.25 * Math.sin(PI * u), U.lerp(S.v.z + 0.75, 0.35, u)); S.cake.scale.setScalar(0.85 * pop);
        const fl = S.cake.userData.flames, out = g > 50.6; fl.forEach((f, i) => { f.visible = !out; f.scale.set(1, 1 + 0.25 * Math.sin(t * 20 + i), 1); }); }
      const fu = !fact ? ph(g, 49.95, 50.9) : 0, fOn = fu > 0 && fu < 1; S.fire.visible = fOn;
      if (fOn) { S.cake.getWorldPosition(S.v); const k = Math.sin(PI * fu); S.fire.position.set(S.v.x - 0.6 * fu, S.v.y + 1.1 + 1.2 * fu, S.v.z - 0.5 * fu); S.fire.scale.setScalar(0.4 + 2.0 * k); }
      S.smoke.forEach((p, i) => { const s = g - 50.6 - i * 0.45, on = !fact && s > 0 && s < 3.5; p.visible = on; if (!on) return; hp(S.gp, 3.6); p.position.set(S.v.x + 0.2 * Math.sin(s * 3 + i), S.v.y + s * 0.7, S.v.z); p.scale.setScalar(0.3 + s * 0.2); p.userData.mat.opacity = 0.6 * (1 - s / 3.5); });
      // TV news
      if (win(t, 57.5, SP0)) {
        const u = ph(t, 58.5, 68);
        S.tv.userData.draw((x, w, h) => {
          x.fillStyle = '#fff6e8'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8463c'; x.fillRect(0, 0, w, 70);
          x.fillStyle = '#ffffff'; x.font = '800 44px Kanit'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(Math.floor(t * 2) % 2 ? 'ข่าวด่วน' : 'ข่าวด่วน •', 20, 36);
          x.fillStyle = '#7a4a32'; x.font = '800 34px Kanit'; x.fillText('สเปรย์ปรับอากาศ หมดโลก!', 20, 106);
          x.font = '600 24px Kanit'; x.fillStyle = '#7a4a32'; x.fillText('ยอดขายหน้ากาก', 20, 300);
          const bars = [0.2, 0.3, 0.45, 0.7, 1.0, 1.6]; bars.forEach((b, i) => { const hh = Math.min(170, 170 * b * cl(u * 1.4 - i * 0.12) * 0.9); x.fillStyle = i === 5 ? '#e8743f' : '#f4b487'; x.fillRect(210 + i * 48, 285 - hh, 34, hh); });
          if (u > 0.75) { x.fillStyle = '#e8463c'; x.font = '800 30px Kanit'; x.fillText('ทะลุจอ!', 400, 150); }
        });
      }
      // space beat
      S.sp.visible = inSpace;
      if (inSpace) {
        const a = ez(ph(t, 71, 74)); S.halo.material.opacity = 0.32 * a * (0.85 + 0.15 * Math.sin(t * 3)); S.ring.material.opacity = 0.55 * a; S.ring.rotation.z = 0.3 + t * 0.15; S.sp.children[0].rotation.y = t * 0.12;
        const uf = S.ufo, ar = uf.userData.arm; let x, y, z, ry = 0.3;
        if (t < 75.4) { const u = ez(ph(t, 72, 75.4)); x = U.lerp(-24, -5.4, u); y = 5.6 - u * 0.6; z = U.lerp(9, 7, u); }
        else if (t < 77.4) { x = -5.4 + 0.15 * Math.sin(t * 6); y = 5.0 + 0.15 * Math.sin(t * 4); z = 7; }
        else { const u = ph(t, 77.4, 79.6); x = U.lerp(-5.4, -30, u * u); y = 5.0 + u * 5; z = U.lerp(7, -4, u); ry = 0.3 + PI * ez(cl(u * 3)); }
        uf.position.set(x, y, z); uf.rotation.set(0.15 * Math.sin(t * 2), ry + 0.3, 0.12 * Math.sin(t * 3));
        const nose = ez(ph(t, 75.2, 75.8)); ar.rotation.set(-2.2 * nose, 0, 0.55 * nose); uf.userData.alien.rotation.z = nose * 0.15 * Math.sin(t * 9);
        const sg = U.easeBack(cl((t - 80) / 0.4)), b = S.sign.userData.base; S.sign.visible = t > 80; S.sign.scale.set(b[0] * sg, b[1] * sg, 1);
      }
      // ---------- facts ----------
      S.pools.forEach((p, i) => { const s0 = 88.4 + i * 0.035, on = win(t, s0, 98.6); p.visible = on; if (!on) return; const h = p.userData.h, gu = ez(ph(t, 94.4, 97.6)), k = U.easeBack(cl((t - s0) / 0.3)) * (1 - gu * 0.97);
        p.position.set(U.lerp(h[0], 0.4, gu), h[1] + 0.06 * Math.sin(t * 2 + i) + gu * 0.6, U.lerp(h[2], 0.6, gu)); p.scale.setScalar(0.4 * k); p.rotation.y = 0.05 * Math.sin(t + i); });
      S.miniP.forEach(({ k, p }, i) => { const s = ((t - 99.8 - i * 0.2) % 2.3), on = win(t, 99.8, 104.3) && s > 0; p.visible = on; if (!on) return; S[k].getWorldPosition(S.v); p.position.set(S.v.x - 0.2, 0.8 + s * 0.5, S.v.z - 0.7); p.scale.setScalar(0.3 + s * 0.5); p.userData.mat.opacity = 0.7 * (1 - s / 2.3); });
      S.rings.forEach((r, i) => { r.visible = false; let src = null, s = 0;
        if (win(t, 104.8, 110)) { if (i < 3) { src = 'gp'; s = ((t - 104.8) / 1.6 + i / 3) % 1; } }
        else if (win(t, 110.4, 115)) { src = HUM[i % 5]; s = ((t - 110.4) / 1.6 + Math.floor(i / 5) / 3) % 1; }
        if (!src) return; r.visible = true; S[src].getWorldPosition(S.v); r.position.set(S.v.x, 1.0 + s * 0.6, S.v.z - 0.4); r.lookAt(camera.position); r.scale.setScalar(0.3 + s * 2.6); r.material.opacity = 0.95 * (1 - s); });
      { const on = win(t, 111, 115), b = S.db.userData.base, k = U.easeBack(cl((t - 111) / 0.4)); S.db.visible = on; S.db.scale.set(b[0] * k, b[1] * k, 1); }
      S.zz.forEach(({ k, l }, i) => { const on = win(t, 115.6, 120); l.visible = on; if (!on) return; hp(S[k], (k === 'dad' ? 3.9 : 3.2) + 0.3 * ((t * 0.8 + i * 0.3) % 1)); l.position.set(S.v.x + 0.5, S.v.y, S.v.z); l.material.opacity = 1 - ((t * 0.8 + i * 0.3) % 1) * 0.6; });
      S.jars.forEach(({ j, l }, i) => { const on = win(t, 120.4 + i * 0.25, 126), k = U.easeBack(cl((t - 120.4 - i * 0.25) / 0.35)); j.visible = l.visible = on; if (!on) return; j.scale.setScalar(k); const b = l.userData.base; l.scale.set(b[0] * k, b[1] * k, 1);
        if (i === 5) j.userData.gas.material.color.setHSL(0.27, 0.55, 0.62 + 0.08 * Math.sin(t * 6)); });
      [[S.noSmell, 122.2], [S.stink, 122.9]].forEach(([l, a]) => { const on = win(t, a, 126), b = l.userData.base, k = U.easeBack(cl((t - a) / 0.35)); l.visible = on; l.scale.set(b[0] * k, b[1] * k, 1); });
      S.ch4.forEach(({ k, l }, i) => { const a = 126.6 + i * 0.5, on = win(t, a, 131), b = l.userData.base, kk = U.easeBack(cl((t - a) / 0.35)); l.visible = on; if (!on) return; hp(S[k], k === 'dad' ? 4.4 : 4.1); l.position.copy(S.v); l.scale.set(b[0] * kk, b[1] * kk, 1); });
      S.tally.forEach((p, i) => { const a = 131.8 + i * 0.09, on = win(t, a, 137.4); p.visible = on; if (!on) return; const k = U.easeBack(cl((t - a) / 0.3)) * (1 - cl((t - 136.9) / 0.5)), h = p.userData.h; p.position.set(h[0], h[1] + 0.12 * Math.sin(t * 2 + i), h[2]); p.scale.setScalar(0.42 * k); });
      { const on = t >= 139.2 && t < 145.4, b = S.notme.userData.base, k = U.easeBack(cl((t - 139.2) / 0.35)); S.notme.visible = on; if (on) { hp(S.dog, 2.3); S.notme.position.copy(S.v); S.notme.scale.set(b[0] * k, b[1] * k, 1); } }
      window.__dbg = { s: { gp: S.gp, dad: S.dad, mom: S.mom, boy: S.boy, girl: S.girl }, camera };
    },
    bgAt: (tR) => win(Dt(tR), SP0, SP1) ? ['#1b2350', '#0f1630'] : P.sky,
    hud(g, tR, { W }) {
      const t = Dt(tR);
      const st = Math.round(cl((t - T0) / (PEAK - T0)) * 60);
      if (t < T0 && t >= 2.4) { const s = Math.ceil(T0 - t); KC.hudRec(g, t, W, { p: t / T0 * 0.1, label: 'REC : 19:59:' + String(60 - s).padStart(2, '0'), blink: true }); }
      else if (win(t, T0, SP1)) KC.hudRec(g, t, W, { p: st / 60, label: 'REC : +' + st + 's / 60s · เรื่องสมมติ', blink: true });
      else if (win(t, SP1, RW1)) { const u = ph(t, SP1, RW1); KC.hudRec(g, t, W, { p: 1 - u, label: '<< REWIND', blink: true }); }
      else if (win(t, FACT, 137.4)) { g.save(); g.font = '800 34px Kanit,sans-serif'; const tw = g.measureText('เรื่องจริง').width; g.fillStyle = 'rgba(255,248,236,.92)'; g.beginPath(); g.roundRect(56, 1420, tw + 90, 64, 32); g.fill(); g.fillStyle = '#5aa83c'; g.beginPath(); g.arc(90, 1452, 13, 0, Math.PI * 2); g.fill(); g.fillStyle = '#5a4034'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('เรื่องจริง', 116, 1453); g.restore(); }
      // smell gauge
      const gg = gT(t);
      if (t >= 25.8 && t < SP0 && gg >= 25.8) {
        const lv = cl((gg - 25.8) / 40) * 0.97, x0 = 70, x1 = W - 170, y = 1330, a = cl((t - 25.8) / 0.4);
        g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(255,248,236,.92)'; g.beginPath(); g.roundRect(x0 - 16, y - 70, x1 - x0 + 32, 140, 28); g.fill();
        g.font = '800 30px Kanit,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#5a4034'; g.fillText('ระดับกลิ่น', x0 + 4, y - 40);
        const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, '#ffe08a'); gr.addColorStop(0.45, '#b6e38a'); gr.addColorStop(0.8, '#7cc95c'); gr.addColorStop(1, '#a77be0');
        g.fillStyle = 'rgba(122,74,50,.15)'; g.beginPath(); g.roundRect(x0, y - 12, x1 - x0, 24, 12); g.fill();
        g.fillStyle = gr; g.beginPath(); g.roundRect(x0, y - 12, Math.max(24, (x1 - x0) * lv), 24, 12); g.fill();
        const st2 = [['ไข่เน่า', 0.12], ['ส้วมปั๊ม', 0.42], ['ขยะหน้าร้อน', 0.7], ['วัดไม่ได้!', 0.93]];
        g.font = '600 26px Kanit,sans-serif'; g.textAlign = 'center'; st2.forEach(([s, p]) => { g.fillStyle = lv >= p ? '#5a4034' : 'rgba(90,64,52,.4)'; g.fillText(s, x0 + (x1 - x0) * p, y + 40); });
        const mx = x0 + (x1 - x0) * lv; g.fillStyle = '#e8463c'; g.beginPath(); g.moveTo(mx - 14, y - 30); g.lineTo(mx + 14, y - 30); g.lineTo(mx, y - 12); g.fill();
        g.restore();
      }
    },
    caps: mapCaps([
      { t0: 0, t1: 2.4, y: 330, instant: true, lines: [[124, ['WHAT IF...', O]], [128, ['ทุกคนบนโลก', O]], [128, ['ตดพร้อมกัน?', GR]]] },
      { t0: 2.6, t1: 6.6, y: 300, lines: [[80, ['สมมติว่า 2 ทุ่มตรงคืนนี้', O]], [56, ['คน 8,300 ล้านคน ตดพร้อมกัน!', BR, 600]]] },
      { t0: 6.8, t1: 10.6, y: 300, lines: [[84, ['บ้านนี้ เพิ่งกินข้าวเย็นเสร็จ', O]], [58, ['ส้มตำ + ถั่วต้ม เต็มพุง', BR, 600]]] },
      { t0: 10.8, t1: 14.2, y: 300, lines: [[88, ['ท้องปู่เริ่มร้อง...', O]], [58, ['โครก... คราก... ป่องขึ้นเรื่อยๆ', BR, 600]]] },
      { t0: 14.25, t1: 15.15, y: 520, lines: [[240, ['3', O]]] },
      { t0: 15.2, t1: 16.1, y: 520, lines: [[240, ['2', O]]] },
      { t0: 16.15, t1: 17.0, y: 520, lines: [[240, ['1', O]]] },
      { t0: 17.0, t1: 21.0, y: 330, lines: [[150, ['ปู้ดดดด!!', GR]], [58, ['ทั้งโลก ในวินาทีเดียวกัน', BR, 600]]] },
      { t0: 21.2, t1: 25.6, y: 300, lines: [[84, ['วินาทีที่ 5', O]], [58, ['ม่านปลิว ต้นไม้คอพับ', BR, 600]]] },
      { t0: 25.8, t1: 30.0, y: 300, lines: [[84, ['เกจกลิ่น พุ่งไม่หยุด!', O]], [56, ['ไข่เน่า > ส้วมปั๊ม > ขยะหน้าร้อน', BR, 600]]] },
      { t0: 30.2, t1: 35.0, y: 300, lines: [[84, ['วินาทีที่ 15', O]], [58, ['ควันเขียว ล้นออกนอกบ้าน', BR, 600]]] },
      { t0: 35.2, t1: 39.6, y: 300, lines: [[84, ['รถทั้งถนน จอดสนิท', O]], [58, ['ต้นไม้เอนหนีกลิ่น', BR, 600]]] },
      { t0: 39.8, t1: 44.0, y: 300, lines: [[84, ['นกบินผ่าน... ร่วงตุ้บ!', O]], [52, ['(ไม่เป็นไร แค่มึน แล้วบินโซเซไป)', BR, 600]]] },
      { t0: 44.2, t1: 49.6, y: 300, lines: [[84, ['วินาทีที่ 30', O]], [58, ['แม่ยกเค้กวันเกิดปู่มาพอดี', BR, 600]]] },
      { t0: 49.8, t1: 58.0, y: 320, lines: [[140, ['พรึ่บ!!!', O]], [54, ['เทียนเจอก๊าซ หัวปู่ดำปี๋', BR, 600]], [44, ['(เรื่องสมมติ ห้ามลองที่บ้าน)', BR, 600]]] },
      { t0: 58.2, t1: 63.0, y: 300, lines: [[84, ['วินาทีที่ 45', O]], [58, ['ข่าวด่วน ทุกช่องทั่วโลก', BR, 600]]] },
      { t0: 63.2, t1: 69.8, y: 300, lines: [[80, ['สเปรย์ปรับอากาศ หมดโลก', O]], [58, ['หน้ากากขายดีกว่าทองคำ', BR, 600]]] },
      { t0: 70.6, t1: 75.0, y: 300, lines: [[84, ['วินาทีที่ 60', O]], [58, ['กลิ่นลอยขึ้นไปถึงอวกาศ', BR, 600]]] },
      { t0: 75.2, t1: 79.6, y: 300, lines: [[84, ['มนุษย์ต่างดาว ปิดจมูก', O]], [58, ['กลับลำ ไม่แวะแล้ว!', BR, 600]]] },
      { t0: 79.8, t1: 84.2, y: 300, lines: [[80, ['โลกได้ชื่อใหม่...', O]], [58, ['ดาวเขียว กลิ่นแรงที่สุดในระบบสุริยะ', BR, 600]]] },
      { t0: 84.8, t1: 88.0, y: 300, lines: [[110, ['เดี๋ยวก่อน!', O]], [58, ['แต่ความจริงคือ...', BR, 600]]] },
      { t0: 88.2, t1: 93.4, y: 290, lines: [[76, ['ตดพร้อมกัน 1 ครั้ง', O]], [76, ['เท่ากับราว 70 สระโอลิมปิก', O]], [42, ['ประมาณจาก ~22 มล./ครั้ง × 8,300 ล้านคน', BR, 600]]] },
      { t0: 93.6, t1: 99.4, y: 290, lines: [[72, ['ฟังดูเยอะ... แต่อากาศทั้งโลก', O]], [76, ['หนักกว่า ~20 ล้านล้านเท่า', O]], [40, ['คำนวณคร่าวๆ จากมวลอากาศทั้งโลก ~5,150 ล้านล้านตัน', BR, 600]]] },
      { t0: 99.6, t1: 104.4, y: 300, lines: [[82, ['กลิ่นจาง จนแทบหายไป', O]], [58, ['ไม่มีหมอกเขียวคลุมโลก', BR, 600]]] },
      { t0: 104.6, t1: 110.0, y: 300, lines: [[78, ['ไม่มีเสียงบึ้ม ดังสนั่นโลก', O]], [52, ['เสียงเบาลงตามระยะ ได้ยินแค่คนใกล้ๆ', BR, 600]]] },
      { t0: 110.2, t1: 115.0, y: 300, lines: [[82, ['10 คนตดพร้อมกัน', O]], [56, ['ดังขึ้นแค่ราว +10 dB ไม่ใช่ดังขึ้น 10 เท่า', BR, 600]]] },
      { t0: 115.2, t1: 120.0, y: 300, lines: [[82, ['แถมครึ่งโลกกำลังหลับ', O]], [56, ['ตอนหลับ คนตดน้อยกว่าตอนกลางวัน', BR, 600]]] },
      { t0: 120.2, t1: 125.6, y: 300, lines: [[74, ['ก๊าซในตด เกือบ 99% ไม่มีกลิ่น', O]], [56, ['ตัวเหม็น คือก๊าซกำมะถันแค่นิดเดียว', BR, 600]]] },
      { t0: 125.8, t1: 131.0, y: 300, lines: [[80, ['จุดไฟติดด้วยมีเทน?', O]], [56, ['คนที่ตดมีมีเทน มีแค่ราว 1 ใน 3', BR, 600]]] },
      { t0: 131.2, t1: 137.4, y: 290, lines: [[78, ['คนเราตดเฉลี่ย', O]], [112, ['วันละ 32 ครั้ง', GR]], [50, ['ปกติมาก เป็นงานของจุลินทรีย์ในลำไส้', BR, 600]]] },
      { t0: 137.6, t1: 145.4, y: 300, lines: [[86, ['บ้านคุณ ใครตดดังสุด?', O]], [58, ['คอมเมนต์บอกหน่อย!', BR, 600]], [36, ['ที่มา: Gut 1991 · U. Maryland 2026 · UN WPP 2024', BR, 600]]] },
    ]),
    trans: [{ t: Rt(69.9), dur: 1.0, type: 'iris', color: '#1b2350' }, { t: Rt(84.1), dur: 1.0, type: 'iris', color: '#1b2350' }],
    audio: mapAud([
      [0.15, 'chime'], [2.6, 'soft'], [6.8, 'pop'], [7.4, 'pop'], [10.8, 'tummy'], [12.4, 'tummy'], [13.6, 'tummy'],
      [14.25, 'beep'], [15.2, 'beep'], [16.15, 'beep'],
      [17.0, 'fart', { n: 22, vol: 0.055 }], [17.1, 'pfft'], [17.25, 'fart', { n: 10, vol: 0.04 }], [17.4, 'boing'], [17.6, 'pfft'], [17.8, 'giggle'],
      [17.3, 'pop'], [17.8, 'pop'], [18.3, 'pop'], ...Array.from({ length: 9 }, (_, i) => [17.9 + i * 0.32, 'pop']), [18.2, 'fart', { n: 12, vol: 0.035 }], [18.7, 'pfft'], [19.2, 'fart', { n: 9, vol: 0.03 }], [19.6, 'giggle'],
      [21.2, 'glide', { dur: 1.2 }], [22.2, 'soft'], [25.8, 'tok'], [26.3, 'tok'], [26.8, 'tok'],
      [30.2, 'glide', { dur: 1.6 }], [31.0, 'roar', { dur: 2 }], [35.2, 'soft'], [36.0, 'tok'],
      [38.0, 'twinkle'], [40.3, 'glide', { dur: 1.0 }], [41.3, 'boing'], [41.5, 'twinkle'], [42.6, 'giggle'],
      [44.2, 'pop'], [44.6, 'chime'], [48.4, 'tok'], [49.95, 'flare'], [50.1, 'boing'], [50.7, 'pfft'],
      [54.0, 'giggle'], [58.2, 'glide', { dur: 1.2 }], [58.6, 'bell'], [60.0, 'tok'], [61.0, 'tok'], [62.0, 'tok'], [63.2, 'soft'], [66.0, 'shimmer'],
      [69.9, 'glide', { dur: 1.0 }], [70.6, 'shimmer'], [72.0, 'glide', { dur: 2.5 }], [75.3, 'pfft'], [75.5, 'giggle'], [77.4, 'glide', { dur: 1.8 }], [80.0, 'chime'], [80.1, 'shimmer'],
      [84.1, 'glide', { dur: 1.0 }], [84.7, 'rewind'], [84.9, 'boing'],
      [88.2, 'bell'], ...Array.from({ length: 10 }, (_, i) => [88.4 + i * 0.245, 'pop']), [94.4, 'glide', { dur: 1.2 }], [97.6, 'twinkle'],
      [99.6, 'soft'], [100.0, 'pfft'], [102.3, 'pfft'], [104.6, 'bell'], [104.9, 'pfft'], [110.2, 'tok'], [111.0, 'chime'],
      [115.2, 'soft'], [120.2, 'bell'], ...Array.from({ length: 6 }, (_, i) => [120.4 + i * 0.25, 'pop']), [122.2, 'chime'], [122.9, 'boing'],
      [125.8, 'bell'], [126.6, 'pop'], [127.1, 'pop'], [127.6, 'pop'],
      [131.2, 'bell'], ...Array.from({ length: 16 }, (_, i) => [131.8 + i * 0.18, 'tok']), [134.8, 'shimmer'],
      [137.6, 'chime'], [138.2, 'pfft'], [138.4, 'giggle'], [139.2, 'pop'], [140.2, 'giggle'],
    ]),
    bed: [VE.voiceBed(VOICE), CK.musicBed(Rt(0.2), Rt(13.9), CK.MUSIC.CUTE), CK.musicBed(Rt(17.6), Rt(69.8), CK.MUSIC.CUTE), CK.musicBed(Rt(70.6), Rt(84.0), CK.MUSIC.NIGHT), CK.musicBed(Rt(87.6), Rt(137.4), CK.MUSIC.CUTE), CK.musicBed(Rt(137.4), Rt(145.6), CK.MUSIC.WARM)],
  });
})();
