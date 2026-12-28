/* พ่อแม่หัวจะปวด — ลูกรอไม่ได้ เพราะใจร้อน จริงไหม? (info, format งานวิจัยบอกว่า, voice Laomedeia, kit-family; 29 Dec 2026)
   Sources: Kidd, Palmeri & Aslin 2013 "Rational snacking", Cognition, PMC3730121 (28 children aged 3;6-5;10, 14 per group; two promises kept or broken, crayons then stickers; mean wait 12 min 2 s vs 3 min 2 s; 9/14 vs 1/14 waited the full 15 min); University of Rochester news release Oct 2012 (Kidd: don't do the test on your kitchen table); Michaelson & Munakata 2016, Dev Sci, via CU Boulder (34 children, same direction); CDC Essentials for Parenting Toddlers, Building Structure (30 Apr 2026: follow through = do what you say).
   Green = promise kept, orange = promise broken, in clothes, room and numbers.
   Build: node build.js kha-nom-ro.js kha-nom-ro.html --kit clay,family --title "ลูกรอไม่ได้ เพราะใจร้อน จริงไหม?" --data reel=docs/family/safe.json --data vo=vo-kha-nom-ro.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 3.2], ['s1', 7], ['s2', 7], ['s3', 11], ['s4', 7], ['s5', 8], ['s6', 9], ['s7', 8], ['s8', 10], ['s9', 6], ['s10', 9], ['end', 1.6]];
  if (DATA.vo) { const add = { s3: 0.3, s5: 0.8, s6: 0.9, s8: 0.6, s10: 2.2 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.7 + (add[id] || 0.1); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const P = (id, f) => at(id) + B.dur(id) * f, TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const HM = 0, A = 40, N = 80, D = 120;
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's10';
  const C2 = TM('s2', 0, 0.55), G3 = TM('s3', 0, 0.05), B3 = TM('s3', 1, 0.36), W3 = TM('s3', 2, 0.78), S3 = TM('s3', 3, 0.58), E4 = TM('s4', 0, 0.45), F4 = TM('s4', 1, 0.7), A5 = TM('s5', 0, 0.42), B5 = TM('s5', 1, 0.86), A6 = TM('s6', 0, 0.45), B6 = TM('s6', 1, 0.85), A7 = TM('s7', 0, 0.55), A8 = TM('s8', 0, 0.05), B8 = TM('s8', 1, 0.4), C8 = TM('s8', 2, 0.65), N8 = B8 - 0.85, A9 = TM('s9', 0, 0.3), A10 = TM('s10', 0, 0.1), B10 = TM('s10', 1, 0.42), C10 = TM('s10', 2, 0.6), D10 = TM('s10', 3, 0.8);
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  /* [start, end, from, to]; s3 has two rooms */
  const SHOTS = [
    [0, end('cover'), FW(HM, 0.2, 4.2, 2.46, 0.12), FW(HM, 0.2, 4.05, 2.46, 0.12)],
    [at('s1'), end('s1'), FW(D, 0.2, 5.3, 2.7, 0.12), FW(D, 0.2, 5.05, 2.68, 0.12)],
    [at('s2'), end('s2'), FW(A + 0.22, 0.2, 5.0, 2.8, 0.1), FW(A + 0.22, 0.2, 4.8, 2.78, 0.1)],
    [at('s3'), B3 - 0.1, FW(A + 0.22, 0.2, 5.0, 2.8, 0.1), FW(A + 0.22, 0.2, 4.8, 2.78, 0.1)],
    [B3 - 0.1, end('s3'), FW(N + 0.22, 0.2, 5.0, 2.8, 0.1), FW(N + 0.22, 0.2, 4.8, 2.78, 0.1)],
    [at('s4'), end('s4'), FW(D, 0.2, 5.1, 2.7, 0.14), FW(D, 0.2, 4.95, 2.68, 0.14)],
    [at('s5'), end('s5'), FW(D, 0.2, 4.95, 2.7, 0.14), FW(D, 0.2, 4.95, 2.7, 0.14)],
    [at('s6'), end('s6'), FW(D, 0.2, 4.95, 2.7, 0.14), FW(D, 0.2, 4.85, 2.7, 0.14)],
    [at('s7'), end('s7'), FW(N + 0.1, 0.2, 4.7, 2.75, 0.1), FW(N + 0.1, 0.2, 4.5, 2.72, 0.1)],
    [at('s8'), end('s8'), FW(HM, 0.2, 5.0, 3.5, 0.08), FW(HM, 0.2, 4.85, 3.45, 0.08)],
    [at('s9'), end('s9'), FW(HM + 0.2, 0.2, 5.0, 2.8, 0.1), FW(HM + 0.2, 0.2, 4.8, 2.78, 0.1)],
    [at('s10'), end('s10'), FW(HM + 0.2, 0.2, 5.0, 2.95, 0.1), FW(HM + 0.2, 0.2, 4.85, 2.95, 0.1)],
  ];
  const CAM = []; for (const [a, b, p, q] of SHOTS) CAM.push(Object.assign({ t: a }, p), Object.assign({ t: b - 0.001 }, q));
  let CAMR = null; const wp = (o, y) => { const v = V3(0, y || 0, 0); o.localToWorld(v); v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; }, wq = (x, y, z) => { const v = V3(x, y, z).project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; };
  const KEPT = '#2f8f7a', BROKE = '#d9682b', TOP = 0.7;

  const au = () => VE.audio;
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.05 }));
  VE.registerSfx('count', (t, o) => { const n = (o && o.n) || 8; for (let i = 0; i < n; i++) au().tone(t + i * 0.09, 700 + i * 40, 0.03, { vol: 0.03, rel: 0.03 }); });
  VE.registerSfx('clock', (t, o) => { const n = (o && o.n) || 8, g = (o && o.gap) || 0.4; for (let i = 0; i < n; i++) au().tone(t + i * g, i % 2 ? 900 : 1150, 0.02, { vol: 0.03, rel: 0.02 }); });

  VE.run({
    DUR, file: 'kha-nom-ro', title: 'ลูกรอไม่ได้ เพราะใจร้อน จริงไหม?', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'เรื่องต้องรู้', icon: 'heart', color: '#ff8fab', bg: ['#f3ead9', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(40,30,50,.34)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene); scene.add(key.target);
      const M = (c) => (typeof c === 'string' ? FAM.mat(c, 0.75) : c);
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 48), M(c)); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, M(c), a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const room = (x, wall, floor, wain) => { const g = new T.Group(); g.position.x = x; scene.add(g); const w = new T.Mesh(new T.PlaneGeometry(18, 10), FAM.mat(wall, 0.95)); w.position.set(0, 5, -1.9); w.receiveShadow = true; g.add(w); box(g, 18, 0.9, 0.06, wain, 0, 0.45, -1.87, 0.02); box(g, 18, 0.09, 0.1, '#fff6ea', 0, 0.93, -1.84, 0.03); box(g, 18, 0.14, 0.1, '#fff6ea', 0, 0.07, -1.82, 0.02); const f = new T.Mesh(new T.PlaneGeometry(18, 18), FAM.mat(floor, 0.88)); f.rotation.x = -PI / 2; f.position.set(0, 0, 7); f.receiveShadow = true; g.add(f); return g; };
      /* desk with a closed front: the step the children stand on is hidden behind it. Top at TOP, depth z 0.22-1.0 */
      const desk = (p, x, w, top, front, knob) => { box(p, w, 0.09, 0.8, top, x, TOP - 0.045, 0.62, 0.04); box(p, w - 0.16, TOP - 0.09, 0.62, front, x, (TOP - 0.09) / 2, 0.6, 0.03); const n = Math.max(2, Math.round(w / 1.1)); for (let i = 0; i < n; i++) { const c = x + (i - (n - 1) / 2) * (w - 0.3) / n; box(p, (w - 0.3) / n - 0.08, TOP - 0.24, 0.03, top, c, (TOP - 0.09) / 2, 0.915, 0.03); ball(p, 0.035, knob, c, TOP * 0.62, 0.945); } };
      const shelf = (p, x, y, cols) => { box(p, 1.5, 0.08, 0.32, '#fff6ea', x, y, -1.68, 0.03); cols.forEach((c, i) => { const h = 0.3 + (i * 7 % 4) * 0.05; box(p, 0.13, h, 0.22, c, x - 0.55 + i * 0.16, y + 0.04 + h / 2, -1.68, 0.02); }); };
      const mm = (p) => { const g = new T.Group(); p.add(g); const m = FAM.mat('#f59bb0', 0.6); cyl(g, 0.115, 0.115, 0.13, m, 0, 0.085, 0); for (const y of [0.02, 0.15]) { const o = FAM.mesh(new T.TorusGeometry(0.095, 0.022, 12, 36), m); o.rotation.x = PI / 2; o.position.y = y; g.add(o); } cyl(g, 0.098, 0.098, 0.165, m, 0, 0.085, 0); return g; };
      const plate = (p, x, z, c) => { const g = new T.Group(); g.position.set(x, TOP, z); p.add(g); cyl(g, 0.27, 0.2, 0.035, c, 0, 0.018, 0); cyl(g, 0.2, 0.2, 0.01, '#fff6ea', 0, 0.036, 0); return g; };

      /* home kitchen */
      const H = room(HM, '#f2c98f', '#a9694b', '#dc9f63'); const win = new T.Group(); win.position.set(-1.45, 2.95, -1.86); H.add(win); const sky = new T.Mesh(new T.PlaneGeometry(1.4, 1.5), new T.MeshBasicMaterial({ color: FAM.col('#bfe3f5') })); win.add(sky); for (const [w, h, x, y] of [[1.6, 0.12, 0, 0.78], [1.7, 0.14, 0, -0.78], [0.12, 1.6, -0.74, 0], [0.12, 1.6, 0.74, 0], [0.06, 1.5, 0, 0], [1.5, 0.06, 0, 0]]) box(win, w, h, 0.1, '#fff6ea', x, y, 0.04, 0.02);
      shelf(H, 1.55, 2.55, ['#e8505b', '#7fa8a0', '#f2b632', '#3f7fd0', '#ee9fb0']); const hd = new T.Group(); H.add(hd); desk(hd, -0.45, 2.7, '#9a5f3e', '#c9805a', '#f2c14e');
      const hp = plate(H, -0.6, 0.72, '#5b9fc4'), hm = mm(hp); hm.position.y = 0.04; hm.scale.setScalar(1.35);
      const ice = new T.Group(); hp.add(ice); ice.position.y = 0.04; cyl(ice, 0.17, 0.1, 0.13, '#3f7fd0', 0, 0.065, 0); ball(ice, 0.115, '#f7a8b8', -0.06, 0.17, 0.02); ball(ice, 0.115, '#7a4a30', 0.07, 0.17, 0.0); ball(ice, 0.105, '#f2c632', 0.0, 0.29, 0.0); ball(ice, 0.04, '#e8505b', 0, 0.41, 0);

      /* two lab rooms, same furniture, own colour */
      const lab = (x, wall, wain, acc) => { const g = room(x, wall, '#c18f62', wain); cyl(g, 2.3, 2.3, 0.03, acc, 0.2, 0.016, 0.3); desk(g, -0.75, 2.0, '#b0744c', acc, '#fff6ea'); shelf(g, 0.5, 2.75, ['#e8505b', '#f2b632', '#3f7fd0', '#ee9fb0', '#7fa8a0']); const d = new T.Group(); g.add(d); d.position.set(2.45, 0, -1.75); box(d, 1.15, 2.6, 0.08, '#fff6ea', 0, 1.3, 0, 0.03); box(d, 0.95, 2.45, 0.1, '#8a6fa8', 0, 1.23, 0.02, 0.03); ball(d, 0.055, '#f2c14e', -0.36, 1.2, 0.1); return g; };
      const LA = lab(A, '#a9d3c0', '#86bda6', '#5fae97'), LB = lab(N, '#f0bf9b', '#dc9c70', '#e08a55');
      /* old crayons in a closed jar */
      const CR = ['#c25560', '#c79a3c', '#4f77a8', '#5f9a78'], jar = (p) => { const g = new T.Group(); g.position.set(-0.75, TOP, 0.66); p.add(g); CR.forEach((c, i) => { const o = cyl(g, 0.03, 0.03, 0.2 + (i % 2) * 0.04, c, (i - 1.5) * 0.055, 0.14, 0); o.rotation.z = (i - 1.5) * 0.12; }); cyl(g, 0.16, 0.16, 0.3, FAM.mat('#cfe6ef', 0.15, { transparent: true, opacity: 0.4 }), 0, 0.15, 0); cyl(g, 0.17, 0.17, 0.07, '#e8505b', 0, 0.33, 0); return g; };
      const jars = [jar(LA), jar(LB)];
      /* the big colour set, held by the researcher */
      const set = new T.Group(); box(set, 0.66, 0.3, 0.2, '#3f7fd0', 0, 0, 0, 0.03); box(set, 0.5, 0.14, 0.02, '#ffe08a', 0, -0.03, 0.1, 0.01); ['#e8505b', '#f28a2e', '#f2c632', '#57b66a', '#3fb0c8', '#6a63c9', '#e07ab0'].forEach((c, i) => { const x = -0.255 + i * 0.085; cyl(set, 0.034, 0.034, 0.16, c, x, 0.2, 0); cyl(set, 0.008, 0.034, 0.06, c, x, 0.31, 0); });

      /* comparison room: one long desk, two children */
      const DU = room(D, '#a7bfe0', '#c18f62', '#8aa6cf'); cyl(DU, 2.9, 2.9, 0.03, '#e6b65a', 0, 0.016, 0.3); desk(DU, 0, 4.5, '#b0744c', '#7a69a8', '#ffe08a');
      const pl = [-1.12, 1.12].map((x, i) => plate(DU, x, 0.72, i ? '#5fae97' : '#e08a55')), ml = pl.map((p) => { const m = mm(p); m.position.y = 0.04; return m; });

      const lp = plate(LB, -0.75, 0.72, '#5b9fc4'), lm = mm(lp); lm.position.y = 0.04; lm.scale.setScalar(1.25);
      const cloud = new T.Group(); scene.add(cloud); const cw = FAM.mat('#fffaf2', 0.95); for (const [x, y, r] of [[0, 0, 0.44], [-0.38, 0.04, 0.3], [0.38, 0.03, 0.3], [-0.2, 0.26, 0.3], [0.2, 0.26, 0.3], [-0.2, -0.22, 0.28], [0.2, -0.22, 0.28]]) ball(cloud, r, cw, x, y, -0.12, 1, 1, 0.4); const tm = [-0.19, 0.19].map((x) => { const o = mm(cloud); o.position.set(x, -0.18, 0.2); o.scale.setScalar(1.4); o.traverse((q) => { if (q.material) q.material = FAM.mat('#f59bb0', 0.6); }); return o; }); const trail = [ball(scene, 0.06, cw, N - 0.02, 1.95, 0.3), ball(scene, 0.09, cw, N + 0.16, 2.1, 0.3)];

      /* cast: the family, plus the researcher and one child per group */
      const mom = FAM.make('mom'), dad = FAM.make('dad'), kid = FAM.make('mama'), res = FAM.make('mom', { patch: false, hair: '#33292b', spec: { top: '#eef3f6', trim: '#c9d6df', inner: '#6a8fc0', bottom: '#4b4a57', shoe: '#8a6fa8', brow: '#33292b' } });
      const kb = FAM.make('mama', { hair: '#5a3826', spec: { stripe: '#e87a35', trim: '#d9682b', bottom: '#8a5a3c', brow: '#5a3826', shoe: '#fff6ea' } }), kg = FAM.make('mama', { hair: '#3a2c2c', spec: { stripe: '#3fa58c', trim: '#2f8f7a', bottom: '#4d6fa3', brow: '#3a2c2c', shoe: '#fff6ea' } });
      for (const o of [mom, dad, kid, res, kb, kg]) { o.rotation.order = 'YXZ'; scene.add(o); } res.userData.up.add(set); set.position.set(0, 0.3, 0.46);
      return { key, hd, hp, hm, ice, jars, set, pl, ml, lp, lm, cloud, trail, mom, dad, kid, res, kb, kg };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), t0 = at(b), { mom: M, dad: F, kid: K, res: R, kb: KB, kg: KG } = s, orange = b === 's3' && t >= B3 - 0.1;
      const O = b === 'cover' || b === 's8' || b === 's9' || b === 's10' ? HM : b === 's2' || (b === 's3' && !orange) ? A : b === 's3' || b === 's7' ? N : D;
      for (const o of [M, F, K, R, KB, KG, s.hd, s.hp, s.set, s.lp, s.cloud, ...s.jars, ...s.pl]) o.visible = false; s.trail.forEach((o) => (o.visible = false)); for (const g of [M, F, K, R, KB, KG]) g.userData.setExpr('normal'); s.hm.visible = true; s.ice.visible = false; s.ml.forEach((m) => { m.visible = true; m.position.set(0, 0.04, 0); m.scale.setScalar(1.25); });
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); };
      const STEP = 0.37, KZ = -0.14, onDesk = { 1: [0.38, 0.175, 0.45], '-1': [0.38, 0.175, 0.45] }, standArm = { 1: [0.44, 0.1, 0.12], '-1': [0.44, 0.1, 0.12] };
      if (b === 'cover') {
        s.hd.visible = s.hp.visible = true; put(K, HM - 0.05, STEP, KZ, 0); s.hp.position.x = 0.0; K.userData.tick(t + 0.6, null, { head: [0.2, 0, 0.05], arm: { 1: [0.4, 0.175, 0.45], '-1': [0.4, 0.175, 0.45] } });
      } else if (b === 's1' || b === 's4' || b === 's5' || b === 's6') {
        const has = b !== 's1'; s.pl.forEach((p) => (p.visible = has)); const drop = b === 's4' ? ease(t0 + 0.2, t0 + 0.6, t) : 1; s.ml.forEach((m) => { m.position.y = mix(0.5, 0.04, drop); m.scale.setScalar(Math.max(0.01, 1.25 * U.clamp(drop * 3))); });
        put(KB, D - 1.12, STEP, KZ, 0.05); put(KG, D + 1.12, STEP, KZ, -0.05);
        const look = has ? 0.18 : 0.02, sw = 0.1 * Math.sin(t * 1.7); KG.userData.tick(t, null, { head: [look + (b === 's5' ? 0.03 * Math.sin(t * 3) : 0), b === 's5' || b === 's6' ? sw : 0, 0], arm: onDesk });
        /* the orange child takes the marshmallow when his 3 minutes are up */
        const g = b === 's5' ? ease(A5 - 0.15, A5 + 0.2, t) : 0, up = b === 's5' ? ease(A5 + 0.25, A5 + 0.65, t) : 0, gone = b === 's6' ? 1 : b === 's5' ? ease(A5 + 0.62, A5 + 0.8, t) : 0, back = b === 's5' ? ease(A5 + 0.85, A5 + 1.2, t) : 0, chew = b === 's5' && t > A5 + 0.85 && t < A5 + 2.6;
        const hz = 0.8, reachP = [-0.0, 0.2, hz - 0.03], lift = [-0.02, 0.47, 0.7], q = [0, 1, 2].map((i) => mix(mix(mix(onDesk[1][i], reachP[i], g), lift[i], up), onDesk[1][i], back));
        KB.userData.tick(t, null, { reach: 1.9, open: up > 0.4 && gone < 1, talk: chew, head: [mix(look, 0.26, up * (1 - back)), b === 's6' ? 0.35 : 0, 0], arm: { 1: q, '-1': onDesk['-1'] } });
        if (g > 0 && b === 's5' && up > 0) { const m = s.ml[0]; KB.updateMatrixWorld(true); const v = KB.userData.up.localToWorld(V3(0, mix(0.2, 0.55, up), mix(hz + 0.02, 0.7, up))); s.pl[0].worldToLocal(v); m.position.set(mix(0, v.x, up), mix(0.04, v.y - 0.05, up), mix(0, v.z, up)); m.scale.setScalar(Math.max(0.01, 1.25 * (1 - gone))); } if (gone >= 1) s.ml[0].visible = false;
      } else if (b === 's2' || b === 's3') {
        const k = orange ? KB : KG, x = orange ? N : A; s.jars[orange ? 1 : 0].visible = true; put(k, x - 0.78, STEP, KZ, 0.12); k.userData.tick(t, null, { head: [-0.12, 0.46, 0.03], arm: onDesk });
        const tk = b === 's2' ? t > C2 && t < end('s2') - 0.4 : orange && t > S3 && t < W3 - 0.4; const pt = b === 's2' ? ease(C2 - 0.3, C2 + 0.1, t) : 0, g3 = b === 's3' && !orange, sh = orange ? ease(B3 + 0.5, B3 + 1.0, t) : 0;
        put(R, x + 1.32, 0, -0.1, -0.36); s.set.visible = g3; const dn = 0.02 * Math.sin(t * 3);
        R.userData.tick(t, null, { reach: 1.7, talk: tk, head: [0.1, -0.22, orange ? 0.08 : 0.02], arm: g3 ? { 1: [0.36, 0.28 + 0, 0.46], '-1': [0.36, 0.28, 0.46] } : orange ? { 1: [mix(0.44, 0.62, sh), mix(0.1, 0.36 + dn, sh), mix(0.12, 0.3, sh), 0.4, -1, 0], '-1': [mix(0.44, 0.62, sh), mix(0.1, 0.36 + dn, sh), mix(0.12, 0.3, sh), 0.4, -1, 0] } : { 1: [mix(0.44, 0.56, pt), mix(0.1, 0.5 + dn, pt), mix(0.12, 0.3, pt), 0.4, -1, 0], '-1': standArm['-1'] } });
      } else if (b === 's7') {
        s.lp.visible = true; put(KB, N - 0.78, STEP, KZ, 0.12); const w = ease(A7 - 0.4, A7 + 0.2, t); KB.userData.tick(t, null, { head: [mix(0.18, -0.12, w), mix(0, 0.28, w), 0.05], arm: onDesk });
        const c = U.clamp((t - A7) / 0.4), k = c <= 0 ? 0 : U.easeBack(c); s.cloud.visible = k > 0.01; s.cloud.scale.setScalar(Math.max(0.01, k)); s.cloud.position.set(N + 0.98, 2.3 + 0.03 * Math.sin(t * 1.6), 0.2); s.trail.forEach((o, i) => (o.visible = t > A7 - 0.2 + i * 0.1));
      } else if (b === 's8') {
        put(F, HM - 0.98, 0, 0, 0.14); F.userData.tick(t, null, { head: [0.02, 0.16, 0.03], arm: { 1: [0.24, 0.32, 0.4], '-1': [0.24, 0.26, 0.4] } }); put(M, HM + 0.98, 0, 0, -0.14); M.userData.tick(t, null, { head: [0.02, -0.16, -0.03], arm: standArm });
      } else {
        const s9 = b === 's9'; s.hd.visible = s.hp.visible = true; s.hp.position.x = -0.6; s.hm.visible = s9; put(K, HM - 0.62, STEP, KZ, s9 ? 0.1 : 0.1); put(M, HM + 1.45, 0, -0.15, -0.36);
        const got = s9 ? 0 : U.clamp((t - D10) / 0.35); s.ice.visible = got > 0; s.ice.scale.setScalar(Math.max(0.01, U.easeBack(got))); const lk = s9 ? 1 : ease(D10, D10 + 0.4, t);
        K.userData.setExpr(got >= 1 ? 'happy' : 'normal'); K.userData.tick(t, null, { head: [mix(-0.1, 0.16, lk), mix(0.46, 0, lk), 0.03], arm: onDesk });
        const tk = !s9 && t > A10 && t < A10 + 1.6; M.userData.tick(t, null, { talk: tk, head: [0.1, -0.22, 0.05], arm: s9 ? { 1: [0.2, 0.3, 0.38], '-1': [0.2, 0.24, 0.39] } : { '-1': standArm['-1'], 1: [0.56, 0.46 + 0.02 * Math.sin(t * 3), 0.3, 0.4, -1, 0] } });
      }
      s.key.position.set(O - 3.6, 6.2, 6); s.key.target.position.set(O, 0.6, 0); s.key.intensity = 0.93; VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#a7bfe0', '#c18f62'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const bubble = (str, o, yy, t0, t1, dx, col) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.25); if (a <= 0) return; let [x, y] = Array.isArray(o) ? o : wp(o, yy); const tx0 = x; y -= 74; x += dx || 0; g.save(); g.globalAlpha = a; g.font = '600 50px Kanit,sans-serif'; const w = g.measureText(str).width + 64, h = 94; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
        g.shadowColor = 'rgba(70,20,10,.28)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col || '#3b2020'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const pill = (str, x, y, a, o) => { if (a <= 0) return; o = o || {}; g.save(); g.globalAlpha = U.clamp(a); g.font = '600 ' + (o.fs || 46) + 'px Kanit,sans-serif'; const w = g.measureText(str).width + 52, h = (o.fs || 46) * 1.75; g.shadowColor = 'rgba(40,20,10,.25)'; g.shadowBlur = 12; g.shadowOffsetY = 4; g.fillStyle = o.bg || '#fffaf2'; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = o.fg || '#3b2a20'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const fd = (t0, t1) => U.clamp((t - t0) / 0.25) * U.clamp((t1 - t) / 0.2);
      const mark = (ok, x, y, r) => { if (r <= 1) return; g.save(); g.translate(x, y); g.fillStyle = ok ? '#2f9e6e' : '#d8404f'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = r * 0.26; g.lineCap = g.lineJoin = 'round'; g.beginPath(); if (ok) { g.moveTo(-r * 0.45, 0); g.lineTo(-r * 0.1, r * 0.36); g.lineTo(r * 0.48, -r * 0.34); } else { g.moveTo(-r * 0.38, -r * 0.38); g.lineTo(r * 0.38, r * 0.38); g.moveTo(r * 0.38, -r * 0.38); g.lineTo(-r * 0.38, r * 0.38); } g.stroke(); g.restore(); };
      const panel = (title, rows, y, col, ps) => { const h = 104 + rows.length * 84, x = 110, w = 840; g.save(); g.globalAlpha = U.clamp((t - (ps || at(b)) - 0.1) / 0.25); g.shadowColor = 'rgba(20,40,50,.3)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.fillStyle = '#fffaf2'; g.beginPath(); g.roundRect(x, y, w, h, 38); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col; g.beginPath(); g.roundRect(x, y, w, 90, [38, 38, 0, 0]); g.fill(); g.fillStyle = '#fff'; g.font = '800 48px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(title, x + w / 2, y + 48); const a0 = g.globalAlpha;
        rows.forEach(([l, r, tt, hi]) => { const i = rows.findIndex((q) => q[2] === tt), a = U.clamp((t - tt) / 0.25); if (a <= 0) return; g.globalAlpha = a0 * a; const yy = y + 138 + i * 84; if (hi) { g.fillStyle = hi; g.beginPath(); g.roundRect(x + 14, yy - 36, w - 28, 74, 28); g.fill(); g.fillStyle = '#fff'; g.font = '600 46px Kanit,sans-serif'; g.textAlign = 'center'; g.fillText(r, x + w / 2, yy + 5); return; } g.font = '800 46px Kanit,sans-serif'; g.textAlign = 'left'; g.fillStyle = col; g.fillText(l, x + 44, yy + 3); g.fillStyle = '#3b2020'; g.font = '600 46px Kanit,sans-serif'; g.fillText(r, x + (l.length > 2 ? 310 : 96), yy + 3); }); g.restore(); };
      const sweet = (x, y, k, c) => { g.save(); g.translate(x, y); g.scale(k, k); g.shadowColor = 'rgba(60,20,20,.25)'; g.shadowBlur = 8; g.shadowOffsetY = 4; g.fillStyle = c || '#f7b9c2'; g.beginPath(); g.roundRect(-30, -26, 60, 56, 18); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = 'rgba(255,255,255,.65)'; g.beginPath(); g.ellipse(0, -17, 25, 9, 0, 0, 7); g.fill(); g.restore(); };
      const LX = 296, RX = 774;
      /* 14 tokens for one group; the first n fill in from time ts */
      const group = (cx, y, n, ts, col, a) => { if (a <= 0) return; g.save(); g.globalAlpha = a; for (let i = 0; i < 14; i++) { const x = cx + (i % 7 - 3) * 47, yy = y + Math.floor(i / 7) * 66, on = i < n && t > ts + i * 0.09, r = on ? 1 + 0.35 * Math.sin(U.clamp((t - ts - i * 0.09) / 0.3) * PI) : 1; g.fillStyle = on ? col : 'rgba(255,250,242,.8)'; g.save(); g.translate(x, yy); g.scale(r, r); g.beginPath(); g.arc(0, -16, 13, 0, 7); g.fill(); g.beginPath(); g.roundRect(-17, 0, 34, 32, [16, 16, 7, 7]); g.fill(); g.restore(); } g.restore(); };
      if (b === 's1') { const a = fd(at('s1') + 0.8, end('s1')); group(LX, 690, 0, 1e9, KEPT, a); group(RX, 690, 0, 1e9, KEPT, a); }
      if (b === 's2') bubble('เดี๋ยวไปเอาสีชุดใหญ่มาให้', S.res.userData.head, 1.0, C2, end('s2') - 0.1, -60);
      if (b === 's3') { const o = t >= B3 - 0.1; pill(o ? 'ไม่ได้ตามสัญญา' : 'ได้ตามสัญญา', 540, 690, o ? fd(B3 + 0.1, end('s3')) : fd(G3, B3 - 0.1), { fs: 50, bg: o ? BROKE : KEPT, fg: '#fff' }); }
      if (b === 's4') { const a = fd(E4, end('s4')), c = fd(F4, end('s4')); pill('กินเลย', LX, 650, a, { fs: 46 }); if (a > 0) { g.globalAlpha = a; sweet(LX, 745, 1.15); g.globalAlpha = 1; } pill('ถ้ารอ', RX, 650, c, { fs: 46 }); if (c > 0) { g.globalAlpha = c; sweet(RX - 42, 745, 1.15); sweet(RX + 42, 745, 1.15); g.globalAlpha = 1; } }
      if (b === 's5') { const s0 = at('s5') + 0.5, m1 = 3 * U.clamp((t - s0) / (A5 - s0)), m2 = t < A5 ? m1 : 3 + 9 * U.clamp((t - A5) / (B5 - A5)), a = fd(at('s5') + 0.1, end('s5'));
        [[LX, m1, BROKE, 'ไม่ได้ตามสัญญา', t >= A5], [RX, m2, KEPT, 'ได้ตามสัญญา', t >= B5]].forEach(([x, m, c, l, done]) => { pill(l, x, 598, a, { fs: 36, bg: c, fg: '#fff' }); g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(255,250,242,.7)'; g.beginPath(); g.roundRect(x - 165, 750, 330, 34, 17); g.fill(); g.fillStyle = c; g.beginPath(); g.roundRect(x - 165, 750, Math.max(34, 330 * m / 15), 34, 17); g.fill(); g.restore(); pill(Math.floor(m + 0.001) + ' นาที', x, 690, a, { fs: done ? 58 : 48, bg: done ? '#ffe08a' : '#fffaf2' }); }); }
      if (b === 's6') { const a = fd(at('s6') + 0.1, end('s6')); group(LX, 698, 1, A6, BROKE, a); group(RX, 698, 9, B6, KEPT, a); pill(t > A6 ? '1 ใน 14' : 'ไม่ได้ตามสัญญา', LX, 612, a, { fs: t > A6 ? 52 : 36, bg: BROKE, fg: '#fff' }); pill(t > B6 ? '9 ใน 14' : 'ได้ตามสัญญา', RX, 612, a, { fs: t > B6 ? 52 : 36, bg: KEPT, fg: '#fff' }); }
      if (b === 's7') { const [x, y] = wp(S.cloud, 0.62); pill('?', x + 95, y + 10, fd(A7 + 0.4, end('s7')), { fs: 60, bg: '#ffe08a' }); }
      if (b === 's8') { if (t > N8) panel('งานนี้ไม่ได้แปลว่า', [['✗', 'การยั้งใจ ไม่สำคัญ', B8], ['✗', 'รอไม่ได้ = พ่อแม่ผิดสัญญา', C8]], 370, '#5b6fa8', N8); pill('งานปี 2016 (เด็ก 34 คน) ได้ผลทางเดียวกัน', 530, 730, fd(A8 + 0.8, end('s8')), { fs: 36 }); }
      if (b === 's9') { const [x, y] = wp(S.hm, 0.1); mark(false, x + 105, y, 40 * U.easeBack(U.clamp((t - A9) / 0.3))); }
      if (b === 's10') [['ให้ได้จริงไหม', B10], ['เมื่อไหร่', C10], ['ถึงเวลา ทำตามนั้น', D10]].forEach(([l, tt], i) => { const a = fd(tt, end('s10')), y = 588 + i * 92; pill(l, 560, y, a, { fs: 50 }); if (a > 0) { g.font = '600 50px Kanit,sans-serif'; mark(true, 560 - g.measureText(l).width / 2 - 72, y, 32 * U.easeBack(U.clamp((t - tt) / 0.3))); } });
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.1, y: 330, instant: true, lines: [[92, ['ลูก', '#fff'], ['รอไม่ได้', '#ffe08a']], [78, ['เพราะใจร้อน จริงไหม?', '#fff']]] },
      { t0: at('s1') + 0.1, t1: end('s1') - 0.1, y: 320, lines: [[70, ['ชวนเด็ก 28 คน', '#fff']], [70, ['มาลอง “รอขนม”', '#ffe08a']], [38, ['อายุ 3-5 ขวบ · ม.โรเชสเตอร์ · Kidd 2013', '#fff']]] },
      { t0: at('s2') + 0.1, t1: C2 - 0.1, y: 330, lines: [[66, ['ก่อนถึงขนม', '#fff']], [66, ['ให้รอของอย่างอื่นก่อน', '#ffe08a']]] },
      { t0: C2, t1: end('s2') - 0.1, y: 330, lines: [[66, ['“รอก่อนนะ”', '#ffe08a']]] },
      { t0: at('s3') + 0.1, t1: B3 - 0.15, y: 330, lines: [[66, ['กลุ่มหนึ่ง', '#fff']], [70, ['ได้สีชุดใหญ่จริง', '#ffe08a']]] },
      { t0: B3 - 0.05, t1: W3 - 0.1, y: 330, lines: [[66, ['อีกกลุ่ม', '#fff']], [70, [(t) => (t > S3 ? '“ขอโทษนะ ไม่มีแล้ว”' : 'กลับมามือเปล่า'), '#ffe08a']]] },
      { t0: W3, t1: end('s3') - 0.1, y: 330, lines: [[70, ['เจอแบบนี้กลุ่มละ 2 ครั้ง', '#ffe08a']], [38, ['ครั้งแรกสี ครั้งที่สองสติกเกอร์ · Kidd 2013', '#fff']]] },
      { t0: at('s4') + 0.1, t1: end('s4') - 0.1, y: 320, lines: [[66, ['แล้วค่อยวางมาร์ชเมลโลว์', '#fff']], [70, ['กินเลย หรือรอ?', '#ffe08a']]] },
      { t0: at('s5') + 0.1, t1: end('s5') - 0.1, y: 310, lines: [[70, ['รอได้นานแค่ไหน', '#ffe08a']], [38, ['เวลาเฉลี่ย · นานสุด 15 นาที · Kidd 2013', '#fff']]] },
      { t0: at('s6') + 0.1, t1: end('s6') - 0.1, y: 310, lines: [[70, ['ใครรอครบ 15 นาที', '#ffe08a']], [38, ['กลุ่มละ 14 คน · Kidd 2013', '#fff']]] },
      { t0: at('s7') + 0.1, t1: A7 - 0.1, y: 330, lines: [[66, ['เด็กที่รีบกิน', '#fff']], [70, ['อาจไม่ได้แค่ใจร้อน', '#ffe08a']]] },
      { t0: A7, t1: end('s7') - 0.1, y: 330, lines: [[66, ['เขาอาจกำลังคิดว่า', '#fff']], [70, ['“รอแล้ว จะได้จริงเหรอ”', '#ffe08a']]] },
      { t0: at('s8') + 0.1, t1: N8, y: 330, lines: [[66, ['แต่งานนี้', '#fff']], [76, ['มีเด็กแค่ 28 คน', '#ffe08a']]] },
      { t0: at('s9') + 0.1, t1: end('s9') - 0.1, y: 320, lines: [[66, ['อย่าเอาขนมมาทดสอบลูก', '#ffe08a']], [60, ['แล้วสรุปว่าลูกเป็นเด็กแบบไหน', '#fff']], [38, ['คำเตือนจากผู้วิจัย · ม.โรเชสเตอร์ 2012', '#fff']]] },
      { t0: at('s10') + 0.1, t1: end('s10') - 0.1, y: 300, lines: [[66, ['ก่อนพูดว่า', '#fff'], ['“เดี๋ยวให้”', '#ffe08a']], [38, ['หลักทำตามที่พูด · CDC 2026', '#fff']]] },
    ],
    trans: [at('s1'), at('s2'), B3 - 0.1, at('s4'), at('s7'), at('s8')].map((x) => ({ t: x - 0.3, dur: 0.6, type: 'iris', color: '#e8875c' })),
    audio: [[0.15, 'softpop'], [at('s1') + 0.8, 'count', { n: 7 }], [C2, 'softpop'], [G3, 'ding'], [B3 + 0.1, 'softpop'], [W3, 'count', { n: 2 }], [at('s4') + 0.5, 'softpop'], [E4, 'softpop'], [F4, 'count', { n: 2 }], [at('s5') + 0.5, 'clock', { n: Math.max(4, Math.floor((B5 - at('s5') - 0.5) / 0.4)) }], [A5 + 0.7, 'pop'], [B5, 'ding'], [A6, 'softpop'], [B6, 'count', { n: 9 }], [A7, 'softpop'], [A8, 'softpop'], [B8, 'softpop'], [C8, 'softpop'], [A9, 'softpop'], [B10, 'softpop'], [C10, 'softpop'], [D10, 'ding']],
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, DUR - 1.4, Object.assign({}, CK.MUSIC.CUTE, { bpm: 104, mv: 0.03, bv: 0.04, shk: 0.01 }))],
  });
})();
