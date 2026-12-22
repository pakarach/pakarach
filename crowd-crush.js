/* RuNgee calm clay — "ติดกลางฝูงชน รอดยังไง?" (Itaewon 2022 + how to survive a crowd crush), narration Daro.
   Build: node build.js crowd-crush.js crowd-crush.html --kit fact,clay,cute,dhamma --data vo=vo-crowd-crush.json
   Sources: 159 dead / 196 hurt: South Korean government via Korea Herald, PMC11456318; about 100,000 visitors, narrow sloped alley, most died of asphyxia or brain swelling from lack of oxygen: police, Korea Times/Yonhap Jan 2023;
   alley 3.2 m at its narrowest: Wikipedia (Seoul Halloween crowd crush); 11 calls before the crush, first 18:34: police transcripts via Reuters/Interaksyon Nov 2022; people fell from about 22:15: police via CBS News.
   Density signs (<3, 4-5, ~6 per m2) + tips 1-5: Mehdi Moussaid, Max Planck Institute (The Conversation / NPR). Left side when down, never bend for a phone, diagonal to the edge, boxer stance: Paul Wertheimer / CDC via NZ Herald. "almost impossible" once it has formed: Prof Keith Still.
   Sets: alley (crowded / empty with flowers), call (police phone room), meter (1 square metre), stage (concert / countdown), home. People and rooms are illustrative. */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, CO = KD.pal.gold, CB = KD.pal.cream, GR = '#55743a', RD = '#b5442e', BL = '#3f5f86', BR = '#5a3c22';
  const cl = U.clamp, ez = U.easeIO, lerp = U.lerp;
  const SPAN = [['cover', 2.6], ['h1', 6], ['h2', 6], ['h3', 5], ['h4', 5], ['h5', 6], ['h6', 6], ['d1', 8], ['d2', 6], ['d3', 6], ['d4', 7], ['s1', 7], ['s2', 8], ['s3', 6], ['s4', 7], ['s5', 7], ['s6', 7], ['s7', 8], ['s8', 7], ['t1', 8], ['t2', 6], ['t3', 8], ['t4', 7], ['rec', 9], ['q1', 9], ['end', 1.5]];
  const VO = window.DATA && DATA.vo, B = VE.beats(SPAN.map((x) => x.slice()), VO), A = (id) => B.at(id), E = (id) => B.end(id), VOICE = VE.voice(VO, B), IDS = SPAN.map((x) => x[0]);
  window.__beats = IDS.map((id) => [id, A(id), E(id)]);
  const beatOf = (t) => { for (const id of IDS) if (t < E(id)) return id; return 'end'; };
  const PL = { cover: 'alley', h1: 'alley', h2: 'alley', h3: 'alley', h4: 'call', t1: 'call', t2: 'call', t3: 'alley', s1: 'stage', s2: 'stage', s3: 'stage', s4: 'stage', s5: 'stage', s6: 'stage', s8: 'stage', t4: 'stage', q1: 'home', end: 'home' }, plOf = (id) => PL[id] || 'meter';
  /* cut into a beat: iris / fade; other beats glide */
  const CUT = { h1: 'iris', h2: 'fade', h3: 'fade', h4: 'iris', h5: 'iris', h6: 'fade', d1: 'fade', d4: 'fade', s1: 'iris', s2: 'fade', s4: 'fade', s5: 'fade', s6: 'fade', s7: 'iris', s8: 'iris', t1: 'fade', t3: 'fade', t4: 'iris', rec: 'iris', q1: 'iris' };

  /* camera: [az, el, dist, look] at the start and end of each beat */
  const K = {
    cover: [[0.16, 0.4, 23.5, [0.1, 3.5, 1.6]], [0.16, 0.39, 22.8, [0.1, 3.5, 1.6]]],
    h1: [[0.26, 0.36, 33, [0, 3.9, 0]], [0.2, 0.33, 29.5, [0, 3.5, 0]]],
    h2: [[0.14, 0.5, 33, [0, 3.6, 0]], [0.16, 0.42, 25.5, [0, 3.0, 1.2]]],
    h3: [[0.2, 0.36, 29, [0, 3.2, 0]], [0.16, 0.3, 22, [-0.6, 2.4, -0.4]]],
    h4: [[0.42, 0.34, 27, [0, 3.2, -0.6]], [0.4, 0.33, 24.5, [0, 3.1, -0.6]]],
    h5: [[0.3, 0.3, 27, [0, 2.9, 0]], [0.28, 0.29, 25, [0, 2.9, 0]]],
    h6: [[0.3, 0.27, 27, [0, 2.9, 0]], [0.26, 0.25, 25, [0, 2.9, 0]]],
    d1: [[0.3, 0.68, 25, [0, 1.5, 0]], [0.26, 0.64, 21.5, [0, 1.5, 0]]], d2: [[0.26, 0.64, 21.5, [0, 1.5, 0]], [0.22, 0.62, 21, [0, 1.5, 0]]], d3: [[0.22, 0.62, 21, [0, 1.5, 0]], [0.18, 0.6, 20.5, [0, 1.5, 0]]],
    d4: [[0.24, 0.28, 24.5, [0, 2.9, 0.4]], [0.2, 0.27, 23, [0, 2.9, 0.4]]],
    s1: [[0.3, 0.42, 34, [0.3, 3.0, 0]], [0.36, 0.38, 30, [2.3, 2.9, 0.8]]],
    s2: [[0.26, 0.34, 24, [0, 3.0, 1.4]], [0.2, 0.28, 18.5, [0, 2.7, 1.8]]], s3: [[0.2, 0.28, 18.2, [0, 2.75, 1.8]], [0.14, 0.27, 17.4, [0, 2.75, 1.8]]],
    s4: [[0.26, 0.46, 30, [0.6, 2.6, 0.8]], [0.3, 0.44, 29.5, [1.6, 2.6, 0.8]]],
    s5: [[0.1, 0.44, 30, [-1.3, 2.7, 0.8]], [0.04, 0.42, 28.5, [-1.9, 2.6, 0.8]]],
    s6: [[0.24, 0.36, 24, [0, 2.4, 1.8]], [0.2, 0.36, 19.5, [0, 1.7, 2.3]]],
    s7: [[0.24, 0.42, 26, [0, 2.4, 0.4]], [0.2, 0.42, 24.5, [0, 2.3, 0.4]]],
    s8: [[0.24, 0.32, 25, [0, 2.6, 1.8]], [0.2, 0.31, 22, [0, 2.4, 2.0]]],
    t1: [[0.42, 0.34, 26, [0, 3.2, -0.6]], [0.38, 0.32, 23.5, [0, 3.1, -0.6]]], t2: [[0.38, 0.32, 23.5, [0, 3.1, -0.6]], [0.4, 0.35, 27, [0, 3.4, -0.6]]],
    t3: [[0.14, 0.27, 22, [-0.4, 2.7, 0]], [0.2, 0.33, 29, [0, 3.4, 0]]],
    t4: [[0.24, 0.36, 34, [0, 3.4, 0]], [0.34, 0.35, 29.5, [2.4, 3.1, 0.8]]],
    rec: [[0.2, 0.26, 25, [0, 4.6, 0]], [0.16, 0.26, 24.2, [0, 4.6, 0]]],
    q1: [[0.46, 0.38, 31, [0.2, 3.0, 0]], [0.42, 0.36, 28, [0.2, 2.8, 0.2]]], end: [[0.42, 0.36, 28, [0.2, 2.8, 0.2]], [0.42, 0.36, 28, [0.2, 2.8, 0.2]]] };
  const CAM = [], key = (t, [az, el, d, lk]) => CAM.push({ t, pos: KC.cam(az, el, d, lk), look: lk, fov: 30 });
  IDS.forEach((id, i) => { const cut = i === 0 || CUT[id]; key(cut ? A(id) + (i ? 0.02 : 0) : A(id) + 1.1, K[id][0]); key(IDS[i + 1] && !CUT[IDS[i + 1]] ? E(id) - 0.25 : E(id) - 0.02, K[id][1]); });

  const GUARD = { seat: 'stand', arms: 'guard', step: PI / 2 };
  const TIP = { s1: 1, s2: 2, s3: 3, s4: 4, s5: 5, s6: 6 };
  const SRC = { h1: 'อิแทวอน 29 ต.ค. 2022 · ภาพจำลอง', h2: 'อิแทวอน 29 ต.ค. 2022 · ภาพจำลอง', h3: 'ตัวเลขจากรัฐบาลเกาหลีใต้', h4: 'ตำรวจเกาหลีใต้ · ภาพจำลอง', h5: 'ผลสอบสวนตำรวจเกาหลีใต้ ม.ค. 2023', h6: 'ภาพเปรียบเทียบ', d1: 'M. Moussaïd สถาบัน Max Planck', d2: 'M. Moussaïd สถาบัน Max Planck', d3: 'M. Moussaïd สถาบัน Max Planck', d4: 'M. Moussaïd สถาบัน Max Planck', t1: 'ตำรวจเกาหลีใต้ (Reuters) · ภาพจำลอง', t2: 'ตำรวจเกาหลีใต้ (Reuters) · ภาพจำลอง', t3: 'ศ. Keith Still ผู้เชี่ยวชาญด้านฝูงชน', s7: 'P. Wertheimer ผู้เชี่ยวชาญความปลอดภัยฝูงชน' };

  KD.run({
    DUR: B.DUR, file: 'crowd-crush', title: 'ติดกลางฝูงชน รอดยังไง', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'รู้ไว้ รอดได้', color: '#2ee6c5', icon: 'globe', bg: ['#4a3322', '#8a6a44'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
    post: KD.post(KC.focusOn((S) => S.foc, 0)),
    bgAt: (t) => { const id = beatOf(t), p = plOf(id); return p === 'alley' ? ['#4a5168', '#a68474'] : p === 'call' ? ['#5b6376', '#b59c86'] : id === 't4' ? ['#565c78', '#b89480'] : p === 'stage' ? ['#8c93a0', '#d6bfa4'] : KD.SKY[0]; },
    setup({ scene, renderer }) {
      FK.softSfx(); KC.seed(29); const S = { L: KD.lights(scene, renderer) }, R = VE.registerSfx, AU = VE.audio;
      R('ring', (t) => { for (let i = 0; i < 2; i++) for (let k = 0; k < 5; k++) AU.tone(t + i * 0.55 + k * 0.07, k % 2 ? 880 : 1046, 0.06, { type: 'sine', vol: 0.022, rel: 0.05 }); });
      R('murmur', (t) => AU.noise(t, 2.6, { type: 'bandpass', f: 900, f2: 760, q: 0.8, vol: 0.012 }));
      R('breath', (t) => { AU.noise(t, 0.9, { type: 'bandpass', f: 1300, f2: 2000, q: 0.7, vol: 0.016 }); AU.noise(t + 1.1, 1.1, { type: 'bandpass', f: 1700, f2: 900, q: 0.7, vol: 0.013 }); });
      const G = (S.G = {}), nm = (c, n) => { c.userData.nm = n; return c; }, add = (o, p, x, y, z, ry) => { o.position.set(x, y, z); o.rotation.y = ry || 0; p.add(o); return o; };
      const al = (S.al = KC.alleySet(T)), me = (S.me = KC.meterSet(T)), st = (S.st = KC.stageSet(T)); G.alley = al.g; G.meter = me.g; G.stage = st.g;
      const cr = KC.room(T, { door: false, wall: '#b9c0c0', floor: '#c4ab8c' }); G.call = cr.g; const hm = KC.room(T, {}); G.home = hm.g;
      /* call room */
      const dk = add(KC.desk(T), cr.g, 1.6, 0, -1.5, 0); S.clock = add(KC.bigClock(T, 1.25), cr.g, -2.6, 0.0, -4.3, 0.25); add(KC.plant(T, 0.9), cr.g, 4.1, 0, -4.4); dk.scale.y = 0.8; add(KC.laptop(T), cr.g, 1.9, 1.71 * 0.8, -1.5, 0.2);
      { const p = new T.Group(); KC.box(T, 2.3, 2.3, 0.3, '#8a6c52', 0.1, p, 0, 1.1, 0); add(p, cr.g, -2.6, 0, -4.75); S.clock.position.y = 2.05; }
      add(KC.rug(T, 2.4, '#d9c39a'), hm.g, 0.6, 0, 1.4); add(KC.plant(T, 1), hm.g, -4.3, 0, -4.3); add(KC.nightstand(T), hm.g, -1.4, 0, -4.6);
      Object.values(G).forEach((g) => { KD.calm(g, { k: g === al.g || g === st.g ? 0.35 : 1 }); scene.add(g); g.visible = false; });

      /* moving cast (world space) */
      const mk = (n, o) => { const c = nm(KD.person(T, o), n); c.visible = false; scene.add(c); return c; };
      S.C = { lead: mk('ต้น', { hairStyle: 'short', hair: '#2f2622', top: '#e0a53c', bottom: '#4b5468', sleeve: 'long', scale: 1.06 }), fr: mk('แพร', { hairStyle: 'long', hair: '#4a3026', lashes: true, top: '#7fb0a6', bottom: '#6a5a72', sleeve: 'long', scale: 1.0 }),
        a: mk('ก', { hairStyle: 'boy', hair: '#3b2a22', top: '#a9b8c4', bottom: '#5d5446', scale: 1.02 }), b: mk('ข', { hairStyle: 'bun', hair: '#33251e', lashes: true, top: '#c98f86', bottom: '#5f5a72', scale: 0.98, sleeve: 'long' }), c: mk('ค', { hairStyle: 'short', glasses: true, top: '#93a37c', bottom: '#4f4a55', scale: 1.03 }), d: mk('ง', { hairStyle: 'long', lashes: true, hair: '#2b211d', top: '#d8c3b0', bottom: '#6b6152', scale: 0.97 }),
        cop: mk('เจ้าหน้าที่', { hairStyle: 'short', top: '#7488a0', bottom: '#3f4a5e', sleeve: 'long' }), dad: KD.cast(T, 'dad'), mom: KD.cast(T, 'mom'), phum: KD.cast(T, 'phum') };
      ['dad', 'mom', 'phum'].forEach((n) => { S.C[n].visible = false; scene.add(S.C[n]); });
      /* crowd: 8 baked looks x worried / calm */
      const looks = [{ hairStyle: 'short', top: '#8d9aa6', bottom: '#4d4a52' }, { hairStyle: 'long', lashes: true, top: '#b88a80', bottom: '#5b5468' }, { hairStyle: 'boy', hair: '#4a3328', top: '#a7a583', bottom: '#4f5a66' }, { hairStyle: 'bun', lashes: true, top: '#d2c2a6', bottom: '#6b5a50' }, { hairStyle: 'short', glasses: true, hair: '#241d1a', top: '#6f8784', bottom: '#4a4550' }, { hairStyle: 'long', hair: '#5a3a2a', lashes: true, top: '#9a88a6', bottom: '#565066' }, { hairStyle: 'boy', hair: '#2a2320', top: '#b5744f', bottom: '#515a4c' }, { hairStyle: 'bun', hair: '#2f2622', lashes: true, top: '#87a0b0', bottom: '#5c4f48' }];
      const bk = (ex, arms) => looks.map((l, i) => { const c = KD.person(T, Object.assign({ sleeve: i % 2 ? 'long' : 'short', scale: 0.96 + 0.025 * (i % 4), skin: ['#e2b184', '#e8bf98', '#d8a577'][i % 3] }, l)); KD.pose(c, { seat: 'stand', arms: arms || (i % 3 === 1 ? 'guard' : 'tight'), L: null }); c.userData.setExpr(ex[i % ex.length]); return KD.bake(c, 0.05); });
      const W = bk(['worried', 'worried', 'surprised', 'worried']), N = bk(['neutral', 'smile', 'smile', 'neutral'], 'tight');
      const grid = (x0, x1, z0, z1, dx, dz, skip) => { const L = []; let r = 0; for (let z = z1; z >= z0; z -= dz, r++) for (let x = x0 + (r % 2) * dx * 0.5; x <= x1 + 0.01; x += dx) { const j = Math.sin(x * 12.9 + z * 78.2) * 0.5, q = { x: x + j * 0.06, z: z + j * 0.08, ry: j * 0.35 }; if (!skip || !skip(q)) L.push(q); } return L; };
      S.cA = KD.crowd(al.g, W, grid(-2.45, 2.45, -4.3, 4.7, 1.12, 0.84)); S.cAs = KD.crowd(al.g, N, [[-2.4, 3.2, 1.2], [-2.3, 1.9, 1.9], [2.3, -3.1, -0.9], [1.5, -3.7, 0.2], [-2.3, -2.6, 0.9], [-1.3, -3.4, -0.2], [2.4, 0.2, -1.2], [2.3, 1.4, -2.0]].map(([x, z, ry]) => ({ x, z, ry })));
      S.cS = KD.crowd(st.g, W, grid(-4.3, 3.3, -2.6, 4.3, 1.14, 0.98)); S.cN = KD.crowd(st.g, N, grid(-4.2, 1.6, -2.4, 3.6, 1.5, 1.35).map((q) => Object.assign(q, { ry: q.ry + (q.x > 0 ? -0.3 : 0.2) }))); 
      S.cL = KD.crowd(st.g, N, grid(-4.0, 1.2, -2.7, 0.8, 1.25, 1.15).map((q) => Object.assign(q, { ry: PI + q.ry })));

      /* props */
      S.ph = KD.prop(KC.phone(T, '#5f6f86'), 'มือถือ'); S.ph.scale.setScalar(0.62); scene.add(S.ph); S.ph2 = KD.prop(KC.phone(T, '#4a4a55'), 'มือถือ 2'); S.ph2.scale.setScalar(0.5); KD.hold(S.C.cop, 'R', S.ph2, [0.03, 0.12, 0.05]); S.ph2.rotation.set(0, 0, 0);
      const zm = (c, w, d) => { const m = KC.mesh(T, new T.PlaneGeometry(w, d), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.4, depthWrite: false }), 0, 0.03, 0, scene); m.rotation.x = -PI / 2; m.visible = false; m.userData.fx = m.userData.noCast = true; return m; };
      S.red = zm('#c4452e', 2.4, 8.2); S.arrow = zm('#4f9a63', 0.34, 1); { const h = KC.mesh(T, new T.CircleGeometry(0.42, 3), S.arrow.material, 0, 0, 0, scene); h.userData.fx = h.userData.noCast = true; h.rotation.x = -PI / 2; h.visible = false; S.head = h; }
      const lab = (s, o) => { const l = KD.label(T, s, Object.assign({ px: 54, h: 0.58, tail: true, color: BR }, o || {})); l.visible = false; scene.add(l); return l; };
      S.lb = { go: lab('ไปกันเถอะ!'), n: lab('159 คน', { px: 84, h: 0.95, tail: false, color: BR }), step: lab('× ถูกเหยียบ', { px: 64, h: 0.74, tail: false, color: '#8b7a6a' }), air: lab('ขาดอากาศหายใจ', { px: 64, h: 0.78, tail: false, color: RD }), lung: lab('ปอด', { px: 60, h: 0.66, tail: false, color: RD }), m1: lab('1 เมตร', { px: 46, h: 0.44, tail: false }), ok: lab('แตะหน้าได้', { color: GR }), no: lab('ยกมือไม่ขึ้น', { color: RD }), out: lab('ออกก่อนนะ', { color: GR }), gap: lab('เว้นที่ให้ปอด', { tail: false, color: GR }), hah: lab('ฟู่...', { color: BL }), flow: lab('1 ไหลตาม', { tail: false, color: BL }), diag: lab('2 เฉียงออกขอบ', { tail: false, color: GR }), wall: lab('จุดอัดแรงสุด', { tail: false, color: RD }), nob: lab('อย่าก้ม!', { px: 64, h: 0.72, color: RD }), up: lab('รีบลุก', { color: GR }), left: lab('ตะแคงซ้าย ขดตัว', { tail: false, color: BL }), hand: lab('จับไว้!', { color: GR }), call: lab('ซอยนี้ คนอาจถูกเบียดตาย', { px: 50, h: 0.56, color: RD }), c11: lab('แจ้งเตือน 11 สาย', { px: 62, h: 0.7, tail: false, color: RD }), t0: lab('18:34 น.', { px: 60, h: 0.62, tail: false }), t1: lab('22:15 น.', { px: 60, h: 0.62, tail: false, color: RD }), exit: lab('ทางออกอยู่ตรงนั้น', { color: GR }), home: lab('กลับมาแล้ว!', { color: GR }) };
      S.foc = new T.Object3D(); scene.add(S.foc); S.brd = '';
      S.draw = (k) => { if (S.brd === k) return; S.brd = k; st.board((x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a3146'); gr.addColorStop(1, '#7a5348'); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = '#ffe0a0'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 ' + (k === 'LIVE' ? 210 : 170) + 'px Kanit,sans-serif'; x.fillText(k === 'LIVE' ? 'LIVE' : '2027', w / 2, h * (k === 'LIVE' ? 0.5 : 0.6)); if (k !== 'LIVE') { x.font = '600 78px Kanit,sans-serif'; x.fillText('COUNTDOWN', w / 2, h * 0.24); } }); }; S.draw('LIVE');
      KC.shadows(scene, [].concat(al.noCast, me.noCast, st.noCast, cr.noCast || [], hm.noCast || [])); [S.cA, S.cAs, S.cS, S.cN, S.cL].flat().forEach((o) => o.traverse((m) => { if (m.isMesh && m.material.transparent) m.castShadow = false; }));
      return S;
    },
    update(t, S, { camera }) {
      const id = beatOf(t), pl = plOf(id), C = S.C, d = t - A(id), L = E(id) - A(id), f = d / L, on = (a, b) => ez(cl((d - a) / (b || 0.6)));
      Object.entries(S.G).forEach(([k, g]) => (g.visible = k === pl)); VE.camAt(CAM, t, camera, 0.06);
      S.L.mood(0); const dim = pl === 'alley' ? 0.84 : pl === 'call' ? 0.86 : pl === 'stage' ? 0.94 : 1; S.L.key.intensity *= dim; S.L.hemi.intensity *= dim * (pl === 'alley' ? 1.0 : 1);
      Object.values(C).forEach((c) => { c.visible = false; c.rotation.set(0, 0, 0); c.userData.fly = false; }); Object.values(S.lb).forEach((l) => (l.visible = false)); S.red.visible = S.arrow.visible = S.head.visible = S.ph.visible = false;
      const put = (n, x, z, ry, ex, P, y) => { const c = C[n]; c.visible = true; c.position.set(x, y || 0, z); c.rotation.set(0, ry || 0, 0); KD.rest(c, Object.assign({ seat: 'stand', arms: 'hang', poleL: null, poleR: null }, P || {})); c.userData.setExpr(ex || 'neutral'); return c; };
      const say = (k, x, y, z, a, b) => { const e = b == null ? L - 0.3 : b; if (d < a || d > e) return; const l = S.lb[k], s = U.easeBack(cl((d - a) / 0.35)) * (1 - cl((d - e + 0.25) / 0.25)); if (s < 0.02) return; l.visible = true; l.scale.set(l.userData.base[0] * s, l.userData.base[1] * s, 1); l.position.set(x, y, z); };
      const foc = (x, y, z) => S.foc.position.set(x, y, z), show = (L_, v) => L_.forEach((o) => (o.visible = v)), sway = (k, sp) => (i, q) => [k * 0.6 * Math.sin(t * (sp || 1.5) + q.z * 0.35), k * Math.sin(t * (sp || 1.5) * 0.8 + q.x * 0.3 + 1)];
      const walk = (n, p, u, ex) => { const c = put(n, 0, 0, 0, ex); KD.walk(c, p, u); if (u <= 0 || u >= 1) c.rotation.y = p.at(cl(u, 0.02, 0.98)).ry; return c; };
      const PT = (S.PT = S.PT || {}), path = (k, a, b, bl) => PT[k] || (PT[k] = KD.path(a, b, bl || [], 0.55));

      /* ===== ALLEY ===== */
      if (pl === 'alley') { S.al.tick(t); const dense = id === 'cover' || id === 'h2', emp = id === 'h3' || id === 't3'; S.al.flowers.visible = emp; show(S.cA, dense); show(S.cAs, id === 'h1');
        if (id === 'h1') { const u = cl((d - 0.2) / (L - 0.4)); walk('lead', path('h1a', [0.75, 5.0], [0.75, -1.9]), 0.02 + 0.9 * u, 'smile').rotation.y += 0; walk('fr', path('h1b', [-0.65, 5.0], [-0.65, -1.9]), 0.02 + 0.9 * u, 'smile'); const z = C.lead.position.z; foc(0, 2, z); say('go', 0.75, 4.35, z, 0.8, 3.0); }
        if (dense) { const cv = id === 'cover', x = 0.05 + 0.07 * Math.sin(t * 1.5), z = 4.25 + 0.08 * Math.sin(t * 1.2 + 1); const squeeze = cv ? 1 : ez(cl(d / (L * 0.75))); S.cA.forEach((o) => (o.visible = o.userData.p.z < 4.3)); const w = sway(cv ? 0.08 : 0.1); KD.crowdAt(S.cA, (i, q) => { const a = w(i, q); return [a[0], a[1] - (1 - squeeze) * 0.12 * (q.z + 4.3)]; }, [{ x, z, r: 1.04 }], 0.84);
          put('lead', x, z, 0.12, 'worried', GUARD); foc(x, 2.6, z); }
        if (id === 'h3') { foc(-0.6, 0.8, -1.2); }
        if (id === 't3') { put('lead', 1.15, 1.5, -1.95, 'calm', { arms: 'anjali' }); put('fr', 2.2, 0.35, -1.75, 'calm', { arms: 'anjali' }); foc(1.2, 2, 1.2); } }

      /* ===== CALL ROOM ===== */
      if (pl === 'call') { const c = put('cop', -0.5, 0.2, 0.3, id === 't2' ? 'worried' : 'neutral'); KD.armP(c, -1, { p: [-0.52, 1.2, 0.1], d: [0.12, 1, 0.02], n: [0.9, 0, 0.3] }, 1); if (id === 't1') { const k = on(1.2) ; KD.armP(c, 1, { p: [0.3, 0.62, 0.42], d: [-0.3, 0.9, 0.2], n: [-0.4, 0, -0.9] }, k); } foc(-0.4, 2.4, 0.2);
        const hr = id === 'h4' ? 18.57 : id === 't1' ? 18.57 : lerp(18.57, 22.25, ez(cl((d - 0.3) / 2.4))); S.clock.userData.set(hr);
        if (id === 'h4') { say('t0', -2.6, 5.7, -4.0, 0.7); } if (id === 't1') { say('t0', -2.6, 5.7, -4.0, 0.4); say('call', 1.75, 4.5, 0.2, L * 0.5); } if (id === 't2') { d < 2.4 ? say('t0', -2.6, 5.7, -4.0, 0, 2.4) : say('t1', -2.6, 5.7, -4.0, 2.4); say('c11', 1.9, 4.5, 0.2, L * 0.45); } }

      /* ===== METER ===== */
      if (pl === 'meter') { const me = S.me, D = id[0] === 'd' && id !== 'd4', bal = id === 'h6'; me.tile.visible = D; me.balloon.g.visible = bal; me.mat.visible = id === 's7';
        if (id === 'h5') { const c = put('lead', 0, 0.3, 0.2, 'worried'); KD.armP(c, -1, { p: [-0.05, 0.62, 0.36], d: [0.8, 0.5, 0.1], n: [0, 0, -1] }, on(L * 0.5)); foc(0, 2.4, 0.3); say('step', 0, 4.75, 0.3, 0.6, L * 0.62); say('air', 0, 4.85, 0.3, L * 0.62 + 0.1); }
        if (bal) { const k = ez(cl((d - L * 0.2) / 1.6)); me.balloon.g.position.set(0, 0, -0.6); me.balloon.set(k, Math.sin(t * 2.0)); foc(0, 1.8, 0); say('lung', 0, 3.9, -0.4, 0.4); }
        if (D) { const n = id === 'd1' ? 3 : id === 'd2' ? 5 : 6, SP = { 3: [[-0.62, -0.5], [0.62, -0.42], [0.02, 0.62]], 5: [[-0.56, -0.66], [0.56, -0.66], [0, 0.02], [-0.56, 0.7], [0.56, 0.7]], 6: [[-0.56, -0.86], [0.56, -0.86], [-0.56, 0], [0.56, 0], [-0.56, 0.86], [0.56, 0.86]] }[n], who = ['a', 'b', 'lead', 'c', 'd', 'fr'], pr = id === 'd3' ? 0.12 : 0, W = n === 3 ? ['a', 'b', 'lead'] : n === 5 ? ['a', 'b', 'c', 'd', 'lead'] : ['a', 'b', 'c', 'd', 'fr', 'lead'];
          const s = Math.sin(t * 1.9) * pr; SP.forEach(([x, z], i) => { const nm = W[i], in0 = (id === 'd2' && i > 2) || (id === 'd3' && i === 4) ? 0 : 1; const c = put(nm, x + s, z + 0.5 * pr * Math.sin(t * 1.4), (n === 3 ? [0.6, -0.5, 0.1] : [0.06, -0.06, 0.05, -0.05, 0.08, -0.05])[i], n === 3 ? 'neutral' : n === 5 ? 'neutral' : 'worried', { arms: n === 3 ? 'hang' : 'tight', poleL: n === 3 ? null : [0.12, -0.4, -0.9], poleR: n === 3 ? null : [-0.12, -0.4, -0.9] }); }); foc(0, 2.4, 0.5); if (id === 'd1') say('m1', 0, 0.42, 1.6, 0.6); }
        if (id === 'd4') { const a = put('fr', -2.7, 0.7, 0.35, 'smile'); KD.armP(a, 1, { p: [0.27, 1.1, 0.5], d: [-0.28, 0.93, -0.1], n: [-0.2, 0, -1] }, on(0.8, 0.8) * (0.96 + 0.04 * Math.sin(t * 3))); const q = Math.sin(t * 2.6) * 0.03, P = { arms: 'tight', poleL: [0.12, -0.4, -0.9], poleR: [-0.12, -0.4, -0.9] }; put('a', 0.75, 0.55, 0, 'worried', P); put('c', 2.95, 0.55, 0, 'worried', P); put('b', 1.3, -0.25, 0, 'worried', P); put('d', 2.4, -0.25, 0, 'worried', P); const c = put('lead', 1.85, 0.62, 0, 'worried', P); KD.armP(c, 1, { p: [0.36, 0.14 + q, 0.3], d: [-0.2, 0.2, 0.95], n: [-0.9, 0.2, 0] }, on(L * 0.35, 0.8)); foc(1.6, 2.3, 0.6); say('ok', -2.7, 4.25, 0.7, 1.4); say('no', 1.85, 4.45, 0.9, L * 0.45); }
        if (id === 's7') { const u = C.fr; put('fr', -2.9, 0.2, 0.45, 'worried', { seat: 'kneel', arms: 'knees' }); const c = C.lead; put('lead', 0, 0, 0, 'calm'); KD.lieLeft(c, -1.35, 0.21, 0.2, 0); foc(0, 1, 0.6); if (true) { C.fr.position.set(-3.6, 0, -1.6); const up = d > L * 0.22; KD.rest(C.fr, up ? { seat: 'stand', arms: 'hang' } : { seat: 'kneel', arms: 'knees' }); if (up) KD.armP(C.fr, 1, { p: [0.36, 0.62, 0.42], d: [0.4, 0.2, 0.9], n: [0, 1, 0] }, 1); } say('up', -3.6, d > L * 0.22 ? 4.2 : 3.0, -1.4, 0.4, L * 0.42); say('left', 0.2, 1.95, 0.5, L * 0.42); }
        if (id === 'rec') { put('lead', 0, 0.4, 0.1, 'smile', GUARD); foc(0, 2.4, 0.4); } }

      /* ===== STAGE ===== */
      if (pl === 'stage') { S.st.tick(t); S.draw(id === 't4' ? '2027' : 'LIVE'); const tight = /^s[2345]$/.test(id); show(S.cS, tight); show(S.cN, id === 's6' || id === 's8'); show(S.cL, id === 's1' || id === 't4'); if (id === 's4' || id === 's5') S.cS.forEach((o) => (o.visible = o.userData.p.z < 3.7)); if (id === 's6' || id === 's8') S.cN.forEach((o) => (o.visible = o.userData.p.z < 2.6));
        if (id === 's1') { const u = ez(cl((d - 0.8) / (L - 1.6))), a = walk('lead', path('s1a', [2.0, 1.7], [4.6, 2.75]), u, 'neutral'), b = walk('fr', path('s1b', [0.6, 1.95], [3.2, 2.75]), u, 'neutral'); KD.crowdAt(S.cL, sway(0.03)); foc(a.position.x, 2.4, a.position.z); say('out', a.position.x, 4.4, a.position.z, 0.7, L * 0.6); }
        if (id === 's2' || id === 's3') { const s = sway(0.07), x = 0.07 * 0.6 * Math.sin(t * 1.5 + 0.7), z = 2.6 + 0.07 * Math.sin(t * 1.2 + 1); KD.crowdAt(S.cS, (i, q) => { const w = s(i, q); return q.z > 2.3 && Math.abs(q.x) < 1.9 ? [w[0] + Math.sign(q.x || 0.1) * 1.3, w[1]] : w; }, [{ x, z, r: 1.12 }], 0.88); const k = id === 's3' ? 1 : on(1.6, 0.9); put('lead', x, z, 0.1, id === 's3' ? 'calm' : 'worried', { arms: 'tight', arms2: 'guard', mix: k, step: k > 0.5 ? PI / 2 : null }); if (id === 's3') { C.lead.userData.P.nod = 0; KD.pose(C.lead, { nod: -0.2 * on(L * 0.45) }); } foc(x, 2.5, z); if (id === 's2') say('gap', x + 0.05, 4.3, z + 0.3, 2.8); else say('hah', x + 0.9, 4.2, z + 0.5, 1.0, L * 0.6); }
        if (id === 's4') { const a = ez(cl(d / (L * 0.45))), b = ez(cl((d - L * 0.52) / (L * 0.4))), z0 = lerp(2.9, 4.1, a), x = lerp(-0.4, 4.35, b), z = lerp(z0, 4.05, b); KD.crowdAt(S.cS, (i, q) => [0.02 * Math.sin(t + q.z), lerp(-0.95, 0.2, a) + 0.05 * Math.sin(t * 1.5 + q.x) * (1 - b)], [{ x, z, r: 1.1 }], 0.88); const mv = b > 0.01 && b < 0.99; put('lead', x, z, 0.1 + (mv ? 0.75 * Math.sin(b * PI) : 0), 'neutral', { arms: 'guard', step: d * 2.6 }); if (a >= 1 && !mv) KD.pose(C.lead, { step: PI / 2 }); foc(x, 2.4, z);
          say('flow', x, 4.6, z, 0.5, L * 0.48); say('diag', x - 1.2 * b + 0.2, 4.55, z, L * 0.54); if (b > 0) { S.arrow.visible = false; } }
        if (id === 's5') { const s = sway(0.05), x = 1.0, z = 3.9; KD.crowdAt(S.cS, (i, q) => { const w = s(i, q); return [w[0] - (q.x < 0 ? 0.12 : 0), w[1]]; }, [{ x, z, r: 1.15 }], 0.8); put('lead', x, z, -0.1, 'worried', GUARD); S.red.visible = true; S.red.position.set(-5.0, 0.05, 1.2); S.red.material.opacity = 0.42 + 0.14 * Math.sin(t * 3); foc(x, 2.4, z); say('wall', -3.9, 4.4, 2.4, 0.9); }
        if (id === 's6') { KD.crowdAt(S.cN, sway(0.03), [{ x: 0, z: 2.7, r: 1.35 }, { x: 0.2, z: 4.3, r: 1.2 }], 1.0); const c = put('lead', 0, 2.7, 0.1, 'worried', { arms: 'guard', nod: 0.34, step: PI / 2 }); foc(0.1, 1.6, 3.1); S.ph.visible = true; const u = cl((d - 0.3) / 0.5); S.ph.userData.fly = u < 1; S.ph.position.set(0.3, lerp(2.0, 0.026, u * u), 4.35); S.ph.rotation.set(-PI / 2, 0, 0.5); say('nob', 0, 4.3, 2.9, 1.2); }
        if (id === 's8') { KD.crowdAt(S.cN, sway(0.03), [{ x: -0.7, z: 2.9, r: 1.4 }, { x: 0.95, z: 2.9, r: 1.4 }, { x: 0.1, z: 3.4, r: 1.3 }], 1.0); const up = d > L * 0.5, a = put('lead', -0.85, 2.9, 0.95, 'neutral'), k = on(0.7, 0.7), b = put('fr', 0.75, 3.1, -0.75, up ? 'neutral' : 'worried', up ? {} : { seat: 'kneel', arms: 'knees' }); const pull = 0.12 * Math.sin(cl((d - 1.4) / (L * 0.5 - 1.4)) * PI / 2), h = new T.Vector3(0.02, up ? 1.95 : lerp(1.3, 1.7, pull * 8), 3.18); KD.reach(a, 1, h.clone().add(new T.Vector3(-0.08, 0.02, 0)), { d: [0, 0.1, 1], n: [-1, 0, 0] }, k); KD.reach(b, -1, h.clone().add(new T.Vector3(0.1, -0.02, 0.02)), { d: [0, 0.1, 1], n: [1, 0, 0] }, k); foc(0, 2, 3); say('hand', -0.85, 4.35, 2.9, 0.8, L * 0.6); }
        if (id === 't4') { KD.crowdAt(S.cL, sway(0.03)); const a = put('lead', 2.6, 2.5, 0.35, 'smile'); KD.armP(a, 1, { p: [0.95, 0.92, 0.22], d: [0.95, 0.25, 0.1], n: [0, -0.2, 1] }, on(1.0, 0.7)); put('fr', 1.0, 2.7, 0.65, 'smile'); foc(2.4, 2.4, 2.5); say('exit', 2.4, 4.4, 2.6, L * 0.35); } }

      /* ===== HOME ===== */
      if (pl === 'home') { put('mom', -2.4, 0.2, 0.75, 'smile'); put('dad', -1.0, -1.2, 0.5, 'smile'); put('phum', -0.7, 1.5, 0.75, 'smile'); const p = path('q', [2.9, -3.9], [1.75, 0.9]), p2 = path('q2', [3.95, -3.7], [3.5, 0.3]); const u = ez(cl((d - 0.2) / 2.2)); const a = walk('lead', p, 0.25 + 0.75 * u, 'smile'), b = walk('fr', p2, 0.25 + 0.75 * u, 'smile'); const e = on(2.3, 0.6); if (u >= 1) { a.rotation.y = lerp(p.at(0.98).ry, -0.55, e); b.rotation.y = lerp(p2.at(0.98).ry, -0.5, e); KD.armP(a, 1, { p: [0.72 + 0.06 * Math.sin(t * 6), 1.15, 0.25], d: [0.25 * Math.sin(t * 6), 1, 0.05], n: [0, 0, 1] }, e * (1 - cl((d - 5) / 0.6))); } foc(0.6, 2.2, 0.8); say('home', a.position.x, 4.3, a.position.z, 1.6, 4.2); }
      Object.values(C).forEach((c) => { if (c.visible) c.userData.tick(t); }); if (id === 'end' || true) { }
    },
    hud(g, t, { W }) {
      const id = beatOf(t), d = t - A(id), L = E(id) - A(id); if (id === 'cover' || id === 'end') return; KD.line(g, W, t / A('q1'));
      const pill = (x, y, s, o) => { o = Object.assign({ px: 30, bg: 'rgba(244,232,208,.92)', fg: BR, w: 600 }, o || {}); g.font = o.w + ' ' + o.px + 'px Kanit,sans-serif'; const w = g.measureText(s).width + o.px * 1.3, h = o.px * 1.7; g.fillStyle = o.bg; g.beginPath(); g.roundRect(x, y - h / 2, w, h, h / 2); g.fill(); g.fillStyle = o.fg; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(s, x + o.px * 0.65, y + 2); return w; };
      g.save(); if (SRC[id]) pill(70, 1455, SRC[id], { px: 27 }); if (TIP[id]) pill(70, 1450, 'ข้อ ' + TIP[id] + ' / 6', { px: 34, bg: '#8a5426', fg: '#ffe9bf', w: 800 });
      /* density gauge */
      if (/^d[123]$/.test(id)) { const n = { d1: 3, d2: 5, d3: 6 }[id], x0 = 150, w = 720, y = 1375, seg = [['ปลอดภัย', '#6f9156'], ['เริ่มออก', '#d99a3a'], ['อันตราย', '#b5442e']], k = { d1: 0, d2: 1, d3: 2 }[id], pk = id === 'd1' ? 0 : k - 1, u = lerp(pk, k, ez(cl(d / 0.8))); seg.forEach(([s, c], i) => { g.globalAlpha = i === k ? 1 : 0.5; g.fillStyle = c; g.beginPath(); g.roundRect(x0 + i * w / 3 + 4, y - 27, w / 3 - 8, 54, 12); g.fill(); g.globalAlpha = 1; g.fillStyle = '#fff6e4'; g.font = '600 32px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x0 + (i + 0.5) * w / 3, y + 2); }); const px = x0 + (u + 0.5) * w / 3; g.fillStyle = '#fff6e4'; g.beginPath(); g.moveTo(px, y - 32); g.lineTo(px - 16, y - 56); g.lineTo(px + 16, y - 56); g.fill(); }
      /* recap card */
      if (id === 'rec') { const LS = ['ออกให้ไว', 'ตั้งการ์ด', 'เก็บลมหายใจ', 'ไหลตาม แล้วเฉียงออก', 'ห่างกำแพง', 'ไม่ก้มเก็บของ'], x = 190, y0 = 420; LS.forEach((s, i) => { const a = cl((d - 0.9 - i * (L - 3) / 6) / 0.3); if (a <= 0) return; g.globalAlpha = a; const y = y0 + i * 82; g.fillStyle = 'rgba(248,238,216,.95)'; g.beginPath(); g.roundRect(x, y - 35, 700, 70, 16); g.fill(); g.fillStyle = '#8a5426'; g.beginPath(); g.arc(x + 42, y, 24, 0, 7); g.fill(); g.fillStyle = '#ffe9bf'; g.font = '800 32px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), x + 42, y + 2); g.fillStyle = BR; g.font = '600 42px Kanit,sans-serif'; g.textAlign = 'left'; g.fillText(s, x + 88, y + 2); }); g.globalAlpha = 1; }
      g.restore();
    },
    caps: (() => { const cap = (id, lines, o) => Object.assign({ t0: A(id) + 0.2, t1: E(id) - 0.12, y: 285, lines }, o || {}), two = (id, s1, a, s2, b, o) => cap(id, [[s1, [a, CO, 600]], [s2, [b, CB, 400]]], o);
      return [{ t0: 0, t1: E('cover') - 0.4, y: 330, instant: true, lines: [[128, ['ติดกลางฝูงชน', CO, 800]], [128, ['รอดยังไง?', CB, 800]]] },
        two('h1', 76, 'คืนฮาโลวีน ปี 2022', 54, 'คนนับแสน ออกมาเที่ยวอิแทวอน กรุงโซล'),
        two('h2', 72, 'ไหลเข้าซอยเล็กซอยเดียว', 56, 'ช่วงแคบสุด กว้างแค่ 3.2 เมตร'),
        two('h3', 92, '159 คน', 62, 'ไม่ได้กลับบ้าน'),
        two('h4', 74, 'ทั้งที่มีคนโทรไปเตือน', 58, 'ก่อนหน้านั้น เกือบ 4 ชั่วโมง'),
        two('h5', 72, 'เราเรียกว่า "เหยียบกันตาย"', 54, 'แต่ส่วนใหญ่ ไม่ได้ตายเพราะถูกเหยียบ'),
        two('h6', 74, 'อกถูกบีบ ปอดขยายไม่ได้', 54, 'เหมือนลูกโป่ง ที่ถูกหนีบสองข้าง'),
        two('d1', 72, '1 ตารางเมตร ยืน 3 คน', 56, 'ยังไม่โดนตัวกัน ยังปลอดภัย'),
        two('d2', 78, '4-5 คน เริ่มชนไหล่', 58, 'นี่คือสัญญาณ ให้เดินออก'),
        two('d3', 78, '6 คนขึ้นไป อันตราย', 54, 'ใครขยับ แรงส่งต่อเป็นคลื่นทั้งฝูงชน'),
        two('d4', 72, 'เช็กง่าย ๆ: ยกมือแตะหน้า', 56, 'แทบยกไม่ได้ = อันตรายมากแล้ว'),
        two('s1', 76, 'ออก ตั้งแต่ยังขยับได้', 56, 'อึดอัดเมื่อไหร่ ไปเลย ไม่ต้องรอดู'),
        two('s2', 74, 'ตั้งการ์ดเหมือนนักมวย', 54, 'แขนหน้าอก เว้นที่ให้ปอด เท้าเหลื่อมกัน'),
        two('s3', 78, 'อย่าตะโกน เก็บลมไว้', 58, 'เงยหน้าขึ้น หาอากาศ'),
        two('s4', 76, 'อย่าดันสวน ไหลไปก่อน', 56, 'พอแรงหยุด ค่อยเฉียงออกทางขอบ'),
        two('s5', 74, 'ห่างกำแพง รั้ว และเสา', 56, 'ตรงนั้น คนถูกอัดแรงที่สุด'),
        two('s6', 78, 'ของตก ห้ามก้มเก็บ', 56, 'แม้แต่มือถือ ก้มแล้วอาจไม่ได้ลุก'),
        two('s7', 78, 'ถ้าล้ม รีบลุกทันที', 54, 'ลุกไม่ไหว: ตะแคงซ้าย ขดตัว แขนกันอก'),
        two('s8', 74, 'เห็นคนล้ม ช่วยดึงขึ้นมา', 56, 'ล้มหนึ่งคน คนรอบ ๆ อาจล้มตาม'),
        two('t1', 74, 'คืนนั้น สายแรกโทรมา 18:34', 54, 'บอกตำรวจว่า คนอาจถูกเบียดตายได้'),
        two('t2', 72, 'เกือบ 4 ชั่วโมงต่อมา', 56, 'ก็เกิดขึ้นจริง ทั้งที่เตือนซ้ำหลายสาย'),
        two('t3', 70, 'แน่นถึงขั้นนั้น แทบช่วยตัวเองไม่ได้', 58, 'ทางรอดที่ดีที่สุด คือออกมาก่อน'),
        two('t4', 74, 'ไปเคาต์ดาวน์ปีใหม่นี้', 54, 'มองหาทางออกก่อน และนัดจุดเจอกัน'),
        cap('rec', [[80, ['จำไว้ 6 ข้อ', CO, 600]]], { y: 300 }),
        { t0: A('q1') + 0.2, t1: A('q1') + (E('q1') - A('q1')) * 0.42, y: 285, lines: [[76, ['เที่ยวให้สนุก', CO, 600]], [60, ['แล้วกลับถึงบ้าน ให้ครบทุกคน', CB, 400]]] },
        { t0: A('q1') + (E('q1') - A('q1')) * 0.44, t1: E('q1') - 0.12, y: 285, lines: [[72, ['เคยไปงานไหน ที่แน่นจนขยับไม่ได้?', CO, 600]], [54, ['คอมเมนต์เตือนกันหน่อย', CB, 400]]] }]; })(),
    trans: Object.entries(CUT).map(([id, type]) => ({ t: A(id) - 0.45, dur: 0.9, type, color: '#cdb492' })).concat([['s7', 0.22], ['s8', 0.5]].map(([id, k]) => ({ t: A(id) + (E(id) - A(id)) * k - 0.3, dur: 0.6, type: 'fade', color: '#cdb492' }))).sort((a, b) => a.t - b.t),
    audio: (() => { const a = [[0.15, 'chime'], [0.4, 'murmur']], p = (id, d, s, o) => a.push([A(id) + d, s].concat(o ? [o] : [])); Object.keys(CUT).forEach((id) => a.push([A(id) - 0.45, 'glide', { dur: 0.9 }]));
      p('h1', 0.8, 'soft'); p('h1', 1.5, 'murmur'); p('h2', 0.6, 'murmur'); p('h2', 3.2, 'murmur'); p('h3', 0.5, 'bell'); p('h4', 0.5, 'ring'); p('h5', 0.6, 'soft'); p('h5', 3.8, 'soft'); p('h6', 1.4, 'breath'); ['d1', 'd2', 'd3'].forEach((x) => p(x, 0.3, 'soft')); p('d3', 1.4, 'murmur'); p('d4', 1.4, 'soft');
      Object.keys(TIP).forEach((x) => p(x, 0.3, 'bell', { vol: 0.03 })); p('s3', 1.0, 'breath'); p('s4', 0.8, 'murmur'); p('s6', 0.8, 'soft'); p('s7', 0.4, 'soft'); p('s8', 1.0, 'soft'); p('t1', 0.4, 'ring'); p('t2', 0.6, 'ring'); p('t2', 2.6, 'bell'); p('t3', 0.6, 'bell'); p('t4', 0.8, 'shimmer'); for (let i = 0; i < 6; i++) p('rec', 0.9 + i * (E('rec') - A('rec') - 3) / 6, 'soft'); p('q1', 1.6, 'chime'); p('q1', (E('q1') - A('q1')) * 0.44, 'shimmer'); return a; })(),
    bed: [VE.voiceBed(VOICE)].concat([[0.2, 'NIGHT'], [A('h3'), 'SAD'], [A('h5'), 'NIGHT'], [A('s1'), 'WARM'], [A('t1'), 'SAD'], [A('t4'), 'HOPE']].map(([x, m], i, q) => CK.musicBed(x + (i ? 0.1 : 0), i + 1 < q.length ? q[i + 1][0] : E('q1'), CK.MUSIC[m]))),
  });
})();
