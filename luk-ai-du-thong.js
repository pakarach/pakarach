/* พ่อแม่หัวจะปวด — ลูกไอ อย่าฟังแค่เสียง ให้ดูที่ท้อง (info, format สัญญาณที่ต้องไปหาหมอ, voice Laomedeia, kit-family; 29 Dec 2026)
   Sources: WHO Pocket Book of Hospital Care for Children 2013, NBK154448 (count 1 min when calm; fast = under 2 months >= 60, 2-11 months >= 50, 1-5 years >= 40; lower chest wall indrawing); WHO IMCI, NBK143752 (indrawing = lower chest wall goes in when the child breathes in); NHS Manchester (MFT) Bronchiolitis leaflet, June 2026 (blue lips, grunting / tummy sucking in under the ribs, pauses, floppy or difficult to wake = emergency).
   Counting demo is real: 24 and 48 breaths a minute, 10 s. Teal = calm, orange = fast.
   Build: node build.js luk-ai-du-thong.js luk-ai-du-thong.html --kit clay,family --title "ลูกไอ ให้ดูที่ท้อง" --data reel=docs/family/safe.json --data vo=vo-luk-ai-du-thong.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 4.2], ['s1', 7], ['s2', 18], ['s3', 8], ['s4', 13], ['s5', 8], ['s6', 11], ['s7', 18], ['s8', 12.5], ['s9', 8], ['end', 1.6]];
  if (DATA.vo) { const add = { s2: 10.3, s3: 0.5, s4: 0.4, s6: 0.5, s7: 1.0, s8: 0.8, s9: 1.0 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.7 + (add[id] || 0.1); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : at(id) + B.dur(id) * f);
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const HM = 0, A = 40, N = 80, D = 120;
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's9';
  const B1 = TM('s1', 1, 0.6), A2 = TM('s2', 0, 0.1), G = TM('s2', 2, 0.4) + 0.1, G2 = G + 10, L3 = TM('s3', 0, 0.05), R3 = TM('s3', 1, 0.2), M3 = TM('s3', 2, 0.45), X3 = TM('s3', 3, 0.7), Y3 = TM('s3', 4, 0.85), R4 = [0, 1, 2].map((i) => TM('s4', i, 0.25 + i * 0.3)), A5 = TM('s5', 0, 0.02), B5 = TM('s5', 1, 0.3), C5 = TM('s5', 2, 0.55), N6 = TM('s6', 1, 0.25), I6 = TM('s6', 2, 0.52), Z6 = TM('s6', 3, 0.82), R7 = [0, 1, 2, 3, 4].map((i) => TM('s7', i, 0.35 + i * 0.13)), R8 = [0, 1, 2].map((i) => TM('s8', i, 0.05 + i * 0.3)), A9 = TM('s9', 0, 0.25), B9 = TM('s9', 1, 0.6);
  /* breaths: phase 0 at G, one breath per whole number, counted at the top of the belly */
  const ph = (t, r) => (t - G) * r / 60, br = (t, r) => 0.5 - 0.5 * Math.cos(2 * PI * ph(t, r)), cnt = (t, r, n) => U.clamp(Math.floor(ph(t, r) + 0.5), 0, n);
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const SHOTS = [
    [0, end('cover'), FW(N + 0.1, 0.2, 4.7, 2.85, 0.1), FW(N + 0.1, 0.2, 4.55, 2.80, 0.1)],
    [at('s1'), end('s1'), FW(HM, 0.2, 4.75, 2.85, 0.1), FW(HM, 0.2, 4.6, 2.80, 0.1)],
    [at('s2'), end('s2'), FW(HM, 0.2, 4.6, 2.80, 0.1), FW(HM, 0.2, 4.5, 2.75, 0.1)],
    [at('s3'), end('s3'), FW(HM, 0.2, 4.5, 2.75, 0.1), FW(HM, 0.2, 4.5, 2.75, 0.1)],
    [at('s4'), end('s4'), FW(N + 0.1, 0.2, 5.0, 4.05, 0.1), FW(N + 0.1, 0.2, 4.9, 4.00, 0.1)],
    [at('s5'), end('s5'), FW(N + 0.1, 0.2, 4.9, 3.70, 0.1), FW(N + 0.1, 0.2, 4.8, 3.65, 0.1)],
    [at('s6'), end('s6'), FW(D, 0.2, 5.0, 3.05, 0.1), FW(D, 0.2, 4.8, 3.00, 0.1)],
    [at('s7'), end('s7'), FW(A, 0.2, 5.0, 3.90, 0.08), FW(A, 0.2, 4.9, 3.85, 0.08)],
    [at('s8'), end('s8'), FW(A, 0.2, 4.9, 3.10, 0.08), FW(A, 0.2, 4.8, 3.05, 0.08)],
    [at('s9'), end('s9'), FW(N + 0.1, 0.2, 5.0, 3.05, 0.1), FW(N + 0.1, 0.2, 4.6, 2.90, 0.1)],
  ];
  const CAM = []; for (const [a, b, p, q] of SHOTS) CAM.push(Object.assign({ t: a }, p), Object.assign({ t: b - 0.001 }, q));
  let CAMR = null; const wl = (o, x, y, z) => { const v = V3(x, y, z); o.localToWorld(v); v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; };
  const CALM = '#2f8f7a', FAST = '#d9682b', RED = '#c93a45';

  const au = () => VE.audio;
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.05 }));
  VE.registerSfx('bl', (t) => au().tone(t, 392, 0.12, { f2: 330, vol: 0.06 }));
  VE.registerSfx('brr', (t) => au().tone(t, 784, 0.07, { f2: 660, vol: 0.045 }));

  /* belly swell: every clothing mesh of the torso follows the same bulge */
  const swell = (g, v, amp) => { const ud = g.userData; if (!ud.sw) ud.sw = ud.up.children.filter((o) => o.isMesh && o.position.lengthSq() === 0 && o.geometry.attributes.position).map((o) => [o, o.geometry.attributes.position.array.slice()]); const H = ud.sy / 0.84;
    for (const [o, a] of ud.sw) { const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const y = a[i * 3 + 1], q = (y - H * 0.4) / (H * 0.36), f = Math.exp(-q * q * q * q) * v * amp, z = a[i * 3 + 2]; p.array[i * 3] = a[i * 3] * (1 + 0.3 * f); p.array[i * 3 + 2] = z > 0 ? z * (1 + f) : z; } p.needsUpdate = true; o.geometry.computeVertexNormals(); } };

  VE.run({
    DUR, file: 'luk-ai-du-thong', title: 'ลูกไอ ให้ดูที่ท้อง', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'เรื่องต้องรู้', icon: 'heart', color: '#ff8fab', bg: ['#e4ecf3', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(40,30,50,.34)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene); scene.add(key.target); const hemi = scene.children.find((o) => o.isHemisphereLight);
      const M = (c) => (typeof c === 'string' ? FAM.mat(c, 0.75) : c);
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 48), M(c)); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, M(c), a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const room = (x, wall, floor, wain) => { const g = new T.Group(); g.position.x = x; scene.add(g); const w = new T.Mesh(new T.PlaneGeometry(18, 12), FAM.mat(wall, 0.95)); w.position.set(0, 6, -1.9); w.receiveShadow = true; g.add(w); box(g, 18, 0.9, 0.06, wain, 0, 0.45, -1.87, 0.02); box(g, 18, 0.09, 0.1, '#fff6ea', 0, 0.93, -1.84, 0.03); const f = new T.Mesh(new T.PlaneGeometry(18, 18), FAM.mat(floor, 0.88)); f.rotation.x = -PI / 2; f.position.set(0, 0, 7); f.receiveShadow = true; g.add(f); return g; };
      const win = (p, x, y, c) => { const g = new T.Group(); g.position.set(x, y, -1.86); p.add(g); const sky = new T.Mesh(new T.PlaneGeometry(1.3, 1.4), new T.MeshBasicMaterial({ color: FAM.col(c) })); g.add(sky); for (const [w, h, a, b] of [[1.5, 0.12, 0, 0.74], [1.6, 0.14, 0, -0.74], [0.12, 1.5, -0.7, 0], [0.12, 1.5, 0.7, 0], [0.06, 1.4, 0, 0], [1.4, 0.06, 0, 0]]) box(g, w, h, 0.1, '#fff6ea', a, b, 0.04, 0.02); return sky; };
      /* bed seen from the side: d = 1 the feet point right, -1 left. Mattress top y 0.56, headboard at local x -1.0, child sits at -0.42, legs stretched out in view (Dan: hidden legs looked amputated), blanket folded at the foot end */
      const bed = (p, x, d, wood, blanket) => { const g = new T.Group(); g.position.set(x, 0, -0.2); p.add(g); const W = 1.96; box(g, 0.14, 1.45, 1.5, wood, -d * 0.98, 0.72, 0, 0.06); box(g, W, 0.28, 1.46, wood, 0, 0.26, 0, 0.08); box(g, W - 0.06, 0.2, 1.4, '#e9dcc8', 0, 0.46, 0, 0.09); const pl = box(g, 0.26, 0.7, 1.05, '#f6e6cf', -d * 0.8, 0.9, 0, 0.12); pl.rotation.z = d * 0.12; box(g, 0.3, 0.13, 1.5, blanket, d * 0.82, 0.61, 0, 0.06); box(g, 0.28, 0.12, 1.46, blanket, d * 0.82, 0.72, 0, 0.06); return g; };

      const H = room(HM, '#a9c4dc', '#b98560', '#86a9c9'); bed(H, -1.03, 1, '#b0744c', '#5fae97'); bed(H, 1.03, -1, '#b0744c', '#e08a55'); box(H, 0.8, 0.62, 0.06, '#fff6ea', 0, 2.05, -1.86, 0.04); box(H, 0.66, 0.48, 0.05, '#7fb0a0', 0, 2.05, -1.83, 0.03); ball(H, 0.12, '#f2c14e', 0.08, 2.1, -1.8, 1, 1, 0.2);
      const F = room(N, '#f0c79a', '#a9694b', '#dda26b'); bed(F, -0.95, 1, '#9a5f3e', '#5b8fc4'); const sky = win(F, 0.05, 2.35, '#bfe3f5');
      const L = room(A, '#b5cdb0', '#b98560', '#8fb189'); cyl(L, 2.5, 2.5, 0.03, '#e6b65a', 0, 0.016, 0.3);
      const Q = room(D, '#8fb0cf', '#c18f62', '#7295ba'); box(Q, 4.7, 0.5, 1.2, '#b0744c', 0, 0.25, 0.2, 0.06);

      /* two plain wooden dolls with arms and legs, sitting on a bench: only the torso moves. a = angle from the front, y 0..1.45 */
      const NU = 72, NV = 60, prof = new T.SplineCurve([[0.40, 0], [0.47, 0.18], [0.48, 0.4], [0.51, 0.65], [0.55, 0.92], [0.52, 1.15], [0.38, 1.32], [0.15, 1.42]].map((q) => new T.Vector2(q[1], q[0]))), PR = []; { const pts = prof.getPoints(300); for (let j = 0; j <= NV; j++) { const y = 1.42 * j / NV; let b = pts[0]; for (const q of pts) if (Math.abs(q.x - y) < Math.abs(b.x - y)) b = q; PR.push([y, b.y]); } }
      const arch = (a) => 0.86 - 0.34 * Math.pow(Math.abs(Math.sin(a)), 0.9), cw = FAM.col('#dda873'), cr = FAM.col('#f2cb9a'), cd = FAM.col('#a8452f');
      const torso = () => { const n = (NU + 1) * (NV + 1), geo = new T.BufferGeometry(), idx = []; geo.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(n * 3), 3)); geo.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(n * 3), 3)); for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + 1, c = a + NU + 1, d = c + 1; idx.push(a, b, c, b, d, c); } geo.setIndex(idx); const o = FAM.mesh(geo, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 })); o.frustumCulled = false;
        o.userData.set = (v, bad) => { const p = geo.attributes.position.array, c = geo.attributes.color.array; let k = 0; for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const a = -PI + 2 * PI * i / NU, [y, r0] = PR[j], fr = Math.max(0, Math.cos(a)), yc = arch(a), up = U.clamp((y - yc) / 0.05) * U.clamp((1.24 - y) / 0.1), rib = up * (0.5 + 0.5 * Math.cos((y - yc - 0.05) / 0.135 * 2 * PI)) * Math.pow(fr, 0.35) * U.clamp((Math.abs(Math.sin(a)) - 0.1) / 0.12); let r = r0 + 0.022 * rib;
            const gq = (y - (yc - 0.1)) / 0.085, dent = bad ? Math.exp(-gq * gq) * Math.pow(fr, 0.5) * v : 0, bq = (y - 0.38) / 0.26, bel = Math.exp(-bq * bq) * fr * v * (bad ? 0.03 : 0.2); r += bel + 0.02 * v * up * fr - 0.17 * dent;
            p[k] = Math.sin(a) * r * 1.12; p[k + 1] = y; p[k + 2] = Math.cos(a) * r * 0.86; const m = 0.6 * rib, dd = Math.min(1, dent * 0.75); for (const [q, h] of [[0, 'r'], [1, 'g'], [2, 'b']]) c[k + q] = mix(mix(cw[h], cr[h], m), cd[h], dd); k += 3; } geo.attributes.position.needsUpdate = geo.attributes.color.needsUpdate = true; geo.computeVertexNormals(); }; return o; };
      const doll = (x, ry, col) => { const g = new T.Group(); g.position.set(x, 0.5, 0.45); Q.add(g); cyl(g, 0.52, 0.54, 0.1, col, 0, 0.05, -0.2); const b = new T.Group(); b.position.y = 0.1; b.rotation.y = ry; g.add(b); const o = torso(); b.add(o); const w = FAM.mat('#dda873', 0.6); cyl(b, 0.13, 0.15, 0.2, w, 0, 1.45, 0); ball(b, 0.46, w, 0, 1.93, 0.02, 1, 0.98, 0.95); const tube = (a, c, q) => { const A0 = V3(...a), C = V3(...c), m = FAM.mesh(new T.CylinderGeometry(q, q, A0.distanceTo(C), 24), w); m.position.copy(A0).add(C).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), C.clone().sub(A0).normalize()); b.add(m); ball(b, q * 1.12, w, ...c); }; for (const k of [-1, 1]) { ball(b, 0.15, w, k * 0.58, 1.12, 0); tube([k * 0.58, 1.12, 0], [k * 0.76, 0.74, -0.04], 0.085); tube([k * 0.76, 0.74, -0.04], [k * 0.74, 0.34, 0.1], 0.075); ball(b, 0.11, w, k * 0.74, 0.27, 0.12, 0.9, 1.1, 0.8); tube([k * 0.22, 0.13, 0.1], [k * 0.24, 0.13, 0.64], 0.13); tube([k * 0.24, 0.13, 0.64], [k * 0.24, -0.46, 0.66], 0.11); ball(b, 0.14, w, k * 0.24, -0.5, 0.74, 0.95, 0.65, 1.5); } return { g, b, o }; };
      const d0 = doll(-1.18, 0.3, '#5fae97'), d1 = doll(1.18, -0.3, '#e08a55');

      const phone = FAM.box(0.24, 0.42, 0.04, '#3b3a48', 0.04), phone2 = FAM.box(0.24, 0.42, 0.04, '#3b3a48', 0.04);
      const mom = FAM.make('mom'), dad = FAM.make('dad'), nana = FAM.make('nana');
      const kb = FAM.make('mama', { hair: '#5a3826', spec: { stripe: '#e87a35', trim: '#d9682b', bottom: '#8a5a3c', brow: '#5a3826', shoe: '#fff6ea' } }), kg = FAM.make('mama', { hair: '#3a2c2c', spec: { stripe: '#3fa58c', trim: '#2f8f7a', bottom: '#4d6fa3', brow: '#3a2c2c', shoe: '#fff6ea' } });
      for (const o of [mom, dad, nana, kb, kg]) { o.rotation.order = 'YXZ'; scene.add(o); }
      /* the kit's standing legs are too short to stretch out on a bed: own legs, thigh in the trouser colour, bare shin and foot */
      const longLegs = (g, c, L) => { g.children[0].visible = g.children[1].visible = false; const y = g.userData.leg - 0.0, p = FAM.mat(c, 0.86), sk = FAM.mat('#f6c6a4', 0.62); for (const k of [-1, 1]) { const q = new T.Group(); q.position.set(k * 0.14, y, 0.04); q.rotation.y = k * 0.09; g.add(q); const seg = (r0, r1, z0, z1, m) => { const o = FAM.mesh(new T.CylinderGeometry(r1, r0, z1 - z0, 28), m); o.rotation.x = PI / 2; o.position.z = (z0 + z1) / 2; q.add(o); }; seg(0.135, 0.125, 0, L * 0.5, p); const cf = FAM.mesh(new T.TorusGeometry(0.112, 0.022, 12, 28), p); cf.position.z = L * 0.5; q.add(cf); seg(0.09, 0.075, L * 0.45, L, sk); const f = FAM.ball(1, sk, 0.082, 0.135, 0.075); f.position.set(0, 0.045, L + 0.02); q.add(f); } };
      longLegs(nana, '#f4cf62', 0.6); longLegs(kb, '#8a5a3c', 0.72); longLegs(kg, '#4d6fa3', 0.72);
      mom.userData.up.add(phone); phone.position.set(0, 0.42, 0.52); phone.rotation.x = -0.5; dad.userData.up.add(phone2);
      return { key, hemi, sky, mom, dad, nana, kb, kg, phone, phone2, d0, d1, blue: FAM.col('#bfe3f5'), night: FAM.col('#2c3f78') };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), { mom: M, dad: F, nana: K, kb: KB, kg: KG } = s, O = b === 's1' || b === 's2' || b === 's3' ? HM : b === 's6' ? D : b === 's7' || b === 's8' ? A : N;
      for (const o of [M, F, K, KB, KG, s.phone, s.phone2]) o.visible = false; for (const g of [M, F, K, KB, KG]) g.userData.setExpr('normal');
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); };
      const side = (g) => { const a = [g.userData.sx + 0.1, 0.16, -0.14, 1, 0, -0.8]; return { 1: a, '-1': a }; };
      const cough = (t0) => { const x = t - t0; return x > 0 && x < 0.75 ? Math.pow(Math.abs(Math.sin(x / 0.75 * 2 * PI)), 0.8) : 0; };
      const hold = { 1: [0.13, 0.36, 0.46], '-1': [0.13, 0.36, 0.46] }, SY = 0.58;
      if (O === HM) {
        [[KG, -1.42, 1.2, 24, 0], [KB, 1.42, -1.2, 48, 0.45]].forEach(([g, x, ry, r, dl]) => { put(g, HM + x, FAM.seat(g, SY), -0.2, ry); const c = b === 's1' ? Math.max(cough(at('s1') + 0.5 + dl), cough(TM('s1', 0, 0.35) + dl)) : 0; g.userData.tick(t, null, { legs: 'sit', open: c > 0.35, head: [0.02 + 0.12 * c, -ry * 0.62, 0], arm: side(g) }); swell(g, br(t, r), 0.78); });
      } else if (O === N) {
        const c = b === 'cover' ? Math.max(cough(0.35), cough(1.5)) : 0, nap = b !== 'cover'; put(K, N - 1.32, FAM.seat(K, SY), -0.2, 1.15); K.userData.tick(t, null, { legs: 'sit', down: nap, open: c > 0.35, head: [nap ? 0.13 : 0.02 + 0.12 * c, nap ? -0.6 : -0.7, nap ? 0.06 : 0], arm: side(K) }); swell(K, br(t, 26), 0.78);
        put(M, N + 1.36, 0, 0.0, -0.32); const ph0 = b === 's4' || b === 's5' || b === 's9'; s.phone.visible = ph0; M.userData.tick(t, null, { head: [0.16, -0.26, 0.03], arm: ph0 ? hold : undefined });
      } else if (O === A) {
        put(M, A - 1.0, 0, 0, 0.18); put(F, A + 1.0, 0, 0, -0.18); const lk = b === 's8'; M.userData.tick(t, null, { head: [0.02, lk ? 0.05 : 0.22, 0.03] });
        s.phone2.visible = true; s.phone2.position.set(0, 0.45, 0.53); s.phone2.rotation.set(-0.5, 0, 0); F.userData.tick(t, null, { talk: !lk && t > at('s7') + 0.8 && t < R7[0] - 0.8, head: [0.14, lk ? -0.06 : -0.02, 0.02], arm: { 1: [0.13, 0.39, 0.47], '-1': [0.13, 0.39, 0.47] } });
      }
      s.d0.o.userData.set(br(t, 24), false); s.d1.o.userData.set(br(t, 30), true);
      const dk = b === 's9' ? 1 : 0; s.sky.material.color.copy(dk ? s.night : s.blue); s.hemi.intensity = dk ? 0.5 : 0.72; s.hemi.color.copy(FAM.col(dk ? '#c3cdf5' : '#fff6ea'));
      s.key.position.set(O - 3.6, 6.2, 6); s.key.target.position.set(O, 0.6, 0); s.key.intensity = dk ? 0.55 : 0.93; VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#a9c4dc', '#b98560'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const pill = (str, x, y, a, o) => { if (a <= 0) return; o = o || {}; g.save(); g.globalAlpha = U.clamp(a); g.font = '600 ' + (o.fs || 46) + 'px Kanit,sans-serif'; const w = g.measureText(str).width + 52, h = (o.fs || 46) * 1.75; g.shadowColor = 'rgba(40,20,10,.25)'; g.shadowBlur = 12; g.shadowOffsetY = 4; g.fillStyle = o.bg || '#fffaf2'; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = o.fg || '#3b2a20'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const fd = (t0, t1) => U.clamp((t - t0) / 0.25) * U.clamp((t1 - t) / 0.2);
      const mark = (ok, x, y, r) => { if (r <= 1) return; g.save(); g.translate(x, y); g.fillStyle = ok ? '#2f9e6e' : '#d8404f'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = r * 0.26; g.lineCap = g.lineJoin = 'round'; g.beginPath(); if (ok) { g.moveTo(-r * 0.45, 0); g.lineTo(-r * 0.1, r * 0.36); g.lineTo(r * 0.48, -r * 0.34); } else { g.moveTo(-r * 0.38, -r * 0.38); g.lineTo(r * 0.38, r * 0.38); g.moveTo(r * 0.38, -r * 0.38); g.lineTo(-r * 0.38, r * 0.38); } g.stroke(); g.restore(); };
      const ring = (x, y, rx, ry, col, a) => { if (a <= 0) return; g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 9; g.lineCap = 'round'; g.setLineDash([26, 20]); g.lineDashOffset = -t * 40; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.stroke(); g.restore(); };
      const arrow = (x0, y0, x1, y1, col, a) => { if (a <= 0.02) return; const an = Math.atan2(y1 - y0, x1 - x0); g.save(); g.globalAlpha = a; g.strokeStyle = g.fillStyle = col; g.lineWidth = 15; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - 20 * Math.cos(an), y1 - 20 * Math.sin(an)); g.stroke(); g.translate(x1, y1); g.rotate(an); g.beginPath(); g.moveTo(8, 0); g.lineTo(-30, -24); g.lineTo(-30, 24); g.fill(); g.restore(); };
      const table = (title, rows, y, col, foot, fs) => { const RH = 82, h = 112 + rows.length * RH + (foot ? 46 : 0), x = 110, w = 840, a0 = fd(at(b) + 0.15, end(b)); if (a0 <= 0) return; g.save(); g.globalAlpha = a0; g.shadowColor = 'rgba(20,40,50,.3)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.fillStyle = '#fffaf2'; g.beginPath(); g.roundRect(x, y, w, h, 38); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col; g.beginPath(); g.roundRect(x, y, w, 90, [38, 38, 0, 0]); g.fill(); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.font = '800 46px Kanit,sans-serif'; g.fillText(title, x + w / 2, y + 48);
        rows.forEach(([l, r, tt, c], i) => { const a = U.clamp((t - tt) / 0.25); if (a <= 0) return; g.globalAlpha = a0 * a; const yy = y + 142 + i * RH; g.fillStyle = c || col; if (r) { g.font = '600 ' + (fs || 42) + 'px Kanit,sans-serif'; g.fillStyle = '#3b2020'; g.textAlign = 'left'; g.fillText(l, x + 38, yy); g.fillStyle = c || col; g.font = '800 ' + (fs || 42) + 'px Kanit,sans-serif'; g.textAlign = 'right'; g.fillText(r, x + w - 38, yy); } else { g.beginPath(); g.arc(x + 58, yy - 2, 15, 0, 7); g.fill(); g.fillStyle = '#3b2020'; g.font = '600 46px Kanit,sans-serif'; g.textAlign = 'left'; g.fillText(l, x + 98, yy); } }); if (foot) { g.globalAlpha = a0; g.fillStyle = '#7a6a60'; g.font = '500 30px Kanit,sans-serif'; g.textAlign = 'center'; g.fillText(foot, x + w / 2, y + h - 32); } g.restore(); };
      const belly = (o) => wl(o.userData.up, 0, o.userData.sy * 0.44, 0.14), LX = 296, RX = 784;
      if (b === 'cover') { const [x, y] = belly(S.nana); ring(x, y, 98, 80, '#ffe08a', 1); }
      if (b === 's1') { pill('3 ขวบ', LX, 650, fd(at('s1') + 0.6, end('s1')), { fs: 44 }); pill('3 ขวบ', RX, 650, fd(at('s1') + 0.8, end('s1')), { fs: 44 }); }
      if (b === 's2' || b === 's3') { const go = t >= G, n1 = cnt(t, 24, 4), n2 = cnt(t, 48, 8), a = b === 's2' ? fd(G - 0.3, 1e9) : fd(0, end('s3')), m = b === 's3' && t > X3 - 0.1, m2 = b === 's3' && t > Y3 - 0.1;
        [[LX, n1, CALM, 24, m, m ? '24 ครั้ง/นาที' : '4 ครั้ง'], [RX, n2, FAST, 48, m2, m2 ? '48 ครั้ง/นาที' : '8 ครั้ง']].forEach(([x, n, c, r, done, txt]) => { const pk = go && t < G2 ? Math.exp(-Math.pow(((ph(t, r) + 0.5) % 1) * 4, 2)) : 0; if (b === 's2') pill(String(n), x, 660, a, { fs: 78 + 14 * pk, bg: c, fg: '#fff' }); else pill(txt, x, 660, a, { fs: done ? 52 : 60, bg: c, fg: '#fff' }); });
        if (b === 's2') { const a2 = fd(A2, G - 0.1); for (const o of [S.kg, S.kb]) { const [x, y] = belly(o); ring(x, y, 104, 84, '#ffe08a', a2); } if (go) pill(Math.max(0, Math.ceil(G2 - t)) + ' วิ', 540, 660, fd(G - 0.1, end('s2')), { fs: 46 }); } }
      if (b === 's4') table('หายใจเร็ว = นับใน 1 นาที ได้', [['1 ขวบ ถึงก่อน 5 ขวบ', '40 ครั้งขึ้นไป', R4[0]], ['2 เดือน ถึงก่อน 1 ขวบ', '50 ครั้งขึ้นไป', R4[1]], ['ต่ำกว่า 2 เดือน', '60 ครั้งขึ้นไป', R4[2]]], 500, '#4b78b0', 'ใช้กับเด็กที่ไอหรือหายใจลำบาก · WHO 2013');
      if (b === 's5') { const a = fd(A5, end('s5')), k = U.clamp((t - A5) / 2.2), x = 540, y = 600; g.save(); g.globalAlpha = a; g.fillStyle = '#fffaf2'; g.beginPath(); g.arc(x, y, 92, 0, 7); g.fill(); g.strokeStyle = '#d8cdbf'; g.lineWidth = 16; g.beginPath(); g.arc(x, y, 76, 0, 7); g.stroke(); g.strokeStyle = CALM; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, 76, -PI / 2, -PI / 2 + 2 * PI * Math.max(0.01, k)); g.stroke(); g.fillStyle = '#3b2020'; g.font = '800 58px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(Math.round(60 * k)), x, y - 6); g.font = '600 26px Kanit,sans-serif'; g.fillText('วินาที', x, y + 34); g.restore();
        const row = (l, ok, xx, yy, tt) => { const q = fd(tt, end('s5')); pill(l, xx + 26, yy, q, { fs: 42 }); if (q > 0) { g.font = '600 42px Kanit,sans-serif'; mark(ok, xx - g.measureText(l).width / 2 - 34, yy, 27 * U.easeBack(U.clamp((t - tt) / 0.3))); } };
        if (t < C5 - 0.05) row('ตอนสงบ หรือหลับ', true, 540, 760, B5); else { row('ร้องไห้', false, 330, 760, C5); row('เพิ่งวิ่งเล่น', false, 730, 760, C5 + 0.7); } }
      if (b === 's6') { const e = end('s6'); pill('ปกติ', LX, 690, fd(N6, e), { fs: 46, bg: CALM, fg: '#fff' }); pill('ออกแรงมาก', RX, 690, fd(I6, e), { fs: 46, bg: FAST, fg: '#fff' });
        const v0 = br(t, 24), v1 = br(t, 30); let [x, y] = wl(S.d0.b, 0.25, 0.4, 0.55); arrow(x + 40, y, x + 90 + 40 * v0, y, '#ffffff', fd(N6, e) * v0); const [p, q] = wl(S.d1.b, 0, 0.7, 0.45); for (const k of [-1, 1]) arrow(p + k * 178, q + 60, p + k * (110 - 22 * v1), q + 24, '#ffe08a', fd(I6, e) * v1); }
      if (b === 's7') table('โทร 1669 หรือไปห้องฉุกเฉินทันที', [['ใต้ชายโครงบุ๋มทุกครั้งที่หายใจ', '', R7[0]], ['มีเสียงครางตอนหายใจออก', '', R7[1]], ['ริมฝีปากเขียวคล้ำ', '', R7[2]], ['หยุดหายใจเป็นช่วง ๆ', '', R7[3]], ['ซึม ปลุกยาก', '', R7[4]]], 320, RED, 'เจอข้อเดียวก็ไป · NHS แมนเชสเตอร์ 2026');
      if (b === 's8') table('นับแล้ว ทำยังไงต่อ', [['หายใจเร็วเกินเกณฑ์', 'หาหมอวันนั้น', R8[0], FAST], ['เร็ว และต่ำกว่า 2 เดือน', 'โรงพยาบาลทันที', R8[1], RED], ['ไม่เกิน แต่ไม่สบายใจ', 'ไปหาหมอได้', R8[2], CALM]], 330, '#4b78b0', '', 41);
      if (b === 's9') { const [x, y] = belly(S.nana); ring(x, y, 98, 80, '#ffe08a', fd(A9, end('s9'))); }
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.1, y: 330, instant: true, lines: [[92, ['ลูกไอ', '#fff']], [72, ['อย่าฟังแค่เสียง', '#fff']], [92, ['ให้ดูที่ท้อง', '#ffe08a']]] },
      { t0: at('s1') + 0.1, t1: B1 - 0.1, y: 330, lines: [[70, ['3 ขวบเท่ากัน', '#fff']], [70, ['ไอเหมือนกัน', '#fff']]] },
      { t0: B1, t1: end('s1') - 0.1, y: 330, lines: [[70, ['มีคนหนึ่ง', '#fff']], [70, ['ควรไปหาหมอวันนี้', '#ffe08a']]] },
      { t0: at('s2') + 0.1, t1: G - 0.4, y: 330, lines: [[70, ['ลองนับไปด้วยกัน', '#fff']], [66, ['ป่อง–ยุบ = 1 ครั้ง', '#ffe08a']]] },
      { t0: G - 0.3, t1: end('s2') - 0.05, y: 330, lines: [[76, ['นับท้องที่ป่อง', '#ffe08a']]] },
      { t0: at('s3') + 0.1, t1: M3 - 0.1, y: 330, lines: [[72, ['ใน 10 วินาที', '#ffe08a']]] },
      { t0: M3, t1: end('s3') - 0.1, y: 330, lines: [[72, ['ถ้านับเต็ม 1 นาที', '#ffe08a']]] },
      { t0: at('s4') + 0.1, t1: end('s4') - 0.1, y: 310, lines: [[72, ['กี่ครั้ง ถึงเรียกว่าเร็ว', '#ffe08a']]] },
      { t0: at('s5') + 0.1, t1: end('s5') - 0.1, y: 300, lines: [[72, ['ที่บ้าน นับเต็ม 1 นาที', '#ffe08a']]] },
      { t0: at('s6') + 0.1, t1: N6 - 0.1, y: 330, lines: [[76, ['ดูใต้ชายโครงด้วย', '#ffe08a']]] },
      { t0: N6, t1: I6 - 0.1, y: 320, lines: [[60, ['หายใจเข้า', '#fff']], [76, ['ท้องป่องออก', '#ffe08a']]] },
      { t0: I6, t1: end('s6') - 0.1, y: 320, lines: [[60, ['หายใจเข้า', '#fff']], [76, ['แต่ใต้ชายโครงบุ๋ม', '#ffe08a']]] },
      { t0: at('s9') + 0.1, t1: B9 - 0.1, y: 330, lines: [[64, ['คืนที่ลูกสบายดี', '#fff']], [72, ['ลองนับไว้สักครั้ง', '#ffe08a']]] },
      { t0: B9, t1: end('s9') - 0.1, y: 330, lines: [[64, ['จะได้รู้ว่าปกติของลูกเรา', '#fff']], [76, ['คือเท่าไหร่', '#ffe08a']]] },
    ],
    trans: ['s1', 's4', 's6', 's7', 's9'].map((x) => ({ t: at(x) - 0.3, dur: 0.6, type: 'iris', color: '#5b8fc4' })),
    audio: [[0.15, 'softpop'], [B1, 'softpop'], [G - 0.05, 'ding']].concat([0, 1, 2, 3].map((i) => [G + (i + 0.5) * 2.5, 'bl']), [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [G + (i + 0.5) * 1.25, 'brr']), [[G2 + 0.05, 'ding'], [X3, 'softpop'], [Y3, 'softpop']], R4.map((x) => [x, 'softpop']), [[B5, 'ding'], [C5, 'softpop'], [N6, 'softpop'], [I6, 'softpop']], R7.map((x) => [x, 'softpop']), R8.map((x) => [x, 'softpop'])),
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, G - 0.4, Object.assign({}, CK.MUSIC.CUTE, { bpm: 104, mv: 0.03, bv: 0.04, shk: 0.01 })), CK.musicBed(G2 + 0.3, DUR - 1.4, Object.assign({}, CK.MUSIC.CUTE, { bpm: 100, mv: 0.026, bv: 0.035, shk: 0.008 }))],
  });
})();
