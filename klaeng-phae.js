/* พ่อแม่หัวจะปวด — เล่นเกมกับลูก แกล้งแพ้ หรือเล่นจริง? (ask, format สองคำตอบ, voice Laomedeia, kit-family; 31 Dec 2026)
   Sources: Kenneth Barish (clinical associate professor of psychology, Weill Cornell), OUPblog 17 Jun 2012: "I let young children win, but not every time" = one clinician's opinion.
     Palmquist, Jaswal & Rutherford 2016, "Success inhibits preschoolers' ability to establish selective trust", J. Exp. Child Psychology 152: 192-204: 4-5 year olds, search game, one accurate and one inaccurate adult; children rigged to always succeed did not prefer or recognise the helpful adult, children with mixed success did. Not a study of parents losing on purpose.
     Chu, Rule, Goddu, Pinter, Reagan, Bonawitz, Gopnik & Ullman 2025, "Fun isn't easy", Developmental Psychology: 124 children aged 5-10 (US) set up a bean-bag game; 67.5% (exp. 1, n=80) chose harder settings when playing for fun than when playing to win.
   The noughts and crosses game is our own example. "Losing every round may put a child off" is common sense, worded as อาจ.
   Build: node build.js klaeng-phae.js klaeng-phae.html --kit clay,family --title "เล่นเกมกับลูก แกล้งแพ้ หรือเล่นจริง?" --data reel=docs/family/safe.json --data vo=vo-klaeng-phae.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 3.6], ['s1', 7], ['s2', 10], ['s3', 10], ['s4', 7], ['s5', 9.5], ['s6', 10], ['s7', 6], ['s8', 8], ['end', 1.6]];
  if (DATA.vo) { const add = { s1: 0.3, s2: 0.2, s4: 0.7, s5: 0.4, s7: 1.0, s8: 2.4 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.6 + (add[id] || 0); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const P = (id, f) => at(id) + B.dur(id) * f, TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const X = { game: 0, lab: 40, two: 80, toss: 120 };
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's8';
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const m = (id, n) => Array.from({ length: n }, (_, i) => TM(id, i, (i + 1) / (n + 1)));
  const M1 = m('s1', 4), M2 = m('s2', 6), M3 = m('s3', 5), M4 = m('s4', 3), M5 = m('s5', 6), M6 = m('s6', 5), M7 = m('s7', 3), M8 = m('s8', 4);
  const SH = {
    cover: [FW(0, 0.2, 4.80, 2.02, 0.2), FW(0, 0.2, 4.70, 2.00, 0.2)],
    s1: [FW(0, 0.2, 4.85, 2.00, 0.2), FW(0, 0.3, 4.55, 1.90, 0.26)],
    s2: [FW(0, 0.3, 4.55, 1.90, 0.24), FW(0, 0.2, 4.75, 2.06, 0.2)],
    s3: [FW(X.lab, 0.2, 5.00, 2.02, 0.16), FW(X.lab, 0.2, 4.80, 1.98, 0.16)],
    s4: [FW(X.two, 0.2, 4.90, 1.85, 0.2), FW(X.two, 0.2, 4.70, 1.81, 0.2)],
    s5: [FW(0, 0.3, 4.55, 1.92, 0.24), FW(0, 0.2, 4.75, 1.98, 0.2)],
    s6: [FW(X.toss, 0.2, 5.00, 1.68, 0.16), FW(X.toss, 0.2, 4.90, 1.66, 0.16)],
    s7: [FW(X.toss, 0.2, 4.90, 1.66, 0.16), FW(X.toss, 0.2, 4.90, 1.66, 0.16)],
    s8: [FW(0, 0.2, 4.75, 1.98, 0.2), FW(0, 0.2, 4.95, 2.04, 0.18)],
  };
  const CAM = []; for (const id of ORDER) CAM.push(Object.assign({ t: at(id) }, SH[id][0]), Object.assign({ t: end(id) - 0.001 }, SH[id][1]));
  let CAMR = null; const wp = (o, y) => { const v = V3(0, y || 0, 0); o.localToWorld(v); v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; }, wq = (x, y, z) => { const v = V3(x, y, z).project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; };

  const au = () => VE.audio;
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.05 }));
  VE.registerSfx('clack', (t) => { au().tone(t, 340, 0.07, { f2: 190, vol: 0.09 }); au().noise(t, 0.03, { type: 'highpass', f: 1800, vol: 0.04 }); });
  VE.registerSfx('thunk', (t) => { au().tone(t, 210, 0.12, { f2: 120, vol: 0.07 }); au().noise(t, 0.05, { type: 'highpass', f: 1500, vol: 0.03 }); });
  VE.registerSfx('win3', (t) => [659, 784, 988].forEach((f, i) => au().tone(t + i * 0.1, f, 0.18, { vol: 0.035, rel: 0.3 })));

  /* board: local frame, u right, v up the slope, w out of the board. Dad = X, child = O.
     _ X X / O O _ / _ O _ : dad wins at (0,0); if he plays (2,0) the child wins at (1,2) */
  const C = 0.31, cell = (r, c) => [(c - 1) * C, (1 - r) * C, 0.075];
  const WIN = cell(0, 0), ALT = cell(2, 0), KW = cell(1, 2), HOV = [-0.6, 0.12, 0.24];
  const go = (a, b, t0, t1, t) => { const k = ease(t0, t1, t); return [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k) + 0.16 * Math.sin(k * PI)]; };
  const D2 = [M2[1] - 0.15, M2[1] + 0.55], K2 = [M2[2] - 0.2, M2[2] + 0.5], D5 = [M5[1] - 0.1, M5[1] + 0.6];
  /* throw: bag from the hand to the blocks */
  const STK = -1.36, NEAR = 0.16, FAR = 1.22, T6 = M6[4] + 0.15, T7 = M7[2] + 0.4, FL = 0.55, FL7 = 0.75;

  VE.run({
    DUR, file: 'klaeng-phae', title: 'เล่นเกมกับลูก แกล้งแพ้ หรือเล่นจริง?', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'ชวนคิด', icon: 'heart', color: '#ff8fab', bg: ['#e2ecf5', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(24,34,50,.3)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene); scene.add(key.target);
      const M = (c) => (typeof c === 'string' ? FAM.mat(c, 0.75) : c);
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 48), M(c)); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, M(c), a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const room = (x, wall, floor, wain) => { const g = new T.Group(); g.position.x = x; scene.add(g); const w = new T.Mesh(new T.PlaneGeometry(16, 10), FAM.mat(wall, 0.95)); w.position.set(0, 5, -1.7); w.receiveShadow = true; g.add(w); if (wain) { box(g, 16, 1.0, 0.06, wain, 0, 0.5, -1.67, 0.02); box(g, 16, 0.09, 0.1, '#fff6ea', 0, 1.02, -1.64, 0.03); } box(g, 16, 0.14, 0.1, '#fff6ea', 0, 0.07, -1.62, 0.02); const f = new T.Mesh(new T.PlaneGeometry(16, 18), FAM.mat(floor, 0.88)); f.rotation.x = -PI / 2; f.position.set(0, 0, 7.2); f.receiveShadow = true; g.add(f); return g; };
      const table = (p, w, d, h, z, top, leg) => { box(p, w, 0.09, d, top, 0, h - 0.045, z, 0.035); for (const a of [-1, 1]) for (const b of [-1, 1]) box(p, 0.11, h - 0.09, 0.11, leg, a * (w / 2 - 0.12), (h - 0.09) / 2, z + b * (d / 2 - 0.12), 0.02); };
      const peg = (par, col, sz) => { const g = new T.Group(), sk = FAM.mat('#f6d3b4', 0.65); const b = FAM.mesh(new T.CylinderGeometry(0.15, 0.27, 0.6, 40), FAM.mat(col, 0.7)); b.position.y = 0.3; const h = FAM.ball(0.27, sk); h.position.y = 0.78; g.add(b, h); for (const k of [-1, 1]) { const e = FAM.ball(0.032, FAM.mat('#33302f', 0.4), 1, 1.2, 0.5); e.position.set(k * 0.09, 0.8, 0.25); g.add(e); } const cap = FAM.mesh(new T.SphereGeometry(0.285, 32, 16, 0, 2 * PI, 0, PI * 0.42), FAM.mat('#4a3428', 0.8)); cap.position.y = 0.79; cap.rotation.x = -0.25; g.add(cap); g.scale.setScalar(sz || 1); par.add(g); return g; };

      /* game room */
      const G = room(X.game, '#a8c8dc', '#c08d63', '#8db4cc');
      const shelf = (x, y, w) => box(G, w, 0.08, 0.32, '#a8744c', x, y, -1.5, 0.02); shelf(-2.35, 1.62, 1.1); shelf(2.35, 1.62, 1.1);
      [['#e8505b', 0.46, 0.13], ['#f2b632', 0.38, 0.12], ['#fff6ea', 0.44, 0.1], ['#4f9c97', 0.36, 0.14]].forEach(([c, h, w], i) => box(G, w, h, 0.24, c, -2.75 + i * 0.17, 1.66 + h / 2, -1.5, 0.02)); box(G, 0.36, 0.13, 0.26, '#e07a5f', 2.12, 1.725, -1.5, 0.03); box(G, 0.32, 0.12, 0.24, '#f2b632', 2.12, 1.85, -1.5, 0.03); ball(G, 0.17, '#e8505b', 2.55, 1.83, -1.5);
      const rug = cyl(G, 1.85, 1.85, 0.03, '#d9785f', 0, 0.016, 0.7); rug.receiveShadow = true;
      table(G, 2.6, 1.25, 0.42, 0.78, '#e9b77f', '#b67f4e');
      box(G, 0.7, 0.36, 0.62, '#5f8fb8', 1.0, 0.18, -0.2, 0.04);
      const bd = new T.Group(); bd.position.set(0, 0.83, 0.8); bd.scale.setScalar(1.25); bd.rotation.x = -50 * PI / 180; G.add(bd);
      box(bd, 1.08, 1.08, 0.07, '#3f7a76', 0, 0, 0, 0.03); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const q = cell(r, c); box(bd, 0.285, 0.285, 0.03, '#fff1d8', q[0], q[1], 0.035, 0.012); }
      /* stand under the board, reaching the table top */
      for (const k of [-1, 1]) { box(G, 0.09, 0.5, 0.09, '#2f625f', k * 0.36, 0.66, 0.42, 0.02); }
      box(G, 1.1, 0.07, 0.1, '#2f625f', 0, 0.455, 1.26, 0.02);
      const glow = (q, c) => { const o = new T.Mesh(new T.PlaneGeometry(0.27, 0.27), new T.MeshBasicMaterial({ color: FAM.col(c), transparent: true, opacity: 0.8, depthWrite: false })); o.position.set(q[0], q[1], 0.053); bd.add(o); return o; };
      const gw = glow(WIN, '#ffc933'), ga = glow(ALT, '#7fb9e6');
      const mkX = () => { const g = new T.Group(); for (const a of [-1, 1]) { const o = FAM.box(0.27, 0.075, 0.06, '#3a6ea8', 0.03); o.rotation.z = a * PI / 4; o.position.z = a > 0 ? 0 : 0.002; g.add(o); } bd.add(g); return g; }, mkO = () => { const o = FAM.mesh(new T.TorusGeometry(0.083, 0.034, 20, 48), FAM.mat('#e8505b', 0.6)); bd.add(o); return o; };
      const put = (o, q) => { o.position.set(q[0], q[1], q[2]); return o; };
      put(mkX(), cell(0, 1)); put(mkX(), cell(0, 2)); put(mkO(), cell(1, 0)); put(mkO(), cell(1, 1)); put(mkO(), cell(2, 1)); const xd = mkX(), ok = mkO();
      const bar = (y, c) => { const o = FAM.box(1.0, 0.045, 0.035, c, 0.017); o.scale.y = 0.75; o.position.set(0, y, 0.125); bd.add(o); return o; }; const barK = bar(0, '#ffcf3d'), barD = bar(C, '#ffcf3d');
      const spare = (mk, x, n) => { for (let i = 0; i < n; i++) { const o = mk(); G.add(o); o.rotation.set(-PI / 2, 0, 0.4 * i); o.position.set(x, 0.455 + i * 0.066, 1.08); } }; spare(mkX, -1.05, 2); spare(mkO, 1.05, 2);

      /* search game */
      const L = room(X.lab, '#e8c7a8', '#8a9a7f', '#d9b08c'); table(L, 3.7, 0.95, 0.62, 0.75, '#f3e2c8', '#c99c6c');
      const lids = [-1, 1].map((k) => { const g = new T.Group(); g.position.set(k * 0.45, 0.62, 0.86); L.add(g); cyl(g, 0.2, 0.27, 0.38, k < 0 ? '#4f9c97' : '#b06a9a', 0, 0.19, 0); ball(g, 0.065, '#fff6ea', 0, 0.41, 0); return g; });
      const toy = new T.Group(); toy.scale.setScalar(0.82); toy.position.set(-0.45, 0.62, 0.86); L.add(toy); ball(toy, 0.14, '#ffcf3d', 0, 0.14, 0); ball(toy, 0.09, '#ffcf3d', 0, 0.32, 0.02); ball(toy, 0.035, '#f08a3c', 0, 0.31, 0.11, 1.2, 0.6, 1); for (const k of [-1, 1]) ball(toy, 0.013, '#33302f', k * 0.035, 0.345, 0.098);

      /* two groups of children */
      const W = room(X.two, '#c9d9b5', '#a57f5e', '#aec795'); table(W, 4.2, 1.0, 0.5, 0.85, '#f0dcc0', '#c08d63');
      const TK = [-1, 1].map((k) => Array.from({ length: 4 }, (_, i) => { const ok1 = k < 0 || i % 2 === 0, g = new T.Group(); g.position.set(k * 1.05 + (i - 1.5) * 0.36, 0.5, 1.12); W.add(g); cyl(g, 0.15, 0.15, 0.05, '#fffaf2', 0, 0.025, 0); if (ok1) ball(g, 0.095, '#ffcf3d', 0, 0.13, 0); else for (const a of [-1, 1]) { const o = box(g, 0.2, 0.045, 0.045, '#8b90a8', 0, 0.075, 0, 0.02); o.rotation.y = a * PI / 4; } return g; }));
      const PG = [-1, 1].map((k) => ['#4f7fc0', '#e08a3c'].map((c, i) => { const g = peg(W, c, 0.42); g.position.set(k * 1.05 + (i ? 0.62 : -0.62), 0.5, 0.72); return g; }));

      /* throwing game */
      const H = room(X.toss, '#f0c3b0', '#7f9fb0', '#dfa994'); box(H, 0.95, 0.24, 0.6, '#a8744c', STK, 0.12, 0.3, 0.03);
      const BL = [['#e8505b', -0.27, 0], ['#f2b632', 0, 0], ['#4f9c97', 0.27, 0], ['#5f8fb8', -0.135, 1], ['#e07a5f', 0.135, 1], ['#fff1d8', 0, 2]].map(([c, x, r]) => { const o = box(H, 0.25, 0.25, 0.25, c, STK + x, 0.365 + r * 0.25, 0.3, 0.03); o.userData.p = o.position.clone(); return o; });
      const line = [NEAR, FAR].map((x, i) => { const o = box(H, 0.09, 0.02, 1.3, i ? '#e8505b' : '#ffcf3d', x - 0.42, 0.012, 0.35, 0.008); return o; });
      const bag = new T.Group(); H.add(bag); box(bag, 0.24, 0.1, 0.2, '#6a5fb0', 0, 0, 0, 0.05); box(bag, 0.05, 0.104, 0.204, '#ffcf3d', 0, 0, 0, 0.045);

      /* cast */
      const dad = FAM.make('dad'), kid = FAM.make('mama'), wa = FAM.make('mom', { patch: false, hair: '#3a2c2c', spec: { top: '#4f7fc0', trim: '#3c68a4', brow: '#3a2c2c' } }), wb = FAM.make('mom', { patch: false, hair: '#7a4a2a', spec: { top: '#e08a3c', trim: '#c5722a', brow: '#7a4a2a' } }), ka = FAM.make('mama', { hair: '#5b3a28', spec: { stripe: null, top: '#f2b632', trim: '#d99a1e', bottom: '#4f9c97', shoe: '#e07a5f', brow: '#5b3a28' } }), kb = FAM.make('mama', { hair: '#2b2629', spec: { stripe: null, top: '#8d7bb5', trim: '#75639d', bottom: '#5b6570', shoe: '#f2b632' } });
      const cast = [dad, kid, wa, wb, ka, kb]; for (const o of cast) { o.rotation.order = 'YXZ'; scene.add(o); }
      dad.userData.cast = cast; return { key, dad, kid, wa, wb, ka, kb, bd, xd, ok, gw, ga, barK, barD, lids, TK, PG, BL, bag, toy };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), { dad: D, kid: K } = s; let S = 0;
      for (const o of D.userData.cast) { o.visible = false; o.userData.setExpr('normal'); }
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); g.updateMatrixWorld(true); };
      const tgt = (g, v) => { const q = v.clone(); g.userData.up.worldToLocal(q); return q; };
      if (b === 'cover' || b === 's1' || b === 's2' || b === 's5' || b === 's8') {
        s.bd.updateMatrixWorld(true); const W = (q, dx, dw) => s.bd.localToWorld(V3(q[0] + (dx || 0), q[1] + 0.03, q[2] + (dw || 0)));
        /* dad's piece */
        let q = HOV.slice(), held = 1, kq = null, kh = 0, look = 0; const bob = 0.012 * Math.sin(t * 2.2);
        if (b === 'cover') q = [HOV[0], HOV[1] + 0.1 * Math.sin(t * 1.5), HOV[2] + bob];
        else if (b === 's1') { const k1 = ease(M1[1] - 0.3, M1[1] + 0.2, t) * (1 - ease(M1[3] - 0.25, M1[3] + 0.25, t)), k2 = ease(M1[3] - 0.1, M1[3] + 0.5, t); q = [HOV[0] + 0.1 * k1 + 0.06 * k2, HOV[1] + (WIN[1] - HOV[1]) * k1 + (ALT[1] - HOV[1]) * 0.8 * k2, HOV[2] + bob]; }
        else if (b === 's2') { q = go([HOV[0] + 0.06, HOV[1] + (ALT[1] - HOV[1]) * 0.8, HOV[2]], ALT, D2[0], D2[1], t); held = 1 - ease(D2[1] + 0.05, D2[1] + 0.5, t); }
        else if (b === 's5') { q = go(HOV, WIN, D5[0], D5[1], t); held = 1 - ease(D5[1] + 0.05, D5[1] + 0.5, t); }
        else { q = ALT; held = 0; }
        s.xd.position.set(q[0], q[1], q[2]);
        /* child's piece: held over his side, then on the board */
        const KH = [0.66, 0.1, 0.2]; if (b === 's2') { kq = go(KH, KW, K2[0], K2[1], t); kh = 1 - ease(K2[1] + 0.05, K2[1] + 0.35, t); } else if (b === 's8') { kq = KW; kh = 0; } else { kq = [KH[0], KH[1], KH[2] + 0.01 * Math.sin(t * 1.9)]; kh = 1; }
        s.ok.position.set(kq[0], kq[1], kq[2]);
        const kw = b === 's2' ? ease(K2[1] + 0.1, K2[1] + 0.5, t) : b === 's8' ? 1 : 0, dw = b === 's5' ? ease(M5[2] - 0.05, M5[2] + 0.35, t) : 0;
        s.barK.visible = kw > 0.01; s.barK.scale.x = Math.max(0.01, kw); s.barD.visible = dw > 0.01; s.barD.scale.x = Math.max(0.01, dw);
        const pu = 0.55 + 0.3 * Math.sin(t * 5); const g1 = b === 'cover' ? 1 : b === 's1' ? ease(M1[1] - 0.2, M1[1] + 0.1, t) * (1 - 0.55 * ease(M1[3], M1[3] + 0.3, t)) : b === 's5' ? ease(M5[0], M5[0] + 0.3, t) * (1 - ease(D5[1] - 0.1, D5[1] + 0.1, t)) : 0, g2 = b === 'cover' ? 1 : b === 's1' ? ease(M1[3] - 0.1, M1[3] + 0.2, t) : b === 's2' ? 1 - ease(D2[1] - 0.1, D2[1] + 0.1, t) : 0;
        s.gw.visible = g1 > 0.01; s.gw.material.opacity = pu * g1; s.ga.visible = g2 > 0.01; s.ga.material.opacity = pu * g2;
        /* bodies */
        const kidWin = b === 's2' && t > K2[1] + 0.45, talk8 = b === 's8' && t > M8[1] && t < M8[2] + 1.3, ask = b === 's8' ? ease(M8[1] - 0.4, M8[1] + 0.1, t) : 0, sad = b === 's5' ? ease(M5[4] - 0.1, M5[4] + 0.5, t) : 0;
        put(D, -1.08, 0, -0.16, 0.12); const hand = tgt(D, W(q, -0.02, 0.05)), rest = tgt(D, V3(-0.86, 0.5, 0.42)); hand.lerp(rest, 1 - held); const r2 = tgt(D, V3(-1.22, 0.5, 0.42));
        const dl = b === 'cover' ? 0.35 * Math.sin(t * 1.2 + 0.4) : b === 's1' ? 0.3 * ease(M1[3] - 0.1, M1[3] + 0.4, t) : b === 's2' ? 0.3 * ease(D2[1], D2[1] + 0.5, t) : b === 's8' ? 0.42 * ask : 0;
        D.userData.tick(t + 0.4, null, { reach: 2, head: [mix(0.24, 0.06, Math.min(1, dl * 3)), 0.18 + dl, 0.02], arm: { 1: [hand.x, hand.y, hand.z, 1, 0.1, -0.3], '-1': [-r2.x, r2.y, r2.z, 1, 0, -0.3] } });
        put(K, 1.0, 0.36 + (kidWin && t < K2[1] + 1.7 ? 0.07 * Math.abs(Math.sin((t - K2[1] - 0.45) * 5)) : 0), -0.09, -0.12); if (kidWin) K.userData.setExpr('happy');
        const kv = tgt(K, W(kq, 0.02, 0.05)), kr = tgt(K, V3(0.84, 0.5, 0.42)); kv.lerp(kr, 1 - kh); const k2 = tgt(K, V3(1.16, 0.5, 0.42));
        K.userData.tick(t, null, { reach: 2.2, talk: talk8 && t > M8[2] - 0.05, head: [mix(0.2, 0.04, ask) + 0.12 * sad, -0.12 - 0.42 * ask, 0], arm: kidWin ? null : { '-1': [-kv.x, kv.y, kv.z, 1, 0.1, -0.3], 1: [k2.x, k2.y, k2.z, 1, 0, -0.3] } });
      } else if (b === 's3') {
        S = X.lab; const pt = ease(M3[2] - 0.15, M3[2] + 0.35, t);
        const u0 = t < M3[2] ? 1 - U.clamp((t - M3[1] - 0.6) / 0.9) : U.clamp((t - M3[3] + 0.15) / 0.8), u1 = U.clamp((t - M3[4] + 0.15) / 0.8), grab = (a, b) => ease(a - 0.4, a - 0.05, t) * (1 - ease(b + 0.05, b + 0.4, t)), g0 = Math.max(grab(M3[1] + 0.6, M3[1] + 1.5), grab(M3[3] - 0.15, M3[3] + 0.65)), g1 = grab(M3[4] - 0.15, M3[4] + 0.65), lid = (o, k, u) => { o.position.set(k * (0.45 + 0.62 * ease(0.35, 0.75, u)), 0.62 + 0.42 * (ease(0, 0.38, u) - ease(0.7, 1, u)), 0.86); }; lid(s.lids[0], -1, u0); lid(s.lids[1], 1, u1); s.toy.rotation.y = 0.2 * Math.sin(t * 2);
        [[s.wa, -1.02, pt * (1 - ease(M3[3] - 0.5, M3[3], t)), g0], [s.wb, 1.02, pt * (1 - ease(M3[4] - 0.5, M3[4], t)), g1]].forEach(([g, x, p, u], i) => { const k = i ? -1 : 1; put(g, S + x, 0, -0.12, 0); const L0 = s.lids[i].position, h = tgt(g, V3(S + x + k * mix(0.24, 0.32, p), mix(0.7, 1.14, p), mix(0.5, 0.74, p)).lerp(V3(S + L0.x, L0.y + 0.5, L0.z - 0.03), u)), r = tgt(g, V3(S + x - k * 0.3, 0.74, 0.5)); const A = {}; A[k] = [k * h.x, h.y, h.z, 1, 0.1, -0.3]; A[-k] = [Math.abs(r.x), r.y, r.z, 1, 0, -0.3]; g.userData.tick(t + i * 1.7, null, { reach: 2, head: [0.1, 0, 0], arm: A }); });
      } else if (b === 's4') {
        S = X.two; const all = at('s4') + 0.2; s.TK.forEach((row, j) => row.forEach((g, i) => { const q = (j ? M4[1] - 0.2 : all) + i * 0.22, k = U.easeBack(U.clamp((t - q) / 0.35)); g.visible = k > 0.01; g.scale.setScalar(Math.max(0.01, k)); }));
        const c1 = ease(M4[0], M4[0] + 0.3, t), kk = ease(M4[2] - 0.05, M4[2] + 0.3, t); s.PG[0].forEach((g, i) => { g.position.y = 0.5; g.rotation.y = 0.12 * c1 * Math.sin(t * 3 + i * PI); }); s.PG[1][0].position.y = 0.5 + 0.13 * Math.abs(Math.sin((t - M4[2]) * 5)) * kk * (1 - ease(M4[2] + 0.9, M4[2] + 1.2, t)); s.PG[1][0].scale.setScalar(0.42 * (1 + 0.18 * kk)); s.PG[1][1].scale.setScalar(0.42 * (1 - 0.12 * kk));
        put(s.ka, S - 1.05, 0.12, -0.05, 0.05); s.ka.userData.tick(t, null, { head: [0.16, 0.4 * c1 * Math.sin((t - M4[0]) * 2.4), 0.07 * c1] });
        put(s.kb, S + 1.05, 0.12, -0.05, -0.05); s.kb.userData.tick(t, null, { head: [0.16, -0.32 * kk, 0] });
      } else {
        S = X.toss; const w7 = b === 's7', T0 = w7 ? T7 : T6, fl = w7 ? FL7 : FL, wk = w7 ? ease(M7[1] - 0.1, M7[1] + 1.15, t) : 0, walking = wk > 0.01 && wk < 0.99, kx = mix(NEAR, FAR, wk);
        /* he backs up to the far line, still facing the blocks */
        put(K, S + kx, walking ? 0.03 * Math.abs(Math.sin(t * 9)) : 0, 0.35, -0.95); const wind = ease(T0 - 0.45, T0 - 0.12, t), rel = ease(T0 - 0.12, T0 + 0.05, t), back = ease(T0 + 0.25, T0 + 0.8, t);
        const HA = [0.3, 0.22, 0.36], HB = [0.4, 0.13, 0.26], HC = [0.34, 0.42, 0.5], hp = HA.map((v, i) => mix(mix(mix(v, HB[i], wind), HC[i], rel), HA[i], back));
        if (t > T0 + fl + 0.1) K.userData.setExpr('happy');
        K.userData.tick(t, null, { reach: 1.9, legs: walking ? 'walk' : 'stand', head: [0.02, 0.05, 0], arm: t > T0 + fl + 0.1 ? null : { '-1': [hp[0], hp[1], hp[2], 1, -0.3, -0.3], 1: [0.4, 0.16, 0.12] } });
        K.updateMatrixWorld(true); const hv = V3(-HC[0], HC[1] + 0.115, HC[2] + 0.02); K.userData.up.localToWorld(hv); const u = U.clamp((t - T0) / fl), hx = w7 ? 0.16 : 0.3, hit = V3(S + STK + hx, w7 ? 0.87 : 0.64, 0.3);
        if (t < T0) { const v = V3(-hp[0], hp[1] + 0.115, hp[2] + 0.02); K.userData.up.localToWorld(v); s.bag.position.set(v.x - S, v.y, v.z); } else { s.bag.position.set(mix(hv.x, hit.x, u) - S, mix(hv.y, hit.y, u) + (w7 ? 0.55 : 0.25) * Math.sin(u * PI), mix(hv.z, hit.z, u)); if (u >= 1) { const f = U.clamp((t - T0 - fl) / 0.4); s.bag.position.set(STK + hx + 0.5 * f, mix(hit.y, 0.09, f * f), 0.3 + 0.5 * f); } }
        const f = Math.max(0, t - T0 - fl); s.BL.forEach((o, i) => { const p = o.userData.p; o.position.copy(p); o.rotation.set(0, 0, 0); const who = w7 ? [5] : [3, 4, 5]; if (f > 0 && who.includes(i)) { const n = i - 3, T1 = 0.55 + 0.05 * n, k = U.clamp(f / T1), tx = [STK - 0.72, STK + 0.72, STK - 0.1][n], tz = [0.55, 0.05, 1.0][n]; o.position.set(mix(p.x, tx, k), mix(p.y, 0.135, k * k) + 0.35 * Math.sin(k * PI), mix(p.z, tz, k)); o.rotation.set(n === 2 ? k * PI : 0, 0.5 * k, n === 2 ? 0 : (n ? -1 : 1) * k * PI); } });
      }
      s.key.position.set(S - 3.6, 6.2, 6); s.key.target.position.set(S, 0.6, 0); s.key.intensity = 0.93; VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#cfdce6', '#8a7f8f'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const bubble = (str, o, yy, t0, t1, dx, col) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.25); if (a <= 0) return; let [x, y] = Array.isArray(o) ? o : wp(o, yy); const tx0 = x; y -= 74; x += dx || 0; g.save(); g.globalAlpha = a; g.font = '600 50px Kanit,sans-serif'; const w = g.measureText(str).width + 64, h = 94; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
        g.shadowColor = 'rgba(70,20,10,.28)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col || '#3b2020'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const pill = (str, x, y, a, o) => { if (a <= 0) return; o = o || {}; g.save(); g.globalAlpha = U.clamp(a); g.font = '600 ' + (o.fs || 46) + 'px Kanit,sans-serif'; const w = g.measureText(str).width + 52, h = (o.fs || 46) * 1.75; x = U.clamp(x, 95 + w / 2, 955 - w / 2); g.shadowColor = 'rgba(40,20,10,.25)'; g.shadowBlur = 12; g.shadowOffsetY = 4; g.fillStyle = o.bg || '#fffaf2'; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = o.fg || '#3b2a20'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const fd = (t0, t1) => U.clamp((t - t0) / 0.25) * U.clamp((t1 - t) / 0.2);
      const mark = (x, y, t1, ok) => { const k = U.easeBack(U.clamp((t - t1) / 0.35)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = ok ? '#2f9e6e' : '#d5553f'; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 11; g.lineCap = g.lineJoin = 'round'; g.beginPath(); if (ok) { g.moveTo(-19, 1); g.lineTo(-5, 16); g.lineTo(20, -14); } else { g.moveTo(-14, -14); g.lineTo(14, 14); g.moveTo(14, -14); g.lineTo(-14, 14); } g.stroke(); g.restore(); };
      if (b === 's3') { const y = wq(X.lab, 0.3, 1.3)[1]; [[-1.02, 3], [1.02, 4]].forEach(([x, i]) => { const px = wq(X.lab + x, 0.3, 1.3)[0]; pill(i === 3 ? 'ใบ้ถูก' : 'ใบ้ผิด', px, y, fd(M3[i] - 0.05, end('s3')), { fs: 46, bg: i === 3 ? '#c9efd8' : '#f8d0c6' }); }); }
      if (b === 's4') { const y = wq(X.two, 0.18, 1.4)[1], x0 = wq(X.two - 1.05, 0.2, 1.4)[0], x1 = wq(X.two + 1.05, 0.2, 1.4)[0]; pill('เจอทุกครั้ง', x0, y, fd(at('s4') + 0.2, end('s4')), { fs: 44 }); pill('พลาดบ้าง', x1, y, fd(M4[1] - 0.1, end('s4')), { fs: 44 }); const h0 = wq(X.two - 0.38, 1.95, 0.2), h1 = wq(X.two + 0.38, 1.95, 0.2); const k = U.easeBack(U.clamp((t - M4[0] - 0.3) / 0.35)); if (k > 0) { g.save(); g.translate(h0[0], h0[1]); g.scale(k, k); g.fillStyle = '#8b90a8'; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 56px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 0, 4); g.restore(); } mark(h1[0], h1[1], M4[2], true); }
      if (b === 's6' || b === 's7') { const y = wq(X.toss, 0.0, 1.32)[1]; pill('ใกล้', wq(X.toss + NEAR - 0.42, 0, 1.2)[0], y, b === 's6' ? fd(M6[2], end('s6')) : fd(at('s7'), end('s7')), { fs: 42, bg: '#ffe08a' }); pill('ไกล', wq(X.toss + FAR - 0.42, 0, 1.2)[0], y, b === 's6' ? fd(M6[2], end('s6')) : fd(at('s7'), end('s7')), { fs: 42, bg: '#f8c4bc' }); }
      if (b === 's8') { bubble('เมื่อกี้พ่อยอมให้ใช่ไหม', S.kid.userData.head, 0.86, M8[2] - 0.05, M8[3] + 0.75, 0, '#d5404c'); const a = M8[3] + 0.9; pill('“ใช่ พ่อยอมให้”', 300, 545, fd(a, end('s8') + 1), { fs: 42 }); pill('“เปล่า ลูกเก่งเอง”', 730, 545, fd(a + 0.45, end('s8') + 1), { fs: 42 }); }
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.1, y: 310, instant: true, lines: [[62, ['เล่นเกมกับลูก', '#fff']], [92, ['แกล้งแพ้ หรือเล่นจริง?', '#ffe08a']]] },
      { t0: at('s1') + 0.1, t1: M1[1] - 0.1, y: 310, lines: [[60, ['เล่นโอเอ็กซ์กับลูก', '#fff']], [80, [(t) => (t > M1[0] - 0.1 ? 'ถึงตาพ่อ' : ' '), '#ffe08a']]] },
      { t0: M1[1], t1: M1[3] - 0.1, y: 310, lines: [[60, ['วางช่องนี้', '#fff']], [84, [(t) => (t > M1[2] - 0.1 ? 'ชนะทันที' : ' '), '#ffe08a']]] },
      { t0: M1[3], t1: end('s1') - 0.1, y: 310, lines: [[56, ['หรือจะ', '#fff']], [76, ['ทำเป็นมองไม่เห็น?', '#bfe0ff']]] },
      { t0: at('s2') + 0.1, t1: M2[3] - 0.1, y: 310, lines: [[56, ['ทางที่ 1', '#fff']], [92, [(t) => (t > M2[0] - 0.1 ? 'แกล้งแพ้' : ' '), '#ffe08a']]] },
      { t0: M2[3], t1: end('s2') - 0.1, y: 262, lines: [[54, ['นักจิตวิทยาคนหนึ่งเขียนไว้', '#fff']], [68, [(t) => (t > M2[4] - 0.1 ? 'ยอมให้เด็กเล็กชนะ' : ' '), '#ffe08a']], [62, [(t) => (t > M2[5] - 0.1 ? 'แต่ไม่ใช่ทุกครั้ง' : ' '), '#fff']], [34, ['Kenneth Barish, Weill Cornell 2012 · ความเห็นผู้เชี่ยวชาญ', '#fff']]] },
      { t0: at('s3') + 0.1, t1: M3[1] - 0.1, y: 310, lines: [[84, ['ทำไมไม่ทุกครั้ง?', '#ffe08a']]] },
      { t0: M3[1], t1: M3[2] - 0.1, y: 290, lines: [[56, ['ให้เด็ก 4-5 ขวบ', '#fff']], [76, ['หาของที่ซ่อนไว้', '#ffe08a']], [34, ['Palmquist และคณะ 2016', '#fff']]] },
      { t0: M3[2], t1: end('s3') - 0.1, y: 290, lines: [[64, ['ผู้ใหญ่ 2 คนคอยใบ้', '#ffe08a']], [56, [(t) => (t > M3[4] - 0.1 ? 'คนหนึ่งถูก อีกคนผิด' : t > M3[3] - 0.1 ? 'คนหนึ่งถูก' : ' '), '#fff']], [34, ['Palmquist และคณะ 2016', '#fff']]] },
      { t0: at('s4') + 0.1, t1: M4[1] - 0.1, y: 290, lines: [[56, ['กลุ่มที่หาเจอทุกครั้ง', '#fff']], [70, [(t) => (t > M4[0] - 0.1 ? 'แยกไม่ออกว่าใครช่วยจริง' : ' '), '#ffb199']], [34, ['Palmquist และคณะ 2016', '#fff']]] },
      { t0: M4[1], t1: end('s4') - 0.1, y: 290, lines: [[56, ['กลุ่มที่พลาดบ้าง', '#fff']], [92, [(t) => (t > M4[2] - 0.1 ? 'แยกออก' : ' '), '#8ff0b8']], [34, ['เป็นเกมหาของ ไม่ใช่การทดลองแกล้งแพ้ · Palmquist 2016', '#fff']]] },
      { t0: at('s5') + 0.1, t1: M5[3] - 0.1, y: 310, lines: [[56, ['ทางที่ 2', '#fff']], [92, [(t) => (t > M5[0] - 0.1 ? 'เล่นจริง' : ' '), '#ffe08a']]] },
      { t0: M5[3], t1: M5[4] - 0.1, y: 310, lines: [[60, ['ลูกได้เห็นว่า', '#fff']], [80, ['พ่อคิดยังไง', '#ffe08a']]] },
      { t0: M5[4], t1: end('s5') - 0.1, y: 310, lines: [[72, ['แต่ถ้าแพ้ทุกตา', '#ffe08a']], [58, [(t) => (t > M5[5] - 0.1 ? 'ก็อาจไม่อยากเล่นแล้ว' : ' '), '#fff']]] },
      { t0: at('s6') + 0.1, t1: M6[1] - 0.1, y: 310, lines: [[60, ['แล้วเด็กเองล่ะ', '#fff']], [84, [(t) => (t > M6[0] - 0.1 ? 'ชอบแบบไหน?' : ' '), '#ffe08a']]] },
      { t0: M6[1], t1: M6[3] - 0.1, y: 290, lines: [[58, ['ให้เด็ก 5-10 ขวบ', '#fff']], [72, [(t) => (t > M6[2] - 0.1 ? 'ออกแบบเกมโยนของเอง' : ' '), '#ffe08a']], [34, ['เด็กในสหรัฐฯ 124 คน · Chu และคณะ 2025', '#fff']]] },
      { t0: M6[3], t1: end('s6') - 0.1, y: 290, lines: [[60, ['“เล่นเอาชนะ”', '#fff']], [84, [(t) => (t > M6[4] - 0.1 ? 'เลือกแบบง่าย' : ' '), '#ffe08a']], [34, ['ภาพระยะโยนเป็นตัวอย่าง · Chu และคณะ 2025', '#fff']]] },
      { t0: at('s7') + 0.1, t1: end('s7') - 0.1, y: 270, lines: [[60, ['“เล่นเอาสนุก”', '#fff']], [84, [(t) => (t > M7[1] - 0.1 ? 'ราว 2 ใน 3' : ' '), '#ffe08a']], [58, [(t) => (t > M7[2] - 0.1 ? 'เลือกแบบที่ยากกว่า' : ' '), '#fff']], [34, ['67.5% ของเด็ก 80 คน เทียบกับตอนเล่นเอาชนะ · Chu 2025', '#fff']]] },
      { t0: at('s8') + 0.1, t1: M8[1] - 0.1, y: 310, lines: [[80, ['ลองคิดดู', '#ffe08a']], [58, [(t) => (t > M8[0] - 0.1 ? 'ถ้าจบตาแล้ว ลูกถามว่า' : ' '), '#fff']]] },
      { t0: M8[1], t1: M8[3] - 0.1, y: 310, lines: [[66, ['ถ้าลูกถามว่า...', '#fff']]] },
      { t0: M8[3], t1: end('s8'), y: 310, lines: [[88, ['เราจะตอบว่าอะไร?', '#ffe08a']]] },
    ],
    trans: ['s3', 's4', 's5', 's6', 's7', 's8'].map((id) => ({ t: at(id) - 0.3, dur: 0.6, type: 'iris', color: '#5f7f9a' })),
    audio: [[M1[2], 'softpop'], [D2[1], 'clack'], [K2[1], 'clack'], [K2[1] + 0.3, 'win3'], [M3[1] + 1.45, 'thunk'], [M3[3], 'softpop'], [M3[4], 'softpop'], [M4[2], 'softpop'], [D5[1], 'clack'], [M5[2] + 0.1, 'softpop'], [T6 + FL, 'thunk'], [T7 + FL7, 'thunk'], [M8[2], 'softpop']].concat([0, 1, 2, 3].map((i) => [at('s4') + 0.2 + i * 0.22, 'softpop']), [0, 1, 2, 3].map((i) => [M4[1] - 0.2 + i * 0.22, 'softpop'])),
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, DUR - 1.4, Object.assign({}, CK.MUSIC.CUTE, { bpm: 88, mv: 0.03, bv: 0.04, shk: 0.01 }))],
  });
})();
