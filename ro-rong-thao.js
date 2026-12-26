/* พ่อแม่หัวจะปวด — ยืนรอลูกใส่รองเท้าเอง รวมแล้วกี่วัน? (viral, format ตัวเลขชวนอึ้ง, voice Laomedeia, kit-family; 27 Dec 2026)
   Sum: 10 min x 365 = 3,650 min = 60 h 50 min = 2.53 days; x 3 years = 10,950 min = 182.5 h = 7.6 days (assumption shown on screen).
   Build: node build.js ro-rong-thao.js ro-rong-thao.html --kit clay,family --title "ยืนรอลูกใส่รองเท้าเอง รวมแล้วกี่วัน" --data reel=docs/family/safe.json --data vo=vo-ro-rong-thao.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z), OY = DATA.reel && DATA.reel.on && DATA.reel.dy != null ? DATA.reel.dy - 30 : 0;
  const BEATS = [['cover', 3], ['s1', 3.6], ['s2', 5], ['s3', 5], ['s4', 6.4], ['s5', 3], ['s6', 3.6], ['s7', 5.6], ['end', 1.6]];
  if (DATA.vo) { const add = { s1: 0.7, s2: 0.5, s3: 0.3, s4: 0.5, s5: 1.2, s6: 2.0, s7: 2.0 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.5 + (add[id] || 0); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const P = (id, f) => at(id) + B.dur(id) * f, TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's7';
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const NO = TM('s1', 0, 0.45), DONE = TM('s5', 0, 0.45), PEE = TM('s6', 0, 0.3), RUN = PEE + 1.15, ME2 = TM('s7', 1, 0.6) + 0.75, JOKE = TM('s4', 1, 0.6);
  const SH = {
    cover: [FW(0, 0.3, 4.7, 2.85, 0.07), FW(0, 0.3, 4.5, 2.82, 0.07)],
    s1: [FW(0, 0.3, 4.5, 2.82, 0.07), FW(-0.02, 0.3, 4.3, 2.8, 0.07)],
    s2: [FW(-1.1, 0.4, 3.2, 2.12, 0.1), FW(-1.1, 0.4, 3.0, 2.1, 0.1)],
    s3: [FW(0, 0.3, 4.8, 2.9, 0.07), FW(0, 0.3, 4.6, 2.86, 0.07)],
    s4: [FW(0, 0.3, 4.6, 2.86, 0.07), FW(0.02, 0.3, 4.35, 2.82, 0.07)],
    s5: [FW(0, 0.3, 4.7, 2.9, 0.07), FW(0, 0.3, 4.5, 2.86, 0.07)],
    s6: [FW(0, 0.3, 4.4, 2.84, 0.07), FW(0, 0.3, 4.5, 2.86, 0.07)],
    s7: [FW(0, 0.3, 4.7, 2.9, 0.07), FW(0, 0.3, 4.5, 2.86, 0.07)],
  };
  const CAM = []; for (const id of ORDER) CAM.push(Object.assign({ t: at(id) }, SH[id][0]), Object.assign({ t: end(id) - 0.001 }, SH[id][1]));
  let CAMR = null; const wp = (o, y) => { const v = V3(0, y || 0, 0); o.localToWorld(v); v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; };
  /* days racing past the window: phase in days (0 = morning) */
  const dayAt = (t) => (t < at('s3') ? 0.12 : t < end('s3') ? 0.12 + 2.5 * ease(at('s3') + 0.2, end('s3') - 0.1, t) : t < end('s4') ? 2.62 + 5 * ease(at('s4'), JOKE + 0.4, t) : 0.12);

  const au = () => VE.audio;
  VE.registerSfx('run', (t, o) => { for (let i = 0; i < ((o && o.n) || 8); i++) au().tone(t + i * 0.12, i % 2 ? 120 : 100, 0.05, { f2: 60, vol: 0.16 }); });
  VE.registerSfx('steps', (t, o) => { for (let i = 0; i < ((o && o.n) || 4); i++) au().tone(t + i * 0.3, 95, 0.05, { f2: 60, vol: 0.1 }); });
  VE.registerSfx('clock', (t, o) => { const g = (o && o.gap) || 0.5; for (let i = 0; i < ((o && o.n) || 4); i++) au().tone(t + i * g, i % 2 ? 1500 : 1900, 0.02, { type: 'square', vol: 0.02, rel: 0.02 }); });
  VE.registerSfx('vroom', (t) => { for (let i = 0; i < 2; i++) au().tone(t + i * 0.4, 130, 0.3, { f2: 210, type: 'sawtooth', vol: 0.03 }); });
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.08 }));
  VE.registerSfx('tada', (t) => [523, 659, 784, 1047].forEach((f, i) => au().tone(t + i * 0.09, f, i === 3 ? 0.5 : 0.1, { vol: 0.07, rel: 0.4 })));
  VE.registerSfx('nope', (t) => { au().tone(t, 300, 0.12, { f2: 220, vol: 0.09 }); au().tone(t + 0.16, 230, 0.25, { f2: 140, vol: 0.09 }); });

  VE.run({
    DUR, file: 'ro-rong-thao', title: 'ยืนรอลูกใส่รองเท้าเอง รวมแล้วกี่วัน', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'บ้านไหนเป็นบ้าง', icon: 'heart', color: '#ff8fab', bg: ['#d9f1e6', '#ffe8f0'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(20,50,50,.34)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene), hemi = scene.children.find((o) => o.isHemisphereLight); scene.add(key.target);
      const M = (c) => (typeof c === 'string' ? FAM.mat(c, 0.75) : c);
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 40), M(c)); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, M(c), a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const R = new T.Group(); scene.add(R);
      const wt = FAM.tex(64, 64, (c) => { c.fillStyle = '#9fd4c3'; c.fillRect(0, 0, 64, 64); c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(0, 0, 20, 64); }); wt.wrapS = wt.wrapT = T.RepeatWrapping; wt.repeat.set(26, 1);
      const w = new T.Mesh(new T.PlaneGeometry(16, 10), FAM.mat('#ffffff', 0.95, { map: wt })); w.position.set(0, 5, -1.5); w.receiveShadow = true; R.add(w); box(R, 16, 0.2, 0.1, '#fff6ea', 0, 0.1, -1.45, 0.02);
      const ft = FAM.tex(256, 256, (c) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? '#c58f6e' : '#d6a583'; c.fillRect(i * 64, j * 64, 64, 64); } c.strokeStyle = 'rgba(90,50,30,.18)'; c.lineWidth = 3; for (let i = 0; i <= 4; i++) { c.strokeRect(i * 64, -4, 64, 264); c.strokeRect(-4, i * 64, 264, 64); } }); ft.wrapS = ft.wrapT = T.RepeatWrapping; ft.repeat.set(6, 7);
      const f = new T.Mesh(new T.PlaneGeometry(16, 18), FAM.mat('#ffffff', 0.8, { map: ft })); f.rotation.x = -PI / 2; f.position.set(0, 0, 7.4); f.receiveShadow = true; R.add(f);
      /* front door */
      const D = new T.Group(); D.position.set(1.18, 0, -1.42); R.add(D); box(D, 1.86, 3.5, 0.1, '#fff6ea', 0, 1.75, 0, 0.03); box(D, 1.56, 3.32, 0.12, '#ec7a66', 0, 1.66, 0.03, 0.03); for (const [y, h] of [[2.55, 0.9], [0.8, 1.2]]) box(D, 1.1, h, 0.04, '#d9614f', 0, y, 0.1, 0.03); ball(D, 0.075, '#f2c14e', -0.62, 1.5, 0.16);
      cyl(R, 0.85, 0.85, 0.03, '#e6b34a', 1.02, 0.016, 0.25).scale.z = 0.75; cyl(R, 0.7, 0.7, 0.034, '#f3cc74', 1.02, 0.018, 0.25).scale.z = 0.73;
      /* window with a racing sky */
      const W = new T.Group(); W.position.set(-1.25, 2.55, -1.46); R.add(W); const sky = new T.Mesh(new T.PlaneGeometry(1.3, 1.1), new T.MeshBasicMaterial({ color: FAM.col('#bfe3f5') })); W.add(sky);
      const disc = (c, r) => { const o = new T.Mesh(new T.CircleGeometry(r, 40), new T.MeshBasicMaterial({ color: FAM.col(c) })); W.add(o); return o; }, sun = disc('#ffcf4d', 0.15), moon = disc('#fff6d8', 0.13);
      const stars = new T.Group(); W.add(stars); [[-0.45, 0.3], [-0.15, 0.4], [0.3, 0.34], [0.5, 0.05], [-0.5, -0.05], [0.12, 0.1]].forEach(([x, y]) => { const o = new T.Mesh(new T.CircleGeometry(0.022, 12), new T.MeshBasicMaterial({ color: '#ffffff' })); o.position.set(x, y, 0.006); stars.add(o); });
      const hill = new T.Mesh(new T.CircleGeometry(0.62, 48, 0, PI), new T.MeshBasicMaterial({ color: FAM.col('#7cc08a') })); hill.position.set(0.05, -0.55, 0.014); hill.scale.y = 0.42; W.add(hill);
      for (const [a, b, x, y] of [[1.5, 0.13, 0, 0.6], [1.62, 0.15, 0, -0.6], [0.13, 1.3, -0.7, 0], [0.13, 1.3, 0.7, 0], [0.06, 1.1, 0, 0]]) box(W, a, b, 0.1, '#fff6ea', x, y, 0.05, 0.02);
      /* clock */
      const ck = new T.Group(); ck.position.set(-0.1, 2.95, -1.44); R.add(ck); cyl(ck, 0.28, 0.28, 0.07, '#f2b632', 0, 0, 0).rotation.x = PI / 2; cyl(ck, 0.23, 0.23, 0.03, '#fffaf0', 0, 0, 0.035).rotation.x = PI / 2; const hh = new T.Group(), mh = new T.Group(); box(hh, 0.03, 0.12, 0.02, '#5a4a4a', 0, 0.05, 0.06, 0.01); box(mh, 0.024, 0.18, 0.02, '#e8505b', 0, 0.08, 0.075, 0.01); ck.add(hh, mh);
      /* shoe bench with cubbies */
      const bn = new T.Group(); bn.position.set(-1.0, 0, 0.2); R.add(bn); box(bn, 1.4, 0.08, 0.62, '#c98d5c', 0, 0.36, 0, 0.03); for (const x of [-0.65, 0, 0.65]) box(bn, 0.08, 0.32, 0.58, '#b87c4c', x, 0.17, 0, 0.02); box(bn, 1.36, 0.05, 0.58, '#b87c4c', 0, 0.045, 0, 0.02);
      /* a shoe the size of the child's foot, toe = +z, sole at y = 0 */
      const shoe = (c, k) => { const g = new T.Group(), q = new T.Group(); g.add(q); q.scale.setScalar(k || 1); ball(q, 1, FAM.mat(c, 0.6), 0, 0.1, 0, 0.127, 0.094, 0.193); const s = cyl(q, 0.124, 0.124, 0.035, '#ffffff', 0, 0.018, 0); s.scale.z = 1.5; ball(q, 1, '#5b3a34', 0, 0.165, -0.05, 0.075, 0.032, 0.085); box(q, 0.17, 0.03, 0.05, '#ffffff', 0, 0.183, 0.062, 0.012).rotation.x = 0.4; return g; };
      { const a = shoe('#f08a7a', 1.0), b = shoe('#f08a7a', 1.0); a.position.set(0.22, 0.07, 0.06); b.position.set(0.46, 0.07, 0.06); bn.add(a, b); }
      /* plant that grows while we wait */
      const pot = new T.Group(); pot.position.set(2.14, 0, 0.55); R.add(pot); cyl(pot, 0.2, 0.15, 0.32, '#fff1e0', 0, 0.16, 0); const leaf = new T.Group(); leaf.position.y = 0.3; pot.add(leaf); for (let i = 0; i < 10; i++) { const a = i * 2.4, r = 0.03 + 0.012 * i, o = ball(leaf, 0.12, i % 2 ? '#4f9e72' : '#68b585', r * Math.cos(a), 0.12 + (10 - i) * 0.055, r * Math.sin(a), 0.55, 1.6, 0.3); o.rotation.set(0.25 * Math.sin(a), -a, -0.5 * Math.cos(a)); }
      /* parcels that pile up */
      const parc = [[0.66, 0.4, 0.5, -0.02, 0.2, 0.04], [0.5, 0.32, 0.42, 0.02, 0.56, -0.12], [0.4, 0.26, 0.36, -0.03, 0.85, 0.15], [0.3, 0.2, 0.28, 0.02, 1.08, -0.1]].map(([a, h, d, x, y, r]) => { const g = new T.Group(); box(g, a, h, d, '#cf9f6b', 0, 0, 0, 0.03); box(g, 0.09, h + 0.008, d + 0.008, '#f0d9a8', 0, 0, 0, 0.02); g.position.set(x, y, -0.95); g.rotation.y = r; R.add(g); return g; });
      /* cobwebs: corner at the plane's upper left */
      const webT = FAM.tex(256, 256, (c) => { c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 4; const A = [0, 0.32, 0.64, 0.95, 1.25, 1.57], L = 246; for (const a of A) { c.beginPath(); c.moveTo(0, 0); c.lineTo(L * Math.cos(a), L * Math.sin(a)); c.stroke(); } for (const r of [60, 110, 160, 212]) { c.beginPath(); c.moveTo(r, 0); for (let i = 1; i < A.length; i++) { const m = (A[i] + A[i - 1]) / 2; c.quadraticCurveTo(r * 0.86 * Math.cos(m), r * 0.86 * Math.sin(m), r * Math.cos(A[i]), r * Math.sin(A[i])); } c.stroke(); } });
      const web = (x, y, z, s, fl) => { const o = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: webT, transparent: true, depthWrite: false, side: T.DoubleSide })); o.geometry.translate(0.5, -0.5, 0); o.position.set(x, y, z); o.scale.set(s * (fl ? -1 : 1), s, 1); R.add(o); return o; };
      const webs = [web(1.96, 3.32, -1.27, 0.85, true), web(0.4, 3.32, -1.27, 0.7)];

      /* cast */
      const mom = FAM.make('mom'), kid = FAM.make('mama'), nana = FAM.make('nana'); for (const o of [mom, kid, nana]) { o.rotation.order = 'YXZ'; scene.add(o); }
      const feet = []; kid.children.filter((o) => o.userData.skip).forEach((g) => { const m = g.children[0].children, fo = m[m.length - 2], so = m[m.length - 1]; fo.material = fo.material.clone(); feet.push({ fo, so, sc: fo.scale.clone() }); });
      const yel = FAM.col('#f2b632'), sock = FAM.col('#fffaf0'), wear = (i, on) => { const q = feet[i]; q.fo.material.color.copy(on ? yel : sock); q.so.visible = on; q.fo.scale.copy(q.sc).multiplyScalar(on ? 1 : 0.86); };
      const hs = shoe('#f2b632'), hs2 = shoe('#f2b632'), nb = shoe('#3f7fd0', 0.95); scene.add(hs, hs2, nb);
      const bag = new T.Group(); { const h = FAM.mesh(new T.TorusGeometry(0.1, 0.018, 12, 30, PI), M('#8a4a3a')); h.position.y = -0.1; bag.add(h); box(bag, 0.34, 0.3, 0.13, '#5b7fb8', 0, -0.25, 0, 0.05); ball(bag, 0.04, '#ffe08a', 0, -0.22, 0.066, 1, 1, 0.3); } mom.userData.up.add(bag);
      const conf = []; const cc = ['#e8505b', '#f2b632', '#3f7fd0', '#ff8fab', '#5fae7b', '#fffaf0']; for (let i = 0; i < 70; i++) { const o = FAM.mesh(new T.BoxGeometry(0.11, 0.08, 0.014), FAM.mat(cc[i % 6], 0.6)); o.castShadow = false; scene.add(o); conf.push(o); }
      const puffs = []; for (let i = 0; i < 9; i++) { const o = FAM.ball(0.12, FAM.mat('#fff6e6', 1, { transparent: true })); o.castShadow = false; scene.add(o); puffs.push(o); }
      const flat = (d) => feet.forEach((q) => (q.so.position.y = 0.018 - d)); return { flat, key, hemi, sky, sun, moon, stars, hill, hh, mh, leaf, parc, webs, mom, kid, nana, hs, hs2, nb, bag, conf, puffs, wear };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), M = s.mom, K = s.kid, N = s.nana, t0 = at(b), hy = M.userData.hy;
      N.visible = s.hs.visible = s.hs2.visible = s.nb.visible = false; s.conf.forEach((o) => (o.visible = false)); s.puffs.forEach((o) => (o.visible = false));
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); };
      /* sky and light */
      const day = dayAt(t), ph = ((day % 1) + 1) % 1, lit = U.clamp(0.5 + 1.6 * Math.sin((ph + 0.06) * 2 * PI)), arc = (o, q) => { const u = q / 0.5; o.visible = u > 0.02 && u < 0.98; o.position.set(mix(-0.5, 0.5, u), -0.2 + 0.52 * Math.sin(u * PI), 0.008); };
      arc(s.sun, ph); arc(s.moon, ph - 0.5); s.stars.visible = lit < 0.35; s.sky.material.color.copy(FAM.col('#3b4a86')).lerp(FAM.col('#bfe3f5'), lit); s.hill.material.color.copy(FAM.col('#3f6d66')).lerp(FAM.col('#7cc08a'), lit);
      const mins = t < at('s3') ? 40 + 1.4 * Math.max(0, t - at('s1')) : 0; s.mh.rotation.z = t < at('s3') || t >= at('s5') ? -mins / 60 * 2 * PI : -day * 2 * PI * 4; s.hh.rotation.z = t < at('s3') || t >= at('s5') ? -7.7 / 12 * 2 * PI : -day * 2 * PI * 2;
      const wait = b === 's4' ? ease(at('s4'), JOKE + 0.2, t) : b === 's3' ? 0 : 0, g0 = b === 's3' ? 0.25 * ease(t0, end(b), t) : b === 's4' ? 0.25 + 0.95 * wait : t < at('s3') ? 0 : 1.2;
      s.leaf.scale.setScalar(0.6 + 0.75 * g0); s.parc.forEach((o, i) => { const a = at('s4') + 0.35 + i * 0.75, k = b === 's4' ? U.easeBack(U.clamp((t - a) / 0.3)) : t >= at('s5') ? 1 : 0; o.visible = k > 0.01; o.scale.setScalar(Math.max(0.01, k)); });
      s.webs.forEach((o, i) => { const k = b === 's4' ? ease(at('s4') + 0.9 + i * 0.8, at('s4') + 2.2 + i * 0.8, t) : t >= at('s5') ? 1 : 0; o.visible = k > 0; o.material.opacity = 0.9 * k; });

      /* mom by the door, bag in her right-of-screen hand */
      put(M, 1.05, 0, 0.1, -0.2); const bagArm = [0.6, 0.2, 0.2, 1, 0, -0.4]; s.bag.position.set(0.61, 0.17, 0.22); s.bag.rotation.set(0, 0, 0.05 * Math.sin(t * 1.7));
      const mom = (e, act) => { M.userData.setExpr(e); act.arm = Object.assign({ 1: bagArm }, act.arm || {}); M.userData.tick(t, null, act); };
      const rest = [0.42, 0.06, 0.14];
      /* the child on the bench, a shoe held across his chest by heel and toe */
      const sit = FAM.seat(K, 0.45), KX = -1.0;
      const holdShoe = (x, y, z, rx, rz) => { s.hs.visible = true; K.updateMatrixWorld(true); const q = new T.Quaternion().setFromEuler(new T.Euler(rx, 0, rz || 0)).multiply(new T.Quaternion().setFromEuler(new T.Euler(0, PI / 2, 0))), off = V3(0, -0.1, 0).applyQuaternion(q); s.hs.position.copy(K.userData.up.localToWorld(V3(x, y, z).add(off))); s.hs.quaternion.copy(K.getWorldQuaternion(new T.Quaternion())).multiply(q); };
      const both = (y, z) => ({ 1: [0.235, y, z - 0.02], '-1': [0.235, y, z - 0.02] });
      s.wear(0, false); s.wear(1, false); s.flat(0);
      const other = () => { s.hs2.visible = true; s.hs2.position.set(-0.12, 0, 0.98); s.hs2.rotation.set(0, 0.5, 0); };
      if (b === 'cover' || b === 's1') {
        const ask = b === 's1' && t < NO - 0.1, no = b === 's1' ? ease(NO - 0.08, NO + 0.15, t) : 0, of = b === 's1' ? ease(t0 + 0.1, t0 + 0.45, t) * (1 - ease(NO + 0.35, NO + 0.8, t)) : 0;
        mom('normal', { talk: ask, down: false, head: [0.1, -0.22, 0.03 + 0.05 * of], arm: { '-1': [mix(rest[0], 0.5, of), mix(rest[1], 0.36, of), mix(rest[2], 0.42, of)] } });
        const shk = no * 0.28 * Math.sin((t - NO) * 13) * (1 - ease(NO + 0.9, NO + 1.2, t)); put(K, KX, sit, 0.28, 0.16); K.userData.setExpr('normal'); const y = 0.39;
        K.userData.tick(t, null, { legs: 'sit', open: no > 0.5 && t < NO + 1.0 && Math.sin(t * 15) > -0.4, down: b === 'cover' ? false : no < 0.3 && !ask, head: [mix(0.12, -0.06, no), shk + (b === 'cover' ? 0.05 : 0), b === 'cover' ? 0.1 : 0], arm: both(y, 0.42) });
        holdShoe(0, y, 0.42, b === 'cover' ? PI : mix(PI, 0, ease(NO, NO + 0.3, t)) , 0); other();
      } else if (b === 's2') {
        /* turning the shoe over and over: heel, sole, heel */
        M.position.x = 1.7; mom('normal', { head: [0.1, -0.22, 0] }); put(K, KX, sit, 0.28, 0.1); K.userData.setExpr('normal'); const q = (t - t0) * 0.75, n = Math.floor(q), rx = PI * (n + ease(0.45, 0.95, q - n)), y = 0.39 + 0.015 * Math.sin(t * 6), puz = Math.sin((t - t0) * 1.5);
        K.userData.tick(t, null, { legs: 'sit', down: Math.sin((t - t0) * 1.5) < 0.55, head: [0.13, 0, 0.13 * puz], arm: both(y, 0.42) }); holdShoe(0, y, 0.42, rx, 0); other();
      } else if (b === 's3' || b === 's4') {
        /* the shoe is a car now */
        const slp = b === 's4' ? ease(at('s4') + 1.2, at('s4') + 2.0, t) : 0, tap = b === 's3' ? 0.1 * Math.sin(t * 6) : 0;
        mom('normal', { down: slp > 0.5, head: [mix(0.02, 0.24, slp) + 0.03 * slp * Math.sin(t * 2.2), mix(-0.12 + 0.1 * Math.sin(t * 1.4), 0, slp), mix(tap * 0.4, 0.14, slp)] });
        put(K, KX, sit, 0.28, 0.12); K.userData.setExpr('normal'); const x = 0.16 * Math.sin(t * 4), z = 0.42, y = 0.38 + 0.03 * Math.abs(Math.sin(t * 8)); s.hs.visible = true; K.updateMatrixWorld(true);
        /* held from above by both hands, toe forward to the side it drives to */
        holdShoe(x, y, z, 0, 0.08 * Math.cos(t * 4)); K.userData.tick(t, null, { legs: 'sit', open: Math.sin(t * 9) > 0, head: [0.12, 0.25 * Math.sin(t * 4), 0], arm: { 1: [0.235 + x, y, z - 0.02], '-1': [0.235 - x, y, z - 0.02] } }); other();
      } else if (b === 's5' || b === 's6') {
        const up = b === 's6' ? 1 : ease(DONE - 0.3, DONE + 0.05, t), joy = b === 's5' && t > DONE; s.wear(0, true); s.wear(1, true); s.flat(up < 0.5 ? 0.022 : 0);
        if (b === 's5') {
          mom(joy ? 'happy' : 'normal', { open: !joy && t > DONE - 0.35, head: [0.02, -0.22, 0], arm: { '-1': joy ? [0.86, 0.66 + 0.05 * Math.sin(t * 11), 0.3, 0.3, -1, 0] : rest } });
          const hop = joy ? 0.2 * Math.abs(Math.sin((t - DONE) * 5.5)) : 0; put(K, mix(KX, -0.9, up), mix(sit, 0, up) + 0.25 * Math.sin(up * PI) + hop, mix(0.28, 1.05, up), 0.12); K.userData.setExpr(up > 0.5 ? 'happy' : 'normal');
          K.userData.tick(t, null, up > 0.5 ? { legs: 'stand', head: [-0.05, 0.05, 0] } : { legs: 'sit', down: true, head: [0.2, 0, 0], arm: { 1: [0.37, 0.16, 0.3], '-1': [0.37, 0.16, 0.3] } });
          s.conf.forEach((o, i) => { const u = t - DONE - (i % 7) * 0.05; o.visible = u > 0; if (!o.visible) return; const a = i * 2.4, sp = 0.7 + 0.5 * ((i * 37 % 10) / 10); o.position.set(-0.1 + 1.9 * Math.cos(a) * sp * (1 - Math.exp(-2 * u)), Math.max(0.03, 2.0 + 3.6 * sp * u - 2.6 * u * u), 1.55 + 0.25 * Math.sin(a)); o.rotation.set(u * 5 + i, u * 4 + i, 0); });
        } else {
          const g = U.clamp((t - RUN) / 0.8), wob = t < RUN ? 1 : 0, dread = ease(PEE + 0.35, PEE + 0.6, t);
          mom(dread > 0.5 ? 'pain' : 'normal', { open: false, head: dread > 0.5 ? null : [0.1, -0.22, 0] });
          if (t < RUN) { put(K, -0.9, 0, 1.05, 0.25); K.rotation.z = 0.045 * Math.sin(t * 16); } else put(K, -0.9 - 0.1 * g - 3.6 * g * g, 0.05 * Math.abs(Math.sin(t * 20)), 1.05, mix(0.25, -1.25, ease(0, 0.18, g)));
          K.visible = g < 1; K.userData.setExpr(t < PEE - 0.75 ? 'normal' : 'sad'); K.userData.tick(wob ? t : t * 2.1, null, wob ? { legs: 'stand', talk: t < PEE + 0.8, head: [-0.04, 0.2, 0.06 * Math.sin(t * 8)], arm: { 1: [0.13, 0.24, 0.33], '-1': [0.13, 0.24, 0.33] } } : { legs: 'walk', open: true, head: [-0.05, 0, 0] });
          if (t >= RUN) { s.wear(0, false); s.wear(1, false); s.puffs.forEach((o, i) => { const u = (t - RUN - i * 0.05) / 0.6; o.visible = u > 0 && u < 1; if (!o.visible) return; o.position.set(-0.75 + (i % 3) * 0.12 - i * 0.05, 0.14 + 0.35 * u * (0.5 + (i % 4) * 0.25), 1.2 + 0.1 * Math.sin(i * 2)); o.scale.setScalar(0.5 + 0.9 * u); o.material.opacity = 0.85 * (1 - u); });
            [[s.hs, -1.02, -0.2, 1.62, 0.7, 1.25], [s.hs2, -0.78, 0.22, 1.25, -0.5, 1.7]].forEach(([o, x0, x1, z1, ry, h], i) => { const u = U.clamp((t - RUN - i * 0.08) / 0.62); o.visible = true; o.position.set(mix(x0, x1, u), h * 4 * u * (1 - u) * 0.6, mix(1.1, z1, u)); o.rotation.set(-2 * PI * u, ry * u, 0); }); }
        }
      } else {
        s.hs.visible = s.hs2.visible = true; s.hs.position.set(-0.2, 0, 1.62); s.hs.rotation.set(0, 0.7, 0); s.hs2.position.set(0.22, 0, 1.25); s.hs2.rotation.set(0, -0.5, 0); K.visible = false;
        const see = ease(ME2 - 0.1, ME2 + 0.2, t), talk = t > t0 + B.lead && t < ME2 - 0.6; mom(see > 0.5 ? 'pain' : 'normal', { talk, head: see > 0.5 ? null : [0, 0.12, 0.04], arm: see > 0.5 ? null : { '-1': [mix(rest[0], 0.5, ease(t0, t0 + 0.4, t)), mix(rest[1], 0.34, ease(t0, t0 + 0.4, t)) + 0.03 * Math.sin(t * 5), 0.4] } });
        const w = ease(ME2 - 1.1, ME2 - 0.05, t); put(N, mix(-3.4, -0.98, w), w < 1 ? 0.04 * Math.abs(Math.sin(t * 9)) : 0.1 * Math.abs(Math.sin((t - ME2) * 7)) * (t < ME2 + 0.9 ? 1 : 0), 1.0, mix(1.1, 0.15, ease(ME2 - 0.2, ME2 + 0.15, t))); N.visible = w > 0; N.userData.setExpr('normal');
        N.userData.tick(t, null, { legs: w < 1 ? 'walk' : 'stand', open: t > ME2 && t < ME2 + 1.3 && Math.sin(t * 15) > -0.4, head: [-0.06, 0.05, 0.05], arm: { 1: [0.22, 0.2, 0.35], '-1': [0.22, 0.2, 0.35] } });
        s.nb.visible = N.visible; N.updateMatrixWorld(true); const q = new T.Quaternion().setFromEuler(new T.Euler(0, PI / 2, 0)); s.nb.position.copy(N.userData.up.localToWorld(V3(0, 0.12, 0.37))); s.nb.quaternion.copy(N.getWorldQuaternion(new T.Quaternion())).multiply(q);
      }
      s.key.position.set(-3.6, 6.2, 6); s.key.target.position.set(0, 0.6, 0); const L = mix(0.62, 1, lit); s.key.intensity = 0.92 * L; s.key.color.copy(FAM.col('#cfd8ff')).lerp(FAM.col('#fff0da'), lit); s.hemi.intensity = 0.72 * mix(0.78, 1, lit);
      VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#9fd4c3', '#c58f6e'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const bubble = (str, o, yy, t0, t1, dx, col) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.2); if (a <= 0) return; let [x, y] = wp(o, yy); const tx0 = x; y -= 74; x += dx || 0; g.save(); g.globalAlpha = a; g.font = '600 52px Kanit,sans-serif'; const w = g.measureText(str).width + 64, h = 96; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
        g.shadowColor = 'rgba(20,50,50,.3)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col || '#3b2020'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      /* the sum on a white card */
      const card = (t0, t1, sum, big, small) => { const a = U.clamp((t - t0) / 0.15) * U.clamp((t1 - t) / 0.15); if (a <= 0) return; const y = 190 + OY, h = 356, k = 0.92 + 0.08 * U.easeBack(U.clamp((t - t0) / 0.3)); g.save(); g.globalAlpha = a; g.translate(525, y + h / 2); g.scale(k, k); g.shadowColor = 'rgba(20,50,50,.3)'; g.shadowBlur = 22; g.shadowOffsetY = 7; g.fillStyle = '#fffaf2'; g.beginPath(); g.roundRect(-410, -h / 2, 820, h, 44); g.fill(); g.shadowColor = 'transparent'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillStyle = '#3b2020'; g.font = '600 56px Kanit,sans-serif'; g.fillText(sum, 0, -h / 2 + 62); g.fillStyle = '#d5404c'; g.font = '800 104px Kanit,sans-serif'; g.fillText(big, 0, -h / 2 + 166); g.fillStyle = '#3b2020'; g.font = '600 42px Kanit,sans-serif'; g.fillText(small, 0, -h / 2 + 256); g.fillStyle = '#7d6a62'; g.font = '400 34px Kanit,sans-serif'; g.fillText('สมมติว่ารอวันละ 10 นาที ทุกวัน', 0, -h / 2 + 314); g.restore(); };
      const F = (n) => Math.round(n).toLocaleString('en-US'), K = S.kid.userData.head, M = S.mom.userData.head, N = S.nana.userData.head;
      if (b === 's1') { bubble('แม่ช่วยไหมลูก', M, 1.02, t0of('s1') + 0.05, NO - 0.05, -40); bubble('จะใส่เองงง!', K, 0.95, NO, end('s1'), 0, '#d5404c'); }
      if (b === 's2') { const m = TM('s2', 0, 0.42), n = TM('s2', 1, 0.55); card(at('s2') + 0.15, end('s2'), t < m ? 'วันละ' : '10 นาที × 365 วัน', t < m ? '10 นาที' : F(mix(10, 3650, ease(m, n + 0.7, t))) + ' นาที', t < m ? 'ดูเหมือนไม่เยอะ' : 'ใน 1 ปี'); }
      if (b === 's3') { const m = TM('s3', 0, 0.35), q = ease(at('s3'), m + 0.4, t); card(at('s3'), end('s3'), '3,650 นาที ÷ 60 ÷ 24', t < m ? (2.5 * q).toFixed(1) + ' วัน' : '≈ 2 วันครึ่ง', '(60 ชั่วโมง 50 นาที)'); }
      if (b === 's4') { const m = TM('s4', 0, 0.3); card(at('s4'), JOKE - 0.05, '10 นาที × 365 วัน × 3 ปี', t < m ? (2.5 + 5 * ease(at('s4'), m + 0.2, t)).toFixed(1) + ' วัน' : '≈ 7 วันครึ่ง', '(182 ชั่วโมงครึ่ง)');
        if (t > at('s4') + 2.0) { const [x, y] = wp(M, 0.75); for (let i = 0; i < 3; i++) { const u = (t * 0.45 + i / 3) % 1; g.save(); g.globalAlpha = Math.sin(u * PI) * U.clamp((t - at('s4') - 2.0) / 0.3); g.font = '800 ' + Math.round(42 + 30 * u) + 'px Kanit,sans-serif'; g.fillStyle = '#fff'; g.strokeStyle = '#4a6f9c'; g.lineWidth = 10; g.lineJoin = 'round'; g.textAlign = 'center'; const a = x + 95 + 50 * u + 12 * Math.sin(u * 9), c = y + 10 - 120 * u; g.strokeText('z', a, c); g.fillText('z', a, c); g.restore(); } } }
      if (b === 's6') bubble('แม่… ปวดฉี่', K, 0.95, at('s6') + B.lead - 0.05, RUN + 0.05, 20, '#3f6fb5');
      if (b === 's7') bubble('หนูก็จะใส่เองงง!', N, 0.95, ME2, end('s7') + 1, 60, '#d5404c');
      function t0of(id) { return at(id) + B.lead; }
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.1, y: 330, instant: true, lines: [[74, ['ยืนรอลูกใส่รองเท้าเอง', '#fff']], [104, ['รวมแล้วกี่วัน?', '#ffe08a']]] },
      { t0: JOKE, t1: end('s4') - 0.05, y: 330, lines: [[62, ['ลาพักร้อนของแม่', '#fff']], [70, ['ยังไม่ได้เยอะขนาดนี้', '#ffe08a']]] },
      { t0: at('s5') + 0.15, t1: DONE - 0.08, y: 350, lines: [[72, ['แล้วในที่สุด…', '#fff']]] },
      { t0: DONE, t1: end('s5') - 0.05, y: 340, lines: [[112, ['ใส่เสร็จแล้ว!', '#ffe08a']]] },
      { t0: RUN + 0.3, t1: end('s6') - 0.05, y: 330, lines: [[84, ['เริ่มนับใหม่', '#ffe08a']], [62, ['นาทีที่ 0', '#fff']]] },
      { t0: at('s7') + 0.1, t1: end('s7'), y: 330, lines: [[68, ['บ้านคุณ รอวันละกี่นาที?', '#fff']], [80, ['คูณ 365 แล้วมาอวดกัน', '#ffe08a']]] },
    ],
    trans: ['s5', 's7'].map((id) => ({ t: at(id) - 0.3, dur: 0.6, type: 'iris', color: '#ffb8a0' })),
    audio: [[0.3, 'clock', { n: 6 }], [NO, 'boing'], [NO + 0.1, 'softpop'], [TM('s2', 1, 0.55), 'riser'], [TM('s2', 1, 0.55) + 0.7, 'ding'], [at('s3') + 0.2, 'clock', { n: 14, gap: 0.16 }], [at('s3') + 0.9, 'vroom'], [TM('s3', 0, 0.35), 'pop'], [at('s4') + 0.1, 'clock', { n: 16, gap: 0.16 }], [TM('s4', 0, 0.3), 'boom'], [JOKE + 0.6, 'vroom']].concat([0, 1, 2, 3].map((i) => [at('s4') + 0.35 + i * 0.75, 'softpop']), [[DONE, 'tada'], [DONE + 0.5, 'giggle'], [PEE + 0.4, 'nope'], [RUN, 'run', { n: 8 }], [RUN, 'whoosh'], [RUN + 0.62, 'thud'], [RUN + 0.7, 'thud'], [ME2 - 1.0, 'steps', { n: 4 }], [ME2, 'boing']]),
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, at('s3') - 0.1, CK.MUSIC.CUTE), CK.musicBed(at('s3'), at('s5') - 0.1, CK.MUSIC.OOPS), CK.musicBed(DONE, PEE - 0.8, Object.assign({}, CK.MUSIC.CUTE, { bpm: 132 })), CK.musicBed(at('s7'), DUR - 1.4, CK.MUSIC.CUTE)],
  });
})();
