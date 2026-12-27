/* พ่อแม่หัวจะปวด — กฎกินให้หมดจาน มีไว้เพื่อลูก หรือเพื่อเรา? (ask, format กฎนี้เพื่อใคร, voice Laomedeia, kit-family; 27 Dec 2026)
   Sources: Rolls, Engell & Birch 2000 (portion size, 3 vs 5 years; summarised in Orlet Fisher, Rolls & Birch 2003, PMC12716667-pmid); Galloway et al. 2006 "Finish your soup", Appetite, PMC2604806 (27 children aged 3-5; 157 vs 30 negative comments; larger pre-post intake gain without pressure).
   Build: node build.js kin-hai-mot-jan.js kin-hai-mot-jan.html --kit clay,family --title "กฎกินให้หมดจาน เพื่อลูก หรือเพื่อเรา?" --data reel=docs/family/safe.json --data vo=vo-kin-hai-mot-jan.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 4], ['s1', 6], ['s2', 5], ['s3', 6], ['s4', 5], ['s5', 5], ['s6', 12], ['s7', 5], ['s8', 6], ['s9', 7], ['end', 1.6]];
  if (DATA.vo) { const add = { s3: 0.3, s4: 0.5, s6: 0.4, s8: 0.6, s9: 1.8 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.7 + (add[id] || 0); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const P = (id, f) => at(id) + B.dur(id) * f, TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const X = { din: 0, lab: 40 };
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's9';
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const L = X.lab, SH = {
    cover: [FW(0.25, 0.2, 4.9, 2.62, 0.1), FW(0.25, 0.2, 4.7, 2.6, 0.1)],
    s1: [FW(0.3, 0.2, 5.0, 2.85, 0.1), FW(0.3, 0.2, 4.7, 2.8, 0.1)],
    s2: [FW(0.25, 0.2, 4.9, 2.95, 0.1), FW(0.25, 0.2, 4.7, 2.92, 0.1)],
    s3: [FW(L + 0.12, 0.2, 5.4, 2.25, 0.12), FW(L + 0.12, 0.2, 5.25, 2.22, 0.12)],
    s4: [FW(L + 0.12, 0.2, 5.4, 2.25, 0.12), FW(L + 0.12, 0.2, 5.25, 2.22, 0.12)],
    s5: [FW(L, 0.2, 4.7, 2.35, 0.08), FW(L, 0.2, 4.5, 2.32, 0.08)],
    s6: [FW(L, 0.4, 4.6, 2.32, 0.16), FW(L, 0.4, 4.6, 2.32, 0.16)],
    s7: [FW(L, 0.4, 5.6, 1.3, 0.55), FW(L, 0.4, 5.3, 1.27, 0.55)],
    s8: [FW(0.2, 0.2, 5.0, 2.62, 0.16), FW(0.1, 0.2, 4.6, 2.55, 0.18)],
    s9: [FW(L + 0.15, 0.2, 5.4, 2.3, 0.08), FW(L + 0.15, 0.2, 5.2, 2.28, 0.08)],
  };
  const CAM = []; for (const id of ORDER) CAM.push(Object.assign({ t: at(id) }, SH[id][0]), Object.assign({ t: end(id) - 0.001 }, SH[id][1]));
  let CAMR = null; const wp = (o, y) => { const v = V3(0, y || 0, 0); o.localToWorld(v); v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; }, wq = (x, y, z) => { const v = V3(x, y, z).project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; };
  const A6 = TM('s6', 0, 0.3), C6 = TM('s6', 1, 0.7), E5 = TM('s5', 0, 0.45), Q9 = TM('s9', 0, 0.55), R9 = TM('s9', 1, 0.75);
  const scoop = [0.18, 0.58].map((f) => P('s8', f));

  const au = () => VE.audio;
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.05 }));
  VE.registerSfx('plate', (t) => { au().tone(t, 2100, 0.05, { vol: 0.03, rel: 0.12 }); au().tone(t + 0.02, 3150, 0.04, { vol: 0.016, rel: 0.1 }); });
  VE.registerSfx('count', (t, o) => { const n = (o && o.n) || 20; for (let i = 0; i < n; i++) au().tone(t + i * 0.055, 900 + i * 14, 0.02, { vol: 0.02, rel: 0.02 }); });

  VE.run({
    DUR, file: 'kin-hai-mot-jan', title: 'กฎกินให้หมดจาน เพื่อลูก หรือเพื่อเรา?', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'ชวนคิด', icon: 'heart', color: '#ff8fab', bg: ['#e6eef6', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(20,34,56,.34)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene), hemi = scene.children.find((o) => o.isHemisphereLight); scene.add(key.target);
      const M = (c) => (typeof c === 'string' ? FAM.mat(c, 0.75) : c);
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 48), M(c)); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, M(c), a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const room = (x, wall, floor, wain) => { const g = new T.Group(); g.position.x = x; scene.add(g); const w = new T.Mesh(new T.PlaneGeometry(16, 10), FAM.mat(wall, 0.95)); w.position.set(0, 5, -1.7); w.receiveShadow = true; g.add(w); if (wain) { box(g, 16, 1.0, 0.06, wain, 0, 0.5, -1.67, 0.02); box(g, 16, 0.09, 0.1, '#fff6ea', 0, 1.02, -1.64, 0.03); } box(g, 16, 0.14, 0.1, '#fff6ea', 0, 0.07, -1.62, 0.02); const f = new T.Mesh(new T.PlaneGeometry(16, 18), FAM.mat(floor, 0.88)); f.rotation.x = -PI / 2; f.position.set(0, 0, 7.2); f.receiveShadow = true; g.add(f); return g; };
      const rnd = (i) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
      const dish = (p, r) => { const g = new T.Group(); p.add(g); const q = [[0.001, 0.012], [0.62, 0.012], [0.72, 0.03], [1, 0.075], [1.0, 0.09], [0.72, 0.05], [0.6, 0.032], [0.001, 0.03]].map((v) => new T.Vector2(v[0] * r, v[1])); const o = FAM.mesh(new T.LatheGeometry(q, 60), FAM.mat('#fffaf0', 0.4, { side: T.DoubleSide })); g.add(o); const rim = FAM.mesh(new T.TorusGeometry(r * 0.97, 0.012, 10, 60), M('#5b8fc4')); rim.rotation.x = PI / 2; rim.position.y = 0.084; g.add(rim); return g; };
      /* rice mound with a few vegetables; mac = macaroni for the portion study */
      const rice = (p, r) => { const g = new T.Group(); g.position.y = 0.03; p.add(g); ball(g, r, FAM.mat('#fffdf6', 0.95), 0, 0, 0, 1, 0.62, 1); for (let i = 0; i < 26; i++) { const a = i * 2.4, e = Math.sqrt((i + 0.5) / 26); ball(g, r * 0.13, '#fffdf6', r * 0.93 * e * Math.cos(a), r * 0.62 * Math.sqrt(1 - 0.86 * e * e), r * 0.93 * e * Math.sin(a), 1, 0.8, 1); } return g; };
      const veg = (p, r) => { [['#5fae5b', -0.6, 0.55], ['#f08a3c', 0.1, 0.78], ['#5fae5b', 0.62, 0.5], ['#f08a3c', -0.25, 0.72]].forEach(([c, x, z], i) => { const o = ball(p, 0.05, c, x * r, 0.065, z * r, 1.2, 0.8, 1); o.rotation.y = i; }); };
      const mac = (p, r) => { const g = new T.Group(); g.position.y = 0.03; p.add(g); const m = FAM.mat('#f4ae35', 0.55), m2 = FAM.mat('#f7c257', 0.55); ball(g, r * 0.9, m, 0, 0, 0, 1, 0.6, 1); const n = Math.round(30 + r * 130); for (let i = 0; i < n; i++) { const a = i * 2.4, e = Math.sqrt((i + 0.5) / n), o = FAM.mesh(new T.TorusGeometry(0.036, 0.018, 8, 14, PI * 1.1), i % 2 ? m : m2); o.position.set(r * 0.92 * e * Math.cos(a), r * 0.6 * Math.sqrt(1 - 0.85 * e * e) + 0.01, r * 0.92 * e * Math.sin(a)); o.rotation.set(rnd(i) * 3, rnd(i + 50) * 3, rnd(i + 90) * 3); g.add(o); } return g; };

      /* dining room */
      const D = room(X.din, '#a9c6dd', '#b9805a', '#8fb1cd');
      const tbl = new T.Group(); D.add(tbl); box(tbl, 3.7, 0.09, 0.9, '#d79a63', 0.3, 0.62, 0.62, 0.04); for (const x of [-1.4, 2.0]) for (const z of [0.28, 0.96]) box(tbl, 0.1, 0.58, 0.1, '#b97a48', x, 0.29, z, 0.03);
      const TOP = 0.668; const stool = cyl(D, 0.33, 0.29, 0.5, '#e8875c', 0, 0.25, -0.35);
      const win = new T.Group(); win.position.set(-1.15, 2.85, -1.64); D.add(win); win.add(new T.Mesh(new T.PlaneGeometry(1.3, 1.1), new T.MeshBasicMaterial({ color: FAM.col('#dff1fb') }))); for (const [w, h, x, y] of [[1.5, 0.11, 0, 0.6], [1.6, 0.13, 0, -0.6], [0.11, 1.2, -0.7, 0], [0.11, 1.2, 0.7, 0], [0.05, 1.1, 0, 0]]) box(win, w, h, 0.1, '#fff6ea', x, y, 0.04, 0.02);
      const p1 = dish(D, 0.38), r1 = rice(p1, 0.25); veg(p1, 0.3); const glass = cyl(D, 0.085, 0.07, 0.22, FAM.mat('#8fcbe8', 0.2, { transparent: true, opacity: 0.8 }), 0, TOP + 0.11, 0.6);
      const big = new T.Group(); D.add(big); { const q = [[0.001, 0], [0.16, 0.0], [0.27, 0.1], [0.31, 0.2], [0.29, 0.2], [0.24, 0.1], [0.001, 0.05]].map((v) => new T.Vector2(v[0], v[1])); big.add(FAM.mesh(new T.LatheGeometry(q, 60), FAM.mat('#e8875c', 0.45, { side: T.DoubleSide }))); const b = rice(big, 0.26); b.position.y = 0.12; b.scale.y = 0.6; }

      /* plain stage for the studies */
      const Q = room(X.lab, '#bccfbd', '#bd8d66');
      const cnt = new T.Group(); Q.add(cnt); const cBox = box(cnt, 3.35, 0.5, 0.95, '#6fa3a8', 0.85, 0.25, 0.2, 0.06), cTop = box(cnt, 3.45, 0.06, 1.05, '#fff6ea', 0.85, 0.52, 0.2, 0.03);
      const CX = [-0.2, 0.85, 1.9], col = CX.map((x, i) => { const g = new T.Group(); g.position.set(x, 0.55, 0.42); cnt.add(g); dish(g, [0.36, 0.4, 0.44][i]); mac(g, [0.15, 0.225, 0.31][i]); return g; });
      const bars = CX.map((x) => { const o = box(cnt, 0.5, 1, 0.22, '#3f9d86', x, 0.55, -0.12, 0.06); return o; });
      /* two soups */
      const soup = new T.Group(); Q.add(soup); box(soup, 4.3, 0.5, 0.95, '#6fa3a8', 0, 0.25, 0.4, 0.06); box(soup, 4.4, 0.06, 1.05, '#fff6ea', 0, 0.52, 0.4, 0.03); const bowls = [-1.12, 1.12].map((x, i) => { const g = new T.Group(); g.position.set(x, 0.55, 0.45); soup.add(g); const q = [[0.001, 0], [0.2, 0], [0.36, 0.13], [0.42, 0.27], [0.395, 0.27], [0.33, 0.14], [0.001, 0.06]].map((v) => new T.Vector2(v[0], v[1])); g.add(FAM.mesh(new T.LatheGeometry(q, 60), FAM.mat('#fffaf0', 0.4, { side: T.DoubleSide }))); const s = cyl(g, 0.375, 0.375, 0.02, FAM.mat(i ? '#f2c14e' : '#e8893c', 0.3), 0, 0.215, 0); for (let j = 0; j < 5; j++) ball(g, 0.028, i ? '#fff0b8' : '#ffd29a', 0.2 * Math.cos(j * 2.4), 0.228, 0.2 * Math.sin(j * 2.4), 1, 0.5, 1); return g; });
      /* 27 peg children */
      const pegs = new T.Group(); Q.add(pegs); const pc = ['#e8505b', '#3f7fd0', '#f2b632', '#5fae7b', '#8d7bb5', '#e8875c'], hc = ['#2b2629', '#6d4430', '#8a5a3c'], pg = []; for (let i = 0; i < 27; i++) { const g = new T.Group(); g.position.set(((i % 9) - 4) * 0.52, 0, 1.15 - Math.floor(i / 9) * 0.8); pegs.add(g); cyl(g, 0.1, 0.17, 0.36, pc[(i * 5) % 6], 0, 0.18, 0); ball(g, 0.17, '#f6c6a4', 0, 0.5, 0); ball(g, 0.18, hc[(i * 2) % 3], 0, 0.545, -0.035, 1, 0.9, 1); for (const k of [-1, 1]) ball(g, 0.02, '#2a1c1c', k * 0.06, 0.49, 0.16); pg.push(g); }
      /* closing stage */
      const fin = new T.Group(); Q.add(fin); cyl(fin, 0.52, 0.56, 0.6, '#6fa3a8', -1.3, 0.3, 0.2); const ep = dish(fin, 0.52); ep.children[0].material = FAM.mat('#dfe6ea', 0.5, { side: T.DoubleSide }); ep.position.set(-1.3, 1.12, 0.2); ep.rotation.x = PI / 2 - 0.12; for (const [r, w] of [[0.33, 0.01], [0.5, 0.014]]) { const o = FAM.mesh(new T.TorusGeometry(r, w, 10, 60), M('#5b8fc4')); o.rotation.x = PI / 2; o.position.y = r < 0.4 ? 0.036 : 0.092; ep.add(o); } for (let i = 0; i < 5; i++) ball(ep, 0.022, '#d9b98a', 0.2 * Math.cos(i * 2.1), 0.045, 0.17 * Math.sin(i * 2.1)); const wedge = box(fin, 0.4, 0.26, 0.2, '#b97a48', -1.3, 0.72, 0.14, 0.03); cyl(fin, 0.4, 0.44, 0.62, '#e8875c', 1.98, 0.31, 0.3); const lp = dish(fin, 0.36); lp.position.set(1.98, 0.62, 0.3); const lr = rice(lp, 0.15); lr.position.x = 0.07; veg(lp, 0.26);

      /* cast */
      const mom = FAM.make('mom'), dad = FAM.make('dad'), kid = FAM.make('mama'), nana = FAM.make('nana'); for (const o of [mom, dad, kid, nana]) { o.rotation.order = 'YXZ'; scene.add(o); }
      const hold = dish(kid.userData.up, 0.27); mac(hold, 0.17);
      const spoon = new T.Group(); cyl(spoon, 0.018, 0.018, 0.25, '#b97a48', 0, -0.07, 0); ball(spoon, 0.075, '#b97a48', 0, -0.2, 0.02, 1, 0.45, 1.15); const lump = ball(spoon, 0.07, FAM.mat('#fffdf6', 0.95), 0, -0.165, 0.02, 1, 0.75, 1.1); kid.userData.up.add(spoon);
      return { key, tbl, stool, p1, r1, glass, big, cnt, bars, soup, pegs, pg, fin, mom, dad, kid, nana, hold, spoon, lump, TOP };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), M = s.mom, D = s.dad, K = s.kid, N = s.nana, t0 = at(b), din = b === 'cover' || b === 's1' || b === 's2' || b === 's8', S = din ? X.din : X.lab;
      for (const o of [M, D, K, N, s.hold, s.spoon, s.big, s.cnt, s.soup, s.pegs, s.fin]) o.visible = false; s.glass.visible = true;
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); };
      const dishAt = (x, k) => { s.p1.position.set(x, s.TOP, 0.62); s.r1.scale.setScalar(Math.max(0.01, k)); };
      const seatKid = (x, act) => { s.stool.position.set(x, 0.175, -0.1); s.stool.scale.y = 0.7; put(K, x, 0.35, -0.1, 0.04); K.userData.tick(t, null, Object.assign({ legs: 'stand', arm: { 1: [0.32, 0.03, 0.22], '-1': [0.32, 0.03, 0.22] } }, act)); };
      const belly = (g) => ({ 1: [0.1, g.userData.sy * 0.56, 0.36], '-1': [0.1, g.userData.sy * 0.48, 0.36] });
      if (b === 'cover' || b === 's2') {
        K.userData.setExpr('normal'); M.userData.setExpr('normal'); dishAt(-0.6, 0.85); s.glass.position.set(0.15, s.TOP + 0.11, 0.6); seatKid(-0.6, { head: [0.2, 0.05, 0] });
        put(M, 1.25, 0, -0.35, -0.28); const h = b === 's2' ? 1 : 0; M.userData.tick(t, null, { head: [0.12, -0.22, 0.02], arm: { '-1': [0.3, 0.32, 0.36], 1: h ? [0.24, 0.24, 0.38] : [0.42, 0.12, 0.2] } });
      } else if (b === 's1') {
        D.userData.setExpr('normal'); M.userData.setExpr('normal'); s.stool.position.set(-0.55, 0.13, -0.56); s.stool.scale.y = 0.52; dishAt(-0.55, 0.62); s.glass.position.set(0.2, s.TOP + 0.11, 0.6); const lk = ease(TM('s1', 0, 0.35), TM('s1', 0, 0.35) + 0.5, t), sp = ease(TM('s1', 1, 0.6) - 0.3, TM('s1', 1, 0.6), t);
        put(D, -0.55, FAM.seat(D, 0.26), -0.56, 0.06); D.userData.tick(t, null, { legs: 'sit', head: [mix(-0.06, 0.02, lk), 0.32 * lk, 0.03], arm: { 1: [0.13, 0.43, 0.37], '-1': [0.13, 0.37, 0.37] } });
        put(M, mix(3.9, 1.32, ease(TM('s1', 0, 0.35) - 0.9, TM('s1', 0, 0.35) + 0.1, t)), 0, -0.35, -0.3); const mv = t < TM('s1', 0, 0.35) + 0.1; M.userData.tick(t, null, { legs: mv ? 'walk' : 'stand', talk: t > TM('s1', 1, 0.6) && t < end('s1') - 0.8, head: [0.08, -0.25, 0], arm: mv ? null : { '-1': [mix(0.42, 0.6, sp), mix(0.1, 0.36, sp), mix(0.1, 0.46, sp), 0.4, -1, 0], 1: [0.44, 0.1, 0.12] } });
      } else if (b === 's3' || b === 's4') {
        s.cnt.visible = true; const g = b === 's3' ? N : K, H = b === 's3' ? [0.8, 0.83, 0.8] : [0.5, 0.86, 1.25]; s.bars.forEach((o, i) => { const h = H[i] * ease(TM(b, 0, 0.45) + i * 0.3, TM(b, 0, 0.45) + i * 0.3 + 0.6, t); o.visible = h > 0.01; o.scale.y = Math.max(0.01, h); o.position.y = 0.55 + h / 2; });
        put(g, S - 1.65, 0, 0.35, 0.32); g.userData.setExpr('normal'); g.userData.tick(t, null, { head: [-0.02, 0.22, 0], arm: { 1: [0.36, 0.14, 0.2], '-1': [0.36, 0.1, 0.12] } });
      } else if (b === 's5') {
        put(N, S - 1.05, 0, 0.3, 0.06); N.userData.setExpr('normal'); N.userData.tick(t, null, { head: [0.04, 0, 0.06], arm: belly(N) });
        put(K, S + 1.05, 0, 0.3, -0.06); K.userData.setExpr('normal'); s.hold.visible = true; s.hold.position.set(0, 0.2, 0.52); s.hold.rotation.set(0.18, 0, 0); const dn = ease(E5 - 0.2, E5 + 0.2, t); K.userData.tick(t, null, { head: [mix(0, 0.28, dn), 0, 0], down: dn > 0.6, arm: { 1: [0.24, 0.2, 0.42], '-1': [0.24, 0.2, 0.42] } });
      } else if (b === 's6') s.soup.visible = true;
      else if (b === 's7') { s.pegs.visible = true; s.pg.forEach((g, i) => { const k = ease(t0 + 0.1 + i * 0.045, t0 + 0.3 + i * 0.045, t); g.visible = k > 0.01; g.scale.setScalar(Math.max(0.01, k)); g.rotation.z = 0.05 * Math.sin(t * 2.2 + i); }); }
      else if (b === 's8') {
        s.spoon.visible = s.big.visible = true; const px = -0.38, bx = -1.02; s.big.position.set(bx, s.TOP, 0.48); s.glass.position.set(0.62, s.TOP + 0.11, 0.55);
        let u = 0, full = 0, n = 0; for (const a of scoop) { const d = ease(a - 0.55, a - 0.2, t), o = ease(a, a + 0.55, t), r = ease(a + 0.75, a + 1.2, t); if (t > a - 0.7 && t < a + 1.3) { u = Math.max(0, o - r); full = t > a - 0.12 && t < a + 0.68 ? 1 : 0; } n += ease(a + 0.62, a + 0.8, t); }
        const lift = Math.sin(U.clamp(u) * PI) * 0.2, hx = mix(-0.52, 0.02, u), hy = mix(0.42, 0.42, u) + lift * 0.6, hz = mix(0.5, 0.53, u);
        dishAt(px, 0.05 + 0.34 * n); s.p1.position.z = 0.55; K.userData.setExpr('normal'); seatKid(-0.45, { reach: 1.7, head: [0.2, mix(-0.22, 0.02, u), 0], arm: { '-1': [-hx, hy, hz, 1, -0.2, 0], 1: [0.3, 0.19, 0.42] } }); s.spoon.position.set(hx, hy - 0.02, hz + 0.05); s.spoon.rotation.set(0, 0, 0.12); s.lump.visible = !!full;
        put(M, 1.4, 0, -0.35, -0.3); M.userData.setExpr('normal'); M.userData.tick(t, null, { head: [0.1, -0.24, 0.03], arm: { '-1': [0.24, 0.3, 0.38], 1: [0.24, 0.24, 0.38] } });
      } else { s.fin.visible = true; put(K, S + 0.72, 0, 0.3, 0.02); K.userData.setExpr('normal'); K.userData.tick(t, null, { head: [0, 0, 0.04], arm: belly(K) }); }
      s.key.position.set(S - 3.6, 6.2, 6); s.key.target.position.set(S, 0.6, 0); s.key.intensity = 0.93; VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#a9c6dd', '#bd8d66'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const bubble = (str, o, yy, t0, t1, dx, col) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.25); if (a <= 0) return; let [x, y] = Array.isArray(o) ? o : wp(o, yy); const tx0 = x; y -= 74; x += dx || 0; g.save(); g.globalAlpha = a; g.font = '600 50px Kanit,sans-serif'; const w = g.measureText(str).width + 64, h = 94; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
        g.shadowColor = 'rgba(70,20,10,.28)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col || '#3b2020'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const pill = (str, x, y, a, o) => { if (a <= 0) return; o = o || {}; g.save(); g.globalAlpha = U.clamp(a); g.font = '600 ' + (o.fs || 46) + 'px Kanit,sans-serif'; const w = g.measureText(str).width + 52, h = (o.fs || 46) * 1.75; g.shadowColor = 'rgba(40,20,10,.25)'; g.shadowBlur = 12; g.shadowOffsetY = 4; g.fillStyle = o.bg || '#fffaf2'; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = o.fg || '#3b2a20'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const fd = (t0, t1) => U.clamp((t - t0) / 0.25) * U.clamp((t1 - t) / 0.2);
      if (b === 's1') bubble('กินให้หมดก่อน', S.mom.userData.head, 1.12, TM('s1', 1, 0.6) - 0.05, end('s1') - 0.1, 0);
      if (b === 's2') { const x = wp(S.mom.userData.head, 0)[0]; pill('กลัวลูกหิว', x - 60, 745, fd(TM('s2', 0, 0.4), end('s2')), { fs: 50 }); pill('เสียดายข้าว', 330, 745, fd(TM('s2', 1, 0.7), end('s2')), { fs: 50 }); }
      if (b === 's3' || b === 's4') { const n = ['น้อย', 'กลาง', 'มาก']; [-0.2, 0.85, 1.9].forEach((x, i) => { const [a, c] = wq(X.lab + x, 0.27, 0.72); pill(n[i], Math.min(a, 895), c, fd(at(b) + 0.2 + i * 0.12, end(b)), { fs: 40 }); const h = S.bars[i].scale.y, [d, e] = wq(X.lab + x, 0.55 + h, 0); const f = fd(TM(b, 0, 0.45) + i * 0.3 + 0.45, end(b)); if (f > 0) { g.save(); g.globalAlpha = f; g.font = '600 38px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#23594d'; g.fillText('กินไป', d, e - 22); g.restore(); } }); }
      if (b === 's5') { const n = wp(S.nana, 0)[0], k = wp(S.kid, 0)[0]; pill('ฟังท้อง', n, 745, fd(at('s5') + 0.9, end('s5')), { fs: 56 }); pill('ฟังจาน', k, 745, fd(E5, end('s5')), { fs: 56, bg: '#ffe08a' }); }
      if (b === 's6') {
        const go = U.clamp((t - A6) / 1.5), sh = fd(at('s6') + 0.3, C6 - 0.1), dots = (cx, n, cBub) => { const m = Math.round(n * go), W = 13, d = 28, x0 = cx - (W - 1) * d / 2, y1 = 1030; g.save(); g.globalAlpha = U.clamp((C6 - 0.1 - t) / 0.2); g.fillStyle = cBub; for (let i = 0; i < m; i++) { const x = x0 + (i % W) * d, y = y1 - Math.floor(i / W) * d; g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - 8, y + 5); g.lineTo(x - 11, y + 15); g.lineTo(x + 1, y + 10); g.fill(); } if (go > 0) { g.font = '800 76px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(String(m), cx, y1 - Math.floor(Math.max(0, m - 1) / W) * d - 34); } g.restore(); };
        const [l, y] = wq(X.lab - 1.12, 0.25, 0.9), [r] = wq(X.lab + 1.12, 0.25, 0.9); pill('บอกให้กินให้หมด', l, y, fd(at('s6') + 0.3, end('s6')), { fs: 40 }); pill('ไม่เร่ง', r, y, fd(at('s6') + 0.6, end('s6')), { fs: 40 });
        if (t < C6) { dots(l, 157, '#b8433c'); dots(r, 30, '#2f7d6b'); }
        else { const bar = (cx, h, c, str) => { const k = ease(C6 + 0.1, C6 + 0.9, t), H = h * k; g.save(); g.fillStyle = c; g.beginPath(); g.roundRect(cx - 95, 1050 - H, 190, H, Math.min(18, H / 2)); g.fill(); g.globalAlpha = k; g.font = '600 44px Kanit,sans-serif'; g.textAlign = 'center'; g.fillText(str, cx, 1050 - H - 22); g.restore(); }; bar(l, 110, '#b8433c', 'เพิ่มน้อยกว่า'); bar(r, 230, '#2f7d6b', 'เพิ่มมากกว่า'); }
      }
      if (b === 's9') { const [l] = wq(X.lab - 1.3, 1, 0.2), r = wp(S.kid, 0)[0]; pill('จานว่าง', l, 760, fd(Q9, end('s9')), { fs: 56 }); pill('ท้องอิ่ม', r + 40, 760, fd(R9, end('s9')), { fs: 56, bg: '#ffe08a' }); }
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.1, y: 330, instant: true, lines: [[88, ['กฎ “กินให้หมดจาน”', '#ffe08a']], [64, ['เพื่อลูก หรือเพื่อเรา?', '#fff']]] },
      { t0: at('s1') + 0.1, t1: TM('s1', 1, 0.6) - 0.15, y: 330, lines: [[64, ['ถ้าคุณอิ่มแล้ว', '#fff']], [64, ['แต่มีคนยืนเฝ้า', '#fff']]] },
      { t0: TM('s1', 1, 0.6), t1: end('s1') - 0.1, y: 350, lines: [[72, ['ห้ามลุกจากโต๊ะ', '#ffe08a']]] },
      { t0: at('s2') + 0.1, t1: end('s2') - 0.1, y: 330, lines: [[72, ['กฎนี้มีเหตุผล', '#fff']]] },
      { t0: at('s3') + 0.1, t1: end('s3') - 0.1, y: 310, lines: [[60, ['เด็ก 3 ขวบ', '#fff']], [70, ['ตักมากน้อย กินพอๆ กัน', '#ffe08a']], [38, ['ภาพประกอบ · Rolls และคณะ 2000', '#fff']]] },
      { t0: at('s4') + 0.1, t1: end('s4') - 0.1, y: 310, lines: [[60, ['เด็ก 5 ขวบ', '#fff']], [70, ['ยิ่งตักมาก ยิ่งกินมาก', '#ffe08a']], [38, ['ภาพประกอบ · Rolls และคณะ 2000', '#fff']]] },
      { t0: at('s5') + 0.1, t1: E5 - 0.1, y: 340, lines: [[72, ['ตอนเล็ก เราฟังท้อง', '#fff']]] },
      { t0: E5, t1: end('s5') - 0.1, y: 340, lines: [[72, ['พอโตขึ้น เริ่มฟังจาน', '#ffe08a']]] },
      { t0: at('s6') + 0.1, t1: A6 - 0.25, y: 300, lines: [[66, ['ให้เด็กกินซุป 2 แบบ', '#fff']], [38, ['Galloway และคณะ 2006', '#fff']]] },
      { t0: A6 - 0.15, t1: C6 - 0.1, y: 300, lines: [[66, ['จำนวนครั้งที่เด็กบ่น', '#fff']], [38, ['Galloway และคณะ 2006', '#fff']]] },
      { t0: C6, t1: end('s6') - 0.1, y: 300, lines: [[66, ['ไม่เร่ง กินเพิ่มมากกว่า', '#ffe08a']], [38, ['ภาพประกอบ · Galloway และคณะ 2006', '#fff']]] },
      { t0: at('s7') + 0.1, t1: end('s7') - 0.1, y: 330, lines: [[76, ['เด็กแค่ 27 คน', '#ffe08a']], [58, ['ยังตัดสินทุกบ้านไม่ได้', '#fff']]] },
      { t0: at('s8') + 0.1, t1: end('s8') - 0.1, y: 310, lines: [[72, ['ให้ลูกตักเอง', '#ffe08a']], [58, ['น้อยๆ ก่อน ไม่พอค่อยเติม', '#fff']], [38, ['ลูกน้ำหนักน้อยหรือไม่ขึ้น ปรึกษาหมอ', '#fff']]] },
      { t0: at('s9') + 0.1, t1: end('s9'), y: 330, lines: [[60, ['อยากให้ลูกหยุดกิน', '#fff']], [76, ['เพราะอะไร?', '#ffe08a']]] },
    ],
    trans: ['s3', 's8'].map((id) => ({ t: at(id) - 0.3, dur: 0.6, type: 'iris', color: '#6fa3a8' })),
    audio: [[at('s1') + 0.3, 'plate'], [TM('s2', 0, 0.4), 'softpop'], [TM('s2', 1, 0.7), 'softpop']].concat([0, 1, 2].map((i) => [TM('s3', 0, 0.45) + i * 0.3, 'softpop']), [0, 1, 2].map((i) => [TM('s4', 0, 0.45) + i * 0.3, 'softpop']), [[A6, 'count', { n: 26 }], [C6 + 0.3, 'softpop'], [at('s7') + 0.1, 'count', { n: 22 }]], scoop.map((a) => [a + 0.65, 'plate']), [[Q9, 'softpop'], [R9, 'softpop']]),
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, DUR - 1.4, Object.assign({}, CK.MUSIC.CUTE, { bpm: 96, mv: 0.03, bv: 0.04, shk: 0.01 }))],
  });
})();
