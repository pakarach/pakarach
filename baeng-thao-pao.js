/* พ่อแม่หัวจะปวด — ทำไมพ่อแม่ถึงชอบแบ่งให้ลูก เท่ากันเป๊ะ? (ask, format ทำไมพ่อแม่ถึง..., voice Laomedeia, kit-family; 30 Dec 2026)
   Sources: Bernheim & Severinov 2003, "Bequests as Signals: An Explanation for the Equal Division Puzzle", J. Political Economy 111(4): in the US more than two-thirds of decedents with several children divide the estate exactly equally; a model (theory) in which parents' division is read as a signal of affection. The house row (7 of 10) follows Wilhelm 1996, almost 70%.
     Shaw & Olson 2012, "Children Discard a Resource to Avoid Inequity", J. Exp. Psychology: General 141(2): 6-8 year olds would rather throw the extra eraser away than split unequally; fine with 3-2 when told one child did more work.
     Kowal, Kramer, Krull & Crick 2002, J. Family Psychology 16(3): 135 US families, children 11-13 and a sibling 2-4 years older; 74% of 1,838 instances of preferential treatment rated fair; children's reasons (age, needs...) from Kowal & Kramer 1997.
   The bedtime, glasses and shoes are our own examples.
   Build: node build.js baeng-thao-pao.js baeng-thao-pao.html --kit clay,family --title "ทำไมพ่อแม่ถึงชอบแบ่งให้ลูก เท่ากันเป๊ะ?" --data reel=docs/family/safe.json --data vo=vo-baeng-thao-pao.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 3.6], ['s1', 7], ['s2', 8], ['s3', 7], ['s4', 9], ['s5', 5], ['s6', 7], ['s7', 10], ['s8', 9], ['s9', 12], ['s10', 9], ['end', 1.6]];
  if (DATA.vo) { const add = { s1: 0.3, s3: 0.3, s5: 0.9, s6: 0.5, s7: 0.4, s9: 0.5, s10: 1.9 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.6 + (add[id] || 0); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const P = (id, f) => at(id) + B.dur(id) * f, TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const X = { kit: 0, town: 40, gift: 80, lab: 120, sib: 160, why: 200, shoe: 240 };
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's10';
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const m = (id, n) => Array.from({ length: n }, (_, i) => TM(id, i, (i + 1) / (n + 1)));
  const M1 = m('s1', 3), M2 = m('s2', 3), M3 = m('s3', 3), M4 = m('s4', 4), M5 = m('s5', 2), M6 = m('s6', 4), M7 = m('s7', 4), M8 = m('s8', 4), M9 = m('s9', 5), M10 = m('s10', 3);
  const LAB = X.lab + 0.0;
  const SH = {
    cover: [FW(0, 0.2, 5.95, 2.6, 0.07), FW(0, 0.2, 5.85, 2.58, 0.07)],
    s1: [FW(0, 0.2, 5.85, 2.58, 0.07), FW(0, 0.2, 5.85, 2.58, 0.05)],
    s2: [FW(X.town, 0.2, 5.5, 1.98, 0.3), FW(X.town, 0.2, 5.3, 1.95, 0.3)],
    s3: [FW(X.gift, 0.2, 4.9, 2.06, 0.1), FW(X.gift, 0.2, 4.8, 2.04, 0.1)],
    s4: [FW(LAB, 0.2, 4.9, 2.42, 0.3), FW(LAB, 0.2, 4.7, 2.39, 0.3)],
    s5: [FW(LAB, 0.2, 4.7, 2.39, 0.3), FW(LAB, 0.2, 4.6, 2.37, 0.3)],
    s6: [FW(LAB, 0.2, 4.7, 2.39, 0.3), FW(LAB, 0.2, 4.8, 2.4, 0.3)],
    s7: [FW(X.sib, 0.2, 5.5, 2.0, 0.14), FW(X.sib, 0.2, 5.4, 1.98, 0.14)],
    s8: [FW(X.why, 0, 5.4, 2.6, 0.05), FW(X.why, 0, 5.25, 2.57, 0.05)],
    s9: [FW(X.shoe, 0.2, 5.0, 1.84, 0.12), FW(X.shoe, 0.2, 4.85, 1.82, 0.12)],
    s10: [FW(0, 0.2, 5.85, 2.62, 0.05), FW(0, 0.2, 5.9, 2.63, 0.07)],
  };
  const CAM = []; for (const id of ORDER) CAM.push(Object.assign({ t: at(id) }, SH[id][0]), Object.assign({ t: end(id) - 0.001 }, SH[id][1]));
  let CAMR = null; const wp = (o, y) => { const v = V3(0, y || 0, 0); o.localToWorld(v); v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; }, wq = (x, y, z) => { const v = V3(x, y, z).project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; };

  const au = () => VE.audio;
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.05 }));
  VE.registerSfx('paper', (t) => au().tone(t, 1500, 0.05, { f2: 900, vol: 0.025, rel: 0.08 }));
  VE.registerSfx('thunk', (t) => { au().tone(t, 210, 0.12, { f2: 120, vol: 0.07 }); au().noise(t, 0.05, { type: 'highpass', f: 1500, vol: 0.03 }); });

  /* eraser number five: picked up, dropped in the bin (s5) or put on the right plate (s6) */
  const TT = 0.62, E0 = [0, TT + 0.06, -0.02], BIN = [0.4, TT, 0.08], PLX = 0.96, PLZ = 0.02, E6 = [PLX, TT + 0.175, PLZ];
  const g5 = [M5[0] - 0.55, M5[0] - 0.2, M5[0] + 0.55, M5[0] + 0.75, M5[0] + 1.0], g6 = [M6[2] - 0.6, M6[2] - 0.25, M6[2] + 0.5, M6[2] + 0.75];
  const eraser = (t, b) => { /* -> [pos, held 0..1] */
    if (b === 's5') { if (t < g5[1]) return [E0, ease(g5[0], g5[1], t)]; if (t < g5[3]) { const k = ease(g5[1], g5[2], t); const kx = U.clamp((k - 0.4) / 0.6), ky = U.clamp(k / 0.5); return [[mix(E0[0], BIN[0], kx), mix(E0[1], TT + 0.36, ky), mix(E0[2], BIN[2], kx)], 1]; } const f = U.clamp((t - g5[3]) / (g5[4] - g5[3])); return [[BIN[0], mix(TT + 0.36, TT + 0.09, f * f), BIN[2]], 1 - ease(g5[3], g5[3] + 0.4, t)]; }
    if (b === 's6') { if (t < g6[1]) return [E0, ease(g6[0], g6[1], t)]; const k = ease(g6[1], g6[2], t); return [[mix(E0[0], E6[0], k), mix(E0[1], E6[1], k) + 0.08 * Math.sin(k * PI), mix(E0[2], E6[2], k)], 1 - ease(g6[2] + 0.1, g6[3] + 0.2, t)]; }
    return [E0, 0]; };

  VE.run({
    DUR, file: 'baeng-thao-pao', title: 'ทำไมพ่อแม่ถึงชอบแบ่งให้ลูก เท่ากันเป๊ะ?', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'ชวนคิด', icon: 'heart', color: '#ff8fab', bg: ['#e6f0ee', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(24,34,50,.3)',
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
      const man = (c, x, y, z, shirt, o) => { o = o || {}; c.save(); c.translate(x, y); c.scale(z, z); pen(c, '#33302f', 10, [[-18, 78], [-24, 128]]); pen(c, '#33302f', 10, [[18, 78], [24, 128]]); const A = o.arm || [[-60, 40], [60, 40]]; pen(c, '#f2c19c', 17, [[-24, 18], A[0]]); pen(c, '#f2c19c', 17, [[24, 18], A[1]]); c.fillStyle = shirt; c.beginPath(); c.roundRect(-34, 0, 68, 84, 22); c.fill(); dot(c, '#f6cfae', 0, -42, 50); c.fillStyle = '#4a3428'; c.beginPath(); c.arc(0, -48, 52, PI * 1.02, PI * 1.98); c.quadraticCurveTo(0, -86, -50, -48); c.fill(); for (const k of [-1, 1]) { dot(c, '#33302f', k * 18, -38, 5.5); dot(c, 'rgba(240,110,100,.45)', k * 32, -24, 9); } c.strokeStyle = '#7a3b35'; c.lineWidth = 6; c.beginPath(); if (o.sad) c.arc(0, -8, 12, PI * 1.15, PI * 1.85); else c.arc(0, -28, 14, 0.15 * PI, 0.85 * PI); c.stroke(); c.restore(); };
      const bgd = (c, a, b, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; c.fillRect(0, h * 0.72, w, h * 0.28); };
      const lab = (c, str, w, h) => { c.fillStyle = '#fffaf2'; c.fillRect(0, h - 96, w, 96); c.fillStyle = '#33302f'; c.textAlign = 'center'; c.textBaseline = 'middle'; let f = 62; do { c.font = '700 ' + f + 'px Kanit,sans-serif'; f -= 2; } while (c.measureText(str).width > w * 0.92); c.fillText(str, w / 2, h - 46); };
      const peg = (par, col, sz) => { const g = new T.Group(), mt = FAM.mat(col, 0.7), sk = FAM.mat('#f6d3b4', 0.65); const b = FAM.mesh(new T.CylinderGeometry(0.15, 0.27, 0.6, 40), mt); b.position.y = 0.3; const h = FAM.ball(0.27, sk); h.position.y = 0.78; g.add(b, h); for (const k of [-1, 1]) { const e = FAM.ball(0.032, FAM.mat('#33302f', 0.4), 1, 1.2, 0.5); e.position.set(k * 0.09, 0.8, 0.25); g.add(e); } const cap = FAM.mesh(new T.SphereGeometry(0.285, 32, 16, 0, 2 * PI, 0, PI * 0.42), FAM.mat('#4a3428', 0.8)); cap.position.y = 0.79; cap.rotation.x = -0.25; g.add(cap); g.scale.setScalar(sz || 1); g.userData.m = mt; par.add(g); return g; };
      const label = (w, h, str, bg, fg, fs) => face(w, h, Math.round(w * 400), Math.round(h * 400), (c, W, H) => { c.fillStyle = bg; c.fillRect(0, 0, W, H); c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; let f = fs || 100; do { c.font = '700 ' + f + 'px Kanit,sans-serif'; f -= 2; } while (c.measureText(str).width > W * 0.94); c.fillText(str, W / 2, H / 2 + 4); });

      /* kitchen: counter with two glasses, juice levels differ by a hair */
      const R0 = room(X.kit, '#f1cf8c', '#b9785a', '#e2b86d'), CT = 0.74;
      box(R0, 2.24, CT - 0.1, 0.8, '#4f9c97', 0, (CT - 0.1) / 2, 0.05, 0.04); box(R0, 2.36, 0.1, 0.94, '#fff3df', 0, CT - 0.05, 0.05, 0.03); for (const k of [-1, 1]) { box(R0, 0.92, 0.46, 0.05, '#5fb0aa', k * 0.51, 0.33, 0.45, 0.03); ball(R0, 0.04, '#f2b632', k * 0.12, 0.46, 0.5); }
      const win = new T.Group(); win.position.set(1.75, 2.35, -1.66); R0.add(win); const sky = new T.Mesh(new T.PlaneGeometry(1.4, 1.2), new T.MeshBasicMaterial({ color: FAM.col('#bfe3f5') })); win.add(sky); for (const [w, h, x, y] of [[1.6, 0.12, 0, 0.62], [1.7, 0.14, 0, -0.62], [0.12, 1.3, -0.75, 0], [0.12, 1.3, 0.75, 0], [0.06, 1.2, 0, 0]]) box(win, w, h, 0.1, '#fff6ea', x, y, 0.05, 0.02);
      box(R0, 1.7, 0.08, 0.34, '#a8744c', -1.8, 1.95, -1.5, 0.02); [['#e07a5f', -2.3], ['#5f8fb8', -1.9], ['#7fae7a', -1.5]].forEach(([c, x]) => { cyl(R0, 0.13, 0.11, 0.28, c, x, 2.13, -1.5); cyl(R0, 0.135, 0.135, 0.05, '#fff6ea', x, 2.29, -1.5); });
      box(R0, 0.62, 0.22, 0.62, '#d9a066', 1.8, 0.11, 0.55, 0.04);
      const GX = 0.74, gl = [-1, 1].map((k) => { const g = new T.Group(); g.position.set(k * GX, CT, 0.22); R0.add(g); const gm = FAM.mat('#e8f6fb', 0.12, { transparent: true, opacity: 0.34, side: T.DoubleSide, depthWrite: false }); const o = FAM.mesh(new T.CylinderGeometry(0.2, 0.165, 0.5, 48, 1, true), gm); o.position.y = 0.26; o.castShadow = false; o.renderOrder = 3; g.add(o); const rim = FAM.mesh(new T.TorusGeometry(0.2, 0.011, 12, 48), FAM.mat('#ffffff', 0.3)); rim.rotation.x = PI / 2; rim.position.y = 0.51; g.add(rim); cyl(g, 0.165, 0.16, 0.025, '#e8f6fb', 0, 0.0125, 0); const j = FAM.mesh(new T.CylinderGeometry(0.185, 0.157, 1, 48), FAM.mat('#ff9a2e', 0.45)); g.add(j); g.userData.j = j; return g; });

      /* town of ten houses */
      const TW = room(X.town, '#a9cfe0', '#8dbb7c'), houses = Array.from({ length: 10 }, (_, i) => { const r = i < 5 ? 0 : 1, g = new T.Group(); g.position.set((i % 5 - 2) * 0.9, 0, r ? 0.75 : -0.55); if (!r) { box(TW, 0.92, 0.72, 0.9, '#79a869', (i % 5 - 2) * 0.9, 0.36, -0.55, 0.02); g.position.y = 0.72; } TW.add(g); const mt = FAM.mat('#b8bcc6', 0.8), rf = FAM.mat('#8f95a5', 0.8); g.add(FAM.box(0.62, 0.56, 0.56, mt, 0.03)); g.children[0].position.y = 0.28; const c = FAM.mesh(new T.ConeGeometry(0.56, 0.4, 4), rf); c.rotation.y = PI / 4; c.position.y = 0.75; g.add(c); const eq = new T.Group(); eq.position.set(0, 0.29, 0.29); g.add(eq); for (const y of [-0.075, 0.075]) box(eq, 0.34, 0.085, 0.05, '#ffffff', 0, y, 0, 0.02); g.userData = { mt, rf, eq, y: g.position.y }; return g; });

      /* two gifts */
      const GF = room(X.gift, '#e6b9a4', '#9c6b6f', '#d39f8b'); const gift = (x, z, w, c, rc) => { const g = new T.Group(); g.position.set(x, 0, z); GF.add(g); box(g, w, w * 0.9, w, c, 0, w * 0.45, 0, 0.03); box(g, w * 1.06, w * 0.18, w * 1.06, c, 0, w * 0.9, 0, 0.03); box(g, w * 0.16, w * 1.0, w * 1.08, rc, 0, w * 0.5, 0, 0.01); box(g, w * 1.08, w * 1.0, w * 0.16, rc, 0, w * 0.5, 0, 0.01); for (const k of [-1, 1]) { const o = FAM.mesh(new T.TorusGeometry(w * 0.14, w * 0.045, 12, 30), FAM.mat(rc, 0.7)); o.position.set(k * w * 0.15, w * 1.1, 0); o.rotation.z = k * 0.3; o.scale.set(1.2, 0.8, 1); g.add(o); } return g; };
      const gb = gift(-1.05, 0.55, 0.66, '#4f9c97', '#f2b632'), gs = gift(1.05, 0.55, 0.32, '#4f9c97', '#f2b632');

      /* lab table */
      const LB = room(X.lab, '#b7c9e2', '#7d8fb3', '#9db3d2'); box(LB, 3.7, 0.1, 1.2, '#f0dcc0', 0, TT - 0.05, 0.35, 0.04); for (const x of [-1.7, 1.7]) for (const z of [-0.12, 0.82]) box(LB, 0.12, TT - 0.1, 0.12, '#c99c6c', x, (TT - 0.1) / 2, z, 0.02); box(LB, 1.9, 0.25, 0.7, '#5f7f9a', 0.12, 0.125, -0.62, 0.04);
      for (const k of [-1, 1]) { cyl(LB, 0.31, 0.25, 0.035, '#ffffff', k * PLX, TT + 0.018, PLZ); cyl(LB, 0.235, 0.235, 0.006, '#e6eef5', k * PLX, TT + 0.037, PLZ); }
      const dl = [peg(LB, '#5f8fb8', 0.82), peg(LB, '#e07a5f', 0.82)]; dl.forEach((o, i) => o.position.set(i ? 1.52 : -1.52, TT, 0.1));
      const rub = () => { const g = new T.Group(); box(g, 0.13, 0.1, 0.13, '#fff6ea', -0.055, 0, 0, 0.025); box(g, 0.14, 0.106, 0.136, '#3f9fd0', 0.05, 0, 0, 0.02); LB.add(g); return g; };
      const er = Array.from({ length: 5 }, rub); [-1, 1].forEach((k, i) => { er[i * 2].position.set(k * PLX - 0.13, TT + 0.09, PLZ + 0.06); er[i * 2].rotation.y = 0.25; er[i * 2 + 1].position.set(k * PLX + 0.13, TT + 0.09, PLZ + 0.02); er[i * 2 + 1].rotation.y = -0.2; });
      const bin = new T.Group(); bin.position.set(BIN[0], TT, BIN[2]); LB.add(bin); const bo = FAM.mesh(new T.CylinderGeometry(0.19, 0.15, 0.22, 40, 1, true), FAM.mat('#7b8794', 0.6, { side: T.DoubleSide })); bo.position.y = 0.11; bin.add(bo); cyl(bin, 0.145, 0.145, 0.02, '#66717d', 0, 0.01, 0); const br = FAM.mesh(new T.TorusGeometry(0.19, 0.018, 12, 40), FAM.mat('#5b6570', 0.6)); br.rotation.x = PI / 2; br.position.y = 0.22; bin.add(br);

      /* four pairs of siblings on unequal steps */
      const SB = room(X.sib, '#cfc3e2', '#8d7bb5'); const sibs = [['#e07a5f', '#f0b6a0'], ['#5f8fb8', '#a9cbe6'], ['#d9a441', '#f0d48a'], ['#7fae7a', '#b9dcae']].map(([a, c], i) => { const g = new T.Group(); g.position.set((i - 1.5) * 1.2, 0, 0.1); SB.add(g); const hi = box(g, 0.52, 1, 0.7, '#fff3df', -0.27, 0.3, 0, 0.03), lo = box(g, 0.52, 0.22, 0.7, '#f3dfc0', 0.27, 0.11, 0, 0.03), p = peg(g, a, 0.95), q = peg(g, c, 0.75); q.position.set(0.27, 0.22, 0); p.position.set(-0.27, 0.6, 0); g.userData = { hi, p }; return g; });

      /* reasons */
      const WY = room(X.why, '#bcdcc6', '#b08a66', '#a3c8ae');
      const bed = (c, x, y, str, z) => { c.fillStyle = '#fffaf2'; c.beginPath(); c.roundRect(x - 88, y - 34, 176, 68, 34); c.fill(); c.fillStyle = '#33446f'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 44px Kanit,sans-serif'; c.fillText(str, x, y + 2); };
      const bot = (c, str, w, h) => { c.fillStyle = '#fffaf2'; c.fillRect(0, h - 116, w, 116); c.fillStyle = '#33302f'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 64px Kanit,sans-serif'; c.fillText(str, w / 2, h - 56); };
      const BD = [
        (c, w, h) => { bgd(c, '#54689c', '#3f5080', w, h); dot(c, '#ffe9a8', 420, 64, 34); dot(c, '#54689c', 404, 54, 30); for (const [x, y] of [[60, 60], [250, 40], [330, 110], [246, 150]]) dot(c, '#fff', x, y, 4); bed(c, 132, 96, '3 ทุ่ม'); bed(c, 366, 178, '2 ทุ่ม'); man(c, 132, 262, 1.5, '#e8505b'); man(c, 366, 322, 1.05, '#7fd1b3'); bot(c, 'อายุต่างกัน', w, h); },
        (c, w, h) => { bgd(c, '#f7d9a8', '#dba873', w, h); man(c, 132, 262, 1.5, '#5f8fb8'); man(c, 366, 262, 1.5, '#e07a5f'); c.strokeStyle = '#33302f'; c.lineWidth = 8; for (const k of [-1, 1]) { c.beginPath(); c.arc(366 + k * 27, 205, 22, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(361, 203); c.lineTo(371, 203); c.stroke(); c.fillStyle = '#fffaf2'; c.beginPath(); c.roundRect(262, 40, 208, 68, 34); c.fill(); c.fillStyle = '#8a4a2f'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 42px Kanit,sans-serif'; c.fillText('ต้องใส่แว่น', 366, 76); bot(c, 'จำเป็นไม่เท่ากัน', w, h); },
      ];
      const boards = BD.map((f, i) => { const g = new T.Group(); g.position.set(i ? 1.13 : -1.13, 0, 0); WY.add(g); for (const k of [-1, 1]) { const l = box(g, 0.09, 2.4, 0.09, '#a8744c', k * 0.7, 1.2, -0.12, 0.02); l.rotation.x = -0.04; } box(g, 2.06, 0.1, 0.22, '#a8744c', 0, 0.3, 0, 0.02); box(g, 2.08, 2.2, 0.07, '#fffaf2', 0, 1.45, 0, 0.03); const p = face(1.98, 2.1, 498, 528, f); p.position.set(0, 1.45, 0.04); g.add(p); return g; });

      /* shoes */
      const SO = room(X.shoe, '#f0c79a', '#7f9d90', '#dcae7c');
      const shoe = (par, c, trim, x, z, ry, torn) => { const g = new T.Group(), up = FAM.mat(c, 0.7); g.position.set(x, 0, z); g.rotation.y = ry; par.add(g); box(g, 0.58, 0.075, 0.23, '#fffaf2', 0, 0.04, 0, 0.035); ball(g, 1, up, -0.13, 0.15, 0, 0.155, 0.15, 0.108); ball(g, 1, up, 0.1, 0.115, 0, 0.19, 0.095, 0.108); ball(g, 1, '#4b3a34', -0.15, 0.262, 0, 0.1, 0.045, 0.072); box(g, 0.22, 0.05, 0.02, trim, -0.13, 0.13, 0.106, 0.008); for (let i = 0; i < 3; i++) { const l = box(g, 0.02, 0.018, 0.13, '#ffffff', 0.0 + i * 0.06, 0.232 - i * 0.022, 0, 0.007); l.rotation.z = -0.3; }
        if (torn) { ball(g, 1, '#3a2b27', 0.21, 0.125, 0.055, 0.075, 0.062, 0.06); ball(g, 1, '#f6c6a4', 0.235, 0.122, 0.082, 0.042, 0.038, 0.036); ball(g, 1, '#8a6a55', -0.02, 0.09, 0.1, 0.05, 0.025, 0.012); } return g; };
      const pair = (par, c, trim, x, torn) => { const g = new T.Group(); g.position.set(x, 0.32, 0); par.add(g); shoe(g, c, trim, 0.02, -0.17, -0.12, torn); shoe(g, c, trim, -0.02, 0.14, -0.12, torn); return g; };
      const pl = [-1, 1].map((k) => { const g = new T.Group(); g.position.set(k * 1.1, 0, 0.55); SO.add(g); box(g, 1.62, 0.24, 0.78, '#fff3df', 0, 0.12, 0, 0.04); box(g, 1.7, 0.08, 0.86, '#c98850', 0, 0.28, 0, 0.03); return g; });
      const oldS = [pair(pl[0], '#8f9a86', '#6f7a68', -0.4, true), pair(pl[1], '#5f8fb8', '#ffffff', -0.4)], newS = [pair(pl[0], '#e8505b', '#ffffff', 0.4), pair(pl[1], '#e8505b', '#ffffff', 0.4)];

      /* cast */
      const mom = FAM.make('mom'), kid = FAM.make('mama'), nana = FAM.make('nana'), tester = FAM.make('mama', { hair: '#5b3a28', spec: { stripe: null, top: '#f2b632', trim: '#d99a1e', bottom: '#4f9c97', shoe: '#e07a5f', brow: '#5b3a28' } }); for (const o of [mom, kid, nana, tester]) { o.rotation.order = 'YXZ'; scene.add(o); }
      return { key, mom, kid, nana, tester, gl, houses, gb, gs, dl, er, bin, sibs, boards, oldS, newS, CT, GX, grey: FAM.col('#b8bcc6'), greyR: FAM.col('#8f95a5'), on: FAM.col('#ffd35c'), onR: FAM.col('#e07a5f') };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), M = s.mom, K = s.kid, N = s.nana, Q = s.tester, t0 = at(b); let S = 0, inten = 0.93;
      for (const o of [M, K, N, Q]) { o.visible = false; o.userData.setExpr('normal'); }
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); };
      if (b === 'cover' || b === 's1' || b === 's10') {
        const eq = b === 's10', lv = [0.4, eq ? 0.4 : 0.372]; s.gl.forEach((g, i) => { g.userData.j.scale.y = lv[i]; g.userData.j.position.y = 0.025 + lv[i] / 2; });
        const look = b === 's1' ? Math.sin(Math.max(0, t - M1[0] + 0.3) * 2.1) * (t < M1[1] ? 1 : 0.3) : b === 'cover' ? 0.8 * Math.sin(t * 1.6 + 0.6) : 0;
        const dip = b === 's1' ? 0.04 + 0.12 * ease(M1[0] - 0.4, M1[0] + 0.3, t) : b === 'cover' ? 0.06 : 0.1 - 0.1 * ease(M10[0] - 0.6, M10[0] + 0.3, t);
        put(M, 0, -dip, -0.62, 0); M.userData.tick(t, null, { reach: 1.6, head: [b === 's10' ? 0.02 : 0.14, 0.3 * look, 0.05 * look], arm: { 1: [0.44, s.CT + 0.07 - 0.4 + dip, 0.34, 1, -0.2, -0.3], '-1': [0.44, s.CT + 0.07 - 0.4 + dip, 0.34, 1, -0.2, -0.3] } });
        put(K, -1.82, 0, 0.4, 0.62); const fuss = b === 's1' ? ease(M1[1] - 0.1, M1[1] + 0.2, t) : 0; K.userData.tick(t, null, { head: [-0.02, 0.12, 0.02] });
        put(N, 1.8, 0.22, 0.42, -0.62); if (b === 's1' && t > M1[1]) N.userData.setExpr('pain'); N.userData.tick(t, null, { arm: { 1: [0.44, 0.1, 0.1], '-1': [0.44, 0.1, 0.1] }, head: [-0.03, -0.12, 0], open: fuss > 0.5 && Math.sin(t * 6) > 0.2 });
      } else if (b === 's2') { S = X.town; s.houses.forEach((g, i) => { const q = M2[1] - 0.2 + i * 0.1, on = i < 7 ? ease(q, q + 0.25, t) : 0; g.userData.mt.color.copy(s.grey).lerp(s.on, on); g.userData.rf.color.copy(s.greyR).lerp(s.onR, on); g.position.y = g.userData.y + 0.14 * Math.sin(on * PI); const k = i < 7 ? U.easeBack(U.clamp((t - q) / 0.35)) : 0; g.userData.eq.visible = k > 0.01; g.userData.eq.scale.setScalar(Math.max(0.01, k)); });
      } else if (b === 's3') { S = X.gift; const w = ease(M3[1] - 0.2, M3[1] + 0.4, t); put(K, S - 1.05, 0, -0.35, 0.12); K.userData.tick(t, null, { head: [0.16, 0.08, 0] }); put(N, S + 1.05, 0, -0.25, -0.1 - 0.25 * w); N.userData.tick(t, null, { head: [mix(0.22, 0.04, w), mix(0, -0.5, w), 0.04 * w] });
      } else if (b === 's4' || b === 's5' || b === 's6') {
        S = X.lab; const [e, h] = eraser(t, b), five = s.er[4]; five.position.set(e[0], e[1], e[2]); five.rotation.set(0, 0.1, 0); five.visible = true; s.bin.visible = b === 's5';
        s.er.forEach((g, i) => { if (b === 's4') { const q = i < 4 ? M4[2] - 0.35 + i * 0.16 : M4[3] - 0.1, k = i < 4 ? 1 : U.clamp((t - q) / 0.4); g.scale.setScalar(i < 4 ? 1 + 0.18 * Math.sin(PI * U.clamp((t - q) / 0.35)) : 1 + 0.3 * Math.sin(k * PI)); } else g.scale.setScalar(1); });
        const lean = b === 's6' ? 0.42 * ease(g6[1], g6[2], t) * (1 - ease(g6[3], g6[3] + 0.5, t)) : b === 's5' ? 0.12 * ease(g5[1], g5[2], t) * (1 - ease(g5[4], g5[4] + 0.4, t)) : 0;
        put(Q, S + lean, 0.25, -0.6, 0); Q.updateMatrixWorld(true); const v = V3(S + e[0], e[1] + 0.09, e[2] - 0.05), rest = V3(S + lean + 0.2, TT + 0.09, -0.16); if (b === 's5' && t > g5[3]) v.set(S + BIN[0], TT + 0.4, BIN[2] - 0.05); v.lerp(rest, 1 - h); Q.userData.up.worldToLocal(v); const r2 = V3(S + lean - 0.2, TT + 0.09, -0.16); Q.userData.up.worldToLocal(r2);
        const yaw = b === 's4' ? 0.28 * Math.sin((t - t0) * 1.5) * (t > M4[1] ? 1 : 0.4) : U.clamp((e[0] - lean) * 0.55, 0, 0.3) * (h > 0 ? 1 : 0.5); Q.userData.tick(t, null, { reach: 1.9, head: [b === 's4' ? 0.18 : 0.1, yaw, 0.02], arm: { 1: [v.x, v.y, v.z, 1, 0.1, -0.3], '-1': [-r2.x, r2.y, r2.z, 1, 0, -0.3] } });
        const hop = b === 's6' ? Math.abs(Math.sin((t - M6[0]) * 6)) * 0.07 * (t > M6[0] && t < M6[0] + 1.05 ? 1 : 0) : 0; s.dl[1].position.y = TT + hop;
      } else if (b === 's7') { S = X.sib; s.sibs.forEach((g, i) => { const q = M7[1] - 0.25 + i * 0.16, h = mix(0.22, 0.6, ease(q, q + 0.5, t)); g.userData.hi.scale.y = h; g.userData.hi.position.y = h / 2; g.userData.p.position.y = h; g.userData.p.rotation.y = 0.06 * Math.sin(t * 1.7 + i); });
      } else if (b === 's8') { S = X.why; s.boards.forEach((g, i) => { const k = U.clamp((t - M8[i] + 0.1) / 0.5); g.scale.setScalar(1 + 0.05 * Math.sin(k * PI)); g.rotation.y = (i ? -1 : 1) * 0.05; });
      } else if (b === 's9') { S = X.shoe; const two = U.easeBack(U.clamp((t - M9[2]) / 0.4)), gone = 1 - ease(M9[3] - 0.15, M9[3] + 0.2, t); s.newS[0].visible = two > 0.01; s.newS[0].scale.setScalar(Math.max(0.01, two)); s.newS[1].visible = two * gone > 0.01; s.newS[1].scale.setScalar(Math.max(0.01, two * gone));
        const a = ease(M9[3], M9[3] + 0.6, t), up2 = t > M9[2] + 0.2; put(N, S - 1.1, 0, -0.35, 0.1); N.userData.setExpr(up2 ? 'happy' : 'normal'); N.userData.tick(t, null, { head: [0.14, 0.05, 0], arm: { 1: [0.42, 0.12, 0.12], '-1': [0.42, 0.12, 0.12] } }); put(K, S + 1.1, 0, -0.35, -0.1 - 0.2 * a); K.userData.setExpr(up2 && t < M9[3] ? 'happy' : 'normal'); K.userData.tick(t, null, { head: [0.12, -0.55 * a, 0], arm: { 1: [0.44, 0.14, 0.12], '-1': [0.44, 0.14, 0.12] } }); }
      s.key.position.set(S - 3.6, 6.2, 6); s.key.target.position.set(S, 0.6, 0); s.key.intensity = inten; VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#cfdcc9', '#8a7f8f'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const bubble = (str, o, yy, t0, t1, dx, col) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.25); if (a <= 0) return; let [x, y] = Array.isArray(o) ? o : wp(o, yy); const tx0 = x; y -= 74; x += dx || 0; g.save(); g.globalAlpha = a; g.font = '600 50px Kanit,sans-serif'; const w = g.measureText(str).width + 64, h = 94; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
        g.shadowColor = 'rgba(70,20,10,.28)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col || '#3b2020'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const pill = (str, x, y, a, o) => { if (a <= 0) return; o = o || {}; g.save(); g.globalAlpha = U.clamp(a); g.font = '600 ' + (o.fs || 46) + 'px Kanit,sans-serif'; const w = g.measureText(str).width + 52, h = (o.fs || 46) * 1.75; g.shadowColor = 'rgba(40,20,10,.25)'; g.shadowBlur = 12; g.shadowOffsetY = 4; g.fillStyle = o.bg || '#fffaf2'; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = o.fg || '#3b2a20'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const fd = (t0, t1) => U.clamp((t - t0) / 0.25) * U.clamp((t1 - t) / 0.2);
      const mark = (x, y, t1, ok) => { const k = U.easeBack(U.clamp((t - t1) / 0.35)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = ok ? '#2f9e6e' : '#d5553f'; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 11; g.lineCap = g.lineJoin = 'round'; g.beginPath(); if (ok) { g.moveTo(-19, 1); g.lineTo(-5, 16); g.lineTo(20, -14); } else { g.moveTo(-14, -14); g.lineTo(14, 14); g.moveTo(14, -14); g.lineTo(-14, 14); } g.stroke(); g.restore(); };
      /* level lines across the two glasses */
      if (b === 'cover' || b === 's1' || b === 's10') { const a = b === 'cover' ? 1 : b === 's1' ? 1 : fd(at('s10'), M10[0] + 0.6), lv = [0.4, b === 's10' ? 0.4 : 0.372]; if (a > 0) { g.save(); g.globalAlpha = a; g.lineWidth = 6; g.lineCap = 'round'; g.setLineDash([16, 14]); lv.forEach((h, i) => { const y = S.CT + 0.025 + h, x = (i ? 1 : -1) * S.GX, p = wq(x - 0.24, y, 0.42), q = wq(x + 0.24, y, 0.42); g.strokeStyle = b === 's10' ? '#2f9e6e' : i ? '#d5553f' : '#2f6fae'; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); }); g.restore(); } }
      if (b === 's1') bubble('ของพี่เยอะกว่า!', S.nana.userData.head, 0.6, M1[1] + 0.1, end('s1') - 0.05, -40);
      if (b === 's6') { const y = TT; pill('ช่วยงานมากกว่า', wq(X.lab + 1.15, y, 0.72)[0], wq(X.lab, y, 0.72)[1], fd(M6[0], M6[2] - 0.05), { fs: 40 }); const q = g6[2] + 0.1; pill('ได้ 2', wq(X.lab - 1.0, y, 0.72)[0], wq(X.lab, y, 0.72)[1], fd(q, end('s6')), { fs: 44 }); pill('ได้ 3', wq(X.lab + 1.0, y, 0.72)[0], wq(X.lab, y, 0.72)[1], fd(q, end('s6')), { fs: 44, bg: '#ffe08a' }); }
      if (b === 's7') S.sibs.forEach((o, i) => { const [x, y] = wq(X.sib + (i - 1.5) * 1.2, 1.78, 0.1), q = M7[2] + 0.35 + i * 0.3; if (i < 3) mark(x, y, q, true); else { const k = U.easeBack(U.clamp((t - q) / 0.35)); if (k > 0) { g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = '#8b90a8'; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 54px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('–', 0, 2); g.restore(); } } });
      if (b === 's9') { const y = wq(X.shoe, 0.11, 0.95)[1]; pill('ของน้อง', wq(X.shoe - 1.1, 0.2, 0.95)[0], y, fd(M9[0], end('s9')), { fs: 42 }); pill('ของพี่', wq(X.shoe + 1.1, 0.2, 0.95)[0], y, fd(M9[1], end('s9')), { fs: 42 }); }
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.1, y: 310, instant: true, lines: [[64, ['ทำไมพ่อแม่ถึงชอบแบ่งให้ลูก', '#fff']], [104, ['เท่ากันเป๊ะ?', '#ffe08a']]] },
      { t0: at('s1') + 0.1, t1: M1[1] - 0.15, y: 310, lines: [[62, ['น้ำส้ม 2 แก้ว', '#fff']], [72, [(t) => (t > M1[0] ? 'ต้องก้มดูว่าขอบเท่ากันไหม' : ' '), '#ffe08a']]] },
      { t0: M1[1], t1: end('s1') - 0.1, y: 310, lines: [[72, ['ต่างกันนิดเดียว', '#ffe08a']], [62, ['ก็เป็นเรื่องได้', '#fff']]] },
      { t0: at('s2') + 0.1, t1: M2[0] - 0.1, y: 310, lines: [[80, ['ไม่ใช่แค่น้ำส้ม', '#ffe08a']]] },
      { t0: M2[0], t1: end('s2') - 0.1, y: 290, lines: [[54, ['พ่อแม่ในอเมริกาที่มีลูกหลายคน', '#fff']], [84, [(t) => (t > M2[1] ? 'เกิน 2 ใน 3' : ' '), '#ffe08a']], [58, [(t) => (t > M2[2] - 0.1 ? 'แบ่งมรดกให้ลูกเท่ากันเป๊ะ' : ' '), '#fff']], [34, ['Bernheim & Severinov 2003', '#fff']]] },
      { t0: at('s3') + 0.1, t1: M3[0] - 0.1, y: 310, lines: [[58, ['นักเศรษฐศาสตร์', '#fff']], [70, ['อธิบายไว้แบบนี้', '#ffe08a']]] },
      { t0: M3[0], t1: end('s3') - 0.1, y: 290, lines: [[56, ['เราอาจกลัวลูกเข้าใจว่า', '#fff']], [74, [(t) => (t > M3[1] - 0.1 ? 'ได้น้อยกว่า' : ' '), '#ffe08a']], [74, [(t) => (t > M3[2] - 0.1 ? '= รักน้อยกว่า' : ' '), '#ffb199']], [34, ['เป็นคำอธิบายเชิงทฤษฎี · Bernheim & Severinov 2003', '#fff']]] },
      { t0: at('s4') + 0.1, t1: M4[0] - 0.1, y: 310, lines: [[84, ['แล้วเด็กคิดยังไง?', '#ffe08a']]] },
      { t0: M4[0], t1: M4[2] - 0.15, y: 290, lines: [[56, ['ให้เด็ก 6-8 ขวบช่วยแบ่ง', '#fff']], [76, [(t) => (t > M4[1] ? 'ยางลบ 5 ก้อน' : ' '), '#ffe08a']], [34, ['Shaw & Olson 2012', '#fff']]] },
      { t0: M4[2], t1: end('s4') - 0.1, y: 310, lines: [[62, ['ได้คนละ 2', '#fff']], [80, [(t) => (t > M4[3] - 0.1 ? 'เหลือ 1 ก้อน' : ' '), '#ffe08a']]] },
      { t0: at('s5') + 0.1, t1: end('s5') - 0.1, y: 290, lines: [[56, ['เด็กส่วนใหญ่เลือก', '#fff']], [88, [(t) => (t > M5[0] - 0.05 ? 'ทิ้งถังขยะ' : ' '), '#ffe08a']], [54, [(t) => (t > M5[1] - 0.05 ? 'ดีกว่าให้ใครได้มากกว่า' : ' '), '#fff']], [34, ['Shaw & Olson 2012', '#fff']]] },
      { t0: at('s6') + 0.1, t1: M6[1] - 0.1, y: 310, lines: [[58, ['แต่พอบอกว่า', '#fff']], [70, [(t) => (t > M6[0] - 0.1 ? 'มีคนหนึ่งช่วยงานมากกว่า' : ' '), '#ffe08a']]] },
      { t0: M6[1], t1: end('s6') - 0.1, y: 290, lines: [[64, ['เด็กกลับโอเค', '#fff']], [92, [(t) => (t > M6[2] - 0.1 ? '3 กับ 2' : ' '), '#8ff0b8']], [34, ['Shaw & Olson 2012', '#fff']]] },
      { t0: at('s7') + 0.1, t1: M7[1] - 0.1, y: 290, lines: [[58, ['ในบ้านจริงก็คล้ายกัน', '#fff']], [84, [(t) => (t > M7[0] ? 'ถามพี่น้อง ' + Math.round(135 * ease(M7[0], M7[0] + 1.6, t)) + ' บ้าน' : ' '), '#ffe08a']], [34, ['พี่น้องวัย 11 ปีขึ้นไป สหรัฐฯ · Kowal และคณะ 2002', '#fff']]] },
      { t0: M7[1], t1: end('s7') - 0.1, y: 290, lines: [[54, ['เรื่องที่พ่อแม่ทำให้ไม่เท่ากัน', '#fff']], [60, [(t) => (t > M7[2] - 0.1 ? 'เด็กบอกว่า “ยุติธรรมแล้ว”' : ' '), '#fff']], [84, [(t) => (t > M7[3] - 0.1 ? 'ราว 3 ใน 4' : ' '), '#ffe08a']], [34, ['74% ของเรื่องที่ไม่เท่ากัน · Kowal และคณะ 2002', '#fff']]] },
      { t0: at('s8') + 0.1, t1: M8[2] - 0.1, y: 310, lines: [[80, ['เหตุผลที่เด็กให้', '#ffe08a']], [34, ['Kowal & Kramer 1997 · ภาพเป็นตัวอย่างประกอบ', '#fff']]] },
      { t0: M8[2], t1: end('s8') - 0.1, y: 310, lines: [[60, ['นี่คือเด็กโตในอเมริกา', '#fff']], [70, [(t) => (t > M8[3] - 0.15 ? 'อาจไม่เหมือนทุกบ้าน' : ' '), '#ffe08a']]] },
      { t0: at('s9') + 0.1, t1: M9[2] - 0.1, y: 310, lines: [[72, [(t) => (t > M9[0] - 0.1 ? 'รองเท้าน้องขาด' : 'ลองคิดดู'), '#ffe08a']], [60, [(t) => (t > M9[1] - 0.1 ? 'ของพี่ยังดีอยู่' : ' '), '#fff']]] },
      { t0: M9[2], t1: M9[3] - 0.1, y: 310, lines: [[88, ['ซื้อ 2 คู่', '#ffe08a']], [58, ['ไม่มีใครน้อยใจ', '#fff']]] },
      { t0: M9[3], t1: end('s9') - 0.1, y: 310, lines: [[88, ['ซื้อคู่เดียว', '#ffe08a']], [58, [(t) => (t > M9[4] - 0.1 ? 'ลูกได้เห็นว่าเราดูที่ความจำเป็น' : ' '), '#fff']]] },
      { t0: at('s10') + 0.1, t1: M10[2] - 0.15, y: 310, lines: [[72, ['เราแบ่งเท่ากัน', '#ffe08a']], [62, [(t) => (t > M10[1] - 0.1 ? 'เพราะมันยุติธรรมที่สุด' : ' '), '#fff']]] },
      { t0: M10[2], t1: end('s10'), y: 310, lines: [[60, ['หรือเพราะเป็นทางที่', '#fff']], [84, ['ไม่ต้องอธิบาย?', '#ffe08a']]] },
    ],
    trans: ['s2', 's4', 's7', 's9', 's10'].map((id) => ({ t: at(id) - 0.3, dur: 0.6, type: 'iris', color: '#5f7f9a' })),
    audio: [[M1[1], 'softpop'], [M3[1], 'softpop'], [M4[3], 'softpop'], [g5[4], 'thunk'], [g6[2], 'softpop'], [M9[2], 'softpop'], [M9[3], 'paper'], [M10[2], 'softpop']].concat([0, 1, 2, 3, 4, 5, 6].map((i) => [M2[1] - 0.2 + i * 0.1, 'softpop']), [0, 1, 2, 3].map((i) => [M7[2] + 0.35 + i * 0.3, 'softpop']), [0, 1].map((i) => [M8[i], 'paper'])),
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, DUR - 1.4, Object.assign({}, CK.MUSIC.CUTE, { bpm: 84, mv: 0.03, bv: 0.04, shk: 0.01 }))],
  });
})();
