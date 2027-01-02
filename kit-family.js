/* kit-family v1.4 (2 Jan 2027: setExpr('worry') = raised inner brows and a small mouth, no tear; 'pain' on a child reads as angry; v1.3 2 Jan 2027: 7th value of an arm target = bend, 0.3 keeps the elbow bent towards the pole so an arm passes over a board or a box edge; v1.2 30 Dec 2026: act.peek 0..1 = both hands over the eyes, act.sit 0..1 = sitting down blended, lower the group with FAM.seat by the same share; 26 Dec: act.open, act.reach; v1 25 Dec): the rebranded cast of พ่อแม่หัวจะปวด, sculpted clay chibi (Dan's pick: glossy bead eyes, temple patch on the parents, short arms).
   Needs FAM.init(renderer) in setup (sRGB + soft shadows) and FAM.mat for every prop: CK materials and CK.room look washed out next to it.
   FAM.make(who, {eye, patch, hair, props, spec}) who = dad|mom|mama|nana|wawa; spec = {top, stripe, trim, bottom, ...} recolours a supporting character (patch:false for them). userData: setExpr('normal'|'happy'|'sad'|'pain'), tick(t, null, act), up (torso group: parent held props here), hy, sy, sx, A, leg, h.
   act = { arm: {1:[x,y,z], '-1':[x,y,z]} hand targets in torso space, x is outward; head:[rx,ry,rz]; legs:'stand'|'sit'|'walk'; talk:true; down:true = eyes lowered to a phone, book or work; open:true = mouth held open; reach:1.8 = a parent's arm may stretch further (default 1.45) }. Seeking is deterministic when dt is null.
   FAM.seat(g, seatY) = y of the group so that a sitting character rests on seatY. */
