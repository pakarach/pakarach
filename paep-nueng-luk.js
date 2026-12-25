/* พ่อแม่หัวจะปวด — แป๊บนึงลูก (touching story, ~55 s, voice Laomedeia, first clip with kit-family; 25 Dec 2026)
   Build: node build.js paep-nueng-luk.js paep-nueng-luk.html --kit clay,family --title "แป๊บนึงลูก" --data reel=docs/family/safe.json --data vo=vo-paep-nueng-luk.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, DATA = window.DATA || {}, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const BEATS = [['cover', 2.6], ['s1', 6], ['s2', 5], ['s3', 7], ['s4', 7], ['s5', 5.5], ['s6', 3.4], ['s7', 6], ['s8', 3.6], ['s9', 4], ['end', 1.6]];
  if (DATA.vo) { const add = { s4: 1.2, s6: 1.7, s8: 1.2, s9: 1.6 }; (DATA.vo.segs || []).forEach((q, i) => { const id = BEATS[i + 1][0]; BEATS[i + 1][1] = Math.max(BEATS[i + 1][1] * 0.6, q[1] - q[0] + 0.9 + (add[id] || 0)); }); }
  const B = VE.beats(BEATS, DATA.vo), at = B.at, end = B.end, DUR = B.DUR, MK = (DATA.vo && DATA.vo.marks) || {};
  const ph = (id, t) => U.clamp((t - at(id)) / B.dur(id)), P = (id, f) => at(id) + B.dur(id) * f;
  const TM = (id, i, f) => (MK[id] && MK[id][i] != null ? at(id) + B.lead + MK[id][i] : P(id, f));
  const ease = (a, b, t) => { const x = U.clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
  const KN = TM('s5', 1, 0.36);
  const X = { liv: 0, kit: 40, tab: 80, hall: 120 };
  const ORDER = BEATS.map((b) => b[0]).filter((k) => k !== 'end'), beatAt = (t) => ORDER.find((k) => t < end(k)) || 's9';
  /* frame: width in units, `top` lands at y ~ 800 of 1920 */
  const FW = (cx, cz, width, top, tilt, yaw) => { tilt = tilt == null ? 0.1 : tilt; yaw = yaw || 0; const k = 1080 / width, d = 960 / k / Math.tan(13 * PI / 180), yc = top - 260 / k; return { pos: [cx + d * Math.cos(tilt) * Math.sin(yaw), yc + d * Math.sin(tilt), cz + d * Math.cos(tilt) * Math.cos(yaw)], look: [cx, yc, cz], fov: 26 }; };
  const SH = {
    cover: [FW(0.05, 0.9, 3.8, 2.2, 0.06), FW(0.05, 0.9, 3.6, 2.16, 0.06)],
    s1: [FW(0.35, 0, 4.5, 2.6, 0.1), FW(0.35, 0, 4.1, 2.55, 0.1)],
    s2: [FW(X.kit + 0.1, 0, 4.5, 2.6, 0.1), FW(X.kit + 0.1, 0, 4.1, 2.55, 0.1)],
    s3: [FW(X.tab - 0.45, 0, 4.7, 2.45, 0.14), FW(X.tab - 0.5, 0, 4.3, 2.4, 0.14)],
    s4: [FW(-0.1, 0.9, 4.6, 1.9, 0.22), FW(-0.1, 0.9, 5.4, 2.2, 0.2)],
    s5: [FW(X.hall + 0.2, 0, 4.4, 2.75, 0.06), FW(X.hall + 0.2, 0, 4.1, 2.7, 0.06)],
    s6: [FW(X.hall + 0.55, 0, 3.3, 2.7, 0.05), FW(X.hall + 0.62, 0, 2.9, 2.66, 0.05)],
    s7: [FW(0.1, 0.7, 3.9, 2.25, 0.08), FW(-0.1, 0.8, 3.4, 2.1, 0.07)],
    s8: [FW(0.08, 1.0, 4.3, 2.4, 0.1), FW(0.08, 1.0, 4.1, 2.35, 0.1)],
    s9: [FW(0.08, 1.0, 4.1, 2.35, 0.1), FW(0.1, 1.0, 4.6, 2.5, 0.12)],
  };
  const CAM = []; for (const id of ORDER) CAM.push(Object.assign({ t: at(id) }, SH[id][0]), Object.assign({ t: end(id) - 0.001 }, SH[id][1]));
  let CAMR = null; const wp = (o, y) => { const v = V3(0, y || 0, 0); o.localToWorld(v); v.project(CAMR); return [(v.x + 1) * 540, (1 - v.y) * 960]; };

  const au = () => VE.audio;
  VE.registerSfx('steps', (t, o) => { for (let i = 0; i < ((o && o.n) || 4); i++) au().tone(t + i * 0.35, 95, 0.05, { f2: 60, vol: 0.1 }); });
  VE.registerSfx('knock', (t) => { for (let i = 0; i < 3; i++) { au().tone(t + i * 0.2, 210, 0.06, { f2: 120, vol: 0.2 }); au().noise(t + i * 0.2, 0.03, { type: 'bandpass', f: 900, vol: 0.12 }); } });
  VE.registerSfx('water', (t, o) => au().noise(t, (o && o.dur) || 3, { type: 'bandpass', f: 1800, vol: 0.02, att: 0.3 }));
  VE.registerSfx('type', (t, o) => { for (let i = 0; i < ((o && o.n) || 8); i++) au().noise(t + i * 0.14 + (i % 3) * 0.03, 0.025, { type: 'highpass', f: 3500, vol: 0.03 }); });
  VE.registerSfx('softpop', (t) => au().tone(t, 620, 0.09, { f2: 380, vol: 0.06 }));
  VE.registerSfx('soft', (t) => [784, 988, 1175].forEach((f, i) => au().tone(t + i * 0.13, f, 0.3, { vol: 0.04, rel: 0.7 })));

  VE.run({
    DUR, file: 'paep-nueng-luk', title: 'แป๊บนึงลูก', coverAt0: true,
    brand: { name: 'พ่อแม่หัวจะปวด', series: 'เรื่องเล็กๆ ในบ้าน', icon: 'heart', color: '#ff8fab', bg: ['#ffe8f0', '#fff4e6'], endLine: 'ติดตามไว้ หัวจะได้ไม่ปวด', motif: { notes: ['C5', 'E5', 'G5'], gap: 0.09, timbre: 'bell' } },
    vignette: 'rgba(60,24,20,.42)',
    setup({ scene, renderer }) {
      FAM.init(renderer); const key = FAM.lights(scene), hemi = scene.children.find((o) => o.isHemisphereLight); scene.add(key.target);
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
      const child = (c, kind) => { c.lineWidth = 7; c.lineCap = 'round'; c.fillStyle = '#fffaf0'; c.fillRect(0, 0, 256, 180); const man = (x, h, col) => { c.strokeStyle = col; c.beginPath(); c.arc(x, 150 - h, 17, 0, 7); c.moveTo(x, 167 - h); c.lineTo(x, 150 - h * 0.28); c.lineTo(x - 13, 160); c.moveTo(x, 150 - h * 0.28); c.lineTo(x + 13, 160); c.moveTo(x - 22, 150 - h * 0.55); c.lineTo(x + 22, 150 - h * 0.55); c.stroke(); }; man(92, 92, '#f2a416'); man(146, 62, '#e8505b'); c.strokeStyle = '#ffb400'; c.beginPath(); c.arc(218, 38, 18, 0, 7); c.stroke(); c.strokeStyle = '#57b66a'; c.beginPath(); c.moveTo(10, 168); c.lineTo(246, 168); c.stroke(); c.fillStyle = '#f0607a'; c.beginPath(); c.arc(114, 28, 10, 0, 7); c.arc(130, 28, 10, 0, 7); c.fill(); c.beginPath(); c.moveTo(104, 32); c.lineTo(122, 54); c.lineTo(140, 32); c.fill(); };
      const drawT = FAM.tex(256, 180, child), paper = () => { const o = new T.Mesh(new T.BoxGeometry(0.5, 0.35, 0.012), [0, 1, 2, 3, 4, 5].map((i) => FAM.mat('#ffffff', 0.9, i === 4 ? { map: drawT } : {}))); o.castShadow = true; return o; };
      const teddy = () => { const g = new T.Group(), c = '#b9794a', d = '#e6bd92'; ball(g, 0.14, c, 0, 0, 0, 1, 1.12, 0.9); ball(g, 0.09, d, 0, 0, 0.075, 1, 1.1, 0.6); ball(g, 0.13, c, 0, 0.23, 0.01, 1.08, 0.95, 0.95); ball(g, 0.055, d, 0, 0.2, 0.115, 1.2, 0.9, 0.7); ball(g, 0.018, '#2a1c1c', 0, 0.215, 0.155); for (const k of [-1, 1]) { ball(g, 0.05, c, k * 0.105, 0.335, 0, 1, 1, 0.6); ball(g, 0.017, '#2a1c1c', k * 0.05, 0.255, 0.122); ball(g, 0.055, c, k * 0.15, 0.06, 0.04, 0.9, 1.4, 0.9); ball(g, 0.065, c, k * 0.085, -0.13, 0.07, 1, 1, 1.25); } return g; };
      const bt = FAM.tex(256, 128, (c) => { ['#e8505b', '#fff6ea', '#3f7fd0', '#fff6ea', '#f2b632', '#fff6ea'].forEach((k, i) => { c.fillStyle = k; c.fillRect(i * 43, 0, 43, 128); }); });
      const beach = () => { const o = new T.Mesh(new T.SphereGeometry(0.2, 40, 30), FAM.mat('#ffffff', 0.45, { map: bt })); o.castShadow = true; o.rotation.set(0.5, 0, 0.4); return o; };

      /* living room */
      const L = room(X.liv, '#f7cdb0', '#c98a5e');
      const sofa = new T.Group(); sofa.position.set(1.0, 0, -0.55); L.add(sofa); const sc = '#7fa8a0', sd = '#6d958e';
      box(sofa, 2.5, 0.32, 1.0, sd, 0, 0.2, 0, 0.1); box(sofa, 2.5, 1.0, 0.32, sc, 0, 0.72, -0.42, 0.14); for (const k of [-1, 1]) { box(sofa, 0.32, 0.72, 1.04, sc, k * 1.27, 0.4, 0.01, 0.14); box(sofa, 1.06, 0.16, 0.86, sc, k * 0.55, 0.4, 0.08, 0.07); }
      const cu = box(sofa, 0.46, 0.46, 0.16, '#f2b632', 0.86, 0.68, -0.12, 0.08); cu.rotation.set(-0.3, -0.2, 0.15);
      const win = new T.Group(); win.position.set(-1.35, 2.75, -1.46); L.add(win); const sky = new T.Mesh(new T.PlaneGeometry(1.5, 1.6), new T.MeshBasicMaterial({ color: FAM.col('#bfe3f5') })); win.add(sky); for (const [w, h, x, y] of [[1.7, 0.12, 0, 0.84], [1.8, 0.14, 0, -0.84], [0.12, 1.7, -0.8, 0], [0.12, 1.7, 0.8, 0], [0.06, 1.6, 0, 0], [1.6, 0.06, 0, 0]]) box(win, w, h, 0.1, '#fff6ea', x, y, 0.04, 0.02);
      const fr = new T.Group(); fr.position.set(1.05, 2.5, -1.45); L.add(fr); box(fr, 0.86, 0.66, 0.06, '#a8683f', 0, 0, 0, 0.03); const pic = paper(); pic.position.z = 0.04; pic.scale.set(1.4, 1.4, 1); fr.add(pic);
      cyl(L, 0.05, 0.05, 1.7, '#8a5a3c', -1.85, 0.85, -1.05); cyl(L, 0.24, 0.26, 0.06, '#8a5a3c', -1.85, 0.03, -1.05); const shade = cyl(L, 0.22, 0.38, 0.42, FAM.mat('#ffe6b8', 0.8, { emissive: FAM.col('#ffb765'), emissiveIntensity: 0.35 }), -1.85, 1.8, -1.05);
      const rug = cyl(L, 1.75, 1.75, 0.035, '#e98f7f', -0.1, 0.018, 1.0); cyl(L, 1.45, 1.45, 0.04, '#f3b29f', -0.1, 0.021, 1.0);
      /* toys for the time-lapse */
      const toys = []; const toy = (o, x, y, z, ry) => { o.position.set(x, y, z); o.rotation.y = ry || 0; L.add(o); toys.push(o); return o; };
      toy(beach(), -1.05, 0.24, 1.25); { const g = new T.Group(); box(g, 0.24, 0.24, 0.24, '#f2b632', -0.13, 0.12, 0, 0.03); box(g, 0.24, 0.24, 0.24, '#3f7fd0', 0.13, 0.12, 0.02, 0.03); const c = box(g, 0.24, 0.24, 0.24, '#e8505b', 0, 0.36, 0, 0.03); c.rotation.y = 0.4; toy(g, 0.75, 0.04, 0.75, -0.3); }
      { const g = new T.Group(); box(g, 0.5, 0.16, 0.26, '#e8505b', 0, 0.15, 0, 0.07); box(g, 0.26, 0.16, 0.23, '#fff6ea', -0.03, 0.29, 0, 0.06); for (const x of [-0.15, 0.15]) for (const z of [-0.13, 0.13]) { const w = cyl(g, 0.075, 0.075, 0.06, '#3a2c2c', x, 0.08, z); w.rotation.x = PI / 2; } toy(g, 0.35, 0.04, 1.75, 0.5); }
      { const p = paper(); const g = new T.Group(); p.rotation.x = -PI / 2; g.add(p); toy(g, -0.75, 0.05, 1.85, 0.3); } toy(teddy(), -0.15, 0.235, 1.0, 0.1);

      /* kitchen */
      const K = room(X.kit, '#cfe0d2', '#c08a63'); const st = FAM.tex(256, 128, (c) => { c.fillStyle = '#fff8ee'; c.fillRect(0, 0, 256, 128); c.strokeStyle = '#dcd2c2'; c.lineWidth = 4; for (let i = 0; i < 5; i++) { c.strokeRect(i * 64, 0, 64, 64); c.strokeRect(i * 64, 64, 64, 64); } }); st.wrapS = T.RepeatWrapping; st.repeat.set(3, 1);
      const sp = new T.Mesh(new T.PlaneGeometry(8, 1.3), FAM.mat('#ffffff', 0.5, { map: st })); sp.position.set(0, 1.5, -1.47); K.add(sp);
      box(K, 5.2, 0.24, 0.8, '#e9a08c', 0.4, 3.15, -1.1, 0.04); const plates = [['#fff8ee', -0.9], ['#f2b632', -0.35], ['#8fc9ee', 0.25], ['#fff8ee', 1.7]]; plates.forEach(([c, x]) => cyl(K, 0.17, 0.12, 0.26, c, x, 3.4, -1.0));
      /* the sink island faces the camera, mom behind it */
      const isl = new T.Group(); isl.position.set(0.95, 0, 0.62); K.add(isl); box(isl, 1.75, 0.6, 0.62, '#f1c9a5', 0, 0.3, 0, 0.05); box(isl, 1.9, 0.09, 0.74, '#fff3e2', 0, 0.64, 0, 0.04); for (const k of [-1, 1]) { box(isl, 0.7, 0.4, 0.03, '#e9b68c', k * 0.42, 0.3, 0.32, 0.03); ball(isl, 0.03, '#8a5a3c', k * 0.14, 0.38, 0.35); }
      const tub = cyl(isl, 0.3, 0.24, 0.2, '#8fc9ee', -0.2, 0.78, 0.02); const foam = []; for (let i = 0; i < 16; i++) foam.push(ball(isl, 0.05 + (i % 4) * 0.014, FAM.mat('#ffffff', 0.35), -0.2 + 0.22 * Math.cos(i * 2.4) * Math.sqrt(i / 16), 0.88, 0.02 + 0.22 * Math.sin(i * 2.4) * Math.sqrt(i / 16)));
      for (let i = 0; i < 4; i++) cyl(isl, 0.2, 0.13, 0.035, i % 2 ? '#fff8ee' : '#f3b29f', 0.5, 0.71 + i * 0.04, 0.02);

      /* work table */
      const W = room(X.tab, '#cdd3e6', '#b98262'); box(W, 1.9, 0.08, 0.95, '#c98d5c', 0.15, 0.62, 0.6, 0.04); for (const a of [-1, 1]) for (const b of [-1, 1]) box(W, 0.09, 0.58, 0.09, '#a87048', 0.15 + a * 0.85, 0.3, 0.6 + b * 0.38, 0.03);
      const stool = cyl(W, 0.36, 0.33, 0.34, '#8d7bb5', 0.35, 0.17, -0.16);
      const lap = new T.Group(); lap.position.set(0.35, 0.665, 0.52); W.add(lap); box(lap, 0.56, 0.025, 0.36, '#c4c9d4', 0, 0.012, 0, 0.01); const lid = box(lap, 0.56, 0.38, 0.025, '#d5d9e2', 0, 0.2, 0.25, 0.01); lid.rotation.x = 0.32; const hrt = ball(lap, 0.035, '#ff8fab', 0, 0.2, 0.267, 1, 1, 0.3);
      cyl(W, 0.08, 0.07, 0.15, '#e8505b', 0.88, 0.735, 0.72); box(W, 0.3, 0.05, 0.4, '#3f7fd0', 0.9, 0.685, 0.36, 0.01).rotation.y = 0.2; box(W, 0.28, 0.05, 0.38, '#f2b632', 0.9, 0.735, 0.36, 0.01).rotation.y = -0.1;
      const cal = new T.Group(); cal.position.set(1.1, 2.6, -1.45); W.add(cal); box(cal, 0.8, 0.9, 0.05, '#fff8ee', 0, 0, 0, 0.03); box(cal, 0.8, 0.22, 0.06, '#e8505b', 0, 0.35, 0, 0.03); for (let i = 0; i < 12; i++) box(cal, 0.1, 0.09, 0.03, i < 7 ? '#d9cbb8' : '#efe4d4', -0.27 + (i % 4) * 0.18, 0.1 - Math.floor(i / 4) * 0.17, 0.02, 0.01);
      box(W, 1.3, 0.08, 0.34, '#a87048', -1.1, 2.3, -1.3, 0.03); [['#e8505b', 0.42], ['#f2b632', 0.36], ['#7fa8a0', 0.46], ['#3f7fd0', 0.38], ['#ee9fb0', 0.42]].forEach(([c, h], i) => box(W, 0.12, h, 0.26, c, -1.55 + i * 0.14, 2.34 + h / 2, -1.3, 0.02));

      /* hallway, years later */
      const H = room(X.hall, '#a9b4c9', '#a07860', '#93a0b8'); const dr = new T.Group(); dr.position.set(-0.35, 0, -1.4); H.add(dr); box(dr, 1.75, 3.0, 0.1, '#fff1e0', 0, 1.5, -0.03, 0.03); box(dr, 1.45, 2.82, 0.12, '#c98d5c', 0, 1.42, 0.02, 0.03); for (const [y, h] of [[2.05, 1.0], [0.75, 1.1]]) box(dr, 1.05, h, 0.04, '#b87c4c', 0, y, 0.08, 0.03); ball(dr, 0.07, '#f2c14e', -0.56, 1.3, 0.14);
      const st0 = FAM.tex(256, 180, child), note = new T.Mesh(new T.PlaneGeometry(0.44, 0.31), FAM.mat('#d8cfc4', 0.9, { map: st0 })); note.position.set(0.02, 2.2, 0.105); note.rotation.z = 0.05; dr.add(note);
      const slit = new T.Mesh(new T.PlaneGeometry(1.36, 0.05), new T.MeshBasicMaterial({ color: FAM.col('#ffd68c') })); slit.position.set(0, 0.035, 0.085); dr.add(slit);
      box(H, 0.62, 0.8, 0.05, '#fff1e0', 1.55, 2.6, -1.45, 0.03); box(H, 0.48, 0.66, 0.05, '#7fa8a0', 1.55, 2.6, -1.43, 0.02);

      /* cast */
      const mom = FAM.make('mom'), old = FAM.make('mom', { hair: '#94857b' }), kid = FAM.make('mama'); for (const o of [mom, old, kid]) { o.rotation.order = 'YXZ'; scene.add(o); }
      const phone = new T.Group(); box(phone, 0.17, 0.3, 0.025, '#33302f', 0, 0, 0, 0.012); const scr = new T.Mesh(new T.PlaneGeometry(0.145, 0.26), new T.MeshBasicMaterial({ color: FAM.col('#dff1ff') })); scr.position.z = -0.014; scr.rotation.y = PI; phone.add(scr); scene.add(phone);
      const ht = teddy(), hb = beach(), hp = paper(); kid.userData.up.add(ht, hb); scene.add(hp);
      const plate = new T.Group(); cyl(plate, 0.24, 0.15, 0.05, '#fff8ee', 0, 0, 0); for (let i = 0; i < 6; i++) { const a = i * 1.05; const s = ball(plate, 0.075, i % 2 ? '#ffcf4d' : '#f0605a', 0.11 * Math.cos(a), 0.05, 0.11 * Math.sin(a), 1.2, 0.6, 0.7); s.rotation.y = -a; } old.userData.up.add(plate);
      const wet = [ball(scene, 0.03, '#ffffff', 0, 0, 0)]; wet[0].visible = false;
      const hearts = []; for (let i = 0; i < 7; i++) { const q = new T.Shape(); q.moveTo(0, -0.1); q.bezierCurveTo(-0.16, 0, -0.1, 0.13, 0, 0.05); q.bezierCurveTo(0.1, 0.13, 0.16, 0, 0, -0.1); const o = new T.Mesh(new T.ExtrudeGeometry(q, { depth: 0.03, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3 }), FAM.mat(i % 2 ? '#ff8fab' : '#e8505b', 0.6, { transparent: true })); scene.add(o); hearts.push(o); }
      return { key, hemi, sky, shade, toys, foam, mom, old, kid, phone, scr, ht, hb, hp, plate, hearts, slit, stool };
    },
    update(t, s, { camera }) {
      CAMR = camera; const b = beatAt(t), p = ph(b, t), M = s.mom, K = s.kid, O = s.old, S = b === 's2' ? X.kit : b === 's3' ? X.tab : b === 's5' || b === 's6' ? X.hall : X.liv;
      let warm = 1, tone = '#fff0da', kx = -3.6, amb = 0.72; M.visible = K.visible = O.visible = false; s.phone.visible = s.hp.visible = s.ht.visible = s.hb.visible = false; s.toys.forEach((o, i) => { o.visible = false; o.scale.setScalar(1); }); s.toys[0].position.set(-1.05, 0.24, 1.25); s.hearts.forEach((o) => (o.visible = false));
      const put = (g, x, y, z, ry) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry || 0, 0); };
      const hug = (y) => ({ 1: [0.13, y, 0.34], '-1': [0.13, y, 0.34] });
      const phoneAct = (talk) => ({ legs: 'sit', down: true, head: [0.3, -0.05, 0], talk, arm: { 1: [0.1, 0.4, 0.42], '-1': [0.1, 0.4, 0.42] } });
      const holdPhone = () => { s.phone.visible = true; M.updateMatrixWorld(true); const v = V3(0, 0.46, 0.47); M.userData.up.localToWorld(v); s.phone.position.copy(v); s.phone.rotation.set(-0.45, M.rotation.y, 0); };
      const sofaY = FAM.seat(M, 0.48);
      if (b === 'cover' || b === 's1' || b === 's7') {
        const c0 = b === 'cover', ask = b === 's1' ? t > TM('s1', 0, 0.45) && t < TM('s1', 0, 0.45) + 1.0 : b === 's7' ? t > TM('s7', 0, 0.66) && t < TM('s7', 0, 0.66) + 1.0 : false, no = b === 's1' && t > TM('s1', 1, 0.75);
        put(M, 1.0, sofaY, -0.32, -0.18); M.userData.setExpr('normal'); const mt = no && t < TM('s1', 1, 0.75) + 0.95;
        M.userData.tick(t, null, phoneAct(mt)); holdPhone();
        const w = b === 's1' ? ease(at('s1') + 0.05, at('s1') + 1.3, t) : 1; const kxp = c0 ? -0.62 : b === 's7' ? -0.62 : mix(-2.9, -0.55, w), kz = c0 ? 1.15 : 0.75;
        put(K, kxp, 0, kz, c0 ? 0.12 : b === 's7' ? 0.25 : w < 1 ? 1.1 : mix(1.1, 0.62, ease(at('s1') + 1.3, at('s1') + 1.7, t))); if (w < 1) K.position.y = 0.04 * Math.abs(Math.sin(t * 9));
        K.userData.setExpr(no && t > TM('s1', 1, 0.75) + 0.7 ? 'sad' : 'normal'); s.ht.visible = true; s.ht.position.set(0, 0.17, 0.4); s.ht.rotation.set(0, 0, 0.04 * Math.sin(t * 2));
        K.userData.tick(t, null, { arm: hug(0.2), legs: w < 1 ? 'walk' : 'stand', talk: ask, head: [c0 ? -0.04 : no ? 0.1 : -0.1, c0 ? 0 : 0.12, 0] });
      } else if (b === 's2') {
        put(M, S + 0.75, 0, -0.02, 0.0); const ask = TM('s2', 0, 0.45), no = TM('s2', 1, 0.75); M.userData.setExpr('normal'); const c = Math.sin(t * 7);
        M.userData.tick(t, null, { down: true, head: [0.26, 0, 0], talk: t > no && t < no + 0.95, arm: { 1: [0.1 + 0.05 * c, 0.5, 0.5 + 0.04 * Math.cos(t * 7), 1, 0.2, 0], '-1': [0.12 - 0.05 * c, 0.5, 0.5, 1, 0.2, 0] } });
        const w = ease(at('s2') + 0.05, at('s2') + 1.2, t); put(K, S + mix(-2.9, -0.92, w), 0.04 * (w < 1 ? Math.abs(Math.sin(t * 9)) : 0), 0.8, w < 1 ? 1.1 : 0.6); K.userData.setExpr(t > no + 0.7 ? 'sad' : 'normal'); s.hb.visible = true; s.hb.position.set(0, 0.2, 0.43);
        K.userData.tick(t, null, { arm: { 1: [0.17, 0.2, 0.36], '-1': [0.17, 0.2, 0.36] }, legs: w < 1 ? 'walk' : 'stand', talk: t > ask && t < ask + 1, head: [t > no ? 0.1 : -0.1, 0.12, 0] });
        s.foam.forEach((f, i) => f.scale.setScalar(1 + 0.1 * Math.sin(t * 5 + i)));
      } else if (b === 's3') {
        put(M, S + 0.35, FAM.seat(M, 0.36), -0.14, 0); M.userData.setExpr('normal'); M.userData.tick(t, null, { legs: 'sit', down: true, head: [0.28, 0, 0], arm: { 1: [0.13, 0.36 + 0.02 * Math.sin(t * 19), 0.5, 1, -0.2, 0], '-1': [0.13, 0.36 + 0.02 * Math.sin(t * 17 + 1), 0.5, 1, -0.2, 0] } });
        const a = at('s3'), w = ease(a, a + 1.3, t), pl = ease(P('s3', 0.42), P('s3', 0.42) + 0.6, t), tn = ease(P('s3', 0.62), P('s3', 0.62) + 0.5, t), go = U.clamp((t - P('s3', 0.68)) / (end('s3') - P('s3', 0.68)));
        const kx0 = mix(-3.2, -1.33, w), x = S + kx0 - 2.1 * go; put(K, x, (w < 1 || go > 0) ? 0.035 * Math.abs(Math.sin(t * (go > 0 ? 7 : 9))) : 0, mix(0.72, 1.0, go), mix(1.12, -1.0, tn)); K.userData.setExpr('sad');
        const hold = pl < 1 && tn === 0; K.userData.tick(t, null, { legs: w < 1 || go > 0 ? 'walk' : 'stand', head: [go > 0 ? 0.24 : 0.14, go > 0 ? 0.2 : 0, 0], arm: hold ? { 1: [0.15, mix(0.26, 0.4, pl), mix(0.34, 0.42, pl)], '-1': [0.15, mix(0.26, 0.4, pl), mix(0.34, 0.42, pl)] } : null });
        s.hp.visible = true; K.updateMatrixWorld(true); const v = V3(0, 0.27, 0.36); K.userData.up.localToWorld(v); const q0 = new T.Quaternion().setFromEuler(new T.Euler(-0.5, K.rotation.y, 0, 'YXZ')), q1 = new T.Quaternion().setFromEuler(new T.Euler(-PI / 2, 0, 0.25, 'YXZ')); const tgt = V3(S - 0.5, 0.672, 0.75);
        if (tn === 0) { s.hp.position.copy(v).lerp(tgt, pl); s.hp.position.y += 0.1 * Math.sin(pl * PI); s.hp.quaternion.copy(q0).slerp(q1, pl); } else { s.hp.position.copy(tgt); s.hp.quaternion.copy(q1); }
        warm = 0.92;
      } else if (b === 's4') {
        const day = (t - at('s4')) * 0.9; kx = -5 * Math.cos(day * 2.2); warm = 0.72 + 0.28 * Math.abs(Math.sin(day * 2.2 + 0.8)); const n = s.toys.length;
        s.toys.forEach((o, i) => { const t0 = P('s4', 0.22 + i * 0.14), k = 1 - ease(t0, t0 + 0.35, t); o.visible = k > 0.01; o.scale.setScalar(Math.max(0.01, k)); });
        const f = ease(P('s4', 0.8), end('s4'), t); warm *= 1 - 0.35 * f; amb = 0.72 - 0.16 * f; if (f > 0) tone = '#dfe6ff';
      } else if (b === 's5' || b === 's6') {
        tone = '#e6ecff'; warm = 0.72; amb = 0.6; const kn = b === 's5' ? U.clamp((t - KN) / 0.7) : 0, k2 = kn > 0 && kn < 1, call = b === 's5' && t > TM('s5', 0, 0.55) && t < end('s5') - 0.5;
        put(O, S + 0.98, 0, -0.52, mix(-0.95, -0.55, b === 's6' ? ease(at('s6') + 1.6, at('s6') + 2.4, t) : 0)); O.userData.setExpr(b === 's6' && t > at('s6') + 1.0 ? 'sad' : 'normal');
        const up = b === 's5' ? ease(KN - 0.6, KN, t) * (1 - ease(KN + 0.75, KN + 1.15, t)) : 0, rx = O.userData.sx + 0.09, ry = O.userData.sy - 0.5, kk = k2 ? 0.07 * Math.abs(Math.sin(kn * 3 * PI)) : 0;
        O.userData.tick(t, null, { talk: call, head: [b === 's6' ? 0.12 * ease(at('s6') + 1.4, at('s6') + 2.2, t) : -0.03, b === 's5' ? -0.12 : 0.1, 0], arm: { 1: [0.16, 0.24, 0.42], '-1': [mix(rx, 1.05 - kk, up), mix(ry, 0.62, up), mix(0.1, 0.35, up), 0.2, -1, 0.2] } });
        s.plate.position.set(0.06, 0.3, 0.52); s.plate.visible = true; s.plate.rotation.set(0, 0, 0);
      } else {
        const sit = FAM.seat(M, 0.05), op = b === 's9' ? 1 : ease(at('s8') + 0.1, at('s8') + 0.6, t);
        put(M, 0.98, sit, 0.8, -0.5); M.userData.setExpr(b === 's9' ? 'happy' : 'normal'); const mt = b === 's8' && t > at('s8') + B.lead && t < at('s8') + B.lead + 1.7;
        const wv = 0.03 * Math.sin(t * 5);
        M.userData.tick(t, null, { legs: 'sit', talk: mt, head: [0.12, -0.2, 0.05], arm: b === 's8' ? { 1: [0.42 + 0.0, 0.42 + wv, 0.36], '-1': [0.42, 0.42 + wv, 0.36] } : { 1: [0.36, 0.34 + wv, 0.4], '-1': [0.36, 0.34 - wv, 0.4] } });
        const j = b === 's9' ? 0.09 * Math.abs(Math.sin((t - at('s9')) * 5)) : 0; put(K, -0.86, j, 1.0, 0.5); K.userData.setExpr(t > at('s8') + 0.9 ? 'happy' : 'normal'); s.ht.visible = true; s.ht.position.set(0, 0.17 , 0.4); s.ht.rotation.set(0, 0, 0.12 * Math.sin(t * 5));
        K.userData.tick(t, null, { arm: hug(0.2), head: [-0.08, 0.15, 0] }); warm = 1.08; tone = '#ffe9c6';
        s.phone.visible = true; s.phone.position.set(1.62, 0.5, -0.28); s.phone.rotation.set(PI / 2, 0, 0.5); s.toys[0].visible = true; s.toys[0].position.set(0.02, 0.24, 1.75);
        if (b === 's9') s.hearts.forEach((o, i) => { const u = ((t - at('s9')) * 0.28 + i * 0.143) % 1; o.visible = t > at('s9') + 0.4; o.position.set(0.1 + 1.5 * Math.sin(i * 2.4), 1.5 + u * 1.9, 0.2 + 0.3 * Math.cos(i)); o.rotation.y = Math.sin(t * 2 + i) * 0.6; o.material.opacity = Math.sin(u * PI); o.scale.setScalar(0.8 + 0.3 * (i % 3)); });
      }
      s.key.position.set(S + kx, 6.2, 6); s.key.target.position.set(S, 0.6, 0); s.key.intensity = 0.95 * warm; s.key.color.copy(FAM.col(tone)); s.hemi.intensity = amb; s.sky.material.color.copy(FAM.col(b === 's4' && warm < 0.75 ? '#5d6fa8' : '#bfe3f5'));
      VE.camAt(CAM, t, camera, 0.02); window.__dbg = { s, camera };
    },
    bgAt: () => ['#f7cdb0', '#c98a5e'],
    hud(g, t) {
      if (!CAMR || !window.__dbg) return; const b = beatAt(t), S = window.__dbg.s;
      const bubble = (str, o, yy, t0, t1, dx, col) => { const a = U.clamp((t - t0) / 0.18) * U.clamp((t1 - t) / 0.25); if (a <= 0) return; let [x, y] = Array.isArray(o) ? o : wp(o, yy); const tx0 = x; y -= 74; x += dx || 0; g.save(); g.globalAlpha = a; g.font = '600 50px Kanit,sans-serif'; const w = g.measureText(str).width + 64, h = 94; x = U.clamp(x, 100 + w / 2, 950 - w / 2); const k = 0.8 + 0.2 * U.easeBack(U.clamp((t - t0) / 0.3)); g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
        g.shadowColor = 'rgba(70,20,10,.28)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#fffaf2'; const tx = U.clamp(tx0, x - w / 2 + 40, x + w / 2 - 40); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.moveTo(tx - 16, y + h / 2 - 3); g.lineTo(tx, y + h / 2 + 26); g.lineTo(tx + 16, y + h / 2 - 3); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = col || '#3b2020'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y + 3); g.restore(); };
      const kid = S.kid.userData.head, mom = S.mom.userData.head, old = S.old.userData.head;
      if (b === 's1' || b === 's2') { const a = TM(b, 0, 0.45), n = TM(b, 1, 0.75); bubble('แม่ เล่นกัน', kid, 0.92, a, n - 0.05, 0, '#d5404c'); bubble('แป๊บนึงลูก', mom, 1.12, n, end(b), 0); }
      if (b === 's5') bubble('ออกมากินผลไม้กัน', old, 1.12, TM('s5', 0, 0.55), end('s5'), -60);
      if (b === 's6') { const v = V3(X.hall - 0.35, 2.15, -1.25).project(CAMR); bubble('แป๊บนึงแม่', [Math.max(230, (v.x + 1) * 540), (1 - v.y) * 960], 0, at('s6') + B.lead - 0.05, at('s6') + 2.6, 0, '#3f6fb5'); }
      if (b === 's7') bubble('แม่ เล่นกัน', kid, 0.92, TM('s7', 0, 0.66), end('s7'), 0, '#d5404c');
      if (b === 's8') bubble('มา... เล่นอะไรดี', mom, 1.12, at('s8') + B.lead, end('s8') - 0.1, 0);
    },
    caps: [
      { t0: 0, t1: at('s1') - 0.15, y: 330, instant: true, lines: [[108, ['“แป๊บนึงลูก”', '#ffe08a']], [58, ['วันนี้พูดไปกี่ครั้งแล้ว?', '#fff']]] },
      { t0: at('s2') + 0.15, t1: TM('s2', 0, 0.45) - 0.1, y: 330, lines: [[64, ['วันต่อมา', '#fff']]] },
      { t0: at('s3') + 0.2, t1: P('s3', 0.42), y: 330, lines: [[64, ['วันที่สาม', '#ffe08a']], [58, ['ลูกไม่ได้ชวนแล้ว', '#fff']]] },
      { t0: at('s4') + 0.25, t1: TM('s4', 0, 0.42) - 0.1, y: 330, lines: [[58, ['แป๊บนึงของแม่', '#fff']], [76, ['คือ 5 นาที', '#ffe08a']]] },
      { t0: TM('s4', 0, 0.42), t1: end('s4') - 0.3, y: 330, lines: [[58, ['แป๊บนึงของลูก', '#fff']], [76, ['คือวัยเด็กทั้งวัย', '#ffe08a']]] },
      { t0: at('s5') + 0.2, t1: TM('s5', 0, 0.55) - 0.15, y: 330, lines: [[66, ['แล้ววันหนึ่ง…', '#fff']]] },
      { t0: at('s7') + 0.2, t1: TM('s7', 0, 0.66) - 0.15, y: 330, lines: [[66, ['แต่วันนี้…', '#ffe08a']], [56, ['ลูกยังยืนรออยู่ตรงนี้', '#fff']]] },
      { t0: at('s9') + 0.15, t1: end('s9'), y: 330, lines: [[82, ['วันนี้…', '#ffe08a']], [70, ['เขายังชวนเราอยู่', '#fff']]] },
    ],
    trans: ['s1', 's2', 's3', 's4', 's5', 's7'].map((id) => ({ t: at(id) - 0.3, dur: 0.6, type: 'iris', color: id === 's5' ? '#5c6684' : '#f3b29f' })),
    audio: [[at('s1') + 0.1, 'steps', { n: 3 }], [at('s2') + 0.1, 'steps', { n: 3 }], [at('s2'), 'water', { dur: B.dur('s2') }], [at('s3') + 0.1, 'steps', { n: 3 }], [at('s3') + 0.3, 'type', { n: 14 }], [P('s3', 0.72), 'steps', { n: 5 }]].concat([0, 1, 2, 3, 4].map((i) => [P('s4', 0.22 + i * 0.14), 'softpop']), [[KN, 'knock'], [at('s8') + 0.9, 'giggle'], [at('s9') + 0.2, 'soft']]),
    bed: [VE.voiceBed(VE.voice(DATA.vo, B)), CK.musicBed(0.3, at('s6') + 1.4, CK.MUSIC.SAD), CK.musicBed(at('s7'), DUR - 1.4, CK.MUSIC.HOPE)],
  });
})();
