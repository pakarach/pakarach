/* พ่อแม่หัวจะปวด — ทำไมลูกเล่นซ่อนแอบ แล้วแค่ปิดตาตัวเอง? (info, format ทำไมลูกถึง..., voice Laomedeia, kit-family; 30 Dec 2026)
   Sources: Russell, Gee & Bullard 2012, "Why Do Young Children Hide by Closing Their Eyes?", J. Cognition and Development 13(4) + Univ. of Cambridge news 29 Oct 2012: mirrored goggles, 37 children, only 7 grasped that they could see out while others could not see their eyes, 6 of those 7 still felt invisible; children said head and body were visible; many felt hidden unless the two gazes met.
     Moll & Khalulyan 2017, "Not See, Not Hear, Not Speak", J. Cognition and Development 18(1): 24 US children aged 3-4; "can you hear her?" was denied more often when the adult covered her ears, although she hummed.
     Moll et al. 2015, J. Exp. Child Psychology 131: children drop this and learn to hide successfully some time between 4 and 5 (citing Hughes & Donaldson 1979; Flavell et al. 1980: about 2-4 years).
     CDC, Essentials for Parenting Toddlers and Preschoolers, "Steps for Giving Good Directions" (30 Apr 2026): be close, same level, eye contact, before giving a direction.
   Swapping roles in the game is our own idea, not a study.
   Build: node build.js pid-ta-son-aep.js pid-ta-son-aep.html --kit clay,family --title "ทำไมลูกเล่นซ่อนแอบ แล้วแค่ปิดตาตัวเอง?" --data reel=docs/family/safe.json --data vo=vo-pid-ta-son-aep.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 3.6], ['s1', 6], ['s2', 7], ['s3', 7.4], ['s4', 7.5], ['s5', 9.3], ['s6', 9.2], ['s7', 11], ['s8', 7], ['s9', 9.5], ['s10', 7], ['end', 1.6]];
  if (DATA.vo) { const add = { s1: 0.4, s4: 0.5, s5: 0.4, s6: 0.4, s8: 0.7, s9: 0.6, s10: 1.8 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.6 + (add[id] || 0); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const P = (id, f) => at(id) + B.dur(id) * f, TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const X = { liv: 0, lab: 40, seven: 80, two: 120, hum: 160, hide: 200, play: 240 };
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's10';
  /* frame: width in units, `top` lands at y ~ 800 of 1920 */
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const m = (id, n) => Array.from({ length: n }, (_, i) => TM(id, i, (i + 1) / (n + 1)));
  const M1 = m('s1', 3), M2 = m('s2', 3), M3 = m('s3', 3), M4 = m('s4', 3), M5 = m('s5', 5), M6 = m('s6', 3), M7 = m('s7', 4), M8 = m('s8', 2), M9 = m('s9', 5), M10 = m('s10', 3);
  const SH = {
    cover: [FW(0.35, 0.5, 4.7, 2.5, 0.07), FW(0.35, 0.5, 4.55, 2.48, 0.07)],
    s1: [FW(0.35, 0.5, 4.55, 2.48, 0.07), FW(0.3, 0.5, 4.4, 2.45, 0.07)],
    s2: [FW(0, 0.3, 5.1, 2.62, 0.06), FW(0, 0.3, 4.95, 2.6, 0.06)],
    s3: [FW(X.lab, 0.3, 5.0, 2.5, 0.06), FW(X.lab + 0.1, 0.3, 4.7, 2.42, 0.06)],
    s4: [FW(X.seven, 0.2, 4.6, 2.0, 0.12), FW(X.seven, 0.2, 4.45, 1.97, 0.12)],
    s5: [FW(X.lab + 1.95, 0.3, 4.5, 2.05, 0.05), FW(X.lab + 1.95, 0.3, 4.35, 2.03, 0.05)],
    s6: [FW(X.two, 0.2, 5.4, 2.62, 0.05), FW(X.two, 0.2, 5.25, 2.6, 0.05)],
    s7: [FW(X.hum, 0.2, 5.1, 2.62, 0.06), FW(X.hum, 0.2, 4.95, 2.6, 0.06)],
    s8: [FW(X.hide, 0.2, 5.5, 2.05, 0.08), FW(X.hide, 0.2, 5.4, 2.03, 0.08)],
    s9: [FW(0.1, 0.4, 5.3, 2.6, 0.07), FW(0.1, 0.4, 5.1, 2.5, 0.07)],
    s10: [FW(X.play - 0.1, 0.2, 6.75, 2.4, 0.08), FW(X.play - 0.1, 0.2, 6.65, 2.38, 0.08)],
  };
  const CAM = []; for (const id of ORDER) CAM.push(Object.assign({ t: at(id) }, SH[id][0]), Object.assign({ t: end(id) - 0.001 }, SH[id][1]));
  let CAMR = null; const pj = (v) => { v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; }, wp = (o, y) => pj(o.localToWorld(V3(0, y || 0, 0))), wq = (x, y, z) => pj(V3(x, y, z));

  const au = () => VE.audio;
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.05 }));
  VE.registerSfx('steps', (t, o) => { for (let i = 0; i < ((o && o.n) || 4); i++) au().tone(t + i * 0.33, 95, 0.05, { f2: 60, vol: 0.08 }); });
  VE.registerSfx('link', (t) => [659, 988].forEach((f, i) => au().tone(t + i * 0.1, f, 0.16, { vol: 0.035, rel: 0.3 })));
  VE.registerSfx('unlink', (t) => [494, 370].forEach((f, i) => au().tone(t + i * 0.12, f, 0.14, { vol: 0.04, rel: 0.2 })));
  VE.registerSfx('hum', (t, o) => { const N = [392, 440, 494, 440, 392, 330]; for (let i = 0; i < ((o && o.n) || 6); i++) au().tone(t + i * 0.36, N[i % 6], 0.28, { vol: 0.028, att: 0.05, rel: 0.12 }); });

  VE.run({
    DUR, file: 'pid-ta-son-aep', title: 'ทำไมลูกเล่นซ่อนแอบ แล้วแค่ปิดตาตัวเอง?', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'เรื่องต้องรู้', icon: 'heart', color: '#ff8fab', bg: ['#ece6f6', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(34,24,56,.32)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene); scene.add(key.target);
      const M = (c) => (typeof c === 'string' ? FAM.mat(c, 0.75) : c);
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 48), M(c)); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, M(c), a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const room = (x, wall, floor, wain) => { const g = new T.Group(); g.position.x = x; scene.add(g); const w = new T.Mesh(new T.PlaneGeometry(16, 10), FAM.mat(wall, 0.95)); w.position.set(0, 5, -1.7); w.receiveShadow = true; g.add(w); if (wain) { box(g, 16, 1.0, 0.06, wain, 0, 0.5, -1.67, 0.02); box(g, 16, 0.09, 0.1, '#fff6ea', 0, 1.02, -1.64, 0.03); } box(g, 16, 0.14, 0.1, '#fff6ea', 0, 0.07, -1.62, 0.02); const f = new T.Mesh(new T.PlaneGeometry(16, 26), FAM.mat(floor, 0.88)); f.rotation.x = -PI / 2; f.position.set(0, 0, 11.2); f.receiveShadow = true; g.add(f); return g; };

      /* living room: lilac wall, mustard sofa, tall plant */
      const L = room(X.liv, '#c6b7e2', '#b97f5c', '#ab99cf');
      cyl(L, 2.35, 2.35, 0.03, '#4f8f93', 0.1, 0.016, 0.75); cyl(L, 2.0, 2.0, 0.034, '#6aa7a6', 0.1, 0.018, 0.75);
      const sofa = new T.Group(); sofa.position.set(-1.25, 0, -1.05); L.add(sofa); const sc = '#e0a03a', sd = '#c98a2c';
      box(sofa, 2.3, 0.3, 0.86, sd, 0, 0.2, 0, 0.08); box(sofa, 2.3, 0.86, 0.26, sc, 0, 0.66, -0.36, 0.12); for (const k of [-1, 1]) { box(sofa, 0.28, 0.62, 0.9, sc, k * 1.15, 0.38, 0.01, 0.12); box(sofa, 0.96, 0.15, 0.72, sc, k * 0.5, 0.41, 0.06, 0.07); }
      const cu = box(sofa, 0.42, 0.42, 0.14, '#e8505b', -0.72, 0.68, -0.1, 0.07); cu.rotation.set(-0.3, 0.15, 0.12);
      const win = new T.Group(); win.position.set(1.75, 2.75, -1.65); L.add(win); const sky = new T.Mesh(new T.PlaneGeometry(1.5, 1.4), new T.MeshBasicMaterial({ color: FAM.col('#bfe3f5') })); win.add(sky); for (const [w, h, x, y] of [[1.7, 0.12, 0, 0.72], [1.8, 0.14, 0, -0.72], [0.12, 1.5, -0.8, 0], [0.12, 1.5, 0.8, 0], [0.06, 1.4, 0, 0], [1.5, 0.06, 0, 0]]) box(win, w, h, 0.1, '#fff6ea', x, y, 0.05, 0.02);
      const fr = box(L, 0.8, 0.62, 0.06, '#a8683f', -1.5, 2.35, -1.64, 0.03); box(fr, 0.64, 0.46, 0.03, '#f3dfc0', 0, 0, 0.03, 0.02); ball(fr, 0.1, '#e8505b', -0.12, 0.02, 0.05, 1, 1, 0.2); ball(fr, 0.13, '#4f8f93', 0.12, -0.04, 0.05, 1, 1, 0.2);
      const plant = new T.Group(); plant.position.set(2.55, 0, -1.2); L.add(plant); cyl(plant, 0.27, 0.2, 0.46, '#e07a5f', 0, 0.23, 0); cyl(plant, 0.03, 0.035, 0.6, '#7a5a3c', 0, 0.7, 0); for (let i = 0; i < 8; i++) { const a = i * 0.8; ball(plant, 0.2, i % 2 ? '#5b9b68' : '#6fae78', 0.2 * Math.cos(a), 1.05 + 0.13 * (i % 3), 0.2 * Math.sin(a), 0.9, 1.2, 0.9); }
      /* blocks for s9 */
      const toys = new T.Group(); L.add(toys); const bx = (c, x, y, z, r) => { const o = box(toys, 0.26, 0.26, 0.26, c, x, y, z, 0.04); o.rotation.y = r; }; bx('#e8505b', 1.78, 0.165, 1.35, 0.1); bx('#3f7fd0', 1.78, 0.427, 1.35, -0.15); bx('#f2b632', 1.78, 0.69, 1.35, 0.25); bx('#8d7bb5', 2.12, 0.165, 1.3, 0.5);

      /* research room */
      const lab = (x) => { const g = room(x, '#9fd0cd', '#5f9a9c', '#86bdba'); return g; };
      const LB = lab(X.lab); box(LB, 1.5, 0.9, 0.08, '#fffaf2', -1.95, 2.5, -1.62, 0.03); for (let i = 0; i < 4; i++) box(LB, [0.9, 1.1, 0.7, 1.0][i], 0.07, 0.03, ['#e8505b', '#c9d6d6', '#c9d6d6', '#c9d6d6'][i], -1.95, 2.75 - i * 0.17, -1.56, 0.01);
      box(LB, 1.4, 0.75, 0.45, '#e8b482', -2.75, 0.375, -1.35, 0.04); cyl(LB, 0.15, 0.12, 0.26, '#e8505b', -2.4, 0.88, -1.35); for (let i = 0; i < 3; i++) box(LB, 0.4, 0.09, 0.28, ['#3f7fd0', '#f2b632', '#8d7bb5'][i], -3.0, 0.795 + i * 0.09, -1.35, 0.02);

      /* seven children with goggles */
      const SV = room(X.seven, '#f0c8a0', '#a8705c', '#e3b485');
      const mirT = FAM.tex(256, 128, (c) => { const g = c.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#e9f8ff'); g.addColorStop(0.45, '#8cc4e8'); g.addColorStop(0.52, '#5a86b8'); g.addColorStop(1, '#c4d8ea'); c.fillStyle = g; c.fillRect(0, 0, 256, 128); c.fillStyle = 'rgba(255,255,255,.75)'; for (const [x, w] of [[58, 26], [96, 10], [176, 20]]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + w, 0); c.lineTo(x + w - 44, 128); c.lineTo(x - 44, 128); c.fill(); } });
      const mirM = () => FAM.mat('#ffffff', 0.18, { map: mirT, emissive: new T.Color('#ffffff'), emissiveMap: mirT, emissiveIntensity: 0.22 });
      const lensG = (w, h, r) => { const q = new T.Shape(), a = w / 2, b = h / 2; q.moveTo(-a + r, -b); q.lineTo(a - r, -b); q.quadraticCurveTo(a, -b, a, -b + r); q.lineTo(a, b - r); q.quadraticCurveTo(a, b, a - r, b); q.lineTo(-a + r, b); q.quadraticCurveTo(-a, b, -a, b - r); q.lineTo(-a, -b + r); q.quadraticCurveTo(-a, -b, -a + r, -b); const g = new T.ShapeGeometry(q, 12), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); return g; };
      box(SV, 3.3, 0.72, 0.85, '#c98a5e', 0, 0.36, -0.6, 0.04); const COL = ['#e07a5f', '#5f8fb8', '#d9a441', '#7fae7a', '#a678b8', '#d9728c', '#4f9c97'];
      const pegs = COL.map((c, i) => { const g = new T.Group(); const bk = i < 3; g.position.set(bk ? (i - 1) * 0.92 : (i - 4.5) * 0.92, bk ? 0.72 : 0, bk ? -0.6 : 0.5); g.userData.y = bk ? 0.72 : 0; SV.add(g); const mats = [FAM.mat(c, 0.75), FAM.mat('#f6c6a4', 0.65), FAM.mat('#4a3428', 0.8), FAM.mat('#33302f', 0.6), mirM()]; const b = FAM.mesh(new T.CylinderGeometry(0.15, 0.27, 0.6, 40), mats[0]); b.position.y = 0.3; const h = FAM.ball(0.28, mats[1]); h.position.y = 0.8; const cap = FAM.mesh(new T.SphereGeometry(0.297, 32, 16, 0, 2 * PI, 0, PI * 0.42), mats[2]); cap.position.y = 0.81; cap.rotation.x = -0.25; g.add(b, h, cap);
        const fr2 = FAM.mesh(new T.BoxGeometry(0.44, 0.2, 0.1), mats[3]); fr2.position.set(0, 0.8, 0.25); const ln = FAM.mesh(lensG(0.4, 0.16, 0.05), mats[4]); ln.position.set(0, 0.8, 0.303); g.add(fr2, ln); mats.forEach((q) => { q.transparent = true; }); g.userData.mats = mats; g.userData.parts = [b, h, cap, fr2, ln]; return g; });

      /* two people, one line between their eyes */
      const TW = room(X.two, '#b7c8ea', '#7a86b0', '#a0b4dd'); box(TW, 1.1, 0.42, 1.0, '#e8b482', 1.5, 0.21, 0.1, 0.05);

      /* humming */
      const HM = lab(X.hum); box(HM, 1.0, 0.42, 0.9, '#e8b482', 1.25, 0.21, 0.1, 0.05);
      const notes = Array.from({ length: 5 }, (_, i) => { const g = new T.Group(), c = FAM.mat(['#e8505b', '#f2b632', '#3f7fd0'][i % 3], 0.5); const h = FAM.ball(0.075, c, 1.2, 0.9, 0.7); const s = FAM.box(0.028, 0.3, 0.028, c, 0.01); s.position.set(0.075, 0.15, 0); const f = FAM.box(0.13, 0.05, 0.028, c, 0.01); f.position.set(0.13, 0.275, 0); f.rotation.z = -0.35; g.add(h, s, f); scene.add(g); return g; });

      /* hiding places */
      const carton = (p, x, z, w, h, d) => { const g = new T.Group(); g.position.set(x, 0, z); p.add(g); const c = '#c98d55', c2 = '#b67a45'; box(g, w, h, 0.06, c, 0, h / 2, d / 2, 0.02); box(g, w, h, 0.06, c2, 0, h / 2, -d / 2, 0.02); for (const k of [-1, 1]) { box(g, 0.06, h, d, c2, k * (w / 2 - 0.03), h / 2, 0, 0.02); const fl = box(g, 0.05, 0.42, d * 0.94, c, k * (w / 2 + 0.17), h - 0.09, 0, 0.02); fl.rotation.z = -k * 0.85; } box(g, 0.2, h, 0.015, '#e9cf9f', 0, h / 2, d / 2 + 0.032, 0.005); return g; };
      const HD = room(X.hide, '#f0b9a6', '#8a6f9e', '#e09f8a'); cyl(HD, 0.95, 0.95, 0.03, '#a78bbf', -1.25, 0.016, 0.35); carton(HD, 1.2, 0.35, 1.7, 1.12, 1.7);
      const PL = room(X.play, '#a9d3b6', '#b98a5e', '#92c0a1'); carton(PL, 1.6, 0.25, 2.0, 1.2, 1.9); cyl(PL, 0.9, 0.9, 0.03, '#e0a86a', -2.1, 0.016, 0.4); box(PL, 0.75, 0.6, 0.06, '#fff6ea', -1.3, 2.75, -1.64, 0.03); ball(PL, 0.18, '#f2b632', -1.3, 2.75, -1.6, 1, 1, 0.2);

      /* cast */
      const mom = FAM.make('mom'), dad = FAM.make('dad'), kid = FAM.make('mama'), nana = FAM.make('nana');
      const tester = FAM.make('mama', { hair: '#5b3a28', spec: { stripe: null, top: '#f2b632', trim: '#d99a1e', bottom: '#4f6fa8', shoe: '#e07a5f', brow: '#5b3a28' } });
      const res = FAM.make('mom', { patch: false, hair: '#3a2c30', spec: { top: '#f4f1ea', trim: '#d9d3c6', inner: '#5f8fb8', bottom: '#4b4a57', shoe: '#5f8fb8', brow: '#3a2c30' } });
      for (const o of [mom, dad, kid, nana, tester, res]) { o.rotation.order = 'YXZ'; scene.add(o); }
      /* head gear, in head units */
      const strap = (g, c, y, h) => { const o = FAM.mesh(new T.CylinderGeometry(0.785, 0.785, h, 48, 1, true), FAM.mat(c, 0.8, { side: T.DoubleSide })); o.position.set(0, y, -0.02); o.scale.z = 0.95; g.add(o); return o; };
      const gog = new T.Group(); tester.userData.head.add(gog); { const ey = -0.115; box(gog, 1.02, 0.42, 0.16, '#33302f', 0, ey, 0.69, 0.14); const ln = FAM.mesh(lensG(0.92, 0.33, 0.12), mirM()); ln.position.set(0, ey, 0.776); gog.add(ln); for (const k of [-1, 1]) { const a = box(gog, 0.36, 0.13, 0.06, '#e8505b', k * 0.635, ey, 0.5, 0.02); a.rotation.y = k * 0.95; } const st = strap(gog, '#e8505b', ey, 0.13); st.geometry.dispose(); st.geometry = new T.CylinderGeometry(0.785, 0.785, 0.13, 48, 1, true, 0.95, 2 * PI - 1.9); }
      const blind = new T.Group(); tester.userData.head.add(blind); { const s1 = strap(blind, '#3f4f7f', -0.1, 0.3); s1.scale.set(0.96, 1, 0.92); for (const k of [-1, 1]) { const e = box(blind, 0.3, 0.12, 0.05, '#3f4f7f', k * 0.14, -0.1, -0.8, 0.02); e.rotation.z = k * 0.5; } }
      const muff = new T.Group(); res.userData.head.add(muff); { const b = FAM.mesh(new T.TorusGeometry(0.93, 0.04, 14, 60, PI), FAM.mat('#33302f', 0.5)); b.position.set(0, -0.08, 0.16); muff.add(b); for (const k of [-1, 1]) { ball(muff, 0.24, '#e8505b', k * 0.92, -0.1, 0.14, 0.62, 1, 1); ball(muff, 0.2, '#33302f', k * 1.02, -0.1, 0.14, 0.45, 1, 1); } }
      return { key, toys, pegs, notes, mom, dad, kid, nana, tester, res, gog, blind, muff };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), K = s.kid, D = s.dad, M = s.mom, N = s.nana, Q = s.tester, R = s.res, t0 = at(b); let S = 0;
      for (const o of [K, D, M, N, Q, R]) { o.visible = false; o.userData.setExpr('normal'); } s.notes.forEach((o) => (o.visible = false)); s.toys.visible = b === 's9';
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); };
      if (b === 'cover' || b === 's1') {
        put(K, -0.35, 0, 0.75, 0.1); K.userData.setExpr('happy'); K.userData.tick(t, null, { peek: 1, head: [0.04, 0.04 * Math.sin(t * 1.3), 0.05 * Math.sin(t * 1.7)], talk: b === 's1' && t > M1[2] && t < M1[2] + 1.0 });
        put(D, 1.5, 0, -0.2, -0.55); D.userData.tick(t + 1, null, { head: [0.16, -0.12, 0.05], arm: { 1: [0.36, 0.34, 0.36], '-1': [0.44, 0.12, 0.16] } });
      } else if (b === 's2') {
        put(M, -1.25, 0, 0.1, 0.8); M.userData.tick(t, null, { head: [0.14, 0.1, 0] }); put(K, 1.2, 0, 0.35, -0.6); K.userData.setExpr('happy'); K.userData.tick(t, null, { peek: 1, head: [0.02, 0, 0.04 * Math.sin(t * 1.7)] });
      } else if (b === 's3' || b === 's5') {
        S = X.lab; s.muff.visible = false; const g3 = b === 's3'; s.gog.visible = g3; s.blind.visible = !g3;
        if (g3) { const tn = ease(M3[1], M3[1] + 0.5, t); put(Q, S + 1.1, 0, 0.45, mix(-0.12, -0.42, tn)); Q.userData.tick(t, null, { head: [mix(0, -0.12, tn), mix(0, -0.15, tn) + 0.12 * Math.sin(t * 1.4) * (1 - tn), 0] }); put(R, S - 1.15, 0, 0, 0.62); R.userData.tick(t, null, { head: [0.12, 0.15, 0.06 * ease(M3[2], M3[2] + 0.5, t)] }); }
        else { put(Q, S + 1.15, 0, 0.45, 0.12); Q.userData.tick(t, null, { down: true, head: [0, 0.05 * Math.sin(t * 1.2), 0.03 * Math.sin(t)] }); }
      } else if (b === 's4') {
        S = X.seven; s.pegs.forEach((g, i) => { const q = M4[2] - 0.3 + i * 0.1, k = i < 6 ? ease(q, q + 0.4, t) : 0, hop = U.clamp((t - M4[1] - i * 0.09) / 0.35); g.position.y = g.userData.y + (i < 6 ? 0.1 * Math.sin(hop * PI) : 0); g.userData.mats.forEach((mt) => { mt.opacity = 1 - 0.74 * k; mt.depthWrite = k < 0.5; }); g.userData.parts.forEach((o) => (o.castShadow = k < 0.5)); });
      } else if (b === 's6') {
        S = X.two; const off = ease(M6[2] - 0.1, M6[2] + 0.5, t), on = ease(M6[1] - 0.6, M6[1], t);
        put(M, S - 1.45, 0, 0.1, 1.0); M.userData.tick(t, null, { head: [0.02, mix(-0.7, 0.18, on), 0] });
        put(K, S + 1.5, 0.42, 0.1, mix(-1.0, 0.45, off)); K.userData.tick(t, null, { head: [mix(-0.02, 0.05, off), mix(-0.15, 0.3, off), 0] });
      } else if (b === 's7') {
        S = X.hum; s.muff.visible = true; s.gog.visible = s.blind.visible = false;
        put(R, S - 1.25, 0, 0.1, 0.45); R.userData.tick(t, null, { head: [0.04, 0.12, 0.06 * Math.sin(t * 3)] });
        const no = t > M7[2] ? 0.28 * Math.sin((t - M7[2]) * 8) * (1 - ease(M7[2] + 1.0, M7[2] + 1.4, t)) : 0; put(Q, S + 1.25, 0.42, 0.25, -0.4); Q.userData.tick(t, null, { head: [0, -0.1 + no, 0], talk: t > M7[2] && t < M7[2] + 0.9 });
        s.notes.forEach((o, i) => { const u = ((t - M7[0]) * 0.4 + 1 - i * 0.2) % 1, live = t > M7[0] + 0.2 + i * 0.5; o.visible = live && u > 0.02; o.position.set(S - 0.2 + 0.66 * u, 1.85 + 0.55 * Math.sin(u * PI) + 0.05 * Math.sin(t * 4 + i), 0.75); o.rotation.z = 0.2 * Math.sin(t * 3 + i); o.scale.setScalar(Math.max(0.01, Math.min(1, u * 6, (1 - u) * 6))); });
      } else if (b === 's8') {
        S = X.hide; put(N, S - 1.25, 0, 0.35, 0.15); N.userData.setExpr('happy'); N.userData.tick(t, null, { peek: 1, head: [0.02, 0, 0.06 * Math.sin(t * 1.8)] });
        const d = ease(M8[1] + 0.2, M8[1] + 0.8, t), up = ease(M8[1] + 1.7, M8[1] + 2.2, t); put(K, S + 1.2, FAM.seat(K, 0.05) + 0.12 - 0.95 * d * (1 - 0.62 * up), 0.3, -0.1); K.visible = true; K.userData.setExpr('normal'); K.userData.tick(t, null, { legs: 'sit', head: [0, 0.2 * Math.sin(t * 1.5), 0], arm: { 1: [0.36, 0.14, 0.2], '-1': [0.36, 0.14, 0.2] } });
      } else if (b === 's9') {
        const w = U.clamp((t - M9[1]) / 1.15), sit = ease(M9[2] - 0.05, M9[2] + 0.7, t), lk = ease(M9[3] - 0.7, M9[3] - 0.05, t); const go = w > 0 && w < 1;
        put(M, mix(-1.5, -0.8, w), mix(0, FAM.seat(M, 0.08), sit) + (go ? 0.03 * Math.abs(Math.sin(t * 9)) : 0), mix(-0.1, 0.55, w), mix(0.95, 1.1, w)); M.userData.tick(t, null, Object.assign({ head: [mix(0.14, 0.03, sit), 0.12, 0], talk: t > M9[4] && t < end('s9') - 0.6 }, go ? { legs: 'walk' } : { sit }));
        put(K, 1.15, 0, 0.6, mix(0.45, -0.95, lk)); if (lk > 0.9) K.userData.setExpr('normal'); K.userData.tick(t, null, { head: [mix(0.28, -0.03, lk), mix(0.1, -0.15, lk), 0], down: lk < 0.3 });
      } else {
        S = X.play; const f = ease(M10[0] + 0.2, M10[0] + 0.9, t); put(N, S - 2.1, 0, 0.4, 0.2); N.userData.setExpr('happy'); N.userData.tick(t, null, { peek: 1, head: [0.02, 0, 0.05 * Math.sin(t * 1.8)] });
        put(D, S + 1.6, FAM.seat(D, 0.05) + 0.02, 0.2, -0.12); D.userData.tick(t, null, { legs: 'sit', head: [0.02, -0.1 - 0.12 * f, 0.03], arm: { 1: [0.44, 0.12, 0.2], '-1': [0.44, 0.12, 0.2] } });
        put(K, S - 0.55, 0, 0.55, mix(-0.35, 0.75, f)); K.userData.tick(t, null, { head: [-0.04, mix(-0.3, 0.2, f) , 0] });
      }
      s.key.position.set(S - 3.6, 6.2, 6); s.key.target.position.set(S, 0.6, 0); s.key.intensity = 0.93; VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#c6b7e2', '#8a6f7e'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const bubble = (str, o, yy, t0, t1, dx, col) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.25); if (a <= 0) return; let [x, y] = Array.isArray(o) ? o : wp(o, yy); const tx0 = x; y -= 74; x += dx || 0; g.save(); g.globalAlpha = a; g.font = '600 50px Kanit,sans-serif'; const w = g.measureText(str).width + 64, h = 94; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
        g.shadowColor = 'rgba(40,20,60,.28)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col || '#3b2020'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const pill = (str, x, y, a, o) => { if (a <= 0) return; o = o || {}; g.save(); g.globalAlpha = U.clamp(a); g.font = '600 ' + (o.fs || 46) + 'px Kanit,sans-serif'; const w = g.measureText(str).width + 52, h = (o.fs || 46) * 1.75; x = U.clamp(x, 95 + w / 2, 955 - w / 2); g.shadowColor = 'rgba(40,20,40,.28)'; g.shadowBlur = 12; g.shadowOffsetY = 4; g.fillStyle = o.bg || '#fffaf2'; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = o.fg || '#3b2a30'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const fd = (t0, t1) => U.clamp((t - t0) / 0.25) * U.clamp((t1 - t) / 0.2), GR = '#2f9e6e', RD = '#d5404c';
      const mark = (x, y, t1, kind, r) => { const k = U.easeBack(U.clamp((t - t1) / 0.35)) * (r || 40) / 40; if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = kind === 'ok' ? GR : kind === 'q' ? '#7a5bb0' : RD; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = 11; g.lineCap = g.lineJoin = 'round'; if (kind === 'q') { g.font = '800 58px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 0, 4); } else { g.beginPath(); if (kind === 'ok') { g.moveTo(-19, 1); g.lineTo(-5, 16); g.lineTo(20, -14); } else { g.moveTo(-14, -14); g.lineTo(14, 14); g.moveTo(14, -14); g.lineTo(-14, 14); } g.stroke(); } g.restore(); };
      /* dashed sight line a -> b, drawn to share k */
      const sight = (a, c, k, col, al, both, bend) => { if (k <= 0 || al <= 0) return; const cx = (a[0] + c[0]) / 2, cy = (a[1] + c[1]) / 2 + (bend || 0), q = (u) => [(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * cx + u * u * c[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * cy + u * u * c[1]]; g.save(); g.globalAlpha = al; g.strokeStyle = g.fillStyle = col; g.lineWidth = 11; g.lineCap = 'round'; g.setLineDash([4, 24]); g.beginPath(); for (let i = 0; i <= 30; i++) { const v = q(k * i / 30); i ? g.lineTo(v[0], v[1]) : g.moveTo(v[0], v[1]); } g.stroke(); g.setLineDash([]); const head = (u, w) => { const p1 = q(u), p0 = q(w), an = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]); g.save(); g.translate(p1[0], p1[1]); g.rotate(an); g.beginPath(); g.moveTo(26, 0); g.lineTo(-10, -20); g.lineTo(-10, 20); g.fill(); g.restore(); }; head(k, Math.max(0, k - 0.06)); if (both && k > 0.98) head(0, 0.06); g.restore(); };
      const eye = (o, hr, out) => pj(o.userData.head.localToWorld(V3(0, -0.18 * hr, hr * (1.02 + (out || 0)))));
      if (b === 's1') { const a = fd(M1[0], M1[2] - 0.1), p = wq(-0.35, 1.02, 0.75); if (a > 0) { const hh = 262, ww = 208; g.save(); g.globalAlpha = a; g.strokeStyle = '#fff6ea'; g.lineWidth = 9; g.lineCap = 'round'; g.setLineDash([26, 22]); g.lineDashOffset = -t * 40; g.beginPath(); g.roundRect(p[0] - ww, p[1] - hh, ww * 2, hh * 2, 60); g.stroke(); g.restore(); }
        bubble('ไม่มีใครเห็นหรอก!', S.kid.userData.head, 0.98, M1[2] - 0.05, end('s1'), -70, '#d5404c'); }
      if (b === 's2') { const e1 = eye(S.kid, 0.66, 0.95), e2 = eye(S.mom, 0.75, 0.12), z = end('s2'), k1 = ease(at('s2') + 1.2, at('s2') + 1.9, t), k2 = ease(M2[1], M2[1] + 0.6, t); const mid = [(e1[0] + e2[0]) / 2, (e1[1] + e2[1]) / 2];
        sight([e1[0], e1[1] - 12], [mid[0] + 12, mid[1] - 58], k1, RD, fd(at('s2') + 1.2, z), false, -26); mark(mid[0] - 22, mid[1] - 66, at('s2') + 1.8, 'no', 36); sight([e2[0] + 4, e2[1] + 34], [mid[0] - 6, mid[1] + 74], k2, '#7a5bb0', fd(M2[1], z), false, 16); mark(mid[0] + 42, mid[1] + 80, M2[1] + 0.5, 'q', 36); }
      if (b === 's3') { const e1 = eye(S.tester, 0.66, 0.3), e2 = eye(S.res, 0.75, 0.12), z = end('s3'), mid = [(e1[0] + e2[0]) / 2, (e1[1] + e2[1]) / 2]; sight([e1[0] - 46, e1[1] - 20], [e2[0] + 48, e2[1] - 20], ease(M3[1] + 0.3, M3[1] + 0.9, t), GR, fd(M3[1] + 0.3, z), false, -20); mark(mid[0], mid[1] - 78, M3[1] + 0.9, 'ok', 34); sight([e2[0] + 6, e2[1] + 34], [mid[0] + 8, mid[1] + 58], ease(M3[2] + 0.2, M3[2] + 0.7, t), RD, fd(M3[2] + 0.2, z), false, 12); mark(mid[0] + 52, mid[1] + 66, M3[2] + 0.7, 'no', 34); }
      if (b === 's5') { const xx = 700, h = wp(S.tester.userData.head, 0.1), bd = wq(X.lab + 1.15, 0.55, 0.6), z = end('s5'); const row = (str, y, tx, ty, t1, t2, ok, bg) => { const a = fd(t1, z); if (a <= 0) return; g.save(); g.globalAlpha = a; g.strokeStyle = '#fffaf2'; g.lineWidth = 7; g.lineCap = 'round'; g.setLineDash([3, 17]); g.beginPath(); g.moveTo(tx, ty); g.lineTo(xx - 80, y); g.stroke(); g.restore(); pill(str, xx, y, a, { fs: 48, bg }); mark(xx + 170, y, t2, ok ? 'ok' : 'no', 36); };
        row('หัว', h[1] - 30, h[0] + 190, h[1] - 30, M5[0], M5[2] + 0.3, true); row('ตัว', bd[1], bd[0] + 105, bd[1], M5[1], M5[2] + 0.6, true); const y3 = (h[1] - 30 + bd[1]) / 2; { const a = fd(M5[3], z); pill('“ตัวเขา”', xx, y3, a, { fs: 48, bg: '#ffe08a' }); mark(xx + 170, y3, M5[3] + 0.5, 'no', 36); } }
      if (b === 's6') { const e1 = eye(S.mom, 0.75, 0.12), e2 = eye(S.kid, 0.66, 0.14), z = end('s6'), k = ease(M6[1], M6[1] + 0.6, t), off = M6[2] - 0.05; if (t < off) { sight([e1[0] + 14, e1[1]], [e2[0] - 14, e2[1]], k, GR, 1, true); if (k > 0) mark((e1[0] + e2[0]) / 2, (e1[1] + e2[1]) / 2 - 76, M6[1] + 0.6, 'ok', 38); } else { const mx = 545, my = e1[1]; sight(e1, [mx - 30, my], 1, RD, fd(off, z), false); mark(mx + 40, my, off + 0.1, 'no', 42); } }
      if (b === 's7') { bubble('ไม่ได้ยิน', S.tester.userData.head, 0.98, M7[2], end('s7'), -10, '#2f5f96'); }
      if (b === 's8') { const y = wq(X.hide, 2.02, 0.3)[1] - 34; pill('ราว 2-4 ขวบ', wq(X.hide - 1.25, 0, 0.35)[0], y, fd(at('s8') + 0.3, end('s8')), { fs: 42 }); pill('4-5 ขวบ', wq(X.hide + 1.2, 0, 0.3)[0], y, fd(M8[1] + 0.8, end('s8')), { fs: 42, bg: '#ffe08a' }); }
      if (b === 's9') { const e1 = eye(S.mom, 0.75, 0.12), e2 = eye(S.kid, 0.66, 0.14), k = ease(M9[3], M9[3] + 0.5, t); sight(e1, e2, k, GR, fd(M9[3], end('s9')), true); }
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.1, y: 310, instant: true, lines: [[72, ['ทำไมลูกเล่นซ่อนแอบ', '#fff']], [92, ['แล้วแค่ปิดตาตัวเอง?', '#ffe08a']]] },
      { t0: at('s1') + 0.1, t1: M1[1] - 0.1, y: 310, lines: [[72, ['ยืนอยู่กลางห้อง', '#fff']], [88, [(t) => (t > M1[0] - 0.1 ? 'เห็นทั้งตัว' : ' '), '#ffe08a']]] },
      { t0: M1[1], t1: end('s1') - 0.1, y: 310, lines: [[80, ['แต่ลูกมั่นใจมาก', '#ffe08a']]] },
      { t0: at('s2') + 0.1, t1: M2[2] - 0.15, y: 300, lines: [[50, ['เรามักคิดว่า', '#fff']], [64, ['ลูกมองไม่เห็นเรา', '#ffe08a']], [60, [(t) => (t > M2[0] - 0.05 ? 'เลยนึกว่าเราก็มองไม่เห็นเขา' : ' '), '#fff']]] },
      { t0: M2[2], t1: end('s2') - 0.1, y: 310, lines: [[82, ['อาจไม่ใช่แค่นั้น', '#ffe08a']]] },
      { t0: at('s3') + 0.1, t1: M3[1] - 0.15, y: 290, lines: [[54, ['นักวิจัยที่เคมบริดจ์', '#fff']], [78, [(t) => (t > M3[0] - 0.1 ? 'ให้เด็กใส่แว่นกระจก' : ' '), '#ffe08a']], [34, ['Russell, Gee & Bullard 2012 · เด็กราว 3-4 ขวบ', '#fff']]] },
      { t0: M3[1], t1: end('s3') - 0.1, y: 300, lines: [[62, ['เด็กมองออกมาเห็นปกติ', '#8ff0b8']], [62, [(t) => (t > M3[2] - 0.1 ? 'แต่คนอื่นมองไม่เห็นตาเด็ก' : ' '), '#ffb199']]] },
      { t0: at('s4') + 0.1, t1: M4[1] - 0.1, y: 290, lines: [[84, ['เด็ก 7 คน', '#ffe08a']], [56, [(t) => (t > M4[0] - 0.1 ? 'เข้าใจว่าแว่นนี้ทำงานยังไง' : ' '), '#fff']], [34, ['จากเด็กที่ลองแว่นทั้งหมด 37 คน · Russell และคณะ 2012', '#fff']]] },
      { t0: M4[1], t1: end('s4') - 0.1, y: 290, lines: [[100, ['6 ใน 7 คน', '#ffe08a']], [58, [(t) => (t > M4[1] + 1.0 ? 'ยังบอกว่า “ไม่มีใครเห็นเขา”' : ' '), '#fff']], [34, ['กลุ่มเล็กมาก · Russell และคณะ 2012', '#fff']]] },
      { t0: at('s5') + 0.1, t1: M5[2] - 0.1, y: 300, lines: [[58, ['พอปิดตา แล้วถามเด็กว่า', '#fff']], [80, [(t) => (t > M5[1] - 0.05 ? 'เห็นตัวไหม?' : t > M5[0] - 0.05 ? 'เห็นหัวไหม?' : ' '), '#ffe08a']]] },
      { t0: M5[2], t1: M5[3] - 0.1, y: 300, lines: [[96, ['“เห็น”', '#8ff0b8']]] },
      { t0: M5[3], t1: end('s5') - 0.1, y: 290, lines: [[62, ['แค่ไม่เห็น “ตัวเขา”', '#fff']], [84, [(t) => (t > M5[4] - 0.1 ? 'ที่เป็นเขา' : ' '), '#ffe08a']], [34, ['Russell และคณะ 2012', '#fff']]] },
      { t0: at('s6') + 0.1, t1: M6[2] - 0.1, y: 290, lines: [[54, ['สำหรับเด็กวัยนี้ จะ “เห็นกัน” ได้', '#fff']], [74, [(t) => (t > M6[1] - 0.1 ? 'ตาต้องเจอกันทั้งสองฝ่าย' : ' '), '#8ff0b8']], [34, ['คำอธิบายของนักวิจัย · Russell และคณะ 2012', '#fff']]] },
      { t0: M6[2], t1: end('s6') - 0.1, y: 300, lines: [[62, ['ถ้าฝ่ายหนึ่งไม่มอง', '#fff']], [70, [(t) => (t > M6[2] + 1.3 ? 'ก็เหมือนยังไม่เห็นกัน' : ' '), '#ffb199']]] },
      { t0: at('s7') + 0.1, t1: M7[2] - 0.1, y: 290, lines: [[60, ['ให้ผู้ใหญ่ปิดหู แล้วถามเด็กว่า', '#fff']], [72, [(t) => (t > M7[1] - 0.1 ? 'ได้ยินเสียงเขาไหม?' : ' '), '#ffe08a']], [34, ['เด็ก 3-4 ขวบ 24 คน สหรัฐฯ · Moll & Khalulyan 2017', '#fff']]] },
      { t0: M7[2], t1: end('s7') - 0.1, y: 290, lines: [[58, ['ตอบว่า “ไม่ได้ยิน” บ่อยขึ้น', '#ffe08a']], [54, [(t) => (t > M7[3] - 0.1 ? 'ทั้งที่เขาฮัมเพลงอยู่ตรงหน้า' : ' '), '#fff']], [34, ['เทียบกับตอนที่ผู้ใหญ่ไม่ปิดหู · Moll & Khalulyan 2017', '#fff']]] },
      { t0: at('s8') + 0.1, t1: M8[1] - 0.1, y: 310, lines: [[88, ['ลูกไม่ได้โกง', '#ffe08a']], [62, ['และไม่ได้แกล้ง', '#fff']]] },
      { t0: M8[1], t1: end('s8') - 0.1, y: 290, lines: [[60, ['ส่วนใหญ่จะเริ่มซ่อนเป็น', '#fff']], [88, [(t) => (t > M8[1] + 1.3 ? 'ช่วง 4-5 ขวบ' : ' '), '#ffe08a']], [34, ['Moll และคณะ 2015', '#fff']]] },
      { t0: at('s9') + 0.1, t1: M9[1] - 0.1, y: 310, lines: [[78, ['เอาไปใช้ได้เลย', '#ffe08a']], [58, [(t) => (t > M9[0] - 0.1 ? 'เวลาจะบอกอะไรลูก' : ' '), '#fff']]] },
      { t0: M9[1], t1: end('s9') - 0.05, y: 290, lines: [[60, ['1. เดินเข้าไปใกล้', '#fff']], [60, [(t) => (t > M9[2] - 0.05 ? '2. ให้ตาอยู่ระดับเดียวกัน' : ' '), '#fff']], [70, [(t) => (t > M9[3] - 0.05 ? '3. สบตาก่อน แล้วค่อยพูด' : ' '), '#ffe08a']], [34, ['CDC สหรัฐฯ คำแนะนำการบอกลูกเล็ก 2569', '#fff']]] },
      { t0: at('s10') + 0.1, t1: M10[1] - 0.1, y: 310, lines: [[60, ['ตอนเล่นซ่อนแอบ', '#fff']], [74, [(t) => (t > M10[0] - 0.1 ? 'ลองให้ลูกเป็นคนหาบ้าง' : ' '), '#ffe08a']]] },
      { t0: M10[1], t1: end('s10'), y: 310, lines: [[72, ['ลูกบ้านคุณ', '#fff']], [96, [(t) => (t > M10[2] - 0.1 ? 'ซ่อนแบบไหน?' : ' '), '#ffe08a']]] },
    ],
    trans: ['s2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10'].map((id) => ({ t: at(id) - 0.3, dur: 0.6, type: 'iris', color: '#7f6bb0' })),
    audio: [[M1[0], 'softpop'], [M1[2] - 0.05, 'softpop'], [at('s2') + 1.8, 'unlink'], [M2[1] + 0.5, 'softpop'], [M3[1] + 0.8, 'link'], [M3[2] + 0.7, 'unlink'], [M4[1], 'softpop'], [M5[0], 'softpop'], [M5[1], 'softpop'], [M5[2] + 0.3, 'link'], [M5[3] + 0.5, 'unlink'], [M6[1] + 0.5, 'link'], [M6[2] + 0.1, 'unlink'], [M7[0] + 0.3, 'hum', { n: 6 }], [M7[3], 'hum', { n: 8 }], [M7[2], 'softpop'], [M8[1] + 0.8, 'softpop'], [M9[1], 'steps', { n: 4 }], [M9[3] + 0.4, 'link'], [M10[0], 'softpop'], [M10[2], 'softpop']],
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, DUR - 1.4, Object.assign({}, CK.MUSIC.CUTE, { bpm: 88, mv: 0.03, bv: 0.04, shk: 0.01 }))],
  });
})();
