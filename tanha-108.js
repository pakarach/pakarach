/* RuNgee cute clay — "ตัณหาทุกแบบ: ตัณหา 108" (series พุทธวิธี), ~4:35.
   Build: node build.js tanha-108.js tanha-108.html --kit fact,clay,cute
   Sources: AN 4.199 ตัณหาสูตร (108 ตัณหาวิจริต); SN 56.11 ธัมมจักกัปปวัตตนสูตร (3 ตัณหา); DN 22 มหาสติปัฏฐานสูตร (ตัณหา 6 หมวด);
   Visuddhimagga XVII.233-235 (6 x 3 x 2 x 3 = 108, อรรถกถา); Dhp 186-187 + DhA XIV.5 + Ja 258 (มันธาตุ, อรรถกถา); SN 51.15 (อุณณาภพราหมณ์);
   Joya no Kane (108 strikes, Japan). Sets (all at the origin, one visible at a time): ROOM, BELL, STREET, CLASS, MON (monastery / Ghositarama), PALACE, HEAV1, HEAV2, GARDEN. */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, P = KC.pal, O = P.orange, BR = P.brown, GR = '#4f9e36', GD = '#d9961a';
  const cl = U.clamp, ez = U.easeIO, eo = U.easeOut, win = (t, a, b) => t >= a && t < b, ph = (t, a, b) => cl((t - a) / (b - a));

  /* ---------- beats (design seconds); voice-over grows them later ---------- */
  const SPAN = [['cover', 3.0], ['h1', 5.4], ['h2', 5.2], ['h3', 5.6], ['h4', 5.6],
    ['a1', 5.4], ['a2', 5.6],
    ['b1', 5.8], ['b2', 5.6], ['b3', 5.4], ['b4', 5.8], ['b5', 5.4], ['b6', 5.6], ['b7', 5.2], ['b8', 4.8],
    ['c1', 5.8], ['c2', 5.8], ['c3', 6.0], ['c4', 6.0], ['c5', 5.6], ['c6', 4.8],
    ['d1', 6.0], ['d2', 6.4], ['d3', 6.4], ['d4', 5.4], ['d5', 6.6], ['d6', 5.0],
    ['e1', 6.2], ['e2', 6.6], ['e3', 5.0],
    ['f1', 6.4], ['f2', 6.4], ['f3', 6.0], ['f4', 6.0], ['f5', 6.4], ['f6', 5.6], ['f7', 6.4], ['f8', 6.8],
    ['g1', 6.0], ['g2', 5.8], ['g3', 6.2], ['g4', 6.8], ['g5', 6.0],
    ['k1', 6.0], ['k2', 5.8], ['k3', 9.0], ['k4', 8.6], ['end', 1.5]];
  const D0 = {}, D1 = {}; let acc = 0; SPAN.forEach(([id, d]) => { D0[id] = acc; acc += d; D1[id] = acc; }); const DDUR = acc;
  const A = (id) => D0[id], E = (id) => D1[id];
  const VO = window.DATA && DATA.vo;
  const B = VE.beats(SPAN.map((x) => x.slice()), VO);
  const RS = SPAN.map(([id]) => [D0[id], D1[id], B.at(id), B.end(id)]);
  const Rt = (d) => { for (const [a, b, r0, r1] of RS) if (d <= b) return r0 + (r1 - r0) * cl((d - a) / (b - a)); return B.DUR; };
  const Dt = (t) => { for (const [a, b, r0, r1] of RS) if (t <= r1) return a + (b - a) * cl((t - r0) / (r1 - r0)); return DDUR; };
  const VOICE = VE.voice(VO, B);
  const beatOf = (t) => { for (const [id] of SPAN) if (t < D1[id]) return id; return 'end'; };

  /* ---------- places: [design switch time (mid of transition), place, transition] ---------- */
  const SW = [[E('cover') - 0.5, 'BELL', 'iris'], [E('h4') - 0.5, 'ROOM', 'iris'], [E('a2') - 0.5, 'ROOM', 'fade'], [E('b3') - 0.5, 'STREET', 'iris'], [E('b8') - 0.5, 'CLASS', 'iris'],
    [E('c6') - 0.5, 'NIGHT', 'fade'], [E('d6') - 0.5, 'MON', 'iris'], [E('e3') - 0.5, 'PALACE', 'fade'], [E('f2') - 0.5, 'HEAV1', 'iris'], [E('f3') - 0.5, 'HEAV2', 'iris'],
    [E('f6') - 0.5, 'GARDEN', 'flash'], [E('f7') - 0.5, 'MON', 'iris'], [E('f8') - 0.5, 'GHOS', 'fade'], [E('g5') - 0.5, 'NIGHT', 'iris']];
  const place = (t) => { let p = 'ROOM'; for (const [s, pl] of SW) if (t >= s) p = pl; return p; };
  const SETOF = { ROOM: 'room', NIGHT: 'room', BELL: 'bell', STREET: 'street', CLASS: 'class', MON: 'mon', GHOS: 'mon', PALACE: 'palace', HEAV1: 'h1', HEAV2: 'h2', GARDEN: 'garden' };
  const swAt = (i) => SW[i][0];

  /* ---------- camera (keys never span a cut) ---------- */
  const C = (t, az, el, d, lk, fov) => ({ t, pos: KC.cam(az, el, d, lk), look: lk, fov: fov || 30 });
  const CAM = [];
  const seg = (t0, t1, keys) => { keys.forEach(([u, az, el, d, lk]) => CAM.push(C(t0 + (t1 - t0) * u, az, el, d, lk))); };
  const S0 = (i) => swAt(i) + 0.02, S1 = (i) => swAt(i) - 0.02;
  seg(0, S1(0), [[0, 0.5, 0.36, 24, [0.4, 3.4, 1.4]], [1, 0.52, 0.37, 25, [0.4, 3.4, 1.4]]]); // cover (room)
  seg(S0(0), S1(1), [[0, 0.44, 0.34, 28, [-0.6, 3.0, -0.6]], [0.3, 0.48, 0.35, 27, [-0.8, 3.0, -0.8]], [0.55, 0.5, 0.38, 30, [-0.8, 3.8, -0.8]], [0.75, 0.54, 0.4, 31, [-0.2, 3.4, -0.2]], [1, 0.56, 0.4, 30, [0.6, 2.6, 0.8]]]); // bell
  seg(S0(1), S1(2), [[0, 0.5, 0.36, 25, [0.4, 2.6, -0.8]], [1, 0.46, 0.35, 24, [0.4, 2.6, -1.0]]]); // room a1-a2
  seg(S0(2), S1(3), [[0, 0.56, 0.4, 27, [2.6, 2.4, 0.4]], [0.3, 0.54, 0.39, 27, [2.4, 2.4, 0.4]], [0.36, 0.5, 0.36, 26, [1.2, 2.8, 0.6]], [0.68, 0.46, 0.36, 26, [1.0, 2.9, 0.6]], [1, 0.5, 0.37, 27, [1.0, 2.9, 0.6]]]); // room b1-b3
  seg(S0(3), S1(4), [[0, 0.44, 0.36, 27, [-1.2, 2.6, -1.0]], [0.22, 0.46, 0.36, 26, [-0.4, 2.6, -1.2]], [0.4, 0.52, 0.37, 26, [2.2, 2.6, -1.2]], [0.58, 0.5, 0.37, 27, [1.2, 2.8, -0.2]], [0.8, 0.5, 0.38, 29, [0.8, 3.0, 0.2]], [1, 0.52, 0.39, 30, [0.8, 3.1, 0.2]]]); // street
  seg(S0(4), S1(5), [[0, 0.46, 0.36, 30, [-0.6, 3.6, -0.6]], [0.2, 0.44, 0.35, 29, [0.2, 3.0, 1.4]], [0.62, 0.48, 0.36, 29, [0.0, 3.0, 1.2]], [0.8, 0.42, 0.36, 30, [-0.8, 3.6, -0.6]], [1, 0.42, 0.36, 30, [-0.8, 3.6, -0.6]]]); // class
  seg(S0(5), S1(6), [[0, 0.52, 0.38, 29, [0.0, 3.0, 0.0]], [0.18, 0.48, 0.36, 27, [-1.2, 3.0, -1.4]], [0.36, 0.5, 0.37, 27, [-0.4, 3.0, 0.0]], [0.6, 0.52, 0.38, 29, [0.2, 3.4, 0.2]], [1, 0.48, 0.36, 26, [0.8, 2.8, 0.4]]]); // night
  seg(S0(6), S1(7), [[0, 0.5, 0.33, 28, [0.0, 1.9, -0.6]], [0.5, 0.46, 0.32, 27, [0.6, 1.7, 0.2]], [1, 0.42, 0.32, 27, [-0.2, 1.9, -0.8]]]); // monastery
  seg(S0(7), S1(8), [[0, 0.5, 0.36, 30, [0, 3.0, -0.6]], [0.5, 0.46, 0.35, 28, [0, 2.8, -0.4]], [1, 0.42, 0.34, 27, [0, 2.6, -0.4]]]); // palace
  seg(S0(8), S1(9), [[0, 0.5, 0.4, 31, [0, 2.6, -0.4]], [1, 0.46, 0.38, 30, [0, 2.4, -0.4]]]); // heaven 1
  seg(S0(9), S1(10), [[0, 0.52, 0.38, 29, [0, 2.6, -0.6]], [0.5, 0.48, 0.36, 28, [0, 2.6, -0.6]], [0.8, 0.5, 0.37, 27, [-0.8, 2.6, -0.6]], [1, 0.46, 0.36, 26, [-0.8, 2.4, -0.4]]]); // heaven 2
  seg(S0(10), S1(11), [[0, 0.46, 0.42, 26, [0.2, 1.4, 0.6]], [1, 0.52, 0.4, 28, [0.2, 1.6, 0.4]]]); // garden
  seg(S0(11), S1(12), [[0, 0.44, 0.32, 27, [-0.2, 1.9, -0.6]], [1, 0.5, 0.33, 29, [0.0, 2.1, -0.4]]]); // monastery: verse
  seg(S0(12), S1(13), [[0, 0.56, 0.36, 30, [1.6, 2.0, 0.4]], [0.3, 0.5, 0.33, 28, [0.0, 1.9, -1.4]], [0.6, 0.56, 0.36, 30, [1.8, 2.0, 0.4]], [1, 0.48, 0.33, 28, [0.0, 1.9, -1.4]]]); // Ghositarama
  seg(S0(13), DDUR, [[0, 0.44, 0.36, 26, [-3.0, 2.8, 0.0]], [0.3, 0.46, 0.36, 27, [-2.6, 2.8, 0.2]], [0.55, 0.5, 0.38, 30, [-0.6, 3.2, 0.6]], [1, 0.54, 0.4, 32, [-0.4, 3.4, 0.6]]]); // night ending

  /* ---------- tanha counter (0..108) ---------- */
  const CNT = () => [[0, 0], [A('b1') + 1.2, 1], [A('b2') + 1.6, 2], [A('b3') + 1.0, 3], [A('b4') + 1.6, 4], [A('b5') + 1.6, 5], [A('b6') + 1.4, 6], [A('c5') + 0.8, 18], [A('d2') + 3.0, 36], [A('d4') + 0.5, 108]];
  const cnt = (t) => { const K = CNT(); let v = 0; for (let i = 0; i < K.length; i++) { const [a, x] = K[i]; if (t >= a) { const p = i ? K[i - 1][1] : 0; v = Math.round(U.lerp(p, x, eo(ph(t, a, a + 0.9)))); } } return v; };
  const bellN = (t) => t < A('h1') + 0.6 ? 0 : t < A('h2') ? Math.min(3, 1 + Math.floor((t - A('h1') - 0.6) / 1.6)) : t < A('h3') + 0.8 ? Math.min(107, 3 + Math.floor(104 * eo(ph(t, A('h2'), A('h3') + 0.6)))) : 108;
  const sakkaN = (t) => t < A('f5') + 0.4 ? 1 : Math.min(36, 1 + Math.floor(35 * ez(ph(t, A('f5') + 0.4, E('f5') - 0.8))));
  const DOORS = ['ตา', 'หู', 'จมูก', 'ลิ้น', 'กาย', 'ใจ'], DOOR_AT = () => [A('b2') + 1.6, A('b3') + 1.0, A('b4') + 1.6, A('b5') + 1.6, A('b1') + 1.2, A('b6') + 1.4];

  /* ---------- source tags ---------- */
  const TAG = (t) => {
    const b = beatOf(t);
    if (b === 'h1' || b === 'h2') return ['เรื่องจริงยุคนี้', 'ประเพณีญี่ปุ่น โจยะโนะคาเนะ'];
    if (b === 'h3' || b === 'd5') return ['พระไตรปิฎก', 'ตัณหาสูตร อํ.จตุกฺก. 199'];
    if (b === 'h4') return ['อรรถกถา', 'ธรรมบท · มันธาตุชาดก'];
    if (b === 'a1' || b === 'a2') return ['คำบาลี', 'ตัณหา = ความกระหาย'];
    if (/^b[1-6]$/.test(b) || b === 'k1' || b === 'k2') return ['เรื่องสมมติ', 'ภาพจำลอง'];
    if (b === 'b7' || b === 'b8') return ['พระไตรปิฎก', 'ตัณหา 6 หมวด · มหาสติปัฏฐานสูตร'];
    if (/^c[1-4]$/.test(b)) return ['พระไตรปิฎก', 'ธัมมจักกัปปวัตตนสูตร · ความหมายแบบง่าย'];
    if (b === 'c5' || b === 'c6' || /^d[2-4]$/.test(b)) return ['อรรถกถา', 'วิสุทธิมรรค'];
    if (/^f[3-5]$/.test(b)) return ['อรรถกถา', 'ภาพจำลองตามคติความเชื่อ'];
    if (/^e|^f[1267]$/.test(b)) return ['อรรถกถา', 'อรรถกถาธรรมบท · มันธาตุชาดก'];
    if (b === 'f8') return ['พระไตรปิฎก', 'ขุ.ธ. ธรรมบท ข้อ 186'];
    if (/^g/.test(b)) return ['พระไตรปิฎก', 'อุณณาภพราหมณสูตร สํ.ม. 51.15'];
    return null;
  };
  const BANNER = (t) => { const b = beatOf(t); if (b === 'd1') return ['อรรถกถา', 'คัมภีร์วิสุทธิมรรค ราว พ.ศ. 1000 (หลังพุทธกาล)', A('d1')]; if (b === 'e1') return ['อรรถกถา', 'อรรถกถาธรรมบท · เรื่องเล่าประกอบคาถา', A('e1')]; return null; };

  let ST = null;
  VE.run({
    DUR: B.DUR, file: 'tanha-108', title: 'ตัณหาทุกแบบ ตัณหา 108', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'พุทธวิธี', color: '#2ee6c5', icon: 'globe', bg: ['#0f1630', '#1b2a55'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
    capStyle: KC.CAP, vignette: KC.VIGNETTE,
    post: KC.post(KC.focusOn((S) => S.foc, 0)),
    setup({ scene, renderer }) {
      FK.softSfx(); KC.seed(108);
      const AU = VE.audio, R = VE.registerSfx;
      R('gong', (t) => { AU.tone(t, 196, 2.2, { vol: 0.03, rel: 2.0 }); AU.tone(t, 294, 1.6, { vol: 0.016, rel: 1.4 }); AU.tone(t, 392, 1.0, { vol: 0.01, rel: 0.9 }); });
      R('coin', (t) => { AU.tone(t, 1320, 0.08, { vol: 0.03, rel: 0.06 }); AU.tone(t + 0.07, 1760, 0.12, { vol: 0.025, rel: 0.1 }); });
      R('ring', (t) => { for (let i = 0; i < 8; i++) AU.tone(t + i * 0.09, i % 2 ? 1568 : 1319, 0.06, { vol: 0.022, rel: 0.05 }); });
      R('sip', (t) => AU.noise(t, 0.25, { type: 'bandpass', f: 1400, f2: 900, q: 2, vol: 0.02 }));
      R('poof', (t) => AU.noise(t, 0.3, { type: 'bandpass', f: 1200, f2: 700, q: 0.8, vol: 0.03 }));
      const L = KC.lights(T, scene, renderer); const S = { L };
      const add = (o, x, y, z, ry, par) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; (par || scene).add(o); return o; };
      const lab = (txt, o) => { const l = KC.label(T, txt, o); l.visible = false; scene.add(l); return l; };
      const crownOn = (ch, s, c) => { const k = KC.crown(T, c); k.scale.setScalar(s || 0.9); k.position.set(0, 0.66, -0.02); ch.userData.head.add(k); return k; };
      const SETS = S.SETS = {};
      /* ===== ROOM (girl's bedroom; also the night set) ===== */
      const room = KC.room(T); SETS.room = room;
      add(KC.rug(T, 2.4, '#ffd5e1'), 0.4, 0, 1.4, 0, room.g);
      add(KC.bed(T), 3.3, 0, 0.0, 0, room.g);
      add(KC.nightstand(T), 1.3, 0, -2.4, 0, room.g);
      S.glass = add(KC.glass(T), 1.1, 1.1, -2.2, 0, room.g); S.glass.scale.setScalar(1.4);
      S.lamp = add(KC.toro(T), 1.6, 1.1, -2.65, 0, room.g); S.lamp.scale.setScalar(0.45);
      S.alarm = add(KC.alarm(T), 1.6, 1.1, -2.0, 0.4, room.g); S.alarm.scale.setScalar(0.7);
      add(KC.desk(T), -4.1, 0, -0.6, 0, room.g); add(KC.chair(T), -2.8, 0, -0.4, -PI / 2 + 0.3, room.g);
      S.notebook = add(KC.notebook(T, '#ff9fb2'), -4.0, 1.71, -0.4, PI / 2, room.g);
      [['#7aa7e8', 0.16], ['#ff8a65', 0.14], ['#ffd166', 0.15]].forEach(([c, w], i) => add(KC.book(T, c, w, 0.7, 0.55), -4.4, 1.71 + 0.35, -1.9 + i * 0.18, PI / 2, room.g));
      S.mirror = add(KC.mirror(T, 1.8, 2.6), -2.0, 3.3, -4.95, 0, room.g);
      add(KC.plant(T, 0.9), -3.6, 0, -4.2, 0, room.g);
      S.moon = add(KC.moon(T, 0.9), -10, 6.5, -1.4, 0, room.g);
      S.cat = add(KC.cast(T, 'cat'), -2.4, 0, 2.6, 0.9, room.g); S.cat.scale.setScalar(1.1);
      S.blanket = add(KC.blanket(T, '#c9dcff', 2.4, 0.3, 2.2), 3.3, 1.62, 1.0, 0, room.g); S.blanket.visible = false;
      /* ===== BELL (Japanese temple, New Year's Eve) ===== */
      const bell = KC.bellSet(T); SETS.bell = bell; bell.g.rotation.y = 0.5;
      S.jmonk = add(KC.thumbs(T, KC.monk(T, { robe: '#555c78', robe2: '#42485f', scale: 1.28 }), '#efc09a'), 2.5, 0, 0.7, -1.2, bell.g);
      S.snow = KC.snow(T, scene, 70, [-6, 6, 0.1, 10, -5, 5]);
      S.fallCrown = add(KC.crown(T), 0.6, 9, 2.4, 0, bell.g); S.fallCrown.scale.setScalar(1.4);
      /* ===== STREET ===== */
      const street = KC.streetSet(T); SETS.street = street;
      /* ===== CLASS ===== */
      const cls = KC.classSet(T); SETS.class = cls;
      S.board = cls.board;
      S.boy = add(KC.cast(T, 'boy', { top: '#ffffff', bottom: '#3f5590' }), 2.6, 0, 3.4, -0.7, cls.g);
      S.exam = add(KC.book(T, '#ffffff', 1.0, 0.06, 0.75), -2.6, 1.21, 1.4, 0.2, cls.g);
      /* ===== MONASTERY (DhA frame story) / GHOSITARAMA (SN 51.15) ===== */
      const mon = KC.monasterySet(T); SETS.mon = mon;
      const [sx, sy, sz] = mon.sala;
      S.lotus = add(KC.lotus(T, 0.85), sx, sy, sz - 0.3, 0, mon.g);
      S.bd = add(KC.thumbs(T, KC.seated(T, KC.buddha(T), { robe: '#e98a2e' }), '#f2c45a'), sx, sy + 0.36, sz - 0.3, 0.35, mon.g);
      S.ananda = add(KC.thumbs(T, KC.seated(T, KC.monk(T, { scale: 1.3 }), { robe: '#e8913a' }), '#efc09a'), sx, sy, sz - 0.3, 0.35, mon.g);
      S.ymonk = add(KC.thumbs(T, KC.monk(T, { scale: 1.2 }), '#efc09a'), 2.3, 0, 0.5, -0.55, mon.g);
      S.brahmin = add(KC.cast(T, 'grandpa', { bald: false, hair: '#f3f0ea', bangs: 'none', bun: true, glasses: false, mustache: '#f3f0ea', brow: '#f3f0ea', top: '#fff8ec', inner: '#fff3e0', bottom: '#f6ead2', shoes: '#c98a5a' }), 5.0, 0, 2.4, -1.2, mon.g);
      S.pouch = add(KC.basket(T, '#e0b07a'), 2.4, 0, 1.6, 0, mon.g); S.pouch.scale.setScalar(0.45);
      S.pebbles = []; for (let i = 0; i < 14; i++) { const s = KC.rock(T, 0.16); s.position.set(2.6 + (i % 4) * 0.28 - 0.4, 0.08, 2.6 + Math.floor(i / 4) * 0.28); mon.g.add(s); S.pebbles.push(s); }
      S.pebTags = ['กิน 50', 'วัว 24', 'ไถ', 'เมล็ด'].map((s) => lab(s, { px: 48, h: 0.48, color: BR }));
      /* ===== PALACE (Mandhata) ===== */
      const pal = KC.palaceSet(T); SETS.palace = pal;
      const kingOpt = { top: '#ffd166', bottom: '#e8463c', longSleeve: true, hair: '#3b2a22', mustache: '#3b2a22', brow: '#3b2a22', inner: '#fff3e0' };
      const mkKing = (par, x, y, z) => { const k = add(KC.cast(T, 'dad', kingOpt), x, y, z, 0, par); crownOn(k, 0.95); return k; };
      S.king1 = mkKing(pal.g, 0, pal.throne[1] - 0.4 * 1.38, pal.throne[2] + 0.15); KC.legsForward(T, S.king1, { pants: '#e8463c', shoes: '#ffc94a', len: 1.0, drop: 0.35 });
      S.court = [add(KC.cast(T, 'mom', { top: '#9fdcc0', bottom: '#fff6e8' }), -3.4, 0, 1.4, 0.7, pal.g), add(KC.cast(T, 'dad', { top: '#c9a6ff', bottom: '#fff6e8' }), 3.4, 0, 1.4, -0.7, pal.g)];
      S.gems = []; const GC = ['#ff6f91', '#7aa7e8', '#ffd166', '#7cc95c', '#c9a6ff', '#ff8a65', '#9fe3ff'];
      for (let i = 0; i < 90; i++) { const gm = KC.gem(T, GC[i % 7]); const a = KC.rnd() * PI * 2, r = 0.8 + KC.rnd() * 4.2; gm.userData = { x: Math.cos(a) * r, z: 1.2 + Math.sin(a) * r * 0.7, d: KC.rnd() * 3.2, sp: 6 + KC.rnd() * 3, ry: KC.rnd() * 6, y0: 0.18 + 0.12 * Math.floor(i / 30) }; gm.visible = false; pal.g.add(gm); S.gems.push(gm); }
      /* ===== HEAVEN 1 (Catumaharajika) ===== */
      const h1 = KC.cloudSet(T, { four: true }); SETS.h1 = h1;
      S.king2 = mkKing(h1.g, 0, h1.seatY - 0.4 * 1.38, -0.65); KC.legsForward(T, S.king2, { pants: '#e8463c', shoes: '#ffc94a', len: 1.0, drop: 0.35 });
      S.four = h1.four.map(([x, z], i) => { const c = ['#7aa7e8', '#ff8a65', '#c9a6ff', '#7cc95c'][i]; const k = add(KC.cast(T, 'dad', { top: c, bottom: '#fff6e8', longSleeve: true, hair: '#2f2a26', mustache: '#2f2a26' }), x * 0.8, 0, z * 0.8 + 0.6, Math.atan2(-x, -z + 1) * 0.6, h1.g); crownOn(k, 0.75, '#fff1b8'); return k; });
      S.h1spark = KC.sparkles(T, scene, 22, [-5, 5, 1, 7, -4, 3]);
      /* ===== HEAVEN 2 (Tavatimsa) ===== */
      const h2 = KC.cloudSet(T, { palace: true }); SETS.h2 = h2;
      const [t1x, , t1z] = [h2.thrones[0].position.x, 0, h2.thrones[0].position.z], t2x = h2.thrones[1].position.x;
      S.king3 = mkKing(h2.g, t1x, h2.seatY - 0.4 * 1.38, t1z + 0.15); KC.legsForward(T, S.king3, { pants: '#e8463c', shoes: '#ffc94a', len: 1.0, drop: 0.35 });
      S.king3.userData.hairMats = []; S.king3.traverse((m) => { if (m.isMesh && m.material && m.material.color && m.material.color.getHexString() === '3b2a22') S.king3.userData.hairMats.push(m.material); });
      S.sakka = add(KC.cast(T, 'dad', { skin: '#a9dcb5', top: '#fff6e8', bottom: '#ffd166', longSleeve: true, hair: '#2f3a4a', brow: '#2f3a4a', inner: '#ffd166' }), t2x, h2.seatY - 0.4 * 1.38, t1z + 0.15, 0, h2.g);
      crownOn(S.sakka, 1.05, '#ffe08a'); KC.legsForward(T, S.sakka, { pants: '#ffd166', shoes: '#ffc94a', len: 1.0, drop: 0.35 });
      S.h2spark = KC.sparkles(T, scene, 26, [-5, 5, 1, 8, -4, 3]);
      S.thought = lab('ถ้าได้ครองคนเดียว...', { px: 50, h: 0.62, tail: true, color: BR });
      /* ===== GARDEN (fall) ===== */
      const gar = KC.gardenSet(T); SETS.garden = gar;
      S.liePiv = add(new T.Group(), 0.6, 0.0, 0.8, -1.2, gar.g);
      S.king4 = KC.cast(T, 'dad', Object.assign({}, kingOpt, { hair: '#e8e4de', mustache: '#e8e4de', brow: '#e8e4de', top: '#f6dfa0' })); S.king4.rotation.x = -PI / 2; S.king4.position.set(0, 0.62, 0); S.liePiv.add(S.king4);
      S.crown4 = add(KC.crown(T), -1.4, 0.0, 2.0, 0.4, gar.g); S.crown4.rotation.z = 1.2; S.crown4.scale.setScalar(1.1);
      S.petals = []; for (let i = 0; i < 26; i++) { const l = KC.leaf(T, i % 2 ? '#ffc2d6' : '#ffd5e3'); l.scale.setScalar(0.35); l.userData = { x: (KC.rnd() - 0.5) * 12, z: (KC.rnd() - 0.5) * 10, ph: KC.rnd(), sp: 0.06 + KC.rnd() * 0.05 }; gar.g.add(l); S.petals.push(l); }
      Object.values(SETS).forEach((s) => { scene.add(s.g); s.g.visible = false; });

      /* ===== the lead girl + things she holds (move between sets) ===== */
      S.girl = add(KC.cast(T, 'girl'), 0.6, 0, 1.4, 0.5);
      S.phone = KC.phone(T, '#ff9fb2'); scene.add(S.phone); S.phone.visible = false;
      S.tea = KC.bubbleTea(T, '#d9a877'); scene.add(S.tea); S.tea.visible = false;
      S.phoneDraw = (kind) => { if (S.phone.userData.kind === kind) return; S.phone.userData.kind = kind; S.phone.userData.draw((x, w, h) => {
        x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h);
        if (kind === 'shoe') { x.fillStyle = '#ffe9df'; x.fillRect(0, 0, w, h * 0.62); x.fillStyle = '#ff8a65'; x.beginPath(); x.ellipse(w / 2, h * 0.34, 90, 50, 0, 0, 6.3); x.fill(); x.fillStyle = '#fff'; x.fillRect(w / 2 - 100, h * 0.42, 200, 22); x.fillStyle = '#e8463c'; x.font = '800 44px Kanit'; x.textAlign = 'center'; x.fillText('NEW!', w / 2, h * 0.78); }
        else if (kind === 'music') { x.fillStyle = '#c9a6ff'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.beginPath(); x.arc(w / 2, h * 0.36, 70, 0, 6.3); x.fill(); x.fillStyle = '#c9a6ff'; x.font = '800 90px Kanit'; x.textAlign = 'center'; x.fillText('♪', w / 2, h * 0.43); x.fillStyle = '#fff'; x.fillRect(30, h * 0.72, w - 60, 10); x.fillStyle = '#ffd166'; x.fillRect(30, h * 0.72, (w - 60) * 0.7, 10); }
        else if (kind === 'post') { x.fillStyle = '#ffd5e1'; x.fillRect(0, 0, w, h * 0.6); x.fillStyle = '#f6cfb0'; x.beginPath(); x.arc(w / 2, h * 0.3, 60, 0, 6.3); x.fill(); x.fillStyle = '#e8463c'; x.font = '800 46px Kanit'; x.textAlign = 'center'; x.fillText('♥ ...', w / 2, h * 0.8); }
        else if (kind === 'friend') { x.fillStyle = '#d6ecff'; x.fillRect(0, 0, w, h); x.fillStyle = '#7aa7e8'; x.fillRect(w / 2 - 50, h * 0.18, 100, 180); x.fillStyle = '#fff'; x.font = '800 38px Kanit'; x.textAlign = 'center'; x.fillText('รุ่นใหม่', w / 2, h * 0.8); } }); };
      /* wants that orbit the lead (cover, b7) */
      S.wants = [KC.sneaker(T, '#ff8a65'), KC.bubbleTea(T, '#c9a6ff'), KC.heart(T, '#ff6f91'), KC.bread(T), KC.note(T, '#7aa7e8'), KC.crown(T), KC.gem(T, '#7cc95c'), KC.alarm(T, '#ffd166')];
      S.wants.forEach((w) => { w.visible = false; scene.add(w); });
      S.doorL = DOORS.map((s) => lab(s, { px: 64, h: 0.7, color: O }));
      S.mini = []; for (let i = 0; i < 18; i++) { const g = KC.gem(T, ['#ff8a65', '#7aa7e8', '#7cc95c'][i % 3]); g.visible = false; g.scale.setScalar(0.7); scene.add(g); S.mini.push(g); }
      S.notes = [0, 1, 2, 3].map((i) => { const n = KC.note(T, ['#7aa7e8', '#c9a6ff', '#ff8a65', '#7cc95c'][i]); n.visible = false; scene.add(n); return n; });
      S.hearts = [0, 1, 2, 3, 4].map(() => { const h = KC.heart(T, '#ff6f91'); h.visible = false; h.scale.setScalar(0.32); scene.add(h); return h; });
      S.scent = [0, 1, 2, 3, 4, 5].map(() => { const p = KC.puff(T, '#fff1d6', 0.7); p.visible = false; p.scale.setScalar(0.35); scene.add(p); return p; });
      S.bigShoe = KC.sneaker(T, '#ff8a65'); S.bigShoe.visible = false; scene.add(S.bigShoe);
      S.crownC = KC.crown(T); S.crownC.visible = false; scene.add(S.crownC);
      S.album = KC.album(T); S.calendar = KC.calendar(T, '2027'); S.phone2 = KC.phone(T, '#7aa7e8'); [S.album, S.calendar, S.phone2].forEach((o) => { o.visible = false; scene.add(o); });
      S.phone2.userData.draw((x, w, h) => { x.fillStyle = '#fff3e0'; x.fillRect(0, 0, w, h); x.fillStyle = '#ff8a65'; x.font = '800 120px Kanit'; x.textAlign = 'center'; x.fillText('★', w / 2, h * 0.55); });
      S.big108 = lab('108', { px: 120, h: 1.5, color: GD });
      S.bell108 = lab('108', { px: 120, h: 1.4, color: GD });
      /* labels */
      const L1 = (s, o) => lab(s, Object.assign({ px: 52, h: 0.56, tail: true, color: BR }, o || {}));
      S.lb = {
        thirst: L1('ความกระหาย'), refill: L1('เติมเต็มเอง!'), snooze: L1('อีก 5 นาที...'), want: L1('อยากได้!'), again: L1('อีกรอบ!'), smell: L1('หอมจัง'), sweet: L1('หวาน 100%'), like: L1('ไลก์...'),
        get: L1('อยากได้', { color: O }), be: L1('อยากเป็น', { color: O }), gone: L1('อยากให้หายไป', { color: O }), exam: L1('สอบ'),
        inner: L1('ในตัวเรา', { color: O }), outer: L1('นอกตัว', { color: O }), past: L1('อดีต', { color: O }), now: L1('ปัจจุบัน', { color: O }), fut: L1('อนาคต', { color: O }),
        coins: L1('100 กหาปณะ'), notEnough: L1('ไม่พอ...'), rain: L1('แก้ว 7 ประการ', { color: O }), bored: L1('เบื่อ...'), half: L1('แบ่งให้ครึ่งหนึ่ง'), aim: L1('ละความอยาก'), objection: L1('ใช้อยาก ละอยาก?!'), wantCome: L1('อยากมา', { color: O }), arrived: L1('ถึงแล้ว ก็หมดอยาก'),
        study: L1('อยากอ่านให้จบ', { color: O }), done: L1('จบแล้ว!'), ninety: L1('ครั้งที่ 1') };
      S.spark = KC.sparkles(T, scene, 30, [-4, 4, 1.2, 7, -3, 4]);
      S.foc = new T.Object3D(); scene.add(S.foc);
      KC.shadows(scene, [].concat(...Object.values(SETS).map((s) => s.noCast || [])));
      S.v = new T.Vector3(); S.w = new T.Vector3(); ST = S;
      return S;
    },
    update(tR, S, { camera }) {
      const t = Dt(tR), b = beatOf(t), pl = place(t), setK = SETOF[pl], v = S.v, w = S.w;
      Object.entries(S.SETS).forEach(([k, s]) => (s.g.visible = k === setK));
      VE.camAt(CAM, t, camera, 0.1);
      if (win(t, A('f6') + 3.0, E('f6'))) { const k = ph(t, A('f6') + 3.0, E('f6')); camera.position.x += 0.1 * k * Math.sin(t * 50); camera.position.y += 0.06 * k * Math.cos(t * 43); }
      const night = pl === 'NIGHT', heaven = pl === 'HEAV1' || pl === 'HEAV2';
      S.L.key.intensity = night ? 0.42 : 0.72; S.L.hemi.intensity = night ? 0.5 : heaven ? 0.85 : 0.7;
      S.moon.visible = night;
      const hp = (o, dy) => { o.getWorldPosition(v); v.y += dy; return v; };
      const popL = (l, a, z, pos, k0) => { const on = t >= a && t < z; l.visible = on; if (!on) return; const k = U.easeBack(cl((t - a) / 0.35)) * (1 - cl((t - z + 0.3) / 0.3)), bs = l.userData.base; l.scale.set(bs[0] * k * (k0 || 1), bs[1] * k * (k0 || 1), 1); if (pos) l.position.copy(pos); };
      const handPos = (c, s, out) => { c.userData[s > 0 ? 'hand1' : 'hand-1'].getWorldPosition(out); return out; };
      const raise = (c, s, k, x, z) => { const a = c.userData[s > 0 ? 'arm1' : 'arm-1']; a.rotation.x = U.lerp(a.rotation.x, x, k); a.rotation.z = U.lerp(a.rotation.z, s * z, k); };
      const holdIn = (c, obj, s, dy, face) => { handPos(c, s, w); obj.position.set(w.x, w.y + (dy || 0.12), w.z); if (face) obj.lookAt(camera.position); };
      const walkTo = (c, p0, p1, a, z, ry1) => { const u = ez(ph(t, a, z)); c.position.x = U.lerp(p0[0], p1[0], u); c.position.z = U.lerp(p0[1], p1[1], u); const moving = u > 0 && u < 1; c.position.y = moving ? 0.07 * Math.abs(Math.sin(u * PI * 8)) : 0; if (moving) c.rotation.y = Math.atan2(p1[0] - p0[0], p1[1] - p0[1]); else if (u >= 1 && ry1 != null) c.rotation.y = ry1; return u; };
      const all = Object.values(S.lb); all.forEach((l) => (l.visible = false));

      /* ---------------- GIRL ---------------- */
      const g = S.girl, gu = g.userData;
      const gOn = pl === 'ROOM' || pl === 'NIGHT' || pl === 'STREET' || pl === 'CLASS';
      g.visible = gOn; S.phone.visible = false; S.tea.visible = false; S.blanket.visible = false;
      g.rotation.set(0, 0.5, 0); g.position.set(0.6, 0, 1.4); let ex = 'happy', wave = false;
      gu.setExpr('happy'); gu.tick(t, {});
      if (gOn) {
        if (pl === 'ROOM' && t < swAt(1)) { // cover
          ex = 'giggle'; g.position.set(0.4, 0, 1.6); g.rotation.y = 0.45;
        } else if (pl === 'ROOM' && t < swAt(2)) { // a1-a2: drinking at the nightstand
          g.position.set(0.3, 0, -1.1); g.rotation.y = 0.45;
          const sips = [A('a1') + 1.2, A('a2') + 1.4];
          ex = 'happy'; let k = 0; for (const s0 of sips) k = Math.max(k, ez(ph(t, s0, s0 + 0.5)) * (1 - ez(ph(t, s0 + 1.8, s0 + 2.3))));
          gu.setExpr(k > 0.5 ? 'giggle' : 'happy'); gu.tick(t, {});
          raise(g, 1, k, -2.0, 0.55);
        } else if (pl === 'ROOM') { // b1-b3
          if (t < A('b2') - 0.2) { // in bed
            g.rotation.set(-PI / 2, 0, 0); g.position.set(3.3, 1.55, 1.55); S.blanket.visible = true; ex = t < A('b1') + 2.0 ? 'sleepy' : 'giggle';
            S.blanket.position.y = 1.62 + 0.04 * Math.sin(t * 2);
          } else {
            const u = walkTo(g, [2.2, 0.8], [1.0, 1.4], A('b2') - 0.2, A('b2') + 0.8, 0.5); ex = t > A('b2') + 1.4 ? 'giggle' : 'happy';
            if (b === 'b3') { g.rotation.y = 0.5 + 0.18 * Math.sin(t * 5); g.position.y = 0.06 * Math.abs(Math.sin(t * 5)); }
          }
        } else if (pl === 'STREET') {
          if (b === 'b3' || b === 'b4') { walkTo(g, [-3.4, 1.2], [-0.4, -0.7], A('b4') - 0.1, A('b4') + 1.6, -0.1); ex = t > A('b4') + 2.0 ? 'giggle' : 'happy'; }
          else if (b === 'b5') { walkTo(g, [-0.4, -0.7], [2.7, -1.3], A('b5'), A('b5') + 1.4, 0.3); ex = t > A('b5') + 2.2 ? 'giggle' : 'happy'; }
          else { walkTo(g, [2.7, -1.3], [0.8, 0.6], A('b6'), A('b6') + 1.3, 0.55); ex = b === 'b8' ? 'worried' : 'happy'; }
        } else if (pl === 'CLASS') {
          g.position.set(-0.4, 0, 3.6); g.rotation.y = b === 'c2' ? 0.9 : 0.35;
          ex = b === 'c2' ? 'giggle' : b === 'c3' ? 'happy' : b === 'c4' ? 'worried' : b === 'c5' ? 'giggle' : 'happy';
        } else if (pl === 'NIGHT' && t < swAt(6)) { // d1-d6
          if (b === 'd1' || b === 'd2') { const u = walkTo(g, [0.6, 1.4], [-2.0, -2.9], A('d1') + 0.4, A('d1') + 2.2, PI); if (b === 'd2' && t > A('d2') + 2.6) g.rotation.y = U.lerp(PI, 0.4, ez(ph(t, A('d2') + 2.6, A('d2') + 3.4))); ex = b === 'd2' && t < A('d2') + 2.6 ? 'worried' : 'happy'; }
          else { const u = walkTo(g, [-2.0, -2.9], [0.2, 0.9], A('d3'), A('d3') + 1.2, 0.45); ex = b === 'd4' ? 'giggle' : b === 'd6' ? 'sleepy' : 'happy'; }
        } else if (pl === 'NIGHT') { // k1-k4: at the desk, then waves
          if (t < A('k3')) { g.position.set(-2.9, 0, 0.6); g.rotation.y = -PI / 2 + 0.25; ex = b === 'k2' && t > A('k2') + 1.0 ? 'giggle' : 'happy'; }
          else { walkTo(g, [-2.9, 0.6], [-0.6, 1.6], A('k3'), A('k3') + 1.4, 0.45); ex = 'giggle'; wave = t > A('k3') + 1.6; }
        }
        gu.setExpr(ex); gu.tick(t, { wave });
        if (pl === 'ROOM' && t >= swAt(1) && t < swAt(2)) { const sips = [A('a1') + 1.2, A('a2') + 1.4]; let k = 0; for (const s0 of sips) k = Math.max(k, ez(ph(t, s0, s0 + 0.5)) * (1 - ez(ph(t, s0 + 1.8, s0 + 2.3)))); raise(g, 1, k, -2.1, 0.5); }
        if (pl === 'ROOM' && t < swAt(1)) { raise(g, 1, 1, -0.5, 2.2); raise(g, -1, 1, -0.5, 2.2); }
        // phone in hand: b2, b3, b6-b7, d2
        const phoneOn = (pl === 'ROOM' && (b === 'b2' || b === 'b3') && t > A('b2') + 0.8) || (pl === 'STREET' && (b === 'b6' || b === 'b7') && t > A('b6') + 1.2) || (pl === 'NIGHT' && b === 'd2' && t > A('d2') + 2.8);
        if (phoneOn) { raise(g, 1, 1, b === 'b6' || b === 'b7' ? -2.6 : -1.3, 0.45); holdIn(g, S.phone, 1, 0.25, true); S.phone.visible = true; S.phone.scale.setScalar(b === 'b6' || b === 'b7' ? 1.2 : 1.0);
          S.phoneDraw(b === 'b2' ? 'shoe' : b === 'b3' ? 'music' : b === 'd2' ? 'friend' : 'post'); }
        if (pl === 'STREET' && b === 'b5' && t > A('b5') + 1.5) { const k = ez(ph(t, A('b5') + 1.5, A('b5') + 2.0)); raise(g, 1, k, -1.9, 0.5); holdIn(g, S.tea, 1, -0.2); S.tea.visible = true; S.tea.rotation.set(0, 0, 0); }
        if (pl === 'NIGHT' && (b === 'k1' || b === 'k2')) { const k = b === 'k2' && t > A('k2') + 1.0 ? ez(ph(t, A('k2') + 1.0, A('k2') + 1.6)) : 0; raise(g, 1, 1, U.lerp(-1.1, -0.3, k), U.lerp(0.3, 2.4, k)); raise(g, -1, 1, U.lerp(-1.1, -0.3, k), U.lerp(0.3, 2.4, k)); }
        if (b === 'c3' || (pl === 'NIGHT' && b === 'd4')) { const k = ez(ph(t, A(b) + 0.4, A(b) + 1.0)); raise(g, 1, k, -0.4, 2.4); raise(g, -1, k, -0.4, 2.4); }
        if (g.rotation.x === 0) KC.groundBlob(g);
      }

      /* ---------------- ROOM / NIGHT props ---------------- */
      [S.bigShoe, S.album, S.calendar, S.phone2, S.big108, S.bell108, S.crownC, S.thought].concat(S.notes, S.pebTags, S.doorL, S.mini, S.hearts, S.scent).forEach((o) => (o.visible = false));
      if (setK === 'room') {
        // glass: drink (a1/a2), refill
        let lv = 1; if (t >= swAt(1) && t < swAt(2)) { const s1 = A('a1') + 1.8, s2 = A('a2') + 2.0; lv = t < s1 ? 1 : t < s1 + 1.2 ? 1 - 0.8 * ph(t, s1, s1 + 1.2) : t < A('a2') + 0.4 ? 0.2 : t < A('a2') + 1.2 ? 0.2 + 0.8 * eo(ph(t, A('a2') + 0.4, A('a2') + 1.2)) : t < s2 ? 1 : t < s2 + 1.0 ? 1 - 0.8 * ph(t, s2, s2 + 1.0) : 0.2 + 0.8 * eo(ph(t, s2 + 1.4, s2 + 2.2)); }
        if (pl === 'NIGHT' && b === 'd6') lv = 0.25 + 0.75 * eo(ph(t, A('d6') + 1.4, A('d6') + 2.6));
        S.glass.userData.set(lv);
        const drinking = t >= swAt(1) && t < swAt(2) && [A('a1') + 1.2, A('a2') + 1.4].some((s0) => t > s0 + 0.3 && t < s0 + 2.1);
        if (drinking) { handPos(g, 1, w); S.glass.parent.worldToLocal(w); S.glass.position.set(w.x, w.y - 0.3, w.z); S.glass.rotation.z = 0.0; } else { S.glass.position.set(1.1, 1.1, -2.2); }
        popL(S.lb.thirst, A('a1') + 2.4, E('a1') - 0.1, hp(g, 3.9)); popL(S.lb.refill, A('a2') + 0.6, A('a2') + 3.2, (S.glass.getWorldPosition(w), w.y += 1.4, w));
        // alarm rings (b1)
        const ringing = win(t, A('b1') + 0.2, A('b1') + 2.6); S.alarm.rotation.z = ringing ? 0.18 * Math.sin(t * 40) : 0; S.alarm.position.y = 1.1 + (ringing ? 0.04 * Math.abs(Math.sin(t * 30)) : 0);
        popL(S.lb.snooze, A('b1') + 2.2, E('b1') - 0.1, v.set(3.3, 3.6, 0.4));
        // b2: big sneaker pops above the phone
        S.bigShoe.visible = pl === 'ROOM' && b === 'b2' && t > A('b2') + 1.4; if (S.bigShoe.visible) { const k = U.easeBack(cl((t - A('b2') - 1.4) / 0.4)); S.bigShoe.scale.setScalar(1.8 * k); S.bigShoe.position.set(1.8, 4.4 + 0.12 * Math.sin(t * 2), 0.6); S.bigShoe.rotation.y = t * 0.8; }
        popL(S.lb.want, A('b2') + 1.8, E('b2') - 0.1, hp(g, 4.0));
        // b3: notes float from the phone
        S.notes.forEach((n, i) => { const s = (t - A('b3') - 0.4 - i * 0.5) % 2.0, on = pl === 'ROOM' && b === 'b3' && t > A('b3') + 0.4 + i * 0.5; n.visible = on; if (!on) return; S.phone.getWorldPosition(w); n.position.set(w.x + 0.6 * Math.sin(i * 2 + s * 2), w.y + 0.3 + s * 1.3, w.z + 0.3 * Math.cos(i + s)); n.rotation.z = 0.3 * Math.sin(s * 4); n.lookAt(camera.position); });
        popL(S.lb.again, A('b3') + 1.8, E('b3') - 0.1, hp(g, 4.1));
        // night: mirror (d2), album / phone / calendar (d3)
        popL(S.lb.inner, A('d2') + 0.8, A('d2') + 2.9, v.set(-2.0, 5.1, -4.4)); popL(S.lb.outer, A('d2') + 3.2, E('d2') - 0.1, hp(g, 4.2));
        const D3 = [[S.album, -1.8, S.lb.past], [S.phone2, 0.2, S.lb.now], [S.calendar, 2.2, S.lb.fut]];
        D3.forEach(([o, dx, l], i) => { const a = A('d3') + 1.0 + i * 1.0, on = pl === 'NIGHT' && t >= a && t < E('d5') - 0.2; o.visible = on; if (!on) { return; } const k = U.easeBack(cl((t - a) / 0.4)); o.scale.setScalar((o === S.phone2 ? 1.8 : 1.3) * k); o.position.set(0.4 + dx, 4.3 + 0.12 * Math.sin(t * 2 + i), 0.4 - dx * 0.2); o.lookAt(camera.position); if (o === S.album) o.rotateX(PI / 2.4); popL(l, a + 0.3, E('d3') - 0.1, v.set(o.position.x, o.position.y + 1.25, o.position.z)); });
        const big = pl === 'NIGHT' && (b === 'd4' || b === 'd5'); S.big108.visible = big; if (big) { const k = U.easeBack(cl((t - A('d4') - 0.4) / 0.5)); const bs = S.big108.userData.base; S.big108.scale.set(bs[0] * k, bs[1] * k, 1); S.big108.position.set(0.4, 6.1 + 0.1 * Math.sin(t * 2), 0.3); }
        // ending: notebook (k1-k2)
        popL(S.lb.study, A('k1') + 0.8, E('k1') - 0.1, hp(g, 4.1)); popL(S.lb.done, A('k2') + 1.0, E('k2') - 0.1, hp(g, 4.1));
        S.cat.rotation.y = 0.9 + 0.25 * Math.sin(t * 0.7);
        S.lamp.children.forEach((m) => { if (m.material && m.material.emissive && m.material.emissiveIntensity > 0.3) m.material.emissiveIntensity = night ? 1.2 : 0.6; });
      }
      // wants orbit (cover in room, b7-b8 in street)
      const orbit = (pl === 'ROOM' && t < swAt(1)) ? 1 : (pl === 'STREET' && (b === 'b7' || b === 'b8')) ? ez(ph(t, A('b7'), A('b7') + 0.8)) : 0;
      S.wants.forEach((o, i) => { o.visible = orbit > 0.01; if (!o.visible) return; const a = i / S.wants.length * PI * 2 + t * 0.45; g.getWorldPosition(w); const r = 2.4; o.position.set(w.x + Math.cos(a) * r, w.y + 3.2 + 0.9 * Math.sin(a * 2 + i) + (i % 2) * 0.5, w.z + Math.sin(a) * r * 0.8); o.scale.setScalar((o === S.wants[2] ? 0.5 : o === S.wants[6] ? 1.4 : 1.0) * orbit); o.rotation.y = t + i; });
      DOORS.forEach((s, i) => { const l = S.doorL[i], on = pl === 'STREET' && (b === 'b7' || b === 'b8'); if (!on) { l.visible = false; return; } const a = i / 6 * PI * 2 + 0.3; g.getWorldPosition(w); popL(l, A('b7') + 0.6 + i * 0.3, E('b8') + 0.2, v.set(w.x + Math.cos(a) * 3.0, w.y + 2.6 + 0.6 * Math.sin(a), w.z + Math.sin(a) * 1.6)); });
      S.mini.forEach((m, i) => { const d = Math.floor(i / 3), j = i % 3, on = pl === 'STREET' && b === 'b8' && t > A('b8') + 0.8 + d * 0.15; m.visible = on; if (!on) return; const l = S.doorL[d]; const k = U.easeBack(cl((t - A('b8') - 0.8 - d * 0.15) / 0.4)); m.position.set(l.position.x + (j - 1) * 0.5 * k, l.position.y - 0.7 * k, l.position.z); m.scale.setScalar(0.7 * k); m.rotation.y = t * 2; });

      /* ---------------- STREET extras: scent (b4), likes (b6) ---------------- */
      if (setK === 'street') {
        S.scent.forEach((p, i) => { const s0 = (t - A('b4') - 0.8 - i * 0.45) % 2.2, on = b === 'b4' && t > A('b4') + 0.8 + i * 0.45; p.visible = on; if (!on) return; g.getWorldPosition(w); const u = s0 / 2.2; p.position.set(U.lerp(0, w.x, u) + 0.3 * Math.sin(t * 3 + i), U.lerp(1.6, w.y + 2.6, u) + 0.2 * Math.sin(u * PI), U.lerp(-2.9, w.z, u)); p.scale.setScalar(0.25 + 0.25 * Math.sin(PI * u)); });
        S.hearts.forEach((h, i) => { const s0 = (t - A('b6') - 2.0 - i * 0.6) % 3.0, on = b === 'b6' && t > A('b6') + 2.0 + i * 0.6; h.visible = on; if (!on) return; S.phone.getWorldPosition(w); h.position.set(w.x + 0.5 * Math.sin(i * 2.1 + s0), w.y + 0.4 + s0 * 0.9, w.z + 0.3); h.lookAt(camera.position); h.scale.setScalar(0.3 * Math.min(1, s0 * 3)); });
        popL(S.lb.smell, A('b4') + 2.2, E('b4') - 0.1, hp(g, 4.1)); popL(S.lb.sweet, A('b5') + 2.6, E('b5') - 0.1, hp(g, 4.1)); popL(S.lb.like, A('b6') + 2.6, E('b6') - 0.1, (S.phone.getWorldPosition(w), w.y += 1.9, w));
      }
      /* ---------------- BELL ---------------- */
      KC.snowAt(S.snow, t, pl === 'BELL');
      if (pl === 'BELL') {
        const n = bellN(t), strikes = [A('h1') + 0.6, A('h1') + 2.2, A('h1') + 3.8, A('h3') + 0.6];
        let sw = 0; for (const s0 of strikes) { const p0 = ph(t, s0 - 1.0, s0); const p1 = ph(t, s0, s0 + 0.8); if (t > s0 - 1.0 && t < s0 + 0.8) sw = t < s0 ? 0.55 * Math.sin(p0 * PI * 0.5 + 0.0) * (1 - ez(cl((p0 - 0.6) / 0.4))) : -0.05 * Math.sin(p1 * PI * 2) * (1 - p1); }
        if (win(t, A('h2'), A('h3') - 0.4)) sw = 0.3 * Math.abs(Math.sin((t - A('h2')) * 4));
        S.SETS.bell.striker.rotation.z = sw; S.SETS.bell.bell.rotation.z = 0.025 * Math.sin(t * 6) * (sw > 0.05 ? 1 : 0.3);
        const jm = S.jmonk.userData; jm.setExpr('happy'); jm.tick(t, {}); raise(S.jmonk, -1, 1, -1.9, -0.4); raise(S.jmonk, 1, 1, -1.9, 0.4); S.jmonk.position.x = 2.5 + sw * 0.9;
        popL(S.bell108, A('h3') + 0.8, E('h3') + 0.2, v.set(0.9, 3.0 + 0.1 * Math.sin(t * 2), 2.8));
        // falling crown (h4 teaser)
        const fc = ph(t, A('h4') + 0.6, A('h4') + 2.4); S.fallCrown.visible = t > A('h4') + 0.6; S.fallCrown.position.set(0.6, 9 - 8.8 * (fc * fc), 2.6); S.fallCrown.rotation.set(fc < 1 ? t * 3 : 0.3, fc < 1 ? t * 2 : 0.4, fc < 1 ? 0 : 1.1);
      }

      /* ---------------- CLASS ---------------- */
      if (setK === 'class') {
        const bu = S.boy.userData; bu.setExpr(b === 'c2' ? 'giggle' : 'happy'); bu.tick(t, {}); KC.groundBlob(S.boy);
        if (b === 'c2') { raise(S.boy, -1, 1, -1.7, -0.4); holdIn(S.boy, S.tea, -1, -0.2); S.tea.visible = true; }
        popL(S.lb.get, A('c2') + 1.2, E('c2') - 0.1, hp(g, 4.1));
        S.crownC.visible = b === 'c3'; if (S.crownC.visible) { const k = U.easeBack(cl((t - A('c3') - 0.6) / 0.4)); g.getWorldPosition(w); S.crownC.position.set(w.x, w.y + 4.2 + 0.08 * Math.sin(t * 3), w.z); S.crownC.scale.setScalar(1.3 * k + 0.001); S.crownC.rotation.y = t; }
        popL(S.lb.be, A('c3') + 1.2, E('c3') - 0.1, hp(g, 5.4));
        const ek = b === 'c4' ? ez(ph(t, A('c4') + 2.2, A('c4') + 3.0)) : t > E('c4') ? 1 : 0; S.exam.visible = ek < 1; S.exam.scale.setScalar(1 - ek + 0.001); S.exam.position.y = 1.21 + ek * 1.5;
        popL(S.lb.exam, A('c4') + 0.6, A('c4') + 2.4, v.set(-2.6, 2.2, 1.4)); popL(S.lb.gone, A('c4') + 1.4, E('c4') - 0.1, hp(g, 4.1));
        // chalkboard
        const col = b === 'c2' ? 0 : b === 'c3' ? 1 : b === 'c4' ? 2 : -1, fill = b === 'c5' ? Math.floor(18 * ph(t, A('c5') + 0.2, A('c5') + 1.6)) : b === 'c6' ? 18 : 0;
        const key = [b, col, fill].join('|');
        if (S.board.userData.key !== key) { S.board.userData.key = key; S.board.userData.draw((x, W, H) => {
          x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff6e8'; x.font = '800 66px Kanit';
          if (b === 'c6') { x.font = '800 150px Kanit'; x.fillText('18 × ? × ?', W / 2, H / 2); return; }
          x.fillText('ตัณหา 3 แบบ', W / 2, 58);
          const cx = [W * 0.36, W * 0.58, W * 0.8], hd = ['อยากได้', 'อยากเป็น', 'อยากให้หายไป'], hc = ['#ffd166', '#9fe3ff', '#ffb3c6'];
          hd.forEach((s, i) => { if (b === 'c1' && t < A('c1') + 1.2 + i * 0.8 && fill === 0 && col < 0) return; x.fillStyle = col === i ? hc[i] : '#fff6e8'; x.font = '800 ' + (col === i ? 62 : 50) + 'px Kanit'; x.fillText(hd[i], cx[i], 138); });
          if (b === 'c5' || b === 'c6') { DOORS.forEach((d, r) => { const y = 196 + r * 50; x.fillStyle = '#fff6e8'; x.font = '600 42px Kanit'; x.fillText(d, W * 0.12, y); cx.forEach((c, j) => { const n = r * 3 + j; x.fillStyle = n < fill ? hc[j] : 'rgba(255,246,232,.25)'; x.beginPath(); x.arc(c, y, 20, 0, 6.3); x.fill(); }); });
            x.fillStyle = '#ffd166'; x.font = '800 64px Kanit'; if (fill >= 18) x.fillText('= 18', W * 0.12, 482); }
        }); }
      }

      /* ---------------- MONASTERY / GHOSITARAMA ---------------- */
      if (setK === 'mon') {
        const ghos = pl === 'GHOS';
        S.bd.visible = !ghos; S.lotus.visible = !ghos; S.ananda.visible = ghos; S.ymonk.visible = !ghos; S.brahmin.visible = ghos; S.pouch.visible = !ghos;
        if (!ghos) {
          const bd = S.bd.userData; bd.setExpr('happy'); bd.tick(t, { breath: 0.25 }); const teach = b === 'e2' || b === 'e3' || b === 'f8'; bd['arm-1'].rotation.x = -0.75; bd['arm-1'].rotation.z = -0.15; bd.arm1.rotation.x = teach ? -1.15 : -0.75; bd.arm1.rotation.z = teach ? 0.55 : 0.15;
          const ym = S.ymonk.userData; ym.setExpr(b === 'e3' ? 'worried' : b === 'f8' ? 'giggle' : 'happy'); ym.tick(t, {}); KC.groundBlob(S.ymonk);
          popL(S.lb.coins, A('e1') + 1.0, E('e1') - 0.1, hp(S.pouch, 1.6));
          // pebbles: count out into 4 piles, run out (e2)
          const PILE = [[-1.4, 2.0], [0.0, 2.7], [1.4, 3.3], [2.8, 3.9]], per = [6, 4, 2, 2];
          let n = 0; S.pebbles.forEach((p, i) => { let pi = 0, c = i; while (pi < 3 && c >= per[pi]) { c -= per[pi]; pi++; } const a = A('e2') + 0.6 + i * 0.25, u = b === 'e1' ? 0 : ez(ph(t, a, a + 0.35)); const home = [2.6 + (i % 4) * 0.28 - 0.4, 2.6 + Math.floor(i / 4) * 0.28], dst = [PILE[pi][0] + (c % 3) * 0.26 - 0.26, PILE[pi][1] + Math.floor(c / 3) * 0.26];
            p.position.set(U.lerp(home[0], dst[0], u), 0.08 + Math.sin(PI * u) * 0.6, U.lerp(home[1], dst[1], u)); p.visible = pl === 'MON' && (b === 'e1' || b === 'e2' || b === 'e3'); });
          S.pebTags.forEach((l, i) => popL(l, A('e2') + 0.9 + [0, 6, 10, 12][i] * 0.25, E('e3') - 0.1, v.set(PILE[i][0], 1.1 + (i % 2) * 0.7, PILE[i][1])));
          popL(S.lb.notEnough, A('e3') + 0.4, E('e3') - 0.1, hp(S.ymonk, 4.4));
          KC.sparkAt(S.spark, t, b === 'f8' && t > A('f8') + 2.0 ? 0.9 : 0);
        } else {
          const an = S.ananda.userData; an.setExpr('happy'); an.tick(t, { breath: 0.3 }); const talk = b === 'g2' || b === 'g4' || b === 'g5'; an.arm1.rotation.x = talk ? -1.1 : -0.7; an.arm1.rotation.z = talk ? 0.5 : 0.15; an['arm-1'].rotation.x = -0.7;
          const br = S.brahmin, bu = br.userData, GATE = [5.0, 2.4], SPOT = [1.5, -1.4];
          if (b === 'g1') walkTo(br, GATE, SPOT, A('g1') + 0.6, A('g1') + 4.4, -1.75);
          else if (b === 'g4') { if (t < A('g4') + 0.5) { br.position.set(...[GATE[0], 0, GATE[1]]); } else walkTo(br, GATE, SPOT, A('g4') + 0.5, A('g4') + 4.2, -1.75); }
          else { br.position.set(SPOT[0], 0, SPOT[1]); br.rotation.y = -1.75; }
          bu.setExpr(b === 'g3' ? 'angry' : b === 'g5' ? 'giggle' : 'happy'); bu.tick(t, {}); KC.groundBlob(br);
          if (b === 'g3') { raise(br, 1, 1, -1.4, 0.8); raise(br, -1, 1, -1.4, 0.8); }
          popL(S.lb.aim, A('g2') + 2.0, E('g2') - 0.1, hp(S.ananda, 3.6)); popL(S.lb.objection, A('g3') + 1.6, E('g3') - 0.1, (hp(br, 4.6), v.x -= 1.4, v));
          popL(S.lb.wantCome, A('g4') + 0.6, A('g4') + 4.2, hp(br, 4.4)); popL(S.lb.arrived, A('g4') + 4.5, E('g5') - 0.1, hp(br, 4.6));
          KC.sparkAt(S.spark, t, b === 'g5' ? 0.8 : 0);
        }
      }

      /* ---------------- PALACE / HEAVEN / GARDEN ---------------- */
      if (setK === 'palace') {
        const ku = S.king1.userData; ku.setExpr(b === 'f2' && t > A('f2') + 2.4 ? 'sleepy' : 'happy'); ku.tick(t, {});
        const tap = b === 'f1' ? ez(ph(t, A('f1') + 0.8, A('f1') + 1.4)) : 0; raise(S.king1, 1, tap, -1.2, 0.0); raise(S.king1, -1, tap, -1.2, -0.0);
        if (b === 'f2' && t > A('f2') + 2.4) { raise(S.king1, -1, 1, -2.2, -0.6); }
        S.court.forEach((c, i) => { const cu = c.userData; cu.setExpr(b === 'f1' ? 'giggle' : 'happy'); cu.tick(t, { wave: b === 'f1' && t > A('f1') + 2 }); KC.groundBlob(c); });
        const r0 = A('f1') + 1.4; S.gems.forEach((gm) => { const u = gm.userData, s = t - r0 - u.d; gm.visible = s > 0; if (!gm.visible) return; const y = Math.max(u.y0, 9 - u.sp * s * s * 0.5); gm.position.set(u.x, y, u.z); gm.rotation.set(0, u.ry + (y > u.y0 ? t * 3 : 0), y > u.y0 ? 0 : 1.2); });
        popL(S.lb.rain, A('f1') + 2.4, E('f1') - 0.1, v.set(0, 5.6, 1.0)); popL(S.lb.bored, A('f2') + 3.0, E('f2') - 0.1, hp(S.king1, 3.9));
      }
      if (setK === 'h1') {
        const ku = S.king2.userData; ku.setExpr(t > A('f3') + 3.0 ? 'sleepy' : 'happy'); ku.tick(t, {});
        S.four.forEach((k, i) => { const u = k.userData; u.setExpr('happy'); u.tick(t, {}); raise(k, 1, 1, -1.0, 0.4); raise(k, -1, 1, -1.0, -0.4); KC.groundBlob(k); });
        KC.sparkAt(S.h1spark, t, 0.6);
      } else KC.sparkAt(S.h1spark, t, 0);
      if (setK === 'h2') {
        const ku = S.king3.userData, su = S.sakka.userData;
        const old = ez(ph(t, A('f6') + 2.6, A('f6') + 4.2)); S.king3.userData.hairMats.forEach((m) => m.color.set('#3b2a22').lerp(new T.Color('#e8e4de'), old));
        ku.setExpr(b === 'f6' ? (old > 0.3 ? 'sick' : 'angry') : b === 'f5' && t > A('f5') + 3 ? 'worried' : 'happy'); ku.tick(t, {});
        su.setExpr(b === 'f6' ? 'worried' : 'happy'); su.tick(t, {});
        if (b === 'f4' && t > A('f4') + 1.2) { const k = ez(ph(t, A('f4') + 1.2, A('f4') + 1.8)); raise(S.sakka, -1, k, -1.3, -0.9); }
        if (b === 'f6' && t < A('f6') + 2.6) { const k = ez(ph(t, A('f6') + 0.3, A('f6') + 0.9)); raise(S.king3, -1, k, -2.4, -0.3); }
        // Sakka changes (f5): small poof each time the count changes
        const n = sakkaN(t), chg = b === 'f5' && n > 1 ? ((t - A('f5') - 0.4) * 35 / (E('f5') - 0.8 - A('f5') - 0.4)) % 1 : 1; S.sakka.scale.setScalar(1.38 * (b === 'f5' ? 0.9 + 0.1 * eo(cl(chg * 3)) : 1));
        popL(S.lb.half, A('f4') + 1.6, E('f4') - 0.1, v.set(0, 4.6, -0.4)); popL(S.thought, A('f5') + 3.2, E('f5') - 0.1, hp(S.king3, 4.0));
        if (b === 'f6' && t > A('f6') + 2.6) { S.king3.rotation.z = 0.06 * Math.sin(t * 9) * ph(t, A('f6') + 2.6, E('f6')); } else S.king3.rotation.z = 0;
        KC.sparkAt(S.h2spark, t, 0.7);
      } else { KC.sparkAt(S.h2spark, t, 0); S.thought.visible = false; }
      if (setK === 'garden') {
        const ku = S.king4.userData; ku.setExpr('sleepy'); ku.tick(t, { breath: 0.1 });
        S.petals.forEach((l, i) => { const u = (t * l.userData.sp + l.userData.ph) % 1; l.position.set(l.userData.x + 0.4 * Math.sin(t + i), 7 - u * 7, l.userData.z); l.rotation.set(t + i, t * 0.6, Math.sin(t * 2 + i)); });
      }

      /* focus */
      let F;
      if (setK === 'bell') F = t > A('h4') + 0.6 && t < A('h4') + 3.5 ? hp(S.fallCrown, 0).clone() : hp(S.SETS.bell.bell, -1.2).clone();
      else if (setK === 'mon') F = pl === 'GHOS' ? hp(S.brahmin, 2.6).clone().lerp(hp(S.ananda, 2.0), 0.4) : (b === 'e2' ? new T.Vector3(1.2, 1.0, 2.8) : hp(S.ymonk, 2.4).clone().lerp(hp(S.bd, 2.4), 0.4));
      else if (setK === 'palace') F = hp(S.king1, 2.4).clone();
      else if (setK === 'h1') F = hp(S.king2, 2.4).clone();
      else if (setK === 'h2') F = hp(S.king3, 2.4).clone().lerp(hp(S.sakka, 2.4), b === 'f4' ? 0.5 : 0.2);
      else if (setK === 'garden') F = hp(S.liePiv, 0.8).clone();
      else F = hp(g, 2.2).clone();
      S.foc.position.copy(F);
      KC.sparkAt(S.spark, t, (pl === 'ROOM' && t < swAt(1)) || (pl === 'NIGHT' && (b === 'd4' || b === 'k2' || b === 'k3' || b === 'k4')) || (pl === 'BELL' && b === 'h3') ? 0.8 : (setK === 'mon' && (b === 'f8' || b === 'g5')) ? 0.8 : 0);
      window.__dbg = { camera, t, b, pl };
    },
    bgAt: () => P.sky,
    hud(g, tR, { W }) {
      const t = Dt(tR), b = beatOf(t);
      const pill = (x, y, txt, o) => { o = o || {}; g.font = (o.w || 800) + ' ' + (o.px || 32) + 'px Kanit,sans-serif'; const tw = g.measureText(txt).width, h = (o.px || 32) * 1.7; g.fillStyle = o.bg || 'rgba(255,248,236,.94)'; g.beginPath(); g.roundRect(x, y - h / 2, tw + (o.px || 32) * 1.4, h, h / 2); g.fill(); g.fillStyle = o.fg || '#5a4034'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(txt, x + (o.px || 32) * 0.7, y + 2); return tw + (o.px || 32) * 1.4; };
      g.save();
      /* REC bar: bell strikes (hook), tanha counter (a2-d6), story chapters */
      if (win(t, A('h1'), E('h4'))) { const n = bellN(t); KC.hudRec(g, t, W, { p: n / 108, label: 'ระฆัง ' + n + ' / 108', blink: n < 108 }); }
      else if (win(t, A('a2'), E('d6'))) { const n = cnt(t); KC.hudRec(g, t, W, { p: n / 108, label: 'ตัณหา ' + n + ' / 108', blink: false }); }
      else if (win(t, A('e1'), E('f8'))) { if (b === 'f5' || b === 'f6') { const n = sakkaN(t); KC.hudRec(g, t, W, { p: n / 36, label: 'พระอินทร์ องค์ที่ ' + n + ' / 36', blink: b === 'f5' }); } else if (b === 'f2') { const k = ph(t, A('f2') + 0.4, A('f2') + 3.6); KC.hudRec(g, t, W, { p: k, label: 'ครองโลก ' + Math.round(84 * 3 * k) + ',000 ปี', blink: false }); } else KC.hudRec(g, t, W, { p: ph(t, A('e1'), E('f8')), label: 'บทที่ 5 · ราชาฝนเพชร', blink: false }); }
      else if (win(t, A('g1'), E('g5'))) KC.hudRec(g, t, W, { p: ph(t, A('g1'), E('g5')), label: 'บทที่ 6 · ใช้อยาก ละอยาก', blink: false });
      else if (win(t, A('k1'), E('k2'))) KC.hudRec(g, t, W, { p: 1, label: 'ตัณหา 108 / 108', blink: false });
      /* door row (6 doors) b1..c6 */
      if (win(t, A('b1'), E('b8'))) { const DA = DOOR_AT(), x0 = 70, wd = 146, y = 1270;
        DOORS.forEach((s, i) => { const lit = t >= DA[i]; g.fillStyle = lit ? '#e8743f' : 'rgba(255,248,236,.9)'; g.beginPath(); g.roundRect(x0 + i * (wd + 8), y - 32, wd, 64, 32); g.fill(); g.fillStyle = lit ? '#fff8ec' : '#a08070'; g.font = '800 30px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x0 + i * (wd + 8) + wd / 2, y + 2); }); }
      /* source tag */
      const tg = TAG(t); if (tg && !BANNER(t)) { const x = pill(56, 1365, tg[0], { px: 30, bg: tg[0] === 'เรื่องสมมติ' ? 'rgba(255,248,236,.94)' : '#e8743f', fg: tg[0] === 'เรื่องสมมติ' ? '#7a4a32' : '#fff8ec' }); pill(56 + x + 10, 1365, tg[1], { px: 28, w: 600 }); }
      /* big อรรถกถา banner */
      const bn = BANNER(t); if (bn) { const a = cl((t - bn[2]) / 0.3); g.globalAlpha = a; g.fillStyle = '#e8743f'; g.beginPath(); g.roundRect(56, 1268, 700, 132, 30); g.fill(); g.fillStyle = '#fff8ec'; g.font = '800 62px Kanit,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(bn[0], 92, 1312); g.font = '600 28px Kanit,sans-serif'; g.fillText(bn[1], 92, 1366); g.globalAlpha = 1; }
      /* recap card (k3) */
      if (b === 'k3' || (b === 'k4' && t < A('k4') + 0.4)) {
        const a = cl((t - A('k3')) / 0.4) * (1 - cl((t - A('k4')) / 0.4)), x0 = 60, y0 = 450, wd = W - 60 - 170;
        g.globalAlpha = a; g.fillStyle = 'rgba(255,248,236,.96)'; g.beginPath(); g.roundRect(x0, y0, wd, 760, 36); g.fill();
        const row = (i, k, y) => { g.globalAlpha = a * k; };
        const F = [['6', 'ประตู', 'ตา หู จมูก ลิ้น กาย ใจ'], ['× 3', 'ทาง', 'อยากได้ · อยากเป็น · อยากให้หายไป'], ['× 2', 'ที่', 'ในตัวเรา · นอกตัว'], ['× 3', 'กาล', 'อดีต · ปัจจุบัน · อนาคต']];
        F.forEach(([n, s, d], i) => { const k = cl((t - A('k3') - 0.4 - i * 0.5) / 0.35), y = y0 + 80 + i * 112; g.globalAlpha = a * k; g.fillStyle = 'rgba(232,116,63,.12)'; g.beginPath(); g.roundRect(x0 + 20, y - 46, wd - 40, 92, 26); g.fill();
          g.fillStyle = '#e8743f'; g.font = '800 54px Kanit,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(n, x0 + 44, y + 2); g.fillStyle = '#5a4034'; g.font = '800 40px Kanit,sans-serif'; g.fillText(s, x0 + 170, y + 2); g.font = '600 30px Kanit,sans-serif'; g.fillStyle = '#7a4a32'; g.fillText(d, x0 + 290, y + 2); });
        const k5 = cl((t - A('k3') - 2.6) / 0.4); g.globalAlpha = a * k5; g.fillStyle = '#e8743f'; g.font = '800 64px Kanit,sans-serif'; g.textAlign = 'center'; g.fillText('= ตัณหา 108', x0 + wd / 2, y0 + 80 + 4 * 112 - 10);
        const k6 = cl((t - A('k3') - 3.6) / 0.4); g.globalAlpha = a * k6; g.fillStyle = '#5a4034'; g.font = '600 32px Kanit,sans-serif'; g.fillText('ราชาฝนเพชร: ได้เท่าไหร่ ก็ไม่อิ่ม', x0 + wd / 2, y0 + 600); g.fillText('อยากที่พาไปถึงเป้า ถึงแล้วก็จบ', x0 + wd / 2, y0 + 660);
        g.globalAlpha = 1;
      }
      g.restore();
    },
    caps: (() => {
      const cap = (id, lines, o) => Object.assign({ t0: A(id) + 0.2, t1: E(id) - 0.12, y: 300, lines }, o || {});
      const Lc = [
        { t0: 0, t1: A('h1') - 0.55, y: 330, instant: true, lines: [[150, ['ตัณหา', O]], [116, ['มีตั้ง 108 แบบ!', GD]], [60, ['ไม่ได้มีแค่เรื่องนั้นนะ', BR, 600]]] },
        cap('h1', [[78, ['คืนข้ามปี วัดในญี่ปุ่น', O]], [54, ['ตีระฆัง 108 ครั้ง เรียกว่า "โจยะโนะคาเนะ"', BR, 600]]]),
        cap('h2', [[82, ['เชื่อกันว่า ตี 1 ครั้ง', O]], [58, ['ปัดกิเลสออกไป 1 อย่าง', BR, 600]]]),
        cap('h3', [[74, ['เลข 108 นี้ ในพระไตรปิฎกก็มี', O]], [66, ['เรียกว่า "ตัณหา 108"', BR, 600]]]),
        cap('h4', [[70, ['ราชาองค์หนึ่ง แค่แตะมือ ฝนแก้วก็ตก', O]], [58, ['ยังแพ้ตัณหา... เพราะอะไร?', BR, 600]]]),
        cap('a1', [[82, ['ตัณหา เป็นคำบาลี', O]], [62, ['แปลตรงตัวว่า "ความกระหาย"', BR, 600]]]),
        cap('a2', [[72, ['ดื่มเท่าไหร่ ก็เติมกลับมาเต็มแก้ว', O]], [54, ['ลองนับดูว่า ความกระหายนี้ มาจากกี่ทาง', BR, 600]]]),
        cap('b1', [[76, ['เช้าวันหนึ่ง นาฬิกาปลุกดัง', O]], [56, ['ประตูที่ 1 กาย · อยากซุกผ้าห่มต่อ', BR, 600]]]),
        cap('b2', [[86, ['ประตูที่ 2 ตา', O]], [56, ['เลื่อนจอ เจอรองเท้าคู่ใหม่ อยากได้!', BR, 600]]]),
        cap('b3', [[86, ['ประตูที่ 3 หู', O]], [56, ['เพลงโปรดจบ กดฟังอีกรอบ อีกรอบ', BR, 600]]]),
        cap('b4', [[86, ['ประตูที่ 4 จมูก', O]], [56, ['กลิ่นขนมปังอบใหม่ ลอยมาจากร้าน', BR, 600]]]),
        cap('b5', [[86, ['ประตูที่ 5 ลิ้น', O]], [56, ['ชานมไข่มุก หวาน 100% อีกแก้ว', BR, 600]]]),
        cap('b6', [[86, ['ประตูที่ 6 ใจ', O]], [56, ['โพสต์รูปแล้ว นั่งรอคนกดไลก์', BR, 600]]]),
        cap('b7', [[84, ['ตา หู จมูก ลิ้น กาย ใจ', O]], [58, ['ท่านเรียกว่า ตัณหา 6 หมวด', BR, 600]]]),
        cap('b8', [[78, ['แต่ละประตู ยังแตกได้อีก', O]], [76, ['3 ทาง...', BR, 600]]]),
        cap('c1', [[72, ['พระพุทธเจ้าแบ่งตัณหาไว้ 3 แบบ', O]], [52, ['ในคำสอนครั้งแรก ธัมมจักกัปปวัตตนสูตร', BR, 600]]]),
        cap('c2', [[92, ['1. อยากได้', O]], [54, ['กามตัณหา · เห็นชานมของเพื่อน ก็อยากได้', BR, 600]]]),
        cap('c3', [[76, ['2. อยากเป็น อยากให้อยู่ตลอด', O]], [50, ['ภวตัณหา · อยากเป็นคนเด่น อยากให้วันหยุดไม่จบ', BR, 600]]]),
        cap('c4', [[86, ['3. อยากให้หายไป', O]], [52, ['วิภวตัณหา · อยากให้สิวหาย อยากให้ไม่มีสอบ', BR, 600]]]),
        cap('c5', [[104, ['6 × 3 = 18', O]], [58, ['กระดานเต็มแล้ว 18 ช่อง', BR, 600]]]),
        cap('c6', [[88, ['แต่ยังไม่จบ', O]], [60, ['ยังคูณได้อีก 2 ครั้ง', BR, 600]]]),
        cap('d1', [[70, ['คัมภีร์วิสุทธิมรรค นับต่อแบบนี้', O]], [62, ['× 2 · ในตัวเรา กับ นอกตัว', BR, 600]]]),
        cap('d2', [[66, ['ส่องกระจก อยากให้หน้าใสกว่านี้', O]], [52, ['เห็นมือถือใหม่ของเพื่อน ก็อยากได้ → 36', BR, 600]]]),
        cap('d3', [[78, ['× 3 · อดีต ปัจจุบัน อนาคต', O]], [48, ['อยากกลับไปเป็นเด็ก · อยากได้ตอนนี้ · อยากได้ปีหน้า', BR, 600]]]),
        cap('d4', [[112, ['36 × 3 = 108!', O]], [52, ['6 ประตู × 3 ทาง × 2 × 3 กาล', BR, 600]]]),
        cap('d5', [[72, ['เลข 108 ยังนับได้อีกหลายแบบ', O]], [46, ['ตัณหาสูตร นับจากความคิด "เราเป็น..." ก็ได้ 108', BR, 600]], [44, ['ส่วนญี่ปุ่น ก็มีวิธีนับของตัวเอง', BR, 600]]]),
        cap('d6', [[80, ['แล้วถ้าได้ทุกอย่างที่อยาก', O]], [72, ['จะหยุดอยากไหม?', BR, 600]]]),
        cap('e1', [[66, ['พระหนุ่มรูปหนึ่ง ได้มรดก 100 กหาปณะ', O]], [54, ['คิดจะสึก ไปใช้ชีวิตด้วยเงินก้อนนี้', BR, 600]]]),
        cap('e2', [[68, ['พระพุทธเจ้าให้นับก้อนกรวดแทนเงิน', O]], [54, ['ค่ากิน 50 · ค่าวัว 24 · ค่าไถ ค่าเมล็ด...', BR, 600]]]),
        cap('e3', [[86, ['นับไปนับมา ไม่พอ', O]], [56, ['ท่านจึงเล่าเรื่อง ราชาในอดีต', BR, 600]]]),
        cap('f1', [[74, ['พระเจ้ามันธาตุ ราชาจักรพรรดิ', O]], [48, ['กำมือซ้าย แตะด้วยมือขวา ฝนแก้ว 7 ประการตกท่วมเข่า', BR, 600]]]),
        cap('f2', [[74, ['เป็นเจ้าชาย 84,000 ปี', O]], [48, ['ครองร่วม 84,000 ปี เป็นราชาอีก 84,000 ปี... ก็ยังเบื่อ', BR, 600]]]),
        cap('f3', [[68, ['ขึ้นไปสวรรค์ชั้นแรก จาตุมหาราชิกา', O]], [54, ['ท้าวมหาราชทั้ง 4 ยกให้ครอง ก็ยังไม่พอ', BR, 600]]]),
        cap('f4', [[78, ['ขึ้นต่อ สวรรค์ชั้นดาวดึงส์', O]], [58, ['พระอินทร์แบ่งราชสมบัติให้ครึ่งหนึ่ง', BR, 600]]]),
        cap('f5', [[68, ['ครองคู่กัน จนพระอินทร์ผลัดไป 36 องค์', O]], [54, ['ใจยังคิด... ถ้าได้ครองคนเดียวคงดี', BR, 600]]]),
        cap('f6', [[74, ['คิดจะกำจัดพระอินทร์ แต่ทำไม่ได้', O]], [58, ['ทันใดนั้น ความแก่ก็มาถึง', BR, 600]]]),
        cap('f7', [[72, ['ร่วงลงมาในสวน บนโลกมนุษย์', O]], [50, ['ได้ทั้งโลกและสวรรค์ แต่จากไปทั้งที่ยังไม่อิ่ม', BR, 600]]]),
        cap('f8', [[62, ['"แม้ฝนกหาปณะ ก็ไม่ทำให้อิ่มในกามได้"', O]], [54, ['พระหนุ่มฟังจบ บรรลุโสดาบัน', BR, 600]]]),
        cap('g1', [[68, ['อีกเรื่อง ที่โฆสิตาราม เมืองโกสัมพี', O]], [54, ['พราหมณ์อุณณาภะ มาถามพระอานนท์', BR, 600]]]),
        cap('g2', [[74, ['"ถือพรหมจรรย์ เพื่ออะไร?"', O]], [56, ['พระอานนท์ตอบ: เพื่อละความอยาก', BR, 600]]]),
        cap('g3', [[70, ['แต่ทางที่ใช้ เริ่มจาก "อยากฝึก"', O]], [52, ['พราหมณ์แย้ง: ใช้อยาก ละอยาก ไม่มีวันจบ!', BR, 600]]]),
        cap('g4', [[70, ['"ตอนจะมาที่นี่ ท่านอยากมาไหม?', O]], [56, ['พอมาถึงแล้ว ความอยากนั้นยังอยู่ไหม?"', BR, 600]]]),
        cap('g5', [[72, ['ความอยากที่พาไปถึงเป้า', O]], [60, ['พอถึงแล้ว ก็จบไปเอง', BR, 600]]]),
        cap('k1', [[70, ['ส่วนเธอ ความอยากสุดท้ายของวัน', O]], [60, ['อยากอ่านหนังสือสอบให้จบ', BR, 600]]]),
        cap('k2', [[74, ['อ่านจบ ความอยากนี้ก็จบตาม', O]], [56, ['ใช้อยาก พาไปถึง แล้ววางลง', BR, 600]]]),
        cap('k3', [[92, ['สรุป ตัณหา 108', O]]], { y: 330 }),
        cap('k4', [[60, ['วันนี้ ตัณหาตัวแรกของคุณ มาทางประตูไหน?', O]], [56, ['ตา · หู · จมูก · ลิ้น · กาย · ใจ', BR, 600]], [62, ['คอมเมนต์เลย!', GR]], [26, ['ที่มา: อํ.จตุกฺก. 199 · สํ.ม. 51.15, 56.11 · ที.ม. 22 · ขุ.ธ. 186 + อรรถกถา · วิสุทธิมรรค XVII', BR, 600]]]),
      ];
      return Lc.map((c) => Object.assign({}, c, { t0: Rt(c.t0), t1: Rt(c.t1) }));
    })(),
    trans: SW.map(([x, , ty]) => ({ t: Rt(x) - 0.5, dur: 1.0, type: ty, color: '#9fc6ef' })),
    audio: (() => {
      const a = [[0.15, 'chime'], [0.5, 'twinkle']];
      SW.forEach(([x]) => a.push([x - 0.5, 'glide', { dur: 1 }]));
      [A('h1') + 0.6, A('h1') + 2.2, A('h1') + 3.8, A('h3') + 0.6].forEach((s) => a.push([s, 'gong']));
      for (let i = 0; i < 9; i++) a.push([A('h2') + 0.4 + i * 0.55, 'tok']);
      a.push([A('h3') + 1.0, 'shimmer'], [A('h4') + 0.7, 'glide', { dur: 1.6 }], [A('h4') + 2.4, 'pop'], [A('h4') + 2.5, 'chime']);
      a.push([A('a1') + 1.5, 'sip'], [A('a1') + 2.4, 'pop'], [A('a2') + 0.5, 'water'], [A('a2') + 0.7, 'twinkle'], [A('a2') + 1.7, 'sip']);
      a.push([A('b1') + 0.2, 'ring'], [A('b1') + 1.0, 'ring'], [A('b1') + 1.2, 'tok'], [A('b1') + 2.2, 'pop'], [A('b2') + 1.4, 'pop'], [A('b2') + 1.6, 'tok'], [A('b2') + 1.8, 'shimmer']);
      a.push([A('b3') + 0.5, 'bubble'], [A('b3') + 1.0, 'tok'], [A('b3') + 1.8, 'pop'], [A('b4') + 1.6, 'tok'], [A('b4') + 2.0, 'soft'], [A('b5') + 1.6, 'tok'], [A('b5') + 2.2, 'sip'], [A('b5') + 2.6, 'pop']);
      a.push([A('b6') + 1.4, 'tok'], [A('b6') + 2.0, 'pop'], [A('b6') + 2.8, 'pop'], [A('b7') + 0.4, 'twinkle']); DOORS.forEach((_, i) => a.push([A('b7') + 0.6 + i * 0.3, 'pop'])); a.push([A('b8') + 0.8, 'shimmer']);
      a.push([A('c1') + 1.2, 'tok'], [A('c1') + 2.0, 'tok'], [A('c1') + 2.8, 'tok'], [A('c2') + 1.2, 'pop'], [A('c3') + 0.6, 'twinkle'], [A('c3') + 1.2, 'pop'], [A('c4') + 0.6, 'pop'], [A('c4') + 2.3, 'poof'], [A('c5') + 0.4, 'bell']);
      for (let i = 0; i < 6; i++) a.push([A('c5') + 0.3 + i * 0.22, 'tok']); a.push([A('c6') + 0.4, 'soft']);
      a.push([A('d1') + 0.3, 'chime'], [A('d2') + 0.8, 'pop'], [A('d2') + 3.0, 'tok'], [A('d2') + 3.2, 'pop'], [A('d3') + 1.0, 'pop'], [A('d3') + 2.0, 'pop'], [A('d3') + 3.0, 'pop'], [A('d4') + 0.4, 'gong'], [A('d4') + 0.6, 'shimmer'], [A('d6') + 1.4, 'water']);
      a.push([A('e1') + 0.3, 'chime'], [A('e1') + 1.0, 'coin'], ...Array.from({ length: 14 }, (_, i) => [A('e2') + 0.6 + i * 0.25, 'tok']), [A('e3') + 0.4, 'soft']);
      a.push([A('f1') + 1.4, 'shimmer']); for (let i = 0; i < 10; i++) a.push([A('f1') + 1.6 + i * 0.3, 'coin']); a.push([A('f1') + 2.4, 'pop'], [A('f2') + 3.0, 'soft'], [A('f3') + 0.6, 'twinkle'], [A('f4') + 0.6, 'chime'], [A('f4') + 1.6, 'pop']);
      for (let i = 0; i < 12; i++) a.push([A('f5') + 0.5 + i * 0.4, 'tok']); a.push([A('f5') + 3.2, 'pop'], [A('f6') + 0.3, 'soft'], [A('f6') + 2.6, 'glide', { dur: 1.4 }], [A('f7') + 0.6, 'soft'], [A('f8') + 0.4, 'bell'], [A('f8') + 2.0, 'chime'], [A('f8') + 2.2, 'shimmer']);
      a.push([A('g1') + 0.3, 'chime'], [A('g2') + 2.0, 'pop'], [A('g3') + 1.6, 'pop'], [A('g4') + 0.6, 'pop'], [A('g4') + 4.5, 'twinkle'], [A('g5') + 0.4, 'shimmer']);
      a.push([A('k1') + 0.8, 'pop'], [A('k2') + 1.0, 'chime'], [A('k3') + 0.3, 'bell']); for (let i = 0; i < 4; i++) a.push([A('k3') + 0.4 + i * 0.5, 'tok']); a.push([A('k3') + 2.6, 'shimmer'], [A('k4') + 0.3, 'chime']);
      return a.map((x) => [Rt(x[0])].concat(x.slice(1)));
    })(),
    bed: [VE.voiceBed(VOICE), CK.musicBed(Rt(0.2), Rt(swAt(1)), CK.MUSIC.WARM), CK.musicBed(Rt(swAt(1) + 0.2), Rt(swAt(5)), CK.MUSIC.CUTE), CK.musicBed(Rt(swAt(5) + 0.2), Rt(swAt(6)), CK.MUSIC.NIGHT),
      CK.musicBed(Rt(swAt(6) + 0.2), Rt(A('f5')), CK.MUSIC.WARM), CK.musicBed(Rt(A('f5')), Rt(swAt(10)), CK.MUSIC.OOPS), CK.musicBed(Rt(swAt(10) + 0.2), Rt(swAt(11)), CK.MUSIC.SAD),
      CK.musicBed(Rt(swAt(11) + 0.2), Rt(swAt(13)), CK.MUSIC.HOPE), CK.musicBed(Rt(swAt(13) + 0.2), Rt(E('k4')), CK.MUSIC.WARM)],
  });
})();