(function () {
  const T = THREE, PI = Math.PI, FAM = (window.FAM = {});
  const V = (x, y, z) => new T.Vector3(x, y, z), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const col = (c) => new T.Color(c).convertSRGBToLinear();
  const mat = (c, r, x) => new T.MeshStandardMaterial(Object.assign({ color: col(c), roughness: r == null ? 0.72 : r }, x || {}));
  const mesh = (g, m, sh) => { const o = new T.Mesh(g, m); o.castShadow = sh !== false; o.receiveShadow = true; return o; };
  const ball = (r, m, sx, sy, sz) => { const o = mesh(new T.SphereGeometry(r, 32, 24), m); o.scale.set(sx || 1, sy || 1, sz || 1); return o; };

  /* head: egg with soft cheeks, radius ~1. dir = unit vector */
  const CH = [V(0.62, -0.42, 0.66).normalize(), V(-0.62, -0.42, 0.66).normalize()];
  let cheek = 0.05, wide = 1.05, tall = 0.93;
  const headR = (d) => { let r = 1 / Math.sqrt(d.x * d.x / wide + d.y * d.y / tall + d.z * d.z / 0.9); for (const c of CH) { const a = d.angleTo(c); r += cheek * Math.exp(-a * a / 0.16); } return r; };
  const dirOf = (yaw, pit) => V(Math.sin(yaw) * Math.cos(pit), Math.sin(pit), Math.cos(yaw) * Math.cos(pit));
  const P = (yaw, pit, lift) => { const d = dirOf(yaw, pit); return d.multiplyScalar(headR(d) + (lift || 0)); };

  /* closed grid surface fn(u,v)->Vector3, u wraps; seam normals are averaged */
  function grid(nu, nv, fn) {
    const pos = [], uv = [], idx = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const p = fn(i / nu, j / nv); pos.push(p.x, p.y, p.z); uv.push(i / nu, j / nv); }
    const w = nu + 1; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * w + i, b = a + 1, c = a + w, d = c + 1; idx.push(a, c, b, b, c, d); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const n = g.attributes.normal, t = V();
    for (let j = 0; j <= nv; j++) { const a = j * w, b = a + nu; t.set(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, t.x, t.y, t.z); n.setXYZ(b, t.x, t.y, t.z); }
    return g;
  }
  /* tapered lock or tube through points; section is flattened against the head */
  function sweep(pts, W, H, prof, m, center) {
    const c = new T.CatmullRomCurve3(pts), N = 28, S = 14, C = center || V(0, 0, 0);
    const fr = []; for (let i = 0; i <= N; i++) { const p = c.getPoint(i / N), t = c.getTangent(i / N), n = p.clone().sub(C); n.addScaledVector(t, -n.dot(t)).normalize(); fr.push([p, n, V().crossVectors(t, n).normalize()]); }
    const g = grid(S, N, (u, v) => { const f = fr[Math.round(v * N)], a = u * 2 * PI, k = Math.max(prof(v), 0.001); return f[0].clone().addScaledVector(f[2], Math.cos(a) * W * k).addScaledVector(f[1], Math.sin(a) * H * k); });
    return mesh(g, m);
  }
  const LOCK = (v) => Math.pow(Math.sin(PI * (0.16 + 0.84 * v)), 0.62), ROUND = (v) => Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(v * 2 - 1), 8)));
  const lock = (H, m, path, w, h, lift) => { const o = sweep(path.map((q) => P(q[0], q[1], q[2] == null ? (lift == null ? 0.05 : lift) : q[2])), w, h || 0.07, LOCK, m); H.add(o); return o; };

  /* hair cap: grows from the crown to an exact hairline, so edges are clean and rounded */
  function cap(o, m) {
    const K = o.line, tilt = o.tilt == null ? 0.35 : o.tilt, R = new T.Matrix4().makeRotationX(-tilt);
    const line = (ph) => { const a = Math.abs(ph); for (let i = 1; i < K.length; i++) if (a <= K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * sm(K[i - 1][0], K[i][0], a); return K[K.length - 1][1]; };
    return mesh(grid(160, 60, (u, v) => {
      const ph = (0.5 - u) * 2 * PI * -1, e = Math.min(1, v / 0.93), th = Math.max(0.0005, e * line(ph)), d = V(Math.sin(th) * Math.sin(ph), Math.cos(th), Math.sin(th) * Math.cos(ph)).applyMatrix4(R);
      const ew = 0.09 + 0.26 * sm(1.6, 2.4, Math.abs(ph)), edge = clamp((1 - e) / ew, 0, 1), rnd = Math.sqrt(edge * (2 - edge));
      const gr = o.groove ? -o.groove * Math.pow(Math.abs(Math.cos(ph * o.k / 2 + (o.twist || 0) * th)), 6) * sm(0.12, 0.6, th) : 0;
      let r = headR(d) + 0.012 + (o.t * (0.75 + 0.25 * Math.max(0, d.y)) + gr) * rnd; if (v > 0.93) r = headR(d) - 0.05 * (v - 0.93) / 0.07;
      return d.multiplyScalar(r);
    }), m);
  }

  /* patches that lie on the face */
  function decal(fnShape, m, lift) { const g = new T.ShapeGeometry(fnShape, 20), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const q = P(p.getX(i), p.getY(i), lift); p.setXYZ(i, q.x, q.y, q.z); } g.computeVertexNormals(); const o = mesh(g, m, false); return o; }
  let blushTex; const blushT = () => { if (blushTex) return blushTex; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 2, 64, 64, 63); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,.62)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return (blushTex = new T.CanvasTexture(c)); };
  const blush = (x, y, r, c, a) => { const g = new T.PlaneGeometry(2 * r * 1.25, 2 * r, 12, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const q = P(x + p.getX(i), y + p.getY(i), 0.008); p.setXYZ(i, q.x, q.y, q.z); } g.computeVertexNormals(); const o = mesh(g, mat(c, 0.9, { map: blushT(), transparent: true, opacity: a, depthWrite: false }), false); return o; };
  const line = (pts, w, m, lift) => sweep(pts.map((q) => P(q[0], q[1], lift == null ? 0.012 : lift)), w, w * 0.7, ROUND, m);
  const orient = (o, yaw, pit, lift) => { const p = P(yaw, pit, lift), e = 0.02, a = P(yaw + e, pit, lift).sub(P(yaw - e, pit, lift)).normalize(), b = P(yaw, pit + e, lift).sub(P(yaw, pit - e, lift)).normalize(), n = V().crossVectors(a, b).normalize(); b.crossVectors(n, a); o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a, b, n)); o.position.copy(p); return o; };

  const SKIN = '#f6c6a4';
  /* body numbers are in world units; hr = head radius */
  const SPEC = {
    dad: { leg: 0.42, tor: 0.74, hip: 0.36, chest: 0.36, hr: 0.77, arm: 0.285, ar: 0.115, top: '#6f93b8', trim: '#5b7ea3', bottom: '#4b4a57', shoe: '#f4efe6', hair: '#2b2629', brow: '#2b2629', ex: 0.39, ey: -0.17, es: 1.0, lid: 0.3, cheek: 0.06 },
    mom: { leg: 0.4, tor: 0.68, hip: 0.34, chest: 0.31, hr: 0.75, arm: 0.27, ar: 0.1, top: '#f2b632', trim: '#e0a01f', inner: '#fffaf0', bottom: '#3f5580', shoe: '#f08a7a', hair: '#7a4a30', brow: '#6a3f29', ex: 0.4, ey: -0.18, es: 1.08, lash: 1, lid: 0.22, cheek: 0.07, long: 1 },
    mama: { leg: 0.24, tor: 0.5, hip: 0.29, chest: 0.26, hr: 0.66, arm: 0.175, ar: 0.09, top: '#fffaf0', stripe: '#e8505b', trim: '#e8505b', bottom: '#3f7fd0', shoe: '#f2b632', hair: '#2b2629', brow: '#2b2629', ex: 0.42, ey: -0.2, es: 1.16, cheek: 0.09, shorts: 1 },
    nana: { leg: 0.18, tor: 0.43, hip: 0.28, chest: 0.25, hr: 0.58, arm: 0.155, ar: 0.09, top: '#7fd1b3', trim: '#69bd9e', bottom: '#f4cf62', shoe: '#ffffff', hair: '#6d4430', brow: '#6d4430', ex: 0.42, ey: -0.21, es: 1.2, cheek: 0.11, long: 1, shorts: 1 },
    wawa: { leg: 0.1, tor: 0.36, hip: 0.26, chest: 0.21, hr: 0.52, arm: 0.125, ar: 0.08, top: '#f7a8b8', trim: '#ee8fa3', bottom: '#f7a8b8', shoe: '#f7a8b8', hair: '#8a5a3c', brow: '#8a5a3c', ex: 0.43, ey: -0.24, es: 1.22, cheek: 0.13, long: 1 },
  };
  const stripes = (a, b) => { const c = document.createElement('canvas'); c.width = 8; c.height = 256; const x = c.getContext('2d'); x.fillStyle = a; x.fillRect(0, 0, 8, 256); x.fillStyle = b; for (let i = 0; i < 5; i++) x.fillRect(0, 22 + i * 46, 8, 20); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; return t; };

  FAM.make = function (who, opt) {
    opt = Object.assign({ eye: 'bead', patch: true }, opt || {});
    const s = Object.assign({}, SPEC[who], opt.spec), g = new T.Group(), ud = g.userData, skin = mat(SKIN, 0.62), skinD = mat('#eba98a', 0.62), adult = who === 'dad' || who === 'mom';
    const topM = mat(s.top, 0.86), trimM = mat(s.trim, 0.86), botM = mat(s.bottom, 0.86), hairM = mat(opt.hair || s.hair, 0.5), shoeM = mat(s.shoe, 0.6), white = mat('#fffaf2', 0.6), ink = mat('#2a1c1c', 0.22);
    /* legs */
    const lr = s.hip * 0.46, lx = s.hip * 0.5, ft = 0.075;
    const legG = {}; const root = g;
    for (const k of [-1, 1]) {
      const g = new T.Group(); g.position.y = s.leg; g.userData.skip = 1; const piv = new T.Group(); piv.position.y = -s.leg; g.add(piv); root.add(g); legG[k] = g;
      const cut = s.shorts ? s.leg * 0.45 : 0.1;
      if (s.shorts) { const sh = mesh(new T.CylinderGeometry(lr * 0.62, lr * 0.62, s.leg, 24), skin); sh.position.set(k * lx, s.leg / 2 + 0.02, 0); piv.add(sh); const so = mesh(new T.CylinderGeometry(lr * 0.7, lr * 0.68, 0.1, 24), white); so.position.set(k * lx, 0.15, 0); piv.add(so); }
      const L = s.leg - cut + 0.16, p = mesh(new T.CylinderGeometry(lr * 1.02, lr * (s.shorts ? 1.05 : 0.8), L, 28), botM); p.position.set(k * lx, cut + L / 2, 0); piv.add(p);
      const hem = mesh(new T.TorusGeometry(lr * (s.shorts ? 0.98 : 0.76), 0.028, 12, 32), botM); hem.rotation.x = PI / 2; hem.position.set(k * lx, cut + 0.01, 0); piv.add(hem);
      const f = ball(1, shoeM, lr * 0.95, ft * 1.25, lr * 1.45); f.position.set(k * (lx + 0.01), ft * 1.05, lr * 0.45); piv.add(f);
      if (who !== 'wawa') { const sole = mesh(new T.CylinderGeometry(lr * 0.93, lr * 0.93, 0.035, 32), mat('#ffffff', 0.7)); sole.scale.z = 1.5; sole.position.set(k * (lx + 0.01), 0.018, lr * 0.45); piv.add(sole); }
    }
    const y0 = s.leg, H = s.tor, up = new T.Group(); up.position.y = y0; g.add(up);
    const lathe = (pts, m) => { const c = new T.SplineCurve(pts.map((q) => new T.Vector2(q[0], q[1]))), o = mesh(new T.LatheGeometry(c.getPoints(40), 48), m); o.scale.z = 0.84; return o; };
    const hipM = lathe([[0.001, -0.1], [s.hip * 0.7, -0.07], [s.hip * 0.99, 0.05], [s.hip * (who === 'wawa' ? 0.7 : 0.97), who === 'wawa' ? 0.12 : 0.2]], botM); up.add(hipM);
    const hem = who === 'wawa' ? 0 : H * 0.1, hw = s.hip * 1.06, tor = [[s.hip * 0.9, hem + 0.012], [hw, hem], [hw * 1.01, hem + 0.05], [(hw + s.chest) / 2 * (who === 'mom' ? 0.96 : 1.02), H * 0.45], [s.chest, H * 0.72], [s.chest * 0.78, H * 0.92], [s.chest * 0.4, H * 1.02], [s.chest * 0.3, H * 1.05]];
    const bodyM = s.stripe ? mat('#ffffff', 0.86, { map: stripes(s.top, s.stripe) }) : topM, body = lathe(tor, bodyM); body.geometry.computeVertexNormals(); up.add(body);
    const bandY = lathe([[hw * 0.985, hem - 0.005], [hw * 1.035, hem + 0.012], [hw * 1.035, hem + 0.055], [hw * 0.985, hem + 0.07]], trimM); if (who !== 'wawa') up.add(bandY);
    const ringAt = (r, y, w, m) => { const o = mesh(new T.TorusGeometry(r, w, 14, 40), m); o.rotation.x = PI / 2; o.position.y = y; up.add(o); return o; };
    const rAt = (y) => { const c = new T.SplineCurve(tor.map((q) => new T.Vector2(q[0], q[1]))); let b = 0, bd = 9; for (const q of c.getPoints(120)) if (Math.abs(q.y - y) < bd) { bd = Math.abs(q.y - y); b = q.x; } return b; };
    const onBody = (a, y, l) => V(Math.sin(a) * (rAt(y) + l), y, Math.cos(a) * (rAt(y) + l) * 0.84);
    const cr = ringAt(s.chest * 0.5, H * 0.985, 0.04, trimM); cr.scale.y = 0.9;
    const neck = mesh(new T.CylinderGeometry(s.chest * 0.32, s.chest * 0.36, 0.3, 24), skin); neck.position.y = H * 1.03; up.add(neck);
    const strip = (a0, a1, ya, yb, l, m) => { const o = mesh(grid(2, 2, () => V()), m); const n = 24, k = 10, pos = [], idx = []; for (let j = 0; j <= n; j++) for (let i = 0; i <= k; i++) { const p = onBody(a0 + (a1 - a0) * i / k, ya + (yb - ya) * j / n, l); pos.push(p.x, p.y, p.z); } for (let j = 0; j < n; j++) for (let i = 0; i < k; i++) { const a = j * (k + 1) + i, b = a + 1, c = a + k + 1, d = c + 1; idx.push(a, b, c, b, d, c); } const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); q.setIndex(idx); q.computeVertexNormals(); o.geometry = q; o.castShadow = false; up.add(o); return o; };
    if (who === 'mom') { /* open cardigan over a cream top */
      strip(-0.42, 0.42, hem - 0.004, H * 0.93, 0.012, mat(s.inner, 0.85));
      for (const k of [-1, 1]) { const pts = []; for (let i = 0; i <= 8; i++) pts.push(onBody(k * 0.43, hem + (H * 0.94 - hem) * i / 8, 0.012)); up.add(sweep(pts, 0.035, 0.026, ROUND, trimM, V(0, H * 0.5, 0))); const b = [0.3, 0.5, 0.7]; if (k > 0) b.forEach((f) => { const o = ball(0.022, white); o.position.copy(onBody(0.43, H * f, 0.04)); up.add(o); }); }
    }
    if (who === 'dad') { /* chest pocket */ const pk = strip(0.28, 0.8, H * 0.52, H * 0.7, 0.014, trimM); pk.castShadow = false; }
    if (who === 'nana') { const pts = []; const pk = strip(-0.62, 0.62, H * 0.2, H * 0.48, 0.03, trimM); pk.receiveShadow = false; for (const k of [-1, 1]) { const c = sweep([onBody(k * 0.2, H * 0.9, 0.05), onBody(k * 0.24, H * 0.78, 0.03), onBody(k * 0.22, H * 0.64, 0.03)], 0.014, 0.014, ROUND, white, V(0, H * 0.7, 0)); up.add(c); } }
    if (who === 'wawa') { for (const f of [0.3, 0.5, 0.7]) { const b = ball(0.02, white); b.position.copy(onBody(0, H * f, 0.006)); up.add(b); } }

    /* arms: two bones solved to a hand target */
    const sy = H * 0.84, sx = s.chest * 0.86, A = s.arm, arms = {};
    const bone = (len, r0, r1, m) => { const o = mesh(new T.CylinderGeometry(r1, r0, len, 24), m); o.geometry.translate(0, len / 2, 0); return o; };
    for (const k of [-1, 1]) {
      const sm2 = s.stripe ? mat(s.top, 0.86) : topM, u = new T.Group(), f = new T.Group();
      u.add(ball(s.ar * 1.04, sm2)); u.add(bone(A, s.ar * 1.04, s.ar * 0.92, s.long ? sm2 : skin)); if (!s.long) { const sl = bone(A * 0.72, s.ar * 1.08, s.ar * 1.16, sm2); u.add(sl); const cf = mesh(new T.TorusGeometry(s.ar * 1.1, 0.02, 12, 28), trimM); cf.rotation.x = PI / 2; cf.position.y = A * 0.72; u.add(cf); u.children[1].scale.set(0.82, 1, 0.82); }
      const fm = s.long ? sm2 : skin, z = s.long ? 1 : 0.8; f.add(ball(s.ar * 0.92 * z, fm)); f.add(bone(A * 0.94, s.ar * 0.92 * z, s.ar * 0.8 * z, fm));
      if (s.long) { const cf = mesh(new T.TorusGeometry(s.ar * 0.78, 0.022, 12, 28), trimM); cf.rotation.x = PI / 2; cf.position.y = A * 0.9; f.add(cf); }
      const hand = new T.Group(); hand.position.y = A * 0.94 + s.ar * 0.55; hand.add(ball(s.ar * 0.98, skin, 0.92, 1.12, 0.7)); const th = ball(s.ar * 0.42, skin, 0.85, 1.35, 0.85); th.position.set(-k * s.ar * 0.78, -s.ar * 0.05, s.ar * 0.2); th.rotation.z = k * 0.55; hand.add(th); const fg = new T.Group(); for (let i = 0; i < 4; i++) { const q = ball(s.ar * 0.36, i % 2 ? skin : skinD, 0.95, 2.3, 0.8); q.position.set((i - 1.5) * s.ar * 0.58, s.ar * (1.25 - 0.13 * Math.abs(i - 1.5)), s.ar * 0.1); q.rotation.z = -(i - 1.5) * 0.13; fg.add(q); } fg.visible = false; hand.add(fg); hand.userData.fg = fg; f.add(hand);
      up.add(u, f); arms[k] = { u, f, cur: null };
    }
    const Y = V(0, 1, 0);
    let maxSt = 1.45, minSt = 1; const bend = { 1: 0, '-1': 0 }; const reach = (k, tx, ty, tz, px, py, pz) => { const S = V(k * sx, sy, 0), D = V(k * tx, ty, tz).sub(S), st = clamp(D.length() * (1 + bend[k]) / ((A * 1.94 + s.ar * 0.55) * 0.97), minSt, Math.max(minSt, maxSt)), L1 = A * st, L2 = (A * 0.94 + s.ar * 0.55) * st; let d = clamp(D.length(), Math.abs(L1 - L2) + 0.02, (L1 + L2) * 0.995); D.normalize(); const c = (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), pole = V(k * px, py, pz); pole.addScaledVector(D, -pole.dot(D)).normalize(); const E = S.clone().addScaledVector(D, c * L1).addScaledVector(pole, Math.sqrt(Math.max(0, 1 - c * c)) * L1), W = S.clone().addScaledVector(D, d), a = arms[k]; a.u.scale.y = a.f.scale.y = st; a.f.children[a.f.children.length - 1].scale.y = 1 / st; { const j = minSt > 1 ? 1 / st : 1; a.u.children[0].scale.y = a.f.children[0].scale.y = j; } a.u.position.copy(S); a.u.quaternion.setFromUnitVectors(Y, E.clone().sub(S).normalize()); a.f.position.copy(E); a.f.quaternion.setFromUnitVectors(Y, W.sub(E).normalize()); };

    /* head */
    cheek = s.cheek; wide = 1.07; tall = 0.92; const hy = H * 1.02 + s.hr * 0.93, head = new T.Group(), HD = new T.Group(); head.position.y = hy; HD.scale.setScalar(s.hr); head.add(HD); up.add(head);
    HD.add(mesh(grid(96, 64, (u, v) => { const ph = (0.5 - u) * -2 * PI, th = Math.max(0.0005, v * PI * 0.9995), d = V(Math.sin(th) * Math.sin(ph), Math.cos(th), Math.sin(th) * Math.cos(ph)); return d.multiplyScalar(headR(d)); }), skin));
    if (who !== 'nana') for (const k of [-1, 1]) { const e = ball(0.17, skin, 0.5, 1, 0.8); e.position.copy(P(k * 1.5, -0.1, 0.03)); HD.add(e); const i = ball(0.09, skinD, 0.4, 1, 0.8); i.position.copy(P(k * 1.44, -0.1, 0.075)); HD.add(i); }
    const sway = [];
    if (who === 'dad') {
      HD.add(cap({ t: 0.13, groove: 0.03, k: 26, twist: 0.5, line: [[0, 1.22], [0.7, 1.22], [1.15, 1.36], [1.42, 1.5], [1.75, 1.82], [PI, 1.86]] }, hairM));
      for (const q of [[-0.5, 0.62, -0.02, 0.17], [-0.24, 0.6, 0.22, 0.18], [0.04, 0.6, 0.46, 0.18], [0.32, 0.6, 0.72, 0.16]]) lock(HD, hairM, [[q[0] - 0.12, 0.98, 0.1], [q[0] - 0.06, 0.74, 0.17], [q[0] + 0.16, 0.52, 0.12], [q[0] + 0.42, 0.44, 0.04]], q[3], 0.09);
      for (const k of [-1, 1]) lock(HD, hairM, [[k * 1.28, 0.42, 0.04], [k * 1.25, 0.18, 0.04], [k * 1.22, -0.08, 0.01]], 0.1, 0.05);
    }
    if (who === 'mom') {
      HD.add(cap({ t: 0.1, groove: 0.022, k: 34, twist: 0, line: [[0, 1.16], [0.5, 1.2], [1.1, 1.38], [1.42, 1.5], [1.75, 1.74], [PI, 1.72]] }, hairM));
      lock(HD, hairM, [[0.1, 1.0, 0.1], [-0.32, 0.72, 0.15], [-0.8, 0.4, 0.12], [-1.1, 0, 0.07], [-1.14, -0.42, 0.06]], 0.2, 0.09);
      lock(HD, hairM, [[0.16, 0.98, 0.1], [0.52, 0.7, 0.14], [0.92, 0.4, 0.11], [1.13, 0, 0.07], [1.12, -0.36, 0.06]], 0.18, 0.085);
      lock(HD, hairM, [[0.12, 0.96, 0.12], [-0.1, 0.72, 0.17], [-0.5, 0.5, 0.15], [-0.82, 0.3, 0.13]], 0.13, 0.06);
      const bun = new T.Group(); bun.position.set(0.05, 1.2, -0.3); const tw = mesh(grid(80, 50, (u, v) => { const a = -u * 2 * PI, th = Math.max(0.001, v * PI * 0.999), r = 0.36 - 0.035 * Math.pow(Math.abs(Math.cos(a * 2.5 + th * 2.4)), 5); return V(Math.sin(th) * Math.cos(a) * r * 1.12, Math.cos(th) * r * 0.92, Math.sin(th) * Math.sin(a) * r * 1.05); }), hairM); bun.add(tw); HD.add(bun); sway.push(bun);
      const sc = mesh(grid(90, 16, (u, v) => { const a = u * 2 * PI, b = v * 2 * PI, r = 0.085 + 0.018 * Math.sin(a * 11); return V(Math.cos(a) * (0.24 + r * Math.cos(b)), r * Math.sin(b), Math.sin(a) * (0.24 + r * Math.cos(b))); }), mat('#f08a7a', 0.8, { side: T.DoubleSide })); sc.position.set(0.04, 1.02, -0.26); sc.rotation.x = -0.25; HD.add(sc);
      for (const q of [[0.2, 0.34, 0.2], [-0.24, 0.3, 0.4], [0.32, 0.12, 0.7]]) { const o = sweep([V(q[0] * 0.5, 0.12, 0), V(q[0], q[1], 0.02), V(q[0] * 1.5, q[1] + 0.08, 0.05)], 0.04, 0.03, LOCK, hairM, V(0, -1, 0)); bun.add(o); }
    }
    if (who === 'mama') {
      HD.add(cap({ t: 0.15, groove: 0.035, k: 20, twist: 0.9, line: [[0, 1.24], [0.8, 1.28], [1.15, 1.42], [1.42, 1.52], [1.8, 1.9], [PI, 1.98]] }, hairM));
      for (const q of [[-0.78, 0.2], [-0.46, 0.2], [-0.12, 0.22], [0.22, 0.2], [0.55, 0.19]]) lock(HD, hairM, [[q[0] * 0.55 - 0.1, 1.05, 0.1], [q[0] * 0.9 - 0.06, 0.72, 0.19], [q[0] + 0.08, 0.42, 0.13], [q[0] + 0.26, 0.2, 0.04]], q[1], 0.1);
      for (const k of [-1, 1]) lock(HD, hairM, [[k * 1.12, 0.62, 0.08], [k * 1.2, 0.3, 0.1], [k * 1.2, -0.04, 0.04]], 0.17, 0.08);
      const a = new T.Group(); a.position.set(0, 1.02, -0.1); a.add(sweep([V(0, 0, 0), V(0.03, 0.22, 0), V(0.16, 0.38, 0.02), V(0.32, 0.36, 0.04)], 0.1, 0.075, LOCK, hairM, V(0, 0, -2)), sweep([V(-0.04, 0, 0), V(-0.12, 0.16, 0), V(-0.26, 0.22, 0.02)], 0.075, 0.06, LOCK, hairM, V(0, 0, -2))); HD.add(a); sway.push(a);
    }
    if (who === 'nana') {
      const hood = new T.Group(), open = (a) => 2.02 + 0.13 * Math.cos(a) * Math.cos(a) - (Math.sin(a) < 0 ? 0 : 0.1 * Math.sin(a)), R = new T.Matrix4().makeRotationX(0.1);
      const pt = (a, th, l) => { const d = V(Math.sin(th) * Math.cos(a), Math.sin(th) * Math.sin(a), -Math.cos(th)).applyMatrix4(R); return d.multiplyScalar(headR(d) + l); };
      hood.add(mesh(grid(80, 48, (u, v) => { const a = -u * 2 * PI; return pt(a, Math.max(0.001, v * open(a)), 0.15); }), topM));
      const rim = new T.CatmullRomCurve3(Array.from({ length: 48 }, (_, i) => { const a = i / 48 * 2 * PI; return pt(a, open(a), 0.09); }), true); hood.add(mesh(new T.TubeGeometry(rim, 120, 0.085, 14, true), trimM));
      for (const k of [-1, 1]) { const e = ball(0.25, topM, 1, 1, 0.6); e.position.set(k * 0.66, 0.98, -0.05); e.rotation.z = -k * 0.35; hood.add(e); const i = ball(0.15, mat('#ffd9c9', 0.85), 1, 1, 0.4); i.position.set(k * 0.655, 0.975, 0.09); i.rotation.z = -k * 0.35; hood.add(i); }
      HD.add(hood);
      for (const q of [[-0.3, 0.15], [0.0, 0.16], [0.28, 0.14]]) lock(HD, hairM, [[q[0] * 0.8, 1.15, 0.03], [q[0] * 0.9, 0.86, 0.07], [q[0], 0.6, 0.08], [q[0] + 0.1, 0.38, 0.03]], q[1], 0.06);
    }
    if (who === 'wawa') {
      HD.add(cap({ t: 0.05, groove: 0.012, k: 30, twist: 0.2, tilt: 0.1, line: [[0, 0.86], [0.7, 0.9], [1.2, 1.16], [1.5, 1.3], [1.9, 1.66], [PI, 1.75]] }, hairM));
      for (const q of [-0.2, 0.04, 0.26]) lock(HD, hairM, [[q * 0.6, 1.02, 0.04], [q, 0.78, 0.07], [q + 0.09, 0.54, 0.02]], 0.12, 0.05);
      const a = new T.Group(); a.position.set(0, 1, 0.0); for (const q of [[-0.3, 0.26, 0], [-0.14, 0.4, 0.05], [0.05, 0.44, -0.04], [0.22, 0.36, 0.06], [0.33, 0.22, 0]]) a.add(sweep([V(0, -0.02, 0), V(q[0] * 0.35, q[1] * 0.6, q[2]), V(q[0], q[1], q[2] * 2)], 0.075, 0.055, LOCK, hairM, V(0, 0, -2)));
      const bm = mat('#ee5f86', 0.7); for (const k of [-1, 1]) { const w = mesh(grid(40, 24, (u, v) => { const b = u * 2 * PI, x = v, h = 0.04 + 0.17 * Math.sin(Math.min(1, x * 1.02) * PI * 0.62), e = x > 0.86 ? Math.sqrt(Math.max(0, 1 - Math.pow((x - 0.86) / 0.14, 2))) : 1; return V(k * x * 0.36, Math.cos(b) * h * e * k, Math.sin(b) * h * 0.5 * e); }), bm); a.add(w); } a.add(ball(0.075, bm, 1, 1.1, 0.95)); a.children.slice(-3).forEach((o) => { o.position.y += 0.06; o.position.z += 0.1; }); HD.add(a); sway.push(a);
    }

    /* face */
    const face = new T.Group(); HD.add(face);
    const nose = ball(0.05, skinD, 1.2, 0.85, 0.7); nose.position.copy(P(0, s.ey - 0.13, 0.008)); if (who === 'wawa' || who === 'nana') nose.scale.multiplyScalar(0.8); HD.add(nose);
    for (const k of [-1, 1]) HD.add(blush(k * 0.8, s.ey - 0.24, 0.2, '#f2685f', adult ? 0.5 : 0.68));
    if (who === 'dad') { const gm = mat('#33302f', 0.3); for (const k of [-1, 1]) { const r = mesh(new T.TorusGeometry(0.265, 0.026, 14, 48), gm); orient(r, k * 0.4, s.ey, 0.1); HD.add(r); HD.add(sweep([P(k * 0.62, s.ey + 0.04, 0.13), P(k * 1.0, s.ey + 0.08, 0.1), P(k * 1.36, s.ey + 0.09, 0.06)], 0.02, 0.02, ROUND, gm)); } HD.add(sweep([P(-0.15, s.ey + 0.03, 0.13), P(0, s.ey + 0.07, 0.14), P(0.15, s.ey + 0.03, 0.13)], 0.02, 0.02, ROUND, gm)); }
    if (who === 'wawa') { const pm = mat('#8fc9ee', 0.45), o = new T.Group(); const sh = ball(0.17, pm, 1.35, 0.95, 0.3), kn = ball(0.075, white, 1, 1, 0.7), rg = mesh(new T.TorusGeometry(0.095, 0.022, 12, 30), white); kn.position.z = 0.06; rg.position.set(0, -0.07, 0.1); rg.rotation.x = -0.35; o.add(sh, kn, rg); orient(o, 0, -0.56, 0.04); HD.add(o); }
    /* แผ่นแปะขมับ */
    const patch = new T.Group(); if (adult) { const k = who === 'dad' ? 1 : -1, sh = (w, h, r) => { const q = new T.Shape(); q.moveTo(-w + r, -h); q.lineTo(w - r, -h); q.quadraticCurveTo(w, -h, w, -h + r); q.lineTo(w, h - r); q.quadraticCurveTo(w, h, w - r, h); q.lineTo(-w + r, h); q.quadraticCurveTo(-w, h, -w, h - r); q.lineTo(-w, -h + r); q.quadraticCurveTo(-w, -h, -w + r, -h); return q; }; const g0 = new T.ExtrudeGeometry(sh(0.12, 0.085, 0.03), { depth: 0.015, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.006, bevelSegments: 3, curveSegments: 8 }), o = mesh(g0, mat('#fff3df', 0.9)); const holes = new T.Group(); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j += 2) { const h = ball(0.011, mat('#d9b48c', 0.9), 1, 1, 0.3); h.position.set(i * 0.06, j * 0.032, 0.022); holes.add(h); } patch.add(o, holes); orient(patch, k * (who === 'dad' ? 0.86 : 0.72), who === 'dad' ? 0.17 : 0.1, 0.014); patch.rotateZ(k * 0.25); HD.add(patch); }
    ud.setPatch = (v) => (patch.visible = v); ud.setPatch(opt.patch);

    let ex = 'normal', eye = opt.eye, open = [], shut = [], mouths = null;
    const eyeball = (k) => {
      const e = new T.Group(), z = s.es;
      if (eye === 'bead') { const W = new T.MeshBasicMaterial({ color: '#ffffff' }), add = (rr, m, x, y, zz, sx, sy) => { const b = ball(rr * z, m, sx || 1, sy || 1, 0.32); b.position.set(x * z, y * z, zz * z); b.castShadow = false; e.add(b); }; e.add(ball(0.15 * z, ink, 0.88, 1.16, 0.42)); add(0.1, mat('#8a4f35', 0.3), 0, -0.062, 0.036, 0.98, 0.8); add(0.075, ink, 0, -0.012, 0.047, 1, 1.05); add(0.05, W, -0.045, 0.075, 0.052, 1, 1.15); add(0.022, W, 0.05, -0.075, 0.055); add(0.013, W, 0.055, 0.03, 0.056); orient(e, k * s.ex, s.ey, 0); }
      else { const r = 0.165 * z; e.add(ball(r, mat('#ffffff', 0.35), 0.95, 1.12, 0.34)); const i = ball(r * 0.84, mat(who === 'dad' || who === 'mama' ? '#5a3826' : '#8a5530', 0.25), 0.95, 1.08, 0.3); i.position.set(-k * r * 0.1, -r * 0.03, r * 0.2); e.add(i); const p = ball(r * 0.54, ink, 0.95, 1.08, 0.3); p.position.set(-k * r * 0.1, -r * 0.03, r * 0.33); e.add(p); const w = new T.MeshBasicMaterial({ color: '#ffffff' }), h = ball(r * 0.2, w, 1, 1, 0.3); h.position.set(-r * 0.3, r * 0.36, r * 0.4); h.castShadow = false; e.add(h); orient(e, k * s.ex, s.ey, 0); e.traverse((o) => { o.castShadow = false; }); }
      return e;
    };
    const build = () => {
      while (face.children.length) { const c = face.children[0]; face.remove(c); c.traverse((o) => o.geometry && o.geometry.dispose()); } open = []; shut = [];
      const bw = eye === 'big' ? 0.05 : 0, inkL = mat('#4a2a26', 0.6), bm = mat(s.brow, 0.7), X = s.ex, E = s.ey, z = s.es, smileEye = ex === 'happy', squeeze = ex === 'pain';
      for (const k of [-1, 1]) {
        const o = eyeball(k); face.add(o); open.push(o);
        const w = 0.155 * z, up1 = smileEye ? 0.09 : -0.05, c = line([[k * X - w, E - (smileEye ? 0.03 : 0)], [k * X, E + up1], [k * X + w, E - (smileEye ? 0.03 : 0)]], 0.022, inkL); face.add(c); shut.push(c);
        const r = eye === 'bead' ? 0.165 * z : 0.175 * z;
        /* tired upper lid for the parents, extra droop when sad */
        if (false) { const ly = E + r * 0.55; const l = line([[k * X - r * 1.0, ly - (k > 0 ? 0 : 0.03)], [k * X, ly + r * 0.42], [k * X + r * 1.0, ly - (k > 0 ? 0.03 : 0)]], 0.02, eye === 'bead' ? skinD : inkL, eye === 'bead' ? 0.02 : 0.05); face.add(l); if (eye === 'big') open.push(l); if (s.lid && who === 'dad') { const b = line([[k * X - 0.1, E - r - 0.05], [k * X, E - r - 0.085], [k * X + 0.1, E - r - 0.05]], 0.012, skinD, 0.006); face.add(b); } }
        if (s.lash) for (const q of [[0.9, 0.55, 0.06], [0.62, 0.92, 0.05]]) { const ax = k * (X + r * q[0] * 0.85), ay = E + r * q[1]; const l = line([[ax, ay], [ax + k * 0.035, ay + 0.02], [ax + k * 0.07, ay + q[2]]], 0.013, inkL, 0.02); face.add(l); open.push(l); }
        const by = E + 0.29 * Math.sqrt(z) + bw * 0.4 + (ex === 'happy' ? 0.05 : 0), tin = ex === 'sad' || ex === 'worry' ? 0.07 : ex === 'pain' ? -0.06 : 0, tout = ex === 'sad' || ex === 'worry' ? -0.05 : ex === 'pain' ? 0.02 : 0, bx = adult ? 0.1 : 0.075;
        face.add(sweep([P(k * (X - bx), by + tin, 0.02), P(k * X, by + 0.035 + (tin + tout) / 2, 0.028), P(k * (X + bx), by + tout, 0.015)], who === 'dad' ? 0.034 : 0.024, 0.02, ROUND, bm));
        if (ex === 'sad' && !adult) { const t = ball(0.045, mat('#9ad8f5', 0.15), 1, 1.35, 0.6); t.position.copy(P(k * (X + 0.07), E - 0.25, 0.03)); face.add(t); }
      }
      if (who !== 'wawa') {
        const my = E - 0.29, face0 = face, talkG = new T.Group(), restG = new T.Group(); face0.add(talkG, restG); { const q = new T.Shape(); q.absellipse(0, my - 0.02, 0.07, 0.062, 0, 2 * PI); talkG.add(decal(q, mat('#8a2f35', 0.6), 0.014)); const w = new T.Shape(); w.absellipse(0, my - 0.052, 0.042, 0.022, 0, 2 * PI); talkG.add(decal(w, mat('#f58a8a', 0.6), 0.022)); } mouths = [restG, talkG]; { const face = restG;
        if (ex === 'happy') { const q = new T.Shape(); q.moveTo(-0.17, my + 0.05); q.quadraticCurveTo(0, my + 0.0, 0.17, my + 0.05); q.quadraticCurveTo(0.14, my - 0.16, 0, my - 0.165); q.quadraticCurveTo(-0.14, my - 0.16, -0.17, my + 0.05); face.add(decal(q, mat('#8a2f35', 0.6), 0.014)); const t = new T.Shape(); t.absellipse(0, my - 0.115, 0.075, 0.04, 0, 2 * PI); face.add(decal(t, mat('#f58a8a', 0.6), 0.022)); }
        else if (ex === 'sad' || ex === 'worry') face.add(line([[-0.075, my - 0.045], [0, my], [0.075, my - 0.045]], 0.02, inkL));
        else if (ex === 'pain') face.add(line([[-0.13, my - 0.02], [-0.065, my + 0.02], [0, my - 0.02], [0.065, my + 0.02], [0.13, my - 0.02]], 0.02, inkL));
        else face.add(line([[-0.12, my + 0.03], [-0.06, my - 0.012], [0, my - 0.025], [0.06, my - 0.012], [0.12, my + 0.03]], 0.02, inkL)); }
      }
    };
    const rebuild = () => { cheek = s.cheek; wide = 1.07; tall = 0.92; build(); };
    ud.setExpr = (e) => { if (e === ex) return; ex = e; rebuild(); }; ud.setEye = (e) => { eye = e; rebuild(); }; rebuild();
    const ph = { dad: 0, mom: 1.3, mama: 2.1, nana: 3.4, wawa: 4.2 }[who], cur = {};
    ud.up = up; ud.hy = hy; ud.sy = sy; ud.sx = sx; ud.A = A; ud.leg = s.leg; ud.head = head;
    ud.tick = (t, dt, act) => {
      act = act || {}; maxSt = act.reach || 1.45; const pk = act.peek || 0; minSt = 1 + pk * (adult ? 1.0 : 2.3);
      const b = Math.sin(t * 1.9 + ph), bl = ((t + ph * 1.7) % 3.8) < 0.13, closed = ex === 'happy' && !(eye === 'big' && !adult) || (ex === 'pain' && adult) || bl || !!act.down;
      open.forEach((o) => (o.visible = !closed)); shut.forEach((o) => (o.visible = closed)); if (pk > 0.9) open.concat(shut).forEach((o) => (o.visible = false));
      body.scale.x = 1 + 0.008 * b; head.position.y = hy + 0.008 * b;
      head.rotation.z = 0.035 * Math.sin(t * 0.8 + ph) + (ex === 'sad' ? 0.06 : 0); head.rotation.x = ex === 'sad' ? 0.12 : ex === 'pain' && adult ? 0.08 : 0; head.rotation.y = 0.05 * Math.sin(t * 0.5 + ph);
      if (act.head) { head.rotation.x = act.head[0] + 0.015 * b; head.rotation.y = act.head[1]; head.rotation.z = (act.head[2] || 0) + 0.02 * Math.sin(t * 0.8 + ph); }
      if (mouths) { const o = !!act.open || !!act.talk && Math.sin(t * 17) + 0.5 * Math.sin(t * 11.3) > -0.1; mouths[0].visible = !o; mouths[1].visible = o; }
      for (const k of [-1, 1]) { legG[k].rotation.x = act.sit != null ? (-PI / 2 + 0.08) * act.sit : act.legs === 'sit' ? -PI / 2 + 0.08 : act.legs === 'walk' ? 0.42 * k * Math.sin(t * 9) : 0; legG[k].position.z = act.sit != null ? 0.08 * act.sit : act.legs === 'sit' ? 0.08 : 0; }
      sway.forEach((o) => (o.rotation.z = 0.05 * Math.sin(t * 2.3 + ph)));
      const L = 2 * A, restX = Math.max(sx + 0.1, s.hip * 1.06 + s.ar * 1.25), rest = [restX, sy - L * 0.9, 0.1, 1, 0, -0.6], top = hy;
      for (const k of [-1, 1]) {
        let g1 = rest;
        if (ex === 'happy') g1 = adult ? (k > 0 === (who === 'mom') ? [sx + A * 1.6, sy + A * 0.6 + 0.04 * Math.sin(t * 7), 0.28, 0.3, -1, 0] : rest) : [sx + A * 1.75, sy - A * 0.15 + 0.03 * Math.sin(t * 8 + k), 0.2, 0.3, -1, 0];
        if (ex === 'pain' && adult) g1 = [s.hr * 0.98, top - s.hr * 0.36, s.hr * 0.5, 1, -0.6, 0.1];
        if (ex === 'pain' && !adult) g1 = k > 0 ? [sx + A * 1.75, sy - A * 0.15 + 0.05 * Math.sin(t * 9 + ph), 0.2, 0.3, -1, 0] : [restX + 0.04, sy - A * 1.2, 0.16, 1, 0, -0.5];
        if (ex === 'sad') g1 = [restX - 0.0, sy - L * 0.92, 0.12, 1, 0, -0.5];
        if (act.arm && act.arm[k]) { const a = act.arm[k]; g1 = [a[0], a[1], a[2], a[3] == null ? 1 : a[3], a[4] == null ? -0.5 : a[4], a[5] == null ? -0.3 : a[5]]; } else if (act.legs === 'walk') g1 = [restX, sy - L * 0.85, 0.1 - 0.16 * k * Math.sin(t * 9), 1, 0, -0.6];
        if (pk) { cheek = s.cheek; wide = 1.07; tall = 0.92; const e = P(k * (s.ex - 0.02), s.ey, 0.12).multiplyScalar(s.hr).applyEuler(head.rotation).add(head.position), q = [k * e.x, e.y, e.z, 1, -0.35, 0.55]; g1 = g1.map((v, i) => v + (q[i] - v) * pk); }
        { const hd = arms[k].f.children[arms[k].f.children.length - 1], z = 1 + 0.75 * pk; hd.children[0].scale.set(0.92 * z, 1.12 * z, 0.7); hd.userData.fg.visible = pk > 0.5; }
        bend[k] = (act.arm && act.arm[k] && act.arm[k][6]) || 0; const c = cur[k] || (cur[k] = g1.slice()), f = dt == null ? 1 : 1 - Math.exp(-dt * 9); for (let i = 0; i < 6; i++) c[i] += (g1[i] - c[i]) * f; reach(k, ...c);
      }
    };
    ud.tick(0); ud.h = y0 + hy + s.hr; return g;
  };
  FAM.mat = mat; FAM.mesh = mesh; FAM.ball = ball; FAM.col = col; FAM.sweep = sweep; FAM.ROUND = ROUND;
  FAM.init = (r) => { r.outputEncoding = T.sRGBEncoding; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; };
  FAM.seat = (g, y) => y - g.userData.leg + 0.09;
  FAM.box = (w, h, d, c, r) => { r = Math.min(r == null ? 0.06 : r, w / 2.01, h / 2.01, d / 2.01); const q = new T.Shape(), a = w / 2 - r, b = h / 2 - r; q.absarc(a, -b, r, -PI / 2, 0); q.absarc(a, b, r, 0, PI / 2); q.absarc(-a, b, r, PI / 2, PI); q.absarc(-a, -b, r, PI, PI * 1.5); const e = r * 0.6, g = new T.ExtrudeGeometry(q, { depth: Math.max(0.001, d - 2 * e), bevelEnabled: true, bevelSize: 0.001, bevelThickness: e, bevelSegments: 4, curveSegments: 8 }); g.translate(0, 0, -(d - 2 * e) / 2); return mesh(g, typeof c === 'string' ? mat(c, 0.8) : c); };
  FAM.tex = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t; };
  FAM.lights = (scene) => {
    scene.add(new T.HemisphereLight(col('#fff6ea'), col('#e8a58c'), 0.72));
    const k = new T.DirectionalLight(col('#fff0da'), 0.95); k.position.set(-3.6, 6.2, 6); k.castShadow = true; k.shadow.mapSize.set(2048, 2048); Object.assign(k.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -2, near: 1, far: 18 }); k.shadow.radius = 5; k.shadow.bias = -0.0004; k.shadow.normalBias = 0.02; scene.add(k);
    const f = new T.DirectionalLight(col('#cfe2ff'), 0.24); f.position.set(5, 3, 5); scene.add(f); const r = new T.DirectionalLight(col('#ffe2c4'), 0.7); r.position.set(3, 5, -6); scene.add(r); return k;
  };
})();
