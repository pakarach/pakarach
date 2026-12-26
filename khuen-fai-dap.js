/* พ่อแม่หัวจะปวด — คืนที่ไฟดับ ลูกจำอีกแบบ (touch, format มุมของลูก, voice Laomedeia, kit-family; 27 Dec 2026)
   Build: node build.js khuen-fai-dap.js khuen-fai-dap.html --kit clay,family --title "คืนที่ไฟดับ ลูกจำอีกแบบ" --data reel=docs/family/safe.json --data vo=vo-khuen-fai-dap.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 4], ['s1', 4.5], ['s2', 3.6], ['s3', 3.8], ['s4', 6.5], ['s5', 5.4], ['s6', 5.6], ['s7', 4.4], ['s8', 4.4], ['s9', 6.4], ['s10', 5.4], ['s11', 5.4], ['end', 1.6]];
  if (DATA.vo) { const add = { s1: 0.3, s4: 0.3, s5: 3.0, s6: 0.8, s7: 0.7, s8: 0.7, s9: 1.3, s10: 0.7, s11: 2.0 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = q[1] - q[0] + 0.7 + (add[id] || 0); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const P = (id, f) => at(id) + B.dur(id) * f, TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const X = { liv: 0, kit: 40, tab: 80, card: 120 };
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's11';
  const OFF = TM('s1', 0, 0.45), ASK = TM('s4', 0, 0.75), OPEN = at('s5') + 0.5, CLOSE = at('s5') + 2.5, ON = at('s9') + 0.35, AGAIN = TM('s9', 0, 0.6), GOLD = TM('s10', 0, 0.45), PRESS = TM('s11', 0, 0.35);
  /* frame: width in units, `top` lands at y ~ 800 of 1920 */
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const SH = {
    cover: [FW(0.02, 0.6, 5.35, 2.6, 0.12), FW(0.02, 0.6, 5.2, 2.57, 0.12)],
    s1: [FW(X.tab + 0.2, 0, 4.3, 2.4, 0.1), FW(X.tab + 0.2, 0, 3.9, 2.36, 0.1)],
    s2: [FW(X.kit + 0.15, 0, 4.7, 2.65, 0.1), FW(X.kit + 0.15, 0, 4.4, 2.6, 0.1)],
    s3: [FW(0.12, 0.8, 4.5, 2.4, 0.08), FW(0.12, 0.8, 4.2, 2.36, 0.08)],
    s4: [FW(0.12, 0.9, 4.5, 2.45, 0.08), FW(0.0, 0.9, 4.1, 2.4, 0.08)],
    s5: [FW(-0.02, 0.9, 4.15, 2.4, 0.08), FW(-0.08, 0.9, 3.95, 2.38, 0.08)],
    s6: [FW(-0.08, 0.3, 5.2, 2.95, 0.05), FW(-0.08, 0.3, 4.9, 2.92, 0.05)],
    s7: [FW(0.02, 0.6, 5.4, 2.6, 0.12), FW(0.02, 0.6, 5.15, 2.55, 0.12)],
    s8: [FW(0.12, 0.8, 4.4, 2.4, 0.08), FW(0.12, 0.8, 3.8, 2.32, 0.07)],
    s9: [FW(0.02, 0.6, 5.4, 2.8, 0.1), FW(0, 1.0, 3.1, 2.05, 0.06)],
    s10: [FW(0.02, 0.8, 5.15, 2.6, 0.12), FW(0.02, 0.6, 5.45, 2.68, 0.12)],
    s11: [FW(0.1, 0.6, 5.4, 2.75, 0.12), FW(0.1, 0.6, 5.5, 2.78, 0.12)],
  };
  const CAM = []; for (const id of ORDER) {
    CAM.push(Object.assign({ t: at(id) }, SH[id][0]));
    if (id === 's5') CAM.push(Object.assign({ t: CLOSE - 0.002 }, SH.s5[1]), Object.assign({ t: CLOSE - 0.001 }, FW(X.card, 0, 2.75, 0.02, 1.25)), Object.assign({ t: end('s5') - 0.001 }, FW(X.card + 0.28, 0, 1.75, 0.02, 1.25)));
    else if (id === 's9') CAM.push(Object.assign({ t: AGAIN - 1.0 }, FW(0.02, 0.6, 5.35, 2.78, 0.1)), Object.assign({ t: AGAIN - 0.05 }, FW(0, 1.0, 3.3, 2.08, 0.06)), Object.assign({ t: end(id) - 0.001 }, SH[id][1]));
    else CAM.push(Object.assign({ t: end(id) - 0.001 }, SH[id][1]));
  }
  let CAMR = null; const wp = (o, y) => { const v = V3(0, y || 0, 0); o.localToWorld(v); v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; };

  const au = () => VE.audio;
  VE.registerSfx('steps', (t, o) => { for (let i = 0; i < ((o && o.n) || 4); i++) au().tone(t + i * 0.35, 95, 0.05, { f2: 60, vol: 0.1 }); });
  VE.registerSfx('type', (t, o) => { for (let i = 0; i < ((o && o.n) || 8); i++) au().noise(t + i * 0.14 + (i % 3) * 0.03, 0.025, { type: 'highpass', f: 3500, vol: 0.03 }); });
  VE.registerSfx('poweroff', (t) => { au().noise(t, 0.05, { type: 'bandpass', f: 1200, vol: 0.2 }); au().tone(t + 0.03, 240, 0.7, { f2: 45, vol: 0.13 }); });
  VE.registerSfx('click', (t) => { au().noise(t, 0.03, { type: 'highpass', f: 2200, vol: 0.16 }); au().tone(t, 900, 0.03, { f2: 500, vol: 0.06 }); });
  VE.registerSfx('cricket', (t, o) => { const n = Math.floor(((o && o.dur) || 3) / 1.1); for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) au().tone(t + i * 1.1 + j * 0.07, 4200, 0.04, { vol: 0.008 }); });
  VE.registerSfx('fan', (t, o) => { for (let i = 0; i < ((o && o.n) || 5); i++) au().noise(t + i * 0.55, 0.28, { type: 'bandpass', f: 420, f2: 750, vol: 0.045, att: 0.1 }); });
  VE.registerSfx('paperopen', (t) => au().noise(t, 0.35, { type: 'highpass', f: 2600, vol: 0.045, att: 0.12 }));
  VE.registerSfx('soft', (t) => [784, 988, 1175].forEach((f, i) => au().tone(t + i * 0.13, f, 0.3, { vol: 0.04, rel: 0.7 })));

  VE.run({
    DUR, file: 'khuen-fai-dap', title: 'คืนที่ไฟดับ ลูกจำอีกแบบ', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'เรื่องเล็กๆ ในบ้าน', icon: 'heart', color: '#ff8fab', bg: ['#ffe8f0', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(24,18,44,.45)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene), dirs = scene.children.filter((o) => o.isDirectionalLight && o !== key), hemi = scene.children.find((o) => o.isHemisphereLight); scene.add(key.target); dirs.forEach((d) => (d.userData.i0 = d.intensity));
      const box = (p, w, h, d, c, x, y, z, r) => { const o = FAM.box(w, h, d, c, r); o.position.set(x, y, z); p.add(o); return o; };
      const cyl = (p, r0, r1, h, c, x, y, z) => { const o = FAM.mesh(new T.CylinderGeometry(r0, r1, h, 40), typeof c === 'string' ? FAM.mat(c, 0.75) : c); o.position.set(x, y, z); p.add(o); return o; };
      const ball = (p, r, c, x, y, z, a, b, d) => { const o = FAM.ball(r, typeof c === 'string' ? FAM.mat(c, 0.75) : c, a, b, d); o.position.set(x, y, z); p.add(o); return o; };
      const room = (x, wall, floor, wain) => {
        const g = new T.Group(); g.position.x = x; scene.add(g);
        const wt = FAM.tex(64, 64, (c) => { c.fillStyle = wall; c.fillRect(0, 0, 64, 64); c.fillStyle = 'rgba(255,255,255,.10)'; c.fillRect(0, 0, 32, 64); }); wt.wrapS = wt.wrapT = T.RepeatWrapping; wt.repeat.set(16, 1);
        const w = new T.Mesh(new T.PlaneGeometry(16, 10), FAM.mat('#ffffff', 0.95, { map: wt })); w.position.set(0, 5, -1.5); w.receiveShadow = true; g.add(w);
        if (wain) box(g, 16, 0.9, 0.06, wain, 0, 0.45, -1.47, 0.02); box(g, 16, 0.14, 0.1, '#fff6ea', 0, 0.07, -1.44, 0.02);
        const ft = FAM.tex(256, 256, (c) => { c.fillStyle = floor; c.fillRect(0, 0, 256, 256); c.fillStyle = 'rgba(90,40,20,.13)'; for (let i = 0; i < 4; i++) { c.fillRect(0, i * 64, 256, 3); c.fillRect((i % 2) * 128 + 40, i * 64, 3, 64); } }); ft.wrapS = ft.wrapT = T.RepeatWrapping; ft.repeat.set(5, 6);
        const f = new T.Mesh(new T.PlaneGeometry(16, 18), FAM.mat('#ffffff', 0.85, { map: ft })); f.rotation.x = -PI / 2; f.position.set(0, 0, 7.4); f.receiveShadow = true; g.add(f); return g;
      };
      const glow = new T.PointLight(FAM.col('#ffcf87'), 1, 9, 1); scene.add(glow);

      /* camping lantern, one per set */
      const lantern = (p, x, y, z) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); cyl(g, 0.13, 0.15, 0.08, '#d9583f', 0, 0.04, 0); const gl = new T.Mesh(new T.CylinderGeometry(0.105, 0.105, 0.2, 32), new T.MeshBasicMaterial({ color: FAM.col('#ffe6a6') })); gl.position.y = 0.18; g.add(gl); cyl(g, 0.09, 0.13, 0.07, '#d9583f', 0, 0.31, 0); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; cyl(g, 0.012, 0.012, 0.2, '#b84733', 0.115 * Math.cos(a), 0.18, 0.115 * Math.sin(a)); } const h = FAM.mesh(new T.TorusGeometry(0.09, 0.013, 10, 30, PI), FAM.mat('#5a4a48', 0.5)); h.position.y = 0.34; g.add(h); g.userData.gl = gl; return g; };

      /* living room */
      const L = room(X.liv, '#a9cfc6', '#b57f5b', '#8fb9ae');
      const sofa = new T.Group(); sofa.position.set(-0.55, 0, -0.8); L.add(sofa); const sc = '#e39a78', sd = '#cf8565';
      box(sofa, 2.2, 0.32, 0.9, sd, 0, 0.2, 0, 0.1); box(sofa, 2.2, 0.95, 0.3, sc, 0, 0.7, -0.4, 0.14); for (const k of [-1, 1]) { box(sofa, 0.3, 0.68, 0.94, sc, k * 1.1, 0.38, 0.01, 0.13); box(sofa, 0.92, 0.16, 0.76, sc, k * 0.47, 0.4, 0.06, 0.07); }
      const win = new T.Group(); win.position.set(1.62, 2.55, -1.46); L.add(win); const sky = new T.Mesh(new T.PlaneGeometry(1.2, 1.3), new T.MeshBasicMaterial({ color: FAM.col('#bfe3f5') })); win.add(sky); for (const [w, h, x, y] of [[1.4, 0.11, 0, 0.7], [1.5, 0.13, 0, -0.7], [0.11, 1.4, -0.65, 0], [0.11, 1.4, 0.65, 0], [0.05, 1.3, 0, 0], [1.3, 0.05, 0, 0]]) box(win, w, h, 0.1, '#fff6ea', x, y, 0.04, 0.02);
      const stars = [[-0.4, 0.4], [0.2, 0.45], [0.45, 0.15], [-0.25, -0.25], [0.3, -0.35]].map(([x, y]) => { const o = new T.Mesh(new T.CircleGeometry(0.022, 12), new T.MeshBasicMaterial({ color: FAM.col('#fff3c4') })); o.position.set(x, y, 0.01); win.add(o); return o; });
      cyl(L, 2.15, 2.15, 0.03, '#5f86a8', 0, 0.016, 1.05); cyl(L, 1.85, 1.85, 0.036, '#7ea4c2', 0, 0.019, 1.05);
      /* bedside-style lamp on a low stool, with a big button */
      const lp = new T.Group(); lp.position.set(2.3, 0, 0.62); L.add(lp); cyl(lp, 0.23, 0.21, 0.28, '#a87048', 0, 0.14, 0); cyl(lp, 0.12, 0.14, 0.05, '#fff6ea', 0, 0.305, 0); cyl(lp, 0.03, 0.03, 0.2, '#fff6ea', 0, 0.4, 0); const shM = FAM.mat('#ffe6b8', 0.8, { emissive: FAM.col('#ffb765'), emissiveIntensity: 0.6 }); cyl(lp, 0.13, 0.2, 0.26, shM, 0, 0.56, 0); const btn = ball(lp, 0.035, '#e8505b', -0.09, 0.33, 0.1, 1, 0.7, 1);
      const lanL = lantern(L, 0.62, 0.037, 1.95);
      const plate = new T.Group(); cyl(plate, 0.3, 0.2, 0.045, '#fff8ee', 0, 0.02, 0); plate.position.set(-0.45, 0.037, 2.0); L.add(plate);
      const slice = (s) => { const g = new T.Group(); box(g, 0.3 * s, 0.3 * s, 0.07 * s, '#bd7a3e', 0, 0, 0, 0.05 * s); box(g, 0.25 * s, 0.25 * s, 0.085 * s, '#f6deb0', 0, 0, 0, 0.04 * s); return g; };
      const crumbs = []; for (let i = 0; i < 5; i++) crumbs.push(ball(plate, 0.018, '#d9a766', 0.12 * Math.cos(i * 1.3), 0.05, 0.12 * Math.sin(i * 1.3)));
      /* rabbit shadow on the wall */
      const spot = new T.Group(); spot.position.set(-0.02, 2.22, -1.42); L.add(spot); const disc = new T.Mesh(new T.CircleGeometry(0.86, 60), new T.MeshBasicMaterial({ map: FAM.tex(256, 256, (c) => { const g = c.createRadialGradient(128, 128, 20, 128, 128, 126); g.addColorStop(0, 'rgba(255,232,170,1)'); g.addColorStop(0.72, 'rgba(255,206,122,.95)'); g.addColorStop(1, 'rgba(255,190,100,0)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); }), transparent: true })); spot.add(disc);
      const rab = new T.Group(); rab.position.set(0.02, -0.1, 0.01); spot.add(rab); const rm = new T.MeshBasicMaterial({ color: FAM.col('#6d4a35') }), oval = (p, a, b, x, y, r) => { const o = new T.Mesh(new T.CircleGeometry(1, 40), rm); o.scale.set(a, b, 1); o.position.set(x, y, 0); o.rotation.z = r || 0; p.add(o); return o; };
      oval(rab, 0.25, 0.21, 0.02, 0.08); oval(rab, 0.11, 0.09, 0.22, 0.03); oval(rab, 0.2, 0.36, -0.08, -0.28, 0.12); const eye = new T.Mesh(new T.CircleGeometry(0.032, 20), new T.MeshBasicMaterial({ color: FAM.col('#ffe0a0') })); eye.position.set(0.1, 0.13, 0.005); rab.add(eye);
      const ears = [[-0.07, 0.22, 0.2], [0.06, 0.24, -0.12]].map(([x, y, r]) => { const g = new T.Group(); g.position.set(x, y, 0); g.rotation.z = r; g.userData.r = r; oval(g, 0.07, 0.24, 0, 0.17); rab.add(g); return g; }); const paw = new T.Group(); paw.position.set(0.05, -0.2, 0); oval(paw, 0.17, 0.05, 0.13, 0); rab.add(paw);

      /* kitchen */
      const K = room(X.kit, '#f0c9a8', '#a9785a'); const st = FAM.tex(256, 128, (c) => { c.fillStyle = '#fff8ee'; c.fillRect(0, 0, 256, 128); c.strokeStyle = '#dcd2c2'; c.lineWidth = 4; for (let i = 0; i < 5; i++) { c.strokeRect(i * 64, 0, 64, 64); c.strokeRect(i * 64, 64, 64, 64); } }); st.wrapS = T.RepeatWrapping; st.repeat.set(3, 1);
      const sp = new T.Mesh(new T.PlaneGeometry(8, 1.3), FAM.mat('#ffffff', 0.5, { map: st })); sp.position.set(0, 1.5, -1.47); K.add(sp);
      box(K, 5.2, 0.24, 0.8, '#7fa8a0', 0.4, 3.15, -1.1, 0.04); const plates = [['#fff8ee', -0.9], ['#f2b632', -0.35], ['#8fc9ee', 0.25], ['#fff8ee', 1.7]]; plates.forEach(([c, x]) => cyl(K, 0.17, 0.12, 0.26, c, x, 3.4, -1.0));
      /* the sink island faces the camera, mom behind it */
      const isl = new T.Group(); isl.position.set(0.95, 0, 0.62); K.add(isl); box(isl, 1.75, 0.6, 0.62, '#8fb9ae', 0, 0.3, 0, 0.05); box(isl, 1.9, 0.09, 0.74, '#fff3e2', 0, 0.64, 0, 0.04); for (const k of [-1, 1]) { box(isl, 0.7, 0.4, 0.03, '#7fa8a0', k * 0.42, 0.3, 0.32, 0.03); ball(isl, 0.03, '#8a5a3c', k * 0.14, 0.38, 0.35); }
      const ck = new T.Group(); ck.position.set(0.62, 0.685, 0.02); isl.add(ck); cyl(ck, 0.25, 0.21, 0.28, '#fff8ee', 0, 0.14, 0); cyl(ck, 0.255, 0.255, 0.035, '#e8505b', 0, 0.28, 0); ball(ck, 0.24, '#fff8ee', 0, 0.29, 0, 1, 0.42, 1); ball(ck, 0.04, '#e8505b', 0, 0.4, 0); box(ck, 0.13, 0.1, 0.03, '#5a4a48', 0, 0.12, 0.225, 0.012);
      const lanK = lantern(isl, -0.68, 0.685, 0.08);

      /* work table */
      const W = room(X.tab, '#e6c3cf', '#a9785a'); box(W, 1.9, 0.08, 0.95, '#c98d5c', 0.15, 0.62, 0.6, 0.04); for (const a of [-1, 1]) for (const b of [-1, 1]) box(W, 0.09, 0.58, 0.09, '#a87048', 0.15 + a * 0.85, 0.3, 0.6 + b * 0.38, 0.03);
      const stool = cyl(W, 0.36, 0.33, 0.34, '#8d7bb5', 0.35, 0.17, -0.16);
      const lap = new T.Group(); lap.position.set(0.35, 0.665, 0.52); W.add(lap); box(lap, 0.56, 0.025, 0.36, '#c4c9d4', 0, 0.012, 0, 0.01); const lid = box(lap, 0.56, 0.38, 0.025, '#d5d9e2', 0, 0.2, 0.25, 0.01); lid.rotation.x = 0.32; const hrt = ball(lap, 0.035, '#ff8fab', 0, 0.2, 0.267, 1, 1, 0.3);
      cyl(W, 0.08, 0.07, 0.15, '#e8505b', 0.88, 0.735, 0.72); box(W, 0.3, 0.05, 0.4, '#3f7fd0', 0.9, 0.685, 0.36, 0.01).rotation.y = 0.2; box(W, 0.28, 0.05, 0.38, '#f2b632', 0.9, 0.735, 0.36, 0.01).rotation.y = -0.1;
      box(W, 1.3, 0.08, 0.34, '#a87048', -1.1, 2.3, -1.3, 0.03); [['#e8505b', 0.42], ['#f2b632', 0.36], ['#7fa8a0', 0.46], ['#3f7fd0', 0.38], ['#ee9fb0', 0.42]].forEach(([c, h], i) => box(W, 0.12, h, 0.26, c, -1.55 + i * 0.14, 2.34 + h / 2, -1.3, 0.02));

      /* the card: black outside, the night inside */
      const scr = (c, w, h) => { c.fillStyle = '#2b2730'; c.fillRect(0, 0, w, h); c.lineCap = 'round'; for (let i = 0; i < 90; i++) { c.strokeStyle = i % 3 ? 'rgba(12,10,16,.55)' : 'rgba(104,98,118,.38)'; c.lineWidth = 5 + (i % 4) * 2; const x = (i * 97) % w, y = (i * 53) % h; c.beginPath(); c.moveTo(x - 40, y + 26); c.lineTo(x + 46, y - 30); c.stroke(); } };
      const star = (c, x, y, r) => { c.strokeStyle = '#ffe08a'; c.lineWidth = 7; for (let i = 0; i < 3; i++) { const a = i * PI / 3 + 0.3; c.beginPath(); c.moveTo(x - r * Math.cos(a), y - r * Math.sin(a)); c.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); c.stroke(); } };
      const outT = FAM.tex(384, 512, (c) => scr(c, 384, 512)), leftT = FAM.tex(384, 512, (c) => { scr(c, 384, 512); star(c, 90, 100, 26); star(c, 270, 180, 20); star(c, 130, 300, 18); star(c, 300, 400, 24); });
      const inT = FAM.tex(384, 512, (c) => { scr(c, 384, 512); star(c, 60, 60, 20); star(c, 325, 80, 24); c.fillStyle = '#ffd45c'; c.beginPath(); c.arc(192, 300, 158, 0, 7); c.fill(); c.strokeStyle = '#ffb52e'; c.lineWidth = 9; for (let i = 0; i < 26; i++) { const a = i * 0.242; c.beginPath(); c.moveTo(192 + 128 * Math.cos(a), 300 + 128 * Math.sin(a)); c.lineTo(192 + 172 * Math.cos(a + 0.12), 300 + 172 * Math.sin(a + 0.12)); c.stroke(); }
        const man = (x, h, col, bun) => { const y0 = 400, r = h * 0.17; c.strokeStyle = col; c.lineWidth = 10; c.fillStyle = '#fff3df'; c.beginPath(); c.moveTo(x, y0 - h + 2 * r); c.lineTo(x, y0 - h * 0.3); c.lineTo(x - 17, y0); c.moveTo(x, y0 - h * 0.3); c.lineTo(x + 17, y0); c.stroke(); c.beginPath(); c.arc(x, y0 - h + r, r, 0, 7); c.fill(); c.stroke(); if (bun) { c.beginPath(); c.arc(x, y0 - h - 9, 11, 0, 7); c.fillStyle = col; c.fill(); } c.lineWidth = 5; c.strokeStyle = '#4a2a26'; c.beginPath(); c.arc(x, y0 - h + r, r * 0.5, 0.3, PI - 0.3); c.stroke(); c.fillStyle = '#4a2a26'; for (const k of [-1, 1]) { c.beginPath(); c.arc(x + k * r * 0.4, y0 - h + r * 0.8, 3.5, 0, 7); c.fill(); } };
        c.strokeStyle = '#8a5a3c'; c.lineWidth = 9; c.beginPath(); c.moveTo(100, 312); c.lineTo(192, 340); c.lineTo(284, 312); c.stroke(); man(100, 172, '#3f7fd0'); man(284, 160, '#d9583f', 1); man(192, 112, '#3d9a62'); c.fillStyle = '#e8505b'; c.beginPath(); c.arc(181, 212, 13, 0, 7); c.arc(203, 212, 13, 0, 7); c.fill(); c.beginPath(); c.moveTo(168, 217); c.lineTo(192, 244); c.lineTo(216, 217); c.fill(); });
      const card = () => { const g = new T.Group(), w = 0.36, h = 0.48, pl = (f, b) => { const o = new T.Mesh(new T.BoxGeometry(w, h, 0.012), [0, 1, 2, 3, 4, 5].map((i) => FAM.mat(i === 4 && f || i === 5 && b ? '#ffffff' : '#3a3540', 0.92, i === 4 && f ? { map: f } : i === 5 && b ? { map: b } : {}))); o.castShadow = true; return o; }; g.add(pl(inT, outT)); const pv = new T.Group(); pv.position.set(-w / 2, 0, 0.013); const cv = pl(outT, leftT); cv.position.x = w / 2; pv.add(cv); g.add(pv); g.userData.pv = pv; return g; };
      const cardH = card(), cardB = card(); scene.add(cardH);
      const C = new T.Group(); C.position.x = X.card; scene.add(C); const tb = new T.Mesh(new T.PlaneGeometry(9, 9), FAM.mat('#ffffff', 0.85, { map: FAM.tex(512, 512, (c) => { c.fillStyle = '#a86f4a'; c.fillRect(0, 0, 512, 512); c.fillStyle = 'rgba(110,60,30,.16)'; for (let i = 0; i < 8; i++) c.fillRect(0, i * 64, 512, 3); }) })); tb.rotation.x = -PI / 2; tb.receiveShadow = true; C.add(tb);
      cardB.scale.setScalar(2.1); cardB.rotation.x = -PI / 2; cardB.position.set(0.38, 0.02, 0.35); C.add(cardB); cardB.userData.pv.rotation.y = -PI * 0.985;
      [['#e8505b', 0.95, 1.16, 1.4], ['#ffd45c', 0.45, 1.22, 1.75], ['#3f7fd0', -0.1, 1.14, 1.45]].forEach(([k, x, z, r]) => { const g = new T.Group(); g.position.set(x, 0.05, z); g.rotation.set(PI / 2, 0, r); C.add(g); cyl(g, 0.05, 0.05, 0.36, k, 0, 0, 0); cyl(g, 0.012, 0.048, 0.1, k, 0, 0.23, 0); });

      /* cast */
      const mom = FAM.make('mom'), dad = FAM.make('dad'), kid = FAM.make('mama'); for (const o of [mom, dad, kid]) { o.rotation.order = 'YXZ'; scene.add(o); }
      const fan = new T.Group(); cyl(fan, 0.024, 0.03, 0.26, '#8a5a3c', 0, 0.02, 0); { const q = new T.Shape(); q.moveTo(-0.05, 0.1); q.bezierCurveTo(-0.34, 0.16, -0.34, 0.52, 0, 0.62); q.bezierCurveTo(0.34, 0.52, 0.34, 0.16, 0.05, 0.1); q.lineTo(-0.05, 0.1); fan.add(FAM.mesh(new T.ExtrudeGeometry(q, { depth: 0.016, bevelSize: 0.012, bevelThickness: 0.01, bevelSegments: 3, curveSegments: 20 }), FAM.mat('#dcae62', 0.9))); for (let i = -2; i <= 2; i++) { const l = cyl(fan, 0.008, 0.008, 0.4 - Math.abs(i) * 0.05, '#a97a38', i * 0.055, 0.34, 0.028); l.rotation.z = -i * 0.17; } } mom.userData.up.add(fan);
      const plM = new T.Group(); cyl(plM, 0.24, 0.16, 0.045, '#fff8ee', 0, 0, 0); const s1 = slice(1); s1.rotation.x = -PI / 2; s1.position.y = 0.05; plM.add(s1); mom.userData.up.add(plM);
      const br = [mom, dad, kid].map((g) => { const o = slice(0.62); g.userData.up.add(o); return o; });
      const hearts = []; for (let i = 0; i < 7; i++) { const q = new T.Shape(); q.moveTo(0, -0.1); q.bezierCurveTo(-0.16, 0, -0.1, 0.13, 0, 0.05); q.bezierCurveTo(0.1, 0.13, 0.16, 0, 0, -0.1); const o = new T.Mesh(new T.ExtrudeGeometry(q, { depth: 0.03, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3 }), FAM.mat(i % 2 ? '#ff8fab' : '#e8505b', 0.6, { transparent: true })); scene.add(o); hearts.push(o); }
      const motes = []; for (let i = 0; i < 22; i++) { const o = new T.Mesh(new T.SphereGeometry(0.022, 12, 10), new T.MeshBasicMaterial({ color: FAM.col('#ffdf8a'), transparent: true })); scene.add(o); motes.push(o); }
      return { key, dirs, hemi, glow, sky, stars, shM, btn, lp, lanL, lanK, plate, spot, disc, rab, ears, paw, cardH, cardB, C, mom, dad, kid, fan, plM, br, hearts, motes };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), M = s.mom, D = s.dad, K = s.kid, close = b === 's5' && t >= CLOSE, S = b === 's1' ? X.tab : b === 's2' ? X.kit : close ? X.card : X.liv;
      for (const o of [M, D, K, s.fan, s.plM, s.cardH, s.spot, s.plate, s.lanL].concat(s.br, s.hearts, s.motes)) o.visible = false; M.userData.up.rotation.set(0, 0, 0); K.userData.up.rotation.set(0, 0, 0); s.lanL.position.set(0.62, 0.037, 1.95);
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); };
      let dark = 1, gold = 0, morning = 0, lampOn = 0; const FL = 0.05, sy = (g) => FAM.seat(g, FL), knees = (g) => ({ 1: [g.userData.sx + 0.1, 0.12, 0.34], '-1': [g.userData.sx + 0.1, 0.12, 0.34] });
      const family = () => { put(D, -1.55, sy(D), 0.25, 0.3); put(M, 1.55, sy(M), 0.25, -0.3); put(K, 0, sy(K), 1.0, 0); s.lanL.visible = true; };
      const bread = (i, g, k, x, y, z) => { const o = s.br[i]; o.visible = true; o.position.set(k * x, y + 0.13, z + 0.05); o.rotation.set(-0.15, 0, k * 0.12); };
      /* mom fans the child */
      const fanning = (sp, happy) => {
        put(M, 0.98, sy(M), 0.55, -0.5); put(K, -0.87, sy(K), 0.95, 0.38); s.lanL.visible = true; s.lanL.position.set(0.1, 0.037, 2.05); const w = Math.sin(t * sp), hx = 0.5 + 0.05 * w, hy = 0.27, hz = 0.6;
        s.fan.visible = true; s.fan.position.set(-hx, hy + 0.06, hz); s.fan.rotation.set(0.12, 0.35 * w, 0.1 + 0.26 * w); M.userData.tick(t, null, { legs: 'sit', head: [0.12, -0.3, happy ? 0.06 : 0.1 * Math.sin(t * 1.4)], arm: { '-1': [hx, hy, hz], 1: happy ? [0.4, 0.12, 0.34] : [0.42, 0.1, 0.3] } });
        K.userData.tick(t, null, { legs: 'sit', head: [happy ? -0.1 : 0, happy ? 0.25 : 0.05, happy ? 0.1 : -0.04], arm: { 1: [0.3, 0.12, 0.28], '-1': [0.3, 0.12, 0.28] } });
      };
      if (b === 'cover') {
        family(); M.userData.setExpr('sad'); D.userData.setExpr('sad'); K.userData.setExpr('happy'); gold = 0.35;
        M.userData.tick(t, null, { legs: 'sit', head: [0.1, -0.12, -0.08], arm: knees(M) }); D.userData.tick(t, null, { legs: 'sit', head: [0.12, 0.12, 0.08], arm: knees(D) }); K.userData.tick(t, null, { legs: 'sit', head: [-0.05, 0, 0.05 * Math.sin(t * 3)] });
      } else if (b === 's1') {
        dark = t < OFF ? 0 : t < OFF + 0.09 ? 1 : t < OFF + 0.17 ? 0.3 : 1; const o = t > OFF; put(D, S + 0.35, FAM.seat(D, 0.36), -0.14, 0); D.userData.setExpr(t > OFF + 1.0 ? 'sad' : 'normal');
        const ty = o ? 0 : 1, up = ease(OFF + 0.15, OFF + 0.5, t); D.userData.tick(t, null, { legs: 'sit', down: !o, open: o && t < OFF + 1.0, head: [mix(0.22, -0.02, up) + 0.14 * ease(OFF + 1.0, OFF + 1.5, t), up * 0.18 * Math.sin((t - OFF) * 3), 0], arm: { 1: [0.13 + 0.12 * up, 0.38 + ty * 0.02 * Math.sin(t * 19), 0.5, 1, -0.2, 0], '-1': [0.13 + 0.12 * up, 0.38 + ty * 0.02 * Math.sin(t * 17 + 1), 0.5, 1, -0.2, 0] } });
      } else if (b === 's2') {
        put(M, S + 0.72, 0, -0.06, -0.08); M.userData.setExpr('sad'); s.plM.visible = true; const y = 0.44 + 0.015 * Math.sin(t * 2); s.plM.position.set(0, y, 0.54); s.plM.rotation.set(0.22, 0, 0);
        M.userData.tick(t, null, { head: [0.16, -0.18, 0.05], arm: { 1: [0.2, y - 0.03, 0.47], '-1': [0.2, y - 0.03, 0.47] } });
        put(K, S - 0.98, 0, 0.8, 0.5); K.userData.setExpr('normal'); K.userData.tick(t, null, { open: t > at('s2') + 0.8 && t < at('s2') + 1.7, head: [-0.16, 0.15, 0], arm: { 1: [0.2, 0.18, 0.28], '-1': [0.2, 0.18, 0.28] } });
      } else if (b === 's3') { M.userData.setExpr(t > P('s3', 0.55) ? 'pain' : 'sad'); K.userData.setExpr('normal'); fanning(7, false); }
      else if (b === 's4' || (b === 's5' && !close)) {
        dark = 0; morning = 1; const ask = b === 's4' && t > ASK - 0.05; put(M, 0.98, sy(M), 0.55, -0.45); M.userData.setExpr('normal'); M.userData.tick(t, null, { legs: 'sit', open: b === 's5' && t > OPEN + 0.5, talk: ask && t < ASK + 1.1, head: [0.08, -0.25, ask ? 0.12 : 0.02], arm: ask ? { 1: [0.62, 0.42, 0.3], '-1': [0.4, 0.2, 0.42] } : knees(M) });
        const a = at('s4'), w = b === 's4' ? ease(a + 0.1, a + 1.3, t) : 1; put(K, mix(-3.4, -0.9, w), w < 1 ? 0.04 * Math.abs(Math.sin(t * 9)) : 0, 1.0, mix(1.1, 0.3, ease(a + 1.1, a + 1.6, t))); const op = ease(OPEN, OPEN + 0.8, t); K.userData.setExpr(b === 's5' && t > OPEN + 0.2 ? 'happy' : 'normal');
        const y = 0.3 + 0.01 * Math.sin(t * 2.4); K.userData.tick(t, null, { legs: w < 1 ? 'walk' : 'stand', talk: b === 's5', head: [-0.06, 0.1, 0.04 * Math.sin(t * 3)], arm: { 1: [0.15, 0.1, 0.42, 1, -0.5, 0], '-1': [0.13, 0.1, 0.42, 1, -0.5, 0] } });
        s.cardH.visible = true; K.updateMatrixWorld(true); s.cardH.position.copy(K.userData.up.localToWorld(V3(0, y, 0.52))); s.cardH.rotation.set(-0.12, K.rotation.y, 0, 'YXZ'); s.cardH.userData.pv.rotation.y = -PI * 0.93 * op;
      } else if (close) { dark = 0; morning = 1; }
      else if (b === 's6') {
        gold = 1; put(D, -1.42, sy(D), 0.3, 0.3); put(K, 1.22, sy(K), 0.55, -0.35); s.lanL.visible = true; D.userData.setExpr('happy'); K.userData.setExpr(t > P('s6', 0.62) ? 'happy' : 'normal'); const wg = Math.sin(t * 6);
        D.userData.tick(t, null, { legs: 'sit', head: [-0.02, 0.12, 0.05], arm: { 1: [0.13, 0.5 + 0.02 * wg, 0.62, 1, -0.6, 0], '-1': [-0.0, 0.36, 0.62, 1, -0.6, 0] } });
        K.userData.tick(t, null, { legs: 'sit', open: t < P('s6', 0.62), head: [-0.16, -0.2, 0] }); const a = ease(at('s6') + 0.2, at('s6') + 0.7, t); s.spot.visible = true; s.disc.material.opacity = 0.95 * a; s.rab.scale.setScalar(Math.max(0.01, 1.3 * ease(at('s6') + 0.5, at('s6') + 0.9, t)));
        s.rab.position.y = -0.1 + 0.05 * Math.abs(Math.sin(t * 3)); s.ears.forEach((e, i) => (e.rotation.z = e.userData.r + 0.16 * Math.sin(t * 6 + i * 0.7))); s.paw.rotation.z = 0.25 * wg;
      } else if (b === 's7') {
        gold = 1; family(); s.plate.visible = true; [[M, 0, -1, 0.1], [D, 1, 1, 0.6], [K, 2, 1, 1.4]].forEach(([g, i, k, f]) => { g.userData.setExpr('happy'); const kd = g === K, e = 0.5 + 0.5 * Math.sin(t * 2.6 + f * 2), x = kd ? 0.2 : 0.26, y = kd ? mix(0.18, 0.27, e) : mix(0.3, 0.42, e), z = kd ? 0.42 : 0.58; const o = kd ? null : [g.userData.sx + 0.1, 0.12, 0.34]; g.userData.tick(t, null, { legs: 'sit', head: [0.02, kd ? 0 : k * 0.16, 0.05 * Math.sin(t * 2 + f)], arm: { [k]: [x, y, z], [-k]: o || [0.36, 0.36 + 0.04 * Math.sin(t * 6), 0.24, 0.3, -1, 0] } }); bread(i, g, k, x, y, z); });
      } else if (b === 's8') { gold = 1; M.userData.setExpr('happy'); K.userData.setExpr('happy'); fanning(3, true); }
      else if (b === 's9') {
        family(); dark = t < ON ? 1 : t < ON + 0.08 ? 0.3 : t < ON + 0.15 ? 0.9 : 0; lampOn = 1 - dark; gold = 0.6; const yay = ease(ON + 0.2, ON + 0.5, t), sd = t > AGAIN - 0.7, hop = yay * (sd ? 0 : 1) * 0.05 * Math.abs(Math.sin(t * 8));
        for (const [g, k] of [[M, 1], [D, -1]]) { g.position.y += hop; g.userData.setExpr(yay > 0.5 && t < AGAIN + 0.9 ? 'happy' : 'normal'); const u = yay * (1 - ease(AGAIN + 0.3, AGAIN + 0.8, t)), x = g.userData.sx; g.userData.tick(t, null, { legs: 'sit', talk: yay > 0.5 && t < ON + 1.5, head: [0, t > AGAIN + 0.5 ? -k * 0.25 : 0, 0], arm: { [k]: [mix(x + 0.1, x + 0.44, u), mix(0.12, g.userData.sy + 0.18 + 0.04 * Math.sin(t * 9), u), 0.3, 0.3, -1, 0], [-k]: [x + 0.1, 0.12, 0.34] } }); }
        K.userData.setExpr(sd ? 'sad' : 'normal'); K.userData.tick(t, null, { legs: 'sit', talk: t > AGAIN && t < AGAIN + 1.0, head: [sd ? -0.02 : -0.14 * yay, 0, sd ? 0.08 : 0], arm: { 1: [0.3, 0.12, 0.28], '-1': [0.3, 0.12, 0.28] } });
      } else if (b === 's10') {
        family(); const g1 = ease(GOLD - 0.1, GOLD + 0.8, t); gold = mix(-0.55, 1, g1); [M, D, K].forEach((g, i) => { g.userData.setExpr(g1 > 0.3 ? 'happy' : 'normal'); g.userData.tick(t, null, { legs: 'sit', head: [0, i === 0 ? -0.16 : i === 1 ? 0.16 : 0, (i === 0 ? 0.1 : i === 1 ? -0.1 : 0.04 * Math.sin(t * 3))], arm: i === 2 ? null : knees(g) }); });
        s.hearts.forEach((o, i) => { const u = ((t - GOLD) * 0.24 + i * 0.143) % 1; o.visible = t > GOLD + 0.4 && u > 0; o.position.set(1.9 * Math.sin(i * 2.4), 2.0 + u * 1.1, -0.4 + 0.3 * Math.cos(i)); o.rotation.y = 0.5 * Math.sin(t * 2 + i); o.material.opacity = Math.sin(U.clamp(u) * PI); o.scale.setScalar(0.7 + 0.25 * (i % 3)); });
      } else {
        family(); dark = ease(PRESS, PRESS + 0.12, t); lampOn = 1 - dark; gold = 1; const rc = ease(PRESS - 0.6, PRESS - 0.1, t) * (1 - ease(PRESS + 0.5, PRESS + 1.0, t)), joy = t > PRESS + 0.45, n = (t - PRESS - 0.45);
        M.updateMatrixWorld(true); const v = M.userData.up.worldToLocal(s.btn.getWorldPosition(V3())); v.z += 0.1; v.y += 0.03; M.userData.setExpr(joy ? 'happy' : 'normal'); const kn = knees(M)[1]; M.userData.tick(t, null, { legs: 'sit', head: [0.04, joy ? -0.18 : 0.3 * rc, 0], arm: { 1: [mix(kn[0], v.x, rc), mix(kn[1], v.y, rc), mix(kn[2], v.z, rc), 1, -0.3, 0], '-1': kn } });
        D.userData.setExpr(joy ? 'happy' : 'normal'); D.userData.tick(t, null, { legs: 'sit', head: [0, 0.2, 0], arm: knees(D) });
        const up = ease(PRESS + 0.45, PRESS + 0.7, t); K.position.y = mix(sy(K), 0, up) + (up >= 1 ? 0.13 * Math.abs(Math.sin((n - 0.25) * 5.5)) : 0); K.userData.setExpr(joy ? 'happy' : 'normal'); K.userData.tick(t, null, { legs: up > 0.5 ? 'stand' : 'sit', head: [joy ? -0.06 : -0.02, joy ? 0 : 0.2 * rc, 0], arm: joy ? null : { 1: [0.3, 0.12, 0.28], '-1': [0.3, 0.12, 0.28] } });
      }
      /* light: blue dark for the parents' night, gold for the child's */
      const g = Math.max(0, gold), lo = Math.min(0, gold);
      s.hemi.intensity = mix(0.72, 0.36 + 0.12 * g + 0.2 * lo, dark); s.hemi.color.copy(FAM.col('#fff6ea')).lerp(FAM.col('#7f90ea').lerp(FAM.col('#ffb48c'), 0.75 * g), dark);
      s.key.position.set(S - 3.6, 6.2, 6); s.key.target.position.set(S, 0.6, 0); s.key.intensity = mix(0.95 + 0.05 * morning, 0.2, dark); s.key.color.copy(FAM.col(morning ? '#fff0da' : '#ffe9cc')).lerp(FAM.col('#8ea4ee'), dark); s.dirs.forEach((d) => (d.intensity = d.userData.i0 * mix(1, 0.35, dark)));
      const lap = b === 's1'; s.glow.position.set(S + (lap ? 0.35 : b === 's2' ? 0.25 : 0.2), lap ? 1.0 : b === 's2' ? 1.35 : 1.15, lap ? 1.5 : 2.7); s.glow.color.copy(FAM.col(lap ? '#a9ccff' : g > 0.5 ? '#ffc46e' : '#ffdca6')); s.glow.intensity = dark * (lap ? 0.75 : 0.68 + 0.85 * g + 0.75 * lo) * (1 + 0.02 * Math.sin(t * 13));
      s.shM.emissiveIntensity = b === 's9' || b === 's11' ? 0.6 * lampOn : morning ? 0.05 : 0; s.sky.material.color.copy(FAM.col(morning ? '#bfe3f5' : '#2c3a6b')); s.stars.forEach((o) => (o.visible = !morning));
      if (gold >= 0.9 && dark > 0.5) s.motes.forEach((o, i) => { const u = (t * (0.05 + 0.01 * (i % 5)) + i * 0.137) % 1; o.visible = true; o.position.set(S + 2.5 * Math.sin(i * 2.1 + t * 0.1), 0.4 + 2.7 * u, -0.9 + 0.35 * Math.cos(i * 1.7)); o.material.opacity = Math.sin(u * PI) * (0.6 + 0.4 * Math.sin(t * 3 + i)); });
      VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#7ea4c2', '#b57f5b'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const bubble = (str, o, yy, t0, t1, dx, col) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.25); if (a <= 0) return; let [x, y] = Array.isArray(o) ? o : wp(o, yy); const tx0 = x; y -= 74; x += dx || 0; g.save(); g.globalAlpha = a; g.font = '600 50px Kanit,sans-serif'; const w = g.measureText(str).width + 64, h = 94; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
        g.shadowColor = 'rgba(70,20,10,.28)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col || '#3b2020'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const kid = S.kid.userData.head, mom = S.mom.userData.head, dad = S.dad.userData.head;
      if (b === 's1') bubble('อ้าว! เน็ต!', dad, 0.98, OFF + 0.35, end('s1') - 0.1, 0, '#3f6fb5');
      if (b === 's4') bubble('รูปอะไรลูก?', mom, 1.12, ASK - 0.05, end('s4') - 0.05, 0);
      if (b === 's9') { bubble('เย้! ไฟมาแล้ว', dad, 1.0, ON + 0.35, AGAIN - 0.75, 0); bubble('ดับอีกได้ไหม', kid, 0.95, AGAIN - 0.05, end('s9') - 0.05, 0, '#d5404c'); }
      if (b === 's11') bubble('เย้!', kid, 0.95, PRESS + 0.6, PRESS + 1.6, 0, '#d5404c');
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.15, y: 330, instant: true, lines: [[108, ['คืนที่ไฟดับ', '#ffe08a']], [62, ['แม่ว่าแย่มาก ลูกจำอีกแบบ', '#fff']]] },
      { t0: at('s1') + 0.15, t1: OFF - 0.05, y: 350, lines: [[70, ['งานพ่อยังไม่เสร็จ', '#fff']]] },
      { t0: TM('s1', 1, 0.75), t1: end('s1') - 0.1, y: 330, lines: [[76, ['บ้านก็ร้อน', '#ffe08a']]] },
      { t0: at('s2') + 0.15, t1: end('s2') - 0.1, y: 330, lines: [[66, ['ข้าวยังไม่ทันสุก', '#fff']], [66, ['ได้กินแค่ขนมปัง', '#ffe08a']]] },
      { t0: at('s3') + 0.15, t1: end('s3') - 0.15, y: 330, lines: [[66, ['พัดให้ลูก', '#fff']], [76, ['จนเมื่อยทั้งแขน', '#ffe08a']]] },
      { t0: at('s4') + 0.2, t1: ASK - 0.15, y: 330, lines: [[60, ['เช้ามา ลูกยื่นการ์ดให้', '#fff']], [80, ['ดำทั้งแผ่น', '#ffe08a']]] },
      { t0: at('s5') + 0.2, t1: end('s5') - 0.3, y: 330, lines: [[66, ['วันที่หนู', '#fff']], [80, ['มีความสุขที่สุด', '#ffe08a']]] },
      { t0: at('s6') + 0.15, t1: end('s6') - 0.1, y: 330, lines: [[60, ['คืนนั้นของลูก', '#fff']], [74, ['พ่อไม่ทำงาน', '#ffe08a']]] },
      { t0: at('s7') + 0.15, t1: end('s7') - 0.1, y: 330, lines: [[62, ['ขนมปังแผ่นเดียว', '#fff']], [76, ['คือปิกนิกกลางบ้าน', '#ffe08a']]] },
      { t0: at('s8') + 0.15, t1: end('s8') - 0.1, y: 330, lines: [[62, ['แม่นั่งอยู่ข้างๆ', '#fff']], [76, ['ไม่ลุกไปไหนเลย', '#ffe08a']]] },
      { t0: at('s10') + 0.15, t1: GOLD - 0.1, y: 330, lines: [[70, ['ลูกไม่ได้จำว่ามันมืด', '#fff']]] },
      { t0: GOLD, t1: end('s10') - 0.1, y: 330, lines: [[62, ['ลูกจำว่า', '#fff']], [92, ['เราอยู่กันครบ', '#ffe08a']]] },
      { t0: at('s11') + 0.15, t1: end('s11'), y: 330, lines: [[66, ['คืนนี้… ลองปิดไฟเอง', '#fff']], [92, ['สัก 10 นาที', '#ffe08a']]] },
    ],
    trans: ['s1', 's4', 's6', 's11'].map((id) => ({ t: at(id) - 0.3, dur: 0.6, type: 'iris', color: id === 's4' ? '#ffd9a8' : id === 's11' ? '#e39a78' : '#3c456f' })),
    audio: [[0.3, 'cricket', { dur: 3 }], [at('s1') + 0.2, 'type', { n: Math.max(4, Math.floor((OFF - at('s1') - 0.4) / 0.14)) }], [OFF, 'poweroff'], [at('s2') + 0.1, 'cricket', { dur: 3 }], [at('s3') + 0.1, 'fan', { n: 6 }], [at('s4') + 0.1, 'steps', { n: 3 }], [OPEN, 'paperopen'], [CLOSE + 0.2, 'soft'], [at('s6') + 0.5, 'pop'], [P('s6', 0.64), 'giggle'], [at('s7') + 0.6, 'giggle'], [at('s8') + 0.1, 'fan', { n: 4 }], [ON, 'click'], [ON + 0.1, 'ding'], [GOLD + 0.2, 'soft'], [PRESS, 'click'], [PRESS + 0.05, 'poweroff'], [PRESS + 0.7, 'giggle']],
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, at('s4') - 0.1, CK.MUSIC.SAD), CK.musicBed(at('s4'), AGAIN - 0.9, CK.MUSIC.HOPE), CK.musicBed(at('s10'), DUR - 1.4, CK.MUSIC.HOPE)],
  });
})();
