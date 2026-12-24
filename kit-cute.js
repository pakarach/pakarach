/* KC kit v1.9 (Dec 2026; v1.9: KC.seated has real crossed legs + resting hands, monks' feet show under the robe; v1.8 adds monkey, mara, blank, reflect, chariot, bananaTree, foam, bubble, hoe, sack, potBig, cracker + deerParkSet, forestSet, riverSet, andhaSet, porchSet; v1.7 adds newspaper, banknote, clover, rainCloud, appleTree, peg, clipboard, umbrella, bandage + bankSet, lottoSet; v1.6 adds ticket, coin, notebook, ring + KC.phone userData.draw; v1.5 adds skyIsle, deer, leafBunch, seated, thumbs, wheel, heart, console, beads, piggy, gift, dentChair, stone, crown; v1.4 adds monk, buddha, lotus, sala, bodhi, phone, tray, chest, basket, rock, leaf, mapScroll; v1.3 adds fan, thermo, beanie, scarf, brazier, tower, blanket + island props; v1.2 adds sink, mirror, tub, tube, toothbrush, foam, ginger, clove, mintLeaf, amla, tooth; v1.1 adds table, curtain, tv, cake, puff, label, bird, ufo, planet, pool, jar) — "RuNgee cute clay" look (skill: rungee-cute-clay-shorts): soft clay diorama rooms, button-eye cast,
   pastel palette, soft shadows, depth of field + AO + glow (core cfg.post), cream-outlined orange captions, REC progress HUD.
   Needs kit-clay (CK.chibi) and kit-fact (FK.softSfx): build with --kit fact,clay,cute. Example: example-cute.js; cast sheet: cast-cute.js. */
(function () {
  const KC = (window.KC = {}), PI = Math.PI, TAU = PI * 2;
  KC.pal = { wall: '#a8c8ee', cream: '#fff3e0', wood: '#c98a5a', woodD: '#b97a4c', woodL: '#d7a06e', floor: '#c98654', grass: '#9bd66f', leaf: '#7cc95c', orange: '#e8743f', brown: '#7a4a32', sky: ['#cfe6ff', '#9fc6ef'], candy: ['#7aa7e8', '#ff8a65', '#ffd166', '#7cc95c', '#c9a6ff', '#ff9fb2'] };
  /* captions (VE.run capStyle), post (VE.run post), background, vignette — use as-is */
  KC.CAP = { stroke: '#fff6e8', lw: 0.28, outer: '#f4b487', outerW: 0.08, shadow: 'rgba(140,80,50,.35)' };
  KC.VIGNETTE = 'rgba(90,130,190,.18)';
  KC.post = (focus, o) => Object.assign({ ss: 1.5, ao: { r: 0.5, k: 0.6 }, glow: 0.18, dof: { range: 18, max: 11, focus } }, o || {});
  /* focus on an object (e.g. the lead's head): KC.focusOn(() => S.kid, 1.3) */
  KC.focusOn = (get, dy) => (t, S, cam) => { const o = get(S); if (!o) return 25; o.updateMatrixWorld(); const p = new THREE.Vector3(); o.getWorldPosition(p); p.y += dy == null ? 1.3 : dy; return cam.position.distanceTo(p); };

  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; KC.rnd = rnd; KC.seed = (s) => { seed = s; };
  let NOISE = null;
  const noiseTex = (T) => {
    if (NOISE) return NOISE; const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    x.fillStyle = '#808080'; x.fillRect(0, 0, 256, 256); let s = 3; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    for (let i = 0; i < 2600; i++) { const v = 100 + r() * 60 | 0; x.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',0.35)'; x.beginPath(); x.arc(r() * 256, r() * 256, 1 + r() * 5, 0, TAU); x.fill(); }
    NOISE = new T.CanvasTexture(c); NOISE.wrapS = NOISE.wrapT = T.RepeatWrapping; NOISE.repeat.set(2, 2); return NOISE;
  };
  /* matte clay material with a fine fingerprint bump */
  KC.mat = (T, c, x) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.8, metalness: 0, bumpMap: noiseTex(T), bumpScale: 0.012 }, x || {}));
  KC.tex = (T, w, h, fn, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
  /* rounded box geometry (exact normals) */
  KC.rbox = (T, w, h, d, r, seg) => {
    seg = seg || 6; r = Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001);
    const g = new T.BoxGeometry(w, h, d, seg, seg, seg), p = g.attributes.position, n = g.attributes.normal, v = new T.Vector3(), c = new T.Vector3(), cl = (a, m) => Math.max(-m, Math.min(m, a));
    const hx = w / 2 - r, hy = h / 2 - r, hz = d / 2 - r;
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); c.set(cl(v.x, hx), cl(v.y, hy), cl(v.z, hz)); v.sub(c).normalize(); n.setXYZ(i, v.x, v.y, v.z); v.multiplyScalar(r).add(c); p.setXYZ(i, v.x, v.y, v.z); }
    return g;
  };
  const mesh = (T, geo, mat, x, y, z, parent) => { const m = new T.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); if (parent) parent.add(m); return m; };
  KC.mesh = mesh;
  /* KC.box(T, w,h,d, colour|material, radius?, parent?, x,y,z) */
  KC.box = (T, w, h, d, c, r, parent, x, y, z) => mesh(T, KC.rbox(T, w, h, d, r == null ? Math.min(w, h, d) * 0.18 : r), typeof c === 'string' ? KC.mat(T, c) : c, x, y, z, parent);
  const sph = (T, r, c, x, y, z, parent) => mesh(T, new T.SphereGeometry(r, 24, 18), typeof c === 'string' ? KC.mat(T, c) : c, x, y, z, parent);
  const cyl = (T, r1, r2, h, c, x, y, z, parent, seg) => mesh(T, new T.CylinderGeometry(r1, r2, h, seg || 22), typeof c === 'string' ? KC.mat(T, c) : c, x, y, z, parent);
  KC.arch = (path, x1, x2, y1, yA) => { const r = (x2 - x1) / 2; path.moveTo(x1, y1); path.lineTo(x2, y1); path.lineTo(x2, yA); path.absarc(x1 + r, yA, r, 0, PI, false); path.lineTo(x1, y1); return path; };
  const EXT = (depth) => ({ depth, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.1, bevelSegments: 4, curveSegments: 28 });
  /* wall slab in its own (u,y) plane with arched holes [u1,u2,y1,yArchStart]; extruded 0.4 toward +z */
  KC.wall = (T, len, h, holes, color) => { const s = new T.Shape(); s.moveTo(0, 0); s.lineTo(len, 0); s.lineTo(len, h); s.lineTo(0, h); s.lineTo(0, 0); for (const a of holes || []) s.holes.push(KC.arch(new T.Path(), a[0], a[1], a[2], a[3])); return new T.Mesh(new T.ExtrudeGeometry(s, EXT(0.4)), KC.mat(T, color)); };
  KC.archFrame = (T, a, fw, color) => { const s = KC.arch(new T.Shape(), a[0] - fw, a[1] + fw, a[2] - fw, a[3]); s.holes.push(KC.arch(new T.Path(), a[0], a[1], a[2], a[3])); return new T.Mesh(new T.ExtrudeGeometry(s, EXT(0.25)), KC.mat(T, color)); };

  /* lights + soft shadows. Returns { key, hemi, fill }. Call first in setup(). */
  KC.lights = (T, scene, renderer, o) => {
    o = o || {};
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap;
    const hemi = new T.HemisphereLight(0xeef5ff, 0xf9dcc4, o.hemi == null ? 0.7 : o.hemi); scene.add(hemi);
    const key = new T.DirectionalLight(0xffecd2, o.key == null ? 0.72 : o.key); key.position.set(...(o.keyPos || [-3, 15, 13])); key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 50 }); key.shadow.bias = -0.0005; key.shadow.normalBias = 0.03; key.shadow.radius = 5;
    scene.add(key); scene.add(key.target);
    const fill = new T.DirectionalLight(0xd6e8ff, 0.24); fill.position.set(9, 5, 7); scene.add(fill);
    return { key, hemi, fill };
  };
  /* call last in setup(): every opaque mesh casts + receives; meshes in noCast (or userData.noCast) only receive */
  KC.shadows = (scene, noCast) => { const skip = new Set(noCast || []); scene.traverse((o) => { if (o.isMesh && !(o.material && o.material.transparent)) { o.receiveShadow = true; o.castShadow = !skip.has(o) && !o.userData.noCast; } }); };

  /* ---------- diorama room: floor slab 10.5 x 10.5 (x,z in -5.5..5), back wall z=-5.5, left wall x=-5.5, height 9.5 ----------
     o: { wall, floor, door:true (arched opening in back wall, right), window:true (arched window in left wall), outside:true (grass, road, trees, houses, cars) }
     returns { g, noCast, outs:{trees,houses,cars}, sill:{x,y,z} (window sill top centre), winZ } */
  KC.room = function (T, o) {
    o = o || {}; const g = new T.Group(), P = KC.pal, noCast = [], WALL = o.wall || P.wall;
    KC.box(T, 10.9, 0.8, 10.9, o.base || '#d89a64', 0.3, g, -0.25, -0.4, -0.25);
    const fc = o.floor || P.floor, ft = KC.tex(T, 256, 256, (x) => { x.fillStyle = fc; x.fillRect(0, 0, 256, 256); x.fillStyle = 'rgba(120,60,20,.18)'; for (let i = 0; i < 4; i++) x.fillRect(i * 64, 0, 3, 256); for (let i = 0; i < 4; i++) x.fillRect(i * 64 + 3, (i % 2) * 128 + 40, 61, 3); }, [3, 3]);
    const plank = new T.Mesh(new T.PlaneGeometry(10.3, 10.3), KC.mat(T, '#ffffff', { map: ft })); plank.rotation.x = -PI / 2; plank.position.set(-0.25, 0.005, -0.25); g.add(plank); noCast.push(plank);
    const door = o.door === false ? null : [6.4, 9.0, 0.9, 3.4], win = o.window === false ? null : [5.0, 8.0, 2.4, 4.4];
    const back = KC.wall(T, 10.9, 9.5, door ? [door] : [], WALL); back.position.set(-5.5, 0, -5.5); g.add(back); noCast.push(back);
    const left = KC.wall(T, 10.9, 9.5, win ? [win] : [], WALL); left.rotation.y = PI / 2; left.position.set(-5.5, 0, 5.4); g.add(left); noCast.push(left);
    const out = { g, noCast, outs: { trees: [], houses: [], cars: [] }, back, left, plank };
    if (door) { const f = KC.archFrame(T, door, 0.2, P.cream); f.position.set(-5.5, 0, -5.2); g.add(f); noCast.push(f); }
    if (win) {
      const f = KC.archFrame(T, win, 0.22, P.cream); f.rotation.y = PI / 2; f.position.set(-5.2, 0, 5.4); g.add(f); noCast.push(f);
      const wz = 5.4 - (win[0] + win[1]) / 2; out.winZ = wz;
      noCast.push(KC.box(T, 0.14, 3.4, 0.14, P.cream, 0.05, g, -5.05, 4.1, wz), KC.box(T, 0.14, 0.14, 3.0, P.cream, 0.05, g, -5.05, 3.7, wz));
      KC.box(T, 0.7, 0.22, 3.6, P.cream, 0.08, g, -4.95, 2.3, wz); out.sill = { x: -4.85, y: 2.41, z: wz };
    }
    if (o.outside !== false) {
      const grass = KC.mat(T, P.grass);
      KC.box(T, 24, 0.4, 13, grass, 0.15, g, -4, -0.4, -12); KC.box(T, 11, 0.4, 12, grass, 0.15, g, -11, -0.4, 0.4);
      KC.box(T, 24, 0.1, 2.0, '#a7b0bb', 0.04, g, -4, -0.17, -8.6);
      for (let i = 0; i < 9; i++) KC.box(T, 0.9, 0.04, 0.16, '#ffffff', 0.02, g, -14 + i * 2.6, -0.1, -8.6);
      [[-8.2, -1.8, 1.0], [-9.6, 2.6, 1.2], [-7.6, -6.4, 1.1], [0.2, -11.0, 1.2], [6.0, -11.5, 1.0], [-3.5, -12, 1.1]].forEach(([x, z, s]) => { const t = KC.tree(T, s); t.position.set(x, -0.2, z); g.add(t); out.outs.trees.push(t); });
      const h1 = KC.house(T, '#fff3e0', '#ff8a65'); h1.position.set(3.0, -0.2, -11.2); g.add(h1);
      const h2 = KC.house(T, '#e8f4ff', '#7aa7e8'); h2.position.set(-10.5, -0.2, -4.0); h2.rotation.y = PI / 2; g.add(h2); out.outs.houses.push(h1, h2);
      const c1 = KC.car(T, '#ffd166', '#7ad1a8'); c1.position.set(2.6, -0.12, -8.6); g.add(c1);
      const c2 = KC.car(T, '#8fb7ff', '#ff9fb2'); c2.position.set(-8.0, -0.2, 2.2); c2.rotation.y = PI / 2; g.add(c2); out.outs.cars.push(c1, c2);
    }
    return out;
  };

  /* ---------- props (all sit on y=0 of their group unless noted) ---------- */
  KC.tree = (T, s) => { s = s || 1; const g = new T.Group(); cyl(T, 0.16 * s, 0.22 * s, 1.3 * s, '#9a6440', 0, 0.65 * s, 0, g, 14); sph(T, 0.85 * s, KC.pal.leaf, 0, 1.75 * s, 0, g); return g; };
  KC.house = (T, c, roof) => {
    const g = new T.Group(); KC.box(T, 2.0, 1.6, 1.8, c, 0.15, g, 0, 0.8, 0);
    const tr = new T.Shape(); tr.moveTo(-1.2, 0); tr.lineTo(1.2, 0); tr.lineTo(0, 1.0); tr.lineTo(-1.2, 0);
    const r = new T.Mesh(new T.ExtrudeGeometry(tr, EXT(1.7)), KC.mat(T, roof)); r.position.set(0, 1.6, -0.85); g.add(r);
    KC.box(T, 0.5, 0.8, 0.1, '#c98a5a', 0.06, g, 0.4, 0.4, 0.92); KC.box(T, 0.45, 0.45, 0.1, '#bfe3ff', 0.06, g, -0.45, 0.95, 0.92); return g;
  };
  KC.car = (T, body, cab) => {
    const g = new T.Group(); KC.box(T, 1.7, 0.55, 0.95, body, 0.22, g, 0, 0.45, 0); KC.box(T, 0.95, 0.5, 0.85, cab, 0.2, g, -0.1, 0.9, 0);
    KC.box(T, 0.35, 0.3, 0.88, '#bfe3ff', 0.08, g, 0.3, 0.92, 0); KC.box(T, 0.35, 0.3, 0.88, '#bfe3ff', 0.08, g, -0.42, 0.92, 0);
    for (const [x, z] of [[-0.55, 0.45], [0.55, 0.45], [-0.55, -0.45], [0.55, -0.45]]) cyl(T, 0.22, 0.22, 0.16, '#4a4a58', x, 0.22, z, g, 20).rotation.x = PI / 2;
    return g;
  };
  /* pencil centred on its group, long axis y */
  KC.pencil = (T, c) => { const g = new T.Group(); cyl(T, 0.06, 0.06, 0.9, c, 0, 0, 0, g, 6); mesh(T, new T.ConeGeometry(0.06, 0.18, 12), KC.mat(T, '#f3d2a8'), 0, 0.54, 0, g); cyl(T, 0.062, 0.062, 0.12, '#ff9fb2', 0, -0.5, 0, g, 12); return g; };
  /* book centred on its group: w = spine thickness (x), h, d */
  KC.book = (T, c, w, h, d) => { const g = new T.Group(); KC.box(T, w, h, d, c, 0.04, g); KC.box(T, w - 0.06, h * 0.7, d - 0.04, '#fff6e8', 0.03, g, 0.05, 0, 0); return g; };
  KC.globe = (T) => { const g = new T.Group(); cyl(T, 0.2, 0.25, 0.08, KC.pal.woodD, 0, 0.04, 0, g, 18); cyl(T, 0.03, 0.03, 0.4, KC.pal.woodD, 0, 0.22, 0, g, 8);
    sph(T, 0.32, KC.mat(T, '#ffffff', { map: KC.tex(T, 256, 128, (x) => { x.fillStyle = '#6fb3ff'; x.fillRect(0, 0, 256, 128); x.fillStyle = '#7cc95c'; let s = 5; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; for (let i = 0; i < 14; i++) { x.beginPath(); x.ellipse(r() * 256, 20 + r() * 88, 12 + r() * 18, 8 + r() * 12, 0, 0, TAU); x.fill(); } }) }), 0, 0.68, 0, g); return g; };
  KC.ball = (T, r) => { r = r || 0.42; const g = new T.Group(); sph(T, r, KC.mat(T, '#ffffff', { map: KC.tex(T, 256, 128, (x) => { const C = ['#ff8a65', '#ffd166', '#7cc95c', '#7aa7e8', '#c9a6ff', '#fff6e8']; C.forEach((c, i) => { x.fillStyle = c; x.fillRect(i * 256 / 6, 0, 256 / 6 + 1, 128); }); }) }), 0, r, 0, g); return g; };
  KC.plant = (T, s) => { s = s || 1; const g = new T.Group(); cyl(T, 0.45 * s, 0.35 * s, 0.7 * s, '#e98b62', 0, 0.35 * s, 0, g);
    for (let i = 0; i < 5; i++) { const l = sph(T, 0.3 * s, '#5fb85a', 0, 0, 0, g), a = i / 5 * TAU; l.scale.set(0.45, 1.3, 0.45); l.position.set(Math.cos(a) * 0.22 * s, 1.0 * s, Math.sin(a) * 0.22 * s); l.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); } return g; };
  KC.potSmall = (T, c) => { const g = new T.Group(); cyl(T, 0.2, 0.15, 0.3, '#e98b62', 0, 0.15, 0, g, 18); sph(T, 0.2, c || KC.pal.leaf, 0, 0.42, 0, g); return g; };
  KC.mug = (T, c) => { const g = new T.Group(); cyl(T, 0.42, 0.4, 0.8, c || '#bcd9f5', 0, 0.4, 0, g, 28); cyl(T, 0.36, 0.36, 0.02, KC.mat(T, '#7a4a32', { roughness: 0.4 }), 0, 0.72, 0, g, 24); mesh(T, new T.TorusGeometry(0.2, 0.06, 10, 20), KC.mat(T, c || '#bcd9f5'), 0.44, 0.42, 0, g); return g; };
  KC.laptop = (T) => { const g = new T.Group(); KC.box(T, 0.9, 0.06, 0.65, '#cfd6df', 0.03, g); KC.box(T, 0.9, 0.6, 0.05, '#cfd6df', 0.03, g, 0, 0.3, -0.32).rotation.x = -0.25; KC.box(T, 0.8, 0.5, 0.02, '#a9d6ff', 0.01, g, 0, 0.31, -0.29).rotation.x = -0.25; return g; };
  KC.pillow = (T, c) => KC.box(T, 1.5, 0.35, 0.8, c || '#ffffff', 0.17);
  KC.rug = (T, r, c) => { const m = cyl(T, r || 2.1, r || 2.1, 0.06, c || '#ffe39a', 0, 0.03, 0, null, 48); m.scale.z = 0.8; return m; };
  /* desk: top at y 1.71, width along local z (3.4), depth x (1.7); drawers face +x */
  KC.desk = (T) => { const g = new T.Group(), P = KC.pal; KC.box(T, 1.7, 0.22, 3.4, P.wood, 0.08, g, 0, 1.6, 0); KC.box(T, 1.5, 1.5, 1.0, P.woodD, 0.1, g, 0, 0.75, -1.1);
    KC.box(T, 0.12, 1.5, 0.12, P.woodD, 0.04, g, 0.6, 0.75, 1.5); KC.box(T, 0.12, 1.5, 0.12, P.woodD, 0.04, g, -0.6, 0.75, 1.5);
    for (const y of [0.45, 1.05]) { KC.box(T, 0.06, 0.45, 0.8, P.woodL, 0.04, g, 0.77, y, -1.1); sph(T, 0.06, KC.pal.cream, 0.83, y, -1.1, g); } g.userData.topY = 1.71; return g; };
  KC.chair = (T) => { const g = new T.Group(), P = KC.pal; KC.box(T, 1.0, 0.18, 1.0, P.woodL, 0.07, g, 0, 0.95, 0); KC.box(T, 1.0, 1.0, 0.16, P.woodL, 0.07, g, 0, 1.5, -0.45);
    for (const [x, z] of [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]]) KC.box(T, 0.12, 0.9, 0.12, P.wood, 0.04, g, x, 0.45, z); return g; };
  /* bed: head at local -z; patchwork quilt; mattress top ~1.45 */
  KC.bed = (T, o) => { o = o || {}; const g = new T.Group(), P = KC.pal;
    KC.box(T, 2.7, 0.6, 4.4, P.wood, 0.12, g, 0, 0.55, 0); KC.box(T, 2.9, 1.9, 0.3, P.woodD, 0.14, g, 0, 0.95, -2.3); KC.box(T, 2.9, 1.2, 0.3, P.woodD, 0.14, g, 0, 0.6, 2.3);
    KC.box(T, 2.5, 0.45, 4.1, '#fffaf2', 0.2, g, 0, 1.05, 0);
    const C = o.quilt || ['#ffd5e1', '#c9dcff', '#d8f0c8', '#ffe8b0', '#e3d4ff', '#ffd2bf'];
    const qt = KC.tex(T, 256, 256, (x) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = C[(i * 3 + j) % C.length]; x.fillRect(i * 64, j * 64, 64, 64); } x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 3; x.setLineDash([6, 5]); for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 256); x.moveTo(0, i * 64); x.lineTo(256, i * 64); x.stroke(); } });
    KC.box(T, 2.6, 0.22, 2.7, KC.mat(T, '#ffffff', { map: qt }), 0.1, g, 0, 1.33, 0.7); KC.box(T, 2.62, 0.24, 0.5, '#fffaf2', 0.11, g, 0, 1.36, -0.75); g.userData.topY = 1.45; return g; };
  KC.nightstand = (T) => { const g = new T.Group(); KC.box(T, 1.1, 1.1, 1.0, KC.pal.wood, 0.12, g, 0, 0.55, 0); KC.box(T, 0.06, 0.35, 0.7, KC.pal.woodL, 0.04, g, 0.56, 0.6, 0).rotation.y = PI / 2; g.userData.topY = 1.1; return g; };

  /* ---------- animals (face +z) ---------- */
  KC.dog = (T, o) => {
    o = o || {}; const g = new T.Group(), fur = KC.mat(T, o.fur || '#e0bb8f'), dark = KC.mat(T, o.ear || '#a8754e'), eye = KC.mat(T, '#2b2024', { roughness: 0.3 });
    const b = sph(T, 0.42, fur, 0, 0.45, -0.1, g); b.scale.set(0.95, 0.85, 1.25); sph(T, 0.4, fur, 0, 0.95, 0.35, g);
    const mz = sph(T, 0.2, '#f5dcc0', 0, 0.86, 0.68, g); mz.scale.set(1.1, 0.8, 0.9); sph(T, 0.07, eye, 0, 0.93, 0.85, g);
    for (const s of [-1, 1]) { sph(T, 0.055, eye, s * 0.15, 1.04, 0.69, g); const e = sph(T, 0.16, dark, s * 0.36, 0.95, 0.3, g); e.scale.set(0.55, 1.2, 0.9); e.rotation.z = s * 0.4; for (const z of [0.15, -0.35]) cyl(T, 0.1, 0.11, 0.3, fur, s * 0.2, 0.15, z, g, 12); }
    mesh(T, new T.TorusGeometry(0.27, 0.05, 10, 24), KC.mat(T, o.collar || '#ff6f61'), 0, 0.72, 0.28, g).rotation.x = PI / 2 - 0.3;
    cyl(T, 0.05, 0.08, 0.35, dark, 0, 0.65, -0.62, g, 10).rotation.x = -0.8; g.userData.headY = 0.95; return g;
  };
  KC.cat = (T, o) => {
    o = o || {}; const g = new T.Group(), fur = KC.mat(T, o.fur || '#f2b880'), light = KC.mat(T, '#fff1e0'), eye = KC.mat(T, '#2b2024', { roughness: 0.3 }), pink = KC.mat(T, '#ff9fb2');
    const b = sph(T, 0.38, fur, 0, 0.4, -0.05, g); b.scale.set(0.9, 0.9, 1.15); sph(T, 0.42, fur, 0, 0.98, 0.25, g);
    const mz = sph(T, 0.17, light, 0, 0.88, 0.6, g); mz.scale.set(1.3, 0.75, 0.7); sph(T, 0.045, pink, 0, 0.95, 0.66, g);
    for (const s of [-1, 1]) { sph(T, 0.06, eye, s * 0.16, 1.04, 0.6, g); const e = mesh(T, new T.ConeGeometry(0.15, 0.28, 16), fur, s * 0.25, 1.36, 0.2, g); e.rotation.z = -s * 0.35; const ei = mesh(T, new T.ConeGeometry(0.08, 0.16, 12), pink, s * 0.25, 1.33, 0.26, g); ei.rotation.z = -s * 0.35;
      for (const z of [0.2, -0.3]) cyl(T, 0.09, 0.1, 0.25, fur, s * 0.17, 0.12, z, g, 12); for (let k = 0; k < 2; k++) { const w = cyl(T, 0.008, 0.008, 0.3, '#ffffff', s * 0.28, 0.88 - k * 0.05, 0.62, g, 4); w.rotation.z = PI / 2 + s * (k ? -0.15 : 0.1); } }
    if (o.stripes !== false) for (let i = 0; i < 3; i++) { const st = sph(T, 0.09, o.stripe || '#d98c52', (i - 1) * 0.13, 1.37 - Math.abs(i - 1) * 0.04, 0.2, g); st.scale.set(0.5, 0.35, 1.6); }
    const tl = cyl(T, 0.06, 0.07, 0.6, fur, 0, 0.62, -0.58, g, 10); tl.rotation.x = -0.55; sph(T, 0.075, o.stripe || '#d98c52', 0, 0.88, -0.73, g);
    g.userData.headY = 1.0; return g;
  };

  /* ---------- cast (fixed RuNgee cute cast; ids are working names until Dan names them) ----------
     All: button eyes, soft smile, pastel clothes. Kids ~scale 1.1, adults 1.3-1.4. KC.cast(T, id, extra) -> CK.chibi group (or animal).
     Different from the family-health cast (CK.FAMILY) and Fufu Kindy — never reuse those looks here. */
  const FACE = { eye: 'button', mouth: 'smile' };
  KC.CAST = {
    boy: Object.assign({ hair: '#8d5531', bangs: 'side', ahoge: true, messy: 12, eyeScale: 1.25, brow: '#8d5531', top: '#a9cdf0', bottom: '#3f5590', shoes: '#ffffff', skin: '#f6cfb0', scale: 1.1 }, FACE),
    girl: Object.assign({ hair: '#5e3a28', bangs: 'baby', backLen: 2.25, sideOpen: 0.7, messy: 6, bow: '#ffd166', eyeScale: 1.25, lashes: true, brow: '#5e3a28', top: '#ffc4a8', bottom: '#ffc4a8', shoes: '#ffe6a8', skin: '#f6cfb0', longSleeve: false, scale: 1.05 }, FACE),
    dad: Object.assign({ hair: '#4a3226', bangs: 'short', backLen: 1.75, sideOpen: 1.15, ears: true, messy: 6, eyeScale: 1.0, brow: '#4a3226', top: '#9fdcc0', bottom: '#c9a77c', shoes: '#7a5a44', skin: '#efc09a', scale: 1.38 }, FACE),
    mom: Object.assign({ hair: '#6b3f2a', bangs: 'part', backLen: 2.25, sideOpen: 0.7, eyeScale: 1.05, lashes: true, brow: '#6b3f2a', top: '#c9b8f0', bottom: '#5f6fa8', shoes: '#ffffff', skin: '#f6cfb0', longSleeve: true, scale: 1.3 }, FACE),
    grandpa: Object.assign({ bald: true, ears: true, glasses: true, mustache: '#cfc9c2', eyeScale: 0.9, brow: '#e8e4de', top: '#f3e3c8', inner: '#8fb7d8', bottom: '#8a6a52', shoes: '#5a4434', skin: '#e8b892', longSleeve: true, scale: 1.3 }, FACE),
    grandma: Object.assign({ hair: '#d9d3cf', bangs: 'part', bun: true, scrunchie: '#ff9fb2', glasses: true, eyeScale: 0.95, brow: '#bdb5b0', top: '#f2a7a7', bottom: '#7a7fb0', shoes: '#ffffff', skin: '#efc6a6', longSleeve: true, scale: 1.25 }, FACE),
  };
  KC.cast = (T, id, extra) => { if (id === 'dog') return KC.dog(T, extra); if (id === 'cat') return KC.cat(T, extra); return CK.chibi(T, Object.assign({}, KC.CAST[id], extra || {})); };
  /* keep a chibi's blob shadow on the floor while it floats/jumps (call after setting position) */
  KC.groundBlob = (ch, floorY) => { const sh = ch.children[0]; if (!sh || !sh.isMesh) return; const h = ch.position.y - (floorY || 0); sh.position.y = -h + 0.012; sh.material.opacity = Math.max(0, Math.min(1, 1 - h / 1.5)); };

  /* ---------- floating / drifting objects (deterministic in t) ----------
     f = KC.floater(obj, { d: delay, k: rise per s^2, dx, dz: drift, spin:[x,y,z] }); KC.floatAt(list, t, t0) each frame. */
  KC.floater = (obj, o) => Object.assign({ obj, p0: obj.position.clone(), r0: obj.rotation.clone(), d: 0, k: 0.09, dx: 0, dz: 0, spin: [0.3, 0.4, 0.2], ph: rnd() * 6 }, o);
  KC.fpos = (f, t, t0, out) => { const s = Math.max(0, t - t0 - f.d), w = Math.min(1, s);
    out.set(f.p0.x + f.dx * s * s * 0.3 + 0.06 * Math.sin(1.7 * s + f.ph) * w, f.p0.y + f.k * s * s + 0.1 * Math.sin(2.1 * s + f.ph) * w, f.p0.z + f.dz * s * s * 0.3); return s; };
  const V = { v: null };
  KC.floatAt = (list, t, t0) => { const v = V.v || (V.v = new THREE.Vector3()); for (const f of list) { if (f.manual) continue; const s = KC.fpos(f, t, t0, v); f.obj.position.copy(v); const w = Math.min(1, s); f.obj.rotation.set(f.r0.x + f.spin[0] * s * w, f.r0.y + f.spin[1] * s * w, f.r0.z + f.spin[2] * s * w); } };

  /* ---------- sparkles and dust trails ---------- */
  let STAR = null, DOT = null;
  const starTex = (T) => STAR || (STAR = KC.tex(T, 64, 64, (x) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,250,230,.9)'); g.addColorStop(1, 'rgba(255,250,230,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(32, 0); x.quadraticCurveTo(36, 28, 64, 32); x.quadraticCurveTo(36, 36, 32, 64); x.quadraticCurveTo(28, 36, 0, 32); x.quadraticCurveTo(28, 28, 32, 0); x.fill(); }));
  const dotTex = (T) => DOT || (DOT = KC.tex(T, 32, 32, (x) => { const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); }));
  /* KC.sparkles(T, scene, n, [x0,x1,y0,y1,z0,z1]) -> list; KC.sparkAt(list, t, amount 0..1) */
  KC.sparkles = (T, scene, n, b) => { b = b || [-5, 5, 1.2, 10, -4.5, 3.5]; const L = []; for (let i = 0; i < n; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: starTex(T), transparent: true, depthWrite: false, fog: false })); s.position.set(b[0] + rnd() * (b[1] - b[0]), b[2] + rnd() * (b[3] - b[2]), b[4] + rnd() * (b[5] - b[4])); s.userData = { ph: rnd() * 6, sz: 0.18 + rnd() * 0.25 }; scene.add(s); L.push(s); } return L; };
  KC.sparkAt = (L, t, amt) => L.forEach((s, i) => { const on = i / L.length < amt ? 1 : 0, tw = Math.max(0, Math.sin(t * 2.6 + s.userData.ph)); s.material.opacity = on * tw; s.visible = on * tw > 0.02; s.scale.setScalar(s.userData.sz * (0.6 + 0.6 * tw)); });
  /* swirl trail of soft dots behind a floater: KC.trail(T, scene, f) -> tr; KC.trailAt(tr, t, t0) */
  KC.trail = (T, scene, f, n) => { n = n || 16; const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); const p = new T.Points(geo, new T.PointsMaterial({ map: dotTex(T), size: 0.16, transparent: true, opacity: 0.75, depthWrite: false, color: 0xffffff })); p.frustumCulled = false; p.visible = false; scene.add(p); return { f, p, n }; };
  KC.trailAt = (tr, t, t0) => { const v = V.v || (V.v = new THREE.Vector3()), s0 = t - t0 - tr.f.d; tr.p.visible = s0 > 0.25; if (!tr.p.visible) return; const a = tr.p.geometry.attributes.position;
    for (let j = 0; j < tr.n; j++) { const tt = t - 0.07 * (j + 1); KC.fpos(tr.f, tt, t0, v); const sw = 0.25 * Math.sin(tt * 4 + tr.f.ph) * Math.min(1, j / 4); a.setXYZ(j, v.x + sw, v.y + 0.35 - j * 0.02, v.z + sw * 0.5); }
    a.needsUpdate = true; tr.p.material.opacity = 0.7 * Math.max(0, Math.min(1, (s0 - 0.25) / 0.6)); };

  /* ---------- REC progress HUD (bottom, inside the safe zone): call from cfg.hud ----------
     KC.hudRec(g, t, W, { p: 0..1, label: 'REC : 15s / 60s', blink: true, until: DUR - 1.5 }) */
  KC.hudRec = (g, t, W, o) => {
    if (o.until != null && t >= o.until) return; const y = o.y || 1452, x0 = 70, x1 = W - 170, p = Math.max(0, Math.min(1, o.p || 0));
    g.save(); g.font = '800 34px Kanit,sans-serif'; const tw = g.measureText(o.label).width;
    g.fillStyle = 'rgba(255,248,236,.92)'; g.beginPath(); g.roundRect(x0 - 14, y - 32, tw + 90, 64, 32); g.fill();
    g.fillStyle = (o.blink && Math.floor(t * 2) % 2) ? 'rgba(232,70,60,.35)' : '#e8463c'; g.beginPath(); g.arc(x0 + 20, y, 13, 0, TAU); g.fill();
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#5a4034'; g.fillText(o.label, x0 + 46, y + 1);
    const by = y + 64; g.fillStyle = 'rgba(255,248,236,.95)'; g.beginPath(); g.moveTo(x0, by - 16); g.lineTo(x0 + 26, by); g.lineTo(x0, by + 16); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,248,236,.85)'; g.beginPath(); g.roundRect(x0 + 50, by - 10, x1 - x0 - 50, 20, 10); g.fill();
    if (p > 0) { g.fillStyle = '#f08a5d'; g.beginPath(); g.roundRect(x0 + 50, by - 10, Math.max(20, (x1 - x0 - 50) * p), 20, 10); g.fill(); }
    g.restore();
  };
  /* camera orbit helper: KC.cam(azimuth, elevation, distance, look) -> pos */
  KC.cam = (az, el, d, lk) => [lk[0] + d * Math.sin(az) * Math.cos(el), lk[1] + d * Math.sin(el), lk[2] + d * Math.cos(az) * Math.cos(el)];

  /* ---------- v1.1 (Dec 2026, "ถ้าทุกคนบนโลกตดพร้อมกัน"): table, curtain, tv, cake, puff, label, bird, ufo, planet, pool, jar ---------- */
  /* low round table, top at y = h (default 0.85) */
  KC.table = (T, r, h, c) => { r = r || 1.4; h = h || 0.85; const g = new T.Group(); const top = cyl(T, r, r, 0.16, c || KC.pal.woodL, 0, h - 0.08, 0, g, 40); cyl(T, r * 0.92, r * 0.92, 0.05, '#fff6e8', 0, h + 0.005, 0, g, 40);
    for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + PI / 4; cyl(T, 0.09, 0.11, h - 0.16, KC.pal.wood, Math.cos(a) * r * 0.62, (h - 0.16) / 2, Math.sin(a) * r * 0.62, g, 12); } g.userData.topY = h; top.userData.top = true; return g; };
  /* curtain hanging from its group origin (top), pleats along z; sway: g.rotation.x / pleat bend via userData.sway(a) */
  KC.curtain = (T, c, len, w) => { len = len || 3.2; w = w || 1.2; const g = new T.Group(), m = KC.mat(T, c || '#ffd5e1'), pl = [];
    cyl(T, 0.05, 0.05, w + 0.4, '#c98a5a', 0, 0.05, 0, g, 10).rotation.x = PI / 2;
    for (let i = 0; i < 5; i++) { const p = new T.Group(); p.position.set(0, 0, -w / 2 + i * w / 4); g.add(p); const q = mesh(T, new T.CylinderGeometry(0.13, 0.17, len, 14), m, 0, -len / 2, 0, p); pl.push(p); }
    /* sway(a, t, dir): pleats billow along the wall (dir +1 toward -z, -1 toward +z) with a little flutter off the wall */
    g.userData.sway = (a, t, dir) => pl.forEach((p, i) => { p.rotation.x = (dir || 1) * a * (0.8 + 0.4 * Math.sin(t * 5 + i * 1.3)); p.rotation.z = a * 0.2 * Math.sin(t * 4 + i); }); return g; };
  /* tv on a low cabinet, screen faces +z; userData.draw((ctx,w,h) => ...) redraws the 512x320 screen */
  KC.tv = (T) => { const g = new T.Group(); KC.box(T, 2.6, 0.9, 1.0, KC.pal.woodD, 0.12, g, 0, 0.45, 0); KC.box(T, 0.06, 0.4, 0.9, KC.pal.woodL, 0.03, g, 0.65, 0.5, 0.5).rotation.y = PI / 2;
    KC.box(T, 2.3, 1.5, 0.22, '#5d6a7e', 0.12, g, 0, 1.75, -0.1); cyl(T, 0.08, 0.12, 0.2, '#5d6a7e', 0, 0.98, -0.1, g, 12);
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 320; const tx = new T.CanvasTexture(cv);
    const scr = mesh(T, new T.PlaneGeometry(2.05, 1.28), new T.MeshBasicMaterial({ map: tx }), 0, 1.75, 0.02, g); scr.userData.noCast = true;
    g.userData.draw = (fn) => { const x = cv.getContext('2d'); fn(x, 512, 320); tx.needsUpdate = true; }; g.userData.draw((x, w, h) => { x.fillStyle = '#28324a'; x.fillRect(0, 0, w, h); }); return g; };
  /* 2-tier cake on a plate; userData.flames = candle flame meshes (scale them up for a flare) */
  KC.cake = (T) => { const g = new T.Group(); cyl(T, 0.75, 0.7, 0.06, '#ffffff', 0, 0.03, 0, g, 32); cyl(T, 0.55, 0.55, 0.38, '#fff3e0', 0, 0.25, 0, g, 32); cyl(T, 0.57, 0.57, 0.08, '#ff9fb2', 0, 0.42, 0, g, 32);
    cyl(T, 0.36, 0.36, 0.3, '#fff3e0', 0, 0.6, 0, g, 28); cyl(T, 0.38, 0.38, 0.07, '#ff9fb2', 0, 0.74, 0, g, 28); sph(T, 0.07, '#ff5d73', 0, 0.8, 0.22, g);
    const fl = [], fm = new T.MeshBasicMaterial({ color: '#ffb347' }); [[-0.16, 0], [0, -0.14], [0.16, 0]].forEach(([x, z], i) => { cyl(T, 0.03, 0.03, 0.3, KC.pal.candy[i], x, 0.93, z, g, 8); const f = mesh(T, new T.ConeGeometry(0.05, 0.14, 10), fm, x, 1.15, z, g); f.userData.noCast = true; f.userData.y0 = 1.15; fl.push(f); });
    g.userData.flames = fl; return g; };
  /* soft cloud puff (transparent, casts no shadow); userData.mat.opacity to fade */
  KC.puff = (T, c, op) => { const g = new T.Group(), m = new T.MeshStandardMaterial({ color: c || '#a8e07a', roughness: 1, transparent: true, opacity: op == null ? 0.85 : op, depthWrite: false });
    [[0, 0, 0, 0.5], [0.42, -0.08, 0.1, 0.36], [-0.4, -0.06, -0.05, 0.38], [0.12, 0.3, -0.1, 0.34], [-0.15, -0.1, 0.36, 0.3]].forEach(([x, y, z, r]) => mesh(T, new T.SphereGeometry(r, 18, 14), m, x, y, z, g)); g.userData.mat = m; return g; };
  /* text label sprite (rounded bubble). o: { px:64, color, bg, stroke, h: world height, tail:true }. userData.set(text) redraws. */
  KC.label = (T, text, o) => { o = Object.assign({ px: 64, color: KC.pal.orange, bg: '#fff8ec', stroke: '#f4b487', h: 0.8, w: 800, tail: false }, o || {});
    const cv = document.createElement('canvas'), tx = new T.CanvasTexture(cv), sp = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthWrite: true, alphaTest: 0.35 }));
    const set = (s) => { if (sp.userData.txt === s) return; sp.userData.txt = s; const x = cv.getContext('2d'); x.font = o.w + ' ' + o.px + 'px Kanit,sans-serif'; const tw = x.measureText(s).width, pad = o.px * 0.55, th = o.px * 1.5, tl = o.tail ? o.px * 0.4 : 0;
      cv.width = Math.ceil(tw + pad * 2 + 12); cv.height = Math.ceil(th + tl + 12); const y = cv.getContext('2d'); y.font = o.w + ' ' + o.px + 'px Kanit,sans-serif';
      if (o.bg) { y.fillStyle = o.bg; y.strokeStyle = o.stroke; y.lineWidth = 6; y.beginPath(); y.roundRect(6, 6, cv.width - 12, th, th / 2); if (o.tail) { y.moveTo(cv.width / 2 - tl, th + 4); y.lineTo(cv.width / 2, th + tl + 4); y.lineTo(cv.width / 2 + tl, th + 4); } y.fill(); y.stroke(); }
      else { y.lineJoin = 'round'; y.lineWidth = o.px * 0.22; y.strokeStyle = '#fff6e8'; y.textAlign = 'center'; y.textBaseline = 'middle'; y.strokeText(s, cv.width / 2, 6 + th / 2); }
      y.fillStyle = o.color; y.textAlign = 'center'; y.textBaseline = 'middle'; y.fillText(s, cv.width / 2, 6 + th / 2 + o.px * 0.04);
      tx.needsUpdate = true; sp.scale.set(o.h * cv.width / cv.height, o.h, 1); sp.userData.base = [o.h * cv.width / cv.height, o.h]; };
    set(text); sp.userData.set = set; sp.renderOrder = 5; return sp; };
  /* chick-like bird (faces +z), userData.wings = [l, r] pivots (rotation.z flap) */
  KC.bird = (T, c) => { const g = new T.Group(), bm = KC.mat(T, c || '#ffd166'), eye = KC.mat(T, '#2b2024', { roughness: 0.3 });
    const b = sph(T, 0.42, bm, 0, 0, 0, g); b.scale.set(1, 0.92, 1.1); sph(T, 0.3, bm, 0, 0.36, 0.26, g);
    mesh(T, new T.ConeGeometry(0.08, 0.2, 12), KC.mat(T, '#ff8a3d'), 0, 0.32, 0.6, g).rotation.x = PI / 2;
    const w = []; for (const s of [-1, 1]) { sph(T, 0.055, eye, s * 0.13, 0.44, 0.5, g); const p = new T.Group(); p.position.set(s * 0.36, 0.05, 0); g.add(p); const m = sph(T, 0.24, bm, s * 0.2, 0, 0, p); m.scale.set(1.2, 0.3, 0.8); w.push(p); }
    const tl = sph(T, 0.14, bm, 0, 0.08, -0.48, g); tl.scale.set(1, 0.5, 1.3); g.userData.wings = w; return g; };
  /* flying saucer with a small green alien (button eyes); userData.arm = alien arm pivot (rotation.x -> hand to nose) */
  KC.ufo = (T) => { const g = new T.Group(), met = KC.mat(T, '#c9d3e6', { roughness: 0.45, metalness: 0.2 });
    const d = cyl(T, 1.6, 1.2, 0.36, met, 0, 0, 0, g, 40); mesh(T, new T.TorusGeometry(1.55, 0.12, 10, 40), KC.mat(T, '#9fb0cc'), 0, 0, 0, g).rotation.x = PI / 2; cyl(T, 0.7, 0.9, 0.18, '#9fb0cc', 0, -0.25, 0, g, 28);
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; const l = sph(T, 0.1, new T.MeshBasicMaterial({ color: KC.pal.candy[i % 6] }), Math.cos(a) * 1.55, 0, Math.sin(a) * 1.55, g); l.userData.noCast = true; }
    const al = new T.Group(); al.position.set(0, 0.2, 0); g.add(al); const sk = KC.mat(T, '#8ee08a');
    sph(T, 0.3, sk, 0, 0.3, 0, al).scale.set(1, 1.1, 0.9); const hd = sph(T, 0.42, sk, 0, 0.95, 0, al); hd.scale.set(1.15, 1, 1);
    const eye = KC.mat(T, '#2b2024', { roughness: 0.3 }); for (const s of [-1, 1]) { sph(T, 0.085, eye, s * 0.17, 1.0, 0.36, al); cyl(T, 0.02, 0.02, 0.4, sk, s * 0.18, 1.45, 0, al, 6).rotation.z = -s * 0.3; sph(T, 0.07, '#ff9fb2', s * 0.24, 1.66, 0, al); }
    const arm = new T.Group(); arm.position.set(0.3, 0.45, 0.05); al.add(arm); cyl(T, 0.06, 0.06, 0.45, sk, 0, -0.2, 0, arm, 8); sph(T, 0.09, sk, 0, -0.44, 0, arm);
    const dome = sph(T, 0.95, new T.MeshStandardMaterial({ color: '#cfe9ff', transparent: true, opacity: 0.35, roughness: 0.1, depthWrite: false }), 0, 0.15, 0, g); dome.scale.set(1, 0.95, 1);
    g.userData.arm = arm; g.userData.alien = al; return g; };
  /* clay planet (land blobs on ocean), radius r */
  KC.planet = (T, r) => { r = r || 4; return sph(T, r, KC.mat(T, '#ffffff', { map: KC.tex(T, 512, 256, (x) => { x.fillStyle = '#6fb3ff'; x.fillRect(0, 0, 512, 256); let s = 11; const q = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    for (let i = 0; i < 22; i++) { x.fillStyle = i % 5 === 0 ? '#e8d39a' : '#7cc95c'; const cx = q() * 512, cy = 40 + q() * 176; for (let k = 0; k < 4; k++) { x.beginPath(); x.ellipse(cx + (q() - 0.5) * 50, cy + (q() - 0.5) * 30, 14 + q() * 26, 10 + q() * 16, q() * 3, 0, TAU); x.fill(); } }
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, 512, 14); x.fillRect(0, 242, 512, 14); }) }), 0, 0, 0); };
  /* tiny olympic pool tile (x 1.0, z 0.55) */
  KC.pool = (T) => { const g = new T.Group(); KC.box(T, 1.0, 0.18, 0.56, '#fff6e8', 0.06, g, 0, 0.09, 0); const w = KC.box(T, 0.86, 0.04, 0.42, KC.mat(T, '#ffffff', { map: KC.tex(T, 128, 64, (x) => { x.fillStyle = '#5fbfff'; x.fillRect(0, 0, 128, 64); x.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 1; i < 4; i++) x.fillRect(0, i * 16 - 1, 128, 2); }), roughness: 0.3 }), 0.02, g, 0, 0.17, 0); return g; };
  /* gas jar (glass + lid + tinted gas), centred on y=0 base */
  KC.jar = (T, c, s) => { s = s || 1; const g = new T.Group(); mesh(T, new T.CylinderGeometry(0.2 * s, 0.2 * s, 0.5 * s, 22), new T.MeshStandardMaterial({ color: '#e8f4ff', transparent: true, opacity: 0.35, roughness: 0.1, depthWrite: false }), 0, 0.25 * s, 0, g);
    const gas = sph(T, 0.15 * s, new T.MeshStandardMaterial({ color: c, transparent: true, opacity: 0.8, roughness: 1, depthWrite: false }), 0, 0.24 * s, 0, g); gas.scale.y = 1.4; cyl(T, 0.215 * s, 0.215 * s, 0.08 * s, '#ff9fb2', 0, 0.54 * s, 0, g, 22); g.userData.gas = gas; return g; };

  /* ---------- v1.2 bathroom + oral-care props (Dec 2026, ยาสีฟันขิงขิง ad) ----------
     KC.sink(): vanity + basin + faucet, counter top y 1.7 (userData.topY), faces +z.
     KC.mirror(w,h): round-top mirror plate for a back wall (faces +z, centre on its group origin).
     KC.tub(): small bathtub with water + rubber duck, faces +z.
     KC.tube({body, band, text, sub, brand, cap}): squeeze tube standing on its cap (cap at y=0), front label faces +z; height ~1.3.
     KC.toothbrush(c): brush along +x, head at +x end (bristles up, +y). KC.foam(): white puff (KC.puff white).
     KC.ginger(), KC.clove(), KC.mintLeaf(), KC.amla(): ingredient props ~0.5 wide, centred on origin.
     KC.tooth(stain): big clay molar centred on origin (~1 tall); userData.stain = stain material (opacity 0..1 to fade). */
  KC.sink = (T) => { const g = new T.Group(), P = KC.pal; KC.box(T, 3.0, 1.55, 1.3, '#fff6e8', 0.14, g, 0, 0.78, 0);
    KC.box(T, 1.3, 1.0, 0.06, '#e8dcc8', 0.03, g, -0.7, 0.75, 0.66); KC.box(T, 1.3, 1.0, 0.06, '#e8dcc8', 0.03, g, 0.7, 0.75, 0.66);
    [-0.15, 0.15].forEach((x) => KC.box(T, 0.08, 0.3, 0.08, P.woodD, 0.03, g, x, 0.9, 0.72));
    KC.box(T, 3.2, 0.16, 1.45, P.woodL, 0.06, g, 0, 1.62, 0);
    const basin = cyl(T, 0.62, 0.5, 0.34, '#ffffff', 0, 1.82, 0.05, g, 32); basin.scale.z = 0.8; const wat = cyl(T, 0.52, 0.52, 0.02, KC.mat(T, '#bfe6ff', { roughness: 0.25 }), 0, 1.99, 0.05, g, 32); wat.scale.z = 0.8;
    cyl(T, 0.07, 0.08, 0.5, '#cfd6df', 0, 1.95, -0.52, g, 14); const sp = cyl(T, 0.055, 0.055, 0.42, '#cfd6df', 0, 2.17, -0.36, g, 14); sp.rotation.x = PI / 2;
    sph(T, 0.09, '#ff9fb2', -0.2, 2.02, -0.52, g); sph(T, 0.09, '#7aa7e8', 0.2, 2.02, -0.52, g);
    g.userData.topY = 1.7; return g; };
  KC.mirror = (T, w, h) => { w = w || 2.2; h = h || 2.4; const g = new T.Group(); const a = [-w / 2, w / 2, -h / 2, h / 2 - w / 2];
    const fr = KC.archFrame(T, a, 0.16, '#fff3e0'); g.add(fr);
    const s = KC.arch(new T.Shape(), a[0], a[1], a[2], a[3]); const gl = new T.Mesh(new T.ShapeGeometry(s, 24), KC.mat(T, '#d6ecff', { roughness: 0.15, metalness: 0.1 })); gl.position.z = 0.12; g.add(gl);
    const hl = KC.box(T, 0.12, h * 0.55, 0.02, KC.mat(T, '#ffffff', { roughness: 0.2 }), 0.04, g, -w * 0.22, 0, 0.14); hl.rotation.z = -0.5; return g; };
  KC.tub = (T) => { const g = new T.Group(); KC.box(T, 3.2, 1.0, 1.7, '#ffffff', 0.4, g, 0, 0.62, 0);
    const w = KC.box(T, 2.8, 0.05, 1.3, KC.mat(T, '#9fd8ff', { roughness: 0.25 }), 0.02, g, 0, 1.1, 0);
    [[-1.3, -0.6], [1.3, -0.6], [-1.3, 0.6], [1.3, 0.6]].forEach(([x, z]) => sph(T, 0.14, '#ffd166', x, 0.1, z, g));
    const d = new T.Group(); sph(T, 0.24, '#ffd166', 0, 0.2, 0, d); sph(T, 0.16, '#ffd166', 0.14, 0.44, 0, d); const bk = mesh(T, new T.ConeGeometry(0.07, 0.14, 12), KC.mat(T, '#ff8a65'), 0.3, 0.42, 0, d); bk.rotation.z = -PI / 2;
    sph(T, 0.03, KC.mat(T, '#2b2024', { roughness: 0.3 }), 0.2, 0.5, 0.11, d); sph(T, 0.03, KC.mat(T, '#2b2024', { roughness: 0.3 }), 0.2, 0.5, -0.11, d);
    d.position.set(0.6, 1.08, 0.1); d.rotation.y = -0.8; g.add(d); g.userData.duck = d; return g; };
  KC.tube = (T, o) => { o = Object.assign({ body: '#ffffff', band: '#ffc94a', text: 'ขิงขิง', sub: 'TOOTHPASTE', brand: '', cap: '#ffffff', ink: '#7a4a32' }, o || {}); const g = new T.Group();
    cyl(T, 0.3, 0.3, 0.26, o.cap, 0, 0.13, 0, g, 24); cyl(T, 0.33, 0.33, 0.04, o.cap, 0, 0.28, 0, g, 24);
    const tex = KC.tex(T, 512, 512, (x, W, H) => { x.fillStyle = o.body; x.fillRect(0, 0, W, H); x.fillStyle = o.band; x.fillRect(0, H * 0.62, W, H * 0.38);
      x.save(); x.translate(W * 0.25, H * 0.3); x.fillStyle = '#e9c27a'; [[0, 0, 46, 30], [40, -26, 30, 22], [-36, 20, 26, 18]].forEach(([a, b, rx, ry]) => { x.beginPath(); x.ellipse(a, b, rx, ry, 0.3, 0, TAU); x.fill(); }); x.fillStyle = '#7cc95c'; x.beginPath(); x.ellipse(-20, -40, 30, 14, -0.8, 0, TAU); x.fill(); x.restore();
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = o.ink; x.font = '800 58px Kanit,sans-serif'; x.fillText(o.text, W * 0.25, H * 0.5); x.font = '600 22px Kanit,sans-serif'; x.fillText(o.sub, W * 0.25, H * 0.72); if (o.brand) { x.fillStyle = '#ffffff'; x.font = '800 30px Kanit,sans-serif'; x.fillText(o.brand, W * 0.25, H * 0.86); } });
    tex.offset.x = 0.0; const bm = KC.mat(T, '#ffffff', { map: tex, bumpScale: 0.006 });
    const body = cyl(T, 0.36, 0.33, 1.0, bm, 0, 0.8, 0, g, 32); body.rotation.y = -PI / 2; body.scale.z = 0.92;
    const top = mesh(T, KC.rbox(T, 0.82, 0.12, 0.24, 0.05), KC.mat(T, o.body), 0, 1.36, 0, g); const crimp = mesh(T, new T.CylinderGeometry(0.36, 0.36, 0.14, 32, 1, true), bm, 0, 1.26, 0, g); crimp.scale.set(1.05, 1, 0.55); crimp.rotation.y = -PI / 2;
    top.material.bumpScale = 0.006; return g; };
  KC.toothbrush = (T, c) => { const g = new T.Group(); KC.box(T, 1.3, 0.12, 0.16, c || '#7aa7e8', 0.06, g, 0, 0, 0); KC.box(T, 0.32, 0.1, 0.18, c || '#7aa7e8', 0.04, g, 0.72, 0.02, 0);
    KC.box(T, 0.3, 0.14, 0.16, '#ffffff', 0.04, g, 0.72, 0.13, 0); KC.box(T, 0.12, 0.13, 0.17, '#9fdcc0', 0.04, g, 0.66, 0.135, 0); return g; };
  KC.foam = (T) => KC.puff(T, '#ffffff', 0.95);
  KC.ginger = (T) => { const g = new T.Group(), m = KC.mat(T, '#e3b873'); [[0, 0, 0, 0.26, 1.5], [0.3, 0.12, 0.02, 0.18, 1.4], [-0.28, 0.08, -0.02, 0.17, 1.3], [0.12, -0.2, 0.05, 0.14, 1.2]].forEach(([x, y, z, r, sx]) => { const k = sph(T, r, m, x, y, z, g); k.scale.x = sx; k.rotation.z = x * 1.5; });
    sph(T, 0.12, '#ffe39a', -0.42, 0.06, 0.05, g).scale.x = 0.5; return g; };
  KC.clove = (T) => { const g = new T.Group(), m = KC.mat(T, '#7a4a32'); cyl(T, 0.05, 0.03, 0.5, m, 0, -0.1, 0, g, 10); [0, 1, 2, 3].forEach((i) => { const a = i * PI / 2; sph(T, 0.07, m, Math.cos(a) * 0.08, 0.2, Math.sin(a) * 0.08, g); }); sph(T, 0.08, '#a8674a', 0, 0.26, 0, g); return g; };
  KC.mintLeaf = (T) => { const g = new T.Group(), m = KC.mat(T, '#5fc27a'); [[-0.14, 0, 0.6], [0.14, 0.06, -0.6], [0, 0.18, 0]].forEach(([x, y, r]) => { const l = sph(T, 0.2, m, x, y, 0, g); l.scale.set(0.7, 1.25, 0.25); l.rotation.z = r; }); cyl(T, 0.025, 0.025, 0.3, '#4aa363', 0, -0.25, 0, g, 8); return g; };
  KC.amla = (T) => { const g = new T.Group(); [[0, 0, 0, '#c8d96a'], [0.3, -0.06, 0.08, '#b5cc5a'], [-0.28, -0.08, 0.05, '#d4e07a']].forEach(([x, y, z, c]) => { const b = sph(T, 0.18, c, x, y, z, g); b.scale.y = 0.9; }); return g; };
  KC.tooth = (T, stain) => { const g = new T.Group(), m = KC.mat(T, '#ffffff', { roughness: 0.45 });
    KC.box(T, 1.1, 0.7, 0.8, m, 0.3, g, 0, 0.15, 0); [-0.27, 0.27].forEach((x) => { const r = cyl(T, 0.2, 0.12, 0.7, m, x, -0.4, 0, g, 18); r.rotation.z = x * 0.35; });
    [-0.25, 0.25].forEach((x) => sph(T, 0.3, m, x, 0.42, 0, g).scale.set(1, 0.5, 1.2));
    const sm = new T.MeshStandardMaterial({ color: '#e0b04a', roughness: 0.9, transparent: true, opacity: stain == null ? 1 : stain, depthWrite: false });
    [[-0.3, 0.2, 0.41, 0.18], [0.22, 0.05, 0.41, 0.22], [0.0, 0.35, 0.41, 0.13], [-0.1, -0.05, 0.41, 0.12]].forEach(([x, y, z, r]) => { const p = sph(T, r, sm, x, y, z, g); p.scale.z = 0.25; p.userData.noCast = true; });
    const hl = sph(T, 0.07, KC.mat(T, '#ffffff', { roughness: 0.1, emissive: '#ffffff', emissiveIntensity: 0.4 }), -0.35, 0.4, 0.38, g); hl.scale.set(1, 1.6, 0.5);
    g.userData.stain = sm; return g; };
  /* ---------- v1.3 (Dec 2026, "หน้าหนาวหายไปไหน"): fan, thermo, beanie, scarf, brazier, tower, blanket ---------- */
  /* stand fan facing +z; userData.blades (rotate .z), userData.head (pan .rotation.y) */
  KC.fan = (T, c) => { const g = new T.Group(), bc = KC.mat(T, c || '#9fd3ff'), wh = KC.mat(T, '#fff6e8');
    cyl(T, 0.55, 0.62, 0.16, bc, 0, 0.08, 0, g, 32); cyl(T, 0.07, 0.07, 1.9, wh, 0, 1.1, 0, g, 12);
    const hd = new T.Group(); hd.position.set(0, 2.15, 0); g.add(hd); sph(T, 0.24, bc, 0, 0, -0.18, hd).scale.set(1, 1, 1.2);
    const bl = new T.Group(); bl.position.z = 0.12; hd.add(bl); for (let i = 0; i < 3; i++) { const p = new T.Group(); p.rotation.z = i / 3 * TAU; bl.add(p); const b = sph(T, 0.32, KC.mat(T, '#ffffff', { transparent: true, opacity: 0.85 }), 0, 0.36, 0, p); b.scale.set(0.55, 1, 0.12); }
    sph(T, 0.09, bc, 0, 0, 0.16, hd); for (const z of [0.0, 0.24]) mesh(T, new T.TorusGeometry(0.72, 0.03, 8, 40), wh, 0, 0, z, hd);
    for (let i = 0; i < 8; i++) { const r = cyl(T, 0.012, 0.012, 0.26, wh, 0, 0, 0.12, hd, 4); const a = i / 8 * TAU; r.position.set(Math.cos(a) * 0.72, Math.sin(a) * 0.72, 0.12); r.rotation.x = PI / 2; }
    g.userData.blades = bl; g.userData.head = hd; return g; };
  /* big standing thermometer (board faces +z, height ~4.6). userData.set(c) moves the red column (range -5..40 C); userData.yOf(c) = local y of a value */
  KC.thermo = (T) => { const g = new T.Group(), y0 = 0.95, y1 = 4.15, lo = -5, hi = 40, yOf = (c) => y0 + (y1 - y0) * (Math.max(lo, Math.min(hi, c)) - lo) / (hi - lo);
    const bt = KC.tex(T, 256, 512, (x, w, h) => { x.fillStyle = '#fff8ec'; x.fillRect(0, 0, w, h); x.fillStyle = '#7a4a32'; x.font = '800 34px Kanit,sans-serif'; x.textAlign = 'right'; x.textBaseline = 'middle';
      for (let c = lo; c <= hi; c += 5) { const yy = h - ((yOf(c) - 0.15) / 4.6) * h; x.fillRect(150, yy - 2, c % 10 === 0 ? 38 : 22, 4); if (c % 10 === 0) x.fillText(String(c), 140, yy); } x.font = '800 40px Kanit,sans-serif'; x.textAlign = 'center'; x.fillText('°C', 128, 34); });
    KC.box(T, 1.5, 4.6, 0.22, KC.mat(T, '#ffffff', { map: bt }), 0.12, g, 0, 2.45, 0); KC.box(T, 0.4, 0.3, 0.4, KC.pal.woodD, 0.08, g, 0, 0.15, 0);
    cyl(T, 0.15, 0.15, y1 - y0 + 0.35, new T.MeshStandardMaterial({ color: '#e8f4ff', transparent: true, opacity: 0.45, roughness: 0.1, depthWrite: false }), 0.32, (y0 + y1) / 2 + 0.15, 0.2, g, 18);
    const red = KC.mat(T, '#e8463c', { roughness: 0.45 }); sph(T, 0.27, red, 0.32, y0 - 0.12, 0.2, g);
    const col = cyl(T, 0.09, 0.09, 1, red, 0.32, 0, 0.2, g, 14);
    g.userData.set = (c) => { const top = yOf(c), b = y0 - 0.1; col.scale.y = Math.max(0.02, top - b); col.position.y = (top + b) / 2; }; g.userData.yOf = yOf; g.userData.set(30); return g; };
  /* knitted beanie with a pom: add to a chibi's userData.headSpace */
  KC.beanie = (T, c, pom) => { const g = new T.Group(), m = KC.mat(T, c || '#ff8a65'); const cap = sph(T, 0.79, m, 0, 0, 0, g); cap.geometry = new T.SphereGeometry(0.79, 32, 18, 0, TAU, 0, 1.12);
    const band = mesh(T, new T.TorusGeometry(0.71, 0.11, 12, 40), KC.mat(T, pom || '#fff6e8'), 0, 0.3, 0, g); band.rotation.x = PI / 2; sph(T, 0.2, pom || '#fff6e8', 0, 0.86, 0, g); g.rotation.x = -0.12; return g; };
  /* scarf ring + two tails: add to a chibi group at y = userData.head.position.y - 0.62 */
  KC.scarf = (T, c, r) => { r = r || 0.36; const g = new T.Group(), m = KC.mat(T, c || '#ff5d73'); const ring = mesh(T, new T.TorusGeometry(r, 0.12, 12, 30), m, 0, 0, 0, g); ring.rotation.x = PI / 2; ring.scale.set(1, 1, 1.25);
    [[-0.14, 0.02], [0.12, -0.08]].forEach(([x, a]) => { const t = KC.box(T, 0.2, 0.62, 0.1, m, 0.05, g, x + 0.06, -0.34, r + 0.08); t.rotation.z = a; t.rotation.x = 0.15; }); return g; };
  /* clay charcoal stove (ang-lo) with coals and a flame; userData.flame (scale it) */
  KC.brazier = (T) => { const g = new T.Group(); cyl(T, 0.5, 0.36, 0.7, '#d98c52', 0, 0.35, 0, g, 28); cyl(T, 0.56, 0.5, 0.14, '#c97a44', 0, 0.74, 0, g, 28);
    for (let i = 0; i < 7; i++) { const a = i * 2.4; sph(T, 0.12, KC.mat(T, i % 2 ? '#ff7a3d' : '#3d3333', { emissive: i % 2 ? '#ff5a1f' : '#000000', emissiveIntensity: 0.6 }), Math.cos(a) * 0.22 * (i % 3) / 2, 0.8, Math.sin(a) * 0.22 * (i % 3) / 2, g); }
    const f = new T.Group(); f.position.y = 0.85; g.add(f); const fo = mesh(T, new T.ConeGeometry(0.28, 0.7, 18), new T.MeshBasicMaterial({ color: '#ffb347' }), 0, 0.35, 0, f); fo.userData.noCast = true; const fi = mesh(T, new T.ConeGeometry(0.15, 0.42, 14), new T.MeshBasicMaterial({ color: '#fff0a0' }), 0, 0.22, 0.05, f); fi.userData.noCast = true;
    g.userData.flame = f; return g; };
  /* clay city tower, footprint w x d, height h, sits on y=0; windows painted */
  KC.tower = (T, w, h, d, c) => { const g = new T.Group(), wt = KC.tex(T, 64, 128, (x, W, H) => { x.fillStyle = c || '#e8e2f5'; x.fillRect(0, 0, W, H); x.fillStyle = '#a9d6ff'; for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) x.fillRect(10 + i * 28, 10 + j * 30, 16, 18); });
    wt.wrapS = wt.wrapT = T.RepeatWrapping; wt.repeat.set(Math.max(1, Math.round(w)), Math.max(1, Math.round(h / 2)));
    KC.box(T, w, h, d, KC.mat(T, '#ffffff', { map: wt }), 0.12, g, 0, h / 2, 0); KC.box(T, w * 0.5, 0.3, d * 0.5, '#cfd6df', 0.08, g, 0, h + 0.15, 0); return g; };
  /* folded blanket slab (w x thick x d) with a stitched patch texture */
  KC.blanket = (T, c, w, th, d) => { const tx = KC.tex(T, 128, 128, (x) => { x.fillStyle = c; x.fillRect(0, 0, 128, 128); x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 3; x.setLineDash([6, 5]); x.strokeRect(10, 10, 108, 108); });
    return KC.box(T, w || 2.4, th || 0.3, d || 1.6, KC.mat(T, '#ffffff', { map: tx }), Math.min(0.14, (th || 0.3) * 0.45)); };
  /* ---------- v1.3 cont. (Dec 2026, "หน้าหนาวหายไปไหน" islands): island, water, stiltHouse, boat, rice, campfire, busStop, stall, acUnit, moon, tank ---------- */
  /* floating diorama island: wooden base + top slab (w x d), top surface at y=0. o: { top: colour, base, h } -> group, userData.top (material) */
  KC.island = (T, w, d, o) => { o = o || {}; const g = new T.Group(), tm = KC.mat(T, o.top || KC.pal.grass);
    KC.box(T, w + 0.4, o.h || 0.9, d + 0.4, o.base || '#d89a64', 0.3, g, 0, -(o.h || 0.9) / 2 - 0.25, 0); KC.box(T, w, 0.3, d, tm, 0.12, g, 0, -0.15, 0); g.userData.top = tm; return g; };
  /* shallow water slab with soft ripple lines, top at y = 0.02 */
  KC.water = (T, w, d, c) => { const tx = KC.tex(T, 256, 128, (x, W, H) => { x.fillStyle = c || '#7cc4f2'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 4; for (let i = 0; i < 7; i++) { const y = 12 + i * 17, x0 = (i * 53) % 200; x.beginPath(); x.moveTo(x0, y); x.quadraticCurveTo(x0 + 20, y - 6, x0 + 40, y); x.stroke(); } }, [Math.max(1, w / 4), Math.max(1, d / 4)]);
    const m = KC.box(T, w, 0.3, d, KC.mat(T, '#ffffff', { map: tx, roughness: 0.35 }), 0.1); m.position.y = -0.13; m.userData.tex = tx; return m; };
  /* Thai wooden house on stilts, faces +z, floor at y ~1.7; o: { wall, roof, post } */
  KC.stiltHouse = (T, o) => { o = o || {}; const g = new T.Group(), post = o.post || '#9a6440';
    for (const x of [-1.4, 0, 1.4]) for (const z of [-1.1, 1.1]) cyl(T, 0.11, 0.13, 1.7, post, x, 0.85, z, g, 10);
    KC.box(T, 3.6, 0.18, 3.0, o.floor || '#b97a4c', 0.06, g, 0, 1.75, 0.2); KC.box(T, 3.2, 1.6, 2.4, o.wall || '#d7a06e', 0.1, g, 0, 2.6, -0.1);
    const tr = new T.Shape(); tr.moveTo(-2.1, 0); tr.lineTo(2.1, 0); tr.lineTo(0, 1.5); tr.lineTo(-2.1, 0);
    const r = new T.Mesh(new T.ExtrudeGeometry(tr, EXT(2.8)), KC.mat(T, o.roof || '#c0573e')); r.position.set(0, 3.35, -1.5); g.add(r);
    KC.box(T, 0.7, 1.1, 0.08, '#7a4a32', 0.05, g, 0.6, 2.45, 1.12); KC.box(T, 0.6, 0.5, 0.08, '#fff3e0', 0.05, g, -0.8, 2.75, 1.12);
    for (let i = 0; i < 4; i++) KC.box(T, 0.7, 0.08, 0.16, post, 0.03, g, 1.6, 0.35 + i * 0.38, 1.7 - i * 0.12); KC.box(T, 0.06, 1.7, 0.06, post, 0.02, g, 1.27, 0.85, 1.4); KC.box(T, 0.06, 1.7, 0.06, post, 0.02, g, 1.93, 0.85, 1.4);
    return g; };
  /* small rowboat (long axis x); userData.seatY */
  KC.boat = (T, c) => { const g = new T.Group(), m = KC.mat(T, c || '#b97a4c'); const h = KC.box(T, 2.6, 0.45, 0.9, m, 0.2, g, 0, 0.2, 0); h.scale.set(1, 1, 1);
    for (const s of [-1, 1]) { const tip = mesh(T, new T.ConeGeometry(0.45, 0.8, 4), m, s * 1.55, 0.25, 0, g); tip.rotation.set(0, PI / 4, -s * PI / 2); tip.scale.set(1, 1, 0.75); }
    KC.box(T, 2.3, 0.1, 0.7, '#7a4a32', 0.04, g, 0, 0.36, 0); g.userData.seatY = 0.4; return g; };
  /* rice field patch w x d: soil slab + rows of tufts; userData.mat (tuft material, tint it) */
  KC.rice = (T, w, d, c) => { const g = new T.Group(), tm = KC.mat(T, c || '#d9c26a'); KC.box(T, w, 0.12, d, '#a8774e', 0.05, g, 0, 0.06, 0);
    const geo = new T.ConeGeometry(0.05, 0.55, 5); for (let x = -w / 2 + 0.35; x < w / 2 - 0.2; x += 0.55) for (let z = -d / 2 + 0.3; z < d / 2 - 0.2; z += 0.5) for (let b = 0; b < 3; b++) { const t = new T.Mesh(geo, tm); t.position.set(x + (b - 1) * 0.06, 0.38, z + (rnd() - 0.5) * 0.06); t.rotation.z = (b - 1) * 0.35 + (rnd() - 0.5) * 0.1; t.rotation.x = (rnd() - 0.5) * 0.2; g.add(t); }
    g.userData.mat = tm; return g; };
  /* campfire: crossed logs + stones + flame group (userData.flame) */
  KC.campfire = (T) => { const g = new T.Group(); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; sph(T, 0.16, '#a7a3a0', Math.cos(a) * 0.55, 0.1, Math.sin(a) * 0.55, g).scale.y = 0.7; }
    for (let i = 0; i < 3; i++) { const l = cyl(T, 0.09, 0.09, 0.9, '#8a5a3a', 0, 0.16, 0, g, 10); l.rotation.set(PI / 2 - 0.25, i / 3 * PI, 0); }
    const f = new T.Group(); f.position.y = 0.2; g.add(f); const fo = mesh(T, new T.ConeGeometry(0.34, 0.9, 18), new T.MeshBasicMaterial({ color: '#ff9a3c' }), 0, 0.45, 0, f); fo.userData.noCast = true; const fi = mesh(T, new T.ConeGeometry(0.18, 0.55, 14), new T.MeshBasicMaterial({ color: '#ffe066' }), 0, 0.3, 0.06, f); fi.userData.noCast = true;
    g.userData.flame = f; return g; };
  /* bus stop shelter (faces +z), bench, roof, sign post */
  KC.busStop = (T) => { const g = new T.Group(); KC.box(T, 3.2, 0.12, 1.3, '#7aa7e8', 0.05, g, 0, 2.6, 0); for (const x of [-1.45, 1.45]) KC.box(T, 0.12, 2.6, 0.12, '#cfd6df', 0.04, g, x, 1.3, -0.5);
    KC.box(T, 3.0, 1.4, 0.06, KC.mat(T, '#e8f4ff', { transparent: true, opacity: 0.55 }), 0.03, g, 0, 1.6, -0.55); KC.box(T, 2.4, 0.12, 0.5, KC.pal.woodL, 0.04, g, 0, 0.75, -0.25);
    for (const x of [-1, 1]) KC.box(T, 0.1, 0.7, 0.1, '#cfd6df', 0.03, g, x, 0.37, -0.25);
    cyl(T, 0.05, 0.05, 2.4, '#cfd6df', 2.0, 1.2, 0.3, g, 8); cyl(T, 0.32, 0.32, 0.06, '#e8463c', 2.0, 2.5, 0.3, g, 24).rotation.x = PI / 2; return g; };
  /* market stall (faces +z): table, striped awning, posts; userData.top = table top y */
  KC.stall = (T, c) => { const g = new T.Group(), aw = KC.tex(T, 128, 32, (x) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#fff6e8' : (c || '#ff8a65'); x.fillRect(i * 16, 0, 16, 32); } });
    KC.box(T, 2.4, 0.16, 1.2, KC.pal.woodL, 0.06, g, 0, 1.0, 0); KC.box(T, 2.2, 0.9, 1.0, KC.pal.wood, 0.08, g, 0, 0.47, 0);
    for (const x of [-1.15, 1.15]) for (const z of [-0.55, 0.55]) cyl(T, 0.05, 0.05, 2.1, '#cfd6df', x, 1.05, z, g, 8);
    const a = KC.box(T, 2.8, 0.12, 1.7, KC.mat(T, '#ffffff', { map: aw }), 0.05, g, 0, 2.15, 0.15); a.rotation.x = 0.18; g.userData.top = 1.08; return g; };
  /* outdoor air-conditioner unit (fan grill faces +z); userData.fan (rotate .z) */
  KC.acUnit = (T) => { const g = new T.Group(); KC.box(T, 0.9, 0.6, 0.35, '#f2f2ee', 0.08, g, 0, 0.3, 0); mesh(T, new T.TorusGeometry(0.2, 0.025, 8, 24), KC.mat(T, '#9aa3ad'), -0.15, 0.3, 0.18, g);
    const f = new T.Group(); f.position.set(-0.15, 0.3, 0.17); g.add(f); for (let i = 0; i < 3; i++) { const b = KC.box(T, 0.06, 0.18, 0.02, '#9aa3ad', 0.01, f, 0, 0.09, 0); const p = new T.Group(); p.rotation.z = i / 3 * TAU; p.add(b); f.add(p); } g.userData.fan = f; return g; };
  /* clay moon (sphere) with a soft halo sprite; userData.mat to tint */
  KC.moon = (T, r, c) => { r = r || 0.8; const g = new T.Group(), m = new T.MeshStandardMaterial({ color: c || '#fff1b8', emissive: c || '#fff1b8', emissiveIntensity: 0.55, roughness: 0.9 }); mesh(T, new T.SphereGeometry(r, 24, 18), m, 0, 0, 0, g);
    const h = new T.Sprite(new T.SpriteMaterial({ map: dotTex(T), transparent: true, opacity: 0.45, depthWrite: false, color: c || '#fff1b8' })); h.scale.setScalar(r * 4); g.add(h); g.userData.mat = m; g.userData.halo = h; return g; };
  /* rooftop water tank on legs */
  KC.tank = (T) => { const g = new T.Group(); for (const [x, z] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]]) KC.box(T, 0.1, 1.0, 0.1, '#9aa3ad', 0.03, g, x, 0.5, z);
    cyl(T, 0.7, 0.7, 1.3, '#7aa7e8', 0, 1.65, 0, g, 24); cyl(T, 0.72, 0.72, 0.12, '#5f8fd0', 0, 2.36, 0, g, 24); return g; };

  /* ---------- v1.4 (Dec 2026): monks, Buddha, temple yard and story props ----------
     KC.monk(T, {skin, robe, robe2, old, scale}) bald monk in a robe (right shoulder bare, sash over the left), button eyes.
     KC.buddha(T, o) gold skin + robe + halo, BALD (never hair/ushnisha). userData.halo. KC.lotus(T) pedestal (top y 0.42).
     KC.sala(T) open pavilion (floor top y 0.34), KC.bodhi(T, s), KC.phone, KC.tray, KC.chest (userData.lid), KC.basket(T, c), KC.rock(T, s), KC.leaf(T, c), KC.mapScroll(T). */
  const bodyOf = (ch) => ch.children.find((m) => m.isMesh && m.geometry.parameters && m.geometry.parameters.radius === 0.46);
  KC.monk = (T, o) => {
    o = Object.assign({ skin: '#efc09a', robe: '#e8913a', robe2: '#cf7429', scale: 1.3 }, o || {});
    const ch = CK.chibi(T, Object.assign({ bald: true, ears: true, hair: o.skin, brow: o.brow || (o.old ? '#cfc9c2' : '#d9a27e'), top: o.robe, bottom: o.robe, sleeve: o.robe, longSleeve: true, shoes: o.skin, skin: o.skin, eye: 'button', mouth: 'smile', eyeScale: o.old ? 0.9 : 1.0, scale: o.scale }, o.extra || {}));
    const ud = ch.userData, sk = KC.mat(T, o.skin), rm = KC.mat(T, o.robe), r2 = KC.mat(T, o.robe2);
    ud['arm-1'].children[0].material = sk; ud['arm-1'].children[1].material = sk; // bare right shoulder (character's right = screen left)
    // one plain ear per side: drop the bald style's side tufts and back band (they read as a second ear in skin colour)
    const drop = []; ud.headSpace.traverse((m) => { const r = m.isMesh && m.geometry.parameters && m.geometry.parameters.radius; if (r === 0.2 || r === 0.752) drop.push(m); }); drop.forEach((m) => m.parent.remove(m));
    const adult = o.scale >= 1.2, legH = adult ? 0.36 : 0.12, hS = legH + 0.06;
    mesh(T, new T.CylinderGeometry(0.4, 0.5, hS, 26), rm, 0, 0.1 + hS / 2, 0, ch);
    ch.children.slice(1, 5).forEach((m, i) => { if (i % 2) { m.position.z = 0.4; m.position.y = 0.09; } }); // bare feet visible in front of the robe hem (not cut off)
    const body = bodyOf(ch);
    if (body) { const s = new T.Mesh(new T.TorusGeometry(0.47, 0.075, 10, 44), r2); s.quaternion.setFromEuler(new T.Euler(0, PI / 2, -0.62, 'ZYX')); body.add(s);
      const f = new T.Mesh(new T.SphereGeometry(0.47, 24, 12, PI / 2 + 0.15, 1.5, 0.35, 1.45), rm); body.add(f); }
    if (o.old) ud.old = true;
    return ch;
  };
  KC.buddha = (T, o) => {
    o = Object.assign({ skin: '#f2c45a', robe: '#e98a2e', robe2: '#d0701f', scale: 1.42 }, o || {});
    const ch = KC.monk(T, o), hm = KC.mat(T, '#ffd56b', { emissive: '#ffcf5a', emissiveIntensity: 0.55, roughness: 0.4 });
    const halo = new T.Group(); halo.position.set(0, 0.05, -0.42); ch.userData.head.add(halo);
    const ring = new T.Mesh(new T.TorusGeometry(1.0, 0.055, 12, 64), hm); ring.userData.noCast = true; halo.add(ring);
    const disc = new T.Mesh(new T.CircleGeometry(0.98, 48), new T.MeshBasicMaterial({ color: '#fff0b8', transparent: true, opacity: 0.5, depthWrite: false })); disc.position.z = -0.02; disc.userData.noCast = true; halo.add(disc);
    ch.userData.halo = halo; return ch;
  };
  KC.lotus = (T, s) => { s = s || 1; const g = new T.Group(); cyl(T, 0.95 * s, 1.05 * s, 0.22 * s, '#8fd0a0', 0, 0.11 * s, 0, g, 30);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, p = sph(T, 0.32 * s, i % 2 ? '#ffb3c6' : '#ffc9d6', Math.cos(a) * 0.82 * s, 0.3 * s, Math.sin(a) * 0.82 * s, g); p.scale.set(0.6, 0.5, 1.0); p.rotation.y = -a; }
    cyl(T, 0.85 * s, 0.8 * s, 0.1 * s, '#ffe08a', 0, 0.37 * s, 0, g, 30); return g; };
  KC.sala = (T, o) => { o = Object.assign({ w: 4.4, d: 3.4, h: 2.6, roof: '#e0703c', trim: '#ffd166' }, o || {}); const g = new T.Group(), P = KC.pal;
    KC.box(T, o.w + 0.4, 0.34, o.d + 0.4, P.cream, 0.1, g, 0, 0.17, 0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) KC.box(T, 0.26, o.h, 0.26, '#fff6e8', 0.08, g, sx * (o.w / 2 - 0.15), 0.34 + o.h / 2, sz * (o.d / 2 - 0.15));
    KC.box(T, o.w + 0.3, 0.2, o.d + 0.3, o.trim, 0.08, g, 0, 0.34 + o.h + 0.1, 0);
    const sh = new T.Shape(); sh.moveTo(-(o.w / 2 + 0.7), 0); sh.lineTo(o.w / 2 + 0.7, 0); sh.lineTo(0.15, 1.7); sh.lineTo(-0.15, 1.7); sh.lineTo(-(o.w / 2 + 0.7), 0);
    const r = new T.Mesh(new T.ExtrudeGeometry(sh, EXT(o.d + 0.6)), KC.mat(T, o.roof)); r.position.set(0, 0.34 + o.h + 0.2, -(o.d + 0.6) / 2); g.add(r);
    for (const sx of [-1, 1]) { const c = cyl(T, 0.05, 0.12, 0.7, o.trim, sx * (o.w / 2 + 0.75), 0.34 + o.h + 0.55, (o.d + 0.6) / 2 + 0.1, g, 10); c.rotation.z = sx * 0.5; }
    g.userData.floor = 0.34; return g; };
  KC.bodhi = (T, s) => { s = s || 1; const g = new T.Group(); const tr = cyl(T, 0.32 * s, 0.5 * s, 2.6 * s, '#9a6440', 0, 1.3 * s, 0, g, 16);
    [[0, 3.3, 0, 1.5], [-1.2, 2.9, 0.2, 1.1], [1.2, 3.0, -0.1, 1.15], [0.3, 3.9, -0.5, 1.1], [-0.5, 3.6, 0.8, 0.95], [0.8, 3.4, 0.9, 0.9]].forEach(([x, y, z, r], i) => sph(T, r * s, i % 2 ? '#7cc95c' : '#8fd36a', x * s, y * s, z * s, g));
    return g; };
  KC.phone = (T, c) => { const g = new T.Group(); KC.box(T, 0.38, 0.7, 0.07, c || '#ff9fb2', 0.05, g, 0, 0, 0); const sc = mesh(T, new T.PlaneGeometry(0.3, 0.58), new T.MeshBasicMaterial({ color: '#cfe8ff' }), 0, 0, 0.037, g); g.userData.screen = sc; return g; };
  KC.tray = (T) => { const g = new T.Group(); cyl(T, 0.75, 0.68, 0.08, '#c98a5a', 0, 0.04, 0, g, 32); cyl(T, 0.74, 0.74, 0.04, '#e0a46c', 0, 0.09, 0, g, 32);
    [[-0.32, 0.05, '#ffffff', '#ffe9b8'], [0.3, -0.1, '#9fd3ff', '#ff9f6b'], [0.0, 0.38, '#ffffff', '#c9e88a']].forEach(([x, z, b, f]) => { cyl(T, 0.2, 0.14, 0.15, b, x, 0.18, z, g, 22); const fd = sph(T, 0.17, f, x, 0.25, z, g); fd.scale.y = 0.5; });
    [[0.25, 0.3, '#ff8a65'], [0.4, 0.22, '#ffd166'], [-0.2, -0.35, '#ff6f6f']].forEach(([x, z, c]) => sph(T, 0.1, c, x, 0.2, z, g)); return g; };
  KC.chest = (T) => { const g = new T.Group(); KC.box(T, 1.3, 0.7, 0.85, '#b9773f', 0.1, g, 0, 0.35, 0);
    [-0.45, 0.45].forEach((x) => KC.box(T, 0.12, 0.72, 0.88, '#ffd166', 0.04, g, x, 0.36, 0));
    const lid = new T.Group(); lid.position.set(0, 0.7, -0.42); g.add(lid); const lm = mesh(T, new T.CylinderGeometry(0.42, 0.42, 1.3, 24, 1, false, 0, PI), KC.mat(T, '#c9854a'), 0, 0, 0.42, lid); lm.rotation.z = PI / 2;
    [-0.45, 0.45].forEach((x) => { const b = mesh(T, new T.CylinderGeometry(0.44, 0.44, 0.12, 24, 1, false, 0, PI), KC.mat(T, '#ffd166'), x, 0, 0.42, lid); b.rotation.z = PI / 2; });
    const glow = mesh(T, new T.BoxGeometry(1.1, 0.12, 0.7), new T.MeshBasicMaterial({ color: '#fff1a8' }), 0, 0.66, 0, g); glow.userData.noCast = true;
    g.userData.lid = lid; return g; };
  KC.basket = (T, c) => { const g = new T.Group(); const m = KC.mat(T, c || '#e0b07a'); mesh(T, new T.CylinderGeometry(0.62, 0.46, 0.7, 28, 1, true), Object.assign(m, { side: T.DoubleSide }), 0, 0.35, 0, g);
    cyl(T, 0.46, 0.46, 0.06, c || '#e0b07a', 0, 0.03, 0, g, 28); const rim = mesh(T, new T.TorusGeometry(0.62, 0.06, 10, 36), KC.mat(T, '#ffffff'), 0, 0.7, 0, g); rim.rotation.x = PI / 2; return g; };
  KC.rock = (T, s) => { s = s || 1; const geo = new T.SphereGeometry(1, 40, 28), p = geo.attributes.position, v = new T.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.08 * Math.sin(v.x * 5.1 + v.y * 3.3) + 0.06 * Math.sin(v.z * 6.7 - v.y * 2.1); v.multiplyScalar(k); p.setXYZ(i, v.x, v.y * 0.78, v.z); }
    geo.computeVertexNormals(); const m = mesh(T, geo, KC.mat(T, '#b9b2ab', { roughness: 0.95 })); m.scale.setScalar(s); m.position.y = 0.7 * s; const g = new T.Group(); g.add(m); return g; };
  KC.leaf = (T, c) => { const sh = new T.Shape(); sh.moveTo(0, -0.5); sh.quadraticCurveTo(0.42, -0.1, 0, 0.5); sh.quadraticCurveTo(-0.42, -0.1, 0, -0.5);
    const m = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 16 }), KC.mat(T, c || '#8fd36a')); const g = new T.Group(); g.add(m);
    const st = mesh(T, new T.CylinderGeometry(0.015, 0.02, 0.3, 6), KC.mat(T, '#6aa84f'), 0, -0.6, 0.02, g); return g; };
  KC.mapScroll = (T) => { const tx = KC.tex(T, 512, 384, (x, w, h) => { x.fillStyle = '#f6e2b8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#d4b07a'; x.lineWidth = 10; x.strokeRect(10, 10, w - 20, h - 20);
      x.setLineDash([18, 14]); x.lineWidth = 8; x.strokeStyle = '#b5603a'; x.beginPath(); x.moveTo(60, 320); x.bezierCurveTo(160, 200, 260, 330, 330, 210); x.bezierCurveTo(380, 130, 420, 160, 430, 110); x.stroke(); x.setLineDash([]);
      x.strokeStyle = '#e8463c'; x.lineWidth = 16; x.beginPath(); x.moveTo(405, 80); x.lineTo(455, 135); x.moveTo(455, 80); x.lineTo(405, 135); x.stroke();
      x.fillStyle = '#7cc95c'; [[110, 110], [200, 90], [300, 300]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 26, 0, TAU); x.fill(); }); });
    const g = new T.Group(); mesh(T, new T.PlaneGeometry(1.6, 1.2), new T.MeshStandardMaterial({ map: tx, roughness: 0.9, side: T.DoubleSide }), 0, 0, 0, g);
    [-0.82, 0.82].forEach((x) => cyl(T, 0.07, 0.07, 1.3, '#c98a5a', x, 0, 0.02, g, 12)); return g; };
  /* ---------- v1.5 (Dec 2026, "อริยสัจ 4"): skyIsle, deer, leafBunch, seated, thumbs, wheel, heart, console, beads, piggy, gift, dentChair, stone, crown ----------
     KC.skyIsle(T, w, d, o): floating grass slab (top y=0) + oval soil rock under it; o: { grass, soil, depth }.
     KC.seated(T, ch, {robe, cushion}): cross-legged on a cushion (legs hidden). KC.thumbs(T, ch, skin): thumbs + fingers on the sphere hands.
     KC.deer(T): lying deer (faces +z). KC.leafBunch(T, n): fan of KC.leaf on a twig (origin = grip), userData.leaves.
     KC.wheel(T, n, c): dhamma wheel in the XY plane (faces +z), userData.spokes (own materials: .emissiveIntensity to light up).
     KC.heart(T, c): clay heart ~1 tall (faces +z). KC.console(T, c): handheld game console (faces +z), userData.draw(fn) screen 256x160, userData.scratch.
     KC.beads(T, scene, n, c, r): rope of clay beads; .set(a, b, sag), .show(v), .snap(u) cut in the middle and drop (u 0..1).
     KC.piggy(T, c): piggy bank. KC.gift(T, c, rib): gift box, userData.lid. KC.dentChair(T): dentist chair + lamp (seat top ~1.05).
     KC.stone(T, c): flat stepping stone (top y 0.16). KC.crown(T, c): small gold crown. */
  KC.skyIsle = (T, w, d, o) => { o = o || {}; const g = new T.Group();
    KC.box(T, w, 0.5, d, o.grass || KC.pal.grass, 0.22, g, 0, -0.25, 0);
    const rk = cyl(T, 0.5, 0.2, o.depth || 3.2, o.soil || '#c98654', 0, -0.5 - (o.depth || 3.2) / 2, 0, g, 9); rk.scale.set(w * 0.95, 1, d * 0.95);
    const rk2 = cyl(T, 0.42, 0.06, 1.4, o.soil2 || '#b97a4c', 0, -(o.depth || 3.2) - 1.15, 0, g, 9); rk2.scale.set(w * 0.95, 1, d * 0.95); rk2.rotation.y = 0.3; return g; };
  KC.deer = (T) => { const g = new T.Group(), fur = KC.mat(T, '#d9a066'), lt = KC.mat(T, '#fff1e0'), eye = KC.mat(T, '#2b2024', { roughness: 0.3 });
    const b = sph(T, 0.45, fur, 0, 0.36, -0.1, g); b.scale.set(0.85, 0.62, 1.35); for (let i = 0; i < 5; i++) sph(T, 0.06, lt, (i % 2 ? 0.2 : -0.18), 0.6, -0.35 + i * 0.14, g);
    for (const s of [-1, 1]) { const l = sph(T, 0.14, fur, s * 0.3, 0.14, 0.35, g); l.scale.set(0.7, 0.45, 1.4); }
    const nk = cyl(T, 0.14, 0.18, 0.55, fur, 0, 0.75, 0.4, g, 14); nk.rotation.x = 0.4; sph(T, 0.3, fur, 0, 1.08, 0.55, g); const mz = sph(T, 0.16, lt, 0, 1.0, 0.78, g); mz.scale.set(1, 0.8, 0.9); sph(T, 0.05, eye, 0, 1.04, 0.92, g);
    for (const s of [-1, 1]) { sph(T, 0.05, eye, s * 0.13, 1.16, 0.78, g); const e = sph(T, 0.14, fur, s * 0.3, 1.26, 0.45, g); e.scale.set(0.45, 1.1, 0.7); e.rotation.z = s * 0.6; }
    sph(T, 0.1, lt, 0, 0.5, -0.68, g); g.userData.headY = 1.1; return g; };
  KC.leafBunch = (T, n) => { const g = new T.Group(), L = []; n = n || 5; for (let i = 0; i < n; i++) { const p = new T.Group(), l = KC.leaf(T, ['#7cc95c', '#8fd36a', '#6cbb52'][i % 3]); l.position.y = 0.75; p.add(l); p.rotation.set(0.15 * (i % 2), 0, (i - (n - 1) / 2) * 0.32); g.add(p); L.push(l); } cyl(T, 0.025, 0.025, 0.3, '#8d5531', 0, -0.05, 0, g, 6); g.userData.leaves = L; return g; };
  /* seat any chibi/monk cross-legged: legs hidden, robe lap + cushion (figure stays at y=0); thumbs: KC.thumbs(T, ch, skin) so hands read as hands */
  KC.seated = (T, ch, o) => { /* v1.9: real crossed legs (thighs, shins, knees, bare feet) + hands resting. o: { robe, cushion, foot (skin), hands: 'lap' | 'knee' } */
    o = o || {}; const ud = ch.userData, adult = ch.scale.x >= 1.2, col = o.robe || '#e8913a', rm = KC.mat(T, col), V3 = T.Vector3;
    ch.children.filter((m, i) => i >= 1 && i <= 4).forEach((m) => (m.visible = false));
    cyl(T, 1.02, 1.08, 0.2, o.cushion || '#f3d27a', 0, 0.1, 0.16, ch, 40);
    const skin = o.foot || (ud.hand1 ? ud.hand1.material : '#f6cfb0'), lg = new T.Group(); ch.add(lg); ud.lap = lg;
    const tube = (a, b, r1, r2) => { const d = new V3().subVectors(b, a), m = cyl(T, r2, r1, d.length(), rm, 0, 0, 0, lg, 18); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new V3(0, 1, 0), d.normalize()); sph(T, r2, rm, b.x, b.y, b.z, lg); return m; };
    const dr = sph(T, 0.56, rm, 0, 0.3, 0.22, lg); dr.scale.set(1.15, 0.42, 0.95);
    for (const s of [-1, 1]) { const up = s > 0 ? 0.1 : 0, hip = new V3(s * 0.2, 0.36, 0.06), kn = new V3(s * 0.76, 0.36, 0.42), an = new V3(-s * 0.2, 0.33 + up, 0.8 - up * 0.9);
      tube(hip, kn, 0.2, 0.185); tube(kn, an, 0.18, 0.13);
      const ft = sph(T, 0.135, skin, -s * 0.4, 0.32 + up, 0.76 - up * 0.9, lg); ft.scale.set(1.6, 0.8, 0.95); ft.rotation.y = s * 0.35; for (let q = 0; q < 4; q++) sph(T, 0.042, skin, -s * 0.6, 0.35 + up, 0.6 + q * 0.065 - up * 0.9, lg); }
    /* hands: lap = one on the other in front of the belly; knee = on the knees */
    const rest = () => { for (const s of [-1, 1]) { const a = ud['arm' + s], h = ud['hand' + s]; if (!a || !h) continue; const L = -h.position.y, t = o.hands === 'knee' ? [s * 0.66, 0.6, 0.5] : [s * 0.1, (adult ? 0.64 : 0.6) + (s > 0 ? 0.05 : 0), adult ? 0.68 : 0.64];
      const dx = t[0] - a.position.x, dy = t[1] - a.position.y, dz = t[2] - a.position.z, d = Math.hypot(dx, dy, dz), q = d / L; a.rotation.set(Math.atan2(-dz, -dy), 0, Math.asin(dx / d)); a.scale.y = q; h.scale.y = 1.08 / q; } };
    if (ud.tick) { const t0 = ud.tick; ud.tick = (t, p) => { t0(t, p); if (!(p && p.wave)) rest(); }; } rest(); return ch; };
  KC.thumbs = (T, ch, skin) => { for (const s of [-1, 1]) { const h = ch.userData['hand' + s]; if (!h) continue; const th = sph(T, 0.045, skin, -s * 0.085, 0.03, 0.06, h); th.scale.set(0.9, 1.3, 0.9); for (let k = 0; k < 3; k++) sph(T, 0.035, skin, -s * 0.02 + s * 0.035 * (k - 1), -0.11, 0.03, h); } return ch; };
  KC.wheel = (T, n, c) => { n = n || 12; const g = new T.Group(), gm = KC.mat(T, c || '#ffc94a', { roughness: 0.5, emissive: '#5a3a00', emissiveIntensity: 0.15 });
    mesh(T, new T.TorusGeometry(1, 0.09, 12, 64), gm, 0, 0, 0, g); mesh(T, new T.TorusGeometry(0.24, 0.07, 10, 32), gm, 0, 0, 0, g); sph(T, 0.13, gm, 0, 0, 0, g);
    const sp = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, m = KC.mat(T, c || '#ffc94a', { roughness: 0.5, emissive: '#ffb000', emissiveIntensity: 0 }), s = cyl(T, 0.035, 0.035, 0.74, m, Math.sin(a) * 0.61, Math.cos(a) * 0.61, 0, g, 8); s.rotation.z = -a; sph(T, 0.06, gm, Math.sin(a) * 1.0, Math.cos(a) * 1.0, 0.06, g); sp.push(s); }
    g.userData.spokes = sp; return g; };
  KC.heart = (T, c) => { const s = new T.Shape(); s.moveTo(0, -0.5); s.bezierCurveTo(-0.15, -0.32, -0.55, -0.12, -0.55, 0.16); s.bezierCurveTo(-0.55, 0.42, -0.3, 0.52, -0.15, 0.48); s.bezierCurveTo(-0.05, 0.45, 0, 0.36, 0, 0.3); s.bezierCurveTo(0, 0.36, 0.05, 0.45, 0.15, 0.48); s.bezierCurveTo(0.3, 0.52, 0.55, 0.42, 0.55, 0.16); s.bezierCurveTo(0.55, -0.12, 0.15, -0.32, 0, -0.5);
    const geo = new T.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.14, bevelSegments: 6, curveSegments: 24 }); geo.translate(0, 0, -0.1); return new T.Mesh(geo, KC.mat(T, c || '#ff6f91')); };
  KC.console = (T, c) => { const g = new T.Group(), bm = KC.mat(T, c || '#7aa7e8'); KC.box(T, 1.3, 0.66, 0.14, bm, 0.1, g, 0, 0, 0);
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 160; const tx = new T.CanvasTexture(cv), scr = mesh(T, new T.PlaneGeometry(0.62, 0.42), new T.MeshBasicMaterial({ map: tx }), 0, 0.02, 0.075, g); scr.userData.noCast = true;
    KC.box(T, 0.18, 0.05, 0.04, '#5a6a88', 0.02, g, -0.45, 0, 0.08); KC.box(T, 0.05, 0.18, 0.04, '#5a6a88', 0.02, g, -0.45, 0, 0.08); sph(T, 0.04, '#ff5d73', 0.42, 0.05, 0.08, g); sph(T, 0.04, '#ffd166', 0.5, -0.03, 0.08, g);
    const sc = new T.Group(); sc.position.set(0, 0.02, 0.08); g.add(sc); const wm = new T.MeshBasicMaterial({ color: '#ffffff' }); [[-0.16, 0.08, 0.2, 0.7], [-0.02, -0.02, 0.18, -0.4], [0.1, -0.1, 0.16, 0.5], [0.0, 0.1, 0.12, -1.2]].forEach(([x, y, l, a]) => { const k = mesh(T, new T.BoxGeometry(l, 0.012, 0.004), wm, x, y, 0, sc); k.rotation.z = a; }); sc.visible = false;
    g.userData.draw = (fn) => { fn(cv.getContext('2d'), 256, 160); tx.needsUpdate = true; }; g.userData.scratch = sc;
    g.userData.draw((x, w, h) => { x.fillStyle = '#a8e0ff'; x.fillRect(0, 0, w, h); x.fillStyle = '#7cc95c'; x.fillRect(0, h * 0.72, w, h); x.fillStyle = '#ff8a65'; x.beginPath(); x.arc(w * 0.4, h * 0.6, 16, 0, TAU); x.fill(); x.fillStyle = '#ffd166'; x.beginPath(); x.arc(w * 0.75, h * 0.3, 12, 0, TAU); x.fill(); }); return g; };
  KC.beads = (T, scene, n, c, r) => { n = n || 18; const m = KC.mat(T, c || '#e8463c'), L = [], v = new T.Vector3(); for (let i = 0; i < n; i++) { const b = mesh(T, new T.SphereGeometry(r || 0.07, 10, 8), m, 0, 0, 0, scene); b.visible = false; b.userData.noCast = true; L.push(b); }
    const o = { list: L, cut: 0, set(a, b, sag) { for (let i = 0; i < n; i++) { const u = i / (n - 1), y = (1 - u) * a.y + u * b.y - (sag || 0) * 4 * u * (1 - u); let dy = 0; if (o.cut > 0) { const k = Math.abs(u - 0.5) * 2; dy = -o.cut * o.cut * 3 * (1 - k * 0.6); } L[i].position.set((1 - u) * a.x + u * b.x, y + dy, (1 - u) * a.z + u * b.z); if (o.cut > 0 && Math.abs(u - 0.5) < 0.06) L[i].visible = false; } },
      show(vis) { L.forEach((b) => (b.visible = vis)); }, snap(u) { o.cut = u; } }; return o; };
  KC.piggy = (T, c) => { const g = new T.Group(), m = KC.mat(T, c || '#ff9fb2'), eye = KC.mat(T, '#2b2024', { roughness: 0.3 });
    const b = sph(T, 0.42, m, 0, 0.45, 0, g); b.scale.set(1.15, 0.95, 0.95); const sn = cyl(T, 0.14, 0.14, 0.12, m, 0.5, 0.45, 0, g, 18); sn.rotation.z = PI / 2;
    for (const s of [-1, 1]) { sph(T, 0.03, '#c9627a', 0.57, 0.47, s * 0.05, g); sph(T, 0.045, eye, 0.36, 0.6, s * 0.17, g); const e = mesh(T, new T.ConeGeometry(0.09, 0.16, 12), m, 0.22, 0.82, s * 0.18, g); e.rotation.x = s * 0.3; for (const x of [-0.25, 0.25]) cyl(T, 0.07, 0.08, 0.2, m, x, 0.1, s * 0.2, g, 10); }
    KC.box(T, 0.28, 0.04, 0.06, '#7a4a32', 0.015, g, -0.02, 0.88, 0); g.rotation.y = -PI / 2; const o = new T.Group(); o.add(g); return o; };
  KC.gift = (T, c, rib) => { const g = new T.Group(), m = KC.mat(T, c || '#7aa7e8'), rm = KC.mat(T, rib || '#ffd166'); KC.box(T, 1.0, 0.7, 1.0, m, 0.08, g, 0, 0.35, 0); KC.box(T, 0.16, 0.72, 1.02, rm, 0.04, g, 0, 0.35, 0); KC.box(T, 1.02, 0.72, 0.16, rm, 0.04, g, 0, 0.35, 0);
    const lid = new T.Group(); lid.position.y = 0.72; g.add(lid); KC.box(T, 1.12, 0.2, 1.12, m, 0.08, lid, 0, 0.08, 0); KC.box(T, 0.17, 0.22, 1.14, rm, 0.04, lid, 0, 0.08, 0); for (const s of [-1, 1]) { const bw = sph(T, 0.16, rm, s * 0.15, 0.3, 0, lid); bw.scale.set(1.2, 0.7, 0.6); } g.userData.lid = lid; return g; };
  KC.dentChair = (T) => { const g = new T.Group(), P = KC.pal; cyl(T, 0.6, 0.7, 0.2, '#cfd6df', 0, 0.1, 0, g, 28); cyl(T, 0.16, 0.2, 0.7, '#cfd6df', 0, 0.55, 0, g, 16);
    KC.box(T, 1.3, 0.28, 1.5, '#7fd1c7', 0.12, g, 0, 1.0, 0.1); const bk = KC.box(T, 1.3, 1.7, 0.3, '#7fd1c7', 0.14, g, 0, 1.75, -0.75); bk.rotation.x = -0.45; KC.box(T, 0.6, 0.3, 0.3, '#5fbfb2', 0.1, g, 0, 2.6, -1.2).rotation.x = -0.45;
    const ft = KC.box(T, 1.1, 0.24, 0.9, '#7fd1c7', 0.1, g, 0, 0.85, 1.15); ft.rotation.x = 0.35;
    cyl(T, 0.06, 0.06, 3.6, '#e8e2f5', 1.3, 1.8, -0.9, g, 10); const arm = cyl(T, 0.05, 0.05, 1.3, '#e8e2f5', 0.85, 3.55, -0.5, g, 10); arm.rotation.z = PI / 2 - 0.3; arm.rotation.y = 0.6;
    const lamp = cyl(T, 0.32, 0.22, 0.18, '#fff6e8', 0.35, 3.4, -0.1, g, 20); lamp.rotation.x = -0.7; const lg = mesh(T, new T.CircleGeometry(0.24, 20), new T.MeshBasicMaterial({ color: '#fff3b0' }), 0.35, 3.33, -0.03, g); lg.rotation.x = PI / 2 + 0.8; lg.userData.noCast = true;
    g.userData.seatY = 1.05; return g; };
  KC.stone = (T, c) => { const s = cyl(T, 0.6, 0.66, 0.16, c || '#e8e2d8', 0, 0.08, 0, null, 24); s.scale.z = 0.8; return s; };
  /* gold crown (~0.9 wide), for "wanting to be someone" */
  KC.crown = (T, c) => { const g = new T.Group(), m = KC.mat(T, c || '#ffc94a', { roughness: 0.45, emissive: '#5a3a00', emissiveIntensity: 0.15 }); cyl(T, 0.42, 0.38, 0.3, m, 0, 0.15, 0, g, 28);
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; mesh(T, new T.ConeGeometry(0.1, 0.3, 10), m, Math.cos(a) * 0.38, 0.42, Math.sin(a) * 0.38, g); sph(T, 0.055, KC.pal.candy[i % 6], Math.cos(a) * 0.4, 0.15, Math.sin(a) * 0.4, g); } return g; };

  /* generic pump spray bottle (hair tonic / serum), ~1.3 tall, nozzle points +x. No brand: real product = photo card. o: { body, band, label, cap } */
  KC.sprayBottle = (T, o) => { o = Object.assign({ body: '#ffffff', band: '#b9b3d9', label: '#3f6fd8', cap: '#ffffff' }, o || {}); const g = new T.Group();
    const tex = KC.tex(T, 256, 256, (x, W, H) => { x.fillStyle = o.body; x.fillRect(0, 0, W, H); x.fillStyle = o.band; x.fillRect(0, H * 0.5, W, H * 0.3); x.fillStyle = o.label; x.fillRect(0, H * 0.72, W, H * 0.1); x.fillStyle = o.label; x.fillRect(W * 0.05, H * 0.2, W * 0.4, H * 0.08); });
    const body = mesh(T, KC.rbox(T, 0.62, 0.8, 0.42, 0.16), KC.mat(T, '#ffffff', { map: tex, roughness: 0.55 }), 0, 0.4, 0, g);
    cyl(T, 0.13, 0.17, 0.16, o.cap, 0, 0.88, 0, g, 18); cyl(T, 0.09, 0.11, 0.24, o.cap, 0, 1.08, 0, g, 16);
    const noz = cyl(T, 0.045, 0.045, 0.42, o.cap, 0.2, 1.16, 0, g, 12); noz.rotation.z = PI / 2; sph(T, 0.06, o.cap, 0.42, 1.16, 0, g);
    g.userData.tip = new T.Vector3(0.46, 1.16, 0); return g; };
  /* small comb (~0.9 long along x) */
  KC.comb = (T, c) => { const g = new T.Group(), m = KC.mat(T, c || '#ff9fb2'); KC.box(T, 0.9, 0.16, 0.06, m, 0.04, g, 0, 0.1, 0); for (let i = 0; i < 11; i++) KC.box(T, 0.035, 0.2, 0.05, m, 0.015, g, -0.4 + i * 0.08, -0.06, 0); return g; };
  /* one loose hair strand (soft curl), length ~0.6 */
  KC.hairStrand = (T, c) => { const m = new T.Mesh(new T.TorusGeometry(0.3, 0.012, 6, 24, 2.2 + Math.random() * 1.2), KC.mat(T, c || '#3a2a20')); m.userData.noCast = true; return m; };
  /* 2D product-photo card for the HUD (real seller photo, affiliate clips). img: HTMLImageElement; a: 0..1 (pop-in); note under the card; o.shine: 0..1 sweep phase (light band across the photo), o.tilt */
  KC.photoCard = (g, img, cx, cy, w, a, note, o) => { o = o || {}; if (!img || !img.complete || !img.naturalWidth || a <= 0) return; const h = w * img.naturalHeight / img.naturalWidth, k = Math.min(1, a), s = 0.6 + 0.4 * k + 0.12 * Math.sin(k * PI);
    g.save(); g.globalAlpha = k; g.translate(cx, cy); g.scale(s, s); g.rotate(o.tilt == null ? -0.025 : o.tilt);
    g.shadowColor = 'rgba(120,70,40,.35)'; g.shadowBlur = 30; g.shadowOffsetY = 10; g.fillStyle = '#fff8ec'; g.beginPath(); g.roundRect(-w / 2 - 18, -h / 2 - 18, w + 36, h + 36 + (note ? 44 : 0), 34); g.fill(); g.shadowColor = 'transparent';
    g.strokeStyle = '#f4b487'; g.lineWidth = 6; g.stroke();
    g.save(); g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 22); g.clip(); g.drawImage(img, -w / 2, -h / 2, w, h);
    if (o.shine != null && o.shine > 0 && o.shine < 1) { const x = -w / 2 - 200 + (w + 400) * o.shine, gr = g.createLinearGradient(x - 90, 0, x + 90, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.transform(1, 0, -0.35, 1, 0, 0); g.fillRect(x - 90, -h, 180, h * 2); }
    g.restore();
    if (note) { g.font = '600 26px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#9a7a66'; g.fillText(note, 0, h / 2 + 30); }
    g.restore(); };
  /* sit on a chair/bed with the legs stretched forward (+z): hides the standing legs, adds two straight legs + shoes. o: { pants, shoes, len (0.95), drop (0.12) } */
  KC.legsForward = (T, ch, o) => { o = o || {}; const adult = ch.scale.x >= 1.2, hy = adult ? 0.4 : 0.2, L = o.len || 0.95, pm = KC.mat(T, o.pants || '#c9a77c'), sm = KC.mat(T, o.shoes || '#7a5a44');
    ch.children.filter((m, i) => i >= 1 && i <= 4).forEach((m) => (m.visible = false));
    for (const s of [-1, 1]) { const lg = cyl(T, 0.13, 0.12, L, pm, s * 0.17, hy - (o.drop || 0.12) / 2, L / 2 + 0.05, ch, 14); lg.rotation.x = PI / 2 + Math.atan2(o.drop || 0.12, L);
      const sh = sph(T, 0.16, sm, s * 0.18, hy - (o.drop || 0.12) + 0.08, L + 0.08, ch); sh.scale.set(1, 1.3, 0.65); } return ch; };
  /* outlined caption-style text drawn in the HUD (for animated numbers). o: { w:800, stroke, lw, scale, align } */
  KC.outText = (g, text, x, y, px, color, a, o) => { if (a <= 0) return; o = o || {}; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x, y); const sc = o.scale || 1; g.scale(sc, sc);
    g.font = (o.w || 800) + ' ' + px + 'px Kanit,sans-serif'; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.shadowColor = 'rgba(140,80,50,.35)'; g.shadowBlur = 14; g.shadowOffsetY = 6; g.lineWidth = px * 0.36; g.strokeStyle = o.outer || '#f4b487'; g.strokeText(text, 0, 0); g.shadowColor = 'transparent';
    g.lineWidth = px * 0.26; g.strokeStyle = o.stroke || '#fff6e8'; g.strokeText(text, 0, 0); g.fillStyle = color; g.fillText(text, 0, 0); g.restore(); };
  /* spinning starburst sticker (discount badge). lines: [[text, px], ...] */
  KC.starBadge = (g, x, y, r, lines, t, a, c) => { if (a <= 0) return; const k = Math.min(1, a), s = k < 1 ? 0.3 + 0.7 * k + 0.35 * Math.sin(k * PI) : 1 + 0.05 * Math.sin(t * 7);
    g.save(); g.globalAlpha = k; g.translate(x, y); g.scale(s, s); g.save(); g.rotate(t * 0.5); g.beginPath(); for (let i = 0; i < 32; i++) { const rr = i % 2 ? r * 0.82 : r, an = i / 32 * TAU; g.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } g.closePath();
    g.shadowColor = 'rgba(140,40,30,.4)'; g.shadowBlur = 20; g.fillStyle = c || '#ff4d3d'; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 8; g.strokeStyle = '#fff6e8'; g.stroke(); g.restore();
    g.rotate(-0.12); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; const tot = lines.reduce((q, l) => q + l[1] * 1.05, 0); let yy = -tot / 2;
    for (const [tx, px] of lines) { g.font = '800 ' + px + 'px Kanit,sans-serif'; g.fillText(tx, 0, yy + px * 0.55); yy += px * 1.05; } g.restore(); };
  /* pulsing CTA button with a light sweep and an arrow down-left to the shop basket */
  KC.ctaButton = (g, x, y, text, t, a, o) => { if (a <= 0) return; o = o || {}; const k = Math.min(1, a), s = (0.5 + 0.5 * k + 0.2 * Math.sin(k * PI)) * (1 + 0.05 * Math.sin(t * 8)), w = o.w || 540, h = 110;
    g.save(); g.globalAlpha = k; g.translate(x, y); g.save(); g.scale(s, s);
    g.shadowColor = 'rgba(140,80,50,.45)'; g.shadowBlur = 22; g.shadowOffsetY = 8; g.fillStyle = o.color || KC.pal.orange; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h / 2); g.fill(); g.shadowColor = 'transparent';
    g.save(); g.clip(); const ph = (t * 0.7) % 1, sx = -w / 2 - 150 + (w + 300) * ph, gr = g.createLinearGradient(sx - 60, 0, sx + 60, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(sx - 60, -h, 120, h * 2); g.restore();
    g.lineWidth = 8; g.strokeStyle = '#fff6e8'; g.stroke(); g.font = '800 56px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff8ec'; g.fillText(text, 0, 3); g.restore();
    const b = 10 * Math.sin(t * 6); g.translate(-w / 2 - 20 - b * 0.6, 40 + b); g.rotate(0.75); g.fillStyle = o.color || KC.pal.orange; g.strokeStyle = '#fff6e8'; g.lineWidth = 7; g.beginPath(); g.moveTo(-16, -60); g.lineTo(16, -60); g.lineTo(16, 0); g.lineTo(40, 0); g.lineTo(0, 50); g.lineTo(-40, 0); g.lineTo(-16, 0); g.closePath(); g.stroke(); g.fill(); g.restore(); };
  /* 2D sparkle burst (0.7 s from t0) around a point */
  KC.burst2D = (g, x, y, t, t0, r, n) => { const s = t - t0; if (s < 0 || s > 0.8) return; r = r || 260; n = n || 14; const k = s / 0.8, e = 1 - (1 - k) * (1 - k);
    g.save(); g.globalAlpha = 1 - k; for (let i = 0; i < n; i++) { const an = i / n * TAU + 0.3, d = r * (0.45 + 0.55 * e), px = x + Math.cos(an) * d, py = y + Math.sin(an) * d, sz = (i % 2 ? 16 : 26) * (1 - k * 0.6);
      g.fillStyle = i % 3 === 0 ? '#ffd166' : i % 3 === 1 ? '#ffffff' : '#ff9fb2'; g.beginPath(); for (let j = 0; j < 8; j++) { const rr = j % 2 ? sz * 0.35 : sz, aa = j / 8 * TAU; g.lineTo(px + Math.cos(aa) * rr, py + Math.sin(aa) * rr); } g.closePath(); g.fill(); } g.restore(); };
  /* 3D confetti: KC.confetti(T, scene, n, box) then KC.confettiAt(list, t, t0) (falls from the top of box after t0) */
  KC.confetti = (T, scene, n, b) => { b = b || [-5, 5, 9, 12, -4, 3]; const L = []; for (let i = 0; i < n; i++) { const m = mesh(T, KC.rbox(T, 0.22, 0.04, 0.13, 0.02), KC.mat(T, KC.pal.candy[i % 6]), 0, 0, 0, scene); m.userData = { x: b[0] + rnd() * (b[1] - b[0]), y: b[2] + rnd() * (b[3] - b[2]), z: b[4] + rnd() * (b[5] - b[4]), sp: 1.2 + rnd() * 1.4, ph: rnd() * 6, d: rnd() * 0.6 }; m.userData.noCast = true; m.visible = false; L.push(m); } return L; };
  KC.confettiAt = (L, t, t0) => L.forEach((m) => { const u = m.userData, s = t - t0 - u.d; m.visible = s > 0 && u.y - s * u.sp > 0.05; if (!m.visible) return; m.position.set(u.x + 0.4 * Math.sin(s * 2 + u.ph), u.y - s * u.sp, u.z + 0.3 * Math.cos(s * 1.7 + u.ph)); m.rotation.set(s * 3 + u.ph, s * 2, s * 4); });
})();

/* ---------- v1.6 everyday-life props (Dec 2026, "วิธีใช้ชีวิตให้มีความสุขในทุกวัน") ----------
   KC.ticket(o): Thai-style lottery ticket card (faces +z, centred), o:{ num:'123456', c } ~0.9 x 0.5.
   KC.phone() now also has userData.draw((ctx,w,h) => ...) for a 256x480 screen (old userData.screen still works).
   KC.coin(): gold coin (face +z, r 0.3).
   KC.notebook(c): open notebook lying flat (spine along x), lines on pages; userData.pages for ink.
   KC.ring(pct, c, base, r): flat percentage ring (faces +z, centred), userData.set(pct) redraws the arc. */
(function () {
  const PI = Math.PI, TAU = PI * 2;
  KC.ticket = (T, o) => { o = Object.assign({ num: '842615', c: '#ffe9b8' }, o || {}); const g = new T.Group();
    const tex = KC.tex(T, 384, 216, (x, W, H) => { x.fillStyle = o.c; x.fillRect(0, 0, W, H); x.fillStyle = '#ff9fb2'; x.fillRect(0, 0, W, 34); x.fillStyle = '#7aa7e8'; x.fillRect(0, H - 22, W, 22);
      x.fillStyle = '#ffffff'; x.font = '800 22px Kanit,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('สลาก', W / 2, 18);
      x.fillStyle = '#7a4a32'; x.font = '800 64px Kanit,sans-serif'; x.fillText(o.num, W / 2, H / 2 + 6);
      x.strokeStyle = 'rgba(122,74,50,.35)'; x.setLineDash([6, 5]); x.lineWidth = 3; x.beginPath(); x.moveTo(W * 0.82, 40); x.lineTo(W * 0.82, H - 28); x.stroke(); });
    KC.box(T, 0.92, 0.52, 0.04, KC.mat(T, '#ffffff', { map: tex }), 0.015, g); return g; };
  /* give the v1.4 KC.phone a drawable screen: phone.userData.draw((ctx,w,h) => ...) (256x480 canvas, created on first use) */
  const phone0 = KC.phone; KC.phone = (T, c) => { const g = phone0(T, c), sc = g.userData.screen; let cv = null, tx = null;
    g.userData.draw = (fn) => { if (!cv) { cv = document.createElement('canvas'); cv.width = 256; cv.height = 480; tx = new T.CanvasTexture(cv); sc.material = new T.MeshBasicMaterial({ map: tx }); sc.userData.noCast = true; } fn(cv.getContext('2d'), 256, 480); tx.needsUpdate = true; }; return g; };
  KC.coin = (T) => { const g = new T.Group(), m = KC.mat(T, '#ffc94a', { roughness: 0.45, metalness: 0.25 }); const c = KC.mesh(T, new T.CylinderGeometry(0.3, 0.3, 0.08, 28), m, 0, 0, 0, g); c.rotation.x = PI / 2;
    KC.mesh(T, new T.TorusGeometry(0.22, 0.025, 8, 28), KC.mat(T, '#ffdd7a', { roughness: 0.4, metalness: 0.2 }), 0, 0, 0.045, g); KC.mesh(T, new T.TorusGeometry(0.22, 0.025, 8, 28), KC.mat(T, '#ffdd7a', { roughness: 0.4, metalness: 0.2 }), 0, 0, -0.045, g); return g; };
  KC.notebook = (T, c) => { const g = new T.Group(); c = c || '#7aa7e8'; KC.box(T, 1.1, 0.05, 0.8, c, 0.03, g, 0, 0.025, 0);
    const pg = KC.tex(T, 256, 192, (x, W, H) => { x.fillStyle = '#fffaf0'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(122,167,232,.55)'; x.lineWidth = 2; for (let i = 1; i < 7; i++) { x.beginPath(); x.moveTo(8, i * 26); x.lineTo(W - 8, i * 26); x.stroke(); } x.fillStyle = 'rgba(122,74,50,.18)'; x.fillRect(W / 2 - 2, 0, 4, H); });
    const p = KC.box(T, 1.0, 0.05, 0.72, KC.mat(T, '#ffffff', { map: pg }), 0.02, g, 0, 0.07, 0); g.userData.pages = p; return g; };
  KC.ring = (T, pct, c, base, r) => { r = r || 1; const g = new T.Group(); const bg = KC.mesh(T, new T.TorusGeometry(r, r * 0.16, 12, 64), KC.mat(T, base || '#fff3e0'), 0, 0, 0, g);
    const m = KC.mat(T, c || KC.pal.orange); let arc = null;
    g.userData.set = (p) => { p = Math.max(0.001, Math.min(1, p)); if (arc && arc.userData.p === p) return; if (arc) { g.remove(arc); arc.geometry.dispose(); } arc = new T.Mesh(new T.TorusGeometry(r, r * 0.2, 12, 64, TAU * p), m); arc.rotation.z = PI / 2; arc.position.z = 0.02; arc.userData.p = p; arc.castShadow = true; g.add(arc); };
    g.userData.set(pct == null ? 0.5 : pct); return g; };
})();

/* ---------- v1.7 set builders + props (Dec 2026, "ตัณหา 108") ----------
   Sets: build each at the origin in its own group and show one at a time (.visible). Floor top y = 0. Each returns { g, noCast, ...anchors }.
   KC.bellSet(T): snowy Japanese temple yard, bell pavilion. anchors: bell, striker (swing: striker.rotation.z, + = pulled back), lanterns, bellPos.
   KC.streetSet(T): shop street corner (shoe shop, bakery stall, bubble-tea kiosk, tree, bench, lamp). anchors: shoe, bakery, tea ([x,0,z] in front of each).
   KC.classSet(T): classroom = KC.room + chalkboard (anchors.board.userData.draw(fn)) + 4 school desks (anchors.desks = [[x,z],...], seat faces -z).
   KC.monasterySet(T): forest monastery on a sky isle: open sala (floor y 0.34 at anchors.sala), bodhi trees, gate (anchors.gate) and path stones.
   KC.palaceSet(T): ancient palace courtyard: hall, throne on a dais (anchors.throne = [x, seatY, z]), parasols.
   KC.cloudSet(T, { palace:true } | { four:true }): heaven on a cloud base; palace = golden hall + 2 thrones (anchors.thrones), four = 4 small pavilions (anchors.four).
   KC.gardenSet(T): royal park on a sky isle: blossom trees, bushes, pond, bench.
   Props: KC.bonsho (hangs down from its origin), KC.toro, KC.pine(s, snow), KC.sneaker(c), KC.bubbleTea(c), KC.bread, KC.glass (userData.set(level 0..1)),
   KC.chalkboard(w,h) (userData.draw((ctx,w,h)=>...)), KC.schoolDesk, KC.throne(c), KC.gem(c), KC.parasol(c), KC.blossomTree(s), KC.album, KC.calendar(text),
   KC.note(c), KC.alarm(c), KC.snow(T, scene, n, box) + KC.snowAt(list, t, on). */
(function () {
  const PI = Math.PI, TAU = PI * 2, mesh = KC.mesh, P = KC.pal;
  const M = (T, c) => (typeof c === 'string' ? KC.mat(T, c) : c);
  const sph = (T, r, c, x, y, z, p) => mesh(T, new T.SphereGeometry(r, 24, 18), M(T, c), x, y, z, p);
  const cyl = (T, r1, r2, h, c, x, y, z, p, seg) => mesh(T, new T.CylinderGeometry(r1, r2, h, seg || 22), M(T, c), x, y, z, p);
  const put = (o, p, x, y, z, ry) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; p.add(o); return o; };
  const sign = (T, text, w, h, bg, fg, px) => { const tx = KC.tex(T, 512, Math.round(512 * h / w), (x, W, H) => { x.fillStyle = bg; x.fillRect(0, 0, W, H); x.fillStyle = fg; x.font = '800 ' + (px || Math.round(H * 0.62)) + 'px Kanit,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, W / 2, H / 2 + 4); });
    return KC.box(T, w, h, 0.12, KC.mat(T, '#ffffff', { map: tx }), 0.05); };
  /* 4-sided pyramid roof (rectangle w x d at the base, height h) */
  const pyramid = (T, w, d, h, c) => { const m = mesh(T, new T.ConeGeometry(0.7072, h, 4, 1), M(T, c)); m.rotation.y = PI / 4; const g = new T.Group(); g.add(m); m.position.y = h / 2; g.scale.set(w, 1, d); return g; };

  /* ---------- props ---------- */
  KC.bonsho = (T) => { const g = new T.Group(), br = KC.mat(T, '#78ab98', { roughness: 0.55, metalness: 0.15 }), dk = KC.mat(T, '#5f907e', { roughness: 0.55, metalness: 0.15 });
    mesh(T, new T.TorusGeometry(0.16, 0.06, 10, 20), dk, 0, -0.05, 0, g);
    const dome = sph(T, 0.74, br, 0, -0.5, 0, g); dome.scale.y = 0.42; cyl(T, 0.74, 0.8, 1.55, br, 0, -1.3, 0, g, 32);
    mesh(T, new T.TorusGeometry(0.8, 0.07, 10, 40), dk, 0, -2.06, 0, g).rotation.x = PI / 2; mesh(T, new T.TorusGeometry(0.76, 0.05, 10, 40), dk, 0, -0.9, 0, g).rotation.x = PI / 2;
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; for (let j = 0; j < 2; j++) sph(T, 0.06, dk, Math.cos(a) * 0.76, -0.68 - j * 0.15, Math.sin(a) * 0.76, g); }
    const pad = cyl(T, 0.2, 0.2, 0.06, dk, 0.8, -1.55, 0, g, 20); pad.rotation.z = PI / 2; return g; };
  KC.striker = (T) => { const g = new T.Group(), rope = KC.mat(T, '#f3e3c8'); for (const x of [-0.7, 0.7]) cyl(T, 0.03, 0.03, 1.2, rope, x, -0.6, 0, g, 6);
    const log = cyl(T, 0.18, 0.18, 2.3, '#c9945e', 0, -1.25, 0, g, 18); log.rotation.z = PI / 2; cyl(T, 0.185, 0.185, 0.12, '#a8774e', -1.1, -1.25, 0, g, 18).rotation.z = PI / 2; g.userData.log = log; return g; };
  KC.toro = (T) => { const g = new T.Group(), st = KC.mat(T, '#c4c8cf'); cyl(T, 0.45, 0.5, 0.2, st, 0, 0.1, 0, g, 6); cyl(T, 0.14, 0.18, 1.0, st, 0, 0.7, 0, g, 12); KC.box(T, 0.7, 0.14, 0.7, st, 0.05, g, 0, 1.25, 0);
    KC.box(T, 0.5, 0.5, 0.5, st, 0.06, g, 0, 1.55, 0); KC.box(T, 0.3, 0.3, 0.52, KC.mat(T, '#ffe08a', { emissive: '#ffcf5a', emissiveIntensity: 0.6 }), 0.04, g, 0, 1.56, 0);
    const r = cyl(T, 0.01, 0.62, 0.36, st, 0, 1.98, 0, g, 6); r.rotation.y = PI / 6; sph(T, 0.09, st, 0, 2.2, 0, g); g.userData.light = true; return g; };
  KC.pine = (T, s, snow) => { s = s || 1; const g = new T.Group(); cyl(T, 0.14 * s, 0.2 * s, 1.0 * s, '#9a6440', 0, 0.5 * s, 0, g, 12);
    [[1.25, 1.0, 1.05], [1.0, 1.0, 1.75], [0.7, 0.9, 2.4]].forEach(([r, h, y]) => { cyl(T, 0.02, r * s, h * s, '#5f9e74', 0, y * s, 0, g, 9); if (snow) cyl(T, 0.02, r * s * 0.62, h * s * 0.42, '#fbfdff', 0, (y + h * 0.3) * s, 0, g, 9); });
    return g; };
  KC.snow = (T, scene, n, b) => { b = b || [-6, 6, 0.2, 11, -5, 5]; const L = [], m = new T.MeshBasicMaterial({ color: '#ffffff' }); for (let i = 0; i < n; i++) { const s = mesh(T, new T.SphereGeometry(0.05 + KC.rnd() * 0.05, 8, 6), m, 0, 0, 0, scene); s.userData = { x: b[0] + KC.rnd() * (b[1] - b[0]), z: b[4] + KC.rnd() * (b[5] - b[4]), y0: b[2], y1: b[3], ph: KC.rnd(), sp: 0.05 + KC.rnd() * 0.04, w: KC.rnd() * 6, noCast: true }; L.push(s); } return L; };
  KC.snowAt = (L, t, on) => L.forEach((s) => { const u = s.userData; s.visible = !!on; if (!on) return; const k = (t * u.sp + u.ph) % 1; s.position.set(u.x + 0.3 * Math.sin(t * 0.9 + u.w), u.y1 - k * (u.y1 - u.y0), u.z + 0.2 * Math.cos(t * 0.7 + u.w)); });
  KC.sneaker = (T, c) => { const g = new T.Group(); KC.box(T, 0.42, 0.12, 0.95, '#ffffff', 0.05, g, 0, 0.06, 0); const up = KC.box(T, 0.38, 0.3, 0.72, c || '#ff8a65', 0.13, g, 0, 0.26, -0.1);
    const toe = sph(T, 0.2, c || '#ff8a65', 0, 0.18, 0.28, g); toe.scale.set(0.95, 0.75, 1.1); KC.box(T, 0.3, 0.06, 0.3, '#fff6e8', 0.03, g, 0, 0.42, 0.05);
    for (let i = 0; i < 3; i++) KC.box(T, 0.26, 0.03, 0.04, '#ffffff', 0.015, g, 0, 0.42 + 0.01, -0.05 + i * 0.1); KC.box(T, 0.04, 0.12, 0.3, '#ffd166', 0.02, g, 0.2, 0.25, -0.15); return g; };
  KC.bubbleTea = (T, c) => { const g = new T.Group(); cyl(T, 0.26, 0.21, 0.7, c || '#d9a877', 0, 0.35, 0, g, 24);
    mesh(T, new T.CylinderGeometry(0.3, 0.23, 0.78, 24, 1, true), new T.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.35, roughness: 0.1, depthWrite: false, side: T.DoubleSide }), 0, 0.39, 0, g);
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; sph(T, 0.055, '#4a2c22', Math.cos(a) * 0.15, 0.1 + (i % 2) * 0.06, Math.sin(a) * 0.15, g); }
    const lid = sph(T, 0.3, KC.mat(T, '#ffffff', { transparent: true, opacity: 0.5, roughness: 0.1 }), 0, 0.78, 0, g); lid.scale.y = 0.35;
    const st = cyl(T, 0.045, 0.045, 0.9, '#ff9fb2', 0.06, 1.05, 0, g, 10); st.rotation.z = -0.2; KC.box(T, 0.4, 0.14, 0.02, '#ffd166', 0.03, g, 0, 0.4, 0.25); return g; };
  KC.bread = (T) => { const g = new T.Group(); const l = sph(T, 0.32, '#e3a45c', 0, 0.2, 0, g); l.scale.set(1.5, 0.75, 0.95); for (let i = 0; i < 3; i++) { const s = KC.box(T, 0.05, 0.03, 0.42, '#f6d9a0', 0.012, g, -0.22 + i * 0.22, 0.43, 0); s.rotation.y = 0.5; } return g; };
  KC.glass = (T) => { const g = new T.Group(); mesh(T, new T.CylinderGeometry(0.3, 0.25, 0.8, 24, 1, true), new T.MeshStandardMaterial({ color: '#e8f6ff', transparent: true, opacity: 0.4, roughness: 0.05, depthWrite: false, side: T.DoubleSide }), 0, 0.4, 0, g);
    cyl(T, 0.25, 0.25, 0.04, '#e8f6ff', 0, 0.02, 0, g, 24); const w = cyl(T, 0.27, 0.24, 1, KC.mat(T, '#7cc4f2', { roughness: 0.2, transparent: true, opacity: 0.85 }), 0, 0, 0, g, 24);
    g.userData.set = (lv) => { lv = Math.max(0.02, Math.min(1, lv)); w.scale.y = 0.72 * lv; w.position.y = 0.04 + 0.36 * lv; }; g.userData.set(1); return g; };
  KC.chalkboard = (T, w, h) => { w = w || 6; h = h || 3; const g = new T.Group(); KC.box(T, w + 0.3, h + 0.3, 0.16, KC.pal.woodD, 0.06, g);
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = Math.round(1024 * h / w); const tx = new T.CanvasTexture(cv);
    const pl = mesh(T, new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: tx, roughness: 0.9 }), 0, 0, 0.09, g); KC.box(T, w * 0.9, 0.1, 0.25, KC.pal.woodL, 0.04, g, 0, -h / 2 - 0.12, 0.15);
    g.userData.draw = (fn) => { const x = cv.getContext('2d'); x.fillStyle = '#4f7a5e'; x.fillRect(0, 0, cv.width, cv.height); fn(x, cv.width, cv.height); tx.needsUpdate = true; }; g.userData.draw(() => {}); g.userData.plane = pl; return g; };
  KC.schoolDesk = (T, c) => { const g = new T.Group(); KC.box(T, 1.5, 0.12, 0.95, c || '#e9c38f', 0.05, g, 0, 1.15, 0); for (const x of [-0.65, 0.65]) for (const z of [-0.38, 0.38]) cyl(T, 0.045, 0.045, 1.1, '#9aa6b5', x, 0.55, z, g, 8);
    KC.box(T, 0.95, 0.1, 0.8, c || '#e9c38f', 0.05, g, 0, 0.7, 0.95); for (const x of [-0.38, 0.38]) for (const z of [0.65, 1.25]) cyl(T, 0.04, 0.04, 0.66, '#9aa6b5', x, 0.33, z, g, 8); KC.box(T, 0.95, 0.7, 0.08, c || '#e9c38f', 0.04, g, 0, 1.15, 1.35); return g; };
  KC.throne = (T, c) => { c = c || '#e8463c'; const g = new T.Group(), gd = KC.mat(T, '#ffc94a', { roughness: 0.45, emissive: '#5a3a00', emissiveIntensity: 0.12 });
    KC.box(T, 1.7, 0.8, 1.4, gd, 0.12, g, 0, 0.4, 0); KC.box(T, 1.5, 0.22, 1.2, c, 0.1, g, 0, 0.9, 0.05); const bk = KC.box(T, 1.6, 2.0, 0.3, gd, 0.14, g, 0, 1.8, -0.6); KC.box(T, 1.3, 1.6, 0.06, c, 0.06, g, 0, 1.85, -0.43);
    sph(T, 0.2, gd, 0, 2.95, -0.6, g); for (const s of [-1, 1]) { KC.box(T, 0.2, 0.5, 1.2, gd, 0.08, g, s * 0.85, 1.15, 0.0); sph(T, 0.12, gd, s * 0.85, 1.42, 0.55, g); } g.userData.seat = 1.01; return g; };
  KC.gem = (T, c) => { const m = mesh(T, new T.OctahedronGeometry(0.2, 0), KC.mat(T, c || '#ff6f91', { roughness: 0.25, metalness: 0.1, emissive: c || '#ff6f91', emissiveIntensity: 0.25, flatShading: true })); m.scale.y = 1.3; return m; };
  KC.parasol = (T, c) => { const g = new T.Group(); cyl(T, 0.05, 0.05, 3.6, '#ffc94a', 0, 1.8, 0, g, 10); cyl(T, 0.3, 0.35, 0.2, '#ffc94a', 0, 0.1, 0, g, 16);
    [[0.95, 2.6], [0.75, 3.05], [0.55, 3.45]].forEach(([r, y]) => { cyl(T, r * 0.3, r, 0.28, c || '#fff3e0', 0, y, 0, g, 24); cyl(T, r + 0.02, r + 0.02, 0.06, '#ffc94a', 0, y - 0.13, 0, g, 24); }); sph(T, 0.12, '#ffc94a', 0, 3.75, 0, g); return g; };
  KC.blossomTree = (T, s, c) => { s = s || 1; const g = new T.Group(); cyl(T, 0.16 * s, 0.24 * s, 1.6 * s, '#9a6440', 0, 0.8 * s, 0, g, 14);
    [[0, 2.1, 0, 0.95], [-0.7, 1.85, 0.2, 0.7], [0.7, 1.9, -0.1, 0.72], [0.1, 2.6, -0.3, 0.68], [0.2, 1.8, 0.6, 0.6]].forEach(([x, y, z, r], i) => sph(T, r * s, i % 2 ? (c || '#ffc2d6') : '#ffd5e3', x * s, y * s, z * s, g)); return g; };
  KC.album = (T) => { const g = new T.Group(); const ph = (c1, c2) => KC.tex(T, 128, 128, (x) => { x.fillStyle = '#fff6e8'; x.fillRect(0, 0, 128, 128); x.fillStyle = c1; x.fillRect(14, 14, 100, 76); x.fillStyle = c2; x.beginPath(); x.arc(64, 60, 18, 0, TAU); x.fill(); x.fillRect(46, 74, 36, 16); });
    for (const s of [-1, 1]) { const p = KC.box(T, 0.62, 0.05, 0.8, '#ff9fb2', 0.02, g, s * 0.32, 0.025, 0); p.rotation.z = -s * 0.08; const f = mesh(T, new T.PlaneGeometry(0.46, 0.46), KC.mat(T, '#ffffff', { map: s < 0 ? ph('#9fd3ff', '#ffd166') : ph('#c9e88a', '#ff8a65') }), s * 0.32, 0.06 + 0.03, 0, g); f.rotation.x = -PI / 2; f.rotation.y = -s * 0.08; }
    return g; };
  KC.calendar = (T, text) => { const g = new T.Group(); const tx = KC.tex(T, 256, 224, (x, W, H) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H); x.fillStyle = '#e8463c'; x.fillRect(0, 0, W, 58); x.fillStyle = '#fff'; x.font = '800 40px Kanit,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('ปีหน้า', W / 2, 30); x.fillStyle = '#7a4a32'; x.font = '800 92px Kanit,sans-serif'; x.fillText(text || '2027', W / 2, 140); });
    const p = KC.box(T, 1.0, 0.88, 0.06, KC.mat(T, '#ffffff', { map: tx }), 0.03, g, 0, 0.5, 0); p.rotation.x = -0.25; const b = KC.box(T, 1.0, 0.8, 0.05, '#c98a5a', 0.03, g, 0, 0.42, -0.22); b.rotation.x = 0.3; return g; };
  KC.note = (T, c) => { const g = new T.Group(), m = KC.mat(T, c || '#7aa7e8'); const h = sph(T, 0.16, m, 0, 0, 0, g); h.scale.set(1.2, 0.85, 0.7); KC.box(T, 0.05, 0.7, 0.05, m, 0.02, g, 0.16, 0.34, 0); const f = KC.box(T, 0.22, 0.08, 0.05, m, 0.03, g, 0.26, 0.64, 0); f.rotation.z = -0.5; return g; };
  KC.alarm = (T, c) => { const g = new T.Group(), m = KC.mat(T, c || '#ff8a65'); const b = cyl(T, 0.42, 0.42, 0.28, m, 0, 0.5, 0, g, 28); b.rotation.x = PI / 2;
    const tx = KC.tex(T, 128, 128, (x) => { x.fillStyle = '#fffaf0'; x.beginPath(); x.arc(64, 64, 62, 0, TAU); x.fill(); x.strokeStyle = '#7a4a32'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(64, 64); x.lineTo(64, 28); x.moveTo(64, 64); x.lineTo(90, 70); x.stroke(); });
    const f = mesh(T, new T.CircleGeometry(0.34, 28), KC.mat(T, '#ffffff', { map: tx }), 0, 0.5, 0.145, g); for (const s of [-1, 1]) { const bl = sph(T, 0.15, '#ffd166', s * 0.27, 0.92, 0, g); bl.scale.y = 0.7; cyl(T, 0.03, 0.03, 0.22, '#9aa6b5', s * 0.25, 0.12, 0.05, g, 6).rotation.z = s * 0.4; }
    g.userData.face = f; return g; };

  /* ---------- sets ---------- */
  KC.bellSet = (T) => { const g = new T.Group(), noCast = [];
    put(KC.skyIsle(T, 13, 12, { grass: '#f3f6fb', soil: '#a9b0ba', soil2: '#949ca8' }), g, 0, 0, 0);
    KC.box(T, 5.0, 0.5, 5.0, '#c9ced6', 0.12, g, -1.2, 0.25, -1.6); KC.box(T, 2.2, 0.25, 1.0, '#c9ced6', 0.08, g, -1.2, 0.12, 1.3);
    const BX = -1.2, BZ = -1.6, H = 3.9; for (const sx of [-1, 1]) for (const sz of [-1, 1]) KC.box(T, 0.3, H, 0.3, '#c9473c', 0.08, g, BX + sx * 1.9, 0.5 + H / 2, BZ + sz * 1.9);
    KC.box(T, 4.4, 0.3, 0.34, '#a83a30', 0.08, g, BX, 0.5 + H - 0.15, BZ); KC.box(T, 4.6, 0.26, 4.6, '#a83a30', 0.08, g, BX, 0.5 + H + 0.1, BZ);
    put(pyramid(T, 6.0, 6.0, 1.9, '#5a6784'), g, BX, 0.5 + H + 0.22, BZ); put(pyramid(T, 3.4, 3.4, 1.05, '#fbfdff'), g, BX, 0.5 + H + 1.06, BZ); sph(T, 0.16, '#ffc94a', BX, 0.5 + H + 2.2, BZ, g);
    const bell = put(KC.bonsho(T), g, BX, 0.5 + H - 0.3, BZ); const striker = put(KC.striker(T), g, BX + 1.95, 0.5 + H - 0.3, BZ + 0.0); striker.userData.log.position.y = -1.6; striker.children.slice(0, 2).forEach((r) => { r.scale.y = 1.35; r.position.y = -0.8; });
    const lanterns = [[2.6, 2.6], [-4.4, 2.4]].map(([x, z]) => put(KC.toro(T), g, x, 0, z));
    [[-5.0, -4.6, 1.3], [1.8, -4.8, 1.1], [4.6, -2.6, 1.0], [-5.4, 0.4, 0.95], [4.9, 3.8, 0.8]].forEach(([x, z, s]) => put(KC.pine(T, s, true), g, x, 0, z));
    [[3.2, 1.2], [3.7, -0.6], [2.6, -0.2]].forEach(([x, z], i) => { const r = KC.rock(T, 0.4 + 0.1 * i); r.position.set(x, 0.1, z); g.add(r); const c = sph(T, 0.32 + 0.08 * i, '#fbfdff', x, 0.3 + 0.05 * i, z, g); c.scale.y = 0.4; });
    for (let i = 0; i < 5; i++) { const s = cyl(T, 0.42, 0.45, 0.08, '#b9bfc8', 0.4 + i * 0.55, 0.04, 2.6 + i * 0.4, g, 16); s.scale.z = 0.75; }
    return { g, noCast, bell, striker, lanterns, bellPos: [BX, 0.5, BZ] }; };

  KC.streetSet = (T, o) => { o = o || {}; const g = new T.Group(), noCast = []; /* o: { lamp:false (no street lamp in the front-right corner) } */
    KC.box(T, 12.4, 0.8, 11.4, '#d8c6ae', 0.3, g, 0, -0.4, 0);
    const tile = KC.tex(T, 256, 256, (x) => { x.fillStyle = '#efe2cf'; x.fillRect(0, 0, 256, 256); x.strokeStyle = 'rgba(160,120,80,.25)'; x.lineWidth = 4; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 256); x.moveTo(0, i * 64); x.lineTo(256, i * 64); x.stroke(); } }, [4, 4]);
    const fl = new T.Mesh(new T.PlaneGeometry(12, 8.2), KC.mat(T, '#ffffff', { map: tile })); fl.rotation.x = -PI / 2; fl.position.set(0, 0.005, -1.4); g.add(fl); noCast.push(fl);
    KC.box(T, 12, 0.06, 2.9, '#a7b0bb', 0.03, g, 0, 0.0, 4.2); for (let i = 0; i < 5; i++) KC.box(T, 1.0, 0.04, 0.16, '#ffffff', 0.02, g, -5 + i * 2.5, 0.05, 4.2); KC.box(T, 12, 0.2, 0.3, '#cfd6df', 0.06, g, 0, 0.1, 2.75);
    const back = KC.box(T, 12, 6.6, 1.0, '#ffe2c6', 0.2, g, 0, 3.3, -5.4); noCast.push(back);
    [['#ff9fb2', -3.9], ['#ffd166', 0], ['#9fdcc0', 3.9]].forEach(([c, x]) => { KC.box(T, 3.6, 0.5, 0.5, c, 0.12, g, x, 4.55, -4.8); });
    const shoeWin = KC.box(T, 3.2, 2.6, 0.2, '#fff8ec', 0.1, g, -3.9, 2.0, -4.85); noCast.push(shoeWin);
    KC.box(T, 3.3, 0.14, 0.9, KC.pal.woodL, 0.05, g, -3.9, 1.3, -4.45); KC.box(T, 3.3, 0.14, 0.9, KC.pal.woodL, 0.05, g, -3.9, 2.4, -4.45);
    const shoes = [['#ff8a65', -4.9, 1.37], ['#7aa7e8', -3.9, 1.37], ['#c9a6ff', -2.9, 1.37], ['#7cc95c', -4.4, 2.47], ['#ffd166', -3.4, 2.47]].map(([c, x, y]) => put(KC.sneaker(T, c), g, x, y, -4.4, 0.5));
    put(sign(T, 'SHOES', 3.0, 0.7, '#ff9fb2', '#ffffff'), g, -3.9, 5.25, -4.75); put(sign(T, 'BAKERY', 3.0, 0.7, '#ffd166', '#7a4a32'), g, 0, 5.25, -4.75); put(sign(T, 'ชานม', 3.0, 0.7, '#9fdcc0', '#7a4a32'), g, 3.9, 5.25, -4.75);
    KC.box(T, 1.0, 2.6, 0.12, '#c98a5a', 0.05, g, 0, 1.3, -4.85);
    const stall = put(KC.stall(T, '#ffb36b'), g, 0, 0, -3.2); [[-0.7, 0.1], [0, -0.15], [0.7, 0.1]].forEach(([x, z]) => put(KC.bread(T), g, x, 1.08, -3.2 + z, 0.3));
    KC.box(T, 3.0, 1.3, 1.1, '#9fdcc0', 0.14, g, 3.9, 0.65, -3.6); KC.box(T, 3.1, 0.14, 1.2, '#fff6e8', 0.05, g, 3.9, 1.35, -3.6);
    const menu = put(sign(T, 'เมนู', 1.6, 1.1, '#fff8ec', '#e8743f', 54), g, 4.4, 2.8, -4.82); [['#d9a877', 3.2], ['#c9a6ff', 3.8], ['#ffb3c6', 4.4]].forEach(([c, x]) => put(KC.bubbleTea(T, c), g, x, 1.42, -3.5));
    put(KC.tree(T, 1.15), g, -5.2, 0, 1.4); put(KC.plant(T, 0.8), g, 5.4, 0, -1.2);
    const bench = new T.Group(); KC.box(T, 2.2, 0.16, 0.7, KC.pal.woodL, 0.06, bench, 0, 0.75, 0); KC.box(T, 2.2, 0.6, 0.12, KC.pal.woodL, 0.05, bench, 0, 1.15, -0.32); for (const x of [-0.9, 0.9]) KC.box(T, 0.14, 0.75, 0.6, '#9aa6b5', 0.04, bench, x, 0.37, 0); put(bench, g, -4.6, 0, -1.2, PI / 2);
    const lamp = new T.Group(); cyl(T, 0.07, 0.09, 4.6, '#7a8aa0', 0, 2.3, 0, lamp, 10); sph(T, 0.3, KC.mat(T, '#fff1b8', { emissive: '#ffe08a', emissiveIntensity: 0.6 }), 0, 4.7, 0, lamp); if (o.lamp !== false) put(lamp, g, 5.4, 0, 2.2);
    return { g, noCast, shoes, stall, shoe: [-3.9, 0, -3.0], bakery: [0, 0, -1.9], tea: [3.9, 0, -2.4] }; };

  KC.classSet = (T, o) => { o = o || {}; const R = KC.room(T, { wall: o.wall || '#d8eedd', floor: o.floor || '#e3bd8c', door: false }); /* o: { wall, floor, desks:false (no school desks), teacher:false (no teacher desk) } */
    const board = KC.chalkboard(T, 6.0, 3.0); board.position.set(-0.9, 4.7, -4.84); R.g.add(board);
    const desks = o.desks === false ? [] : [[-2.6, -1.4], [0.8, -1.4], [-2.6, 1.4], [0.8, 1.4]]; desks.forEach(([x, z]) => put(KC.schoolDesk(T), R.g, x, 0, z));
    const td = new T.Group(); KC.box(T, 2.4, 0.16, 1.1, KC.pal.wood, 0.06, td, 0, 1.25, 0); KC.box(T, 2.2, 1.2, 0.9, KC.pal.woodD, 0.1, td, 0, 0.6, 0); if (o.teacher !== false) put(td, R.g, 3.3, 0, -3.4);
    const ck = put(KC.alarm(T, '#7aa7e8'), R.g, -5.25, 6.6, -2.6, PI / 2); ck.scale.setScalar(1.2);
    R.board = board; R.desks = desks; return R; };

  KC.monasterySet = (T) => { const g = new T.Group(), noCast = [];
    put(KC.skyIsle(T, 14, 12.5), g, 0, 0, 0);
    const sala = put(KC.sala(T, { w: 5.2, d: 4.2, h: 4.0, roof: '#d9603c', trim: '#ffd166' }), g, -1.4, 0, -2.2);
    put(KC.bodhi(T, 1.15), g, -5.2, 0, -4.4); put(KC.bodhi(T, 1.0), g, 3.8, 0, -4.6); [[-5.6, 1.6, 1.0], [-5.0, 4.4, 0.9], [5.6, -1.0, 1.0]].forEach(([x, z, s]) => put(KC.tree(T, s), g, x, 0, z));
    const gate = new T.Group(); for (const x of [-1.1, 1.1]) KC.box(T, 0.36, 2.8, 0.36, '#fff3e0', 0.08, gate, x, 1.4, 0); KC.box(T, 3.0, 0.36, 0.5, '#d9603c', 0.1, gate, 0, 2.95, 0); put(gate, g, 5.3, 0, 2.4, PI / 2);
    const path = []; for (let i = 0; i < 6; i++) { const u = i / 5, s = cyl(T, 0.48, 0.52, 0.1, '#e8dcc4', U(5.0, 0.6, u), 0.05, U(2.4, 0.2, u), g, 18); s.scale.z = 0.8; path.push(s); }
    put(KC.lotus(T, 0.8), g, 2.6, 0, 3.8); KC.box(T, 2.4, 0.08, 1.6, '#7cc4f2', 0.04, g, -3.6, 0.04, 3.6);
    return { g, noCast, sala: [-1.4, 0.34, -2.2], gate: [5.3, 0, 2.4], path }; };
  const U = (a, b, u) => a + (b - a) * u;

  KC.palaceSet = (T) => { const g = new T.Group(), noCast = [];
    KC.box(T, 13, 0.8, 12, '#e6d6ba', 0.3, g, 0, -0.4, 0);
    const tile = KC.tex(T, 256, 256, (x) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#f6ead2' : '#efdcbc'; x.fillRect(i * 64, j * 64, 64, 64); } }, [3, 3]);
    const fl = new T.Mesh(new T.PlaneGeometry(12.6, 11.6), KC.mat(T, '#ffffff', { map: tile })); fl.rotation.x = -PI / 2; fl.position.y = 0.005; g.add(fl); noCast.push(fl);
    KC.box(T, 11, 0.6, 3.6, '#fff3e0', 0.12, g, 0, 0.3, -4.0);
    for (let i = 0; i < 6; i++) { const x = -4.5 + i * 1.8; cyl(T, 0.24, 0.28, 3.6, '#fff8ec', x, 2.4, -2.6, g, 18); cyl(T, 0.36, 0.36, 0.2, '#ffc94a', x, 4.25, -2.6, g, 18); }
    const wall = KC.box(T, 10.4, 3.7, 0.4, '#ffe6c8', 0.12, g, 0, 2.45, -5.2); noCast.push(wall); KC.box(T, 2.0, 2.8, 0.1, '#c9473c', 0.06, g, 0, 2.0, -4.95);
    KC.box(T, 11.4, 0.4, 3.9, '#ffc94a', 0.12, g, 0, 4.5, -3.9); put(pyramid(T, 12.6, 4.6, 1.6, '#d9604a'), g, 0, 4.7, -3.9); KC.box(T, 6.4, 0.3, 2.6, '#ffc94a', 0.1, g, 0, 6.35, -3.9); put(pyramid(T, 7.2, 3.1, 1.3, '#e8743f'), g, 0, 6.5, -3.9);
    cyl(T, 0.02, 0.18, 1.2, '#ffc94a', 0, 8.3, -3.9, g, 10);
    KC.box(T, 3.4, 0.3, 2.6, '#ffffff', 0.1, g, 0, 0.15, -0.4); KC.box(T, 2.6, 0.3, 2.0, '#ffc94a', 0.1, g, 0, 0.45, -0.5); const th = put(KC.throne(T), g, 0, 0.6, -0.7);
    put(KC.parasol(T), g, -2.0, 0, -0.6); put(KC.parasol(T), g, 2.0, 0, -0.6);
    for (const x of [-5.8, 5.8]) for (let i = 0; i < 4; i++) { cyl(T, 0.18, 0.2, 1.2, '#fff3e0', x, 0.6, -1.0 + i * 1.9, g, 12); sph(T, 0.22, '#ffc94a', x, 1.3, -1.0 + i * 1.9, g); }
    put(KC.plant(T, 0.9), g, -4.6, 0, 3.6); put(KC.plant(T, 0.9), g, 4.6, 0, 3.6);
    return { g, noCast, throne: [0, 0.6 + th.userData.seat, -0.7] }; };

  KC.cloudSet = (T, o) => { o = o || {}; const g = new T.Group(), noCast = [], cm = KC.mat(T, '#ffffff', { roughness: 1 });
    const base = KC.box(T, 12.2, 0.9, 11.2, '#f7f3ff', 0.45, g, 0, -0.45, 0);
    for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, rx = 6.2, rz = 5.7, r = 0.8 + KC.rnd() * 0.5; const s = sph(T, r, cm, Math.cos(a) * rx, -0.55 + KC.rnd() * 0.2, Math.sin(a) * rz, g); s.scale.y = 0.6; }
    for (let i = 0; i < 9; i++) { const s = sph(T, 1.2 + KC.rnd() * 0.6, cm, (KC.rnd() - 0.5) * 9, -1.4 - KC.rnd(), (KC.rnd() - 0.5) * 8, g); s.scale.y = 0.55; }
    const out = { g, noCast };
    if (o.palace) { KC.box(T, 10, 0.5, 3.4, '#fff8ec', 0.12, g, 0, 0.25, -4.0); for (let i = 0; i < 5; i++) cyl(T, 0.22, 0.26, 3.4, '#ffffff', -4 + i * 2, 2.2, -2.8, g, 18);
      const w = KC.box(T, 9.4, 3.4, 0.4, '#fff1c6', 0.12, g, 0, 2.2, -5.1); noCast.push(w); KC.box(T, 10.6, 0.4, 3.8, '#ffc94a', 0.12, g, 0, 4.1, -3.9);
      put(pyramid(T, 11.6, 4.4, 1.4, '#ffd166'), g, 0, 4.3, -3.9); put(pyramid(T, 5.4, 2.4, 1.3, '#ffe39a'), g, 0, 5.6, -3.9); sph(T, 0.22, KC.mat(T, '#fff1b8', { emissive: '#ffd166', emissiveIntensity: 0.5 }), 0, 7.1, -3.9, g);
      KC.box(T, 5.4, 0.3, 2.4, '#ffc94a', 0.1, g, 0, 0.15, -0.6); out.thrones = [-1.3, 1.3].map((x, i) => put(KC.throne(T, i ? '#7cc95c' : '#e8463c'), g, x, 0.3, -0.8)); out.seatY = 0.3 + 1.01; }
    if (o.four) { out.four = [[-3.8, -3.0], [3.4, -3.4], [-4.0, 2.4], [3.8, 2.2]].map(([x, z], i) => { const s = put(KC.sala(T, { w: 2.2, d: 2.0, h: 2.2, roof: ['#7aa7e8', '#ff8a65', '#c9a6ff', '#7cc95c'][i], trim: '#ffd166' }), g, x, 0, z); return [x, z]; });
      KC.box(T, 2.6, 0.3, 2.0, '#ffc94a', 0.1, g, 0, 0.15, -0.6); out.throne = put(KC.throne(T), g, 0, 0.3, -0.8); out.seatY = 0.3 + 1.01; }
    return out; };

  KC.gardenSet = (T, o) => { o = o || {}; const g = new T.Group(), noCast = []; /* o: { frontTrees:false (only the two back blossom trees) } */
    put(KC.skyIsle(T, 13.5, 12), g, 0, 0, 0);
    [[-4.6, -3.6, 1.25], [3.6, -4.2, 1.1], [-5.2, 2.0, 1.0], [5.0, 0.6, 0.95]].slice(0, o.frontTrees === false ? 2 : 4).forEach(([x, z, s]) => put(KC.blossomTree(T, s), g, x, 0, z));
    for (let i = 0; i < 9; i++) { const x = -5.6 + KC.rnd() * 11.2, z = -5 + KC.rnd() * 2.2; const b = sph(T, 0.5 + KC.rnd() * 0.3, i % 2 ? '#7cc95c' : '#8fd36a', x, 0.35, z, g); b.scale.y = 0.75; }
    for (let i = 0; i < 22; i++) { const x = -5.8 + KC.rnd() * 11.6, z = -5.2 + KC.rnd() * 10.4; if (Math.hypot(x - 0.2, z - 0.6) < 2.6) continue; sph(T, 0.1, KC.pal.candy[i % 6], x, 0.08, z, g); }
    put(KC.water(T, 3.4, 2.4, '#8fd0f2'), g, 3.2, 0, 3.4); put(KC.lotus(T, 0.45), g, 3.6, 0.0, 3.6);
    const bench = new T.Group(); KC.box(T, 2.2, 0.16, 0.7, KC.pal.woodL, 0.06, bench, 0, 0.75, 0); KC.box(T, 2.2, 0.6, 0.12, KC.pal.woodL, 0.05, bench, 0, 1.15, -0.32); for (const x of [-0.9, 0.9]) KC.box(T, 0.14, 0.75, 0.6, KC.pal.woodD, 0.04, bench, x, 0.37, 0); put(bench, g, -1.4, 0, -2.6);
    return { g, noCast }; };
})();

/* ---------- v1.7 luck props + sets (Dec 2026, "คนโชคดีทำอะไรต่างจากเรา") ----------
   KC.newspaper(o): paper sheet facing +z, centred, o:{ w:1.1, h:0.8, msg:[line,...], msgC }; userData.draw((ctx,W,H) => ...) redraws the 768x560 page; KC.newsDraw(ctx,W,H,o) = default page.
   KC.banknote(c): generic 100 note lying flat (0.8 x 0.4). KC.clover(c): four-leaf clover facing +z (~0.9 tall). KC.rainCloud(): grey cloud + userData.tick(t) falling drops.
   KC.appleTree(s, n): tree with n apples (userData.apples). KC.peg(c): small pawn person (0.55 tall). KC.clipboard(). KC.umbrella(c, r). KC.bandage(ch, side): white band on a chibi forearm.
   Sets: KC.bankSet() -> { g, noCast, counter:[x,y,z] }, KC.lottoSet() -> { g, noCast, stall:[x,y,z] } */
(function () {
  const PI = Math.PI, TAU = PI * 2;
  const sph = (T, r, c, x, y, z, p) => KC.mesh(T, new T.SphereGeometry(r, 20, 14), typeof c === 'string' ? KC.mat(T, c) : c, x, y, z, p);
  const cyl = (T, r1, r2, h, c, x, y, z, p, seg) => KC.mesh(T, new T.CylinderGeometry(r1, r2, h, seg || 20), typeof c === 'string' ? KC.mat(T, c) : c, x, y, z, p);
  const put = (o, p, x, y, z, ry) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; p.add(o); return o; };
  const sign = (T, text, w, h, bg, fg, px) => { const tx = KC.tex(T, 512, Math.round(512 * h / w), (x, W, H) => { x.fillStyle = bg; x.fillRect(0, 0, W, H); x.fillStyle = fg; x.font = '800 ' + (px || Math.round(H * 0.62)) + 'px Kanit,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, W / 2, H / 2 + 4); });
    return KC.box(T, w, h, 0.14, KC.mat(T, '#ffffff', { map: tx }), 0.05); };
  KC.newsDraw = (x, W, H, o) => { o = o || {}; x.fillStyle = '#fffaf0'; x.fillRect(0, 0, W, H); x.fillStyle = '#5a4034'; x.font = '800 ' + Math.round(H * 0.1) + 'px Kanit,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(o.head || 'ข่าวเช้า', W / 2, H * 0.085);
    x.fillRect(W * 0.04, H * 0.155, W * 0.92, 5);
    const col = (cx, y0, y1, w) => { x.fillStyle = 'rgba(90,64,52,.32)'; for (let y = y0; y < y1; y += H * 0.036) x.fillRect(cx, y, w * (0.78 + 0.22 * Math.abs(Math.sin(y * 7.3 + cx))), H * 0.013); };
    const photo = (px, py, w, h, c) => { x.fillStyle = c; x.fillRect(px, py, w, h); x.fillStyle = 'rgba(255,255,255,.75)'; x.beginPath(); x.arc(px + w * 0.3, py + h * 0.38, h * 0.17, 0, TAU); x.fill(); x.beginPath(); x.moveTo(px, py + h); x.lineTo(px + w * 0.45, py + h * 0.5); x.lineTo(px + w * 0.7, py + h * 0.78); x.lineTo(px + w * 0.85, py + h * 0.6); x.lineTo(px + w, py + h); x.fill(); };
    if (o.msg) { photo(W * 0.05, H * 0.19, W * 0.26, H * 0.2, '#9fd3ff'); col(W * 0.35, H * 0.2, H * 0.39, W * 0.27); col(W * 0.66, H * 0.2, H * 0.39, W * 0.29);
      x.fillStyle = o.msgBg || '#ffe08a'; x.fillRect(W * 0.04, H * 0.43, W * 0.92, H * 0.53); x.strokeStyle = '#5a4034'; x.lineWidth = 6; x.strokeRect(W * 0.04, H * 0.43, W * 0.92, H * 0.53);
      x.fillStyle = o.msgC || '#d8432f'; const n = o.msg.length; o.msg.forEach((s, i) => { let px = Math.round(H * (n > 2 ? 0.125 : 0.17)); x.font = '800 ' + px + 'px Kanit,sans-serif'; const tw = x.measureText(s).width; if (tw > W * 0.86) { px = Math.floor(px * W * 0.86 / tw); x.font = '800 ' + px + 'px Kanit,sans-serif'; } x.fillText(s, W / 2, H * 0.43 + H * 0.53 * (i + 0.5) / n + 4); }); }
    else { photo(W * 0.05, H * 0.2, W * 0.4, H * 0.3, '#9fd3ff'); col(W * 0.5, H * 0.2, H * 0.5, W * 0.45); photo(W * 0.56, H * 0.56, W * 0.38, H * 0.36, '#ffc4a8'); col(W * 0.05, H * 0.56, H * 0.93, W * 0.46); } };
  KC.newspaper = (T, o) => { o = Object.assign({ w: 1.1, h: 0.8 }, o || {}); const g = new T.Group(), cv = document.createElement('canvas'); cv.width = 768; cv.height = Math.round(768 * o.h / o.w); const tx = new T.CanvasTexture(cv);
    KC.box(T, o.w, o.h, 0.03, '#f3ead8', 0.012, g, 0, 0, -0.012); const pl = KC.mesh(T, new T.PlaneGeometry(o.w * 0.97, o.h * 0.97), new T.MeshStandardMaterial({ map: tx, roughness: 0.9 }), 0, 0, 0.006, g);
    KC.box(T, 0.02, o.h * 0.96, 0.012, '#d8cdb8', 0.004, g, 0, 0, 0.008).visible = !o.msg;
    g.userData.draw = (fn) => { fn(cv.getContext('2d'), cv.width, cv.height); tx.needsUpdate = true; }; g.userData.draw((x, W, H) => KC.newsDraw(x, W, H, o)); g.userData.plane = pl; return g; };
  KC.banknote = (T, c) => { c = c || '#f2a0a0'; const g = new T.Group(), tx = KC.tex(T, 256, 128, (x, W, H) => { x.fillStyle = c; x.fillRect(0, 0, W, H); x.strokeStyle = '#fff6e8'; x.lineWidth = 8; x.strokeRect(10, 10, W - 20, H - 20); x.fillStyle = '#fff6e8'; x.beginPath(); x.arc(W * 0.28, H / 2, 30, 0, TAU); x.fill(); x.font = '800 62px Kanit,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('100', W * 0.67, H / 2 + 4); });
    const m = KC.mesh(T, new T.PlaneGeometry(0.78, 0.38), KC.mat(T, '#ffffff', { map: tx }), 0, 0.022, 0, g); m.rotation.x = -PI / 2; KC.box(T, 0.8, 0.02, 0.4, c, 0.008, g, 0, 0.01, 0); return g; };
  KC.clover = (T, c) => { c = c || '#5fbf4a'; const g = new T.Group(), m = KC.mat(T, c), m2 = KC.mat(T, '#4aa63a');
    for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + PI / 4, lf = new T.Group(); lf.position.set(Math.cos(a) * 0.2, 0.5 + Math.sin(a) * 0.2, 0); lf.rotation.z = a - PI / 2; g.add(lf); for (const s of [-1, 1]) { const b = sph(T, 0.15, m, s * 0.085, 0.05, 0, lf); b.scale.set(1, 1.1, 0.38); } const tip = sph(T, 0.12, m, 0, -0.07, 0, lf); tip.scale.set(1, 1, 0.38); }
    sph(T, 0.06, m2, 0, 0.5, 0.04, g); const st = cyl(T, 0.03, 0.035, 0.42, m2, 0.05, 0.14, 0, g, 8); st.rotation.z = 0.25; return g; };
  KC.rainCloud = (T) => { const g = new T.Group(), m = KC.mat(T, '#9aa6bd'), dm = KC.mat(T, '#6fb3ff', { roughness: 0.3 }), drops = [];
    [[0, 0, 0, 0.42], [0.4, -0.05, 0.05, 0.32], [-0.4, -0.04, -0.02, 0.33], [0.12, 0.24, -0.05, 0.3], [-0.16, 0.18, 0.08, 0.27]].forEach(([x, y, z, r]) => { const s = sph(T, r, m, x, y, z, g); s.scale.y = 0.85; s.userData.noCast = true; });
    for (let i = 0; i < 5; i++) { const d = sph(T, 0.05, dm, -0.42 + i * 0.21, -0.4, (i % 2) * 0.1 - 0.05, g); d.scale.y = 1.7; d.userData.noCast = true; drops.push(d); }
    g.userData.tick = (t) => drops.forEach((d, i) => { const k = (t * 1.3 + i * 0.37) % 1; d.position.y = -0.36 - k * 0.6; d.scale.setScalar(0.4 + 0.6 * Math.sin(k * PI)); d.scale.y *= 1.7; }); g.userData.tick(0); return g; };
  KC.appleTree = (T, s, n) => { s = s || 1; const g = KC.tree(T, s), ap = [], m = KC.mat(T, '#e8463c', { roughness: 0.5 });
    for (let i = 0; i < (n == null ? 7 : n); i++) { const th = 0.5 + (i % 3) * 0.45, ph = i * 2.4 + 0.4, r = 0.86 * s; const a = sph(T, 0.13 * s, m, Math.sin(th) * Math.cos(ph) * r, 1.75 * s + Math.cos(th) * r * 0.9, Math.abs(Math.sin(th) * Math.sin(ph)) * r, g); ap.push(a); }
    g.userData.apples = ap; return g; };
  KC.peg = (T, c) => { const g = new T.Group(), m = KC.mat(T, c || '#7aa7e8'); cyl(T, 0.09, 0.15, 0.3, m, 0, 0.15, 0, g, 14); sph(T, 0.13, '#f6cfb0', 0, 0.4, 0, g); g.userData.mat = m; return g; };
  KC.clipboard = (T) => { const g = new T.Group(); KC.box(T, 0.5, 0.68, 0.04, KC.pal.woodL, 0.02, g); KC.box(T, 0.42, 0.56, 0.02, '#fffaf0', 0.01, g, 0, -0.03, 0.025); KC.box(T, 0.2, 0.08, 0.05, '#9aa6b5', 0.02, g, 0, 0.3, 0.03);
    for (let i = 0; i < 4; i++) KC.box(T, 0.3, 0.02, 0.006, '#c9b8a6', 0.003, g, 0, 0.12 - i * 0.1, 0.038); return g; };
  KC.umbrella = (T, c, r) => { r = r || 1.6; const g = new T.Group(), tx = KC.tex(T, 256, 16, (x) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#fff6e8' : (c || '#7aa7e8'); x.fillRect(i * 32, 0, 32, 16); } });
    cyl(T, 0.05, 0.05, 3.4, '#cfd6df', 0, 1.7, 0, g, 8); cyl(T, 0.3, 0.34, 0.16, '#9aa6b5', 0, 0.08, 0, g, 14); KC.mesh(T, new T.ConeGeometry(r, 0.7, 16, 1, true), KC.mat(T, '#ffffff', { map: tx, side: T.DoubleSide }), 0, 3.3, 0, g); sph(T, 0.08, '#cfd6df', 0, 3.7, 0, g); return g; };
  KC.bandage = (T, ch, side) => { const arm = ch.userData['arm' + (side || 1)], b = cyl(T, 0.115, 0.115, 0.2, '#ffffff', 0, -0.3, 0, arm, 14); const x = KC.box(T, 0.1, 0.03, 0.03, '#e8463c', 0.01, arm, 0, -0.3, 0.115); const y = KC.box(T, 0.03, 0.1, 0.03, '#e8463c', 0.01, arm, 0, -0.3, 0.115); const g = [b, x, y]; g.forEach((m) => (m.visible = false)); return { show: (v) => g.forEach((m) => (m.visible = v)) }; };

  /* bank hall: room without window, counter with 2 glass booths along the back wall, queue posts; counter front at z ~ -2.6 */
  KC.bankSet = (T) => { const R = KC.room(T, { wall: '#dfe8f6', floor: '#e6d5bb', window: false, base: '#c9a57c' }), g = R.g;
    KC.box(T, 7.6, 1.5, 1.3, '#7aa7e8', 0.16, g, -1.6, 0.75, -3.6); KC.box(T, 7.8, 0.16, 1.5, '#fff6e8', 0.06, g, -1.6, 1.56, -3.6);
    for (const x of [-3.5, 0.3]) { const gl = KC.box(T, 3.2, 1.7, 0.08, KC.mat(T, '#e8f6ff', { transparent: true, opacity: 0.4, roughness: 0.1 }), 0.03, g, x, 2.5, -3.5); for (const s of [-1, 1]) KC.box(T, 0.12, 1.8, 0.14, '#fff6e8', 0.04, g, x + s * 1.62, 2.5, -3.5); KC.box(T, 3.36, 0.12, 0.14, '#fff6e8', 0.04, g, x, 3.4, -3.5); }
    put(sign(T, 'BANK', 4.4, 1.0, '#7aa7e8', '#ffffff'), g, -1.6, 6.2, -5.0); for (let i = 0; i < 3; i++) put(KC.coin(T), g, -2.5 + i * 0.9, 7.35, -5.02).scale.setScalar(0.9);
    const posts = [[-3.4, 0.6], [-1.2, 0.6], [1.0, 0.6]]; posts.forEach(([x, z]) => { cyl(T, 0.07, 0.07, 1.3, '#ffc94a', x, 0.65, z, g, 10); cyl(T, 0.24, 0.26, 0.1, '#ffc94a', x, 0.05, z, g, 16); sph(T, 0.12, '#ffc94a', x, 1.36, z, g); });
    for (let i = 0; i < 2; i++) { const r = cyl(T, 0.04, 0.04, 2.2, '#e8463c', posts[i][0] + 1.1, 1.14, 0.6, g, 8); r.rotation.z = PI / 2; }
    put(KC.plant(T, 0.9), g, 3.9, 0, -3.6); put(KC.piggy(T), g, 1.3, 1.64, -3.5, 0.4).scale.setScalar(0.8);
    R.counter = [-1.6, 1.64, -3.6]; return R; };
  /* lottery pavement: tiled base, pastel back wall, stall with rows of tickets, striped umbrella, ticket board, tree (no lamp: the front stays clear for crowds) */
  KC.lottoSet = (T) => { const g = new T.Group(), noCast = [];
    KC.box(T, 12.4, 0.8, 11.4, '#d8c6ae', 0.3, g, 0, -0.4, 0);
    const tile = KC.tex(T, 256, 256, (x) => { x.fillStyle = '#f1e6d6'; x.fillRect(0, 0, 256, 256); x.strokeStyle = 'rgba(160,120,80,.22)'; x.lineWidth = 4; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 256); x.moveTo(0, i * 64); x.lineTo(256, i * 64); x.stroke(); } }, [4, 4]);
    const fl = new T.Mesh(new T.PlaneGeometry(12, 11), KC.mat(T, '#ffffff', { map: tile })); fl.rotation.x = -PI / 2; fl.position.set(0, 0.005, 0); g.add(fl); noCast.push(fl);
    const back = KC.box(T, 12, 5.2, 0.8, '#fff0c9', 0.2, g, 0, 2.6, -5.3); noCast.push(back); KC.box(T, 12.2, 0.4, 1.0, '#ffb36b', 0.12, g, 0, 5.3, -5.3);
    put(sign(T, 'ลอตเตอรี่', 4.6, 1.0, '#e8463c', '#fff6e8'), g, -1.8, 4.1, -4.86);
    const stall = put(KC.stall(T, '#ff9fb2'), g, -1.8, 0, -2.9); stall.scale.setScalar(1.25);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const tk = KC.ticket(T, { num: String(100000 + ((r * 4 + i) * 137911) % 899999), c: i % 2 ? '#ffe9b8' : '#d9ecff' }); tk.scale.setScalar(0.62); tk.rotation.x = -1.1; put(tk, g, -2.85 + i * 0.7, 1.42, -3.1 + r * 0.5); }
    put(KC.umbrella(T, '#7aa7e8', 2.0), g, 0.6, 0, -3.6);
    const bd = new T.Group(); KC.box(T, 2.0, 2.6, 0.12, KC.pal.woodL, 0.05, bd, 0, 1.6, 0); for (let r = 0; r < 4; r++) for (let i = 0; i < 2; i++) { const tk = KC.ticket(T, { num: String(200000 + ((r * 2 + i) * 91373) % 799999), c: (r + i) % 2 ? '#ffd5e1' : '#e3f4d4' }); tk.scale.setScalar(0.85); put(tk, bd, -0.45 + i * 0.9, 2.5 - r * 0.58, 0.09); }
    for (const x of [-0.8, 0.8]) KC.box(T, 0.1, 0.5, 0.1, KC.pal.woodD, 0.03, bd, x, 0.2, -0.1); bd.rotation.x = -0.12; put(bd, g, 3.6, 0, -3.9, -0.25);
    put(KC.tree(T, 1.15), g, -5.2, 0, -3.6); put(KC.plant(T, 0.8), g, 5.4, 0, -1.0);
    return { g, noCast, stall: [-1.8, 1.42, -2.9] }; };
})();

/* ---------- v1.8 (Dec 2026, "ฉันคือใคร"): suttas props + sets ----------
   KC.monkey(T): clay monkey facing +z, origin at its shoulders' centre; userData.arm1 / arm-1 pivots (rotation.z; PI = straight up), armL 0.95, head, tail.
   KC.mara(T): cute lavender Mara (chibi: setExpr/tick like the cast). KC.blank(T, s, c): faceless clay doll (no chibi API), userData.head.
   KC.reflect(T, w, h): standing arched mirror whose glass holds a flattened faceless doll; userData.doll.
   KC.chariot(T): wooden chariot heading +x, wheels on the floor; userData.parts[{ o, home:Vector3, name }], .pin (golden linchpin on the +z wheel), .wheels, .explode(k, i?) k 0 = assembled .. 1 = apart.
   KC.bananaTree(T, s): userData.shells (outer -> inner trunk sheaths), .crown. KC.foam(T, n, r): lump of foam, userData.balls. KC.bubble(T, r): clear bubble.
   KC.hoe, KC.sack, KC.potBig(c), KC.cracker(T): round rice cracker in two pieces, userData.big / .small.
   Sets: KC.deerParkSet, KC.forestSet (userData.grips = [x,y,z] twig tips along x), KC.riverSet, KC.andhaSet (dark quiet wood), KC.porchSet (Thai wooden porch) -> { g, noCast, ... } */
(function () {
  const PI = Math.PI, TAU = PI * 2;
  const sph = (T, r, c, x, y, z, p) => KC.mesh(T, new T.SphereGeometry(r, 22, 16), typeof c === 'string' ? KC.mat(T, c) : c, x, y, z, p);
  const cyl = (T, r1, r2, h, c, x, y, z, p, seg) => KC.mesh(T, new T.CylinderGeometry(r1, r2, h, seg || 20), typeof c === 'string' ? KC.mat(T, c) : c, x, y, z, p);
  const put = (o, p, x, y, z, ry) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; p.add(o); return o; };

  KC.monkey = (T, c) => { const g = new T.Group(), ud = g.userData, fur = KC.mat(T, c || '#a9744a'), lt = KC.mat(T, '#f6d9b4'), eye = KC.mat(T, '#2b2024', { roughness: 0.3 });
    const b = sph(T, 0.4, fur, 0, -0.38, 0, g); b.scale.set(0.95, 1.15, 0.85); const bl = sph(T, 0.3, lt, 0, -0.42, 0.16, g); bl.scale.set(0.9, 1.1, 0.75);
    const hd = new T.Group(); hd.position.set(0, 0.36, 0.12); g.add(hd); ud.head = hd; sph(T, 0.46, fur, 0, 0, 0, hd);
    for (const s of [-1, 1]) { const e = sph(T, 0.18, fur, s * 0.47, 0.04, -0.04, hd); e.scale.z = 0.55; const ei = sph(T, 0.11, lt, s * 0.48, 0.04, 0.05, hd); ei.scale.z = 0.5; const f = sph(T, 0.2, lt, s * 0.14, 0.07, 0.3, hd); f.scale.z = 0.75; sph(T, 0.062, eye, s * 0.15, 0.08, 0.445, hd); }
    const mz = sph(T, 0.24, lt, 0, -0.15, 0.3, hd); mz.scale.set(1.15, 0.75, 0.8); sph(T, 0.035, eye, 0, -0.07, 0.49, hd); const mo = KC.mesh(T, new T.TorusGeometry(0.09, 0.016, 8, 18, PI), eye, 0, -0.17, 0.485, hd); mo.rotation.z = PI; sph(T, 0.14, fur, 0, 0.45, -0.02, hd);
    for (const s of [-1, 1]) { const a = new T.Group(); a.position.set(s * 0.3, -0.08, 0); g.add(a); ud['arm' + s] = a; sph(T, 0.12, fur, 0, 0, 0, a); cyl(T, 0.1, 0.085, 0.86, fur, 0, -0.43, 0, a, 14); sph(T, 0.12, lt, 0, -0.92, 0, a);
      const l = new T.Group(); l.position.set(s * 0.2, -0.72, 0.02); l.rotation.z = s * 0.25; g.add(l); ud['leg' + s] = l; cyl(T, 0.1, 0.08, 0.5, fur, 0, -0.22, 0, l, 14); const ft = sph(T, 0.12, lt, 0, -0.48, 0.06, l); ft.scale.set(0.9, 0.65, 1.4); }
    const tp = []; for (let i = 0; i <= 14; i++) { const u = i / 14; tp.push(new T.Vector3(0.15 * Math.sin(u * 5), -0.62 - 0.35 * u + 0.75 * u * u, -0.3 - 0.75 * u + 0.2 * u * u)); } const tl = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(tp), 30, 0.055, 8, false), fur); g.add(tl); ud.tail = tl; ud.armL = 0.92; return g; };

  KC.mara = (T, o) => { const ch = KC.cast(T, 'dad', Object.assign({ skin: '#b9a0dc', hair: '#4a2f63', brow: '#4a2f63', browTilt: 5, top: '#6b4590', bottom: '#4a2f63', shoes: '#3a2450', longSleeve: true, mouth: 'smirk', blush: false, scale: 1.32 }, o || {}));
    const hs = ch.userData.headSpace, hm = KC.mat(T, '#ffd9a0'); for (const s of [-1, 1]) { const h = KC.mesh(T, new T.ConeGeometry(0.12, 0.42, 14), hm, s * 0.42, 0.78, 0.08, hs); h.rotation.z = -s * 0.42; }
    const cr = KC.crown(T); cr.scale.setScalar(0.7); cr.position.set(0, 0.68, 0); ch.userData.headSpace.add(cr);
    const cp = KC.mesh(T, new T.CylinderGeometry(0.42, 0.86, 1.15, 26, 1, true, PI * 0.5, PI), KC.mat(T, '#8a3f6b', { side: T.DoubleSide }), 0, 0.72, -0.06, ch); cp.rotation.y = 0; return ch; };

  KC.blank = (T, s, c) => { const g = new T.Group(), m = KC.mat(T, c || '#cfc4b8'); g.scale.setScalar(s || 1.1);
    for (const k of [-1, 1]) { cyl(T, 0.12, 0.13, 0.22, m, k * 0.17, 0.14, 0, g, 14); const sh = sph(T, 0.16, m, k * 0.18, 0.08, 0.06, g); sh.scale.set(1, 0.62, 1.35); const a = cyl(T, 0.105, 0.09, 0.46, m, k * 0.5, 0.62, 0.04, g, 14); a.rotation.z = k * 0.5; sph(T, 0.115, m, k * 0.62, 0.4, 0.04, g); }
    const b = sph(T, 0.46, m, 0, 0.62, 0, g); b.scale.set(1.02, 1, 0.9); const h = sph(T, 0.72, m, 0, 1.55, 0, g); h.scale.set(1.08, 0.95, 1); const tf = sph(T, 0.13, m, 0.04, 2.28, 0, g); tf.scale.set(0.7, 1.2, 0.7); g.userData.head = h; return g; };

  KC.reflect = (T, w, h, o) => { o = o || {}; w = w || 3.0; h = h || 4.4; const g = new T.Group(), a = [-w / 2, w / 2, 0.25, h - w / 2];
    const gl = new T.Mesh(new T.ShapeGeometry(KC.arch(new T.Shape(), a[0], a[1], a[2], a[3]), 28), KC.mat(T, '#cfe6fb', { roughness: 0.2 })); gl.position.z = 0.04; gl.userData.noCast = true; g.add(gl);
    const bk = new T.Mesh(new T.ShapeGeometry(KC.arch(new T.Shape(), a[0] - 0.1, a[1] + 0.1, a[2] - 0.1, a[3]), 28), KC.mat(T, KC.pal.woodD, { side: T.DoubleSide })); bk.position.z = 0; g.add(bk);
    const fr = KC.archFrame(T, a, 0.22, o.frame || '#ffc94a'); g.add(fr); for (const s of [-1, 1]) { KC.box(T, 0.5, 0.25, 1.1, KC.pal.woodD, 0.1, g, s * (w / 2 - 0.1), 0.125, 0.1); }
    const hl = KC.box(T, 0.14, h * 0.3, 0.015, KC.mat(T, '#ffffff', { roughness: 0.2, transparent: true, opacity: 0.8 }), 0.005, g, -w * 0.33, h * 0.6, 0.07); hl.rotation.z = -0.35;
    const d = KC.blank(T, 1.18, '#b9aea6'); d.scale.z *= 0.16; d.position.set(0.05, 0.45, 0.1); d.traverse((m) => { if (m.isMesh) m.userData.noCast = true; }); g.add(d); g.userData.doll = d; return g; };

  KC.chariot = (T) => { const g = new T.Group(), ud = g.userData, wd = KC.mat(T, '#c98a5a'), wd2 = KC.mat(T, '#b97a4c'), red = KC.mat(T, '#d9604a'), gd = KC.mat(T, '#ffc94a', { roughness: 0.45, emissive: '#5a3a00', emissiveIntensity: 0.15 });
    const R = 0.95, parts = []; const part = (name, x, y, z, out, spin) => { const o = new T.Group(); o.position.set(x, y, z); g.add(o); parts.push({ o, name, home: new T.Vector3(x, y, z), out: new T.Vector3(...out), spin: spin || [0, 0, 0] }); return o; };
    const wheel = (z, out) => { const o = part('ล้อ', 0, R, z, out, [0, 0, 1.2]); const s = new T.Group(); o.add(s); KC.mesh(T, new T.TorusGeometry(R - 0.1, 0.1, 14, 48), wd2, 0, 0, 0, s); KC.mesh(T, new T.TorusGeometry(R - 0.02, 0.05, 10, 48), red, 0, 0, 0, s);
      for (let i = 0; i < 4; i++) { const k = cyl(T, 0.045, 0.045, (R - 0.1) * 2, wd, 0, 0, 0, s, 10); k.rotation.z = i / 4 * PI; } const hb = cyl(T, 0.17, 0.17, 0.26, gd, 0, 0, 0, s, 20); hb.rotation.x = PI / 2; o.userData.spin = s; return o; };
    const w1 = wheel(1.15, [0.0, 0.25, 0.7]), w2 = wheel(-1.15, [1.5, 2.2, -0.4]);
    const ax = part('เพลา', 0, R, 0, [-0.5, 3.1, 0], [0, 0.9, 0.3]); const ac = cyl(T, 0.085, 0.085, 2.75, wd2, 0, 0, 0, ax, 14); ac.rotation.x = PI / 2;
    const bd = part('ตัวรถ', 0, R + 0.2, 0, [0.1, 1.25, -0.3], [0, 0.35, 0.12]); KC.box(T, 1.9, 0.18, 1.7, wd, 0.07, bd, 0, 0, 0); KC.box(T, 0.16, 0.95, 1.7, red, 0.07, bd, 0.85, 0.5, 0); for (const s of [-1, 1]) { KC.box(T, 1.7, 0.6, 0.14, red, 0.06, bd, 0.05, 0.34, s * 0.78); KC.box(T, 1.75, 0.1, 0.18, gd, 0.04, bd, 0.05, 0.66, s * 0.78); } KC.box(T, 0.2, 0.1, 1.75, gd, 0.04, bd, 0.85, 1.0, 0);
    const pl = part('งอน', 1.9, R + 0.2, 0, [0.9, -0.4, 1.0], [0, -0.3, 0.2]); const pc = cyl(T, 0.07, 0.085, 2.2, wd, 0, 0.08, 0, pl, 12); pc.rotation.z = PI / 2 + 0.08;
    const yk = part('แอก', 2.95, R + 0.36, 0, [0.5, 0.45, -0.3], [0.4, 0.6, 0]); const yc = cyl(T, 0.08, 0.08, 1.7, wd2, 0, 0, 0, yk, 12); yc.rotation.x = PI / 2; for (const s of [-1, 1]) { const u = KC.mesh(T, new T.TorusGeometry(0.22, 0.05, 10, 22, PI), gd, 0, -0.02, s * 0.5, yk); u.rotation.set(0, PI / 2, PI); }
    const fl = part('ธง', -0.8, R + 0.25, -0.6, [1.3, 3.2, -0.4], [0, 0, 0.35]); cyl(T, 0.04, 0.04, 2.1, wd2, 0, 1.05, 0, fl, 8); const cl = KC.mesh(T, new T.ConeGeometry(0.28, 0.85, 3), KC.mat(T, '#ffb36b'), -0.46, 1.82, 0, fl); cl.rotation.z = PI / 2; cl.scale.z = 0.25; sph(T, 0.08, gd, 0, 2.14, 0, fl);
    const pn = part('ลิ่มสลัก', 0, R, 1.38, [-0.9, 0.1, 0.8], [0, 0, 1.0]); cyl(T, 0.05, 0.035, 0.5, gd, 0, 0, 0, pn, 12); sph(T, 0.095, gd, 0, 0.27, 0, pn);
    Object.assign(ud, { parts, pin: pn, wheels: [w1, w2], R, set: (i, k, t) => { const p = parts[i]; p.o.position.copy(p.home).addScaledVector(p.out, k); if (k > 0.01) p.o.position.y += 0.08 * Math.sin((t || 0) * 1.6 + i * 1.3) * k; p.o.rotation.set(p.spin[0] * k, p.spin[1] * k, p.spin[2] * k); }, roll: (a) => [w1, w2].forEach((w) => (w.userData.spin.rotation.z = a)) }); return g; };

  KC.bananaTree = (T, s) => { s = s || 1; const g = new T.Group(), sh = [], C = ['#8cc46a', '#b6dc8e', '#d3ebb0', '#eef7d8']; C.forEach((c, i) => { const o = new T.Group(); cyl(T, (0.4 - i * 0.09) * s, (0.52 - i * 0.11) * s, 2.6 * s, c, 0, 1.3 * s, 0, o, 26); g.add(o); sh.push(o); });
    const cr = new T.Group(); cr.position.y = 2.6 * s; g.add(cr); const lm = KC.mat(T, '#6cbb52'), lm2 = KC.mat(T, '#8fd36a'); for (let i = 0; i < 8; i++) { const p = new T.Group(); p.rotation.y = i / 8 * TAU + 0.2; const pts = []; for (let k = 0; k <= 8; k++) { const u = k / 8; pts.push(new T.Vector3(0, 0.95 * u * s - 1.15 * u * u * s, 1.75 * u * s)); } const cv = new T.CatmullRomCurve3(pts); for (let k = 0; k < 7; k++) { const u = (k + 0.7) / 8, q = cv.getPoint(u), tg = cv.getTangent(u); const b = KC.box(T, (0.2 + 0.42 * Math.sin(u * PI * 0.95)) * s * 1.3, 0.05 * s, 0.3 * s, i % 2 ? lm : lm2, 0.024 * s, p, q.x, q.y, q.z); b.rotation.x = -Math.atan2(tg.y, tg.z); } cr.add(p); }
    g.userData.shells = sh; g.userData.crown = cr; return g; };
  KC.foam = (T, n, r) => { r = r || 0.9; const g = new T.Group(), L = [], m = KC.mat(T, '#ffffff', { roughness: 0.5, emissive: '#dcefff', emissiveIntensity: 0.28 }), m2 = KC.mat(T, '#e8f4ff', { roughness: 0.5, emissive: '#cfe8ff', emissiveIntensity: 0.28 }); for (let i = 0; i < (n || 46); i++) { const a = KC.rnd() * TAU, u = Math.sqrt(KC.rnd()), h = KC.rnd(); const x = Math.cos(a) * u * r * 1.3, z = Math.sin(a) * u * r, y = h * r * 0.95 * (1 - u * 0.75); const b = sph(T, (0.16 + KC.rnd() * 0.2) * r, i % 3 ? m : m2, x, y + 0.1, z, g); b.userData.d = KC.rnd(); L.push(b); } g.userData.balls = L; return g; };
  KC.bubble = (T, r) => { const g = new T.Group(); const b = KC.mesh(T, new T.SphereGeometry(r || 0.8, 36, 26), new T.MeshStandardMaterial({ color: '#bfe6ff', transparent: true, opacity: 0.45, roughness: 0.08, metalness: 0.1, depthWrite: false }), 0, 0, 0, g); const h = KC.mesh(T, new T.SphereGeometry((r || 0.8) * 0.2, 14, 10), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9 }), -(r || 0.8) * 0.4, (r || 0.8) * 0.45, (r || 0.8) * 0.62, g); h.scale.set(1.3, 0.8, 0.5); return g; };
  KC.hoe = (T) => { const g = new T.Group(); cyl(T, 0.05, 0.05, 1.9, KC.pal.wood, 0, 0.2, 0, g, 10); const b = KC.box(T, 0.42, 0.08, 0.5, '#8c93a3', 0.03, g, 0, 1.12, 0.24); b.rotation.x = 0.5; return g; };
  KC.sack = (T) => { const g = new T.Group(), m = KC.mat(T, '#d9b98a'); const b = sph(T, 0.5, m, 0, 0.45, 0, g); b.scale.set(1, 0.95, 0.9); cyl(T, 0.24, 0.16, 0.24, m, 0, 0.98, 0, g, 16); const r = KC.mesh(T, new T.TorusGeometry(0.17, 0.045, 8, 22), KC.mat(T, '#c0573e'), 0, 0.9, 0, g); r.rotation.x = PI / 2; const c = KC.coin(T); c.position.set(0.1, 0.5, 0.45); c.scale.setScalar(0.75); g.add(c); return g; };
  KC.potBig = (T, c) => { const g = new T.Group(), m = KC.mat(T, c || '#c9774c'); const b = sph(T, 0.6, m, 0, 0.5, 0, g); b.scale.set(1, 0.85, 1); cyl(T, 0.34, 0.4, 0.28, m, 0, 0.98, 0, g, 26); const r = KC.mesh(T, new T.TorusGeometry(0.36, 0.07, 10, 28), m, 0, 1.12, 0, g); r.rotation.x = PI / 2; cyl(T, 0.31, 0.31, 0.03, '#4a2f22', 0, 1.12, 0, g, 24); const bd = KC.mesh(T, new T.TorusGeometry(0.585, 0.035, 8, 36), KC.mat(T, '#ffd166'), 0, 0.55, 0, g); bd.rotation.x = PI / 2; return g; };
  KC.cracker = (T) => { const g = new T.Group(), m = KC.mat(T, '#f0c987'), mk = (a0, len) => { const o = new T.Group(); const s = new T.Shape(); s.moveTo(0, 0); s.absarc(0, 0, 0.5, a0, a0 + len, false); s.lineTo(0, 0); const e = new T.Mesh(new T.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 26 }), m); o.add(e); for (let i = 0; i < Math.round(len * 5); i++) { const a = a0 + len * KC.rnd(), r = 0.12 + 0.32 * KC.rnd(); sph(T, 0.035, i % 2 ? '#8d5531' : '#fff1d0', Math.cos(a) * r, Math.sin(a) * r, 0.13, o); } g.add(o); return o; };
    g.userData.big = mk(-0.9, PI * 1.28); g.userData.small = mk(-0.9 + PI * 1.28, PI * 0.72); return g; };

  /* Isipatana: grass island, ring of trees at the back, two deer, low stone seat */
  KC.deerParkSet = (T) => { const g = new T.Group(); put(KC.skyIsle(T, 14.5, 12.5), g, 0, 0, 0);
    [[-5.8, -4.4, 1.35], [-3.2, -5.0, 1.6], [0.2, -5.2, 1.4], [3.4, -4.9, 1.65], [5.8, -3.6, 1.3], [-6.2, -0.8, 1.1], [6.3, 0.6, 1.0]].forEach(([x, z, s]) => put(KC.tree(T, s), g, x, 0, z));
    KC.box(T, 2.9, 0.6, 2.3, '#e8d9b8', 0.2, g, 0, 0.3, -2.0); const deer = [[-5.2, 2.9, 0.8], [5.0, 3.6, -0.7]].map(([x, z, r]) => put(KC.deer(T), g, x, 0, z, r));
    for (let i = 0; i < 16; i++) { const a = KC.rnd() * TAU, r = 4.6 + KC.rnd() * 1.4; sph(T, 0.09, KC.pal.candy[i % 6], Math.cos(a) * r, 0.07, Math.sin(a) * r * 0.85, g); } return { g, noCast: [], deer, seat: [0, 0.6, -1.9] }; };
  /* deep forest for the monkey: tall trunks at the back, one bough per trunk reaching to the front at y 6.2 */
  KC.forestSet = (T) => { const g = new T.Group(), grips = [], step = 1.5; put(KC.skyIsle(T, 14.5, 11, { grass: '#8ccb63' }), g, 0, 0, 0);
    for (let i = 0; i < 6; i++) { const x = -3.75 + i * step, z = -2.6 - (i % 2) * 0.7; cyl(T, 0.26, 0.4, 8.2, i % 2 ? '#9a6440' : '#8a5838', x, 4.1, z, g, 14); for (const [dx, dy, dz, r] of [[0, 8.5, 0, 1.25], [0.7, 8.0, 0.4, 0.85], [-0.7, 8.1, 0.2, 0.9]]) sph(T, r, (i + (r > 1 ? 1 : 0)) % 2 ? '#7cc95c' : '#6cbb52', x + dx, dy, z + dz, g);
      const L = 0.9 - z, b = cyl(T, 0.085, 0.14, L, '#9a6440', x, 5.9, z + L / 2, g, 10); b.rotation.x = PI / 2; sph(T, 0.12, '#9a6440', x, 5.9, 0.9, g); for (const [lx, ly, lz] of [[0.22, 0.22, 0.2], [-0.22, 0.26, 0.05], [0, 0.34, -0.25]]) { const lf = KC.leaf(T, ['#8fd36a', '#a8e07a', '#7cc95c'][i % 3]); lf.scale.setScalar(0.6); lf.position.set(x + lx, 5.95 + ly, 0.9 + lz); lf.rotation.z = -lx * 3; g.add(lf); } grips.push([x, 5.82, 0.9]); }
    [[-6.0, -1.8, 1.2], [6.1, -2.2, 1.2], [-6.2, 2.4, 0.8], [6.3, 2.2, 0.8]].forEach(([x, z, s]) => put(KC.tree(T, s), g, x, 0, z)); for (let i = 0; i < 9; i++) { const b = sph(T, 0.45 + 0.25 * KC.rnd(), i % 2 ? '#7cc95c' : '#6cbb52', -5 + i * 1.25, 0.25, -1.5 - KC.rnd() * 0.8, g); b.scale.y = 0.7; }
    const m = put(KC.moon(T, 0.9), g, 5.4, 10.2, -4.5); m.visible = false; return { g, noCast: [], grips, step, moon: m }; };
  /* Ganges bank: grass at the back, water along the front, sand patch on the right */
  KC.riverSet = (T) => { const g = new T.Group(); put(KC.skyIsle(T, 14.5, 12), g, 0, 0, 0); const w = put(KC.water(T, 14.0, 3.9, '#7cc4f2'), g, 0, 0, 3.85); w.position.y = -0.08;
    const bank = KC.box(T, 14.3, 0.16, 0.5, '#f3dcae', 0.07, g, 0, 0.02, 1.75); const sand = cyl(T, 2.5, 2.6, 0.12, '#f6dfb0', 3.9, 0.03, -2.4, g, 40); sand.scale.z = 0.85;
    [[-6.0, -4.4, 1.3], [-3.6, -5.0, 1.1], [6.4, -5.0, 1.0]].forEach(([x, z, s]) => put(KC.tree(T, s), g, x, 0, z)); [[-6.3, 2.4], [6.4, 2.5], [-5.2, 5.2]].forEach(([x, z], i) => { const r = KC.rock(T, 0.32 + 0.07 * i); r.position.set(x, 0, z); g.add(r); }); put(KC.lotus(T, 0.42), g, -4.4, -0.02, 4.2); put(KC.lotus(T, 0.32), g, 5.2, -0.02, 4.8);
    return { g, noCast: [bank], water: w }; };
  /* Andhavana: quiet dark-green wood, big tree with roots at the back left */
  KC.andhaSet = (T) => { const g = new T.Group(); put(KC.skyIsle(T, 14.5, 12, { grass: '#7fb98a', soil: '#8a6a78', soil2: '#755a6a' }), g, 0, 0, 0);
    const bt = new T.Group(); cyl(T, 0.5, 0.75, 3.6, '#7a5a52', 0, 1.8, 0, bt, 16); for (let i = 0; i < 5; i++) { const a = -0.6 + i * 0.75, r = cyl(T, 0.1, 0.2, 1.3, '#7a5a52', Math.sin(a) * 0.85, 0.16, Math.cos(a) * 0.85, bt, 10); r.rotation.set(Math.cos(a) * 1.25, 0, -Math.sin(a) * 1.25); } [[0, 4.6, 0, 1.7], [-1.4, 4.0, 0.2, 1.25], [1.4, 4.1, 0, 1.3], [0.4, 5.5, -0.4, 1.2], [-0.4, 4.5, 1.0, 1.05]].forEach(([x, y, z, r], i) => sph(T, r, i % 2 ? '#5fa377' : '#6fb088', x, y, z, bt)); put(bt, g, -3.4, 0, -3.0);
    [[-6.2, -4.6, 1.5], [-0.4, -5.0, 1.6], [2.0, -4.8, 1.4], [4.4, -5.0, 1.6], [6.3, -3.6, 1.35], [-6.4, -0.6, 1.2]].forEach(([x, z, s], i) => { const t = new T.Group(); cyl(T, 0.18 * s, 0.26 * s, 2.0 * s, '#7a5a52', 0, 1.0 * s, 0, t, 12); sph(T, 0.95 * s, i % 2 ? '#5fa377' : '#6fb088', 0, 2.4 * s, 0, t); put(t, g, x, 0, z); });
    for (let i = 0; i < 6; i++) { const m = new T.Group(), s = 0.6 + 0.4 * KC.rnd(); cyl(T, 0.07 * s, 0.09 * s, 0.3 * s, '#fff3e0', 0, 0.15 * s, 0, m, 10); const c = KC.mesh(T, new T.SphereGeometry(0.22 * s, 18, 10, 0, TAU, 0, PI / 2), KC.mat(T, i % 2 ? '#c9a6ff' : '#ff9fb2'), 0, 0.28 * s, 0, m); c.scale.y = 0.8; put(m, g, [-5.6, -4.9, 5.6, 6.1, -2.0, 5.0][i], 0, [1.6, 2.6, 2.2, 1.0, 4.9, 4.2][i]); }
    return { g, noCast: [], tree: [-3.4, 0, -3.0] }; };
  /* Thai wooden porch at the kids' grandfather's house: deck, house wall with door + window, railing, rice field and palms behind */
  KC.porchSet = (T) => { const g = new T.Group(), noCast = [], P = KC.pal; KC.box(T, 15.5, 0.5, 13.5, '#a9d977', 0.2, g, 0, -1.35, -0.4); for (const x of [-5.2, 0, 5.2]) for (const z of [-4, 4.2]) cyl(T, 0.18, 0.2, 1.2, P.woodD, x, -0.7, z, g, 12);
    const ft = KC.tex(T, 256, 256, (x) => { x.fillStyle = '#d39a66'; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? 'rgba(255,230,190,.12)' : 'rgba(120,60,20,.06)'; x.fillRect(0, i * 32, 256, 32); x.fillStyle = 'rgba(110,60,25,.28)'; x.fillRect(0, i * 32, 256, 3); } }, [1, 2]); KC.box(T, 11.8, 0.3, 10.4, P.wood, 0.1, g, 0, -0.16, 0); const fl = new T.Mesh(new T.PlaneGeometry(11.6, 10.2), KC.mat(T, '#ffffff', { map: ft })); fl.rotation.x = -PI / 2; fl.position.y = 0.004; g.add(fl); noCast.push(fl);
    const wl = KC.box(T, 7.6, 5.6, 0.4, '#e3b27e', 0.1, g, -2.0, 2.8, -4.9); noCast.push(wl); for (let i = 0; i < 7; i++) noCast.push(KC.box(T, 7.5, 0.05, 0.06, '#c98f5c', 0.02, g, -2.0, 0.75 + i * 0.75, -4.68)); KC.box(T, 1.7, 3.4, 0.16, '#8a5838', 0.06, g, -0.1, 1.7, -4.62); KC.box(T, 1.4, 3.1, 0.1, '#5f3d2a', 0.05, g, -0.1, 1.6, -4.55); KC.box(T, 2.0, 1.5, 0.14, '#fff3e0', 0.06, g, -3.6, 2.9, -4.62); KC.box(T, 1.7, 1.2, 0.1, KC.mat(T, '#ffe2a0', { emissive: '#ffcf70', emissiveIntensity: 0.45 }), 0.04, g, -3.6, 2.9, -4.56);
    const rf = KC.box(T, 8.8, 0.3, 2.6, '#c0573e', 0.1, g, -2.0, 6.0, -4.3); rf.rotation.x = 0.35; noCast.push(rf);
    for (let i = 0; i < 6; i++) cyl(T, 0.07, 0.07, 1.2, P.woodD, -5.7, 0.6, -3.6 + i * 1.5, g, 10); KC.box(T, 0.18, 0.14, 8.6, P.woodL, 0.05, g, -5.7, 1.22, 0); for (let i = 0; i < 3; i++) cyl(T, 0.07, 0.07, 1.2, P.woodD, 2.6 + i * 1.5, 0.6, -4.9, g, 10); KC.box(T, 3.6, 0.14, 0.18, P.woodL, 0.05, g, 4.0, 1.22, -4.9);
    const palm = (x, z, h) => { const p = new T.Group(); cyl(T, 0.14, 0.22, h, '#a9764a', 0, h / 2, 0, p, 12); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, l = KC.box(T, 0.42, 0.07, 1.8, i % 2 ? '#6cbb52' : '#7cc95c', 0.03, p, Math.sin(a) * 0.8, h + 0.05, Math.cos(a) * 0.8); l.rotation.set(0.4, a, 0, 'YXZ'); } put(p, g, x, -1.1, z); }; palm(4.6, -6.4, 5.6); palm(6.8, -5.0, 4.6); palm(-7.0, -4.6, 5.0);
    const mat_ = KC.box(T, 4.6, 0.06, 3.2, '#e8d4a2', 0.03, g, 0.2, 0.04, 1.0); KC.box(T, 4.7, 0.05, 0.22, '#d9604a', 0.02, g, 0.2, 0.05, 2.6); KC.box(T, 4.7, 0.05, 0.22, '#d9604a', 0.02, g, 0.2, 0.05, -0.6); put(KC.plant(T, 0.85), g, 4.9, 0, -3.8); put(KC.cat(T), g, -4.2, 0, 2.6, 0.9).scale.setScalar(1.15);
    return { g, noCast }; };
})();

/* ---------- v1.10 time props + set (Dec 2026, "ทำไมปีนี้ผ่านไปเร็วจัง") ----------
   KC.sliceCake(n, o): round cake (r 1.35, top y 0.9) cut in n equal slices; userData.piece = the loose slice (move it with .userData.out(k)). o:{ r, c, pc }
   KC.bigCal(): standing tear-off calendar (2.5 x 3.3, faces +z); userData.set(month, day). KC.calPage(txt): one loose page.
   KC.bigClock(r): standing round clock, userData.set(hours) moves the hands. KC.snail(c). KC.growChart(): height chart board (4.0 tall), userData.mark(i, y, text).
   KC.paperStack(n). KC.miniDay(c) / KC.miniBeach(): 1.9-wide mini dioramas (userData.car). KC.palm(s). KC.helmet(c). KC.partyHat(c) (both parented to a chibi headSpace).
   Set: KC.dropSet() -> { g, noCast, top:[x,y,z] (standing spot on the platform), net:[x,y,z], netMesh } drop tower with a safety net. */
(function () {
  const PI = Math.PI, TAU = PI * 2;
  const M = (T, c) => (typeof c === 'string' ? KC.mat(T, c) : c);
  const sph = (T, r, c, x, y, z, p) => KC.mesh(T, new T.SphereGeometry(r, 20, 14), M(T, c), x, y, z, p);
  const cyl = (T, r1, r2, h, c, x, y, z, p, seg) => KC.mesh(T, new T.CylinderGeometry(r1, r2, h, seg || 24), M(T, c), x, y, z, p);
  const put = (o, p, x, y, z, ry) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; p.add(o); return o; };
  const wedge = (T, r, h, a0, a1, side, top, inside) => { const g = new T.Group(), len = a1 - a0, seg = Math.max(2, Math.ceil(len / TAU * 64));
    const ly = [[0, h * 0.42, side], [h * 0.42, h * 0.5, '#fff6e8'], [h * 0.5, h * 0.88, side], [h * 0.88, h, top]];
    ly.forEach(([y0, y1, c]) => { const m = KC.mesh(T, new T.CylinderGeometry(r, r, y1 - y0, seg, 1, false, a0, len), M(T, c), 0, (y0 + y1) / 2, 0, g); m.userData.y = y0; });
    for (const a of [a0, a1]) { const f = KC.mesh(T, new T.PlaneGeometry(r, h * 0.88), KC.mat(T, inside || '#ffe3b0', { side: T.DoubleSide }), Math.sin(a) * r / 2, h * 0.44, Math.cos(a) * r / 2, g); f.rotation.y = a - PI / 2; const cr = KC.mesh(T, new T.PlaneGeometry(r, h * 0.09), KC.mat(T, '#fff6e8', { side: T.DoubleSide }), Math.sin(a) * r / 2, h * 0.46, Math.cos(a) * r / 2, g); cr.rotation.y = a - PI / 2; cr.translateZ(a === a0 ? -0.004 : 0.004); const ic = KC.mesh(T, new T.PlaneGeometry(r, h * 0.12), KC.mat(T, top, { side: T.DoubleSide }), Math.sin(a) * r / 2, h * 0.94, Math.cos(a) * r / 2, g); ic.rotation.y = a - PI / 2; }
    return g; };
  KC.sliceCake = (T, n, o) => { o = Object.assign({ r: 1.35, h: 0.8, c: '#f0b878', pc: '#e8743f', a: 0.5 }, o || {}); const g = new T.Group(), da = TAU / n, a0 = o.a - da / 2;
    cyl(T, o.r + 0.25, o.r + 0.18, 0.08, '#ffffff', 0, 0.04, 0, g, 40);
    put(wedge(T, o.r, o.h, a0 + da, a0 + TAU, o.c, '#ff9fb2'), g, 0, 0.08, 0);
    for (let i = 2; i < n; i++) { const a = a0 + i * da, s = KC.box(T, 0.025, 0.02, o.r * 0.98, '#fff6e8', 0.005, g, Math.sin(a) * o.r / 2, o.h + 0.09, Math.cos(a) * o.r / 2); s.rotation.y = a; }
    const pc = wedge(T, o.r, o.h, a0, a0 + da, o.c, o.pc); g.add(pc); g.userData.piece = pc; pc.userData.out = (k, up) => pc.position.set(Math.sin(o.a) * k, 0.08 + (up || 0), Math.cos(o.a) * k); pc.userData.out(0, 0); return g; };
  const calTex = (T, w, h) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const tx = new T.CanvasTexture(cv); let last = ''; const set = (m, d) => { const k = m + d; if (k === last) return; last = k; const x = cv.getContext('2d'); x.fillStyle = '#fffaf0'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8463c'; x.fillRect(0, 0, w, h * 0.27); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.font = '800 ' + Math.round(h * 0.18) + 'px Kanit,sans-serif'; x.fillText(m, w / 2, h * 0.145); x.fillStyle = '#5a4034'; x.font = '800 ' + Math.round(h * 0.5) + 'px Kanit,sans-serif'; x.fillText(d, w / 2, h * 0.65); tx.needsUpdate = true; }; return { tx, set }; };
  KC.bigCal = (T) => { const g = new T.Group(), P = KC.pal, c = calTex(T, 384, 440); KC.box(T, 2.7, 3.6, 0.22, P.wood, 0.1, g, 0, 2.2, 0); for (const x of [-0.9, 0.9]) { KC.box(T, 0.22, 0.5, 0.9, P.woodD, 0.07, g, x, 0.25, 0); cyl(T, 0.05, 0.05, 0.3, '#9aa6b5', x * 0.8, 3.86, 0.14, g, 10); }
    for (let i = 0; i < 3; i++) KC.box(T, 2.4 - i * 0.03, 2.9, 0.05, '#fff6e8', 0.02, g, i * 0.02, 2.2 - i * 0.03, 0.14 + i * 0.04); const f = KC.mesh(T, new T.PlaneGeometry(2.36, 2.86), KC.mat(T, '#ffffff', { map: c.tx }), 0.02, 2.17, 0.262, g); f.userData.noCast = true; g.userData.set = c.set; c.set('ธ.ค.', '31'); return g; };
  KC.calPage = (T, m, d) => { const c = calTex(T, 160, 184); c.set(m, d); const mt = KC.mat(T, '#ffffff', { map: c.tx, side: T.DoubleSide }); const p = KC.mesh(T, new T.PlaneGeometry(1.0, 1.15, 6, 1), mt, 0, 0, 0); const a = p.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i); a.setZ(i, 0.22 * x * x); } p.geometry.computeVertexNormals(); return p; };
  KC.bigClock = (T, r) => { r = r || 1.5; const g = new T.Group(), cy = r + 0.45; const b = cyl(T, r, r, 0.36, '#7aa7e8', 0, cy, 0, g, 48); b.rotation.x = PI / 2; for (const s of [-1, 1]) { const l = cyl(T, 0.12, 0.1, 0.8, KC.pal.woodD, s * r * 0.6, 0.32, 0, g, 12); l.rotation.z = s * 0.35; }
    const tx = KC.tex(T, 512, 512, (x) => { x.fillStyle = '#fffaf0'; x.fillRect(0, 0, 512, 512); x.fillStyle = '#7a4a32'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 64px Kanit,sans-serif'; for (let i = 1; i <= 12; i++) { const a = i / 12 * TAU; x.fillText(String(i), 256 + Math.sin(a) * 200, 260 - Math.cos(a) * 200); } });
    const f = KC.mesh(T, new T.CircleGeometry(r * 0.86, 48), KC.mat(T, '#ffffff', { map: tx }), 0, cy, 0.19, g); f.userData.noCast = true;
    const hand = (l, w, c, z) => { const p = new T.Group(); p.position.set(0, cy, z); g.add(p); KC.box(T, w, l, 0.05, c, 0.02, p, 0, l / 2 - 0.08, 0); return p; }; const hh = hand(r * 0.45, 0.13, '#5a4034', 0.23), mh = hand(r * 0.68, 0.09, '#e8743f', 0.29); sph(T, 0.1, '#5a4034', 0, cy, 0.3, g);
    g.userData.set = (h) => { hh.rotation.z = -h / 12 * TAU; mh.rotation.z = -h * TAU; }; g.userData.cy = cy; return g; };
  KC.snail = (T, c) => { const g = new T.Group(), b = KC.mat(T, '#f3cf9f'), eye = KC.mat(T, '#2b2024', { roughness: 0.3 }); const bd = sph(T, 0.2, b, 0, 0.12, 0, g); bd.scale.set(0.8, 0.55, 2.1); sph(T, 0.17, b, 0, 0.3, 0.36, g); const s = sph(T, 0.3, c || '#ff9fb2', 0, 0.42, -0.08, g); s.scale.x = 0.75; for (const k of [-1, 1]) { const sp = KC.mesh(T, new T.TorusGeometry(0.15, 0.035, 8, 22, 5), KC.mat(T, '#fff6e8'), k * 0.2, 0.42, -0.08, g); sp.rotation.y = PI / 2; cyl(T, 0.02, 0.02, 0.2, b, k * 0.08, 0.52, 0.4, g, 8); sph(T, 0.05, eye, k * 0.08, 0.63, 0.4, g); } return g; };
  KC.growChart = (T) => { const g = new T.Group(); KC.box(T, 1.15, 4.0, 0.16, KC.pal.woodL, 0.06, g, 0, 2.05, 0); KC.box(T, 1.5, 0.16, 0.8, KC.pal.woodD, 0.06, g, 0, 0.08, 0); for (let i = 1; i < 16; i++) KC.box(T, i % 5 ? 0.25 : 0.45, 0.035, 0.02, '#7a4a32', 0.008, g, -0.4 + (i % 5 ? 0 : 0.1), 0.2 + i * 0.235, 0.09); return g; };
  KC.paperStack = (T, n) => { const g = new T.Group(); for (let i = 0; i < n; i++) { const p = KC.box(T, 0.8, 0.07, 1.0, i % 4 === 2 ? '#ffe39a' : i % 5 === 3 ? '#cfe6ff' : '#fffaf0', 0.02, g, (KC.rnd() - 0.5) * 0.12, 0.04 + i * 0.075, (KC.rnd() - 0.5) * 0.1); p.rotation.y = (KC.rnd() - 0.5) * 0.25; } g.userData.h = n * 0.075; return g; };
  KC.palm = (T, s) => { s = s || 1; const g = new T.Group(); for (let i = 0; i < 5; i++) { const c = cyl(T, 0.09 * s, 0.11 * s, 0.4 * s, i % 2 ? '#b97a4c' : '#c98a5a', 0.03 * i * i * s, (0.2 + i * 0.36) * s, 0, g, 12); c.rotation.z = -0.08 * i; } for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, l = sph(T, 0.5 * s, i % 2 ? '#6cbb52' : '#7cc95c', (0.5 + 0.42 * Math.cos(a)) * s, (1.86 - 0.05) * s, 0.42 * Math.sin(a) * s, g); l.scale.set(1.0, 0.16, 0.34); l.rotation.set(0, -a, 0); l.rotateZ(-0.35); } return g; };
  KC.miniDay = (T, c) => { const g = new T.Group(); KC.box(T, 1.9, 0.3, 1.9, c || '#ffd5e1', 0.1, g, 0, 0.15, 0); KC.box(T, 1.86, 0.03, 0.5, '#a7b0bb', 0.01, g, 0, 0.31, 0.5); for (let i = 0; i < 3; i++) KC.box(T, 0.28, 0.02, 0.05, '#ffffff', 0.005, g, -0.6 + i * 0.6, 0.335, 0.5);
    KC.box(T, 0.62, 0.55, 0.55, '#fff3e0', 0.06, g, -0.48, 0.57, -0.35); const rf = KC.mesh(T, new T.ConeGeometry(0.52, 0.38, 4), KC.mat(T, '#ff8a65'), -0.48, 1.03, -0.35, g); rf.rotation.y = PI / 4; KC.box(T, 0.16, 0.3, 0.03, KC.pal.woodD, 0.01, g, -0.48, 0.45, -0.065);
    KC.box(T, 0.55, 1.05, 0.5, '#9db8e8', 0.06, g, 0.5, 0.82, -0.4); for (let i = 0; i < 6; i++) KC.box(T, 0.13, 0.14, 0.02, '#fff1b8', 0.005, g, 0.38 + (i % 2) * 0.24, 0.6 + Math.floor(i / 2) * 0.26, -0.145);
    const car = new T.Group(); KC.box(T, 0.42, 0.14, 0.24, '#7ad1a8', 0.05, car, 0, 0.13, 0); KC.box(T, 0.24, 0.13, 0.2, '#eaf6ff', 0.04, car, -0.02, 0.25, 0); for (const x of [-0.13, 0.13]) for (const z of [-0.12, 0.12]) { const w = cyl(T, 0.055, 0.055, 0.04, '#4a4a55', x, 0.06, z, car, 12); w.rotation.x = PI / 2; } put(car, g, 0, 0.32, 0.5); g.userData.car = car; return g; };
  KC.miniBeach = (T) => { const g = new T.Group(); KC.box(T, 2.3, 0.3, 2.3, '#ffe6a8', 0.1, g, 0, 0.15, 0); const w = KC.box(T, 2.26, 0.06, 0.8, '#7cc4f2', 0.03, g, 0, 0.31, 0.72); KC.box(T, 2.24, 0.05, 0.12, '#ffffff', 0.02, g, 0, 0.325, 0.3); put(KC.palm(T, 0.8), g, -0.7, 0.3, -0.6); const u = put(KC.umbrella(T, '#ff8a65', 1.5), g, 0.55, 0.3, -0.35); u.scale.setScalar(0.38); u.rotation.z = -0.12; sph(T, 0.14, '#ff9fb2', 0.05, 0.44, 0.0, g); g.userData.water = w; return g; };
  KC.helmet = (T, ch, c) => { const g = new T.Group(), hs = ch.userData.headSpace, m = KC.mat(T, c || '#ffd166'); KC.mesh(T, new T.SphereGeometry(0.87, 32, 18, 0, TAU, 0, 1.18), m, 0, 0.06, -0.04, g); const st = KC.mesh(T, new T.TorusGeometry(0.8, 0.05, 8, 32), KC.mat(T, '#ffffff'), 0, 0.39, -0.04, g); st.rotation.x = PI / 2; g.rotation.x = -0.32; hs.add(g); return g; };
  KC.partyHat = (T, ch, c) => { const g = new T.Group(); const tx = KC.tex(T, 128, 64, (x) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#fff6e8' : (c || '#ff7a93'); x.fillRect(i * 16, 0, 16, 64); } }); KC.mesh(T, new T.ConeGeometry(0.34, 0.75, 24), KC.mat(T, '#ffffff', { map: tx }), 0, 1.06, 0, g); sph(T, 0.11, '#ffd166', 0, 1.46, 0, g); g.rotation.z = -0.14; ch.userData.headSpace.add(g); return g; };
  KC.dropSet = (T) => { const g = new T.Group(), P = KC.pal, st = '#e8836a', wh = '#fff6e8'; put(KC.skyIsle(T, 13, 11), g, 0, 0, 0);
    const tx = 1.9, tz = -1.6, H = 6.1; for (const sx of [-0.8, 0.8]) for (const sz of [-0.8, 0.8]) KC.box(T, 0.24, H, 0.24, st, 0.06, g, tx + sx, H / 2, tz + sz);
    for (let i = 0; i < 5; i++) { const y = 0.7 + i * 1.25; for (const s of [-0.8, 0.8]) { KC.box(T, 1.7, 0.14, 0.14, wh, 0.04, g, tx, y, tz + s); KC.box(T, 0.14, 0.14, 1.7, wh, 0.04, g, tx + s, y, tz); } for (const s of [-0.8, 0.8]) { const d = KC.box(T, 0.1, 1.95, 0.1, wh, 0.03, g, tx, y + 0.62, tz + s); d.rotation.z = (i % 2 ? 1 : -1) * 0.82; d.visible = i < 4; } }
    KC.box(T, 2.3, 0.26, 2.3, P.wood, 0.08, g, tx, H, tz); KC.box(T, 3.2, 0.2, 1.3, P.woodL, 0.07, g, tx - 2.4, H + 0.02, tz + 0.3); for (const z of [-0.6, 0.6]) KC.box(T, 1.4, 0.08, 0.08, wh, 0.03, g, tx + 0.3, H + 0.95, tz + z * 1.7); for (const z of [-1.02, 1.02]) for (const x of [-0.35, 0.95]) KC.box(T, 0.08, 0.95, 0.08, wh, 0.03, g, tx + x, H + 0.5, tz + z);
    const nx = -2.1, nz = -1.3, ny = 1.35, ntx = KC.tex(T, 128, 128, (x) => { x.clearRect(0, 0, 128, 128); x.strokeStyle = '#ffffff'; x.lineWidth = 9; for (let i = 0; i <= 2; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 128); x.moveTo(0, i * 64); x.lineTo(128, i * 64); x.stroke(); } }, [6, 6]);
    const ng = new T.PlaneGeometry(4.0, 4.0, 20, 20); ng.rotateX(-PI / 2); const net = new T.Mesh(ng, new T.MeshStandardMaterial({ map: ntx, transparent: true, side: T.DoubleSide, roughness: 0.9 })); net.position.set(nx, ny, nz); g.add(net);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { KC.box(T, 0.2, ny + 0.1, 0.2, '#7aa7e8', 0.05, g, nx + sx * 2.05, ny / 2, nz + sz * 2.05); } for (const s of [-1, 1]) { KC.box(T, 4.3, 0.14, 0.14, '#7aa7e8', 0.05, g, nx, ny, nz + s * 2.05); KC.box(T, 0.14, 0.14, 4.3, '#7aa7e8', 0.05, g, nx + s * 2.05, ny, nz); }
    net.userData.sag = (k) => { const a = ng.attributes.position; for (let i = 0; i < a.count; i++) { const r = Math.min(1, Math.hypot(a.getX(i), a.getZ(i)) / 2); a.setY(i, -k * (1 - r * r)); } a.needsUpdate = true; }; net.userData.sag(0.15);
    [[-5.4, -3.6, 1.1], [4.9, -3.8, 1.2], [5.3, 1.6, 0.9]].forEach(([x, z, s]) => put(KC.tree(T, s), g, x, 0, z)); return { g, noCast: [], top: [nx + 0.35, H + 0.12, nz], net: [nx, ny, nz], netMesh: net }; };
})();

/* ---------- v1.11 (Dec 2026, elnino-2570.js): weather + ocean. Props: cracks (dry-earth overlay, userData.mat.opacity), deadTree, sunDisc, stormCloud (tick(t, rain 0..1)), fish, earth (globe from world-atlas geojson),
   anomThermo ({lo, hi, step, marks:[[v, text, colour]]}, userData.set(v)), dial (3 speeds, userData.set(k 0..2)), smoke (userData.tick).
   Sets: splitSet (half dry, half wet), coastSet (desert coast + pier; set(warm 0..1)), basinSet (ocean as a giant tub: set(s) -1 La Nina, 0 normal, 1 El Nino; wind(t, angle, w)), floodSet (set(level)),
   oceanSet (podium.set(k)), fieldSet (set(dry 0..1, pond 0..1)), globeSet, smokeSet (cars(t)), drainSet (clog 0..1). ---------- */
(function () {
  const KC = window.KC, PI = Math.PI, TAU = PI * 2, P = KC.pal, M = (T, c, x) => (typeof c === 'string' ? KC.mat(T, c, x) : c);
  const sph = (T, r, c, x, y, z, p) => KC.mesh(T, new T.SphereGeometry(r, 24, 18), M(T, c), x, y, z, p);
  const cyl = (T, r1, r2, h, c, x, y, z, p, seg) => KC.mesh(T, new T.CylinderGeometry(r1, r2, h, seg || 24), M(T, c), x, y, z, p);
  const put = (o, p, x, y, z, ry) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; p.add(o); return o; };
  const cl = (a) => Math.max(0, Math.min(1, a)), lerp = (a, b, k) => a + (b - a) * k, sm = (a) => a * a * (3 - 2 * a);
  const base = (T, g, w, d, top, noCast) => { KC.box(T, w + 0.5, 0.7, d + 0.5, P.wood, 0.28, g, 0, -0.62, 0); const t = KC.box(T, w, 0.4, d, M(T, top), 0.14, g, 0, -0.2, 0); if (noCast) noCast.push(t); return t; };

  KC.cracks = (T, w, d, seed, n) => { n = n || 6; let s = seed || 7; const q = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }, pts = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) pts.push([(i + 0.15 + q() * 0.7) / n, (j + 0.15 + q() * 0.7) / n]);
    const N = 512, cv = document.createElement('canvas'); cv.width = cv.height = N; const x = cv.getContext('2d'), im = x.createImageData(N, N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const u = i / N, v = j / N, ci = Math.floor(u * n), cj = Math.floor(v * n); let a = 9, b = 9; for (let y = cj - 2; y <= cj + 2; y++) for (let k = ci - 2; k <= ci + 2; k++) { if (y < 0 || k < 0 || y >= n || k >= n) continue; const p = pts[y * n + k], dd = Math.hypot(p[0] - u, p[1] - v); if (dd < a) { b = a; a = dd; } else if (dd < b) b = dd; } const e = (b - a) * n, o = (j * N + i) * 4, k = cl(1 - (e - 0.05) / 0.05); im.data[o] = 92; im.data[o + 1] = 58; im.data[o + 2] = 34; im.data[o + 3] = 215 * k; } x.putImageData(im, 0, 0);
    const m = new T.MeshStandardMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), p = KC.mesh(T, new T.PlaneGeometry(w, d), m, 0, 0, 0); p.rotation.x = -PI / 2; p.userData.noCast = p.userData.fx = true; p.userData.mat = m; return p; };
  KC.deadTree = (T, s) => { const g = new T.Group(), m = M(T, '#8a6a50'); const br = (p, L, r, n) => { cyl(T, r * 0.62, r, L, m, 0, L / 2, 0, p, 10); const e = new T.Group(); e.position.y = L; p.add(e); sph(T, r * 0.64, m, 0, 0, 0, e); if (!n) return; [[0.62, 0.3], [-0.55, 1.9], [0.35, 3.6]].slice(0, n > 1 ? 3 : 2).forEach(([a, b], i) => { const c = new T.Group(); c.rotation.set(0, b + n, a, 'YXZ'); e.add(c); br(c, L * (0.66 - i * 0.05), r * 0.6, n - 1); }); }; br(g, 1.35, 0.17, 3); g.scale.setScalar(s || 1); return g; };
  KC.sunDisc = (T, r) => { const g = new T.Group(); const a = sph(T, r || 0.9, new T.MeshBasicMaterial({ color: '#f6b35a' }), 0, 0, 0, g); const tx = KC.tex(T, 256, 256, (x) => { x.clearRect(0, 0, 256, 256); const gr = x.createRadialGradient(128, 128, 40, 128, 128, 127); gr.addColorStop(0, 'rgba(255,196,110,.75)'); gr.addColorStop(1, 'rgba(255,196,110,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); }); const h = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthWrite: false })); h.scale.setScalar((r || 0.9) * 4.4); g.add(h); a.userData.noCast = a.userData.fx = true; g.userData.halo = h; return g; };
  KC.stormCloud = (T, o) => { o = Object.assign({ h: 4.2, n: 26, c: '#8f9aa8', w: 1.5, d: 0.9 }, o || {}); const g = new T.Group(), m = M(T, o.c), dm = M(T, '#7fb0d0', { roughness: 0.3 }), dr = []; g.userData.fx = true; g.userData.mat = m;
    [[0, 0.1, 0, 0.95], [0.95, -0.05, 0.1, 0.72], [-0.95, -0.02, -0.05, 0.75], [0.42, 0.55, -0.12, 0.68], [-0.4, 0.5, 0.1, 0.62], [1.6, -0.18, 0, 0.48], [-1.6, -0.16, 0.05, 0.5], [0.1, -0.12, 0.45, 0.66]].forEach(([x, y, z, r]) => { const s = sph(T, r, m, x, y, z, g); s.scale.y = 0.78; s.userData.noCast = true; });
    for (let i = 0; i < o.n; i++) { const d = sph(T, 0.055, dm, ((i * 0.618) % 1 - 0.5) * 2 * o.w, 0, ((i * 0.377) % 1 - 0.5) * 2 * o.d, g); d.userData.noCast = true; dr.push(d); }
    g.userData.tick = (t, k) => { k = k == null ? 1 : k; dr.forEach((d, i) => { const u = (t * 0.95 + i * 0.283) % 1; d.visible = i < k * dr.length; d.position.y = -0.5 - u * (o.h - 0.5); d.scale.set(1, 3.0, 1); }); }; g.userData.tick(0, 1); return g; };
  KC.fish = (T, c) => { const g = new T.Group(), m = M(T, c || '#8fa3b3', { roughness: 0.5 }); const b = sph(T, 0.3, m, 0, 0, 0, g); b.scale.set(1.5, 0.72, 0.42); const t = KC.mesh(T, new T.ConeGeometry(0.2, 0.3, 4), m, -0.52, 0, 0, g); t.rotation.z = -PI / 2; t.scale.z = 0.3; const f = KC.mesh(T, new T.ConeGeometry(0.12, 0.2, 4), m, 0, 0.24, 0, g); f.scale.z = 0.3; for (const s of [-1, 1]) sph(T, 0.035, '#2b2024', 0.28, 0.05, s * 0.1, g); return g; };
  KC.earth = (T, r, geo, o) => { o = Object.assign({ sea: '#7ea9bf', land: '#93a565', ice: '#eef0ea' }, o || {}); const W = 1024, H = 512, tx = KC.tex(T, W, H, (x) => { x.fillStyle = o.sea; x.fillRect(0, 0, W, H); x.fillStyle = o.land; x.strokeStyle = 'rgba(90,100,60,.5)'; x.lineWidth = 1.2; const ring = (R) => { let px = null, off = 0; R.forEach(([a, b], i) => { if (px != null && Math.abs(a - px) > 180) off += a < px ? 360 : -360; px = a; const X = (a + off + 180) / 360 * W, Y = (90 - b) / 180 * H; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.closePath(); }; geo.features.forEach((f) => { const nm = f.properties.name; x.fillStyle = /Antarctica|Greenland/.test(nm) ? o.ice : nm === 'Thailand' ? '#c8753a' : o.land; const G = f.geometry, L = G.type === 'Polygon' ? [G.coordinates] : G.coordinates; L.forEach((p) => { x.beginPath(); p.forEach(ring); x.fill('evenodd'); if (nm !== 'Antarctica') x.stroke(); }); }); });
    const m = KC.mesh(T, new T.SphereGeometry(r, 64, 48), KC.mat(T, '#ffffff', { map: tx }), 0, 0, 0); m.userData.face = (lon) => { m.rotation.y = -PI / 2 - lon * PI / 180; }; m.userData.face(100); return m; };
  KC.anomThermo = (T, o) => { o = Object.assign({ lo: 0, hi: 3, step: 0.5, marks: [], unit: '°C', title: '' }, o || {}); const g = new T.Group(), y0 = 0.95, y1 = 4.15, yOf = (c) => y0 + (y1 - y0) * cl((c - o.lo) / (o.hi - o.lo));
    const bt = KC.tex(T, 384, 768, (x, w, h) => { x.fillStyle = '#f7eedd'; x.fillRect(0, 0, w, h); x.fillStyle = '#6a4632'; x.textBaseline = 'middle'; const Y = (c) => h - ((yOf(c) - 0.15) / 4.6) * h; x.font = '800 44px Kanit,sans-serif'; x.font = '800 38px Kanit,sans-serif'; x.textAlign = 'left'; x.fillText(o.title || o.unit, 26, 46); x.font = '600 34px Kanit,sans-serif'; for (let c = o.lo; c <= o.hi + 1e-6; c += o.step) { x.fillRect(214, Y(c) - 2, 34, 4); x.textAlign = 'right'; x.fillText((o.plus && c > 0 ? '+' : '') + (+c.toFixed(2)), 200, Y(c)); } o.marks.forEach(([v, s, c]) => { x.fillStyle = c || '#b5442e'; x.fillRect(30, Y(v) - 3, 218, 6); x.textAlign = 'left'; x.font = '800 32px Kanit,sans-serif'; x.fillText(s, 28, Y(v) - 24); }); });
    KC.box(T, 2.2, 4.6, 0.22, KC.mat(T, '#ffffff', { map: bt }), 0.1, g, 0, 2.45, 0); KC.box(T, 0.7, 0.3, 0.6, P.woodD, 0.08, g, 0, 0.15, 0); const X = 0.66; cyl(T, 0.17, 0.17, y1 - y0 + 0.35, new T.MeshStandardMaterial({ color: '#e8f4ff', transparent: true, opacity: 0.4, roughness: 0.1, depthWrite: false }), X, (y0 + y1) / 2 + 0.15, 0.22, g, 18);
    const red = M(T, '#c8432f', { roughness: 0.45 }); sph(T, 0.3, red, X, y0 - 0.16, 0.22, g); const col = cyl(T, 0.11, 0.11, 1, red, X, 0, 0.22, g, 14); g.userData.set = (c) => { const top = yOf(c), b = y0 - 0.1; col.scale.y = Math.max(0.02, top - b); col.position.y = (top + b) / 2; }; g.userData.yOf = yOf; g.userData.set(o.lo); return g; };
  KC.dial = (T) => { const g = new T.Group(); KC.box(T, 0.8, 1.15, 0.7, P.woodL, 0.1, g, 0, 0.58, 0); const h = new T.Group(); h.position.set(0, 1.22, 0.02); h.rotation.x = 0.55; g.add(h); KC.box(T, 0.98, 0.12, 0.86, '#f3e6cf', 0.05, h, 0, 0, 0); [-0.7, 0, 0.7].forEach((a, i) => sph(T, 0.06, ['#c8753a', '#cdb084', '#4f86a8'][i], Math.sin(a) * 0.36, 0.07, -Math.cos(a) * 0.3, h)); const k = new T.Group(); h.add(k); cyl(T, 0.2, 0.22, 0.14, '#7a4a32', 0, 0.12, 0, k, 24); KC.box(T, 0.07, 0.06, 0.24, '#ffe3a1', 0.02, k, 0, 0.2, -0.08); g.userData.set = (v) => { k.rotation.y = -(v - 1) * 0.7; }; g.userData.knob = k; g.userData.set(1); return g; };
  KC.smoke = (T, n, c) => { const g = new T.Group(), L = []; g.userData.fx = true; for (let i = 0; i < (n || 7); i++) { const m = new T.MeshStandardMaterial({ color: c || '#9a928a', roughness: 1, transparent: true, opacity: 0.6, depthWrite: false }), s = KC.mesh(T, new T.SphereGeometry(0.42, 18, 14), m, 0, 0, 0, g); s.userData.noCast = true; L.push(s); } g.userData.tick = (t, k) => L.forEach((s, i) => { const u = (t * 0.22 + i / L.length) % 1; s.position.set(0.55 * u + 0.18 * Math.sin(i * 2.3 + u * 4), u * 2.5, 0.12 * Math.sin(i * 1.7)); s.scale.setScalar(0.35 + 1.2 * u); s.material.opacity = (k == null ? 1 : k) * 0.62 * Math.sin(PI * Math.min(1, u * 1.15 + 0.05)); }); g.userData.tick(0); return g; };

  /* half dry, half wet: x < 0 dry, x > 0 wet */
  KC.splitSet = (T) => { const g = new T.Group(), noCast = []; KC.box(T, 11.6, 0.7, 10, P.wood, 0.28, g, 0, -0.62, 0);
    const d = KC.box(T, 5.55, 0.4, 9.5, '#c99a66', 0.12, g, -2.77, -0.2, 0), w = KC.box(T, 5.55, 0.4, 9.5, '#8fae5c', 0.12, g, 2.77, -0.2, 0); noCast.push(d, w); put(KC.cracks(T, 5.4, 9.3, 11, 6), g, -2.77, 0.012, 0);
    put(KC.deadTree(T, 1.15), g, -3.6, 0, -2.6, 0.4); put(KC.rock(T, 0.4), g, -4.6, 0.1, 0.4); put(KC.rock(T, 0.28), g, -1.3, 0.08, -3.2); const jar = put(KC.potBig(T), g, -4.3, 0.45, 2.9, 0.5); jar.rotation.z = 1.35; jar.scale.setScalar(0.8);
    for (let i = 0; i < 9; i++) { const s = new T.Group(); for (let k = 0; k < 3; k++) { const b = cyl(T, 0.012, 0.03, 0.42, '#b98f52', (k - 1) * 0.05, 0.2, 0, s, 6); b.rotation.z = (1 - k) * 0.4; } put(s, g, -5.0 + (i * 1.37) % 4.4, 0, -4.2 + (i * 2.11) % 3.4, i); }
    const pond = KC.water(T, 4.9, 3.6, '#6fa9c4'); pond.position.set(2.8, -0.12, -2.4); g.add(pond); noCast.push(pond); for (const [x, z, c] of [[2.8, -4.35, 5.3], [2.8, -0.5, 5.3]]) KC.box(T, c, 0.3, 0.3, '#7d9a4c', 0.12, g, x, 0.06, z);
    const rm = M(T, '#6f9a48'); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 3; k++) { const b = KC.mesh(T, new T.ConeGeometry(0.05, 0.75, 5), rm, 0.85 + i * 0.78 + (k - 1) * 0.08, 0.4, -3.7 + j * 0.86, g); b.rotation.z = (1 - k) * 0.32; }
    put(KC.tree(T, 1.15), g, 4.5, 0, 0.9); const sun = put(KC.sunDisc(T, 0.95), g, -3.7, 5.3, -3.0), cloud = put(KC.stormCloud(T, { h: 5.0, n: 30, w: 1.7, d: 1.0 }), g, 2.6, 5.2, -2.4); return { g, noCast, sun, cloud }; };

  /* desert coast: land at the back (z < 0.6), sea in front, pier into the sea at x = 0.4 */
  KC.coastSet = (T) => { const g = new T.Group(), noCast = []; KC.box(T, 11.6, 0.9, 11, P.wood, 0.28, g, 0, -0.95, 0); const sand = KC.box(T, 11.1, 0.6, 5.6, '#d2a873', 0.2, g, 0, -0.3, -2.5); noCast.push(sand);
    const wm = KC.water(T, 11.1, 6.2, '#ffffff'); wm.position.set(0, -0.42, 2.2); g.add(wm); noCast.push(wm); const c0 = new T.Color('#5f94b0'), c1 = new T.Color('#d98a55');
    [[-4.2, -4.6, 2.0, 3.6], [-1.8, -4.9, 2.3, 4.6], [1.1, -5.0, 2.0, 3.8], [3.9, -4.7, 2.2, 4.3]].forEach(([x, z, r, h], i) => { const m = KC.mesh(T, new T.ConeGeometry(r, h, 40, 8), M(T, ['#a9805c', '#9c7553', '#b08a66', '#a27a58'][i]), x, h / 2 - 0.1, z, g); const p = m.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const a = Math.atan2(p.getZ(k), p.getX(k)), q = 1 + 0.09 * Math.sin(a * 5 + i) + 0.05 * Math.sin(a * 9 + i * 2); p.setX(k, p.getX(k) * q); p.setZ(k, p.getZ(k) * q * 0.7); } m.geometry.computeVertexNormals(); const s = KC.mesh(T, new T.ConeGeometry(r * 0.27, h * 0.26, 24), M(T, '#f3efe6'), x, h - h * 0.13 - 0.07, z, g); s.scale.z = 0.74; });
    [['#c8775a', -3.4, -2.3], ['#d8b46a', -1.7, -2.7], ['#7f9fae', 2.7, -2.4]].forEach(([c, x, z]) => { KC.box(T, 1.35, 1.25, 1.2, c, 0.08, g, x, 0.62, z); KC.box(T, 1.5, 0.14, 1.35, '#efe2cc', 0.05, g, x, 1.32, z); KC.box(T, 0.36, 0.7, 0.06, '#6a4632', 0.03, g, x - 0.3, 0.36, z + 0.61); KC.box(T, 0.34, 0.34, 0.06, '#f6e7c4', 0.03, g, x + 0.32, 0.72, z + 0.61); });
    const pier = new T.Group(); g.add(pier); for (let i = 0; i < 12; i++) KC.box(T, 3.4, 0.14, 0.44, i % 2 ? '#a9764a' : '#b98556', 0.04, pier, 0.4, 0.06, -0.4 + i * 0.47); for (const x of [-1.1, 1.9]) for (const z of [0.9, 2.8, 4.6]) cyl(T, 0.12, 0.13, 1.1, P.woodD, x, -0.35, z, pier, 12);
    const xm = put(KC.pine(T, 1.0), g, 4.3, 0, -1.2), star = KC.mesh(T, new T.OctahedronGeometry(0.2), new T.MeshStandardMaterial({ color: '#ffd77a', emissive: '#e8a93a', emissiveIntensity: 0.6 }), 0, 0, 0, g), bulbs = []; star.userData.fx = true; for (let i = 0; i < 14; i++) { const a = i * 1.05, y = 0.75 + i * 0.12, r = 0.78 - i * 0.045; const b = sph(T, 0.07, new T.MeshStandardMaterial({ color: ['#c8432f', '#e8b860', '#4f86a8'][i % 3], emissive: ['#c8432f', '#e8b860', '#4f86a8'][i % 3], emissiveIntensity: 0.4 }), 4.3 + Math.cos(a) * r, y, -1.2 + Math.sin(a) * r, g); b.userData.fx = true; bulbs.push(b); }
    const bx = new T.Box3().setFromObject(xm); star.position.set(4.3, bx.max.y + 0.12, -1.2);
    return { g, noCast, star, bulbs, water: wm, set: (k) => wm.material.color.copy(c0).lerp(c1, cl(k)) }; };

  /* the Pacific as a giant tub: Asia on the left, Peru on the right, a fan (trade wind) blowing left */
  KC.basinSet = (T) => { const g = new T.Group(), noCast = []; base(T, g, 11.2, 8.6, '#c9b48c', noCast); const X0 = -3.5, X1 = 1.9, Z0 = -3.3, Z1 = -0.1, YT = 2.35, zc = (Z0 + Z1) / 2, dz = Z1 - Z0;
    KC.box(T, 8.6, 0.35, dz + 0.5, P.woodD, 0.1, g, -0.75, 0.17, zc); KC.box(T, 8.6, 3.0, 0.22, P.wood, 0.08, g, -0.75, 1.5, Z0 - 0.12); for (const x of [-5.0, 3.5]) KC.box(T, 0.22, 2.9, dz + 0.5, P.wood, 0.08, g, x, 1.45, zc);
    const asia = KC.box(T, 1.4, 2.35, dz, '#8fa65c', 0.12, g, -4.2, 1.45, zc), peru = KC.box(T, 1.5, 2.35, dz, '#b98f62', 0.12, g, 2.65, 1.45, zc); const hs = put(KC.stiltHouse(T), g, -4.2, 2.62, -2.1, 0.35); hs.scale.setScalar(0.38); put(KC.palm(T, 0.62), g, -4.55, 2.62, -0.75); put(KC.tree(T, 0.45), g, -3.85, 2.62, -0.65);
    [[2.4, -2.5, 0.75, 1.7], [3.0, -1.7, 0.6, 1.3]].forEach(([x, z, r, h]) => { KC.mesh(T, new T.ConeGeometry(r, h, 24), M(T, '#a27a58'), x, 2.6 + h / 2, z, g); KC.mesh(T, new T.ConeGeometry(r * 0.28, h * 0.28, 20), M(T, '#f3efe6'), x, 2.62 + h - h * 0.14, z, g); }); KC.box(T, 0.5, 0.45, 0.45, '#c8775a', 0.05, g, 2.45, 2.84, -0.7);
    const cold = KC.box(T, X1 - X0, YT - 0.45, dz - 0.04, '#4f86a8', 0.04, g, (X0 + X1) / 2, 0.35 + (YT - 0.45) / 2, zc); noCast.push(cold);
    /* warm layer: grid with front, top; thickness follows s */
    const N = 48, pos = new Float32Array((N + 1) * 4 * 3), idx = []; for (let i = 0; i < N; i++) { const a = i * 4, b = a + 4; idx.push(a, b, a + 1, b, b + 1, a + 1, a + 2, b + 2, a + 3, b + 2, b + 3, a + 3); }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setIndex(idx); const warm = new T.Mesh(geo, KC.mat(T, '#dc7f45', { side: T.DoubleSide, roughness: 0.4, bumpMap: null })); warm.userData.noCast = true; warm.frustumCulled = false; g.add(warm);
    const th = (u, s) => { const n = lerp(1.3, 0.1, sm(u)), e = lerp(0.42, 0.98, sm(u)), l = lerp(1.72, 0.02, Math.pow(u, 0.62)); return s >= 0 ? lerp(n, e, s) : lerp(n, l, -s); };
    const set = (s, t) => { for (let i = 0; i <= N; i++) { const u = i / N, x = lerp(X0 + 0.02, X1 - 0.02, u), h = th(u, s), yt = YT - 0.02 + 0.2 * (h - 0.65) + 0.025 * Math.sin(u * 14 + (t || 0) * 2.2), yb = Math.max(0.42, yt - h); [[yt, Z1 + 0.03], [yb, Z1 + 0.03], [yt, Z1 + 0.03], [yt, Z0 + 0.05]].forEach(([y, z], k) => { const o = (i * 4 + k) * 3; pos[o] = x; pos[o + 1] = y; pos[o + 2] = z; }); } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); };
    set(0, 0); const fan = put(KC.fan(T, '#7f9fae'), g, 4.65, 0, -1.7, -PI / 2); fan.scale.setScalar(1.55); const dial = put(KC.dial(T), g, 2.7, 0, 2.6, 0.15);
    const cloud = put(KC.stormCloud(T, { h: 3.5, n: 26, w: 1.25, d: 0.7 }), g, -3.3, 6.0, zc), wind = []; for (let i = 0; i < 7; i++) { const m = new T.MeshBasicMaterial({ color: '#fffaf0', transparent: true, opacity: 0.8, depthWrite: false }), s = KC.mesh(T, new T.CylinderGeometry(0.035, 0.035, 1.1, 8), m, 0, 0, 0, g); s.rotation.z = PI / 2; s.userData.noCast = s.userData.fx = true; wind.push(s); }
    /* w = wind strength 0..1.6, ph = travelled phase (integral of the speed), fa = fan angle */
    const blow = (w, ph, fa) => { fan.userData.blades.rotation.z = fa; wind.forEach((s, i) => { const u = (ph + i * 0.371) % 1; s.position.set(3.7 - u * 7.6, 3.0 + ((i * 0.618) % 1) * 1.1, Z0 + 0.4 + ((i * 0.41) % 1) * (dz - 0.6)); s.scale.y = 0.5 + w * 0.7; s.material.opacity = 0.85 * cl(w * 1.2) * Math.sin(PI * u); }); };
    blow(1, 0, 0); return { g, noCast, set, blow, dial, fan, cloud, asia, peru }; };

  KC.floodSet = (T) => { const g = new T.Group(), noCast = []; const top = base(T, g, 11.4, 9.8, '#94a062', noCast); const h = put(KC.stiltHouse(T), g, -2.0, 0, -2.6, 0.12); h.scale.setScalar(1.2); put(KC.tree(T, 1.25), g, 3.6, 0, -3.4); put(KC.tree(T, 0.95), g, -5.0, 0, -0.9); const car = put(KC.car(T, '#b5655a'), g, 3.4, 0, -0.9, 0.35); car.scale.setScalar(1.3);
    const pole = new T.Group(); cyl(T, 0.1, 0.1, 3.4, '#e9dfcc', 0, 1.7, 0, pole, 12); for (let i = 0; i < 4; i++) cyl(T, 0.105, 0.105, 0.3, '#b5442e', 0, 0.55 + i * 0.75, 0, pole, 12); put(pole, g, 1.1, 0, -1.6);
    const w = KC.water(T, 11.2, 9.6, '#b89c72'); w.position.y = -0.3; g.add(w); noCast.push(w); const boat = put(KC.boat(T, '#8a5c3c'), g, 0.2, 0.9, 2.3, -0.12); boat.scale.setScalar(1.75); boat.userData.fx = false; const cloud = put(KC.stormCloud(T, { h: 5.0, n: 34, w: 1.9, d: 1.2 }), g, 2.2, 6.5, -2.6); cloud.scale.setScalar(1.05);
    return { g, noCast, boat, cloud, car, set: (y) => { w.position.y = y - 0.15; } }; };

  KC.oceanSet = (T) => { const g = new T.Group(), noCast = []; KC.box(T, 11.4, 0.9, 10, P.wood, 0.28, g, 0, -0.85, 0); const w = KC.water(T, 11, 9.6, '#d9925f'); w.position.y = -0.2; g.add(w); noCast.push(w);
    const pod = [[1.55, '#dcc08a'], [-0.35, '#cdb084'], [3.45, '#cdb084']].map(([x, c]) => { const b = KC.box(T, 1.8, 3, 1.8, c, 0.1, g, x, -1.2, -0.6); return b; }); const by = new T.Group(); cyl(T, 0.5, 0.36, 0.34, '#d9a63a', 0, 0.1, 0, by, 24); cyl(T, 0.05, 0.05, 1.2, '#8c93a3', 0, 0.85, 0, by, 8); sph(T, 0.11, '#c8432f', 0, 1.5, 0, by); put(by, g, 1.0, 0, 3.5);
    KC.box(T, 2.8, 0.22, 2.0, '#a9764a', 0.08, g, -1.9, 0.02, 3.2); return { g, noCast, buoy: by, podium: { set: (k0, k1) => { pod[0].position.y = -1.5 + k0; pod[1].position.y = pod[2].position.y = -1.5 + k1; } }, water: w }; };

  KC.fieldSet = (T) => { const g = new T.Group(), noCast = [], gm = KC.mat(T, '#ffffff'), rm = [], c = (a) => new T.Color(a), G0 = c('#8fa65c'), G1 = c('#c99a66'), R0 = c('#7a9a48'), R1 = c('#c8a45e'); base(T, g, 11.6, 10.2, gm, noCast);
    [[-0.9, -2.6, 4.6, 3.0], [3.6, -2.6, 3.4, 3.0]].forEach(([x, z, w, d]) => { const r = put(KC.rice(T, w, d), g, x, 0, z); rm.push(r.userData.mat || r.children[1].material); }); const cr = put(KC.cracks(T, 11.2, 5.4, 23, 8), g, 0, 0.012, 2.2);
    const pond = new T.Group(); put(pond, g, 3.5, 0, 2.1); const bk = KC.mesh(T, new T.TorusGeometry(1.45, 0.2, 14, 56), M(T, '#a97c50'), 0, 0.02, 0, pond); bk.rotation.x = PI / 2; bk.scale.z = 0.8; const mud = cyl(T, 1.45, 1.45, 0.04, '#9a7048', 0, 0.015, 0, pond, 48), wt = cyl(T, 1.4, 1.4, 0.05, M(T, '#6fa9c4', { roughness: 0.3 }), 0, 0.045, 0, pond, 48); noCast.push(mud, wt);
    const cal = put(KC.bigCal(T), g, -4.35, 0, -3.3, 0.45); cal.scale.setScalar(0.85); put(KC.palm(T, 1.4), g, 3.0, 0, -4.6); const sun = put(KC.sunDisc(T, 0.95), g, 2.5, 5.9, -3.8), cloud = put(KC.stormCloud(T, { h: 5.8, n: 32, w: 1.8, d: 1.1 }), g, 1.6, 6.3, -2.6);
    return { g, noCast, cal, sun, cloud, pond, set: (d, p) => { gm.color.copy(G0).lerp(G1, d); rm.forEach((m) => m.color.copy(R0).lerp(R1, d)); cr.userData.mat.opacity = cl(d * 1.3 - 0.3); wt.scale.set(Math.max(0.02, p), 1, Math.max(0.02, p)); wt.visible = p > 0.03; } }; };

  KC.globeSet = (T, geo) => { const g = new T.Group(), noCast = []; const f = cyl(T, 5.7, 5.7, 0.4, '#c3a27a', 0, -0.2, 0, g, 72); cyl(T, 5.9, 5.6, 0.5, P.woodD, 0, -0.62, 0, g, 72); noCast.push(f); const E = KC.earth(T, 2.25, geo); E.userData.fx = true; put(E, g, 0.1, 3.25, -1.2); E.userData.face(100); const hm = new T.MeshStandardMaterial({ color: '#e2602c', emissive: '#a83c12', emissiveIntensity: 0.35, transparent: true, opacity: 0, depthWrite: false, roughness: 0.9 }), hs = KC.mesh(T, new T.SphereGeometry(2.28, 48, 36), hm, 0.1, 3.25, -1.2, g); hs.userData.noCast = hs.userData.fx = true; cyl(T, 0.9, 1.15, 0.3, P.woodD, 0.1, 0.15, -1.2, g, 40); cyl(T, 0.16, 0.2, 0.9, P.wood, 0.1, 0.7, -1.2, g, 18); const rg = KC.mesh(T, new T.TorusGeometry(2.48, 0.07, 12, 72), M(T, '#b98a4c'), 0.1, 3.25, -1.2, g); rg.rotation.y = 0.5;
    [['#a96a52', -4.0, -2.2, 0.3], ['#6f8a9a', -3.95, -2.2, 0.1], ['#b99a5a', -4.05, -2.2, 0.5]].forEach(([c, x, z, r], i) => put(KC.book(T, c, 1.5, 0.26, 1.05), g, x, 0.14 + i * 0.27, z, r)); return { g, noCast, earth: E, heat: (k) => (hm.opacity = 0.5 * k) }; };

  KC.smokeSet = (T) => { const g = new T.Group(), noCast = []; base(T, g, 11.6, 10.2, '#9aa86e', noCast); KC.box(T, 11.5, 0.08, 2.7, '#8f9298', 0.03, g, 0, 0.0, 3.6); for (let i = 0; i < 5; i++) KC.box(T, 1.0, 0.04, 0.14, '#e9e2d2', 0.02, g, -4.8 + i * 2.4, 0.05, 3.6); KC.box(T, 11.5, 0.18, 0.3, '#c9c2b4', 0.06, g, 0, 0.06, 2.15); const pv = KC.box(T, 11.4, 0.1, 3.0, '#d3c4a8', 0.04, g, 0, 0.0, 0.6); noCast.push(pv);
    put(KC.tower(T, 1.7, 5.2, 1.6, '#d8cdbc'), g, 1.4, 0, -3.6); put(KC.tower(T, 1.6, 4.0, 1.6, '#c4b7a6'), g, 3.3, 0, -3.3); put(KC.tower(T, 1.4, 3.0, 1.5, '#d9c7a8'), g, 4.9, 0, -3.5); KC.box(T, 4.4, 2.0, 2.2, '#b08a74', 0.1, g, -3.0, 1.0, -3.4); for (let i = 0; i < 3; i++) { const r = KC.box(T, 1.35, 0.5, 2.1, '#8f6a58', 0.08, g, -4.4 + i * 1.42, 2.15, -3.4); r.rotation.z = 0.28; } for (let i = 0; i < 4; i++) KC.box(T, 0.6, 0.6, 0.06, '#f1dfb4', 0.04, g, -4.5 + i * 1.0, 1.1, -2.28);
    const sm_ = [[-4.0, 4.4], [-2.4, 3.9]].map(([x, h]) => { cyl(T, 0.26, 0.36, h, '#a5695a', x, h / 2, -4.2, g, 20); cyl(T, 0.275, 0.285, 0.3, '#e9dfcc', x, h - 0.5, -4.2, g, 20); return put(KC.smoke(T, 8), g, x, h + 0.1, -4.2); });
    const cars = ['#b5655a', '#7f9fae', '#cba65a'].map((c) => { const k = put(KC.car(T, c), g, 0, 0.05, 3.6); k.scale.setScalar(1.15); return k; }), cs = cars.map(() => { const s = put(KC.smoke(T, 5), g, 0, 0.3, 3.6); s.scale.setScalar(0.45); return s; }); const bx = new T.Box3().setFromObject(cars[0]), alongZ = bx.max.z - bx.min.z > bx.max.x - bx.min.x;
    return { g, noCast, tick: (t, k) => { sm_.forEach((s) => s.userData.tick(t, k)); cars.forEach((o, i) => { const u = (t * 0.085 + i / 3) % 1, x = -5.0 + u * 10, e = Math.min(1, u * 9, (1 - u) * 9); o.position.x = x; o.rotation.y = alongZ ? PI / 2 : 0; o.scale.setScalar(1.15 * Math.max(0.01, sm(e))); cs[i].position.x = x - 1.2; cs[i].userData.tick(t * 2.2 + i, (k == null ? 1 : k) * e); }); } }; };

  KC.drainSet = (T) => { const g = new T.Group(), noCast = []; base(T, g, 11.4, 9.8, '#94a566', noCast); const h = put(KC.stiltHouse(T), g, -2.0, 0, -2.7, 0.1); h.scale.setScalar(1.2); put(KC.tree(T, 1.2), g, 4.0, 0, -3.2); put(KC.plant(T, 0.8), g, -5.0, 0, -0.6); for (const z of [2.45, 3.65]) KC.box(T, 11.2, 0.3, 0.26, '#bdb5a6', 0.06, g, 0, 0.1, z); const bd = KC.box(T, 11.2, 0.05, 1.0, '#7a7468', 0.02, g, 0, 0.02, 3.05); noCast.push(bd); const w = KC.water(T, 11.1, 0.96, '#6fa9c4'); w.position.set(0, -0.03, 3.05); g.add(w); noCast.push(w);
    const lv = []; for (let i = 0; i < 16; i++) { const l = KC.leaf(T, ['#a9773f', '#8f8a4a', '#b98f52'][i % 3]); l.scale.setScalar(0.42); put(l, g, 0.9 + ((i * 0.618) % 1) * 2.3, 0.14 + (i % 4) * 0.06, 2.75 + ((i * 0.37) % 1) * 0.6, i * 1.3); l.userData.fx = true; lv.push([l, l.position.clone(), i]); }
    const cloud = put(KC.stormCloud(T, { h: 5.4, n: 30, w: 1.9, d: 1.2 }), g, 2.0, 6.3, -2.2); return { g, noCast, cloud, set: (k) => { w.scale.y = 1; w.position.x = 0; lv.forEach(([l, p, i]) => { const u = cl((1 - k) * 1.5 - (i % 5) * 0.1); l.position.set(p.x - 3.6 * sm(u), p.y + 0.1 * Math.sin(PI * u), p.z); l.scale.setScalar(0.42 * (1 - sm(cl(u * 1.6 - 0.6)))); l.visible = u < 1; }); } }; };
})();

/* v1.11 (Dec 2026, crowd-crush.js): alleySet (narrow night alley, 3.2 m wide in KD scale; .crowdArea, .flowers), meterSet (one square metre on a wooden stage; .balloon.set(k), .mat, .tile), stageSet (concert / countdown; .board(fn), .gate, .fence). KD scale: 1 m = 1.95 units. */
(function () {
  const PI = Math.PI, TAU = PI * 2, put = (o, g, x, y, z, ry) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; g.add(o); return o; };
  const cyl = (T, a, b, h, c, x, y, z, g, n) => KC.mesh(T, new T.CylinderGeometry(a, b, h, n || 20), typeof c === 'string' ? KC.mat(T, c) : c, x, y, z, g), sph = (T, r, c, x, y, z, g) => KC.mesh(T, new T.SphereGeometry(r, 20, 14), typeof c === 'string' ? KC.mat(T, c) : c, x, y, z, g);
  const glow = (T, c) => new T.MeshBasicMaterial({ color: c });
  const sign = (T, text, w, h, bg, fg, lit, vert) => { const k = 150, tx = KC.tex(T, Math.round(w * k), Math.round(h * k), (x, W, H) => { x.fillStyle = bg; x.fillRect(0, 0, W, H); x.strokeStyle = fg; x.lineWidth = 8; x.strokeRect(12, 12, W - 24, H - 24); x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; const L = vert ? [...text] : [text]; let px = vert ? Math.min(W * 0.62, H * 0.8 / L.length) : H * 0.55; x.font = '800 ' + Math.round(px) + 'px Kanit,"Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo",sans-serif'; if (!vert) { const m = x.measureText(text).width; if (m > W * 0.84) { px *= W * 0.84 / m; x.font = '800 ' + Math.round(px) + 'px Kanit,"Noto Sans KR","Malgun Gothic",sans-serif'; } } L.forEach((s, i) => x.fillText(s, W / 2, vert ? H * 0.5 + (i - (L.length - 1) / 2) * px * 1.1 : H / 2 + 4)); });
    const g = new T.Group(); KC.box(T, w, h, 0.14, '#5a4a42', 0.05, g, 0, 0, 0); const f = KC.mesh(T, new T.PlaneGeometry(w * 0.94, h * 0.92), lit ? new T.MeshBasicMaterial({ map: tx, color: '#efe3d0' }) : KC.mat(T, '#ffffff', { map: tx }), 0, 0, 0.078, g); f.userData.noCast = true; return g; };
  const facade = (T, w, h, d, c, rows, cols, seed) => { const g = new T.Group(); const b = KC.box(T, w, h, d, c, 0.12, g, 0, h / 2, 0); g.userData.body = b; KC.box(T, w + 0.16, 0.24, d + 0.16, '#cdbca4', 0.08, g, 0, h, 0); return g; };
  const windows = (T, g, x, y0, z0, z1, ry, rows, n, seed) => { for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) { const z = z0 + (z1 - z0) * (n > 1 ? i / (n - 1) : 0.5), on = ((i * 7 + j * 5 + seed) % 4) !== 0, q = new T.Group(); KC.box(T, 0.98, 1.22, 0.1, '#6b5648', 0.04, q, 0, 0, 0); const p = KC.mesh(T, new T.PlaneGeometry(0.78, 1.02), on ? glow(T, ['#ffd890', '#ffcf7d', '#f7c98a'][(i + j) % 3]) : KC.mat(T, '#5f6d80'), 0, 0, 0.056, q); p.userData.noCast = true; KC.box(T, 0.05, 1.02, 0.03, '#6b5648', 0.01, q, 0, 0, 0.07); if (Math.abs(ry) > 0.1) put(q, g, x, y0 + j * 1.75, z, ry); else put(q, g, z, y0 + j * 1.75, x, 0); } };
  KC.pumpkin = (T, s) => { const g = new T.Group(), m = KC.mat(T, '#e0883a'); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, b = sph(T, 0.3, m, Math.cos(a) * 0.17, 0.27, Math.sin(a) * 0.17, g); b.scale.set(0.8, 0.9, 0.8); } cyl(T, 0.04, 0.06, 0.2, '#6d7a3c', 0, 0.6, 0, g, 8); const f = glow(T, '#ffe08a'); for (const q of [-1, 1]) { const e = KC.mesh(T, new T.CircleGeometry(0.07, 3), f, q * 0.13, 0.36, 0.435, g); e.rotation.z = PI / 2; } const mo = KC.mesh(T, new T.CircleGeometry(0.13, 16, PI, PI), f, 0, 0.24, 0.45, g); mo.userData.noCast = true; g.scale.setScalar(s || 1); return g; };
  KC.flowerBunch = (T, c) => { const g = new T.Group(); const w = KC.mesh(T, new T.ConeGeometry(0.2, 0.62, 16, 1, true), KC.mat(T, '#efe6d6', { side: T.DoubleSide }), 0, 0.31, 0, g); w.rotation.x = PI; for (let i = 0; i < 7; i++) { const a = i / 6 * TAU, r = i === 6 ? 0 : 0.15; sph(T, 0.1, i % 3 ? '#fbf6ec' : c || '#f0d9a0', Math.cos(a) * r, 0.66 + (i === 6 ? 0.05 : 0), Math.sin(a) * r, g); } return g; };
  KC.candle = (T) => { const g = new T.Group(); cyl(T, 0.1, 0.11, 0.3, '#f6ecd8', 0, 0.15, 0, g, 16); const f = KC.mesh(T, new T.SphereGeometry(0.06, 12, 10), glow(T, '#ffdf8e'), 0, 0.4, 0, g); f.scale.y = 1.8; f.userData.noCast = f.userData.fx = true; g.userData.f = f; return g; };

  KC.alleySet = (T) => { const g = new T.Group(), noCast = []; KC.box(T, 13.0, 0.8, 11.6, '#a8988a', 0.3, g, 0, -0.42, 0);
    const pv = KC.tex(T, 256, 256, (x) => { x.fillStyle = '#b9aa9a'; x.fillRect(0, 0, 256, 256); x.strokeStyle = 'rgba(80,60,50,.28)'; x.lineWidth = 4; for (let j = 0; j < 4; j++) for (let i = -1; i < 3; i++) x.strokeRect(i * 128 + (j % 2) * 64, j * 64, 128, 64); }, [3, 5]); const fl = new T.Mesh(new T.PlaneGeometry(6.3, 11.2), KC.mat(T, '#ffffff', { map: pv })); fl.rotation.x = -PI / 2; fl.position.set(0, 0.002, 0); g.add(fl); noCast.push(fl);
    const shell = (o) => o.traverse((m) => m.isMesh && noCast.push(m));
    const L = put(facade(T, 3.0, 8.4, 11, '#b98a72'), g, -4.75, 0, 0); shell(L); windows(T, g, -3.24, 4.0, -4.2, 4.2, PI / 2, 3, 6, 1);
    const R1 = put(facade(T, 3.0, 6.0, 4.6, '#9c8f9e'), g, 4.75, 0, -3.2); shell(R1); windows(T, g, 3.24, 3.7, -4.7, -1.8, -PI / 2, 2, 3, 2); windows(T, g, -0.88, 3.7, 4.0, 5.4, 0, 2, 2, 3);
    const R2 = put(facade(T, 3.0, 1.15, 6.2, '#a88b78'), g, 4.75, 0, 2.3); shell(R2); for (let i = 0; i < 3; i++) put(KC.potSmall(T, '#8fa36a'), g, 4.2 + (i % 2) * 0.9, 1.24, 0.4 + i * 1.7);
    const B = put(facade(T, 5.9, 7.2, 0.7, '#8a7a86'), g, 0, 0, -5.4); shell(B); windows(T, g, -5.0, 3.9, -1.9, 1.9, 0, 2, 3, 5);
    put(sign(T, 'ITAEWON', 4.2, 0.95, '#3a2f3a', '#ffd98c', true), g, 0, 2.75, -4.95); put(sign(T, '포차', 0.9, 2.2, '#9c3f3a', '#ffe9bf', true, true), g, -2.98, 5.0, -2.5, 0.5); put(sign(T, '노래방', 0.9, 2.7, '#2f5a63', '#d9f3e4', true, true), g, -2.98, 4.8, 0.9, 0.5); put(sign(T, '호프', 0.9, 2.0, '#8a6424', '#fff0c8', true, true), g, 2.95, 4.3, -1.2, -0.35);
    for (let i = 0; i < 4; i++) { const z = -4.0 + i * 2.6; KC.box(T, 0.12, 2.2, 1.7, ['#7a4a3c', '#4f6467', '#7a4a3c', '#5b5468'][i], 0.05, g, -3.22, 1.1, z); const gl = KC.mesh(T, new T.PlaneGeometry(1.3, 1.3), glow(T, ['#ffd58a', '#f9cf95', '#ffdda0', '#f2c988'][i]), -3.15, 1.35, z, g); gl.rotation.y = PI / 2; gl.userData.noCast = true; }
    const bulbs = []; for (let k = 0; k < 4; k++) { const z = -3.8 + k * 2.3; for (let i = 0; i <= 10; i++) { const u = i / 10, y = 6.0 - Math.sin(u * PI) * 0.75; const b = KC.mesh(T, new T.SphereGeometry(0.085, 10, 8), glow(T, i % 2 ? '#ffd27a' : '#ff9f5a'), -3.2 + 6.4 * u, y - k * 0.0, z, g); b.userData.fx = b.userData.noCast = true; bulbs.push(b); } }
    put(KC.pumpkin(T, 1.0), g, 4.0, 1.18, 4.6); put(KC.pumpkin(T, 0.8), g, 5.0, 1.18, 4.3); 
    const F = new T.Group(); g.add(F); const cs = []; for (let i = 0; i < 17; i++) put(KC.flowerBunch(T, ['#f0d9a0', '#e9c2b4', '#d7d3ea'][i % 3]), F, -2.75 + (i % 9) * 0.42 * 0.98, 0, -1.6 - Math.floor(i / 9) * 0.62 + 0.12 * Math.sin(i * 2.3), i); for (let i = 0; i < 9; i++) cs.push(put(KC.candle(T), F, -2.6 + i * 0.45, 0, -0.85 + 0.12 * Math.sin(i * 1.7)));
    return { g, noCast, flowers: F, tick: (t) => { cs.forEach((c, i) => c.userData.f.scale.set(1, 1.7 + 0.25 * Math.sin(t * 7 + i * 2), 1)); } }; };

  KC.meterSet = (T) => { const g = new T.Group(), noCast = []; KC.box(T, 11.4, 0.8, 9.6, '#c79a68', 0.3, g, 0, -0.42, 0); const ft = KC.tex(T, 256, 256, (x) => { x.fillStyle = '#e4c79c'; x.fillRect(0, 0, 256, 256); x.fillStyle = 'rgba(120,70,30,.2)'; for (let i = 0; i < 4; i++) { x.fillRect(0, i * 64, 256, 3); x.fillRect((i % 2) * 128 + 40, i * 64, 3, 64); } }, [3, 3]); const fl = new T.Mesh(new T.PlaneGeometry(11, 9.2), KC.mat(T, '#ffffff', { map: ft })); fl.rotation.x = -PI / 2; fl.position.y = 0.002; g.add(fl); noCast.push(fl);
    const bk = KC.box(T, 11.2, 6.2, 0.4, '#d9cdb8', 0.14, g, 0, 3.1, -4.55); noCast.push(bk); KC.box(T, 11.2, 0.5, 0.5, '#b98f62', 0.1, g, 0, 0.25, -4.45);
    for (let i = 0; i < 5; i++) KC.box(T, 0.1, 5.4, 0.06, '#c9b99e', 0.02, g, -4.4 + i * 2.2, 3.1, -4.33); put(KC.plant(T, 0.95), g, 4.7, 0, -3.5); 
    const tile = new T.Group(); g.add(tile); const M = 1.95, a = KC.box(T, M, 0.05, M, '#f3e6c4', 0.02, tile, 0, 0, 0); noCast.push(a); for (const s of [-1, 1]) { KC.box(T, M + 0.2, 0.07, 0.1, '#d98f3a', 0.02, tile, 0, 0, s * (M / 2 + 0.05)); KC.box(T, 0.1, 0.07, M + 0.2, '#d98f3a', 0.02, tile, s * (M / 2 + 0.05), 0, 0); }
    const bal = new T.Group(); g.add(bal); const bm = KC.mat(T, '#cf6f5a', { roughness: 0.45 }), b = sph(T, 1, bm, 0, 1.75, 0, bal), kn = KC.mesh(T, new T.ConeGeometry(0.12, 0.2, 12), bm, 0, 0.7, 0, bal), W = [-1, 1].map((s) => { const p = new T.Group(); KC.box(T, 0.3, 3.1, 2.3, '#b08457', 0.1, p, 0, 1.6, 0); KC.box(T, 0.7, 0.24, 2.4, '#8f6842', 0.08, p, s * 0.2, 0.12, 0); bal.add(p); return p; });
    const mat = KC.box(T, 4.6, 0.12, 2.4, '#7f9a8c', 0.05, g, 0, 0.06, 0);
    return { g, noCast, tile, mat, balloon: { g: bal, set: (k, br) => { const r = 0.78 + (1 - k) * 0.22 * br, x = r * (1 - 0.52 * k); b.scale.set(x, r * (1 + 0.1 * k), r * (1 + 0.1 * k)); b.position.y = 1.75; kn.position.y = 1.75 - r * (1 + 0.1 * k) - 0.05; W[0].position.x = -(k > 0.02 ? x + 0.15 : 1.75) * 1 - (1 - k) * 0.6 * (k > 0.02 ? 1 : 0); W[1].position.x = -W[0].position.x; } } }; };

  KC.stageSet = (T) => { const g = new T.Group(), noCast = []; KC.box(T, 12.8, 0.8, 11.6, '#8f8576', 0.3, g, 0, -0.42, 0); const gr = KC.box(T, 12.5, 0.06, 11.3, '#b7ab97', 0.03, g, 0, -0.027, 0); noCast.push(gr);
    KC.box(T, 9.4, 1.1, 2.0, '#6f5a4c', 0.1, g, -0.4, 0.55, -4.6); const sc = KC.tex(T, 1024, 512, (x) => { x.fillStyle = '#3b3244'; x.fillRect(0, 0, 1024, 512); }), pn = KC.box(T, 7.6, 3.9, 0.3, '#4c4048', 0.08, g, -0.4, 3.3, -5.35); noCast.push(pn); const fc = KC.mesh(T, new T.PlaneGeometry(7.2, 3.6), new T.MeshBasicMaterial({ map: sc, color: '#efe3d0' }), -0.4, 3.3, -5.19, g); fc.userData.noCast = true;
    for (const x of [-5.0, 4.2]) { cyl(T, 0.1, 0.1, 6.4, '#7d7468', x, 3.2, -5.0, g, 12); for (let i = 0; i < 2; i++) { const s = new T.Group(); KC.box(T, 1.0, 1.0, 0.8, '#4a4048', 0.08, s, 0, 0.5, 0); const c = cyl(T, 0.33, 0.33, 0.05, '#8a7d74', 0, 0.5, 0.42, s, 24); c.rotation.x = PI / 2; put(s, g, x + (x < 0 ? 0.0 : 0.0), i * 1.02, -3.9); } } KC.box(T, 9.6, 0.2, 0.2, '#7d7468', 0.05, g, -0.4, 6.3, -5.0);
    const lamps = [-3.4, -1.4, 0.6, 2.6].map((x, i) => { cyl(T, 0.18, 0.26, 0.4, '#4a4048', x, 6.0, -4.9, g, 16); const c = KC.mesh(T, new T.ConeGeometry(0.95, 4.6, 24, 1, true), new T.MeshBasicMaterial({ color: ['#ffe2a0', '#f5b98a', '#cfe0ee', '#ffe2a0'][i], transparent: true, opacity: 0.16, depthWrite: false, side: T.DoubleSide }), 0, -2.3, 0); const p = new T.Group(); p.add(c); put(p, g, x, 5.9, -4.8); c.userData.fx = c.userData.noCast = true; return p; });
    const fence = new T.Group(); g.add(fence); for (let i = 0; i < 4; i++) { const z = -2.1 + i * 2.05; for (const y of [0.3, 1.75]) { const r = cyl(T, 0.05, 0.05, 1.95, '#a9a39a', -5.2, y, z, fence, 10); r.rotation.x = PI / 2; } for (let k = 0; k <= 5; k++) cyl(T, 0.032, 0.032, 1.45, '#a9a39a', -5.2, 1.02, z - 0.95 + k * 0.38, fence, 8); }
    const gate = new T.Group(); g.add(gate); for (const z of [0.6, 3.8]) KC.box(T, 0.26, 3.9, 0.26, '#6e8f72', 0.06, gate, 5.5, 1.95, z); KC.box(T, 0.3, 0.3, 3.5, '#6e8f72', 0.06, gate, 5.5, 3.95, 2.2); put(sign(T, 'ทางออก', 2.5, 0.85, '#2f7a55', '#f4fff2', true), gate, 5.3, 4.65, 2.2, -0.25);
    return { g, noCast, gate, fence, board: (fn) => { const c = sc.image; fn(c.getContext('2d'), c.width, c.height); sc.needsUpdate = true; }, tick: (t) => lamps.forEach((p, i) => (p.rotation.z = 0.22 * Math.sin(t * 0.7 + i * 1.6))) }; };
})();

/* ---------- v1.12 (Dec 2026, choe-sat-rai.js): wild animals + wild sets. KD scale: 1 m = 1.85-1.95 units; every animal faces +z, feet on y = 0.
   KC.beast(T, 'tiger'|'lion'|'bear') and KC.croc(T): call userData.pose({...}) every frame.
     beast pose: pitch (0 = on four legs, ~1.2 = standing on the hind legs), crouch, step (phase, rad), amp (stride), run (gallop), mouth 0..1, nod, turn, paw 0..1 (front paws off the ground), pawY, pawZ, swipe, hug (climbing a trunk in front of it), tail (time)
     KC.stride(dist, amp) = phase for a walked distance, so paws do not skate. Croc pose: step, amp, mouth, turn, tail; sink it with position.y (-0.42 = only eyes and back above water).
   KC.backMask(ch): painted face mask on the back of a KD figure's head. KC.tuft, KC.acacia, KC.mangrove, KC.dust (userData.tick(t, t0)).
   Sets: wildSet (open meadow for a line-up), jungleSet, mangroveSet, savannaSet, bearSet (.trunk to climb), yamaSet (Japanese mountain), crocSet (water left x < -1.6, bank, grass right; .ruler). ---------- */
(function () {
  const KC = window.KC, PI = Math.PI, TAU = PI * 2, V3 = (x, y, z) => new THREE.Vector3(x, y, z), UPV = V3(0, 1, 0);
  const cl = (a, b, c) => Math.max(b == null ? 0 : b, Math.min(c == null ? 1 : c, a)), lerp = (a, b, k) => a + (b - a) * k;
  const M = (T, c, x) => (typeof c === 'string' ? KC.mat(T, c, x) : c);
  const sph = (T, r, c, x, y, z, p, sx, sy, sz) => { const m = KC.mesh(T, new T.SphereGeometry(r, 26, 18), M(T, c), x, y, z, p); if (sx) m.scale.set(sx, sy, sz); return m; };
  const cyl = (T, a, b, h, c, x, y, z, p, n) => KC.mesh(T, new T.CylinderGeometry(a, b, h, n || 18), M(T, c), x, y, z, p);
  const cone = (T, r, h, c, x, y, z, p, n) => KC.mesh(T, new T.ConeGeometry(r, h, n || 12), M(T, c), x, y, z, p);
  const put = (o, p, x, y, z, ry) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; p.add(o); return o; };
  /* smooth tube along z through stations [z, y, rx, ry]; u = 0 on the back, 0.5 on the belly */
  const loft = (T, S, nu, nv) => { nu = nu || 40; nv = nv || 56; const pos = [], uv = [], idx = [], n = S.length - 1, at = (v) => { const f = cl(v) * n, i = Math.min(n - 1, Math.floor(f)), u = f - i, a = S[Math.max(0, i - 1)], b = S[i], c = S[i + 1], d = S[Math.min(n, i + 2)]; return [0, 1, 2, 3].map((k) => { const q = 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u); return k > 1 ? Math.max(0.004, q) : q; }); };
    for (let j = 0; j <= nv; j++) { const [z, y, rx, ry] = at(j / nv); for (let i = 0; i <= nu; i++) { const a = i / nu * TAU; pos.push(rx * Math.sin(a), y + ry * Math.cos(a), z); uv.push(i / nu, j / nv); } }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const N = g.attributes.normal; for (let j = 0; j <= nv; j++) { const a = j * (nu + 1), b = a + nu, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } return g; };
  KC.loft = loft;
  const ik = (a, t, l1, l2, pole) => { const d = t.clone().sub(a), D = cl(d.length(), 0.1, (l1 + l2) * 0.998); d.normalize(); const c = (l1 * l1 + D * D - l2 * l2) / (2 * D), h = Math.sqrt(Math.max(0, l1 * l1 - c * c)), p = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(); return [a.clone().addScaledVector(d, c).addScaledVector(p, h), a.clone().addScaledVector(d, D)]; };
  const aim = (m, a, b) => { m.position.copy(a); m.quaternion.setFromUnitVectors(UPV, b.clone().sub(a).normalize()); };
  const bone = (T, r1, r2, L, m, p) => { const g = new T.Group(); cyl(T, r2, r1, L, m, 0, L / 2, 0, g, 16); sph(T, r1, m, 0, 0, 0, g); sph(T, r2, m, 0, L, 0, g); p.add(g); return g; };
  KC.stride = (dist, amp) => dist / (4 * (amp || 0.42)) * TAU;

  const KIND = {
    tiger: { fur: '#c17a38', belly: '#efe3cc', dark: '#2e2019', legs: '#c17a38', s: 1.0, w: 1, lr: 1, tail: 1, head: 1 },
    lion: { fur: '#c8995a', belly: '#e2c899', dark: '#5e3820', legs: '#c39453', s: 1.1, w: 0.98, lr: 1.02, tail: 1, head: 1.02, mane: ['#7a4a28', '#5e3820', '#8d5a30'] },
    bear: { fur: '#352e2a', belly: '#352e2a', dark: '#1d1917', legs: '#2f2926', s: 0.98, w: 1.32, lr: 1.28, tail: 0, head: 1.1 } };
  KC.beast = (T, kind) => { const K = KIND[kind], g = new T.Group(), ud = g.userData; g.scale.setScalar(K.s); ud.nm = { tiger: 'เสือ', lion: 'สิงโต', bear: 'หมี' }[kind]; const HY = 1.45, HZ = -1.0, B = (ud.body = new T.Group()); g.add(B); const w = K.w, bear = kind === 'bear';
    const tx = KC.tex(T, 512, 1024, (x, W, H) => { x.fillStyle = K.fur; x.fillRect(0, 0, W, H); if (!bear) { const gr = x.createLinearGradient(0, 0, W, 0); gr.addColorStop(0.3, 'rgba(0,0,0,0)'); gr.addColorStop(0.42, K.belly); gr.addColorStop(0.58, K.belly); gr.addColorStop(0.7, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, W, H); }
      if (kind === 'tiger') { x.fillStyle = K.dark; for (let i = 0; i < 17; i++) for (const s of [0, 1]) { const y0 = 90 + i * 51 + (s ? 14 : 0), len = W * (0.3 + 0.07 * Math.sin(i * 2.7 + s)), th = 10 + 5 * Math.sin(i * 1.9 + s * 2), X = (u) => (s ? W - u : u); x.beginPath(); x.moveTo(X(0), y0 - th); x.bezierCurveTo(X(len * 0.35), y0 - th - 14, X(len * 0.7), y0 + 16, X(len), y0 + 4); x.bezierCurveTo(X(len * 0.7), y0 + 32, X(len * 0.35), y0 + th + 2, X(0), y0 + th); x.fill(); if (i % 2) { x.beginPath(); x.ellipse(X(len * 0.82), y0 + 27, 34, 5, s ? 0.25 : -0.25, 0, TAU); x.fill(); } } }
      if (bear) { x.translate(0, H); x.scale(1, -1); x.strokeStyle = '#e6d6b4'; x.lineWidth = 46; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(W * 0.35, H * 0.885); x.quadraticCurveTo(W * 0.42, H * 0.8, W * 0.5, H * 0.775); x.quadraticCurveTo(W * 0.58, H * 0.8, W * 0.65, H * 0.885); x.stroke(); } });
    const st = [[-1.44, 1.6, 0.02, 0.02], [-1.36, 1.58, 0.25, 0.28], [-1.08, 1.54, 0.4, 0.45], [-0.6, 1.5, 0.41, 0.44], [0, 1.47, 0.42, 0.46], [0.55, 1.52, 0.45, 0.53], [0.98, 1.58, 0.42, 0.52], [1.32, 1.72, 0.33, 0.41], [1.62, 1.86, 0.27, 0.33], [1.8, 1.92, 0.02, 0.02]].map(([z, y, a, b]) => [z - HZ, y - HY + (bear ? 0.04 : 0), a * w, b * (bear ? 1.2 : 1)]);
    const bodyM = KC.mat(T, '#ffffff', { map: tx }); KC.mesh(T, loft(T, st), bodyM, 0, 0, 0, B);
    /* head */
    const HD = (ud.head = new T.Group()); HD.position.set(0, 0.5, 2.78); B.add(HD); const hs = new T.Group(); hs.scale.setScalar(K.head); HD.add(hs); const fm = M(T, K.fur), bm = M(T, K.belly), dm = M(T, K.dark, { roughness: 0.5 });
    if (kind === 'tiger') { const ht = KC.tex(T, 512, 256, (x, W, H) => { x.fillStyle = K.fur; x.fillRect(0, 0, W, H); x.fillStyle = K.belly; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(W * 0.25 + s * 34, H * 0.4, 20, 12, 0, 0, TAU); x.fill(); x.beginPath(); x.ellipse(W * 0.25 + s * 66, H * 0.62, 26, 30, 0, 0, TAU); x.fill(); } x.strokeStyle = K.dark; x.lineCap = 'round'; for (let i = 0; i < 4; i++) { x.lineWidth = 7 - i; x.beginPath(); x.moveTo(W * 0.25 - 26 + i * 2, H * (0.12 + i * 0.055)); x.quadraticCurveTo(W * 0.25, H * (0.17 + i * 0.055), W * 0.25 + 26 - i * 2, H * (0.12 + i * 0.055)); x.stroke(); } for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { x.lineWidth = 7; x.beginPath(); x.moveTo(W * 0.25 + s * (74 + i * 5), H * (0.36 + i * 0.1)); x.quadraticCurveTo(W * 0.25 + s * (92 + i * 3), H * (0.38 + i * 0.1), W * 0.25 + s * 112, H * (0.33 + i * 0.11)); x.stroke(); } }); const sk = KC.mesh(T, new T.SphereGeometry(0.42, 40, 28), KC.mat(T, '#ffffff', { map: ht }), 0, 0, 0, hs); sk.scale.set(1.04, 0.94, 1); }
    else sph(T, 0.42, fm, 0, 0, 0, hs, 1.02, 0.95, 1);
    if (kind === 'tiger') for (const s of [-1, 1]) sph(T, 0.2, bm, s * 0.31, -0.17, -0.02, hs, 0.75, 1.1, 0.8);
    const mz = bear ? '#b08f66' : K.belly; if (bear) { sph(T, 0.21, mz, 0, -0.1, 0.4, hs, 0.95, 0.78, 1.25); sph(T, 0.15, mz, 0, -0.02, 0.32, hs, 0.9, 0.9, 1.3); sph(T, 0.075, dm, 0, -0.02, 0.655, hs, 1.2, 0.85, 0.7); } else { sph(T, 0.16, fm, 0, 0.0, 0.33, hs, 0.95, 0.85, 1.3); for (const s of [-1, 1]) sph(T, 0.145, bm, s * 0.09, -0.13, 0.4, hs, 1, 0.85, 1); sph(T, 0.065, kind === 'lion' ? '#5a3a30' : '#c47d72', 0, -0.03, 0.535, hs, 1.25, 0.8, 0.7); }
    const cav = sph(T, 0.13, M(T, '#5c2420'), 0, -0.2, 0.32, hs, 1, 0.5, 1.4), jaw = (ud.jaw = new T.Group()); jaw.position.set(0, -0.2, 0.08); hs.add(jaw); sph(T, 0.15, bear ? mz : bm, 0, -0.05, 0.24, jaw, 0.95, 0.5, 1.45); const tg = sph(T, 0.09, '#c4736a', 0, 0.01, 0.26, jaw, 0.9, 0.35, 1.6), fang = new T.Group(); hs.add(fang); for (const s of [-1, 1]) { const f = cone(T, 0.028, 0.15, '#fbf3e0', s * 0.09, -0.27, bear ? 0.56 : 0.47, fang, 10); f.rotation.x = PI; cone(T, 0.022, 0.1, '#fbf3e0', s * 0.075, 0.06, bear ? 0.42 : 0.38, jaw, 10); }
    for (const s of [-1, 1]) { const ez = bear ? 0.36 : 0.345, ex = bear ? 0.17 : 0.175, ey = 0.09; if (!bear) { sph(T, 0.085, dm, s * ex, ey, ez - 0.015, hs, 1.2, 0.85, 0.6); sph(T, 0.066, M(T, '#e3b04a', { roughness: 0.3 }), s * ex, ey, ez + 0.015, hs, 1.05, 0.85, 0.7); sph(T, 0.032, M(T, '#15100c', { roughness: 0.2 }), s * ex, ey, ez + 0.05, hs, 1, 1.1, 0.6); } else sph(T, 0.05, M(T, '#0f0c0a', { roughness: 0.15 }), s * ex, ey, ez + 0.02, hs); sph(T, 0.013, new T.MeshBasicMaterial({ color: '#ffffff' }), s * ex - 0.018, ey + 0.026, ez + (bear ? 0.062 : 0.068), hs);
      const br = KC.box(T, 0.17, 0.045, 0.07, fm, 0.02, hs, s * ex, ey + 0.082, ez + 0.015); br.rotation.z = s * 0.32; const e = sph(T, bear ? 0.16 : 0.13, fm, s * (bear ? 0.33 : 0.3), bear ? 0.33 : 0.35, -0.06, hs, 1, 1.05, 0.5); e.rotation.z = -s * 0.35; sph(T, bear ? 0.1 : 0.08, bear ? '#5a4c42' : bm, s * (bear ? 0.335 : 0.305), bear ? 0.33 : 0.35, -0.005, hs, 1, 1.05, 0.4); }
    if (K.mane) { const MN = new T.Group(); hs.add(MN); for (let r = 0; r < 4; r++) { const n = [15, 17, 17, 14][r], R = [0.44, 0.56, 0.6, 0.5][r]; for (let i = 0; i < n; i++) { const a = (i + r * 0.5) / n * TAU, lo = Math.cos(a) < 0 ? 1.18 : 1, m = sph(T, 0.21, K.mane[(i + r) % 3], Math.sin(a) * R, Math.cos(a) * R * lo - 0.02, -0.06 - r * 0.2, MN, 0.72, 1.35, 0.8); m.rotation.z = -a; } } sph(T, 0.5, K.mane[1], 0, -0.05, -0.42, MN, 1.05, 1.15, 0.9); sph(T, 0.3, K.mane[1], 0, -0.6, -0.35, MN, 1, 1.3, 1); }
    /* tail */
    const TL = (ud.tl = []); let tp = new T.Group(); tp.position.set(0, 0.2, -0.38); B.add(tp); if (K.tail) { tp.rotation.x = -2.3; for (let i = 0; i < 8; i++) { const r = 0.085 - i * 0.004; cyl(T, r - 0.004, r, 0.24, kind === 'tiger' && i % 2 ? dm : fm, 0, 0.12, 0, tp, 12); sph(T, r, kind === 'tiger' && i % 2 ? dm : fm, 0, 0.24, 0, tp); TL.push(tp); const q = new T.Group(); q.position.y = 0.24; tp.add(q); tp = q; } if (kind === 'lion') sph(T, 0.13, K.mane[1], 0, 0.04, 0, tp, 0.9, 1.5, 0.9); } else sph(T, 0.14, fm, 0, 0.02, 0, tp);
    /* legs: 0 FL, 1 FR, 2 HL, 3 HR */
    const lm = M(T, K.legs), LG = (ud.legs = []), LU = 0.76, LL = 0.72, q = K.lr; const strp = (b, r) => { if (kind === 'tiger') for (const y of [0.24, 0.42, 0.58]) { const t = KC.mesh(T, new T.TorusGeometry(r, 0.022, 6, 22), dm, 0, y, 0, b); t.rotation.x = PI / 2 + 0.2; } };
    for (let i = 0; i < 4; i++) { const f = i < 2, s = i % 2 ? -1 : 1, up = bone(T, (f ? 0.24 : 0.29) * q, 0.15 * q, LU, lm, g), lo = bone(T, 0.15 * q, 0.115 * q, LL, lm, g), pw = new T.Group(); g.add(pw); sph(T, 0.17 * q, bear ? lm : bm, 0, 0.0, 0.07, pw, 0.95, 0.62, 1.3); for (let k = 0; k < 4; k++) { sph(T, 0.058 * q, bear ? lm : bm, (k - 1.5) * 0.085 * q, -0.02, 0.25 * q, pw); if (bear) { const c = cone(T, 0.02, 0.12, '#cbbd9c', (k - 1.5) * 0.085 * q, -0.03, 0.34 * q, pw, 8); c.rotation.x = PI / 2 + 0.3; } } if (!f) sph(T, 0.33 * q, lm, 0, 0.12, 0, up, 0.72, 1.15, 1.05); strp(up, 0.185 * q); strp(lo, 0.128 * q);
      LG.push({ f, s, up, lo, pw, hip: V3(s * 0.27 * w, (f ? 1.38 : 1.4) - HY, (f ? 0.9 : -1.0) - HZ), z0: f ? 0.92 : -1.02, x0: s * 0.27 * w }); }
    ud.pose = (P) => { P = P || {}; const pit = P.pitch || 0, bob = P.step == null ? 0 : (P.run ? 0.1 * Math.sin(P.step) : 0.02 * Math.sin(P.step * 2)); B.position.set(0, HY - (P.crouch || 0) + bob, HZ + (P.back || 0)); B.rotation.set(-pit - (P.run && P.step != null ? 0.07 * Math.cos(P.step) : 0) , 0, 0); B.updateMatrix(); const amp = P.amp || 0.42;
      LG.forEach((L, i) => { const hip = L.hip.clone().applyMatrix4(B.matrix), ph0 = P.run ? [0, 0.5, PI, PI + 0.5][i] : [0, PI, PI, 0][i], ph = (P.step || 0) + ph0, on = P.step == null ? 0 : 1; const foot = V3(L.x0, 0.105 * q + (P.run ? 0.34 : 0.2) * Math.max(0, Math.cos(ph)) * on, L.z0 + amp * Math.sin(ph) * on + (P.back || 0)); let pole = V3(0, 0.1, L.f ? -1 : 1), k = 0; if (P.hug && !L.f) { foot.set(L.x0 * 1.5, 0.45 + 0.28 * Math.sin(ph) * on, L.z0 + 0.62); pole = V3(L.s, 0.4, 0.2); }
        if (L.f && P.paw) { k = cl(P.paw); foot.lerp(V3(hip.x + L.s * 0.1, hip.y + (P.pawY == null ? -0.75 : P.pawY) + (L.s > 0 ? 0 : (P.swipe || 0)) + (P.hug ? 0.3 * Math.sin(ph) * on : 0), hip.z + (P.pawZ == null ? 0.6 : P.pawZ)), k); pole = V3(L.s * 0.35 * k, -0.6 * k + 0.1, L.f ? -1 : 1); }
        const [kn, an] = ik(hip, foot, LU, LL, pole); aim(L.up, hip, kn); aim(L.lo, kn, an); L.pw.position.copy(an); L.pw.rotation.set(k * 0.9 + 0.8 * Math.max(0, -Math.sin(ph)) * Math.max(0, Math.cos(ph)) * on, 0, 0); });
      HD.rotation.set(pit * 0.92 + (P.nod || 0), P.turn || 0, P.tilt || 0); const mo = cl(P.mouth || 0); jaw.rotation.x = 0.62 * mo; fang.visible = mo > 0.08; cav.visible = mo > 0.08; TL.forEach((s, i) => { if (i) { s.rotation.z = 0.16 * Math.sin((P.tail || 0) * 1.8 - i * 0.55); s.rotation.x = i > 4 ? 0.3 : 0.08; } }); return g; };
    ud.pose({}); return g; };

  KC.croc = (T) => { const g = new T.Group(), ud = g.userData, sk = '#75794f', be = '#cfc79b'; ud.nm = 'จระเข้'; const tx = KC.tex(T, 256, 512, (x, W, H) => { x.fillStyle = sk; x.fillRect(0, 0, W, H); const gr = x.createLinearGradient(0, 0, W, 0); gr.addColorStop(0.32, 'rgba(0,0,0,0)'); gr.addColorStop(0.42, be); gr.addColorStop(0.58, be); gr.addColorStop(0.68, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, W, H); x.fillStyle = 'rgba(52,54,32,.5)'; for (let i = 0; i < 20; i++) for (let k = 0; k < 6; k++) { const u = ((k + (i % 2) * 0.5) / 6 * 0.62 - 0.31 + 1) % 1; x.beginPath(); x.roundRect(u * W - 9, i * 25 + 4, 17, 17, 6); x.fill(); } }), bmt = KC.mat(T, '#ffffff', { map: tx, roughness: 0.6 }), sm = M(T, sk, { roughness: 0.6 }), dk = M(T, '#575b39', { roughness: 0.6 });
    const B = new T.Group(); g.add(B); KC.mesh(T, loft(T, [[-1.15, 0.36, 0.2, 0.16], [-1.0, 0.38, 0.34, 0.24], [-0.6, 0.42, 0.48, 0.31], [0, 0.43, 0.53, 0.33], [0.55, 0.44, 0.47, 0.31], [0.95, 0.46, 0.36, 0.27], [1.25, 0.46, 0.33, 0.23], [1.35, 0.46, 0.02, 0.02]]), bmt, 0, 0, 0, B);
    for (let i = 0; i < 9; i++) for (const s of [-0.24, -0.08, 0.08, 0.24]) { const c = cone(T, 0.055, 0.1, dk, s, 0.75 - Math.abs(s) * 0.22 - 0.02 * Math.abs(i - 4), -0.85 + i * 0.21, B, 5); c.userData.fx = true; }
    const TL = (ud.tl = []); let tp = new T.Group(); tp.position.set(0, 0.36, -1.02); B.add(tp); for (let i = 0; i < 8; i++) { const r = 0.27 - i * 0.031, r2 = 0.27 - (i + 1) * 0.031; const c = KC.mesh(T, new T.CylinderGeometry(r2, r, 0.33, 16), sm, 0, 0, -0.165, tp); c.rotation.x = -PI / 2; c.scale.x = 0.8; sph(T, r2, sm, 0, 0, -0.33, tp, 0.8, 1, 1); for (const s of i < 4 ? [-0.1, 0.1] : [0]) { const f = cone(T, 0.05, 0.13, dk, s * (1 - i * 0.15), r * 0.98, -0.17, tp, 5); f.userData.fx = true; } TL.push(tp); const q = new T.Group(); q.position.z = -0.33; tp.add(q); tp = q; }
    const H = (ud.head = new T.Group()); H.position.set(0, 0.47, 1.2); B.add(H); KC.mesh(T, loft(T, [[-0.1, 0.02, 0.2, 0.12], [0.05, 0.05, 0.33, 0.17], [0.3, 0.05, 0.31, 0.15], [0.6, 0.02, 0.2, 0.1], [0.95, 0.01, 0.16, 0.085], [1.2, 0.02, 0.18, 0.095], [1.34, 0.02, 0.1, 0.06], [1.37, 0.02, 0.01, 0.01]], 28, 40), sm, 0, 0, 0, H);
    for (const s of [-1, 1]) { sph(T, 0.095, sm, s * 0.16, 0.2, 0.24, H, 0.9, 1, 1.15); sph(T, 0.06, M(T, '#e0b64c', { roughness: 0.25 }), s * 0.195, 0.215, 0.275, H); sph(T, 0.03, '#15100c', s * 0.225, 0.222, 0.312, H, 0.6, 1.3, 0.8); sph(T, 0.045, dk, s * 0.065, 0.105, 1.22, H, 1, 0.7, 1); }
    const J = (ud.jaw = new T.Group()); J.position.set(0, -0.06, 0.1); H.add(J); KC.mesh(T, loft(T, [[0, -0.05, 0.25, 0.08], [0.25, -0.05, 0.26, 0.08], [0.55, -0.05, 0.17, 0.06], [0.9, -0.05, 0.13, 0.05], [1.14, -0.05, 0.13, 0.05], [1.22, -0.05, 0.01, 0.01]], 24, 30), M(T, be), 0, 0, 0, J); const mm = sph(T, 0.2, '#b5685c', 0, 0.0, 0.5, J, 0.65, 0.12, 2.4); mm.userData.fx = true;
    for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { const z = 0.42 + i * 0.115, x = s * (0.2 - 0.05 * Math.sin(Math.min(1, i / 5) * PI / 2) + (i > 5 ? 0.012 : 0)); const u = cone(T, 0.021, 0.085, '#fbf3e0', x, -0.055, z, H, 7); u.rotation.x = PI; cone(T, 0.019, 0.075, '#fbf3e0', x * 0.84, 0.02, z - 0.13, J, 7); }
    const LG = []; for (let i = 0; i < 4; i++) { const f = i < 2, s = i % 2 ? -1 : 1, up = bone(T, 0.13, 0.095, 0.4, sm, g), lo = bone(T, 0.095, 0.07, 0.36, sm, g), pw = new T.Group(); g.add(pw); sph(T, 0.1, sm, 0, 0, 0.04, pw, 1.1, 0.5, 1.4); for (let k = 0; k < 4; k++) sph(T, 0.035, dk, (k - 1.5) * 0.06, -0.01, 0.17, pw, 0.8, 0.7, 1.6); LG.push({ up, lo, pw, s, hip: V3(s * (f ? 0.36 : 0.36), 0.38, f ? 0.72 : -0.72), foot: V3(s * 0.8, 0.06, f ? 0.85 : -0.62) }); }
    ud.pose = (P) => { P = P || {}; const on = P.step == null ? 0 : 1, st = P.step || 0, am = P.amp || 0.24; B.rotation.y = 0.07 * Math.sin(st) * on; LG.forEach((L, i) => { const ph = st + [0, PI, PI, 0][i], ft = L.foot.clone(); ft.z += am * Math.sin(ph) * on; ft.y += 0.12 * Math.max(0, Math.cos(ph)) * on; const [k, a] = ik(L.hip, ft, 0.4, 0.36, V3(L.s * 0.4, 1, 0)); aim(L.up, L.hip, k); aim(L.lo, k, a); L.pw.position.copy(a); L.pw.rotation.y = L.s * 0.35; });
      H.rotation.set((P.nod || 0) - 0.3 * cl(P.mouth || 0), P.turn || 0, 0); J.rotation.x = 0.3 * cl(P.mouth || 0) + 0.24 * cl(P.mouth || 0); TL.forEach((s, i) => (s.rotation.y = 0.13 * Math.sin((P.tail || 0) * 1.6 - i * 0.6) + (on ? 0.07 * Math.sin(st - i * 0.6) : 0))); return g; }; ud.pose({}); return g; };

  KC.backMask = (T, ch) => { const tx = KC.tex(T, 512, 512, (x, W, H) => { x.fillStyle = '#efd3a8'; x.fillRect(0, 0, W, H); x.strokeStyle = '#3a241a'; x.fillStyle = '#3a241a'; x.lineCap = 'round'; for (const s of [-1, 1]) { x.fillStyle = '#fffaf0'; x.beginPath(); x.ellipse(256 + s * 92, 215, 58, 40, 0, 0, TAU); x.fill(); x.lineWidth = 9; x.stroke(); x.fillStyle = '#3a241a'; x.beginPath(); x.arc(256 + s * 92, 217, 24, 0, TAU); x.fill(); x.lineWidth = 19; x.beginPath(); x.moveTo(256 + s * 38, 145); x.quadraticCurveTo(256 + s * 95, 108, 256 + s * 155, 140); x.stroke(); } x.lineWidth = 10; x.beginPath(); x.moveTo(256, 225); x.lineTo(238, 305); x.lineTo(272, 305); x.stroke(); x.lineWidth = 24; x.beginPath(); x.moveTo(165, 358); x.quadraticCurveTo(256, 318, 347, 358); x.stroke(); x.fillStyle = '#a5483a'; x.beginPath(); x.ellipse(256, 402, 56, 17, 0, 0, TAU); x.fill(); });
    const g = new T.Group(); ch.userData.headSpace.add(g); const m = KC.mesh(T, new T.SphereGeometry(1.17, 40, 30, PI * 1.5 - 0.98, 1.96, 0.72, 1.62), KC.mat(T, '#ffffff', { map: tx, side: T.DoubleSide }), 0, 0, 0, g); m.scale.set(0.96, 1.02, 1); const st = KC.mesh(T, new T.TorusGeometry(1.1, 0.03, 8, 48), KC.mat(T, '#7a3a2c'), 0, 0.12, -0.02, g); st.rotation.x = PI / 2; return g; };

  KC.tuft = (T, s, c) => { const g = new T.Group(); c = c || ['#b79a55', '#c9ad66', '#a48848']; for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.05 + 0.02 * i, h = (0.7 + 0.35 * ((i * 0.618) % 1)) * (s || 1), b = cone(T, 0.05 * (s || 1), h, c[i % c.length], Math.sin(a) * r * (s || 1), h / 2 - 0.02, Math.cos(a) * r * (s || 1), g, 6); b.rotation.set(Math.cos(a) * 0.22, 0, -Math.sin(a) * 0.22); } return g; };
  KC.acacia = (T, s) => { s = s || 1; const g = new T.Group(); const tr = cyl(T, 0.16 * s, 0.28 * s, 2.6 * s, '#7c5b40', 0, 1.3 * s, 0, g); for (const [a, l] of [[0.6, 1.4], [-0.55, 1.5], [0.1, 1.2]]) { const b = cyl(T, 0.08 * s, 0.14 * s, l * s, '#7c5b40', -Math.sin(a) * l * s / 2, (2.5 + Math.cos(a) * l / 2) * s, 0.1 * a * s, g, 10); b.rotation.z = a; } [[0, 3.95, 0, 1.5], [-1.0, 3.7, 0.2, 1.1], [1.05, 3.65, -0.1, 1.05], [0.2, 3.75, 0.6, 1.0]].forEach(([x, y, z, r], i) => sph(T, r * s, i % 2 ? '#7f8b4a' : '#8c9853', x * s, y * s, z * s, g, 1, 0.3, 0.85)); return g; };
  KC.mangrove = (T, s) => { s = s || 1; const g = new T.Group(), bk = M(T, '#7d6048'); cyl(T, 0.15 * s, 0.2 * s, 1.9 * s, bk, 0, 2.0 * s, 0, g, 12); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + 0.2, R = (0.75 + 0.25 * (i % 2)) * s, c = new T.CatmullRomCurve3([V3(0, (1.15 + 0.3 * (i % 3)) * s, 0), V3(Math.sin(a) * R * 0.6, (0.95 + 0.2 * (i % 3)) * s, Math.cos(a) * R * 0.6), V3(Math.sin(a) * R, -0.15, Math.cos(a) * R)]); KC.mesh(T, new T.TubeGeometry(c, 16, 0.05 * s, 8), bk, 0, 0, 0, g); } [[0, 3.5, 0, 1.0], [0.75, 3.1, 0.2, 0.75], [-0.75, 3.15, -0.1, 0.78], [0.1, 3.0, 0.65, 0.65]].forEach(([x, y, z, r], i) => sph(T, r * s, i % 2 ? '#5f8a58' : '#6e9862', x * s, y * s, z * s, g)); return g; };
  KC.dust = (T, n) => { const g = new T.Group(), L = []; g.userData.fx = true; for (let i = 0; i < (n || 9); i++) { const m = new T.MeshStandardMaterial({ color: '#d9c094', roughness: 1, transparent: true, opacity: 0, depthWrite: false }), s = KC.mesh(T, new T.SphereGeometry(0.3, 14, 10), m, 0, 0, 0, g); s.userData.noCast = true; L.push(s); } g.userData.tick = (t, t0) => { const u = (t - t0) / 1.3; g.visible = u > 0 && u < 1; if (!g.visible) return; L.forEach((s, i) => { const a = i * 2.4, r = (0.3 + 0.9 * u) * (0.6 + 0.4 * ((i * 0.618) % 1)); s.position.set(Math.sin(a) * r, 0.18 + 0.5 * u * ((i * 0.37) % 1), Math.cos(a) * r * 0.7); s.scale.setScalar(0.5 + 1.1 * u); s.material.opacity = 0.55 * (1 - u); }); }; g.userData.tick(0, 9); return g; };

  const leafy = (T, g, L) => L.forEach(([x, z, r], i) => { const b = new T.Group(); for (const [dx, dz, k] of [[0, 0, 1], [0.7, 0.15, 0.75], [-0.65, 0.1, 0.8]]) sph(T, r * k, ['#6e9c50', '#7dab5a', '#5f8c48'][(i + (k < 1 ? 1 : 0)) % 3], dx * r, r * 0.55 * k, dz * r, b, 1, 0.85, 1); put(b, g, x, 0, z); });
  const tall = (T, g, x, z, h, r, c) => { cyl(T, r * 0.75, r, h, c, x, h / 2, z, g, 16); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + x, q = cone(T, r * 0.45, r * 3, c, x + Math.sin(a) * r * 1.05, r * 0.9, z + Math.cos(a) * r * 1.05, g, 8); q.rotation.set(-Math.cos(a) * 0.45, 0, Math.sin(a) * 0.45); } [[0, 0.4, 0, 1.5], [0.95, -0.1, 0.4, 1.05], [-0.95, 0, 0.2, 1.1], [0.1, 1.2, -0.3, 1.1]].forEach(([dx, dy, dz, R], i) => sph(T, R, ['#6e9c50', '#5f8c48', '#7dab5a'][(i + Math.round(Math.abs(x))) % 3], x + dx, h + dy, z + dz, g)); };
  KC.wildSet = (T) => { const g = new T.Group(); put(KC.skyIsle(T, 14.5, 13, { grass: '#b7c06c' }), g, 0, 0, 0); [[-5.9, -4.9, 1.5], [-3.6, -5.6, 1.7], [-0.9, -5.7, 1.45], [2.0, -5.7, 1.65], [4.7, -5.3, 1.6], [6.4, -3.8, 1.25], [-6.6, -2.8, 1.2]].forEach(([x, z, s], i) => put(i % 2 ? KC.pine(T, s * 1.05) : KC.tree(T, s * 1.15), g, x, 0, z)); [[-5.9, 1.6, 0.5], [6.1, 0.8, 0.55], [5.6, 4.6, 0.35]].forEach(([x, z, s]) => put(KC.rock(T, s), g, x, 0, z)); [[-6.2, 3.6], [6.3, 2.6], [-5.6, 4.9], [-5.4, -1.0], [5.8, -1.4]].forEach(([x, z]) => put(KC.tuft(T, 0.9, ['#8fa050', '#a3b260']), g, x, 0, z)); return { g, noCast: [] }; };
  KC.jungleSet = (T) => { const g = new T.Group(); put(KC.skyIsle(T, 14.5, 12, { grass: '#86b45c' }), g, 0, 0, 0); [[-5.8, -3.2, 6.6, 0.42], [-3.7, -4.7, 7.6, 0.5], [-1.2, -4.4, 7.0, 0.4], [1.3, -4.8, 7.8, 0.48], [3.7, -4.3, 7.1, 0.44], [5.9, -3.0, 6.6, 0.42]].forEach(([x, z, h, r], i) => tall(T, g, x, z, h, r, i % 2 ? '#8a6248' : '#7b563e')); leafy(T, g, [[-5.0, -2.0, 0.75], [-2.6, -3.6, 0.7], [0.1, -3.7, 0.65], [2.6, -3.5, 0.75], [4.9, -2.3, 0.7], [-6.2, 1.2, 0.6], [6.3, 0.9, 0.6]]); [[-6.0, 3.9], [6.1, 4.2]].forEach(([x, z]) => put(KC.rock(T, 0.4), g, x, 0, z)); [[-4.9, 4.6], [5.0, 5.0], [6.3, 2.6]].forEach(([x, z]) => put(KC.tuft(T, 0.8, ['#6e9c50', '#86b45c']), g, x, 0, z)); for (let i = 0; i < 4; i++) { const v = KC.mesh(T, new T.TubeGeometry(new T.CatmullRomCurve3([V3(-3.7 + i * 2.5, 7.0, -4.2), V3(-2.5 + i * 2.5, 5.6 - (i % 2) * 0.5, -3.9), V3(-1.2 + i * 2.5, 6.9, -4.2)]), 24, 0.05, 7), M(T, '#6b8a4a'), 0, 0, 0, g); } return { g, noCast: [] }; };
  KC.mangroveSet = (T) => { const g = new T.Group(); put(KC.skyIsle(T, 14.5, 12, { grass: '#a89272' }), g, 0, 0, 0); const w = put(KC.water(T, 14.0, 2.6, '#8fb3a6'), g, 0, -0.08, 4.55); [[-5.7, -2.6, 1.35], [-3.3, -4.3, 1.55], [-0.4, -4.6, 1.5], [2.5, -4.5, 1.6], [5.4, -3.2, 1.4], [6.3, -0.6, 1.0]].forEach(([x, z, s]) => put(KC.mangrove(T, s), g, x, 0, z)); for (let i = 0; i < 16; i++) cone(T, 0.05, 0.3 + 0.12 * (i % 3), '#7d6048', -5.8 + i * 0.78, 0.15, -2.3 + Math.sin(i * 2.3) * 0.7, g, 7); return { g, noCast: [], water: w }; };
  KC.savannaSet = (T) => { const g = new T.Group(); put(KC.skyIsle(T, 15, 12, { grass: '#dcbf72' }), g, 0, 0, 0); put(KC.acacia(T, 1.45), g, -4.3, 0, -4.3); put(KC.acacia(T, 1.1), g, 4.8, 0, -4.7); const tm = new T.Group(); cone(T, 0.7, 2.1, '#b9794a', 0, 1.05, 0, tm, 14); cone(T, 0.45, 1.3, '#b9794a', 0.5, 0.65, 0.15, tm, 12); cone(T, 0.4, 1.0, '#ad6f42', -0.45, 0.5, 0.2, tm, 12); put(tm, g, 1.3, 0, -4.9); [[-0.9, -5.0, 0.8], [6.4, -1.9, 0.6], [-6.6, 2.4, 0.4]].forEach(([x, z, s]) => put(KC.rock(T, s), g, x, 0, z)); [[-6.4, -2.3], [-2.6, -4.4], [0.2, -4.0], [2.9, -4.1], [6.5, 0.6], [-6.2, 4.2], [6.2, 4.0], [-5.7, 0.4], [3.9, -3.5], [-1.5, -4.0]].forEach(([x, z], i) => put(KC.tuft(T, 1.0 + 0.2 * (i % 3)), g, x, 0, z)); return { g, noCast: [] }; };
  KC.bearSet = (T) => { const g = new T.Group(); put(KC.skyIsle(T, 14.5, 12, { grass: '#93a866' }), g, 0, 0, 0); const tk = cyl(T, 0.5, 0.62, 10, '#7b5a44', -2.7, 5, -2.5, g, 22); sph(T, 1.9, '#5f8c48', -2.7, 10.4, -2.5, g); sph(T, 1.3, '#6e9c50', -3.9, 9.9, -2.2, g); sph(T, 1.4, '#6e9c50', -1.4, 9.9, -2.4, g); [[-5.9, -3.6, 1.7], [0.3, -5.0, 1.8], [2.6, -4.6, 1.6], [4.7, -4.8, 1.9], [6.3, -2.8, 1.5]].forEach(([x, z, s]) => put(KC.pine(T, s), g, x, 0, z)); [[5.9, 0.9, 0.5], [-6.1, 2.6, 0.45], [1.1, -3.6, 0.5]].forEach(([x, z, s]) => put(KC.rock(T, s), g, x, 0, z)); leafy(T, g, [[-5.4, -1.2, 0.55], [3.6, -3.2, 0.55]]); [[-5.2, 4.7], [5.6, 4.6], [6.4, 2.6]].forEach(([x, z]) => put(KC.tuft(T, 0.8, ['#7d9450', '#93a866']), g, x, 0, z)); return { g, noCast: [], trunk: [-2.7, 0, -2.5] }; };
  KC.yamaSet = (T) => { const g = new T.Group(); put(KC.skyIsle(T, 14.5, 12, { grass: '#a9b274' }), g, 0, 0, 0); const mt = cone(T, 4.1, 5.2, '#8a99a6', 0.6, 2.6, -4.6, g, 40); mt.scale.z = 0.45; const cp = cone(T, 1.62, 2.06, '#f3f1ea', 0.6, 4.2, -4.6, g, 40); cp.scale.z = 0.5; [[-5.8, -3.0, 1.7], [-4.1, -4.5, 1.9], [5.0, -4.2, 1.8], [6.3, -2.4, 1.5]].forEach(([x, z, s]) => put(KC.pine(T, s), g, x, 0, z)); put(KC.toro(T), g, 5.7, 0, 0.4); put(KC.rock(T, 0.45), g, -5.9, 0, 4.2); return { g, noCast: [] }; };
  KC.crocSet = (T) => { const g = new T.Group(); put(KC.skyIsle(T, 15.5, 12, { grass: '#a3b866' }), g, 0, 0, 0); const w = put(KC.water(T, 5.8, 11.6, '#7fa99f'), g, -4.6, -0.07, 0); const bk = KC.box(T, 2.3, 0.14, 11.7, '#d9c08c', 0.06, g, -0.75, 0.0, 0); [[-0.2, -5.0, 1.4], [3.0, -5.2, 1.6], [5.8, -4.6, 1.5], [7.0, -2.0, 1.1]].forEach(([x, z, s]) => put(KC.tree(T, s), g, x, 0, z)); for (let i = 0; i < 9; i++) put(KC.tuft(T, 1.35, ['#7d9450', '#92a65a']), g, -6.9 + i * 0.62, -0.05, -4.9 + 0.35 * Math.sin(i * 2.1)); [[-1.9, -3.9, 0.5], [6.9, 3.9, 0.45]].forEach(([x, z, s]) => put(KC.rock(T, s), g, x, 0, z)); put(KC.lotus(T, 0.4), g, -5.6, -0.02, 3.9); put(KC.lotus(T, 0.32), g, -4.3, -0.02, -3.2);
    const ru = new T.Group(); g.add(ru); for (let i = 0; i < 5; i++) { const b = KC.box(T, 1.02, 0.05, 0.26, i % 2 ? '#f6ecd8' : '#c8623a', 0.02, ru, -1.05 + i * 1.04 + 0.5, 0.1, 3.7); b.userData.noCast = true; } for (const x of [-1.05, 4.15]) KC.box(T, 0.08, 0.08, 0.7, '#5a3c22', 0.02, ru, x, 0.12, 3.7); ru.visible = false; return { g, noCast: [bk], water: w, ruler: ru }; };
})();

/* ---------- v1.13 (Dec 2026, choe-sat-rai-reel.js): KC.cobra(T): userData.pose({ raise 0..1, hood 0..1, wave (crawl phase), sway, turn, tongue (time) }), faces +z, origin under the raised neck, body trails to -z.
   KC.tent(T, c). Set: yardSet (front yard of a Thai house: wall, door, shoes, pots, bench at .bench = [x, y, z, ry]). ---------- */
(function () {
  const KC = window.KC, PI = Math.PI, TAU = PI * 2, V3 = (x, y, z) => new THREE.Vector3(x, y, z), cl = (a) => Math.max(0, Math.min(1, a)), lerp = (a, b, k) => a + (b - a) * k, sm = (a) => a * a * (3 - 2 * a), M = (T, c, x) => (typeof c === 'string' ? KC.mat(T, c, x) : c);
  const sph = (T, r, c, x, y, z, p, sx, sy, sz) => { const m = KC.mesh(T, new T.SphereGeometry(r, 24, 16), M(T, c), x, y, z, p); if (sx) m.scale.set(sx, sy, sz); return m; }, cyl = (T, a, b, h, c, x, y, z, p, n) => KC.mesh(T, new T.CylinderGeometry(a, b, h, n || 18), M(T, c), x, y, z, p), put = (o, p, x, y, z, ry) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; p.add(o); return o; };
  KC.cobra = (T) => { const g = new T.Group(), ud = g.userData, N = 90, U = 20, L = 4.9, UP = 1.75; ud.nm = 'งู';
    const tx = KC.tex(T, 256, 1024, (x, W, H) => { x.fillStyle = '#5a4630'; x.fillRect(0, 0, W, H); for (let i = 0; i < 58; i++) { x.fillStyle = i % 2 ? 'rgba(38,28,18,.45)' : 'rgba(150,120,78,.28)'; x.beginPath(); for (const o of [0, W]) x.ellipse(o, i * 18, 62, 7, 0, 0, TAU); x.fill(); } x.fillStyle = '#e0cd9c'; x.fillRect(W * 0.36, 0, W * 0.28, H); x.fillStyle = 'rgba(120,96,58,.4)'; for (let i = 0; i < 100; i++) x.fillRect(W * 0.36, i * 10.4, W * 0.28, 2); x.fillStyle = '#3a2a1c'; for (const v of [0.745, 0.79]) x.fillRect(W * 0.34, H * (1 - v), W * 0.32, 20); });
    const pos = new Float32Array((N + 1) * (U + 1) * 3), uv = [], idx = []; for (let j = 0; j <= N; j++) for (let i = 0; i <= U; i++) uv.push(i / U, j / N); for (let j = 0; j < N; j++) for (let i = 0; i < U; i++) { const a = j * (U + 1) + i, b = a + 1, c = a + U + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); const body = KC.mesh(T, geo, KC.mat(T, '#ffffff', { map: tx, roughness: 0.5, side: T.DoubleSide }), 0, 0, 0, g); body.frustumCulled = false;
    const H = (ud.head = new T.Group()); g.add(H); const sk = M(T, '#5a4630', { roughness: 0.5 }), eye = M(T, '#15100c', { roughness: 0.15 }); sph(T, 0.2, sk, 0, 0, 0.1, H, 0.95, 0.62, 1.35); sph(T, 0.15, sk, 0, -0.015, 0.3, H, 0.92, 0.6, 1.1); sph(T, 0.17, '#e0cd9c', 0, -0.055, 0.18, H, 0.9, 0.45, 1.5); for (const s of [-1, 1]) { sph(T, 0.042, '#d9a63c', s * 0.142, 0.045, 0.25, H); sph(T, 0.028, eye, s * 0.166, 0.048, 0.268, H); sph(T, 0.013, eye, s * 0.05, 0.03, 0.455, H); }
    const tg = (ud.tongue = new T.Group()); tg.position.set(0, -0.05, 0.44); H.add(tg); const rd = M(T, '#a83a34'); const t0 = cyl(T, 0.013, 0.013, 0.2, rd, 0, 0, 0.1, tg, 6); t0.rotation.x = PI / 2; for (const s of [-1, 1]) { const q = cyl(T, 0.007, 0.011, 0.11, rd, s * 0.028, 0, 0.245, tg, 6); q.rotation.set(PI / 2, 0, -s * 0.5); } tg.traverse((m) => (m.userData.fx = true));
    ud.pose = (P) => { P = P || {}; const ra = cl(P.raise || 0), ho = cl(P.hood == null ? ra : P.hood), wv = P.wave || 0, sw = P.sway || 0, C = []; let nz = 0, x = 0;
      /* from the neck base back to the tail on the ground, then the raised part */
      const nU = Math.round(N * UP / L), nG = N - nU, ds = L / N; const G = [], A = 0.95; let px = 0, pz = 0; for (let i = 0; i <= nG; i++) { const s = i * ds, an = PI + A * Math.sin(s * 2.0 + wv) * Math.min(1, s * 1.4 + 0.15 + (1 - ra)); G.push(V3(px, 0, pz)); px += Math.sin(an) * ds; pz += Math.cos(an) * ds; } G.reverse(); G.forEach((p) => C.push(p));
      let y = 0, z = 0; for (let i = 1; i <= nU; i++) { const u = i / nU, el = ra * (u < 0.35 ? lerp(0, 1.62, sm(u / 0.35)) : u < 0.8 ? 1.62 : lerp(1.62, 0.55, sm((u - 0.8) / 0.2))), an = (1 - ra) * 0.95 * Math.sin(-i * ds * 2.0 + wv) + ra * 0.18 * sw * u; x += Math.sin(an) * Math.cos(el) * ds + ra * 0.05 * sw * ds * 3; z += Math.cos(an) * Math.cos(el) * ds; y += Math.sin(el) * ds; C.push(V3(x, y, z)); }
      const TT = V3(), D = V3(), S = V3(), rf = V3(); for (let j = 0; j <= N; j++) { const a = C[Math.max(0, j - 1)], b = C[Math.min(N, j + 1)], v = j / N; TT.copy(b).sub(a).normalize(); rf.set(0, 1, 0).lerp(V3(0, 0.15, -1), cl(TT.y * 1.1)); D.copy(rf).addScaledVector(TT, -rf.dot(TT)).normalize(); S.crossVectors(TT, D);
        let r = v < 0.5 ? lerp(0.02, 0.185, Math.pow(v / 0.5, 0.7)) : lerp(0.185, 0.125, cl((v - 0.62) / 0.3)), hb = v > 0.7 && v < 0.985 ? Math.pow(Math.sin(PI * Math.pow((v - 0.7) / 0.285, 1.25)), 0.8) : 0, rx = r + ho * 0.36 * hb, ry = r * (1 - 0.42 * ho * hb), cy = 0.155 * Math.min(1, v * 6 + 0.2); if (j === N) rx = ry = 0.1;
        for (let i = 0; i <= U; i++) { const an = i / U * TAU, k = (j * (U + 1) + i) * 3, sx = Math.sin(an) * rx, sy = Math.cos(an) * ry - ho * hb * 0.55 * sx * sx * -0.5; pos[k] = C[j].x + S.x * sx + D.x * sy; pos[k + 1] = C[j].y + Math.max(0.02, r * 0.9) + S.y * sx + D.y * sy; pos[k + 2] = C[j].z + S.z * sx + D.z * sy; } }
      geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); const e = C[N]; H.position.set(e.x, e.y + 0.125, e.z); H.rotation.set(0.08 * ra, (P.turn || 0) + 0.25 * sw * ra, 0); const tq = ((P.tongue || 0) * 0.9) % 1; tg.scale.z = tq < 0.35 ? Math.max(0.01, Math.sin(tq / 0.35 * PI)) : 0.01; return g; }; ud.pose({}); return g; };
  KC.tent = (T, c) => { const g = new T.Group(), m = KC.mat(T, c || '#c98a3f', { side: T.DoubleSide }), W = 2.0, H = 2.7, D = 1.9, tri = new T.Shape(); tri.moveTo(-W, 0); tri.lineTo(W, 0); tri.lineTo(0, H); tri.lineTo(-W, 0); const dr = new T.Path(); dr.moveTo(-0.8, 0.02); dr.lineTo(0.8, 0.02); dr.lineTo(0, 2.0); dr.lineTo(-0.8, 0.02); tri.holes.push(dr); KC.mesh(T, new T.ShapeGeometry(tri), m, 0, 0, D, g); const bk = new T.Shape(); bk.moveTo(-W, 0); bk.lineTo(W, 0); bk.lineTo(0, H); KC.mesh(T, new T.ShapeGeometry(bk), m, 0, 0, -D, g); const l = Math.hypot(W, H); for (const s of [-1, 1]) { const p = KC.box(T, l + 0.12, 0.07, D * 2 + 0.24, c || '#c98a3f', 0.03, g, s * W / 2, H / 2, 0); p.rotation.z = -s * Math.atan2(H, W); } KC.box(T, W * 1.9, 0.05, D * 1.9, '#5a4a3a', 0.02, g, 0, 0.03, 0); return g; };
  KC.yardSet = (T) => { const g = new T.Group(), noCast = []; put(KC.skyIsle(T, 16, 12.5, { grass: '#9dbb68' }), g, 0, 0, 0); const wl = KC.box(T, 11.4, 5.2, 0.4, '#e6cfa6', 0.1, g, 0.4, 2.6, -4.5); noCast.push(wl); KC.box(T, 12.2, 0.4, 2.6, '#a85a42', 0.12, g, 0.4, 5.45, -3.9).rotation.x = 0.3; KC.box(T, 11.6, 0.34, 1.7, '#c9b48e', 0.08, g, 0.4, 0.1, -3.5); KC.box(T, 1.9, 3.5, 0.14, '#7b5a44', 0.05, g, -0.6, 2.0, -4.26); KC.box(T, 1.55, 3.2, 0.1, '#94694a', 0.05, g, -0.6, 1.9, -4.18); sph(T, 0.09, '#d9b25a', 0.0, 1.9, -4.08, g);
    for (const x of [-3.7, 3.4]) { KC.box(T, 2.2, 1.8, 0.12, '#fff3e0', 0.05, g, x, 3.0, -4.27); KC.box(T, 1.9, 1.5, 0.1, KC.mat(T, '#bcd3d6', { roughness: 0.3 }), 0.03, g, x, 3.0, -4.21); KC.box(T, 0.08, 1.5, 0.06, '#fff3e0', 0.02, g, x, 3.0, -4.13); }
    [[-4.6, -2.0, 0.95], [-3.2, -2.2, 0.7], [1.6, -2.1, 0.7]].forEach(([x, z, s]) => put(KC.plant(T, s), g, x, 0, z)); for (const [x, c] of [[-0.95, '#4f7488'], [-0.6, '#4f7488'], [0.05, '#a5613a'], [0.38, '#a5613a']]) { const s = put(KC.sneaker(T, c), g, x, 0.27, -3.15, PI); s.scale.setScalar(0.62); }
    for (let i = 0; i < 3; i++) for (let k = 0; k < 3 - i; k++) { const l = cyl(T, 0.24, 0.24, 1.7, i % 2 ? '#9a7050' : '#8a6248', -6.3 + k * 0.5 + i * 0.25, 0.24 + i * 0.42, 0.2, g, 14); l.rotation.x = PI / 2; } [[-6.9, -3.0, 1.35], [7.0, -3.4, 1.4]].forEach(([x, z, s]) => put(KC.tree(T, s), g, x, 0, z)); [[-7.0, 3.6], [7.1, 3.9], [-5.8, 2.6]].forEach(([x, z]) => put(KC.tuft(T, 0.8, ['#7d9a50', '#9dbb68']), g, x, 0, z));
    const b = new T.Group(); KC.box(T, 2.5, 0.16, 0.95, '#9a7050', 0.05, b, 0, 0.68, 0); for (const x of [-1.05, 1.05]) KC.box(T, 0.18, 0.62, 0.8, '#7b563e', 0.05, b, x, 0.31, 0); put(b, g, 4.9, -0.1, -0.9, -0.2); return { g, noCast, bench: [4.9, 0.66, -0.9, -0.2] }; };
})();

/* ---------- v1.14 (Dec 2026, paticca-12.js): dominoes, tangled thread, reed sheaves + sets sixHouseSet, kuruSet, theatreSet, schoolSet ----------
   KC.domino(T, { n, name, c, s }): stands on y = 0, number on the +z face, tips toward -z (away from the number, so the number stays readable after the fall): userData.tip(rad)
   KC.dominoRow(T, { items:[{n,name}], from:[x,z], dir:[dx,dz], s }): row.userData.play(t, [start time per item], dur) -> number of fallen ones. Each slab stops on the next one (2D solver, no overlap);
     hide an item with row.userData.off[i] = true and the slab before it drops flat into the gap. userData.at(i) = [x, z]. */
(function () {
  const PI = Math.PI, TAU = PI * 2, M = (T, c, x) => KC.mat(T, c, x), put = (o, g, x, y, z, ry) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; g.add(o); return o; };
  const cyl = (T, a, b, h, c, x, y, z, p, n) => KC.mesh(T, new T.CylinderGeometry(a, b, h, n || 20), typeof c === 'string' ? M(T, c) : c, x, y, z, p), sph = (T, r, c, x, y, z, p) => KC.mesh(T, new T.SphereGeometry(r, 22, 16), typeof c === 'string' ? M(T, c) : c, x, y, z, p);
  const DW = 0.78, DH = 1.5, DD = 0.26, DS = 0.94; KC.DOMINO = { w: DW, h: DH, d: DD, step: DS };
  KC.domino = (T, o) => { o = Object.assign({ c: '#efe2c6', ink: '#5a3c22', s: 1 }, o || {}); const g = new T.Group(), p = new T.Group(); p.position.z = -DD / 2; g.add(p); const mt = M(T, o.c); KC.box(T, DW, DH, DD, mt, 0.07, p, 0, DH / 2, DD / 2);
    const draw = (x, W, H) => { x.clearRect(0, 0, W, H); x.fillStyle = o.ink; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 118px Kanit,sans-serif'; x.fillText(o.n, W / 2, 88); if (o.name) { let q = 46; x.font = '600 ' + q + 'px Kanit,sans-serif'; while (x.measureText(o.name).width > W - 16 && q > 20) x.font = '600 ' + --q + 'px Kanit,sans-serif'; x.fillText(o.name, W / 2, 186); } x.strokeStyle = 'rgba(90,60,34,.35)'; x.lineWidth = 5; x.beginPath(); x.moveTo(26, 246); x.lineTo(W - 26, 246); x.stroke(); for (const [a, b] of [[0.32, 300], [0.68, 300], [0.5, 340], [0.32, 380], [0.68, 380]]) { x.fillStyle = 'rgba(90,60,34,.5)'; x.beginPath(); x.arc(W * a, b, 13, 0, TAU); x.fill(); } };
    const tx = KC.tex(T, 216, 416, draw); if (document.fonts && document.fonts.load) Promise.all(['800 118px Kanit', '600 46px Kanit'].map((f) => document.fonts.load(f, 'กA1'))).then(() => { const c = tx.image; draw(c.getContext('2d'), c.width, c.height); tx.needsUpdate = true; });
    const f = KC.mesh(T, new T.PlaneGeometry(DW - 0.06, DH - 0.12), M(T, '#ffffff', { map: tx, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), 0, DH / 2, DD + 0.003, p); f.userData.noCast = true;
    g.scale.setScalar(o.s); g.userData.nm = 'โดมิโน ' + o.n; g.userData.mat = mt; g.userData.tip = (a) => (p.rotation.x = -a); g.userData.pivot = p; return g; };
  const quad = (u, a) => { const c = Math.cos(a), s = Math.sin(a), P = (x, y) => [u + DD / 2 + x * c + y * s, -x * s + y * c]; return [P(-DD, 0), P(0, 0), P(0, DH), P(-DD, DH)]; };
  const hit = (A, B) => { for (const Q of [A, B]) for (let i = 0; i < 4; i++) { const p = Q[i], q = Q[(i + 1) % 4], nx = q[1] - p[1], ny = p[0] - q[0], pr = (L) => { const v = L.map((k) => k[0] * nx + k[1] * ny); return [Math.min(...v), Math.max(...v)]; }, [a0, a1] = pr(A), [b0, b1] = pr(B); if (a1 < b0 + 1e-3 || b1 < a0 + 1e-3) return false; } return true; };
  KC.dominoRow = (T, o) => { const g = new T.Group(), s = o.s || 1, l = Math.hypot(...o.dir), dx = o.dir[0] / l, dz = o.dir[1] / l, yaw = Math.atan2(-dx, -dz), n = o.items.length, off = [], L = o.items.map((q, i) => { const d = KC.domino(T, Object.assign({ s }, q)); d.position.set(o.from[0] + dx * DS * s * i, o.y || 0, o.from[1] + dz * DS * s * i); d.rotation.y = yaw; g.add(d); return d; });
    const lim = (i, ang) => { let j = i + 1; while (j < n && off[j]) j++; if (j >= n) return PI / 2; const B = quad((j - i) * DS, ang[j]); if (!hit(quad(0, PI / 2), B)) return PI / 2; let a = 0, b = PI / 2; for (let k = 0; k < 18; k++) { const m = (a + b) / 2; if (hit(quad(0, m), B)) b = m; else a = m; } return a; };
    Object.assign(g.userData, { list: L, off, yaw, dir: [dx, dz], at: (i) => [L[i].position.x, L[i].position.z], play: (t, T0, dur) => { const ang = []; let c = 0; for (let i = n - 1; i >= 0; i--) { const d = dur || 0.7, u = Math.max(0, Math.min(1, (t - (T0[i] == null ? 1e9 : T0[i])) / d)), free = PI / 2 * u * u * (1.6 - 0.6 * u); ang[i] = Math.min(free, lim(i, ang)); L[i].visible = !off[i]; L[i].userData.tip(ang[i]); if (u > 0.3 && !off[i]) c++; } g.userData.ang = ang; return c; } }); return g; };

  /* a ball of thread. tangle: loops in every direction + loose ends; neat: a wound spool */
  KC.tangle = (T, r, c) => { const g = new T.Group(), m = M(T, c || '#b5442e'), m2 = M(T, '#d08a55'); sph(T, r * 0.7, '#8d3a2a', 0, r, 0, g); for (let k = 0; k < 9; k++) { const P = [], a = KC.rnd() * TAU, b = KC.rnd() * TAU, w = 0.12 + KC.rnd() * 0.16; for (let i = 0; i < 26; i++) { const u = i / 26 * TAU, R = r * (0.86 + w * Math.sin(u * 3 + k) ), v = new T.Vector3(Math.cos(u) * R, Math.sin(u) * R, r * 0.3 * Math.sin(u * 2 + b)); v.applyEuler(new T.Euler(a + k, b, k * 0.7)); v.y = Math.max(v.y + r, 0.06); P.push(v); } KC.mesh(T, new T.TubeGeometry(new T.CatmullRomCurve3(P, true), 110, r * 0.05, 7, true), k % 3 ? m : m2, 0, 0, 0, g); }
    for (const [x, z, q] of [[1, 0.5, 0], [-1, 0.7, 1], [0.3, 1.2, 2]]) { const P = [0, 1, 2, 3, 4].map((i) => new T.Vector3(x * r * (0.7 + i * 0.32) + 0.12 * Math.sin(i * 2 + q), i ? 0.05 : r * 0.45, z * r * (0.7 + i * 0.2) + 0.15 * Math.cos(i * 2 + q))); KC.mesh(T, new T.TubeGeometry(new T.CatmullRomCurve3(P), 40, r * 0.045, 7), m, 0, 0, 0, g); } g.userData.nm = 'ด้ายพันกัน'; return g; };
  KC.spool = (T, c) => { const g = new T.Group(); for (const y of [0.06, 0.84]) cyl(T, 0.38, 0.38, 0.12, '#a9764a', 0, y, 0, g, 28); cyl(T, 0.24, 0.24, 0.7, c || '#b5442e', 0, 0.45, 0, g, 24); for (let i = 0; i < 7; i++) { const t = KC.mesh(T, new T.TorusGeometry(0.25, 0.05, 8, 30), M(T, c || '#b5442e'), 0, 0.17 + i * 0.094, 0, g); t.rotation.x = PI / 2; } g.userData.nm = 'หลอดด้าย'; return g; };
  /* a tied sheaf of reeds, foot at y = 0, standing along +y */
  KC.sheaf = (T, h) => { h = h || 3.2; const g = new T.Group(), cs = ['#c9ad66', '#b79a55', '#d6bd7c']; for (let i = 0; i < 19; i++) { const a = i * 2.4, r = 0.055 * Math.sqrt(i) * 1.25, l = h * (0.9 + 0.1 * ((i * 0.618) % 1)), q = cyl(T, 0.045, 0.055, l, cs[i % 3], Math.cos(a) * r, l / 2, Math.sin(a) * r, g, 8); q.rotation.set(Math.sin(a) * r * 0.06, 0, -Math.cos(a) * r * 0.06); if (i % 2) { const t = sph(T, 0.075, '#9a7a45', q.position.x * 1.05, l + 0.12, q.position.z * 1.05, g); t.scale.set(0.8, 2.6, 0.8); } } for (const y of [0.3, 0.68]) { const t = KC.mesh(T, new T.TorusGeometry(0.31, 0.055, 8, 32), M(T, '#8a5a34'), 0, h * y, 0, g); t.rotation.x = PI / 2; } g.userData.nm = 'มัดไม้อ้อ'; return g; };

  /* a clay house with six round windows = the six senses. win[i].set(k) lights one up; door.set(k) */
  KC.sixHouseSet = (T) => { const g = new T.Group(), noCast = []; put(KC.skyIsle(T, 14.5, 13, { grass: '#a9b878' }), g, 0, 0, 0); const h = put(new T.Group(), g, -2.7, 0, -3.5, 0.22); KC.box(T, 5.0, 5.0, 2.6, '#e6cfae', 0.22, h, 0, 2.5, 0); const sh = new T.Shape(); sh.moveTo(-3.0, 0); sh.lineTo(3.0, 0); sh.lineTo(0, 2.0); sh.lineTo(-3.0, 0); const rf = KC.mesh(T, new T.ExtrudeGeometry(sh, { depth: 3.0, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 4 }), M(T, '#b5684a'), 0, 5.0, -1.5, h);
    const lit = (m) => (k) => { m.emissiveIntensity = 0.95 * k; m.color.set('#5a4c46').lerp(new T.Color('#ffdc92'), k); }, win = []; for (let i = 0; i < 6; i++) { const x = (i % 3 - 1) * 1.5, y = i < 3 ? 4.0 : 2.55, m = new T.MeshStandardMaterial({ color: '#5a4c46', emissive: '#ffc862', emissiveIntensity: 0, roughness: 0.7 }), fr = KC.mesh(T, new T.TorusGeometry(0.5, 0.09, 10, 36), M(T, '#8a5a3c'), x, y, 1.33, h), d = cyl(T, 0.48, 0.48, 0.06, m, x, y, 1.32, h, 36); d.rotation.x = PI / 2; m.userData.keep = 1; win.push({ x, y, set: lit(m), m, w: () => h.localToWorld(new T.Vector3(x, y, 1.6)) }); }
    const dm = new T.MeshStandardMaterial({ color: '#5a4c46', emissive: '#ffc862', emissiveIntensity: 0, roughness: 0.7 }); KC.box(T, 1.3, 1.75, 0.14, '#8a5a3c', 0.08, h, 0, 0.87, 1.3); KC.box(T, 1.02, 1.5, 0.12, dm, 0.05, h, 0, 0.77, 1.36);
    [[-6.2, -3.6, 1.2], [1.0, -5.4, 1.4], [3.6, -5.2, 1.25], [6.0, -3.6, 1.15], [-6.4, 0.4, 0.95]].forEach(([x, z, s]) => put(KC.tree(T, s), g, x, 0, z)); [[-6.2, 3.4], [6.2, 3.6], [5.9, -0.6]].forEach(([x, z]) => put(KC.tuft(T, 0.8, ['#8fa050', '#a3b260']), g, x, 0, z)); put(KC.rock(T, 0.4), g, 6.0, 0, 5.0);
    return { g, noCast, win, door: { set: lit(dm), m: dm }, house: h }; };
  /* Kuru market town, c. 2,500 years ago: mud houses with thatched roofs, a big tree, a low platform for the teacher */
  KC.kuruSet = (T) => { const g = new T.Group(); put(KC.skyIsle(T, 14.5, 12.5, { grass: '#c3b178' }), g, 0, 0, 0); const hut = (x, z, s, ry) => { const h = new T.Group(); KC.box(T, 2.6, 2.0, 2.2, '#cfa777', 0.2, h, 0, 1.0, 0); KC.box(T, 0.8, 1.35, 0.12, '#6e4a33', 0.05, h, -0.3, 0.68, 1.1); KC.box(T, 0.5, 0.5, 0.1, '#6e4a33', 0.05, h, 0.75, 1.2, 1.1); const r = KC.mesh(T, new T.ConeGeometry(2.2, 1.6, 4, 1), M(T, '#b0894e'), 0, 2.75, 0, h); r.rotation.y = PI / 4; r.scale.z = 0.9; h.scale.setScalar(s); put(h, g, x, 0, z, ry); }; hut(3.0, -5.0, 1.15, -0.15); hut(6.0, -3.6, 0.9, -0.5); hut(-6.0, -1.4, 0.85, 0.6);
    put(KC.bodhi(T, 1.45), g, -3.6, 0, -4.7); put(KC.tree(T, 1.2), g, 0.6, 0, -5.6); KC.box(T, 3.1, 0.6, 2.5, '#e0cda4', 0.2, g, -1.5, 0.3, -2.0); for (const [x, z, s] of [[6.2, 1.6, 0.5], [5.4, 2.3, 0.36]]) put(KC.potBig(T), g, x, 0, z).scale.setScalar(s); [[-6.3, 3.2], [6.2, 4.4], [-5.6, 4.6]].forEach(([x, z]) => put(KC.tuft(T, 0.8), g, x, 0, z)); return { g, noCast: [], seat: [-1.5, 0.6, -2.0] }; };
  /* a small wooden theatre: raised stage (floor y 0.7), curtains, name board with bulbs, empty seats in the front. board(txt), lamp(k) */
  KC.theatreSet = (T) => { const g = new T.Group(), noCast = []; KC.box(T, 13, 0.8, 13, '#7c5a44', 0.3, g, 0, -0.4, 0); const fl = KC.box(T, 11.4, 0.7, 7.0, '#b98a5c', 0.1, g, 0, 0.35, -2.4); for (let i = 0; i < 9; i++) KC.box(T, 0.05, 0.02, 6.9, '#8f6641', 0.008, g, -4.8 + i * 1.2, 0.705, -2.4).userData.fx = true; noCast.push(KC.box(T, 11.4, 8.4, 0.4, '#5d4038', 0.1, g, 0, 4.2, -6.0));
    const cu = M(T, '#9c3f35'); for (let i = 0; i < 17; i++) { const c = cyl(T, 0.34, 0.38, 6.6, cu, -5.0 + i * 0.625, 4.0, -5.5, g, 14); noCast.push(c); } for (const s of [-1, 1]) for (let i = 0; i < 3; i++) cyl(T, 0.3, 0.42, 7.0, cu, s * (5.4 - i * 0.45), 4.2, -0.4 - i * 0.35, g, 14); KC.box(T, 11.6, 1.0, 0.5, '#8a3830', 0.12, g, 0, 7.8, 0.0);
    const bt = KC.tex(T, 1024, 256, (x, W, H) => { x.fillStyle = '#3b2a26'; x.fillRect(0, 0, W, H); }), bd = put(new T.Group(), g, 0, 5.45, -4.6); KC.box(T, 5.6, 1.6, 0.24, '#c89a4c', 0.12, bd, 0, 0, 0); const bp = KC.mesh(T, new T.PlaneGeometry(5.2, 1.25), new T.MeshBasicMaterial({ map: bt }), 0, 0, 0.13, bd); bp.userData.noCast = true; const bm = new T.MeshStandardMaterial({ color: '#fff0c0', emissive: '#ffd070', emissiveIntensity: 0 }); for (let i = 0; i < 12; i++) for (const y of [-0.72, 0.72]) sph(T, 0.075, bm, -2.55 + i * 0.464, y, 0.15, bd); for (const x of [-2.2, 2.2]) cyl(T, 0.03, 0.03, 1.4, '#c9b38a', x, 1.4, 0, bd, 6);
    const cone = KC.mesh(T, new T.ConeGeometry(1.9, 7.2, 36, 1, true), new T.MeshBasicMaterial({ color: '#ffe8b4', transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide }), 0, 4.3, -1.6, g), disc = KC.mesh(T, new T.CircleGeometry(1.75, 48), new T.MeshBasicMaterial({ color: '#ffe8b4', transparent: true, opacity: 0, depthWrite: false }), 0, 0.725, -1.6, g); disc.rotation.x = -PI / 2; for (const q of [cone, disc]) q.userData.fx = q.userData.noCast = true;
    for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { const s = put(new T.Group(), g, -4.0 + i * 2.0 + (r ? 0.5 : 0), 0, 3.0 + r * 1.9); KC.box(T, 1.3, 0.3, 1.0, '#8a4038', 0.1, s, 0, 0.62, 0); KC.box(T, 1.3, 1.15, 0.26, '#9c4a40', 0.12, s, 0, 1.1, 0.5); for (const x of [-0.62, 0.62]) KC.box(T, 0.14, 0.9, 0.9, '#5d4038', 0.05, s, x, 0.45, 0.05); }
    return { g, noCast, floor: 0.7, sign: bd, lamp: (k, x) => { cone.material.opacity = 0.17 * k; disc.material.opacity = 0.34 * k; if (x != null) cone.position.x = disc.position.x = x; }, bulbs: (k) => (bm.emissiveIntensity = k), board: (s, on) => { const c = bt.image, x = c.getContext('2d'); x.fillStyle = '#3b2a26'; x.fillRect(0, 0, 1024, 256); x.fillStyle = on ? '#ffe3a1' : '#8f7a66'; x.font = '800 150px Kanit,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, 512, 128); bt.needsUpdate = true; } }; };
  /* Thai school front in the morning: gate, wall, building, flag pole, path */
  KC.schoolSet = (T) => { const g = new T.Group(), noCast = []; put(KC.skyIsle(T, 14.5, 12.5, { grass: '#a4b873' }), g, 0, 0, 0); const pth = KC.box(T, 14.2, 0.06, 4.2, '#dccbaa', 0.03, g, 0, 0.0, 2.4); noCast.push(pth); const pt2 = KC.box(T, 3.0, 0.06, 4.0, '#dccbaa', 0.03, g, 0.4, 0.0, -1.4); noCast.push(pt2);
    KC.box(T, 11.2, 4.4, 2.0, '#efe0c0', 0.16, g, 0, 2.2, -4.9); KC.box(T, 11.8, 0.4, 2.7, '#a8583f', 0.12, g, 0, 4.55, -4.8); const rf = KC.box(T, 11.4, 0.35, 1.9, '#b5684a', 0.12, g, 0, 4.95, -4.6); rf.rotation.x = 0.3; for (let i = 0; i < 6; i++) if (i !== 3 && i !== 2) { KC.box(T, 1.15, 1.1, 0.14, '#7d93a0', 0.05, g, -4.6 + i * 1.84, 2.9, -3.92); KC.box(T, 1.3, 0.12, 0.3, '#fff3dc', 0.04, g, -4.6 + i * 1.84, 2.28, -3.85); } KC.box(T, 1.9, 2.6, 0.14, '#7a5238', 0.05, g, 0.1, 1.3, -3.9);
    for (const s of [-1, 1]) { KC.box(T, 0.6, 3.1, 0.6, '#efe0c0', 0.1, g, 0.4 + s * 2.1, 1.55, -0.6); KC.box(T, 0.76, 0.24, 0.76, '#a8583f', 0.08, g, 0.4 + s * 2.1, 3.2, -0.6); const w = s < 0 ? 4.6 : 3.6; KC.box(T, w, 1.2, 0.34, '#e4d2ae', 0.1, g, 0.4 + s * (2.4 + w / 2), 0.6, -0.6); }
    const st = KC.tex(T, 768, 160, (x, W, H) => { x.fillStyle = '#4f6b58'; x.fillRect(0, 0, W, H); }), dr = () => { const x = st.image.getContext('2d'); x.fillStyle = '#4f6b58'; x.fillRect(0, 0, 768, 160); x.fillStyle = '#fbeed0'; x.font = '800 104px Kanit,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('โรงเรียน', 384, 82); st.needsUpdate = true; }; dr(); if (document.fonts && document.fonts.load) document.fonts.load('800 104px Kanit', 'กA').then(dr); KC.box(T, 4.9, 1.05, 0.24, '#8a5a3c', 0.1, g, 0.4, 3.85, -0.6); KC.mesh(T, new T.PlaneGeometry(4.6, 0.84), new T.MeshBasicMaterial({ map: st }), 0.4, 3.85, -0.47, g).userData.noCast = true;
    [[-6.2, -2.2, 1.25], [6.2, -2.4, 1.2], [-6.3, 5.0, 0.7]].forEach(([x, z, s]) => put(KC.tree(T, s), g, x, 0, z)); [[-4.6, -1.5], [4.4, -1.5]].forEach(([x, z]) => put(KC.tuft(T, 0.6, ['#8fa050', '#a3b260']), g, x, 0, z)); return { g, noCast }; };
})();

/* ---------- v1.15 (Dec 2026, paticca-12.js): KC.tee(T, c, s): a clay T-shirt on a hanger (hook top at y = 0, hangs down); clothesSet: clothes shop front, awning, dress rack, a shirt on a display stand:
   .show(i): 0 = first shirt, 1 = the newer one; .stand = [x, z] of the stand; .pod = [x, z] of the round podium ---------- */
(function () {
  const PI = Math.PI, M = (T, c, x) => KC.mat(T, c, x), put = (o, g, x, y, z, ry) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; g.add(o); return o; }, cyl = (T, a, b, h, c, x, y, z, p, n) => KC.mesh(T, new T.CylinderGeometry(a, b, h, n || 24), typeof c === 'string' ? M(T, c) : c, x, y, z, p);
  KC.tee = (T, c, s, stripe) => { const g = new T.Group(), h = new T.Group(); g.add(h); const q = new T.Shape(); q.moveTo(-0.2, 0); q.quadraticCurveTo(0, -0.17, 0.2, 0); q.lineTo(0.42, -0.05); q.lineTo(0.86, -0.5); q.lineTo(0.6, -0.76); q.lineTo(0.44, -0.58); q.lineTo(0.47, -1.45); q.quadraticCurveTo(0, -1.53, -0.47, -1.45); q.lineTo(-0.44, -0.58); q.lineTo(-0.6, -0.76); q.lineTo(-0.86, -0.5); q.lineTo(-0.42, -0.05); q.lineTo(-0.2, 0);
    const e = new T.ExtrudeGeometry(q, { depth: 0.1, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.07, bevelSegments: 5, curveSegments: 14 }); e.translate(0, 0, -0.05); KC.mesh(T, e, M(T, c), 0, -0.3, 0, h); if (stripe) for (const y of [-1.02, -1.26]) KC.box(T, 0.9, 0.1, 0.03, stripe, 0.012, h, 0, y, 0.125);
    const wd = M(T, '#8a5a3c'); KC.mesh(T, new T.TorusGeometry(0.1, 0.022, 8, 22, PI * 1.5), wd, 0, -0.1, 0, h).rotation.z = -PI / 2; cyl(T, 0.022, 0.022, 0.14, wd, 0, -0.26, 0, h, 8); g.scale.setScalar(s || 1); g.userData.nm = 'เสื้อ'; return g; };
  KC.clothesSet = (T) => { const g = new T.Group(), noCast = []; put(KC.skyIsle(T, 14.5, 13, { grass: '#b3b07c' }), g, 0, 0, 0); noCast.push(KC.box(T, 13.6, 0.06, 9.6, '#d9c7a6', 0.03, g, 0, 0, 1.0));
    KC.box(T, 10.4, 5.4, 1.8, '#ead7b6', 0.18, g, 0, 2.7, -5.2); KC.box(T, 10.9, 0.4, 2.3, '#8a5a3c', 0.12, g, 0, 5.5, -5.1); for (const x of [-3.2, 3.2]) { KC.box(T, 3.2, 2.7, 0.16, '#8a5a3c', 0.08, g, x, 1.95, -4.25); KC.box(T, 2.85, 2.35, 0.1, M(T, '#c3d2d2', { roughness: 0.35 }), 0.04, g, x, 1.95, -4.18); } KC.box(T, 1.7, 2.9, 0.18, '#7a4c34', 0.08, g, 0, 1.45, -4.25); KC.box(T, 1.3, 1.5, 0.1, '#c3d2d2', 0.04, g, 0, 2.0, -4.15); KC.mesh(T, new T.SphereGeometry(0.07, 14, 10), M(T, '#e0b25a'), 0.6, 1.2, -4.1, g);
    for (let i = 0; i < 12; i++) { const a = KC.box(T, 0.84, 0.12, 1.5, i % 2 ? '#b5604a' : '#f1e3c8', 0.05, g, -4.62 + i * 0.84, 3.75, -3.7); a.rotation.x = 0.42; }
    const st = KC.tex(T, 768, 160, () => {}), dr = () => { const x = st.image.getContext('2d'); x.fillStyle = '#6b4636'; x.fillRect(0, 0, 768, 160); x.fillStyle = '#fbeed0'; x.font = '800 104px Kanit,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('ร้านเสื้อ', 384, 80); st.needsUpdate = true; }; dr(); if (document.fonts && document.fonts.load) document.fonts.load('800 104px Kanit', 'กA').then(dr); KC.box(T, 4.4, 1.0, 0.2, '#8a5a3c', 0.1, g, 0, 4.75, -4.2); KC.mesh(T, new T.PlaneGeometry(4.1, 0.82), new T.MeshBasicMaterial({ map: st }), 0, 4.75, -4.09, g).userData.noCast = true;
    [['#7f95a5', -3.9], ['#d9b56a', -2.5], ['#8fa37c', 2.5], ['#c9a2a0', 3.9]].forEach(([c, x]) => put(KC.tee(T, c, 0.95), g, x, 3.0, -3.98));
    const S = [-2.5, -1.7], d = put(new T.Group(), g, S[0], 0, S[1], 0.3); cyl(T, 0.55, 0.62, 0.14, '#8a5a3c', 0, 0.07, 0, d, 32); cyl(T, 0.055, 0.055, 2.75, '#8a5a3c', 0, 1.45, -0.16, d, 12); const arm = cyl(T, 0.035, 0.035, 0.34, '#8a5a3c', 0, 2.8, -0.02, d, 10); arm.rotation.x = PI / 2; const A = put(KC.tee(T, '#d9694c', 1.12, '#f5e2bd'), d, 0, 2.86, 0.08), B = put(KC.tee(T, '#4f7f96', 1.12, '#f5e2bd'), d, 0, 2.86, 0.08);
    const P = [0.15, -2.75]; cyl(T, 0.95, 1.02, 0.2, '#e9d9b8', P[0], 0.1, P[1], g, 40); const r = put(new T.Group(), g, 4.6, 0, -2.4, -0.35); for (const x of [-0.95, 0.95]) cyl(T, 0.045, 0.045, 2.3, '#8a5a3c', x, 1.15, 0, r, 10); const b = cyl(T, 0.045, 0.045, 2.0, '#8a5a3c', 0, 2.3, 0, r, 10); b.rotation.z = PI / 2; ['#a9b48f', '#d8c08a', '#b98a86', '#8ea4b0'].forEach((c, i) => put(KC.tee(T, c, 0.85), r, -0.6 + i * 0.4, 2.36, 0, 1.25));
    [[-6.4, -3.4, 1.05], [6.5, -4.3, 1.1]].forEach(([x, z, s]) => put(KC.tree(T, s), g, x, 0, z)); return { g, noCast, stand: S, pod: P, show: (i) => { A.visible = i === 0; B.visible = i === 1; } }; };
})();

/* ---------- v1.16 (Dec 2026, paticca-12.js): bodhiSet: the Bodhi tree at Uruvela by the river Neranjara, a low seat at .seat = [x, y, z], .moon (hide it at dawn) ---------- */
(function () {
  const put = (o, g, x, y, z, ry) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; g.add(o); return o; };
  KC.bodhiSet = (T) => { const g = new T.Group(), noCast = []; put(KC.skyIsle(T, 15, 13, { grass: '#9cab72' }), g, 0, 0, 0); const tr = put(KC.bodhi(T, 2.0), g, 0, 0, -4.6); tr.traverse((m) => m.isMesh && noCast.push(m)); KC.box(T, 3.4, 0.42, 2.7, '#cdbb92', 0.18, g, 0, 0.21, -1.9); KC.box(T, 2.9, 0.16, 2.2, '#b9a55f', 0.08, g, 0, 0.48, -1.9);
    const w = KC.box(T, 2.3, 0.08, 12.2, KC.mat(T, '#86a9b8', { roughness: 0.3 }), 0.04, g, 6.0, 0.02, 0); noCast.push(w); for (const z of [-4.4, -1.2, 2.1, 4.8]) { const b = KC.box(T, 0.9, 0.02, 0.09, '#d5e4e6', 0.008, g, 5.8 + 0.25 * Math.sin(z), 0.075, z); b.userData.fx = true; noCast.push(b); }
    [[-6.3, -3.4, 1.1], [-6.6, 1.0, 0.85]].forEach(([x, z, s]) => put(KC.tree(T, s), g, x, 0, z)); [[-5.4, 3.9], [4.4, 4.6], [4.5, -2.6], [-4.2, -2.4]].forEach(([x, z]) => put(KC.tuft(T, 0.7, ['#8fa050', '#a3b260']), g, x, 0, z)); put(KC.rock(T, 0.35), g, 4.5, 0, 1.0); const moon = put(KC.moon(T, 0.8), g, 4.3, 7.6, -8); return { g, noCast, moon, seat: [0, 0.56, -1.9] }; };
})();
/* ---------- v1.17 (Dec 2026, ai-hack-wave.js, cyber news): botSwarm (small clay AI robots, instanced), key, padlock, trolley, marketSet (shelves that empty), citySet (towers + red alerts), officeSet (counter + 50-dot board), hackerSet, labGovSet (test pen + records office), lockStreetSet (house with 4 doors + padlocks, neighbour with an open door) ---------- */
(function () {
  const TH = THREE, PI = Math.PI, TAU = PI * 2, cl = (x, a, b) => Math.max(a == null ? 0 : a, Math.min(b == null ? 1 : b, x)), ez = (k) => k * k * (3 - 2 * k), back = (k) => 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
  const put = (o, g, x, y, z, ry) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; g.add(o); return o; };
  const cyl = (T, a, b, h, c, x, y, z, p, s) => KC.mesh(T, new T.CylinderGeometry(a, b, h, s || 22), typeof c === 'string' ? KC.mat(T, c) : c, x, y, z, p), sph = (T, r, c, x, y, z, p) => KC.mesh(T, new T.SphereGeometry(r, 20, 14), typeof c === 'string' ? KC.mat(T, c) : c, x, y, z, p);
  const floor = (T, g, w, d, top, noCast, o) => { KC.box(T, w + 0.5, 0.7, d + 0.5, (o && o.base) || '#a9825c', 0.28, g, 0, -0.62, 0); const f = KC.box(T, w, 0.4, d, typeof top === 'string' ? KC.mat(T, top) : top, 0.12, g, 0, -0.2, 0); noCast.push(f); return f; };
  const tiles = (T, a, b, n) => KC.mat(T, '#ffffff', { map: KC.tex(T, 256, 256, (x) => { x.fillStyle = a; x.fillRect(0, 0, 256, 256); x.strokeStyle = b; x.lineWidth = 4; for (let i = 0; i <= 2; i++) { x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, 256); x.moveTo(0, i * 128); x.lineTo(256, i * 128); x.stroke(); } }, [n || 5, n || 5]) });
  /* one mesh with vertex colours from a small group of meshes */
  KC.fuse = (T, g) => { g.updateMatrixWorld(true); const P = [], N = [], C = [], I = []; let b = 0; g.traverse((m) => { if (!m.isMesh) return; const q = m.geometry.clone().applyMatrix4(m.matrixWorld), p = q.attributes.position, n = q.attributes.normal, c = m.material.color; for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); C.push(c.r, c.g, c.b); } if (q.index) for (let i = 0; i < q.index.count; i++) I.push(q.index.getX(i) + b); else for (let i = 0; i < p.count; i++) I.push(i + b); b += p.count; });
    const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); o.setAttribute('color', new T.Float32BufferAttribute(C, 3)); o.setIndex(I); return o; };
  /* small clay robot, about 1 high, faces +z. KC.botSwarm(T, n) -> { g, at(i, x, y, z, ry, step, scale, lean), hide(i), done() } : call at() for every bot each frame, then done() */
  KC.botSwarm = (T, n, o) => { o = Object.assign({ c: '#59636f', c2: '#3f474f', eye: '#ffc56b' }, o || {}); const g = new T.Group(), b = new T.Group(); KC.box(T, 0.5, 0.42, 0.4, o.c, 0.13, b, 0, 0.36, 0); KC.box(T, 0.62, 0.44, 0.48, o.c, 0.17, b, 0, 0.8, 0); KC.box(T, 0.48, 0.22, 0.05, o.c2, 0.1, b, 0, 0.81, 0.235); for (const s of [-1, 1]) { sph(T, 0.055, o.eye, s * 0.11, 0.82, 0.262, b); const a = cyl(T, 0.055, 0.065, 0.3, o.c2, s * 0.31, 0.36, 0.05, b, 10); a.rotation.x = -0.5; } cyl(T, 0.02, 0.02, 0.2, o.c2, 0, 1.1, 0, b, 8); sph(T, 0.055, o.eye, 0, 1.22, 0, b);
    const f = (s) => { const q = new T.Group(); KC.box(T, 0.17, 0.2, 0.26, o.c2, 0.06, q, s * 0.13, 0.1, 0.02); return KC.fuse(T, q); }, mt = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.72 }), I = [KC.fuse(T, b), f(-1), f(1)].map((q) => { const m = new T.InstancedMesh(q, mt, n); m.frustumCulled = false; m.userData.fx = true; m.castShadow = true; g.add(m); return m; });
    const D = new T.Object3D(), Z = new T.Matrix4().makeScale(0, 0, 0), wk = (m, i, x, y, z, ry, rz, rx, s) => { D.position.set(x, y, z); D.rotation.set(rx || 0, ry, rz || 0, 'YXZ'); D.scale.setScalar(s); D.updateMatrix(); m.setMatrixAt(i, D.matrix); };
    const S = { g, n, hide: (i) => I.forEach((m) => m.setMatrixAt(i, Z)), at: (i, x, y, z, ry, step, s, lean) => { s = s == null ? 1 : s; if (s < 0.01) return S.hide(i); const w = step == null ? 0 : Math.sin(step), sn = Math.sin(ry), cs = Math.cos(ry), st = step == null ? 0 : 0.12 * s; wk(I[0], i, x, y + 0.03 * s * Math.abs(w), z, ry, 0.09 * w, lean || 0, s); for (const k of [0, 1]) { const q = k ? -w : w, c = step == null ? 0 : Math.max(0, (k ? -1 : 1) * Math.cos(step)); wk(I[k + 1], i, x + sn * q * st, y + 0.07 * s * c, z + cs * q * st, ry, 0, 0, s); } }, done: () => I.forEach((m) => (m.instanceMatrix.needsUpdate = true)) }; for (let i = 0; i < n; i++) S.hide(i); S.done(); return S; };
  /* key: ring at the origin, blade along -y, about 0.75 long */
  KC.key = (T, c) => { const g = new T.Group(), m = KC.mat(T, c || '#d9a441', { roughness: 0.45 }); KC.mesh(T, new T.TorusGeometry(0.15, 0.05, 10, 26), m, 0, 0, 0, g); KC.box(T, 0.08, 0.52, 0.07, m, 0.03, g, 0, -0.42, 0); KC.box(T, 0.16, 0.07, 0.06, m, 0.02, g, 0.09, -0.58, 0); KC.box(T, 0.12, 0.07, 0.06, m, 0.02, g, 0.08, -0.45, 0); return g; };
  /* padlock, body centre at the origin; userData.set(k): 0 hidden, 0..1 pops in open, then the shackle snaps shut */
  KC.padlock = (T, c) => { const g = new T.Group(), q = new T.Group(); g.add(q); KC.box(T, 0.62, 0.52, 0.24, KC.mat(T, c || '#d9a441', { roughness: 0.45 }), 0.1, q, 0, 0, 0); sph(T, 0.065, '#5a3c22', 0, 0.04, 0.115, q).scale.z = 0.4; KC.box(T, 0.05, 0.16, 0.03, '#5a3c22', 0.015, q, 0, -0.06, 0.12); const s = new T.Group(), sm = KC.mat(T, '#b9b4aa', { roughness: 0.4 }); q.add(s); KC.mesh(T, new T.TorusGeometry(0.18, 0.05, 10, 24, PI), sm, 0, 0.16, 0, s); for (const x of [-1, 1]) cyl(T, 0.05, 0.05, 0.28, sm, x * 0.18, 0.04, 0, s, 12);
    s.position.y = 0.26; g.userData.set = (k) => { k = cl(k); g.visible = k > 0.01; q.scale.setScalar(Math.max(0.01, back(cl(k / 0.45)))); s.position.y = 0.42 - 0.2 * ez(cl((k - 0.6) / 0.25)); s.rotation.y = 0.7 * (1 - ez(cl((k - 0.55) / 0.25))); }; g.userData.set(0); return g; };
  /* shopping trolley, handle at -z (y 1.35), basket toward +z, about 1.0 x 1.7 */
  KC.trolley = (T) => { const g = new T.Group(), m = KC.mat(T, '#a9aeb2', { roughness: 0.45 }), B = (w, h, d, x, y, z, rx) => { const b = KC.box(T, w, h, d, m, 0.02, g, x, y, z); if (rx) b.rotation.x = rx; return b; }; for (const x of [-0.42, 0.42]) { B(0.05, 0.05, 1.4, x, 1.2, 0.12); B(0.05, 0.05, 1.3, x, 0.95, 0.14); B(0.05, 0.05, 1.15, x, 0.7, 0.16); for (let i = 0; i < 5; i++) B(0.035, 0.52, 0.035, x, 0.95, -0.42 + i * 0.29); B(0.06, 0.06, 1.35, x, 0.28, 0.1); B(0.06, 0.62, 0.06, x, 0.5, -0.45, 0.12); for (const z of [-0.5, 0.7]) { const w = cyl(T, 0.12, 0.12, 0.08, '#4a4540', x, 0.12, z, g, 18); w.rotation.z = PI / 2; } }
    for (const z of [-0.56, 0.8]) for (const y of [0.7, 0.95, 1.2]) B(0.86, 0.05, 0.05, 0, y, z); for (let i = 0; i < 4; i++) B(0.035, 0.52, 0.035, -0.3 + i * 0.2, 0.95, 0.8); B(0.84, 0.04, 1.3, 0, 0.68, 0.12); const h = cyl(T, 0.055, 0.055, 0.98, '#b5593f', 0, 1.36, -0.72, g, 14); h.rotation.z = PI / 2; for (const x of [-0.42, 0.42]) B(0.05, 0.05, 0.3, x, 1.29, -0.62, 0.55); return g; };
  /* supermarket: shelves on the back wall (x -5..5, z about -4), .set(k) empties them, .screen(fn) = order screen on the middle shelf, till on the right at .till */
  KC.marketSet = (T) => { const g = new T.Group(), noCast = []; floor(T, g, 12, 10.6, tiles(T, '#ded3c0', 'rgba(120,95,70,.28)', 6), noCast); const bk = KC.box(T, 12, 7.4, 0.4, '#c9c4b4', 0.14, g, 0, 3.7, -5.1); noCast.push(bk); KC.box(T, 12, 0.34, 0.5, '#8d5f45', 0.08, g, 0, 7.4, -5.05);
    const wd = '#a47c56', L = [], C = ['#b8694f', '#c79a4b', '#7d8f63', '#6d8a99', '#a8788a', '#cdbb94', '#8c6b52', '#d0855a']; for (let b = 0; b < 3; b++) { const x0 = -3.9 + b * 3.35; KC.box(T, 3.2, 0.3, 1.25, wd, 0.06, g, x0, 0.15, -4.2); KC.box(T, 3.2, 4.4, 0.12, '#8f6a49', 0.05, g, x0, 2.2, -4.78); for (const s of [-1, 1]) KC.box(T, 0.12, 4.5, 1.2, wd, 0.05, g, x0 + s * 1.58, 2.25, -4.2); for (let r = 0; r < 4; r++) { const y = 0.3 + r * 1.06; if (r) KC.box(T, 3.1, 0.1, 1.15, wd, 0.04, g, x0, y - 0.05, -4.2); KC.box(T, 3.0, 0.14, 0.04, '#e9dcc0', 0.015, g, x0, y - 0.08, -3.6);
        for (let i = 0; i < 6; i++) { const c = C[(b * 3 + r * 2 + (i >> 1)) % C.length], q = new T.Group(), kind = (r + b) % 3; if (kind === 0) KC.box(T, 0.4, 0.62, 0.5, c, 0.05, q, 0, 0.31, 0); else if (kind === 1) { cyl(T, 0.17, 0.17, 0.52, c, 0, 0.26, 0, q, 16); cyl(T, 0.175, 0.175, 0.16, '#efe4cc', 0, 0.27, 0, q, 16); } else { cyl(T, 0.16, 0.18, 0.46, c, 0, 0.23, 0, q, 16); cyl(T, 0.07, 0.12, 0.2, c, 0, 0.55, 0, q, 12); cyl(T, 0.08, 0.08, 0.08, '#efe4cc', 0, 0.68, 0, q, 12); } put(q, g, x0 - 1.2 + i * 0.48, y, -3.98); L.push([q, ((i * 7 + r * 5 + b * 11) * 0.618) % 1, y]); } } }
    const tx = KC.tex(T, 1024, 256, (x) => { x.fillStyle = '#3a4048'; x.fillRect(0, 0, 1024, 256); }); KC.box(T, 3.1, 0.92, 0.12, '#4c4540', 0.05, g, -0.55, 3.98, -3.5); const sc = KC.mesh(T, new T.PlaneGeometry(2.94, 0.76), new T.MeshBasicMaterial({ map: tx, color: '#e8dcc8' }), -0.55, 3.98, -3.43, g); sc.userData.noCast = true;
    const till = put(new T.Group(), g, 4.3, 0, 1.2); KC.box(T, 1.5, 1.45, 2.6, '#9c7a5a', 0.08, till, 0, 0.72, 0); KC.box(T, 1.65, 0.12, 2.75, '#5c4a3c', 0.05, till, 0, 1.5, 0); KC.box(T, 0.12, 0.4, 0.12, '#5c4a3c', 0.03, till, 0, 1.75, -0.6); const mon = put(new T.Group(), till, 0, 2.25, -0.6, -0.5); KC.box(T, 1.15, 0.85, 0.12, '#4c4540', 0.05, mon, 0, 0, 0); const ms = KC.mesh(T, new T.PlaneGeometry(1.0, 0.7), new T.MeshBasicMaterial({ color: '#d9684a' }), 0, 0, 0.065, mon); ms.userData.noCast = true;
    const cr = put(new T.Group(), g, -4.4, 0, 1.0, 0.2); KC.box(T, 1.9, 0.8, 1.3, '#a47c56', 0.06, cr, 0, 0.4, 0); KC.box(T, 1.7, 0.05, 1.1, '#6b4f38', 0.02, cr, 0, 0.8, 0);
    let ex = -1; return { g, noCast, till, set: (k) => { if (k === ex) return; ex = k; L.forEach(([q, u, y]) => { const e = ez(cl((k * 1.3 - u * 0.92) / 0.18)); q.visible = e < 0.98 || u > 0.955; if (u <= 0.955) { q.scale.setScalar(Math.max(0.01, 1 - e)); q.position.y = y; } else q.scale.setScalar(1); }); }, screen: (fn) => { const c = tx.image; fn(c.getContext('2d'), c.width, c.height); tx.needsUpdate = true; } }; };
  /* city block: 15 towers, .alert(k) turns red beacons on one by one (k 0..1), .top = [[x, y, z], ...] */
  KC.citySet = (T) => { const g = new T.Group(), noCast = [], A = [], top = []; floor(T, g, 13.4, 11.4, '#b3aa96', noCast); const C = ['#d3c6ae', '#bda98e', '#c9b7a0', '#a9a89a', '#c2a48c']; let n = 0; for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { const x = -4.8 + i * 3.2 + (r % 2) * 0.25, z = -4.0 + r * 2.7, h = [5.4, 3.7, 6.1, 4.4, 3.1, 4.6, 2.8, 3.9, 2.5, 3.1, 3.6, 2.2, 1.9, 2.4, 1.7, 2.1][n], t = put(KC.tower(T, 1.7, h, 1.55, C[n % 5]), g, x, 0, z); const m = new T.MeshBasicMaterial({ color: '#e2583a', transparent: true, opacity: 0 }), b = KC.mesh(T, new T.SphereGeometry(0.26, 18, 14), m, x, h + 0.62, z, g), w = KC.mesh(T, new T.SphereGeometry(0.62, 18, 14), new T.MeshBasicMaterial({ color: '#e2583a', transparent: true, opacity: 0, depthWrite: false }), x, h + 0.62, z, g); b.userData.noCast = w.userData.noCast = b.userData.fx = w.userData.fx = true; A.push([b, w, (n * 0.618 + 0.07) % 1]); top.push([x, h, z]); n++; }
    for (let i = 0; i < 3; i++) for (const z of [-2.65, 0.05, 2.75]) KC.box(T, 0.7, 0.02, 0.1, '#e9e2d2', 0.008, g, -3.2 + i * 3.2, 0.012, z); const cars = [['#b5655a', -2.65], ['#7f9fae', 0.05], ['#cba65a', 2.75]].map(([c, z], i) => { const k = put(KC.car(T, c), g, 0, 0.0, z); k.scale.setScalar(0.62); return k; }), bx = new T.Box3().setFromObject(cars[0]), aZ = bx.max.z - bx.min.z > bx.max.x - bx.min.x;
    return { g, noCast, top, tick: (t) => cars.forEach((o, i) => { const u = (t * 0.06 + i * 0.37) % 1, e = cl(Math.min(u, 1 - u) * 12); o.position.x = -6 + u * 12; o.rotation.y = aZ ? PI / 2 : 0; o.scale.setScalar(0.62 * Math.max(0.01, e)); }), alert: (k, t) => A.forEach(([b, w, u]) => { const e = cl((k - u * 0.9) / 0.1); b.material.opacity = e; b.scale.setScalar(Math.max(0.01, back(e))); w.material.opacity = e * (0.2 + 0.12 * Math.sin(t * 5 + u * 20)); w.scale.setScalar(0.9 + 0.25 * Math.sin(t * 5 + u * 20)); }) }; };
  /* benefits office: counter with two computers and a wall board of 50 dots (the states); .dots(n) = red ones, .off(k) = computers dead */
  KC.officeSet = (T) => { const g = new T.Group(), noCast = []; floor(T, g, 12, 10.2, tiles(T, '#cfc6b6', 'rgba(110,95,80,.25)', 6), noCast); const bk = KC.box(T, 12, 7.6, 0.4, '#b9bdb6', 0.14, g, 0, 3.8, -4.9); noCast.push(bk); KC.box(T, 12, 0.9, 0.46, '#7f8b8a', 0.06, g, 0, 0.45, -4.85);
    const tx = KC.tex(T, 1024, 560, () => {}); KC.box(T, 7.2, 4.0, 0.24, '#6b5844', 0.1, g, 0, 5.05, -4.62); const bd = KC.mesh(T, new T.PlaneGeometry(6.8, 3.6), new T.MeshBasicMaterial({ map: tx, color: '#efe6d6' }), 0, 5.05, -4.49, g); bd.userData.noCast = true; const ORD = Array.from({ length: 50 }, (_, i) => (i * 23 + 7) % 50); let cur = -1; const dots = (n) => { n = Math.round(n); if (n === cur) return; cur = n; const x = tx.image.getContext('2d'); x.fillStyle = '#36404a'; x.fillRect(0, 0, 1024, 560); x.fillStyle = '#f3e6cf'; x.font = '600 46px Kanit,sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('สหรัฐฯ 50 รัฐ', 52, 58); for (let i = 0; i < 50; i++) { const c = i % 10, r = (i / 10) | 0, on = ORD.indexOf(i) < n; x.fillStyle = on ? '#e2583a' : '#66737c'; x.beginPath(); x.roundRect(52 + c * 93, 112 + r * 86, 80, 72, 14); x.fill(); if (on) { x.strokeStyle = '#ffe9d8'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(78 + c * 93, 134 + r * 86); x.lineTo(106 + c * 93, 162 + r * 86); x.moveTo(106 + c * 93, 134 + r * 86); x.lineTo(78 + c * 93, 162 + r * 86); x.stroke(); } } tx.needsUpdate = true; }; dots(0);
    KC.box(T, 8.6, 1.5, 1.2, '#9a7a5c', 0.08, g, 0, 0.75, -2.5); KC.box(T, 8.9, 0.14, 1.45, '#5c4a3c', 0.05, g, 0, 1.56, -2.5); const scr = []; for (const x of [-2.2, 2.2]) { const m = put(new T.Group(), g, x, 1.63, -2.6, 0); KC.box(T, 0.6, 0.06, 0.4, '#4c4540', 0.02, m, 0, 0.03, 0); KC.box(T, 0.1, 0.3, 0.1, '#4c4540', 0.02, m, 0, 0.18, 0); KC.box(T, 1.5, 1.0, 0.12, '#4c4540', 0.05, m, 0, 0.8, 0); const mt = new T.MeshBasicMaterial({ color: '#cfe0e6' }), s = KC.mesh(T, new T.PlaneGeometry(1.34, 0.84), mt, 0, 0.8, 0.066, m); s.userData.noCast = true; scr.push(mt); }
    put(KC.plant(T, 0.95), g, 5.1, 0, -3.7); put(KC.plant(T, 0.95), g, -5.1, 0, -3.7); const a = new T.Color('#cfe0e6'), b = new T.Color('#2c3136'); return { g, noCast, dots, off: (k) => scr.forEach((m) => m.color.copy(a).lerp(b, k)) }; };
  /* dark work room: desk along x with a big monitor (faces -z toward the person) is hard to read, so the person sits side-on: chair at .seat facing +x, monitor at .mon facing -x; wall clock .clock.userData.set(hours) */
  KC.hackerSet = (T) => { const g = new T.Group(), noCast = []; floor(T, g, 12.4, 10.6, '#8a705a', noCast); const bk = KC.box(T, 12.4, 7.6, 0.4, '#5f6673', 0.14, g, 0, 3.8, -5.1); noCast.push(bk); KC.box(T, 12.4, 0.4, 0.5, '#4b505b', 0.06, g, 0, 0.2, -5.0);
    const d = put(new T.Group(), g, -1.9, -0.2, -0.6); KC.box(T, 1.7, 0.16, 3.2, '#7a5a42', 0.05, d, 0, 1.42, 0); for (const x of [-0.7, 0.7]) for (const z of [-1.4, 1.4]) KC.box(T, 0.14, 1.16, 0.14, '#5f4634', 0.04, d, x, 0.79, z); KC.box(T, 0.5, 0.06, 0.9, '#3c3a3e', 0.03, d, 0.3, 1.53, 0.0); KC.box(T, 0.1, 0.36, 0.1, '#3c3a3e', 0.03, d, 0.3, 1.7, 0.0); KC.box(T, 0.14, 1.35, 2.2, '#3c3a3e', 0.05, d, 0.3, 2.5, 0.0); const ms = new T.MeshBasicMaterial({ color: '#f0c98a' }), s = KC.mesh(T, new T.PlaneGeometry(2.0, 1.16), ms, 0.225, 2.5, 0.0, d); s.rotation.y = -PI / 2; s.userData.noCast = true; const s2 = KC.mesh(T, new T.PlaneGeometry(2.0, 1.16), ms, 0.375, 2.5, 0, d); s2.rotation.y = PI / 2; s2.userData.noCast = true; KC.box(T, 0.42, 0.05, 1.1, '#3c3a3e', 0.02, d, -0.45, 1.53, 0);
    const c = put(new T.Group(), g, -3.4, 0, -0.6); KC.box(T, 1.0, 0.16, 1.1, '#4f4640', 0.06, c, 0, 0.62, 0); cyl(T, 0.09, 0.09, 0.5, '#3c3a3e', 0, 0.32, 0, c, 12); cyl(T, 0.5, 0.55, 0.1, '#3c3a3e', 0, 0.06, 0, c, 24); KC.box(T, 0.14, 1.3, 1.0, '#4f4640', 0.06, c, -0.62, 1.35, 0);
    const lamp = new T.PointLight(0xffc27a, 0.55, 9); lamp.position.set(-2.6, 2.7, -0.2); g.add(lamp); KC.box(T, 3.0, 0.16, 0.9, '#7a5a42', 0.05, g, 3.2, 2.82, -4.45); const ck = put(KC.bigClock(T, 1.15), g, 3.2, 2.9, -4.4); return { g, noCast, seat: [-3.35, 0, -0.6], desk: [-1.9, -0.6], mon: [-1.5, 1.45, -0.6], clock: ck, glow: (k) => { ms.color.setRGB(0.94 * k, 0.76 * k, 0.5 * k); lamp.intensity = 0.55 * k; } }; };
  /* left: test pen with a gate (.gate(k) opens); right: two public buildings, A (closed, front door) at x 0.2 and B at x 4.3 with a low side hatch (.hatch(k) opens) */
  KC.labGovSet = (T) => { const g = new T.Group(), noCast = []; floor(T, g, 14, 10.4, '#a9a57c', noCast); const pv = KC.box(T, 13.6, 0.05, 2.2, '#cbbd9f', 0.02, g, 0, 0.0, 1.9); noCast.push(pv);
    const pen = put(new T.Group(), g, -4.6, 0, 0.9), rail = '#b0895e'; KC.box(T, 3.4, 0.06, 3.6, '#ddd0b4', 0.02, pen, 0, 0.03, 0); const F = (x, z, w, d) => { for (const y of [0.45, 0.95]) KC.box(T, w, 0.12, d, rail, 0.04, pen, x, y, z); }; F(0, -1.8, 3.4, 0.1); F(0, 1.8, 3.4, 0.1); F(-1.7, 0, 0.1, 3.6); F(1.7, -1.25, 0.1, 1.1); F(1.7, 1.25, 0.1, 1.1); for (const x of [-1.7, 0, 1.7]) for (const z of [-1.8, 1.8]) KC.box(T, 0.18, 1.25, 0.18, '#8f6a49', 0.05, pen, x, 0.62, z); for (const z of [-0.7, 0.7]) KC.box(T, 0.18, 1.25, 0.18, '#8f6a49', 0.05, pen, 1.7, 0.62, z); const gt = put(new T.Group(), pen, 1.7, 0, -0.62); for (const y of [0.45, 0.95]) KC.box(T, 0.09, 0.12, 1.2, '#c9743f', 0.04, gt, 0, y, 0.62);
    const bld = (x, w, c, roof) => { const b = put(new T.Group(), g, x, 0, -2.6); const m = KC.box(T, w, 3.6, 2.6, c, 0.08, b, 0, 1.8, 0); KC.box(T, w + 0.4, 0.34, 3.0, roof, 0.08, b, 0, 3.7, 0); const tr = new T.Shape(); tr.moveTo(-w / 2 - 0.1, 0); tr.lineTo(w / 2 + 0.1, 0); tr.lineTo(0, 1.0); tr.lineTo(-w / 2 - 0.1, 0); const r = new T.Mesh(new T.ExtrudeGeometry(tr, { depth: 0.5, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 }), KC.mat(T, c)); r.position.set(0, 3.87, 0.85); b.add(r); for (const s of [-1, 1]) cyl(T, 0.15, 0.17, 3.3, '#e6dcc6', s * (w / 2 - 0.3), 1.65, 1.5, b, 18); KC.box(T, w + 0.2, 0.16, 0.8, '#cfc3aa', 0.05, b, 0, 0.08, 1.6); return b; };
    const A = bld(0.0, 3.2, '#b9b2a2', '#8f8778'), B = bld(4.4, 3.8, '#c9ad8c', '#94694b'); KC.box(T, 1.1, 2.0, 0.12, '#6f5a48', 0.05, A, 0, 1.12, 1.33); const cr = new T.Group(); for (const s of [-1, 1]) { const b = KC.box(T, 0.9, 0.14, 0.08, '#c4452e', 0.03, cr, 0, 0, 0); b.rotation.z = s * 0.78; } put(cr, A, 0, 1.4, 1.45); KC.box(T, 1.1, 2.0, 0.12, '#6f4b36', 0.05, B, 0.75, 1.12, 1.33); sph(T, 0.07, '#d9a441', 0.4, 1.1, 1.42, B);
    KC.box(T, 1.15, 1.35, 0.05, '#2c2622', 0.02, B, -0.75, 0.86, 1.3); const h = put(new T.Group(), B, -1.32, 0.86, 1.36); KC.box(T, 1.12, 1.32, 0.09, '#a9825c', 0.04, h, 0.57, 0, 0); return { g, noCast, gate: (k) => (gt.rotation.y = 1.75 * k), hatch: (k) => (h.rotation.y = -1.9 * k), A: [0, -0.7], B: [3.65, -1.0] }; };
  /* street front of one long house: 4 doors at .D (x), wall front at z = -1.4; .door(i, k) 0 shut..1 open (inwards), .lock(i, k), .lock2 (second padlock on door 2), .sign(i, fn); the neighbour's door at .N is always open */
  KC.lockStreetSet = (T) => { const g = new T.Group(), noCast = [], D = [-4.9, -2.45, 0, 2.45], N = 6.1, W = 1.5, H = 2.9, zf = -1.4; floor(T, g, 16.4, 10, '#a3a081', noCast); const pv = KC.box(T, 16.2, 0.06, 2.9, tiles(T, '#d9ccb2', 'rgba(130,100,70,.25)', 6), 0.02, g, 0, 0.0, 0.3), rd = KC.box(T, 16.2, 0.05, 2.6, '#8c8a86', 0.02, g, 0, 0.0, 3.3); noCast.push(pv, rd); KC.box(T, 16.2, 0.16, 0.22, '#c3b9a6', 0.05, g, 0, 0.06, 1.85); for (let i = 0; i < 6; i++) KC.box(T, 1.1, 0.03, 0.12, '#e6dfcf', 0.01, g, -6.6 + i * 2.65, 0.03, 3.3);
    const wall = '#d8b98f', B = (w, h, d, c, x, y, z, r) => { const b = KC.box(T, w, h, d, c, r == null ? 0.06 : r, g, x, y, z); noCast.push(b); return b; }, xl = -6.25, xr = 3.8; let p = xl; [...D, null].forEach((d) => { const e = d == null ? xr : d - W / 2; B(e - p, H, 0.36, wall, (e + p) / 2, H / 2, zf - 0.18, 0.03); p = d == null ? xr : d + W / 2; }); B(xr - xl, 2.5, 0.36, wall, (xl + xr) / 2, H + 1.25, zf - 0.18, 0.03); B(xr - xl, 5.4, 0.2, '#6b5040', (xl + xr) / 2, 2.7, zf - 2.6, 0.03); for (const x of [xl + 0.1, xr - 0.1]) B(0.24, 5.4, 2.6, wall, x, 2.7, zf - 1.45, 0.03); const rf = KC.box(T, xr - xl + 0.7, 0.3, 4.0, '#a4583f', 0.1, g, (xl + xr) / 2, 5.75, zf - 1.2); rf.rotation.x = 0.16;
    const CO = ['#a65a44', '#5f7f8c', '#77875a', '#b58a45'], doors = D.map((x, i) => { for (const s of [-1, 1]) KC.box(T, 0.14, H + 0.1, 0.12, '#f0e4cc', 0.04, g, x + s * (W / 2 + 0.05), H / 2, zf + 0.05); KC.box(T, W + 0.24, 0.14, 0.12, '#f0e4cc', 0.04, g, x, H + 0.05, zf + 0.05); const h = put(new T.Group(), g, x - W / 2 + 0.02, 0, zf - 0.12); KC.box(T, W - 0.04, H - 0.08, 0.12, CO[i], 0.05, h, W / 2 - 0.02, H / 2, 0); for (const y of [0.8, 2.05]) KC.box(T, W * 0.62, 0.85, 0.05, CO[i], 0.02, h, W / 2 - 0.02, y, 0.07); sph(T, 0.08, '#d9a441', W - 0.22, 1.35, 0.13, h); return h; });
    const locks = D.map((x) => { const l = put(KC.padlock(T), g, x + 0.42, 1.42, zf + 0.2); l.scale.setScalar(1.15); return l; }), lock2 = put(KC.padlock(T, '#8fa3ad'), g, D[1] + 0.42, 2.25, zf + 0.2); lock2.scale.setScalar(1.05); const signs = D.map((x) => { const t = KC.tex(T, 512, 330, (c) => { c.fillStyle = '#f3e6cf'; c.fillRect(0, 0, 512, 330); }); KC.box(T, 2.05, 1.38, 0.14, '#7a5a42', 0.06, g, x, 4.05, zf + 0.09); const m = KC.mesh(T, new T.PlaneGeometry(1.88, 1.21), KC.mat(T, '#ffffff', { map: t }), x, 4.05, zf + 0.17, g); m.userData.noCast = true; return t; });
    const nw = '#b7b39a', nx0 = 4.6, nx1 = 7.7; B(N - W / 2 - nx0, H, 0.36, nw, (nx0 + N - W / 2) / 2, H / 2, zf - 0.18, 0.03); B(nx1 - N - W / 2, H, 0.36, nw, (nx1 + N + W / 2) / 2, H / 2, zf - 0.18, 0.03); B(nx1 - nx0, 1.3, 0.36, nw, (nx0 + nx1) / 2, H + 0.65, zf - 0.18, 0.03); B(nx1 - nx0, 4.2, 0.2, '#4a3a30', (nx0 + nx1) / 2, 2.1, zf - 2.6, 0.03); for (const x of [nx0 + 0.1, nx1 - 0.1]) B(0.22, 4.2, 2.6, nw, x, 2.1, zf - 1.45, 0.03); const r2 = KC.box(T, nx1 - nx0 + 0.5, 0.28, 3.8, '#6f6a5a', 0.1, g, (nx0 + nx1) / 2, 4.5, zf - 1.2); r2.rotation.x = 0.16; for (const s of [-1, 1]) KC.box(T, 0.14, H + 0.1, 0.12, '#f0e4cc', 0.04, g, N + s * (W / 2 + 0.05), H / 2, zf + 0.05); KC.box(T, W + 0.24, 0.14, 0.12, '#f0e4cc', 0.04, g, N, H + 0.05, zf + 0.05); const nd = put(new T.Group(), g, N - W / 2 + 0.02, 0, zf - 0.12); KC.box(T, W - 0.04, H - 0.08, 0.12, '#8a6a52', 0.05, nd, W / 2 - 0.02, H / 2, 0); nd.rotation.y = 1.35;
    /* string lights for the new-year ending */
    const li = new T.Group(); g.add(li); for (let i = 0; i < 26; i++) { const u = i / 25, x = xl + 0.2 + u * (xr - xl - 0.4), y = 5.15 - 0.32 * Math.sin((u * 4 % 1) * PI); const b = KC.mesh(T, new T.SphereGeometry(0.1, 12, 10), new T.MeshBasicMaterial({ color: ['#ffd98a', '#f0a070', '#ffe9c0'][i % 3] }), x, y, zf + 0.16, li); b.userData.noCast = b.userData.fx = true; }
    const glow = new T.PointLight(0xffc98a, 0, 16); glow.position.set(-0.5, 4.6, 2.2); g.add(glow);
    return { g, noCast, D, N, zf, lights: (k) => { li.visible = k > 0.02; glow.intensity = 0.55 * k; }, door: (i, k) => (doors[i].rotation.y = 1.3 * k), lock: (i, k) => locks[i].userData.set(k), lock2: (k) => lock2.userData.set(k), sign: (i, fn) => { const c = signs[i].image; fn(c.getContext('2d'), c.width, c.height); signs[i].needsUpdate = true; } }; };
})();

/* ---------- v1.18 (Dec 2026, luk-son-2-dok.js): arrow, bow, arrowFieldSet, cragSet ----------
   KC.arrow(T, { c, feather, glow, L }): flies toward +z, tip at the origin. userData.stick(true) hides the head, so the shaft starts exactly on the surface it hit (nothing passes through); .fade(0..1) (glow arrows only).
   KC.bow(T, c): grip at the origin, shoots toward +x, limbs in the x-y plane; userData.set(0..1) = draw, userData.nock = x of the string at the nock (use with ARMS.archer in kit-dhamma).
   KC.arrowFieldSet: dry open field for similes. KC.cragSet: wood at the foot of a rock crag at night (Maddakucchi, Rajagaha), .seat, .moon. */
(function () {
  const PI = Math.PI, put = (o, g, x, y, z, ry) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; g.add(o); return o; };
  const cyl = (T, a, b, h, c, x, y, z, p, s) => KC.mesh(T, new T.CylinderGeometry(a, b, h, s || 18), typeof c === 'string' ? KC.mat(T, c) : c, x, y, z, p);
  KC.arrow = (T, o) => { o = Object.assign({ c: '#9a6b42', feather: '#e9dcc0', glow: null, L: 1.35 }, o || {}); const g = new T.Group(), L = o.L, mk = (c) => (o.glow ? new T.MeshStandardMaterial({ color: c, emissive: o.glow, emissiveIntensity: 0.55, roughness: 0.6, transparent: true }) : KC.mat(T, c)), ms = mk(o.c), mf = mk(o.feather), mh = mk(o.glow ? o.c : '#6f6a66');
    const sh = new T.Group(); g.add(sh); cyl(T, 0.034, 0.034, L, ms, 0, 0, -L / 2, sh, 12).rotation.x = PI / 2; const hd = KC.mesh(T, new T.ConeGeometry(0.085, 0.24, 16), mh, 0, 0, -0.12, g); hd.rotation.x = PI / 2;
    for (let i = 0; i < 3; i++) { const f = new T.Group(); f.rotation.z = i * PI * 2 / 3; KC.box(T, 0.018, 0.13, 0.32, mf, 0.008, f, 0, 0.095, -L + 0.2); sh.add(f); } const kn = KC.mesh(T, new T.SphereGeometry(0.042, 12, 10), mf, 0, 0, -L, sh); kn.castShadow = true;
    g.userData = { fx: true, L, mats: [ms, mf, mh], stick: (v) => { hd.visible = !v; }, fade: (k) => [ms, mf, mh].forEach((m) => { m.opacity = k; m.emissiveIntensity = 0.55 * k; }), aim: (d) => g.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), d.clone().normalize()) }; return g; };
  KC.bow = (T, c) => { const g = new T.Group(), m = KC.mat(T, c || '#7a4f30'), sm = KC.mat(T, '#efe3c8'), limb = [1, -1].map((s) => { const q = new T.Group(); g.add(q); const cv = new T.CatmullRomCurve3([[0, 0], [0.03, 0.22], [-0.02, 0.5], [-0.2, 0.78], [-0.22, 0.9]].map(([x, y]) => new T.Vector3(x, s * y, 0))); KC.mesh(T, new T.TubeGeometry(cv, 30, 0.036, 10), m, 0, 0, 0, q); KC.mesh(T, new T.SphereGeometry(0.045, 12, 10), m, -0.22, s * 0.9, 0, q); return q; });
    cyl(T, 0.055, 0.055, 0.26, '#c9a06a', 0.012, 0, 0, g, 14); const st = [1, -1].map(() => { const s = KC.mesh(T, new T.CylinderGeometry(0.011, 0.011, 1, 6), sm, 0, 0, 0, g); return s; }), up = new T.Vector3(0, 1, 0), a = new T.Vector3(), b = new T.Vector3();
    g.userData = { fx: true, set: (k) => { const r = 0.2 * k, nk = (g.userData.nock = -0.25 - 0.72 * k); [1, -1].forEach((s, i) => { limb[i].rotation.z = s * r; a.set(-0.22 * Math.cos(r) - 0.9 * Math.sin(r), s * (0.9 * Math.cos(r) - 0.22 * Math.sin(r)), 0); b.set(nk, 0, 0); const d = b.clone().sub(a), l = d.length(); st[i].scale.y = l; st[i].position.copy(a).addScaledVector(d, 0.5); st[i].quaternion.setFromUnitVectors(up, d.normalize()); }); } }; g.userData.set(0); return g; };
  KC.arrowFieldSet = (T) => { const g = new T.Group(); put(KC.skyIsle(T, 15.5, 12.5, { grass: '#bfae72' }), g, 0, 0, 0); const pth = cyl(T, 3.1, 3.2, 0.05, '#d8c394', 0, 0.0, 0.6, g, 60); pth.scale.set(1.9, 1, 1); for (const [x, z, s, ry] of [[-5.6, -4.4, 1.5, 0.3], [-3.6, -5.2, 1.0, 1.1], [5.4, -4.6, 1.25, 2.0]]) { const r = KC.rock(T, s); put(r, g, x, -0.15, z, ry); }
    [[-0.9, -5.2, 1.15], [2.6, -5.2, 1.3], [-6.7, -1.0, 0.95], [6.8, -1.6, 1.0]].forEach(([x, z, s]) => put(KC.tree(T, s), g, x, 0, z)); [[-4.6, -2.8], [0.6, -3.6], [4.2, -2.6], [-6.2, 2.6], [6.3, 2.4], [-3.8, 5.0], [4.0, 5.0]].forEach(([x, z], i) => put(KC.tuft(T, 0.6 + 0.12 * (i % 3), ['#a89a50', '#c2b066']), g, x, 0, z)); return { g, noCast: [pth] }; };
  KC.cragSet = (T) => { const g = new T.Group(); put(KC.skyIsle(T, 15, 12.5, { grass: '#8b9d72' }), g, 0, 0, 0); for (const [x, z, s, ry, sy] of [[-3.4, -4.9, 2.1, 0.4, 1.15], [-0.5, -5.6, 2.3, 1.3, 1.55], [2.5, -5.1, 1.9, 2.2, 1.1], [-5.6, -3.4, 1.4, 0.9, 1.2], [4.6, -4.2, 1.2, 0.2, 1.1]]) { const r = KC.rock(T, s); r.children[0].material = KC.mat(T, '#7f776d', { roughness: 0.96 }); r.scale.y = sy; put(r, g, x, -0.3, z, ry); }
    KC.box(T, 3.6, 0.5, 2.7, '#b3a88f', 0.2, g, 0, 0.25, -1.4); [[-6.2, -0.6, 1.25], [6.1, -1.8, 1.35], [-6.4, 3.2, 0.9], [6.5, 2.6, 0.85]].forEach(([x, z, s]) => put(KC.tree(T, s), g, x, 0, z)); [[-3.6, 1.0, 0.28], [3.9, 0.4, 0.34], [-4.6, 4.6, 0.3]].forEach(([x, z, s]) => put(KC.rock(T, s), g, x, 0, z)); [[-3.4, -1.6], [3.4, -1.9], [5.0, 4.4]].forEach(([x, z]) => put(KC.tuft(T, 0.6, ['#74875a', '#8b9d62']), g, x, 0, z)); const moon = put(KC.moon(T, 0.85), g, 4.2, 9.2, -8); return { g, noCast: [], moon, seat: [0, 0.5, -1.4] }; };
})();
