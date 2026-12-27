/* พ่อแม่หัวจะปวด — สวย หรือ สวยสุดยอด: ชมลูกแบบไหน? (ask, format เส้นอยู่ตรงไหน, voice Laomedeia, kit-family; 28 Dec 2026)
   Source: Brummelman, Thomaes, Orobio de Castro, Overbeek & Bushman 2014, "That's Not Just Beautiful—That's Incredibly Beautiful!", Psychological Science 25(3).
     Study 3: 240 children aged 8-12, science museum, copied a flower painting, note with inflated / plain / no praise, then chose easy or hard drawings; praise x self-esteem interaction p = .012, small effect.
     Study 1: 712 adults (87% parents), questionnaire: inflated praise 33% to children with low vs 18% to high self-esteem. The "standard" explanation is the authors' suggestion, not measured.
   The pictures on the easels are made up for this clip (the real test used other figures).
   Build: node build.js chom-sut-yot.js chom-sut-yot.html --kit clay,family --title "สวย หรือ สวยสุดยอด ชมลูกแบบไหน?" --data reel=docs/family/safe.json --data vo=vo-chom-sut-yot.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 5], ['s1', 5], ['s2', 5], ['s3', 8], ['s4', 7], ['s5', 7], ['s6', 5], ['s7', 7], ['s8', 9], ['s9', 5], ['s10', 9], ['end', 1.6]];
  if (DATA.vo) { const add = { s3: 0.3, s4: 0.4, s6: 0.6, s10: 1.8 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.6 + (add[id] || 0); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const P = (id, f) => at(id) + B.dur(id) * f, TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const X = { home: 0, lab: 40 };
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's10';
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const L = X.lab, SH = {
    cover: [FW(0.3, 0.2, 5.0, 2.72, 0.06), FW(0.3, 0.2, 4.85, 2.7, 0.06)],
    s1: [FW(0.3, 0.2, 4.85, 2.7, 0.06), FW(0.3, 0.2, 4.7, 2.68, 0.06)],
    s2: [FW(L + 0.12, 0.2, 5.0, 2.6, 0.14), FW(L + 0.12, 0.2, 4.8, 2.58, 0.14)],
    s3: [FW(L + 0.12, 0.4, 5.1, 1.95, 0.08), FW(L + 0.12, 0.4, 4.95, 1.92, 0.08)],
    s4: [FW(L + 0.1, 0.2, 4.9, 2.62, 0.05), FW(L + 0.1, 0.2, 4.75, 2.6, 0.05)],
    s5: [FW(L + 0.1, 0.2, 5.2, 2.62, 0.05), FW(L + 0.1, 0.2, 5.1, 2.6, 0.05)],
    s6: [FW(L + 0.1, 0.2, 5.2, 2.62, 0.05), FW(L + 0.1, 0.2, 5.1, 2.6, 0.05)],
    s7: [FW(L + 0.05, 0.2, 4.9, 2.86, 0.05), FW(L + 0.05, 0.2, 5.0, 2.88, 0.05)],
    s8: [FW(L + 0.15, 0.2, 5.3, 2.62, 0.07), FW(L + 0.15, 0.2, 5.15, 2.6, 0.07)],
    s9: [FW(L, 0.4, 5.3, 2.05, 0.3), FW(L, 0.4, 5.0, 2.0, 0.3)],
    s10: [FW(0.3, 0.2, 5.0, 2.68, 0.06), FW(0.3, 0.2, 4.9, 2.67, 0.06)],
  };
  const CAM = []; for (const id of ORDER) CAM.push(Object.assign({ t: at(id) }, SH[id][0]), Object.assign({ t: end(id) - 0.001 }, SH[id][1]));
  let CAMR = null; const wp = (o, y) => { const v = V3(0, y || 0, 0); o.localToWorld(v); v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; }, wq = (x, y, z) => { const v = V3(x, y, z).project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; };
  const S1 = TM('s1', 0, 0.6), N3 = [0, 1, 2].map((i) => TM('s3', i, 0.3 + i * 0.25) - (i ? 0 : 1)), E4 = [TM('s4', 0, 0.34), TM('s4', 1, 0.5)], G5 = TM('s5', 0, 0.28), C5 = TM('s5', 1, 0.55), G6 = TM('s6', 0, 0.55), C6 = TM('s6', 1, 0.75), R7 = TM('s7', 0, 0.38), F7 = TM('s7', 1, 0.63), Q8 = [0, 1, 2, 3].map((i) => TM('s8', i, 0.3 + i * 0.2)), V9 = TM('s9', 0, 0.6), Q10 = [0, 1, 2].map((i) => TM('s10', i, 0.3 + i * 0.2));
  const EX = 1.52, BARH = [1.32, 0.72], PR = '#c2476b', PL = '#2f7d6b';

  const au = () => VE.audio;
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.05 }));
  VE.registerSfx('paper', (t) => au().tone(t, 1500, 0.05, { f2: 900, vol: 0.025, rel: 0.08 }));
  VE.registerSfx('rise', (t) => { for (let i = 0; i < 14; i++) au().tone(t + i * 0.08, 380 + i * 32, 0.05, { vol: 0.024, rel: 0.05 }); });

  VE.run({
    DUR, file: 'chom-sut-yot', title: 'สวย หรือ สวยสุดยอด ชมลูกแบบไหน?', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'ชวนคิด', icon: 'heart', color: '#ff8fab', bg: ['#efe8f6', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(40,26,58,.34)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene); scene.add(key.target);
      const M = (c) => (typeof c === 'string' ? FAM.mat(c, 0.75) : c);
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 48), M(c)); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, M(c), a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const room = (x, wall, floor, wain) => { const g = new T.Group(); g.position.x = x; scene.add(g); const w = new T.Mesh(new T.PlaneGeometry(16, 10), FAM.mat(wall, 0.95)); w.position.set(0, 5, -1.7); w.receiveShadow = true; g.add(w); if (wain) { box(g, 16, 1.0, 0.06, wain, 0, 0.5, -1.67, 0.02); box(g, 16, 0.09, 0.1, '#fff6ea', 0, 1.02, -1.64, 0.03); } box(g, 16, 0.14, 0.1, '#fff6ea', 0, 0.07, -1.62, 0.02); const f = new T.Mesh(new T.PlaneGeometry(16, 18), FAM.mat(floor, 0.88)); f.rotation.x = -PI / 2; f.position.set(0, 0, 7.2); f.receiveShadow = true; g.add(f); return g; };
      /* pictures and cards: a flat sheet with a drawn face */
      const sheet = (w, h, fn, edge) => { const g = new T.Group(); const o = FAM.box(w, h, 0.03, edge || '#fffaf0', 0.02); g.add(o); const W = 512, H = Math.round(512 * h / w), p = new T.Mesh(new T.PlaneGeometry(w * 0.95, h * 0.94), FAM.mat('#ffffff', 0.9, { map: FAM.tex(W, H, fn) })); p.position.z = 0.0175; p.receiveShadow = true; g.add(p); return g; };
      const word = (str, col, bg) => (c, w, h) => { c.fillStyle = bg || '#fffaf0'; c.fillRect(0, 0, w, h); c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; let f = 170; do { c.font = '800 ' + f + 'px Kanit,sans-serif'; f -= 4; } while (c.measureText(str).width > w * 0.86 || f > h * 0.62); c.fillText(str, w / 2, h * 0.54); };
      const word2 = (a, b, col, wd) => (c, w, h) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, w, h); c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; let f = Math.round(h * 0.42); do { c.font = '800 ' + f + 'px Kanit,sans-serif'; f -= 4; } while (c.measureText(b).width > w * (wd || 0.9)); c.fillText(a, w / 2, h * 0.31); c.fillText(b, w / 2, h * 0.74); };
      const pen = (c, col, lw, pts, close) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); c.stroke(); };
      const kidArt = (c, w, h) => { c.fillStyle = '#fffdf4'; c.fillRect(0, 0, w, h); c.fillStyle = '#bfe3f4'; c.fillRect(0, 0, w, h * 0.12); c.fillStyle = '#8cc97a'; c.fillRect(0, h * 0.82, w, h * 0.18); c.fillStyle = '#f7b733'; c.beginPath(); c.arc(w * 0.84, h * 0.24, 38, 0, 7); c.fill(); for (let i = 0; i < 9; i++) { const a = i * 0.7; pen(c, '#f7b733', 9, [[w * 0.84 + 52 * Math.cos(a), h * 0.24 + 52 * Math.sin(a)], [w * 0.84 + 72 * Math.cos(a + 0.05), h * 0.24 + 72 * Math.sin(a + 0.05)]]); } c.fillStyle = '#f6d28c'; c.fillRect(w * 0.16, h * 0.46, w * 0.34, h * 0.38); pen(c, '#5a3d2b', 10, [[w * 0.16, h * 0.46], [w * 0.16, h * 0.84], [w * 0.5, h * 0.83], [w * 0.5, h * 0.46]]); c.fillStyle = '#e8505b'; c.beginPath(); c.moveTo(w * 0.1, h * 0.48); c.lineTo(w * 0.33, h * 0.2); c.lineTo(w * 0.56, h * 0.47); c.fill(); c.fillStyle = '#8a5a3c'; c.fillRect(w * 0.28, h * 0.62, w * 0.1, h * 0.21); for (const [x, q] of [[0.64, '#c2476b'], [0.76, '#8d7bb5']]) { pen(c, '#3f8f5b', 9, [[w * x, h * 0.86], [w * x + 4, h * 0.66]]); c.fillStyle = q; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(w * x + 4 + 19 * Math.cos(i * 1.257), h * 0.62 + 19 * Math.sin(i * 1.257), 14, 0, 7); c.fill(); } c.fillStyle = '#f7d65a'; c.beginPath(); c.arc(w * x + 4, h * 0.62, 11, 0, 7); c.fill(); } };
      const flowers = (c, w, h) => { c.fillStyle = '#9cc7b4'; c.fillRect(0, 0, w, h); c.fillStyle = '#d9b77f'; c.fillRect(0, h * 0.8, w, h * 0.2); const F = [[0.3, 0.3, '#fff6ee'], [0.62, 0.22, '#f4a3b5'], [0.48, 0.45, '#fff6ee'], [0.75, 0.46, '#fff6ee'], [0.24, 0.55, '#f4a3b5']]; for (const f of F) pen(c, '#3f7f55', 12, [[w * f[0], h * f[1]], [w * (0.5 + (f[0] - 0.5) * 0.4), h * 0.68]]); for (const [x, y] of [[0.4, 0.56], [0.62, 0.58], [0.34, 0.42], [0.68, 0.34]]) { c.fillStyle = '#5a9c6b'; c.beginPath(); c.ellipse(w * x, h * y, 34, 15, x * 5, 0, 7); c.fill(); } for (const f of F) { c.fillStyle = f[2]; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(w * f[0] + 30 * Math.cos(i * 1.257), h * f[1] + 30 * Math.sin(i * 1.257), 25, 0, 7); c.fill(); } c.fillStyle = '#f2b632'; c.beginPath(); c.arc(w * f[0], h * f[1], 17, 0, 7); c.fill(); } c.fillStyle = '#4f7fb0'; c.beginPath(); c.moveTo(w * 0.38, h * 0.64); c.lineTo(w * 0.62, h * 0.64); c.lineTo(w * 0.67, h * 0.8); c.lineTo(w * 0.6, h * 0.9); c.lineTo(w * 0.4, h * 0.9); c.lineTo(w * 0.33, h * 0.8); c.fill(); };
      const easy = (c, w, h) => { c.fillStyle = '#fffdf4'; c.fillRect(0, 0, w, h); const k = '#3b3f57'; pen(c, k, 13, [[130, 260], [130, 420], [382, 420], [382, 260]], true); pen(c, k, 13, [[100, 262], [256, 120], [412, 262]]); };
      const hard = (c, w, h) => { c.fillStyle = '#fffdf4'; c.fillRect(0, 0, w, h); const k = '#3b3f57', R = (x, y, a, b) => pen(c, k, 7, [[x, y], [x + a, y], [x + a, y + b], [x, y + b]], true); R(56, 210, 80, 240); R(376, 210, 80, 240); R(136, 280, 240, 170); R(206, 150, 100, 130); for (const [x, y, a, q] of [[46, 210, 100, 90], [366, 210, 100, 90], [196, 150, 120, 96]]) { pen(c, k, 7, [[x, y], [x + a / 2, y - q], [x + a, y]], true); pen(c, k, 6, [[x + a / 2, y - q], [x + a / 2, y - q - 34], [x + a / 2 + 26, y - q - 24], [x + a / 2, y - q - 14]]); for (let i = 1; i < 4; i++) pen(c, k, 4, [[x + a / 2 - a * i / 8, y - q + q * i / 4], [x + a / 2 + a * i / 8, y - q + q * i / 4]]); } for (let i = 0; i < 8; i++) R(140 + i * 30, 262, 17, 18); for (let r = 0; r < 5; r++) { pen(c, k, 3.5, [[136, 310 + r * 28], [376, 310 + r * 28]]); for (let i = 0; i < 6; i++) pen(c, k, 3.5, [[156 + i * 40 + (r % 2) * 18, 310 + r * 28], [156 + i * 40 + (r % 2) * 18, Math.min(450, 338 + r * 28)]]); } for (const x of [82, 402]) for (const y of [240, 310, 380]) R(x, y, 28, 40); c.fillStyle = '#fffdf4'; c.beginPath(); c.arc(256, 400, 46, PI, 0); c.lineTo(302, 450); c.lineTo(210, 450); c.fill(); c.strokeStyle = k; c.lineWidth = 7; c.stroke(); for (let i = -2; i < 3; i++) pen(c, k, 4, [[256 + i * 16, 372 + Math.abs(i) * 6], [256 + i * 16, 450]]); c.beginPath(); c.arc(256, 205, 28, 0, 7); c.stroke(); for (let i = 0; i < 4; i++) pen(c, k, 4, [[256 + 28 * Math.cos(i * PI / 4), 205 + 28 * Math.sin(i * PI / 4)], [256 - 28 * Math.cos(i * PI / 4), 205 - 28 * Math.sin(i * PI / 4)]]); };

      /* home: drawing corner */
      const H = room(X.home, '#b9a9d6', '#c08a62', '#9d8bc2');
      cyl(H, 2.2, 2.2, 0.03, '#e0a24e', 0.3, 0.016, 0.8); cyl(H, 1.85, 1.85, 0.034, '#ebb765', 0.3, 0.018, 0.8);
      const cork = new T.Group(); cork.position.set(-1.35, 2.35, -1.62); H.add(cork); box(cork, 1.5, 1.15, 0.07, '#8a5a3c', 0, 0, 0, 0.04); box(cork, 1.36, 1.01, 0.05, '#d3a06a', 0, 0, 0.025, 0.02); [[-0.33, 0.14, 0.06, easy, 0.5, 0.5], [0.33, 0.1, -0.07, kidArt, 0.56, 0.42]].forEach(([x, y, r, f, w, h]) => { const o = sheet(w, h, f); o.position.set(x, y, 0.07); o.rotation.z = r; cork.add(o); ball(cork, 0.032, '#e8505b', x, y + h / 2 - 0.05, 0.1); });
      /* plain stage for the study */
      const Q = room(X.lab, '#86bdb9', '#c98f66');
      const easel = (p, x, y, z, w, fn, legH) => { const g = new T.Group(); g.position.set(x, 0, z); p.add(g); for (const k of [-1, 1]) { const l = box(g, 0.07, legH, 0.07, '#a86f43', k * w * 0.36, legH / 2, -0.08, 0.02); l.rotation.z = k * 0.03; } box(g, w * 1.02, 0.07, 0.16, '#a86f43', 0, y - w / 2 - 0.05, 0.0, 0.02); const b = new T.Group(); b.position.set(0, y, 0.02); g.add(b); box(b, w + 0.1, w + 0.1, 0.05, '#e9c08d', 0, 0, -0.02, 0.03); const s = sheet(w, w, fn); s.position.z = 0.02; b.add(s); g.userData.b = b; return g; };
      const draw = new T.Group(); Q.add(draw); const TOP = 0.55; box(draw, 1.75, 0.07, 0.85, '#d79a63', -0.75, TOP - 0.035, 0.62, 0.03); for (const x of [-1.5, 0]) for (const z of [0.3, 0.94]) box(draw, 0.09, TOP - 0.07, 0.09, '#b97a48', x, (TOP - 0.07) / 2, z, 0.03); const pap = sheet(0.62, 0.46, (c, w, h) => { c.fillStyle = '#fffdf4'; c.fillRect(0, 0, w, h); for (const [x, y] of [[0.3, 0.35], [0.55, 0.28]]) { pen(c, '#3f7f55', 9, [[w * x, h * y], [w * 0.45, h * 0.8]]); c.strokeStyle = '#e07a92'; c.lineWidth = 8; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(w * x + 26 * Math.cos(i * 1.257), h * y + 26 * Math.sin(i * 1.257), 18, 0, 7); c.stroke(); } } }); pap.rotation.x = -PI / 2; pap.position.set(-0.72, TOP + 0.016, 0.62); draw.add(pap); ['#e8505b', '#3f7fd0', '#5fae7b'].forEach((c, i) => { const o = cyl(draw, 0.024, 0.024, 0.24, c, -1.4 + i * 0.075, TOP + 0.024, 0.68 + (i % 2) * 0.04); o.rotation.x = PI / 2; o.rotation.z = 0.2 * i; }); cyl(draw, 0.42, 0.46, 0.2, '#e8875c', -0.75, 0.1, -0.12);
      easel(draw, 1.25, 1.62, -0.2, 1.3, flowers, 2.35);
      /* three notes */
      const notes = new T.Group(); Q.add(notes); const card = [['สวย', PL], ['สวยสุดยอด!', PR], ['–', '#7a7f8c']].map(([w, c], i) => { const g = new T.Group(); g.position.set((i - 1) * 1.36, 0, 0.4); notes.add(g); cyl(g, 0.56, 0.6, 0.62, ['#5e9c98', '#e8875c', '#8d9bb0'][i], 0, 0.31, 0); box(g, 0.5, 0.09, 0.2, '#a86f43', 0, 0.665, 0, 0.03); const n = sheet(1.14, 0.82, i === 1 ? word2('สวย', 'สุดยอด!', c) : word(w, c)); n.position.set(0, 1.09, 0); g.add(n); g.userData.n = n; return g; });
      /* two pictures to choose from */
      const pick = new T.Group(); Q.add(pick); const eA = easel(pick, -EX, 1.92, -0.3, 1.05, easy, 2.5), eB = easel(pick, EX, 1.92, -0.3, 1.05, hard, 2.5); const pod = cyl(pick, 0.78, 0.84, 0.3, '#e8875c', 0, 0.15, 0.45);
      /* the bar that goes up */
      const jump = new T.Group(); Q.add(jump); for (const k of [-1, 1]) { cyl(jump, 0.055, 0.055, 2.95, '#fff6ea', k * 1.5, 1.475, -0.1); cyl(jump, 0.26, 0.3, 0.1, '#5b6f94', k * 1.5, 0.05, -0.1); for (let i = 0; i < 9; i++) cyl(jump, 0.058, 0.058, 0.06, '#e8505b', k * 1.5, 0.4 + i * 0.29, -0.1); } const bar = new T.Group(); jump.add(bar); const rod = cyl(bar, 0.045, 0.045, 3.1, '#f2b632', 0, 0, 0.02); rod.rotation.z = PI / 2; for (const k of [-1, 1]) box(bar, 0.2, 0.2, 0.24, '#5b6f94', k * 1.5, 0, -0.08, 0.04); const sg = sheet(1.42, 0.72, word2('ต้อง', 'สุดยอดอีก', PR)); sg.position.set(0.68, 0, 0.085); bar.add(sg);
      /* questionnaire bars */
      const chart = new T.Group(); Q.add(chart); box(chart, 2.5, 0.5, 0.8, '#5e9c98', 0.98, 0.25, 0.2, 0.06); box(chart, 2.6, 0.07, 0.9, '#fff6ea', 0.98, 0.53, 0.2, 0.03); const cols = [0.42, 1.54].map((x, i) => box(chart, 0.72, 1, 0.4, i ? '#4f86b8' : PR, x, 0.56, 0.2, 0.05));
      /* one note, many children */
      const one = new T.Group(); Q.add(one); cyl(one, 0.62, 0.68, 0.5, '#e8875c', 0, 0.25, -0.55); box(one, 0.6, 0.1, 0.22, '#a86f43', 0, 0.55, -0.55, 0.03); const big = sheet(1.5, 0.95, word2('สวย', 'สุดยอด!', PR)); big.position.set(0, 1.07, -0.55); one.add(big); const pc = ['#e8505b', '#3f7fd0', '#f2b632', '#5fae7b', '#8d7bb5', '#e8875c'], hc = ['#2b2629', '#6d4430', '#8a5a3c'], pg = []; for (let i = 0; i < 18; i++) { const g = new T.Group(); g.position.set(((i % 9) - 4) * 0.47, 0, 1.35 - Math.floor(i / 9) * 0.75); one.add(g); cyl(g, 0.1, 0.17, 0.36, pc[(i * 5) % 6], 0, 0.18, 0); ball(g, 0.17, '#f6c6a4', 0, 0.5, 0); ball(g, 0.18, hc[(i * 2) % 3], 0, 0.545, -0.035, 1, 0.9, 1); for (const k of [-1, 1]) ball(g, 0.02, '#2a1c1c', k * 0.06, 0.49, 0.16); pg.push(g); }

      /* cast */
      const mom = FAM.make('mom'), dad = FAM.make('dad'), kid = FAM.make('mama'); for (const o of [mom, dad, kid]) { o.rotation.order = 'YXZ'; scene.add(o); }
      const art = sheet(0.66, 0.46, kidArt), note = sheet(0.6, 0.44, word2('สวย', 'สุดยอด!', PR, 0.74)); kid.userData.up.add(art, note);
      const pencil = new T.Group(); cyl(pencil, 0.02, 0.02, 0.24, '#3f7fd0', 0, 0.02, 0); const tip = cyl(pencil, 0.02, 0.003, 0.05, '#e9c08d', 0, -0.125, 0); kid.userData.up.add(pencil);
      return { key, mom, dad, kid, art, note, pencil, draw, notes, card, pick, eA, eB, pod, jump, bar, chart, cols, one, pg, TOP };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), M = s.mom, D = s.dad, K = s.kid, t0 = at(b), home = b === 'cover' || b === 's1' || b === 's10', S = home ? X.home : X.lab;
      for (const o of [M, D, K, s.art, s.note, s.pencil, s.draw, s.notes, s.pick, s.jump, s.chart, s.one]) o.visible = false;
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); };
      const holdArt = (y) => { s.art.visible = true; s.art.position.set(0, y || 0.2, 0.45); s.art.rotation.set(-0.1, 0, 0); return { 1: [0.33, (y || 0.2) - 0.02, 0.43], '-1': [0.33, (y || 0.2) - 0.02, 0.43] }; };
      if (home) {
        const q = b === 's10', wow = b === 's1' ? ease(t0 + 0.1, t0 + 0.5, t) * (1 - ease(S1 - 0.3, S1 + 0.1, t)) : q ? ease(Q10[0] - 0.2, Q10[0] + 0.2, t) * (1 - ease(Q10[1] - 0.3, Q10[1] + 0.1, t)) : 0;
        put(K, -0.6, 0, 0.45, 0.1); K.userData.setExpr('normal'); K.userData.tick(t, null, { head: [mix(-0.06, 0.02, q ? ease(Q10[1] - 0.2, Q10[1] + 0.3, t) : 0), q ? mix(0.3, 0, ease(Q10[1] - 0.2, Q10[1] + 0.3, t)) : 0.28, 0], arm: holdArt() });
        put(M, 1.2, 0, -0.1, -0.35); M.userData.setExpr('normal'); M.userData.tick(t, null, { talk: wow > 0.6, head: [0.16, -0.25, 0.02], arm: { '-1': [mix(0.24, 0.3, wow), mix(0.3, 0.42, wow), 0.38, 0.6, -1, 0], 1: [mix(0.24, 0.3, wow), mix(0.24, 0.42, wow), 0.38, 0.6, -1, 0] } });
      } else if (b === 's2') {
        s.draw.visible = true; const look = Math.max(ease(TM('s2', 0, 0.35), TM('s2', 0, 0.35) + 0.4, t) - ease(P('s2', 0.6), P('s2', 0.6) + 0.4, t), 0), w = 1 - look;
        put(K, S - 0.75, 0.2, -0.08, 0.05); K.userData.setExpr('normal'); const hx = -0.1 + 0.05 * Math.sin(t * 6) * w, hz = 0.42 + 0.025 * Math.sin(t * 9) * w, hy = 0.255;
        K.userData.tick(t, null, { reach: 1.7, head: [mix(0.02, 0.26, w), mix(0.5, 0.04, w), 0], arm: { '-1': [-hx, hy, hz, 1, -0.2, 0], 1: [0.32, 0.21, 0.36] } }); s.pencil.visible = true; s.pencil.position.set(hx + 0.03, hy + 0.02, hz + 0.09); s.pencil.rotation.set(0.12, 0, -0.18);
      } else if (b === 's3') {
        s.notes.visible = true; s.card.forEach((g, i) => { const k = U.clamp((t - N3[i] + 0.25) / 0.4), n = g.userData.n; n.visible = k > 0; const z = Math.max(0.01, U.easeBack(k)); n.scale.setScalar(z); n.position.y = 0.68 + 0.41 * z; });
      } else if (b === 's4' || b === 's5' || b === 's6') {
        s.pick.visible = true; const p4 = b === 's4', ch = b === 's5' ? ease(C5 - 0.1, C5 + 0.4, t) : b === 's6' ? ease(C6 - 0.1, C6 + 0.4, t) : 0, d = b === 's5' ? -1 : 1; s.pod.visible = !p4;
        s.eA.position.x = p4 ? -0.98 : -EX; s.eB.position.x = p4 ? 1.1 : EX; [s.eA, s.eB].forEach((e, i) => { const me = (i ? 1 : -1) === d; let z = 1; if (p4) { z = 1 + 0.07 * Math.sin(U.clamp((t - E4[i]) / 0.6) * PI); } else z = me ? 1 + 0.07 * ch : 1 - 0.1 * ch; e.userData.b.scale.setScalar(z); });
        if (!p4) { const G = b === 's5' ? G5 : G6, sure = b === 's6'; put(K, S + d * 0.16 * ch, 0.3, 0.45, 0); K.userData.setExpr('normal'); const nk = U.clamp((t - G + 0.2) / 0.35), hasN = nk > 0, hk = ease(G - 0.7, G - 0.22, t); s.note.visible = hasN; s.note.scale.setScalar(Math.max(0.01, U.easeBack(nk))); s.note.position.set(0, 0.17, 0.45); s.note.rotation.set(-0.1, 0, 0);
          const hold = [0.3, 0.15, 0.43], rest = sure ? [0.42, 0.12, 0.1] : [0.24, 0.16, 0.34], ptr = [0.55, 0.42, 0.2], arm = {}; for (const k of [-1, 1]) { const base = rest.map((v, i) => mix(v, hold[i], hk)); arm[k] = k === d ? base.map((v, i) => mix(v, ptr[i], ch)) : base; }
          const sway = ch < 0.5 && t > G + 0.4 ? 0.3 * Math.sin((t - G - 0.4) * 2.6) : 0; K.userData.tick(t, null, { head: [mix(sure ? -0.05 : 0.08, -0.06, ch), mix(sway, d * 0.42, ch), 0], arm }); }
      } else if (b === 's7') {
        s.jump.visible = true; const r = ease(R7 - 0.1, F7 + 0.5, t); s.bar.position.y = mix(0.95, 2.45, r); put(K, S - 0.72, 0, 0.75, 0.12); K.userData.setExpr('normal'); K.userData.tick(t, null, { head: [mix(0.02, -0.34, ease(R7 + 0.3, F7 + 0.5, t)), 0.3, 0.05], arm: { 1: [0.38, 0.1, 0.1], '-1': [0.38, 0.1, 0.1] } }); s.jump.position.z = -0.35;
      } else if (b === 's8') {
        s.chart.visible = true; s.cols.forEach((o, i) => { const h = BARH[i] * ease(Q8[i + 1] - 0.1, Q8[i + 1] + 0.7, t); o.visible = h > 0.01; o.scale.y = Math.max(0.01, h); o.position.y = 0.55 + h / 2; });
        put(D, S - 1.32, 0, 0, 0.3); D.userData.setExpr('normal'); D.userData.tick(t, null, { talk: t > t0 + 0.3 && t < t0 + 2, head: [0.06, 0.25, 0.03], arm: { 1: [0.42, 0.42, 0.3, 0.6, -1, 0], '-1': [0.44, 0.12, 0.12] } });
      } else if (b === 's9') { s.one.visible = true; s.pg.forEach((g, i) => { const k = ease(t0 + 0.1 + i * 0.05, t0 + 0.3 + i * 0.05, t); g.visible = k > 0.01; g.scale.setScalar(Math.max(0.01, k)); g.rotation.z = 0.05 * Math.sin(t * 2.2 + i); }); }
      s.key.position.set(S - 3.6, 6.2, 6); s.key.target.position.set(S, 0.6, 0); s.key.intensity = 0.93; VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#b9a9d6', '#c98f66'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const bubble = (str, o, yy, t0, t1, dx, col) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.25); if (a <= 0) return; let [x, y] = Array.isArray(o) ? o : wp(o, yy); const tx0 = x; y -= 74; x += dx || 0; g.save(); g.globalAlpha = a; g.font = '600 50px Kanit,sans-serif'; const w = g.measureText(str).width + 64, h = 94; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
        g.shadowColor = 'rgba(70,20,10,.28)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col || '#3b2020'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const pill = (str, x, y, a, o) => { if (a <= 0) return; o = o || {}; g.save(); g.globalAlpha = U.clamp(a); g.font = '600 ' + (o.fs || 46) + 'px Kanit,sans-serif'; const w = g.measureText(str).width + 52, h = (o.fs || 46) * 1.75; g.shadowColor = 'rgba(40,20,10,.25)'; g.shadowBlur = 12; g.shadowOffsetY = 4; g.fillStyle = o.bg || '#fffaf2'; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = o.fg || '#3b2a20'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const fd = (t0, t1) => U.clamp((t - t0) / 0.25) * U.clamp((t1 - t) / 0.2);
      const tick = (x, y, t1) => { const k = U.easeBack(U.clamp((t - t1) / 0.35)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = '#2f9e6e'; g.beginPath(); g.arc(0, 0, 42, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 11; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(-19, 1); g.lineTo(-5, 16); g.lineTo(20, -14); g.stroke(); g.restore(); };
      if (b === 's1') bubble('สวยสุดยอดเลย!', S.mom.userData.head, 1.2, at('s1') + 0.15, S1 - 0.15, 0);
      if (b === 's3') ['ชมธรรมดา', 'ชมแรง', 'ไม่มีคำชม'].forEach((w, i) => { const [x, y] = wq(X.lab + (i - 1) * 1.36, 0.33, 1.0); pill(w, x, y, fd(N3[i], end('s3')), { fs: 40 }); });
      if (b === 's4') { const [l, y] = wq(X.lab - 0.98, 1.12, -0.2), [r] = wq(X.lab + 1.1, 1.12, -0.2); pill('รูปง่าย', l, y, fd(E4[0], end('s4')), { fs: 48 }); pill('รูปยาก', r, y, fd(E4[1], end('s4')), { fs: 48, bg: '#ffe08a' }); }
      if (b === 's5' || b === 's6') { const c = b === 's5' ? C5 : C6, d = b === 's5' ? -1 : 1, [l, y] = wq(X.lab - EX, 1.13, -0.2), [r] = wq(X.lab + EX, 1.13, -0.2); pill('ง่าย', l, y, 1, { fs: 44 }); pill('ยาก', r, y, 1, { fs: 44, bg: '#ffe08a' }); const [x, yy] = wq(X.lab + d * (EX - 0.44), 2.42, -0.2); tick(x, yy, c + 0.2); }
      if (b === 's8') { bubble('สุดยอดไปเลย!', S.dad.userData.head, 0.95, at('s8') + 0.2, Q8[0] - 0.1, 40); ['เด็กไม่มั่นใจ', 'เด็กมั่นใจ'].forEach((w, i) => { const [x, y] = wq(X.lab + [0.42, 1.54][i], 0.27, 0.62); pill(w, x, y, fd(Q8[i + 1] - 0.1, end('s8')), { fs: 36 }); const h = S.cols[i].scale.y, [a, c] = wq(X.lab + [0.42, 1.54][i], 0.55 + h, 0.2), k = fd(Q8[i + 1], end('s8')); if (k > 0) { g.save(); g.globalAlpha = k; g.font = '800 72px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineWidth = 12; g.lineJoin = 'round'; g.strokeStyle = '#fffaf2'; g.fillStyle = i ? '#2f5f8c' : '#a8325a'; const n = Math.round([33, 18][i] * U.clamp((t - Q8[i + 1] + 0.1) / 0.8)) + '%'; g.strokeText(n, a, c - 24); g.fillText(n, a, c - 24); g.restore(); } }); }
      if (b === 's10') { pill('กำลังใจ', 300, 690, fd(Q10[1], end('s10')), { fs: 52 }); pill('มาตรฐานที่ต้องทำให้ได้', 690, 690, fd(Q10[2], end('s10')), { fs: 42, bg: '#ffe08a' }); }
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.1, y: 320, instant: true, lines: [[66, ['ลูกเอารูปมาอวด ชมว่า', '#fff']], [84, ['“สวย”', '#8ff0b8'], [' หรือ ', '#fff'], ['“สวยสุดยอด!”', '#ffe08a']]] },
      { t0: at('s1') + 0.1, t1: S1 - 0.15, y: 330, lines: [[70, ['ชมแรงๆ', '#ffe08a'], [' ลูกจะได้มั่นใจ', '#fff']]] },
      { t0: S1, t1: end('s1') - 0.1, y: 330, lines: [[62, ['แต่งานวิจัยนี้', '#fff']], [80, ['ชวนให้คิดอีกที', '#ffe08a']]] },
      { t0: at('s2') + 0.1, t1: end('s2') - 0.1, y: 310, lines: [[84, ['เด็ก 240 คน', '#ffe08a']], [60, ['อายุ 8-12 ขวบ วาดตามภาพดอกไม้', '#fff']], [38, ['Brummelman และคณะ 2014', '#fff']]] },
      { t0: at('s3') + 0.1, t1: end('s3') - 0.1, y: 310, lines: [[72, ['ได้โน้ตไม่เหมือนกัน', '#fff']], [38, ['Brummelman และคณะ 2014', '#fff']]] },
      { t0: at('s4') + 0.1, t1: E4[1] - 0.1, y: 310, lines: [[76, ['แล้วให้เลือกรูปต่อไป', '#fff']]] },
      { t0: E4[1], t1: end('s4') - 0.1, y: 310, lines: [[62, ['รูปยาก อาจพลาดเยอะ', '#fff']], [70, ['แต่ได้เรียนรู้เยอะ', '#ffe08a']], [38, ['ภาพประกอบ ไม่ใช่รูปจริงในงานวิจัย', '#fff']]] },
      { t0: at('s5') + 0.1, t1: C5 - 0.1, y: 310, lines: [[72, ['เด็กที่ไม่ค่อยมั่นใจ', '#ffe08a']], [60, [(t) => (t > G5 ? 'ได้คำว่า “สวยสุดยอด”' : ' '), '#fff']]] },
      { t0: C5, t1: end('s5') - 0.1, y: 310, lines: [[72, ['เลือกรูปง่ายบ่อยกว่า', '#ffe08a']], [58, ['ตอนได้คำว่า “สวย” เฉยๆ', '#fff']], [38, ['Brummelman และคณะ 2014', '#fff']]] },
      { t0: at('s6') + 0.1, t1: C6 - 0.1, y: 310, lines: [[72, ['เด็กที่มั่นใจอยู่แล้ว', '#8ff0b8']], [60, ['กลับกัน', '#fff']]] },
      { t0: C6, t1: end('s6') - 0.1, y: 310, lines: [[60, ['ชมแรง', '#fff']], [76, ['ยิ่งเลือกรูปยาก', '#8ff0b8']], [38, ['Brummelman และคณะ 2014', '#fff']]] },
      { t0: at('s7') + 0.1, t1: F7 - 0.1, y: 310, lines: [[58, ['นักวิจัยคาดว่า', '#fff']], [74, ['คำชมกลายเป็นมาตรฐาน', '#ffe08a']]] },
      { t0: F7, t1: end('s7') - 0.1, y: 310, lines: [[58, ['เด็กบางคนกลัวว่า', '#fff']], [74, ['ครั้งหน้าจะทำไม่ถึง', '#ffe08a']]] },
      { t0: at('s8') + 0.1, t1: Q8[0] - 0.1, y: 320, lines: [[72, ['เราชมแรงกับเด็กคนไหน?', '#fff']]] },
      { t0: Q8[0], t1: end('s8') - 0.1, y: 300, lines: [[62, ['ผู้ใหญ่ 712 คน', '#fff']], [66, ['ชมแรงกับเด็กคนไหนบ่อยกว่า', '#ffe08a']], [38, ['ตอบแบบสอบถาม · Brummelman และคณะ 2014', '#fff']]] },
      { t0: at('s9') + 0.1, t1: end('s9') - 0.1, y: 320, lines: [[72, ['โน้ตแผ่นเดียว เด็กประเทศเดียว', '#ffe08a']], [60, [(t) => (t > V9 - 0.1 ? 'ยังตัดสินทุกบ้านไม่ได้' : ' '), '#fff']]] },
      { t0: at('s10') + 0.1, t1: Q10[1] - 0.1, y: 320, lines: [[62, ['เวลาเราบอกว่า', '#fff']], [80, ['“สุดยอดเลยลูก”', '#ffe08a']]] },
      { t0: Q10[1], t1: end('s10'), y: 320, lines: [[80, ['ลูกเราได้ยินเป็น', '#fff']], [80, ['แบบไหน?', '#ffe08a']]] },
    ],
    trans: ['s2', 's10'].map((id) => ({ t: at(id) - 0.3, dur: 0.6, type: 'iris', color: '#8d7bb5' })),
    audio: [[at('s1') + 0.15, 'softpop'], [at('s2') + 0.4, 'paper']].concat(N3.map((q) => [q - 0.1, 'paper']), E4.map((q) => [q, 'softpop']), [[G5 - 0.1, 'paper'], [C5 + 0.2, 'softpop'], [G6 - 0.1, 'paper'], [C6 + 0.2, 'softpop'], [R7, 'rise'], [Q8[1], 'softpop'], [Q8[2], 'softpop'], [Q10[1], 'softpop'], [Q10[2], 'softpop']]),
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, DUR - 1.4, Object.assign({}, CK.MUSIC.CUTE, { bpm: 92, mv: 0.03, bv: 0.04, shk: 0.01 }))],
  });
})();
