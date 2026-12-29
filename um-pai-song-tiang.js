/* พ่อแม่หัวจะปวด — อุ้มไปส่งที่เตียง (touch, Dan asked for "ครั้งสุดท้ายที่อุ้มลูก" 29 Dec 2026; voice Laomedeia, kit-family)
   One corridor, one camera, the child grows between cuts. Some nights he only pretends to sleep; the last carry is an ordinary night; years later dad falls asleep at the TV and pretends too. No stats, no moral.
   Build: node build.js um-pai-song-tiang.js um-pai-song-tiang.html --kit clay,family --title "อุ้มไปส่งที่เตียง" --data reel=docs/family/safe.json --data vo=vo-um-pai-song-tiang.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 4.7], ['s1', 6.5], ['s2', 10], ['s3', 5.5], ['s4', 8], ['s5', 5.5], ['s6', 8], ['s7', 5], ['s8', 5.5], ['s9', 3.5], ['s10', 5], ['end', 1.6]];
  if (DATA.vo) { const add = { s1: 0.3, s2: 0.5, s3: 1.0, s4: 1.3, s5: 2.0, s6: 1.0, s7: 1.4, s8: 1.2, s9: 1.6, s10: 2.6 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.7 + (add[id] || 0.1); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : at(id) + B.dur(id) * f);
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const LIV = 0, COR = 40, BED = 80;
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's10';
  const Y2 = [0, 1, 2, 3].map((i) => TM('s2', i, i * 0.27)), P3 = TM('s3', 0, 0.55), C4 = TM('s4', 1, 0.4), O4 = TM('s4', 2, 0.62), N6 = TM('s6', 1, 0.6), C9 = TM('s9', 0, 0.05), O9 = TM('s9', 1, 0.5), E10 = TM('s10', 0, 0.3) + 0.25;
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const SHOTS = [
    [0, end('cover'), FW(COR, 0.2, 4.7, 3.25, 0.07), FW(COR, 0.2, 4.5, 3.20, 0.07)],
    [at('s1'), end('s1'), FW(LIV, 0.2, 4.7, 3.10, 0.1), FW(LIV, 0.2, 4.45, 3.00, 0.1)],
    [at('s2'), end('s2'), FW(COR, 0.2, 4.7, 3.25, 0.07), FW(COR, 0.2, 4.7, 3.25, 0.07)],
    [at('s3'), end('s3'), FW(COR + 0.35, 0.2, 3.7, 2.80, 0.07), FW(COR + 0.45, 0.2, 3.4, 2.65, 0.07)],
    [at('s4'), end('s4'), FW(BED, 0.2, 4.7, 3.25, 0.12), FW(BED - 0.05, 0.2, 4.5, 3.20, 0.12)],
    [at('s5'), end('s5'), FW(LIV, 0.2, 4.7, 3.10, 0.1), FW(LIV, 0.2, 4.7, 3.10, 0.1)],
    [at('s6'), end('s6'), FW(LIV, 0.2, 4.7, 3.10, 0.1), FW(LIV - 0.3, 0.2, 4.1, 2.90, 0.1)],
    [at('s7'), end('s7'), FW(LIV + 0.1, 0.2, 4.7, 3.25, 0.1), FW(LIV + 0.1, 0.2, 4.5, 3.20, 0.1)],
    [at('s8'), end('s8'), FW(COR, 0.2, 4.7, 3.25, 0.07), FW(COR, 0.2, 4.6, 3.25, 0.07)],
    [at('s9'), end('s9'), FW(BED, 0.2, 4.7, 3.25, 0.12), FW(BED - 0.05, 0.2, 4.6, 3.22, 0.12)],
    [at('s10'), end('s10'), FW(BED - 0.35, 0.2, 4.2, 2.90, 0.12), FW(BED - 0.6, 0.2, 3.5, 2.45, 0.12)],
  ];
  const CAM = []; for (const [a, b, p, q] of SHOTS) CAM.push(Object.assign({ t: a }, p), Object.assign({ t: b - 0.001 }, q));

  const au = () => VE.audio;
  VE.registerSfx('softpop', (t) => au().tone(t, 520, 0.09, { f2: 340, vol: 0.04 }));
  VE.registerSfx('stp', (t, o) => { const n = (o && o.n) || 4; for (let i = 0; i < n; i++) au().tone(t + i * 0.63, 90, 0.06, { f2: 58, vol: 0.09 }); });
  VE.registerSfx('sw', (t) => { au().tone(t, 1500, 0.015, { vol: 0.05 }); au().tone(t + 0.05, 700, 0.02, { vol: 0.05 }); });
  VE.registerSfx('cloth', (t) => au().noise(t, 0.9, { type: 'bandpass', f: 600, f2: 1100, vol: 0.035, att: 0.3 }));

  VE.run({
    DUR, file: 'um-pai-song-tiang', title: 'อุ้มไปส่งที่เตียง', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'เรื่องเล็กๆ ในบ้าน', icon: 'heart', color: '#ff8fab', bg: ['#ffe8d6', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(12,10,34,.55)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene); scene.add(key.target); const hemi = scene.children.find((o) => o.isHemisphereLight), rest = scene.children.filter((o) => o.isDirectionalLight && o !== key);
      const M = (c) => (typeof c === 'string' ? FAM.mat(c, 0.78) : c);
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 40), M(c)); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, M(c), a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const glow = (p, r, c, x, y, z) => { const o = new T.Mesh(new T.SphereGeometry(r, 24, 18), new T.MeshBasicMaterial({ color: FAM.col(c) })); o.position.set(x, y, z); p.add(o); return o; };
      const room = (x, wall, floor, wain) => { const g = new T.Group(); g.position.x = x; scene.add(g); const w = new T.Mesh(new T.PlaneGeometry(18, 12), FAM.mat(wall, 0.95)); w.position.set(0, 6, -1.9); w.receiveShadow = true; g.add(w); box(g, 18, 0.9, 0.06, wain, 0, 0.45, -1.87, 0.02); box(g, 18, 0.09, 0.1, '#e8d8c4', 0, 0.93, -1.84, 0.03); const f = new T.Mesh(new T.PlaneGeometry(18, 18), FAM.mat(floor, 0.88)); f.rotation.x = -PI / 2; f.position.set(0, 0, 7); f.receiveShadow = true; g.add(f); return g; };

      /* living room: sofa facing the TV (the TV is behind the camera, only its light shows) */
      const L = room(LIV, '#8f9cc4', '#8d6650', '#7a87b3'); cyl(L, 2.4, 2.4, 0.03, '#c9a07a', 0, 0.016, 1.0);
      box(L, 3.9, 0.34, 1.3, '#4f7f86', 0, 0.21, -0.45, 0.1); box(L, 3.9, 1.05, 0.4, '#5a8d94', 0, 0.78, -1.0, 0.16); for (const x of [-0.86, 0.86]) box(L, 1.68, 0.2, 1.05, '#6a9ca2', x, 0.42, -0.36, 0.09); for (const x of [-1.95, 1.95]) box(L, 0.36, 0.78, 1.3, '#4f7f86', x, 0.42, -0.45, 0.14);
      const lamp = (p, x, y, z) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); cyl(g, 0.13, 0.16, 0.05, '#e8d8c4', 0, 0.025, 0); cyl(g, 0.025, 0.025, 0.34, '#e8d8c4', 0, 0.2, 0); const sh = cyl(g, 0.15, 0.25, 0.3, new T.MeshBasicMaterial({ color: FAM.col('#ffe0a0') }), 0, 0.48, 0); return sh.material; };
      const frame = (p, x, y, z, w, h, c, ry, k) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; p.add(g); box(g, w, h, 0.05, '#e8d8c4', 0, 0, 0, 0.03); box(g, w - 0.14, h - 0.14, 0.05, c, 0, 0, 0.02, 0.02); ball(g, w * 0.13, k || '#f2c14e', w * 0.12, h * 0.08, 0.045, 1, 1, 0.2); return g; }; frame(L, 0, 2.35, -1.86, 1.0, 0.72, '#7fa8a0', 0);

      /* corridor: scrolls back while the walkers stay in place; period 3 */
      const C = new T.Group(); C.position.x = COR; scene.add(C); const HW = 2.35; for (const k of [-1, 1]) { const w = new T.Mesh(new T.PlaneGeometry(40, 16), FAM.mat('#e3bfa6', 0.95)); w.position.set(k * HW, 8, -4); w.rotation.y = -k * PI / 2; w.receiveShadow = true; C.add(w); box(C, 0.06, 0.95, 40, '#a9766a', k * (HW - 0.02), 0.47, -4, 0.02); box(C, 0.1, 0.08, 40, '#ecdcc8', k * (HW - 0.03), 0.96, -4, 0.02); }
      const cf = new T.Mesh(new T.PlaneGeometry(5, 40), FAM.mat('#8d6650', 0.88)); cf.rotation.x = -PI / 2; cf.position.set(0, 0, -4); cf.receiveShadow = true; C.add(cf); const ew = new T.Mesh(new T.PlaneGeometry(5, 16), FAM.mat('#d3a995', 0.95)); ew.position.set(0, 8, -11); C.add(ew);
      const S = new T.Group(); C.add(S); for (let i = -3; i < 3; i++) { const z = i * 5; box(S, 1.9, 0.02, 4.1, '#5f7fa8', 0, 0.012, z, 0.01); box(S, 1.6, 0.02, 3.8, '#86a3c4', 0, 0.036, z, 0.01); box(S, 0.08, 2.5, 1.25, '#ecdcc8', -HW + 0.02, 1.25, z - 0.4, 0.03); box(S, 0.1, 2.36, 1.08, '#7d5a4e', -HW + 0.04, 1.2, z - 0.4, 0.03); ball(S, 0.05, '#f2c14e', -HW + 0.13, 1.15, z + 0.02); frame(S, HW - 0.04, 2.15, z - 1.1, 0.8, 0.62, '#7fa8a0', -PI / 2); frame(S, HW - 0.04, 1.75, z + 1.1, 0.56, 0.72, '#e0a08a', -PI / 2, '#5f7fa8'); const w = glow(S, 0.13, '#ffe0a0', -HW + 0.14, 2.4, z + 1.7); w.scale.set(0.5, 0.9, 0.9); }

      /* bedroom: bed side-on, head on the left. Mattress top 0.6 */
      const R = room(BED, '#7f8fc0', '#8d6650', '#6b7bad'); box(R, 0.16, 1.6, 1.7, '#8d5a3e', -1.92, 0.8, -0.1, 0.07); box(R, 3.5, 0.32, 1.66, '#8d5a3e', -0.15, 0.27, -0.1, 0.08); box(R, 3.42, 0.24, 1.58, '#d9cbb8', -0.15, 0.49, -0.1, 0.1); const pw = box(R, 0.86, 0.26, 1.15, '#f0e4d2', -1.36, 0.7, -0.05, 0.12); pw.rotation.z = -0.12;
      box(R, 0.6, 0.62, 0.6, '#a9765a', 2.05, 0.31, -1.2, 0.05); const lampM = lamp(R, 2.05, 0.62, -1.2); const win = new T.Group(); win.position.set(1.0, 2.55, -1.86); R.add(win); const sky = new T.Mesh(new T.PlaneGeometry(1.3, 1.4), new T.MeshBasicMaterial({ color: FAM.col('#26366e') })); win.add(sky); glow(win, 0.16, '#fff0c8', 0.3, 0.3, 0.0); for (const [w, h, a, b] of [[1.5, 0.12, 0, 0.74], [1.6, 0.14, 0, -0.74], [0.12, 1.5, -0.7, 0], [0.12, 1.5, 0.7, 0], [0.06, 1.4, 0, 0], [1.4, 0.06, 0, 0]]) box(win, w, h, 0.1, '#e8d8c4', a, b, 0.2, 0.02);
      /* blanket: pivot at the foot end (x = 1.5), pulled towards the head by scaling; two foot bumps so that it reads as a body */
      const quilt = (c, c2, len, foot, R0) => { const g = new T.Group(); g.position.set(1.52, 0.6, -0.08); R.add(g); box(g, len, 0.24, 1.72, c, -len / 2, 0.06, 0, 0.11); const n = 9, m = M(c); for (let i = 0; i < n; i++) { const f = i / (n - 1), x = mix(foot, len - R0 * 0.62, f), rr = mix(0.3, R0, U.clamp(f * 1.3)); ball(g, rr, m, -x, mix(0.2, 0.3, f), 0.06, 1.25, 1, 1.12); } for (const k of [-1, 1]) ball(g, 0.2, m, -foot + 0.02, 0.34, 0.06 + k * 0.15, 1, 1.15, 1); const e = FAM.mesh(new T.TorusGeometry(R0 * 0.98, 0.075, 16, 40, PI), M(c2)); e.rotation.y = PI / 2; e.scale.set(1.14, 1, 1); e.position.set(-len + 0.12, 0.24, 0.06); g.add(e); return g; };
      const q1 = quilt('#5f8fb8', '#e9dcc8', 1.95, 0.9, 0.47), q2 = quilt('#5f8fb8', '#e9dcc8', 1.84, 0.6, 0.57);

      const sock = '#fffaf2', boy = (sp) => FAM.make('mama', { patch: false, spec: Object.assign({ shoe: sock }, sp) });
      const k2 = boy({ leg: 0.17, tor: 0.42, hip: 0.27, chest: 0.24, hr: 0.55, arm: 0.15, ar: 0.085 }), k4 = boy({}), k7 = boy({ leg: 0.44, tor: 0.6, hip: 0.29, chest: 0.27, hr: 0.66, arm: 0.235, ar: 0.09, es: 1.1 }), k9 = boy({ leg: 0.5, tor: 0.66, hip: 0.3, chest: 0.29, hr: 0.68, arm: 0.26, ar: 0.095, es: 1.08 });
      const son = boy({ leg: 0.6, tor: 0.84, hip: 0.35, chest: 0.36, hr: 0.75, arm: 0.33, ar: 0.115, es: 0.96, shorts: 0, bottom: '#3f4f78', cheek: 0.05, ey: -0.17 });
      const dad = FAM.make('dad'), old = FAM.make('dad', { hair: '#bdb7b0', spec: { brow: '#a39c94', top: '#8f8a6a', trim: '#7a7558', bottom: '#5a5560' } });
      const all = [k2, k4, k7, k9, son, dad, old]; for (const o of all) scene.add(o);
      const tv = new T.PointLight(FAM.col('#8fb4ff'), 0.8, 14, 1.5); tv.position.set(LIV, 1.4, 5); scene.add(tv); const bl = new T.PointLight(FAM.col('#ffc880'), 1, 9, 1.6); bl.position.set(BED + 1.8, 1.7, 0.2); scene.add(bl);
      return { scene, key, hemi, rest, S, lampM, q1, q2, k2, k4, k7, k9, son, dad, old, all, tv, bl };
    },
    update(t, s, { camera }) {
      const b = beatAt(t), { k2, k4, k7, k9, son, dad, old } = s, O = b === 'cover' || b === 's2' || b === 's3' || b === 's8' ? COR : b === 's4' || b === 's9' || b === 's10' ? BED : LIV;
      for (const o of s.all) { o.visible = false; } s.q1.visible = s.q2.visible = false; for (const o of s.all) o.userData.setExpr('normal');
      const put = (g, x, y, z, ry) => { if (g.parent !== s.scene) s.scene.add(g); g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); };
      const walk = (g, amp, w) => { for (const k of [0, 1]) g.children[k].rotation.x = amp * (k ? 1 : -1) * Math.sin(t * (w || 5)); };
      const total = (g) => g.userData.leg + g.userData.hy;
      /* lay a character along dir (unit, from feet to head) with the face turned up and towards the camera; head centre at p, in the space of parent */
      const lay = (g, parent, p, dir, face) => { if (g.parent !== parent) parent.add(g); g.visible = true; const Y = V3(...dir).normalize(), Z = V3(...(face || [0, 0.5, 0.86])); Z.addScaledVector(Y, -Z.dot(Y)).normalize(); const X = V3().crossVectors(Y, Z); g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X, Y, Z)); g.position.set(...p).addScaledVector(Y, -total(g)); return Y; };
      /* hand k of g goes to a world point */
      const handTo = (g, k, v) => { g.updateMatrixWorld(true); const q = g.userData.up.worldToLocal(v.clone()); return [k * q.x, q.y, q.z, 0.6, -0.8, 0]; };
      /* one eye open: children of the face group come in threes per eye (eye, closed line, brow) */
      const peek = (g, side, on) => { if (!on) return; const face = g.userData.fc || (g.userData.fc = (() => { let r = null; g.traverse((o) => { if (!r && o.isGroup && o.children.length >= 7 && o.children[0].isGroup && o.children[3] && o.children[3].isGroup && o.children[1].isMesh && o.children[2].isMesh) r = o; }); return r; })()); if (!face) { window.__nopeek = 1; return; } const i = side < 0 ? 0 : 3; face.children[i].visible = true; face.children[i + 1].visible = false; };
      const carry = (k, a, o) => { o = o || {}; const up = dad.userData.up, hr = k === k2 ? 0.55 : k === k4 ? 0.66 : 0.66, hp = [0.92 + (hr - 0.6) * 0.5, 0.9, 0.96]; const Y = lay(k, up, hp, [Math.cos(a), Math.sin(a), 0.05]); k.userData.tick(t, null, { down: true, head: [0.1, 0.1, 0.12], arm: { 1: [0.16, 0.22, 0.28], '-1': [0.12, 0.3, 0.3] } }); for (const i of [0, 1]) k.children[i].rotation.x = 0.1 * Math.sin(t * 5 + i);
        const L = total(k), pt = (y) => V3(...hp).addScaledVector(Y, y - L), p1 = pt(k.userData.leg + k.userData.sy * 0.75), p2 = pt(k.userData.leg * 0.55); dad.userData.tick(t + 0.4, null, { reach: 2.4, down: o.look > 0.5, head: [mix(0.04, 0.16, o.look || 0), mix(0, 0.14, o.look || 0), 0.02], arm: { 1: [p1.x + 0.1, p1.y - 0.27, p1.z + 0.14, 1, -0.9, 0], '-1': [-p2.x, p2.y - 0.1, p2.z + 0.22, 1, -0.7, 0] } }); walk(dad, 0.36); };
      const bob = 0.022 * Math.abs(Math.sin(t * 5)); s.S.position.z = -((t * 0.95) % 5); let dim = 0;
      if (O === COR && b !== 's8') {
        put(dad, COR - 0.35, bob, 0, 0); const k = b === 'cover' ? k4 : b === 's3' ? k7 : t < Y2[1] - 0.1 ? k2 : t < Y2[2] - 0.1 ? k4 : k7; carry(k, k === k2 ? 0.5 : 0.42, { look: b === 's3' ? ease(P3 - 0.5, P3 - 0.1, t) : 0 });
        if (b === 's3') peek(k7, 1, t > at('s3') + 0.7 && t < P3 - 0.25);
      } else if (b === 's8') {
        put(old, COR - 0.86, bob, 0, 0.08); put(son, COR + 0.86, 0.022 * Math.abs(Math.sin(t * 5 + 0.6)), 0, -0.08); const h = V3(COR + 0.0, 0.72, 0.34); old.userData.tick(t, null, { reach: 1.7, down: true, head: [0.14, 0.1, 0.06], arm: { 1: handTo(old, 1, h) } }); son.userData.tick(t, null, { reach: 1.7, head: [0.05, -0.28, 0.02], arm: { '-1': handTo(son, -1, h) } }); walk(old, 0.28); walk(son, 0.28);
      } else if (b === 's1') {
        const lk = ease(TM('s1', 0, 0.5) - 0.3, TM('s1', 0, 0.5) + 0.3, t); put(dad, LIV - 0.9, FAM.seat(dad, 0.52), -0.15, 0.06); dad.userData.tick(t, null, { legs: 'sit', head: [0.04 + 0.1 * lk, 0.6 * lk, 0], arm: { 1: [0.34, 0.14, 0.3], '-1': [0.34, 0.14, 0.3] } }); put(k4, LIV + 0.86, FAM.seat(k4, 0.52), -0.2, -0.06); k4.userData.tick(t, null, { legs: 'sit', down: true, head: [0.2 + 0.02 * Math.sin(t * 1.8), -0.1, 0.2], arm: { 1: [0.22, 0.12, 0.26], '-1': [0.22, 0.12, 0.26] } });
      } else if (b === 's5') {
        const up = ease(at('s5') + 0.5, at('s5') + 1.2, t), go = U.clamp((t - at('s5') - 1.5) / (end('s5') - 0.3 - at('s5') - 1.5)), tn = ease(at('s5') + 1.2, at('s5') + 1.7, t);
        put(dad, LIV - 0.9, FAM.seat(dad, 0.52), -0.15, 0.06); dad.userData.tick(t, null, { legs: 'sit', head: [0.02, mix(0.05, 0.62, ease(at('s5') + 0.8, at('s5') + 1.5, t)), 0], arm: { 1: [0.34, 0.14, 0.3], '-1': [0.34, 0.14, 0.3] } });
        put(k9, LIV + 0.86 + go * 3.2, mix(FAM.seat(k9, 0.52), 0, up) + 0.14 * Math.sin(up * PI) * 0.3, mix(-0.2, 0.75, up), 1.35 * tn); k9.userData.tick(t, null, { legs: up < 0.45 ? 'sit' : 'stand', head: [0.1, 0, 0.05] }); if (go > 0) walk(k9, 0.4, 6.5);
      } else if (b === 's6') {
        const a = ease(N6 - 0.6, N6 + 0.4, t); put(dad, LIV - 0.9, FAM.seat(dad, 0.52), -0.15, 0.06); dad.userData.tick(t, null, { legs: 'sit', down: a > 0.6, head: [mix(0.02, 0.26, a), mix(0.0, 0.1, a), 0.02], arm: { 1: [mix(0.34, 0.28, a), mix(0.14, 0.32, a), mix(0.3, 0.5, a)], '-1': [mix(0.34, 0.28, a), mix(0.14, 0.32, a), mix(0.3, 0.5, a)] } });
      } else if (b === 's7') {
        put(old, LIV - 0.7, FAM.seat(old, 0.52), -0.15, 0.04); old.userData.tick(t, null, { legs: 'sit', down: true, head: [0.24 + 0.025 * Math.sin(t * 1.6), -0.08, -0.12], arm: { 1: [0.3, 0.14, 0.3], '-1': [0.3, 0.14, 0.3] } });
        const t0 = at('s7') + 0.7, w = ease(t0, t0 + 1.7, t), r = ease(t0 + 1.7, t0 + 2.3, t); put(son, LIV + mix(3.6, 1.25, w), 0, 0.62, mix(-1.3, -0.72, ease(t0 + 1.2, t0 + 1.9, t))); son.userData.tick(t, null, { reach: 2 }); const sh = V3(LIV - 0.34, 1.0, 0.24), q = handTo(son, -1, sh), h0 = [0.5, 0.18, 0.12, 0.6, -0.8, 0]; son.userData.tick(t, null, { reach: 2, head: [0.14 * r, -0.12, 0], arm: { '-1': q.map((v, i) => mix(h0[i], v, r)) } }); if (w > 0.01 && w < 0.99) walk(son, 0.4, 6.5);
      } else {
        const isOld = b !== 's4', who = isOld ? old : k7, w = isOld ? son : dad, Q = isOld ? s.q2 : s.q1, hp = isOld ? [BED - 1.16, 1.27, 0.0] : [BED - 1.16, 1.18, 0.0]; lay(who, s.scene, hp, [-1, isOld ? 0.2 : 0.24, 0], [0, 0.62, 0.78]);
        const c0 = b === 's4' ? C4 - 0.3 : b === 's9' ? C9 - 0.1 : -9, cv = b === 's10' ? 1 : ease(c0, c0 + 1.2, t), off = b === 's4' ? O4 : O9; dim = b === 's10' ? 1 : ease(off + (isOld ? 0.45 : 0.3), off + (isOld ? 0.75 : 0.6), t);
        who.userData.tick(t, null, { down: true, head: [0.06, isOld ? 0.1 : 0, 0], arm: { 1: [who.userData.sx + 0.06, 0.08, 0.06], '-1': [who.userData.sx + 0.06, 0.08, 0.06] } }); Q.visible = true; const sx = mix(0.3, 1, cv); Q.scale.set(sx, 1, 1); Q.position.x = 1.52;
        const edge = BED + 1.52 - (isOld ? 1.84 : 1.95) * sx, wx = Math.max(edge + 0.34, BED - 0.42), lv = b === 's10' ? ease(at('s10') + 0.1, at('s10') + 1.3, t) : 0; put(w, mix(wx, BED + 3.4, lv), 0, -1.32, lv > 0 ? 1.3 : 0); w.userData.tick(t, null, { reach: 2 });
        const hold = 1 - ease(c0 + 1.35, c0 + 1.8, t), hy = 1.05; w.userData.tick(t, null, { reach: 2, down: hold > 0.5, head: [lv > 0 ? 0 : 0.2, lv > 0 ? 0 : -0.2, 0], arm: hold > 0.02 && b !== 's10' ? { 1: handTo(w, 1, V3(edge + 0.62, hy, -0.55)), '-1': handTo(w, -1, V3(edge + 0.12, hy, -0.55)) } : undefined }); if (lv > 0 && lv < 1) walk(w, 0.36, 6);
        if (b === 's10') { w.visible = false; peek(old, -1, t > E10); };
      }
      const liv = O === LIV, bd = O === BED; s.tv.visible = liv; s.tv.intensity = 0.62 + 0.1 * Math.sin(t * 3.1) + 0.07 * Math.sin(t * 7.7 + 1); s.bl.visible = bd; s.bl.intensity = 0.95 * (1 - dim); s.lampM.color.copy(FAM.col('#ffe0a0')).lerp(FAM.col('#6b76a8'), dim);
      s.hemi.color.copy(FAM.col(liv || (bd && dim > 0.5) ? '#d6d8f2' : '#ffe9d2')); s.hemi.intensity = liv ? 0.58 : bd ? mix(0.58, 0.46, dim) : 0.62; s.key.color.copy(FAM.col(bd && dim > 0.5 ? '#bccaff' : '#ffe2bc')); s.key.intensity = liv ? 0.5 : bd ? mix(0.6, 0.42, dim) : 0.72; s.rest.forEach((l, i) => (l.intensity = i ? 0.4 : 0.16));
      s.key.position.set(O - 2.6, 6.2, 6); s.key.target.position.set(O, 0.6, 0); VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#8f9cc4', '#8d6650'],
    hud(g, t) {
      const b = beatAt(t); if (b !== 's2') return; if (t > Y2[3] - 0.1) return; const i = t < Y2[1] - 0.1 ? 0 : t < Y2[2] - 0.1 ? 1 : 2, t0 = i ? Y2[i] - 0.1 : at('s2') + 0.2, a = U.clamp((t - t0) / 0.2) * U.clamp((end('s2') - t) / 0.25); if (a <= 0) return;
      g.save(); g.globalAlpha = a; g.font = '800 92px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = '#1c1830'; const x = 530, y = 450; g.strokeText(['2 ขวบ', '4 ขวบ', '7 ขวบ'][i], x, y); g.fillStyle = '#ffe08a'; g.fillText(['2 ขวบ', '4 ขวบ', '7 ขวบ'][i], x, y); g.restore();
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.1, y: 330, instant: true, lines: [[72, ['อุ้มลูกครั้งสุดท้าย', '#fff']], [92, ['คือคืนไหน?', '#ffe08a']]] },
      { t0: at('s1') + 0.1, t1: end('s1') - 0.1, y: 330, lines: [[66, ['ลูกชอบหลับหน้าทีวี', '#fff']], [66, ['พ่ออุ้มไปส่งที่เตียง', '#ffe08a']]] },
      { t0: Y2[3] - 0.05, t1: end('s2') - 0.05, y: 330, lines: [[76, ['แต่พ่อก็ยังอุ้ม', '#fff']]] },
      { t0: at('s3') + 0.1, t1: P3 - 0.1, y: 330, lines: [[66, ['บางคืน พ่อรู้ว่า', '#fff']], [66, ['ลูกไม่ได้หลับหรอก', '#ffe08a']]] },
      { t0: P3, t1: end('s3') - 0.1, y: 330, lines: [[66, ['แต่ก็อุ้มไปส่งอยู่ดี', '#fff']]] },
      { t0: at('s4') + 0.1, t1: end('s4') - 0.1, y: 330, lines: [[66, ['คืนหนึ่ง', '#fff']], [66, ['เหมือนทุกคืน', '#ffe08a']]] },
      { t0: at('s5') + 0.1, t1: end('s5') - 0.1, y: 330, lines: [[66, ['คืนต่อมา', '#fff']], [66, ['ลูกเดินไปนอนเอง', '#ffe08a']]] },
      { t0: at('s6') + 0.1, t1: N6 - 0.15, y: 330, lines: [[66, ['หลายเดือนผ่านไป', '#fff']], [66, ['ถึงเพิ่งนึกได้', '#fff']]] },
      { t0: N6 - 0.05, t1: end('s6') - 0.1, y: 330, lines: [[66, ['คืนนั้น', '#fff']], [76, ['คือครั้งสุดท้าย', '#ffe08a']]] },
      { t0: at('s7') + 0.1, t1: end('s7') - 0.1, y: 330, lines: [[66, ['หลายปีต่อมา', '#fff']], [66, ['คนที่หลับหน้าทีวี คือพ่อ', '#ffe08a']]] },
      { t0: at('s8') + 0.1, t1: end('s8') - 0.1, y: 330, lines: [[66, ['ลูกจูงพ่อไปส่งที่เตียง', '#fff']], [66, ['ทางเดินเดิม', '#ffe08a']]] },
      { t0: at('s10') + 0.25, t1: end('s10') - 0.1, y: 330, lines: [[66, ['คืนนี้', '#fff']], [70, ['พ่อก็ไม่ได้หลับเหมือนกัน', '#ffe08a']]] },
    ],
    trans: ['s1', 's2', 's4', 's5', 's7', 's8', 's9'].map((x) => ({ t: at(x) - 0.35, dur: 0.7, type: 'iris', color: '#1a1836' })),
    audio: [[0.3, 'stp', { n: 6 }], [at('s2') + 0.4, 'stp', { n: Math.floor((end('s3') - at('s2') - 0.6) / 0.63) }], [Y2[1] - 0.1, 'softpop'], [Y2[2] - 0.1, 'softpop'], [C4 - 0.2, 'cloth'], [O4 + 0.35, 'sw'], [at('s5') + 1.6, 'stp', { n: 4 }], [at('s7') + 0.8, 'stp', { n: 3 }], [at('s8') + 0.4, 'stp', { n: 6 }], [C9, 'cloth'], [O9 + 0.5, 'sw'], [at('s10') + 0.1, 'stp', { n: 3 }]],
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, DUR - 1.4, Object.assign({}, CK.MUSIC.WARM, { bpm: 70, mv: 0.028, bv: 0.026, shk: 0, rel: 0.9 }))],
  });
})();
