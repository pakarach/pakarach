/* พ่อแม่หัวจะปวด — ช่วยลูก หรือทำแทนลูก เส้นอยู่ตรงไหน? (ask, format เส้นอยู่ตรงไหน, voice Laomedeia, kit-family; 2 Jan 2027)
   Sources: Leonard, Martinez, Dashineau, Park & Mackey 2021, "Children persist less when adults take over", Child Development 92(4): 1325-1336. Study 2: 90 children aged 4-5 at a US children's museum, 30 per group, two hard block puzzles;
     adult said "this is hard, why don't I just do it for you" and placed the blocks / adult only hinted, instructed and asked questions, never placed a block / no puzzle first. Then a box glued shut: median seconds trying 32.5 / 80.5 / 63.5. Hinting vs no puzzle first was not significantly different (p = .40).
     Shachnai, Asaba, Hu & Leonard 2025, "Pointing out learning opportunities reduces overparenting", Child Development 96(2): 679-690. Study 2: 60 parent-child pairs, hockey chest and shin guards, 19 possible actions; parents who read that dressing teaches problem-solving and self-confidence did 4.4 of them for the child, parents who read about engaging with museum exhibits 8.6.
   The boat puzzle, the four levels of help and the school-bag morning are our own examples.
   Build: node build.js chuai-rue-tham-thaen.js chuai-rue-tham-thaen.html --kit clay,family --title "ช่วยลูก หรือทำแทนลูก เส้นอยู่ตรงไหน?" --data reel=docs/family/safe.json --data vo=vo-chuai-rue-tham-thaen.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 3.6], ['s1', 6], ['s2', 10], ['s3', 11], ['s4', 11], ['s5', 12], ['s6', 10], ['s7', 9], ['end', 1.6]];
  if (DATA.vo) { const add = { s1: 0.5, s2: 0.9, s3: 0.3, s4: 1.0, s5: 0.3, s6: 1.2, s7: 2.2 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.6 + (add[id] || 0); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const P = (id, f) => at(id) + B.dur(id) * f, TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const X = { home: 0, lab: 40, box: 80, am: 120, gear: 160 };
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's7';
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const m = (id, n) => Array.from({ length: n }, (_, i) => TM(id, i, (i + 1) / (n + 1)));
  const M1 = m('s1', 3), M2 = m('s2', 6), M3 = m('s3', 7), M4 = m('s4', 5), M5 = m('s5', 7), M6 = m('s6', 5), M7 = m('s7', 4);
  const CUT3 = M3[4] - 0.12, CUT5 = M5[3] - 0.12;
  const SH = {
    cover: [FW(0, 0.2, 4.80, 2.02, 0.2), FW(0, 0.2, 4.70, 2.00, 0.2)],
    s1: [FW(0, 0.2, 4.85, 2.00, 0.2), FW(0, 0.3, 4.60, 1.92, 0.25)],
    s2: [FW(0, 0.3, 4.60, 1.94, 0.24), FW(0, 0.3, 4.75, 1.98, 0.24)],
    s3: [FW(X.lab, 0.2, 4.85, 2.02, 0.2), FW(X.lab, 0.3, 4.65, 1.96, 0.24)],
    s4: [FW(X.box, 0.2, 4.95, 2.14, 0.16), FW(X.box, 0.2, 4.85, 2.11, 0.16)],
    s5: [FW(X.am, 0.2, 4.95, 2.10, 0.14), FW(X.am, 0.2, 4.80, 2.06, 0.14)],
    s6: [FW(X.gear, 0.2, 5.25, 2.66, 0.08), FW(X.gear, 0.2, 5.15, 2.64, 0.08)],
    s7: [FW(0, 0.3, 4.60, 1.92, 0.24), FW(0, 0.2, 4.85, 2.04, 0.2)],
  };
  const CAM = []; for (const id of ORDER) { CAM.push(Object.assign({ t: at(id) }, SH[id][0])); if (id === 's5') CAM.push(Object.assign({ t: CUT5 - 0.001 }, SH.s5[1]), Object.assign({ t: CUT5 }, FW(X.box, 0.2, 4.75, 1.80, 0.16)), Object.assign({ t: end(id) - 0.001 }, FW(X.box, 0.2, 4.55, 1.74, 0.16))); else CAM.push(Object.assign({ t: end(id) - 0.001 }, SH[id][1])); }
  let CAMR = null; const wp = (o, y) => { const v = V3(0, y || 0, 0); o.localToWorld(v); v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; }, wq = (x, y, z) => { const v = V3(x, y, z).project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; };

  const au = () => VE.audio;
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.05 }));
  VE.registerSfx('clack', (t) => { au().tone(t, 340, 0.07, { f2: 190, vol: 0.08 }); au().noise(t, 0.03, { type: 'highpass', f: 1800, vol: 0.035 }); });
  VE.registerSfx('rattle', (t, o) => { for (let i = 0; i < ((o && o.n) || 4); i++) { au().tone(t + i * 0.21, 190 + (i % 2) * 40, 0.05, { f2: 130, vol: 0.05 }); au().noise(t + i * 0.21, 0.025, { type: 'highpass', f: 1500, vol: 0.02 }); } });
  VE.registerSfx('thud2', (t) => { au().tone(t, 170, 0.1, { f2: 100, vol: 0.07 }); au().noise(t, 0.04, { type: 'highpass', f: 1200, vol: 0.02 }); });

  /* puzzle tiles: local frame u right, v up the slope, w out. [colour, ground, quarter turns]; turns 0 = right angle at the lower left, then counter-clockwise; ground null = one colour */
  const SKY = '#a9d8ef', RED = '#e8505b', YEL = '#f2b632', NAVY = '#35639c', CRM = '#fff1d8';
  const BOAT = [[SKY], [RED, SKY, 1], [SKY], [RED, SKY, 1], [RED], [YEL, SKY, 0], [NAVY, SKY, 2], [NAVY], [NAVY, SKY, 3]];
  const DIAM = [[RED, CRM, 1], [RED, CRM, 0], [RED, CRM, 2], [RED, CRM, 3]];
  const C3 = 0.31, C2 = 0.42, cell3 = (i) => [(i % 3 - 1) * C3, (1 - Math.floor(i / 3)) * C3, 0.07], cell2 = (i) => [(i % 2 - 0.5) * C2, (0.5 - Math.floor(i / 2)) * C2, 0.07];
  const TILT = -50 * PI / 180, QB = new T.Quaternion().setFromEuler(new T.Euler(TILT, 0, 0)), QF = new T.Quaternion().setFromEuler(new T.Euler(-PI / 2, 0, 0));
  /* lab: four blocks go from the pile to the board, one by one */
  const ST1 = M3[2] + 0.1, DT1 = (CUT3 - 0.25 - ST1) / 4, ST2 = CUT3 + 0.45, DT2 = (end('s3') - 0.35 - ST2) / 4;
  /* box: seconds of trying, both bars run on one clock */
  const RATE = 32.5 / 1.15, TR = M4[2], SA = 32.5, SB = 80.5, secs = (t) => Math.max(0, t - TR) * RATE, TA = TR + SA / RATE, TB = TR + SB / RATE;
  const go = (a, b, t0, t1, t, h) => { const k = ease(t0, t1, t); return [mix(a[0], b[0], k), mix(a[1], b[1], k) + h * Math.sin(k * PI), mix(a[2], b[2], k)]; };
  const BT = [M5[1] - 0.1, M5[1] + 0.85], LB = [M5[1] + 1.15, M5[1] + 2.1];

  VE.run({
    DUR, file: 'chuai-rue-tham-thaen', title: 'ช่วยลูก หรือทำแทนลูก เส้นอยู่ตรงไหน?', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'ชวนคิด', icon: 'heart', color: '#ff8fab', bg: ['#f7ead2', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(50,34,24,.3)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene); scene.add(key.target);
      const M = (c) => (typeof c === 'string' ? FAM.mat(c, 0.75) : c);
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 48), M(c)); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, M(c), a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const room = (x, wall, floor, wain) => { const g = new T.Group(); g.position.x = x; scene.add(g); const w = new T.Mesh(new T.PlaneGeometry(16, 10), FAM.mat(wall, 0.95)); w.position.set(0, 5, -1.7); w.receiveShadow = true; g.add(w); if (wain) { box(g, 16, 1.0, 0.06, wain, 0, 0.5, -1.67, 0.02); box(g, 16, 0.09, 0.1, '#fff6ea', 0, 1.02, -1.64, 0.03); } box(g, 16, 0.14, 0.1, '#fff6ea', 0, 0.07, -1.62, 0.02); const f = new T.Mesh(new T.PlaneGeometry(16, 18), FAM.mat(floor, 0.88)); f.rotation.x = -PI / 2; f.position.set(0, 0, 7.2); f.receiveShadow = true; g.add(f); return g; };
      const table = (p, w, d, h, z, top, leg) => { box(p, w, 0.09, d, top, 0, h - 0.045, z, 0.035); for (const a of [-1, 1]) for (const b of [-1, 1]) box(p, 0.11, h - 0.09, 0.11, leg, a * (w / 2 - 0.12), (h - 0.09) / 2, z + b * (d / 2 - 0.12), 0.02); };
      const tri = (sz, c, turn) => { const h = sz / 2, q = new T.Shape(); q.moveTo(-h, -h); q.lineTo(h, -h); q.lineTo(-h, h); q.lineTo(-h, -h); const o = FAM.mesh(new T.ExtrudeGeometry(q, { depth: 0.012, bevelEnabled: false }), FAM.mat(c, 0.7)); o.rotation.z = turn * PI / 2; return o; };
      const tile = (par, d, sz) => { const g = new T.Group(); par.add(g); const base = FAM.box(sz, sz, 0.07, d[1] || d[0], 0.02); g.add(base); if (d[1]) { const o = tri(sz * 0.96, d[0], d[2]); o.position.z = 0.0295; g.add(o); } return g; };
      const board = (par, n, c) => { const g = new T.Group(); g.position.set(0, 0.83, 0.8); g.scale.setScalar(1.25); g.rotation.x = TILT; par.add(g); box(g, 1.08, 1.08, 0.07, c, 0, 0, 0, 0.03); const C = n === 3 ? C3 : C2, f = n === 3 ? cell3 : cell2; for (let i = 0; i < n * n; i++) { const q = f(i); box(g, C - 0.02, C - 0.02, 0.02, '#f6e6cb', q[0], q[1], 0.03, 0.008); } for (const k of [-1, 1]) box(par, 0.09, 0.5, 0.09, '#8a5a3c', k * 0.36, 0.66, 0.42, 0.02); box(par, 1.1, 0.07, 0.1, '#8a5a3c', 0, 0.455, 1.26, 0.02); return g; };
      const card = (par, D, n, x, z) => { const g = new T.Group(); g.position.set(x, 0.66, z); g.rotation.x = -0.72; par.add(g); box(g, 0.66, 0.62, 0.04, '#fffaf2', 0, 0, 0, 0.02); const tx = FAM.tex(240, 240, (c) => { const s = 240 / n; D.forEach((d, i) => { const x0 = (i % n) * s, y0 = Math.floor(i / n) * s; c.fillStyle = d[1] || d[0]; c.fillRect(x0, y0, s + 1, s + 1); if (d[1]) { const p = [[0, s], [s, s], [s, 0], [0, 0]], a = p[d[2]], b = p[(d[2] + 1) % 4], e = p[(d[2] + 3) % 4]; c.fillStyle = d[0]; c.beginPath(); c.moveTo(x0 + a[0], y0 + a[1]); c.lineTo(x0 + b[0], y0 + b[1]); c.lineTo(x0 + e[0], y0 + e[1]); c.fill(); } }); }); const p = new T.Mesh(new T.PlaneGeometry(0.52, 0.52), FAM.mat('#ffffff', 0.8, { map: tx })); p.position.z = 0.0215; g.add(p); box(par, 0.5, 0.07, 0.1, '#8a5a3c', x, 0.455, z + 0.24, 0.02); box(par, 0.08, 0.3, 0.08, '#8a5a3c', x, 0.56, z - 0.14, 0.02); return g; };

      /* home */
      const G = room(X.home, '#f0cb8e', '#a9765a', '#7fae9f');
      const win = new T.Group(); win.position.set(0, 2.75, -1.66); G.add(win); win.add(new T.Mesh(new T.PlaneGeometry(1.5, 1.1), new T.MeshBasicMaterial({ color: FAM.col('#cdeaf7') }))); for (const [w, h, x, y] of [[1.7, 0.12, 0, 0.58], [1.8, 0.14, 0, -0.58], [0.12, 1.2, -0.8, 0], [0.12, 1.2, 0.8, 0], [0.06, 1.1, 0, 0]]) box(win, w, h, 0.1, '#fff6ea', x, y, 0.05, 0.02);
      cyl(G, 0.2, 0.15, 0.34, '#e07a5f', -2.35, 1.22, -1.45); ball(G, 0.3, '#5f9c6e', -2.35, 1.6, -1.45, 1, 1.1, 0.8); box(G, 0.9, 0.08, 0.34, '#8a5a3c', -2.35, 1.02, -1.47, 0.02);
      box(G, 1.0, 0.08, 0.34, '#8a5a3c', 2.35, 1.62, -1.5, 0.02); [['#35639c', 0.42], ['#f2b632', 0.34], ['#e8505b', 0.46], ['#fff6ea', 0.38]].forEach(([c, h], i) => box(G, 0.14, h, 0.24, c, 2.08 + i * 0.17, 1.66 + h / 2, -1.5, 0.02));
      cyl(G, 1.9, 1.9, 0.03, '#5f8fb8', 0, 0.016, 0.7); table(G, 2.9, 1.25, 0.42, 0.78, '#e9b77f', '#b67f4e'); box(G, 0.7, 0.36, 0.62, '#e07a5f', 1.0, 0.18, -0.2, 0.04);
      const bd = board(G, 3, '#3f7a76'), TL = BOAT.map((d, i) => { const o = tile(bd, d, 0.285), q = cell3(i); o.position.set(q[0], q[1], q[2]); return o; }); card(G, BOAT, 3, -1.06, 1.1);
      const glow = new T.Mesh(new T.PlaneGeometry(0.345, 0.345), new T.MeshBasicMaterial({ color: FAM.col('#ffe14d'), transparent: true, depthWrite: false })); { const q = cell3(1); glow.position.set(q[0], q[1], 0.046); } bd.add(glow);

      /* lab, the same table for both groups */
      const L = room(X.lab, '#bcd6c6', '#8b7f98', '#9fc2af'); table(L, 2.9, 1.25, 0.42, 0.78, '#f0dcc0', '#c99c6c'); box(L, 0.7, 0.36, 0.62, '#5f7f9a', 1.0, 0.18, -0.2, 0.04); const bl = board(L, 2, '#5b6f9a'), LT = DIAM.map((d) => tile(L, d, 0.4 * 1.25)); box(L, 1.2, 0.9, 0.05, '#fff6ea', 0, 2.55, -1.66, 0.03); box(L, 1.06, 0.76, 0.05, '#8fb7d6', 0, 2.55, -1.64, 0.02);

      /* the box that does not open */
      const W = room(X.box, '#c6c9e8', '#9a7a63', '#aeb2da'); table(W, 4.2, 1.0, 0.5, 0.85, '#f0dcc0', '#c08d63'); for (const k of [-1, 1]) box(W, 0.8, 0.12, 0.6, '#8d7bb5', k * 1.05, 0.06, -0.15, 0.03);
      const BX = [-1, 1].map((k) => { const g = new T.Group(); g.position.set(k * 1.05, 0.5, 0.82); W.add(g); box(g, 0.66, 0.36, 0.46, '#c98850', 0, 0.18, 0, 0.03); box(g, 0.7, 0.1, 0.5, '#a8683f', 0, 0.41, 0, 0.03); box(g, 0.15, 0.2, 0.05, '#f2c14e', 0, 0.35, 0.25, 0.02); ball(g, 0.026, '#3a2c2c', 0, 0.33, 0.276); for (const e of [-1, 1]) box(g, 0.06, 0.34, 0.47, '#a8683f', e * 0.27, 0.18, 0.002, 0.015); return g; });

      /* a late morning */
      const A = room(X.am, '#f0b7a2', '#8a9a8a', '#dd9c86'); table(A, 2.7, 0.95, 0.46, 0.75, '#e9c79a', '#a8744c'); box(A, 0.66, 0.2, 0.62, '#5f8fb8', 1.2, 0.1, -0.1, 0.03);
      const clock = new T.Group(); clock.position.set(0.3, 2.62, -1.6); clock.scale.setScalar(1.15); A.add(clock); const cf = cyl(clock, 0.4, 0.4, 0.07, '#35639c', 0, 0, 0); cf.rotation.x = PI / 2; const c2 = cyl(clock, 0.34, 0.34, 0.08, '#fffaf2', 0, 0, 0.005); c2.rotation.x = PI / 2; for (let i = 0; i < 12; i++) { const a = i * PI / 6; ball(clock, i % 3 ? 0.014 : 0.024, '#3a2c2c', 0.28 * Math.sin(a), 0.28 * Math.cos(a), 0.05); } const hand = (l, w, c) => { const g = new T.Group(); box(g, w, l, 0.02, c, 0, l / 2 - 0.02, 0, 0.008); g.position.z = 0.06; clock.add(g); return g; }; const hH = hand(0.17, 0.04, '#3a2c2c'), hM = hand(0.26, 0.028, '#e8505b');
      const bag = new T.Group(); bag.position.set(0.28, 0.46, 0.72); A.add(bag); const wl = '#4f9c97', wd = '#3d817d'; box(bag, 0.72, 0.6, 0.06, wl, 0, 0.3, 0.2, 0.03); box(bag, 0.72, 0.66, 0.06, wd, 0, 0.33, -0.2, 0.03); for (const k of [-1, 1]) box(bag, 0.06, 0.6, 0.44, wl, k * 0.34, 0.3, 0, 0.03); box(bag, 0.7, 0.05, 0.42, wd, 0, 0.03, 0, 0.02); box(bag, 0.5, 0.28, 0.07, wd, 0, 0.2, 0.24, 0.04); ball(bag, 0.035, '#f2c14e', 0, 0.3, 0.285); const hd = FAM.mesh(new T.TorusGeometry(0.11, 0.025, 12, 32, PI), FAM.mat(wd, 0.8)); hd.position.set(0, 0.64, -0.2); bag.add(hd);
      const bottle = new T.Group(); A.add(bottle); cyl(bottle, 0.085, 0.085, 0.3, '#8fc9ee', 0, 0.15, 0); cyl(bottle, 0.055, 0.06, 0.09, '#e8505b', 0, 0.34, 0); const lunch = new T.Group(); A.add(lunch); box(lunch, 0.34, 0.16, 0.26, '#f2b632', 0, 0.08, 0, 0.04); box(lunch, 0.35, 0.05, 0.27, '#fff6ea', 0, 0.17, 0, 0.02);

      /* hockey clothes */
      const H = room(X.gear, '#a3cbe2', '#b98a62', '#86b4d0'); cyl(H, 1.9, 1.9, 0.03, '#e9a08c', 0, 0.016, 0.3); box(H, 1.5, 1.15, 0.05, '#fff6ea', 0, 2.5, -1.66, 0.03); box(H, 1.36, 1.01, 0.05, '#35639c', 0, 2.5, -1.64, 0.02); for (const k of [-1, 1]) { const st = box(H, 0.07, 0.95, 0.04, '#f2c98c', k * 0.02, 2.53, -1.6, 0.015); st.rotation.z = k * 0.55; const bl2 = box(H, 0.3, 0.08, 0.04, '#f2c98c', -k * 0.33 * -1 * -1, 2.12, -1.6, 0.02); bl2.rotation.z = -k * 0.1; }

      /* cast */
      const spec = (o, h) => ({ hair: h, spec: Object.assign({ stripe: null, brow: h }, o) });
      const dad = FAM.make('dad'), mom = FAM.make('mom'), kid = FAM.make('mama'), ad = FAM.make('mom', { patch: false, hair: '#3a2c2c', spec: { top: '#8d7bb5', trim: '#75639d', brow: '#3a2c2c' } });
      const ka = FAM.make('mama', spec({ top: '#f0904a', trim: '#d87630', bottom: '#5b6570', shoe: '#fff1d8' }, '#3a2a26')), kb = FAM.make('mama', spec({ top: '#3f9f8f', trim: '#318375', bottom: '#4b5a78', shoe: '#f2b632' }, '#5b3a28')), kh = FAM.make('mama');
      const cast = [dad, mom, kid, ad, ka, kb, kh]; for (const o of cast) { o.rotation.order = 'YXZ'; scene.add(o); }
      /* chest guard + shin guards on kh */
      const guard = new T.Group(); kh.userData.up.add(guard); box(guard, 0.36, 0.34, 0.08, '#35639c', 0, 0, 0.02, 0.04); for (const k of [-1, 1]) { const o = box(guard, 0.2, 0.3, 0.07, '#35639c', k * 0.235, 0, -0.045, 0.03); o.rotation.y = k * 0.75; } for (const y of [-0.09, 0.0, 0.09]) box(guard, 0.3, 0.045, 0.04, '#fff6ea', 0, y, 0.055, 0.018);
      [0, 1].forEach((i) => { const k = i ? 1 : -1, pv = kh.children[i].children[0]; box(pv, 0.17, 0.17, 0.06, '#35639c', k * 0.145, 0.215, 0.15, 0.03); box(pv, 0.12, 0.04, 0.04, '#fff6ea', k * 0.145, 0.22, 0.175, 0.015); });
      const note = new T.Group(); scene.add(note); box(note, 0.34, 0.24, 0.015, '#fffaf2', 0, 0, 0, 0.007); box(note, 0.34, 0.05, 0.017, '#ffcf3d', 0, 0.095, 0, 0.007);
      return { key, cast, dad, mom, kid, ad, ka, kb, kh, bd, TL, glow, bl, LT, BX, hH, hM, bottle, lunch, guard, note };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t); let S = 0;
      for (const o of s.cast) { o.visible = false; o.userData.setExpr('normal'); } s.note.visible = false;
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); g.updateMatrixWorld(true); };
      /* o 0..1: elbow comes forward so the arm passes over the board, not through it */
      const arm = (g, k, v, o) => { const q = v.clone(); g.userData.up.worldToLocal(q); o = o || 0; const lo = U.clamp((1.08 - v.y) / 0.25); return [k * q.x, q.y, q.z, mix(1, mix(-0.55, -1, lo), o), mix(0.1, mix(0.12, -0.9, lo), o), mix(-0.3, mix(1, 0.1, lo), o), 0.3 * o]; };
      /* curve from a to b through v, k 0..1 */
      const via = (a, v, b, k) => { const c = v.clone().multiplyScalar(2).addScaledVector(a, -0.5).addScaledVector(b, -0.5); return a.clone().multiplyScalar((1 - k) * (1 - k)).addScaledVector(c, 2 * k * (1 - k)).addScaledVector(b, k * k); };
      if (b === 'cover' || b === 's1' || b === 's2' || b === 's7') {
        s.bd.updateMatrixWorld(true); const q = cell3(1), W = (dx, dy, dw) => s.bd.localToWorld(V3(q[0] + dx, q[1] + dy, q[2] + dw));
        /* the last tile: turns away from the right one; child tries, dad finishes only in the fourth level */
        const TD = M2[5] + 0.05; let turn = 2, lift = 0, kh = 0, dh = 0, hov = 0.14, ptc = 0, hint = 0, chin = 0;
        if (b === 'cover') { dh = 0.9; hov = 0.2 + 0.02 * Math.sin(t * 3); }
        else if (b === 's1') { const a = at('s1'); turn = 3 - ease(a + 0.45, a + 0.8, t) ; lift = 0.05 * Math.sin(PI * U.clamp((t - a - 0.45) / 0.35)); kh = 1 - ease(a + 1.5, a + 2.1, t); chin = ease(a + 2.0, a + 2.5, t); dh = ease(M1[2] - 0.15, M1[2] + 0.45, t); hov = mix(0.3, 0.16, dh); }
        else if (b === 's2') { ptc = ease(M2[1] - 0.15, M2[1] + 0.3, t) * (1 - ease(M2[3] - 0.5, M2[3] - 0.1, t)); hint = ease(M2[3] - 0.1, M2[3] + 0.3, t) * (1 - ease(M2[5] - 0.45, M2[5] - 0.1, t)); kh = ease(M2[4] - 0.1, M2[4] + 0.3, t) * (1 - ease(M2[5] - 0.45, M2[5] - 0.05, t)); chin = 1 - ease(M2[4] - 0.3, M2[4], t); turn = 2 - 0.35 * Math.sin(PI * U.clamp((t - M2[4] - 0.35) / 0.7));
          dh = ease(TD - 0.3, TD + 0.1, t) * (1 - ease(TD + 1.1, TD + 1.5, t)); const u = ease(TD + 0.15, TD + 0.8, t); turn -= 2 * u; lift = 0.16 * Math.sin(PI * u); hov = 0.1; if (t < M2[0]) dh = Math.max(dh, 1 - ease(at('s2') + 0.2, at('s2') + 1.0, t)); }
        else { dh = 0.92; hov = 0.2 + 0.015 * Math.sin(t * 2.5); chin = 1; }
        s.TL[1].position.set(q[0], q[1], q[2] + lift); s.TL[1].rotation.z = -turn * PI / 2;
        const done = b === 's2' && t > TD + 0.8; s.glow.visible = !done && b !== 'cover' || b === 'cover'; s.glow.material.opacity = done ? 0 : 0.55 + 0.35 * Math.sin(t * 5);
        put(s.dad, -1.08, 0, -0.16, 0.12); const rest = V3(-0.8, 0.52, 0.42), cardP = V3(-0.98, 1.06, 0.92); let h = rest.clone().lerp(cardP, ptc); const VD = V3(-0.86, 1.1, 0.86); h = via(h, VD, V3(-0.42, 1.2 + 0.06 * Math.sin(t * 6), 0.76 + 0.06 * Math.cos(t * 6)), hint); h = via(h, VD, W(-0.1, 0.02, hov + lift), dh);
        const ask = b === 's2' && ((t > M2[2] && t < M2[2] + 1.0) || (t > M2[4] && t < M2[4] + 0.8));
        s.dad.userData.tick(t + 0.4, null, { reach: 3, talk: ask, head: [0.16, 0.22 - 0.1 * ptc + 0.18 * (ask ? 1 : 0), 0.03], arm: { 1: arm(s.dad, 1, h, ease(0, 0.6, Math.max(dh, hint))), '-1': arm(s.dad, -1, V3(-1.5, 0.52, 0.36)) } });
        put(s.kid, 1.0, 0.36, -0.09, -0.12); const toDad = b === 's2' ? 0.28 * ease(TD + 0.9, TD + 1.3, t) : 0, toCard = ease(M2[2] + 0.2, M2[2] + 0.6, t) * (1 - ease(M2[3], M2[3] + 0.4, t)) * (b === 's2' ? 1 : 0);
        const kv = via(V3(0.84, 0.52, 0.42), V3(0.88, 1.08, 0.86), W(0.11, 0.02, 0.2 + lift), kh);
        s.kid.userData.tick(t, null, { reach: 3.6, head: [0.18 - 0.1 * toDad, -0.14 - toDad - 0.2 * toCard, 0.06 * chin * Math.sin(t * 1.3)], arm: { '-1': arm(s.kid, -1, kv, ease(0, 0.6, kh)), 1: arm(s.kid, 1, V3(1.22, 0.52, 0.42)) } });
      } else if (b === 's3') {
        S = X.lab; const two = t >= CUT3, k = two ? s.kb : s.ka, T0 = two ? ST2 : ST1, D = two ? DT2 : DT1, ORD = [2, 3, 0, 1]; s.bl.updateMatrixWorld(true);
        let hv = null, ov = 0; s.LT.forEach((o, i) => { const n = ORD.indexOf(i), a = T0 + n * D, sd = two ? 1 : -1, c = cell2(i), e = s.bl.localToWorld(V3(c[0], c[1], c[2])); e.x -= S; const p0 = [sd * 1.02 + (n % 2 ? 0.0 : 0.0), 0.42 + 0.045 + 0.088 * (3 - n), 1.02], u = ease(a + D * 0.22, a + D * 0.72, t), WP = V3(sd * 0.86, 1.05, 1.12), pv = via(V3(...p0), WP, e, u), p = [pv.x, pv.y, pv.z]; o.position.copy(pv); o.quaternion.copy(QF).slerp(QB, u);
          const at0 = V3(S + p[0] + sd * 0.07 * u, p[1] + 0.14, p[2] + 0.06 + 0.07 * u), W2 = V3(S + sd * 0.9, 1.15, 1.08); if (t >= a - 0.001 && t < a + D) { hv = at0; ov = 1; if (n < 3 && t > a + D * 0.76) { const z = ease(a + D * 0.76, a + D, t); hv = via(at0, W2, V3(S + sd * 1.02, 0.42 + 0.045 + 0.088 * (2 - n) + 0.13, 1.08), z); } }
          if (n === 3 && t >= a + D) { const z = ease(a + D, a + D + 0.3, t); hv = z >= 1 ? null : via(at0, W2, V3(S + sd * 0.78, 0.53, 0.42), z); ov = 1 - ease(0.4, 1, z); } });
        const pile = (sd) => V3(S + sd * 0.95, 0.94, 0.8), idle = (sd) => V3(S + sd * 0.78, 0.53, 0.42); const moving = hv != null; if (!moving && t < T0) ov = ease(T0 - (two ? 0.4 : 0.5), T0, t);
        const talk1 = !two && t > M3[1] && t < M3[2] + 0.5, talk2 = two && t > M3[5] + 0.4 && t < M3[6] - 0.3, pt = two ? ease(M3[5] - 0.2, M3[5] + 0.3, t) * (1 - ease(M3[6] - 0.3, M3[6] + 0.1, t)) : 0;
        put(s.ad, S - 1.08, 0, -0.16, 0.12); let ha = idle(-1); if (!two && moving) { ha = hv; } else if (!two) ha.lerp(pile(-1), ease(ST1 - 0.5, ST1, t) * (1 - ease(CUT3 - 0.3, CUT3, t))); if (two) ha.lerp(V3(S - 0.72, 1.2 + 0.03 * Math.sin(t * 5), 0.55), pt);
        s.ad.userData.tick(t, null, { reach: 3, talk: talk1 || talk2, head: [0.12, 0.2 + (talk1 || talk2 ? 0.18 : 0), 0.02], arm: { 1: arm(s.ad, 1, ha, two ? 0 : ov), '-1': arm(s.ad, -1, V3(S - 1.5, 0.53, 0.36)) } });
        put(k, S + 1.0, 0.36, -0.09, -0.12); let hk = idle(1); if (two) hk = moving ? hv : idle(1).lerp(pile(1), ease(ST2 - 0.4, ST2, t) * (1 - ease(end('s3') - 0.35, end('s3'), t)));
        k.userData.tick(t, null, { reach: 3.6, head: [0.18, two ? -0.12 - 0.15 * pt : -0.2, 0.03], arm: { '-1': arm(k, -1, hk, two ? ov : 0), 1: arm(k, 1, V3(S + 1.24, 0.53, 0.4)) } });
      } else if (b === 's4' || (b === 's5' && t >= CUT5)) {
        S = X.box; const s5 = b === 's5', on = at('s4') + 0.35;
        [[s.ka, -1, TA], [s.kb, 1, TB]].forEach(([g, k, T1], i) => { const e = Math.min(T1, 1e9), w = s5 ? 0 : ease(on + i * 0.15, on + 0.5 + i * 0.15, t) * (1 - ease(e, e + 0.45, t)), j = w * Math.sin(t * 15 + i * 2) * (0.6 + 0.4 * Math.sin(t * 2.2 + i)); s.BX[i].rotation.z = 0.035 * j; s.BX[i].position.y = 0.5 + 0.012 * Math.abs(j); s.BX[i].rotation.y = 0.05 * j;
          put(g, S + k * 1.05, 0.12, -0.12, 0); const hand = (q) => arm(g, q, V3(S + k * 1.05 + q * 0.33, 0.6, 0.38).lerp(V3(S + k * 1.05 + q * 0.43, 0.9 + 0.02 * j * q, 0.72), w)); const a = s5 ? 1 : ease(e + 0.1, e + 0.6, t);
          g.userData.tick(t + i * 1.7, null, { reach: 2.4, head: [0.2 - 0.1 * a, k * -0.25 * a * (s5 ? 0.4 : 1) * (i ? 0 : 1), 0.05 * j], arm: { 1: hand(1), '-1': hand(-1) } }); });
      } else if (b === 's5') {
        S = X.am; const mn = 47 + 0.8 * (t - at('s5')); s.hM.rotation.z = -mn * PI / 30; s.hH.rotation.z = -(7 + mn / 60) * PI / 6; const B0 = [-0.42, 0.46, 0.95], L0 = [-0.95, 0.46, 0.98], IN1 = [0.14, 0.53, 0.72], IN2 = [0.36, 0.53, 0.72];
        /* up over the rim, then down into the bag */
        const pack = (a, z, q, hi) => { const u = ease(q[0] + 0.25, q[0] + 0.62, t), v = ease(q[0] + 0.55, q[1], t); return [mix(a[0], z[0], u), mix(mix(a[1], hi, ease(q[0] + 0.15, q[0] + 0.45, t)), z[1], v), mix(a[2], z[2], u)]; };
        const p1 = pack(B0, IN1, BT, 1.2), p2 = pack(L0, IN2, LB, 1.2); s.bottle.position.set(...p1); s.lunch.position.set(...p2);
        const w1 = ease(BT[0] - 0.25, BT[0] + 0.12, t) * (1 - ease(BT[1] - 0.05, BT[1] + 0.25, t)), w2 = ease(LB[0] - 0.25, LB[0] + 0.12, t) * (1 - ease(LB[1] - 0.05, LB[1] + 0.3, t)), idle = V3(S - 0.66, 0.66, 0.42), h = idle.clone().lerp(V3(S + p1[0] - 0.02, Math.max(p1[1] + 0.48, p1[0] > -0.3 ? 1.28 : 0), p1[2]), w1).lerp(V3(S + p2[0] - 0.03, Math.max(p2[1] + 0.3, p2[0] > -0.4 ? 1.28 : 0), p2[2]), w2); h.y += 0.2 * Math.sin(PI * (t > BT[0] + 0.5 && w1 > 0 ? w1 : t > LB[0] + 0.5 ? w2 : 0));
        put(s.mom, S - 1.0, 0, -0.18, 0.15); const up = ease(M5[0] - 0.1, M5[0] + 0.3, t) * (1 - ease(M5[1] - 0.4, M5[1], t)); s.mom.userData.tick(t, null, { reach: 2.1, head: [0.14 - 0.24 * up, 0.15 + 0.15 * up, 0.02], arm: { 1: arm(s.mom, 1, h), '-1': arm(s.mom, -1, V3(S - 1.45, 0.6, 0.36)) } });
        put(s.kid, S + 1.2, 0.2, -0.05, -0.3); s.kid.userData.tick(t, null, { head: [0.12 - 0.2 * up, -0.2 - 0.3 * up, 0.03] });
      } else {
        S = X.gear; const wear = ease(M6[3] - 0.1, M6[3] + 0.7, t), rd = ease(M6[1] - 0.2, M6[1] + 0.35, t) * (1 - ease(M6[3] - 0.5, M6[3], t)), rch = ease(M6[0] + 0.1, M6[0] + 0.6, t) * (1 - ease(M6[1] - 0.35, M6[1], t));
        const jig = (1 - wear) * 0.02 * Math.sin(t * 7), gy = mix(0.2, 0.235, wear) + jig, gz = mix(0.45, 0.275, wear); s.guard.position.set(0, gy, gz); s.guard.rotation.set(mix(-0.2, -0.04, wear), 0, jig * 3);
        put(s.kh, S + 0.95, 0, 0.25, -0.1); if (wear > 0.9 && t > M6[4]) s.kh.userData.setExpr('happy'); const g2 = 1 - ease(M6[4] - 0.1, M6[4] + 0.2, t);
        s.kh.userData.tick(t, null, { head: [0.2 - 0.1 * wear, -0.08, 0.03 * Math.sin(t * 2)], arm: g2 > 0.5 ? { 1: [0.33, gy, gz - 0.03, 1, -0.2, 0], '-1': [0.33, gy, gz - 0.03, 1, -0.2, 0] } : null });
        put(s.mom, S - 0.95, 0, 0, 0.15); const low = V3(S - 1.5, 0.62, 0.28), nt = low.clone().lerp(V3(S - 1.02, 0.84, 0.56), rd), hr = V3(S - 0.5, 0.62, 0.18).lerp(V3(S + 0.54, 0.64, 0.62), rch);
        s.mom.userData.tick(t + 0.5, null, { reach: 2.3, down: rd > 0.5, head: [0.06 + 0.2 * rd, 0.28 * (1 - rd) - 0.02, 0.02], arm: { 1: arm(s.mom, 1, hr), '-1': arm(s.mom, -1, nt) } });
        s.note.visible = true; s.note.position.set(nt.x + 0.02, nt.y + 0.14, nt.z + 0.09); s.note.rotation.set(mix(0, -0.35, rd), 0.15, mix(0.25, 0, rd));
      }
      s.key.position.set(S - 3.6, 6.2, 6); s.key.target.position.set(S, 0.6, 0); s.key.intensity = 0.93; VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#e9dcc3', '#8a7f8f'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const bubble = (str, o, yy, t0, t1, dx, col) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.25); if (a <= 0) return; let [x, y] = Array.isArray(o) ? o : wp(o, yy); const tx0 = x; y -= 74; x += dx || 0; g.save(); g.globalAlpha = a; g.font = '600 50px Kanit,sans-serif'; const w = g.measureText(str).width + 64, h = 94; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
        g.shadowColor = 'rgba(70,20,10,.28)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col || '#3b2020'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const pill = (str, x, y, a, o) => { if (a <= 0) return; o = o || {}; g.save(); g.globalAlpha = U.clamp(a); g.font = '600 ' + (o.fs || 46) + 'px Kanit,sans-serif'; const w = g.measureText(str).width + 52, h = (o.fs || 46) * 1.75; x = U.clamp(x, 95 + w / 2, 955 - w / 2); g.shadowColor = 'rgba(40,20,10,.25)'; g.shadowBlur = 12; g.shadowOffsetY = 4; g.fillStyle = o.bg || '#fffaf2'; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = o.fg || '#3b2a20'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const fd = (t0, t1) => U.clamp((t - t0) / 0.25) * U.clamp((t1 - t) / 0.2);
      const mark = (x, y, t1, ok) => { const k = U.easeBack(U.clamp((t - t1) / 0.35)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = ok ? '#2f9e6e' : '#d5553f'; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 11; g.lineCap = g.lineJoin = 'round'; g.beginPath(); if (ok) { g.moveTo(-19, 1); g.lineTo(-5, 16); g.lineTo(20, -14); } else { g.moveTo(-14, -14); g.lineTo(14, 14); g.moveTo(14, -14); g.lineTo(-14, 14); } g.stroke(); g.restore(); };
      const panel = (title, foot, a) => { g.save(); g.globalAlpha = a; g.shadowColor = 'rgba(40,20,10,.3)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.fillStyle = '#fffaf2'; g.beginPath(); g.roundRect(95, 395, 860, 345, 36); g.fill(); g.shadowColor = 'transparent'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#3b2a20'; g.font = '600 46px Kanit,sans-serif'; g.fillText(title, 525, 445); g.fillStyle = '#6b5648'; g.font = '400 31px Kanit,sans-serif'; foot.forEach((f, i) => g.fillText(f, 525, 702 - (foot.length - 1 - i) * 38)); g.restore(); };
      const row = (lab, y, frac, col, txt, a, w0) => { if (a <= 0) return; g.save(); g.globalAlpha = a; g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = '600 38px Kanit,sans-serif'; g.fillStyle = '#3b2a20'; g.fillText(lab, 130, y + 2); const x0 = w0, W = 790 - w0; g.fillStyle = '#eadfce'; g.beginPath(); g.roundRect(x0, y - 23, W, 46, 23); g.fill(); g.fillStyle = col; g.beginPath(); g.roundRect(x0, y - 23, Math.max(46, W * frac), 46, 23); g.fill(); g.fillStyle = '#3b2a20'; g.textAlign = 'right'; g.font = '700 42px Kanit,sans-serif'; g.fillText(txt, 930, y + 2); g.restore(); };
      if (b === 's2') { const lb = ['นั่งดู', 'ถาม', 'บอกใบ้', 'วางให้'], T0 = [M2[0], M2[1], M2[3], M2[5]], xs = [185, 395, 615, 850], y = 1198, a = fd(at('s2') + 0.5, end('s2')); if (a > 0) { let pos = -1; T0.forEach((q, i) => { if (t > q - 0.1) pos = i - 1 + ease(q - 0.1, q + 0.25, t); }); g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(255,250,242,.95)'; g.shadowColor = 'rgba(40,20,10,.25)'; g.shadowBlur = 12; g.beginPath(); g.roundRect(95, y - 46, 860, 92, 46); g.fill(); g.shadowColor = 'transparent'; if (pos >= 0) { const i = Math.floor(pos), f = pos - i, x = i >= 3 ? xs[3] : mix(xs[i], xs[i + 1], f); g.fillStyle = ['#8fd3b6', '#ffe08a', '#ffc27a', '#f59a8c'][Math.round(pos)]; g.beginPath(); g.roundRect(x - 96, y - 37, 192, 74, 37); g.fill(); } g.textAlign = 'center'; g.textBaseline = 'middle'; lb.forEach((q, i) => { g.font = (Math.round(pos) === i ? '700' : '600') + ' 44px Kanit,sans-serif'; g.fillStyle = Math.round(pos) === i ? '#3b2020' : '#8a7566'; g.fillText(q, xs[i], y + 3); }); g.restore(); }
        bubble('เหมือนในภาพไหม?', S.dad.userData.head, 1.0, M2[2] - 0.05, M2[3] - 0.15, 40); bubble('ลองหมุนดู', S.dad.userData.head, 1.0, M2[4] - 0.05, M2[5] - 0.15, 0); }
      if (b === 's3') { const two = t >= CUT3; pill(two ? 'กลุ่มที่สอง' : 'กลุ่มแรก', 525, 1205, two ? fd(CUT3 + 0.3, end('s3')) : fd(M3[0] - 0.05, CUT3 - 0.3), { fs: 46, bg: two ? '#bfe6dc' : '#ffd2ad' }); }
      if (b === 's4' || (b === 's5' && t >= CUT5)) { const y = Math.min(1207, wq(X.box, 0.24, 1.36)[1]), a = b === 's4' ? fd(M4[1] - 0.05, end('s4') + 9) : 1; pill('กลุ่มแรก', wq(X.box - 1.05, 0.3, 1.3)[0], y, a, { fs: 42, bg: '#ffd2ad' }); pill('กลุ่มที่สอง', wq(X.box + 1.05, 0.3, 1.3)[0], y, b === 's4' ? fd(M4[1] + 0.1, end('s4') + 9) : 1, { fs: 42, bg: '#bfe6dc' }); }
      if (b === 's4') { const a = fd(M4[1] - 0.05, end('s4') - 0.1); if (a > 0) { const q = secs(t), v1 = Math.min(SA, q), v2 = Math.min(SB, q); panel('พยายามเปิดอยู่นานแค่ไหน', t > M4[4] + 0.1 ? ['ค่ากลาง กลุ่มละ 30 คน · กลุ่มที่ไม่ได้ต่อบล็อกก่อน 63.5 วิ', 'Leonard และคณะ 2021 · เด็ก 4-5 ขวบ ในสหรัฐฯ'] : ['Leonard และคณะ 2021 · เด็ก 4-5 ขวบ ในสหรัฐฯ'], a); row('กลุ่มแรก', 522, v1 / 90, '#f0904a', (v1 < SA ? Math.round(v1) : v1) + ' วิ', a, 330); row('กลุ่มที่สอง', 594, v2 / 90, '#3f9f8f', (v2 < SB ? Math.round(v2) : v2) + ' วิ', a, 330); } }
      if (b === 's6') { const a = fd(M6[3] - 0.05, end('s6') - 0.1), k = ease(M6[3] + 0.1, M6[3] + 0.8, t), k2 = ease(M6[3] + 0.7, M6[3] + 1.5, t); if (a > 0) { panel('พ่อแม่ทำแทนกี่ขั้น จาก 19 ขั้น', ['ค่าเฉลี่ย พ่อแม่ลูก 60 คู่ ในสหรัฐฯ · Shachnai และคณะ 2025'], a); row('อ่านเรื่องอื่น', 530, 8.6 / 19 * k, '#f0904a', (8.6 * k).toFixed(1), a, 430); row('อ่านว่าช่วยฝึกลูก', 610, 4.4 / 19 * k2, '#3f9f8f', (4.4 * k2).toFixed(1), a, 430); } }
      if (b === 's7') [['ลูกทำไม่ได้?', 245, 1, '#ffe08a'], ['ไม่มีเวลา?', 525, 2, '#ffc9a6'], ['เรารอไม่ไหว?', 805, 3, '#f8b3a8']].forEach(([str, x, i, bg]) => { const k = U.easeBack(U.clamp((t - M7[i]) / 0.3)); pill(str, x, 1200 + 14 * (1 - k), U.clamp((t - M7[i]) / 0.15), { fs: 40, bg }); });
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.1, y: 300, instant: true, lines: [[72, ['ช่วยลูก หรือทำแทนลูก', '#fff']], [98, ['เส้นอยู่ตรงไหน?', '#ffe08a']]] },
      { t0: at('s1') + 0.1, t1: M1[1] - 0.1, y: 300, lines: [[62, ['ลูกต่อบล็อกตามภาพ', '#fff']], [80, [(t) => (t > M1[0] - 0.1 ? 'ติดอยู่ชิ้นสุดท้าย' : ' '), '#ffe08a']]] },
      { t0: M1[1], t1: end('s1') - 0.1, y: 300, lines: [[62, ['ลูกยังไม่ได้เรียก', '#fff']], [84, [(t) => (t > M1[2] - 0.1 ? 'แต่มือเราไปแล้ว' : ' '), '#ffe08a']]] },
      { t0: at('s2') + 0.1, t1: M2[2] - 0.15, y: 300, lines: [[60, ['ที่จริงช่วยได้', '#fff']], [88, ['หลายระดับ', '#ffe08a']]] },
      { t0: M2[5] - 0.05, t1: end('s2') - 0.1, y: 300, lines: [[60, ['หรือ', '#fff']], [84, ['หยิบวางให้เลย', '#ffb199']]] },
      { t0: at('s3') + 0.1, t1: M3[0] - 0.1, y: 270, lines: [[60, ['มีงานทดลองกับ', '#fff']], [84, ['เด็ก 4-5 ขวบ', '#ffe08a']], [34, ['ในสหรัฐฯ · Leonard และคณะ 2021', '#fff']]] },
      { t0: M3[0], t1: CUT3 - 0.1, y: 270, lines: [[60, [(t) => (t > M3[1] - 0.1 ? 'บอกว่า “มันยาก”' : 'กลุ่มแรก'), '#fff']], [80, [(t) => (t > M3[3] - 0.1 ? 'แล้วต่อให้จนเสร็จ' : ' '), '#ffb199']], [34, ['Leonard และคณะ 2021', '#fff']]] },
      { t0: M3[4], t1: end('s3') - 0.1, y: 270, lines: [[62, [(t) => (t > M3[5] - 0.1 ? 'แค่ถาม กับบอกใบ้' : 'กลุ่มที่สอง'), '#fff']], [80, [(t) => (t > M3[6] - 0.1 ? 'ไม่หยิบบล็อกเลย' : ' '), '#8ff0b8']], [34, ['Leonard และคณะ 2021', '#fff']]] },
      { t0: at('s4') + 0.1, t1: M4[1] - 0.15, y: 290, lines: [[60, ['จากนั้นให้เปิดกล่องใบหนึ่ง', '#fff']], [76, [(t) => (t > M4[0] - 0.1 ? 'ที่จริงแล้วเปิดไม่ออก' : ' '), '#ffe08a']]] },
      { t0: at('s5') + 0.1, t1: M5[0] - 0.1, y: 300, lines: [[64, ['แต่อีกด้าน', '#fff']], [84, ['ก็จริงเหมือนกัน', '#ffe08a']]] },
      { t0: M5[0], t1: CUT5 - 0.1, y: 300, lines: [[62, [(t) => (t > M5[1] - 0.1 ? 'เราจัดกระเป๋าให้' : 'เช้าที่สายแล้ว'), '#fff']], [80, [(t) => (t > M5[2] - 0.1 ? 'เพราะต้องไปให้ทัน' : ' '), '#ffe08a']]] },
      { t0: M5[3], t1: M5[4] - 0.1, y: 300, lines: [[62, ['และงานนี้', '#fff']], [84, ['วัดแค่เกมเดียว', '#ffe08a']]] },
      { t0: M5[4], t1: end('s5') - 0.1, y: 270, lines: [[56, ['ไม่ได้บอกว่า', '#fff']], [68, [(t) => (t > M5[5] - 0.1 ? 'ทำแทนครั้งเดียว' : ' '), '#ffe08a']], [62, [(t) => (t > M5[6] - 0.1 ? 'แล้วลูกจะเลิกพยายาม' : ' '), '#fff']]] },
      { t0: at('s6') + 0.1, t1: M6[1] - 0.1, y: 270, lines: [[60, ['อีกงานหนึ่ง', '#fff']], [80, [(t) => (t > M6[0] - 0.1 ? 'ให้เด็กใส่ชุดฮอกกี้' : ' '), '#ffe08a']], [34, ['เด็ก 4-5 ขวบ · Shachnai และคณะ 2025', '#fff']]] },
      { t0: M6[1], t1: M6[3] - 0.15, y: 270, lines: [[60, ['พ่อแม่ได้อ่านก่อนว่า', '#fff']], [72, [(t) => (t > M6[2] - 0.1 ? 'แต่งตัวเอง ฝึกแก้ปัญหา' : ' '), '#ffe08a']], [34, ['Shachnai และคณะ 2025', '#fff']]] },
      { t0: at('s7') + 0.1, t1: M7[0] - 0.05, y: 300, lines: [[92, ['ลองคิดดู', '#ffe08a']]] },
      { t0: M7[0], t1: end('s7'), y: 300, lines: [[62, ['ครั้งล่าสุดที่ทำแทนลูก', '#fff']], [92, ['เพราะอะไร?', '#ffe08a']]] },
    ],
    trans: ['s3', 's4', 's5', 's6', 's7'].map((id) => at(id)).concat([CUT5, CUT3]).map((q) => ({ t: q - 0.3, dur: 0.6, type: 'iris', color: '#6f8f9a' })),
    audio: [[at('s1') + 0.75, 'clack'], [M1[2] + 0.3, 'softpop'], [M2[0], 'softpop'], [M2[1], 'softpop'], [M2[3], 'softpop'], [M2[5], 'softpop'], [M2[5] + 0.85, 'clack'], [at('s4') + 0.6, 'rattle', { n: 6 }], [TR, 'rattle', { n: 5 }], [TA, 'softpop'], [TA + 0.3, 'rattle', { n: 7 }], [TB, 'softpop'], [BT[1], 'thud2'], [LB[1], 'thud2'], [M6[3] + 0.7, 'softpop'], [M7[1], 'softpop'], [M7[2], 'softpop'], [M7[3], 'softpop']].concat([0, 1, 2, 3].map((n) => [ST1 + (n + 0.72) * DT1, 'clack']), [0, 1, 2, 3].map((n) => [ST2 + (n + 0.72) * DT2, 'clack'])),
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, DUR - 1.4, Object.assign({}, CK.MUSIC.CUTE, { bpm: 86, mv: 0.03, bv: 0.04, shk: 0.01 }))],
  });
})();
