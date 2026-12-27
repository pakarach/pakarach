/* พ่อแม่หัวจะปวด — ลูกเริ่มโกหก ตอนกี่ขวบ? (info, format ตามวัย, voice Laomedeia, kit-family; 28 Dec 2026)
   Sources: Evans & Lee 2013 "Emergence of lying in very young children", Dev Psychol, PMC3788848 (65 children aged 25-47 months; 80% peeked; about a quarter of the 2-year-olds who peeked denied it, 9 of 10 at 43-48 months; 76% of the liars then named the toy); Talwar & Lee 2002, as reported in Talwar & Lee 2008, PMC3483871 (about half of the 6-7-year-olds feigned ignorance); Raising Children Network (Australia) "Lies: why children lie" (state what you see, don't ask); AAP HealthyChildren "When Children Lie" (Mar 2025) and AACAP Facts for Families 44 (when to get help).
   Build: node build.js luk-ko-hok.js luk-ko-hok.html --kit clay,family --title "ลูกเริ่มโกหก ตอนกี่ขวบ?" --data reel=docs/family/safe.json --data vo=vo-luk-ko-hok.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 3], ['s1', 9], ['s2', 6], ['s3', 8], ['s4', 6], ['s5', 9], ['s6', 9], ['s7', 6], ['s8', 13], ['s9', 9], ['s10', 9], ['end', 1.6]];
  if (DATA.vo) { const add = { s2: 0.8, s4: 0.8, s7: 0.9, s8: 1.1, s10: 2.2 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.7 + (add[id] || 0.1); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const P = (id, f) => at(id) + B.dur(id) * f, TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const X = { cake: 0, lab: 40, st: 80, liv: 120 }, L = X.lab, Q = X.st, H = X.liv;
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's10';
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const SH = {
    cover: [FW(0.2, 0.2, 4.7, 2.6, 0.1), FW(0.2, 0.2, 4.5, 2.58, 0.1)],
    s1: [FW(L - 0.2, 0.2, 5.2, 2.75, 0.08), FW(L - 0.02, 0.2, 5.0, 2.7, 0.08)],
    s2: [FW(L + 0.45, 0.2, 4.6, 2.45, 0.08), FW(L + 0.45, 0.2, 4.4, 2.42, 0.08)],
    s3: [FW(Q, 0.2, 5.0, 1.95, 0.12), FW(Q, 0.2, 4.85, 1.93, 0.12)],
    s4: [FW(Q - 0.08, 0.2, 5.05, 2.2, 0.12), FW(Q - 0.08, 0.2, 4.95, 2.18, 0.12)],
    s5: [FW(Q + 0.2, 0.2, 5.1, 2.75, 0.06), FW(Q + 0.2, 0.2, 5.0, 2.73, 0.06)],
    s6: [FW(L - 0.2, 0.2, 5.1, 2.75, 0.08), FW(L - 0.2, 0.2, 5.0, 2.73, 0.08)],
    s7: [FW(Q, 0.4, 5.0, 2.3, 0.14), FW(Q, 0.4, 4.85, 2.28, 0.14)],
    s8: [FW(H + 0.2, 0.2, 5.1, 2.7, 0.24), FW(H + 0.2, 0.2, 4.9, 2.67, 0.24)],
    s9: [FW(H, 0.2, 5.0, 3.35, 0.08), FW(H, 0.2, 4.85, 3.3, 0.08)],
    s10: [FW(H, 0.3, 5.0, 3.1, 0.08), FW(H, 0.3, 4.85, 3.05, 0.08)],
  };
  const CAM = []; for (const id of ORDER) CAM.push(Object.assign({ t: at(id) }, SH[id][0]), Object.assign({ t: end(id) - 0.001 }, SH[id][1]));
  let CAMR = null; const wp = (o, y) => { const v = V3(0, y || 0, 0); o.localToWorld(v); v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; }, wq = (x, y, z) => { const v = V3(x, y, z).project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; };
  const OUT1 = TM('s1', 1, 0.75), PK = TM('s2', 0, 0.6), N3 = TM('s3', 1, 0.7), Y3 = TM('s3', 0, 0.45), N4 = TM('s4', 0, 0.65), A5 = TM('s5', 0, 0.3), B5 = TM('s5', 1, 0.7), A6 = TM('s6', 0, 0.35), B6 = TM('s6', 1, 0.7), C6 = TM('s6', 2, 0.5), A7 = TM('s7', 0, 0.35), A8 = TM('s8', 0, 0.2), B8 = TM('s8', 1, 0.42), C8 = TM('s8', 2, 0.6), D8 = TM('s8', 3, 0.75);
  const HON = '#2f8f7a', DEN = '#d9682b';

  const au = () => VE.audio;
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.05 }));
  VE.registerSfx('steps', (t) => { for (let i = 0; i < 5; i++) au().tone(t + i * 0.3, 150, 0.05, { f2: 90, vol: 0.05, rel: 0.05 }); });
  VE.registerSfx('count', (t, o) => { const n = (o && o.n) || 8; for (let i = 0; i < n; i++) au().tone(t + i * 0.09, 700 + i * 40, 0.03, { vol: 0.03, rel: 0.03 }); });

  VE.run({
    DUR, file: 'luk-ko-hok', title: 'ลูกเริ่มโกหก ตอนกี่ขวบ?', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'เรื่องต้องรู้', icon: 'heart', color: '#ff8fab', bg: ['#f3ead9', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(40,30,50,.34)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene); scene.add(key.target);
      const M = (c) => (typeof c === 'string' ? FAM.mat(c, 0.75) : c);
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 48), M(c)); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, M(c), a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const room = (x, wall, floor, wain) => { const g = new T.Group(); g.position.x = x; scene.add(g); const w = new T.Mesh(new T.PlaneGeometry(18, 10), FAM.mat(wall, 0.95)); w.position.set(0, 5, -1.9); w.receiveShadow = true; g.add(w); if (wain) { box(g, 18, 0.9, 0.06, wain, 0, 0.45, -1.87, 0.02); box(g, 18, 0.09, 0.1, '#fff6ea', 0, 0.93, -1.84, 0.03); } box(g, 18, 0.14, 0.1, '#fff6ea', 0, 0.07, -1.82, 0.02); const f = new T.Mesh(new T.PlaneGeometry(18, 18), FAM.mat(floor, 0.88)); f.rotation.x = -PI / 2; f.position.set(0, 0, 7); f.receiveShadow = true; g.add(f); return g; };
      const duck = (p, k) => { const g = new T.Group(), y = FAM.mat('#f6c22e', 0.4); g.scale.setScalar(k); p.add(g); ball(g, 0.3, y, 0, 0.24, 0, 0.92, 0.8, 1.15); ball(g, 0.2, y, 0, 0.6, 0.16); ball(g, 0.1, '#ee7d2b', 0, 0.56, 0.37, 1.1, 0.45, 1); for (const s of [-1, 1]) { ball(g, 0.034, '#2a1c1c', s * 0.09, 0.66, 0.325); ball(g, 0.15, FAM.mat('#eab021', 0.45), s * 0.25, 0.28, -0.04, 0.35, 0.65, 1.1); } ball(g, 0.12, y, 0, 0.4, -0.32, 0.8, 0.7, 1); return g; };

      /* cover: kitchen table, chocolate cake with a bite scooped out */
      const C = room(X.cake, '#f2c98f', '#a9694b', '#dc9f63'); const ct = new T.Group(); C.add(ct); box(ct, 4.4, 0.09, 0.95, '#8c5a3c', 0.2, 0.62, 0.62, 0.04); for (const x of [-1.8, 2.2]) for (const z of [0.28, 0.96]) box(ct, 0.1, 0.58, 0.1, '#74462c', x, 0.29, z, 0.03);
      const cake = new T.Group(); cake.position.set(0.34, 0.668, 0.62); C.add(cake); cyl(cake, 0.4, 0.34, 0.035, '#fffaf0', 0, 0.018, 0); const choc = FAM.mat('#6b3a22', 0.4), cr = FAM.mat('#8a5030', 0.8);
      const wedge = (r, h, y, m) => { const s = 0.62, o = FAM.mesh(new T.CylinderGeometry(r, r, h, 60, 1, false, s, 2 * PI - 1.25), m); o.position.y = y; cake.add(o); for (const a of [s, s + 2 * PI - 1.25]) { const w = FAM.mesh(new T.PlaneGeometry(r, h), FAM.mat(m === choc ? '#6b3a22' : '#a8683f', 0.8, { side: T.DoubleSide })); w.position.set(Math.sin(a) * r / 2, y, Math.cos(a) * r / 2); w.rotation.y = a - PI / 2; cake.add(w); } }; cake.rotation.y = -0.5; wedge(0.3, 0.12, 0.095, cr); wedge(0.305, 0.03, 0.17, FAM.mat('#fff0d6', 0.7)); wedge(0.3, 0.12, 0.245, cr); wedge(0.325, 0.05, 0.33, choc); for (let i = 0; i < 7; i++) { const a = 0.62 + 0.35 + i * 0.72; ball(cake, 0.045, '#fff0d6', 0.24 * Math.sin(a), 0.375, 0.24 * Math.cos(a), 1, 0.9, 1); } for (const [x, z, r] of [[0.2, 0.33, 0.03], [0.05, 0.36, 0.022], [0.27, 0.22, 0.02]]) ball(cake, r, cr, x, 0.045, z);

      /* the experiment room */
      const E = room(L, '#a7bfe0', '#c18f62', '#8aa6cf'); cyl(E, 2.1, 2.1, 0.03, '#e6b65a', 0.2, 0.016, 0.1); const stool = cyl(E, 0.31, 0.28, 0.34, '#e8875c', 0.05, 0.2, 0.35);
      cyl(E, 0.36, 0.4, 0.86, '#7a69a8', 1.42, 0.45, -0.55); cyl(E, 0.41, 0.41, 0.06, '#fff6ea', 1.42, 0.91, -0.55); const toy = duck(E, 0.72); toy.position.set(1.42, 0.94, -0.55); toy.rotation.y = -0.3;
      const lid = box(E, 0.66, 0.72, 0.66, '#e8505b', 1.42, 1.31, -0.55, 0.05); box(lid, 0.12, 0.735, 0.68, '#ffe08a', 0, 0, 0, 0.02); lid.rotation.y = 0.2;
      const door = new T.Group(); E.add(door); door.position.set(-2.1, 0, -1.7); box(door, 1.15, 2.6, 0.08, '#fff6ea', 0, 1.3, 0, 0.03); box(door, 0.95, 2.45, 0.1, '#5f86b8', 0, 1.23, 0.02, 0.03); ball(door, 0.055, '#f2c14e', 0.36, 1.2, 0.1);

      /* plain stage: peg children, thought cloud */
      const S = room(Q, '#e9b7a4', '#a5716b'); cyl(S, 2.5, 2.5, 0.03, '#c98a7c', 0, 0.016, 0.1);
      const riser = box(S, 3.9, 1, 0.75, '#8f5f63', 0, 0.2, -0.15, 0.05); const pegs = new T.Group(); S.add(pegs); const hc = ['#2b2629', '#6d4430', '#8a5a3c'], pg = []; for (let i = 0; i < 10; i++) { const g = new T.Group(); pegs.add(g); const m = FAM.mat('#f3e6cf', 0.75), b = FAM.mesh(new T.CylinderGeometry(0.1, 0.17, 0.36, 40), m); b.position.y = 0.18; g.add(b); ball(g, 0.17, '#f6c6a4', 0, 0.5, 0); ball(g, 0.18, hc[(i * 2) % 3], 0, 0.545, -0.035, 1, 0.9, 1); for (const k of [-1, 1]) ball(g, 0.02, '#2a1c1c', k * 0.06, 0.49, 0.16); g.userData.m = m; pg.push(g); }
      const cloud = new T.Group(); S.add(cloud); const cw = FAM.mat('#fffaf2', 0.95); for (const [x, y, r] of [[0, 0, 0.4], [-0.3, 0.05, 0.27], [0.3, 0.04, 0.27], [-0.17, 0.27, 0.27], [0.17, 0.27, 0.27], [-0.17, -0.22, 0.25], [0.17, -0.22, 0.25]]) ball(cloud, r, cw, x, y, -0.1, 1, 1, 0.4); const cd = duck(cloud, 0.55); cd.position.set(0, -0.2, 0.2); const trail = [ball(S, 0.06, cw, -0.62, 1.5, 0.3), ball(S, 0.085, cw, -0.46, 1.66, 0.3)];
      const lock = new T.Group(); S.add(lock); box(lock, 0.36, 0.29, 0.14, '#e8505b', 0, 0, 0, 0.05); const sh = FAM.mesh(new T.TorusGeometry(0.115, 0.032, 14, 40, PI), M('#7d8794')); sh.position.y = 0.14; lock.add(sh); ball(lock, 0.035, '#5b1f26', 0, 0.0, 0.07, 1, 1.4, 0.4);

      /* living room: low table, spilt milk */
      const R = room(H, '#a9cbb1', '#b98358', '#8bb596'); cyl(R, 2.6, 2.6, 0.03, '#e2a869', 0, 0.016, 0.3); const tb = new T.Group(); R.add(tb); box(tb, 2.3, 0.08, 0.86, '#9a5f3e', -0.72, 0.44, 0.72, 0.04); for (const x of [-1.72, 0.28]) for (const z of [0.42, 1.02]) box(tb, 0.1, 0.4, 0.1, '#9c6542', x, 0.2, z, 0.03);
      const TOP = 0.482; const mk = FAM.mat('#ffffff', 0.25), pud = new T.Group(); pud.position.set(-0.62, TOP, 0.82); R.add(pud); for (const [x, z, a, b] of [[0, 0, 0.42, 0.2], [-0.32, 0.05, 0.24, 0.15], [0.3, -0.04, 0.27, 0.15], [-0.1, 0.12, 0.2, 0.12]]) ball(pud, 1, mk, x, 0, z, a, 0.022, b);
      const glass = new T.Group(); glass.position.set(0.02, TOP + 0.092, 0.8); glass.rotation.set(0, 0.25, PI / 2 + 0.03); R.add(glass); glass.add(FAM.mesh(new T.CylinderGeometry(0.095, 0.075, 0.26, 40, 1, true), FAM.mat('#8fc3e0', 0.2, { transparent: true, opacity: 0.75, side: T.DoubleSide }))); cyl(glass, 0.075, 0.075, 0.02, FAM.mat('#8fc3e0', 0.2, { transparent: true, opacity: 0.85 }), 0, -0.125, 0);
      const cloth = box(scene, 0.34, 0.05, 0.24, '#e8875c', 0, 0, 0, 0.024);

      /* cast */
      const mom = FAM.make('mom'), dad = FAM.make('dad'), kid = FAM.make('mama'), nana = FAM.make('nana'); for (const o of [mom, dad, kid, nana]) { o.rotation.order = 'YXZ'; scene.add(o); }
      const smear = new T.Group(); kid.userData.head.children[0].add(smear); for (const [a, b, r] of [[0.26, -0.5, 0.085], [-0.25, -0.56, 0.1], [-0.4, -0.45, 0.055], [0.12, -0.74, 0.07], [0.42, -0.62, 0.045]]) { const v = V3(Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)), o = ball(smear, r, choc, 0, 0, 0, 1.2, 0.85, 0.28); o.position.copy(v.clone().multiplyScalar(0.985)); o.lookAt(0, 0, 0); smear.updateMatrixWorld(true); o.quaternion.setFromUnitVectors(V3(0, 0, 1), v); o.castShadow = false; }
      return { key, riser, stool, toy, lid, pegs, pg, cloud, trail, lock, tb, pud, glass, cloth, TOP, mom, dad, kid, nana, smear, hon: FAM.col('#57b59d'), den: FAM.col('#ec7a3a'), neu: FAM.col('#f3e6cf') };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), M = s.mom, D = s.dad, K = s.kid, N = s.nana, t0 = at(b), O = b === 'cover' ? 0 : b === 's1' || b === 's2' || b === 's6' ? L : b === 's8' || b === 's9' || b === 's10' ? H : Q;
      for (const o of [M, D, K, N, s.riser, s.smear, s.lid, s.pegs, s.cloud, s.lock, s.tb, s.pud, s.glass, s.cloth]) o.visible = false; s.trail.forEach((o) => (o.visible = false)); for (const g of [M, D, K, N]) g.userData.setExpr('normal');
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); };
      const down = { 1: [0.36, 0.12, 0.16], '-1': [0.36, 0.1, 0.12] };
      /* pegs: n children, the first `deny` turn orange, the others green */
      const crowd = (n, cols, x0, dx, k, isDen, tY, tN, rh) => { s.pegs.visible = true; if (rh) { s.riser.visible = true; s.riser.scale.set((cols * dx + 0.35) / 3.9, rh, 1); s.riser.position.set(x0 + (cols - 0.5) * dx / 2, rh / 2, -0.15); } s.pg.forEach((g, i) => { const a = ease(t0 + 0.15 + i * 0.05, t0 + 0.4 + i * 0.05, t); g.visible = i < n && a > 0.01; if (!g.visible) return; const r = Math.floor(i / cols), d = isDen(i), ts = (d ? tN : tY) + i * 0.09, c = ease(ts, ts + 0.25, t), hop = d ? Math.sin(U.clamp((t - ts) / 0.4) * PI) * 0.16 : 0; g.position.set(x0 + (i % cols + r * 0.5) * dx, hop + r * (rh || 0), 0.6 - r * 0.75); g.scale.setScalar(Math.max(0.01, a * k)); g.rotation.z = 0.04 * Math.sin(t * 2 + i); g.userData.m.color.copy(s.neu).lerp(d ? s.den : s.hon, c); }); };
      if (b === 'cover') {
        s.smear.visible = true; put(K, -0.62, 0.35, -0.12, 0.05); K.userData.tick(t, null, { talk: t > 0.3 && t < 1.2, head: [0.02, 0.05, 0.05], arm: { 1: [0.33, 0.06, 0.2], '-1': [0.33, 0.06, 0.2] } });
        put(D, 1.35, 0, -0.35, -0.32); D.userData.tick(t + 1, null, { head: [0.1, -0.24, 0.05], arm: { '-1': [0.24, 0.34, 0.4], 1: [0.24, 0.28, 0.4] } });
      } else if (b === 's1') {
        const w = ease(OUT1 - 0.1, OUT1 + 0.4, t), go = U.clamp((t - OUT1 - 0.15) / 2.2); put(N, L + 0.05, FAM.seat(N, 0.37), 0.35, 0); const tk = TM('s1', 0, 0.45);
        N.userData.tick(t, null, { legs: 'sit', head: [-0.05, -0.25 * (1 - w), 0], arm: { 1: [0.3, 0.05, 0.22], '-1': [0.3, 0.05, 0.22] } });
        put(M, L - 1.62 - 3.2 * go * go * (0.6 + 0.4 * go), 0, 0.05, mix(0.4, -1.5, w)); const pt = ease(tk - 0.3, tk + 0.1, t) * (1 - w); M.userData.tick(t, null, w > 0.5 ? { legs: 'walk' } : { talk: t > tk && t < tk + 1.4, head: [0.12, 0.2, 0], arm: { 1: [mix(0.42, 0.5, pt), mix(0.12, 0.5, pt), mix(0.12, 0.4, pt), 0.4, -1, 0], '-1': [0.44, 0.1, 0.12] } });
      } else if (b === 's2') {
        const u = ease(PK - 0.55, PK + 0.05, t) * (1 - ease(end('s2') - 1.15, end('s2') - 0.6, t)); put(N, L + 0.05, FAM.seat(N, 0.37), 0.35, 1.95 * u); N.userData.tick(t, null, { legs: 'sit', head: [-0.04, 0.3 * u + (1 - u) * 0.25 * Math.sin((t - t0) * 2.2), 0], arm: { 1: [0.3, 0.05, 0.22], '-1': [0.3, 0.05, 0.22] } });
      } else if (b === 's3') {
        put(N, Q - 1.3, 0, 0.25, 0.25); N.userData.tick(t, null, { head: [0, 0.15, 0], arm: down }); crowd(4, 4, -0.05, 0.54, 1.45, (i) => i === 3, Y3, N3);
      } else if (b === 's4') {
        put(K, Q - 1.5, 0, 0.25, 0.25); K.userData.tick(t, null, { head: [0, 0.15, 0], arm: down }); crowd(10, 5, -0.4, 0.46, 1.2, (i) => i !== 7, N4 + 0.6, N4, 0.5);
      } else if (b === 's5') {
        put(K, Q - 1.3, 0, 0.25, 0.22); K.userData.tick(t, null, { head: [-0.03, 0.2, 0.04], arm: down }); put(M, Q + 1.48, 0, 0, -0.3); M.userData.tick(t, null, { head: [0.08, -0.25, 0.07], arm: { '-1': [0.22, 0.34, 0.36], 1: [0.2, 0.26, 0.37] } });
        const c = U.clamp((t - t0 - 0.4) / 0.4), k = c <= 0 ? 0 : U.easeBack(c); s.cloud.visible = k > 0.01; s.cloud.scale.setScalar(Math.max(0.01, k * 0.92)); s.cloud.position.set(0.02, 2.05 + 0.03 * Math.sin(t * 1.6), 0.25); s.trail.forEach((o, i) => { o.visible = t > t0 + 0.25 + i * 0.1; }); const l = U.clamp((t - B5) / 0.35); s.lock.visible = l > 0; s.lock.scale.setScalar(Math.max(0.01, U.easeBack(l) * 1.05)); s.lock.position.set(0.12, 1.72, 0.75);
      } else if (b === 's6') {
        s.lid.visible = true; put(N, L + 0.05, FAM.seat(N, 0.37), 0.35, 0); const a = t > B6 - 0.1 && t < B6 + 0.7; N.userData.tick(t, null, { legs: 'sit', talk: a, head: [-0.08, -0.28, 0], arm: { 1: [0.3, 0.05, 0.22], '-1': [0.3, 0.05, 0.22] } });
        const pt = ease(A6 - 0.3, A6 + 0.1, t); put(M, L - 1.62, 0, 0.05, 0.4); M.userData.tick(t, null, { talk: t > A6 && t < A6 + 1.4, head: [0.12, 0.2, 0], arm: { 1: [mix(0.42, 0.5, pt), mix(0.12, 0.48, pt), mix(0.12, 0.42, pt), 0.4, -1, 0], '-1': [0.44, 0.1, 0.12] } });
      } else if (b === 's7') crowd(10, 5, -1.5, 0.68, 1.55, (i) => i % 2 === 0, 1e9, A7, 0.65);
      else if (b === 's8') {
        s.tb.visible = s.pud.visible = s.glass.visible = true; const w = ease(D8 + 0.3, D8 + 0.8, t), wx = Math.sin((t - D8) * 3.4) * 0.16 * w; put(K, H - 0.78, 0, -0.06, 0.03);
        const hx = -0.62 + wx, hz = mix(0.62, 0.7, w); K.updateMatrixWorld(true); s.cloth.visible = t > D8 - 0.2; const h = K.userData.up.worldToLocal(V3(H + hx, s.TOP + 0.13, mix(0.4, 0.6, w)));
        const rest = [0.32, 0.18, 0.2], hold = ease(D8 - 0.5, D8 + 0.1, t); K.userData.tick(t, null, { reach: 1.9, down: w > 0.5, head: [mix(0.12, 0.24, w), mix(0.18, 0, w), 0], arm: { 1: [mix(rest[0], h.x, hold), mix(rest[1], h.y, hold), mix(rest[2], h.z, hold), 1, 0.2, 0], '-1': rest } });
        s.cloth.position.set(H + hx, s.TOP + 0.045, mix(0.46, 0.68, w)); s.cloth.rotation.y = 0.2 * Math.sin(t * 3); const p = 1 - 0.8 * ease(D8 + 0.6, end('s8') - 0.2, t); s.pud.scale.set(p, 1, p);
        put(M, H + 1.32, 0, -0.05, -0.32); const q = t > A8 && t < A8 + 1.3 || t > C8 && t < end('s8') - 0.6; M.userData.tick(t, null, { talk: q, head: [0.12, -0.24, 0], arm: t > C8 ? { '-1': [0.5, 0.36, 0.4, 0.4, -1, 0], 1: [0.44, 0.1, 0.12] } : { '-1': [0.24, 0.32, 0.38], 1: [0.24, 0.24, 0.38] } });
      } else if (b === 's9') {
        put(D, H - 1.0, 0, 0, 0.16); D.userData.tick(t, null, { head: [0.03, 0.18, 0.03], arm: { 1: [0.24, 0.32, 0.4], '-1': [0.24, 0.26, 0.4] } }); put(M, H + 0.95, 0, 0, -0.16); M.userData.tick(t, null, { head: [0.03, -0.18, -0.03], talk: t > TM('s9', 2, 0.6) && t < TM('s9', 2, 0.6) + 1.5, arm: { '-1': [0.44, 0.1, 0.12], 1: [0.44, 0.1, 0.12] } });
      } else {
        put(M, H + 0.95, FAM.seat(M, 0.05), 0.1, -0.45); M.userData.tick(t, null, { legs: 'sit', talk: t > TM('s10', 0, 0.5) && t < TM('s10', 0, 0.5) + 2.2, head: [0, -0.2, 0.03], arm: { '-1': [0.5, 0.36, 0.38, 0.4, -1, 0], 1: [0.42, 0.08, 0.2] } }); put(K, H - 0.95, 0, 0.2, 0.42); K.userData.tick(t, null, { head: [0, 0.2, 0.03], arm: down });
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
      /* age line: which age the numbers belong to */
      const ages = (n) => { const a = fd(at(b) + 0.1, end(b)), y = 715, xs = [235, 525, 815]; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(255,250,242,.55)'; g.fillRect(xs[0], y - 4, xs[2] - xs[0], 8); g.restore(); ['2 ขวบ', 'ใกล้ 4 ขวบ', '6-7 ขวบ'].forEach((q, i) => pill(q, xs[i], y, a, i === n ? { fs: 46, bg: '#ffe08a' } : { fs: 36, bg: '#ead8c6', fg: '#6d5648' })); };
      const legend = (x, y, h, n, tY, tN) => { pill('ยอมรับ ' + h, x - 135, y, fd(tY, end(b)), { fs: 38, bg: HON, fg: '#fff' }); pill('ปฏิเสธ ' + n, x + 135, y, fd(tN, end(b)), { fs: 38, bg: DEN, fg: '#fff' }); };
      const panel = (title, rows, y, col) => { const h = 104 + rows.length * 84, x = 110, w = 840; g.save(); g.globalAlpha = U.clamp((t - at(b) - 0.1) / 0.25); g.shadowColor = 'rgba(20,40,50,.3)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.fillStyle = '#fffaf2'; g.beginPath(); g.roundRect(x, y, w, h, 38); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col; g.beginPath(); g.roundRect(x, y, w, 90, [38, 38, 0, 0]); g.fill(); g.fillStyle = '#fff'; g.font = '800 48px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(title, x + w / 2, y + 48); const a0 = g.globalAlpha;
        rows.forEach(([l, r, tt, hi]) => { const i = rows.findIndex((q) => q[2] === tt), a = U.clamp((t - tt) / 0.25); if (a <= 0) return; g.globalAlpha = a0 * a; const yy = y + 138 + i * 84; if (hi) { g.fillStyle = hi; g.beginPath(); g.roundRect(x + 14, yy - 36, w - 28, 74, 28); g.fill(); g.fillStyle = '#fff'; g.font = '600 46px Kanit,sans-serif'; g.textAlign = 'center'; g.fillText(r, x + w / 2, yy + 5); return; } g.font = '800 46px Kanit,sans-serif'; g.textAlign = 'left'; g.fillStyle = col; g.fillText(l, x + 44, yy + 3); g.fillStyle = '#3b2020'; g.font = '600 46px Kanit,sans-serif'; g.fillText(r, x + (l.length > 2 ? 310 : 96), yy + 3); }); g.restore(); };
      if (b === 'cover') bubble('ไม่ได้กินนะ', S.kid.userData.head, 1.0, -1, end('cover'), 0);
      if (b === 's2') { const n = 8 * U.clamp((t - PK) / 0.8), a = fd(PK - 0.35, end('s2')); if (a > 0) { g.save(); g.globalAlpha = a; for (let i = 0; i < 10; i++) { const x = 207 + i * 74, y = 745; g.fillStyle = i < n ? '#ffe08a' : 'rgba(255,250,242,.55)'; g.beginPath(); g.arc(x, y - 34, 19, 0, 7); g.fill(); g.beginPath(); g.roundRect(x - 25, y - 11, 50, 56, [25, 25, 10, 10]); g.fill(); } g.restore(); } }
      if (b === 's3') { ages(0); legend(690, 830, '3 ใน 4', '1 ใน 4', Y3, N3); }
      if (b === 's4') { ages(1); legend(690, 830, '1 คน', '9 คน', N4 + 0.6, N4); }
      if (b === 's5') { const [x, y] = wp(S.mom.userData.head, 1.3), a = fd(A5 + 0.4, end('s5')); pill('?', x, y - 40, a, { fs: 60, bg: '#ffe08a' }); }
      if (b === 's6') bubble('เป็ด!', S.nana.userData.head, 0.95, B6, end('s6') - 0.1, 30);
      if (b === 's7') { ages(2); pill('แกล้งไม่รู้ ราวครึ่งหนึ่ง', 540, 830, fd(A7, end('s7')), { fs: 46, bg: DEN, fg: '#fff' }); }
      if (b === 's8') { const w = t < C8 - 0.1; if (w) { pill('ใครทำนมหก?', 560, 700, fd(A8, C8 - 0.1), { fs: 54 }); mark(false, 325, 700, 40 * U.easeBack(U.clamp((t - B8) / 0.3))); } else mark(true, 540, 730, 44 * U.easeBack(U.clamp((t - C8) / 0.3))); }
      if (b === 's9') pill('ข้อมูล: AAP 2025 · AACAP 2017', 530, 735, fd(TM('s9', 0, 0.1), end('s9')), { fs: 34 });
      if (b === 's9') panel('ควรขอคำปรึกษา ถ้า', [['•', 'โกหกซ้ำๆ จนเป็นประจำ', TM('s9', 0, 0.1)], ['•', 'โกหกเพื่อปิดเรื่องใหญ่', TM('s9', 1, 0.35)], ['', 'หมอเด็ก หรือนักจิตวิทยา', TM('s9', 2, 0.6), '#2f6fb0']], 330, '#c4553f');
      if (b === 's10') panel('โกหกครั้งแรก เรื่องปกติของวัย', [['2 ขวบ', 'ส่วนใหญ่ยังยอมรับ', at('s10') + 0.5], ['ใกล้ 4 ขวบ', 'ส่วนใหญ่ปฏิเสธ', at('s10') + 0.9], ['6-7 ขวบ', 'เริ่มแกล้งไม่รู้ได้', at('s10') + 1.3], ['', 'เริ่มคุยเรื่องความจริงได้เลย', TM('s10', 0, 0.5), '#2f8f7a']], 300, '#5b6fa8');
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.1, y: 330, instant: true, lines: [[92, ['ลูกเริ่ม', '#fff'], ['โกหก', '#ffe08a']], [92, ['ตอนกี่ขวบ?', '#fff']]] },
      { t0: at('s1') + 0.1, t1: OUT1 - 0.1, y: 330, lines: [[66, ['“อย่าหันไปดูของเล่นนะ”', '#ffe08a']], [38, ['การทดลองของ Evans & Lee 2013', '#fff']]] },
      { t0: OUT1, t1: end('s1') - 0.1, y: 330, lines: [[66, ['แล้วเดินออกจากห้อง', '#fff']], [38, ['การทดลองของ Evans & Lee 2013', '#fff']]] },
      { t0: at('s2') + 0.1, t1: end('s2') - 0.1, y: 310, lines: [[62, ['เด็ก 2-3 ขวบ 65 คน', '#fff']], [38, ['Evans & Lee 2013', '#fff']], [80, [(t) => (t > PK ? 'แอบดู 8 ใน 10' : ' '), '#ffe08a']]] },
      { t0: at('s3') + 0.1, t1: end('s3') - 0.1, y: 310, lines: [[66, ['“แอบดูหรือเปล่า?”', '#ffe08a']], [38, ['เฉพาะเด็กที่แอบดู · ตัวเลขโดยประมาณ', '#fff']], [38, ['Evans & Lee 2013', '#fff']]] },
      { t0: at('s4') + 0.1, t1: end('s4') - 0.1, y: 310, lines: [[66, [(t) => (t > N4 ? 'ปฏิเสธ 9 ใน 10' : 'พอใกล้ 4 ขวบ'), '#ffe08a']], [38, ['อายุ 43-48 เดือน · กลุ่มนี้มีแค่ 10 คน', '#fff']], [38, ['Evans & Lee 2013', '#fff']]] },
      { t0: at('s5') + 0.1, t1: A5 - 0.1, y: 330, lines: [[76, ['สมองเปลี่ยนไป', '#ffe08a']]] },
      { t0: A5, t1: B5 - 0.1, y: 330, lines: [[62, ['เริ่มรู้ว่าพ่อแม่', '#fff']], [62, ['มองไม่เห็นความคิดเขา', '#ffe08a']]] },
      { t0: B5, t1: end('s5') - 0.1, y: 330, lines: [[62, ['และเริ่ม', '#fff']], [70, ['ยั้งคำพูดตัวเองได้', '#ffe08a']]] },
      { t0: at('s6') + 0.1, t1: A6 - 0.1, y: 330, lines: [[76, ['แต่ยังไม่เนียน', '#ffe08a']]] },
      { t0: A6, t1: C6 - 0.1, y: 330, lines: [[62, ['“คิดว่าของเล่นคืออะไร?”', '#ffe08a']]] },
      { t0: C6, t1: end('s6') - 0.1, y: 310, lines: [[56, ['เด็กที่เพิ่งปฏิเสธ', '#fff']], [38, ['Evans & Lee 2013', '#fff']], [70, [(t) => (t > B6 ? '3 ใน 4 ตอบถูกทันที' : ' '), '#ffe08a']]] },
      { t0: at('s7') + 0.1, t1: end('s7') - 0.1, y: 320, lines: [[72, ['6-7 ขวบ เริ่มเนียน', '#ffe08a']], [38, ['Talwar & Lee 2002', '#fff']]] },
      { t0: at('s8') + 0.1, t1: C8 - 0.15, y: 310, lines: [[62, ['ถ้าเห็นอยู่แล้วว่าลูกทำ', '#fff']], [62, [(t) => (t > B8 ? 'ถามแบบนี้ ชวนให้โกหก' : ' '), '#ffe08a']]] },
      { t0: C8 - 0.05, t1: end('s8') - 0.1, y: 310, lines: [[56, ['พูดสิ่งที่เห็นได้เลย', '#fff']], [38, ['Raising Children Network ออสเตรเลีย', '#fff']], [62, [(t) => (t > D8 ? '“นมหกแล้ว มาช่วยกันเช็ด”' : ' '), '#ffe08a']]] },
    ],
    trans: ['s1', 's3', 's6', 's7', 's8'].map((id) => ({ t: at(id) - 0.3, dur: 0.6, type: 'iris', color: '#e8875c' })),
    audio: [[0.15, 'softpop'], [OUT1 + 0.2, 'steps'], [PK - 0.4, 'whoosh', { dur: 0.5 }], [PK, 'count', { n: 8 }], [Y3, 'softpop'], [N3, 'softpop'], [N4, 'count', { n: 9 }], [at('s5') + 0.4, 'softpop'], [A5 + 0.4, 'softpop'], [B5, 'softpop'], [B6, 'pop'], [A7, 'count', { n: 5 }], [A8, 'softpop'], [B8, 'softpop'], [C8, 'ding'], [TM('s9', 0, 0.1), 'softpop'], [TM('s9', 1, 0.35), 'softpop'], [TM('s9', 2, 0.6), 'softpop'], [at('s10') + 0.5, 'softpop'], [at('s10') + 0.9, 'softpop'], [at('s10') + 1.3, 'softpop'], [TM('s10', 0, 0.5), 'ding']],
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, DUR - 1.4, Object.assign({}, CK.MUSIC.CUTE, { bpm: 98, mv: 0.03, bv: 0.04, shk: 0.01 }))],
  });
})();
