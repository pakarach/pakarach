/* พ่อแม่หัวจะปวด — ลูกเงียบเกินไป (funny, format พ่อเลี้ยง vs แม่เลี้ยง, voice Laomedeia, kit-family; 26 Dec 2026)
   Build: node build.js luk-ngiap.js luk-ngiap.html --kit clay,family --title "ลูกเงียบเกินไป แม่วิ่ง พ่อนั่ง" --data reel=docs/family/safe.json --data vo=vo-luk-ngiap.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 3], ['s1', 3.4], ['s2', 2.6], ['s3', 4.6], ['s4', 6], ['s5', 5], ['s6', 5.4], ['s7', 2.4], ['s8', 6], ['end', 1.6]];
  if (DATA.vo) { const add = { s1: 0.2, s2: 0.2, s3: 1.5, s4: 0.4, s5: 1.7, s6: 0.3, s7: 0.7, s8: 1.7 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.5 + (add[id] || 0); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const P = (id, f) => at(id) + B.dur(id) * f, TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const X = { liv: 0, kid: 40, wall: 80 };
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's8';
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const RUN = TM('s1', 1, 0.62), WAKE = TM('s3', 0, 0.35), RUIN = TM('s5', 0, 0.42), SAY = at('s7') + B.lead, PULL = TM('s8', 1, 0.55);
  const SH = {
    cover: [FW(0.12, 0.3, 4.6, 2.75, 0.07), FW(0.12, 0.3, 4.4, 2.72, 0.07)],
    s1: [FW(0.12, 0.3, 4.6, 2.75, 0.07), FW(0.3, 0.3, 4.9, 2.8, 0.07)],
    s2: [FW(X.kid - 0.05, 0.6, 5.0, 2.65, 0.09), FW(X.kid, 0.6, 4.8, 2.62, 0.09)],
    s3: [FW(X.kid, 0.6, 4.8, 2.62, 0.09), FW(X.kid, 0.6, 4.6, 2.62, 0.09)],
    s4: [FW(0.95, -0.2, 4.4, 2.85, 0.07), FW(1.0, -0.2, 3.6, 2.8, 0.06)],
    s5: [FW(X.wall + 0.15, 0, 4.9, 2.75, 0.08), FW(X.wall + 0.15, 0, 4.7, 2.72, 0.08)],
    s6: [FW(0.1, 0.4, 4.9, 2.7, 0.08), FW(-0.1, 0.4, 3.9, 2.62, 0.07)],
    s7: [FW(X.wall + 0.15, 0, 4.9, 2.95, 0.06), FW(X.wall + 0.15, 0, 4.8, 2.95, 0.06)],
    s8: [FW(X.wall - 0.98, -1.4, 2.85, 2.98, 0.03), FW(X.wall + 0.15, 0, 4.7, 2.95, 0.06)],
  };
  const CAM = []; for (const id of ORDER) { CAM.push(Object.assign({ t: at(id) }, SH[id][0])); if (id === 's8') CAM.push(Object.assign({ t: PULL }, FW(X.wall - 0.98, -1.4, 2.75, 2.96, 0.03)), Object.assign({ t: PULL + 0.55 }, SH.s7[1])); CAM.push(Object.assign({ t: end(id) - 0.001 }, SH[id][1])); }
  const CH3 = Math.max(at('s3') + B.lead + ((DATA.vo && DATA.vo.segs[2]) ? DATA.vo.segs[2][1] - DATA.vo.segs[2][0] : 2.4) - 0.1, WAKE + 1), CH5 = Math.max(at('s5') + B.lead + ((DATA.vo && DATA.vo.segs[4]) ? DATA.vo.segs[4][1] - DATA.vo.segs[4][0] : 2.6) - 0.1, RUIN + 1);
  let CAMR = null; const wp = (o, y) => { const v = V3(0, y || 0, 0); o.localToWorld(v); v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; };

  const au = () => VE.audio;
  VE.registerSfx('run', (t, o) => { for (let i = 0; i < ((o && o.n) || 8); i++) au().tone(t + i * 0.12, i % 2 ? 120 : 100, 0.05, { f2: 60, vol: 0.16 }); });
  VE.registerSfx('steps', (t, o) => { for (let i = 0; i < ((o && o.n) || 4); i++) au().tone(t + i * 0.35, 95, 0.05, { f2: 60, vol: 0.1 }); });
  VE.registerSfx('skid', (t) => au().noise(t, 0.28, { type: 'bandpass', f: 2200, f2: 900, q: 3, vol: 0.1 }));
  VE.registerSfx('clock', (t, o) => { for (let i = 0; i < ((o && o.n) || 4); i++) au().tone(t + i * 0.5, i % 2 ? 1500 : 1900, 0.02, { type: 'square', vol: 0.022, rel: 0.02 }); });
  VE.registerSfx('scrib', (t, o) => { for (let i = 0; i < ((o && o.n) || 6); i++) au().noise(t + i * 0.13, 0.09, { type: 'bandpass', f: i % 2 ? 2600 : 1900, q: 2, vol: 0.05 }); });
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.08 }));
  VE.registerSfx('nope', (t) => { au().tone(t, 300, 0.12, { f2: 220, vol: 0.09 }); au().tone(t + 0.16, 230, 0.2, { f2: 150, vol: 0.09 }); });

  VE.run({
    DUR, file: 'luk-ngiap', title: 'ลูกเงียบเกินไป แม่วิ่ง พ่อนั่ง', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'หัวจะปวดรายวัน', icon: 'heart', color: '#ff8fab', bg: ['#fff0c9', '#ffe8f0'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(70,40,10,.34)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene), hemi = scene.children.find((o) => o.isHemisphereLight); scene.add(key.target);
      const M = (c) => (typeof c === 'string' ? FAM.mat(c, 0.75) : c);
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 40), M(c)); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, M(c), a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const room = (x, wall, floor, pat) => {
        const g = new T.Group(); g.position.x = x; scene.add(g);
        const wt = FAM.tex(128, 128, (c) => { c.fillStyle = wall; c.fillRect(0, 0, 128, 128); c.fillStyle = 'rgba(255,255,255,.22)'; if (pat === 'check') { c.fillRect(0, 0, 64, 64); c.fillRect(64, 64, 64, 64); } if (pat === 'star') for (const [a, b] of [[32, 32], [96, 96]]) { c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 5 : 13, q = i * PI / 5; c.lineTo(a + r * Math.sin(q), b - r * Math.cos(q)); } c.fill(); } }); wt.wrapS = wt.wrapT = T.RepeatWrapping; wt.repeat.set(12, 7.5);
        const w = new T.Mesh(new T.PlaneGeometry(16, 10), FAM.mat('#ffffff', 0.95, { map: wt })); w.position.set(0, 5, -1.5); w.receiveShadow = true; g.add(w); box(g, 16, 0.18, 0.1, '#fff6ea', 0, 0.09, -1.45, 0.02);
        const ft = FAM.tex(256, 256, (c) => { c.fillStyle = floor; c.fillRect(0, 0, 256, 256); c.fillStyle = 'rgba(70,35,20,.12)'; for (let i = 0; i < 4; i++) { c.fillRect(0, i * 64, 256, 3); c.fillRect((i % 2) * 128 + 40, i * 64, 3, 64); } }); ft.wrapS = ft.wrapT = T.RepeatWrapping; ft.repeat.set(5, 6);
        const f = new T.Mesh(new T.PlaneGeometry(16, 18), FAM.mat('#ffffff', 0.85, { map: ft })); f.rotation.x = -PI / 2; f.position.set(0, 0, 7.4); f.receiveShadow = true; g.add(f); return g;
      };
      const teddy = () => { const g = new T.Group(), c = '#c98a55', d = '#f0cfa4'; ball(g, 0.14, c, 0, 0, 0, 1, 1.12, 0.9); ball(g, 0.09, d, 0, 0, 0.075, 1, 1.1, 0.6); ball(g, 0.13, c, 0, 0.23, 0.01, 1.08, 0.95, 0.95); ball(g, 0.055, d, 0, 0.2, 0.115, 1.2, 0.9, 0.7); ball(g, 0.018, '#2a1c1c', 0, 0.215, 0.155); for (const k of [-1, 1]) { ball(g, 0.05, c, k * 0.105, 0.335, 0, 1, 1, 0.6); ball(g, 0.017, '#2a1c1c', k * 0.05, 0.255, 0.122); ball(g, 0.055, c, k * 0.15, 0.06, 0.04, 0.9, 1.4, 0.9); ball(g, 0.065, c, k * 0.085, -0.13, 0.07, 1, 1, 1.25); } return g; };
      const crayon = (c) => { const g = new T.Group(); const b = cyl(g, 0.042, 0.042, 0.3, c, 0, 0, 0); cyl(g, 0.045, 0.045, 0.05, '#fffaf0', 0, 0.07, 0); cyl(g, 0.045, 0.045, 0.03, '#fffaf0', 0, -0.1, 0); cyl(g, 0.012, 0.04, 0.09, c, 0, 0.195, 0); return g; }; /* tip = +y */
      const mug = (full) => { const g = new T.Group(); cyl(g, 0.125, 0.11, 0.25, '#e8505b', 0, 0, 0); const c = cyl(g, 0.105, 0.105, 0.01, '#6b3f26', 0, 0.121, 0); c.visible = !!full; const w = cyl(g, 0.107, 0.107, 0.004, '#fff1e0', 0, 0.124, 0); w.visible = !full; g.userData = { c, w }; ball(g, 0.045, '#fffaf0', 0, 0.0, 0.112, 1, 1, 0.3); return g; };

      /* living room: butter-yellow check wall, coral sofa */
      const L = room(X.liv, '#f5cf74', '#b98262', 'check');
      const sofa = new T.Group(); sofa.position.set(1.0, 0, -0.55); L.add(sofa); const sc = '#e8846f', sd = '#d4705d';
      box(sofa, 2.5, 0.32, 1.0, sd, 0, 0.2, 0, 0.1); box(sofa, 2.5, 1.0, 0.32, sc, 0, 0.72, -0.42, 0.14); for (const k of [-1, 1]) { box(sofa, 0.32, 0.72, 1.04, sc, k * 1.27, 0.4, 0.01, 0.14); box(sofa, 1.06, 0.16, 0.86, sc, k * 0.55, 0.4, 0.08, 0.07); }
      const ck = new T.Group(); ck.scale.setScalar(0.85); ck.position.set(0.08, 3.12, -1.44); L.add(ck); const cr = cyl(ck, 0.4, 0.4, 0.08, '#3f8f8a', 0, 0, 0); cr.rotation.x = PI / 2; const cf = cyl(ck, 0.33, 0.33, 0.03, '#fffaf0', 0, 0, 0.04); cf.rotation.x = PI / 2; for (let i = 0; i < 12; i++) ball(ck, i % 3 ? 0.014 : 0.026, '#5a4a4a', 0.27 * Math.sin(i * PI / 6), 0.27 * Math.cos(i * PI / 6), 0.06, 1, 1, 0.4); const hh = new T.Group(), mh = new T.Group(); box(hh, 0.035, 0.17, 0.02, '#5a4a4a', 0, 0.08, 0.07, 0.01); box(mh, 0.028, 0.24, 0.02, '#e8505b', 0, 0.11, 0.085, 0.01); hh.rotation.z = -1.2; ck.add(hh, mh);
      const plant = new T.Group(); plant.position.set(-1.85, 0, -0.95); L.add(plant); cyl(plant, 0.27, 0.2, 0.42, '#fff1e0', 0, 0.21, 0); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.1 + 0.022 * i, o = ball(plant, 0.17, i % 2 ? '#4f9e72' : '#68b585', r * Math.cos(a), 0.62 + (9 - i) * 0.09, r * Math.sin(a), 0.55, 1.7, 0.3); o.rotation.set(0.25 * Math.sin(a), -a, -0.45 * Math.cos(a)); }
      cyl(L, 1.9, 1.9, 0.03, '#3f8f8a', -0.1, 0.016, 1.3); cyl(L, 1.6, 1.6, 0.034, '#57aaa3', -0.1, 0.018, 1.3);
      /* what mom finds in s6: empty cushion, empty mug, crayons on the rug */
      const left = new T.Group(); L.add(left); const mg0 = mug(false); mg0.position.set(0.72, 0.605, -0.2); left.add(mg0); [['#3f7fd0', 0.55, 1.15, 0.5], ['#5fae7b', 1.15, 1.4, -0.6], ['#e8505b', 1.0, 0.85, 1.4]].forEach(([c, x, z, r]) => { const o = crayon(c); o.position.set(x, 0.08, z); o.rotation.set(PI / 2, 0, r); left.add(o); });

      /* the child's room */
      const K = room(X.kid, '#9cc7ea', '#cf9a6d', 'star');
      const shelf = new T.Group(); shelf.position.set(-1.2, 0, -1.15); K.add(shelf); box(shelf, 1.6, 1.1, 0.5, '#fff1dc', 0, 0.56, 0, 0.05); for (const a of [-0.38, 0.38]) for (const b of [0.8, 0.32]) box(shelf, 0.66, 0.4, 0.05, '#e3c49c', a, b, 0.24, 0.04); box(shelf, 0.34, 0.24, 0.12, '#e8505b', -0.38, 0.74, 0.28, 0.04); ball(shelf, 0.14, '#f2b632', 0.38, 0.76, 0.3, 1, 1, 0.6); box(shelf, 0.4, 0.2, 0.12, '#5fae7b', -0.38, 0.24, 0.28, 0.04); box(shelf, 0.26, 0.28, 0.12, '#8d7bb5', 0.38, 0.28, 0.28, 0.04);
      const bed = new T.Group(); bed.position.set(1.55, 0, -0.75); K.add(bed); box(bed, 1.9, 0.3, 1.2, '#f2b98a', 0, 0.2, 0, 0.08); box(bed, 1.8, 0.24, 1.12, '#fffaf0', 0, 0.42, 0, 0.1); box(bed, 1.25, 0.2, 1.16, '#ef8f86', 0.3, 0.5, 0, 0.09); box(bed, 0.16, 1.0, 1.24, '#f2b98a', -0.95, 0.5, 0, 0.08); box(bed, 0.42, 0.18, 0.8, '#ffe08a', -0.6, 0.6, 0, 0.09);
      cyl(K, 1.75, 1.75, 0.03, '#ef8f86', 0.3, 0.016, 1.0); cyl(K, 1.45, 1.45, 0.034, '#f7b3a8', 0.3, 0.018, 1.0);
      [['#3f7fd0', 1.75, 1.35, 0.4], ['#f2b632', 1.5, 1.72, -0.3], ['#5fae7b', 0.15, 1.9, 0.7]].forEach(([c, x, z, r]) => { box(K, 0.24, 0.24, 0.24, c, x, 0.155, z, 0.04).rotation.y = r; });

      /* the wall */
      const W = room(X.wall, '#fbe9cf', '#a9784f'); const wax = (c, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; };
      const art = (w, h, x, y, fn) => { const t = FAM.tex(Math.round(w * 340), Math.round(h * 340), (c, a, b) => fn(c, a, b)), o = new T.Mesh(new T.PlaneGeometry(w, h), FAM.mat('#ffffff', 0.95, { map: t, transparent: true, depthWrite: false })); o.position.set(x, y, -1.485); o.receiveShadow = true; W.add(o); return o; };
      const blob = (c, a, b, r, n, wob) => { c.beginPath(); for (let i = 0; i <= n * 24; i++) { const q = i / 24 * 2 * PI, rr = r * (1 + wob * Math.sin(q * 2.6 + 1) + wob * 0.6 * Math.sin(q * 0.7)); c.lineTo(a + rr * Math.cos(q) + i * 0.05, b + rr * 0.9 * Math.sin(q)); } c.stroke(); };
      const low = [
        art(0.9, 0.8, -1.75, 1.05, (c, w, h) => { wax(c, '#f2a416', 13); blob(c, w / 2, h / 2, w * 0.2, 3, 0.09); for (let i = 0; i < 9; i++) { const a = i * 0.7; c.beginPath(); c.moveTo(w / 2 + w * 0.28 * Math.cos(a), h / 2 + w * 0.28 * Math.sin(a)); c.lineTo(w / 2 + w * 0.4 * Math.cos(a + 0.12), h / 2 + w * 0.39 * Math.sin(a + 0.12)); c.stroke(); } }),
        art(1.5, 0.7, 0.55, 0.62, (c, w, h) => { wax(c, '#e8505b', 13); c.beginPath(); for (let i = 0; i <= 200; i++) { const u = i / 200; c.lineTo(w * (0.07 + 0.86 * u) + 30 * Math.sin(u * 44), h * (0.5 + 0.3 * Math.cos(u * 44) * (0.7 + 0.3 * Math.sin(u * 9)))); } c.stroke(); }),
        art(1.0, 0.95, 0.35, 1.3, (c, w, h) => { wax(c, '#5fae7b', 13); blob(c, w * 0.5, h * 0.34, w * 0.17, 1.1, 0.06); c.beginPath(); c.moveTo(w * 0.5, h * 0.52); c.lineTo(w * 0.47, h * 0.78); c.lineTo(w * 0.33, h * 0.94); c.moveTo(w * 0.47, h * 0.78); c.lineTo(w * 0.63, h * 0.92); c.moveTo(w * 0.24, h * 0.52); c.lineTo(w * 0.5, h * 0.64); c.lineTo(w * 0.8, h * 0.5); c.stroke(); c.fillStyle = '#5fae7b'; for (const a of [0.44, 0.56]) { c.beginPath(); c.arc(w * a, h * 0.31, 8, 0, 7); c.fill(); } c.lineWidth = 8; c.beginPath(); c.arc(w * 0.5, h * 0.35, 22, 0.3, 2.8); c.stroke(); }),
        art(1.3, 0.6, -1.5, 0.5, (c, w, h) => { wax(c, '#8d7bb5', 13); blob(c, w * 0.42, h * 0.5, w * 0.17, 5, 0.18); c.beginPath(); c.moveTo(w * 0.62, h * 0.7); c.lineTo(w * 0.72, h * 0.25); c.lineTo(w * 0.8, h * 0.75); c.lineTo(w * 0.92, h * 0.3); c.stroke(); }),
      ];
      low.push(art(1.0, 1.2, 1.98, 0.95, (c, w, h) => { wax(c, '#ee7f9b', 13); blob(c, w * 0.45, h * 0.3, w * 0.24, 4, 0.14); c.beginPath(); for (let i = 0; i <= 120; i++) { const u = i / 120; c.lineTo(w * 0.45 + w * 0.3 * Math.sin(u * 30), h * (0.52 + 0.42 * u)); } c.stroke(); }), art(1.2, 0.5, -0.7, 1.42, (c, w, h) => { wax(c, '#e8505b', 13); c.beginPath(); for (let i = 0; i <= 14; i++) c.lineTo(w * (0.06 + 0.88 * i / 14), h * (i % 2 ? 0.2 : 0.8 - 0.02 * i)); c.stroke(); }));
      const growT = FAM.tex(512, 256, (c) => { wax(c, '#3f7fd0', 16); c.beginPath(); for (let i = 0; i <= 160; i++) { const u = i / 160; c.lineTo(24 + 464 * u + 26 * Math.sin(u * 50), 128 + 74 * Math.cos(u * 50)); } c.stroke(); }), grow = new T.Mesh(new T.PlaneGeometry(1, 0.42), FAM.mat('#ffffff', 0.95, { map: growT, transparent: true, depthWrite: false })); grow.geometry.translate(0.5, 0, 0); grow.position.set(-0.95, 0.5, -1.482); W.add(grow);
      /* the grown-up's part: too high and too well spelled */
      const love = art(2.1, 0.78, -0.72, 2.42, () => {}), drawLove = () => { const cv = love.material.map.image, c = cv.getContext('2d'), h = cv.height; c.clearRect(0, 0, cv.width, h); c.fillStyle = c.strokeStyle = '#2f6fc4'; c.font = '600 164px Kanit,sans-serif'; c.textBaseline = 'alphabetic'; c.lineWidth = 7; c.lineJoin = 'round'; let x = 14; [['รั', -0.05, 4], ['ก', 0.04, -6], ['แ', -0.03, 5], ['ม่', 0.05, 0], ['น', -0.06, 8], ['ะ', 0.05, -4]].forEach(([s, r, dy]) => { const w = c.measureText(s).width; c.save(); c.translate(x + w / 2, h * 0.76 + dy); c.rotate(r); c.fillText(s, -w / 2, 0); c.strokeText(s, -w / 2, 0); c.restore(); x += w + 5; });
        c.fillStyle = '#e8505b'; const a = Math.min(x + 82, cv.width - 62), b = h * 0.5; c.beginPath(); c.moveTo(a, b + 48); c.bezierCurveTo(a - 88, b - 10, a - 46, b - 66, a, b - 22); c.bezierCurveTo(a + 46, b - 66, a + 88, b - 10, a, b + 48); c.fill(); love.material.map.needsUpdate = true; };
      love.scale.setScalar(0.93); love.position.x = -0.79; drawLove(); if (document.fonts && document.fonts.load) document.fonts.load('600 100px Kanit', 'รักแม่นะ').then(drawLove, () => {});
      const crF = new T.Group(); W.add(crF); [['#e8505b', 0.35, 1.0, 0.5], ['#f2a416', 0.05, 1.35, -0.7], ['#5fae7b', 0.5, 1.5, 1.3]].forEach(([c, x, z, r]) => { const o = crayon(c); o.position.set(x, 0.046, z); o.rotation.set(PI / 2, 0, r); crF.add(o); });

      /* cast + held things */
      const mom = FAM.make('mom'), dad = FAM.make('dad'), nana = FAM.make('nana'); for (const o of [mom, dad, nana]) { o.rotation.order = 'YXZ'; scene.add(o); }
      const mg = mug(true); dad.userData.up.add(mg); const cD = crayon('#2f6fc4'); dad.userData.up.add(cD); const cN = crayon('#3f7fd0'); nana.userData.up.add(cN); const ted = teddy(); nana.userData.up.add(ted);
      const steam = []; for (let i = 0; i < 6; i++) { const o = FAM.ball(0.06, FAM.mat('#ffffff', 1, { transparent: true, depthWrite: false })); o.castShadow = false; scene.add(o); steam.push(o); }
      const puffs = []; for (let i = 0; i < 9; i++) { const o = FAM.ball(0.13, FAM.mat('#fff6e6', 1, { transparent: true })); o.castShadow = false; scene.add(o); puffs.push(o); }
      return { key, hemi, mh, left, low, love, grow, mom, dad, nana, mg, cD, cN, ted, steam, puffs, crF };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), M = s.mom, D = s.dad, N = s.nana, t0 = at(b), S = b === 's2' || b === 's3' ? X.kid : b === 's5' || b === 's7' || b === 's8' ? X.wall : X.liv;
      for (const o of [M, D, N, s.mg, s.cD, s.cN, s.ted, s.left]) o.visible = false; s.steam.forEach((o) => (o.visible = false)); s.puffs.forEach((o) => (o.visible = false)); s.mh.rotation.z = -t * 0.4;
      const put = (g, x, y, z, ry, rz) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, rz || 0); };
      const cheeks = (g) => { const u = g.userData; return { 1: [0.74, u.hy - 0.27, 0.38, 1, -0.6, 0.1], '-1': [0.74, u.hy - 0.27, 0.38, 1, -0.6, 0.1] }; };
      const puff = (x, z, a) => s.puffs.forEach((o, i) => { const u = (t - a - i * 0.05) / 0.6; o.visible = u > 0 && u < 1; if (!o.visible) return; o.position.set(x + (i % 3) * 0.12 - i * 0.04, 0.14 + 0.35 * u * (0.5 + (i % 4) * 0.25), z + 0.15 * Math.sin(i * 2)); o.scale.setScalar(0.5 + 0.9 * u); o.material.opacity = 0.85 * (1 - u); });
      /* dad on the sofa with his coffee */
      const coffee = (k, talk) => {
        put(D, 1.0, FAM.seat(D, 0.48), -0.3, -0.05); D.userData.setExpr('happy'); const y = mix(0.4, 0.5, k), z = mix(0.46, 0.5, k); s.mg.visible = true; s.mg.userData.c.visible = true; s.mg.userData.w.visible = false; s.mg.position.set(0, y, z); s.mg.rotation.set(0, 0, 0);
        D.userData.tick(t, null, { legs: 'sit', talk, head: [mix(0.02, 0.16, k), 0, 0.05 * Math.sin(t * 1.6)], arm: { 1: [0.17, y, z - 0.02], '-1': [0.17, y, z - 0.02] } });
        D.updateMatrixWorld(true); s.steam.forEach((o, i) => { const u = (t * 0.45 + i / 6) % 1, v = D.userData.up.localToWorld(V3(0.24 + 0.05 * Math.sin(u * 6 + i), y + 0.16 + u * 0.55, z + 0.32)); o.visible = true; o.position.copy(v); o.material.opacity = 0.5 * Math.sin(u * PI); o.scale.setScalar(0.6 + 0.9 * u); });
      };
      if (b === 'cover' || b === 's1') {
        coffee(0); M.userData.setExpr('normal');
        if (b === 'cover') { put(M, -0.88, 0, 0.75, 0.1); M.userData.tick(t, null, { open: true, head: [-0.04, 0.08, 0.03 * Math.sin(t * 18) * (t < 0.5 ? 0 : 1)], arm: cheeks(M) }); }
        else {
          const g = U.clamp((t - RUN) / 0.75), tn = ease(RUN - 0.22, RUN, t), hear = ease(t0 + 0.1, t0 + 0.5, t), x = -0.88 - 0.12 * tn * (1 - ease(0, 0.3, g)) + 5.4 * g * g;
          put(M, x, g > 0 ? 0.07 * Math.abs(Math.sin(t * 20)) : 0, mix(0.75, 1.45, ease(0, 0.25, g)), mix(0.1, 1.25, tn), 0); if (g > 0) M.userData.up.rotation.x = 0.22; else M.userData.up.rotation.x = 0;
          M.userData.tick(g > 0 ? t * 2.1 : t, null, g > 0 ? { legs: 'walk', open: true, head: [-0.12, 0, 0] } : { head: [0, mix(0.08, 0.3, hear), 0.13 * hear], arm: { 1: [mix(0.42, 0.78, hear), mix(0.1, M.userData.hy - 0.05, hear), mix(0.1, 0.28, hear), 1, -0.6, 0.1] } });
          puff(-0.75, 1.0, RUN);
        }
      } else if (b === 's2' || b === 's3') {
        const x = b === 's2' ? mix(-4.6, -1.0, 1 - Math.pow(1 - U.clamp((t - t0) / 0.65), 2)) : -1.0, mv = b === 's2' && t < t0 + 0.6, br = b === 's2' ? ease(t0 + 0.3, t0 + 0.6, t) * (1 - ease(t0 + 0.65, t0 + 1.0, t)) : 0, up = b === 's3' ? ease(WAKE, WAKE + 0.25, t) : 0;
        put(M, S + x, 0, 0.65, mix(1.1, 0.55, ease(t0 + 0.5, t0 + 0.9, b === 's2' ? t : t0 + 9))); M.userData.up.rotation.x = -0.16 * br; if (br > 0.05) puff(S - 0.9, 0.9, t0 + 0.45);
        const ouch = b === 's3' && t > WAKE + 0.55; M.userData.setExpr(ouch ? 'pain' : 'normal');
        M.userData.tick(mv ? t * 2.1 : t, null, mv ? { legs: 'walk', open: true } : ouch ? { open: false } : { open: b === 's2' && t < t0 + 1.0, head: [0.14, 0.12, 0], arm: { 1: [0.06, 0.4, 0.36], '-1': [0.1, 0.33, 0.36] } });
        const j = up >= 1 ? 0.16 * Math.abs(Math.sin((t - WAKE - 0.25) * 6)) : 0; put(N, S + 0.88, mix(FAM.seat(N, 0.035), 0, up) + j, 0.95, -0.25); N.userData.up.rotation.x = 0.1 * (1 - up); N.userData.setExpr(up > 0.9 ? 'happy' : 'normal'); s.ted.visible = true; s.ted.position.set(0, 0.1, 0.39); s.ted.rotation.set(0, 0, 0.05 * Math.sin(t * 5) * up);
        N.userData.tick(t, null, { legs: up > 0.5 ? 'stand' : 'sit', down: up < 0.3, talk: up > 0.9 && t < WAKE + 1.5, head: [mix(0.26 + 0.05 * Math.sin(t * 1.8), -0.08, up), 0, mix(0.16, 0, up)], arm: { 1: [0.13, 0.15, 0.33], '-1': [0.13, 0.15, 0.33] } });
      } else if (b === 's4') coffee(ease(P('s4', 0.4), P('s4', 0.6), t), t > TM('s4', 0, 0.3) - 0.75 && t < TM('s4', 0, 0.3) + 0.7);
      else if (b === 's5') {
        s.love.visible = false; s.crF.visible = true; const tn = ease(RUIN + 0.75, RUIN + 1.15, t), g = U.clamp((t - t0) / (RUIN + 0.5 - t0));
        s.low.forEach((o) => (o.visible = true)); s.grow.visible = true; s.grow.scale.x = Math.max(0.01, g); s.grow.material.map.repeat.x = Math.max(0.01, g);
        const hx = -0.95 + g, wig = 0.12 * Math.sin(t * 22) * (g < 1 && tn === 0 ? 1 : 0); put(N, S + mix(-1.5, -0.5, g) - 0.2 * tn, 0, mix(-0.62, 0.2, tn), mix(PI, 0.25, tn)); N.userData.setExpr(tn > 0.6 ? 'happy' : 'normal');
        /* while drawing the hand sits behind the crayon, tip on the wall */
        N.updateMatrixWorld(true); const h = N.userData.up.worldToLocal(V3(S + hx, 0.5 + wig, -1.19)), hold = [0.52, 0.26, 0.36], q = [0, mix(h.y, hold[1], tn), mix(h.z, hold[2], tn)], k = -1;
        const sx = mix(-h.x, hold[0], tn); N.userData.tick(t, null, { reach: 1.9, head: [mix(-0.05, -0.05, tn), 0, 0], arm: { [k]: [sx, q[1], q[2], 1, -0.4, 0] } });
        s.cN.visible = true; s.cN.position.set(-sx, q[1] + 0.12 * tn, q[2] + mix(0.1, 0.04, tn)); s.cN.rotation.set(mix(PI / 2, 0.2, tn), 0, 0.3 * tn);
        const w = ease(t0 + 0.05, t0 + 1.0, t); put(D, S + mix(3.9, 1.28, w), 0, 0.05, mix(-1.1, -0.35, ease(t0 + 0.95, t0 + 1.4, t))); const sh = t > RUIN; D.userData.setExpr(t > RUIN + 1.5 ? 'pain' : 'normal'); s.mg.visible = true; s.mg.userData.c.visible = false; s.mg.userData.w.visible = true;
        s.mg.position.set(0, 0.36, 0.46); s.mg.rotation.set(0, 0, 0); D.userData.tick(t, null, { legs: w < 1 ? 'walk' : 'stand', open: sh, head: [0.06, sh ? -0.18 : 0, 0], arm: { 1: [0.17, 0.36, 0.44], '-1': [0.17, 0.36, 0.44] } });
      } else if (b === 's6') {
        s.left.visible = true; const w = ease(t0 + 0.05, t0 + 1.2, t), lk = Math.sin((t - t0 - 1.3) * 2.2) * ease(t0 + 1.2, t0 + 1.6, t) * (1 - ease(P('s6', 0.62), P('s6', 0.7), t)), fear = ease(P('s6', 0.66), P('s6', 0.72), t);
        put(M, mix(-3.6, -0.62, w), w < 1 ? 0.03 * Math.abs(Math.sin(t * 9)) : 0, 0.8, mix(1.1, 0.12, ease(t0 + 1.0, t0 + 1.4, t))); M.userData.up.rotation.x = 0; M.userData.setExpr('normal');
        M.userData.tick(t, null, { legs: w < 1 ? 'walk' : 'stand', open: fear > 0.5, head: [0.05 - 0.08 * fear, 0.42 * lk, 0], arm: fear > 0 ? { 1: [mix(0.42, 0.74, fear), mix(0.1, M.userData.hy - 0.27, fear), mix(0.1, 0.38, fear), 1, -0.6, 0.1], '-1': [mix(0.42, 0.74, fear), mix(0.1, M.userData.hy - 0.27, fear), mix(0.1, 0.38, fear), 1, -0.6, 0.1] } : null });
      } else {
        s.love.visible = true; s.low.forEach((o) => (o.visible = true)); s.grow.visible = true; s.grow.scale.x = s.grow.material.map.repeat.x = 1; s.crF.visible = true;
        const pt = b === 's7' ? ease(SAY - 0.25, SAY + 0.05, t) : 1 - ease(PULL + 0.9, PULL + 1.3, t), back = b === 's8' ? ease(PULL + 0.45, PULL + 0.75, t) : 0;
        put(D, S + 1.28, 0, 0.0, -0.12); D.userData.setExpr(b === 's8' && t > PULL + 1.1 ? 'sad' : 'normal'); s.cD.visible = true; const hd = [0.44, 0.34, 0.32]; s.cD.position.set(hd[0], hd[1] + 0.13, hd[2] + 0.03); s.cD.rotation.set(0, 0, -0.12);
        const rest = [0.44, 0.08, 0.14]; D.userData.tick(t, null, { talk: b === 's7' && t > SAY && t < end('s7') - 0.5, head: [0.03, b === 's7' ? -0.12 : 0, 0], arm: { 1: hd, '-1': [mix(rest[0], 0.92, pt), mix(rest[1], 0.46, pt), mix(rest[2], 0.34, pt), 0.2, -1, 0] } });
        put(N, S - 0.82, 0, 0.1, 0.12); N.userData.setExpr(back > 0.5 ? 'happy' : 'normal'); const hn = [0.52, 0.26, 0.36]; s.cN.visible = true; s.cN.position.set(-hn[0], hn[1] + 0.12, hn[2] + 0.04); s.cN.rotation.set(0.2, 0, 0.3);
        N.userData.tick(t, null, { talk: back > 0.9 && t < PULL + 1.6, head: [-0.06, 0.2 * back, 0], arm: { '-1': hn, 1: [mix(0.32, 0.6, back), mix(0.08, 0.44, back), mix(0.1, 0.22, back), 0.2, -1, 0] } });
      }
      const cozy = b === 's4' ? 1.05 : b === 's6' ? 0.86 : 1; s.key.position.set(S - 3.6, 6.2, 6); s.key.target.position.set(S, 0.6, 0); s.key.intensity = 0.92 * cozy; s.key.color.copy(FAM.col(b === 's6' ? '#ffe9e0' : '#fff0da')); s.hemi.intensity = 0.72;
      VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#f5cf74', '#b98262'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const bubble = (str, o, yy, t0, t1, dx, col) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.2); if (a <= 0) return; let [x, y] = Array.isArray(o) ? o : wp(o, yy); const tx0 = x; y -= 74; x += dx || 0; g.save(); g.globalAlpha = a; g.font = '600 52px Kanit,sans-serif'; const w = g.measureText(str).width + 64, h = 96; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
        g.shadowColor = 'rgba(70,20,10,.28)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col || '#3b2020'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const chip = (ok, str, y, t0, t1) => { const a = U.clamp((t - t0) / 0.12) * U.clamp((t1 - t) / 0.2); if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = '800 62px Kanit,sans-serif'; const w = g.measureText(str).width + 190, h = 112, x = 525, k = 0.7 + 0.3 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y); g.scale(k, k); g.shadowColor = 'rgba(70,20,10,.3)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.fillStyle = '#fffaf2'; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 56); g.fill(); g.shadowColor = 'transparent'; const cx = -w / 2 + 62; g.fillStyle = ok ? '#3fa66b' : '#e0485a'; g.beginPath(); g.arc(cx, 0, 38, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 11; g.lineCap = g.lineJoin = 'round'; g.beginPath(); if (ok) { g.moveTo(cx - 17, 1); g.lineTo(cx - 4, 14); g.lineTo(cx + 18, -13); } else { g.moveTo(cx - 14, -14); g.lineTo(cx + 14, 14); g.moveTo(cx + 14, -14); g.lineTo(cx - 14, 14); } g.stroke(); g.fillStyle = '#3b2020'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(str, cx + 62, 4); g.restore(); };
      const nh = S.nana.userData.head, dh = S.dad.userData.head;
      if (b === 's2' || (b === 's3' && t < WAKE)) { const [x, y] = wp(nh, 0.62); for (let i = 0; i < 3; i++) { const u = (t * 0.5 + i / 3) % 1; g.save(); g.globalAlpha = Math.sin(u * PI) * U.clamp((t - at('s2') - 0.4) / 0.3); g.font = '800 ' + Math.round(44 + 34 * u) + 'px Kanit,sans-serif'; g.fillStyle = '#ffffff'; g.strokeStyle = '#4a6f9c'; g.lineWidth = 10; g.lineJoin = 'round'; g.textAlign = 'center'; const a = x + 50 + 70 * u + 12 * Math.sin(u * 9), c = y - 20 - 130 * u; g.strokeText('z', a, c); g.fillText('z', a, c); g.restore(); } }
      if (b === 's3') { bubble('ตื่นแล้ว! เล่นๆๆ', nh, 0.86, WAKE + 0.2, end('s3') - 0.1, -30, '#d5404c'); chip(1, 'บ้านรอด', 480, CH3, end('s3')); chip(0, 'แม่ไม่รอด', 612, CH3 + 0.45, end('s3')); }
      if (b === 's4') { const a = P('s4', 0.72); if (t > a) { const q = Math.sin((t - a) * 24) * 6; g.save(); g.globalAlpha = U.clamp((t - a) / 0.2); g.translate(205, 985 + q); g.rotate(-0.12); g.font = '800 60px Kanit,sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#fffaf2'; g.fillStyle = '#2f6fc4'; g.strokeText('ขีด ๆ ๆ', 0, 0); g.fillText('ขีด ๆ ๆ', 0, 0); g.restore(); } }
      if (b === 's5') { chip(1, 'พ่อรอด', 480, CH5, end('s5')); chip(0, 'ผนังไม่รอด', 612, CH5 + 0.45, end('s5')); }
      if (b === 's7') bubble('ลูกวาดครับแม่', dh, 0.98, SAY - 0.05, end('s7'), -60, '#3f6fb5');
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.1, y: 330, instant: true, lines: [[92, ['ลูกเงียบไป 5 นาที', '#ffe08a']], [62, ['บ้านคุณ ใครวิ่งก่อน?', '#fff']]] },
      { t0: at('s1') + 0.1, t1: end('s1') - 0.15, y: 330, lines: [[92, ['แบบแม่', '#ffe08a']], [62, ['เงียบปุ๊บ วิ่งปั๊บ', '#fff']]] },
      { t0: at('s2') + 0.35, t1: end('s2') - 0.05, y: 360, lines: [[76, ['อ้าว… ลูกแค่หลับ', '#fff']]] },
      { t0: at('s3') + 0.1, t1: CH3 - 0.15, y: 330, lines: [[62, ['ตื่นเพราะ', '#fff']], [80, ['เสียงแม่วิ่ง', '#ffe08a']]] },
      { t0: at('s4') + 0.15, t1: TM('s4', 1, 0.42) - 0.1, y: 330, lines: [[92, ['แบบพ่อ', '#ffe08a']], [62, ['เงียบดีจัง…', '#fff']]] },
      { t0: TM('s4', 1, 0.42), t1: end('s4') - 0.15, y: 330, lines: [[62, ['กาแฟแก้วแรกในรอบ 2 ปี', '#fff']], [84, ['ที่ยังร้อนอยู่', '#ffe08a']]] },
      { t0: at('s5') + 0.25, t1: CH5 - 0.15, y: 330, lines: [[62, ['กาแฟหมดแก้ว', '#fff']], [80, ['ผนังก็หมดสภาพ', '#ffe08a']]] },
      { t0: TM('s6', 0, 0.3), t1: TM('s6', 1, 0.66) - 0.08, y: 330, lines: [[70, ['เงียบทั้งลูก', '#fff']], [70, ['เงียบทั้งพ่อ', '#fff']]] },
      { t0: TM('s6', 1, 0.66), t1: end('s6') - 0.1, y: 350, lines: [[96, ['น่ากลัวกว่า', '#ffe08a']]] },
      { t0: at('s8') + 0.15, t1: PULL - 0.08, y: 330, lines: [[84, ['ลูก 2 ขวบ', '#ffe08a']], [66, ['เขียนคำว่า…', '#fff']]] },
      { t0: PULL, t1: end('s8'), y: 350, lines: [[88, ['ยังไม่เป็นค่ะพ่อ', '#ffe08a']]] },
    ],
    trans: ['s4', 's6'].map((id) => ({ t: at(id) - 0.3, dur: 0.6, type: 'iris', color: '#ffb8a0' })),
    audio: [[0.2, 'clock', { n: 5 }], [at('s1') + 0.1, 'clock', { n: 2 }], [RUN, 'run', { n: 8 }], [RUN, 'whoosh'], [at('s2') + 0.45, 'skid'], [WAKE, 'boing'], [WAKE + 0.4, 'giggle'], [CH3, 'ding'], [CH3 + 0.45, 'nope'], [P('s4', 0.72), 'scrib', { n: 9 }], [at('s5') + 0.1, 'scrib', { n: 14 }], [at('s5') + 0.1, 'steps', { n: 3 }], [CH5, 'ding'], [CH5 + 0.45, 'nope'], [at('s6') + 0.1, 'steps', { n: 4 }], [at('s6') + 1.5, 'clock', { n: 5 }], [at('s7') + 0.02, 'thump'], [PULL + 0.1, 'whoosh'], [PULL + 0.6, 'boing'], [PULL + 1.3, 'giggle']],
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, at('s4') - 0.1, CK.MUSIC.CUTE), CK.musicBed(at('s4'), at('s5'), CK.MUSIC.WARM), CK.musicBed(at('s5'), at('s6') - 0.1, CK.MUSIC.OOPS), CK.musicBed(PULL + 0.6, DUR - 1.4, CK.MUSIC.CUTE)],
  });
})();
