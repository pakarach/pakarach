/* KD kit v1.0 (Dec 2026): calm "dhamma" mode of the RuNgee clay look. Build: --kit fact,clay,cute,dhamma
   - Figures with adult proportions and real joints (KD.person / KD.monk / KD.buddha): fixed bone lengths + two-bone IK, so limbs never detach, stretch or float.
   - Poses: KD.pose(ch, { seat: 'stand'|'lotus'|'side'|'kneel'|'chair', arms: 'hang'|'lap'|'knees'|'anjali'|'teach'|'bowl', mix, arms2, R, L, step })
   - Cloth over crossed legs is draped over the actual leg positions (no hand-placed lap blobs).
   - No clipping: KD.place() spreads people before animating, KD.path() walks around things, KD.clash() measures (node clash.js out.html 0 60 0.5).
   - Tone: KD.run(cfg) instead of VE.run(cfg); KD.lights; mood 0 = present day (lighter), 1 = sutta (calm, golden).  Docs: docs/dhamma.md */
(function () {
  const KD = (window.KD = {}), T = THREE, PI = Math.PI, TAU = PI * 2, V = (x, y, z) => new T.Vector3(x, y, z), cl = (a, b, c) => Math.max(b, Math.min(c, a)), lerp = (a, b, k) => a + (b - a) * k;
  KD.pal = { robe: '#c9792f', robe2: '#a95f22', skin: '#e2b184', buddha: '#dcae70', cushion: '#cdb58a', gold: '#ffe3a1', cream: '#f3e6cf', ink: '#4a3120' };

  /* ================= geometry helpers ================= */
  const grid = (nu, nv, fn, closeU) => { const pos = [], uv = [], idx = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const p = fn(i / nu, j / nv); pos.push(p[0], p[1], p[2]); uv.push(i / nu, j / nv); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    if (closeU) { const n = g.attributes.normal; for (let j = 0; j <= nv; j++) { const a = j * (nu + 1), b = a + nu, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); } } return g; };
  /* torso profile, y measured from the hip joints: [y, rx, rz] */
  const PROF = [[-0.17, 0.2, 0.17], [-0.1, 0.31, 0.235], [0.05, 0.35, 0.255], [0.2, 0.325, 0.24], [0.36, 0.3, 0.222], [0.54, 0.325, 0.23], [0.7, 0.372, 0.245], [0.82, 0.405, 0.222], [0.9, 0.37, 0.195], [0.97, 0.265, 0.168], [1.03, 0.165, 0.143], [1.1, 0.132, 0.13], [1.28, 0.124, 0.124]];
  const prof = (y) => { let i = 0; while (i < PROF.length - 2 && y > PROF[i + 1][0]) i++; const a = PROF[Math.max(0, i - 1)], b = PROF[i], c = PROF[i + 1], d = PROF[Math.min(PROF.length - 1, i + 2)], u = cl((y - b[0]) / (c[0] - b[0]), 0, 1);
    const cr = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u); return [cr(1), cr(2)]; };
  const M = (c, x) => KC.mat(T, c, x), add = (p, geo, mat, x, y, z) => { const m = new T.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); p.add(m); return m; };
  const UP = V(0, 1, 0);

  /* ================= face ================= */
  const FW = 1.8, FT = 0.9, FL = 1.4, PX = 512 / FW;
  const drawFace = (x, o, ex, blink) => { x.clearRect(0, 0, 512, 400); if (ex === 'none') return; x.lineCap = 'round'; x.lineJoin = 'round'; const X = (a) => 256 + a * PX, Y = (th) => (th - FT) * PX, ink = o.ink || '#3a241a';
    const shut = ex === 'calm' || ex === 'pray' || blink, sad = ex === 'worried' || ex === 'sad';
    for (const s of [-1, 1]) { const ex0 = X(s * 0.34), ey = Y(1.53);
      x.strokeStyle = o.brow || ink; x.lineWidth = o.old ? 9 : 7; x.beginPath(); const bi = sad ? -10 : ex === 'angry' ? 9 : 0; x.moveTo(ex0 - s * 34, Y(1.34) + bi); x.quadraticCurveTo(ex0 + s * 4, Y(1.34) - 13, ex0 + s * 40, Y(1.34) + 5 - bi * 0.5); x.stroke();
      x.strokeStyle = ink; x.fillStyle = ink;
      if (shut) { x.lineWidth = 7; x.beginPath(); x.moveTo(ex0 - 33, ey + 2); x.quadraticCurveTo(ex0, ey + 21, ex0 + 33, ey + 2); x.stroke(); x.globalAlpha = 0.28; x.lineWidth = 4; x.beginPath(); x.moveTo(ex0 - 31, ey - 10); x.quadraticCurveTo(ex0, ey - 24, ex0 + 31, ey - 10); x.stroke(); x.globalAlpha = 1; }
      else if (ex === 'smile') { x.lineWidth = 8; x.beginPath(); x.moveTo(ex0 - 30, ey + 9); x.quadraticCurveTo(ex0, ey - 15, ex0 + 30, ey + 9); x.stroke(); }
      else { const big = ex === 'surprised' ? 1.25 : 1; x.fillStyle = '#fffaf2'; x.beginPath(); x.ellipse(ex0, ey, 31, 19 * big, 0, 0, TAU); x.fill(); x.fillStyle = ink; x.beginPath(); x.arc(ex0 + (o.lookX || 0) * 9, ey + 1, 16.5, 0, TAU); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(ex0 - 5 + (o.lookX || 0) * 9, ey - 6, 4.6, 0, TAU); x.fill();
        x.lineWidth = 7; x.beginPath(); x.moveTo(ex0 - 34, ey - 1); x.quadraticCurveTo(ex0, ey - 27 * big, ex0 + 34, ey - 1); x.stroke(); if (o.lashes) { x.lineWidth = 5; x.beginPath(); x.moveTo(ex0 + s * 33, ey - 2); x.lineTo(ex0 + s * 44, ey - 9); x.stroke(); } }
      if (o.old) { x.globalAlpha = 0.3; x.lineWidth = 3.5; for (let k = 0; k < 2; k++) { x.beginPath(); x.moveTo(ex0 + s * 44, ey + k * 10); x.lineTo(ex0 + s * 60, ey - 5 + k * 15); x.stroke(); } x.beginPath(); x.moveTo(X(s * 0.2), Y(1.78)); x.quadraticCurveTo(X(s * 0.34), Y(1.88), X(s * 0.33), Y(2.02)); x.stroke(); x.globalAlpha = 1; } }
    const my = Y(1.97); x.strokeStyle = o.lip || '#8a4632'; x.fillStyle = o.lip || '#8a4632'; x.lineWidth = 7;
    if (ex === 'talk' || ex === 'surprised') { x.beginPath(); x.ellipse(256, my, ex === 'talk' ? 22 : 14, ex === 'talk' ? 10 : 15, 0, 0, TAU); x.fill(); } else { const c = sad ? -9 : ex === 'angry' ? -5 : ex === 'smile' ? 19 : 11, w = ex === 'smile' ? 36 : 29; x.beginPath(); x.moveTo(256 - w, my); x.quadraticCurveTo(256, my + c, 256 + w, my); x.stroke(); }
    if (o.mustache) { x.strokeStyle = o.mustache; x.lineWidth = 11; x.beginPath(); x.moveTo(212, my - 14); x.quadraticCurveTo(256, my - 32, 300, my - 14); x.stroke(); } };
  /* head is a unit sphere with a narrower jaw; every shell on it uses the same shaping */
  const jaw = (g) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < 0.1) { const k = 1 - 0.2 * Math.pow((0.1 - y) / 1.1, 1.5); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * (1 - 0.08 * Math.pow((0.1 - y) / 1.1, 1.5))); } } g.computeVertexNormals(); return g; };
  const shell = (r, a, b, c, d) => { const g = new T.SphereGeometry(r, 48, 32, a == null ? 0 : a, b == null ? TAU : b, c || 0, d == null ? PI : d); return jaw(g); };

  const HAIR = { /* side = how open the face is, down = how low the back goes */
    short: { side: 1.0, down: 1.85, top: 1.02 }, boy: { side: 0.98, down: 1.9, top: 1.04, fringe: 7 }, bun: { side: 0.95, down: 2.0, top: 0.98, bun: 1 }, long: { side: 0.92, down: 2.55, top: 1.0 }, topknot: { side: 1.0, down: 1.95, top: 0.98, knot: 1 }, old: { side: 1.42, down: 1.9, top: 0, thin: 1 } };

  /* ================= person =================
     o: { skin, hair, hairStyle, brow, old, lashes, mustache, glasses, top, bottom, skirt (cloth drape like a sarong), sleeve 'short'|'long'|'none', robe (monk), robe2, scale, child, halo, ears, expr } */
  KD.person = (T_, o) => {
    o = Object.assign({ skin: KD.pal.skin, hair: '#33251e', hairStyle: 'short', top: '#d8c8a8', bottom: '#6b6152', sleeve: 'short', scale: 1.05, expr: 'neutral' }, o || {});
    const g = new T.Group(), ud = g.userData, sk = M(o.skin, { roughness: 0.72 }), monk = !!o.robe, topM = M(monk ? o.robe : o.top, { side: T.DoubleSide }), botM = M(monk ? o.robe : o.bottom, { side: T.DoubleSide }), r2 = M(o.robe2 || KD.pal.robe2, { side: T.DoubleSide }), skirt = monk || o.skirt;
    ud.kd = true; ud.o = o; g.scale.setScalar(o.scale);
    /* ---- upper body (moves with the hips) ---- */
    const up = new T.Group(); g.add(up); ud.up = up;
    const ring = (off, y, th, f) => { const [a, b] = prof(y), k = f || 0; return [(a + off + k) * Math.sin(th), y, (b + off + k) * Math.cos(th)]; };
    add(up, grid(56, 44, (u, v) => ring(0, lerp(-0.17, 1.28, v), u * TAU), true), sk);
    if (monk) { /* robe over the left shoulder, right shoulder bare; clean hem instead of cut triangles */
      const lim = (th) => { let y = 0.75; for (let i = 0; i < 14; i++) { const x = (prof(y)[0] + 0.03) * Math.sin(th); y = lerp(y, cl(0.66 + (x + 0.36) * 0.62, 0.5, 1.03), 0.6); } return y; };
      add(up, grid(120, 56, (u, v) => { const th = u * TAU, y = lerp(-0.16, lim(th), v), x = Math.sin(th) * 0.35, d = y - 0.62 * x; return ring(0.03, y, th, 0.0085 * Math.sin(d * 34 + Math.sin(th * 2) * 1.4) * (1 - Math.pow(v, 8))); }, true), topM);
      const hem = []; for (let i = 0; i < 72; i++) { const th = i / 72 * TAU; hem.push(V(...ring(0.032, lim(th), th))); } add(up, new T.TubeGeometry(new T.CatmullRomCurve3(hem, true), 160, 0.02, 8, true), r2);
      const st = (u, v) => { const y = lerp(0.22, 1.0, v), xc = 0.2 + 0.03 * v, x = xc + (u - 0.5) * 0.17, [a, b] = prof(y), q = cl(x / (a + 0.05), -0.97, 0.97), e = Math.min(u, 1 - u) * 8, edge = Math.min(1, e); return [x, y, (b + 0.03 + 0.032 * edge) * Math.sqrt(1 - q * q) + 0.004 * Math.sin(u * 22)]; };
      add(up, grid(20, 30, st), r2);
    } else { add(up, grid(64, 40, (u, v) => { const th = u * TAU, y = lerp(-0.18, 1.015, v); return ring(0.03, y, th, 0.006 * Math.sin(y * 26 + Math.sin(th * 3)) * (1 - v)); }, true), topM); const nk = []; for (let i = 0; i < 40; i++) nk.push(V(...ring(0.028, 1.012, i / 40 * TAU))); add(up, new T.TubeGeometry(new T.CatmullRomCurve3(nk, true), 60, 0.022, 8, true), M(o.trim || o.top)); }
    /* ---- head ---- */
    const head = new T.Group(); head.position.set(0, 1.14, 0.02); up.add(head); ud.head = head; const hk = (o.child ? 1.24 : 1.1), HS = new T.Group(); HS.scale.set(0.365 * hk, 0.425 * hk, 0.385 * hk); HS.position.y = 0.355 * hk; head.add(HS); ud.headSpace = HS;
    add(HS, shell(1), sk); const nose = add(HS, new T.SphereGeometry(0.112, 16, 12), sk, 0, -0.17, 0.965); nose.scale.set(0.85, 1.05, 0.8); const br = add(HS, new T.SphereGeometry(0.1, 14, 10), sk, 0, -0.03, 0.955); br.scale.set(0.62, 1.7, 0.6);
    for (const s of [-1, 1]) { const e = add(HS, new T.SphereGeometry(0.2, 16, 12), sk, s * 0.985, o.halo ? -0.16 : -0.08, 0.0); e.scale.set(0.42, o.halo ? 1.55 : 1.05, 0.75); e.rotation.z = s * 0.08; }
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 400; const cx = cv.getContext('2d'), tex = new T.CanvasTexture(cv);
    const fm = add(HS, jaw(new T.SphereGeometry(1.006, 56, 40, PI / 2 - FW / 2, FW, FT, FL)), M('#ffffff', { map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); fm.userData.noCast = true;
    if (!monk && o.hairStyle !== 'none') { const h = HAIR[o.hairStyle] || HAIR.short, hm = M(o.hair), R = h.thin ? 1.03 : 1.06; if (h.top) { const cap = add(HS, new T.SphereGeometry(R, 48, 20, 0, TAU, 0, h.top), hm); cap.rotation.x = -0.12; }
      add(HS, shell(R, PI / 2 + h.side, TAU - 2 * h.side, h.top ? 0.3 : 1.05, h.down - (h.top ? 0.3 : 1.05)), hm); if (h.top) { const rm = []; for (let i = 0; i < 48; i++) { const a = i / 48 * TAU; rm.push(V(Math.sin(a) * Math.sin(h.top) * 1.03, Math.cos(h.top) * 1.03, Math.cos(a) * Math.sin(h.top) * 1.03)); } const rt = add(HS, new T.TubeGeometry(new T.CatmullRomCurve3(rm, true), 80, 0.05, 8, true), hm); rt.rotation.x = -0.12; }
      for (const q of [-1, 1]) { const e = []; for (let i = 0; i <= 14; i++) { const th = lerp(h.top ? h.top : 1.08, h.down, i / 14), y = Math.cos(th), k = y < 0.1 ? 1 - 0.2 * Math.pow((0.1 - y) / 1.1, 1.5) : 1; e.push(V(q * Math.sin(h.side) * Math.sin(th) * 1.03 * k, y * 1.03, Math.cos(h.side) * Math.sin(th) * 1.03)); } add(HS, new T.TubeGeometry(new T.CatmullRomCurve3(e), 24, h.thin ? 0.03 : 0.05, 8), hm); if (h.thin) for (let i = 0; i < 4; i++) { const p = e[2 + i * 3], b = add(HS, new T.SphereGeometry(0.13, 12, 10), hm, p.x * 0.97, p.y, p.z * 0.97 - 0.06); b.scale.set(0.5, 1.1, 0.9); } }
      if (h.fringe) for (let i = 0; i < h.fringe; i++) { const a = -0.72 + i / (h.fringe - 1) * 1.44, l = add(HS, new T.SphereGeometry(0.2, 12, 10), hm, Math.sin(a) * 0.9, 0.52 + 0.05 * Math.sin(i * 2.1), Math.cos(a) * 0.88); l.scale.set(0.85, 1.05, 0.5); l.rotation.set(-0.35, a, 0.35 * Math.sin(i * 1.7), 'YXZ'); }
      if (h.bun || h.down > 2.4) for (const q of [-1, 1]) for (let i = 0; i < 4; i++) { const a = q * (0.1 + i * 0.25), l = add(HS, new T.SphereGeometry(0.24, 16, 12), hm, Math.sin(a) * 0.86, 0.6 - i * i * 0.028, Math.cos(a) * 0.8); l.scale.set(1.1, 0.8, 0.62); l.rotation.set(-0.5, a, -q * 0.5, 'YXZ'); } /* centre parting */
      if (h.bun) add(HS, new T.SphereGeometry(0.36, 20, 16), hm, 0, 0.5, -0.95); if (h.knot) { add(HS, new T.SphereGeometry(0.3, 20, 16), hm, 0, 1.18, -0.1); add(HS, new T.TorusGeometry(0.2, 0.06, 8, 24), M('#d9b25a'), 0, 1.0, -0.08).rotation.x = PI / 2; } }
    if (o.glasses) { const gm = M('#3a2f28', { roughness: 0.4 }); for (const s of [-1, 1]) { const r = add(HS, new T.TorusGeometry(0.2, 0.022, 8, 30), gm, s * 0.335, 0.03, 0.985); r.rotation.y = s * 0.3; } const b = add(HS, new T.CylinderGeometry(0.018, 0.018, 0.18, 6), gm, 0, 0.05, 1.05); b.rotation.z = PI / 2; }
    if (o.halo) { const hl = new T.Group(); hl.position.set(0, 0.4, -0.3); head.add(hl); const rg = add(hl, new T.TorusGeometry(0.72, 0.018, 10, 80), new T.MeshBasicMaterial({ color: '#ffe6a6' })); rg.userData.noCast = rg.userData.fx = true;
      const dt = KC.tex(T, 256, 256, (x) => { const gr = x.createRadialGradient(128, 128, 30, 128, 128, 127); gr.addColorStop(0, 'rgba(255,232,170,.85)'); gr.addColorStop(0.6, 'rgba(255,226,150,.34)'); gr.addColorStop(1, 'rgba(255,226,150,.05)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); }); const dc = add(hl, new T.CircleGeometry(0.71, 56), new T.MeshBasicMaterial({ map: dt, transparent: true, depthWrite: false }), 0, 0, -0.01); dc.userData.noCast = dc.userData.fx = true; ud.halo = hl; }
    /* ---- limbs: fixed lengths, tapered, round joints ---- */
    const LEN = (ud.LEN = { ua: 0.5, fa: 0.47, th: 0.72, sh: 0.7 }), limb = (r1, rb, L, mat, a0, a1) => { const m = new T.Group(); a0 = a0 || 0; a1 = a1 == null ? 1 : a1; const R = (k) => lerp(r1, rb, k); add(m, new T.CylinderGeometry(R(a1), R(a0), L * (a1 - a0), 18), mat, 0, L * (a0 + a1) / 2, 0); if (a0 === 0) add(m, new T.SphereGeometry(r1, 18, 14), mat); if (a1 === 1) add(m, new T.SphereGeometry(rb, 18, 14), mat, 0, L, 0); g.add(m); return m; };
    const J = (ud.J = {}); ud.limb = {};
    for (const s of [-1, 1]) { const k = s < 0 ? 'R' : 'L', cov = monk ? s > 0 : o.sleeve !== 'none', B = (ud.limb[k] = {});
      B.ua = limb(0.115, 0.084, LEN.ua, cov ? topM : sk); if (cov) { B.ua.children.forEach((m) => m.scale.multiply(V(1.13, 1, 1.13))); add(B.ua, new T.SphereGeometry(0.13, 20, 16), topM); }
      B.fa = limb(0.084, 0.056, LEN.fa, sk); if (o.sleeve === 'long' && !monk) { const c = limb(0.099, 0.076, LEN.fa, topM, 0, 0.86); g.remove(c); B.fa.add(c); }
      B.th = limb(0.17, 0.125, LEN.th, botM); B.sh = limb(0.122, 0.07, LEN.sh, skirt ? sk : botM);
      /* hand: wrist at origin, fingers along +y, palm faces +z, thumb toward +x (R) / -x (L) */
      const h = (B.hand = new T.Group()); g.add(h); const pm = add(h, new T.SphereGeometry(0.075, 18, 14), sk, 0, 0.075, 0); pm.scale.set(0.95, 1.2, 0.5); for (let i = 0; i < 4; i++) { const x = (i - 1.5) * 0.034, L = [0.1, 0.12, 0.125, 0.105][s < 0 ? 3 - i : i], f = add(h, new T.CylinderGeometry(0.0165, 0.02, L, 10), sk, x, 0.145 + L / 2, 0); add(f, new T.SphereGeometry(0.0168, 10, 8), sk, 0, L / 2, 0); }
      const th = add(h, new T.CylinderGeometry(0.018, 0.024, 0.1, 10), sk, -s * 0.085, 0.09, 0.022); th.rotation.z = s * 0.55; add(th, new T.SphereGeometry(0.0185, 10, 8), sk, 0, 0.05, 0);
      /* foot: ankle at origin, toes along +y, sole faces -z */
      const f = (B.foot = new T.Group()); g.add(f); const shoe = monk || o.barefoot !== false ? sk : M(o.shoes || '#5a4636'); add(f, new T.SphereGeometry(0.078, 16, 12), shoe, 0, 0, -0.01); const ft = add(f, new T.SphereGeometry(0.085, 20, 14), shoe, 0, 0.12, -0.025); ft.scale.set(0.95, 1.75, 0.62); for (let i = 0; i < 5; i++) add(f, new T.SphereGeometry(0.029 - 0.003 * i, 10, 8), shoe, -s * (0.052 - i * 0.026) * (1), 0.262 - 0.012 * i, -0.03); }
    if (skirt) { const sg = (ud.skirt = add(g, grid(96, 40, (u, v) => { const th = u * TAU, y = lerp(-1.18, 0.16, v), k = 1 - v, w = 0.012 * k * Math.sin(th * 11 + Math.sin(th * 3)), rx = lerp(0.36, 0.365, k) + 0.035 * k * k + w, rz = lerp(0.265, 0.275, k) + 0.035 * k * k + w; return [rx * Math.sin(th), y, rz * Math.cos(th)]; }, true), botM)); }
    ud.botM = botM; ud.skirted = !!skirt; ud.drapes = {}; ud.monk = monk;
    ud.hand1 = ud.limb.L.hand; ud['hand-1'] = ud.limb.R.hand; /* same names as the chibi: 1 = screen right when the figure faces the camera */
    /* ---- expressions, breathing ---- */
    let cur = '', bl = false; const paint = () => { drawFace(cx, o, cur, bl); tex.needsUpdate = true; }; ud.setExpr = (n) => { if (n !== cur) { cur = n; paint(); } }; ud.expr = () => cur;
    const ph = (KD._n = (KD._n || 0) + 1) * 1.71; ud.P = { seat: 'stand', arms: 'hang' };
    ud.tick = (t) => { const b = (cur !== 'calm' && cur !== 'pray') && ((t + ph) % 4.3) < 0.12; if (b !== bl) { bl = b; paint(); } const q = Math.sin(t * 1.25 + ph); up.scale.set(1 + 0.004 * q, 1 + 0.004 * q, 1 + 0.014 * q); const P = ud.P; head.rotation.set((P.nod || 0) + 0.012 * q, P.turn || 0, (P.tilt || 0) + 0.012 * Math.sin(t * 0.6 + ph)); };
    ud.setExpr(o.expr); KD.pose(g, ud.P); return g;
  };
  KD.monk = (T_, o) => KD.person(T, Object.assign({ robe: KD.pal.robe, robe2: KD.pal.robe2, brow: o && o.old ? '#b9aea0' : '#6b4a34' }, o || {}));
  /* the Buddha: a person in a robe (not a gold statue), bald, larger, eyes lowered, halo ring behind the head */
  KD.buddha = (T_, o) => KD.monk(T, Object.assign({ skin: KD.pal.buddha, halo: true, scale: 1.3, expr: 'calm', brow: '#7a5636' }, o || {}));

  /* fixed cast, same looks in every clip: KD.cast(T, id, extra). phum = the boy lead (ภูมิ), luangta = หลวงตา */
  KD.CAST = {
    phum: { child: true, scale: 0.8, hairStyle: 'boy', hair: '#5a3a26', top: '#b9cbd0', bottom: '#56607a', nm: 'ภูมิ' },
    girl: { child: true, scale: 0.78, hairStyle: 'long', hair: '#3b2a22', lashes: true, top: '#e6cfc0', bottom: '#56607a', nm: 'เพื่อนหญิง' },
    pal: { child: true, scale: 0.8, hairStyle: 'short', hair: '#2f2a26', glasses: true, top: '#d9c48e', bottom: '#5f6480', nm: 'เพื่อนชาย' },
    dad: { hairStyle: 'short', top: '#8fa39a', bottom: '#5d5446', nm: 'พ่อ' },
    mom: { hairStyle: 'bun', lashes: true, top: '#f0e4cc', bottom: '#8a6a52', skirt: true, sleeve: 'long', nm: 'แม่' },
    teacher: { hairStyle: 'bun', hair: '#3b2a22', lashes: true, top: '#c98f86', bottom: '#5f5a72', skirt: true, sleeve: 'long', nm: 'ครู' },
    grandpa: { hairStyle: 'old', hair: '#cfc8bd', brow: '#cfc8bd', old: true, glasses: true, top: '#e6dcc6', bottom: '#7a6650', nm: 'ปู่' },
    grandma: { hairStyle: 'bun', hair: '#d6d0c6', brow: '#bdb5a8', old: true, top: '#d8c3b0', bottom: '#7c5f58', skirt: true, sleeve: 'long', nm: 'ย่า' },
    luangta: { robe: KD.pal.robe, robe2: KD.pal.robe2, brow: '#b9aea0', old: true, glasses: true, scale: 1.08, nm: 'หลวงตา' } };
  KD.cast = (T_, id, x) => { const o = Object.assign({}, KD.CAST[id], x || {}), c = KD.person(T, o); c.userData.nm = o.nm; return c; };

  /* ================= poses ================= hips/knees/ankles are chosen so knees, feet and seat rest on y = 0; IK keeps the bone lengths exact */
  const SEAT = {
    stand: (P) => { const st = P.step || 0, a = 0.26 * Math.sin(st), l1 = 0.09 * Math.max(0, Math.cos(st)), l2 = 0.09 * Math.max(0, -Math.cos(st)), w = P.step == null ? 0 : 1; return { hip: 1.5 - 0.035 * w, R: { an: [-0.15, 0.085 + l1 * w, a * w - 0.02], to: [-0.12, 0, 1] }, L: { an: [0.15, 0.085 + l2 * w, -a * w - 0.02], to: [0.12, 0, 1] }, pole: [0, 0, 1] }; },
    /* half lotus, right leg on top (ขัดสมาธิราบ) */
    lotus: () => ({ hip: 0.24, R: { kn: [-0.76, 0.15, 0.4], an: [-0.11, 0.34, 0.55], to: [1, -0.02, -0.14], sole: [0.05, 1, 0.35] }, L: { kn: [0.76, 0.14, 0.4], an: [0.1, 0.1, 0.64], to: [-1, 0.0, -0.12], sole: [0, 0.6, 0.8] } }),
    /* พับเพียบ: both feet swept to the figure's right */
    side: () => ({ hip: 0.24, lean: 0.045, R: { kn: [-0.27, 0.15, 0.7], an: [-0.86, 0.1, 0.33], to: [-0.72, -0.05, -0.7], sole: [-0.6, 0.2, 0.7] }, L: { kn: [0.72, 0.15, 0.45], an: [0.06, 0.1, 0.66], to: [-0.55, 0, 0.83], sole: [-0.6, 0.35, -0.5] } }),
    /* sitting on the heels */
    kneel: () => ({ hip: 0.41, z: -0.06, R: { kn: [-0.2, 0.13, 0.6], an: [-0.14, 0.085, -0.1], to: [0.1, 0, -1], sole: [0, 1, 0] }, L: { kn: [0.2, 0.13, 0.6], an: [0.14, 0.085, -0.1], to: [-0.1, 0, -1], sole: [0, 1, 0] } }),
    chair: (P) => { const h = (P.seatY == null ? 0.72 : P.seatY) + 0.15; return { hip: h, R: { kn: [-0.19, h + 0.02, 0.71], an: [-0.19, 0.085, 0.72], to: [-0.1, 0, 1] }, L: { kn: [0.19, h + 0.02, 0.71], an: [0.19, 0.085, 0.72], to: [0.1, 0, 1] }, pole: [0, 0.4, 1] }; } };
  /* wrists: p = position (y from the hips for upper-body gestures), d = finger direction, n = palm normal */
  const ARMS = {
    hang: () => ({ R: { p: [-0.5, -0.06, 0.07], d: [-0.04, -1, 0.1], n: [1, 0, 0.15] }, L: { p: [0.5, -0.06, 0.07], d: [0.04, -1, 0.1], n: [-1, 0, 0.15] } }),
    lap: (h, seat) => { const y = seat === 'lotus' ? 0.235 : 0.23, z = seat === 'lotus' ? 0.37 : 0.4; return { R: { p: [-0.17, y + 0.052, z], d: [1, -0.05, 0.12], n: [0, 1, 0.12] }, L: { p: [0.17, y, z + 0.005], d: [-1, -0.05, 0.12], n: [0, 1, 0.12] } }; },
    knees: (h, seat) => seat === 'lotus' ? { R: { p: [-0.6, 0.145, 0.33], d: [-0.62, -0.22, 0.75], n: [0, -1, -0.25] }, L: { p: [0.6, 0.145, 0.33], d: [0.62, -0.22, 0.75], n: [0, -1, -0.25] } } : seat === 'kneel' ? { R: { p: [-0.21, 0.075, 0.2], d: [0.12, -0.42, 1], n: [0, -1, -0.42] }, L: { p: [0.21, 0.075, 0.2], d: [-0.12, -0.42, 1], n: [0, -1, -0.42] } } : { R: { p: [-0.2, 0.19, 0.4], d: [0, -0.02, 1], n: [0, -1, 0] }, L: { p: [0.2, 0.19, 0.4], d: [0, -0.02, 1], n: [0, -1, 0] } },
    anjali: () => ({ R: { p: [-0.036, 0.6, 0.4], d: [0, 0.95, 0.3], n: [1, 0, 0] }, L: { p: [0.036, 0.6, 0.4], d: [0, 0.95, 0.3], n: [-1, 0, 0] } }),
    teach: (h, seat) => ({ R: { p: [-0.42, 0.68, 0.4], d: [-0.05, 1, 0.08], n: [0.15, 0, 1] }, L: seat === 'stand' ? ARMS.hang().L : ARMS.lap(h, seat).L }),
    desk: () => ({ R: { p: [-0.24, 0.31, 0.44], d: [0.35, -0.02, 0.94], n: [0, -1, 0] }, L: { p: [0.24, 0.31, 0.44], d: [-0.35, -0.02, 0.94], n: [0, -1, 0] } }),
    bowl: () => ({ R: { p: [-0.24, 0.24, 0.42], d: [0.75, 0.1, 0.6], n: [0.35, 0.9, 0] }, L: { p: [0.24, 0.24, 0.42], d: [-0.75, 0.1, 0.6], n: [-0.35, 0.9, 0] } }) };
  /* guard = boxer (forearms up, a gap in front of the chest); tight = arms pinned at the sides in a crowd; fetal = curled up, lay the whole figure on its left side with KD.lieLeft */
  ARMS.guard = () => ({ R: { p: [-0.19, 0.8, 0.47], d: [0.16, 0.97, 0.02], n: [0.75, 0, -0.65] }, L: { p: [0.19, 0.8, 0.47], d: [-0.16, 0.97, 0.02], n: [-0.75, 0, -0.65] } });
  ARMS.tight = () => ({ R: { p: [-0.42, -0.04, 0.1], d: [0.02, -1, 0.12], n: [1, 0, 0.15] }, L: { p: [0.42, -0.04, 0.1], d: [-0.02, -1, 0.12], n: [-1, 0, 0.15] } });
  SEAT.fetal = () => ({ hip: 0.9, R: { kn: [-0.17, 1.12, 0.62], an: [-0.15, 0.52, 0.44], to: [0, -0.5, 0.86] }, L: { kn: [0.17, 1.02, 0.66], an: [0.15, 0.44, 0.5], to: [0, -0.5, 0.86] } });
  /* getting up on screen: P.rise 0 = crouched on the floor, 1 = standing (no jump between seats) */
  SEAT.rise = (P) => { const k = P.rise || 0; return { hip: lerp(0.5, 1.5, k), z: lerp(-0.12, 0, k), R: { an: [-0.16, 0.085, 0], to: [-0.12, 0, 1] }, L: { an: [0.16, 0.085, 0.04], to: [0.12, 0, 1] } }; };
  KD.lieLeft = (ch, x, y, z, ry) => { KD.pose(ch, { seat: 'fetal', arms: 'guard', bow: 0.38 }); ch.rotation.set(0, ry || 0, -PI / 2); ch.position.set(x, y + 0.5 * ch.scale.x, z); return ch; };
  KD.SEAT = SEAT; KD.ARMS = ARMS;
  const ik = (a, target, l1, l2, pole) => { const d = target.clone().sub(a), D = cl(d.length(), 0.12, (l1 + l2) * 0.998); d.normalize(); const e = a.clone().addScaledVector(d, D), c = (l1 * l1 + D * D - l2 * l2) / (2 * D), h = Math.sqrt(Math.max(0, l1 * l1 - c * c)), p = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(); return [a.clone().addScaledVector(d, c).addScaledVector(p, h), e]; };
  const aim = (m, a, b) => { m.position.copy(a); m.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize()); }, frame = (m, p, dir, nor) => { const y = dir.clone().normalize(), z = nor.clone().addScaledVector(y, -nor.dot(y)).normalize(), x = V(0, 0, 0).crossVectors(y, z); m.position.copy(p); m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z)); };
  const vA = (a) => V(a[0], a[1], a[2]), mixV = (a, b, k) => a.map((x, i) => lerp(x, b[i], k));
  KD.pose = (g, P0) => { const ud = g.userData, P = (ud.P = Object.assign({}, ud.P, P0 || {})), S = SEAT[P.seat](P), J = ud.J, LEN = ud.LEN, hy = S.hip, hz = S.z || 0;
    ud.up.position.set(0, hy, hz); ud.up.rotation.set(P.bow || 0, 0, S.lean || 0); ud.up.updateMatrix();
    for (const k of ['R', 'L']) { const s = k === 'R' ? -1 : 1, B = ud.limb[k], q = S[k], hip = V(s * 0.17, hy, hz); let kn, an;
      if (q.kn) { /* exact lengths: slide the knee, then the ankle, along the wanted directions, never below the floor */
        kn = hip.clone().add(vA(q.kn).sub(hip).normalize().multiplyScalar(LEN.th)); an = kn.clone().add(vA(q.an).sub(kn).normalize().multiplyScalar(LEN.sh)); kn.y = Math.max(kn.y, 0.13); an.y = Math.max(an.y, 0.075); }
      else [kn, an] = ik(hip, vA(q.an), LEN.th, LEN.sh, vA(S.pole || [0, 0, 1]));
      aim(B.th, hip, kn); aim(B.sh, kn, an); const to = vA(q.to), so = q.sole ? vA(q.sole).negate() : V(0, 1, 0); frame(B.foot, an, to, so); J[k + 'hip'] = hip; J[k + 'kn'] = kn; J[k + 'an'] = an; J[k + 'toe'] = an.clone().addScaledVector(to.normalize(), 0.25); }
    const A1 = ARMS[P.arms](hy, P.seat), A2 = P.arms2 ? ARMS[P.arms2](hy, P.seat) : null, mx = A2 ? cl(P.mix || 0, 0, 1) : 0;
    for (const k of ['R', 'L']) { const s = k === 'R' ? -1 : 1, B = ud.limb[k]; let q = A1[k]; if (A2) q = { p: mixV(q.p, A2[k].p, mx), d: mixV(q.d, A2[k].d, mx), n: mixV(q.n, A2[k].n, mx) }; if (P[k]) q = Object.assign({}, q, P[k]); /* custom wrist target, hip-relative */
      if (P.arms === 'hang' && P.step != null) q = Object.assign({}, q, { p: [q.p[0], q.p[1], q.p[2] + s * -0.13 * Math.sin(P.step)] });
      const sh = V(s * 0.37, 0.82, -0.005).applyMatrix4(ud.up.matrix), wr = vA(q.p); if (P.bow || S.lean) wr.applyMatrix4(ud.up.matrix); else wr.add(V(0, hy, hz)); const pole = vA(P['pole' + k] || [s * 0.75, -0.62, -0.42]), [el, w] = ik(sh, wr, LEN.ua, LEN.fa, pole);
      aim(B.ua, sh, el); aim(B.fa, el, w); frame(B.hand, w, vA(q.d), vA(q.n)); J[k + 'sh'] = sh; J[k + 'el'] = el; J[k + 'wr'] = w; J[k + 'tip'] = w.clone().addScaledVector(vA(q.d).normalize(), 0.22); }
    if (ud.skirted) { const std = P.seat === 'stand'; ud.skirt.visible = std; if (std) ud.skirt.position.set(0, hy, hz); for (const n in ud.drapes) ud.drapes[n].visible = n === P.seat; if (!std) { if (!ud.drapes[P.seat]) { const d = (ud.drapes[P.seat] = drape(ud, P.seat)); d.castShadow = d.receiveShadow = true; g.add(d); } ud.drapes[P.seat].visible = true; }
      for (const k of ['R', 'L']) ud.limb[k].th.visible = false; /* always under the cloth */ }
    return g; };
  /* cloth laid over the real leg positions: a height field that is always above the thighs and shins, falls to the floor and tucks 6 cm under it */
  const drape = (ud, seat) => { const J = ud.J, C = []; for (const k of ['R', 'L']) { C.push([J[k + 'hip'], J[k + 'kn'], 0.185, 0.15]); const e = J[k + 'kn'].clone().lerp(J[k + 'an'], seat === 'kneel' ? 0.9 : seat === 'chair' ? 0.05 : k === 'R' && seat === 'lotus' ? 0.62 : 0.66); C.push([J[k + 'kn'], e, 0.15, 0.12]); } C.push([J.Rhip.clone().setZ(J.Rhip.z - 0.05), J.Lhip.clone().setZ(J.Lhip.z - 0.05), 0.24, 0.24]);
    if (seat === 'lotus') C.push([V(-0.4, 0.13, 0.42), V(0.4, 0.13, 0.42), 0.09, 0.09], [V(-0.2, 0.16, 0.25), V(0.2, 0.16, 0.25), 0.14, 0.14]); /* cloth across the lap */
    const N = 150, Mz = 130, x0 = -1.12, x1 = 1.12, z0 = -0.5, z1 = 1.15, LOW = -0.07, H = (x, z) => { let s = 0; const K = 26; for (const [a, b, r1, r2_] of C) { const dx = b.x - a.x, dz = b.z - a.z, l = dx * dx + dz * dz || 1e-6, u = cl(((x - a.x) * dx + (z - a.z) * dz) / l, 0, 1), d = Math.hypot(x - a.x - dx * u, z - a.z - dz * u), r = lerp(r1, r2_, u), yc = lerp(a.y, b.y, u), h = d < r * 0.93 ? yc + Math.sqrt(r * r - d * d) : yc + r * 0.367 - (d - r * 0.93) * 3.0; s += Math.exp(K * cl(h, -1.2, 2)); } return Math.log(s) / K; };
    const pos = [], idx = [], hh = []; for (let j = 0; j <= Mz; j++) for (let i = 0; i <= N; i++) { const x = lerp(x0, x1, i / N), z = lerp(z0, z1, j / Mz); let h = H(x, z); const a = Math.atan2(x, z + 0.1); if (h > 0) h += 0.0075 * Math.sin(a * 21 + Math.hypot(x, z) * 4) * cl(h * 6, 0, 1); hh.push(h); pos.push(x, Math.max(LOW, h), z); }
    for (let j = 0; j < Mz; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1; if (Math.max(hh[a], hh[b], hh[c], hh[d]) <= LOW) continue; idx.push(a, c, b, b, c, d); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.setIndex(idx); g.computeVertexNormals(); const m = new T.Mesh(g, ud.botM); m.userData.drape = true; return m; };
  /* low seat under a cross-legged figure; the figure stands at y = KD.CUSHION */
  KD.CUSHION = 0.12; KD.cushion = (T_, c, r) => { const g = new T.Group(); r = r || 1.0; const L = []; for (let i = 0; i <= 10; i++) { const a = -PI / 2 + i / 10 * PI; L.push(new T.Vector2(r - 0.06 + 0.06 * Math.cos(a), 0.06 + 0.06 * Math.sin(a))); } const m = new T.Mesh(new T.LatheGeometry([new T.Vector2(0.001, 0)].concat(L, [new T.Vector2(0.001, 0.12)]), 56), M(c || KD.pal.cushion)); m.position.z = 0.14; g.add(m); g.userData.nm = 'อาสนะ'; return g; };
  /* seat a figure on its cushion in one call */
  KD.sit = (parent, ch, x, y, z, ry, o) => { o = o || {}; const s = ch.scale.x, q = new T.Group(); q.position.set(x, y, z); q.rotation.y = ry || 0; parent.add(q); let h = 0; if (o.cushion !== false) { const c = KD.cushion(T, o.cushion, 1.02); c.scale.set(s, 1, s); q.add(c); h = KD.CUSHION; } ch.position.set(0, h, 0); q.add(ch); KD.pose(ch, Object.assign({ seat: 'lotus', arms: 'lap' }, o)); return q; };

  /* ================= planning: no clipping before anything moves ================= */
  /* footprint radius of a figure for its seat */
  KD.foot = (ch) => ch.scale.x * ({ stand: 0.6, lotus: 1.06, side: 1.05, kneel: 0.8, chair: 0.85 }[ch.userData.P.seat] || 0.8);
  /* KD.place([{x,z,r,fix}], gap): pushes overlapping circles apart (fixed ones stay); returns the same list */
  KD.place = (L, gap) => { gap = gap == null ? 0.12 : gap; for (let n = 0; n < 200; n++) { let mv = 0; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j]; let dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz) || 1e-3; const q = a.r + b.r + gap - d; if (q <= 1e-3 || (a.fix && b.fix)) continue; dx /= d; dz /= d; const wa = a.fix ? 0 : b.fix ? 1 : 0.5; a.x -= dx * q * wa; a.z -= dz * q * wa; b.x += dx * q * (1 - wa); b.z += dz * q * (1 - wa); mv = 1; } if (!mv) break; } return L; };
  /* KD.path([x,z],[x,z], blockers [{x,z,r}], myR): smooth curve round every blocker; .at(u) -> { x, z, ry }, .len */
  KD.path = (p, q, B, me) => { me = me == null ? 0.6 : me; const pts = []; for (let i = 0; i <= 40; i++) pts.push([lerp(p[0], q[0], i / 40), lerp(p[1], q[1], i / 40)]); const nx = -(q[1] - p[1]), nz = q[0] - p[0], nl = Math.hypot(nx, nz) || 1;
    for (let n = 0; n < 160; n++) { for (let i = 1; i < 40; i++) { const a = pts[i]; for (const b of B || []) { let dx = a[0] - b.x, dz = a[1] - b.z; const R = b.r + me + 0.05, sd = Math.sign((((p[0] + q[0]) / 2 - b.x) * nx + ((p[1] + q[1]) / 2 - b.z) * nz) || 1), d = Math.hypot(dx, dz); if (d < R) { dx = dx * 0.7 + nx / nl * sd * 0.3 * R; dz = dz * 0.7 + nz / nl * sd * 0.3 * R; const m = Math.hypot(dx, dz) || 1; a[0] = b.x + dx / m * R; a[1] = b.z + dz / m * R; } } } for (let i = 1; i < 40; i++) for (const k of [0, 1]) pts[i][k] = lerp(pts[i][k], (pts[i - 1][k] + pts[i + 1][k]) / 2, 0.35); }
    const c = new T.CatmullRomCurve3(pts.map((a) => V(a[0], 0, a[1]))); return { len: c.getLength(), at: (u) => { u = cl(u, 0, 1); const a = c.getPointAt(u), t = c.getTangentAt(u); return { x: a.x, z: a.z, ry: Math.atan2(t.x, t.z) }; } }; };
  /* walk a figure along a path: stride follows the distance, so feet do not skate */
  KD.walk = (ch, path, u) => { const a = path.at(u), mv = u > 0 && u < 1; ch.position.x = a.x; ch.position.z = a.z; if (mv) ch.rotation.y = a.ry; KD.pose(ch, { seat: 'stand', arms: 'hang', step: mv ? u * path.len / (0.52 * ch.scale.x) * PI : null }); };
  /* one arm at a time, on top of the current pose. side 1 = left arm (+x), -1 = right arm; k blends 0..1. Call KD.rest(ch) first each frame. */
  KD.rest = (ch, P) => KD.pose(ch, Object.assign({ R: null, L: null, arms2: null, mix: 0, step: null, nod: 0, bow: 0 }, P || {}));
  KD.armP = (ch, side, q, k) => { const ud = ch.userData, S = SEAT[ud.P.seat](ud.P), n = side > 0 ? 'L' : 'R', b = ud.P[n] || ARMS[ud.P.arms](S.hip, ud.P.seat)[n]; k = k == null ? 1 : cl(k, 0, 1); return KD.pose(ch, { [n]: { p: mixV(b.p, q.p, k), d: mixV(b.d, q.d || b.d, k), n: mixV(b.n, q.n || b.n, k) } }); };
  /* old chibi angles (rx < 0 = forward, rz = outward) as a reachable wrist target */
  KD.armTo = (ch, side, rx, rz, k) => { const d = [side * Math.sin(rz), -Math.cos(rz) * Math.cos(rx), -Math.cos(rz) * Math.sin(rx)], up = d[1] > 0.3; return KD.armP(ch, side, { p: [side * 0.37 + d[0] * 0.8, 0.82 + d[1] * 0.8, d[2] * 0.8], d, n: up ? [0, 0, 1] : [-side * 0.8, -0.5, 0] }, k); };
  /* wrist to a world point (tools, props on a table) */
  KD.reach = (ch, side, w, o, k) => { ch.updateWorldMatrix(true, false); const v = ch.worldToLocal(w.clone()).applyMatrix4(ch.userData.up.matrix.clone().invert()); return KD.armP(ch, side, Object.assign({ p: [v.x, v.y, v.z] }, o || {}), k); };
  /* put a prop in a hand; it is ignored against that hand and forearm only */
  KD.hold = (ch, side, prop, off) => { const h = ch.userData.limb[side].hand; if (prop.parent !== h) h.add(prop); prop.position.set(...(off || [0, 0.12, 0.06])); prop.userData.heldBy = ch; return prop; };

  /* ================= crowds =================
     KD.bake(ch): one light mesh (vertex colours, ~10k triangles) + the face, from a posed figure. KD.crowd(parent, [baked...], [{x,z,ry}]) -> list of groups; many people, two draw calls each.
     KD.crowdAt(list, fn(i,p) -> [dx, dz], leads [{x,z,r}], gap): base position + shift, then everyone makes room for the leads and each other. */
  KD.bake = (ch, cell) => { cell = cell || 0.04; ch.updateMatrixWorld(true); const inv = ch.matrixWorld.clone().invert(), pos = [], col = [], idx = [], map = new Map(), faces = [], p = V(0, 0, 0); let mi = 0;
    ch.traverse((m) => { if (!m.isMesh) return; for (let q = m; q && q !== ch; q = q.parent) if (!q.visible) return; const rel = inv.clone().multiply(m.matrixWorld), mt = m.material; if (mt.transparent) { faces.push([m.geometry, mt, rel]); return; } mi++; const a = m.geometry.attributes.position, ix = m.geometry.index, loc = [], ud = ch.userData, hd = m.parent === ud.headSpace, kin = hd && m === ud.headSpace.children[0] ? [0.96, 0.96] : m === ud.up.children[0] ? [0.94, 1] : null, cell_ = hd ? Math.min(cell, 0.025) : cell; /* skin under hair and shirt goes slightly inside, so it cannot show through */
      for (let i = 0; i < a.count; i++) { p.fromBufferAttribute(a, i); if (kin) { p.x *= kin[0]; p.z *= kin[0]; p.y *= kin[1]; } p.applyMatrix4(rel); const k = mi + ':' + Math.round(p.x / cell_) + ',' + Math.round(p.y / cell_) + ',' + Math.round(p.z / cell_); let j = map.get(k); if (j == null) { j = pos.length / 3; map.set(k, j); pos.push(p.x, p.y, p.z); col.push(mt.color.r, mt.color.g, mt.color.b); } loc.push(j); }
      const n = ix ? ix.count : a.count; for (let i = 0; i < n; i += 3) { const [x, y, z] = [0, 1, 2].map((d) => loc[ix ? ix.getX(i + d) : i + d]); if (x !== y && y !== z && x !== z) idx.push(x, y, z); } });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.setIndex(idx); g.computeVertexNormals(); const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: T.DoubleSide });
    return { s: ch.scale.x, ch, make: () => { const o = new T.Group(), m = new T.Mesh(g, mat); o.add(m); for (const [fg, fm, rel] of faces) { const f = new T.Mesh(fg, fm); f.matrixAutoUpdate = false; f.matrix.copy(rel); f.userData.noCast = true; o.add(f); } o.scale.setScalar(ch.scale.x); return o; } }; };
  KD.crowd = (parent, B, L) => L.map((q, i) => { const o = B[(q.k == null ? i * 5 + (i >> 2) : q.k) % B.length].make(); o.position.set(q.x, 0, q.z); o.rotation.y = q.ry || 0; o.userData.p = q; o.userData.nm = 'ฝูงชน'; parent.add(o); return o; });
  KD.crowdAt = (L, fn, leads, gap) => { gap = gap || 0.86; const P = L.map((o, i) => { const q = o.userData.p, d = fn ? fn(i, q) : [0, 0]; return [q.x + d[0], q.z + d[1]]; }); if (leads && leads.length) for (let n = 0; n < 10; n++) { for (const l of leads) P.forEach((a) => { const dx = a[0] - l.x, dz = (a[1] - l.z) * 1.25, d = Math.hypot(dx, dz) || 0.01; if (d < l.r) { const k = (l.r - d) / d; a[0] += dx * k; a[1] += dz * k / 1.25; } }); for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const dx = P[j][0] - P[i][0], dz = (P[j][1] - P[i][1]) * 1.3, d = Math.hypot(dx, dz) || 0.01; if (d < gap) { const k = (gap - d) / d / 2; P[i][0] -= dx * k; P[j][0] += dx * k; P[i][1] -= dz * k / 1.3; P[j][1] += dz * k / 1.3; } } } L.forEach((o, i) => { o.position.x = P[i][0]; o.position.z = P[i][1]; }); };

  /* ================= measuring: what really passes through what ================= */
  const CAPS = [['head', null], ['torso', null], ['Rsh', 'Rel', 0.09, 'แขนขวา'], ['Rel', 'Rwr', 0.062, 'ปลายแขนขวา'], ['Rwr', 'Rtip', 0.04, 'มือขวา'], ['Lsh', 'Lel', 0.09, 'แขนซ้าย'], ['Lel', 'Lwr', 0.062, 'ปลายแขนซ้าย'], ['Lwr', 'Ltip', 0.04, 'มือซ้าย'], ['Rhip', 'Rkn', 0.14, 'ต้นขาขวา'], ['Rkn', 'Ran', 0.095, 'แข้งขวา'], ['Ran', 'Rtoe', 0.055, 'เท้าขวา'], ['Lhip', 'Lkn', 0.14, 'ต้นขาซ้าย'], ['Lkn', 'Lan', 0.095, 'แข้งซ้าย'], ['Lan', 'Ltoe', 0.055, 'เท้าซ้าย']];
  KD.caps = (ch) => { const ud = ch.userData, s = ch.getWorldScale(V(0, 0, 0)).x, W = (v) => ch.localToWorld(v.clone()), out = []; ch.updateWorldMatrix(true, true); const hk = ud.o.child ? 1.24 : 1.1; const h0 = ud.head.localToWorld(V(0, 0.3 * hk, 0)), h1 = ud.head.localToWorld(V(0, 0.42 * hk, 0)); out.push({ n: 'หัว', a: h0, b: h1, r: 0.355 * hk * s, k: 'head' }); out.push({ n: 'ลำตัว', a: ud.up.localToWorld(V(0, 0.08, 0)), b: ud.up.localToWorld(V(0, 0.76, 0)), r: 0.225 * s, k: 'torso' }); out.push({ n: 'ลำตัว', a: ud.up.localToWorld(V(-0.16, 0.72, 0)), b: ud.up.localToWorld(V(0.16, 0.72, 0)), r: 0.2 * s, k: 'torso' });
    for (const [a, b, r, n] of CAPS.slice(2)) out.push({ n, a: W(ud.J[a]), b: W(ud.J[b]), r: r * s, k: a + b }); return out; };
  const segseg = (p1, q1, p2, q2) => { const d1 = q1.clone().sub(p1), d2 = q2.clone().sub(p2), r = p1.clone().sub(p2), a = d1.dot(d1) || 1e-9, e = d2.dot(d2) || 1e-9, f = d2.dot(r), c = d1.dot(r), b = d1.dot(d2), den = a * e - b * b; let s = den > 1e-9 ? cl((b * f - c * e) / den, 0, 1) : 0, t = (b * s + f) / e; if (t < 0) { t = 0; s = cl(-c / a, 0, 1); } else if (t > 1) { t = 1; s = cl((b - c) / a, 0, 1); } return p1.clone().addScaledVector(d1, s).distanceTo(p2.clone().addScaledVector(d2, t)); };
  const vis = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; }, who = (ch, i) => ch.userData.nm || 'คน' + (i + 1);
  const RAY = new T.Raycaster(), DIRS = [V(0.13, 0.98, 0.11).normalize(), V(0.94, 0.17, 0.29).normalize(), V(-0.31, 0.21, 0.93).normalize()];
  const inside = (m, p) => { for (const d of DIRS) { RAY.set(p, d); const h = []; const sd = m.material.side; m.material.side = T.DoubleSide; m.raycast(RAY, h); m.material.side = sd; if (h.length % 2 === 0) return false; } return true; };
  /* returns [{ a, b, cm }] for the frame that is showing now. tol = allowed contact depth (world units) */
  KD.clash = (scene, camera, o) => { o = Object.assign({ tol: 0.05 }, o || {}); scene.updateMatrixWorld(true); const ch = [], ms = [], res = [], add_ = (a, b, d) => res.push({ a, b, d: +d.toFixed(3) });
    scene.traverse((x) => { if (x.userData.kd && vis(x)) ch.push(x); });
    scene.traverse((x) => { if (!x.isMesh || x.userData.fx || x.userData.drape || !x.material || Array.isArray(x.material) && !x.material[0] || !vis(x)) return; const mt = [].concat(x.material)[0]; if (mt.transparent || mt.depthTest === false) return; let q = x, nm = '', held = null; while (q) { if (q.userData.kd && !held) return; if (q.userData.fx) return; if (q.userData.heldBy) held = q.userData.heldBy; if (!nm && q.userData.nm) nm = q.userData.nm; if (held && q.userData.kd) break; q = q.parent; } if (Array.isArray(x.material)) return; if (!x.geometry.boundingBox) x.geometry.computeBoundingBox(); ms.push({ m: x, nm: nm || x.geometry.type.replace('Geometry', ''), held, bb: x.geometry.boundingBox.clone().applyMatrix4(x.matrixWorld) }); });
    const cp = ch.map(KD.caps);
    for (let i = 0; i < ch.length; i++) { const I = cp[i], ni = who(ch[i], i), s = ch[i].getWorldScale(V(0, 0, 0)).x;
      /* own hands against own face and body */
      for (const c of I) if (/Rwr|Lwr/.test(c.k)) for (const d of I) if (d.k === 'head' || (d.k === 'torso')) { const q = c.r + d.r - segseg(c.a, c.b, d.a, d.b); if (q > o.tol * 1.4 && !/Rwr$|Lwr$/.test(c.k)) add_(ni + ' ' + c.n, 'ตัวเอง ' + d.n, q); }
      for (let j = i + 1; j < ch.length; j++) { let w = 0, wn = null; for (const c of I) for (const d of cp[j]) { const q = c.r + d.r - segseg(c.a, c.b, d.a, d.b); if (q > w) { w = q; wn = [c.n, d.n]; } } if (w > o.tol) add_(ni + ' ' + wn[0], who(ch[j], j) + ' ' + wn[1], w); }
      const low = Math.min(...I.map((c) => Math.min(c.a.y, c.b.y) - c.r)), hb = new T.Box3(); I.forEach((c) => { hb.expandByPoint(c.a.clone().subScalar(c.r)); hb.expandByPoint(c.a.clone().addScalar(c.r)); hb.expandByPoint(c.b.clone().subScalar(c.r)); hb.expandByPoint(c.b.clone().addScalar(c.r)); });
      const near = ms.filter((x) => x.bb.intersectsBox(hb));
      for (const x of near) { let hit = null; for (const c of I) { if (hit) break; if (x.held === ch[i] && /wr|tip/.test(c.k)) continue; const cr = c.r - o.tol; if (cr <= 0.004) continue; const cb = new T.Box3().setFromPoints([c.a, c.b]).expandByScalar(cr); if (!cb.intersectsBox(x.bb)) continue;
          const ax = c.b.clone().sub(c.a), e1 = V(ax.z + 0.01, 0.3, -ax.x).cross(ax).normalize(), e2 = ax.clone().cross(e1).normalize(); for (let u = 0; u <= 4 && !hit; u++) for (let k = 0; k < 8 && !hit; k++) { const p = c.a.clone().addScaledVector(ax, u / 4).addScaledVector(e1, cr * Math.cos(k / 8 * TAU)).addScaledVector(e2, cr * Math.sin(k / 8 * TAU)); if (x.bb.containsPoint(p) && inside(x.m, p)) hit = c; }
          if (!hit) { const g = x.m.geometry.attributes.position, L2 = ax.lengthSq() || 1e-9, p = V(0, 0, 0), st = Math.max(1, Math.floor(g.count / 900)); for (let v = 0; v < g.count; v += st) { p.fromBufferAttribute(g, v).applyMatrix4(x.m.matrixWorld); if (!cb.containsPoint(p)) continue; const u = cl(p.clone().sub(c.a).dot(ax) / L2, 0, 1); if (p.distanceTo(c.a.clone().addScaledVector(ax, u)) < cr) { hit = c; break; } } } }
        if (hit) add_(ni + ' ' + hit.n, x.nm, o.tol); }
      /* floating: something solid must be right under the lowest point */
      if (!ch[i].userData.fly) { const lc = I.reduce((m, c) => (Math.min(c.a.y, c.b.y) - c.r < Math.min(m.a.y, m.b.y) - m.r ? c : m)), lp = (lc.a.y - 0 < lc.b.y ? lc.a : lc.b).clone(); RAY.set(lp.clone().setY(lp.y), V(0, -1, 0)); let bd = 1e9; for (const x of ms) { if (x.bb.min.x > lp.x || x.bb.max.x < lp.x || x.bb.min.z > lp.z || x.bb.max.z < lp.z) continue; const h = []; x.m.raycast(RAY, h); for (const q of h) bd = Math.min(bd, q.distance); } if (bd - lc.r > 0.07) add_(ni, 'ลอยจากพื้น', Math.min(9, bd - lc.r)); } }
    /* named props against each other and floating props */
    const pr = []; scene.traverse((x) => { if (x.userData.prop && vis(x)) pr.push(x); });
    for (const a of pr) { const A = ms.filter((x) => { for (let q = x.m; q; q = q.parent) if (q === a) return true; return false; }); if (!A.length) continue; const bb = new T.Box3(); A.forEach((x) => bb.union(x.bb)); const ctr = bb.getCenter(V(0, 0, 0)); let hit = null, sup = 1e9;
      for (const x of ms) { if (A.includes(x)) continue; if (!hit && x.bb.intersectsBox(bb)) for (const y of A) { const g = y.m.geometry.attributes.position, p = V(0, 0, 0), st = Math.max(1, Math.floor(g.count / 160)); for (let v = 0; v < g.count; v += st) { p.fromBufferAttribute(g, v).applyMatrix4(y.m.matrixWorld); p.lerp(ctr, Math.min(1, o.tol / (p.distanceTo(ctr) || 1))); if (x.bb.containsPoint(p) && inside(x.m, p)) { hit = x; break; } } if (hit) break; }
        if (x.bb.min.x < ctr.x && x.bb.max.x > ctr.x && x.bb.min.z < ctr.z && x.bb.max.z > ctr.z) { RAY.set(V(ctr.x, bb.min.y + 0.06, ctr.z), V(0, -1, 0)); const h = []; x.m.raycast(RAY, h); for (const q of h) sup = Math.min(sup, q.distance - 0.06); } }
      if (hit) add_(a.userData.nm || 'ของ', hit.nm, o.tol); if (!a.userData.heldBy && !a.userData.fly && sup > 0.07) add_(a.userData.nm || 'ของ', 'ลอยจากพื้น', Math.min(9, sup)); }
    /* faces hidden from the camera (only faces turned to it) */
    if (camera) { const cpv = camera.getWorldPosition(V(0, 0, 0)); ch.forEach((c, i) => { const H = c.userData.headSpace, f = H.localToWorld(V(0, 0, 1)), ctr = H.localToWorld(V(0, 0, 0)); if (f.clone().sub(ctr).normalize().dot(cpv.clone().sub(ctr).normalize()) < 0.35) return; let hid = 0; const P = [[0, -0.1], [-0.4, 0.1], [0.4, 0.1], [0, -0.5], [0, 0.4]]; for (const [x, y] of P) { const p = H.localToWorld(V(x, y, 1.12)), d = p.distanceTo(cpv); RAY.set(cpv, p.clone().sub(cpv).normalize()); let b = false; for (const m of ms) { const h = []; m.m.raycast(RAY, h); if (h.some((q) => q.distance < d - 0.05)) { b = true; break; } } if (!b) for (let j = 0; j < ch.length && !b; j++) if (j !== i) for (const q of cp[j]) { if (RAY.ray.distanceSqToSegment(q.a, q.b) < q.r * q.r && Math.min(q.a.distanceTo(cpv), q.b.distanceTo(cpv)) < d) { b = true; break; } } if (b) hid++; } if (hid >= 3) add_(who(c, i) + ' หน้า', 'ถูกบังจากกล้อง', hid / 5); }); }
    return res; };
  KD.prop = (o, nm) => { o.userData.prop = true; o.userData.nm = nm; return o; };

  /* ================= tone ================= */
  KD.CAP = { stroke: 'rgba(52,34,22,.92)', lw: 0.13, outer: 'rgba(52,34,22,.25)', outerW: 0.07, shadow: 'rgba(30,18,10,.5)' }; KD.VIGNETTE = 'rgba(48,28,14,.34)';
  KD.SKY = [['#cfdcd8', '#eadfc6'], ['#cdb68f', '#ecd6aa']]; /* [present day, sutta] */
  const mute = (c, k) => { const h = {}; c.getHSL(h); const gr = h.h > 0.18 && h.h < 0.45, bl = h.h >= 0.45 && h.h < 0.8; let H = h.h, S = h.s * 0.66, L = h.l * 0.95; if (gr) { H = h.h * 0.74 + 0.05; S = h.s * 0.46; L = h.l * 0.82; } else if (bl) { S = h.s * 0.42; L = h.l * 0.9; } c.setHSL(lerp(h.h, H, k), lerp(h.s, S, k), lerp(h.l, L, k)); };
  /* calm the candy colours of a KC set and hide its toy bits (confetti pebbles, mushrooms stay out of sutta scenes: pass { toys: true } to keep) */
  KD.calm = (g, o) => { o = o || {}; const seen = new Set(); g.traverse((x) => { let q = x; while (q) { if (q.userData.kd) return; q = q.parent; } if (!o.toys && x.isMesh && x.geometry.parameters && x.geometry.parameters.radius === 0.09) x.visible = false; if (!x.isMesh) return; for (const m of [].concat(x.material)) if (m && m.color && !seen.has(m)) { seen.add(m); mute(m.color, o.k == null ? 1 : o.k); } }); return g; };
  KD.lights = (scene, renderer) => { renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; const hemi = new T.HemisphereLight(0xfff0d8, 0x8a6a4c, 0.66); scene.add(hemi); const key = new T.DirectionalLight(0xffd9a4, 0.84); key.position.set(-9, 13, 11); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 50 }); key.shadow.bias = -0.0005; key.shadow.normalBias = 0.03; key.shadow.radius = 6; scene.add(key, key.target); const fill = new T.DirectionalLight(0xdcdcec, 0.2); fill.position.set(9, 5, 7); scene.add(fill);
    const cA = new T.Color(0xfff2de), cB = new T.Color(0xffd29a); return { key, hemi, fill, mood: (k) => { key.color.copy(cA).lerp(cB, k); key.intensity = lerp(0.76, 0.86, k); hemi.intensity = lerp(0.74, 0.6, k); } }; };
  KD.post = (focus, o) => KC.post(focus, Object.assign({ glow: 0.12 }, o || {})); KD.focusOn = (get) => KC.focusOn((S) => { const c = get(S); return c && c.userData.head ? c.userData.head : c; }, 0.3);
  KD.label = (T_, s, o) => KC.label(T, s, Object.assign({ color: KD.pal.ink, bg: '#f6ecd8', stroke: '#cdb084' }, o || {}));
  /* thin progress line instead of the REC pill */
  KD.line = (g, W, p) => { const x0 = 70, x1 = W - 170, y = 1512; g.save(); g.fillStyle = 'rgba(255,240,214,.34)'; g.fillRect(x0, y, x1 - x0, 5); g.fillStyle = '#e8b860'; g.fillRect(x0, y, (x1 - x0) * cl(p, 0, 1), 5); g.restore(); };
  /* VE.run with the calm captions, vignette and brand tint; keeps scene + camera for clash.js */
  KD.run = (cfg) => { const s0 = cfg.setup, u0 = cfg.update; cfg.capStyle = cfg.capStyle || KD.CAP; cfg.vignette = cfg.vignette || KD.VIGNETTE; cfg.brand = Object.assign({}, cfg.brand, { color: '#f0d9a8' }); cfg.setup = (e) => { window.__kd = { scene: e.scene, renderer: e.renderer }; return s0(e); }; cfg.update = (t, S, e) => { u0(t, S, e); window.__kd.camera = e.camera; }; return VE.run(cfg); };
})();
