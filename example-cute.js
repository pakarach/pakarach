/* EXAMPLE (kit: cute) — RuNgee cute clay look: "What if แรงโน้มถ่วงหายไป 60 วินาที?" one scene, 15 s.
   Build: node build.js example-cute.js out.html --kit fact,clay,cute */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, P = KC.pal, O = P.orange, BR = P.brown;
  const T0 = 6.0, SIM = 7.0; // gravity off at T0; 60 story-seconds shown over SIM real seconds
  const LK = [0.4, 2.0, -0.2];
  const CAM = [
    { t: 0, pos: KC.cam(0.62, 0.42, 30, LK), look: LK, fov: 30 },
    { t: 5.8, pos: KC.cam(0.58, 0.4, 27.5, [0.4, 2.0, 0]), look: [0.4, 2.0, 0], fov: 30 },
    { t: 9.4, pos: KC.cam(0.52, 0.36, 30, [0.3, 3.0, -0.2]), look: [0.3, 3.0, -0.2], fov: 30 },
    { t: 13.4, pos: KC.cam(0.44, 0.32, 33, [0.3, 3.8, -0.3]), look: [0.3, 3.8, -0.3], fov: 30 },
  ];
  const F = [];

  VE.run({
    DUR: 15, file: 'example-cute', title: 'What if แรงโน้มถ่วงหาย', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'ถ้า... จะเป็นยังไง', color: '#2ee6c5', icon: 'globe', bg: ['#0f1630', '#1b2a55'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
    capStyle: KC.CAP, vignette: KC.VIGNETTE,
    post: KC.post(KC.focusOn((S) => S.kid, 1.6)),
    setup({ scene, renderer }) {
      FK.softSfx(); KC.seed(7);
      KC.lights(T, scene, renderer);
      const S = {}, add = (o, x, y, z, ry) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; scene.add(o); return o; };
      const R = KC.room(T); scene.add(R.g);
      const fl = (o, opt) => { const f = KC.floater(o, opt); F.push(f); return f; };
      const out = R.outs; fl(out.trees[0], { d: 0.8, k: 0.12, spin: [0.2, 0.1, 0.5] }); fl(out.trees[1], { d: 1.4, k: 0.1, spin: [0.4, 0.1, -0.3] }); fl(out.trees[3], { d: 1.0, k: 0.11 });
      fl(out.cars[0], { d: 0.6, k: 0.1, spin: [0.3, 0.5, 0.2] }); fl(out.cars[1], { d: 1.6, k: 0.09, spin: [0.2, -0.3, 0.4] });
      [[-0.9, '#7cc95c', 0.5, 0.1], [0.5, '#9bd66f', 1.1, 0.08]].forEach(([dz, c, d, k]) => fl(add(KC.potSmall(T, c), R.sill.x, R.sill.y, R.sill.z + dz), { d, k }));
      add(KC.rug(T), 0.3, 0, 0.9);
      add(KC.desk(T), -4.0, 0, -0.4);
      fl(add(KC.chair(T), -2.55, 0, 0.6, -PI / 2 + 0.25), { d: 1.9, k: 0.05, spin: [0.15, 0.2, 0.1] });
      [['#7aa7e8', 0.16], ['#ff8a65', 0.14], ['#ffd166', 0.15], ['#7cc95c', 0.13]].forEach(([c, w], i) => fl(add(KC.book(T, c, w, 0.7, 0.55), -4.3, 2.06, -1.6 + i * 0.19, PI / 2), { d: 0.15 * i, k: 0.13 + i * 0.01, dx: 0.05, spin: [0.6, 0.8, 0.5] }));
      fl(add(KC.book(T, '#ff9fb2', 0.9, 0.1, 0.7), -3.7, 1.76, 0.3, 0.3), { d: 0.3, k: 0.14, dx: 0.1, spin: [0.5, 0.3, 0.7] });
      fl(add(KC.globe(T), -4.2, 1.71, 0.9), { d: 0.7, k: 0.11, spin: [0.2, 1.2, 0.3] });
      [['#ffd166', -3.5, 1.2, 0.4], ['#7aa7e8', -3.8, 1.0, -0.8], ['#ff8a65', -3.35, 0.95, 0.0]].forEach(([c, x, z, ry], i) => { const p = add(KC.pencil(T, c), x, 1.78, z); p.rotation.set(0, ry, PI / 2); fl(p, { d: 0.05 + i * 0.12, k: 0.16, dx: 0.08, dz: 0.05, spin: [1.4, 0.6, 1.1] }); });
      add(KC.bed(T), 3.1, 0, 0.6);
      fl(add(KC.pillow(T), 3.1, 1.6, -0.95), { d: 0.9, k: 0.1, spin: [0.4, 0.5, 0.3] });
      fl(add(KC.laptop(T), 2.6, 1.5, 1.6, 0.5), { d: 0.4, k: 0.12, spin: [0.5, 0.4, 0.6] });
      add(KC.nightstand(T), 1.0, 0, -1.4);
      S.mug = fl(add(KC.mug(T), 1.0, 1.1, -1.4, 0.4), { d: 0.35, k: 0.1, spin: [0.3, 0.3, 0.5] });
      S.coffee = []; for (let i = 0; i < 6; i++) { const c = KC.mesh(T, new T.SphereGeometry(0.09 + KC.rnd() * 0.07, 14, 10), KC.mat(T, '#7a4a32', { roughness: 0.35 }), 0, 0, 0, scene); c.userData = { a: KC.rnd() * 6, d: 0.45 + i * 0.12, r: 0.3 + KC.rnd() * 0.5 }; c.visible = false; S.coffee.push(c); }
      fl(add(KC.ball(T), 2.0, 0, 3.5), { d: 0.2, k: 0.17, dx: 0.14, dz: -0.04, spin: [0.8, 0.5, 0.6] });
      [[-1.6, 3.9], [0.0, -3.6]].forEach(([x, z], j) => { for (let i = 0; i < 3; i++) fl(add(KC.book(T, P.candy[(i + j) % 5], 0.9, 0.16, 0.65), x, 0.09 + i * 0.17, z, i * 0.3), { d: 0.25 + i * 0.2 + j * 0.3, k: 0.11 + i * 0.02, spin: [0.5, 0.7, 0.4] }); });
      fl(add(KC.plant(T), -4.4, 0, 3.8), { d: 1.2, k: 0.08, spin: [0.2, 0.3, 0.2] });
      fl(add(KC.cast(T, 'dog'), -1.3, 0, 2.4, 0.7), { d: 0.55, k: 0.1, dx: -0.03, spin: [0.5, 0.6, 0.8] });
      S.kid = add(KC.cast(T, 'boy'), 0.1, 0, 1.3, 0.55);
      S.kidF = KC.floater(S.kid, { d: 1.3, k: 0.045, ph: 1, manual: true });
      S.spark = KC.sparkles(T, scene, 34);
      S.trails = F.filter((f, i) => i % 2 === 0).concat([S.kidF]).map((f) => KC.trail(T, scene, f));
      KC.shadows(scene, R.noCast);
      S.v = new T.Vector3();
      return S;
    },
    update(t, S, { camera }) {
      KC.floatAt(F, t, T0);
      const mp = S.mug.obj.position;
      S.coffee.forEach((c) => { const s = t - T0 - c.userData.d; c.visible = s > 0; if (!c.visible) return; const a = c.userData.a + s * 1.2; c.position.set(mp.x + Math.cos(a) * c.userData.r * Math.min(1, s), mp.y + 0.8 + s * 0.35 + 0.05 * s * s, mp.z + Math.sin(a) * c.userData.r * Math.min(1, s)); });
      const kid = S.kid, ks = KC.fpos(S.kidF, t, T0, S.v); kid.position.copy(S.v);
      kid.userData.setExpr(t < T0 ? 'happy' : t < T0 + 1.6 ? 'worried' : 'giggle');
      kid.userData.tick(t, { wave: t > 2.8 && t < 4.6 });
      const up = U.easeOut(U.clamp((t - T0 - 0.4) / 0.8));
      if (up > 0) { kid.userData.arm1.rotation.z = U.lerp(kid.userData.arm1.rotation.z, 2.3, up); kid.userData['arm-1'].rotation.z = U.lerp(kid.userData['arm-1'].rotation.z, -2.3, up); }
      kid.rotation.z = 0.12 * Math.sin(ks * 1.3) * Math.min(1, ks); kid.rotation.y = 0.55 + 0.25 * Math.sin(ks * 0.7) * Math.min(1, ks);
      KC.groundBlob(kid);
      KC.sparkAt(S.spark, t, t > T0 ? 1 : 0.17);
      S.trails.forEach((tr) => KC.trailAt(tr, t, T0));
      VE.camAt(CAM, t, camera, 0.12);
    },
    bgAt: () => P.sky,
    hud(g, t, { W }) { const sim = Math.round(U.clamp((t - T0) / SIM) * 60); KC.hudRec(g, t, W, { p: sim / 60, label: 'REC : ' + sim + 's / 60s', blink: t > T0, until: 13.5 }); },
    caps: [
      { t0: 0, t1: 2.6, y: 330, instant: true, lines: [[132, ['WHAT IF...', O]], [120, ['แรงโน้มถ่วงหายไป', O]], [132, ['60 วินาที?', O]]] },
      { t0: 2.8, t1: 5.8, y: 300, lines: [[86, ['ห้องนอนธรรมดา', O]], [58, ['ทุกอย่างติดพื้น เพราะโลกดึงไว้', BR, 600]]] },
      { t0: 6.0, t1: 9.4, y: 300, lines: [[98, ['วินาทีที่ 0', O]], [58, ['ของที่ไม่ได้ยึดไว้... ลอยขึ้นหมด', BR, 600]]] },
      { t0: 9.6, t1: 13.4, y: 300, lines: [[80, ['60 วินาที ลอยสูงราว 57 เมตร', O]], [54, ['โลกยังหมุน แต่ไม่มีอะไรดึงไว้แล้ว', BR, 600]]] },
    ],
    trans: [],
    audio: [[0.15, 'chime'], [2.8, 'soft'], [6.0, 'glide', { dur: 1.2 }], [6.1, 'twinkle'], [6.3, 'pop'], [6.6, 'bubble'], [7.0, 'pop'], [7.4, 'bubble'], [7.9, 'pop'], [9.6, 'chime'], [11.5, 'twinkle']],
    bed: [CK.musicBed(0, 13.5, CK.MUSIC.CUTE)],
  });
})();
