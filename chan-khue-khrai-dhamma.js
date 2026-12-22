/* RuNgee cute clay — "ฉันคือใคร?" (series พุทธวิธี), ~4:20.
   Dhamma-mode version with narration (Gemini TTS, voice Daro). Build: node build.js chan-khue-khrai-dhamma.js chan-khue-khrai.html --kit fact,clay,cute,dhamma --data vo=vo-chan-khue-khrai.json
   Sources (all Tipitaka): MN 2 สัพพาสวสูตร (the question "เราเป็นอะไร" sits among 12 unwise questions -> 6 views; wise = 4 noble truths); SN 22.59 อนัตตลักขณสูตร (form cannot be commanded);
   SN 12.61 อัสสุตวตาสูตร (body may last a hundred years, mind changes day and night like a monkey seizing branches); SN 22.95 เผณปิณฑูปมสูตร (foam, bubble, mirage, plantain trunk, magic);
   SN 5.10 วชิราสูตร (parts together -> the word "chariot"; aggregates -> the convention "a being"); MN 98 / Sn 3.9 วาเสฏฐสูตร (farmer, thief, king by action; kamma = linchpin of a moving chariot).
   Fiction (tagged): the classroom, Poom, Luang Ta, the grandfather, and the boy's written answer.
   Sets (all at the origin, one visible at a time): room, class, temple, deer, forest, river, andha, yard, porch. */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, P = KC.pal, O = '#b8621f', BR = '#5a3c22', CO = KD.pal.gold, CB = KD.pal.cream, GR = '#5f7d3c', GD = '#d9961a', RD = '#b5442e', BL = '#3f5f86', PU = '#7a4fa8';
  const cl = U.clamp, ez = U.easeIO, eo = U.easeOut, lerp = U.lerp, win = (t, a, b) => t >= a && t < b, ph = (t, a, b) => cl((t - a) / (b - a));

  /* ---------- beats (design seconds); a voice-over grows them later ---------- */
  const SPAN = [['cover', 2.8], ['h1', 5.2], ['h2', 5.0], ['h3', 5.4], ['h4', 5.0],
    ['w1', 5.4], ['w2', 5.2], ['w3', 5.8],
    ['k1', 5.8], ['k2', 5.6], ['k3', 5.8], ['k4', 6.4], ['k5', 5.0],
    ['m1', 5.2], ['m2', 5.8], ['m3', 6.0], ['m4', 5.8], ['m5', 5.2],
    ['r1', 5.6], ['r2', 5.6], ['r3', 5.4], ['r4', 6.0], ['r5', 6.2], ['r6', 6.0], ['r7', 5.8],
    ['v1', 5.6], ['v2', 5.6], ['v3', 6.6], ['v4', 5.2], ['v5', 6.2], ['v6', 5.2],
    ['a1', 5.8], ['a2', 5.8], ['a3', 5.0], ['a4', 5.2], ['a5', 7.0],
    ['p1', 5.6], ['p2', 5.6], ['p3', 6.0], ['p4', 5.6],
    ['t1', 6.2], ['t2', 6.4], ['t3', 5.2],
    ['e1', 7.0], ['e2', 9.0], ['q1', 7.0], ['end', 1.5]];
  const D0 = {}, D1 = {}; let acc = 0; SPAN.forEach(([id, d]) => { D0[id] = acc; acc += d; D1[id] = acc; }); const DDUR = acc;
  const A = (id) => D0[id], E = (id) => D1[id];
  const VO = window.DATA && DATA.vo;
  const B = VE.beats(SPAN.map((x) => x.slice()), VO);
  const RS = SPAN.map(([id]) => [D0[id], D1[id], B.at(id), B.end(id)]);
  const Rt = (d) => { for (const [a, b, r0, r1] of RS) if (d <= b) return r0 + (r1 - r0) * cl((d - a) / (b - a)); return B.DUR; };
  const Dt = (t) => { for (const [a, b, r0, r1] of RS) if (t <= r1) return a + (b - a) * cl((t - r0) / (r1 - r0)); return DDUR; };
  const VOICE = VE.voice(VO, B); window.__beats = SPAN.map(([id]) => [id, B.at(id), B.end(id)]);
  const beatOf = (t) => { for (const [id] of SPAN) if (t < D1[id]) return id; return 'end'; };

  /* ---------- places: [switch time (mid of transition), set, transition] ---------- */
  const SW = [[E('cover') - 0.4, 'class', 'iris'], [E('h4') - 0.5, 'temple', 'iris'], [E('w3') - 0.5, 'deer', 'fade'], [E('k5') - 0.5, 'forest', 'iris'], [E('m5') - 0.5, 'river', 'iris'],
    [E('r7') - 0.5, 'andha', 'iris'], [E('v6') - 0.5, 'yard', 'iris'], [E('a5') - 0.5, 'porch', 'fade'], [E('p4') - 0.5, 'temple', 'iris'], [E('t3') - 0.5, 'class', 'iris']];
  const place = (t) => { let p = 'room'; for (const [s, pl] of SW) if (t >= s) p = pl; return p; };
  const swAt = (i) => SW[i][0];
  const nightAt = (t) => ez(ph(t, A('m3') + 1.0, A('m3') + 1.8)) * (1 - ez(ph(t, A('m3') + 3.6, A('m3') + 4.4)));

  /* ---------- camera: keys per place, no key spans a cut ---------- */
  const C = (t, az, el, d, lk) => ({ t, pos: KC.cam(az, el, d, lk), look: lk, fov: 30 });
  const CAM = [];
  const seg = (i, keys) => { const t0 = i < 0 ? 0 : swAt(i) + 0.02, t1 = i + 1 >= SW.length ? DDUR : swAt(i + 1) - 0.02; const k = keys.map((x) => x.slice()); if (k[0][0] > t0 + 0.01) k.unshift([t0].concat(k[0].slice(1))); if (k[k.length - 1][0] < t1 - 0.01) k.push([t1].concat(k[k.length - 1].slice(1))); k.forEach(([t, az, el, d, lk]) => CAM.push(C(cl(t, t0, t1), az, el, d, lk))); };
  seg(-1, [[0, 0.42, 0.33, 23.5, [-0.4, 4.1, -0.6]], [E('cover'), 0.4, 0.33, 22.8, [-0.4, 4.1, -0.6]]]);
  seg(0, [[A('h1'), 0.48, 0.4, 31, [0.5, 2.7, -0.4]], [E('h1') - 0.3, 0.46, 0.38, 29.5, [0.5, 2.6, 0.0]], [A('h2') + 1.4, 0.44, 0.38, 28.5, [0.5, 2.5, 0.1]], [E('h2') - 0.2, 0.44, 0.38, 28.5, [0.5, 2.5, 0.1]],
    [A('h3') + 1.0, 0.46, 0.39, 29.5, [0.5, 2.7, -0.2]], [E('h3') - 0.2, 0.46, 0.39, 29, [0.5, 2.7, -0.1]], [A('h4') + 1.4, 0.44, 0.38, 28.5, [0.5, 2.7, 0.1]], [E('h4'), 0.44, 0.38, 28.5, [0.5, 2.7, 0.1]]]);
  seg(1, [[A('w1'), 0.44, 0.38, 32, [-0.4, 2.9, -0.6]], [E('w1') - 0.02, 0.38, 0.35, 29, [-0.9, 2.6, -0.6]], [E('w1') + 0.02, 0.3, 0.3, 24, [-1.6, 2.3, -1.0]], [E('w2') - 0.2, 0.34, 0.33, 24, [-1.6, 2.4, -1.0]], [E('w3') - 0.5, 0.4, 0.35, 27, [-1.2, 2.6, -0.8]]]);
  seg(2, [[A('k1'), 0.46, 0.4, 34, [0, 2.6, -0.4]], [E('k1') - 0.2, 0.44, 0.39, 32, [0, 2.5, -0.4]], [A('k2') + 1.8, 0.42, 0.38, 32, [-0.35, 2.3, 0.2]], [A('k3') + 0.8, 0.4, 0.37, 31.5, [-0.3, 2.2, 0.3]], [E('k4') - 0.2, 0.38, 0.37, 31, [-0.3, 2.2, 0.3]], [A('k5') + 1.2, 0.4, 0.37, 31.5, [-0.35, 2.6, 0.2]], [E('k5') - 0.5, 0.4, 0.37, 32, [-0.35, 2.6, 0.2]]]);
  seg(3, [[A('m1'), 0.36, 0.28, 31, [0.2, 3.4, 0.8]], [E('m1') - 0.2, 0.32, 0.26, 30, [0.1, 3.6, 0.8]], [A('m2') + 1.4, 0.26, 0.22, 29, [0.0, 4.0, 0.8]], [E('m3'), 0.2, 0.21, 28.5, [0.0, 4.0, 0.8]], [A('m4') + 1.4, 0.28, 0.24, 29.5, [0.1, 3.6, 0.8]], [E('m4'), 0.28, 0.24, 29, [0.1, 3.6, 0.8]], [E('m5') - 0.5, 0.32, 0.26, 30, [0.1, 3.5, 0.8]]]);
  seg(4, [[A('r1'), 0.46, 0.42, 33, [-0.4, 2.3, 0.0]], [E('r1') - 0.2, 0.44, 0.41, 31, [-0.4, 2.2, 0.2]], [A('r2') + 1.4, 0.38, 0.4, 30, [0.4, 2.1, 0.8]], [E('r3') - 0.2, 0.4, 0.4, 29.5, [0.4, 2.1, 0.8]],
    [A('r4') + 0.7, 0.42, 0.4, 32.5, [0.4, 2.3, -0.9]], [E('r4') - 0.2, 0.42, 0.4, 31.5, [0.4, 2.3, -0.9]], [A('r5') + 1.0, 0.36, 0.37, 30, [-0.3, 2.5, -0.8]], [E('r5') - 0.2, 0.36, 0.37, 29, [-0.3, 2.5, -0.8]],
    [A('r6') + 1.0, 0.4, 0.37, 30.5, [0.2, 2.3, 0.0]], [E('r6') - 0.2, 0.4, 0.37, 30, [0.2, 2.3, 0.0]], [A('r7') + 0.8, 0.4, 0.37, 27, [-1.1, 2.7, 0.2]], [E('r7') - 0.5, 0.42, 0.38, 28, [-0.9, 2.7, 0.2]]]);
  seg(5, [[A('v1'), 0.46, 0.38, 32, [-1.0, 2.9, -0.6]], [E('v1') - 0.2, 0.42, 0.36, 27, [-1.8, 2.7, -0.4]], [A('v2') + 1.8, 0.44, 0.35, 26, [-1.0, 2.6, -0.4]], [E('v2') - 0.2, 0.44, 0.35, 25.5, [-0.9, 2.6, -0.4]], [A('v3') + 1.4, 0.42, 0.38, 32.5, [0.6, 2.9, 0.2]], [E('v3'), 0.4, 0.38, 32, [0.7, 2.8, 0.2]],
    [A('v4') + 1.6, 0.4, 0.37, 30.5, [0.7, 2.5, 0.4]], [E('v4') - 0.2, 0.4, 0.37, 30.5, [0.8, 2.5, 0.4]], [A('v5') + 1.4, 0.4, 0.37, 29.5, [0.6, 2.6, 0.4]], [E('v5') - 0.2, 0.4, 0.37, 29, [0.6, 2.6, 0.4]], [E('v6') - 0.5, 0.4, 0.37, 29, [0.6, 2.7, -0.2]]]);
  seg(6, [[A('a1'), 0.44, 0.39, 32, [0.0, 2.6, -0.2]], [E('a1') - 0.2, 0.42, 0.38, 29.5, [0.1, 2.5, 0.0]], [A('a2') + 1.2, 0.4, 0.38, 34, [0.95, 2.3, 0.2]], [E('a4') - 0.2, 0.4, 0.38, 33.5, [0.95, 2.3, 0.2]], [A('a5') + 2.2, 0.4, 0.38, 34.5, [1.15, 2.3, 0.3]], [A('a5') + 2.22, 0.24, 0.26, 13.2, [0.55, 1.8, 1.6]], [A('a5') + 4.8, 0.16, 0.25, 12.4, [0.55, 1.8, 1.6]], [A('a5') + 4.82, 0.4, 0.38, 34.5, [1.15, 2.3, 0.3]], [E('a5') - 0.6, 0.4, 0.38, 34, [0.95, 2.4, 0.2]]]);
  seg(7, [[A('p1'), 0.46, 0.39, 32, [0.2, 2.8, -0.6]], [E('p1') - 0.02, 0.42, 0.37, 29, [0.0, 2.5, 0.0]], [E('p1') + 0.02, 0.34, 0.3, 23.5, [0.0, 2.0, 0.6]], [E('p2'), 0.4, 0.34, 23.5, [0.0, 2.2, 0.6]], [E('p3') - 0.2, 0.38, 0.34, 23, [0.0, 2.1, 0.8]], [E('p4') - 0.5, 0.44, 0.37, 28, [0.0, 2.6, 0.0]]]);
  seg(8, [[A('t1'), 0.36, 0.35, 28, [-0.7, 2.6, -0.8]], [E('t1') - 0.2, 0.34, 0.34, 27, [-0.6, 2.6, -0.8]], [A('t2') + 1.2, 0.34, 0.34, 27, [-0.6, 2.6, -0.8]], [E('t3') - 0.5, 0.4, 0.36, 29, [-0.5, 2.7, -0.6]]]);
  seg(9, [[A('e1'), 0.46, 0.38, 30, [0.5, 3.0, 0.0]], [E('e1') - 0.2, 0.44, 0.37, 29, [0.5, 3.0, 0.1]], [A('e2') + 1.0, 0.48, 0.4, 31, [0.4, 2.9, -0.2]], [DDUR, 0.5, 0.41, 32, [0.4, 2.8, -0.2]]]);

  /* ---------- homework answers crossed out ---------- */
  const CROSS = [['h4', 'ชื่อ'], ['k5', 'ร่างกาย'], ['m5', 'ใจ'], ['r7', 'ขันธ์ 5']];
  const xAt = (id) => A(id) + 1.3;
  const crossN = (t) => CROSS.filter(([id]) => t >= xAt(id)).length;

  const TAG = (t) => { const b = beatOf(t);
    if (/^t[123]$/.test(b)) return ['พระไตรปิฎก', 'สัพพาสวสูตร (ม.มู.)'];
    if (/^h|^w|^p|^e1/.test(b)) return ['เรื่องแต่ง', 'ภาพจำลอง'];
    if (/^k/.test(b)) return ['พระไตรปิฎก', 'อนัตตลักขณสูตร · ภาพจำลอง'];
    if (/^m/.test(b)) return ['พระไตรปิฎก', 'อัสสุตวตาสูตร · ภาพจำลอง'];
    if (/^r/.test(b)) return ['พระไตรปิฎก', 'เผณปิณฑูปมสูตร · ภาพจำลอง'];
    if (/^v/.test(b)) return ['พระไตรปิฎก', 'วชิราสูตร · ภาพจำลอง'];
    if (/^a/.test(b)) return ['พระไตรปิฎก', 'วาเสฏฐสูตร · ภาพจำลอง'];
    return null; };

  /* desks: kids face the teacher on the right, three-quarter to the camera */
  const DIR = 0.95, DESK = { boy: [0.9, 1.5], pal: [-2.5, 0.0], girl: [-1.0, -2.2] }, kidAt = (k) => [DESK[k][0] - Math.sin(DIR) * 0.95, DESK[k][1] - Math.cos(DIR) * 0.95];
  const NAMES = ['boy', 'pal', 'girl', 'teacher', 'bst', 'mara', 'v1', 'v2', 'actor', 'mag'];

  /* ---------- figures ---------- */
  const EX = { happy: 'neutral', giggle: 'smile', worried: 'worried', sick: 'worried', sleepy: 'calm', angry: 'angry', cry: 'sad' };
  const KID = { child: true, scale: 0.8, hairStyle: 'boy', hair: '#5a3a26', top: '#b9cbd0', bottom: '#56607a' };
  const face = (c, ex, o) => { KD.rest(c, c.userData.base); c.userData.setExpr(c.userData.o.halo ? 'calm' : EX[ex] || ex); c.userData.tick(curT); if (o && o.wave) wave(c); };
  const wave = (c) => KD.armP(c, 1, { p: [0.84 + 0.07 * Math.sin(curT * 6), 1.22, 0.2], d: [0.25 * Math.sin(curT * 6), 1, 0.05], n: [0, 0, 1] }, 1);
  const teach = (c, k) => KD.pose(c, { arms2: 'teach', mix: k });
  const arm = (c, sd, rx, rz, k) => KD.armTo(c, sd, rx, rz, k); let curT = 0;
  const KH = 1.39; /* hats made for the old head (radius 0.72) on the unit head */

  KD.run({
    DUR: B.DUR, file: 'chan-khue-khrai', title: 'ฉันคือใคร', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'พุทธวิธี', color: '#2ee6c5', icon: 'globe', bg: ['#4a3322', '#8a6a44'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
        post: KD.post(KC.focusOn((S) => S.foc, 0)),
    setup({ scene, renderer }) {
      FK.softSfx(); KC.seed(61);
      const AU = VE.audio, R = VE.registerSfx;
      R('paper', (t) => AU.noise(t, 0.16, { type: 'bandpass', f: 2600, f2: 1500, q: 1.2, vol: 0.025 }));
      R('scratch', (t) => { AU.noise(t, 0.1, { type: 'bandpass', f: 3200, f2: 2200, q: 1.6, vol: 0.03 }); AU.noise(t + 0.13, 0.16, { type: 'bandpass', f: 2800, f2: 1700, q: 1.6, vol: 0.03 }); });
      R('sneeze', (t) => { AU.noise(t, 0.22, { type: 'bandpass', f: 1700, f2: 900, q: 0.9, vol: 0.04 }); AU.tone(t, 520, 0.12, { f2: 300, vol: 0.025, rel: 0.1 }); });
      R('wood', (t) => { AU.tone(t, 420, 0.07, { type: 'triangle', vol: 0.045, rel: 0.06 }); AU.tone(t + 0.01, 840, 0.04, { type: 'triangle', vol: 0.02, rel: 0.04 }); });
      R('leafy', (t) => AU.noise(t, 0.14, { type: 'bandpass', f: 3400, f2: 2400, q: 0.9, vol: 0.016 }));
      const L = KD.lights(scene, renderer); const S = { L };
      const add = (o, x, y, z, ry, par) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; (par || scene).add(o); return o; };
      const hid = (o) => { o.visible = false; scene.add(o); return o; };
      const lab = (txt, o) => hid(KD.label(T, txt, o));
      const SETS = S.SETS = {};
      /* ===== ROOM (cover) ===== */
      const room = KC.room(T, { door: false }); SETS.room = room;
      add(KC.rug(T, 2.6, '#ffe39a'), 0.6, 0, 1.2, 0, room.g); S.mirror = add(KC.reflect(T, 3.2, 4.7), -1.9, 0, -1.9, 0.3, room.g); { const m = S.mirror, d = KD.person(T, Object.assign({}, KID, { hairStyle: 'none', skin: '#b9aea6', top: '#b9aea6', bottom: '#aca198', expr: 'none', scale: 1.05 })); d.userData.kd = false; d.userData.fx = true; d.scale.z *= 0.14; d.position.set(0.05, 0.32, 0.1); m.remove(m.userData.doll); m.add(d); m.userData.doll = d; }
      add(KC.nightstand(T), 3.6, 0, -3.9, 0, room.g); add(KC.potSmall(T, '#9bd66f'), 3.6, 1.1, -3.9, 0, room.g); add(KC.plant(T, 1.0), -4.3, 0, -4.3, 0, room.g);
      /* ===== CLASS ===== */
      const cls = KC.classSet(T, { desks: false, teacher: false }); SETS.class = cls;
      cls.board.userData.draw((x, W, H) => { x.fillStyle = '#fff8ec'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#ffe08a'; x.font = '800 ' + Math.round(H * 0.3) + 'px Kanit,sans-serif'; x.fillText('ฉันคือ _____', W / 2, H * 0.55); });
      Object.values(DESK).forEach(([x, z], i) => { add(KC.schoolDesk(T, ['#e9c38f', '#f0cfa0', '#e9c38f'][i]), x, 0, z, DIR + PI, cls.g).scale.y = 0.74; });
      add(KC.plant(T, 0.9), 4.2, 0, -4.2, 0, cls.g); add(KC.globe(T), -4.3, 0, -4.0, 0, cls.g).scale.setScalar(1.8);
      /* ===== TEMPLE ===== */
      const tem = KC.monasterySet(T); SETS.temple = tem; tem.path.forEach((q) => (q.position.y = 0));
      const seat = (par, ch, x, y, z, ry, P0) => { KD.sit(par, ch, x, y, z, ry, P0); ch.userData.base = { seat: ch.userData.P.seat, arms: ch.userData.P.arms }; return ch; }, nm = (c, n) => { c.userData.nm = n; return c; };
      S.lt = seat(tem.g, nm(KD.monk(T, { old: true, glasses: true, scale: 1.08 }), 'หลวงตา'), -2.95, 0.34, -1.6, 0.78, {});
      S.boyT = seat(tem.g, nm(KD.person(T, KID), 'ภูมิ'), -0.35, 0.34, -1.0, -0.5, { seat: 'side', arms: 'anjali', cushion: false });
      /* ===== DEER PARK ===== */
      const deer = KC.deerParkSet(T); SETS.deer = deer; deer.deer[1].position.set(3.5, 0, 3.5); deer.deer[0].visible = false;
      deer.g.traverse((x) => { if (x.isMesh && x.geometry.parameters && x.geometry.type === 'BoxGeometry' && Math.abs(x.position.z + 2) < 0.01 && x.position.y === 0.3) x.scale.set(1.12, 1, 1.42); }); deer.deer[1].position.set(4.6, 0, 4.2); deer.deer[1].userData.nm = 'กวาง';
      S.bseat = seat(deer.g, nm(KD.buddha(T), 'พระพุทธเจ้า'), 0, 0.6, -2.1, 0, {});
      S.five = KD.place([{ x: 0, z: -2.0, r: 1.75, fix: 1 }, { x: 2.3, z: 2.7, r: 0.75, fix: 1 }, { x: 4.6, z: 4.2, r: 0.8, fix: 1 }].concat([[-3.3, -2.3], [-4.0, 0.2], [-2.3, 2.0], [3.3, -2.3], [4.0, 0.2]].map(([x, z]) => ({ x, z, r: 1.04 }))), 0.08).slice(3).map((q, i) => seat(deer.g, nm(KD.monk(T, { scale: 0.96, skin: ['#dba878', '#e6b98d', '#cf9a6b', '#e2b184', '#d8a577'][i], old: i === 3 }), 'ปัญจวัคคีย์' + (i + 1)), q.x, 0, q.z, Math.atan2(-q.x, -2.1 - q.z) * 0.6 + (q.x < 0 ? 0.25 : -0.25), { arms: 'anjali' }));
      /* ===== FOREST ===== */
      const fo = KC.forestSet(T); SETS.forest = fo; S.mk = add(KC.monkey(T), 0, 4, 0.9, 0, fo.g); S.mk.scale.setScalar(1.3);
      /* ===== RIVER ===== */
      const ri = KC.riverSet(T); SETS.river = ri;
      S.foam = add(KC.foam(T, 60, 1.15), 1.6, -0.05, 3.0, 0, ri.g); S.bub = add(KC.bubble(T, 1.0), 1.6, 0.8, 3.0, 0, ri.g);
      S.rings = [0, 1].map(() => { const r = KC.mesh(T, new T.TorusGeometry(1, 0.035, 8, 48), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.8 }), 1.6, 0.08, 3.0, ri.g); r.rotation.x = PI / 2; return r; });
      const mir = S.mir = add(new T.Group(), 3.9, 0.1, -2.4, 0, ri.g); S.mirM = []; { const tm = (c, o) => { const m = new T.MeshStandardMaterial({ color: c, transparent: true, opacity: o, roughness: 0.3, depthWrite: false }); m.userData.o = o; S.mirM.push(m); return m; };
        const pool = KC.mesh(T, new T.CylinderGeometry(1.6, 1.6, 0.05, 40), tm('#5fb8f5', 0.85), 0, 0.03, 0.1, mir); pool.scale.z = 0.7; const pt = tm('#a9764a', 0.8), pg = tm('#6cbb52', 0.8); KC.mesh(T, new T.CylinderGeometry(0.1, 0.16, 2.6, 12), pt, 0.9, 1.3, -0.7, mir); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2, l = KC.mesh(T, new T.SphereGeometry(0.5, 14, 10), pg, 0.9 + Math.cos(a) * 0.55, 2.6, -0.7 + Math.sin(a) * 0.55, mir); l.scale.set(1, 0.22, 0.45); l.rotation.y = -a; }
        S.heat = [0, 1, 2].map((i) => KC.mesh(T, new T.SphereGeometry(1, 20, 12), tm('#fff6d8', 0.28), 0, 0.5 + i * 0.55, 0, mir)); }
      S.ban = add(KC.bananaTree(T, 1.15), 1.3, 0, -1.7, 0, ri.g);
      S.pot = add(KC.potBig(T), 1.5, 0, 0.8, 0, ri.g); S.birds = ['#ffd166', '#ff9fb2', '#9fd3ff'].map((c) => add(KC.bird(T, c), 0, 0, 0, 0, ri.g)); S.puffs = [0, 1, 2, 3].map(() => hid(KC.puff(T, '#fff6e8', 0.85)));
      /* ===== ANDHAVANA ===== */
      const an = KC.andhaSet(T); SETS.andha = an;
      S.vaj = seat(an.g, nm(KD.monk(T, { scale: 1.02, skin: '#e8bf98', lashes: true }), 'วชิรา'), -2.5, 0, -0.5, 0.5, {});
      S.doll = nm(KD.person(T, { hairStyle: 'none', skin: '#cbbfae', top: '#cbbfae', bottom: '#bdb0a0', expr: 'none', scale: 0.8, child: true }), 'หุ่น'); add(S.doll, 1.3, 0, 1.3, 0.3, an.g);
      an.g.children.forEach((c) => { let toy = 0; c.traverse((m) => { if (m.isMesh && m.geometry.parameters && Math.abs((m.geometry.parameters.thetaLength || 9) - PI / 2) < 0.01) toy = 1; }); if (toy) c.visible = false; }); /* no candy mushrooms */
      /* ===== YARD ===== */
      const ya = KC.gardenSet(T, { frontTrees: false }); SETS.yard = ya;
      S.soil = add(new T.Group(), 2.0, 0, 1.45, 0, ya.g); for (let i = 0; i < 3; i++) { KC.box(T, 2.2, 0.16, 0.34, '#a8704a', 0.07, S.soil, 0, 0.06, i * 0.5); for (let k = 0; k < 4; k++) { const l = KC.leaf(T, '#8fd36a'); l.scale.setScalar(0.36); l.position.set(-0.8 + k * 0.53, 0.3, i * 0.5); S.soil.add(l); } }
      S.thr = add(KC.throne(T), 0.55, 0, 0.5, 0.3, ya.g);
      /* ===== PORCH ===== */
      const po = KC.porchSet(T); SETS.porch = po;
      S.gpa = seat(po.g, nm(KD.person(T, { hairStyle: 'old', hair: '#cfc8bd', brow: '#cfc8bd', old: true, glasses: true, top: '#e6dcc6', bottom: '#7a6650' }), 'ปู่'), -1.5, 0.07, 0.6, 0.7, { arms: 'knees', cushion: false });
      S.boyP = seat(po.g, nm(KD.person(T, KID), 'ภูมิ'), 1.45, 0.07, 1.1, -0.45, { arms: 'knees', cushion: false });
      add(KC.tray(T), 0.15, 0.06, 2.35, 0, po.g); S.crk = hid(KC.cracker(T)); S.crkB = hid(KC.cracker(T)); S.crk.userData.big.visible = false; S.crkB.userData.small.visible = false;
      ya.g.traverse((m) => { if (m.isMesh && m.geometry.parameters && m.geometry.parameters.radius === 0.1) m.visible = false; });
      Object.values(SETS).forEach((s) => { KD.calm(s.g); scene.add(s.g); s.g.visible = false; });

      /* ===== moving cast ===== */
      const Cst = S.C = {};
      const pr = (n, o) => nm(KD.person(T, o), n);
      Cst.boy = pr('ภูมิ', KID); Cst.girl = pr('เพื่อนหญิง', Object.assign({}, KID, { hairStyle: 'long', hair: '#3b2a22', lashes: true, top: '#e6cfc0', scale: 0.78 }));
      Cst.pal = pr('เพื่อนชาย', Object.assign({}, KID, { hairStyle: 'short', hair: '#2f2a26', glasses: true, top: '#d9c48e', bottom: '#5f6480' }));
      Cst.teacher = pr('ครู', { hairStyle: 'bun', hair: '#3b2a22', lashes: true, top: '#c98f86', bottom: '#5f5a72', skirt: true, sleeve: 'long' });
      Cst.bst = nm(KD.buddha(T), 'พระพุทธเจ้า');
      Cst.mara = pr('มาร', { skin: '#a08fa8', hair: '#2f2436', brow: '#2f2436', top: '#54405f', bottom: '#3a2c44', trim: '#c9a24e', skirt: true, sleeve: 'long', scale: 1.18 }); { const cr = KC.crown(T); cr.scale.setScalar(1.15); cr.position.set(0, 0.86, 0); Cst.mara.userData.headSpace.add(cr); }
      const man = (n, o) => pr(n, Object.assign({ hairStyle: 'topknot', hair: '#2f2a26', skin: '#cf9a6b', top: '#e2d6bd', bottom: '#d8caae', skirt: true, scale: 1.04 }, o || {}));
      Cst.v1 = man('มาณพ1', { top: '#a9bfae' }); Cst.v2 = man('มาณพ2', { top: '#d9b987', mustache: '#2f2a26' });
      Cst.actor = man('คนทำงาน', { hairStyle: 'short', top: '#b7a88f', bottom: '#8a7860', skirt: false });
      Cst.mag = man('นักมายากล', { hairStyle: 'short', mustache: '#3b2a22', top: '#6b5a80', bottom: '#4c4060', sleeve: 'long' });
      NAMES.forEach((n) => hid(Cst[n]));
      { const hs = new T.Group(); hs.scale.setScalar(KH); Cst.actor.userData.headSpace.add(hs); S.mask = KC.mesh(T, new T.SphereGeometry(0.748, 40, 14, PI / 2 - 1.5, 3.0, 1.8, 0.72), KC.mat(T, '#5a4a60', { side: T.DoubleSide }), 0, 0, 0, hs); S.crown = KC.crown(T); S.crown.position.set(0, 0.62, 0); S.crown.scale.setScalar(1.15); hs.add(S.crown);
        S.band = KC.mesh(T, new T.TorusGeometry(0.735, 0.1, 10, 48), KC.mat(T, '#3a3540'), 0, 0.28, 0, hs); S.band.rotation.x = PI / 2 - 0.12; S.band.scale.z = 1.1; hs.remove(S.band);
        const tb = new T.Group(); KC.mesh(T, new T.TorusGeometry(0.6, 0.2, 12, 40), KC.mat(T, '#ffd166'), 0, 0.5, 0, tb).rotation.x = PI / 2; KC.mesh(T, new T.SphereGeometry(0.52, 24, 14), KC.mat(T, '#ffe39a'), 0, 0.62, 0, tb); KC.mesh(T, new T.SphereGeometry(0.11, 14, 10), KC.mat(T, RD), 0, 0.62, 0.72, tb); tb.scale.setScalar(KH); Cst.mag.userData.headSpace.add(tb); }
      S.hoe = hid(KC.hoe(T)); S.sack = hid(KC.sack(T)); S.car = hid(KC.chariot(T));
      /* homework sheet */
      S.paper = hid(KC.newspaper(T, { w: 1.05, h: 0.78 })); S.pk = '';
      S.drawPaper = (key, txt, n) => { if (S.pk === key) return; S.pk = key; S.paper.userData.draw((x, W, H) => { x.fillStyle = '#faf2e0'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(150,130,100,.45)'; x.lineWidth = 4; for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(30, i * H / 6); x.lineTo(W - 30, i * H / 6); x.stroke(); }
        x.fillStyle = '#5a4034'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 130px Kanit,sans-serif'; x.fillText(key === 'end' ? '★ ★ ★' : 'ฉันคือ', W / 2, H * 0.3); x.fillStyle = txt === '?' ? O : '#3f5f86'; x.font = '800 150px Kanit,sans-serif'; x.fillText(txt, W / 2, H * 0.68); if (n) { x.strokeStyle = RD; x.lineWidth = 16; x.beginPath(); x.moveTo(W * 0.2, H * 0.72); x.lineTo(W * 0.8, H * 0.62); x.stroke(); } }); };
      S.drawPaper('?', '?');
      S.hearts = [0, 1, 2, 3].map(() => hid(KC.heart(T, '#ff6f91')));
      /* labels */
      const L1 = (s, o) => lab(s, Object.assign({ px: 54, h: 0.6, tail: true, color: BR }, o || {})), L0 = (s, o) => lab(s, Object.assign({ px: 58, h: 0.64, color: O }, o || {}));
      S.lb = { done: L1('เสร็จแล้ว!', { color: GR }), call: L1('ภูมิ!', { px: 64, h: 0.74, color: O }), here1: L1('ครับ!'), here2: L1('ครับ!'), huh: L1('อ้าว...'),
        ask: L1('ผมคือใครครับ?'), smile: L1('ถามดีนี่'), n5: L0('ปัญจวัคคีย์', { color: BR, px: 50, h: 0.54 }),
        c1: L1('ห้ามป่วยนะ!', { color: RD }), c1b: L1('ฮัดชิ้ว!', { px: 70, h: 0.8, color: BL }), c2: L1('ห้ามง่วง!', { color: RD }), c2b: L1('หาววว...', { color: BL }), c3: L1('ห้ามหิว!', { color: RD }), c3b: L1('จ๊อกกก', { color: BL }),
        me: L1('ใจนี่แหละ!', { color: O }), mind: L0('ใจ', { px: 76, h: 0.84, color: O }), th1: L1('อยากกินไอติม'), th2: L1('คิดถึงแม่'), th3: L1('การบ้านยังไม่เสร็จ!'), th4: L1('อยากเล่นเกม'), body100: L0('กาย: อยู่ได้เป็นร้อยปี', { color: GR, px: 50, h: 0.56 }), mindq: L0('ใจ: เปลี่ยนทั้งวันทั้งคืน', { color: RD, px: 50, h: 0.56 }),
        s1: L0('รูป = ก้อนฟองน้ำ'), s2: L0('เวทนา = ฟองผุดบนน้ำ'), s3: L0('สัญญา = พยับแดด'), s4: L0('สังขาร = ต้นกล้วย'), s5: L0('วิญญาณ = มายากล'), gone: L1('อ้าว หายไปไหน?'), core: L1('ข้างในไม่มีแก่น!'), empty: L1('ว่างเปล่า!'),
        k0: L0('รูป', { color: '#c0573e' }), k1: L0('เวทนา', { color: BL }), k2: L0('สัญญา', { color: GD }), k3: L0('สังขาร', { color: GR }), k4: L0('วิญญาณ', { color: PU }),
        vn: L0('ภิกษุณีวชิรา', { color: BR, px: 50, h: 0.54 }), mn: L0('มาร', { color: PU, px: 56, h: 0.6 }), who: L1('ใครสร้างเธอ?', { color: PU }), vans: L1('รถคันนี้ไง'), car: L0('รถ', { px: 96, h: 1.1 }), poom: L0('ภูมิ', { px: 90, h: 1.0 }), sad: L1('ท่านรู้ทันเรา...', { color: PU }),
        b1: L1('อยู่ที่ชาติกำเนิด!'), b2: L1('อยู่ที่การกระทำ!'), j1: L0('ชาวนา', { color: GR, px: 70, h: 0.8 }), j2: L0('โจร', { color: '#5a4a60', px: 70, h: 0.8 }), j3: L0('พระราชา', { color: GD, px: 70, h: 0.8 }), pin: L0('กรรม = ลิ่มสลัก', { px: 62, h: 0.5 }),
        hi: L1('ปู่ครับ!'), gname: L1('หนู... ชื่ออะไรนะลูก?'), give: L1('เอ้า กินเยอะ ๆ'), q1: L0('ตัวตนมีอยู่?', { color: BL, px: 50, h: 0.52 }), q2: L0('ตัวตนไม่มี?', { color: PU, px: 50, h: 0.52 }), q3: L0('ชาติก่อนเป็นอะไร?', { color: GD, px: 50, h: 0.52 }), q4: L0('ชาติหน้าจะเป็นอะไร?', { color: RD, px: 50, h: 0.52 }),
        n1: L0('ทุกข์คืออะไร', { color: RD }), n2: L0('เกิดจากอะไร', { color: GD }), n3: L0('ดับได้ไหม', { color: BL }), n4: L0('ดับยังไง', { color: GR }), ok: L1('เข้าใจแล้วครับ!', { color: GR }), good: L1('เยี่ยมมาก', { color: GR }) };
      S.pl = ['ล้อ', 'ล้อ', 'เพลา', 'ตัวรถ', 'งอน', 'แอก', 'ธง'].map((s) => L0(s, { color: BR, px: 50, h: 0.5 }));
      S.spark = KC.sparkles(T, scene, 30, [-4, 4, 1.2, 6.5, -3, 3.5]);
      [S.mk, S.hoe, S.sack, S.car, S.crk, S.crkB, Cst.mara.userData.headSpace.children[Cst.mara.userData.headSpace.children.length - 1]].forEach((o) => o && KD.calm(o, { k: 0.7, toys: true }));
      S.foc = new T.Object3D(); scene.add(S.foc);
      KC.shadows(scene, [].concat(...Object.values(SETS).map((s) => s.noCast || [])));
      S.v = new T.Vector3(); S.w = new T.Vector3(); S.F = new T.Vector3();
      return S;
    },
    update(tR, S, { camera }) {
      const t = Dt(tR), b = beatOf(t), pl = place(t), v = S.v, w = S.w, Cst = S.C, F = S.F;
      curT = t; Object.entries(S.SETS).forEach(([k, s]) => (s.g.visible = k === pl));
      VE.camAt(CAM, t, camera, 0.1);
      /* light: forest day/night cycle in m3, dim Andhavana, warm porch */
      const nt = nightAt(t); S.SETS.forest.moon.visible = nt > 0.3;
      const now = /room|class|porch/.test(pl); S.L.mood(now ? (pl === 'porch' ? 0.45 : 0) : 1); S.L.key.intensity *= (pl === 'andha' ? 0.9 : 1) * (1 - 0.45 * nt); S.L.hemi.intensity *= 1 - 0.3 * nt;

      /* ---------- helpers ---------- */
      const AC = {}; NAMES.forEach((n) => (AC[n] = { v: false, x: 0, y: 0, z: 0, ry: 0, ex: 'happy', wave: false, s: 1 }));
      const put = (n, x, z, ry, ex, o) => Object.assign(AC[n], { v: true, x, z, ry: ry || 0, ex: ex || 'happy' }, o || {});
      const walk = (n, p0, p1, a, z, ry1, ex, o) => { const u = ez(ph(t, a, z)), mv = u > 0 && u < 1; put(n, lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u), mv ? Math.atan2(p1[0] - p0[0], p1[1] - p0[1]) * 0.75 : (u >= 1 ? ry1 : (o && o.ry0 != null ? o.ry0 : ry1)), ex, o); if (mv) AC[n].step = u * Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / (0.5 * Cst[n].userData.o.scale) * PI; return u; };
      const HEAD = {}; NAMES.forEach((n) => (HEAD[n] = Cst[n].userData.o.scale * 3.62 + 0.35)); HEAD.mara += 0.35; HEAD.mag += 0.25;
      Object.values(S.lb).forEach((l) => (l.visible = false)); S.pl.forEach((l) => (l.visible = false));
      const SAY = [], say = (l, who, a, z, dx, dy) => { if (t >= a && t < z) SAY.push([typeof l === 'string' ? S.lb[l] : l, who, a, z, dx || 0, dy || 0]); };
      const popK = (a, z) => U.easeBack(cl((t - a) / 0.35)) * (1 - cl((t - z + 0.25) / 0.25));
      [S.paper, S.hoe, S.sack, S.car, S.crk, S.crkB].concat(S.hearts, S.puffs).forEach((o) => { o.visible = false; o.rotation.set(0, 0, 0); o.scale.setScalar(1); });
      S.crown.visible = S.mask.visible = false;
      let spark = 0, holdPaper = null, focSet = false; const HOLD = [];
      const foc = (x, y, z) => { F.set(x, y, z); focSet = true; };
      const puff = (i, x, y, z, a, s) => { const u = (t - a) / 0.8; if (u < 0 || u > 1) return; const p = S.puffs[i]; p.visible = true; p.position.set(x, y + u * 0.5, z); p.scale.setScalar((s || 1) * (0.5 + 1.1 * eo(u))); p.userData.mat.opacity = 0.85 * (1 - u); };
      /* ================= ROOM: cover ================= */
      if (pl === 'room') { put('boy', 1.5, 1.5, 0.02, 'worried', { think: 1 }); foc(1.2, 2.3, 1.2); S.mirror.userData.doll.rotation.z = 0.03 * Math.sin(t * 2); }

      /* ================= CLASS ================= */
      if (pl === 'class') {
        const end = t > A('t3'), kd = (n, ex, o) => { const p = kidAt(n); put(n, p[0], p[1], DIR, ex, Object.assign({ seat: 'chair', seatY: 0.69, arms: 'desk' }, o || {})); };
        put('teacher', 3.3, -1.9, -0.6, 'happy');
        if (!end) {
          const raise = win(t, A('h3') + 1.7, E('h3') - 0.2);
          kd('boy', t < A('h2') + 0.6 ? 'worried' : t < A('h3') + 2.8 ? 'giggle' : 'worried', { raise }); kd('pal', t < A('h3') + 2.8 ? 'happy' : 'worried', { raise }); kd('girl', win(t, A('h3') + 2.6, E('h3')) ? 'giggle' : 'happy');
          if (raise && t > A('h3') + 2.8) { AC.boy.ry = DIR - 0.5 * ez(ph(t, A('h3') + 2.8, A('h3') + 3.3)); AC.pal.ry = DIR + 0.1; }
          if (b === 'h1') AC.teacher.wave = win(t, A('h1') + 0.8, A('h1') + 2.2);
          say('done', 'boy', A('h2') + 2.2, E('h2') - 0.1, 1.0, 0.25); say('call', 'teacher', A('h3') + 0.5, A('h3') + 2.2, -0.2); say('here1', 'boy', A('h3') + 1.8, A('h3') + 3.2, 1.3, 0.1); say('here2', 'pal', A('h3') + 1.8, A('h3') + 3.2, 0.2, 0.45); say('huh', 'boy', A('h3') + 3.6, E('h3') - 0.1, 1.2, 0.1);
          S.drawPaper(t < A('h2') + 1.3 ? '?' : t < xAt('h4') ? 'n' : 'nx', t < A('h2') + 1.3 ? '?' : 'ภูมิ', t >= xAt('h4'));
          if (t > A('h1') + 0.3) { const q = DESK.boy; S.paper.visible = true; S.paper.position.set(q[0] + 0.05, 1.03, q[1] + 0.1); S.paper.rotation.order = 'YXZ'; S.paper.rotation.set(-1.25, 0.5, 0); S.paper.scale.setScalar(0.95); }
          const p = kidAt('boy'); foc(p[0], 2.6, p[1]);
        } else {
          kd('boy', 'giggle', { wave: win(t, A('e1') + 0.4, A('e1') + 2.0) }); kd('pal', 'happy'); kd('girl', 'giggle'); AC.teacher.ex = 'giggle'; AC.teacher.wave = win(t, A('e1') + 3.2, A('e1') + 5.4);
          S.drawPaper('end', 'ดีมาก'); S.paper.visible = true; const q = DESK.boy; S.paper.position.set(q[0] + 0.05, 1.03, q[1] + 0.1); S.paper.rotation.order = 'YXZ'; S.paper.rotation.set(-1.25, 0.5, 0); S.paper.scale.setScalar(0.95);
          spark = 0.7; const p = kidAt('boy'); foc(p[0], 2.6, p[1]);
        }
      }

      /* ================= TEMPLE ================= */
      if (pl === 'temple') {
        const back = t > A('t1') - 1, sit = back || t >= E('w1'); S.boyT.visible = sit;
        if (!sit) { walk('boy', [4.6, 2.3], [0.4, 0.9], A('w1') - 0.4, A('w1') + 3.6, -1.2, 'worried'); holdPaper = 'boy'; S.drawPaper('?', '?'); }
        else { face(S.boyT, back ? (t < A('t2') + 0.6 ? 'worried' : 'happy') : (t < A('w2') + 1.5 ? 'worried' : 'happy'), {}); if (b === 't3') { S.boyT.userData.setExpr('giggle'); } }
        face(S.lt, win(t, A('w2') + 0.2, A('w2') + 2.6) || b === 't3' ? 'giggle' : 'happy', {}); if (b === 't2' || b === 'w3') teach(S.lt, ez(ph(t, A(b) + 0.2, A(b) + 0.9)) * (1 - ez(ph(t, E(b) - 0.6, E(b)))));
        const lh = [-2.4, 3.75, 0.2];
        say('ask', 'boy', A('w1') + 3.6, E('w1') - 0.1); say('smile', lh, A('w2') + 0.5, A('w2') + 2.6);
        if (b === 't1') ['q1', 'q3', 'q2', 'q4'].forEach((q, i) => { const c = ((i + (t - A('t1')) * 0.85) % 4), k = Math.min(popK(A('t1') + 0.4 + i * 0.2, E('t1') - 0.05), cl(Math.min(c, 4 - c) * 2.6)); const l = S.lb[q]; l.visible = k > 0.03; const bs = l.userData.base; l.scale.set(bs[0] * k, bs[1] * k, 1); l.position.set(2.35, 2.15 + c * 0.62, 1.2); });
        if (b === 't2' || b === 't3') { ['n1', 'n2', 'n3', 'n4'].forEach((q, i) => { const l = S.lb[q], k = popK(A('t2') + 0.9 + i * 0.95, E('t3') - 0.4); l.visible = k > 0.02; const bs = l.userData.base; l.scale.set(bs[0] * k, bs[1] * k, 1); l.position.set(2.35, 4.0 - i * 0.74, 1.2); }); if (b === 't3') spark = 0.7; say('ok', [0.35, 4.35, 0.9], A('t3') + 0.8, E('t3') - 0.4); }
        foc(-1.3, 2.4, -1.2);
      }

      /* ================= DEER PARK: body ================= */
      if (pl === 'deer') {
        face(S.bseat, 'happy'); teach(S.bseat, ez(ph(t, A('k1') + 0.8, A('k1') + 1.8)) * (1 - ez(ph(t, A('k3') - 0.6, A('k3'))))); S.five.forEach((m, i) => face(m, b === 'k3' && t > A('k3') + 3 ? 'giggle' : 'happy'));
        let ex = 'happy', y = 0, hx = 0, ry = 0.15; const s1 = A('k3') + 2.7, z1 = A('k4') + 1.3, z2 = A('k4') + 4.2;
        if (t < A('k3')) { ry = -0.9 + 0.9 * ez(ph(t, A('k2') + 2.4, A('k2') + 3.2)); if (t < A('k2') + 2.2) ry = -0.9; }
        if (b === 'k3') { ex = t < A('k3') + 1.9 ? 'angry' : 'sick'; if (win(t, s1 - 0.5, s1)) hx = -0.35 * ez(ph(t, s1 - 0.5, s1)); if (win(t, s1, s1 + 0.6)) { hx = 0.4 * (1 - ph(t, s1, s1 + 0.6)); y = 0.18 * Math.sin(PI * ph(t, s1, s1 + 0.3)); } puff(0, 2.5, 2.3, 3.6, s1, 0.3); }
        if (b === 'k4') { ex = t < z1 ? 'angry' : t < A('k4') + 2.9 ? 'sleepy' : t < z2 ? 'angry' : 'worried'; if (win(t, z1, A('k4') + 2.9)) hx = 0.22 * Math.sin((t - z1) * 2); }
        if (b === 'k5') ex = 'worried';
        put('boy', 2.3, 2.7, ry, ex, { y, headX: hx }); if (ex === 'angry') Object.assign(AC.boy, { hips: 1 }); if (win(t, z2, E('k4'))) Object.assign(AC.boy, { belly: 1 });
        say('n5', [-3.2, 4.0, 0.0], A('k1') + 1.6, E('k1') - 0.1); say('c1', 'boy', A('k3') + 0.4, s1 - 0.3, 0, 0.1); say('c1b', 'boy', s1, E('k3') - 0.1, 0.4, 0.15);
        say('c2', 'boy', A('k4') + 0.2, z1 - 0.05, 0, 0.1); say('c2b', 'boy', z1 + 0.1, A('k4') + 2.9, 0.3, 0.1); say('c3', 'boy', A('k4') + 3.0, z2 - 0.05, 0, 0.1); say('c3b', [3.4, 1.15, 3.5], z2 + 0.1, E('k4') - 0.1);
        S.SETS.deer.deer.forEach((d, i) => (d.rotation.z = 0.02 * Math.sin(t * 1.4 + i)));
        if (/k3|k4|k5/.test(b)) foc(2.3, 2.3, 2.7); else foc(0.2, 2.6, -1.4);
      }

      /* ================= FOREST: mind ================= */
      if (pl === 'forest') {
        const G = S.SETS.forest.grips.slice(2, 5), n = G.length, TT = 0.95, tm = Math.max(0, t - (A('m1') - 1)), u = tm / TT, i = Math.floor(u), f = u - i, path = (k) => { const m = k % (2 * (n - 1)); return m < n ? m : 2 * (n - 1) - m; };
        const mk = S.mk, ud = mk.userData, sc = 1.3, g0 = G[path(i)], g1 = G[path(i + 1)], gp = G[path(Math.max(0, i - 1))], dir = Math.sign(g1[0] - g0[0]) || 1, pd = i > 0 ? (Math.sign(g0[0] - gp[0]) || 1) : dir, Lh = 1.06, th0 = Math.asin(0.75 / Lh);
        const fr = f < 0.5 ? -pd : dir, th = f < 0.5 ? lerp(-pd * th0, 0, Math.sin(f * PI)) : lerp(0, dir * th0, 1 - Math.sin(f * PI));
        mk.position.set(g0[0] + Lh * Math.sin(th), g0[1] - Lh * Math.cos(th), g0[2] + 0.02); mk.rotation.set(0, 0.18 + 0.25 * dir * Math.sin(f * PI), 0.35 * dir * Math.sin(f * PI * 2) * 0.5); ud.head.rotation.z = -mk.rotation.z; ud.head.rotation.y = 0.3 * dir; ud.tail.rotation.z = 0.25 * Math.sin(t * 4); ud.leg1.rotation.z = 0.25 + 0.3 * Math.sin(f * PI * 2); ud['leg-1'].rotation.z = -0.25 + 0.3 * Math.sin(f * PI * 2);
        mk.updateMatrixWorld(true);
        const aim = (s, tx, ty, k, rest) => { const a = ud['arm' + s]; v.set(tx, ty, g0[2] + 0.02); mk.worldToLocal(v); v.sub(a.position); const ang = Math.atan2(v.x, -v.y), d = Math.hypot(v.x, v.y) / 0.92; let r = ang; if (rest != null) { let df = ang - rest; while (df > PI) df -= 2 * PI; while (df < -PI) df += 2 * PI; r = rest + df * k; } a.rotation.z = r; a.scale.y = lerp(1, Math.min(1.5, d), k); };
        const gs = i % 2 ? 1 : -1; aim(gs, g0[0], g0[1], 1); const rest = -gs * 0.7; if (f < 0.4) aim(-gs, gp[0], gp[1], 1 - ez(f / 0.4), rest); else aim(-gs, g1[0], g1[1], ez(ph(f, 0.5, 1)), rest);
        put('bst', -2.7, 1.8, 0.4, 'happy', { arm1: [-1.3, 0.5, win(t, A('m2') + 0.4, E('m2')) ? 1 : 0] });
        const up = /m2|m3/.test(b); put('boy', 2.9, 1.9, up ? -0.1 : -0.15, b === 'm1' ? 'giggle' : b === 'm5' ? 'worried' : up ? 'happy' : 'worried', { headX: up ? -0.3 : 0 }); if (b === 'm1') Object.assign(AC.boy, { arm1: [-1.25, -0.35, ez(ph(t, A('m1') + 0.5, A('m1') + 1.0))] });
        say('me', 'boy', A('m1') + 1.0, E('m1') - 0.1); const mp = [mk.position.x, mk.position.y + 1.95, 1.5];
        const under = [mk.position.x, mk.position.y - 1.75, 1.5]; say('mind', under, A('m2') + 0.8, A('m2') + 5.6); ['th1', 'th2', 'th3', 'th4'].forEach((l, k) => say(l, under, A('m3') + 0.1 + k * 1.45, A('m3') + 1.5 + k * 1.45));
        say('mindq', [-0.5, 1.75, 2.4], A('m4') + 2.2, E('m4') - 0.1); say('body100', 'boy', A('m4') + 0.5, E('m4') - 0.1, 0.1, 0.0);
        if (up) foc(mk.position.x * 0.4, 4.6, 0.9); else foc(0.8, 3.2, 1.6);
      }

      /* ================= RIVER: five aggregates ================= */
      if (pl === 'river') {
        const R4 = A('r4'), boyP = [-0.6, 0.8]; put('bst', -3.3, -1.8, 0.5, 'happy', { arm1: [-1.2, 0.5, /r[1-6]/.test(b) ? 0.9 : 0] });
        let ex = 'happy'; if (b === 'r4') { const u = walk('boy', boyP, [1.7, -1.0], R4 + 1.6, R4 + 3.4, 1.2, 'giggle', { ry0: 0.9 }); AC.boy.ex = t > R4 + 3.8 ? 'worried' : 'giggle'; if (t > R4 + 3.8) AC.boy.ry = 0.6; }
        else if (b === 'r5' && t < A('r5') + 1.2) walk('boy', [1.7, -1.0], [-0.6, 0.4], A('r5') - 0.1, A('r5') + 1.1, 1.0, 'happy'); else put('boy', /r5|r6/.test(b) ? -0.6 : boyP[0], /r5|r6/.test(b) ? 0.4 : boyP[1], b === 'r7' || b === 'r1' ? 0.4 : 0.85, b === 'r7' ? 'worried' : 'happy');
        /* foam */
        const f0 = A('r2') + 0.2, fo = S.foam, fk = eo(ph(t, f0, f0 + 1.2)), fd = ph(t, f0 + 3.0, f0 + 4.9); fo.visible = win(t, f0, E('r2') + 0.1); fo.position.x = lerp(5.2, 1.6, fk); fo.position.y = -0.05 + 0.05 * Math.sin(t * 2); if (fo.visible) fo.userData.balls.forEach((o) => { const k = cl((fd * 1.5 - o.userData.d * 0.5) / 1); o.scale.setScalar(Math.max(0.001, 1 - k)); });
        /* bubble + rings */
        const bt = (t - A('r3') - 0.3), per = 1.65, bi = Math.floor(bt / per), bf = bt / per - bi, bon = b === 'r3' && bt > 0 && bi < 3; S.bub.visible = bon && bf < 0.72; S.bub.position.set([1.8, 0.8, 2.6][Math.max(0, bi) % 3], 0.35 + 0.9 * eo(cl(bf / 0.72)), 3.0); S.bub.scale.setScalar(Math.max(0.01, 0.95 * eo(cl(bf / 0.6)))); S.rings.forEach((r, i) => { const u = cl((bf - 0.7 - i * 0.06) / 0.28); r.visible = bon && u > 0 && u < 1; r.position.x = S.bub.position.x; r.scale.setScalar(0.3 + 1.1 * u); r.material.opacity = 0.8 * (1 - u); });
        /* mirage */
        const mo = eo(ph(t, R4 + 0.2, R4 + 1.0)) * (1 - ez(ph(t, R4 + 2.5, R4 + 3.6))); S.mir.visible = mo > 0.02; S.mirM.forEach((m) => (m.opacity = m.userData.o * mo * (0.85 + 0.15 * Math.sin(t * 5)))); S.heat.forEach((h, i) => h.scale.set(1.5 + 0.2 * Math.sin(t * 3 + i * 2), 0.07, 0.6)); S.mir.position.x = 2.8 + 0.06 * Math.sin(t * 6);
        /* banana trunk: sheaths peel off one by one */
        const R5 = A('r5'), bk = eo(ph(t, R5 + 0.75, R5 + 1.25)); S.ban.visible = win(t, R5 + 0.75, E('r5') + 0.05); S.ban.scale.setScalar(Math.max(0.01, bk)); const cut = ph(t, R5 + 1.3, R5 + 1.8); S.ban.userData.crown.position.set(1.3 * ez(cut), 2.99 - 2.2 * cut * cut, -1.0 * cut); S.ban.userData.crown.rotation.z = -1.1 * cut; S.ban.userData.crown.scale.setScalar(Math.max(0.01, 1 - ez(ph(t, R5 + 1.8, R5 + 2.3))));
        S.ban.userData.shells.forEach((s, i) => { const u = ph(t, R5 + 2.0 + i * 0.62, R5 + 2.7 + i * 0.62), d = 1; s.position.set(d * 1.3 * eo(u), 0.5 * Math.sin(PI * u) , 0.5 * u); s.rotation.z = -d * 1.1 * u; s.scale.setScalar(Math.max(0.001, 1 - ez(ph(u, 0.55, 1)))); });
        /* magician */
        const R6 = A('r6'), mon = b === 'r6'; S.pot.visible = mon; if (mon) { put('mag', 3.3, -1.0, -0.2, t > R6 + 3.4 ? 'giggle' : 'happy', { arm1: [-1.2, 0.8 + 0.2 * Math.sin(t * 5), win(t, R6 + 0.9, R6 + 3.6) ? 1 : 0.2], arm_1: [-1.2, 0.8 + 0.2 * Math.sin(t * 5 + 1), win(t, R6 + 0.9, R6 + 3.6) ? 1 : 0.2], y: 0.09, s: eo(ph(t, R6, R6 + 0.4)) }); S.pot.scale.setScalar(eo(ph(t, R6, R6 + 0.4)) * 1.1 + 0.01); if (t > R6 + 3.6) AC.boy.ex = 'worried'; else AC.boy.ex = 'giggle'; }
        S.birds.forEach((bd, i) => { const a = R6 + 1.2 + i * 0.45, z = R6 + 3.5 + i * 0.08; bd.visible = mon && win(t, a, z); if (!bd.visible) return; const u = eo(ph(t, a, a + 0.9)), an = t * 1.8 + i * 2.1; bd.position.set(1.5 + u * 0.95 * Math.cos(an), 1.1 + u * (2.5 + 0.35 * Math.sin(t * 3 + i)), 1.2 + u * 0.5 * Math.sin(an)); bd.rotation.set(0, 0.4 + 0.4 * Math.sin(an), 0); bd.scale.setScalar(0.75 * u + 0.05); bd.userData.wings.forEach((wg, k) => (wg.rotation.z = (k ? -1 : 1) * 0.6 * Math.sin(t * 18))); });
        if (mon) S.birds.forEach((bd, i) => { const z = R6 + 3.5 + i * 0.08, an = z * 1.8 + i * 2.1; puff(i, 1.5 + 0.95 * Math.cos(an), 3.6, 1.2 + 0.5 * Math.sin(an), z, 0.8); });
        say('s1', [2.7, 3.5, 2.0], f0 + 0.9, E('r2') - 0.1); say('s2', [2.7, 4.0, 2.0], A('r3') + 0.5, E('r3') - 0.1); say('s3', [2.3, 4.1, -2.0], R4 + 0.6, E('r4') - 0.1); say('gone', 'boy', R4 + 3.9, E('r4') - 0.15, 0.2); say('s4', [1.2, 5.0, -1.4], R5 + 0.5, E('r5') - 0.1); say('core', [1.3, 1.6, -1.0], R5 + 4.6, E('r5') - 0.1); say('s5', [1.5, 5.3, 0.4], R6 + 0.5, E('r6') - 0.1); say('empty', [1.6, 1.8, 1.3], R6 + 4.1, E('r6') - 0.1);
        if (b === 'r7') [['k0', -0.2, 4.3], ['k1', 0.3, 3.5], ['k2', 0.5, 2.7], ['k3', 0.3, 1.9], ['k4', 0.0, 1.1]].forEach(([l, x, y], i) => { const z = A('r7') + 2.6 + i * 0.4; say(l, [x + 0.5, y, 1.0], A('r7') + 0.2 + i * 0.22, z); });
        if (/r2|r3/.test(b)) foc(0.8, 1.6, 2.4); else if (b === 'r4') foc(2.2, 2.0, -1.4); else if (b === 'r5') foc(0.6, 2.2, -0.9); else if (b === 'r6') foc(1.6, 2.4, 0.6); else foc(-1.7, 2.4, 0.5);
      }

      /* ================= ANDHAVANA: the nun and Mara ================= */
      if (pl === 'andha') {
        face(S.vaj, t < A('v2') + 1.8 ? 'happy' : b === 'v6' ? 'giggle' : 'happy'); teach(S.vaj, ez(ph(t, A('v3'), A('v3') + 0.8)) * (1 - ez(ph(t, E('v5') - 0.8, E('v5')))));
        if (t >= A('v2') - 0.1 && t < A('v6') + 3.3) { const u = walk('mara', [5.0, -1.2], [0.3, -0.9], A('v2') - 0.1, A('v2') + 1.6, -0.75, 'happy'); if (t > A('v3') + 0.4) { const m = walk('mara', [0.3, -0.9], [3.1, -2.4], A('v3') + 0.2, A('v3') + 1.4, -0.35, 'happy', { ry0: -0.75 }); AC.mara.ex = t > A('v4') + 1.2 ? 'worried' : 'happy'; } if (b === 'v6') { AC.mara.ex = 'cry'; AC.mara.s = 1 - ez(ph(t, A('v6') + 2.4, A('v6') + 3.2)); AC.mara.ry = -0.1; } if (win(t, A('v2') + 1.8, A('v2') + 5)) Object.assign(AC.mara, { arm_1: [-1.3, -0.2, 1] }); }
        puff(0, 3.1, 1.5, -2.1, A('v6') + 2.7, 1.5); puff(1, 3.6, 2.4, -1.9, A('v6') + 2.8, 1.1); puff(2, 2.6, 2.3, -1.9, A('v6') + 2.85, 1.0);
        /* chariot: parts fly in, then join one by one; the linchpin stays for the next story */
        const con = t >= A('v3') + 0.3 && t < A('v5') + 0.5, CX = 1.0, CZ = 1.4; if (con) { const car = S.car; car.visible = true; car.position.set(CX + 0.0, 0, CZ); const out = 1 - ez(ph(t, A('v5') + 0.05, A('v5') + 0.5)); car.scale.setScalar(Math.max(0.01, 0.92 * out));
          car.userData.parts.forEach((p, i) => { const pi = p.name === 'ลิ่มสลัก', a = A('v3') + 0.3 + i * 0.22, j = A('v4') + 0.1 + (pi ? 0 : i * 0.17), k = 1 - U.easeBack(ph(t, j, j + 0.45)); p.o.scale.setScalar(Math.max(0.001, U.easeBack(ph(t, a, a + 0.4)))); car.userData.set(i, Math.max(-0.05, k), t);
            if (!pi && i !== 1) { p.o.getWorldPosition(w); if (p.o.parent) { } say(S.pl[i], [w.x + (i === 4 ? 0.3 : 0), w.y + (i === 0 ? 1.15 : i === 3 ? 1.35 : i === 6 ? 2.4 : 0.6), w.z + 0.3], a + 0.8, A('v4') + 0.2); } });
          car.userData.roll(-1.2 * ez(ph(t, A('v4') + 2.6, E('v4') - 0.2))); car.position.x = CX - 0.5 + 0.9 * ez(ph(t, A('v4') + 2.6, E('v4') - 0.2)); }
        /* five aggregates -> a doll -> the boy */
        const V5 = A('v5'), bo = t >= V5 + 3.0; S.doll.visible = win(t, V5 + 0.5, V5 + 3.0); S.doll.scale.setScalar(0.8 * Math.max(0.01, U.easeBack(ph(t, V5 + 0.5, V5 + 0.9))) * (1 + 0.06 * Math.sin(t * 20) * ph(t, V5 + 2.2, V5 + 3.0)));
        if (win(t, V5 + 0.6, V5 + 3.0)) ['k0', 'k1', 'k2', 'k3', 'k4'].forEach((l, i) => { const a = V5 + 0.6 + i * 0.14, u = ez(ph(t, V5 + 1.7 + i * 0.22, V5 + 2.2 + i * 0.22)), an = PI * (1 - i / 4), x0 = 1.3 + 2.5 * Math.cos(an), y0 = 3.2 + 1.9 * Math.sin(an), L = S.lb[l], k = U.easeBack(ph(t, a, a + 0.3)) * (1 - 0.95 * u); L.visible = k > 0.06; const bs = L.userData.base; L.scale.set(bs[0] * k, bs[1] * k, 1); L.position.set(lerp(x0, 1.3, u), lerp(y0, 1.5, u), 2.0); });
        if (bo && t < E('v6')) { put('boy', 1.3, 1.3, 0.2, 'giggle', { wave: win(t, V5 + 3.6, V5 + 5.4), s: 1 + 0.12 * Math.sin(PI * ph(t, V5 + 3.0, V5 + 3.4)) }); if (b === 'v5') spark = 0.6; }
        puff(3, 1.3, 1.4, 1.9, V5 + 2.95, 1.3);
        say('vn', [-2.5, 4.1, -0.3], A('v1') + 1.2, E('v1') - 0.1); say('who', 'mara', A('v2') + 1.8, E('v2') - 0.1, 0.1); say('vans', [-2.5, 4.2, -0.3], A('v3') + 0.3, A('v3') + 2.4); say('car', [1.5, 4.2, 1.6], A('v4') + 2.0, E('v4') - 0.05); say('poom', 'boy', V5 + 3.4, E('v5') - 0.1, 0, 0.5); say('sad', 'mara', A('v6') + 0.4, A('v6') + 2.5, 0.1);
        if (/v1|v2|v6/.test(b)) foc(-1.8, 2.4, -0.6); else foc(0.8, 2.0, 1.2);
      }

      /* ================= YARD: by action ================= */
      if (pl === 'yard') {
        put('bst', -3.3, -1.0, 0.45, 'happy', { arm1: [-1.0, 0.45, /a2|a3|a4|a5/.test(b) ? 0.9 : 0] });
        const a2 = A('a2'), a5 = A('a5'); walk('v1', [-0.8, 1.3], [2.3, -1.9], a2 - 0.1, a2 + 1.1, -0.2, 'happy', { ry0: 0.75 }); walk('v2', [1.9, 1.3], [4.1, -0.7], a2 - 0.1, a2 + 1.0, -0.45, 'happy', { ry0: -0.65 });
        if (b === 'a1') { AC.v1.ex = AC.v2.ex = 'angry'; const k = Math.sin(t * 5); Object.assign(AC.v1, { arm1: [-1.2, 0.5 + 0.2 * k, 1] }); Object.assign(AC.v2, { arm_1: [-1.2, 0.5 - 0.2 * k, 1] }); }
        else if (b === 'a5' || b === 'a4') { AC.v1.ex = AC.v2.ex = 'giggle'; }
        const on = t >= a2 + 0.9 && t < a5 + 0.2; S.soil.visible = win(t, a2 + 1.2, A('a3')); S.soil.scale.setScalar(Math.max(0.01, U.easeBack(ph(t, a2 + 1.2, a2 + 1.6)))); S.thr.visible = win(t, A('a4') + 0.1, a5 + 0.2); S.thr.scale.setScalar(Math.max(0.01, U.easeBack(ph(t, A('a4') + 0.1, A('a4') + 0.5)) * (1 - ph(t, a5, a5 + 0.2))));
        if (on) { put('actor', 0.6, 1.4, 0.35, 'happy', { s: Math.max(0.01, U.easeBack(ph(t, a2 + 0.9, a2 + 1.3)) * (1 - ph(t, a5, a5 + 0.2))) });
          if (b === 'a2') { const c = ((t - a2 - 1.3) / 1.5) % 1, k = t < a2 + 1.3 ? 0 : c < 0.45 ? ez(c / 0.45) * 0.0 : c < 0.62 ? ez((c - 0.45) / 0.17) : 1 - ez((c - 0.62) / 0.38); Object.assign(AC.actor, { hoe: k, bow: 0.1 + 0.22 * k, ry: 1.25, x: 0.3 }); }
          if (b === 'a3') { const u = t - A('a3'); S.mask.visible = true; Object.assign(AC.actor, { x: 0.6 + 0.5 * Math.sin(u * 1.5), ry: 0.35 + 0.5 * Math.cos(u * 1.5), ex: 'worried', step: u * 5, sack: 1 }); }
          if (b === 'a4' || b === 'a5') { S.crown.visible = true; Object.assign(AC.actor, { ex: 'giggle', z: 2.05 }); AC.actor.wave = win(t, A('a4') + 1.4, A('a4') + 3.4); spark = 0.3; } }
        [a2 + 0.9, A('a3'), A('a4')].forEach((a, i) => puff(i, 0.6, 1.6, 2.1, a, 1.5));
        /* chariot + linchpin */
        if (b === 'a5') { const car = S.car, u = eo(ph(t, a5 + 0.1, a5 + 1.7)), go = ez(ph(t, a5 + 5.0, a5 + 7.4)); car.visible = true; car.scale.setScalar(0.95); car.position.set(lerp(-7.5, 0.0, u) + go * 3.2, 0, 1.0); const out = ez(ph(t, a5 + 2.6, a5 + 3.1)) * (1 - ez(ph(t, a5 + 3.9, a5 + 4.3))); car.userData.parts.forEach((p, i) => { p.o.scale.setScalar(1); car.userData.set(i, 0, t); }); const pn = car.userData.pin; pn.position.y += 1.0 * out; pn.position.z += 0.25 * out; pn.rotation.z = 0.5 * out; pn.scale.setScalar(1 + 0.6 * out);
          const wb = out * (0.14 + 0.05 * Math.sin(t * 22)); car.userData.wheels[0].rotation.x = wb; car.userData.wheels[0].position.z += 0.18 * out; car.rotation.x = 0.04 * out; car.userData.roll(-(u * 7.5 + go * 3.2) / 0.95); say('pin', [0.75, 3.05, 2.6], a5 + 2.3, a5 + 4.85); spark = out > 0.5 ? 0.4 : 0; }
        say('b1', 'v2', A('a1') + 0.9, A('a1') + 3.1, 0.1, 0.1); say('b2', 'v1', A('a1') + 2.9, E('a1') - 0.2, -0.1, 0.1); say('j1', 'actor', a2 + 1.5, E('a2') - 0.1); say('j2', 'actor', A('a3') + 0.4, E('a3') - 0.1); say('j3', 'actor', A('a4') + 0.4, E('a4') - 0.1, 0, 0.55);
        if (win(t, a5 + 2.21, a5 + 4.81)) AC.bst.v = AC.v1.v = AC.v2.v = false; /* close-up insert: nobody half cut at the frame edge */
        foc(0.2, 2.0, 1.4);
      }

      /* ================= PORCH: grandfather ================= */
      if (pl === 'porch') {
        const p3 = A('p3'), sit = t >= E('p1'); S.boyP.visible = sit; if (!sit) { walk('boy', [5.0, 3.2], [1.7, 1.4], A('p1') - 0.5, A('p1') + 3.0, -0.9, 'giggle', { y: 0.07 }); AC.boy.wave = t > A('p1') + 0.4; }
        else face(S.boyP, b === 'p1' ? 'giggle' : t < p3 + 3.4 ? (t < A('p2') + 1.6 ? 'happy' : 'worried') : 'giggle');
        face(S.gpa, b === 'p2' && t < A('p2') + 4.2 ? 'worried' : b === 'p1' ? 'happy' : 'happy', { wave: false }); if (win(t, A('p2') + 0.8, E('p2'))) KD.armP(S.gpa, 1, { p: [0.4, 1.28, 0.2], d: [-0.35, 1, -0.05], n: [-1, 0, 0] }, ez(ph(t, A('p2') + 0.8, A('p2') + 1.2)) * (1 - ez(ph(t, E('p2') - 0.5, E('p2')))));
        if (t > p3) { const k = ez(ph(t, p3 + 0.1, p3 + 0.7)); KD.pose(S.gpa, { arms2: 'bowl', mix: k }); const kb = ez(ph(t, p3 + 3.1, p3 + 3.6)); KD.pose(S.boyP, { arms2: 'bowl', mix: kb });
          S.gpa.updateMatrixWorld(true); S.boyP.updateMatrixWorld(true); const mid = (c, o) => { c.userData.hand1.getWorldPosition(v); c.userData['hand-1'].getWorldPosition(w); return o.copy(v).add(w).multiplyScalar(0.5); };
          const g0 = mid(S.gpa, new T.Vector3()); const b0 = mid(S.boyP, new T.Vector3()); const br = ph(t, p3 + 1.5, p3 + 1.8), mv = ez(ph(t, p3 + 2.3, p3 + 3.5)), up = ez(ph(t, p3 + 0.2, p3 + 0.8)); const s = 0.95 * up;
          S.crk.visible = S.crkB.visible = up > 0.02; const bs = new T.Vector3(g0.x + 0.2, g0.y + 0.12, g0.z + 0.32); S.crk.position.copy(bs).add(v.set(-0.22 * br, 0.02 * br, 0)); const tg = new T.Vector3(b0.x - 0.05, b0.y + 0.16, b0.z + 0.34); S.crkB.position.copy(bs).add(v.set(0.22 * br, 0, 0)); S.crkB.position.lerp(tg, mv); S.crkB.position.y += 0.55 * Math.sin(PI * mv); S.crkB.position.z += 0.5 * Math.sin(PI * mv); [S.crk, S.crkB].forEach((o) => { o.scale.setScalar(Math.max(0.01, s)); o.lookAt(camera.position); });
          S.hearts.forEach((h, i) => { const q = (t - p3 - 3.8 - i * 0.45) % 2.2; h.visible = false; if (h.visible) { h.position.set(-0.6 + i * 0.5, 3.9 + q * 0.8, 1.0); h.scale.setScalar(Math.max(0.01, 0.34 * Math.sin(Math.min(1, q / 1.9) * PI))); h.lookAt(camera.position); } }); }
        say('hi', 'boy', A('p1') + 0.8, A('p1') + 2.4); say('gname', [-1.2, 4.2, 0.9], A('p2') + 1.4, E('p2') - 0.1); say('give', [-1.2, 4.2, 0.9], p3 + 2.2, p3 + 4.4);
        foc(0.0, 2.3, 1.0);
      }

      /* ---------- apply cast ---------- */
      NAMES.forEach((n) => { const c = Cst[n], a = AC[n], u = c.userData; c.visible = a.v && a.s > 0.02; if (!c.visible) return; if (u.s0 == null) u.s0 = c.scale.x;
        c.scale.setScalar(u.s0 * a.s); c.position.set(a.x, a.y, a.z); c.rotation.set(0, a.ry, 0); KD.rest(c, { seat: a.seat || 'stand', seatY: a.seatY, arms: a.arms || 'hang', step: a.step == null ? null : a.step, nod: a.headX || 0, bow: a.bow || 0 }); u.setExpr(u.o.halo ? 'calm' : EX[a.ex] || a.ex); u.tick(t);
        if (a.wave) wave(c); if (a.raise) KD.armP(c, -1, { p: [-0.74, 1.6, 0.05], d: [-0.12, 1, 0.03], n: [0, 0, 1] }, 1);
        if (a.think) KD.armP(c, -1, { p: [-0.12, 0.95, 0.36], d: [0.1, 1, 0.05], n: [0.2, 0, -1] }, 1);
        if (a.hips) [1, -1].forEach((q) => KD.armP(c, q, { p: [q * 0.46, 0.12, 0.1], d: [-q * 0.6, -0.3, 0.7], n: [-q, 0, 0] }, 1)); if (a.belly) [1, -1].forEach((q) => KD.armP(c, q, { p: [q * 0.24, 0.3, 0.32], d: [-q, -0.1, 0.1], n: [0, 0, -1] }, 1));
        if (a.arm1) { if (n === 'bst') teach(c, a.arm1[2]); else arm(c, 1, a.arm1[0], a.arm1[1], a.arm1[2]); } if (a.arm_1) arm(c, -1, a.arm_1[0], a.arm_1[1], a.arm_1[2]);
        if (a.hoe != null) { const h = S.hoe, k = a.hoe; h.visible = true; h.scale.setScalar(1.2); h.rotation.order = 'YXZ'; const rt = lerp(0.6, 2.35, k); h.rotation.set(rt, a.ry, 0); c.updateMatrixWorld(true); h.position.copy(c.localToWorld(v.set(0, lerp(1.7, 1.95, k) + 0.9 * Math.cos(rt), lerp(0.5, 0.56, k) + 0.9 * Math.sin(rt)))); h.updateMatrixWorld(true); KD.reach(c, -1, h.localToWorld(v.set(-0.07, -0.66, 0)), { d: [1, 0.1, 0.1], n: [0, 0, 1] }, 1); KD.reach(c, 1, h.localToWorld(v.set(0.07, -0.42, 0)), { d: [-1, 0.1, 0.1], n: [0, 0, 1] }, 1); }
        if (a.sack) { KD.armP(c, 1, { p: [0.3, 0.86, 0.3], d: [0, 0.9, -0.5], n: [0, -0.4, -1] }, 1); c.updateMatrixWorld(true); S.sack.visible = true; S.sack.position.copy(c.localToWorld(v.set(0.22, 1.42, -0.78))); S.sack.rotation.y = a.ry + PI; S.sack.scale.setScalar(1.0); }
        c.updateMatrixWorld(true); });
      if (holdPaper) { const c = Cst[holdPaper]; [1, -1].forEach((q) => KD.armP(c, q, { p: [q * 0.5, 0.42, 0.44], d: [-q * 0.35, 0.15, 0.9], n: [-q, 0, 0.3] }, 1)); c.updateMatrixWorld(true); c.userData.hand1.getWorldPosition(v); c.userData['hand-1'].getWorldPosition(w); v.add(w).multiplyScalar(0.5); S.paper.visible = true; S.paper.rotation.order = 'YXZ'; S.paper.position.set(v.x + 0.14 * Math.sin(c.rotation.y), v.y + 0.12, v.z + 0.14 * Math.cos(c.rotation.y)); S.paper.rotation.set(-0.5, c.rotation.y, 0); S.paper.scale.setScalar(0.85); }
      HOLD.forEach(([obj, who, side, o]) => { const c = Cst[who]; if (!c.visible) return; c.userData[side > 0 ? 'hand1' : 'hand-1'].getWorldPosition(w); obj.visible = true; obj.position.set(w.x, w.y + (o.dy || 0), w.z + (o.dz || 0.08)); obj.rotation.y = c.rotation.y; obj.scale.setScalar(o.s || 1); });
      /* bubbles */
      SAY.forEach(([l, who, a, z, dx, dy]) => { const k = popK(a, z); l.visible = k > 0.02; if (!l.visible) return; const bs = l.userData.base; l.scale.set(bs[0] * k, bs[1] * k, 1); if (typeof who === 'string') { const c = Cst[who]; l.position.set(c.position.x + dx, c.position.y + HEAD[who] + dy, c.position.z + 0.2); } else l.position.set(who[0], who[1], who[2]); });
      KC.sparkAt(S.spark, t, spark);
      if (!focSet) F.set(0.5, 2.4, 0.5); S.foc.position.copy(F);
      window.__dbg = { camera, t, b, pl };
    },
    bgAt: (tR) => { const t = Dt(tR), p = place(t), n = nightAt(t); if (/room|class/.test(p)) return KD.SKY[0]; if (p === 'porch') return ['#d9b48a', '#f0cfa0']; if (p === 'andha') return ['#8d927c', '#cdb88e']; const mix = (a, b) => '#' + [1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), n)).toString(16).padStart(2, '0')).join(''); return [mix(KD.SKY[1][0], '#3f4a63'), mix(KD.SKY[1][1], '#6a6a78')]; },
    hud(g, tR, { W }) {
      const t = Dt(tR), b = beatOf(t);
      const pill = (x, y, txt, o) => { o = o || {}; g.font = (o.w || 800) + ' ' + (o.px || 32) + 'px Kanit,sans-serif'; const tw = g.measureText(txt).width, h = (o.px || 32) * 1.7; g.fillStyle = o.bg || 'rgba(255,248,236,.94)'; g.beginPath(); g.roundRect(x, y - h / 2, tw + (o.px || 32) * 1.4, h, h / 2); g.fill(); g.fillStyle = o.fg || '#5a4034'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(txt, x + (o.px || 32) * 0.7, y + 2); return tw + (o.px || 32) * 1.4; };
      g.save();
      if (win(t, A('h1') + 0.3, E('e1'))) { const n = crossN(t), late = t >= A('v1'); KD.line(g, W, late ? lerp(0.72, 1, ph(t, A('v1'), E('e1'))) : n * 0.18); g.font = '600 32px Kanit,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 7; g.strokeStyle = 'rgba(52,34,22,.8)'; g.fillStyle = CB; const s = 'ฉันคือ ______   ตัดไปแล้ว ' + (late ? 4 : n) + ' ใน 4'; g.strokeText(s, 70, 1470); g.fillText(s, 70, 1470); }
      const tg = TAG(t); if (tg) { const soft = tg[0] === 'เรื่องแต่ง'; const x = pill(56, 1365, tg[0], { px: 30, bg: soft ? 'rgba(244,232,208,.9)' : '#8a5426', fg: soft ? '#5a3c22' : '#ffe9bf' }); pill(56 + x + 10, 1365, tg[1], { px: 26, w: 600, bg: 'rgba(244,232,208,.9)', fg: '#5a3c22' }); }
      /* homework card: one answer crossed out */
      CROSS.forEach(([id, txt]) => { if (b !== id) return; const a = cl((t - A(id) - 0.4) / 0.3) * (1 - cl((t - E(id) + 0.75) / 0.3)); if (a <= 0) return; const wd = 600, x0 = (W - wd) / 2, y0 = 452, h = 140; g.save(); g.globalAlpha = a; g.translate(x0 + wd / 2, y0 + h / 2); g.rotate(-0.02); g.translate(-x0 - wd / 2, -y0 - h / 2);
        g.shadowColor = 'rgba(120,70,40,.3)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.fillStyle = '#faf2e0'; g.beginPath(); g.roundRect(x0, y0, wd, h, 18); g.fill(); g.shadowColor = 'transparent'; g.strokeStyle = 'rgba(150,130,100,.45)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x0 + 24, y0 + h - 34); g.lineTo(x0 + wd - 24, y0 + h - 34); g.stroke();
        g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#5a4034'; g.font = '800 64px Kanit,sans-serif'; g.fillText('ฉันคือ', x0 + 40, y0 + h / 2 - 6); const x1 = x0 + 40 + g.measureText('ฉันคือ').width + 30; g.fillStyle = '#3f5f86'; g.fillText(txt, x1, y0 + h / 2 - 6); const tw = g.measureText(txt).width, k = ez(ph(t, xAt(id), xAt(id) + 0.35)); if (k > 0) { g.strokeStyle = RD; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1 - 12, y0 + h / 2 + 4); g.lineTo(x1 - 12 + (tw + 24) * k, y0 + h / 2 + 4 - 14 * k); g.stroke(); } g.restore(); });
      /* the boy's answer */
      if (b === 'e1') { const a = cl((t - A('e1') - 1.0) / 0.35) * (1 - cl((t - E('e1') + 0.3) / 0.3)); if (a > 0) { const x0 = 70, y0 = 500, wd = W - 70 - 150, h = 330; g.globalAlpha = a; g.shadowColor = 'rgba(120,70,40,.3)'; g.shadowBlur = 22; g.shadowOffsetY = 8; g.fillStyle = '#faf2e0'; g.beginPath(); g.roundRect(x0, y0, wd, h, 26); g.fill(); g.shadowColor = 'transparent'; g.textAlign = 'center'; g.textBaseline = 'middle';
        [['"ฉัน คือชื่อที่ใช้เรียกกัน', 60, '#3f5f86', 1.3, 80], ['ส่วนจะเป็นคนแบบไหน', 54, '#5a4034', 2.4, 168], ['อยู่ที่วันนี้ ฉันทำอะไร"', 64, '#a8581c', 3.3, 254]].forEach(([s, px, c, d, dy]) => { g.globalAlpha = a * cl((t - A('e1') - d) / 0.35); g.fillStyle = c; g.font = '800 ' + px + 'px Kanit,sans-serif'; g.fillText(s, x0 + wd / 2, y0 + dy); }); g.globalAlpha = 1; } }
      /* sources, with the closing question */
      if (b === 'q1') { const a = cl((t - A('q1') - 0.6) / 0.4); g.globalAlpha = a; g.fillStyle = 'rgba(250,242,224,.95)'; g.beginPath(); g.roundRect(60, 1392, W - 60 - 150, 150, 26); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#7a4a32'; const cx = 60 + (W - 210) / 2; g.font = '800 30px Kanit,sans-serif'; g.fillText('ที่มา: พระไตรปิฎก', cx, 1424); g.font = '600 28px Kanit,sans-serif'; g.fillText('สัพพาสวสูตร · อนัตตลักขณสูตร · อัสสุตวตาสูตร', cx, 1466); g.fillText('เผณปิณฑูปมสูตร · วชิราสูตร · วาเสฏฐสูตร', cx, 1508); g.globalAlpha = 1; }
      /* recap card */
      if (b === 'e2' || (b === 'q1' && t < A('q1') + 0.4)) {
        const a = cl((t - A('e2')) / 0.4) * (1 - cl((t - A('q1')) / 0.4)), x0 = 60, y0 = 430, wd = W - 60 - 150; g.globalAlpha = a; g.fillStyle = 'rgba(250,242,224,.97)'; g.beginPath(); g.roundRect(x0, y0, wd, 760, 34); g.fill();
        const ROW = [['ชื่อ', 'ซ้ำกันได้ เปลี่ยนได้'], ['ร่างกาย', 'สั่งไม่ให้ป่วยยังไม่ได้'], ['ใจ', 'เปลี่ยนไว เหมือนลิงโหนกิ่งไม้'], ['ขันธ์ 5', 'แกะดูแล้ว ไม่เจอแก่น']];
        ROW.forEach(([s, sub], i) => { const k = cl((t - A('e2') - 0.5 - i * 0.8) / 0.35), y = y0 + 84 + i * 122; g.globalAlpha = a * k; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#3f5f86'; g.font = '800 52px Kanit,sans-serif'; g.fillText(s, x0 + 50, y); const tw = g.measureText(s).width; const q = cl((t - A('e2') - 0.8 - i * 0.8) / 0.25); if (q > 0) { g.strokeStyle = RD; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0 + 42, y + 5); g.lineTo(x0 + 42 + (tw + 16) * q, y - 5); g.stroke(); } g.fillStyle = '#7a4a32'; g.font = '600 34px Kanit,sans-serif'; g.fillText(sub, x0 + 300, y + 2); });
        const k5 = cl((t - A('e2') - 4.2) / 0.4), y5 = y0 + 560; g.globalAlpha = a * k5; g.fillStyle = 'rgba(201,146,63,.2)'; g.beginPath(); g.roundRect(x0 + 24, y5, wd - 48, 168, 28); g.fill(); g.textAlign = 'center'; g.fillStyle = '#a8581c'; g.font = '800 54px Kanit,sans-serif'; g.fillText('การกระทำ = ลิ่มสลักของรถ', x0 + wd / 2, y5 + 58); g.fillStyle = '#5a4034'; g.font = '600 36px Kanit,sans-serif'; g.fillText('เป็นคนแบบไหน ดูที่สิ่งที่ทำ', x0 + wd / 2, y5 + 122); g.globalAlpha = 1; }
      g.restore();
    },
    caps: (() => {
      const cap = (id, lines, o) => Object.assign({ t0: A(id) + 0.2, t1: E(id) - 0.12, y: 300, lines }, o || {});
      const two = (id, s1, a, s2, bb, o) => cap(id, [[s1 * 0.94, [a, CO, 600]], [s2 * 0.94, [bb, CB, 400]]], o);
      const Lc = [
        { t0: 0, t1: E('cover') - 0.3, y: 335, instant: true, lines: [[168, ['ฉันคือใคร?', CO, 800]], [80, ['การบ้านข้อเดียว', CB, 600]], [80, ['ที่ตอบยากที่สุด', CB, 600]]] },
        two('h1', 80, 'ครูให้เติมแค่ช่องเดียว', 62, 'ฉันคือ ______'),
        two('h2', 82, 'ภูมิเขียนชื่อตัวเองลงไป', 60, 'ง่ายจะตาย เสร็จแล้ว!'),
        two('h3', 84, 'พอครูเรียก "ภูมิ!"', 60, 'มีคนยกมือพร้อมกัน 2 คน'),
        two('h4', 78, 'ชื่อซ้ำกันได้ เปลี่ยนก็ได้', 60, 'งั้นชื่อ ก็ยังไม่ใช่ตัวฉัน'),
        two('w1', 70, 'ภูมิเลยถือกระดาษไปถามหลวงตา', 56, 'ท่านอยู่มานาน น่าจะรู้คำตอบ'),
        two('w2', 80, 'หลวงตายิ้ม แต่ยังไม่ตอบ', 58, 'ชวนไปหาคำตอบในพระไตรปิฎกด้วยกัน'),
        two('w3', 80, 'ลองหา "ฉัน" ให้เจอก่อน', 62, 'ว่าอยู่ตรงไหนในตัวเรา'),
        two('k1', 76, 'เริ่มจากร่างกาย', 54, 'พระพุทธเจ้าเคยสอนเรื่องนี้ กับศิษย์ 5 คนแรก'),
        two('k2', 76, 'ถ้าร่างกายเป็นตัวเราจริง', 58, 'เราต้องสั่งได้ ว่าจงเป็นแบบนี้ อย่าเป็นแบบนั้น'),
        two('k3', 80, 'ภูมิเลยลองสั่งร่างกายดู', 60, 'สั่งยังไม่ทันขาดคำ...'),
        two('k4', 80, 'สั่งอะไร ก็ไม่ฟังสักอย่าง', 58, 'ง่วงก็ยังง่วง หิวก็ยังหิว'),
        two('k5', 84, 'สั่งไม่ได้ ก็ไม่ใช่ตัวเรา', 60, 'ขีดทิ้งอีกข้อ: ร่างกาย'),
        two('m1', 78, 'งั้นตัวฉัน ต้องเป็น "ใจ" แน่ ๆ', 58, 'ก็ใจนี่แหละ ที่คิด ที่รู้สึกอยู่'),
        two('m2', 74, 'ท่านเทียบใจ กับลิงในป่าใหญ่', 58, 'จับกิ่งนี้ ปล่อย แล้วคว้ากิ่งใหม่', { y: 270 }),
        two('m3', 80, 'ทั้งกลางวัน ทั้งกลางคืน', 56, 'ดวงหนึ่งเกิดขึ้น ดวงหนึ่งดับไป ไม่เคยหยุด', { y: 270 }),
        two('m4', 72, 'ร่างกายยังอยู่ให้เห็นได้เป็นร้อยปี', 58, 'ใจเปลี่ยนเร็วกว่านั้นเยอะ', { y: 270 }),
        two('m5', 76, 'เกาะอะไรไม่อยู่ แล้วจะเป็นเรายังไง', 60, 'ขีดทิ้งอีกข้อ: ใจ', { y: 270 }),
        two('r1', 76, 'งั้นลองแกะตัวเรา ดูทีละชิ้น', 58, 'พระพุทธเจ้าแบ่งไว้ 5 ส่วน: ขันธ์ 5'),
        two('r2', 80, '"รูป" คือร่างกาย', 56, 'เหมือนก้อนฟองน้ำ ดูใหญ่ แต่ข้างในกลวง'),
        two('r3', 80, '"เวทนา" สุข ทุกข์ เฉย ๆ', 58, 'เหมือนฟองบนผิวน้ำ ผุดแล้วก็แตก'),
        two('r4', 80, '"สัญญา" ความจำได้หมายรู้', 56, 'เหมือนพยับแดด เข้าไปใกล้ กลับไม่มีอะไร'),
        two('r5', 80, '"สังขาร" ความคิดปรุงแต่ง', 56, 'เหมือนต้นกล้วย ลอกกาบจนหมดก็ไม่เจอแก่น'),
        two('r6', 80, '"วิญญาณ" การรับรู้', 58, 'เหมือนมายากล เห็นเต็มตา แต่ไม่ใช่ของจริง'),
        two('r7', 78, 'แกะจนครบ 5 ชิ้น', 56, 'ไม่มีชิ้นไหนชี้ได้เลยว่า "นี่แหละฉัน"', { y: 270 }),
        two('v1', 78, 'อ้าว แล้วที่นั่งอยู่นี่ คือใคร?', 54, 'ภิกษุณีวชิราเคยเจอคำถามนี้ กลางป่าอันธวัน'),
        two('v2', 80, 'มารแอบมาถามให้ใจเสีย', 56, '"ใครสร้างเธอ? คนสร้างอยู่ที่ไหน?"'),
        two('v3', 78, 'ท่านตอบด้วย "รถ" คันหนึ่ง', 56, 'ล้อก็คือล้อ เพลาก็คือเพลา ยังไม่มีรถ', { y: 270 }),
        two('v4', 80, 'พอทุกชิ้นมาประกอบกัน', 62, 'เราถึงเรียกมันว่า "รถ"', { y: 270 }),
        two('v5', 76, 'คนก็เหมือนกัน ขันธ์ 5 มารวมกัน', 58, 'ถึงเรียกว่า "คน" ถึงเรียกว่า "ภูมิ"', { y: 270 }),
        two('v6', 80, 'มารเสียใจ ที่ท่านรู้ทัน', 60, 'แล้วก็หายวับไปตรงนั้นเอง'),
        two('a1', 76, 'ถ้า "ฉัน" เป็นแค่ชื่อเรียก', 60, 'แล้วอะไรบอกว่า ใครเป็นคนแบบไหน?'),
        two('a2', 72, 'พระพุทธเจ้าตอบว่า ดูที่การกระทำ', 60, 'ทำนาเลี้ยงชีพ ก็เป็นชาวนา'),
        two('a3', 84, 'ลักขโมย ก็เป็นโจร', 60, 'ไม่เกี่ยวว่าเกิดมาในบ้านไหน'),
        two('a4', 78, 'ปกครองบ้านเมือง ก็เป็นพระราชา', 60, 'เป็นเพราะทำ ไม่ใช่เพราะเกิด'),
        two('a5', 74, 'กรรม เหมือนลิ่มสลักของรถ', 54, 'ชิ้นนิดเดียว แต่ยึดทั้งคันให้วิ่งต่อไปได้'),
        two('p1', 80, 'เย็นนั้น ภูมิไปหาปู่', 58, 'ปู่อายุมากแล้ว เริ่มหลงลืม'),
        two('p2', 80, 'ปู่มองหน้าภูมิอยู่นาน', 62, 'แล้วก็นึกชื่อหลานไม่ออก'),
        two('p3', 78, 'แต่พอหยิบขนมขึ้นมา', 58, 'ปู่ก็หักชิ้นใหญ่ให้ภูมิ เหมือนทุกครั้ง'),
        two('p4', 84, 'ชื่อ หายไปแล้ว', 58, 'แต่ความใจดีที่ปู่ทำมาทั้งชีวิต ยังอยู่'),
        two('t1', 76, 'หาจนทั่วแล้ว ไม่เจอสักชิ้น', 58, 'ยิ่งคิด ก็ยิ่งมีคำถามวนไปวนมา'),
        two('t2', 72, 'งั้นมาถามเรื่องที่หาคำตอบได้ดีกว่า', 58, '4 ข้อนี้ พระพุทธเจ้าตอบไว้ครบ'),
        two('t3', 84, 'นี่แหละ อริยสัจ 4', 60, 'ทางออกจากทุกข์ อยู่ใน 4 ข้อนี้'),
        cap('e1', [[80, ['ภูมิเติมช่องว่างใหม่', CO, 600]]], { y: 330 }),
        cap('e2', [[80, ['หา "ฉัน" ไม่เจอในนี้', CO, 600]]], { y: 310 }),
        cap('q1', [[66, ['ถ้าห้ามตอบชื่อกับอาชีพ', CB, 400]], [80, ['คุณคือคนที่ทำอะไร?', CO, 600]], [52, ['คอมเมนต์บอกกันหน่อย', CB, 400]]]),
      ];
      return Lc.map((c) => Object.assign({}, c, { t0: Rt(c.t0), t1: Rt(c.t1) }));
    })(),
    trans: SW.map(([x, , ty], i) => ({ t: Rt(x) - (i ? 0.5 : 0.4), dur: i ? 1.0 : 0.8, type: ty, color: '#d9c39a' })),
    audio: (() => {
      const a = [[0.15, 'chime'], [0.5, 'twinkle']], p = (id, d, s, o) => a.push([A(id) + d, s].concat(o ? [o] : []));
      SW.forEach(([x]) => a.push([x - 0.5, 'glide', { dur: 1 }]));
      p('h1', 0.8, 'paper'); p('h1', 2.2, 'pop'); p('h2', 1.2, 'scratch'); p('h2', 2.2, 'chime'); p('h3', 0.5, 'pop'); p('h3', 1.8, 'pop'); p('h3', 1.95, 'pop'); p('h3', 3.6, 'bubble');
      CROSS.forEach(([id]) => { p(id, 0.4, 'paper'); p(id, 1.3, 'scratch'); });
      p('w1', 3.0, 'pop'); p('w2', 0.5, 'pop'); p('w2', 1.6, 'bell'); p('w3', 2.4, 'shimmer');
      p('k1', 0.4, 'bell'); p('k1', 1.6, 'pop'); p('k2', 0.6, 'soft'); p('k3', 0.4, 'pop'); p('k3', 2.7, 'sneeze'); p('k4', 0.2, 'pop'); p('k4', 1.4, 'bubble'); p('k4', 3.0, 'pop'); p('k4', 4.3, 'bubble');
      p('m1', 1.0, 'pop'); for (let t = A('m1') + 0.4; t < E('m5') - 0.8; t += 1.9) a.push([t, 'leafy']); p('m2', 0.8, 'pop'); for (let i = 0; i < 4; i++) p('m3', 0.1 + i * 1.45, 'pop'); p('m3', 1.1, 'soft'); p('m3', 3.5, 'soft'); p('m4', 0.5, 'pop'); p('m4', 2.2, 'pop');
      p('r1', 0.5, 'water'); p('r2', 0.3, 'water'); p('r2', 1.1, 'pop'); for (let i = 0; i < 6; i++) p('r2', 3.3 + i * 0.28, 'bubble'); p('r3', 0.5, 'pop'); for (let i = 0; i < 3; i++) p('r3', 0.3 + 1.65 * i + 1.19, 'bubble'); p('r4', 0.6, 'shimmer'); p('r4', 3.9, 'pop'); p('r5', 0.5, 'pop'); p('r5', 1.3, 'wood'); for (let i = 0; i < 4; i++) p('r5', 2.0 + i * 0.62, 'paper'); p('r5', 4.6, 'pop'); p('r6', 0.5, 'pop'); for (let i = 0; i < 3; i++) p('r6', 1.2 + i * 0.45, 'twinkle'); p('r6', 3.5, 'soft'); p('r6', 4.1, 'pop'); for (let i = 0; i < 5; i++) p('r7', 2.4 + i * 0.4, 'bubble');
      p('v1', 1.2, 'bell'); p('v2', 1.8, 'pop'); p('v3', 0.3, 'pop'); for (let i = 0; i < 7; i++) { p('v3', 0.4 + i * 0.22, 'soft'); p('v4', 0.35 + i * 0.17, 'wood'); } p('v4', 2.0, 'chime'); for (let i = 0; i < 5; i++) p('v5', 2.0 + i * 0.22, 'bubble'); p('v5', 3.0, 'chime'); p('v5', 3.4, 'pop'); p('v6', 0.4, 'pop'); p('v6', 2.7, 'soft'); p('v6', 3.2, 'twinkle');
      p('a1', 0.9, 'pop'); p('a1', 2.9, 'pop'); p('a2', 0.95, 'soft'); p('a2', 1.5, 'pop'); for (let i = 0; i < 2; i++) p('a2', 2.4 + i * 1.5, 'wood'); p('a3', 0.0, 'soft'); p('a3', 0.4, 'pop'); p('a4', 0.0, 'soft'); p('a4', 0.4, 'bell'); p('a5', 1.5, 'wood'); p('a5', 2.6, 'soft'); p('a5', 4.2, 'wood'); p('a5', 4.35, 'chime');
      p('p1', 0.8, 'pop'); p('p2', 1.4, 'pop'); p('p3', 0.3, 'paper'); p('p3', 1.55, 'wood'); p('p3', 2.2, 'pop'); p('p3', 3.8, 'twinkle'); p('p4', 1.6, 'shimmer');
      for (let i = 0; i < 4; i++) { p('t1', 0.4 + i * 0.35, 'pop'); p('t2', 0.9 + i * 0.95, 'tok'); } p('t3', 0.4, 'bell'); p('t3', 0.8, 'pop');
      p('e1', 1.0, 'paper'); p('e1', 1.4, 'scratch'); p('e1', 3.3, 'chime'); for (let i = 0; i < 4; i++) p('e2', 0.8 + i * 0.8, 'scratch'); p('e2', 4.3, 'shimmer'); p('q1', 0.3, 'chime');
      const SOFT = { pop: 'soft', bubble: 'soft', tok: 'soft', twinkle: 'shimmer' }; a.forEach((x) => { x[1] = SOFT[x[1]] || x[1]; });
      return a.map((x) => [Rt(x[0])].concat(x.slice(1)));
    })(),
    bed: (() => { const M = CK.MUSIC, seq = [[0.2, 'WARM'], [swAt(1), 'WARM'], [swAt(2), 'WARM'], [swAt(3), 'NIGHT'], [swAt(4), 'WARM'], [swAt(5), 'NIGHT'], [A('v4'), 'WARM'], [swAt(6), 'WARM'], [swAt(7), 'WARM'], [A('p2'), 'NIGHT'], [A('p3') + 1.5, 'HOPE'], [swAt(8), 'WARM'], [swAt(9), 'HOPE']]; return [VE.voiceBed(VOICE)].concat(seq.map(([t0, m], i) => CK.musicBed(Rt(t0 + (i ? 0.1 : 0)), Rt(i + 1 < seq.length ? seq[i + 1][0] : E('q1')), M[m]))); })(),
  });
})();
