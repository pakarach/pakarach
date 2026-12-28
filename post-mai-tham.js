/* พ่อแม่หัวจะปวด — ถ้ามีคนโพสต์รูปเราตอนหลับ โดยไม่ถาม? (ask, format ถ้าเป็นเราล่ะ, voice Laomedeia, kit-family; 29 Dec 2026)
   Sources: Moser, Chen & Schoenebeck 2017, "Parents' and Children's Preferences about Parents Sharing about Children on Social Media", CHI 2017: 331 US parent-child pairs, children 10-17, survey.
     Children: fine with sports, family, achievements; not fine with embarrassing, in-trouble or private content; want to be asked "sometimes". Parents report asking less than they think they should. Differences are small; the paper's tables disagree on one mean, so the clip shows direction only, no scores.
     C.S. Mott Children's Hospital National Poll, March 2015 (US parents of children 0-4): 72% rate social media useful for feeling "not alone".
   Build: node build.js post-mai-tham.js post-mai-tham.html --kit clay,family --title "ถ้ามีคนโพสต์รูปเราตอนหลับ โดยไม่ถาม?" --data reel=docs/family/safe.json --data vo=vo-post-mai-tham.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 4.4], ['s1', 7], ['s2', 6], ['s3', 10], ['s4', 7], ['s5', 8], ['s6', 6], ['s7', 6], ['s8', 6], ['s9', 8], ['s10', 9], ['end', 1.6]];
  if (DATA.vo) { const add = { s2: 0.4, s6: 0.4, s7: 0.2, s9: 0.3, s10: 1.9 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.6 + (add[id] || 0); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const P = (id, f) => at(id) + B.dur(id) * f, TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const X = { home: 0, ph: 40, peg: 80, line: 120, step: 160, bar: 200 };
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's10';
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const m = (id, n) => Array.from({ length: n }, (_, i) => TM(id, i, (i + 1) / (n + 1)));
  const M1 = m('s1', 3), M2 = m('s2', 2), M3 = m('s3', 3), M4 = m('s4', 3), M5 = m('s5', 4), M6 = m('s6', 3), M7 = m('s7', 3), M8 = m('s8', 3), M9 = m('s9', 3), M10 = m('s10', 3);
  const CUT3 = M3[1] - 0.45, SNAP = 1.35, SW2 = at('s2') + 1.45, SW10 = M10[1] - 0.15;
  const SH = {
    cover: [FW(0.0, 0.2, 4.75, 2.75, 0.06), FW(0.05, 0.2, 4.55, 2.72, 0.06)],
    s1: [FW(X.ph, 0.6, 5.03, 2.48, 0.03, -0.03), FW(X.ph, 0.6, 4.88, 2.52, 0.03, 0.02)],
    s2: [FW(X.ph, 0.6, 4.88, 2.52, 0.03, 0.02), FW(X.ph, 0.6, 4.78, 2.54, 0.03, -0.02)],
    s4: [FW(X.peg + 0.12, 0.2, 5.5, 1.8, 0.42), FW(X.peg + 0.12, 0.2, 5.7, 1.85, 0.42)],
    s5: [FW(X.line, 0, 5.1, 2.4, 0.04), FW(X.line, 0, 4.95, 2.38, 0.04)],
    s6: [FW(X.line, 0, 4.95, 2.38, 0.04), FW(X.line, 0, 5.05, 2.39, 0.04)],
    s7: [FW(X.step + 0.12, 0.3, 5.6, 1.9, 0.12), FW(X.step + 0.12, 0.3, 5.5, 1.88, 0.12)],
    s8: [FW(X.bar + 0.05, 0.2, 5.0, 1.87, 0.07), FW(X.bar + 0.05, 0.2, 4.9, 1.86, 0.07)],
    s9: [FW(X.ph, 0.6, 4.98, 2.49, 0.03, -0.03), FW(X.ph, 0.6, 4.83, 2.53, 0.03, 0.03)],
    s10: [FW(X.ph, 0.6, 4.83, 2.53, 0.03, 0.03), FW(X.ph, 0.6, 4.98, 2.49, 0.03, -0.01)],
  };
  const S3 = [FW(0.75, 0.1, 4.3, 2.62, 0.07), FW(0.75, 0.1, 4.1, 2.6, 0.07), FW(X.peg, 0.2, 4.9, 1.75, 0.22), FW(X.peg, 0.2, 4.7, 1.72, 0.22)];
  const CAM = []; for (const id of ORDER) { if (id === 's3') CAM.push(...[at(id), CUT3 - 0.001, CUT3, end(id) - 0.001].map((q, i) => Object.assign({ t: q }, S3[i]))); else CAM.push(Object.assign({ t: at(id) }, SH[id][0]), Object.assign({ t: end(id) - 0.001 }, SH[id][1])); }
  let CAMR = null; const wp = (o, y) => { const v = V3(0, y || 0, 0); o.localToWorld(v); v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; }, wq = (x, y, z) => { const v = V3(x, y, z).project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; };

  const au = () => VE.audio;
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.05 }));
  VE.registerSfx('paper', (t) => au().tone(t, 1500, 0.05, { f2: 900, vol: 0.025, rel: 0.08 }));
  VE.registerSfx('shutter', (t) => { au().noise(t, 0.03, { type: 'highpass', f: 2600, vol: 0.1 }); au().noise(t + 0.09, 0.04, { type: 'highpass', f: 1800, vol: 0.08 }); });

  VE.run({
    DUR, file: 'post-mai-tham', title: 'ถ้ามีคนโพสต์รูปเราตอนหลับ โดยไม่ถาม?', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'ชวนคิด', icon: 'heart', color: '#ff8fab', bg: ['#e6f0ee', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(24,34,50,.34)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene); scene.add(key.target);
      const M = (c) => (typeof c === 'string' ? FAM.mat(c, 0.75) : c);
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 48), M(c)); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, M(c), a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const room = (x, wall, floor, wain) => { const g = new T.Group(); g.position.x = x; scene.add(g); const w = new T.Mesh(new T.PlaneGeometry(16, 10), FAM.mat(wall, 0.95)); w.position.set(0, 5, -1.7); w.receiveShadow = true; g.add(w); if (wain) { box(g, 16, 1.0, 0.06, wain, 0, 0.5, -1.67, 0.02); box(g, 16, 0.09, 0.1, '#fff6ea', 0, 1.02, -1.64, 0.03); } box(g, 16, 0.14, 0.1, '#fff6ea', 0, 0.07, -1.62, 0.02); const f = new T.Mesh(new T.PlaneGeometry(16, 18), FAM.mat(floor, 0.88)); f.rotation.x = -PI / 2; f.position.set(0, 0, 7.2); f.receiveShadow = true; g.add(f); return g; };
      const pen = (c, col, lw, pts, close) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); c.stroke(); };
      const dot = (c, col, x, y, r, sx, sy) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, r * (sx || 1), r * (sy || 1), 0, 0, 7); c.fill(); };
      const face = (w, h, W, H, fn) => { const p = new T.Mesh(new T.PlaneGeometry(w, h), FAM.mat('#ffffff', 0.9, { map: FAM.tex(W, H, fn) })); return p; };

      /* living room at night */
      const L = room(X.home, '#9db8ac', '#a8745a', '#7f9d90'), sofa = new T.Group(); sofa.position.set(0.95, 0, -0.55); L.add(sofa); const sc = '#b8604f', sd = '#9c4f41';
      box(sofa, 2.3, 0.32, 1.0, sd, 0, 0.2, 0, 0.1); box(sofa, 2.3, 1.15, 0.32, sc, 0, 0.8, -0.5, 0.14); for (const k of [-1, 1]) { box(sofa, 0.3, 0.72, 1.04, sc, k * 1.2, 0.4, 0.01, 0.14); box(sofa, 0.98, 0.16, 0.86, sc, k * 0.5, 0.4, 0.08, 0.07); }
      const win = new T.Group(); win.position.set(-1.1, 2.55, -1.66); L.add(win); const sky = new T.Mesh(new T.PlaneGeometry(1.4, 1.5), new T.MeshBasicMaterial({ color: FAM.col('#33446f') })); win.add(sky); ball(win, 0.15, new T.MeshBasicMaterial({ color: FAM.col('#fff0c0') }), 0.3, 0.35, 0.02, 1, 1, 0.1).castShadow = false; for (const [w, h, x, y] of [[1.6, 0.12, 0, 0.8], [1.7, 0.14, 0, -0.8], [0.12, 1.6, -0.75, 0], [0.12, 1.6, 0.75, 0], [0.06, 1.5, 0, 0]]) box(win, w, h, 0.1, '#fff6ea', x, y, 0.05, 0.02);
      cyl(L, 0.04, 0.04, 2.1, '#6b4a3a', 2.35, 1.05, -1.1); cyl(L, 0.24, 0.26, 0.06, '#6b4a3a', 2.35, 0.03, -1.1); cyl(L, 0.2, 0.36, 0.42, FAM.mat('#ffe6b8', 0.8, { emissive: FAM.col('#ffb765'), emissiveIntensity: 0.55 }), 2.35, 2.2, -1.1);
      cyl(L, 1.9, 1.9, 0.035, '#d9a066', -0.1, 0.018, 0.9); cyl(L, 1.6, 1.6, 0.04, '#c98850', -0.1, 0.021, 0.9);

      /* the big phone: a frame with an open window, the "photo" is the real character behind it */
      const H = room(X.ph, '#8fb0c9', '#5f7f9a'), ph = new T.Group(); H.add(ph); const bz = '#2f3240', Z = 0.75;
      for (const k of [-1, 1]) box(ph, 0.16, 3.62, 0.3, bz, k * 1.35, 1.79, Z, 0.06); box(ph, 2.86, 0.18, 0.3, bz, 0, 3.52, Z, 0.07); box(ph, 2.86, 0.2, 0.3, bz, 0, 0.1, Z, 0.07); box(ph, 2.6, 0.52, 0.2, '#fffaf2', 0, 3.18, Z, 0.01); box(ph, 2.6, 0.62, 0.2, '#fffaf2', 0, 0.48, Z, 0.01);
      const head = (name, sub, col) => (c, w, h) => { c.fillStyle = '#fffaf2'; c.fillRect(0, 0, w, h); dot(c, col, 78, h / 2, 48); dot(c, '#fff', 78, h / 2 - 12, 17); dot(c, '#fff', 78, h / 2 + 32, 28, 1, 0.62); c.fillStyle = '#33302f'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = '700 54px Kanit,sans-serif'; c.fillText(name, 150, h * 0.33); c.fillStyle = '#7b7470'; c.font = '500 42px Kanit,sans-serif'; c.fillText(sub, 150, h * 0.74); };
      const hd = (a, b, c) => { const p = face(2.56, 0.5, 820, 160, head(a, b, c)); p.position.set(0, 3.18, Z + 0.105); ph.add(p); return p; };
      const heads = { mom: hd('มือถือของพ่อ', 'เมื่อคืนนี้', '#6f93b8'), kid: hd('มือถือของแม่', 'วันนี้', '#f2b632') }, years = Array.from({ length: 11 }, (_, i) => hd('มือถือของแม่', 'ธันวาคม ' + (2569 + i), '#f2b632'));
      const htS = new T.Shape(); htS.moveTo(0, -0.13); htS.bezierCurveTo(-0.21, 0, -0.13, 0.17, 0, 0.065); htS.bezierCurveTo(0.13, 0.17, 0.21, 0, 0, -0.13); const htG = new T.ExtrudeGeometry(htS, { depth: 0.03, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3 });
      const heart = (col) => FAM.mesh(new T.ExtrudeGeometry(htS, { depth: 0.03, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3 }), FAM.mat(col, 0.6)); const like = heart('#e8505b'); like.position.set(-1.02, 0.62, Z + 0.11); ph.add(like);
      const fly = Array.from({ length: 9 }, (_, i) => { const o = heart(i % 2 ? '#e8505b' : '#ff8fab'); ph.add(o); return o; });
      const back = (col, fn) => { const g = new T.Group(); ph.add(g); const w = new T.Mesh(new T.PlaneGeometry(2.98, 3.0), FAM.mat(col, 0.95)); w.position.set(0, 1.85, -1.25); g.add(w); fn(g); return g; };
      const bk = { mom: back('#9db8ac', (g) => { box(g, 2.9, 1.5, 0.3, sc, 0, 1.0, -1.02, 0.14); }), kid: back('#f0c79a', (g) => { box(g, 2.96, 0.9, 0.04, '#e0a878', 0, 0.9, -1.2, 0.02); }), nana: back('#bcd9a6', (g) => { for (const [x, y] of [[-1.0, 2.6], [1.02, 2.45], [-1.05, 1.5], [1.05, 1.35]]) ball(g, 0.13, '#fff6d8', x, y, -1.2, 1, 1, 0.2); }) };
      const fl = new T.Mesh(new T.PlaneGeometry(2.56, 2.2), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0 })); fl.position.set(0, 1.85, Z + 0.02); ph.add(fl);

      /* peg people */
      room(X.peg, '#efc6a0', '#c98f66'); const pegs = [];
      const peg = (par, col, sz) => { const g = new T.Group(), mt = FAM.mat(col, 0.7), sk = FAM.mat('#f6d3b4', 0.65); const b = FAM.mesh(new T.CylinderGeometry(0.15, 0.27, 0.6, 40), mt); b.position.y = 0.3; const h = FAM.ball(0.27, sk); h.position.y = 0.78; g.add(b, h); for (const k of [-1, 1]) { const e = FAM.ball(0.032, FAM.mat('#33302f', 0.4), 1, 1.2, 0.5); e.position.set(k * 0.09, 0.8, 0.25); g.add(e); } const cap = FAM.mesh(new T.SphereGeometry(0.285, 32, 16, 0, 2 * PI, 0, PI * 0.42), FAM.mat('#4a3428', 0.8)); cap.position.y = 0.79; cap.rotation.x = -0.25; g.add(cap); g.scale.setScalar(sz || 1); g.userData.m = mt; par.add(g); return g; };
      const ten = new T.Group(); ten.position.x = X.peg; scene.add(ten); box(ten, 4.5, 0.4, 0.8, '#b9785a', 0, 0.2, -0.75, 0.05); for (let i = 0; i < 10; i++) { const o = peg(ten, '#9aa3b5'); const r = i < 5 ? 0 : 1; o.userData.y = r ? 0.0 : 0.4; o.position.set((i % 5 - 2) * 0.86, o.userData.y, r ? 0.45 : -0.75); pegs.push(o); }
      const pr = new T.Group(); pr.position.x = X.peg; scene.add(pr); const pairs = []; const PC = ['#e07a5f', '#5f8fb8', '#7fae7a', '#d9a441', '#9a7fc0'], KC = ['#f0b6a0', '#a9cbe6', '#b9dcae', '#f0d48a', '#cbb8e6']; for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { const g = new T.Group(); const a = peg(g, PC[(i + r * 2) % 5], 1), k = peg(g, KC[(i + r * 2) % 5], 0.78); a.position.x = -0.23; k.position.set(0.3, 0, 0.1); g.position.set((i - 1.5) * 1.22 + (r % 2 ? 0.12 : -0.12), 0, 1.0 - r * 0.85); pr.add(g); pairs.push(g); }

      /* clothes line: fine to post on the front, not fine on the back */
      const Q = room(X.line, '#bcdfe6', '#8dbb7c'); const ln = new T.Group(); Q.add(ln); for (const k of [-1, 1]) cyl(ln, 0.06, 0.07, 3.0, '#a8744c', k * 2.32, 1.5, -0.1); const st = cyl(ln, 0.014, 0.014, 4.64, '#fff6ea', 0, 2.62, -0.1); st.rotation.z = PI / 2;
      const man = (c, x, y, z, shirt, o) => { o = o || {}; c.save(); c.translate(x, y); c.scale(z, z); pen(c, '#33302f', 10, [[-18, 78], [-24, 128]]); pen(c, '#33302f', 10, [[18, 78], [24, 128]]); const A = o.arm || [[-60, 40], [60, 40]]; pen(c, '#f2c19c', 17, [[-24, 18], A[0]]); pen(c, '#f2c19c', 17, [[24, 18], A[1]]); c.fillStyle = shirt; c.beginPath(); c.roundRect(-34, 0, 68, 84, 22); c.fill(); dot(c, '#f6cfae', 0, -42, 50); c.fillStyle = '#4a3428'; c.beginPath(); c.arc(0, -48, 52, PI * 1.02, PI * 1.98); c.quadraticCurveTo(0, -86, -50, -48); c.fill(); for (const k of [-1, 1]) { dot(c, '#33302f', k * 18, -38, 5.5); dot(c, 'rgba(240,110,100,.45)', k * 32, -24, 9); } c.strokeStyle = '#7a3b35'; c.lineWidth = 6; c.beginPath(); if (o.sad) c.arc(0, -8, 12, PI * 1.15, PI * 1.85); else c.arc(0, -28, 14, 0.15 * PI, 0.85 * PI); c.stroke(); c.restore(); };
      const bgd = (c, a, b, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; c.fillRect(0, h * 0.72, w, h * 0.28); };
      const lab = (c, str, w, h) => { c.fillStyle = '#fffaf2'; c.fillRect(0, h - 96, w, 96); c.fillStyle = '#33302f'; c.textAlign = 'center'; c.textBaseline = 'middle'; let f = 62; do { c.font = '700 ' + f + 'px Kanit,sans-serif'; f -= 2; } while (c.measureText(str).width > w * 0.92); c.fillText(str, w / 2, h - 46); };
      const OK = [
        (c, w, h) => { bgd(c, '#a9dcf0', '#7fc07a', w, h); man(c, 150, 230, 1.35, '#e8505b', { arm: [[-58, -14], [58, 46]] }); dot(c, '#fff', 300, 372, 38); dot(c, '#33302f', 300, 372, 13); for (let i = 0; i < 5; i++) dot(c, '#33302f', 300 + 32 * Math.cos(i * 1.257 + 0.3), 372 + 32 * Math.sin(i * 1.257 + 0.3), 6); lab(c, 'เล่นกีฬา', w, h); },
        (c, w, h) => { bgd(c, '#bfe6f5', '#f3dca2', w, h); c.fillStyle = '#58a9cf'; c.fillRect(0, h * 0.5, w, h * 0.14); dot(c, '#ffd35c', 326, 70, 34); man(c, 100, 226, 1.12, '#6f93b8', { arm: [[-52, 30], [46, 40]] }); man(c, 292, 232, 1.08, '#f2b632', { arm: [[-46, 40], [52, 30]] }); man(c, 196, 306, 0.8, '#7fd1b3', { arm: [[-58, 4], [58, 4]] }); lab(c, 'เที่ยวกับครอบครัว', w, h); },
        (c, w, h) => { bgd(c, '#f6d9e4', '#d7a7bd', w, h); man(c, 192, 270, 1.3, '#5f8fb8', { arm: [[-46, -74], [46, -74]] }); c.fillStyle = '#f2b632'; c.beginPath(); c.moveTo(142, 62); c.lineTo(242, 62); c.quadraticCurveTo(238, 128, 192, 132); c.quadraticCurveTo(146, 128, 142, 62); c.fill(); c.fillRect(182, 128, 20, 22); c.fillRect(158, 146, 68, 14); lab(c, 'น่าภูมิใจ', w, h); },
      ], NO = [
        (c, w, h) => { bgd(c, '#f7e2b8', '#d9a978', w, h); man(c, 192, 250, 1.5, '#9a7fc0', { sad: 1, arm: [[-50, 50], [50, 50]] }); for (const [x, y, r] of [[150, 214, 15], [176, 236, 11], [226, 222, 16], [240, 176, 10], [190, 292, 18], [214, 330, 13]]) dot(c, '#8a4a2f', x, y, r); lab(c, 'รูปน่าอาย', w, h); },
        (c, w, h) => { bgd(c, '#b9bfd2', '#8b90a8', w, h); man(c, 192, 282, 1.25, '#e07a5f', { sad: 1, arm: [[-40, 62], [40, 62]] }); for (const [x, y, r] of [[132, 78, 34], [176, 58, 44], [226, 66, 40], [258, 84, 28]]) dot(c, '#5b6079', x, y, r); c.fillStyle = '#ffd35c'; c.beginPath(); c.moveTo(204, 96); c.lineTo(170, 142); c.lineTo(192, 142); c.lineTo(180, 178); c.lineTo(222, 128); c.lineTo(200, 128); c.fill(); lab(c, 'ตอนโดนดุ', w, h); },
        (c, w, h) => { bgd(c, '#cfe3d3', '#93b79c', w, h); c.fillStyle = '#c2476b'; c.beginPath(); c.roundRect(88, 84, 208, 270, 20); c.fill(); c.fillStyle = '#9c3553'; c.fillRect(88, 84, 34, 270); c.strokeStyle = '#fff3df'; c.lineWidth = 16; c.beginPath(); c.arc(210, 204, 34, PI, 0); c.stroke(); c.fillStyle = '#f2b632'; c.beginPath(); c.roundRect(162, 202, 96, 78, 14); c.fill(); dot(c, '#33302f', 210, 234, 11); c.fillStyle = '#33302f'; c.fillRect(205, 236, 10, 24); lab(c, 'เรื่องส่วนตัว', w, h); },
      ];
      const cards = OK.map((f, i) => { const g = new T.Group(); g.position.set((i - 1) * 1.46, 2.62, -0.1); ln.add(g); const b = FAM.box(1.32, 1.72, 0.04, '#fffaf2', 0.02); b.position.y = -0.92; g.add(b); const a = face(1.24, 1.64, 384, 508, f), n = face(1.24, 1.64, 384, 508, NO[i]); a.position.set(0, -0.92, 0.023); n.position.set(0, -0.92, -0.023); n.rotation.y = PI; g.add(a, n); for (const k of [-1, 1]) box(g, 0.09, 0.24, 0.1, '#e8a13a', k * 0.42, -0.05, 0, 0.02); return g; });
      const bas = cyl(Q, 0.42, 0.34, 0.4, '#d9a066', 1.45, 0.2, 0.7); cyl(Q, 0.36, 0.36, 0.02, '#a8744c', 1.45, 0.405, 0.7);

      /* four answers */
      const R = room(X.step, '#cfc3e2', '#8d7bb5'); const ST = ['ไม่ต้องถาม', 'บางครั้ง', 'เกือบทุกครั้ง', 'ทุกครั้ง'].map((w, i) => { const on = i === 1, g = new T.Group(); g.position.set((i - 1.5) * 1.16, 0, 0.1); R.add(g); const b = FAM.box(1.08, 2.0, 0.9, on ? '#f2b632' : '#f3e9dc', 0.06); g.add(b); const p = face(1.0, 0.42, 400, 168, (c, W, H) => { c.fillStyle = on ? '#f2b632' : '#f3e9dc'; c.fillRect(0, 0, W, H); c.fillStyle = '#3b2a20'; c.textAlign = 'center'; c.textBaseline = 'middle'; let f = 96; do { c.font = '700 ' + f + 'px Kanit,sans-serif'; f -= 2; } while (c.measureText(w).width > W * 0.95); c.fillText(w, W / 2, H / 2); }); p.position.z = 0.455; g.add(p); g.userData = { b, p }; return g; });
      const hop = peg(R, '#5f8fb8', 1.25);

      /* should ask vs do ask */
      const Y = room(X.bar, '#e9d3b2', '#a8745a', '#d3b68d'); const bars = [['#5f8fb8', 0.45], ['#e07a5f', 1.6]].map(([c, x]) => { cyl(Y, 0.52, 0.56, 0.1, '#fff6ea', x, 0.05, 0.2); return box(Y, 0.8, 1, 0.6, c, x, 0.5, 0.2, 0.05); });

      /* cast */
      const mom = FAM.make('mom'), dad = FAM.make('dad'), kid = FAM.make('mama'), nana = FAM.make('nana'); for (const o of [mom, dad, kid, nana]) { o.rotation.order = 'YXZ'; scene.add(o); }
      const mk = () => { const g = new T.Group(); box(g, 0.19, 0.34, 0.03, '#33302f', 0, 0, 0, 0.014); const q = new T.Mesh(new T.PlaneGeometry(0.16, 0.3), new T.MeshBasicMaterial({ color: FAM.col('#dff1ff') })); q.position.z = -0.017; q.rotation.y = PI; g.add(q); ball(g, 0.022, '#8fc9ee', -0.055, 0.12, 0.016, 1, 1, 0.4); return g; };
      const mp = mk(), dp = mk(); mom.userData.up.add(mp); dad.userData.up.add(dp);
      const star = new T.Group(); { const q = new T.Shape(); for (let i = 0; i < 16; i++) { const a = i * PI / 8, r = i % 2 ? 0.07 : i % 4 ? 0.17 : 0.3; q[i ? 'lineTo' : 'moveTo'](r * Math.cos(a), r * Math.sin(a)); } star.add(new T.Mesh(new T.ShapeGeometry(q), new T.MeshBasicMaterial({ color: '#fffbe0', side: T.DoubleSide }))); scene.add(star); }
      return { key, mom, dad, kid, nana, mp, dp, star, heads, years, bk, fly, like, fl, ten, pegs, pr, pairs, cards, ST, hop, bars, ph };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), M = s.mom, D = s.dad, K = s.kid, N = s.nana, t0 = at(b); let S = X.home, inten = 0.93;
      for (const o of [M, D, K, N, s.mp, s.dp, s.star, s.ten, s.pr, s.like]) o.visible = false; s.fly.forEach((o) => (o.visible = false)); s.fl.material.opacity = 0;
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); };
      const show = (w) => { for (const k in s.bk) s.bk[k].visible = k === w; for (const k in s.heads) s.heads[k].visible = k === w; s.years.forEach((o) => (o.visible = false)); };
      const asleep = { down: true, open: true };
      const photo = (w) => { show(w);
        if (w === 'mom') { put(M, S, 0.06, -0.3, 0.05); M.userData.setExpr('normal'); M.userData.tick(t, null, Object.assign({ head: [-0.1, 0.12, 0.24] }, asleep)); }
        if (w === 'kid') { put(K, S, 0.52, -0.25, 0); K.userData.setExpr('sad'); K.userData.tick(t, null, { open: Math.sin(t * 5) > -0.3, head: [-0.06, 0.06 * Math.sin(t * 2.2), 0.04] }); }
        if (w === 'nana') { put(N, S, 0.72, -0.25, 0); N.userData.setExpr('normal'); N.userData.tick(t, null, { head: [-0.02, 0.1 * Math.sin(t * 1.3), 0.03] }); } };
      const flash = (q) => { s.fl.material.opacity = Math.max(s.fl.material.opacity, t < q ? ease(q - 0.1, q, t) : 1 - ease(q, q + 0.35, t)); };
      if (b === 'cover') {
        put(M, 1.0, FAM.seat(M, 0.48), -0.3, -0.1); M.userData.setExpr('normal'); M.userData.tick(t, null, Object.assign({ legs: 'sit', head: [-0.1 + 0.02 * Math.sin(t * 1.6), -0.08, 0.2], arm: { 1: [0.2, 0.05, 0.36], '-1': [0.2, 0.05, 0.36] } }, asleep));
        put(D, -1.05, 0, 0.55, 0.85); D.userData.setExpr('normal'); D.userData.tick(t + 0.6, null, { head: [0.02, 0.02, 0], reach: 1.7, arm: { 1: [0.12, 0.42, 0.5, 1, -0.2, 0], '-1': [0.12, 0.42, 0.5, 1, -0.2, 0] } }); s.dp.visible = true; s.dp.position.set(0, 0.5, 0.56); s.dp.rotation.set(-0.05, 0, 0);
        const k = Math.max(1 - ease(0.15, 0.5, t), U.clamp(1 - Math.abs(t - SNAP) / 0.22)); if (k > 0.02) { s.star.visible = true; D.updateMatrixWorld(true); const v = V3(-0.05, 0.66, 0.64); D.userData.up.localToWorld(v); s.star.position.copy(v); s.star.quaternion.copy(camera.quaternion); s.star.rotateZ(t); s.star.scale.setScalar(1.1 * k); } inten = 0.86;
      } else if (b === 's1' || b === 's2' || b === 's9' || b === 's10') {
        S = X.ph; const w = b === 's1' ? 'mom' : b === 's2' ? (t < SW2 ? 'mom' : 'kid') : b === 's9' ? 'nana' : t < SW10 ? 'kid' : 'mom'; photo(w); if (b === 's2') flash(SW2); if (b === 's10') flash(SW10); if (b === 's1') flash(t0 + 0.05);
        if (b === 's9') { const y = Math.round(10 * ease(M9[1] - 0.2, M9[1] + 1.3, t)); s.years.forEach((o, i) => (o.visible = i === y)); }
        const lk = b === 's1' || b === 's2'; s.like.visible = lk; if (lk) { const f = b === 's1' ? ease(M1[0] - 0.2, M1[0] + 0.2, t) * (1 - ease(M1[1] + 0.4, M1[1] + 1.2, t)) : 0; s.like.scale.setScalar(1 + 0.18 * f * Math.abs(Math.sin(t * 8))); if (f > 0.02) s.fly.forEach((o, i) => { const u = ((t - M1[0]) * 0.55 + i / 9 + 1) % 1; o.visible = true; o.position.set(-1.02 + 0.1 * Math.sin(i * 2 + t * 3) + u * 0.35 * (i % 3 - 0.6), 0.75 + u * 2.0, 0.98 + 0.03 * i); o.rotation.y = 0.5 * Math.sin(t * 3 + i); o.scale.setScalar(0.9 * f * Math.sin(Math.max(0.02, u) * PI)); }); }
      } else if (b === 's3') {
        if (t < CUT3) { put(M, 1.0, FAM.seat(M, 0.48), -0.3, -0.1); M.userData.setExpr('normal'); M.userData.tick(t, null, { legs: 'sit', down: t < M3[0], head: [t < M3[0] ? 0.22 : 0.06, -0.05, 0.03], arm: { 1: [0.1, 0.36, 0.44], '-1': [0.1, 0.36, 0.44] } }); s.mp.visible = true; s.mp.position.set(0, 0.44, 0.5); s.mp.rotation.set(-0.45, 0, 0); inten = 0.86; }
        else { S = X.peg; s.ten.visible = true; s.pegs.forEach((o, i) => { const on = i < 7 ? ease(M3[1] - 0.1 + i * 0.12, M3[1] + 0.15 + i * 0.12, t) : 0; o.userData.m.color.copy(FAM.col('#9aa3b5')).lerp(FAM.col('#f2b632'), on); o.position.y = o.userData.y + 0.16 * Math.sin(on * PI) + (on === 1 ? 0.02 * Math.abs(Math.sin(t * 4 + i)) : 0); }); }
      } else if (b === 's4') { S = X.peg; s.pr.visible = true; s.pairs.forEach((g, i) => { const q = M4[0] - 0.9 + i * 0.13, k = U.clamp((t - q) / 0.35); g.visible = k > 0; g.scale.setScalar(Math.max(0.01, U.easeBack(k))); g.rotation.y = 0.06 * Math.sin(t * 1.7 + i); });
      } else if (b === 's5' || b === 's6') { S = X.line; s.cards.forEach((g, i) => { const f = b === 's6' ? ease(t0 + 0.1 + i * 0.12, t0 + 0.75 + i * 0.12, t) : 0; g.rotation.set(0.02 * Math.sin(t * 1.5 + i), PI * f, 0); const q = (b === 's5' ? M5 : M6)[i], k = U.clamp((t - q) / 0.5); g.scale.setScalar(1 + 0.05 * Math.sin(k * PI)); });
      } else if (b === 's7') { S = X.step; const up = ease(M7[1] - 0.15, M7[1] + 0.35, t), hs = s.ST.map((g, i) => (i === 1 ? mix(0.8, 1.25, up) : 0.8)); s.ST.forEach((g, i) => { g.userData.b.position.y = hs[i] - 1.0; g.userData.p.position.y = hs[i] - 0.36; });
        const path = [3, 2, 1], x = (i) => (i - 1.5) * 1.16, a = M7[0] - 1.3, dt = (M7[1] - 0.1 - a) / 2, u = U.clamp((t - a) / dt, 0, 2), i = Math.min(1, Math.floor(u)), f = U.clamp((u - i - 0.35) / 0.65); s.hop.position.set(mix(x(path[i]), x(path[i + 1]), f * f * (3 - 2 * f)), (u >= 2 ? hs[1] : 0.8) + 0.5 * Math.sin(f * PI) * (u < 2 ? 1 : 0), 0.1); s.hop.rotation.y = 0.12 * Math.sin(t * 2);
      } else if (b === 's8') { S = X.bar; [2.0, 1.15].forEach((q, i) => { const h = q * ease([M8[2], M8[1]][i] - 0.1, [M8[2], M8[1]][i] + 0.6, t); s.bars[i].visible = h > 0.01; s.bars[i].scale.y = Math.max(0.01, h); s.bars[i].position.y = 0.1 + h / 2; });
        put(D, S - 1.25, 0, 0, 0.25); D.userData.setExpr('normal'); D.userData.tick(t, null, { down: t < M8[1] - 0.3, head: [t < M8[1] - 0.3 ? 0.2 : 0.02, t < M8[1] - 0.3 ? 0 : 0.35, 0.03], arm: { 1: [0.1, 0.36, 0.46], '-1': [0.1, 0.36, 0.46] } }); s.dp.visible = true; s.dp.position.set(0, 0.42, 0.52); s.dp.rotation.set(-0.5, 0, 0); }
      s.key.position.set(S - 3.6, 6.2, 6); s.key.target.position.set(S, 0.6, 0); s.key.intensity = inten; VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#a9c4cf', '#8a7f8f'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const bubble = (str, o, yy, t0, t1, dx, col) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.25); if (a <= 0) return; let [x, y] = Array.isArray(o) ? o : wp(o, yy); const tx0 = x; y -= 74; x += dx || 0; g.save(); g.globalAlpha = a; g.font = '600 50px Kanit,sans-serif'; const w = g.measureText(str).width + 64, h = 94; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
        g.shadowColor = 'rgba(70,20,10,.28)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col || '#3b2020'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const pill = (str, x, y, a, o) => { if (a <= 0) return; o = o || {}; g.save(); g.globalAlpha = U.clamp(a); g.font = '600 ' + (o.fs || 46) + 'px Kanit,sans-serif'; const w = g.measureText(str).width + 52, h = (o.fs || 46) * 1.75; g.shadowColor = 'rgba(40,20,10,.25)'; g.shadowBlur = 12; g.shadowOffsetY = 4; g.fillStyle = o.bg || '#fffaf2'; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = o.fg || '#3b2a20'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const fd = (t0, t1) => U.clamp((t - t0) / 0.25) * U.clamp((t1 - t) / 0.2);
      const mark = (x, y, t1, ok) => { const k = U.easeBack(U.clamp((t - t1) / 0.35)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = ok ? '#2f9e6e' : '#d5553f'; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 11; g.lineCap = g.lineJoin = 'round'; g.beginPath(); if (ok) { g.moveTo(-19, 1); g.lineTo(-5, 16); g.lineTo(20, -14); } else { g.moveTo(-14, -14); g.lineTo(14, 14); g.moveTo(14, -14); g.lineTo(-14, 14); } g.stroke(); g.restore(); };
      if (b === 'cover' && t > SNAP) { g.save(); g.globalAlpha = 0.55 * (1 - ease(SNAP, SNAP + 0.3, t)); g.fillStyle = '#fff'; g.fillRect(0, 0, 1080, 1920); g.restore(); }
      const foot = (str, x, col) => { const [a, y] = wq(X.ph + x, 0.62, 0.86); g.save(); g.font = '700 46px Kanit,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = col || '#33302f'; g.fillText(str, a, y + 3); g.restore(); };
      if (b === 's1' || b === 's2') { const n = b === 's1' ? Math.round(3 + 125 * ease(M1[0], M1[0] + 1.7, t)) : t < SW2 ? 128 : 64; foot(n + ' คนกดหัวใจ', -0.76); }
      if (b === 's9') foot('ลูกอายุ ' + (2 + Math.round(10 * ease(M9[1] - 0.2, M9[1] + 1.3, t))) + ' ขวบ', -1.12);
      if (b === 's10' && t < M10[2] - 0.3) foot('กำลังจะโพสต์' + '.'.repeat(1 + Math.floor(t * 2.5) % 3), -1.12, '#7b7470');
      if (b === 's3' && t < CUT3) bubble('บ้านนี้ก็เหมือนกัน', S.mom.userData.head, 1.15, M3[0], CUT3 - 0.1, -60);
      if (b === 's5' || b === 's6') { const Q = b === 's5' ? M5 : M6; [0, 1, 2].forEach((i) => { const [x, y] = wq(X.line + (i - 1) * 1.46 + 0.5, 2.36, 0); mark(x, y, b === 's5' ? Q[i] + 0.15 : Q[i] + 0.1, b === 's5'); }); }
      if (b === 's8') [['คิดว่าควรถาม', 0.45, M8[2]], ['ถามจริง', 1.6, M8[1]]].forEach(([w, x, q]) => { const [a, y] = wq(X.bar + x, -0.02, 0.75); pill(w, a, y, fd(q - 0.1, end('s8')), { fs: 36 }); });
      if (b === 's10') { const y = wq(X.ph, 0.58, 0.86)[1], q = M10[2] - 0.1; pill('โพสต์เลย', wq(X.ph - 0.68, 0.5, 0.86)[0], y, fd(q, end('s10') + 9), { fs: 44, bg: '#e4ded6' }); pill('ถามก่อน', wq(X.ph + 0.68, 0.5, 0.86)[0], y, fd(q + 0.35, end('s10') + 9), { fs: 44, bg: '#e4ded6' }); }
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.1, y: 310, instant: true, lines: [[62, ['ถ้ามีคนถ่ายรูปเรา', '#fff']], [78, ['ตอนหลับอ้าปาก', '#ffe08a']], [66, ['แล้วโพสต์เลย โดยไม่ถาม?', '#fff']]] },
      { t0: at('s1') + 0.1, t1: M1[1] - 0.15, y: 310, lines: [[72, ['“น่ารักดี”', '#ffe08a']], [56, [(t) => (t > M1[0] ? 'เพื่อนๆ กดหัวใจกันเต็ม' : ' '), '#fff']]] },
      { t0: M1[1], t1: end('s1') - 0.1, y: 310, lines: [[60, ['กว่าเราจะรู้', '#fff']], [74, ['คนก็เห็นกันหมดแล้ว', '#ffe08a']]] },
      { t0: at('s2') + 0.1, t1: M2[1] - 0.15, y: 310, lines: [[66, ['เปลี่ยนคนในรูป', '#fff'], ['เป็นลูก', '#ffe08a']], [56, [(t) => (t > M2[0] ? 'ตอนกำลังร้องไห้' : ' '), '#fff']]] },
      { t0: M2[1], t1: end('s2') - 0.1, y: 310, lines: [[60, ['เรายังรู้สึก', '#fff']], [80, ['เหมือนเดิมไหม?', '#ffe08a']]] },
      { t0: at('s3') + 0.1, t1: CUT3 - 0.1, y: 310, lines: [[72, ['พ่อแม่ก็มีเหตุผล', '#ffe08a']], [58, ['ที่โพสต์เรื่องลูก', '#fff']]] },
      { t0: CUT3 + 0.05, t1: end('s3') - 0.1, y: 290, lines: [[88, ['7 ใน 10', '#ffe08a']], [54, ['โซเชียลช่วยให้รู้สึกว่าไม่ได้อยู่คนเดียว', '#fff']], [36, ['พ่อแม่ลูก 0-4 ปี สหรัฐฯ · Mott Poll 2015 (72%)', '#fff']]] },
      { t0: at('s4') + 0.1, t1: M4[0] - 0.1, y: 310, lines: [[84, ['แล้วฝั่งลูกล่ะ?', '#ffe08a']]] },
      { t0: M4[0], t1: end('s4') - 0.1, y: 290, lines: [[60, ['ถามทั้งพ่อแม่และลูก', '#fff']], [86, [(t) => Math.round(331 * ease(M4[0], M4[1] + 0.9, t)) + ' คู่', '#ffe08a']], [36, ['ลูกอายุ 10-17 ปี สหรัฐฯ · Moser และคณะ 2017', '#fff']]] },
      { t0: at('s5') + 0.1, t1: end('s5') - 0.1, y: 310, lines: [[64, ['เด็กไม่ได้ห้ามทุกรูป', '#fff']], [76, [(t) => (t > M5[3] - 0.1 ? 'แบบนี้ลงได้' : ' '), '#8ff0b8']]] },
      { t0: at('s6') + 0.1, t1: end('s6') - 0.1, y: 310, lines: [[76, ['แบบนี้ไม่อยากให้ลง', '#ffb199']], [36, ['Moser และคณะ 2017', '#fff']]] },
      { t0: at('s7') + 0.1, t1: M7[1] - 0.1, y: 310, lines: [[74, ['ต้องถามลูกทุกครั้งไหม?', '#ffe08a']]] },
      { t0: M7[1], t1: end('s7') - 0.1, y: 310, lines: [[60, ['เด็กอยากให้', '#fff'], ['ถามบ้าง', '#ffe08a']], [60, ['ไม่ถึงกับทุกครั้ง', '#fff']], [36, ['โดยเฉลี่ย · Moser และคณะ 2017', '#fff']]] },
      { t0: at('s8') + 0.1, t1: M8[1] - 0.1, y: 310, lines: [[74, ['แล้วพ่อแม่ตอบว่าไง?', '#fff']]] },
      { t0: M8[1], t1: end('s8') - 0.1, y: 290, lines: [[64, ['ถามลูกจริงๆ ', '#fff'], ['น้อยกว่า', '#ffe08a']], [60, ['ที่ตัวเองคิดว่าควรถาม', '#fff']], [36, ['แท่งวาดให้เห็นทิศทาง ไม่ใช่คะแนนจริง', '#fff']]] },
      { t0: at('s9') + 0.1, t1: M9[0] - 0.1, y: 310, lines: [[60, ['งานนี้ถามเด็กโต', '#fff']], [60, ['ในอเมริกา', '#fff']]] },
      { t0: M9[0], t1: M9[1] - 0.1, y: 310, lines: [[60, ['เด็กเล็ก', '#ffe08a']], [68, ['ยังตอบเราไม่ได้', '#fff']]] },
      { t0: M9[1], t1: end('s9') - 0.1, y: 310, lines: [[80, ['อีก 10 ปีข้างหน้า', '#ffe08a']], [58, ['จะรู้สึกยังไงกับรูปนี้?', '#fff']]] },
      { t0: at('s10') + 0.1, t1: M10[1] - 0.15, y: 310, lines: [[60, ['รูปลูก', '#fff']], [74, ['ที่เรากำลังจะโพสต์', '#ffe08a']]] },
      { t0: M10[1], t1: end('s10'), y: 310, lines: [[70, ['ถ้าคนในรูปเป็นเรา', '#ffe08a']], [60, [(t) => (t > M10[2] - 0.1 ? 'อยากให้เขาถามก่อนไหม?' : ' '), '#fff']]] },
    ],
    trans: ['s1', 's3', 's5', 's7', 's9'].map((id) => ({ t: at(id) - 0.3, dur: 0.6, type: 'iris', color: '#5f7f9a' })),
    audio: [[SNAP, 'shutter'], [SW2, 'shutter'], [SW10, 'shutter'], [M3[0], 'softpop'], [M10[2], 'softpop'], [M10[2] + 0.35, 'softpop']].concat([0, 1, 2, 3, 4].map((i) => [M1[0] + i * 0.32, 'softpop']), [0, 1, 2, 3, 4, 5, 6].map((i) => [M3[1] + i * 0.12, 'softpop']), M5.slice(0, 3).map((q) => [q + 0.15, 'softpop']), [0, 1, 2].map((i) => [at('s6') + 0.2 + i * 0.12, 'paper']), M6.map((q) => [q + 0.1, 'softpop']), [[M7[1] - 0.1, 'softpop'], [M8[1], 'softpop'], [M8[2], 'softpop'], [M9[1], 'paper'], [M9[1] + 0.5, 'paper'], [M9[1] + 1.0, 'paper']]),
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, DUR - 1.4, Object.assign({}, CK.MUSIC.CUTE, { bpm: 88, mv: 0.03, bv: 0.04, shk: 0.01 }))],
  });
})();
