/* พ่อแม่หัวจะปวด — ลูกข้ามถนนเองได้ ตอนกี่ขวบ? (info, format ตามวัย, voice Laomedeia, kit-family; 1 Jan 2027)
   Sources: O'Neal, Jiang, Franzen, Rahimian, Yon, Kearney & Plumert, J. Exp. Psychol. HPP 2017 (doi 10.1037/xhp0000378), as reported by Univ. of Iowa / EurekAlert 625184 (20 Apr 2017): simulated road, 1 lane, 25 mph (~40 km/h), 20 crossings each; struck 8% at 6 y, 6% at 8, 5% at 10, 2% at 12, none at 14+; 12-year-olds chose bigger gaps; parents: teach children to pick gaps larger than adults would.
     Ampofo-Boateng & Thomson 1991, Br. J. Psychology: 5- and 7-year-olds judged a crossing site only by whether cars were visible; hidden places (obstacles, blind summits) not seen as a threat.
     Wann, Poulter & Purcell 2011, Psychological Science: outside central vision, 6-9-year-olds could not reliably detect the approach of cars above 30 mph (~48 km/h).
     Transport for NSW (2025 leaflet): hold hands until at least 8, supervise closely until at least 10. AAP HealthyChildren (2 Mar 2026): most children are not ready to cross alone until about 10 or older; familiar route, light traffic, low speed.
   Thailand drives on the left: a child stepping off the kerb meets cars from the RIGHT first (screen left here, the child faces us).
   Build: node build.js kham-thanon.js kham-thanon.html --kit clay,family --title "ลูกข้ามถนนเองได้ ตอนกี่ขวบ?" --data reel=docs/family/safe.json --data vo=vo-kham-thanon.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 3.2], ['s1', 10], ['s2', 12], ['s3', 11], ['s4', 9], ['s5', 8], ['s6', 15], ['s7', 14], ['s8', 10], ['end', 1.6]];
  if (DATA.vo) { const add = { s2: 0.9, s3: 1.0, s4: 1.3, s5: 1.0, s6: 0.9, s7: 1.3, s8: 1.8 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.6 + (add[id] || 0); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const P = (id, f) => at(id) + B.dur(id) * f, TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const X = { cov: 0, sim: 40, bar: 80, hid: 120, eye: 160, gap: 200, age: 240, step: 280, home: 320 }, KERB = 0.14, STOP = [-5, 0, 5];
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's8';
  const m = (id, n) => Array.from({ length: n }, (_, i) => TM(id, i, (i + 1) / (n + 1)));
  const M1 = m('s1', 1), M2 = m('s2', 5), M3 = m('s3', 3), M4 = m('s4', 4), M5 = m('s5', 3), M6 = m('s6', 4), M7 = m('s7', 5), M8 = m('s8', 4);
  /* frame: width in units, `top` lands at y ~ 800 of 1920 */
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const A = X.age, H = X.hid;
  const CAM = [], cam = (t, f) => CAM.push(Object.assign({ t }, f)), two = (id, a, b) => { cam(at(id), a); cam(end(id) - 0.001, b); };
  two('cover', FW(0.05, -0.4, 4.9, 2.72, 0.12), FW(0.05, -0.4, 4.75, 2.7, 0.12));
  two('s1', FW(X.sim, 0, 5.4, 2.62, 0.08), FW(X.sim, 0, 5.25, 2.6, 0.08));
  two('s2', FW(X.bar, 0, 5.5, 2.3, 0.07), FW(X.bar, 0, 5.4, 2.28, 0.07));
  cam(at('s3'), FW(H + 0.1, 0, 4.4, 2.3, 0.2)); cam(M3[2] - 0.5, FW(H + 0.05, 0, 4.3, 2.28, 0.2)); cam(M3[2] + 0.7, FW(H - 1.3, 0, 6.3, 2.5, 0.27)); cam(end('s3') - 0.001, FW(H - 1.3, 0, 6.2, 2.48, 0.27));
  two('s4', FW(X.eye - 0.6, 0, 5.3, 2.35, 0.14), FW(X.eye - 0.6, 0, 5.15, 2.33, 0.14));
  two('s5', FW(X.gap, 0, 6.0, 2.75, 0.24), FW(X.gap, 0, 5.9, 2.73, 0.24));
  const AG = (i, w) => FW(A + STOP[i] + [0.1, 0, 0.05][i], -0.3, w, [2.72, 2.8, 2.8][i], 0.13);
  cam(at('s6'), AG(0, 4.7)); cam(M6[1] - 0.75, AG(0, 4.6)); cam(M6[1] + 0.05, AG(1, 4.9)); cam(M6[2] - 0.75, AG(1, 4.8)); cam(M6[2] + 0.05, AG(2, 5.0)); cam(end('s6') - 0.001, AG(2, 4.9));
  two('s7', FW(X.step + 0.05, 0, 5.2, 2.55, 0.2), FW(X.step + 0.05, 0, 5.1, 2.53, 0.2));
  two('s8', FW(X.home, 0, 7.4, 2.9, 0.2), FW(X.home, 0, 7.25, 2.88, 0.2));
  let CAMR = null; const pj = (v) => { v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; }, wp = (o, y) => pj(o.localToWorld(V3(0, y || 0, 0))), wq = (x, y, z) => pj(V3(x, y, z));
  /* s2: hits per 100 simulated crossings */
  const AGES = [6, 8, 10, 12, 14], HIT = [8, 6, 5, 2, 0], BX = (i) => (i - 2) * 0.98, SHELF = 1.18, BH = 0.105;
  /* s5: cars pass left to right in the child's lane; the pair (0,1) leaves a narrow gap, 1 -> 2 a wide one */
  const V5 = 2.7, CX5 = (i, t) => X.gap + V5 * (t - (M5[2] - 0.55)) + [5.0, 1.55, -14][i];

  const au = () => VE.audio;
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.05 }));
  VE.registerSfx('yes', (t) => [659, 988].forEach((f, i) => au().tone(t + i * 0.1, f, 0.16, { vol: 0.035, rel: 0.3 })));
  VE.registerSfx('no', (t) => [494, 370].forEach((f, i) => au().tone(t + i * 0.12, f, 0.14, { vol: 0.04, rel: 0.2 })));
  VE.registerSfx('ticks', (t, o) => { for (let i = 0; i < o.n; i++) au().tone(t + i * o.gap, 760, 0.05, { f2: 520, vol: 0.03 }); });

  VE.run({
    DUR, file: 'kham-thanon', title: 'ลูกข้ามถนนเองได้ ตอนกี่ขวบ?', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'เรื่องต้องรู้', icon: 'heart', color: '#ff8fab', bg: ['#dff0f8', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(24,34,56,.30)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene); scene.add(key.target);
      const M = (c) => (typeof c === 'string' ? FAM.mat(c, 0.75) : c);
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 40), M(c)); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, M(c), a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const grp = (p, x, y, z) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); return g; };
      const room = (x, wall, floor, wain) => { const g = grp(scene, x, 0, 0); const w = new T.Mesh(new T.PlaneGeometry(16, 10), FAM.mat(wall, 0.95)); w.position.set(0, 5, -1.7); w.receiveShadow = true; g.add(w); if (wain) { box(g, 16, 1.0, 0.06, wain, 0, 0.5, -1.67, 0.02); box(g, 16, 0.09, 0.1, '#fff6ea', 0, 1.02, -1.64, 0.03); } box(g, 16, 0.14, 0.1, '#fff6ea', 0, 0.07, -1.62, 0.02); const f = new T.Mesh(new T.PlaneGeometry(16, 26), FAM.mat(floor, 0.88)); f.rotation.x = -PI / 2; f.position.set(0, 0, 11.2); f.receiveShadow = true; g.add(f); return g; };

      /* street: buildings, footpath (top at KERB, edge at z 0), road in front of it */
      const FAC = ['#f2c98f', '#9fc9b4', '#f0a99a', '#e8dcc0', '#b9b3dc', '#f3d987'], AW = ['#e8505b', '#3f7fd0', '#5a9a7c', '#f2b632'];
      const street = (x, o) => {
        const g = grp(scene, x, 0, 0), w = o.w || 16, n = Math.round(w / 2.6);
        const sky = new T.Mesh(new T.PlaneGeometry(w + 6, 14), new T.MeshBasicMaterial({ color: FAM.col(o.sky || '#8cc4e2') })); sky.position.set(0, 6, -4.2); g.add(sky);
        for (let i = 0; i < n; i++) { const bx = (i - (n - 1) / 2) * 2.6, h = 3.0 + 0.45 * ((i * 7 + (o.seed || 0)) % 3), c = FAC[(i + (o.seed || 0)) % 6]; box(g, 2.52, h, 1.0, c, bx, h / 2, -2.95, 0.05); box(g, 2.6, 0.12, 1.1, '#fff6ea', bx, h, -2.95, 0.04);
          const sh = (i + (o.seed || 0)) % 2; box(g, 1.9, 1.35, 0.06, sh ? '#8fa3b0' : '#6b4a3a', bx, 0.83, -2.44, 0.03); if (sh) for (let j = 0; j < 5; j++) box(g, 1.8, 0.03, 0.03, '#a9bac5', bx, 0.4 + j * 0.24, -2.4, 0.01); else { box(g, 0.8, 1.1, 0.04, '#bfe0ea', bx - 0.45, 0.83, -2.41, 0.02); box(g, 0.8, 1.1, 0.04, '#bfe0ea', bx + 0.45, 0.83, -2.41, 0.02); }
          const a = box(g, 2.2, 0.1, 0.55, AW[(i + (o.seed || 0)) % 4], bx, 1.72, -2.25, 0.04); a.rotation.x = 0.28; for (const k of [-0.55, 0.55]) { box(g, 0.62, 0.62, 0.06, '#fff6ea', bx + k, 2.4, -2.44, 0.03); box(g, 0.5, 0.5, 0.05, '#7fb3cc', bx + k, 2.4, -2.41, 0.02); } }
        box(g, w + 4, KERB, 2.6, '#d9b796', 0, KERB / 2, -1.3, 0.02); box(g, w + 4, KERB + 0.02, 0.16, '#f3e4cd', 0, KERB / 2 + 0.005, -0.06, 0.03);
        const rd = new T.Mesh(new T.PlaneGeometry(w + 4, 20), FAM.mat('#6d7484', 0.95)); rd.rotation.x = -PI / 2; rd.position.set(0, 0, 10); rd.receiveShadow = true; g.add(rd);
        if (o.dash !== false) for (let i = -8; i <= 8; i++) box(g, 0.7, 0.012, 0.09, '#ffe08a', i * 1.3, 0.006, 2.35, 0.004);
        for (const zx of o.zebra || []) for (let i = 0; i < 8; i++) { const q = new T.Mesh(new T.PlaneGeometry(1.9, 0.3), FAM.mat('#f4efe4', 0.9)); q.rotation.x = -PI / 2; q.position.set(zx, 0.014, 0.38 + i * 0.6); q.receiveShadow = true; g.add(q); }
        for (const tx of o.trees || []) { cyl(g, 0.07, 0.09, 1.7, '#8a5f43', tx, 0.95, -1.75); for (const [a, b, r] of [[0, 2.15, 0.55], [-0.35, 1.9, 0.38], [0.36, 1.95, 0.4]]) ball(g, r, '#6fae78', tx + a, b, -1.75); cyl(g, 0.3, 0.26, 0.16, '#c98d5e', tx, KERB + 0.07, -1.75); }
        return g;
      };
      /* car faces +x, 2.2 long, wheels on y 0 */
      const wheel = (g, x, z, r) => { const w = cyl(g, r, r, 0.16, '#2f3038', x, r, z); w.rotation.x = PI / 2; const h = cyl(g, r * 0.5, r * 0.5, 0.18, '#d8dde3', x, r, z); h.rotation.x = PI / 2; return w; };
      const car = (c) => { const g = grp(scene, 0, 0, 0), bm = FAM.mat(c, 0.35), gl = FAM.mat('#bfe3f2', 0.15); box(g, 2.2, 0.42, 1.0, bm, 0, 0.42, 0, 0.17); box(g, 1.25, 0.46, 0.88, bm, -0.12, 0.8, 0, 0.17); for (const k of [-1, 1]) { box(g, 0.48, 0.27, 0.03, gl, -0.4, 0.81, k * 0.435, 0.05); box(g, 0.48, 0.27, 0.03, gl, 0.15, 0.81, k * 0.435, 0.05); ball(g, 0.08, '#fff3b8', 1.08, 0.47, k * 0.33, 0.5, 1, 1); ball(g, 0.07, '#d5404c', -1.08, 0.47, k * 0.33, 0.5, 1, 1); wheel(g, 0.68, k * 0.45, 0.21); wheel(g, -0.68, k * 0.45, 0.21); box(g, 0.05, 0.3, 0.7, gl, k > 0 ? 0.49 : -0.73, 0.8, 0, 0.02); } g.userData.bm = bm; return g; };
      const truck = (c) => { const g = grp(scene, 0, 0, 0); box(g, 2.0, 1.62, 1.15, c, -0.45, 1.23, 0, 0.07); box(g, 2.02, 0.16, 1.17, '#fff6ea', -0.45, 1.25, 0, 0.03); box(g, 0.78, 1.0, 1.08, '#fffaf2', 0.98, 0.86, 0, 0.12); for (const k of [-1, 1]) { box(g, 0.4, 0.36, 0.03, '#8fc3dd', 1.05, 1.08, k * 0.54, 0.05); wheel(g, 0.95, k * 0.5, 0.26); wheel(g, -0.95, k * 0.5, 0.26); ball(g, 0.08, '#fff3b8', 1.36, 0.6, k * 0.36, 0.5, 1, 1); } box(g, 0.03, 0.4, 0.86, '#8fc3dd', 1.36, 1.08, 0, 0.02); box(g, 2.7, 0.14, 0.9, '#4a4a55', -0.05, 0.38, 0, 0.04); return g; };
      const moto = (p, x, z, ry) => { const g = grp(p, x, 0, z); g.rotation.y = ry; const dk = '#2f3038'; for (const k of [-1, 1]) { const t = FAM.mesh(new T.TorusGeometry(0.2, 0.055, 12, 32), M(dk)); t.position.set(k * 0.52, 0.255, 0); g.add(t); const h = cyl(g, 0.07, 0.07, 0.1, '#d8dde3', k * 0.52, 0.255, 0); h.rotation.x = PI / 2; } const tube = (pts, r, c) => { const o = FAM.sweep(pts.map((q) => V3(...q)), r, r, FAM.ROUND, M(c), V3(0, 0, 5)); g.add(o); return o; }; tube([[0.52, 0.25, 0], [0.4, 0.62, 0], [0.33, 0.95, 0]], 0.045, '#d8dde3'); tube([[0.42, 0.62, 0], [0.24, 0.3, 0], [-0.1, 0.27, 0]], 0.1, '#e8505b'); box(g, 0.78, 0.26, 0.26, '#e8505b', -0.33, 0.52, 0, 0.1); box(g, 0.66, 0.1, 0.26, dk, -0.28, 0.69, 0, 0.045); const hb = cyl(g, 0.025, 0.025, 0.56, dk, 0.33, 0.95, 0); hb.rotation.x = PI / 2; ball(g, 0.09, '#fff3b8', 0.42, 0.83, 0, 0.7, 1, 1); box(g, 0.05, 0.28, 0.05, dk, -0.1, 0.14, 0.16, 0.02); box(g, 0.12, 0.12, 0.2, '#d8dde3', -0.02, 0.27, 0, 0.04); return g; };

      street(X.cov, { seed: 0, zebra: [-0.1], trees: [-2.3, 2.5] });
      /* simulator */
      const LB = room(X.sim, '#4f7f8f', '#8a6f7e', '#447182'); box(LB, 5.0, 2.35, 0.14, '#2f3a48', 0, 1.95, -1.55, 0.06); const cv = document.createElement('canvas'); cv.width = 1000; cv.height = 460; const ctx = cv.getContext('2d'), tex = new T.CanvasTexture(cv); tex.encoding = T.sRGBEncoding; const scr = new T.Mesh(new T.PlaneGeometry(4.78, 2.2), new T.MeshBasicMaterial({ map: tex })); scr.position.set(0, 1.95, -1.46); LB.add(scr); box(LB, 0.18, 0.8, 0.18, '#2f3a48', -1.9, 0.4, -1.55, 0.03); box(LB, 0.18, 0.8, 0.18, '#2f3a48', 1.9, 0.4, -1.55, 0.03); cyl(LB, 0.72, 0.78, 0.1, '#ffe08a', -0.85, 0.05, 0.2);
      /* bar shelf */
      const BR = room(X.bar, '#f0c98a', '#a5705a', '#e0b371'); box(BR, 5.0, 0.24, 0.5, '#8c5a3c', 0, SHELF - 0.12, -0.75, 0.04); for (const k of [-2.3, 0, 2.3]) box(BR, 0.12, SHELF - 0.2, 0.3, '#74462c', k, (SHELF - 0.2) / 2, -0.8, 0.03);
      const stacks = HIT.map((n, i) => Array.from({ length: n }, (_, j) => { const o = box(BR, 0.5, BH - 0.012, 0.34, '#d5404c', BX(i), SHELF + BH / 2 + j * BH, -0.7, 0.03); return o; }));
      const hc = ['#2b2629', '#6d4430', '#3a2a28', '#5b3a28', '#2b2629'], cc = ['#5f9fd0', '#7fae7a', '#a678b8', '#e8875c', '#3f8a92'], pegs = AGES.map((_, i) => { const g = grp(BR, BX(i), 0, 0.15), k = 1.02 + i * 0.13; g.scale.setScalar(k); const b = FAM.mesh(new T.CylinderGeometry(0.095, 0.17, 0.36, 40), M(cc[i])); b.position.y = 0.18; g.add(b); ball(g, 0.15, '#f6c6a4', 0, 0.45, 0); ball(g, 0.16, hc[i], 0, 0.49, -0.035, 1, 0.9, 1); for (const s of [-1, 1]) ball(g, 0.018, '#2a1c1c', s * 0.055, 0.44, 0.142); return g; });

      street(X.hid, { seed: 2, zebra: [], trees: [2.6] }); street(X.eye, { seed: 4, trees: [2.3] }); street(X.gap, { seed: 1, trees: [-2.7, 2.9], dash: false }); street(X.age, { seed: 3, w: 26, zebra: STOP, trees: [-7.4, -2.5, 2.5, 7.6] }); street(X.step, { seed: 5, zebra: [0.05], trees: [-2.6, 2.6] }); const HM = street(X.home, { seed: 0, trees: [-3.3], sky: '#f3c99a' });
      moto(HM, 0.0, 0.62, 0.0);
      const c1 = car('#e8505b'), c2 = car('#f2b632'), c3 = car('#5f9fd0'), trk = truck('#5a9a7c');

      /* cast */
      const mom = FAM.make('mom'), dad = FAM.make('dad'), kid = FAM.make('mama'), nana = FAM.make('nana');
      const boy = FAM.make('mama', { hair: '#4a3026', spec: { stripe: null, top: '#fffaf0', trim: '#dbe4ee', bottom: '#34507f', shoe: '#3a3a44', brow: '#4a3026' } });
      const girl = FAM.make('mom', { patch: false, hair: '#33272a', spec: { top: '#8ec5e8', trim: '#6aa9d0', inner: '#fffaf2', bottom: '#34507f', shoe: '#ffffff', brow: '#33272a' } }); girl.scale.setScalar(0.86);
      const res = FAM.make('dad', { patch: false, hair: '#5b3a28', spec: { top: '#f4f1ea', trim: '#d9d3c6', bottom: '#4b4a57', shoe: '#5f8fb8', brow: '#5b3a28' } });
      const cast = [mom, dad, kid, nana, boy, girl, res]; for (const o of cast) { o.rotation.order = 'YXZ'; scene.add(o); }
      const clip = grp(res.userData.up, 0, 0.36, 0.45); clip.rotation.x = -0.35; box(clip, 0.42, 0.52, 0.035, '#c98d5e', 0, 0, 0, 0.02); box(clip, 0.35, 0.42, 0.02, '#fffaf2', 0, -0.02, -0.022, 0.01); box(clip, 0.16, 0.06, 0.05, '#8d98a5', 0, 0.25, 0, 0.02);
      return { clip, key, ctx, tex, stacks, pegs, c1, c2, c3, trk, cast, mom, dad, kid, nana, boy, girl, res, red: FAM.col('#e8505b'), grey: FAM.col('#a3a8b2') };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), { mom: M, dad: D, kid: K, nana: N, boy: O, girl: G, res: R } = s; let S = X.cov;
      for (const o of s.cast) { o.visible = false; o.userData.setExpr('normal'); } for (const o of [s.c1, s.c2, s.c3, s.trk]) o.visible = false; s.c1.userData.bm.color.copy(s.red);
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); };
      const low = (x) => ({ 1: [x, 0.12, 0.12], '-1': [x, 0.1, 0.1] }), rest = low(0.42), krest = low(0.36);
      /* both hands meet at one world point between the two characters */
      const hold = (a, ka, b2, kb, w) => { for (const g of [a, b2]) g.updateMatrixWorld(true); const f = (g, k) => { const q = g.userData.up.worldToLocal(w.clone()); return [q.x * k, q.y, q.z, 1, -0.4, -0.3]; }; return [f(a, ka), f(b2, kb)]; };
      if (b === 'cover') {
        put(K, -0.72, KERB, -0.42, 0.05); K.userData.tick(t, null, { head: [-0.02, 0.45 * Math.sin(t * 1.9), 0], arm: krest }); put(D, 1.08, KERB, -0.75, -0.25); D.userData.tick(t + 1, null, { head: [0.12, -0.3, 0.04], arm: { '-1': [0.24, 0.34, 0.4], 1: [0.24, 0.27, 0.4] } });
      } else if (b === 's1') {
        S = X.sim; s.clip.visible = true; const c = s.ctx; c.fillStyle = '#a9d6ea'; c.fillRect(0, 0, 1000, 460); for (let i = 0; i < 7; i++) { c.fillStyle = ['#dfe7c9', '#f0d3b0', '#cfdceb'][i % 3]; const h = 120 + 45 * ((i * 5) % 3); c.fillRect(i * 150 - 10, 235 - h, 132, h); c.fillStyle = '#8fa9b8'; for (let j = 0; j < 4; j++) c.fillRect(i * 150 + 12 + (j % 2) * 58, 250 - h + Math.floor(j / 2) * 50, 32, 28); } c.fillStyle = '#d6b894'; c.fillRect(0, 235, 1000, 45); c.fillStyle = '#626a7a'; c.fillRect(0, 280, 1000, 130); c.fillStyle = '#d6b894'; c.fillRect(0, 410, 1000, 50);
        for (let i = 0; i < 4; i++) { const x = ((t * 190 + [0, 330, 760, 1130][i]) % 1500) - 220, y = 375; c.fillStyle = ['#e8505b', '#f2b632', '#fffaf2', '#5f9fd0'][i]; c.beginPath(); c.roundRect(x, y - 62, 190, 46, 18); c.fill(); c.beginPath(); c.roundRect(x + 36, y - 98, 108, 50, 18); c.fill(); c.fillStyle = '#4f7f95'; c.beginPath(); c.roundRect(x + 48, y - 89, 40, 28, 7); c.roundRect(x + 94, y - 89, 40, 28, 7); c.fill(); c.fillStyle = '#2b2d36'; for (const q of [44, 146]) { c.beginPath(); c.arc(x + q, y - 14, 19, 0, 7); c.fill(); } } s.tex.needsUpdate = true;
        put(O, S - 0.85, 0.1, 0.2, 2.62); O.userData.tick(t, null, { head: [-0.02, 0.35 * Math.sin((t - at('s1')) * 1.6), 0], arm: krest }); put(R, S + 1.38, 0, 0.05, -0.4); R.userData.tick(t, null, { head: [0.1, mix(-0.3, 0.1, ease(M1[0] - 0.3, M1[0] + 0.2, t)), 0.03], arm: { 1: [0.24, 0.3, 0.42], '-1': [0.24, 0.3, 0.42] } });
      } else if (b === 's2') {
        S = X.bar; s.stacks.forEach((c, i) => c.forEach((o, j) => { const t0 = M2[i] - 0.45 + j * 0.09, k = U.clamp((t - t0) / 0.25); o.visible = k > 0; o.position.y = SHELF + BH / 2 + j * BH + 0.5 * (1 - k) * (1 - k); })); s.pegs.forEach((g, i) => { const on = Math.sin(U.clamp((t - M2[i] + 0.3) / 0.4) * PI); g.position.y = 0.05 * on; g.rotation.z = 0.04 * Math.sin(t * 2 + i); });
      } else if (b === 's3') {
        S = X.hid; put(O, S + 0.55, KERB, -0.4, -0.12); s.trk.visible = true; s.trk.position.set(S - 1.55, 0, 0.72); s.trk.rotation.y = 0; const lk = ease(M3[0] + 0.3, M3[0] + 0.8, t), lk2 = ease(M3[0] + 1.5, M3[0] + 2.0, t), lk3 = ease(M3[1] - 0.6, M3[1] - 0.1, t); O.userData.tick(t, null, { head: [0, mix(mix(mix(0, -0.7, lk), 0.7, lk2), 0, lk3), 0], arm: krest });
        s.c1.visible = t > M3[2] - 0.6; s.c1.position.set(S - 5.2 + 2.2 * ease(M3[2] - 0.4, end('s3') + 0.6, t), 0, 2.05);
      } else if (b === 's4') {
        S = X.eye; const turn = ease(M4[3] - 0.1, M4[3] + 0.35, t); put(O, S + 0.55, KERB, -0.4, mix(0.08, -0.25, turn)); O.userData.tick(t, null, { head: [0, mix(0.06, -0.62, turn), 0], arm: krest });
        const k = ease(M4[1] - 0.4, M4[1] + 0.5, t); s.c1.visible = k > 0; s.c1.position.set(S - 4.9 + 2.75 * k + 0.1 * (t - M4[1]) * (k > 0.99 ? 1 : 0), 0, 1.0); s.c1.position.x = Math.min(s.c1.position.x, S - 1.62); s.c1.userData.bm.color.copy(s.grey).lerp(s.red, turn);
      } else if (b === 's5') {
        S = X.gap; const go = ease(M5[2] + 0.75, M5[2] + 1.05, t), u = U.clamp((t - M5[2] - 0.8) / 1.9), z = -0.45 + 3.0 * u; put(G, S, z > 0.02 ? 0 : z > -0.12 ? KERB * (0.02 - z) / 0.14 : KERB, z, 0); [s.c1, s.c2, s.c3].forEach((c, i) => { const x = CX5(i, t); c.visible = Math.abs(x - S) < 6.5; c.position.set(x, 0, 1.15); });
        const f = U.clamp((t - at('s5')) / 0.6); G.userData.tick(t, null, u > 0 && u < 1 ? { legs: 'walk', head: [0, -0.35 * (1 - go), 0] } : { head: [0, -0.5 * f + (t > M5[0] && t < M5[1] ? 0.12 * Math.sin((t - M5[0]) * 7) : 0), 0], arm: rest });
      } else if (b === 's6') {
        S = X.age; s.clip.visible = false; const i = t < M6[1] - 0.35 ? 0 : t < M6[2] - 0.35 ? 1 : 2; S += mix(mix(STOP[0], STOP[1], ease(M6[1] - 0.75, M6[1] + 0.05, t)), STOP[2], ease(M6[2] - 0.75, M6[2] + 0.05, t));
        const a0 = X.age + STOP[0], a1 = X.age + STOP[1], a2 = X.age + STOP[2]; put(M, a0 - 0.78, KERB, -0.62, 0.06); put(K, a0 + 0.94, KERB, -0.4, -0.06); const [hm, hk] = hold(M, 1, K, -1, V3(a0 + 0.16, 0.72, -0.36)); M.userData.tick(t, null, { reach: 1.7, head: [0.1, 0.22, 0.03], arm: { 1: hm, '-1': rest['-1'] } }); K.userData.tick(t, null, { reach: 1.9, head: [-0.05, -0.2 + 0.1 * Math.sin(t * 1.5), 0], arm: { '-1': hk, 1: krest[1] } });
        put(D, a1 + 0.93, KERB, -0.6, -0.05); D.userData.tick(t, null, { head: [0.05, -0.5 + 0.25 * Math.sin(t * 1.3), 0], arm: rest }); put(O, a1 - 0.93, KERB, -0.4, 0.05); O.scale.setScalar(1.12); O.userData.tick(t, null, { head: [0, -0.35 + 0.25 * Math.sin(t * 1.3), 0], arm: krest });
        put(G, a2 - 0.55, KERB, -0.4, 0); G.userData.setExpr('normal'); G.userData.tick(t, null, { head: [0, t < M6[3] ? 0 : 0.5 * Math.sin((t - M6[3]) * 1.9 + PI), 0], arm: rest }); put(R, a2 + 1.2, KERB, -1.35, -0.3); R.userData.tick(t, null, { head: [0.05, -0.3, 0.03], arm: rest });
      } else if (b === 's7') {
        S = X.step; put(M, S - 0.8, KERB, -0.62, 0.03); put(K, S + 0.92, KERB, -0.4, -0.03); const [hm, hk] = hold(M, 1, K, -1, V3(S + 0.1, 0.72, -0.36)); const L = ease(M7[1] - 0.1, M7[1] + 0.3, t), Q = ease(M7[2] - 0.15, M7[2] + 0.25, t), W = ease(M7[3] - 0.1, M7[3] + 0.3, t), Z = ease(M7[4] - 0.3, M7[4] + 0.1, t), h = -0.65 * L + 1.3 * Q - 1.3 * W + 0.3 * Z;
        M.userData.tick(t, null, { reach: 1.7, head: [0.04, h * 0.85, 0], arm: { 1: hm, '-1': rest['-1'] } }); K.userData.tick(t, null, { reach: 1.9, head: [0, h, 0], arm: { '-1': hk, 1: krest[1] } });
        s.c2.visible = t > M7[4] - 0.6; s.c2.position.set(S - 6 + 3.4 * (t - M7[4] + 0.6), 0, 1.15); if (s.c2.position.x > S + 6) s.c2.visible = false;
      } else {
        S = X.home; put(M, S - 0.95, KERB, -1.05, 0.03); M.userData.tick(t, null, { head: [0.06, 0.25, 0.03], arm: rest }); put(D, S + 0.95, KERB, -1.05, -0.03); D.userData.tick(t, null, { head: [0.06, -0.2, -0.03], arm: rest }); 
        put(K, S + 2.48, KERB, -0.4, -0.1); K.userData.tick(t, null, { head: [0, 0.3 * Math.sin(t * 1.4), 0], arm: krest }); put(N, S - 2.42, KERB, -0.4, 0.1); N.userData.tick(t, null, { head: [0, 0.3 * Math.sin(t * 1.4 + 1), 0], arm: low(0.34) });
        s.trk.visible = false; const x = S - 7 + 3.0 * (t - M8[0] + 0.4); s.c3.visible = t > M8[0] - 0.4 && x < S + 7; s.c3.position.set(x, 0, 1.75);
      }
      if (b !== 's6') O.scale.setScalar(1);
      s.key.position.set(S - 3.6, 6.2, 6); s.key.target.position.set(S, 0.6, 0); s.key.intensity = 0.93; VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#8cc4e2', '#6d7484'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s, z = end(b);
      const bubble = (str, o, yy, t0, t1, dx) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.25); if (a <= 0) return; let [x, y] = wp(o, yy); const tx0 = x; y -= 74; x += dx || 0; g.save(); g.globalAlpha = a; g.font = '600 50px Kanit,sans-serif'; const w = g.measureText(str).width + 64, h = 94; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
        g.shadowColor = 'rgba(40,20,60,.28)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = '#3b2020'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const pill = (str, x, y, a, o) => { if (a <= 0) return; o = o || {}; g.save(); g.globalAlpha = U.clamp(a); g.font = '600 ' + (o.fs || 46) + 'px Kanit,sans-serif'; const w = g.measureText(str).width + (o.pad || 52), h = (o.fs || 46) * 1.75; x = U.clamp(x, 95 + w / 2, 955 - w / 2); g.shadowColor = 'rgba(40,20,40,.28)'; g.shadowBlur = 12; g.shadowOffsetY = 4; g.fillStyle = o.bg || '#fffaf2'; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = o.fg || '#3b2a30'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const fd = (t0, t1) => U.clamp((t - t0) / 0.25) * U.clamp((t1 - t) / 0.2), GR = '#2f9e6e', RD = '#d5404c', YE = '#ffe08a';
      const dash = (p, q, a, c) => { if (a <= 0) return; g.save(); g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = 9; g.lineCap = 'round'; g.setLineDash([4, 22]); g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.stroke(); g.restore(); };
      const mark = (x, y, t1, ok, r) => { const k = U.easeBack(U.clamp((t - t1) / 0.35)) * (r || 40) / 40; if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = ok ? GR : RD; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 11; g.lineCap = g.lineJoin = 'round'; g.beginPath(); if (ok) { g.moveTo(-19, 1); g.lineTo(-5, 16); g.lineTo(20, -14); } else { g.moveTo(-14, -14); g.lineTo(14, 14); g.moveTo(14, -14); g.lineTo(-14, 14); } g.stroke(); g.restore(); };

      if (b === 's2') AGES.forEach((n, i) => { const x = X.bar + BX(i), p = wq(x, SHELF - 0.12, -0.5), q = wq(x, SHELF + HIT[i] * BH, -0.7), on = t > M2[i] - 0.5; g.save(); g.font = '600 40px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = on ? YE : '#fff6ea'; g.fillText(n + (n < 14 ? ' ขวบ' : ' ปี'), p[0], p[1] + 2); g.restore(); pill(String(HIT[i]), q[0], q[1] - 46, fd(M2[i] - 0.1, z), { fs: 48, bg: HIT[i] ? '#fffaf2' : GR, fg: HIT[i] ? RD : '#fff', pad: 46 }); });
      if (b === 's3') { const e = wp(S.boy.userData.head, 0.05); bubble('ไม่มีรถ', S.boy.userData.head, 0.95, M3[1], M3[2] - 0.5, 0); const a = fd(M3[2] + 0.8, z), w = wq(X.hid - 0.3, 1.45, 0.4); dash([e[0] - 90, e[1]], w, a, YE); mark(w[0] - 6, w[1], M3[2] + 1.0, false, 36); if (a > 0) { const c = wp(S.c1, 1.15); pill('รถที่ลูกไม่เห็น', c[0], c[1] - 60, a, { fs: 42, bg: YE }); } }
      if (b === 's4') { const c = wp(S.c1, 1.1); pill('เร็วกว่า 50 กม./ชม.', c[0], c[1] - 56, fd(M4[1] + 0.4, M4[3] - 0.05), { fs: 42 }); pill('เห็นชัดแล้ว', c[0], c[1] - 56, fd(M4[3] + 0.3, z), { fs: 46, bg: GR, fg: '#fff' }); if (t > M4[2] && t < M4[3] - 0.05) { const h = wp(S.boy.userData.head, 0.9); pill('?', h[0], h[1] - 30, fd(M4[2], M4[3]), { fs: 60, bg: YE }); } }
      if (b === 's5') { const f = (i, j) => (CX5(i, t) - 1.1 + CX5(j, t) + 1.1) / 2, a = pj(V3(f(0, 1), 1.12, 1.15)), c = pj(V3(X.gap - 1.2, 1.12, 1.15)); if (a[0] < 900) { pill('แคบไป', a[0], a[1] + 60, fd(M5[1] - 1.3, M5[2]), { fs: 40, bg: '#ffd7d2', fg: RD }); } pill('ช่องกว้างพอ', 270, c[1] + 40, fd(M5[2] + 0.45, z), { fs: 46, bg: GR, fg: '#fff' }); }
      if (b === 's6') { const n = t < M6[1] - 0.35 ? 0 : t < M6[2] - 0.35 ? 1 : 2, a = fd(M6[0] - 0.1, z), xs = [225, 510, 800], y = 705; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(255,250,242,.6)'; g.fillRect(xs[0], y - 4, xs[2] - xs[0], 8); g.restore(); ['ก่อน 8 ขวบ', '8-10 ขวบ', '10 ขวบขึ้นไป'].forEach((q, i) => pill(q, xs[i], y, a, i === n ? { fs: 44, bg: YE } : { fs: 34, bg: '#e4e6ea', fg: '#5d5f6b' })); }
      if (b === 's7') { const y = 775, a1 = fd(M7[1], M7[2] - 0.1) + fd(M7[3], M7[4] - 0.4), a2 = fd(M7[2], M7[3] - 0.1); pill('ขวาของลูก', 200, y, a1, { fs: 44, bg: YE }); pill('ซ้ายของลูก', 815, y, a2, { fs: 44, bg: YE }); if (t < M7[1] - 0.1) { const p = wq(X.step - 2, KERB, 0.02), q = wq(X.step + 2.1, KERB, 0.02), a = fd(M7[0], M7[1] - 0.1); g.save(); g.globalAlpha = a * (0.7 + 0.3 * Math.sin(t * 6)); g.strokeStyle = YE; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.stroke(); g.restore(); } }
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.1, y: 310, instant: true, lines: [[92, ['ลูกข้ามถนนเองได้', '#fff']], [104, ['ตอนกี่ขวบ?', '#ffe08a']]] },
      { t0: at('s1') + 0.1, t1: M1[0] - 0.1, y: 300, lines: [[62, ['ให้ลองข้ามถนนจำลอง', '#fff']], [80, ['คนละ 20 รอบ', '#ffe08a']], [34, ["มหาวิทยาลัยไอโอวา สหรัฐฯ · O'Neal 2017", '#fff']]] },
      { t0: M1[0], t1: end('s1') - 0.1, y: 300, lines: [[62, ['มีแค่เลนเดียว', '#fff']], [80, ['รถราว 40 กม./ชม.', '#ffe08a']], [34, ["มหาวิทยาลัยไอโอวา สหรัฐฯ · O'Neal 2017", '#fff']]] },
      { t0: at('s2') + 0.1, t1: end('s2') - 0.1, y: 280, lines: [[58, ['ข้าม 100 ครั้ง', '#fff']], [72, ['โดนรถจำลองชนกี่ครั้ง', '#ffe08a']], [34, ["ถนนจำลอง 1 เลน ไม่ใช่ถนนจริง · O'Neal 2017", '#fff']]] },
      { t0: at('s3') + 0.1, t1: M3[0] - 0.1, y: 310, lines: [[88, ['ทำไมเด็กถึงพลาด?', '#ffe08a']]] },
      { t0: M3[0], t1: M3[2] - 0.1, y: 290, lines: [[60, ['5-7 ขวบ ตัดสินจาก', '#fff']], [76, ['รถที่มองเห็นเท่านั้น', '#ffe08a']], [34, ['Ampofo-Boateng & Thomson 1991', '#fff']]] },
      { t0: M3[2], t1: end('s3') - 0.1, y: 290, lines: [[60, ['แต่หลังรถที่จอดบัง', '#fff']], [80, ['อาจมีรถซ่อนอยู่', '#ffb199']], [34, ['Ampofo-Boateng & Thomson 1991', '#fff']]] },
      { t0: at('s4') + 0.1, t1: M4[3] - 0.1, y: 290, lines: [[60, ['6-9 ขวบ ถ้ามองแค่หางตา', '#fff']], [68, [(t) => (t > M4[2] - 0.05 ? 'จับไม่ชัดว่ารถกำลังพุ่งมา' : ' '), '#ffe08a']], [34, ['รถเร็วเกินราว 50 กม./ชม. · Wann 2011', '#fff']]] },
      { t0: M4[3], t1: end('s4') - 0.1, y: 310, lines: [[60, ['ต้อง', '#fff']], [92, ['หันหน้าไปมองตรงๆ', '#8ff0b8']]] },
      { t0: at('s5') + 0.1, t1: M5[1] - 0.1, y: 290, lines: [[60, ['12 ขวบ', '#fff']], [68, ['จังหวะก้าวยังไม่แม่นเท่าผู้ใหญ่', '#ffe08a']], [34, ["O'Neal 2017", '#fff']]] },
      { t0: M5[1], t1: end('s5') - 0.1, y: 290, lines: [[60, ['แต่ชดเชยเป็นแล้ว', '#fff']], [76, [(t) => (t > M5[2] - 0.05 ? 'รอช่องว่างที่กว้างกว่า' : ' '), '#8ff0b8']], [34, ["O'Neal 2017", '#fff']]] },
      { t0: at('s6') + 0.1, t1: M6[0] - 0.15, y: 320, lines: [[88, ['แล้วปล่อยได้ตอนไหน?', '#ffe08a']]] },
      { t0: M6[0], t1: M6[1] - 0.4, y: 310, lines: [[92, ['จูงมือทุกครั้ง', '#fff']], [34, ['Transport for NSW ออสเตรเลีย 2025', '#fff']]] },
      { t0: M6[1] - 0.3, t1: M6[2] - 0.4, y: 310, lines: [[84, ['ยังต้องข้ามด้วยกัน', '#fff']], [34, ['Transport for NSW ออสเตรเลีย 2025', '#fff']]] },
      { t0: M6[2] - 0.3, t1: end('s6') - 0.1, y: 300, lines: [[72, ['ถ้าลูกพร้อม ค่อยเริ่ม', '#fff']], [58, [(t) => (t > M6[3] - 0.05 ? 'ทางที่คุ้น รถน้อย รถช้า' : ' '), '#8ff0b8']], [34, ['สมาคมกุมารแพทย์สหรัฐฯ (AAP) 2026', '#fff']]] },
      { t0: at('s7') + 0.1, t1: end('s7') - 0.1, y: 280, lines: [[62, [(t) => (t > M7[0] - 0.05 ? '1. หยุดที่ขอบทางก่อนเสมอ' : 'ฝึกด้วยกัน 3 อย่าง'), '#fff']], [62, [(t) => (t > M7[1] - 0.05 ? '2. หันหน้ามอง ขวา ซ้าย ขวา' : ' '), '#ffe08a']], [62, [(t) => (t > M7[4] - 0.05 ? '3. รอช่องที่กว้างกว่าเราข้ามเอง' : ' '), '#8ff0b8']]] },
      { t0: at('s8') + 0.1, t1: M8[2] - 0.1, y: 290, lines: [[60, ['ในการทดลอง มีแค่เลนเดียว', '#fff']], [66, [(t) => (t > M8[0] - 0.05 ? 'ไม่มีมอเตอร์ไซค์' : ' '), '#ffe08a']], [66, [(t) => (t > M8[1] - 0.05 ? 'ไม่มีรถจอดบัง' : ' '), '#ffe08a']]] },
      { t0: M8[2], t1: end('s8'), y: 300, lines: [[72, ['แล้วถนนหน้าบ้านคุณ', '#fff']], [84, [(t) => (t > M8[3] - 0.05 ? 'วัยไหนข้ามเองได้?' : ' '), '#ffe08a']]] },
    ],
    trans: ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8'].map((id) => ({ t: at(id) - 0.3, dur: 0.6, type: 'iris', color: '#f2b632' })),
    audio: [[M1[0], 'softpop']].concat(HIT.map((n, i) => (n ? [M2[i] - 0.45, 'ticks', { n, gap: 0.09 }] : [M2[i], 'yes'])), [[M3[1], 'softpop'], [M3[2] + 1.0, 'no'], [M4[1] - 0.3, 'whoosh', { dur: 0.7 }], [M4[3] + 0.3, 'yes'], [M5[1] - 0.6, 'softpop'], [M5[2] + 0.45, 'yes'], [M6[0], 'softpop'], [M6[1] - 0.7, 'whoosh', { dur: 0.5 }], [M6[2] - 0.7, 'whoosh', { dur: 0.5 }], [M7[0], 'softpop'], [M7[1], 'softpop'], [M7[2], 'softpop'], [M7[3], 'softpop'], [M7[4], 'softpop'], [M8[0], 'softpop'], [M8[1], 'softpop'], [M8[3], 'softpop']]),
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, DUR - 1.4, Object.assign({}, CK.MUSIC.CUTE, { bpm: 94, mv: 0.03, bv: 0.04, shk: 0.01 }))],
  });
  window.__marks = { M1, M2, M3, M4, M5, M6, M7, M8, at: ORDER.map((k) => [k, at(k), end(k)]), DUR };
})();
