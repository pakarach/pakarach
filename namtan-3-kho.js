/* พ่อแม่หัวจะปวด — ลูกกินหวานแล้วคึก จริงไหม? น้ำตาล 3 ข้อที่เข้าใจผิดกันบ่อย (info, format เข้าใจผิดกันบ่อย, voice Laomedeia, kit-family; 31 Dec 2026)
   Sources: Hoover & Milich 1994, J. Abnormal Child Psychology 22(4): 35 boys aged 5-7 whose mothers called them "sugar sensitive"; every boy got a placebo (aspartame); mothers told "a large dose of sugar" rated their sons as significantly more hyperactive than mothers told "placebo".
     Wolraich, Wilson & White 1995, JAMA 274(20): 23 blinded, placebo-controlled studies from 16 reports; sugar does not affect behaviour or cognitive performance; a small effect, or an effect on some children, cannot be ruled out.
     HeadStart.gov (ACF, US), "Understanding How Sugar Contributes to Tooth Decay" (26 Apr 2023): acid stays 20-40 minutes each time; scheduled meals and snacks = 5 times, a little more than 1 1/2 hours a day; fed often = 9 times, 3 hours. กรมอนามัย คู่มือดูแลฟัน: the same 20-40 minutes. ADA (30 Aug 2023): frequency and amount go together, hard to separate.
     Gill & Sattar 2014, Lancet Diabetes & Endocrinology + Univ. of Glasgow news Feb 2014: 250 ml apple juice about 26 g sugar, 250 ml cola about 26.5 g; juice lacks most of the fibre of whole fruit.
     AAP 2017 (Heyman & Abrams): no juice under 1 year, at most 4 oz (about 120 ml) a day at 1-3 years; whole fruit instead. OHID (UK), Delivering Better Oral Health ch. 10: sugary food and drink with a meal, not between meals.
   1 cube = 4 g, so 26 g and 26.5 g are both drawn as 6 1/2 cubes. The bars in s3 show direction only (said on screen).
   Build: node build.js namtan-3-kho.js namtan-3-kho.html --kit clay,family --title "ลูกกินหวานแล้วคึก จริงไหม?" --data reel=docs/family/safe.json --data vo=vo-namtan-3-kho.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 3.2], ['s1', 7], ['s2', 8], ['s3', 8], ['s4', 6], ['s5', 6.5], ['s6', 8], ['s7', 13], ['s8', 6.5], ['s9', 11], ['s10', 10], ['s11', 5], ['end', 1.6]];
  if (DATA.vo) { const add = { s1: 0.3, s2: 0.4, s3: 0.5, s4: 0.7, s5: 0.4, s7: 0.7, s9: 0.6, s10: 0.7, s11: 1.8 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.6 + (add[id] || 0); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const P = (id, f) => at(id) + B.dur(id) * f, TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const X = { party: 0, lab: 40, two: 80, cards: 120, floor: 160, tooth: 200, glass: 240, dine: 280 };
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's11';
  /* frame: width in units, `top` lands at y ~ 800 of 1920 */
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const m = (id, n) => Array.from({ length: n }, (_, i) => TM(id, i, (i + 1) / (n + 1)));
  const M1 = m('s1', 2), M2 = m('s2', 2), M3 = m('s3', 2), M4 = m('s4', 1), M5 = m('s5', 3), M6 = m('s6', 2), M7 = m('s7', 5), M8 = m('s8', 2), M9 = m('s9', 4), M10 = m('s10', 3), M11 = m('s11', 1);
  /* s7 day bars: 20 minutes of acid each time, drawn to scale on a 13-hour day */
  const ROWS = [{ name: 'กินเป็นเวลา 5 รอบ', sum: '1 ชั่วโมงครึ่ง', n: 5, t0: () => M7[1], d: () => 1.35, t1: () => M7[2] }, { name: 'กินจุบจิบ 9 รอบ', sum: '3 ชั่วโมง', n: 9, t0: () => M7[3], d: () => 1.6, t1: () => M7[4] }];
  const ACID = (t) => { let a = 0; for (const r of ROWS) for (let j = 0; j < r.n; j++) { const q = r.t0() + r.d() * (j + 0.5) / r.n; a = Math.max(a, ease(q - 0.05, q, t) * (1 - ease(q + 0.12, q + 0.24, t))); } return a; };
  const SH = {
    cover: [FW(0.1, 0.3, 5.1, 2.62, 0.07), FW(0.1, 0.3, 4.95, 2.6, 0.07)],
    s1: [FW(0.1, 0.3, 4.95, 2.6, 0.07), FW(0.1, 0.3, 4.8, 2.58, 0.07)],
    s2: [FW(X.lab, 0.2, 5.85, 2.62, 0.06), FW(X.lab, 0.2, 5.75, 2.6, 0.06)],
    s3: [FW(X.two + 0.03, 0.2, 5.5, 1.8, 0.07), FW(X.two + 0.03, 0.2, 5.35, 1.8, 0.07)],
    s4: [FW(X.cards + 0.1, 0, 5.35, 2.6, 0.04), FW(X.cards + 0.1, 0, 5.2, 2.58, 0.04)],
    s5: [FW(0.3, 0.3, 6.35, 2.45, 0.08), FW(0.3, 0.3, 6.25, 2.43, 0.08)],
    s6: [FW(X.floor + 0.15, 0.3, 4.5, 1.85, 0.12), FW(X.floor + 0.15, 0.3, 4.35, 1.82, 0.12)],
    s7: [FW(X.tooth, 0, 5.0, 1.72, 0.05), FW(X.tooth, 0, 4.9, 1.72, 0.05)],
    s8: [FW(X.glass, 0.5, 5.4, 1.78, 0.12), FW(X.glass, 0.5, 5.25, 1.76, 0.12)],
    s9: [FW(X.glass, 0.5, 5.25, 1.76, 0.12), FW(X.glass, 0.5, 5.15, 1.75, 0.12)],
    s10: [FW(X.dine - 0.1, 0.2, 5.1, 2.55, 0.12), FW(X.dine - 0.02, 0.2, 5.0, 2.53, 0.12)],
    s11: [FW(0.4, 0.2, 7.3, 2.72, 0.07), FW(0.4, 0.2, 7.15, 2.7, 0.07)],
  };
  const CAM = []; for (const id of ORDER) CAM.push(Object.assign({ t: at(id) }, SH[id][0]), Object.assign({ t: end(id) - 0.001 }, SH[id][1]));
  let CAMR = null; const pj = (v) => { v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; }, wp = (o, y) => pj(o.localToWorld(V3(0, y || 0, 0))), wq = (x, y, z) => pj(V3(x, y, z));

  const au = () => VE.audio;
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.05 }));
  VE.registerSfx('yes', (t) => [659, 988].forEach((f, i) => au().tone(t + i * 0.1, f, 0.16, { vol: 0.035, rel: 0.3 })));
  VE.registerSfx('no', (t) => [494, 370].forEach((f, i) => au().tone(t + i * 0.12, f, 0.14, { vol: 0.04, rel: 0.2 })));
  VE.registerSfx('ticks', (t, o) => { for (let i = 0; i < o.n; i++) au().tone(t + i * o.gap, 760 + (o.up || 0) * i, 0.05, { f2: 520, vol: 0.03 }); });

  const JUMP = (t, p, h) => h * Math.abs(Math.sin(t * 5.2 + p));
  VE.run({
    DUR, file: 'namtan-3-kho', title: 'ลูกกินหวานแล้วคึก จริงไหม?', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'เรื่องต้องรู้', icon: 'heart', color: '#ff8fab', bg: ['#dff0f8', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(24,34,56,.30)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene); scene.add(key.target);
      const M = (c) => (typeof c === 'string' ? FAM.mat(c, 0.75) : c);
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 48), M(c)); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, M(c), a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const room = (x, wall, floor, wain) => { const g = new T.Group(); g.position.x = x; scene.add(g); const w = new T.Mesh(new T.PlaneGeometry(16, 10), FAM.mat(wall, 0.95)); w.position.set(0, 5, -1.7); w.receiveShadow = true; g.add(w); if (wain) { box(g, 16, 1.0, 0.06, wain, 0, 0.5, -1.67, 0.02); box(g, 16, 0.09, 0.1, '#fff6ea', 0, 1.02, -1.64, 0.03); } box(g, 16, 0.14, 0.1, '#fff6ea', 0, 0.07, -1.62, 0.02); const f = new T.Mesh(new T.PlaneGeometry(16, 26), FAM.mat(floor, 0.88)); f.rotation.x = -PI / 2; f.position.set(0, 0, 11.2); f.receiveShadow = true; g.add(f); return g; };
      const grp = (p, x, y, z) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); return g; };
      const table = (p, x, z, w, d, h, c, c2) => { const g = grp(p, x, 0, z); box(g, w, 0.1, d, c, 0, h - 0.05, 0, 0.04); for (const i of [-1, 1]) for (const j of [-1, 1]) cyl(g, 0.05, 0.04, h - 0.1, c2, i * (w / 2 - 0.13), (h - 0.1) / 2, j * (d / 2 - 0.12)); return g; };

      /* birthday party */
      const PT = room(X.party, '#8fc3dd', '#c08a5e', '#74abc8'); cyl(PT, 2.6, 2.6, 0.03, '#e27d6a', 0.1, 0.016, 0.6); cyl(PT, 2.25, 2.25, 0.034, '#ee9a80', 0.1, 0.018, 0.6);
      const BC = ['#e8505b', '#f2b632', '#fff6ea', '#3f7fd0', '#7fae7a']; { const f = (x) => 3.75 - 0.3 * Math.cos(x * 0.62), pts = []; for (let i = -10; i <= 10; i++) pts.push(V3(i * 0.42, f(i * 0.42), -1.6)); PT.add(FAM.sweep(pts, 0.014, 0.014, FAM.ROUND, M('#fff6ea'), V3(0, 9, -1.6)));
        for (let i = -7; i <= 7; i++) { const x = i * 0.52, s = new T.Shape(); s.moveTo(-0.17, 0); s.lineTo(0.17, 0); s.lineTo(0, -0.36); const q = FAM.mesh(new T.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }), M(BC[(i + 15) % 5])); q.position.set(x, f(x), -1.6); PT.add(q); } }
      const cakeG = table(PT, -1.95, -0.75, 1.1, 0.8, 0.62, '#fff1dc', '#d9b48c'); { const c = grp(cakeG, 0, 0.62, 0); cyl(c, 0.42, 0.42, 0.03, '#ffffff', 0, 0.015, 0); cyl(c, 0.35, 0.35, 0.26, '#f7a8b8', 0, 0.16, 0); cyl(c, 0.36, 0.36, 0.06, '#fff6ea', 0, 0.3, 0); for (let i = 0; i < 10; i++) { const a = i * PI / 5; ball(c, 0.055, '#fff6ea', 0.33 * Math.cos(a), 0.27, 0.33 * Math.sin(a)); } for (let i = 0; i < 4; i++) { const a = i * PI / 2 + 0.6; cyl(c, 0.018, 0.018, 0.17, BC[i === 2 ? 4 : i], 0.17 * Math.cos(a), 0.415, 0.17 * Math.sin(a)); ball(c, 0.028, FAM.mat('#ffb43a', 0.4, { emissive: new T.Color('#ff9a1f'), emissiveIntensity: 0.7 }), 0.17 * Math.cos(a), 0.53, 0.17 * Math.sin(a), 0.8, 1.5, 0.8); } }
      const balloons = [[2.44, 3.26, '#e8505b'], [2.77, 2.7, '#f2b632'], [2.1, 2.68, '#7fae7a']].map(([x, y, c], i) => { const g = grp(PT, 2.4, 0.12, -1.3); if (!i) { const w = ball(PT, 0.14, '#3f7fd0', 2.4, 0.1, -1.3, 1, 0.8, 1); w.userData.w = 1; } const dx = x - 2.4, st = FAM.sweep([V3(0, 0, 0), V3(dx * 0.4, (y - 0.12) * 0.5, 0), V3(dx, y - 0.45, 0)], 0.008, 0.008, FAM.ROUND, M('#fff6ea'), V3(5, 1, 0)); g.add(st); ball(g, 0.3, FAM.mat(c, 0.3), dx, y - 0.12, 0, 0.92, 1.1, 0.92); ball(g, 0.045, c, dx, y - 0.46, 0); return g; });

      /* research room */
      const LB = room(X.lab, '#f0cf86', '#9a6a50', '#e2bb6a'); box(LB, 1.3, 0.85, 0.08, '#fffaf2', 0, 2.75, -1.62, 0.03); for (let i = 0; i < 4; i++) box(LB, [0.8, 1.0, 0.6, 0.9][i], 0.06, 0.03, i ? '#d8cfc0' : '#e8505b', 0, 3.0 - i * 0.16, -1.56, 0.01);

      /* same child, two scores */
      const TW = room(X.two, '#ef9f8c', '#7d6a94', '#dd8876'); const KX = [-1.75, 0.8], BX = [-0.72, 1.83];
      for (const x of KX) cyl(TW, 0.62, 0.66, 0.2, '#fff1dc', x, 0.1, 0.1); const bars = BX.map((x, i) => { cyl(TW, 0.3, 0.3, 0.04, '#fff1dc', x, 0.02, 0.1); const o = cyl(TW, 0.22, 0.22, 1, i ? '#5f8fb8' : '#e8505b', x, 0.5, 0.1); return o; });

      /* 23 studies on a pin board */
      const CD = room(X.cards, '#f0cf86', '#9a6a50', '#e2bb6a'); box(CD, 2.9, 2.35, 0.1, '#a8683f', -0.85, 1.72, -1.55, 0.05); box(CD, 2.7, 2.15, 0.05, '#c98d5e', -0.85, 1.72, -1.5, 0.02);
      const cards = Array.from({ length: 23 }, (_, i) => { const r = Math.floor(i / 5), n = r === 4 ? 3 : 5, c = i % 5, g = grp(CD, -0.85 + (c - (n - 1) / 2) * 0.51, 2.55 - r * 0.415, -1.45); box(g, 0.42, 0.34, 0.03, '#fffaf2', 0, 0, 0, 0.02); box(g, 0.28, 0.05, 0.015, ['#e8505b', '#3f7fd0', '#7fae7a', '#a678b8'][i % 4], -0.03, 0.06, 0.02, 0.005); box(g, 0.3, 0.03, 0.012, '#d2c8ba', -0.02, -0.02, 0.02, 0.004); box(g, 0.22, 0.03, 0.012, '#d2c8ba', -0.06, -0.08, 0.02, 0.004); ball(g, 0.03, '#f2b632', 0, 0.14, 0.03); return g; });

      /* nibbling all day */
      const FL = room(X.floor, '#a4cc98', '#a9765a', '#8fba84'); cyl(FL, 1.75, 1.75, 0.03, '#f3dfb4', 0.1, 0.016, 0.35); cyl(FL, 1.5, 1.5, 0.034, '#eccf96', 0.1, 0.018, 0.35);
      const clock = grp(FL, 1.35, 1.78, -1.6); { const a = cyl(clock, 0.52, 0.52, 0.1, '#e07a5f', 0, 0, 0), b = cyl(clock, 0.44, 0.44, 0.04, '#fffaf2', 0, 0, 0.05); a.rotation.x = b.rotation.x = PI / 2; for (let i = 0; i < 12; i++) { const q = i * PI / 6; ball(clock, i % 3 ? 0.018 : 0.032, '#5a4a4a', 0.36 * Math.sin(q), 0.36 * Math.cos(q), 0.08, 1, 1, 0.4); } } const hand = (l, w, z) => { const g = grp(clock, 0, 0, z); box(g, w, l, 0.02, '#4a3a3e', 0, l / 2 - 0.03, 0, 0.01); return g; }; const hh = hand(0.23, 0.05, 0.085), mh = hand(0.33, 0.035, 0.11); ball(clock, 0.04, '#e8505b', 0, 0, 0.12, 1, 1, 0.6);
      const bowl = grp(FL, 0.95, 0.03, 0.75); { const pr = [[0.001, 0], [0.18, 0], [0.3, 0.1], [0.37, 0.24], [0.34, 0.24], [0.27, 0.12], [0.16, 0.05], [0.001, 0.05]].map((q) => new T.Vector2(q[0], q[1])); const o = FAM.mesh(new T.LatheGeometry(pr, 48), FAM.mat('#5f8fb8', 0.5, { side: T.DoubleSide })); bowl.add(o); }
      const CC = ['#e8505b', '#f2b632', '#a678b8', '#7fae7a', '#ee8fa3'], candies = Array.from({ length: 9 }, (_, i) => { const a = i * 2.4, r = i < 6 ? 0.17 : 0.07; return ball(bowl, 0.085, FAM.mat(CC[i % 5], 0.35), r * Math.cos(a), i < 6 ? 0.17 : 0.26, r * Math.sin(a), 1, 0.85, 1); });

      /* tooth */
      const TT = room(X.tooth, '#c9606f', '#b04f60'); const tooth = grp(TT, 0, 0, 0), wm = FAM.mat('#fffdf6', 0.28); { box(tooth, 1.5, 1.15, 1.1, wm, 0, 1.4, 0, 0.42); for (const i of [-1, 1]) for (const j of [-1, 1]) { ball(tooth, 0.4, wm, i * 0.36, 1.82, j * 0.2, 1, 0.75, 1); } for (const k of [-1, 1]) { const e = ball(tooth, 0.085, FAM.mat('#2a1c1c', 0.22), k * 0.27, 1.42, 0.55, 0.9, 1.2, 0.4); ball(tooth, 0.026, new T.MeshBasicMaterial({ color: '#ffffff' }), k * 0.27 - 0.025, 1.47, 0.585, 1, 1, 0.4); ball(tooth, 0.09, FAM.mat('#f7a8a0', 0.9), k * 0.47, 1.26, 0.535, 1.2, 0.7, 0.2); } }
      const mk = (y1) => { const o = FAM.sweep([V3(-0.11, 1.24, 0.565), V3(0, 1.24 + y1, 0.575), V3(0.11, 1.24, 0.565)], 0.022, 0.018, FAM.ROUND, M('#4a2a26'), V3(0, 1.24, 0)); tooth.add(o); return o; }; const smile = mk(-0.07), frown = mk(0.06);
      { const gm = FAM.mat('#f08a94', 0.45); box(TT, 9, 0.95, 1.7, gm, 0, 0.42, 0, 0.35); for (const k of [-1, 1]) { const o = box(TT, 1.4, 1.0, 1.0, wm, k * 1.68, 1.3, -0.05, 0.4); for (const i of [-1, 1]) ball(TT, 0.36, wm, k * 1.68 + i * 0.32, 1.68, 0.05, 1, 0.7, 1); } }
      const acid = Array.from({ length: 16 }, (_, i) => { const o = ball(TT, 0.085 + 0.025 * (i % 3), FAM.mat(i % 2 ? '#9acb2e' : '#c3dc3a', 0.25), 0, 0, 0, 1, 1.15, 1); o.userData.a = i / 16 * 2 * PI; return o; });

      /* two glasses, same size */
      const GL = room(X.glass, '#3f8a92', '#8a6250', '#34767e'); table(GL, 0, 0.55, 4.5, 1.05, 0.72, '#f3d9ae', '#d2a878');
      const glassM = () => FAM.mat('#dff3ff', 0.08, { transparent: true, opacity: 0.32, depthWrite: false, side: T.DoubleSide });
      const glass = (p, x, y, z, c, s, f) => { const g = grp(p, x, y, z); g.scale.setScalar(s || 1); const l = cyl(g, 0.235, 0.185, 0.62 * (f || 1), FAM.mat(c, 0.25), 0, 0.04 + 0.31 * (f || 1), 0); const w = cyl(g, 0.26, 0.205, 0.8, glassM(), 0, 0.4, 0); w.castShadow = false; w.renderOrder = 3; const rim = FAM.mesh(new T.TorusGeometry(0.255, 0.014, 10, 48), FAM.mat('#f4fbff', 0.15)); rim.rotation.x = PI / 2; rim.position.y = 0.8; g.add(rim); cyl(g, 0.2, 0.2, 0.035, '#e4f2f7', 0, 0.02, 0); return g; };
      const gJ = glass(GL, -1.22, 0.72, 0.55, '#f0a92b'), gC = glass(GL, 1.22, 0.72, 0.55, '#4a231a');
      const apple = (p, x, y, z, s) => { const g = grp(p, x, y, z); g.scale.setScalar(s); const pr = []; for (let i = 0; i <= 28; i++) { const a = PI * i / 28, r = 0.3 * Math.sin(a) * (1 + 0.1 * Math.cos(a)), yy = 0.28 - 0.27 * Math.cos(a) - 0.09 * Math.exp(-Math.pow(r / 0.09, 2)) * (Math.cos(a) < 0 ? 1 : -0.6); pr.push(new T.Vector2(Math.max(0.0005, r), yy)); } g.add(FAM.mesh(new T.LatheGeometry(pr, 48), FAM.mat('#dd3f45', 0.35, { side: T.DoubleSide }))); const st = cyl(g, 0.018, 0.022, 0.16, '#6a4630', 0.01, 0.53, 0); st.rotation.z = -0.2; const lf = ball(g, 0.1, '#6fae78', 0.12, 0.58, 0, 1.1, 0.28, 0.55); lf.rotation.z = 0.35; return g; };
      const cubeM = FAM.mat('#ffffff', 0.5), stack = (x) => Array.from({ length: 7 }, (_, i) => { const half = i === 6, o = FAM.box(half ? 0.095 : 0.19, 0.19, 0.19, cubeM, 0.025); const lv = Math.floor(i / 2), sd = i % 2 ? 0.105 : -0.105; o.userData.p = [x + (half ? 0 : sd), 0.72 + 0.097 + lv * 0.194, 0.72]; o.position.set(...o.userData.p); GL.add(o); return o; }); const cubes = [stack(-1.8), stack(1.8)];

      /* dining table */
      const DN = room(X.dine, '#f2b886', '#8f6a5c', '#e3a26e'); table(DN, 0, 0.55, 3.8, 1.1, 0.72, '#fff1dc', '#d2a878'); { const w = grp(DN, 1.25, 2.72, -1.64); box(w, 1.5, 0.75, 0.06, '#a8683f', 0, 0, 0, 0.03); box(w, 1.34, 0.6, 0.03, '#fff6ea', 0, 0, 0.03, 0.02); ball(w, 0.15, '#f2b632', -0.35, 0, 0.05, 1, 1, 0.2); ball(w, 0.15, '#7fae7a', 0.02, -0.02, 0.05, 1, 1, 0.2); ball(w, 0.15, '#e8505b', 0.38, 0.01, 0.05, 1, 1, 0.2); }
      const meal = grp(DN, -1.3, 0.72, 0.62); cyl(meal, 0.36, 0.27, 0.05, '#ffffff', 0, 0.03, 0); ball(meal, 0.19, '#fffdf4', -0.1, 0.06, -0.02, 1, 0.75, 1); ball(meal, 0.085, '#c9793f', 0.14, 0.09, 0.08, 1.2, 0.7, 1); ball(meal, 0.075, '#6fae78', 0.18, 0.09, -0.08); ball(meal, 0.07, '#6fae78', 0.1, 0.09, -0.16); { const d = grp(meal, 0.52, 0, 0.1); cyl(d, 0.15, 0.11, 0.1, '#5f8fb8', 0, 0.05, 0); ball(d, 0.13, '#f7a8b8', 0, 0.11, 0, 1, 0.8, 1); ball(d, 0.035, '#e8505b', 0, 0.225, 0); }
      const ap = apple(DN, -0.17, 0.72, 0.62, 0.85), wat = glass(DN, 1.6, 0.72, 0.62, '#a9dcf2', 0.8);

      /* cast */
      const mom = FAM.make('mom'), dad = FAM.make('dad'), kid = FAM.make('mama'), nana = FAM.make('nana');
      const tk = () => FAM.make('mama', { hair: '#5b3a28', spec: { stripe: null, top: '#7fae7a', trim: '#5f8f5c', bottom: '#4f6fa8', shoe: '#f2b632', brow: '#5b3a28' } }), t1 = tk(), t2 = tk();
      const res = FAM.make('mom', { patch: false, hair: '#33272a', spec: { top: '#f4f1ea', trim: '#d9d3c6', inner: '#5f8fb8', bottom: '#4b4a57', shoe: '#5f8fb8', brow: '#33272a' } });
      const mum2 = FAM.make('mom', { patch: false, hair: '#b5683a', spec: { top: '#5a9a8c', trim: '#467d71', inner: '#fff1dc', bottom: '#6b4a5e', shoe: '#f2b632', brow: '#8a4c28' } });
      for (const o of [mom, dad, kid, nana, t1, t2, res, mum2]) { o.rotation.order = 'YXZ'; scene.add(o); }
      const cup = grp(t1.userData.up, 0, 0.06, 0.42); cyl(cup, 0.125, 0.095, 0.26, '#e8505b', 0, 0.13, 0); cyl(cup, 0.13, 0.13, 0.025, '#fffaf2', 0, 0.265, 0); cyl(cup, 0.014, 0.014, 0.12, '#3f7fd0', 0.04, 0.33, 0);
      const bite = ball(nana.userData.up, 0.075, FAM.mat('#e8505b', 0.35), 0.2, 0.24, 0.42, 1, 0.85, 1);
      return { key, bars, cards, hh, mh, candies, tooth, smile, frown, acid, gJ, gC, cubes, meal, ap, wat, balloons, mom, dad, kid, nana, t1, t2, res, mum2, cup, bite, KX, BX };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), K = s.kid, D = s.dad, M = s.mom, N = s.nana; let S = 0; s.bite.visible = false;
      for (const o of [K, D, M, N, s.t1, s.t2, s.res, s.mum2]) { o.visible = false; o.userData.setExpr('normal'); }
      s.balloons.forEach((g, i) => (g.rotation.z = 0.03 * Math.sin(t * 1.4 + i * 2)));
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); }, pop = (o, t0) => { const k = U.clamp((t - t0) / 0.35); o.visible = k > 0; o.scale.setScalar(Math.max(0.001, U.easeBack(k)) * (o.userData.s || (o.userData.s = o.scale.x || 1))); };
      if (b === 'cover' || b === 's1') {
        put(K, -0.72, JUMP(t, 1.1, 0.26), 0.75, 0.12 + 0.12 * Math.sin(t * 2.6)); K.userData.setExpr('happy'); K.userData.tick(t, null, { head: [-0.05, 0.05 * Math.sin(t * 3), 0.07 * Math.sin(t * 5.2)] });
        put(D, 1.28, 0, -0.15, -0.3); D.userData.setExpr('pain'); D.userData.tick(t, null, { head: [0.1, -0.12, 0.04 * Math.sin(t * 2)] });
      } else if (b === 's2') {
        S = X.lab; put(s.res, S - 1.72, 0, 0, 0.5); s.res.userData.tick(t, null, { head: [0.03, 0.2, 0], talk: t > at('s2') + 0.5 && t < M2[0] - 0.2, arm: { 1: [0.5, 0.42, 0.34], '-1': [0.42, 0.12, 0.14] } });
        put(s.t1, S, 0, 0.55, 0); s.cup.visible = true; s.t1.userData.tick(t, null, { head: [0, 0.12 * Math.sin(t * 1.3), 0], arm: { 1: [0.15, 0.19, 0.42], '-1': [0.15, 0.19, 0.42] } });
        put(s.mum2, S + 1.72, 0, 0, -0.5); s.mum2.userData.tick(t, null, { head: [0.08, mix(-0.25, 0.1, ease(at('s2') + 1.2, at('s2') + 1.8, t)), 0.05] });
      } else if (b === 's3') {
        S = X.two; s.cup.visible = false; [s.t1, s.t2].forEach((g, i) => { put(g, S + s.KX[i], 0.2 + JUMP(t, 0, 0.16), 0.1, 0.1 * Math.sin(t * 2.6)); g.userData.setExpr('happy'); g.userData.tick(t, null, { head: [-0.03, 0.05 * Math.sin(t * 3), 0.05 * Math.sin(t * 5.2)] }); });
        s.bars.forEach((o, i) => { const k = i ? ease(M3[1], M3[1] + 0.7, t) : ease(M3[0], M3[0] + 0.7, t), h = 0.05 + (i ? 1.05 : 1.95) * k; o.scale.y = h; o.position.y = 0.04 + h / 2; });
      } else if (b === 's4') {
        S = X.cards; s.cards.forEach((g, i) => pop(g, at('s4') + 0.25 + i * 0.075)); put(s.res, S + 1.5, 0, 0, -0.35); const lk = ease(M4[0], M4[0] + 0.5, t); s.res.userData.tick(t, null, { head: [mix(0.02, 0.04, lk), mix(-0.4, 0.3, lk), 0], arm: { 1: [0.44, 0.12, 0.16], '-1': [0.5, 0.45, 0.3] } });
      } else if (b === 's5') {
        s.cup.visible = false; [[K, -0.84, 0.6, 1.1], [s.t1, 0.76, 0.3, 2.3], [N, 2.3, 0.6, 0.2]].forEach(([g, x, z, p], i) => { put(g, x, JUMP(t, p, 0.24), z, [0.2, -0.05, -0.25][i] + 0.1 * Math.sin(t * 2.4 + p)); g.userData.setExpr('happy'); g.userData.tick(t, null, { head: [-0.03, 0.05 * Math.sin(t * 3 + p), 0.06 * Math.sin(t * 5.2 + p)] }); });
      } else if (b === 's6') {
        S = X.floor; const u = U.clamp((t - at('s6')) / (end('s6') - at('s6'))), hr = 8 + 12 * u; s.hh.rotation.z = -hr / 12 * 2 * PI; s.mh.rotation.z = -hr * 2 * PI; const n = u * 9; s.candies.forEach((o, i) => (o.visible = 8 - i >= n - 0.4));
        put(N, S - 0.45, FAM.seat(N, 0.035), 0.3, 0.22); const f = n % 1; s.bite.visible = f < 0.62 && u < 0.97; s.bite.material.color.copy(s.candies[Math.max(0, 8 - Math.floor(n))].material.color); N.userData.tick(t, null, { legs: 'sit', head: [0.1, 0.1, 0.03 * Math.sin(t * 4)], talk: f > 0.62, arm: { 1: [0.24, 0.2, 0.37], '-1': [0.34, 0.12, 0.2] } });
      } else if (b === 's7') {
        S = X.tooth; const a = t < M7[1] ? ease(at('s7') + 0.7, at('s7') + 1.2, t) * (0.75 + 0.25 * Math.sin(t * 5)) : ACID(t); s.smile.visible = a < 0.3; s.frown.visible = !s.smile.visible; s.tooth.rotation.z = 0.025 * Math.sin(t * 2.2);
        s.acid.forEach((o, i) => { const q = o.userData.a + 0.25 * Math.sin(t * 1.3 + i), y = 1.55 + 0.72 * Math.sin(q), x = 0.98 * Math.cos(q); o.visible = a > 0.03 && y > 0.98; o.position.set(x, y + 0.04 * Math.sin(t * 4 + i), 0.62); o.scale.set(a, 1.15 * a, a); });
      } else if (b === 's8' || b === 's9') {
        S = X.glass; const nine = b === 's9'; put(K, S, 0, -0.55, 0); const lk = nine ? (t < M9[0] ? 0.4 : t < M9[1] ? -0.4 : 0.35) : Math.sin((t - at('s8')) * 1.7); K.userData.tick(t, null, { head: [0.12, -(nine ? lk : 0.45 * lk), 0], arm: { 1: [0.4, 0.05, 0.1], '-1': [0.4, 0.05, 0.1] } });
        s.cubes.forEach((c, j) => c.forEach((o, i) => { const t0 = (j ? M9[0] : at('s9') + 0.7) + 0.25 + i * 0.13, k = U.clamp((t - t0) / 0.28); o.visible = nine && k > 0; o.position.y = o.userData.p[1] + 0.55 * (1 - k) * (1 - k); o.scale.setScalar(Math.max(0.01, Math.min(1, k * 2))); }));
      } else if (b === 's10') {
        S = X.dine; pop(s.meal, M10[0]); pop(s.ap, M10[1]); pop(s.wat, M10[2]); const w = t < M10[1] ? -0.1 : t < M10[2] ? 0.2 : 0.55;
        put(M, S - 1.25, 0, -0.6, 0.25); M.userData.tick(t, null, { head: [0.16, w - 0.2, 0.02], arm: { 1: [0.44, 0.2, 0.22], '-1': [0.44, 0.2, 0.22] } }); put(K, S + 0.76, 0, -0.45, -0.12); K.userData.setExpr(t > M10[1] + 0.3 && t < M10[2] ? 'happy' : 'normal'); K.userData.tick(t, null, { head: [0.12, w - 0.3, 0.03 * Math.sin(t * 2)], arm: { 1: [0.38, 0.06, 0.12], '-1': [0.38, 0.06, 0.12] } });
      } else {
        s.bite.visible = false; put(N, -2.22, 0, 0.4, 0.2); N.userData.tick(t, null, {}); put(M, -0.72, 0, 0, 0.05); M.userData.tick(t, null, { head: [0.03, 0.15, 0.05] }); put(D, 1.05, 0, 0, -0.05); D.userData.tick(t, null, { head: [0.03, -0.15, -0.04] }); put(K, 2.62, 0, 0.4, -0.2); K.userData.setExpr('happy'); K.userData.tick(t, null, {});
      }
      s.key.position.set(S - 3.6, 6.2, 6); s.key.target.position.set(S, 0.6, 0); s.key.intensity = 0.93; VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#8fc3dd', '#8a6f7e'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const bubble = (str, o, yy, t0, t1, dx, col) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.25); if (a <= 0) return; let [x, y] = Array.isArray(o) ? o : wp(o, yy); const tx0 = x; y -= 74; x += dx || 0; g.save(); g.globalAlpha = a; g.font = '600 50px Kanit,sans-serif'; const w = g.measureText(str).width + 64, h = 94; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
        g.shadowColor = 'rgba(40,20,60,.28)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col || '#3b2020'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const pill = (str, x, y, a, o) => { if (a <= 0) return; o = o || {}; g.save(); g.globalAlpha = U.clamp(a); g.font = '600 ' + (o.fs || 46) + 'px Kanit,sans-serif'; const w = g.measureText(str).width + 52, h = (o.fs || 46) * 1.75; x = U.clamp(x, 95 + w / 2, 955 - w / 2); g.shadowColor = 'rgba(40,20,40,.28)'; g.shadowBlur = 12; g.shadowOffsetY = 4; g.fillStyle = o.bg || '#fffaf2'; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = o.fg || '#3b2a30'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const fd = (t0, t1) => U.clamp((t - t0) / 0.25) * U.clamp((t1 - t) / 0.2), GR = '#2f9e6e', RD = '#d5404c';
      const mark = (x, y, t1, kind, r) => { const k = U.easeBack(U.clamp((t - t1) / 0.35)) * (r || 40) / 40; if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = kind === 'ok' ? GR : kind === 'q' ? '#7a5bb0' : RD; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = 11; g.lineCap = g.lineJoin = 'round'; if (kind === 'q') { g.font = '800 58px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 0, 4); } else { g.beginPath(); if (kind === 'ok') { g.moveTo(-19, 1); g.lineTo(-5, 16); g.lineTo(20, -14); } else { g.moveTo(-14, -14); g.lineTo(14, 14); g.moveTo(14, -14); g.lineTo(-14, 14); } g.stroke(); } g.restore(); };

      if (b === 's2') { bubble('ลูกได้น้ำตาลไปเยอะเลย', S.res.userData.head, 0.98, at('s2') + 0.4, M2[0] - 0.05, 90, '#2f5f96'); const a = fd(M2[1], end('s2')), p = wp(S.cup, 0.13); if (a > 0) { pill('น้ำตาล 0 กรัม', p[0], p[1] + 175, a, { fs: 50, bg: '#ffe08a' }); g.save(); g.globalAlpha = a; g.strokeStyle = '#ffe08a'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(p[0], p[1] + 58); g.lineTo(p[0], p[1] + 132); g.stroke(); g.restore(); } }
      if (b === 's3') { const z = end('s3'), y = wq(X.two, 0, 0.75)[1] + 34, x1 = wq(X.two + (S.KX[0] + S.BX[0]) / 2, 0, 0.1)[0], x2 = wq(X.two + (S.KX[1] + S.BX[1]) / 2, 0, 0.1)[0]; pill('คิดว่าได้น้ำตาล', x1, y, fd(at('s3') + 0.2, z), { fs: 40, bg: '#ffd7d2' }); pill('รู้ว่าไม่ได้', x2, y, fd(M3[1], z), { fs: 40, bg: '#d5e6f6' }); const p = wq(X.two + S.BX[0], 2.05, 0.1); pill('ซนกว่า', p[0], p[1] - 44, fd(M3[0] + 0.6, z), { fs: 42, bg: '#ffe08a' }); }
      if (b === 's4') { const p = wq(X.cards - 0.85, 1.72, -1.4); pill('รวมแล้ว ไม่พบผล', p[0] + 10, p[1], fd(M4[0], end('s4')), { fs: 58, bg: '#ffe08a' }); }
      if (b === 's5') { const p = wq(-1.95, 1.35, -0.75); mark(p[0] - 14, p[1] - 34, M5[2], 'no', 44); }
      if (b === 's7') { const z = end('s7'), a = fd(M7[1] - 0.35, z), x0 = 120, x1 = 930, y0 = 1008; if (a > 0) { g.save(); g.globalAlpha = a; g.shadowColor = 'rgba(40,20,40,.3)'; g.shadowBlur = 18; g.fillStyle = '#fffaf2'; g.beginPath(); g.roundRect(x0 - 22, y0 - 30, x1 - x0 + 44, 264, 36); g.fill(); g.shadowColor = 'transparent'; g.textBaseline = 'middle';
        ROWS.forEach((r, i) => { const y = y0 + 6 + i * 122, k = U.clamp((t - r.t0()) / r.d()), on = U.clamp((t - r.t0() + 0.2) / 0.25); g.globalAlpha = a * (0.25 + 0.75 * on); g.font = '600 40px Kanit,sans-serif'; g.textAlign = 'left'; g.fillStyle = '#3b2a30'; g.fillText(r.name, x0, y); const da = U.clamp((t - r.t1()) / 0.25); g.textAlign = 'right'; g.globalAlpha = a * da; g.fillStyle = i ? RD : GR; g.font = '700 46px Kanit,sans-serif'; g.fillText(r.sum, x1, y); g.globalAlpha = a * (0.25 + 0.75 * on);
          g.fillStyle = '#e9ddd0'; g.beginPath(); g.roundRect(x0, y + 32, x1 - x0, 46, 14); g.fill(); g.fillStyle = i ? RD : GR; const W = (x1 - x0) * 20 / 780; for (let j = 0; j < r.n; j++) { const f = (j + 0.5) / r.n; if (k >= f) { g.beginPath(); g.roundRect(x0 + (x1 - x0) * f - W / 2, y + 32, W, 46, 6); g.fill(); } } if (k > 0 && k < 1) { g.fillStyle = '#3b2a30'; g.fillRect(x0 + (x1 - x0) * k - 2, y + 25, 4, 60); } }); g.restore(); } }
      if (b === 's8') { const l = wq(X.glass - 1.22, 0.62, 1.1), r = wq(X.glass + 1.22, 0.62, 1.1), z = end('s8'); pill('น้ำผลไม้แท้', l[0], l[1] + 62, fd(at('s8') + 0.4, z), { fs: 40 }); pill('น้ำอัดลม', r[0], r[1] + 62, fd(at('s8') + 1.0, z), { fs: 40 }); }
      if (b === 's9') { const l = wq(X.glass - 1.22, 1.52, 0.55), r = wq(X.glass + 1.22, 1.52, 0.55), z = end('s9'), y = l[1] - 58; pill('26 กรัม', l[0], y, fd(at('s9') + 1.6, M9[1] - 0.1), { fs: 52, bg: '#ffe08a' }); pill('26.5 กรัม', r[0], y, fd(M9[0] + 0.9, z), { fs: 52, bg: '#ffe08a' });
        const q = wq(X.glass - 1.22, 0.72, 1.1)[1] + 70; pill('26 กรัม', l[0], y, fd(M9[1] - 0.1, z), { fs: 52, bg: '#ffe08a' }); const a1 = fd(M9[1], z), a2 = fd(M9[2], z); pill('วิตามิน', 270, q, a1, { fs: 44 }); mark(388, q, M9[1] + 0.2, 'ok', 32); pill('กากใย', 270, q + 92, a2, { fs: 44 }); mark(388, q + 92, M9[2] + 0.5, 'no', 32); }
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.1, y: 310, instant: true, lines: [[84, ['ลูกกินหวานแล้วคึก', '#fff']], [112, ['จริงไหม?', '#ffe08a']]] },
      { t0: at('s1') + 0.1, t1: M1[0] - 0.1, y: 310, lines: [[64, ['น้ำตาลกับลูก', '#fff']], [80, ['3 ข้อที่เข้าใจผิดบ่อย', '#ffe08a']]] },
      { t0: M1[0], t1: end('s1') - 0.1, y: 310, lines: [[54, ['ข้อ 1', '#fff']], [84, ['“กินหวานแล้วคึก”', '#ffe08a']]] },
      { t0: at('s2') + 0.1, t1: M2[0] - 0.1, y: 290, lines: [[56, ['นักวิจัยบอกแม่กลุ่มหนึ่งว่า', '#fff']], [70, ['ลูกเพิ่งได้น้ำตาลเยอะมาก', '#ffe08a']], [34, ['เด็กชาย 5-7 ขวบ 35 คน · Hoover & Milich 1994', '#fff']]] },
      { t0: M2[0], t1: end('s2') - 0.1, y: 290, lines: [[60, ['ความจริงคือ', '#fff']], [70, [(t) => (t > M2[1] - 0.1 ? 'ไม่มีใครได้น้ำตาลเลย' : ' '), '#8ff0b8']], [34, ['ทุกคนได้สารให้ความหวานแทนน้ำตาล · Hoover & Milich 1994', '#fff']]] },
      { t0: at('s3') + 0.1, t1: end('s3') - 0.1, y: 290, lines: [[60, ['แม่ที่คิดว่าลูกได้น้ำตาล', '#fff']], [80, [(t) => (t > M3[0] - 0.05 ? 'บอกว่าลูกซนกว่า' : ' '), '#ffe08a']], [34, ['แท่งแสดงทิศทาง ไม่ใช่ตัวเลขจริง · Hoover & Milich 1994', '#fff']]] },
      { t0: at('s4') + 0.1, t1: end('s4') - 0.1, y: 280, lines: [[84, ['รวม 23 งานทดลอง', '#ffe08a']], [54, [(t) => (t > M4[0] - 0.05 ? 'พฤติกรรมเด็กไม่ได้เปลี่ยนเพราะน้ำตาล' : ' '), '#fff']], [34, ['ผลเล็กๆ หรือในเด็กบางคน ยังตัดทิ้งไม่ได้ · Wolraich 1995', '#fff']]] },
      { t0: at('s5') + 0.1, t1: M5[2] - 0.1, y: 300, lines: [[60, ['ที่คึกในงานวันเกิด', '#fff']], [76, [(t) => (t > M5[1] - 0.05 ? 'อาจเพราะงาน เพราะเพื่อน' : t > M5[0] - 0.05 ? 'อาจเพราะงาน' : ' '), '#ffe08a']]] },
      { t0: M5[2], t1: end('s5') - 0.1, y: 310, lines: [[92, ['ไม่ใช่เพราะเค้ก', '#ffe08a']]] },
      { t0: at('s6') + 0.1, t1: M6[1] - 0.1, y: 290, lines: [[54, ['ข้อ 2', '#fff']], [72, ['“กินทีละนิดทั้งวัน', '#ffe08a']], [72, [(t) => (t > M6[0] - 0.1 ? 'ดีกว่ากินรวดเดียว”' : ' '), '#ffe08a']]] },
      { t0: M6[1], t1: end('s6') - 0.1, y: 310, lines: [[64, ['สำหรับฟันแล้ว', '#fff']], [96, ['กลับกันเลย', '#ffb199']]] },
      { t0: at('s7') + 0.1, t1: M7[1] - 0.45, y: 290, lines: [[60, ['กินหวาน 1 ครั้ง', '#fff']], [72, [(t) => (t > M7[0] - 0.1 ? 'กรดอยู่ราว 20-40 นาที' : ' '), '#ffe08a']], [34, ['กรมอนามัย · HeadStart.gov 2566', '#fff']]] },
      { t0: M7[1] - 0.35, t1: end('s7') - 0.1, y: 290, lines: [[60, ['ใน 1 วัน ฟันเจอกรด', '#fff']], [80, [(t) => (t > M7[3] - 0.05 ? '9 รอบ' : '5 รอบ'), '#ffe08a']], [34, ['ตัวอย่างจาก HeadStart.gov สหรัฐฯ 2566 · ปริมาณก็มีผลด้วย', '#fff']]] },
      { t0: at('s8') + 0.1, t1: M8[1] - 0.1, y: 290, lines: [[54, ['ข้อ 3', '#fff']], [66, ['“น้ำผลไม้แท้', '#ffe08a']], [66, [(t) => (t > M8[0] - 0.1 ? 'ดีกว่าน้ำอัดลมเยอะ”' : ' '), '#ffe08a']]] },
      { t0: M8[1], t1: end('s8') - 0.1, y: 310, lines: [[96, ['จริงแค่ครึ่งเดียว', '#ffe08a']]] },
      { t0: at('s9') + 0.1, t1: M9[1] - 0.1, y: 290, lines: [[56, ['แก้วเท่ากัน 250 มล.', '#fff']], [76, [(t) => (t > M9[0] ? 'น้ำตาลแทบเท่ากัน' : 'น้ำแอปเปิล'), '#ffe08a']], [34, ['1 ก้อน = 4 กรัม · Gill & Sattar, Lancet D&E 2014', '#fff']]] },
      { t0: M9[1], t1: end('s9') - 0.1, y: 290, lines: [[62, ['น้ำผลไม้มีวิตามิน', '#8ff0b8']], [62, [(t) => (t > M9[2] - 0.05 ? 'แต่กากใยหายไปเกือบหมด' : ' '), '#ffb199']], [34, ['Gill & Sattar, Lancet D&E 2014', '#fff']]] },
      { t0: at('s10') + 0.1, t1: end('s10') - 0.1, y: 280, lines: [[62, [(t) => (t > M10[0] - 0.05 ? '1. ของหวาน กินพร้อมมื้อ' : 'ทำง่ายๆ 3 อย่าง'), '#fff']], [62, [(t) => (t > M10[1] - 0.05 ? '2. ผลไม้ กินเป็นลูก' : ' '), '#ffe08a']], [62, [(t) => (t > M10[2] - 0.05 ? '3. ระหว่างมื้อ ดื่มน้ำเปล่า' : ' '), '#8ff0b8']], [33, ['น้ำผลไม้: ต่ำกว่า 1 ขวบงด · 1-3 ขวบ ไม่เกิน 120 มล./วัน', '#fff']], [33, ['AAP 2017 · OHID อังกฤษ', '#fff']]] },
      { t0: at('s11') + 0.1, t1: end('s11'), y: 290, lines: [[80, ['บ้านคุณเคยเชื่อข้อไหน?', '#ffe08a']], [50, ['1. กินหวานแล้วคึก', '#fff']], [50, ['2. กินทีละนิดทั้งวันดีกว่า', '#fff']], [50, ['3. น้ำผลไม้ดีกว่าน้ำอัดลมเยอะ', '#fff']]] },
    ],
    trans: ['s2', 's3', 's4', 's5', 's6', 's7', 's8', 's10', 's11'].map((id) => ({ t: at(id) - 0.3, dur: 0.6, type: 'iris', color: '#4f8fb0' })),
    audio: [[M1[0], 'softpop'], [M2[0], 'softpop'], [M2[1], 'no'], [M3[0], 'yes'], [M3[1], 'softpop'], [at('s4') + 0.25, 'ticks', { n: 23, gap: 0.075, up: 8 }], [M4[0], 'no'], [M5[0], 'softpop'], [M5[2], 'no'], [M6[1], 'no'], [M7[0], 'softpop'], [M7[1], 'ticks', { n: 5, gap: 0.27 }], [M7[3], 'ticks', { n: 9, gap: 0.17 }], [M8[1], 'softpop'], [at('s9') + 0.95, 'ticks', { n: 7, gap: 0.13, up: 20 }], [M9[0] + 0.25, 'ticks', { n: 7, gap: 0.13, up: 20 }], [M9[1] + 0.2, 'yes'], [M9[2] + 0.5, 'no'], [M10[0], 'softpop'], [M10[1], 'softpop'], [M10[2], 'softpop'], [M11[0], 'softpop']],
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, DUR - 1.4, Object.assign({}, CK.MUSIC.CUTE, { bpm: 92, mv: 0.03, bv: 0.04, shk: 0.01 }))],
  });
})();
