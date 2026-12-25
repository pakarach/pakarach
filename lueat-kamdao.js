/* พ่อแม่หัวจะปวด — เลือดกำเดาไหล เงยหรือก้ม? (info, format ทำได้ใน 1 นาที, voice Laomedeia, kit-family; 26 Dec 2026)
   Sources: NHS "Nosebleed" (reviewed Dec 2023), RCH Melbourne Kids Health Info "Nosebleeds" (reviewed Jun 2026), Nemours KidsHealth "Nosebleeds" (Jun 2023).
   Build: node build.js lueat-kamdao.js lueat-kamdao.html --kit clay,family --title "เลือดกำเดาไหล เงยหรือก้ม?" --data reel=docs/family/safe.json --data vo=vo-lueat-kamdao.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 3], ['s1', 7], ['s2', 7], ['s3', 6], ['s4', 6], ['s5', 9], ['s6', 7.5], ['s7', 11], ['s8', 7], ['s9', 7], ['end', 1.6]];
  if (DATA.vo) { const add = { s1: 0.5, s5: 0.8, s9: 1.2 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.9 + (add[id] || 0.1); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const P = (id, f) => at(id) + B.dur(id) * f, TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const X = { liv: 0, cut: 40, nose: 80, step: 120 };
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's9';
  /* frame: width in units, `top` lands at y ~ 800 of 1920 */
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const SH = {
    cover: [FW(0.12, 0.5, 4.3, 2.75, 0.06), FW(0.12, 0.5, 4.1, 2.72, 0.06)],
    s1: [FW(-0.3, 0.4, 5.6, 2.8, 0.08), FW(-0.3, 0.4, 5.4, 2.78, 0.08)],
    s2: [FW(X.cut, 0, 5.5, 3.02, 0.03), FW(X.cut, 0, 5.3, 3.02, 0.03)],
    s3: [FW(0.22, 0.2, 4.4, 2.8, 0.08), FW(0.18, 0.2, 4.0, 2.75, 0.08)],
    s4: [FW(X.nose, 0.4, 4.9, 2.9, 0.02), FW(X.nose, 0.4, 4.6, 2.85, 0.02)],
    s5: [FW(-0.52, 0.4, 5.8, 2.75, 0.08), FW(-0.52, 0.4, 5.7, 2.72, 0.08)],
    s6: [FW(X.step, 0, 5.5, 2.35, 0.1), FW(X.step, 0, 5.4, 2.3, 0.1)],
    s7: [FW(0.1, 0.4, 4.9, 3.35, 0.08), FW(0.1, 0.4, 4.75, 3.3, 0.08)],
    s8: [FW(0, 0.9, 3.9, 1.95, 0.14), FW(0, 0.9, 3.7, 1.9, 0.14)],
    s9: [FW(-0.52, 0.4, 5.7, 2.8, 0.08), FW(-0.52, 0.4, 5.8, 2.85, 0.08)],
  };
  const CAM = []; for (const id of ORDER) CAM.push(Object.assign({ t: at(id) }, SH[id][0]), Object.assign({ t: end(id) - 0.001 }, SH[id][1]));
  let CAMR = null; const wp = (o, y) => { const v = V3(0, y || 0, 0); o.localToWorld(v); v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; }, wq = (x, y, z) => { const v = V3(x, y, z).project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; };
  /* s5: ten minutes pass while the parent holds */
  const T5 = [at('s5') + 0.9, end('s5') - 0.5], mins = (t) => 10 * U.clamp((t - T5[0]) / (T5[1] - T5[0]));

  const au = () => VE.audio;
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.06 }));
  VE.registerSfx('nope', (t) => { au().tone(t, 300, 0.12, { f2: 220, vol: 0.09 }); au().tone(t + 0.16, 230, 0.2, { f2: 150, vol: 0.09 }); });
  VE.registerSfx('tt', (t, o) => { for (let i = 0; i < ((o && o.n) || 8); i++) au().tone(t + i * 0.5, i % 2 ? 1500 : 1900, 0.02, { type: 'square', vol: 0.018, rel: 0.02 }); });
  VE.registerSfx('ring', (t) => { for (let i = 0; i < 6; i++) au().tone(t + i * 0.08, i % 2 ? 1760 : 2093, 0.06, { vol: 0.05, rel: 0.05 }); });

  VE.run({
    DUR, file: 'lueat-kamdao', title: 'เลือดกำเดาไหล เงยหรือก้ม?', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'เรื่องต้องรู้', icon: 'heart', color: '#ff8fab', bg: ['#e2f4ee', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(20,50,48,.36)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene), hemi = scene.children.find((o) => o.isHemisphereLight); scene.add(key.target);
      const M = (c) => (typeof c === 'string' ? FAM.mat(c, 0.75) : c);
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 40), M(c)); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, M(c), a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const tube = (p, pts, r, c, flat) => { const o = FAM.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 60, r, 20, false), M(c)); if (flat) o.scale.z = flat; p.add(o); return o; };
      const room = (x, wall, floor, plain) => {
        const g = new T.Group(); g.position.x = x; scene.add(g);
        const wt = FAM.tex(128, 128, (c) => { c.fillStyle = wall; c.fillRect(0, 0, 128, 128); if (!plain) { c.fillStyle = 'rgba(255,255,255,.28)'; for (const [a, b] of [[32, 32], [96, 96]]) { c.beginPath(); c.arc(a, b, 9, 0, 7); c.fill(); } } }); wt.wrapS = wt.wrapT = T.RepeatWrapping; wt.repeat.set(16, 10);
        const w = new T.Mesh(new T.PlaneGeometry(16, 10), FAM.mat('#ffffff', 0.95, { map: wt })); w.position.set(0, 5, -1.7); w.receiveShadow = true; g.add(w);
        if (!plain) box(g, 16, 0.16, 0.1, '#fff6ea', 0, 0.08, -1.64, 0.02);
        const f = new T.Mesh(new T.PlaneGeometry(16, 18), FAM.mat(floor, 0.88)); f.rotation.x = -PI / 2; f.position.set(0, 0, 7.2); f.receiveShadow = true; g.add(f); return g;
      };
      /* family room: mint wall, toy shelf, round window */
      const L = room(0, '#9fd3c7', '#d79a63');
      cyl(L, 2.3, 2.3, 0.03, '#c9705c', 0, 0.016, 0.7); cyl(L, 1.95, 1.95, 0.034, '#dd8f76', 0, 0.018, 0.7);
      const shelf = new T.Group(); shelf.position.set(-1.75, 0, -1.3); L.add(shelf); box(shelf, 1.5, 1.15, 0.5, '#e8b482', 0, 0.58, 0, 0.05); for (const [a, b] of [[-0.36, 0.84], [0.36, 0.84], [-0.36, 0.34], [0.36, 0.34]]) box(shelf, 0.62, 0.42, 0.06, '#b97f50', a, b, 0.235, 0.04);
      box(shelf, 0.36, 0.26, 0.1, '#e8505b', -0.36, 0.78, 0.29, 0.04); box(shelf, 0.34, 0.22, 0.1, '#3f7fd0', 0.36, 0.76, 0.29, 0.04); ball(shelf, 0.14, '#f2b632', -0.36, 0.3, 0.3, 1, 1, 0.6); box(shelf, 0.4, 0.2, 0.1, '#8d7bb5', 0.36, 0.26, 0.29, 0.04);
      cyl(shelf, 0.13, 0.1, 0.22, '#f08a7a', 0.45, 1.26, 0); for (let i = 0; i < 5; i++) ball(shelf, 0.12, '#5fae7b', 0.45 + 0.13 * Math.cos(i * 1.26), 1.5 + 0.06 * (i % 2), 0.12 * Math.sin(i * 1.26), 0.7, 1.4, 0.7);
      const win = new T.Group(); win.position.set(1.75, 2.75, -1.64); L.add(win); const sky = new T.Mesh(new T.CircleGeometry(0.72, 48), new T.MeshBasicMaterial({ color: FAM.col('#d9f0fb') })); win.add(sky); const rg = FAM.mesh(new T.TorusGeometry(0.74, 0.08, 16, 60), M('#fff6ea')); win.add(rg); box(win, 1.4, 0.06, 0.06, '#fff6ea', 0, 0, 0.03, 0.02); box(win, 0.06, 1.4, 0.06, '#fff6ea', 0, 0, 0.03, 0.02);
      const stool = (p, x, z, h, r, c) => { const g = new T.Group(); g.position.set(x, 0, z); p.add(g); cyl(g, r, r, 0.1, c, 0, h - 0.05, 0); cyl(g, r * 0.93, r * 0.85, h - 0.1, '#b97f50', 0, (h - 0.1) / 2, 0); return g; };
      const st1 = stool(L, -0.78, 0.2, 0.55, 0.23, '#e8505b'), st2 = stool(L, 1.08, 0.3, 0.5, 0.31, '#3f7fd0');
      /* toys for s8 */
      const toys = new T.Group(); L.add(toys); const bx = (c, x, y, z, r) => { const o = box(toys, 0.26, 0.26, 0.26, c, x, y, z, 0.04); o.rotation.y = r; }; bx('#e8505b', -0.02, 0.165, 1.35, 0.1); bx('#3f7fd0', 0.0, 0.427, 1.35, -0.15); bx('#f2b632', 0.0, 0.69, 1.35, 0.25); bx('#8d7bb5', -0.5, 0.165, 1.75, 0.5); bx('#5fae7b', 0.52, 0.165, 1.8, -0.4);

      /* cut-away head: a flat clay puppet that nods at the neck */
      const C = room(X.cut, '#f6d9a8', '#e3b06f', true), cg = new T.Group(); cg.position.set(-0.1, 1.3, 0); C.add(cg);
      const sh = (pts) => new T.Shape(new T.CatmullRomCurve3(pts.map((q) => V3(q[0], q[1], 0)), true, 'catmullrom', 0.5).getPoints(140).map((v) => new T.Vector2(v.x, v.y)));
      const slab = (p, pts, d, c, z) => { const o = FAM.mesh(new T.ExtrudeGeometry(sh(pts), { depth: d, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 5, curveSegments: 12 }), M(c)); o.position.z = z; p.add(o); return o; };
      const disc = cyl(C, 1.95, 1.95, 0.1, '#fff4dc', 0, 2.05, -0.75); disc.rotation.x = PI / 2; const ring = FAM.mesh(new T.TorusGeometry(1.95, 0.09, 18, 90), M('#f08a7a')); ring.position.set(0, 2.05, -0.7); C.add(ring);
      box(cg, 1.75, 0.95, 0.5, '#fffaf0', -0.05, -1.0, -0.1, 0.24); for (const y of [-0.72, -1.0]) box(cg, 1.77, 0.12, 0.52, '#e8505b', -0.05, y, -0.1, 0.05);
      box(cg, 0.72, 0.9, 0.3, '#f6c6a4', -0.05, -0.28, -0.12, 0.12);
      const hd = new T.Group(); cg.add(hd);
      slab(hd, [[0.52, 0.02], [0.8, 0.2], [0.86, 0.36], [0.93, 0.5], [1.12, 0.6], [1.0, 0.8], [0.95, 1.1], [0.75, 1.55], [0.2, 1.85], [-0.42, 1.75], [-0.84, 1.3], [-0.86, 0.78], [-0.6, 0.25], [-0.34, -0.08], [0.05, -0.14]], 0.2, '#f6c6a4', -0.12);
      slab(hd, [[0.86, 1.42], [0.7, 1.78], [0.2, 2.06], [-0.5, 1.95], [-1.02, 1.4], [-1.02, 0.75], [-0.74, 0.32], [-0.6, 0.7], [-0.5, 1.12], [-0.12, 1.3], [0.4, 1.32]], 0.26, '#2b2629', -0.13);
      const DP = [V3(1.0, 0.56, 0.2), V3(0.62, 0.66, 0.2), V3(0.22, 0.64, 0.2), V3(-0.03, 0.4, 0.2), V3(-0.05, 0, 0.2)], NP = [V3(-0.05, 0, 0.12), V3(-0.05, -0.5, 0.12), V3(-0.05, -1.15, 0.2)];
      tube(hd, DP.map((v) => V3(v.x, v.y, 0.32)), 0.135, '#d96f78', 0.4); tube(hd, DP.map((v) => V3(v.x, v.y, 0.42)), 0.095, '#ffc4bd', 0.4); tube(cg, [V3(-0.05, 0.02, 0.3), V3(-0.05, -0.55, 0.3), V3(-0.05, -1.3, 0.72)], 0.135, '#d96f78', 0.4); tube(cg, [V3(-0.05, 0.02, 0.4), V3(-0.05, -0.55, 0.4), V3(-0.05, -1.3, 0.85)], 0.095, '#ffc4bd', 0.4);
      ball(hd, 0.11, FAM.mat('#2a1c1c', 0.2), 0.66, 1.0, 0.14, 0.85, 1.15, 0.5); ball(hd, 0.035, new T.MeshBasicMaterial({ color: '#ffffff' }), 0.69, 1.06, 0.195); tube(hd, [V3(0.5, 1.22, 0.14), V3(0.66, 1.29, 0.14), V3(0.8, 1.22, 0.14)], 0.026, '#2b2629'); ball(hd, 0.13, FAM.mat('#f2857a', 0.9), 0.5, 0.42, 0.12, 1.2, 0.9, 0.25); tube(hd, [V3(0.7, 0.2, 0.14), V3(0.8, 0.24, 0.13), V3(0.88, 0.3, 0.08)], 0.024, '#4a2a26');
      const red = FAM.mat('#d92f3f', 0.25), drops = []; for (let i = 0; i < 8; i++) drops.push(ball(cg, 0.085, red, 0, 0, 0.3, 1, 1.1, 0.8));
      const c1 = new T.CatmullRomCurve3(DP), c2 = new T.CatmullRomCurve3(NP);

      /* big nose for step 2 */
      const N = room(X.nose, '#bcd8ef', '#8fb4d6', true), nf = new T.Group(); nf.position.set(0, 2.0, 0); N.add(nf); const skin = '#f6c6a4';
      ball(nf, 2.05, skin, 0, 0, -0.75, 1.06, 0.95, 0.42); for (const k of [-1, 1]) { ball(nf, 0.3, FAM.mat('#f2857a', 0.9), k * 1.2, -0.42, -0.1, 1.2, 0.85, 0.3); ball(nf, 0.2, FAM.mat('#2a1c1c', 0.22), k * 0.92, 0.5, 0.0, 0.9, 1.15, 0.5); ball(nf, 0.065, new T.MeshBasicMaterial({ color: '#ffffff' }), k * 0.92 - 0.06, 0.6, 0.1); tube(nf, [V3(k * 0.66, 1.1, 0.08), V3(k * 0.95, 1.22, 0.02), V3(k * 1.22, 1.08, -0.06)], 0.06, '#2b2629'); }
      ball(nf, 0.17, FAM.mat('#8a2f35', 0.6), 0, -1.22, -0.05, 1, 0.8, 0.4);
      const hard = tube(nf, [V3(0, 0.98, 0.05), V3(0, 0.7, 0.16), V3(0, 0.36, 0.28)], 0.2, '#fdf3e0'); ball(nf, 0.2, '#fdf3e0', 0, 0.98, 0.05); const softN = new T.Group(); nf.add(softN); const pk = FAM.mat('#f28f86', 0.55); ball(softN, 0.34, pk, 0, 0.06, 0.36, 1, 0.98, 0.95); for (const k of [-1, 1]) { ball(softN, 0.23, pk, k * 0.31, -0.03, 0.24, 1, 0.95, 1); ball(softN, 0.075, FAM.mat('#a34a4c', 0.8), k * 0.17, -0.225, 0.44, 1.1, 0.6, 0.9); }
      const fing = {}; for (const k of [-1, 1]) { const g = new T.Group(), a = FAM.mat('#eeb48e', 0.62); const o = FAM.mesh(new T.CylinderGeometry(0.29, 0.232, 2.6, 32), a); o.rotation.z = -k * PI / 2 ; o.position.x = k * 1.3; g.add(o); ball(g, 0.235, a, 0, 0, 0); const nl = ball(g, 0.15, FAM.mat('#ffdccb', 0.35), k * 0.1, 0.05, 0.17, 1.1, 0.85, 0.5); g.rotation.z = -k * 0.42; nf.add(g); fing[k] = g; }

      /* step 3 shelf: timer, timer, hospital */
      const Q = room(X.step, '#cfc4e6', '#a994cf', true); const items = [];
      const timer = () => { const g = new T.Group(); const b = cyl(g, 0.56, 0.56, 0.26, '#f08a7a', 0, 0.62, 0); b.rotation.x = PI / 2; const f = cyl(g, 0.47, 0.47, 0.04, '#fffaf0', 0, 0.62, 0.13); f.rotation.x = PI / 2; for (let i = 0; i < 12; i++) { const a = i * PI / 6; ball(g, i % 3 ? 0.016 : 0.028, '#5a4a4a', 0.39 * Math.sin(a), 0.62 + 0.39 * Math.cos(a), 0.155, 1, 1, 0.4); } const h = new T.Group(); h.position.set(0, 0.62, 0.175); box(h, 0.05, 0.34, 0.03, '#e8505b', 0, 0.15, 0, 0.012); ball(h, 0.05, '#5a4a4a', 0, 0, 0.01, 1, 1, 0.5); g.add(h); cyl(g, 0.09, 0.09, 0.12, '#c9665a', 0, 1.23, 0); box(g, 0.5, 0.1, 0.34, '#c9665a', 0, 0.05, 0, 0.04); g.userData.h = h; return g; };
      const hosp = () => { const g = new T.Group(); box(g, 1.15, 1.05, 0.6, '#fffaf0', 0, 0.53, 0, 0.05); box(g, 1.27, 0.12, 0.7, '#5fae9d', 0, 1.1, 0, 0.04); box(g, 0.34, 0.5, 0.06, '#7fb9d8', 0, 0.26, 0.31, 0.03); for (const x of [-0.38, 0.38]) for (const y of [0.32, 0.75]) box(g, 0.22, 0.24, 0.05, '#9fd3e8', x, y, 0.3, 0.03); const tx = FAM.tex(128, 128, (c) => { c.fillStyle = '#5fae9d'; c.fillRect(0, 0, 128, 128); c.fillStyle = '#fff'; c.font = '800 100px Kanit,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('H', 64, 70); }); const p = new T.Mesh(new T.PlaneGeometry(0.3, 0.3), FAM.mat('#ffffff', 0.7, { map: tx })); p.position.set(0, 0.79, 0.33); g.add(p); return g; };
      [timer(), timer(), hosp()].forEach((o, i) => { const g = new T.Group(); g.position.set(-1.55 + i * 1.55, 0, 0); Q.add(g); cyl(g, 0.68, 0.74, 0.5, ['#f4c95d', '#f0a35d', '#e8505b'][i], 0, 0.25, 0); o.position.y = 0.5; g.add(o); items.push(o); });

      /* cast */
      const mom = FAM.make('mom'), dad = FAM.make('dad'), kid = FAM.make('mama'), nana = FAM.make('nana'), wawa = FAM.make('wawa'); for (const o of [mom, dad, kid, nana, wawa]) { o.rotation.order = 'YXZ'; scene.add(o); }
      const hr = 0.66, blood = new T.Group(); kid.userData.head.add(blood); ball(blood, 0.034, red, 0.035, -0.262, 0.592, 0.8, 1.35, 0.55); ball(blood, 0.026, red, 0.037, -0.3, 0.588, 0.75, 1.2, 0.5);
      const drip = ball(scene, 0.036, red, 0, 0, 0, 0.85, 1.25, 0.85);
      const tis = new T.Group(), tw = FAM.mat('#ffffff', 0.95); ball(tis, 0.115, tw, 0, 0, 0, 1.25, 1.0, 0.75); for (let i = 0; i < 6; i++) { const a = i * PI / 3 + 0.3; ball(tis, 0.06, tw, 0.12 * Math.cos(a), 0.09 * Math.sin(a), 0.01 * (i % 3), 1.25, 0.9, 0.6); } scene.add(tis);
      const hearts = []; for (let i = 0; i < 6; i++) { const q = new T.Shape(); q.moveTo(0, -0.1); q.bezierCurveTo(-0.16, 0, -0.1, 0.13, 0, 0.05); q.bezierCurveTo(0.1, 0.13, 0.16, 0, 0, -0.1); const o = new T.Mesh(new T.ExtrudeGeometry(q, { depth: 0.03, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3 }), FAM.mat(i % 2 ? '#ff8fab' : '#e8505b', 0.6, { transparent: true })); scene.add(o); hearts.push(o); }
      return { key, hemi, st1, st2, toys, hd, cg, drops, c1, c2, softN, fing, items, mom, dad, kid, nana, wawa, blood, drip, tis, hearts };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), K = s.kid, D = s.dad, M = s.mom, N = s.nana, W = s.wawa, S = b === 's2' ? X.cut : b === 's4' ? X.nose : b === 's6' ? X.step : 0, t0 = at(b);
      for (const o of [K, D, M, N, W, s.tis, s.drip, s.blood, s.toys]) o.visible = false; s.hearts.forEach((o) => (o.visible = false)); s.st1.visible = s.st2.visible = false; for (const o of [K, D, M, N, W]) o.userData.up.rotation.set(0, 0, 0);
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); };
      const nose = (out, dy) => { K.updateMatrixWorld(true); const v = V3(0, -0.205 + (dy || 0), 0.6 + out); return K.userData.head.localToWorld(v); };
      /* child on the stool leaning forward; the parent's near hand pinches the nose through a tissue */
      const pinch = (lean, grip, kact, dact) => {
        s.st1.visible = s.st2.visible = true; put(K, -0.78, FAM.seat(K, 0.55), 0.2, 0.95); K.userData.up.rotation.x = 0.12 * lean;
        K.userData.tick(t, null, Object.assign({ legs: 'sit', open: lean > 0.6, head: [mix(-0.05, 0.2, lean), 0, 0], arm: { 1: [0.42, 0.1, 0.06], '-1': [0.42, 0.1, 0.06] } }, kact));
        put(D, 1.08, FAM.seat(D, 0.5), 0.3, -0.95); D.updateMatrixWorld(true);
        const rest = D.userData.up.localToWorld(V3(0.3, 0.32, 0.42)), h = rest.lerp(nose(0.12, 0.02), grip), l = D.userData.up.worldToLocal(h.clone());
        D.userData.tick(t, null, Object.assign({ legs: 'sit', reach: 2.1, head: [0.05, 0.05, 0], arm: { 1: [l.x, l.y, l.z, 0.6, -1, 0.1], '-1': [0.24, 0.12, 0.36] } }, dact));
        s.tis.visible = true; const f = h.clone().lerp(nose(0.03, 0.015), grip), tq = f.lerp(h.clone().add(V3(-0.1, 0.1, 0.03)), 1 - grip); s.tis.position.copy(tq); s.tis.rotation.set(0, 0.95, 0); s.tis.scale.setScalar(1);
      };
      if (b === 'cover' || b === 's1') {
        const c = b === 'cover', call = c ? -9 : TM('s1', 0, 0.42), up = c ? 0 : ease(call + 0.35, call + 0.95, t), un = c ? 0 : ease(call + 1.0, call + 1.6, t), no = c ? 0 : TM('s1', 1, 0.68);
        put(K, c ? -0.55 : -0.35, 0, 0.75, c ? 0.12 : 0.3); K.userData.setExpr('normal'); s.blood.visible = true;
        K.userData.tick(t, null, { head: [mix(0.02, -0.5, up), 0, 0], open: up > 0.5 || (c && t % 1.4 < 0.7), arm: up > 0.5 ? null : undefined });
        put(D, c ? 1.05 : 1.4, 0, -0.15, c ? -0.15 : -0.4); D.userData.setExpr(c ? 'pain' : 'normal'); const talk = !c && t > call && t < call + 1.2;
        D.userData.tick(t, null, c ? { open: true } : { talk, arm: { '-1': [0.62, mix(0.5, 0.95, ease(call - 0.2, call + 0.3, t)), 0.35, 0.3, -1, 0] } });
        if (c) { const u = (t * 0.9) % 1, v = nose(0.0, -0.16); s.drip.visible = t > 0.2; s.drip.position.set(v.x, v.y - 0.75 * u * u, v.z + 0.12); s.drip.scale.setScalar(u > 0.9 ? 0.01 : 1); }
        else { put(N, -2.05, 0, 0.75, 0.45); N.userData.setExpr(un > 0.6 ? 'happy' : 'normal'); N.userData.tick(t, null, { head: [mix(0, -0.5, un), 0, 0] }); }
      } else if (b === 's2') {
        const k = ease(t0 + 0.7, t0 + 1.5, t); s.hd.rotation.z = mix(-0.05, 0.62, k) + 0.012 * Math.sin(t * 2); s.cg.updateMatrixWorld(true);
        const st = t0 + 1.3; s.drops.forEach((d, i) => { const u = (t - st) * 0.42 - i * 0.125; d.visible = u > 0; if (u <= 0) return; const q = u % 1; let v; if (q < 0.55) { v = s.c1.getPoint(q / 0.55); v.z = 0.2; s.hd.localToWorld(v); s.cg.worldToLocal(v); } else { v = s.c2.getPoint((q - 0.55) / 0.45); if (q > 0.97) d.visible = false; } d.position.copy(v); });
      } else if (b === 's3') {
        const ln = ease(TM('s3', 1, 0.4), TM('s3', 1, 0.4) + 0.7, t); K.userData.setExpr('normal'); D.userData.setExpr('normal'); s.blood.visible = true; pinch(ln, 0, { open: t > TM('s3', 2, 0.68) }, { head: [0.04, 0.05, 0] });
      } else if (b === 's4') {
        const k = ease(t0 + 0.7, t0 + 1.4, t), sq = k * (0.93 + 0.07 * Math.sin(t * 4)); for (const j of [-1, 1]) s.fing[j].position.set(j * (mix(2.3, 0.6, k) + 0.02 * Math.sin(t * 4) * k), mix(-0.9, 0.0, k), 0.42); s.softN.scale.set(1 - 0.14 * sq, 1, 1);
      } else if (b === 's5') {
        const g = ease(t0 + 0.1, t0 + 0.7, t), m = mins(t); K.userData.setExpr('normal'); D.userData.setExpr('normal'); pinch(1, g, null, { head: [0.05 + 0.1 * ease(5, 9, m), 0.05, 0.1 * ease(6, 9, m)] });
        const a1 = P('s5', 0.36), a2 = P('s5', 0.66); put(N, -2.42, 0.07 * Math.abs(Math.sin(t * 6)) * (t > a1 && t < a1 + 1.1 || t > a2 && t < a2 + 1.1 ? 1 : 0), 0.95, 0.7); N.userData.setExpr('normal'); N.userData.tick(t, null, { talk: t > a1 && t < a1 + 0.9 || t > a2 && t < a2 + 0.9, head: [-0.08, 0.1, 0] });
      } else if (b === 's6') {
        const a = [t0 + 0.1, TM('s6', 0, 0.36), TM('s6', 1, 0.66)]; s.items.forEach((o, i) => { const k = U.clamp((t - a[i]) / 0.4), z = i ? (k <= 0 ? 0.001 : U.easeBack(k)) : 1; o.scale.setScalar(Math.max(0.001, z)); o.visible = z > 0.002; if (o.userData.h) o.userData.h.rotation.z = -2 * PI * U.clamp((t - a[i] - 0.3) / 1.3); if (i < 2) o.rotation.z = t > a[i] + 1.6 && t < a[i] + 2.1 ? 0.06 * Math.sin(t * 50) : 0; });
      } else if (b === 's7') {
        const w = ease(TM('s7', 3, 0.66), TM('s7', 3, 0.66) + 0.5, t); put(M, 0.85, 0, -0.1, -0.3 * w); M.userData.setExpr('normal'); M.userData.tick(t, null, { head: [0.1 * w, -0.25 * w, 0], arm: { '-1': [0.2, 0.36, 0.34], 1: [0.12, 0.34, 0.36] } });
        put(W, -0.75, FAM.seat(W, 0.03), 0.9, 0.2); W.userData.setExpr('normal'); W.userData.tick(t, null, { legs: 'sit', head: [-0.08, 0.1, 0.06 * Math.sin(t * 2)] });
      } else if (b === 's8') {
        s.toys.visible = true; put(K, -0.85, FAM.seat(K, 0.085), 1.0, 0.35); K.userData.setExpr('happy'); K.userData.tick(t, null, { legs: 'sit', head: [0.05, 0.1, 0], arm: { 1: [0.3, 0.3 + 0.03 * Math.sin(t * 3), 0.34], '-1': [0.42, 0.14, 0.1] } });
        put(N, 0.9, 0, 0.75, -0.35); N.userData.setExpr('happy'); N.userData.tick(t, null, { head: [0.08, -0.1, 0] });
      } else {
        const z = TM('s9', 3, 0.62), done = ease(z, z + 0.5, t); K.userData.setExpr(done > 0.6 ? 'happy' : 'normal'); D.userData.setExpr(done > 0.6 ? 'happy' : 'normal');
        pinch(ease(t0 + 0.2, t0 + 0.7, t) * (1 - done), ease(TM('s9', 1, 0.25), TM('s9', 1, 0.25) + 0.45, t) * (1 - done), done > 0.6 ? { arm: null, open: false } : null, null);
        put(N, -2.42, done * 0.1 * Math.abs(Math.sin(t * 6)), 0.95, 0.5); N.userData.setExpr(done > 0.3 ? 'happy' : 'normal'); N.userData.tick(t, null, { head: [-0.05, 0.1, 0] });
        s.hearts.forEach((o, i) => { const u = ((t - z) * 0.3 + i * 0.167) % 1; o.visible = t > z + 0.4; o.position.set(-0.3 + 1.7 * Math.sin(i * 2.4), 1.9 + u * 1.3, -0.6); o.rotation.y = Math.sin(t * 2 + i) * 0.6; o.material.opacity = Math.sin(U.clamp(u) * PI); });
      }
      s.key.position.set(S - 3.6, 6.2, 6); s.key.target.position.set(S, 0.6, 0); s.key.intensity = 0.92; s.hemi.intensity = 0.7;
      VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#9fd3c7', '#d79a63'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const bubble = (str, o, yy, t0, t1, dx, col) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.25); if (a <= 0) return; let [x, y] = Array.isArray(o) ? o : wp(o, yy); const tx0 = x; y -= 74; x += dx || 0; g.save(); g.globalAlpha = a; g.font = '600 48px Kanit,sans-serif'; const w = g.measureText(str).width + 60, h = 90; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
        g.shadowColor = 'rgba(20,50,45,.28)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col || '#3b2020'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const tag = (str, x, y, t0, col, size) => { const a = U.clamp((t - t0) / 0.2); if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = '800 ' + (size || 44) + 'px Kanit,sans-serif'; const w = g.measureText(str).width + 48, h = (size || 44) * 1.65; x = U.clamp(x, 95 + w / 2, 955 - w / 2); const k = 0.75 + 0.25 * U.easeBack(U.clamp((t - t0) / 0.35)); g.translate(x, y); g.scale(k, k); g.shadowColor = 'rgba(20,40,50,.3)'; g.shadowBlur = 14; g.shadowOffsetY = 4; g.fillStyle = col; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h / 2); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, 0, 3); g.restore(); };
      const mark = (ok, x, y, r) => { g.save(); g.translate(x, y); g.fillStyle = ok ? '#2f9e6e' : '#d8404f'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = r * 0.26; g.lineCap = g.lineJoin = 'round'; g.beginPath(); if (ok) { g.moveTo(-r * 0.45, 0); g.lineTo(-r * 0.1, r * 0.36); g.lineTo(r * 0.48, -r * 0.34); } else { g.moveTo(-r * 0.38, -r * 0.38); g.lineTo(r * 0.38, r * 0.38); g.moveTo(r * 0.38, -r * 0.38); g.lineTo(-r * 0.38, r * 0.38); } g.stroke(); g.restore(); };
      const pop = (t0) => U.easeBack(U.clamp((t - t0) / 0.35));
      const bang = (x, y, r) => { g.fillStyle = '#d8404f'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(x - r * 0.14, y - r * 0.6, r * 0.28, r * 0.72, r * 0.14); g.fill(); g.beginPath(); g.arc(x, y + r * 0.44, r * 0.17, 0, 7); g.fill(); };
      const panel = (title, rows, y, col, go) => { const h = 104 + rows.length * 84 + (go ? 6 : 0), x = 130, w = 820; g.save(); g.globalAlpha = U.clamp((t - rows.t0) / 0.25); g.shadowColor = 'rgba(20,40,50,.3)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.fillStyle = '#fffaf2'; g.beginPath(); g.roundRect(x, y, w, h, 38); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col; g.beginPath(); g.roundRect(x, y, w, 90, [38, 38, 0, 0]); g.fill(); g.fillStyle = '#fff'; g.font = '800 48px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(title, x + w / 2, y + 48); g.textAlign = 'left'; const a0 = g.globalAlpha;
        rows.forEach(([str, tt, blue], i) => { const a = U.clamp((t - tt) / 0.2); if (a <= 0) return; g.globalAlpha = a0 * a; const yy = y + 138 + i * 84, r = 27 * pop(tt); if (blue) { g.fillStyle = '#2f6fb0'; g.beginPath(); g.roundRect(x + 14, yy - 36, w - 28, 76, 28); g.fill(); } else if (go) bang(x + 62, yy, Math.max(1, r)); else mark(false, x + 62, yy, Math.max(1, r)); g.fillStyle = blue ? '#fff' : '#3b2020'; g.font = '600 46px Kanit,sans-serif'; if (blue) { g.textAlign = 'center'; g.fillText(str, x + w / 2, yy + 5); g.textAlign = 'left'; } else g.fillText(str, x + 112, yy + 3); }); g.restore(); };
      const kid = S.kid.userData.head, dad = S.dad.userData.head, nana = S.nana.userData.head;
      if (b === 's1') { const c = TM('s1', 0, 0.42), n = TM('s1', 1, 0.68); bubble('เงยหน้าไว้ลูก!', dad, 0.92, c, n - 0.05, -40, '#2f5f96'); if (t > n + 0.25) { const [x, y] = wp(kid, 0); mark(false, x, y - 215, 70 * Math.max(0.01, pop(n + 0.25))); } }
      if (b === 's2') { const [x, y] = wq(X.cut - 0.15, 1.0, 0.4); tag('เลือดไหลลงคอ', x + 300, y, TM('s2', 1, 0.34), '#d8404f', 42); }
      if (b === 's4') { const y1 = wq(X.nose, 2.86, 0.3)[1], [x2, y2] = wq(X.nose, 1.5, 0.8), a = TM('s4', 1, 0.28), h = TM('s4', 2, 0.58); tag('นิ่ม: บีบตรงนี้', x2, y2 + 38, a, '#2f9e6e', 44); if (t > h) { const [xh] = wq(X.nose, 2.7, 0.3); tag('ดั้งแข็ง: ไม่ใช่ตรงนี้', xh, y1 - 140, h, '#d8404f', 42); mark(false, xh, y1 + 30, 38 * Math.max(0.01, pop(h))); } }
      if (b === 's5') { const m = mins(t), mm = Math.floor(m), ss = Math.floor((m - mm) * 60), str = String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0'); if (t > T5[0] - 0.3) { const x = 540, y = 716; g.save(); g.globalAlpha = U.clamp((t - T5[0] + 0.3) / 0.25); g.shadowColor = 'rgba(20,40,50,.3)'; g.shadowBlur = 16; g.fillStyle = '#23424a'; g.beginPath(); g.roundRect(x - 165, y - 62, 330, 124, 34); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = m >= 10 ? '#8ff0b8' : '#ffe08a'; g.font = '800 92px Kanit,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; const cw = [0, 1, 2, 3, 4].map((i) => (i === 2 ? 30 : 58)), tot = 262; let cx = x - tot / 2; [...str].forEach((c, i) => { g.textAlign = 'center'; g.fillText(c, cx + cw[i] / 2, y + 5); cx += cw[i]; }); g.restore(); }
        const a1 = P('s5', 0.36), a2 = P('s5', 0.66); bubble('เสร็จยัง?', nana, 0.95, a1, a1 + 1.5, 20, '#2f8f70'); bubble('แล้วตอนนี้ล่ะ?', nana, 0.95, a2, a2 + 1.5, 20, '#2f8f70'); }
      if (b === 's6') { const a = [at('s6') + 0.2, TM('s6', 0, 0.36), TM('s6', 1, 0.66)], L = ['10 นาที', 'อีก 10 นาที', 'โรงพยาบาล'], C = ['#b8862b', '#c46a2a', '#d8404f']; for (let i = 0; i < 3; i++) { const [x, y] = wq(X.step - 1.55 + i * 1.55, 0.25, 0.75); tag(L[i], x, y, a[i], C[i], i === 1 ? 38 : 40); if (i < 2 && t > a[i + 1] - 0.2) { const [ax, ay] = wq(X.step - 0.775 + i * 1.55, 1.95, 0.3); g.save(); g.globalAlpha = U.clamp((t - a[i + 1] + 0.2) / 0.2); g.font = '800 40px Kanit,sans-serif'; g.textAlign = 'center'; g.fillStyle = '#5b468c'; g.fillText('ยังไหล', ax, ay - 34); g.strokeStyle = '#5b468c'; g.lineWidth = 10; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(ax - 40, ay); g.lineTo(ax + 40, ay); g.moveTo(ax + 20, ay - 18); g.lineTo(ax + 40, ay); g.lineTo(ax + 20, ay + 18); g.stroke(); g.restore(); } } }
      if (b === 's7') { const r = [['เลือดออกเยอะมาก', TM('s7', 0, 0.06)], ['หน้าซีด เวียนหัว อ่อนแรง', TM('s7', 1, 0.24)], ['เพิ่งหัวกระแทกมา', TM('s7', 2, 0.4)], ['ยังไม่ถึง 2 ขวบ: ควรให้หมอตรวจ', TM('s7', 3, 0.66), true]]; r.t0 = at('s7') + 0.1; panel('ไปโรงพยาบาลทันที ถ้า', r, 300, '#d8404f', true); }
      if (b === 's8') { const r = [['แคะจมูก', TM('s8', 1, 0.32)], ['สั่งน้ำมูก', TM('s8', 2, 0.5)], ['เล่นแรงๆ', TM('s8', 3, 0.68)]]; r.t0 = at('s8') + 0.1; panel('หยุดแล้ว งด 1 วัน', r, 300, '#2f9e8a'); }
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.15, y: 320, instant: true, lines: [[84, ['ลูกเลือดกำเดาไหล', '#fff']], [96, ['เงย', '#ffe08a'], [' หรือ ', '#fff'], ['ก้ม', '#8ff0b8'], ['?', '#fff']]] },
      { t0: at('s1') + 0.15, t1: TM('s1', 0, 0.42) - 0.1, y: 330, lines: [[64, ['หลายบ้านโตมากับคำนี้', '#fff']]] },
      { t0: TM('s1', 1, 0.68), t1: end('s1') - 0.3, y: 330, lines: [[62, ['แต่จริงๆ แล้ว', '#fff']], [100, ['ห้ามเงย!', '#ff9aa6']]] },
      { t0: at('s2') + 0.2, t1: TM('s2', 2, 0.56) - 0.1, y: 320, lines: [[76, ['พอเงยหน้า…', '#ffe08a']]] },
      { t0: TM('s2', 2, 0.56), t1: end('s2') - 0.3, y: 320, lines: [[60, ['ลูกอาจ', '#fff']], [72, ['ไอ ขย้อน อาเจียน', '#ff9aa6']]], foot: 'KidsHealth (Nemours) 2566' },
      { t0: at('s3') + 0.2, t1: end('s3') - 0.3, y: 300, lines: [[84, ['1. นั่งตรง ก้มนิดนึง', '#ffe08a']], [62, [(t) => (t > TM('s3', 2, 0.68) ? 'หายใจทางปาก' : ' '), '#fff']]] },
      { t0: at('s4') + 0.2, t1: end('s4') - 0.3, y: 300, lines: [[84, ['2. บีบจมูกส่วนนิ่ม', '#ffe08a']]], foot: 'Royal Children’s Hospital Melbourne 2569' },
      { t0: at('s5') + 0.2, t1: end('s5') - 0.3, y: 300, lines: [[84, ['3. บีบค้าง 10 นาที', '#ffe08a']], [58, [(t) => (t > TM('s5', 2, 0.42) ? 'ห้ามแอบเปิดดู' : 'จับเวลาเลย'), '#fff']]], foot: 'NHS อังกฤษ: 10-15 นาที' },
      { t0: at('s6') + 0.2, t1: end('s6') - 0.3, y: 310, lines: [[72, [(t) => (t > TM('s6', 1, 0.66) ? 'ครบ 2 รอบ ยังไม่หยุด' : 'ครบ 10 นาที ยังไหล?'), '#fff']], [76, [(t) => (t > TM('s6', 1, 0.66) ? 'ไปโรงพยาบาล' : t > TM('s6', 0, 0.36) ? 'บีบซ้ำอีกรอบ' : ' '), '#ffe08a']]], foot: 'KidsHealth (Nemours) 2566' },
      { t0: TM('s9', 0, 0.12), t1: TM('s9', 3, 0.62) - 0.1, y: 330, lines: [[104, ['ก้ม', '#8ff0b8'], [(t) => (t > TM('s9', 1, 0.25) ? ' · บีบ' : ''), '#ffe08a'], [(t) => (t > TM('s9', 2, 0.4) ? ' · 10 นาที' : ''), '#fff']]] },
      { t0: TM('s9', 3, 0.62), t1: end('s9'), y: 330, lines: [[104, ['ก้ม', '#8ff0b8'], [' · บีบ', '#ffe08a'], [' · 10 นาที', '#fff']], [58, ['ส่งให้คนที่บ้านดูไว้นะ', '#fff']]] },
    ],
    trans: ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9'].map((id) => ({ t: at(id) - 0.3, dur: 0.6, type: 'iris', color: '#f08a7a' })),
    audio: [[0.15, 'pop'], [TM('s1', 0, 0.42), 'boing'], [TM('s1', 1, 0.68) + 0.25, 'nope'], [at('s2') + 0.7, 'whoosh', { dur: 0.6 }], [TM('s2', 1, 0.34), 'softpop'], [TM('s3', 1, 0.4), 'whoosh', { dur: 0.5 }], [TM('s4', 1, 0.28), 'ding'], [TM('s4', 2, 0.58), 'nope'], [T5[0], 'tt', { n: Math.floor((T5[1] - T5[0]) / 0.5) }], [P('s5', 0.36), 'softpop'], [P('s5', 0.66), 'softpop'], [T5[1], 'ring'], [at('s6') + 1.7, 'ring'], [TM('s6', 0, 0.36), 'pop'], [TM('s6', 1, 0.66), 'warn'], [TM('s7', 0, 0.06), 'pop'], [TM('s7', 1, 0.24), 'pop'], [TM('s7', 2, 0.4), 'pop'], [TM('s7', 3, 0.66), 'softpop'], [TM('s8', 1, 0.32), 'softpop'], [TM('s8', 2, 0.5), 'softpop'], [TM('s8', 3, 0.68), 'softpop'], [TM('s9', 0, 0.12), 'pop'], [TM('s9', 1, 0.25), 'pop'], [TM('s9', 2, 0.4), 'pop'], [TM('s9', 3, 0.62) + 0.3, 'twinkle']],
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, at('s2'), CK.MUSIC.CUTE), CK.musicBed(at('s2'), at('s3'), CK.MUSIC.OOPS), CK.musicBed(at('s3'), at('s6'), CK.MUSIC.CUTE), CK.musicBed(at('s6'), at('s8'), CK.MUSIC.OOPS), CK.musicBed(at('s8'), DUR - 1.4, CK.MUSIC.WARM)],
  });
})();
