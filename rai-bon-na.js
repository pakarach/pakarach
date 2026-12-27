/* สัตว์ 8 ขา บนหน้าคุณ (face mites, Demodex folliculorum): Reel formula, series เรื่องแปลก แต่จริง, slot know-b, 27 Dec 2026.
   Build: node build.js rai-bon-na.js rai-bon-na.html --kit fact,clay,cute,dhamma --data vo=vo-rai-bon-na.json
   Sources: about 0.3 mm, carried by almost every human, live in the hair follicles, come out at night and move between follicles to mate, use melatonin from human skin, passed from mother to baby during or after birth: University of Reading press release 21 Jun 2022 + Smith et al. 2022, Mol. Biol. Evol. (PMC9218549);
     Demodex DNA in 19 of 19 adults over 18 (Raleigh, USA): Thoemmes et al. 2014, PLOS ONE (PMC4146604); eight legs, 8-16 mm/h mainly at night, bright light sends them back into the follicle, "when kept in check, they cause no problems": DermNet;
     same mite lineages shared in families, kept for generations after moving to another region: Palopoli et al. 2015, PNAS (PMC4703014).
   Own calculation: 16 mm/h x 8 h = 128 mm = 12.8 cm; the running counter = clip time x 16 mm/h (top speed). Mites are drawn far larger than life. The mite has no eyes on purpose. */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, CO = KD.pal.gold, CB = KD.pal.cream, RED = '#ffb08e', BR = '#5a3c22', GR = '#55743a';
  const cl = U.clamp, ez = U.easeIO, lerp = U.lerp;
  const SPAN = [['cover', 2.2], ['h1', 5.5], ['h2', 5], ['h3', 6], ['n1', 3.4], ['n2', 3.8], ['n3', 2.6], ['d1', 5], ['d2', 6.5], ['m1', 7], ['m2', 3], ['t1', 3], ['t2', 5], ['t3', 6.5], ['s1', 8], ['s2', 6], ['end', 1.6]];
  const TAIL = -0.06, LEAD = 0.14;
  const VO = window.DATA && DATA.vo, VS = VO && VO.segs && Object.assign({}, VO, { cover: VO.cover && [VO.cover[0], VO.cover[1] - 0.2], segs: VO.segs.map(([a, b]) => [a, b - TAIL]) });
  const B = VE.beats(SPAN.map((x) => x.slice()), VS, LEAD), A = (id) => B.at(id), E = (id) => B.end(id), VOICE = VS ? VE.voice(VO, B) : null, IDS = SPAN.map((x) => x[0]);
  window.__beats = IDS.map((id) => [id, +A(id).toFixed(2), +E(id).toFixed(2)]);
  const beatOf = (t) => { for (const id of IDS) if (t < E(id)) return id; return 'end'; };
  const PL = { cover: 'face', h1: 'skin', h2: 'skin', h3: 'lab', n1: 'skin', n2: 'skin', n3: 'skin', d1: 'skin', d2: 'face', m1: 'face', m2: 'face', t1: 'face', t2: 'nurse' }, plOf = (id) => PL[id] || 'home';
  const TAKES = [
    ['cover', null, [['cover', 0, 0.2, 0.05, 16.4, [0.15, 3.3, 0]], ['cover', 0.6, 0.14, 0.04, 14.8, [0.25, 3.55, 0.2]], ['cover', 1, 0.26, 0.02, 10.4, [0.7, 2.9, 1]]]],
    ['h1', 'iris', [['h1', 0, 0.34, 0.44, 26, [0, -0.4, 0.8]], ['h1', 0.45, 0.16, 0.24, 18.5, [0, -1.2, 2.6]], ['h1', 1, 0.05, 0.15, 15.2, [0.1, -1.55, 3]], ['h2', 0.5, -0.08, 0.13, 14.4, [0.5, -1.55, 3.1]], ['h2', 1, -0.14, 0.14, 13.8, [0.6, -1.55, 3.1]]]],
    ['h3', 'iris', [['h3', 0, 0.3, 0.2, 17, [-2.2, 3.0, 1]], ['h3', 0.4, 0.12, 0.42, 25, [0, 2.9, 0]], ['h3', 1, -0.06, 0.42, 22.5, [0, 2.95, -0.4]]]],
    ['n1', 'iris', [['n1', 0, -0.3, 0.26, 23, [0, -1.0, 2.4]], ['n1', 1, -0.08, 0.24, 18.5, [0, -1.1, 2.5]], ['n2', 0.55, 0.1, 0.5, 19.5, [0.1, 0.1, 0.9]], ['n2', 1, 0.2, 0.46, 17, [0.15, 0.7, -0.6]], ['n3', 0.6, 0.16, 0.36, 13.4, [0.15, 1.0, -1.5]], ['d1', 0.12, 0.0, 0.42, 14.5, [0.5, 0.6, -0.2]], ['d1', 0.5, -0.2, 0.42, 14, [1.3, 0.5, 0.7]], ['d1', 1, -0.3, 0.38, 13, [2.7, 0.5, 0.8]]]],
    ['d2', 'iris', [['d2', 0, 0.0, 0.03, 20, [0, 3.15, 0]], ['d2', 0.75, 0.1, 0.04, 18.4, [0, 3.1, 0]], ['m1', 0.2, 0.3, 0.03, 17.8, [0.25, 3.1, 0]], ['m1', 0.9, 0.4, 0.02, 16.6, [0.4, 3.1, 0.2]], ['m2', 0.7, 0.2, 0.02, 17.4, [0.2, 3.1, 0.2]], ['t1', 0.3, 0.06, 0.03, 17.4, [0.1, 3.1, 0.2]], ['t1', 1, 0.02, 0.04, 16.2, [0.05, 3.1, 0.2]]]],
    ['t2', 'fade', [['t2', 0, 0.42, 0.22, 15.5, [0.1, 2.3, 0]], ['t2', 1, 0.24, 0.17, 11.2, [0.15, 2.3, 0.3]]]],
    ['t3', 'iris', [['t3', 0, 0.36, 0.26, 25, [-1.4, 2.7, -0.2]], ['t3', 0.5, 0.22, 0.24, 25, [-0.3, 2.7, -0.2]], ['t3', 1, 0.08, 0.24, 28.5, [0.5, 2.65, 0]], ['s1', 0.25, 0.04, 0.15, 11.8, [1.35, 2.72, 0.2]], ['s1', 0.95, 0.06, 0.15, 11.5, [1.32, 2.72, 0.2]], ['s2', 0.35, 0.14, 0.19, 16.4, [0.15, 2.7, 0]], ['s2', 1, 0.08, 0.17, 14.6, [0.12, 2.7, 0]], ['end', 1, 0.06, 0.17, 14.3, [0.12, 2.7, 0]]]] ];
  const TKS = KD.takes(B, TAKES), FR = TKS.fr, TK = TKS.list;
  const NIGHT = FR('n2', 0.06), MMH = 16, mmAt = (t) => t * MMH / 3600, T19 = [FR('h3', 0.42), 2.4];
  const SRC = { h1: 'ภาพจำลอง ขยายใหญ่มาก', h2: 'ม.เรดดิง อังกฤษ 2022 · ภาพจำลอง', h3: 'Thoemmes, PLOS ONE 2014 · ผู้ใหญ่ 19 คน', n1: 'DermNet · ภาพจำลอง', n2: 'ม.เรดดิง 2022 · ภาพจำลอง', d1: '8–16 มม./ชม. (DermNet) · คิดที่เร็วสุด', d2: 'คำนวณ: 16 มม. × 8 ชม. = 12.8 ซม.', m1: 'สมมติฐานนักวิจัย, MBE 2022 · ภาพจำลอง', t2: 'ม.เรดดิง 2022 · ภาพจำลอง', t3: 'Palopoli, PNAS 2015 · ภาพจำลอง', s1: 'DermNet' };
  const mix = (a, b, k) => '#' + new T.Color(a).lerp(new T.Color(b), k).getHexString();
  const night = (t) => { const id = beatOf(t), p = plOf(id); return p === 'skin' ? (id === 'n1' || id[0] === 'h' ? 0 : ez(cl((t - NIGHT) / 0.9))) : p === 'face' ? (id === 'cover' ? 0 : 1) : 0; };

  KD.run({
    DUR: B.DUR, file: 'rai-bon-na', title: 'สัตว์ 8 ขา บนหน้าคุณ', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'เรื่องแปลก แต่จริง', color: '#2ee6c5', icon: 'globe', bg: ['#4a3322', '#8a6a44'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
    post: KD.post(KC.focusOn((S) => S.foc, 0)),
    bgAt: (t) => { const p = plOf(beatOf(t)), n = night(t); if (p === 'skin' || p === 'face') return [mix(p === 'face' ? '#9fb3b0' : '#c4d0cb', '#20273c', n), mix('#e2d0b0', '#4b4560', n)]; if (p === 'nurse') return ['#cdb79a', '#ecd6ae']; return KD.SKY[0]; },
    setup({ scene, renderer }) {
      FK.softSfx(); KC.seed(23); const S = { L: KD.lights(scene, renderer) }, R = VE.registerSfx, AU = VE.audio;
      R('whoosh', (t) => AU.noise(t, 0.2, { type: 'bandpass', f: 700, f2: 2600, q: 0.8, vol: 0.028 }));
      R('hit', (t) => { AU.tone(t, 196, 0.12, { f2: 130, type: 'triangle', vol: 0.05, rel: 0.12 }); AU.noise(t, 0.06, { type: 'bandpass', f: 1500, f2: 800, q: 0.7, vol: 0.028 }); });
      R('skitter', (t) => { for (let i = 0; i < 8; i++) AU.noise(t + i * 0.055 + (i % 3) * 0.008, 0.016, { type: 'bandpass', f: 2600 + (i % 4) * 340, f2: 2100, q: 2.2, vol: 0.026 }); });
      R('squish', (t) => { AU.tone(t, 260, 0.22, { f2: 420, type: 'sine', vol: 0.03, rel: 0.1 }); AU.noise(t, 0.2, { type: 'bandpass', f: 900, f2: 1700, q: 1.4, vol: 0.014 }); });
      R('tick', (t) => AU.tone(t, 1250, 0.018, { type: 'sine', vol: 0.014, rel: 0.03 }));
      R('blip', (t) => AU.tone(t, 784, 0.03, { type: 'sine', vol: 0.02, rel: 0.05 }));
      const G = (S.G = {}), put = (o, p, x, y, z, ry) => { o.position.set(x, y, z); o.rotation.y = ry || 0; p.add(o); return o; }, nm = (o, n) => { o.userData.nm = n; return o; };
      const sk = (S.sk = KC.skinSet(T)), bt = (S.bt = KC.bedTop(T)), me = KC.meterSet(T); me.tile.visible = me.mat.visible = me.balloon.g.visible = false; G.skin = sk.g; G.lab = me.g; G.face = new T.Group(); G.face.add(bt.g);
      const nr = KC.room(T, { door: false, wall: '#d3c1a4', floor: '#b98f68' }), hm = KC.room(T, { wall: '#c3cdc6', floor: '#c4a27c' }); G.nurse = nr.g; G.home = hm.g;
      { const c = nm(new T.Group(), 'เก้าอี้นวม'); KC.box(T, 2.1, 0.62, 1.7, '#9c7f68', 0.16, c, 0, 0.32, 0); KC.box(T, 1.36, 0.16, 1.5, '#b39880', 0.08, c, 0, 0.6, 0.06); KC.box(T, 2.1, 2.5, 0.42, '#9c7f68', 0.18, c, 0, 1.32, -0.95); put(c, nr.g, 0, 0, -0.35, 0.2); S.arm = c; put(KC.rug(T, 2.5, '#d9c39a'), nr.g, 0.2, 0, 0.9); put(KC.plant(T, 1), nr.g, 3.9, 0, -4.1); put(KC.nightstand(T), nr.g, 2.7, 0, -1.6, 0); }
      put(KC.rug(T, 2.9, '#cdb48c'), hm.g, 0.4, 0, 0.4); put(KC.plant(T, 1), hm.g, -4.4, 0, -4.3); const tb = put(nm(KC.box(T, 1.5, 1.3, 1.5, '#a5714c', 0.12), 'โต๊ะลูกโลก'), hm.g, 3.9, 0.65, -0.5); const gl = (S.globe = put(nm(KC.globe(T), 'ลูกโลก'), hm.g, 3.9, 1.3, -0.5)); gl.scale.setScalar(2.1);
      Object.entries(G).forEach(([k, g]) => { KD.calm(g, { k: k === 'skin' || k === 'face' ? 0.12 : 0.55 }); scene.add(g); g.visible = false; });

      const YOU = { hairStyle: 'boy', hair: '#5a3c29', top: '#5f8a8b', bottom: '#4f566c', sleeve: 'long' }, mk = (n, o) => { const c = nm(KD.person(T, o), n); c.visible = false; scene.add(c); return c; };
      S.big = mk('หน้ายักษ์', Object.assign({}, YOU, { scale: 4.2, sleeve: 'short' })); S.big.position.set(0, -9.72, -0.1); S.big.userData.fly = true; S.fo = KC.faceOn(S.big);
      S.C = { you: mk('คุณ', Object.assign({}, YOU, { scale: 1.08 })), mom: mk('แม่', Object.assign({}, KD.CAST.mom, { hair: '#5d5048' })), mom0: mk('แม่ตอนสาว', Object.assign({}, KD.CAST.mom)), gma: mk('ยาย', Object.assign({}, KD.CAST.grandma)), res: mk('นักวิจัย', { hairStyle: 'bun', hair: '#6a4a34', lashes: true, glasses: true, top: '#f0ead9', bottom: '#5b6172', sleeve: 'long', scale: 1.06 }) };
      S.baby = KC.swaddle(T); S.C.mom0.userData.up.add(S.baby); S.baby.position.set(0.05, 0.46, 0.5); S.baby.rotation.set(-0.35, 0, 0.32); S.baby.userData.heldBy = S.C.mom0;
      S.clip = KD.prop(KC.clipboard(T), 'กระดานจด'); S.C.res.userData.up.add(S.clip); S.clip.position.set(0, 0.44, 0.56); S.clip.rotation.set(-0.75, PI, 0); S.clip.userData.heldBy = S.C.res;
      S.gift = KD.prop(KC.gift(T, '#a9574a', '#e3c27a'), 'กล่องของขวัญ'); S.gift.scale.setScalar(0.62); scene.add(S.gift); S.gift.userData.fly = true;
      /* nineteen adults */
      const looks = [['short', '#33251e', '#8d9aa6'], ['long', '#4a3026', '#b88a80'], ['boy', '#5a4030', '#a7a583'], ['bun', '#2f2622', '#c9b694'], ['short', '#8a6a4c', '#6f8784'], ['long', '#2b211d', '#9a88a6'], ['boy', '#2a2320', '#b5744f'], ['bun', '#6a4630', '#87a0b0']].map(([h, c, top], i) => { const p = KD.person(T, { hairStyle: h, hair: c, top, skin: ['#e2b184', '#c98f62', '#ecc7a2', '#8f5f42'][i % 4], lashes: h === 'long' || h === 'bun', bottom: ['#4d4a52', '#5b5468', '#4f5a66'][i % 3], sleeve: i % 2 ? 'long' : 'short', scale: 0.96 + 0.02 * (i % 4) }); KD.pose(p, { seat: 'stand', arms: 'tight' }); p.userData.setExpr(['neutral', 'surprised', 'worried', 'neutral'][(i * 3) % 4]); return KD.bake(p, 0.05); });
      S.pp = []; [[-3.1, 5], [-1.6, 5], [-0.1, 5], [1.4, 4]].forEach(([z, n]) => { for (let i = 0; i < n; i++) S.pp.push({ x: (i - (n - 1) / 2) * 1.2, z, ry: -(i - (n - 1) / 2) * 0.03 }); }); S.cr = KD.crowd(me.g, looks, S.pp);

      /* mites */
      const mite = (k, p) => { const m = KC.mite(T, { k }); (p || scene).add(m); m.visible = false; return m; };
      S.M = mite(1); S.sl = [mite(0.96), mite(0.9)]; S.F = mite(0.94); S.H = mite(0.94); S.f = [0.66, 0.36, 0.32, 0.26].map((k) => mite(k)); S.hop = mite(0.2); S.hop2 = mite(0.15); S.gm = mite(0.24);
      const bk = KC.mite(T, { k: 0.34, c: '#f7e3b4' }); bk.userData.at((s) => ({ p: [0, s, 0], n: [0, 0, 1] }), KC.MITE * 0.18, 0, { sway: 0.12 }); S.tag = S.pp.map(() => { const o = new T.Group(); bk.children.forEach((m) => { const c = new T.Mesh(m.geometry, m.material); c.position.copy(m.position); c.quaternion.copy(m.quaternion); c.scale.copy(m.scale); c.frustumCulled = false; o.add(c); }); o.userData.fx = true; me.g.add(o); return o; });
      S.hop.userData.fx = S.hop2.userData.fx = S.gm.userData.fx = true; [S.f, S.sl].flat().forEach((m) => (m.userData.fx = true)); S.M.userData.fx = S.F.userData.fx = S.H.userData.fx = true;
      S.mag = KC.magnifier(T); S.mag.userData.fx = true; scene.add(S.mag);
      S.heart = KC.heart(T, '#c9604f'); S.heart.userData.fx = true; scene.add(S.heart);
      const glow = (c, r) => { const m = KC.mesh(T, new T.SphereGeometry(r, 12, 10), new T.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false }), 0, 0, 0, scene); m.userData.fx = m.userData.noCast = true; m.visible = false; return m; };
      S.dots = Array.from({ length: 34 }, () => glow('#ffd98a', 0.065)); S.mel = Array.from({ length: 22 }, () => glow('#cfd6ff', 0.085)); S.tr = Array.from({ length: 46 }, () => glow('#d9903f', 0.05)); S.zz = [0, 1, 2].map(() => { const l = KD.label(T, 'z', { px: 90, h: 0.55, bg: null, tail: false, color: '#5a6a8a' }); scene.add(l); return l; });
      const lab = (s, o) => { const l = KD.label(T, s, Object.assign({ px: 54, h: 0.58, tail: true, color: BR }, o || {})); l.visible = false; scene.add(l); return l; };
      S.lb = { mm: lab('0.3 มม.', { px: 72, h: 0.62, tail: false }), mel: lab('เมลาโทนิน', { px: 56, h: 0.5, tail: false, color: '#4c5a8c' }), gma: lab('ยาย'), mom: lab('แม่'), you: lab('คุณ'), move: lab('ย้ายบ้าน', { px: 50, h: 0.34 }), ty: lab('ของขวัญครับแม่', { px: 54, h: 0.5, color: GR }), hm: lab('ไรเนี่ย?!', { px: 64, h: 0.62, color: '#b5442e' }), cm: lab('12.8 ซม.', { px: 70, h: 0.6, tail: false }) };
      S.foc = new T.Object3D(); scene.add(S.foc);
      /* ruler lines beside the mite in the follicle */
      { const g = (S.rul = new T.Group()), m = KC.mat(T, '#5a3c22'), L = KC.MITE; KC.box(T, 0.06, L, 0.06, m, 0.02, g, 0, 0, 0); for (const y of [-L / 2, L / 2]) KC.box(T, 0.36, 0.07, 0.06, m, 0.02, g, 0, y, 0); for (let i = 1; i < 6; i++) KC.box(T, 0.18, 0.04, 0.05, m, 0.015, g, 0, -L / 2 + i * L / 6, 0); g.userData.fx = true; scene.add(g); }
      KC.shadows(scene, [].concat(sk.noCast, me.noCast, nr.noCast || [], hm.noCast || [], bt.noCast)); S.cr.forEach((o) => o.traverse((m) => { if (m.isMesh && m.material.transparent) m.castShadow = false; }));
      return S;
    },
    update(t, S, { camera }) {
      const id = beatOf(t), pl = plOf(id), C = S.C, at = (b, f, w) => ez(cl((t - FR(b, f)) / w)), n = night(t);
      Object.entries(S.G).forEach(([k, g]) => (g.visible = k === pl)); TKS.cam(camera, t);
      S.L.mood(pl === 'nurse' ? 0.8 : 0); S.L.key.intensity *= lerp(pl === 'face' ? 0.9 : 0.86, pl === 'face' ? 0.76 : 0.46, n); S.L.hemi.intensity *= lerp(0.92, pl === 'face' ? 0.86 : 0.62, n); S.L.hemi.color.set(0xfff0d8).lerp(new T.Color('#b4c2ee'), n * 0.75); S.L.key.color.lerp(new T.Color('#b9c6ee'), n * 0.8); S.L.fill.intensity = lerp(0.2, 0.3, n);
      Object.values(C).forEach((c) => (c.visible = false)); Object.values(S.lb).forEach((l) => (l.visible = false)); [S.big, S.M, S.F, S.H, S.hop, S.hop2, S.gm, S.mag, S.heart, S.gift, S.rul].concat(S.sl, S.f, S.dots, S.mel, S.tr, S.zz).forEach((o) => (o.visible = false));
      const place = (c, x, z, ry, ex, P) => { c.visible = true; c.position.set(x, 0, z); c.rotation.set(0, ry || 0, 0); KD.rest(c, Object.assign({ seat: 'stand', arms: 'hang', turn: 0, tilt: 0, nod: 0 }, P || {})); if (ex) c.userData.setExpr(ex); return c; };
      const say = (k, x, y, z, a, e) => { if (t < a || t > e) return; const l = S.lb[k], s = U.easeBack(cl((t - a) / 0.35)) * (1 - cl((t - e + 0.25) / 0.25)); if (s < 0.02) return; l.visible = true; l.scale.set(l.userData.base[0] * s, l.userData.base[1] * s, 1); l.position.set(x, y, z); };
      const foc = (x, y, z) => S.foc.position.set(x, y, z), mite = (m, path, s, q) => { m.visible = true; m.userData.at(path, s, t, q); return m; };

      /* ===== SKIN CUT OPEN ===== */
      if (pl === 'skin') { const mL = KC.MITE, sp = (x) => KC.pitPath(x + 0.28, S.sk.zF, 0, -1), dig = id === 'h1' ? lerp(-1.5, -2.95, at('h1', 0.5, (E('h1') - A('h1')) * 0.42)) : -2.95, br = 0.05 * Math.sin(t * 1.6);
        /* side follicles: sleepers, only the tail up */
        S.sl.forEach((m, i) => mite(m, sp(S.sk.slots[i ? 2 : 0]), -2.85 + 0.05 * Math.sin(t * 1.5 + i * 2), { rev: true, sway: 0.09 }));
        if (id === 'h1' || id === 'h2') { mite(S.M, sp(0), dig, { rev: true, sway: id === 'h1' ? 0.2 : 0.1, step: id === 'h1' && t < FR('h1', 0.95) ? t * 11 : 0 }); foc(0.3, -1.6, 3.4); if (id === 'h2') { const k = at('h2', 0.22, 0.5); S.rul.visible = k > 0.02; S.rul.position.set(1.22, dig + 0.02 + mL / 2 - 0.34, 4.3); S.rul.scale.set(1, k, 1); say('mm', 1.5, -0.42, 4.4, FR('h2', 0.28), E('h2') - 0.1); } }
        else { /* asleep, backs out tail first, turns, walks */
          const out = ez(cl((t - FR('n2', 0.18)) / (E('n2') - FR('n2', 0.18) - 0.1))), sh = lerp(-2.95, 0.42, out), zc = 3.0 - (0.34 + 0.42 - 0.34 * PI / 2) - mL / 2, piv = ez(cl((t - FR('n3', 0.55)) / (FR('d1', 0.12) - FR('n3', 0.55)))), w0 = FR('d1', 0.1), wu = cl((t - w0) / (E('d1') + 0.3 - w0)), x = 0.28 + 3.0 * wu;
          if (out < 1) mite(S.M, sp(0), sh, { rev: true, sway: 0.1 + 0.1 * Math.sin(PI * out), step: out > 0 ? t * 12 : 0 }); else mite(S.M, KC.linePath(x, 0, zc, piv * PI / 2), mL / 2, { sway: 0.1, step: piv > 0 && piv < 1 ? t * 12 : wu > 0 ? wu * 3.0 * 7.5 : 0 });
          /* the couple */
          const kk = 0.94, gp = 0.2, on = ez(cl((t - FR('n2', 0.3)) / (FR('n3', 0.42) - FR('n2', 0.3)))), xF = -3.05 + 0.3, xH = 3.25 - 0.3, mid = 0.1, sEnd = (d) => d - 0.34 + 0.34 * PI / 2, sF = lerp(-0.5, sEnd(mid - gp - xF), on), sH = lerp(-0.7, sEnd(xH - mid - gp), on), met = on >= 1; mite(S.F, KC.pitPath(xF, -1.6, 1, 0), sF, { step: met ? 0 : sF * 7.5, sway: 0.1, lift: met ? 0.25 + 0.12 * Math.sin(t * 6) : 0 }); mite(S.H, KC.pitPath(xH, -1.6, -1, 0), sH, { step: met ? 0 : sH * 7.5, sway: 0.12, lift: met ? 0.25 + 0.12 * Math.sin(t * 6 + 1) : 0 });
          const hk = U.easeBack(cl((t - FR('n3', 0.42)) / 0.4)); if (hk > 0.02) { S.heart.visible = true; S.heart.scale.setScalar(hk * (0.72 + 0.06 * Math.sin(t * 6))); S.heart.position.set(mid, 1.45 + 0.06 * Math.sin(t * 2.4), -1.6); S.heart.rotation.y = 0.35 * Math.sin(t * 1.4); }
          if (n < 0.5) S.zz.forEach((l, i) => { const u = (t * 0.45 + i / 3) % 1; l.visible = true; const s = (0.5 + 0.7 * u) * Math.min(1, (1 - u) * 5, u * 6) * (1 - n * 2); l.scale.set(l.userData.base[0] * s, l.userData.base[1] * s, 1); l.position.set(0.55 + 0.35 * Math.sin(u * 5), 0.35 + u * 1.7, 3.5); });
          const q = id === 'n1' ? 0 : id === 'n2' ? at('n2', 0.3, 1.6) : 1, d = id === 'd1' ? at('d1', 0.02, 1) : 0; foc(lerp(lerp(0.2, 0.1, q), x, d), 0, lerp(lerp(3.3, -1.0, q), zc, d)); } }

      /* ===== LAB ===== */
      if (pl === 'lab') { place(C.res, -4.3, 2.4, 0.5, 'neutral', { nod: 0.16 }); for (const s of [-1, 1]) KD.armP(C.res, s, { p: [s * 0.3, 0.24, 0.42], d: [-s * 0.1, 0.62, 0.62], n: [-s, 0, 0] }, 1); S.cr.forEach((o, i) => (o.rotation.y = S.pp[i].ry + 0.05 * Math.sin(t * 0.9 + i * 2.2)));
        S.tag.forEach((o, i) => { const a = T19[0] + i / 18 * T19[1], k = U.easeBack(cl((t - a) / 0.3)), q = S.pp[i]; o.visible = k > 0.02; o.scale.setScalar(k); o.position.set(q.x, 3.95 + 0.05 * Math.sin(t * 3 + i), q.z); o.rotation.set(0, 0, -1.35 + 0.12 * Math.sin(t * 4 + i)); }); const f = at('h3', 0.2, 1.4); foc(lerp(-4.4, 0, f), 2.8, lerp(3.1, 0, f)); }

      /* ===== THE FACE ===== */
      if (pl === 'face') { const cv = id === 'cover', b = S.big, up = id === 't1'; S.bt.g.visible = !cv; b.visible = true; b.userData.o.lookX = cv ? 0.7 : up ? 0.55 * Math.sin((t - A('t1')) * 2.4) : 0; const yw = id === 'm2' && t > FR('m2', 0.1) && t < FR('m2', 0.92); const ex = cv ? 'surprised' : up ? (t < FR('t1', 0.12) ? 'calm' : 'worried') : yw ? 'yawn' : 'calm'; if (up || cv) b.userData.setExpr('none'); b.userData.setExpr(ex); KD.rest(b, { seat: 'stand', arms: 'hang', tilt: cv ? 0.03 * Math.sin(t) : 0, turn: 0 }); b.userData.tick(cv ? 1.5 : up ? 2.2 : t); S.fo.sync(); const F = S.fo; foc(0.4, 3, 1.4);
        const L = (k) => KC.MITE * k, cr = (i, a, th, h, q) => { const R = 1.75, da = Math.cos(h) / R, dt = Math.sin(h) / R; return mite(S.f[i], F.path(a, th, da, dt), L(S.f[i].userData.k) / 2, q); };
        if (cv) { cr(1, -0.37 + t * 0.012, 2.02, 0.75, { step: t * 9, sway: 0.16 }); cr(2, -0.78, 1.78 - t * 0.02, -1.2, { step: t * 8, sway: 0.16 });
          /* the lens shows its mite larger: it sits on the glass plane, facing the camera */
          const q = F.pt(0.52, 1.88), v = q.v.clone().addScaledVector(q.nv, 1.0), mg = S.mag; mg.visible = true; mg.position.copy(v); mg.scale.setScalar(0.96); mg.up.set(0, 1, 0); mg.lookAt(camera.position); const X = new T.Vector3(1, 0, 0).applyQuaternion(mg.quaternion), Y = new T.Vector3(0, 1, 0).applyQuaternion(mg.quaternion), Z = new T.Vector3(0, 0, 1).applyQuaternion(mg.quaternion), an = 2.15 + 0.1 * Math.sin(t * 1.7), D = X.clone().multiplyScalar(Math.cos(an)).addScaledVector(Y, Math.sin(an)); mg.rotateZ(0.62); mite(S.f[0], (s) => ({ p: v.clone().addScaledVector(D, s).addScaledVector(Z, 0.04).toArray(), n: Z.toArray() }), L(S.f[0].userData.k) * 0.46, { step: t * 9 + 1, sway: 0.14 }); }
        else { /* the walk of one night */
          const a0 = -0.87, a1 = 0.87, th = 1.74, g0 = FR('d2', 0.3), g1 = FR('d2', 0.92), u = ez(cl((t - g0) / (g1 - g0))), pa = (s) => F.pt(a0 + s / 1.9, th + 0.0), k = S.f[1].userData.k, S0 = L(k) * 0.4, tot = (a1 - a0) * 1.9, s = lerp(S0, tot, u); const fade = 1 - at('m1', 0.0, 0.5); S.dots.forEach((d, i) => { const q = i / 33 * tot; if (q > s - L(k) * 0.9 && u < 1 || q > s || fade <= 0.01) return; const p = F.pt(a0 + q / 1.9, th); d.visible = true; d.position.copy(p.v).addScaledVector(p.nv, 0.06); d.material.opacity = 0.95 * fade; }); 
          if (id === 'd2' || id === 'm1') say('cm', 0, 2.05, 2.3, FR('d2', 0.68), E('d2') + 0.4);
          const rise = id === 'm2' ? at('m2', 0.15, 0.5) : id === 't1' ? 1 : 0, froz = up; mite(S.f[1], pa, s, { step: u > 0 && u < 1 ? s * 20 : 0, sway: froz ? 0.02 : 0.14, lift: rise * (froz ? 1.1 : 1.0 + 0.4 * Math.sin(t * 9)) });
          const o1 = at('m1', 0.12, 1.2); if (o1 > 0) cr(2, 0.52, lerp(2.0, 1.98, o1), 0.25, { step: 0, sway: froz ? 0.02 : 0.16, lift: rise * (1 + (froz ? 0 : 0.4 * Math.sin(t * 9 + 2))) }).scale.setScalar(1); if (o1 > 0 && o1 < 1) S.f[2].visible = o1 > 0.02 && fadeIn(S.f[2], o1); else fadeIn(S.f[2], 1);
          /* melatonin rises from the skin */
          if (id === 'm1' || id === 'm2') { const e = at('m1', 0.4, 0.8) * (1 - at('m2', 0.7, 0.5)); S.mel.forEach((d, i) => { const u2 = (t * 0.28 + i * 0.618) % 1, a = -0.3 + 1.3 * ((i * 0.382) % 1), th2 = 1.25 + 0.95 * ((i * 0.271) % 1), p = F.pt(a, th2), v = p.v.addScaledVector(p.nv, 0.05 + 0.9 * u2); d.visible = e > 0.02; d.position.copy(v); d.position.y += 0.5 * u2 * u2; d.scale.setScalar(0.6 + 0.6 * Math.sin(PI * u2)); d.material.opacity = e * 0.9 * Math.sin(PI * u2); }); if (id === 'm1') say('mel', 1.55, 4.15, 1.6, FR('m1', 0.55), E('m1') - 0.05); } } }

      /* ===== MOTHER AND BABY ===== */
      if (pl === 'nurse') { const c = C.mom0, q = 0.2, sx = 0.02, sz = -0.2; place(c, sx, sz, q, 'smile', { seat: 'chair', seatY: 0.63, nod: 0.3, tilt: -0.12, turn: 0.18 }); KD.armP(c, 1, { p: [0.4, 0.36, 0.56], d: [-0.75, 0.25, 0.6], n: [-0.3, 0.8, -0.4] }, 1); KD.armP(c, -1, { p: [-0.34, 0.14, 0.5], d: [0.95, 0.12, 0.3], n: [0, 0.9, -0.3] }, 1); S.baby.position.y = 0.46 + 0.006 * Math.sin(t * 1.3); c.userData.tick(t); c.updateWorldMatrix(true, true); S.baby.updateWorldMatrix(true, true); foc(0.2, 2.6, 0.4);
        const h = c.userData.headSpace.localToWorld(new T.Vector3(0.62, -0.32, 0.72)), b = S.baby.userData.head.localToWorld(new T.Vector3(0.05, 0.2, 0.14)), u = ez(cl((t - FR('t2', 0.52)) / 1.3)), P = (v) => { const p = h.clone().lerp(b, v); p.y += 0.28 * Math.sin(PI * v); p.z += 0.32 * Math.sin(PI * v); return p; }; hopper(S.hop, P, u, 1); trail(P, u, 0, 16); say('move', b.x + 0.62, b.y + 0.72, b.z + 0.35, FR('t2', 0.66), E('t2') - 0.05); }

      /* ===== THREE GENERATIONS, THEN THE THANK YOU ===== */
      if (pl === 'home') { const fin = at('s1', 0.88, 1.0), scr = at('s1', 0.06, 0.4) * (1 - at('s1', 0.34, 0.5)), Yx = 1.35, Yz = 0.25, Mx = -1.15, Mz = -0.25;
        place(C.gma, -3.2, -1.25, 0.28, 'smile'); place(C.mom, Mx, Mz, lerp(0.12, 1.12, fin), t > FR('s2', 0.7) ? 'surprised' : 'smile'); const y = place(C.you, Yx, Yz, lerp(0.0, -1.12, fin), scr > 0.3 ? 'worried' : id === 't3' ? 'neutral' : 'smile');
        if (scr > 0) for (const s of [-1, 1]) KD.armP(y, s, { p: [s * 0.47, 1.12 + 0.07 * Math.sin(t * 16 + (s > 0 ? PI : 0)), 0.3], d: [-s * 0.12, 0.98, 0.06], n: [-s, 0, -0.1] }, scr);
        const gk = at('s2', 0.02, 0.6); if (gk > 0) { for (const s of [-1, 1]) KD.armP(y, s, { p: [s * 0.35, 0.44, 0.52], d: [-s * 0.25, 0.1, 0.95], n: [-s, 0, 0.1] }, gk); y.updateWorldMatrix(true, true); const w = y.userData.up.localToWorld(new T.Vector3(0, 0.32, 0.72)); S.gift.visible = gk > 0.5; S.gift.position.copy(w); S.gift.rotation.y = y.rotation.y; S.gift.scale.setScalar(0.62 * U.easeBack(cl((gk - 0.5) * 2))); const op = at('s2', 0.6, 0.5); S.gift.userData.lid.rotation.x = -0.9 * op; S.gift.userData.lid.position.set(0, 0.72 + 0.28 * op, -0.42 * op); if (op > 0.05) { const b = new T.Vector3(0, 0, 0); S.gift.updateWorldMatrix(true, true); S.gift.localToWorld(b.set(0, 0.62, 0.1)); mite(S.gm, (s) => ({ p: [b.x, b.y - 0.34 + s, b.z], n: [0.35, 0, 1] }), 0.8 * op + 0.02 * Math.sin(t * 8), { sway: 0.1, step: t * 9, lift: 0.3 }); }
          say('ty', Yx - 0.05, 4.25, Yz, FR('s2', 0.14), FR('s2', 0.62)); say('hm', Mx + 0.25, 4.3, Mz, FR('s2', 0.74), E('end')); }
        if (id === 't3' || id === 's1') { const e = id === 's1' ? E('s1') - A('s1') : 0; say('gma', -3.2, 4.15, -1.25, FR('t3', 0.06), E('t3') + 0.4); say('mom', Mx, 4.2, Mz, FR('t3', 0.26), E('t3') + 0.4); say('you', Yx, 4.3, Yz, FR('t3', 0.46), E('t3') + 0.4);
          const ck = (c) => { c.updateWorldMatrix(true, true); return c.userData.headSpace.localToWorld(new T.Vector3(0.5, -0.2, 0.88)); }, a = ck(C.gma), b = ck(C.mom), d = ck(y), g = new T.Vector3(3.75, 2.9, 0.25), arc = (p, q, hh) => (v) => { const r = p.clone().lerp(q, v); r.y += hh * Math.sin(PI * v); r.z += 0.5 * Math.sin(PI * v); return r; }; if (id === 't3') { const u1 = at('t3', 0.1, 0.9), u2 = at('t3', 0.32, 0.9), u3 = at('t3', 0.68, 1.2); const P1 = arc(a, b, 0.75), P2 = arc(b, d, 0.75), P3 = arc(d, g, 1.2); trail(P1, u1, 0, 15); trail(P2, u2, 15, 15); trail(P3, u3, 30, 16); if (u3 > 0) hopper(S.hop, P3, u3, 1); else if (u2 > 0) hopper(S.hop, P2, u2, 1); else hopper(S.hop, P1, u1, 1); } }
        S.globe.rotation.y = 0.5 * t; const z = at('s1', 0, 0.8); foc(lerp(-0.4, 1.2, z), 2.8, 0.2); }

      function fadeIn(m, k) { m.scale.setScalar(1); return true; }
      function hopper(m, P, u, k) { const a = P(cl(u - 0.02)), b = P(cl(u + 0.02)), d = b.clone().sub(a); if (d.lengthSq() < 1e-8) d.set(1, 0, 0); d.normalize(); const o = P(u); mite(m, (s) => ({ p: [o.x + d.x * s, o.y + d.y * s, o.z + d.z * s], n: [0, 0.35, 1] }), 0.24, { step: u > 0 && u < 1 ? t * 16 : 0, sway: 0.14 }); }
      function trail(P, u, i0, c) { for (let i = 0; i < c; i++) { const v = i / c; if (v > u) break; const d = S.tr[i0 + i]; d.visible = true; d.position.copy(P(v)); d.material.opacity = 0.85; d.scale.setScalar(pl === 'nurse' ? 0.6 : 1.1); } }
      Object.values(C).forEach((c) => { if (c.visible) c.userData.tick(t); });
    },
    hud(g, t, { W }) {
      const id = beatOf(t); if (id === 'cover' || id === 'end') return; g.save();
      const pill = (x, y, s, px) => { g.font = '600 ' + px + 'px Kanit,sans-serif'; const w = g.measureText(s).width + px * 1.3, h = px * 1.7; g.fillStyle = 'rgba(244,232,208,.92)'; g.beginPath(); g.roundRect(x, y - h / 2, w, h, h / 2); g.fill(); g.fillStyle = BR; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(s, x + px * 0.65, y + 2); };
      if (SRC[id]) pill(64, 1325, SRC[id], 27);
      const mm = mmAt(t), hot = id === 'd1'; if (t < E('s1')) KD.timer(g, { n: mm.toFixed(2), px: 80, p: mm / 0.4, label: 'มม. ที่ไรเดินได้ ตั้งแต่คลิปเริ่ม', hot, pulse: hot ? 0.5 + 0.5 * Math.sin(t * 5) : 0 });
      if (id === 'h3') { const c = Math.min(19, Math.floor((t - T19[0]) / T19[1] * 18) + 1); if (c > 0) { g.font = '800 150px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 26; g.strokeStyle = 'rgba(52,34,22,.92)'; g.strokeText(c + '/19', W / 2 - 40, 1190); g.fillStyle = '#ffc98a'; g.fillText(c + '/19', W / 2 - 40, 1190); } }
      g.restore();
    },
    caps: (() => { const out = [], c = (id, a, b, lines, y) => { const L = E(id) - A(id); out.push({ t0: A(id) + a * L + (a ? 0 : 0.02), t1: A(id) + b * L - 0.02, y: y || 300, lines }); }, big = (s, col) => [118, [s, col || CO, 800]], sub = (s) => [66, [s, CB, 600]];
      out.push({ t0: 0, t1: E('cover') - 0.02, y: 330, instant: true, lines: [[128, ['ตอนนี้ บนหน้าคุณ', CB, 800]], [156, ['มีสัตว์ 8 ขา!', RED, 800]]] });
      c('h1', 0.02, 0.55, [big('ล้างหน้าก็ยังอยู่')]); c('h1', 0.55, 0.98, [big('มันมุดหัวลงไป', RED), sub('ในรูขุมขน')]);
      c('h2', 0.02, 0.98, [big('ตัวไร Demodex'), sub('เล็กจนตาแทบมองไม่เห็น')]);
      c('h3', 0.02, 0.46, [big('ตรวจผู้ใหญ่ 19 คน')]); c('h3', 0.46, 0.98, [big('เจอครบทุกคน!', RED), sub('พบดีเอ็นเอของมันบนหน้า')]);
      c('n1', 0.02, 0.98, [big('กลางวัน หลบแสง')]); c('n2', 0.03, 0.42, [big('พอคุณปิดไฟ')]); c('n2', 0.42, 0.73, [big('มันคลานออกมา', RED)]); c('n2', 0.73, 0.99, [big('หาคู่')]); c('n3', 0.02, 0.98, [big('ใช่ บนหน้าคุณ', RED)]);
      c('d1', 0.02, 0.98, [big('ระยะจริง'), sub('ดูแถบข้างล่าง ยังไม่ถึงครึ่ง มม.')]); c('d2', 0.02, 0.32, [big('คุณหลับ 8 ชั่วโมง')]); c('d2', 0.32, 0.67, [big('มันเดินได้ไกลสุด'), sub('เกือบ 13 เซนติเมตร')]); c('d2', 0.67, 0.98, [big('แทบข้ามหน้าคุณ', RED)]);
      c('m1', 0.02, 0.5, [big('มันรู้ได้ยังไง'), sub('ว่ากลางคืนแล้ว')]); c('m1', 0.5, 0.98, [big('ใช้ฮอร์โมนของคุณ'), sub('ฮอร์โมนง่วงนอน จากผิว')]); c('m2', 0.02, 0.43, [big('คุณเริ่มง่วง')]); c('m2', 0.43, 0.98, [big('มันเริ่มตื่น', RED)]);
      c('t1', 0.02, 0.98, [big('แล้วใครเอามา?'), sub('ไว้บนหน้าคุณ')]); c('t2', 0.02, 0.46, [big('น่าจะเป็นแม่')]); c('t2', 0.46, 0.98, [big('ตั้งแต่วันแรก ๆ'), sub('ที่แม่อุ้มคุณแนบอก')]);
      c('t3', 0.02, 0.68, [big('ไรสายเดิม'), sub('อยู่กับครอบครัวเดิมหลายรุ่น')]); c('t3', 0.68, 0.98, [big('แม้ย้ายข้ามทวีป')]);
      c('s1', 0.02, 0.45, [big('ไม่ต้องรีบขัดหน้า'), sub('คนส่วนใหญ่อยู่กับมันได้สบาย')]); c('s1', 0.45, 0.98, [big('หน้าแดง คัน', RED), sub('หรือขอบตาอักเสบ ไปหาหมอ')]);
      c('s2', 0.02, 0.53, [big('ส่งคลิปนี้ให้แม่')]); c('s2', 0.53, 1.12, [big('ขอบคุณนะแม่'), sub('สำหรับของขวัญชิ้นแรก')]); return out; })(),
    trans: TKS.trans,
    audio: (() => { const a = [[0.05, 'hit'], [0.25, 'skitter']]; TK.forEach((q, i) => i && a.push([q.t0 - 0.3, 'whoosh'])); a.push([FR('h1', 0.5), 'skitter'], [FR('h1', 0.75), 'squish'], [FR('h2', 0.28), 'bell'], [NIGHT, 'soft'], [FR('n2', 0.35), 'squish'], [FR('n2', 0.6), 'skitter'], [FR('n3', 0.42), 'chime'], [FR('d1', 0.15), 'skitter'], [FR('d1', 0.5), 'skitter'], [FR('d2', 0.35), 'skitter'], [FR('d2', 0.62), 'bell'], [FR('m1', 0.45), 'shimmer'], [FR('m2', 0.5), 'hit'], [FR('t1', 0.12), 'hit'], [FR('t2', 0.55), 'shimmer'], [FR('t3', 0.1), 'soft'], [FR('t3', 0.32), 'soft'], [FR('t3', 0.68), 'soft'], [FR('s2', 0.6), 'chime'], [FR('s2', 0.62), 'skitter']); for (let i = 0; i < 19; i++) a.push([T19[0] + i / 18 * T19[1], 'blip']); for (let s = Math.ceil(A('d1')); s < E('d1'); s++) a.push([s, 'tick']); return a; })(),
    bed: [VOICE && VE.voiceBed(VOICE), CK.musicBed(0.1, A('h3'), { bpm: 112, prog: ['Am', 'Am', 'F', 'E'], pat: [0, -1, -1, 1, -1, 2, -1, -1, 0, -1, -1, 1, -1, 3, -1, -1], mv: 0.032, bv: 0.036, shk: 0.006, rel: 0.3, pad: 0.012 }), CK.musicBed(A('h3'), A('n1'), { bpm: 126, prog: ['Am', 'F', 'C', 'G'], pat: [0, -1, 1, -1, 2, -1, 1, -1, 0, -1, 1, -1, 3, -1, 2, -1], mv: 0.032, bv: 0.04, shk: 0.01, rel: 0.22 }), CK.musicBed(A('n1'), A('t2') - 0.1, { bpm: 104, prog: ['Am', 'Dm', 'F', 'E'], pat: [0, -1, 2, -1, -1, 1, -1, 3, 0, -1, 2, -1, -1, 1, -1, -1], mv: 0.032, bv: 0.036, shk: 0.007, rel: 0.25, pad: 0.012 }), CK.musicBed(A('t2'), A('s1') - 0.1, { bpm: 80, prog: ['F', 'C', 'Dm', 'G'], pat: [0, -1, -1, 1, -1, -1, 2, -1, 0, -1, -1, 1, -1, -1, 3, -1], mv: 0.036, bv: 0.028, pad: 0.018, rel: 0.7, bell: true }), CK.musicBed(A('s1'), E('end') - 0.6, { bpm: 126, prog: ['C', 'G', 'Am', 'F'], pat: [0, -1, 2, 1, 3, -1, 2, 1, 0, -1, 2, 3, 1, 2, 3, -1], mv: 0.034, bv: 0.044, shk: 0.012, rel: 0.2 })].filter(Boolean),
  });
})();
