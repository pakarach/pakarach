/* พ่อแม่หัวจะปวด — ลูกไม่ยอมลืมตา จะหยอดตายังไง? (info, format ทำได้ใน 1 นาที, voice Laomedeia, kit-family; 2 Jan 2027)
   Sources: GOSH "How to give your child eye drops" (reviewed Dec 2024: closed-eye method "does not work as well", only if it is the only way), AAO "How to Put in Eye Drops" (closed-eye method, press the inner corner 1-2 min), CHOC (2015, some medicine is wasted), Leeds Teaching Hospitals NHS, Mahidol Pharmacy DIC (2010: 5 min between drops, ~1 month after opening, press 1-2 min).
   Adults only: Alster 2000 (BJO 84:300) similar levels open / closed lids; not used on screen.
   Reusable: eyeRig (big eye whose lids open), armHold (top-view arm with a bottle), the bed seen from above.
   Build: node build.js yod-ta-luk.js yod-ta-luk.html --kit clay,family --title "ลูกไม่ยอมลืมตา จะหยอดตายังไง?" --data reel=docs/family/safe.json --data vo=vo-yod-ta-luk.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 3.2], ['s1', 9], ['s2', 6], ['s3', 11], ['s4', 7], ['s5', 9], ['s6', 7], ['s7', 9], ['s8', 11], ['s9', 9], ['end', 1.6]];
  if (DATA.vo) { const add = { s3: 0.4, s4: 0.8, s6: 0.6, s7: 0.3, s8: 0.4, s9: 1.2 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.8 + (add[id] || 0.1); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : at(id) + B.dur(id) * f);
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const X = { bed: 0, wash: 40, eye: 80, shelf: 120, top: 160 };
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's9';
  /* moments on the spoken words */
  const K1 = TM('s1', 0, 0.65), L2 = TM('s2', 0, 0.42), Z2 = TM('s2', 1, 0.75), C3 = TM('s3', 0, 0.12), N3 = TM('s3', 1, 0.3), P3 = TM('s3', 2, 0.52), W3 = TM('s3', 3, 0.74), O4 = TM('s4', 0, 0.2), B4 = TM('s4', 1, 0.42), F4 = TM('s4', 2, 0.6), G5 = TM('s5', 0, 0.35), R5 = TM('s5', 1, 0.75), D6 = TM('s6', 0, 0.15), P6 = TM('s6', 1, 0.65), H7 = TM('s7', 0, 0.12), J7 = TM('s7', 1, 0.35), M7 = TM('s7', 2, 0.62), R8 = [0, 1, 2].map((i) => TM('s8', i, 0.25 + 0.25 * i)), A9 = TM('s9', 0, 0.18), H9 = TM('s9', 1, 0.32), O9 = TM('s9', 2, 0.48), Q9 = TM('s9', 3, 0.66);
  /* frame: width in units, `top` lands at y ~ 800 of 1920 */
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  /* tilted close-up: point (cx,cy,cz) is shown `up` px above the middle */
  const FT = (cx, cy, cz, width, tilt, up) => { const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), s = (up || 0) / k, c = Math.cos(tilt), n = Math.sin(tilt), y = cy - s * c, z = cz + s * n; return { pos: [cx, y + d * n, z + d * c], look: [cx, y, z], fov: 26 }; };
  const EY = X.eye + 0.45, TL = 0.92;
  const SHOTS = [
    [0, end('cover'), FW(0.05, 0.3, 4.3, 2.55, 0.06), FW(0.05, 0.3, 4.15, 2.52, 0.06)],
    [at('s1'), end('s1'), FW(0, 0.3, 5.5, 2.75, 0.07), FW(0, 0.3, 5.35, 2.72, 0.07)],
    [at('s2'), L2 - 0.1, FW(X.wash, 0.3, 4.1, 2.6, 0.12), FW(X.wash, 0.3, 4.0, 2.57, 0.12)],
    [L2 - 0.1, end('s2'), FT(X.top, 1.05, 0.6, 3.9, 0, 30), FT(X.top, 1.1, 0.6, 3.7, 0, 30)],
    [at('s3'), P3 - 0.15, FT(X.top, 1.2, 0.6, 2.7, 0, 30), FT(X.top, 1.2, 0.6, 2.35, 0, 30)],
    [P3 - 0.15, end('s3'), FT(EY, 0.2, 0, 4.9, TL, 60), FT(EY, 0.2, 0, 4.5, TL, 60)],
    [at('s4'), end('s4'), FT(EY, 0.2, 0, 4.6, TL, 60), FT(EY - 0.1, 0.2, 0, 4.3, TL, 60)],
    [at('s5'), end('s5'), FW(0.05, 0.3, 4.9, 3.18, 0.07), FW(0.05, 0.3, 4.8, 3.16, 0.07)],
    [at('s6'), end('s6'), FT(EY - 0.15, 0.2, 0.1, 4.7, TL, 60), FT(EY - 0.15, 0.2, 0.1, 4.4, TL, 60)],
    [at('s7'), end('s7'), FT(EY, 0.2, 0, 4.9, TL, 130), FT(EY, 0.2, 0, 4.7, TL, 130)],
    [at('s8'), end('s8'), FW(X.shelf, 0.3, 4.6, 2.5, 0.08), FW(X.shelf, 0.3, 4.5, 2.48, 0.08)],
    [at('s9'), end('s9'), FT(X.top, 1.1, 0.6, 3.6, 0, 20), FT(X.top, 1.15, 0.6, 3.3, 0, 20)],
  ];
  const CAM = []; for (const [a, b, p, q] of SHOTS) CAM.push(Object.assign({ t: a }, p), Object.assign({ t: b - 0.001 }, q));
  let CAMR = null; const pj = (v) => { v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; }, wl = (o, x, y, z) => pj(o.localToWorld(V3(x, y, z))), wq = (x, y, z) => pj(V3(x, y, z));
  const BLUE = '#2f6fb0', GREEN = '#2f9e6e', RED = '#d8404f';

  const au = () => VE.audio;
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.06 }));
  VE.registerSfx('plip', (t) => { au().tone(t, 900, 0.07, { f2: 1500, vol: 0.07 }); au().tone(t + 0.07, 1300, 0.08, { f2: 700, vol: 0.04 }); });
  VE.registerSfx('nope', (t) => { au().tone(t, 300, 0.12, { f2: 220, vol: 0.08 }); au().tone(t + 0.16, 230, 0.2, { f2: 150, vol: 0.08 }); });
  VE.registerSfx('tt', (t, o) => { for (let i = 0; i < ((o && o.n) || 8); i++) au().tone(t + i * 0.5, i % 2 ? 1500 : 1900, 0.02, { type: 'square', vol: 0.018, rel: 0.02 }); });

  VE.run({
    DUR, file: 'yod-ta-luk', title: 'ลูกไม่ยอมลืมตา จะหยอดตายังไง?', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'เรื่องต้องรู้', icon: 'heart', color: '#ff8fab', bg: ['#e3eefa', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(30,40,70,.32)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene); scene.add(key.target); const hemi = scene.children.find((o) => o.isHemisphereLight);
      const M = (c) => (typeof c === 'string' ? FAM.mat(c, 0.75) : c);
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 48), M(c)); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, M(c), a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const tube = (p, pts, r, c) => { const o = FAM.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 48, r, 18, false), M(c)); p.add(o); return o; };
      const room = (x, wall, floor, wain) => { const g = new T.Group(); g.position.x = x; scene.add(g); const w = new T.Mesh(new T.PlaneGeometry(18, 12), FAM.mat(wall, 0.95)); w.position.set(0, 6, -1.9); w.receiveShadow = true; g.add(w); if (wain) { box(g, 18, 0.9, 0.06, wain, 0, 0.45, -1.87, 0.02); box(g, 18, 0.09, 0.1, '#fff6ea', 0, 0.93, -1.84, 0.03); } const f = new T.Mesh(new T.PlaneGeometry(18, 18), FAM.mat(floor, 0.88)); f.rotation.x = -PI / 2; f.position.set(0, 0, 7); f.receiveShadow = true; g.add(f); return g; };
      const MED = () => FAM.mat('#4aa8ee', 0.08, { transparent: true, opacity: 0.82 });
      /* eye-drop bottle: origin at the tip, body along +y */
      const bottle = (lab) => { const g = new T.Group(), w = FAM.mat('#fdfdfb', 0.4); cyl(g, 0.032, 0.014, 0.07, w, 0, 0.035, 0); cyl(g, 0.055, 0.045, 0.06, w, 0, 0.1, 0); cyl(g, 0.1, 0.06, 0.05, w, 0, 0.15, 0); cyl(g, 0.1, 0.1, 0.44, w, 0, 0.395, 0); cyl(g, 0.103, 0.103, 0.15, lab || '#3f8fd8', 0, 0.28, 0); cyl(g, 0.085, 0.1, 0.03, w, 0, 0.628, 0); return g; };
      /* hand and sleeve holding a bottle; tip at the origin, bottle along +y, the arm leaves along `dir` */
      const armHold = (dir, len) => { const g = new T.Group(), sk = FAM.mat('#f6c6a4', 0.62), sk2 = FAM.mat('#eeb793', 0.62), sl = FAM.mat('#f2b632', 0.86), d = V3(...dir).normalize(); g.add(bottle());
        const c = V3(0, 0.5, 0), pc = c.clone().addScaledVector(d, 0.2); ball(g, 0.17, sk, pc.x, pc.y, pc.z, 1, 1, 0.85);
        for (let i = 0; i < 3; i++) { const y = 0.41 + i * 0.095, pts = []; for (let j = 0; j <= 6; j++) { const a = Math.atan2(d.z, d.x) + 0.9 + j * 0.36; pts.push(V3(Math.cos(a) * 0.145, y, Math.sin(a) * 0.145)); } tube(g, pts, 0.05, i % 2 ? sk2 : sk); const q = pts[6]; ball(g, 0.05, i % 2 ? sk2 : sk, q.x, q.y, q.z); }
        { const pts = []; for (let j = 0; j <= 5; j++) { const a = Math.atan2(d.z, d.x) - 0.7 - j * 0.3; pts.push(V3(Math.cos(a) * 0.15, 0.56 - j * 0.012, Math.sin(a) * 0.15)); } tube(g, pts, 0.055, sk); ball(g, 0.055, sk, pts[5].x, pts[5].y, pts[5].z); }
        const a = pc.clone().addScaledVector(d, 0.05), q = new T.Quaternion().setFromUnitVectors(V3(0, 1, 0), d); const seg = (r0, r1, s, e, m) => { const o = FAM.mesh(new T.CylinderGeometry(r1, r0, e - s, 32), m); o.quaternion.copy(q); o.position.copy(a).addScaledVector(d, (s + e) / 2); g.add(o); return o; };
        seg(0.11, 0.12, 0, 0.3, sk); seg(0.16, 0.24, 0.22, len, sl); const cf = FAM.mesh(new T.TorusGeometry(0.155, 0.035, 14, 36), FAM.mat('#e0a01f', 0.86)); cf.quaternion.copy(new T.Quaternion().setFromUnitVectors(V3(0, 0, 1), d)); cf.position.copy(a).addScaledVector(d, 0.23); g.add(cf); return g; };

      /* bedroom */
      const R = room(X.bed, '#b9cfea', '#c08a5e', '#93b0d6');
      cyl(R, 2.5, 2.5, 0.03, '#e79a86', 0, 0.016, 0.3); cyl(R, 2.15, 2.15, 0.034, '#f2b8a2', 0, 0.018, 0.3);
      const win = new T.Group(); win.position.set(-1.35, 2.75, -1.86); R.add(win); { const s = new T.Mesh(new T.PlaneGeometry(1.3, 1.3), new T.MeshBasicMaterial({ color: FAM.col('#fbe6b8') })); win.add(s); for (const [w, h, a, b] of [[1.5, 0.12, 0, 0.7], [1.6, 0.14, 0, -0.7], [0.12, 1.4, -0.7, 0], [0.12, 1.4, 0.7, 0], [0.06, 1.3, 0, 0], [1.3, 0.06, 0, 0]]) box(win, w, h, 0.1, '#fff6ea', a, b, 0.04, 0.02); }
      box(R, 1.15, 1.25, 0.5, '#d79d6c', 1.85, 0.63, -1.55, 0.05); for (const y of [0.35, 0.75, 1.1]) { box(R, 1.0, 0.3, 0.05, '#c2834f', 1.85, y, -1.285, 0.03); ball(R, 0.04, '#fff6ea', 1.85, y, -1.24); } cyl(R, 0.1, 0.17, 0.12, '#fff6ea', 1.8, 1.31, -1.55); cyl(R, 0.03, 0.03, 0.35, '#fff6ea', 1.8, 1.5, -1.55); cyl(R, 0.2, 0.32, 0.36, '#f4c95d', 1.8, 1.78, -1.55);

      /* wash basin */
      const W = room(X.wash, '#a9d8cf', '#e0b98c'); for (let i = -4; i <= 4; i++) box(W, 0.03, 8, 0.02, '#cdeae3', i * 0.8, 4, -1.89, 0.008); for (let j = 1; j < 9; j++) box(W, 9, 0.03, 0.02, '#cdeae3', 0, j * 0.6, -1.89, 0.008);
      box(W, 3.2, 0.48, 0.95, '#e8a07c', 0, 0.24, 0.98, 0.05); box(W, 3.4, 0.1, 1.05, '#fff6ea', 0, 0.5, 0.98, 0.04);
      const bowl = FAM.mesh(new T.LatheGeometry([[0.001, 0.02], [0.3, 0.03], [0.46, 0.16], [0.5, 0.24], [0.46, 0.24], [0.42, 0.17], [0.27, 0.07], [0.001, 0.06]].map((q) => new T.Vector2(q[0], q[1])), 60), FAM.mat('#ffffff', 0.35, { side: T.DoubleSide })); bowl.position.set(0, 0.54, 0.98); W.add(bowl);
      const mt = FAM.mat('#9fb4c2', 0.25); tube(W, [V3(0.68, 0.54, 0.98), V3(0.68, 0.98, 0.98), V3(0.58, 1.11, 0.98), V3(0.3, 1.12, 0.98), V3(0.1, 1.09, 0.98), V3(0.06, 1.02, 0.98)], 0.045, mt); cyl(W, 0.08, 0.09, 0.07, mt, 0.68, 0.575, 0.98);
      cyl(W, 0.11, 0.12, 0.3, '#f08a7a', -0.78, 0.7, 0.98); cyl(W, 0.04, 0.04, 0.1, '#fffaf0', -0.78, 0.9, 0.98); box(W, 0.17, 0.05, 0.07, '#fffaf0', -0.74, 0.96, 0.98, 0.02);
      const water = cyl(W, 0.03, 0.035, 0.27, FAM.mat('#8fd0f5', 0.1, { transparent: true, opacity: 0.75 }), 0.06, 0.9, 0.98); water.castShadow = false;
      const foam = []; for (let i = 0; i < 14; i++) foam.push(ball(W, 0.045 + 0.02 * (i % 3), FAM.mat('#ffffff', 0.3), 0, 0, 0));

      /* the bed seen from above: the wall is the floor */
      const TP = new T.Group(); TP.position.x = X.top; scene.add(TP); { const f = new T.Mesh(new T.PlaneGeometry(14, 14), FAM.mat('#c08a5e', 0.9)); f.position.set(0, 1, -0.75); f.receiveShadow = true; TP.add(f); for (let i = -6; i <= 6; i++) box(TP, 0.03, 14, 0.02, '#a87448', i * 0.75 + 0.3, 1, -0.745, 0.008);
        box(TP, 2.9, 4.4, 0.3, '#8fb6df', 0, 0.55, -0.55, 0.14); for (let i = -2; i <= 2; i++) box(TP, 0.12, 4.38, 0.02, '#a9cbee', i * 0.55, 0.55, -0.395, 0.008); const pl = ball(TP, 1, FAM.mat('#fbe3b0', 0.9), 0, 1.3, -0.35, 1.18, 0.86, 0.26); pl.castShadow = true; for (const q of [[-1, 0.66], [1, 0.66], [-1, -0.62], [1, -0.62]]) ball(TP, 0.24, FAM.mat('#fbe3b0', 0.9), q[0] * 0.92, 1.3 + q[1] * 0.85, -0.35, 1, 0.9, 0.5);
        const bl = box(TP, 2.5, 0.75, 0.24, '#f08a7a', 0, -1.25, -0.33, 0.1); box(TP, 2.52, 0.14, 0.26, '#fff6ea', 0, -1.0, -0.33, 0.05); }
      const top = armHold([0.5, 0.1, -0.2], 4); scene.add(top); const tdrop = ball(scene, 0.045, MED(), 0, 0, 0), tpool = ball(scene, 0.07, MED(), 0, 0, 0); tdrop.castShadow = tpool.castShadow = false;

      /* big eye lying face up; x = along the lids, +x = nose side, +z = cheek side. phi = lid edge from the top towards the cheek */
      const E = new T.Group(); E.position.x = X.eye; scene.add(E); { const f = new T.Mesh(new T.PlaneGeometry(40, 40), FAM.mat('#8fb6df', 0.95)); f.rotation.x = -PI / 2; f.position.y = -1.6; f.receiveShadow = true; E.add(f); }
      const SK = FAM.mat('#f6c6a4', 0.66), SD = FAM.mat('#eba98a', 0.66), LID = FAM.mat('#f3bb97', 0.6, { side: T.DoubleSide });
      ball(E, 1, SK, 0.45, -1.3, 0.6, 3.5, 1.32, 4.3); ball(E, 1, SK, 2.5, -0.1, 0.95, 0.72, 0.95, 1.6); ball(E, 0.7, FAM.mat('#efa98a', 0.95), -0.75, -0.1, 2.45, 1.3, 0.14, 0.9);
      tube(E, [V3(-1.3, 0.02, -1.5), V3(-0.7, 0.07, -1.85), V3(0.2, 0.08, -1.95), V3(1.05, 0.05, -1.72)], 0.13, '#6d4430').scale.y = 0.9;
      const ec = new T.Group(); ec.position.y = -0.35; ec.scale.x = 1.15; E.add(ec); ball(ec, 1, FAM.mat('#ffffff', 0.22), 0, 0, 0);
      const capAt = (r, th, m, phi) => { const o = FAM.mesh(new T.SphereGeometry(r, 48, 24, 0, 2 * PI, 0, th), m, false); o.rotation.x = phi; ec.add(o); return o; };
      capAt(1.006, 0.53, FAM.mat('#8a4f35', 0.3), 0.02); capAt(1.012, 0.31, FAM.mat('#2a1c1c', 0.2), 0.02); { const w = new T.MeshBasicMaterial({ color: '#ffffff' }); const a = ball(ec, 0.11, w, -0.2, 0.97, -0.2, 1, 0.3, 1.1), b = ball(ec, 0.055, w, 0.2, 0.985, 0.16, 1, 0.3, 1); a.castShadow = b.castShadow = false; }
      const pinkCap = new T.Mesh(new T.SphereGeometry(1.02, 48, 24, 0, 2 * PI, 0, PI / 2), FAM.mat('#ef8f8c', 0.45, { side: T.DoubleSide })); pinkCap.rotation.x = 0.68 + PI / 2; ec.add(pinkCap);
      const film = new T.Mesh(new T.SphereGeometry(1.025, 48, 24), FAM.mat('#6bbcf5', 0.05, { transparent: true, opacity: 0, depthWrite: false })); ec.add(film);
      const lid = (r, s, lash) => { const g = new T.Group(), h = new T.Mesh(new T.SphereGeometry(r, 56, 28, 0, 2 * PI, 0, PI / 2), LID); h.castShadow = h.receiveShadow = true; g.add(h); const e = FAM.mesh(new T.TorusGeometry(r, 0.04, 12, 90), lash ? FAM.mat('#4a2a26', 0.6) : SD); e.rotation.x = PI / 2; g.add(e);
        /* lashes: a set that lies on the cheek when the lid is shut, a set that curls up when it is open */
        const sets = [new T.Group(), new T.Group()]; g.add(...sets); g.userData.sets = sets; const n0 = lash ? 9 : 6;
        for (let v = 0; v < 2; v++) for (let i = 0; i < n0; i++) { const a = PI * (0.2 + 0.6 * i / (n0 - 1)), c = Math.cos(a), n = s * Math.sin(a), L = lash ? 0.34 : 0.15, ty = lash ? (v ? 0.1 : -1) : 0.75, rr = lash ? (v ? 0.85 : 0.1) : 0.5; const w = (d) => V3(c * r * (1 + rr * L * d) + c * 0.14 * d, ty * L * (lash && v ? d * d : d), n * r * (1 + rr * L * d)); const q = tube(sets[v], [w(0), w(0.5), w(1)], lash ? 0.026 : 0.016, '#4a2a26'); q.castShadow = false; }
        ec.add(g); return g; };
      const lu = lid(1.1, 1, true), ll = lid(1.07, -1, false);
      const pool = ball(E, 0.3, MED(), 1.27, 0.06, 0.16, 1.05, 0.42, 0.95), drop = ball(E, 0.13, MED(), 0, 0, 0), blobs = []; for (let i = 0; i < 6; i++) { const o = ball(E, 0.13, MED(), 0, 0, 0, 1.3, 0.5, 1.1); o.castShadow = false; blobs.push(o); } pool.castShadow = false;
      const big = armHold([0.9, 0.25, -0.1], 3); E.add(big); big.scale.setScalar(2.5);
      const finger = new T.Group(); E.add(finger); { const a = FAM.mat('#eeb48e', 0.62), a2 = FAM.mat('#e3a47e', 0.62), o = FAM.mesh(new T.CylinderGeometry(0.27, 0.2, 1.5, 32), a); o.position.y = 0.75; finger.add(o); ball(finger, 0.2, a, 0, 0, 0); ball(finger, 0.27, a, 0, 1.5, 0); ball(finger, 0.12, FAM.mat('#ffdccb', 0.35), 0, 0.08, 0.13, 0.9, 1.25, 0.5); ball(finger, 0.62, a, -0.28, 2.15, -0.08, 1.05, 1, 0.75); for (let i = 0; i < 3; i++) ball(finger, 0.25, i % 2 ? a : a2, -0.38 - i * 0.28, 1.68 + i * 0.1, 0.12, 0.72, 1.15, 1.1); cyl(finger, 0.5, 0.46, 0.7, a, -0.28, 2.8, -0.08); cyl(finger, 0.95, 0.66, 3, FAM.mat('#f2b632', 0.86), -0.28, 4.4, -0.08); const c = FAM.mesh(new T.TorusGeometry(0.64, 0.09, 14, 40), FAM.mat('#e0a01f', 0.86)); c.rotation.x = PI / 2; c.position.set(-0.28, 2.95, -0.08); finger.add(c); }

      /* shelf with the big bottle */
      const S = room(X.shelf, '#f3cfa0', '#b97f50', '#e2ac70'); cyl(S, 0.78, 0.86, 0.32, '#5fae9d', 0.95, 0.16, 0.3); cyl(S, 0.7, 0.7, 0.05, '#fff6ea', 0.95, 0.335, 0.3);
      const bb = new T.Group(); bb.position.set(0.95, 0.36, 0.3); S.add(bb); { const w = FAM.mat('#fdfdfb', 0.35); cyl(bb, 0.46, 0.46, 1.0, w, 0, 0.5, 0); cyl(bb, 0.27, 0.46, 0.18, w, 0, 1.09, 0); cyl(bb, 0.2, 0.22, 0.34, '#3f8fd8', 0, 1.34, 0);
        const tx = FAM.tex(1024, 380, (c, w2, h2) => { c.fillStyle = '#3f8fd8'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#fffaf2'; c.fillRect(0, 60, w2, 260); c.fillStyle = '#23425f'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 66px Kanit,sans-serif'; c.fillText('ยาหยอดตา', 512, 125); c.fillStyle = '#c93a45'; c.font = '600 54px Kanit,sans-serif'; c.fillText('เปิด 2 ม.ค.', 512, 225); c.fillRect(395, 272, 234, 6); }); const lb = FAM.mesh(new T.CylinderGeometry(0.468, 0.468, 0.72, 64, 1, true), FAM.mat('#ffffff', 0.7, { map: tx })); lb.rotation.y = PI; lb.position.y = 0.5; bb.add(lb); }

      const mom = FAM.make('mom'), dad = FAM.make('dad'), nana = FAM.make('nana'); for (const o of [mom, dad, nana]) { o.rotation.order = 'YXZ'; scene.add(o); }
      const held = bottle(); scene.add(held); { const a = FAM.mat('#f6c6a4', 0.62), a2 = FAM.mat('#eeb793', 0.62); for (let i = 0; i < 3; i++) { const pts = []; for (let j = 0; j <= 6; j++) { const q = 0.15 + j * 0.34; pts.push(V3(Math.cos(q) * 0.122, 0.365 + i * 0.058, -Math.sin(q) * 0.122)); } tube(held, pts, 0.032, i % 2 ? a2 : a); ball(held, 0.032, i % 2 ? a2 : a, pts[6].x, pts[6].y, pts[6].z); } }
      return { key, hemi, top, tdrop, tpool, lu, ll, pool, drop, blobs, big, finger, film, water, foam, mom, dad, nana, held };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), t0 = at(b), N = s.nana, M = s.mom, D = s.dad, CL = 0.36;
      for (const o of [N, M, D, s.held, s.top, s.tdrop, s.tpool, s.pool, s.drop, s.big, s.finger, s.film]) o.visible = false; s.blobs.forEach((o) => (o.visible = false));
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); };
      const lids = (u, l) => { s.lu.rotation.x = u - PI / 2; s.ll.rotation.x = l + PI / 2; s.ll.position.set(0, 0, 0); s.lu.userData.sets[0].visible = s.ll.userData.sets[0].visible = u > -0.15; s.lu.userData.sets[1].visible = s.ll.userData.sets[1].visible = u <= -0.15; s.ll.scale.setScalar(1); };
      /* mom holds the bottle upright in her hand, on the child's side */
      const momHold = (x, y, z) => { M.updateMatrixWorld(true); const v = M.userData.up.localToWorld(V3(-x - 0.155, y + 0.16, z + 0.02)); s.held.visible = true; s.held.position.copy(v); s.held.position.y += 0.26; s.held.rotation.set(PI, 0, 0); };
      let S = X.bed;
      if (b === 'cover' || b === 's1' || b === 's5') {
        const c = b === 'cover', ok = b === 's1' ? ease(K1, K1 + 0.5, t) : 0, hm = b === 's5' ? 1 : 0, sh = c || b === 's1' && ok < 0.5 ? 0.02 * Math.sin(t * 26) * (Math.sin(t * 2.2) > 0.2 ? 1 : 0) : 0;
        put(N, (c ? -0.72 : hm ? -0.85 : 0) + sh, 0, 0.75, c ? 0.12 : hm ? 0.2 : 0); N.userData.setExpr(ok > 0.5 || hm ? 'normal' : 'pain'); N.userData.tick(t, null, { down: true, head: [0.02 - 0.03 * ok, c ? 0.1 : 0, sh * 3], arm: ok > 0.5 || hm ? undefined : { 1: [0.34, 0.2, 0.22], '-1': [0.34, 0.2, 0.22] } });
        put(M, c ? 0.95 : hm ? 0.95 : 1.62, 0, c ? 0 : -0.15, c ? -0.2 : hm ? -0.25 : -0.3); M.userData.setExpr('normal'); const hx = 0.36, hy = 0.34, hz = 0.5; M.userData.tick(t, null, { arm: { '-1': [hx, hy, hz] }, head: [0.05, -0.22, 0], open: c && t % 1.5 < 0.6 }); momHold(hx, hy, hz);
        if (b === 's1') { put(D, -1.62, 0, -0.15, 0.3); D.userData.setExpr(ok > 0.5 ? 'normal' : 'pain'); D.userData.tick(t, null, { head: [0.05, 0.2, 0] }); }
      } else if (b === 's2' && t < L2 - 0.1) {
        S = X.wash; put(M, S, 0, 0.02, 0); M.userData.setExpr('normal'); const w = 0.05 * Math.sin(t * 9); M.userData.tick(t, null, { reach: 2.0, down: true, head: [0.14, 0, 0], arm: { 1: [0.1, 0.42 + w * 0.3, 0.92 + w, 1, -0.4, 0], '-1': [0.1, 0.42 - w * 0.3, 0.92 - w, 1, -0.4, 0] } });
        s.foam.forEach((o, i) => { const a = i * 2.4, r = 0.12 + 0.05 * (i % 4); o.position.set(Math.cos(a) * r * 1.5, 0.8 + 0.07 * Math.sin(a * 1.7) + 0.02 * Math.sin(t * 6 + i), 0.98 + 0.13 * Math.sin(a) + 0.05); });
      } else if (b === 's2' || b === 's3' && t < P3 - 0.15 || b === 's9') {
        S = X.top; const r9 = b === 's9', open = r9 ? ease(O9, O9 + 0.35, t) : 0; put(N, S, 0, 0.36, 0); N.userData.setExpr('normal'); N.userData.tick(t, null, { down: open < 0.5, head: [0, 0, 0], arm: { 1: [0.5, 0.06, 0.02], '-1': [0.5, 0.06, 0.02] } });
        N.updateMatrixWorld(true); const cn = N.userData.head.localToWorld(V3(0.15, -0.13, 0.55)), a0 = b === 's3' ? N3 - 0.4 : H9 - 0.5, go = b === 's2' ? 0 : ease(a0, a0 + 0.5, t) * (r9 ? 1 - ease(O9 - 0.35, O9 + 0.1, t) : 1);
        if (go > 0) { s.top.visible = true; s.top.position.copy(cn).add(V3(0.1 + 1.9 * (1 - go), 0.12 + 0.35 * (1 - go), 0.24)); s.top.rotation.set(0, 0, -0.95); }
        if (r9) { const u = (t - H9 - 0.15) / 0.3; if (u > 0 && u < 1) { s.tdrop.visible = true; s.tdrop.position.copy(cn).add(V3(0.1 * (1 - u), 0.11 * (1 - u), 0.24 * (1 - u) + 0.03)); } if (u >= 1 && open < 1) { s.tpool.visible = true; s.tpool.position.copy(cn).add(V3(-0.01, 0, 0)); s.tpool.scale.set(1, 0.85, 0.4).multiplyScalar(Math.max(0.01, 1 - open)); } }
      } else if (b === 's8') {
        S = X.shelf; put(M, S - 0.75, 0, 0.1, 0.25); M.userData.setExpr('normal'); M.userData.tick(t, null, { head: [0.03, 0.25, 0], arm: { 1: [0.5, 0.42, 0.42, 0.5, -1, 0] } });
      } else {
        S = X.eye; const bl = (x) => Math.exp(-Math.pow((t - x) / 0.09, 2));
        if (b === 's3') {
          lids(CL, CL); const dn = P3 + 0.75; s.big.visible = true; s.big.position.set(1.42, 0.95, 0.1); s.big.rotation.set(-0.15, 0, -0.5); const hits = [dn, dn + 0.9];
          const u = (t - dn + 0.35) / 0.35; if (u > 0 && u < 1) { s.drop.visible = true; s.drop.position.set(mix(1.42, 1.27, u), mix(0.85, 0.15, u * u), 0.15); } const k = ease(dn, dn + 0.45, t); if (k > 0) { s.pool.visible = true; s.pool.scale.set(1.05 * k, 0.42 * k * (1 + 0.1 * Math.sin((t - dn) * 14) * Math.exp(-(t - dn) * 3)), 0.95 * k); }
        } else if (b === 's4') {
          const o = ease(O4, O4 + 1.0, t) * (1 - Math.min(1, bl(B4 + 0.15) + bl(B4 + 0.65))), fl = ease(O4 + 0.5, F4 + 1.6, t); lids(mix(CL, -0.72, o), mix(CL, 0.66, o));
          const k = 1 - 0.95 * fl; s.pool.visible = k > 0.06; s.pool.scale.set(1.05 * k, 0.42 * k, 0.95 * k); s.film.visible = true; s.film.material.opacity = 0.17 * fl * (0.85 + 0.15 * Math.sin(t * 3));
          s.blobs.forEach((q, i) => { const u = (t - O4 - 0.55 - i * 0.28) / 1.5; if (u <= 0 || u >= 1 || o < 0.3) return; const a = mix(0.42, 1.75, u), f = 0.12 + 0.28 * Math.sin(i * 2.1), r = 1.05; q.visible = true; q.position.set(1.15 * r * Math.cos(a), -0.35 + r * Math.sin(a) * Math.cos(f), r * Math.sin(a) * Math.sin(f)); const z = (1 - 0.65 * u) * Math.min(1, u * 6); q.scale.set(1.5 * z, 0.45 * z, 1.1 * z); });
        } else if (b === 's6') {
          const pull = ease(D6, D6 + 0.8, t); lids(-0.72, mix(0.66, 1.06, pull)); s.ll.position.set(0, 0.02 * pull, 0.13 * pull); s.finger.visible = true; s.finger.position.set(-0.1, 0.42 - 0.05 * pull, mix(1.5, 1.72, pull)); s.finger.rotation.set(1.22, 0, 0);
          const dn = P6 + 0.5, br = ease(P6 - 0.5, P6 + 0.1, t); if (br > 0) { s.big.visible = true; s.big.position.set(0.15 + 3 * (1 - br), 0.85 + 1.2 * (1 - br), 1.2); s.big.rotation.set(-0.1, 0, -0.55); } const u = (t - dn) / 0.35; if (u > 0 && u < 1) { s.drop.visible = true; s.drop.position.set(0.13, mix(0.76, 0.4, u * u), mix(1.2, 1.0, u)); } if (u >= 1) { s.pool.visible = true; const k = ease(dn + 0.35, dn + 0.7, t); s.pool.position.set(0.1, 0.33, 0.98); s.pool.rotation.x = 0.75; s.pool.scale.set(1.5 * k, 0.28 * k, 0.5 * k); }
        } else {
          lids(CL, CL); const g = ease(H7 - 0.4, H7 + 0.1, t), off = ease(M7 - 0.3, M7 + 0.2, t) * 0; s.finger.visible = true; s.finger.position.set(1.3 + 1.6 * (1 - g), 0.24 + 1.2 * (1 - g) + off - 0.015 * Math.sin(t * 3), 0.16); s.finger.rotation.set(0, 0, -0.98);
        }
        if (b !== 's6') { s.pool.position.set(1.27, 0.06, 0.16); s.pool.rotation.x = 0; }
      }
      if (S === X.top) s.key.position.set(S - 1.5, 3.2, 9); else s.key.position.set(S - 3.6, 6.2, S === X.eye ? 3.5 : 6); s.key.target.position.set(S, 0.6, 0); s.key.intensity = S === X.eye ? 0.46 : 0.88; s.hemi.intensity = S === X.eye ? 0.5 : 0.68;
      VE.camAt(CAM, t, camera, 0.015); window.__dbg = { s, camera };
    },
    bgAt: () => ['#b9cfea', '#8fb6df'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const pop = (a) => U.easeBack(U.clamp((t - a) / 0.35));
      const bubble = (str, x, y, t0, t1, col) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.25); if (a <= 0) return; const tx0 = x; y -= 74; g.save(); g.globalAlpha = a; g.font = '600 50px Kanit,sans-serif'; const w = g.measureText(str).width + 60, h = 92; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * pop(t0); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2); g.shadowColor = 'rgba(20,40,60,.28)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const tag = (str, x, y, t0, col, size) => { const a = U.clamp((t - t0) / 0.2); if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = '800 ' + (size || 46) + 'px Kanit,sans-serif'; const w = g.measureText(str).width + 48, h = (size || 46) * 1.65; x = U.clamp(x, 95 + w / 2, 955 - w / 2); const k = 0.75 + 0.25 * pop(t0); g.translate(x, y); g.scale(k, k); g.shadowColor = 'rgba(20,40,50,.3)'; g.shadowBlur = 14; g.shadowOffsetY = 4; g.fillStyle = col; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h / 2); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, 0, 3); g.restore(); };
      const mark = (ok, x, y, r) => { if (r < 1) return; g.save(); g.translate(x, y); g.fillStyle = ok ? GREEN : RED; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = r * 0.26; g.lineCap = g.lineJoin = 'round'; g.beginPath(); if (ok) { g.moveTo(-r * 0.45, 0); g.lineTo(-r * 0.1, r * 0.36); g.lineTo(r * 0.48, -r * 0.34); } else { g.moveTo(-r * 0.38, -r * 0.38); g.lineTo(r * 0.38, r * 0.38); g.moveTo(r * 0.38, -r * 0.38); g.lineTo(-r * 0.38, r * 0.38); } g.stroke(); g.restore(); };
      const ring = (x, y, r, t0, col) => { const a = U.clamp((t - t0) / 0.2); if (a <= 0) return; g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 9; g.beginPath(); g.arc(x, y, r * (1 + 0.1 * Math.sin(t * 6)), 0, 7); g.stroke(); g.restore(); };
      const card = (y, head, sub, t0, col) => { const a = U.clamp((t - t0) / 0.25); if (a <= 0) return; const x = 130, w = 820, h = 126; g.save(); g.globalAlpha = a; g.translate((1 - a) * 40, 0); g.shadowColor = 'rgba(20,40,50,.3)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.fillStyle = '#fffaf2'; g.beginPath(); g.roundRect(x, y, w, h, 36); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col; g.beginPath(); g.roundRect(x, y, 26, h, [36, 0, 0, 36]); g.fill(); g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '800 50px Kanit,sans-serif'; g.fillText(head, x + 58, y + 42); g.fillStyle = '#3b2020'; g.font = '600 42px Kanit,sans-serif'; g.fillText(sub, x + 58, y + 92); g.restore(); };
      if (b === 's1') { const [x, y] = wl(S.nana.userData.head, 0, 0.78, 0); bubble('ไม่เอา!', x, y, at('s1') + 0.7, K1 - 0.4, '#2f8f70'); }
      if (b === 's3') { if (t < P3 - 0.15) { const [x, y] = wl(S.nana.userData.head, 0.15, -0.13, 0.55); ring(x, y, 46, C3, '#ff5d6c'); if (t < N3 - 0.35) tag('หัวตา', x + 250, y + 190, C3 + 0.1, RED, 54); if (t > C3 + 0.1 && t < N3 - 0.35) { g.save(); g.strokeStyle = '#ff5d6c'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + 185, y + 142); g.lineTo(x + 40, y + 36); g.stroke(); g.restore(); } }
        else { const [x, y] = wq(X.eye + 1.27, 0.1, 0.16); tag('ยาขังเป็นแอ่ง', x - 90, y + 170, P3 + 1.2, BLUE, 46); const [x2, y2] = wq(X.eye + 1.42, 0.95, 0.1); if (t > W3) { ring(x2, y2, 46, W3, '#ff5d6c'); tag('ปลายขวดไม่โดนตา', x2 - 330, y2 - 60, W3, RED, 44); } } }
      if (b === 's4') { const [x, y] = wq(X.eye, 0.1, 1.5); tag('ยาไหลเข้าตาเอง', x + 40, y + 20, F4, BLUE, 52); }
      if (b === 's5') { card(615, 'แผนหลัก', 'ลูกยอมลืมตา: ดึงเปลือกตาล่าง', G5, GREEN); card(753, 'แผนสำรอง', 'ไม่ยอมจริงๆ: หลับตา หยดหัวตา', at('s5') + 0.3, '#d9822b'); }
      if (b === 's6') { const [x, y] = wq(X.eye - 1.5, 0.1, 1.2); tag('แอ่ง', x - 10, y, D6 + 0.9, RED, 48); if (t > D6 + 1) { const [a, c] = wq(X.eye - 0.55, 0.3, 0.95); g.save(); g.strokeStyle = '#ff5d6c'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + 55, y - 15); g.lineTo(a, c); g.stroke(); g.restore(); } }
      if (b === 's7') { const k = U.clamp((t - H7 - 0.1) / Math.max(1, M7 - H7 - 0.5)), sec = Math.round(60 * k), str = sec >= 60 ? '1:00' : '0:' + String(sec).padStart(2, '0'); if (t > H7) { const x = 290, y = 1185; g.save(); g.globalAlpha = U.clamp((t - H7) / 0.25); g.shadowColor = 'rgba(20,40,50,.3)'; g.shadowBlur = 16; g.fillStyle = '#23424a'; g.beginPath(); g.roundRect(x - 140, y - 62, 280, 124, 34); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = k >= 1 ? '#8ff0b8' : '#ffe08a'; g.font = '800 92px Kanit,sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'center'; [...str].forEach((c, i) => g.fillText(c, x + [-62, -22, 22, 78][i], y + 5)); g.restore(); } tag('ยาอีกชนิด: เว้น 5 นาที', 700, 1185, M7, BLUE, 42); }
      if (b === 's8') { const L = ['ใช้ตามที่หมอสั่ง', 'เปิดแล้ว ส่วนใหญ่ใช้ได้ 1 เดือน', 'ไม่ใช้ขวดร่วมกับคนอื่น'], y = 300, x = 130, w = 820, h = 104 + 3 * 84 + 6; g.save(); g.globalAlpha = U.clamp((t - at('s8') - 0.1) / 0.25); g.shadowColor = 'rgba(20,40,50,.3)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.fillStyle = '#fffaf2'; g.beginPath(); g.roundRect(x, y, w, h, 38); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = BLUE; g.beginPath(); g.roundRect(x, y, w, 90, [38, 38, 0, 0]); g.fill(); g.fillStyle = '#fff'; g.font = '800 48px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ดูขวดก่อนหยอด', x + w / 2, y + 48); g.restore();
        L.forEach((str, i) => { const a = U.clamp((t - R8[i]) / 0.2); if (a <= 0) return; const yy = y + 138 + i * 84; mark(true, x + 62, yy, 27 * pop(R8[i])); g.save(); g.globalAlpha = a; g.fillStyle = '#3b2020'; g.font = '600 46px Kanit,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(str, x + 112, yy + 3); g.restore(); }); }
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.15, y: 320, instant: true, lines: [[92, ['ลูกไม่ยอมลืมตา', '#fff']], [88, ['จะหยอดตายังไง?', '#ffe08a']]] },
      { t0: at('s1') + 0.15, t1: K1 - 0.1, y: 320, lines: [[70, ['เห็นขวดยา ก็หลับตาปี๋', '#fff']]] },
      { t0: K1, t1: end('s1') - 0.3, y: 320, lines: [[70, ['จริงๆ แล้ว หลับตาอยู่', '#fff']], [96, ['ก็หยอดได้', '#8ff0b8']]] },
      { t0: at('s2') + 0.2, t1: L2 - 0.15, y: 320, lines: [[92, ['1. ล้างมือ', '#ffe08a']]] },
      { t0: L2 - 0.05, t1: end('s2') - 0.3, y: 290, lines: [[88, ['นอนหงายราบ', '#ffe08a']], [62, [(t) => (t > Z2 ? 'หลับตาได้เลย' : ' '), '#fff']]] },
      { t0: at('s3') + 0.2, t1: P3 - 0.2, y: 290, lines: [[90, ['2. หยดที่หัวตา', '#ffe08a']], [58, [(t) => (t > N3 ? 'มุมตาด้านที่ติดจมูก' : ' '), '#fff']]] },
      { t0: P3 - 0.1, t1: end('s3') - 0.3, y: 290, lines: [[90, ['2. หยดที่หัวตา', '#ffe08a']]], foot: 'สมาคมจักษุแพทย์อเมริกัน (AAO)' },
      { t0: at('s4') + 0.2, t1: end('s4') - 0.3, y: 290, lines: [[90, ['3. ค่อยๆ ลืมตา', '#ffe08a']], [62, [(t) => (t > B4 ? 'แล้วกะพริบตา' : ' '), '#fff']]] },
      { t0: at('s5') + 0.2, t1: end('s5') - 0.3, y: 300, lines: [[84, ['แต่นี่คือแผนสำรอง', '#ffe08a']], [58, [(t) => (t > G5 ? 'ได้ผลไม่ดีเท่าวิธีหลัก' : ' '), '#fff']]], foot: 'รพ.เด็ก Great Ormond Street ลอนดอน 2567' },
      { t0: at('s6') + 0.2, t1: end('s6') - 0.3, y: 290, lines: [[62, ['แผนหลัก', '#8ff0b8']], [80, [(t) => (t > P6 - 0.1 ? 'หยดลงในแอ่ง' : 'ดึงเปลือกตาล่างเบาๆ'), '#ffe08a']]] },
      { t0: at('s7') + 0.2, t1: end('s7') - 0.3, y: 290, lines: [[78, ['กดหัวตาเบาๆ 1 นาที', '#ffe08a']], [58, [(t) => (t > J7 ? 'ยาจะได้ไม่ไหลลงจมูก' : ' '), '#fff']]], foot: 'AAO · เภสัชฯ มหิดล 2553' },
      { t0: A9 - 0.05, t1: Q9 - 0.1, y: 290, lines: [[84, ['นอนหงาย', '#fff']], [84, [(t) => (t > H9 ? 'หยดหัวตา' : ' '), '#ffe08a']], [84, [(t) => (t > O9 ? 'แล้วค่อยลืมตา' : ' '), '#8ff0b8']]] },
      { t0: Q9, t1: end('s9'), y: 300, lines: [[80, ['บ้านคุณ', '#fff']], [84, ['หยอดตาลูกกันยังไง?', '#ffe08a']]] },
    ],
    trans: ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9'].filter((id) => id !== 's4').map((id) => ({ t: at(id) - 0.3, dur: 0.6, type: 'iris', color: '#7fb0e6' })),
    audio: [[0.15, 'pop'], [at('s1') + 0.7, 'boing'], [K1, 'ding'], [at('s2') + 0.3, 'softpop'], [L2, 'whoosh', { dur: 0.4 }], [C3, 'pop'], [N3 - 0.4, 'whoosh', { dur: 0.4 }], [P3 + 0.75, 'plip'], [W3, 'nope'], [O4, 'whoosh', { dur: 0.6 }], [B4 + 0.1, 'softpop'], [B4 + 0.6, 'softpop'], [F4, 'ding'], [G5, 'pop'], [D6, 'whoosh', { dur: 0.5 }], [P6 + 0.85, 'plip'], [H7, 'softpop'], [H7 + 0.3, 'tt', { n: Math.max(2, Math.floor((M7 - H7 - 0.5) / 0.5)) }], [M7, 'pop'], [R8[0], 'pop'], [R8[1], 'pop'], [R8[2], 'pop'], [A9, 'softpop'], [H9 + 0.45, 'plip'], [O9, 'ding']],
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, at('s2'), CK.MUSIC.OOPS), CK.musicBed(at('s2'), at('s5'), CK.MUSIC.CUTE), CK.musicBed(at('s5'), at('s6'), CK.MUSIC.OOPS), CK.musicBed(at('s6'), DUR - 1.4, CK.MUSIC.CUTE)],
  });
})();
