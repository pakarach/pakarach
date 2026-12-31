/* พ่อแม่หัวจะปวด — "ขอโทษเพื่อนเดี๋ยวนี้!" กฎนี้เพื่อใคร? (ask, format กฎนี้เพื่อใคร, voice Laomedeia, kit-family; 1 Jan 2027)
   Sources: Smith, Noh, Rizzo & Harris 2017, "When and why parents prompt their children to apologize", Frontiers in Psychology (PMC5386507): online survey, 483 parents of 3-10 year olds recruited across the US.
       Table 4, intentional harm, parents who rated apologies important in all scenarios: understanding others 86%, taking responsibility 86%, "I look bad if my child doesn't give one" 15%.
       Table 1, accidental harm, likelihood of prompting 1-5: victim = another child 4.20, victim = the parent 3.04 (p < .001; same direction for all three kinds of transgression).
     Smith, Anderson & Straussberger 2018, "Say you're sorry", Merrill-Palmer Quarterly 64(2): 40 children aged 4-9, then 50 aged 4-9; 7-9 year olds saw a coerced apology as conveying less remorse; a prompted but willing one conveyed remorse like a spontaneous one.
     Drell & Jaswal 2016, "Making Amends", Social Development: 6-7 year olds, an adult knocks over the child's cup tower; apology = felt as bad as without one, shared more stickers; help rebuilding = felt better and shared more.
   The block tower at home, the two doll groups and the numbers of stickers are our own illustrations.
   Build: node build.js kho-thot-diao-ni.js kho-thot-diao-ni.html --kit clay,family --title "ขอโทษเพื่อนเดี๋ยวนี้! กฎนี้เพื่อใคร?" --data reel=docs/family/safe.json --data vo=vo-kho-thot-diao-ni.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 3.2], ['s1', 9], ['s2', 13], ['s3', 9], ['s4', 11.5], ['s5', 10.5], ['s6', 7], ['s7', 11.5], ['end', 1.6]];
  if (DATA.vo) { const add = { s1: 0.5, s3: 0.4, s6: 0.7, s7: 2.6 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.6 + (add[id] || 0); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const P = (id, f) => at(id) + B.dur(id) * f, TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const X = { play: 0, sur: 40, hit: 80, dolls: 120, lab: 160, cmp: 200 };
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's7';
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const m = (id, n) => Array.from({ length: n }, (_, i) => TM(id, i, (i + 1) / (n + 1)));
  const M1 = m('s1', 4), M2 = m('s2', 6), M3 = m('s3', 3), M4 = m('s4', 6), M5 = m('s5', 5), M6 = m('s6', 2), M7 = m('s7', 6);
  const CUT5 = M5[2] - 0.12;
  /* shots: [from, to, frame at start, frame at end] */
  const SHOTS = [
    [0, end('cover'), FW(0, 0.2, 5.0, 2.05, 0.18), FW(0, 0.2, 4.85, 2.02, 0.18)],
    [at('s1'), end('s1'), FW(0, 0.2, 5.0, 2.05, 0.18), FW(0, 0.2, 4.75, 1.98, 0.2)],
    [at('s2'), end('s2'), FW(X.sur + 0.02, 0.2, 5.65, 2.1, 0.1), FW(X.sur + 0.02, 0.2, 5.55, 2.08, 0.1)],
    [at('s3'), end('s3'), FW(X.hit, 0.2, 5.1, 2.02, 0.12), FW(X.hit, 0.2, 4.95, 2.0, 0.12)],
    [at('s4'), end('s4'), FW(X.dolls, 0.3, 4.9, 1.9, 0.18), FW(X.dolls, 0.3, 4.75, 1.87, 0.18)],
    [at('s5'), CUT5, FW(X.lab, 0.2, 5.0, 2.05, 0.16), FW(X.lab, 0.2, 4.85, 2.02, 0.16)],
    [CUT5, end('s5'), FW(X.cmp, 0.2, 4.7, 1.84, 0.14), FW(X.cmp, 0.2, 4.6, 1.82, 0.14)],
    [at('s6'), end('s6'), FW(X.lab, 0.2, 5.0, 2.05, 0.16), FW(X.lab, 0.2, 4.85, 2.02, 0.16)],
    [at('s7'), end('s7'), FW(0, 0.2, 4.9, 2.3, 0.18), FW(0, 0.2, 5.05, 2.36, 0.18)],
  ];
  const CAM = []; for (const q of SHOTS) CAM.push(Object.assign({ t: q[0] }, q[2]), Object.assign({ t: q[1] - 0.001 }, q[3]));
  let CAMR = null; const wp = (o, y) => { const v = V3(0, y || 0, 0); o.localToWorld(v); v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; }, wq = (x, y, z) => { const v = V3(x, y, z).project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; };

  const au = () => VE.audio;
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.05 }));
  VE.registerSfx('clack', (t) => { au().tone(t, 340, 0.07, { f2: 190, vol: 0.08 }); au().noise(t, 0.03, { type: 'highpass', f: 1800, vol: 0.035 }); });
  VE.registerSfx('cup', (t) => { au().tone(t, 720, 0.05, { f2: 480, vol: 0.05 }); au().noise(t, 0.03, { type: 'highpass', f: 2600, vol: 0.03 }); });
  VE.registerSfx('boing', (t) => au().tone(t, 260, 0.16, { f2: 420, vol: 0.05 }));

  /* block tower at home: [fallen x, z, quarter turns, yaw] ; it falls away from the hand */
  const TH = 0.5, BS = 0.22, FALL = [[-0.12, 0.44, 0, 0.12], [0.3, 0.74, 1, 0.01], [0.62, 0.34, 1, -0.14], [-0.36, 0.78, 1, 0.04], [0.24, 0.2, 2, 0.16]] /* searched: no two blocks cut into each other on the way down */, TF = M1[0] - 1.0;
  /* cup tower: c 0-2 base row, 3-4 second row, 5 top. Cups 2-5 leave the tower */
  const LT = 0.62, CH = 0.3, CX = 0.37, CZ = 0.3, HOME = [[-CX, 0], [0, 0], [CX, 0], [-CX / 2, 1], [CX / 2, 1], [0, 2]].map(([x, r]) => [x, LT + CH * (r + 0.5), CZ]);
  const DOWN = [HOME[0], HOME[1], [0.69, LT + CH / 2, 0.66], [-0.66, LT + 0.165, 0.77], [0.27, LT + 0.165, 0.8], [-0.2, LT + 0.165, 0.8]], TIP = [0, 0, 0, 1, -1, 1], YAW = [0, 0, 0, 0.5, -0.4, -0.7];
  const TK = M5[0] + 0.55, T6 = at('s6') + 0.25, STEP = 0.92, SEQ = [[2, 1], [3, -1], [4, 1], [5, -1]]; /* [cup, side of the mover]: +1 adult, -1 child */
  const HB = (t, T0) => { const d = t - T0; return d < 0 ? 0 : d; };
  const star = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, q = i % 2 ? r * 0.5 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); };

  VE.run({
    DUR, file: 'kho-thot-diao-ni', title: 'ขอโทษเพื่อนเดี๋ยวนี้! กฎนี้เพื่อใคร?', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'ชวนคิด', icon: 'heart', color: '#ff8fab', bg: ['#e4f1ea', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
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

      /* living room */
      const G = room(X.play, '#a9d3c0', '#b98a62', '#8fc2ac');
      const win = new T.Group(); win.position.set(-1.75, 2.45, -1.66); G.add(win); win.add(new T.Mesh(new T.PlaneGeometry(1.3, 1.1), new T.MeshBasicMaterial({ color: FAM.col('#cdeaf7') }))); for (const [w, h, x, y] of [[1.5, 0.12, 0, 0.58], [1.6, 0.14, 0, -0.58], [0.12, 1.2, -0.7, 0], [0.12, 1.2, 0.7, 0], [0.06, 1.1, 0, 0]]) box(win, w, h, 0.1, '#fff6ea', x, y, 0.05, 0.02);
      box(G, 1.5, 0.08, 0.34, '#a8744c', 1.85, 1.9, -1.5, 0.02); [['#e8505b', 0.42], ['#f2b632', 0.36], ['#5f8fb8', 0.46], ['#fff6ea', 0.38]].forEach(([c, h], i) => box(G, 0.14, h, 0.24, c, 1.35 + i * 0.17, 1.94 + h / 2, -1.5, 0.02)); ball(G, 0.17, '#e07a5f', 2.3, 2.11, -1.5);
      const rug = cyl(G, 1.95, 1.95, 0.03, '#5f8fb8', 0, 0.016, 0.6); rug.receiveShadow = true;
      const table2 = new T.Group(); G.add(table2); table(table2, 1.6, 1.0, TH, 0.5, '#e9b77f', '#b67f4e');
      const BL = ['#5f8fb8', '#e8505b', '#fff1d8', '#6a5fb0', '#f2b632'].map((c) => box(G, BS, BS, BS, c, 0, 0, 0, 0.03));

      /* survey bars */
      const Q = room(X.sur, '#f0c3a4', '#a0705a', '#e3ae8c'); box(Q, 3.2, 0.5, 0.9, '#fff3df', 0.69, 0.25, 0.1, 0.05);
      const bars = [['#4f9c97', 0.86], ['#5f8fb8', 0.86], ['#e8505b', 0.15]].map(([c, v], i) => { const o = FAM.box(0.56, 1, 0.5, c, 0.03); o.position.set(-0.36 + i * 1.05, 0.5, 0.1); Q.add(o); o.userData.v = v * 1.75; return o; });

      /* who got hit */
      const H = room(X.hit, '#bfc9e6', '#8a7f9c', '#a6b3d8'); box(H, 1.76, 0.5, 0.8, '#fff3df', 0, 0.25, 0.1, 0.05); box(H, 0.8, 0.3, 0.8, '#c98850', -1.55, 0.15, 0, 0.04);
      const cols = [['#4f9c97', 4.2], ['#e08a3c', 3.04]].map(([c, v], i) => { const o = FAM.box(0.4, 1, 0.44, c, 0.03); o.position.set(i ? 0.43 : -0.43, 0.5, 0.1); H.add(o); o.userData.v = v / 5 * 1.6; return o; });
      const toy = new T.Group(); H.add(toy); ball(toy, 0.16, '#ffcf3d', 0, 0, 0); const band = FAM.mesh(new T.TorusGeometry(0.152, 0.02, 12, 40), FAM.mat('#e8505b', 0.7)); toy.add(band);

      /* two doll groups in front of an older child */
      const L = room(X.dolls, '#f1cf8c', '#8a9a7f', '#e2b86d'); table(L, 4.3, 0.95, LT, 0.75, '#c98f5e', '#9c6a42'); box(L, 0.95, 0.28, 0.6, '#5f7f9a', 0, 0.14, -0.35, 0.04);
      const dolls = [-1, 1].map((k) => { const g = new T.Group(); g.position.set(k * 1.42, LT, 0.72); L.add(g); cyl(g, 0.72, 0.72, 0.03, k < 0 ? '#f8d0c6' : '#c9efd8', 0, 0.015, 0).scale.z = 0.62; const fr = peg(g, '#f2b632', 0.66), kd = peg(g, '#e8505b', 0.66), ad = peg(g, '#5f8fb8', 0.98); fr.position.set(-k * 0.46, 0.03, 0.08); kd.position.set(k * 0.06, 0.03, 0.12); ad.position.set(k * 0.46, 0.03, -0.14); return { fr, kd, ad, k }; });

      /* cup tower */
      const LB = room(X.lab, '#d3c3e0', '#7d8fb3', '#bda9cf'); table(LB, 1.75, 1.0, LT, 0.5, '#f0dcc0', '#c99c6c'); box(LB, 0.8, 0.26, 0.8, '#5f8fb8', -1.5, 0.13, 0.05, 0.04);
      const cups = HOME.map((_, i) => { const c = new T.Group(); LB.add(c); const mt = FAM.mat(['#e8505b', '#f2b632', '#4f9c97', '#f2b632', '#4f9c97', '#e8505b'][i], 0.55, { side: T.DoubleSide }); const o = FAM.mesh(new T.CylinderGeometry(0.125, 0.165, CH - 0.015, 40, 1, true), mt); c.add(o); const top = FAM.mesh(new T.CylinderGeometry(0.125, 0.125, 0.02, 40), mt); top.position.y = CH / 2 - 0.015; c.add(top); const rim = FAM.mesh(new T.TorusGeometry(0.163, 0.012, 10, 40), mt); rim.rotation.x = PI / 2; rim.position.y = -CH / 2 + 0.014; c.add(rim); return c; });

      /* with and without an apology */
      const CC = room(X.cmp, '#a9cfe0', '#a57f5e', '#8dbad0'); table(CC, 3.9, 0.95, 0.42, 0.75, '#e9b77f', '#b67f4e'); for (const k of [-1, 1]) box(CC, 0.8, 0.36, 0.6, '#4f9c97', k * 1.05, 0.18, -0.3, 0.04);
      const cards = [-1, 1].map((k) => { const g = new T.Group(); g.position.set(k * 1.05, 0.42, 0.98); g.scale.setScalar(0.86); g.rotation.x = -0.45; CC.add(g); box(g, 1.24, 0.42, 0.04, '#fffaf2', 0, 0.21, 0, 0.015); box(g, 1.24, 0.05, 0.16, '#d9cbb8', 0, 0.02, 0.05, 0.015); const st = Array.from({ length: k < 0 ? 4 : 2 }, (_, i) => { const p = new T.Mesh(new T.PlaneGeometry(0.29, 0.29), FAM.mat('#ffffff', 0.8, { transparent: true, alphaTest: 0.4, map: FAM.tex(128, 128, (c) => star(c, 64, 68, 60, ['#f2a51e', '#e8505b', '#4f9c97', '#6a5fb0'][i])) })); p.position.set(-0.435 + i * 0.29, 0.235, 0.026); g.add(p); return p; }); return st; });

      /* cast */
      const spec = (o, h) => ({ hair: h, spec: Object.assign({ stripe: null, brow: h }, o) });
      const mom = FAM.make('mom'), dad = FAM.make('dad'), kid = FAM.make('mama'), fr = FAM.make('mama', spec({ top: '#f2b632', trim: '#d99a1e', bottom: '#4f9c97', shoe: '#e07a5f' }, '#5b3a28'));
      const lab = () => FAM.make('mama', spec({ top: '#4f9c97', trim: '#3d817d', bottom: '#5b6570', shoe: '#f2b632' }, '#3a2a26')), ka = lab(), kb = lab(), ad = FAM.make('mom', { patch: false, hair: '#3a2c2c', spec: { top: '#4f7fc0', trim: '#3c68a4', brow: '#3a2c2c' } });
      const cast = [mom, dad, kid, fr, ka, kb, ad]; for (const o of cast) { o.rotation.order = 'YXZ'; scene.add(o); }
      return { key, cast, mom, dad, kid, fr, ka, kb, ad, BL, bars, cols, toy, dolls, cups, cards };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t); let S = 0;
      for (const o of s.cast) { o.visible = false; o.userData.setExpr('normal'); }
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); g.updateMatrixWorld(true); };
      const arm = (g, k, v, px) => { const q = v.clone(); g.userData.up.worldToLocal(q); return [k * q.x, q.y, q.z, px == null ? 1 : px, 0.1, -0.3]; };
      if (b === 'cover' || b === 's1' || b === 's7') {
        const fall = b === 's1' ? HB(t, TF) : 9;
        s.BL.forEach((o, i) => { const q = FALL[i], u = U.clamp((fall - 0.0231 * (4 - i)) / (0.462 + 0.0558 * i)), w = Math.sin(u * PI); o.position.set(q[0] * u + 0.0633 * i * w, mix(TH + BS * (i + 0.5), TH + BS / 2, u * u), mix(0.46, q[1], 1 - (1 - u) * (1 - u)) + (i % 2 ? 1 : -1) * 0.0884 * i * w); o.rotation.set(0, q[3] * u, -q[2] * PI / 2 * u, 'YXZ'); });
        const tell = b === 'cover' ? 1 : b === 's1' ? ease(M1[0] + 0.1, M1[0] + 0.6, t) : 1 - ease(M7[2] - 0.1, M7[2] + 0.5, t), sorry = b === 's1' ? ease(M1[1] + 0.5, M1[1] + 1.1, t) : b === 'cover' ? 1 : 1 - ease(M7[2], M7[2] + 0.5, t), dn = b === 's1' ? ease(M1[3] - 0.25, M1[3] + 0.25, t) : b === 'cover' ? 0.8 : 0.5 * (1 - ease(M7[4] - 0.2, M7[4] + 0.2, t));
        /* mom behind the table */
        const talk = b === 's1' && t > M1[1] && t < M1[1] + 1.05; put(s.mom, 0, 0, -0.55, 0); const beat = 0.03 * Math.sin(t * 5) * tell;
        s.mom.userData.tick(t, null, { reach: 1.7, talk, head: [0.1, mix(0, -0.42, tell), 0.03 * tell], arm: { 1: arm(s.mom, 1, V3(0.42, 0.74, -0.02).lerp(V3(0.56, 0.96 + beat, 0.2), tell)), '-1': arm(s.mom, -1, V3(-0.42, 0.74, -0.02)) } });
        /* the child: reaches across, knocks the tower, then turns to the friend */
        const sw = b === 's1' ? ease(TF - 0.55, TF - 0.02, t) * (1 - ease(TF + 0.1, TF + 0.6, t)) : 0;
        put(s.kid, -1.38, 0, 0.35, mix(0.35, 0.85, Math.max(sw, sorry)));
        s.kid.userData.tick(t + 0.7, null, { reach: 2.4, down: dn > 0.4, talk: b === 's1' && t > M1[2] + 0.5 && t < M1[2] + 0.95, head: [0.05 + 0.33 * dn, -0.1 - 0.5 * dn, 0], arm: sw > 0.01 ? { 1: arm(s.kid, 1, V3(-0.95, 0.72, 0.72).lerp(V3(-0.23, 0.98, 0.5), sw)) } : null });
        const shock = b === 's1' && fall > 0.1 && t < M1[0] + 0.7; if (shock) s.fr.userData.setExpr('pain'); put(s.fr, 1.38, 0, 0.35, b === 's7' ? -0.25 : -0.5);
        s.fr.userData.tick(t + 1.9, null, { open: shock, head: [b === 's7' ? 0.12 * (1 - ease(M7[3] - 0.2, M7[3] + 0.2, t)) : fall > 0.5 ? 0.18 : 0.08, b === 's1' && t < M1[1] ? -0.12 : -0.22, 0.03] });
      } else if (b === 's2') {
        S = X.sur; const q = [M2[2], M2[3], M2[4] + 0.6]; s.bars.forEach((o, i) => { const k = ease(q[i] - 0.1, q[i] + 0.7, t), h = Math.max(0.02, o.userData.v * k); o.visible = k > 0.005; o.scale.y = h; o.position.y = 0.5 + h / 2; });
        const pt = ease(M2[2] - 0.3, M2[2] + 0.2, t), lk = mix(0.3, 0.62, ease(M2[4], M2[4] + 0.5, t)); put(s.mom, S - 1.72, 0, 0.1, 0.12);
        s.mom.userData.tick(t, null, { reach: 1.6, head: [0.03, 0.1 + lk * pt, 0.03], arm: { 1: arm(s.mom, 1, V3(S - 1.39, 0.72, 0.5).lerp(V3(S - 1.12, 1.05, 0.55), pt)) } });
      } else if (b === 's3') {
        S = X.hit; const h = [M3[0] + 0.55, M3[2] + 0.75], yC = [1.72, 1.86], xC = [-1.55 - 0.86, 1.5 + 0.95];
        s.toy.visible = false; [0, 1].forEach((i) => { const d = t - h[i], k = i ? 1 : -1; if (d < -0.6 || d > 0.75) return; s.toy.visible = true; if (d < 0) { const u = 1 + d / 0.6; s.toy.position.set(mix(k * 4.2, xC[i], u), mix(2.0, yC[i], u) + 0.2 * Math.sin(u * PI), 0.25); } else { const u = d / 0.75; s.toy.position.set(xC[i] + k * 1.9 * u, yC[i] + 0.7 * u - 2.6 * u * u, 0.25 + 0.3 * u); } s.toy.rotation.z = -d * 7; });
        const rec = (T0) => (t < T0 ? 0 : Math.exp(-(t - T0) * 3.2) * Math.min(1, (t - T0) / 0.06));
        const r0 = rec(h[0]), r1 = rec(h[1]); if (t > h[0] && t < h[0] + 0.9) s.fr.userData.setExpr('pain'); if (t > h[1] && t < h[1] + 0.9) s.dad.userData.setExpr('pain');
        put(s.fr, S - 1.55, 0.3, 0, 0.12); s.fr.userData.tick(t, null, { head: [0.04, 0.12, -0.28 * r0] }); put(s.dad, S + 1.55, 0, 0, -0.12); s.dad.userData.tick(t + 1, null, { head: [0.04, -0.12, 0.25 * r1] });
        const q = [M3[1] + 0.3, M3[2] + 1.0]; s.cols.forEach((o, i) => { const k = ease(q[i], q[i] + 0.7, t), y = Math.max(0.02, o.userData.v * k); o.visible = k > 0.005; o.scale.y = y; o.position.y = 0.5 + y / 2; });
      } else if (b === 's4') {
        S = X.dolls; const L0 = ease(M4[1] - 0.3, M4[1] + 0.2, t) * (1 - ease(M4[3] - 0.3, M4[3] + 0.2, t)), R0 = ease(M4[3] - 0.1, M4[3] + 0.4, t);
        const doubt = ease(M4[2] - 0.1, M4[2] + 0.3, t) * (1 - ease(M4[3] - 0.3, M4[3], t)), nod = ease(M4[5] - 0.1, M4[5] + 0.2, t); put(s.kb, S, 0.28, -0.35, 0);
        s.kb.userData.tick(t, null, { head: [0.16 + 0.08 * nod * Math.sin((t - M4[5]) * 6), 0.5 * (R0 - L0), 0.14 * doubt], arm: { 1: arm(s.kb, 1, V3(S + 0.3, LT + 0.09, 0.38)), '-1': arm(s.kb, -1, V3(S - 0.3, LT + 0.09, 0.38)) } });
        s.dolls.forEach(({ fr, kd, ad, k }) => { const forced = k < 0, a = forced ? M4[1] : M4[3]; const on = ease(a - 0.1, a + 0.3, t); if (forced) { const push = on * (1 - ease(M4[2], M4[2] + 0.3, t)); ad.rotation.y = 0.5; ad.rotation.z = -0.1 * push * (0.6 + 0.4 * Math.sin(t * 8)); fr.rotation.y = -0.5; kd.rotation.y = -1.0 * ease(a, a + 0.5, t); } else { ad.rotation.y = -0.5; ad.rotation.z = 0; fr.rotation.y = 0.5; const w = ease(M4[4] - 0.2, M4[4] + 0.3, t); kd.rotation.y = -0.8 * w; kd.rotation.z = 0.24 * Math.sin(PI * U.clamp((t - M4[4] - 0.2) / 1.0)); } });
      } else if (b === 's5' && t >= CUT5) {
        S = X.cmp; const rest = (g, x) => ({ 1: arm(g, 1, V3(S + x + 0.42, 0.51, 0.42)), '-1': arm(g, -1, V3(S + x - 0.42, 0.51, 0.42)) }); const up = ease(M5[3] - 0.2, M5[3] + 0.3, t);
        [[s.ka, -1.05], [s.kb, 1.05]].forEach(([g, x], i) => { put(g, S + x, 0.36, -0.25, x < 0 ? 0.06 : -0.06); g.userData.tick(t + i * 1.3, null, { down: true, head: [0.3 - 0.08 * up, 0, i ? -0.05 : 0.05], arm: rest(g, x) }); });
        s.cards.forEach((st) => st.forEach((p, i) => { const k = U.easeBack(U.clamp((t - M5[3] - 0.25 - i * 0.2) / 0.3)); p.visible = k > 0.01; p.scale.setScalar(Math.max(0.01, k)); }));
      } else {
        S = X.lab; const six = b === 's6'; let hA = null, hK = null, wA = 0, wK = 0;
        s.cups.forEach((c, i) => { let p = HOME[i], tip = 0, yaw = 0;
          if (!six) { if (i === 2) { /* she slides it out and sets it down */ const u = ease(TK - 0.1, TK + 0.35, t), v = ease(TK + 0.5, TK + 1.0, t); p = [mix(mix(HOME[2][0], 0.69, u), DOWN[2][0], v), HOME[2][1] + 0.05 * Math.sin(v * PI), mix(HOME[2][2], DOWN[2][2], v)]; wA = ease(TK - 0.55, TK - 0.15, t) * (1 - ease(TK + 1.05, TK + 1.5, t)); }
            else if (i > 2) { const u = U.clamp((t - TK - 0.12 - (5 - i) * 0.03) / 0.5), e = u * u * u; p = [mix(HOME[i][0], DOWN[i][0], u), mix(HOME[i][1], DOWN[i][1], e), mix(HOME[i][2], DOWN[i][2], 1 - (1 - u) * (1 - u)) + 0.16 * Math.sin(u * PI)]; tip = TIP[i] * u; yaw = YAW[i] * u; } }
          else { const n = SEQ.findIndex((q) => q[0] === i); if (n >= 0) { const a = T6 + n * STEP, u = ease(a + 0.25, a + 0.8, t); p = DOWN[i].map((v, j) => mix(v, HOME[i][j], j === 1 ? Math.min(1, u * 1.45) : u)); p[1] += 0.1 * Math.sin(u * PI); p[2] += 0.22 * Math.sin(u * PI); tip = TIP[i] * (1 - ease(a + 0.25, a + 0.55, t)); yaw = YAW[i] * (1 - u); } }
          c.position.set(p[0], p[1], p[2]); c.rotation.set(0, yaw, tip * PI / 2, 'YXZ'); });
        if (six) SEQ.forEach(([i, k], n) => { const a = T6 + n * STEP, w = ease(a - 0.15, a + 0.22, t) * (1 - ease(a + 0.85, a + 1.15, t)); if (w > (k > 0 ? wA : wK)) { if (k > 0) { wA = w; hA = s.cups[i].position; } else { wK = w; hK = s.cups[i].position; } } }); else hA = s.cups[2].position;
        const oops = !six && t > TK + 0.15, shock = oops && t < TK + 1.2, sorry = !six ? ease(M5[1] - 0.2, M5[1] + 0.2, t) : 0, glad = six ? ease(M6[0] - 0.1, M6[0] + 0.3, t) : 0;
        put(s.ad, S + 1.55, 0, 0.1, -0.5); const ra = V3(S + 1.02, LT + 0.12, 0.62), ta = hA ? V3(S + hA.x + 0.2, hA.y + 0.02, hA.z + 0.04) : ra; if (six && glad > 0.5) s.ad.userData.setExpr('happy');
        s.ad.userData.tick(t, null, { reach: 2.1, talk: !six && t > M5[1] && t < M5[1] + 0.8, head: [0.12 + 0.16 * sorry, -0.3, 0.02], arm: { '-1': arm(s.ad, -1, ra.clone().lerp(ta, wA)), 1: arm(s.ad, 1, V3(S + 1.98, 0.62, 0.42)) } });
        put(s.ka, S - 1.5, 0.26, 0.1, 0.55); const rk = V3(S - 0.98, LT + 0.12, 0.6), tk = hK ? V3(S + hK.x - 0.2, hK.y + 0.02, hK.z + 0.04) : rk; if (shock) s.ka.userData.setExpr('pain'); if (glad > 0.3) s.ka.userData.setExpr('happy');
        s.ka.userData.tick(t + 0.6, null, { reach: 2.6, open: shock && t < TK + 0.8, down: !six && t > TK + 1.3, head: [six ? 0.08 : 0.08 + 0.22 * ease(TK + 1.1, TK + 1.6, t), 0.25, 0], arm: { 1: arm(s.ka, 1, rk.clone().lerp(tk, wK)), '-1': arm(s.ka, -1, V3(S - 1.9, 0.62, 0.3)) } });
      }
      s.key.position.set(S - 3.6, 6.2, 6); s.key.target.position.set(S, 0.6, 0); s.key.intensity = 0.93; VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#d5e6de', '#8a7f8f'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const bubble = (str, o, yy, t0, t1, dx, col) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.25); if (a <= 0) return; let [x, y] = Array.isArray(o) ? o : wp(o, yy); const tx0 = x; y -= 74; x += dx || 0; g.save(); g.globalAlpha = a; g.font = '600 50px Kanit,sans-serif'; const w = g.measureText(str).width + 64, h = 94; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
        g.shadowColor = 'rgba(70,20,10,.28)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col || '#3b2020'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const pill = (str, x, y, a, o) => { if (a <= 0) return; o = o || {}; g.save(); g.globalAlpha = U.clamp(a); g.font = '600 ' + (o.fs || 46) + 'px Kanit,sans-serif'; const w = g.measureText(str).width + 52, h = (o.fs || 46) * 1.75; x = U.clamp(x, 95 + w / 2, 955 - w / 2); g.shadowColor = 'rgba(40,20,10,.25)'; g.shadowBlur = 12; g.shadowOffsetY = 4; g.fillStyle = o.bg || '#fffaf2'; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = o.fg || '#3b2a20'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const fd = (t0, t1) => U.clamp((t - t0) / 0.25) * U.clamp((t1 - t) / 0.2);
      const mark = (x, y, t1, ok) => { const k = U.easeBack(U.clamp((t - t1) / 0.35)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = ok ? '#2f9e6e' : '#d5553f'; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 11; g.lineCap = g.lineJoin = 'round'; g.beginPath(); if (ok) { g.moveTo(-19, 1); g.lineTo(-5, 16); g.lineTo(20, -14); } else { g.moveTo(-14, -14); g.lineTo(14, 14); g.moveTo(14, -14); g.lineTo(-14, 14); } g.stroke(); g.restore(); };
      const num = (str, p, a) => { if (a <= 0) return; g.save(); g.globalAlpha = U.clamp(a); g.font = '700 62px Kanit,sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = 'rgba(59,42,32,.85)'; g.fillStyle = '#fff'; g.strokeText(str, p[0], p[1]); g.fillText(str, p[0], p[1]); g.restore(); };
      const circ = (str, x, y, t1, col) => { const k = U.easeBack(U.clamp((t - t1) / 0.35)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = col; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 56px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, 0, 4); g.restore(); };
      if (b === 's1') bubble('ขอโทษ...', S.kid.userData.head, 0.86, M1[2] + 0.35, end('s1') - 0.1, 0);
      if (b === 's2') { const q = [M2[2], M2[3], M2[4] + 0.6], v = [86, 86, 15], lb = ['เข้าใจคนอื่น', 'รับผิดชอบ', 'กลัวเราดูไม่ดี'], tl = [M2[2], M2[3], M2[4]]; S.bars.forEach((o, i) => { const k = ease(q[i] - 0.1, q[i] + 0.7, t), x = X.sur - 0.4 + i * 1.02; pill(lb[i], wq(x, 0.25, 0.56)[0], wq(x, 0.25, 0.56)[1], fd(tl[i] - 0.1, end('s2')), { fs: 29 }); const p = wq(x, 0.5 + o.userData.v * k, 0.35); num(Math.round(v[i] * k) + '%', [p[0], p[1] - 22], k * 3); }); }
      if (b === 's3') { const q = [M3[1] + 0.3, M3[2] + 1.0], v = [4.2, 3.0]; S.cols.forEach((o, i) => { const k = ease(q[i], q[i] + 0.7, t), p = wq(X.hit + (i ? 0.43 : -0.43), 0.5 + o.userData.v * k, 0.32); num((v[i] * k).toFixed(1), [p[0], p[1] - 20], k * 3); }); const y = wq(X.hit, 0.25, 0.55)[1]; pill('เพื่อนโดน', wq(X.hit - 0.43, 0.3, 0.5)[0], y, fd(M3[0] - 0.05, end('s3')), { fs: 32, bg: '#bfe6e2' }); pill('พ่อแม่โดน', wq(X.hit + 0.43, 0.3, 0.5)[0], y, fd(M3[2] + 0.25, end('s3')), { fs: 32, bg: '#ffd9b3' }); }
      if (b === 's4') { const y = wq(X.dolls, 0.42, 1.25)[1]; pill('ถูกบังคับ', wq(X.dolls - 1.42, 0.4, 1.2)[0], y, fd(M4[1] - 0.05, end('s4')), { fs: 42, bg: '#f8d0c6' }); pill('เตือน + เต็มใจ', wq(X.dolls + 1.36, 0.4, 1.2)[0], y, fd(M4[3] - 0.05, end('s4')), { fs: 42, bg: '#c9efd8' }); const l = wq(X.dolls - 1.2, 1.62, 0.8), r = wq(X.dolls + 1.2, 1.62, 0.8); circ('?', l[0], l[1], M4[2], '#8b90a8'); mark(r[0], r[1], M4[5], true); }
      if (b === 's5' && t < CUT5) bubble('ขอโทษนะ', wq(X.lab + 0.78, 1.72, 0.3), 0, M5[1], CUT5, -150);
      if (b === 's5' && t >= CUT5) { const y = wq(X.cmp, 0.2, 1.25)[1]; pill('ได้ยินคำขอโทษ', wq(X.cmp - 1.05, 0.4, 1.2)[0], y, fd(CUT5, end('s5')), { fs: 40, bg: '#c9efd8' }); pill('ไม่ได้ยิน', wq(X.cmp + 1.05, 0.4, 1.2)[0], y, fd(CUT5, end('s5')), { fs: 40 }); const e = wq(X.cmp, 1.65, 0); if (t < M5[3] - 0.1) circ('=', e[0], e[1], M5[2] + 0.45, '#8b90a8'); }
      if (b === 's6') { const a = wp(S.ka.userData.head, 0.75), z = wp(S.ad.userData.head, 0.55); for (let i = 0; i < 4; i++) { const u = U.clamp((t - M6[1] + 0.1 - i * 0.22) / 0.75); if (u <= 0 || u >= 1) continue; const e = u * u * (3 - 2 * u), x = mix(a[0] + 150, z[0] - 190, e), y = mix(a[1] + 120, z[1] + 120, e) - 90 * Math.sin(u * PI); g.save(); g.globalAlpha = Math.min(1, u * 6, (1 - u) * 6); g.translate(x, y); g.rotate(u * 1.6); star(g, 0, 0, 42, '#fffaf2'); star(g, 0, 0, 33, ['#f2a51e', '#e8505b', '#4f9c97', '#6a5fb0'][i]); g.restore(); } }
      if (b === 's7') [[S.fr, 'เพื่อน', 3, '#ffe08a', 0.98], [S.kid, 'ลูก', 4, '#ffc9c4', 0.98], [S.mom, 'เรา', 5, '#c9e6f8', 1.2]].forEach(([o, str, i, bg, h]) => { const p = wp(o.userData.head, h), k = U.easeBack(U.clamp((t - M7[i]) / 0.3)); pill(str + '?', p[0], p[1] - 34 + 14 * (1 - k), U.clamp((t - M7[i]) / 0.15), { fs: 50, bg }); });
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.1, y: 310, instant: true, lines: [[74, ['“ขอโทษเพื่อนเดี๋ยวนี้!”', '#fff']], [96, ['กฎนี้เพื่อใคร?', '#ffe08a']]] },
      { t0: at('s1') + 0.1, t1: M1[0] - 0.1, y: 310, lines: [[60, ['ลูกชนหอคอยของเพื่อน', '#fff']], [92, [(t) => (t > TF ? 'ล้ม!' : ' '), '#ffe08a']]] },
      { t0: M1[0], t1: M1[2] - 0.1, y: 310, lines: [[58, ['เราบอกทันทีว่า', '#fff']], [78, [(t) => (t > M1[1] - 0.1 ? '“ขอโทษเพื่อนเดี๋ยวนี้”' : ' '), '#ffe08a']]] },
      { t0: M1[2], t1: end('s1') - 0.1, y: 310, lines: [[60, ['ลูกก็พูดขอโทษ', '#fff']], [82, [(t) => (t > M1[3] - 0.1 ? 'แต่ตามองพื้น' : ' '), '#ffe08a']]] },
      { t0: at('s2') + 0.1, t1: M2[0] - 0.05, y: 310, lines: [[84, ['กฎนี้มีเหตุผลดี', '#ffe08a']]] },
      { t0: M2[0], t1: M2[4] - 0.1, y: 270, lines: [[56, ['พ่อแม่เลือกเหตุผลนี้มากที่สุด', '#fff']], [68, [(t) => (t > M2[3] - 0.1 ? 'เข้าใจคนอื่น + รับผิดชอบ' : t > M2[2] - 0.1 ? 'อยากให้ลูกเข้าใจคนอื่น' : ' '), '#ffe08a']], [34, ['สำรวจพ่อแม่ 483 คน ในสหรัฐฯ · Smith และคณะ 2017', '#fff']]] },
      { t0: M2[4], t1: end('s2') - 0.1, y: 270, lines: [[60, ['“กลัวตัวเองดูไม่ดี”', '#fff']], [80, [(t) => (t > M2[5] - 0.1 ? 'มีแค่ส่วนน้อย' : ' '), '#ffe08a']], [34, ['เฉพาะคนที่มองว่าคำขอโทษสำคัญ · Smith และคณะ 2017', '#fff']]] },
      { t0: at('s3') + 0.1, t1: M3[0] - 0.05, y: 310, lines: [[72, ['งานเดียวกัน', '#fff']], [72, ['เจออีกเรื่อง', '#ffe08a']]] },
      { t0: M3[0], t1: M3[2] - 0.1, y: 270, lines: [[60, ['ถ้าคนที่โดนคือเพื่อน', '#fff']], [72, [(t) => (t > M3[1] - 0.1 ? 'มักบอกให้ลูกขอโทษ' : ' '), '#ffe08a']], [34, ['ทำโดยไม่ตั้งใจ · คะแนนแนวโน้ม 1-5 · Smith 2017', '#fff']]] },
      { t0: M3[2], t1: end('s3') - 0.1, y: 270, lines: [[60, ['มากกว่าตอนที่', '#fff']], [80, ['คนโดนคือเราเอง', '#ffe08a']], [34, ['ทำโดยไม่ตั้งใจ · คะแนนแนวโน้ม 1-5 · Smith 2017', '#fff']]] },
      { t0: at('s4') + 0.1, t1: M4[0] - 0.05, y: 310, lines: [[84, ['แล้วเด็กมองยังไง?', '#ffe08a']]] },
      { t0: M4[0], t1: M4[3] - 0.1, y: 270, lines: [[56, [(t) => (t > M4[1] - 0.1 ? 'คำขอโทษที่ถูกบังคับ' : 'เด็ก 7-9 ขวบมองว่า'), '#fff']], [74, [(t) => (t > M4[2] - 0.1 ? 'ดูไม่ค่อยเสียใจจริง' : ' '), '#ffe08a']], [34, ['มุมของเด็ก 7-9 ขวบ · Smith และคณะ 2018', '#fff']]] },
      { t0: M4[3], t1: end('s4') - 0.1, y: 270, lines: [[56, [(t) => (t > M4[4] - 0.1 ? 'แค่เตือน แล้วเต็มใจพูด' : 'แต่ถ้าแค่เตือน'), '#fff']], [78, [(t) => (t > M4[5] - 0.1 ? 'ดูเสียใจจริง' : ' '), '#8ff0b8']], [34, ['งานเล็ก เด็ก 4-9 ขวบ รวม 90 คน · Smith และคณะ 2018', '#fff']]] },
      { t0: at('s5') + 0.1, t1: M5[1] - 0.1, y: 270, lines: [[58, [(t) => (t > M5[0] - 0.1 ? 'ผู้ใหญ่ทำหอคอยแก้ว' : 'อีกงานหนึ่ง'), '#fff']], [80, [(t) => (t > TK ? 'ของเด็กล้ม' : ' '), '#ffe08a']], [34, ['เด็ก 6-7 ขวบ · Drell และ Jaswal 2016', '#fff']]] },
      { t0: M5[1], t1: M5[3] - 0.1, y: 270, lines: [[56, ['เด็กที่ได้ยินคำขอโทษ', '#fff']], [70, [(t) => (t > M5[2] - 0.1 ? 'ยังรู้สึกแย่พอ ๆ กัน' : ' '), '#ffb199']], [34, ['เทียบกับเด็กที่ไม่ได้ยิน · Drell และ Jaswal 2016', '#fff']]] },
      { t0: M5[3], t1: end('s5') - 0.1, y: 270, lines: [[58, ['แต่แบ่งสติกเกอร์', '#fff']], [80, [(t) => (t > M5[4] - 0.1 ? 'ให้คนทำมากกว่า' : ' '), '#ffe08a']], [34, ['จำนวนดาวเป็นภาพตัวอย่าง · Drell และ Jaswal 2016', '#fff']]] },
      { t0: at('s6') + 0.1, t1: M6[0] - 0.1, y: 270, lines: [[60, ['ถ้าคนทำล้ม', '#fff']], [84, ['มาช่วยต่อคืน', '#ffe08a']], [34, ['Drell และ Jaswal 2016', '#fff']]] },
      { t0: M6[0], t1: end('s6') - 0.1, y: 270, lines: [[84, ['เด็กรู้สึกดีขึ้น', '#8ff0b8']], [58, [(t) => (t > M6[1] - 0.1 ? 'และแบ่งให้มากกว่าด้วย' : ' '), '#fff']], [34, ['เทียบกับเด็กที่ไม่ได้รับอะไรเลย · Drell และ Jaswal 2016', '#fff']]] },
      { t0: at('s7') + 0.1, t1: M7[2] - 0.1, y: 270, lines: [[60, [(t) => (t > M7[0] - 0.1 ? 'ตอนที่เราบอกว่า' : 'ลองคิดดู'), '#fff']], [80, [(t) => (t > M7[1] - 0.1 ? '“ขอโทษเดี๋ยวนี้”' : ' '), '#ffe08a']]] },
      { t0: M7[2], t1: end('s7'), y: 270, lines: [[62, ['เราอยากให้ใคร', '#fff']], [92, ['รู้สึกดีขึ้น?', '#ffe08a']]] },
    ],
    trans: ['s2', 's3', 's4', 's5', 's6', 's7'].map((id) => ({ t: at(id) - 0.3, dur: 0.6, type: 'iris', color: '#5f8f86' })),
    audio: [[TF, 'clack'], [TF + 0.3, 'clack'], [TF + 0.5, 'clack'], [M1[2] + 0.35, 'softpop'], [M2[2], 'softpop'], [M2[3], 'softpop'], [M2[4] + 0.6, 'softpop'], [M3[0] + 0.55, 'boing'], [M3[2] + 0.75, 'boing'], [M4[2], 'softpop'], [M4[5], 'softpop'], [TK + 0.45, 'cup'], [TK + 0.55, 'cup'], [TK + 0.62, 'cup'], [M5[1], 'softpop'], [M6[1], 'softpop'], [M7[3], 'softpop'], [M7[4], 'softpop'], [M7[5], 'softpop']].concat([0, 1, 2, 3].map((i) => [M5[3] + 0.25 + i * 0.2, 'softpop']), [0, 1, 2, 3].map((n) => [T6 + n * STEP + 0.8, 'cup'])),
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, DUR - 1.4, Object.assign({}, CK.MUSIC.CUTE, { bpm: 84, mv: 0.03, bv: 0.04, shk: 0.01 }))],
  });
})();
