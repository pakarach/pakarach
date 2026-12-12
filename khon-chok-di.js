/* RuNgee cute clay — "คนโชคดี ทำอะไรต่างจากเรา?" (series A vs B), ~4:08.
   Build: node build.js khon-chok-di.js khon-chok-di.html --kit fact,clay,cute
   Sources: R. Wiseman, The Luck Factor (2003); Wiseman, "The Luck Factor", Skeptical Inquirer 27(3), May-Jun 2003 (400 volunteers, ~10 years; newspaper test: 43 photos,
   ~2 min vs seconds, GBP 250 message; dot experiment: more than a third missed the large dots; lottery test: 700 people, lucky twice as confident, no difference in winnings;
   bank-robbery question; Luck School: 1 month, 80% reported happier / more satisfied / luckier - self-report); smile twice as often (Wiseman 2003 via Inc.).
   The street scenes are a re-staging of Wiseman's two-person coffee-shop demonstration (5-pound note -> 100 note, coffee shop -> milk-tea shop).
   Sets (all at the origin, one visible at a time): room (HOME / NIGHT), street (STREET / STREET2), lab, garden, lotto, bank. */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, P = KC.pal, O = P.orange, BR = P.brown, GR = '#4f9e36', GD = '#d9961a';
  const cl = U.clamp, ez = U.easeIO, eo = U.easeOut, lerp = U.lerp, win = (t, a, b) => t >= a && t < b, ph = (t, a, b) => cl((t - a) / (b - a));

  /* ---------- beats (design seconds); a voice-over grows them later ---------- */
  const SPAN = [['cover', 2.8], ['h1', 5.2], ['h2', 5.4], ['m1', 5.2], ['m2', 5.8],
    ['s1', 5.4], ['s2', 6.0], ['s3', 5.6], ['s4', 6.4], ['s5', 5.2],
    ['l1', 6.2], ['l2', 5.4], ['l3', 5.8], ['l4', 6.6], ['l5', 6.4], ['l6', 5.6], ['l7', 6.8], ['l8', 5.4],
    ['g1', 5.6], ['g2', 6.4], ['g3', 6.4], ['g4', 5.6], ['g5', 5.4], ['g6', 5.8], ['g7', 5.4],
    ['t1', 5.8], ['t2', 5.8], ['t3', 6.2], ['t4', 5.8], ['t5', 5.4],
    ['b1', 6.4], ['b2', 5.6], ['b3', 5.8], ['b4', 5.8],
    ['k1', 6.0], ['k2', 6.0], ['k3', 6.6], ['k4', 6.6],
    ['f1', 5.8], ['f2', 6.4], ['f3', 5.8], ['r1', 9.0], ['q1', 7.5], ['end', 1.5]];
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
  const SW = [[E('h2') - 0.5, 'HOME', 'fade'], [E('m2') - 0.5, 'STREET', 'iris'], [E('s5') - 0.5, 'LAB', 'fade'], [E('l8') - 0.5, 'GARDEN', 'iris'],
    [E('g7') - 0.5, 'LOTTO', 'iris'], [E('t5') - 0.5, 'BANK', 'iris'], [E('b4') - 0.5, 'NIGHT', 'fade'], [E('k4') - 0.5, 'STREET2', 'iris']];
  const place = (t) => { let p = 'TEASE'; for (const [s, pl] of SW) if (t >= s) p = pl; return p; };
  const SETOF = { TEASE: 'room', HOME: 'room', NIGHT: 'room', STREET: 'street', STREET2: 'street', LAB: 'lab', GARDEN: 'garden', LOTTO: 'lotto', BANK: 'bank' };
  const swAt = (i) => SW[i][0];

  /* ---------- camera: one list of keys per place, absolute design times; no key spans a cut ---------- */
  const C = (t, az, el, d, lk) => ({ t, pos: KC.cam(az, el, d, lk), look: lk, fov: 30 });
  const CAM = [];
  const seg = (t0, t1, keys) => { const k = keys.map((x) => x.slice()); if (k[0][0] > t0 + 0.01) k.unshift([t0].concat(k[0].slice(1))); if (k[k.length - 1][0] < t1 - 0.01) k.push([t1].concat(k[k.length - 1].slice(1))); k.forEach(([t, az, el, d, lk]) => CAM.push(C(cl(t, t0, t1), az, el, d, lk))); };
  const S0 = (i) => (i < 0 ? 0 : swAt(i) + 0.02), S1 = (i) => (i >= SW.length ? DDUR : swAt(i) - 0.02);
  seg(S0(-1), S1(0), [[0, 0.46, 0.36, 22.5, [-0.7, 3.75, 1.7]], [E('cover') - 0.4, 0.46, 0.36, 23, [-0.7, 3.75, 1.7]], [A('h1') + 1.0, 0.46, 0.36, 24, [0, 3.3, 1.6]], [E('h2') - 0.6, 0.44, 0.35, 23.5, [0.2, 3.2, 1.6]]]);
  seg(S0(0), S1(1), [[A('m1'), 0.56, 0.4, 29, [1.2, 2.9, -0.2]], [E('m1'), 0.52, 0.38, 28, [1.4, 2.9, -0.4]], [A('m2') + 2.4, 0.5, 0.37, 26, [1.2, 2.9, -1.4]], [E('m2') - 0.6, 0.46, 0.36, 23, [0.9, 3.0, -2.6]]]);
  seg(S0(1), S1(2), [[A('s1'), 0.46, 0.42, 23, [0.6, 1.5, 0.2]], [E('s1') - 0.4, 0.5, 0.4, 25, [0.8, 1.9, 0.0]], [A('s2') + 1.6, 0.5, 0.38, 28, [0.6, 2.7, -0.4]], [E('s2') - 0.5, 0.54, 0.38, 27, [2.6, 2.9, -1.4]],
    [A('s3') + 1.4, 0.48, 0.38, 27, [0.2, 2.7, -0.2]], [E('s3') - 0.4, 0.46, 0.37, 27, [0.4, 2.6, 0.2]], [A('s4') + 2.0, 0.54, 0.38, 26, [3.2, 2.9, -1.8]], [E('s4') - 0.4, 0.56, 0.38, 25, [3.4, 2.9, -1.8]], [E('s5') - 0.6, 0.5, 0.39, 30, [1.9, 3.0, -0.8]]]);
  seg(S0(2), S1(3), [[A('l1'), 0.46, 0.36, 30, [0.0, 3.6, -1.2]], [E('l1') - 0.4, 0.48, 0.36, 28, [0.0, 3.4, -1.2]], [A('l2') + 2.4, 0.5, 0.36, 27.5, [0.0, 3.0, -0.2]], [A('l3') + 0.6, 0.46, 0.35, 27.5, [-0.2, 3.0, -0.2]], [E('l3') - 0.4, 0.44, 0.35, 27, [-0.3, 3.0, -0.2]],
    [A('l4') + 1.2, 0.5, 0.36, 28, [0.0, 3.7, -0.3]], [E('l4') - 0.3, 0.5, 0.36, 27.5, [0.0, 3.7, -0.3]], [E('l5') - 0.4, 0.48, 0.36, 27.5, [0.0, 3.7, -0.3]], [A('l6') + 1.4, 0.44, 0.36, 27, [-0.5, 3.5, -0.2]], [E('l6') - 0.3, 0.44, 0.36, 27, [-0.5, 3.5, -0.2]],
    [A('l7') + 1.2, 0.46, 0.36, 27.5, [0.0, 3.7, -0.3]], [E('l7') - 0.3, 0.46, 0.36, 27, [0.0, 3.7, -0.3]], [E('l8') - 0.6, 0.52, 0.38, 30, [0.0, 3.2, -0.4]]]);
  seg(S0(3), S1(4), [[A('g1'), 0.5, 0.38, 33, [0.0, 2.9, -0.4]], [E('g1') - 0.4, 0.48, 0.38, 32, [-0.1, 2.9, -0.3]], [E('g2') - 0.4, 0.52, 0.38, 32, [0.1, 2.9, -0.5]],
    [A('g3') + 1.4, 0.48, 0.37, 33, [-0.1, 3.3, -0.6]], [E('g3') - 0.4, 0.5, 0.37, 32.5, [0.0, 3.3, -0.6]], [A('g4') + 1.2, 0.52, 0.38, 32, [0.1, 2.9, -0.5]], [E('g5') - 0.4, 0.5, 0.39, 33, [0.0, 3.0, -0.4]],
    [A('g6') + 1.4, 0.52, 0.38, 32, [0.1, 2.9, -0.6]], [E('g7') - 0.6, 0.5, 0.38, 32.5, [0.0, 3.0, -0.5]]]);
  seg(S0(4), S1(5), [[A('t1'), 0.48, 0.38, 28.5, [-0.4, 2.8, -1.4]], [E('t1') - 0.4, 0.46, 0.37, 28, [-0.4, 2.8, -1.4]], [A('t2') + 1.4, 0.48, 0.42, 30, [-0.5, 2.1, 0.4]], [E('t2') - 0.3, 0.5, 0.43, 29.5, [-0.5, 2.0, 0.6]], [E('t3') - 0.4, 0.48, 0.43, 29.5, [-0.5, 2.0, 0.6]],
    [A('t4') + 1.4, 0.48, 0.37, 28, [-0.5, 3.3, -1.0]], [E('t4') - 0.3, 0.48, 0.37, 27.5, [-0.5, 3.3, -1.0]], [E('t5') - 0.6, 0.5, 0.39, 30, [-0.3, 3.0, -0.8]]]);
  seg(S0(5), S1(6), [[A('b1'), 0.5, 0.38, 30, [-1.2, 3.0, 0.2]], [E('b1') - 0.4, 0.48, 0.37, 27, [-1.0, 2.9, 1.2]], [A('b2') + 1.2, 0.44, 0.36, 25, [-2.2, 2.9, 1.6]], [E('b2') - 0.3, 0.44, 0.36, 24.5, [-2.2, 2.9, 1.6]],
    [A('b3') + 1.2, 0.52, 0.36, 25, [0.2, 2.9, 1.6]], [E('b3') - 0.3, 0.52, 0.36, 24.5, [0.2, 2.9, 1.6]], [E('b4') - 0.6, 0.5, 0.38, 29, [-1.0, 3.0, 0.8]]]);
  seg(S0(6), S1(7), [[A('k1'), 0.5, 0.38, 29, [-1.0, 3.0, 0.6]], [E('k1') - 0.4, 0.48, 0.37, 27, [-1.2, 3.0, 0.6]], [A('k2') + 2.4, 0.44, 0.36, 27, [-2.0, 3.4, -0.6]], [E('k2') - 0.3, 0.44, 0.36, 26, [-2.2, 3.3, -0.4]], [E('k3') - 0.3, 0.42, 0.35, 25, [-2.2, 3.1, -0.2]],
    [A('k4') + 1.6, 0.5, 0.37, 28, [-0.8, 3.5, -0.2]], [E('k4') - 0.6, 0.52, 0.38, 29, [-0.6, 3.5, -0.2]]]);
  seg(S0(7), S1(8), [[A('f1'), 0.5, 0.39, 30, [0.0, 2.8, 0.2]], [E('f1') - 0.4, 0.46, 0.38, 28, [-0.4, 2.7, 0.8]], [A('f2') + 1.4, 0.46, 0.4, 27, [-0.2, 2.4, 1.0]], [A('f2') + 3.2, 0.5, 0.37, 26, [1.2, 2.9, 1.2]], [E('f2') - 0.3, 0.5, 0.37, 25.5, [1.2, 2.9, 1.2]],
    [E('f3') - 0.4, 0.52, 0.39, 30.5, [0.5, 3.0, 0.4]], [E('r1'), 0.54, 0.4, 32, [0.5, 3.2, 0.2]], [DDUR, 0.56, 0.4, 33, [0.5, 3.2, 0.2]]]);

  /* ---------- score ("โชควันนี้ แม่ : พ่อ") and found principles ---------- */
  const SC = () => [[0, 0, 0], [A('s3') + 3.3, 1, 0], [A('s4') + 4.6, 2, 0], [A('l4') + 1.2, 3, 0], [A('l5') + 1.4, 4, 0], [A('g2') + 4.8, 5, 0], [A('g7') + 0.8, 6, 0], [A('b3') + 1.6, 7, 0], [A('f2') + 4.2, 7, 1]];
  const score = (t) => { let r = [0, 0]; for (const [a, m, d] of SC()) if (t >= a) r = [m, d]; return r; };
  const TIPS = [['g5', 'เปิดรับโอกาส', 'ใจสบาย · คนใหม่ · ทางใหม่'], ['g7', 'ฟังลางสังหรณ์', 'หยุดฟังใจตัวเองก่อนตัดสินใจ'], ['t5', 'เชื่อว่าเรื่องดีกำลังมา', 'เลยกล้าลอง และไม่เลิกง่าย'], ['b4', 'พลิกร้ายให้เป็นดี', '"แย่กว่านี้ก็เป็นได้" แล้วเดินต่อ']];
  const tipsAt = (t) => TIPS.filter(([id]) => t >= A(id) + 0.3).length;
  const dayN = (t) => Math.max(1, Math.min(30, Math.round(1 + 29 * ez(ph(t, A('k3') + 0.6, E('k3') - 0.7)))));

  /* ---------- source tags ---------- */
  const TAG = (t) => {
    const b = beatOf(t);
    if (/^s[1-5]$/.test(b)) return ['ภาพจำลอง', 'จากการทดลองสาธิตของ R. Wiseman'];
    if (/^l[1-6]$/.test(b)) return ['งานวิจัยจริง', 'R. Wiseman · The Luck Factor (2003)'];
    if (b === 'l7') return ['งานวิจัยจริง', 'การทดลองจุดบนจอ · อ้างใน Wiseman 2003'];
    if (b === 'g2' || b === 'g3') return ['จากงานวิจัย', 'ตัวอย่างที่ Wiseman เล่าไว้ (2003)'];
    if (b === 'g4') return ['งานวิจัยจริง', 'Wiseman 2003'];
    if (b === 't2' || b === 't3') return ['งานวิจัยจริง', 'ลอตเตอรี่อังกฤษ 700 คน · ภาพจำลอง 1 ตัว = 10 คน'];
    if (/^b[1-3]$/.test(b)) return ['คำถามสมมติ', 'ไม่ได้เกิดขึ้นจริง'];
    if (b === 'k2' || b === 'k4') return ['งานวิจัยจริง', 'Luck School · ผลจากที่ผู้ร่วมทดลองรายงานเอง'];
    if (/^m|^g[167]$|^t[14]$|^k[13]$|^f/.test(b)) return ['เรื่องสมมติ', 'ภาพจำลอง'];
    return null;
  };

  const NAMES = ['dad', 'mom', 'biz', 'res', 'pal', 'aunt', 'kid', 'gma'];
  VE.run({
    DUR: B.DUR, file: 'khon-chok-di', title: 'คนโชคดี ทำอะไรต่างจากเรา', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'A vs B', color: '#2ee6c5', icon: 'globe', bg: ['#0f1630', '#1b2a55'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
    capStyle: KC.CAP, vignette: KC.VIGNETTE,
    post: KC.post(KC.focusOn((S) => S.foc, 0)),
    setup({ scene, renderer }) {
      FK.softSfx(); KC.seed(43);
      const AU = VE.audio, R = VE.registerSfx;
      R('coin', (t) => { AU.tone(t, 1320, 0.08, { vol: 0.03, rel: 0.06 }); AU.tone(t + 0.07, 1760, 0.12, { vol: 0.025, rel: 0.1 }); });
      R('bonk', (t) => { AU.tone(t, 330, 0.09, { type: 'triangle', vol: 0.05, rel: 0.08 }); AU.tone(t + 0.02, 247, 0.14, { type: 'triangle', vol: 0.04, rel: 0.12 }); });
      R('paper', (t) => AU.noise(t, 0.16, { type: 'bandpass', f: 2600, f2: 1500, q: 1.2, vol: 0.025 }));
      R('drip', (t) => AU.tone(t, 880, 0.06, { type: 'sine', vol: 0.02, rel: 0.08 }));
      const L = KC.lights(T, scene, renderer); const S = { L };
      const add = (o, x, y, z, ry, par) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; (par || scene).add(o); return o; };
      const hid = (o) => { o.visible = false; scene.add(o); return o; };
      const lab = (txt, o) => hid(KC.label(T, txt, o));
      const SETS = S.SETS = {};
      /* ===== ROOM (home; also the night set) ===== */
      const room = KC.room(T); SETS.room = room;
      add(KC.rug(T, 2.4, '#ffe2b8'), -0.4, 0, 1.6, 0, room.g);
      add(KC.bed(T), 3.2, 0, 0.2, 0, room.g);
      add(KC.pillow(T), 3.2, 1.6, -1.35, 0, room.g);
      add(KC.nightstand(T), 1.0, 0, -1.9, 0, room.g);
      S.alarm = add(KC.alarm(T), 1.0, 1.1, -1.9, 0.4, room.g); S.alarm.scale.setScalar(0.8);
      add(KC.desk(T), -4.1, 0, -0.6, 0, room.g); add(KC.chair(T), -4.2, 0, 2.2, PI * 0.9, room.g);
      [['#7aa7e8', 0.16], ['#ff8a65', 0.14], ['#ffd166', 0.15]].forEach(([c, w], i) => add(KC.book(T, c, w, 0.7, 0.55), -4.4, 2.06, -1.9 + i * 0.18, PI / 2, room.g));
      add(KC.plant(T, 0.9), -3.9, 0, -4.2, 0, room.g);
      S.moon = add(KC.moon(T, 0.9), -10, 6.5, -1.4, 0, room.g);
      S.blanket = add(KC.blanket(T, '#a9c8f5', 2.7, 1.25, 2.6), 3.2, 2.0, 1.35, 0, room.g);
      /* ===== STREET ===== */
      const street = KC.streetSet(T, { lamp: false }); SETS.street = street;
      /* ===== LAB ===== */
      const lab_ = KC.classSet(T, { desks: false, teacher: false, wall: '#dfeaf6', floor: '#e6cfa6' }); SETS.lab = lab_;
      lab_.board.userData.draw((x, W, H) => { x.fillStyle = '#fff8ec'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 ' + Math.round(H * 0.2) + 'px Kanit,sans-serif'; x.fillText('LUCK LAB', W / 2, H * 0.2);
        x.font = '600 ' + Math.round(H * 0.1) + 'px Kanit,sans-serif'; x.fillStyle = '#d8f0c8'; x.fillText('ห้องทดลองเรื่อง "โชค"', W / 2, H * 0.42);
        x.fillStyle = '#ffe08a'; x.font = '800 ' + Math.round(H * 0.22) + 'px Kanit,sans-serif'; x.fillText('400 คน · ~10 ปี', W / 2, H * 0.72); });
      KC.box(T, 8.0, 0.2, 1.2, P.woodL, 0.08, lab_.g, 0, 1.1, 0.95); for (const x of [-3.6, 3.6]) KC.box(T, 0.3, 1.0, 1.0, P.woodD, 0.08, lab_.g, x, 0.5, 0.95);
      /* ===== GARDEN (party) ===== */
      const gar = KC.gardenSet(T, { frontTrees: false }); SETS.garden = gar;
      S.bare = add(KC.appleTree(T, 1.2, 0), -3.2, 0, -4.6, 0, gar.g);
      S.full = add(KC.appleTree(T, 1.25, 9), 0.6, 0, -4.7, 0, gar.g);
      add(KC.table(T, 1.0, 0.95), 1.2, 0, -3.0, 0, gar.g); add(KC.cake(T), 1.2, 0.95, -3.0, 0, gar.g);
      add(KC.gift(T, '#7aa7e8', '#ffd166'), -0.9, 0, 3.4, 0.4, gar.g).scale.setScalar(0.7); add(KC.gift(T, '#ff9fb2', '#fff6e8'), -1.8, 0, 3.8, -0.3, gar.g).scale.setScalar(0.55);
      /* ===== LOTTO ===== */
      const lot = KC.lottoSet(T); SETS.lotto = lot;
      S.pegs = []; for (let gI = 0; gI < 2; gI++) for (let i = 0; i < 35; i++) { const p = KC.peg(T, gI ? '#7aa7e8' : '#ffc94a'); const cx = (gI ? -4.3 : -1.2) + (i % 7) * 0.4, cz = 0.8 + Math.floor(i / 7) * 0.4; p.position.set(cx, 0, cz); p.userData.g = gI; p.userData.i = i; p.userData.d = (i % 7) * 0.05 + Math.floor(i / 7) * 0.12 + gI * 0.4; p.visible = false; lot.g.add(p); S.pegs.push(p); }
      S.winPegs = [S.pegs[9], S.pegs[25], S.pegs[35 + 11], S.pegs[35 + 30]];
      /* ===== BANK ===== */
      const bank = KC.bankSet(T); SETS.bank = bank;
      Object.values(SETS).forEach((s) => { scene.add(s.g); s.g.visible = false; });

      /* ===== cast (moves between sets) ===== */
      const Cst = S.C = {};
      Cst.dad = KC.cast(T, 'dad'); Cst.mom = KC.cast(T, 'mom');
      Cst.biz = KC.cast(T, 'grandpa', { top: '#4f5f8f', inner: '#ffffff', bottom: '#3d4563', shoes: '#2f2a26' });
      Cst.res = KC.cast(T, 'mom', { hair: '#3b2a22', bangs: 'short', bun: true, glasses: true, brow: '#3b2a22', top: '#ffffff', inner: '#9fdcc0', bottom: '#6b7a99', scale: 1.25 });
      Cst.pal = KC.cast(T, 'dad', { hair: '#2f2a26', brow: '#2f2a26', glasses: true, mustache: '#2f2a26', top: '#ffb36b', bottom: '#5f6fa8', scale: 1.32 });
      Cst.aunt = KC.cast(T, 'mom', { hair: '#3b2a22', bangs: 'baby', bun: true, brow: '#3b2a22', top: '#ffd166', bottom: '#fff6e8', shoes: '#ff9fb2', scale: 1.25 });
      Cst.kid = KC.cast(T, 'boy', { top: '#ffd166', bottom: '#5f6fa8' });
      Cst.gma = KC.cast(T, 'grandma');
      NAMES.forEach((n) => { Cst[n].visible = false; scene.add(Cst[n]); });
      S.dadLie = KC.cast(T, 'dad'); S.liePiv = add(new T.Group(), 3.2, 1.45 + 0.55, 1.9, 0, room.g); S.dadLie.rotation.x = -PI / 2; S.liePiv.add(S.dadLie);
      /* mom's clover hair pin, dad's clover (after Luck School) */
      const pin = (ch) => { const c = KC.clover(T); c.scale.setScalar(0.42); c.position.set(0.42, 0.36, 0.52); c.rotation.set(-0.2, 0.3, -0.3); ch.userData.head.add(c); return c; };
      S.mpin = pin(Cst.mom); S.dpin = pin(Cst.dad); S.dpin.visible = false;
      S.bandD = KC.bandage(T, Cst.dad, 1); S.bandM = KC.bandage(T, Cst.mom, 1);
      /* floating props */
      S.cloud = hid(KC.rainCloud(T)); S.bigClover = hid(KC.clover(T)); S.dClover = hid(KC.clover(T));
      S.note = hid(KC.banknote(T));
      S.news = hid(KC.newspaper(T, { w: 1.1, h: 0.8 }));
      S.paperD = hid(KC.newspaper(T, { w: 1.0, h: 0.74 })); S.paperM = hid(KC.newspaper(T, { w: 1.0, h: 0.74 }));
      S.page = hid(KC.newspaper(T, { w: 1.1, h: 0.8, msg: ['หยุดนับ!', 'หนังสือพิมพ์นี้', 'มี 43 รูป'] })); S.pageKind = 'stop';
      S.phone = hid(KC.phone(T, '#5d6a7e')); S.tea = hid(KC.bubbleTea(T, '#d9a877'));
      S.tickD = hid(KC.ticket(T, { num: '301947', c: '#d9ecff' })); S.tickM = hid(KC.ticket(T, { num: '842615' }));
      S.clip = hid(KC.clipboard(T)); S.nb = hid(KC.notebook(T, '#ff9fb2')); S.heart = hid(KC.heart(T, '#ff6f91')); [S.paperD, S.paperM, S.nb].forEach((o) => (o.rotation.order = 'YXZ'));
      S.coins = [0, 1, 2].map(() => hid(KC.coin(T)));
      S.stars = [0, 1, 2, 3].map(() => hid(KC.coin(T)));
      S.hearts = [0, 1, 2, 3].map(() => { const h = hid(KC.heart(T, '#ff6f91')); h.scale.setScalar(0.3); return h; });
      S.minis = [0, 1, 2, 3, 4].map(() => { const c = hid(KC.clover(T)); c.scale.setScalar(0.5); return c; });
      S.apple = hid(KC.mesh(T, new T.SphereGeometry(0.17, 16, 12), KC.mat(T, '#e8463c', { roughness: 0.5 })));
      S.ringD = hid(KC.ring(T, 0.01, '#7aa7e8', '#fff3e0', 0.55)); S.ringM = hid(KC.ring(T, 0.01, O, '#fff3e0', 0.55)); S.ring80 = hid(KC.ring(T, 0.01, O, '#fff3e0', 1.25));
      /* labels */
      const L1 = (s, o) => lab(s, Object.assign({ px: 52, h: 0.56, tail: true, color: BR }, o || {}));
      const L0 = (s, o) => lab(s, Object.assign({ px: 56, h: 0.6, color: O }, o || {}));
      S.lb = {
        prize: L0('เงินรางวัล?'), q: L0('?', { px: 96, h: 1.0 }), zzz: L0('Zzz...', { color: '#7aa7e8' }), late: L1('สายแล้ว!!'), bonk: L0('โป๊ก!', { color: '#e8463c' }),
        note100: L1('แบงก์ 100', { color: O }), dots: L1('. . .'), ex: L0('!', { px: 96, h: 1.0, color: '#e8463c' }), treat: L1('หนูเลี้ยงค่ะ!'), thanks: L1('ขอบใจนะ'), job: L1('คุณลุงทำงานอะไรคะ?'), same: L0('จุดเดียวกัน'),
        count: L1('รูปที่ 1'), sec: L0('3 วินาที!', { color: GR }), baht: L0('ราว 1 หมื่นบาท', { px: 44, h: 0.46, color: BR }), nosee: L1('ไม่เห็นมีอะไร...'), third: L0('เกิน 1 ใน 3 พลาด', { px: 46, h: 0.48, color: '#e8463c' }), relax: L1('หายใจลึก ๆ...'),
        old1: L1('เรื่องเดิม ๆ'), old2: L1('คนเดิม ๆ'), game: L0('เกมวันนี้: เสื้อเหลือง!', { color: GD }), hi1: L1('สวัสดีค่ะ'), hi2: L1('ว่าไงจ๊ะ'), hi3: L1('หวัดดีครับ!'), bareL: L0('ทางเดิม: ลูกหมด', { color: BR }), fullL: L0('ทางใหม่: เต็มต้น', { color: GR }), x2: L0('ยิ้ม ×2', { color: '#ff6f91' }),
        offer: L1('มาทำงานด้วยกันไหม?'), heartL: L1('ขอฟังใจก่อนนะคะ'), yes: L1('ตกลงค่ะ!', { color: GR }),
        sure: L1('ถูกแน่ ๆ!', { color: GR }), unsure: L1('ไม่ถูกหรอก...'), n700: L0('700 คน', { px: 80, h: 0.9 }), lucky: L0('สายเฮง · มั่นใจ ×2', { color: GD, px: 46, h: 0.52 }), unlucky: L0('สายซวย', { color: '#5f8fd8', px: 46, h: 0.52 }), winL: L0('ถูกรางวัล 36 คน · พอ ๆ กัน', { color: GR, px: 46, h: 0.54 }),
        quit: L1('พอแล้ว...'), again: L1('ลองอีกที!', { color: GR }), effort: L0('ความพยายาม', { px: 44, h: 0.5, color: BR }),
        bang: L0('ปัง!', { px: 90, h: 1.0, color: '#e8463c' }), why: L1('ซวยชะมัด!'), phew: L1('ยังดี ไม่โดนหัว', { color: GR }), oh: L1('มองแบบนี้ก็ได้เหรอ?'),
        can: L1('ฝึกได้สิ!', { color: GR }), school: L0('โรงเรียนโชค · 1 เดือน', { px: 60, h: 0.72 }), day: L0('วันที่ 1', { color: GD }), p80: L0('80%', { px: 110, h: 1.2 }),
        drop: L1('คุณยายครับ แบงก์ตก!'), ty: L1('ขอบใจนะลูก', { color: GR }), wave: L1('เก่งมาก!', { color: GR }) };
      S.spark = KC.sparkles(T, scene, 30, [-4, 4, 1.2, 6.5, -3, 3.5]);
      S.conf = KC.confetti(T, scene, 46, [-4, 5, 7.5, 10, -2, 3]);
      S.foc = new T.Object3D(); scene.add(S.foc);
      KC.shadows(scene, [].concat(...Object.values(SETS).map((s) => s.noCast || [])));
      S.v = new T.Vector3(); S.w = new T.Vector3(); S.F = new T.Vector3();
      return S;
    },
    update(tR, S, { camera }) {
      const t = Dt(tR), b = beatOf(t), pl = place(t), setK = SETOF[pl], v = S.v, w = S.w, Cst = S.C;
      Object.entries(S.SETS).forEach(([k, s]) => (s.g.visible = k === setK));
      VE.camAt(CAM, t, camera, 0.1);
      const night = pl === 'NIGHT';
      S.L.key.intensity = night ? 0.42 : 0.72; S.L.hemi.intensity = night ? 0.5 : 0.7; S.moon.visible = night;
      /* ---------- helpers ---------- */
      const AC = {}; NAMES.forEach((n) => (AC[n] = { v: false, x: 0, y: 0, z: 0, ry: 0, rx: 0, ex: 'happy', wave: false, headX: 0 }));
      const put = (n, x, z, ry, ex, o) => Object.assign(AC[n], { v: true, x, z, ry: ry || 0, ex: ex || 'happy' }, o || {});
      const walk = (n, p0, p1, a, z, ry1, ex, o) => { const u = ez(ph(t, a, z)), mv = u > 0 && u < 1; put(n, lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u), mv ? Math.atan2(p1[0] - p0[0], p1[1] - p0[1]) * 0.75 : (u >= 1 ? ry1 : (o && o.ry0 != null ? o.ry0 : ry1)), ex, o); if (mv) AC[n].y = 0.07 * Math.abs(Math.sin(u * PI * 8)); return u; };
      const hp = (o, dy) => { o.getWorldPosition(v); v.y += dy; return v; };
      const HEAD = { dad: 4.5, mom: 4.28, biz: 4.25, res: 4.15, pal: 4.35, aunt: 4.15, kid: 3.4, gma: 4.15 };
      const all = Object.values(S.lb); all.forEach((l) => (l.visible = false));
      let dadTalk = false; const SAY = [];
      /* say(label, who|[x,y,z], t0, t1, dx, dy): bubble above a character's head (placed after the cast is posed) */
      const say = (l, who, a, z, dx, dy) => { if (t >= a && t < z) { SAY.push([S.lb[l], who, a, z, dx || 0, dy || 0]); if (who === 'dad') dadTalk = true; } };
      const popK = (a, z) => U.easeBack(cl((t - a) / 0.35)) * (1 - cl((t - z + 0.25) / 0.25));
      const show = (o, on) => { o.visible = !!on; return on; };
      const props = [S.cloud, S.bigClover, S.dClover, S.note, S.news, S.paperD, S.paperM, S.page, S.phone, S.tea, S.tickD, S.tickM, S.clip, S.nb, S.heart, S.apple, S.ringD, S.ringM, S.ring80].concat(S.coins, S.stars, S.hearts, S.minis);
      props.forEach((o) => { o.visible = false; o.rotation.set(0, 0, 0); o.scale.setScalar(1); });
      S.bandD.show(false); S.bandM.show(false); S.dadLie.visible = false; S.blanket.visible = false; S.dpin.visible = t >= A('k4') + 1.3;
      let cloudOn = false, cloudK = 1, rain = 1, spark = 0, sparkAt = null, F = null;
      const HOLD = []; /* [obj, who, side, dy, face, scale] placed at a hand after posing */
      const hold = (obj, who, side, o) => { obj.visible = true; HOLD.push([obj, who, side, o || {}]); };
      const armsFwd = (n, k, x) => { AC[n].arm1 = [x == null ? -1.15 : x, 0.12, k]; AC[n].arm_1 = [x == null ? -1.15 : x, 0.12, k]; };

      /* ================= TEASE (cover + hook, home) ================= */
      if (pl === 'TEASE') {
        const k = ez(ph(t, E('cover') - 0.3, A('h1') + 0.7));
        put('mom', lerp(-2.1, -2.7, k), 1.7, 0.35, t < A('h1') ? 'giggle' : 'happy'); put('dad', lerp(0.7, 2.7, k), 1.7, 0.5, t < A('h1') ? 'worried' : (b === 'h2' ? 'sleepy' : 'worried'));
        cloudOn = true; spark = t < A('h1') ? 0.9 : 0.4;
        if (t < A('h1') + 0.3) { const q = 1 - ph(t, E('cover') - 0.2, A('h1') + 0.3); show(S.bigClover, q > 0.02); S.bigClover.scale.setScalar(1.7 * q * (1 + 0.04 * Math.sin(t * 3))); S.bigClover.position.set(-2.1, 4.55 + 0.1 * Math.sin(t * 2), 1.9); S.bigClover.rotation.z = 0.12 * Math.sin(t * 1.6); }
        if (t >= A('h1') + 0.5) { const q = popK(A('h1') + 0.5, E('h2') - 0.4); show(S.news, q > 0.02); S.news.scale.setScalar(2.1 * q); S.news.position.set(0, 3.0 + 0.1 * Math.sin(t * 1.8), 1.9); S.news.rotation.set(0, 0.35 + 0.12 * Math.sin(t * 0.9), 0.04 * Math.sin(t * 1.3));
          const nk = eo(ph(t, A('h1') + 1.8, A('h1') + 2.6)); show(S.note, nk > 0.02 && q > 0.5); S.note.position.set(0.25, 3.0 + 0.55 + 0.55 * nk + 0.1 * Math.sin(t * 1.8), 1.8); S.note.rotation.set(PI / 2 - 0.15, 0.35, 0.2); S.note.scale.setScalar(1.5);
          say('prize', [0.3, 4.9, 1.8], A('h1') + 2.6, E('h1') + 1.0); }
        if (b === 'h2') { hold(S.phone, 'dad', 1, { dy: 0.1, face: true, s: 1.1 }); AC.dad.headX = 0.3; AC.dad.arm1 = [-1.0, 0.1, 1]; say('q', 'dad', A('h2') + 1.6, E('h2') - 0.5, 0, 0.2); AC.mom.ex = 'giggle'; AC.mom.ry = 0.75; }
      }
      /* ================= HOME (morning) ================= */
      if (pl === 'HOME') {
        if (b === 'm1' || t < A('m2') + 1.0) { S.dadLie.visible = true; S.blanket.visible = true; S.dadLie.userData.setExpr('sleepy'); S.dadLie.userData.tick(t, { breath: 0.2 }); say('zzz', [2.6, 3.6, -0.4], A('m1') + 0.6, A('m2') + 0.7); }
        const st = ez(ph(t, A('m1') + 0.6, A('m1') + 1.4)) * (1 - ez(ph(t, A('m1') + 3.6, A('m1') + 4.4)));
        if (t < A('m2') + 0.2) { put('mom', 0.2, 0.6, 0.45, st > 0.4 ? 'giggle' : 'happy'); AC.mom.arm1 = [0, 2.35, st]; AC.mom.arm_1 = [0, 2.35, st]; AC.mom.y = 0.12 * st; spark = 0.8; }
        else { const u = walk('mom', [0.2, 0.6], [2.2, -4.6], A('m2') + 0.2, A('m2') + 2.2, PI, 'happy'); AC.mom.wave = u < 0.25; if (u >= 1) AC.mom.v = false; }
        if (t >= A('m2') + 1.0) {
          const up = eo(ph(t, A('m2') + 1.0, A('m2') + 1.4)), run = A('m2') + 2.4, hit = A('m2') + 3.5;
          if (t < run) { put('dad', 0.8, 0.8, 0.5, 'worried'); AC.dad.y = 0.5 * Math.sin(up * PI); AC.dad.arm1 = [0, 2.2, up]; AC.dad.arm_1 = [0, 2.2, up]; say('late', 'dad', A('m2') + 1.3, run + 0.2); }
          else { walk('dad', [0.8, 0.8], [0.45, -4.0], run, hit, 0.4, t >= hit ? 'cry' : 'worried'); if (t >= hit) { const s = Math.exp(-(t - hit) * 3); AC.dad.x += 0.16 * s * Math.sin((t - hit) * 30); AC.dad.rx = -0.12 * s; say('bonk', [1.3, 4.6, -4.2], hit, hit + 1.5); cloudOn = true; cloudK = eo(ph(t, hit + 0.2, hit + 0.8)); } }
        }
      }
      /* ================= STREET (first visit) ================= */
      const NOTE = [0.4, 0.7];
      if (pl === 'STREET') {
        put('biz', 2.2, -2.2, 0.3, 'happy');
        let nx = NOTE[0], ny = 0.02, nz = NOTE[1], nry = 0.5, nOn = true, nHeld = false;
        if (b === 's1') { say('note100', [NOTE[0], 1.15, NOTE[1]], A('s1') + 0.8, E('s1') - 0.3); sparkAt = [NOTE[0], 0.5, NOTE[1]]; spark = 0.5; }
        /* dad: walks over the note, stands next to the stranger in silence, leaves */
        if (win(t, A('s2'), A('s3') + 1.5)) {
          const a = A('s2');
          if (t < a + 2.3) walk('dad', [-5.9, 0.5], [NOTE[0], NOTE[1]], a + 0.3, a + 2.3, 0.9, 'sleepy');
          else if (t < A('s3') + 0.2) walk('dad', [NOTE[0], NOTE[1]], [5.0, -1.9], a + 2.3, a + 3.9, 0.15, 'sleepy');
          else { const u = walk('dad', [5.0, -1.9], [8.4, -0.4], A('s3') + 0.2, A('s3') + 1.5, 0.9, 'sleepy'); if (u >= 1) AC.dad.v = false; }
          AC.dad.headX = 0.32; AC.dad.arm1 = [-1.0, 0.1, 1]; hold(S.phone, 'dad', 1, { dy: 0.1, face: true, s: 1.1 }); cloudOn = true;
          const kick = Math.exp(-Math.max(0, t - a - 2.2) * 2.5) * (t > a + 2.2 ? 1 : 0); nry = 0.5 + 1.2 * kick * Math.sin((t - a - 2.2) * 9); ny = 0.02 + 0.25 * kick * Math.abs(Math.sin((t - a - 2.2) * 6));
          say('dots', [3.6, 4.6, -2.0], a + 4.3, E('s2') - 0.2);
        }
        /* mom: sees it, picks it up, treats the stranger, makes a friend */
        if (t >= A('s3') + 0.3) {
          const a = A('s3'), a4 = A('s4'), pick = a + 3.1;
          if (t < a4 + 0.2) { walk('mom', [-5.9, 0.5], [-0.55, 0.75], a + 0.3, a + 2.0, 0.7, t > a + 2.0 ? 'giggle' : 'happy'); say('ex', 'mom', a + 2.0, a + 2.9, 0, 0.2);
            const bend = Math.sin(PI * ph(t, a + 2.6, a + 3.6)); AC.mom.rx = 0.5 * bend; AC.mom.arm1 = [-0.9, 0.2, bend]; if (t >= pick) { nHeld = true; const up = ez(ph(t, a + 3.6, a + 4.2)); AC.mom.arm1 = [0.3, 2.3, up]; } }
          else { walk('mom', [-0.55, 0.75], [5.0, -1.9], a4 + 0.2, a4 + 1.8, 0.1, 'giggle'); nHeld = t < a4 + 2.0; nOn = nHeld; if (nHeld) AC.mom.arm1 = [-0.9, 0.3, 1];
            if (t >= a4 + 2.2) { const u = ez(ph(t, a4 + 2.4, a4 + 3.1)); S.tea.visible = true; S.tea.position.set(lerp(3.8, 2.95, u), lerp(1.42, 1.75, u) + 0.5 * Math.sin(u * PI), lerp(-3.5, -1.75, u)); S.tea.scale.setScalar(0.9); if (u >= 1) hold(S.tea, 'biz', 1, { dy: -0.05, s: 0.9 }); AC.biz.arm1 = [-1.0, 0.25, u]; AC.biz.ry = lerp(0.3, 0.75, u); AC.biz.ex = u > 0.5 ? 'giggle' : 'happy'; }
            say('treat', 'mom', a4 + 2.0, a4 + 3.5); say('thanks', 'biz', a4 + 3.3, a4 + 4.6); say('job', 'mom', a4 + 4.6, E('s4') - 0.2);
            if (b === 's5') { AC.mom.wave = win(t, A('s5') + 0.5, A('s5') + 1.6); spark = 0.6; say('same', [NOTE[0], 1.2, NOTE[1]], A('s5') + 0.6, A('s5') + 2.6); say('q', [0.6, 5.2, -0.6], A('s5') + 2.6, E('s5') - 0.6); } }
        }
        S.note.visible = nOn && !nHeld; S.note.position.set(nx, ny, nz); S.note.rotation.y = nry; S.note.scale.setScalar(1.25);
        if (nHeld) hold(S.note, 'mom', 1, { dy: 0.18, face: true, s: 1.2, flat: true });
      }
      /* ================= LAB ================= */
      if (pl === 'LAB') {
        const DX = -2.4, MX = 2.4, Z = -0.4;
        put('dad', DX, Z, 0.35, 'happy'); put('mom', MX, Z, 0.45, 'happy'); cloudOn = true; rain = 0.6;
        if (t < A('l2') + 4.4) { const u = walk('res', [-0.8, -2.4], [7.6, -0.8], A('l2') + 3.0, A('l2') + 4.4, 0.4, 'happy'); AC.res.wave = win(t, A('l1') + 0.8, A('l1') + 2.4); if (u >= 1) AC.res.v = false; if (u <= 0) { AC.res.arm_1 = [-0.9, 0.2, 1]; hold(S.clip, 'res', -1, { dy: 0.2, face: true, s: 1.3 }); } }
        const got = t >= A('l2') + 1.6;
        if (got) {
          const pk = U.easeBack(ph(t, A('l2') + 1.6, A('l2') + 2.0));
          const dDown = b === 'l8' ? ez(ph(t, A('l8') + 0.3, A('l8') + 1.0)) : 0, mDown = t >= A('l5') ? 1 : 0;
          armsFwd('dad', 1 - dDown); if (!mDown) armsFwd('mom', 1);
          S.paperD.visible = dDown < 1; S.paperD.userData.k = pk; S.paperM.visible = !mDown; S.paperM.userData.k = pk;
        }
        if (b === 'l3') { AC.dad.ex = 'worried'; AC.dad.headX = 0.22; const n = Math.max(1, Math.round(43 * ph(t, A('l3') + 0.5, E('l3') - 0.5) * 0.62)); S.lb.count.userData.set('รูปที่ ' + n + '...'); say('count', 'dad', A('l3') + 0.5, E('l3') - 0.1); }
        if (win(t, A('l4'), E('l7'))) {
          const a = A('l4') + 0.7, q = popK(a, E('l7') - 0.1), kind = t < A('l5') + 0.5 ? 'stop' : t < A('l7') + 0.4 ? 'prize' : 'dots';
          if (kind !== 'dots' && S.pageKind !== kind) { S.pageKind = kind; S.page.userData.draw((x, W, H) => KC.newsDraw(x, W, H, kind === 'stop' ? { msg: ['หยุดนับ!', 'หนังสือพิมพ์นี้', 'มี 43 รูป'] } : { msg: ['บอกผู้ทดลองว่าเห็น', 'รับ 250 ปอนด์'], msgBg: '#d8f0c8', msgC: '#2f8a3a' })); }
          if (kind === 'dots') { S.pageKind = 'dots'; const s = t - A('l7'); S.page.userData.draw((x, W, H) => { x.fillStyle = '#28324a'; x.fillRect(0, 0, W, H); x.strokeStyle = '#5d6a7e'; x.lineWidth = 18; x.strokeRect(9, 9, W - 18, H - 18);
            x.fillStyle = '#fff8ec'; x.font = '600 ' + Math.round(H * 0.075) + 'px Kanit,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('จ้องจุดตรงกลาง', W / 2, H * 0.12);
            x.fillStyle = '#ffd166'; x.beginPath(); x.arc(W / 2 + 26 * Math.sin(s * 2.2), H / 2 + 16 * Math.cos(s * 1.7), 13, 0, 6.3); x.fill();
            [[0.1, 0.3], [0.9, 0.72], [0.12, 0.8], [0.88, 0.26]].forEach(([fx, fy], i) => { const f = (s * 0.9 + i * 0.27) % 1; if (f < 0.32 && s > 1.0) { x.fillStyle = i % 2 ? '#ff8a65' : '#7cc95c'; x.beginPath(); x.arc(W * fx, H * fy, 50, 0, 6.3); x.fill(); } }); }); }
          show(S.page, q > 0.02); S.page.scale.setScalar(3.7 * q * (1 + 0.012 * Math.sin(t * 2.4))); S.page.position.set(0.2, 5.3 + 0.06 * Math.sin(t * 1.5), Z); cloudOn = false; S.page.lookAt(camera.position);
          F = S.F.set(0, 4.0, Z);
        }
        if (b === 'l4') { AC.mom.ex = 'giggle'; AC.mom.wave = win(t, A('l4') + 1.6, A('l4') + 3.2); say('sec', 'mom', A('l4') + 1.2, E('l4') - 0.3, 0.3, 0.1); AC.dad.ex = 'worried'; AC.dad.headX = 0.22; }
        if (b === 'l5') { AC.mom.ex = 'giggle'; AC.mom.arm1 = [0, 2.3, 1]; AC.mom.arm_1 = [0, 2.3, 1]; AC.mom.y = 0.15 * Math.abs(Math.sin((t - A('l5')) * 5)); AC.dad.ex = 'worried'; AC.dad.headX = 0.22; say('baht', [0.5, 3.0, Z + 0.6], A('l5') + 2.0, E('l5') - 0.2);
          S.coins.forEach((c, i) => { const q = popK(A('l5') + 1.0 + i * 0.18, E('l5') - 0.1); c.visible = q > 0.02; c.scale.setScalar(0.8 * q); c.position.set(-0.1 + i * 0.6, 3.75 + 0.12 * Math.sin(t * 3 + i), Z + 0.6); c.rotation.y = t * 2 + i; }); spark = 0.7; }
        if (b === 'l6') { AC.dad.ex = 'worried'; AC.dad.headX = 0.25; AC.dad.ry = 0.35 + 0.1 * Math.sin(t * 5); rain = 1.4; cloudOn = true; say('nosee', 'dad', A('l6') + 1.6, E('l6') - 0.2); F = null; }
        if (b === 'l7') { AC.dad.ex = 'worried'; AC.dad.ry = 0.95; AC.mom.ry = -0.2; say('third', [-0.2, 3.3, Z + 0.6], A('l7') + 3.6, E('l7') - 0.2); }
        if (b === 'l8') { const k = ez(ph(t, A('l8') + 0.5, A('l8') + 1.6)); AC.dad.ex = k > 0.5 ? 'sleepy' : 'worried'; AC.dad.y = 0.06 * Math.sin(t * 1.5); rain = 0.3; cloudK = 1 - 0.25 * k; say('relax', 'dad', A('l8') + 1.4, E('l8') - 0.7); AC.mom.ex = 'giggle'; spark = 0.5; }
      }
      /* ================= GARDEN (party) ================= */
      if (pl === 'GARDEN') {
        const MP0 = [1.3, 0.2], MP1 = [0.9, -1.0];
        put('dad', -3.7, 0.8, 0.95, 'happy'); put('pal', -0.9, 1.0, -0.15, 'happy'); put('aunt', 2.8, -2.4, 0.1, 'happy'); put('kid', 3.6, 1.4, 0.2, 'happy'); cloudOn = true; rain = 0.4;
        if (b === 'g1') { put('mom', MP0[0], MP0[1], 0.45 + 0.5 * Math.sin((t - A('g1')) * 1.3), 'happy'); say('old1', 'dad', A('g1') + 1.0, A('g1') + 2.8); say('old2', 'pal', A('g1') + 2.6, E('g1') - 0.3); }
        else {
          const a = A('g2'); walk('mom', MP0, MP1, a + 1.8, a + 2.8, 0.75, 'giggle', { ry0: 0.45 });
          if (b === 'g2') { say('game', 'mom', a + 0.3, a + 1.9, 0, 0.1); say('hi1', 'mom', a + 2.9, a + 4.2); say('hi2', 'aunt', a + 3.6, a + 5.0); AC.aunt.wave = win(t, a + 3.6, a + 4.8); const u = walk('kid', [3.6, 1.4], [3.3, 0.9], a + 4.2, a + 4.9, 0.1, 'giggle', { ry0: 0.2 }); AC.kid.wave = u >= 1; if (u >= 1) AC.kid.y = 0.22 * Math.abs(Math.sin((t - a - 4.9) * 6)); if (t > a + 4.4) AC.mom.ry = 1.0; }
          else put('kid', 3.3, 0.9, 0.1, 'giggle');
        }
        if (b === 'g3') { AC.mom.ry = 0.3; say('bareL', [-3.2, 4.75, -4.4], A('g3') + 0.8, E('g3') - 0.3); say('fullL', [0.9, 4.9, -4.4], A('g3') + 2.0, E('g3') - 0.3); AC.dad.ry = 0.2; AC.dad.ex = 'worried';
          const a = A('g3') + 3.2, u = ph(t, a, a + 0.9); if (t >= a) { S.apple.visible = true; if (u < 1) S.apple.position.set(lerp(0.9, MP1[0] + 0.62, u), lerp(3.6, 2.3, u) + 1.4 * Math.sin(u * PI), lerp(-4.0, MP1[1] + 0.2, u)); else hold(S.apple, 'mom', 1, { dy: 0.2, s: 1 }); AC.mom.arm1 = [-0.6, 0.9, ez(ph(t, a + 0.3, a + 0.9))]; AC.mom.ex = 'giggle'; }
          F = S.F.set(-1.0, 3.0, -3.4); }
        if (b === 'g4' || b === 'g5') { AC.mom.ex = 'giggle'; AC.aunt.ex = 'giggle'; AC.kid.ex = 'giggle'; AC.mom.ry = 0.6; if (b === 'g4') say('x2', 'mom', A('g4') + 1.0, E('g4') - 0.3, 0, 0.1);
          S.hearts.forEach((h, i) => { const s = (t - A('g4') - 0.8 - i * 0.5) % 2.2, on = t > A('g4') + 0.8 + i * 0.5 && s < 1.8 && b === 'g4'; h.visible = on; if (on) { h.position.set(1.6 + i * 0.5, 3.4 + s * 0.9, -0.6 - i * 0.3); h.scale.setScalar(0.3 * Math.sin(Math.min(1, s / 1.8) * PI)); h.lookAt(camera.position); } }); spark = b === 'g5' ? 0.9 : 0.4; AC.dad.ex = 'sleepy'; }
        if (b === 'g6' || b === 'g7') {
          const a = A('g6'); AC.aunt.ry = -0.2; AC.aunt.wave = win(t, a + 0.6, a + 1.8); AC.mom.ry = 0.85; say('offer', 'aunt', a + 0.8, a + 2.8);
          const think = b === 'g6' && t >= a + 2.6; if (think) { AC.mom.ex = 'sleepy'; AC.mom.ry = 0.45; AC.mom.arm1 = [-1.3, -0.5, 1]; say('heartL', 'mom', a + 3.0, E('g6') - 0.2); S.heart.visible = true; const m = Cst.mom; S.heart.position.set(MP1[0] + 0.25, 1.75, MP1[1] + 0.85); S.heart.scale.setScalar(0.3 * (1 + 0.25 * Math.sin((t - a) * 6))); S.heart.lookAt(camera.position); }
          if (b === 'g7') { AC.mom.ex = 'giggle'; AC.mom.wave = win(t, A('g7') + 0.4, A('g7') + 2.2); AC.aunt.ex = 'giggle'; say('yes', 'mom', A('g7') + 0.4, A('g7') + 2.6); spark = 0.9; AC.kid.y = 0.25 * Math.abs(Math.sin((t - A('g7')) * 5)); }
        }
      }
      /* ================= LOTTO ================= */
      if (pl === 'LOTTO') {
        put('gma', 1.5, -2.6, 0.3, 'happy'); put('dad', -3.6, -0.7, 0.4, 'happy'); put('mom', -0.2, -0.7, 0.5, 'happy'); cloudOn = true; rain = 0.5;
        const got = t >= A('t1') + 1.4, lost = t >= A('t3') + 2.6;
        if (got && t < A('t4') + 0.3) { AC.dad.arm1 = [-1.0, 0.25, 1]; AC.mom.arm1 = [-1.0, 0.25, 1]; hold(S.tickD, 'dad', 1, { dy: 0.22, face: true, s: 1.15 }); hold(S.tickM, 'mom', 1, { dy: 0.22, face: true, s: 1.15 }); }
        if (b === 't1') { AC.gma.wave = win(t, A('t1') + 0.4, A('t1') + 1.6); AC.mom.ex = 'giggle'; AC.dad.ex = 'worried'; say('sure', 'mom', A('t1') + 2.2, E('t1') - 0.3); say('unsure', 'dad', A('t1') + 3.0, E('t1') - 0.3); }
        const pegOn = t >= A('t2') + 0.3 && t < A('t4') + 0.4;
        S.pegs.forEach((p) => { const q = pegOn ? U.easeBack(cl((t - A('t2') - 0.3 - p.userData.d) / 0.3)) * (1 - cl((t - A('t4')) / 0.4)) : 0; p.visible = q > 0.02; p.scale.setScalar(Math.max(0.001, q)); p.position.y = 0; });
        if (b === 't2') { say('n700', [-1.0, 4.9, -0.7], A('t2') + 1.4, A('t2') + 2.9); say('lucky', [0.0, 0.95, 3.2], A('t2') + 3.0, E('t3') - 0.2); say('unlucky', [-3.1, 0.95, 3.2], A('t2') + 3.4, E('t3') - 0.2); AC.mom.ex = 'giggle'; AC.dad.ex = 'worried'; }
        if (b === 't3') { say('lucky', [0.0, 0.95, 3.2], A('t3'), E('t3') - 0.2); say('unlucky', [-3.1, 0.95, 3.2], A('t3'), E('t3') - 0.2);
          S.winPegs.forEach((p, i) => { const a = A('t3') + 1.6 + i * 0.22, k = cl((t - a) / 0.3); if (k > 0) { p.position.y = 0.35 * Math.abs(Math.sin((t - a) * 5)) + 0.08; const st = S.stars[i]; st.visible = true; p.getWorldPosition(v); st.position.set(v.x, v.y + 0.85, v.z); st.scale.setScalar(0.42 * U.easeBack(k)); st.rotation.y = t * 3; } });
          say('winL', [0.6, 4.9, -0.7], A('t3') + 2.6, E('t3') - 0.2); if (lost) { AC.mom.ex = 'happy'; AC.dad.ex = 'cry'; } }
        if (b === 't4' || b === 't5') { const a = A('t4') + 0.6, pd = Math.min(0.3, 0.3 * ph(t, a, a + 1.2)), pm = ph(t, a, a + 3.8);
          [[S.ringD, 'dad', pd], [S.ringM, 'mom', pm]].forEach(([r, n, p]) => { const q = popK(a - 0.2, E('t5') - 0.6); r.visible = q > 0.02; r.scale.setScalar(q); r.position.set(AC[n].x, 5.05, AC[n].z); r.userData.set(Math.round(p * 50) / 50); r.lookAt(camera.position); });
          AC.dad.ex = t > a + 1.3 ? 'sleepy' : 'worried'; AC.mom.ex = pm >= 1 ? 'giggle' : 'happy'; AC.mom.wave = pm >= 1 && b === 't4';
          if (b === 't4') { say('quit', 'dad', a + 1.4, E('t4') - 0.2, 0, -0.55); say('again', 'mom', a + 1.8, E('t4') - 0.2, 0, -0.55); say('effort', [-1.9, 6.0, -0.7], a + 0.2, E('t4') - 0.2); } spark = pm >= 1 ? 0.8 : 0; }
      }
      /* ================= BANK ================= */
      if (pl === 'BANK') {
        const bang = A('b1') + 3.4, hurt = t >= bang;
        put('dad', -2.6, 1.9, 0.4, hurt ? 'worried' : 'happy'); put('mom', 0.4, 1.9, 0.5, hurt ? 'worried' : 'happy'); cloudOn = true; rain = 0.5;
        if (hurt) { S.bandD.show(true); S.bandM.show(true); const s = Math.exp(-(t - bang) * 4); AC.dad.y = 0.3 * s; AC.mom.y = 0.3 * s; camera.position.x += 0.12 * s * Math.sin(t * 50); say('bang', [-1.1, 5.2, 0.6], bang, bang + 1.2); }
        if (b === 'b2') { AC.dad.ex = 'cry'; rain = 1.5; say('why', 'dad', A('b2') + 0.8, E('b2') - 0.2); AC.dad.arm1 = [-0.4, 1.0, 1]; }
        if (b === 'b3') { AC.dad.ex = 'cry'; AC.mom.ex = 'giggle'; AC.mom.arm1 = [-0.4, 1.0, 1]; say('phew', 'mom', A('b3') + 0.8, E('b3') - 0.2); spark = 0.6; }
        if (b === 'b4') { AC.mom.ex = 'giggle'; AC.mom.wave = win(t, A('b4') + 0.6, A('b4') + 2.2); AC.dad.ex = 'worried'; AC.dad.ry = 0.95; say('oh', 'dad', A('b4') + 1.6, E('b4') - 0.7); spark = 0.9; rain = 0.2; }
      }
      /* ================= NIGHT (Luck School at home) ================= */
      if (pl === 'NIGHT') {
        const a2 = A('k2');
        cloudOn = t < A('k4') + 1.3; cloudK = 1 - 0.7 * ez(ph(t, A('k3') + 0.6, E('k3') - 0.5)); if (t >= A('k4') + 0.9) cloudK *= 1 - ph(t, A('k4') + 0.9, A('k4') + 1.3); rain = b === 'k1' ? 0.6 : 0.15;
        put('mom', 1.0, 1.9, 0.2, 'happy');
        if (b === 'k1') { put('dad', -1.9, 1.3, 0.5, 'worried'); AC.dad.arm1 = [-1.5, -0.4, 1]; say('q', 'dad', A('k1') + 2.6, E('k1') - 0.3, 0.2, 0.1); say('can', 'mom', A('k1') + 4.0, E('k1') - 0.2); AC.mom.ex = t > A('k1') + 4.0 ? 'giggle' : 'happy'; }
        else { walk('dad', [-1.9, 1.3], [-2.3, -0.3], a2 + 0.3, a2 + 1.3, 0.4, 'happy', { ry0: 0.5 });
          const q = popK(a2 + 1.2, A('k3') + 0.3); S.lb.school.visible = q > 0.02; if (q > 0.02) { const bs = S.lb.school.userData.base; S.lb.school.scale.set(bs[0] * q, bs[1] * q, 1); S.lb.school.position.set(-2.4, 5.7, -3.2); }
          if (t >= a2 + 1.8) { armsFwd('dad', 1, -0.95); S.nb.visible = true; S.nb.userData.k = U.easeBack(ph(t, a2 + 1.8, a2 + 2.2)); AC.dad.headX = b === 'k3' ? 0.2 : 0.1; }
          if (b === 'k3') { const n = dayN(t); S.lb.day.userData.set('วันที่ ' + n); say('day', 'dad', A('k3') + 0.4, E('k3') - 0.1, 0, 0.15); AC.dad.ex = n > 14 ? 'giggle' : 'happy';
            S.minis.forEach((c, i) => { const s0 = A('k3') + 0.9 + i * 0.95, s = t - s0; c.visible = s > 0 && s < 1.6; if (c.visible) { c.position.set(-2.3 + 0.9 * Math.sin(i * 2.1) + 0.2 * Math.sin(s * 3), 2.3 + s * 1.5, 0.5); c.scale.setScalar(0.5 * Math.sin(Math.min(1, s / 1.6) * PI)); c.lookAt(camera.position); } }); spark = 0.4; }
          if (b === 'k4') { const q8 = popK(A('k4') + 0.5, E('k4') - 0.5); S.ring80.visible = q8 > 0.02; S.ring80.scale.setScalar(q8); S.ring80.position.set(0.4, 5.6, -1.4); S.ring80.userData.set(Math.round(0.8 * eo(ph(t, A('k4') + 0.7, A('k4') + 2.2)) * 50) / 50 || 0.02); S.ring80.lookAt(camera.position);
            say('p80', [0.4, 5.6, -1.2], A('k4') + 1.0, E('k4') - 0.5); AC.dad.ex = 'giggle'; AC.mom.ex = 'giggle'; AC.mom.wave = win(t, A('k4') + 1.4, A('k4') + 3.4); AC.dad.headX = 0; spark = 0.9; F = S.F.set(-0.6, 3.6, -0.4);
            const ck = popK(A('k4') + 1.3, A('k4') + 2.9); S.dClover.visible = ck > 0.02; S.dClover.scale.setScalar(1.1 * ck); S.dClover.position.set(-2.3, 4.85 + 0.4 * ph(t, A('k4') + 1.3, A('k4') + 2.9), -0.3); S.dClover.lookAt(camera.position); }
        }
      }
      /* ================= STREET2 (day 30) ================= */
      if (pl === 'STREET2') {
        const a = A('f1'), a2 = A('f2'), DROP = [-0.8, 1.1], GP = [2.6, 1.3], DP = [-0.1, 1.2];
        if (t >= A('f3') + 0.2) { walk('biz', [6.8, -2.4], [2.9, -2.6], A('f3') + 0.2, A('f3') + 1.5, 0.45, 'giggle'); hold(S.tea, 'biz', 1, { dy: -0.05, s: 0.9 }); AC.biz.arm1 = [-1.0, 0.25, 1]; }
        walk('gma', [-2.8, 1.2], GP, a + 0.2, a + 3.2, 0.95, 'happy'); const turned = t >= a2 + 2.5; if (turned) { AC.gma.ry = lerp(0.95, -0.05, ez(ph(t, a2 + 2.5, a2 + 3.0))); AC.gma.ex = t > a2 + 3.8 ? 'giggle' : 'worried'; }
        const fall = ph(t, a + 1.5, a + 2.1), pick = a2 + 1.3, give = a2 + 3.6;
        if (t < a2 + 0.2) { walk('dad', [-5.9, 0.5], [-3.5, 0.9], a + 1.2, a + 2.8, 0.75, 'happy'); say('ex', 'dad', a + 3.0, a + 4.6, 0, 0.1); if (t > a + 3.0) AC.dad.ex = 'worried'; }
        else if (t < a2 + 1.8) { walk('dad', [-3.5, 0.9], [DROP[0] - 0.9, DROP[1]], a2 + 0.2, a2 + 0.9, 0.9, 'happy'); const bend = Math.sin(PI * ph(t, a2 + 0.9, a2 + 1.7)); AC.dad.rx = 0.5 * bend; AC.dad.arm1 = [-0.9, 0.2, bend]; }
        else { walk('dad', [DROP[0] - 0.9, DROP[1]], DP, a2 + 1.8, a2 + 2.6, 0.8, 'giggle'); if (t < give) AC.dad.arm1 = [-0.9, 0.5, 1]; say('drop', 'dad', a2 + 2.2, a2 + 3.9); say('ty', 'gma', a2 + 3.9, E('f2') - 0.2); }
        if (t >= a + 1.5) { if (t < pick) { S.note.visible = true; S.note.position.set(DROP[0] + 0.2 * Math.sin(fall * 9) * (1 - fall), lerp(1.3, 0.02, fall), DROP[1]); S.note.rotation.y = 0.5 + (1 - fall) * 3; S.note.rotation.z = (1 - fall) * 0.6 * Math.sin(fall * 12); S.note.scale.setScalar(1.25); if (b === 'f1' && t > a + 2.2) { sparkAt = [DROP[0], 0.5, DROP[1]]; spark = 0.4; } }
          else if (t < give) hold(S.note, 'dad', 1, { dy: 0.18, face: true, s: 1.2, flat: true }); else { AC.gma.arm_1 = [-0.9, 0.4, 1]; hold(S.note, 'gma', -1, { dy: 0.18, face: true, s: 1.2, flat: true }); } }
        if (t >= give + 0.4 && b === 'f2') S.hearts.forEach((h, i) => { const s = (t - give - 0.4 - i * 0.4) % 2.0; h.visible = t > give + 0.4 + i * 0.4 && s < 1.7; if (h.visible) { h.position.set(0.6 + i * 0.5, 3.9 + s * 0.9, 1.5); h.scale.setScalar(0.3 * Math.sin(Math.min(1, s / 1.7) * PI)); h.lookAt(camera.position); } });
        if (t >= A('f3')) { const u = walk('mom', [-6.2, 0.5], [-3.1, 1.0], A('f3') + 0.2, A('f3') + 1.6, 0.6, 'giggle'); AC.mom.wave = u >= 1 && t < A('f3') + 3.6; AC.dad.ex = 'giggle'; AC.gma.ex = 'giggle';  AC.dad.wave = win(t, A('f3') + 2.0, A('f3') + 4.0); AC.dad.ry = 0.5; say('wave', 'mom', A('f3') + 1.7, A('f3') + 3.6); spark = 0.9; }
      }

      /* ---------- apply cast ---------- */
      NAMES.forEach((n) => { const c = Cst[n], a = AC[n], u = c.userData; c.visible = a.v; if (!a.v) return;
        c.position.set(a.x, a.y, a.z); c.rotation.set(a.rx, a.ry, 0); u.setExpr(a.ex); u.tick(t, { wave: a.wave }); u.head.rotation.x = a.headX || 0;
        if (a.arm1) { u.arm1.rotation.x = lerp(u.arm1.rotation.x, a.arm1[0], a.arm1[2]); u.arm1.rotation.z = lerp(u.arm1.rotation.z, a.arm1[1], a.arm1[2]); }
        if (a.arm_1) { u['arm-1'].rotation.x = lerp(u['arm-1'].rotation.x, a.arm_1[0], a.arm_1[2]); u['arm-1'].rotation.z = lerp(u['arm-1'].rotation.z, -a.arm_1[1], a.arm_1[2]); }
        c.updateMatrixWorld(true); });
      /* held props */
      HOLD.forEach(([obj, who, side, o]) => { const c = Cst[who]; if (!c.visible) { obj.visible = false; return; } c.userData[side > 0 ? 'hand1' : 'hand-1'].getWorldPosition(w); obj.position.set(w.x, w.y + (o.dy || 0.12), w.z + 0.08); obj.scale.setScalar(o.s || 1); if (o.face) { obj.lookAt(camera.position); if (o.flat) obj.rotateX(PI / 2); } });
      /* two-hand papers / notebook in front of the chest */
      [[S.paperD, 'dad'], [S.paperM, 'mom'], [S.nb, 'dad']].forEach(([p, n]) => { if (!p.visible) return; const c = Cst[n]; if (!c.visible) { p.visible = false; return; } const u = c.userData; u.hand1.getWorldPosition(v); u['hand-1'].getWorldPosition(w); v.add(w).multiplyScalar(0.5);
        const k = p.userData.k == null ? 1 : p.userData.k; p.position.set(v.x + 0.12 * Math.sin(c.rotation.y), v.y + (p === S.nb ? 0.12 : 0.34), v.z + 0.12 * Math.cos(c.rotation.y)); p.scale.setScalar(1.45 * Math.max(0.001, k)); p.rotation.set(p === S.nb ? 0.85 : -0.3, c.rotation.y, 0); });
      /* dad's rain cloud */
      const dad = Cst.dad;
      if (cloudOn && dad.visible && cloudK > 0.02) { S.cloud.visible = true; const off = dadTalk ? [-1.35, 4.35, -0.5] : [0, 4.95, 0]; S.cloud.position.set(dad.position.x + off[0], dad.position.y * 0.3 + off[1] + 0.06 * Math.sin(t * 1.4), dad.position.z + off[2]); S.cloud.scale.setScalar(1.15 * cloudK); S.cloud.userData.tick(t * rain); S.cloud.rotation.y = 0.3; }
      /* bubbles */
      SAY.forEach(([l, who, a, z, dx, dy]) => { const k = popK(a, z); l.visible = k > 0.02; if (!l.visible) return; const bs = l.userData.base; l.scale.set(bs[0] * k, bs[1] * k, 1);
        if (typeof who === 'string') { const c = Cst[who]; l.position.set(c.position.x + dx, c.position.y + HEAD[who] + dy, c.position.z + 0.2); } else l.position.set(who[0], who[1], who[2]); });
      /* sparkles follow the scene's lead */
      KC.sparkAt(S.spark, t, spark);
      if (sparkAt) S.spark.forEach((s, i) => { if (!s.userData.p0) s.userData.p0 = s.position.clone(); s.position.set(sparkAt[0] + (s.userData.p0.x) * 0.2, sparkAt[1] + (s.userData.p0.y - 1.2) * 0.25, sparkAt[2] + s.userData.p0.z * 0.2); });
      else S.spark.forEach((s) => { if (s.userData.p0) s.position.copy(s.userData.p0); });
      KC.confettiAt(S.conf, t, A('f3') + 0.6);
      /* focus */
      if (!F) { F = S.F; const mom = Cst.mom;
        if (dad.visible && mom.visible) F.set((dad.position.x + mom.position.x) / 2, 2.7, (dad.position.z + mom.position.z) / 2);
        else if (mom.visible) F.set(mom.position.x, 2.7, mom.position.z); else if (dad.visible) F.set(dad.position.x, 2.7, dad.position.z); else F.set(0.5, 1.5, 0.5);
        if (b === 's1') F.set(NOTE[0], 0.4, NOTE[1]); if (/^f|r1|q1/.test(b)) F.set(dad.position.x + 0.8, 2.6, 1.2); }
      S.foc.position.copy(F);
      window.__dbg = { camera, t, b, pl, s: Cst };
    },
    bgAt: () => P.sky,
    hud(g, tR, { W }) {
      const t = Dt(tR), b = beatOf(t);
      const pill = (x, y, txt, o) => { o = o || {}; g.font = (o.w || 800) + ' ' + (o.px || 32) + 'px Kanit,sans-serif'; const tw = g.measureText(txt).width, h = (o.px || 32) * 1.7; g.fillStyle = o.bg || 'rgba(255,248,236,.94)'; g.beginPath(); g.roundRect(x, y - h / 2, tw + (o.px || 32) * 1.4, h, h / 2); g.fill(); g.fillStyle = o.fg || '#5a4034'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(txt, x + (o.px || 32) * 0.7, y + 2); return tw + (o.px || 32) * 1.4; };
      g.save();
      /* REC bar: score + principles found; timer in the newspaper test; day counter in Luck School */
      if (win(t, A('m1'), E('f3'))) {
        if (b === 'l3') { const k = ph(t, A('l3') + 0.5, E('l3') - 0.4), s = Math.round(120 * k); KC.hudRec(g, t, W, { p: k, label: 'จับเวลา ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + ' / 2:00', blink: true }); }
        else if (b === 'k3') { const n = dayN(t); KC.hudRec(g, t, W, { p: n / 30, label: 'โรงเรียนโชค วันที่ ' + n + ' / 30', blink: n < 30 }); }
        else { const [m, d] = score(t), n = tipsAt(t); KC.hudRec(g, t, W, { p: n / 4, label: 'โชควันนี้  แม่ ' + m + ' : ' + d + ' พ่อ   ·   เคล็ดลับ ' + n + '/4', blink: false }); }
      }
      /* source tag */
      const tg = TAG(t); if (tg) { const soft = tg[0] === 'เรื่องสมมติ' || tg[0] === 'ภาพจำลอง' || tg[0] === 'คำถามสมมติ'; const x = pill(56, 1365, tg[0], { px: 30, bg: soft ? 'rgba(255,248,236,.94)' : '#e8743f', fg: soft ? '#7a4a32' : '#fff8ec' }); pill(56 + x + 10, 1365, tg[1], { px: 26, w: 600 }); }
      /* tip banner when a principle is found */
      TIPS.forEach(([id, name], i) => { if (b !== id) return; const a = cl((t - A(id) - 0.2) / 0.3) * (1 - cl((t - E(id) + 0.8) / 0.3)); if (a <= 0) return; g.globalAlpha = a; g.fillStyle = '#e8743f'; g.beginPath(); g.roundRect(56, 1236, 500, 92, 46); g.fill(); g.fillStyle = '#fff8ec'; g.font = '800 44px Kanit,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('เคล็ดลับที่ ' + (i + 1) + ' จาก 4', 92, 1284); g.globalAlpha = 1; });
      /* recap card */
      if (b === 'r1' || (b === 'q1' && t < A('q1') + 0.4)) {
        const a = cl((t - A('r1')) / 0.4) * (1 - cl((t - A('q1')) / 0.4)), x0 = 60, y0 = 450, wd = W - 60 - 170;
        g.globalAlpha = a; g.fillStyle = 'rgba(255,248,236,.96)'; g.beginPath(); g.roundRect(x0, y0, wd, 700, 36); g.fill();
        TIPS.forEach(([, name, sub], i) => { const k = cl((t - A('r1') - 0.5 - i * 0.9) / 0.35), y = y0 + 84 + i * 124; g.globalAlpha = a * k; g.fillStyle = 'rgba(232,116,63,.12)'; g.beginPath(); g.roundRect(x0 + 20, y - 52, wd - 40, 104, 28); g.fill();
          g.fillStyle = '#e8743f'; g.beginPath(); g.arc(x0 + 78, y, 36, 0, 6.3); g.fill(); g.fillStyle = '#fff8ec'; g.font = '800 46px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), x0 + 78, y + 3);
          g.textAlign = 'left'; g.fillStyle = '#5a4034'; g.font = '800 44px Kanit,sans-serif'; g.fillText(name, x0 + 136, y - 18); g.font = '600 28px Kanit,sans-serif'; g.fillStyle = '#7a4a32'; g.fillText(sub, x0 + 136, y + 26); });
        const k5 = cl((t - A('r1') - 4.6) / 0.4); g.globalAlpha = a * k5; g.textAlign = 'center'; g.fillStyle = '#e8743f'; g.font = '800 40px Kanit,sans-serif'; g.fillText('ดวงแบบสุ่มคุมไม่ได้ แต่ 4 ข้อนี้ฝึกได้', x0 + wd / 2, y0 + 590);
        g.fillStyle = '#5a4034'; g.font = '600 30px Kanit,sans-serif'; g.fillText('เงินในหนังสือพิมพ์อยู่ตรงนั้นตลอด แค่ต้องเงยหน้ามอง', x0 + wd / 2, y0 + 646);
        g.globalAlpha = 1;
      }
      g.restore();
    },
    caps: (() => {
      const cap = (id, lines, o) => Object.assign({ t0: A(id) + 0.2, t1: E(id) - 0.12, y: 300, lines }, o || {});
      const two = (id, s1, a, s2, bb, o) => cap(id, [[s1, [a, O]], [s2, [bb, BR, 600]]], o);
      const Lc = [
        { t0: 0, t1: A('h1') - 0.5, y: 320, instant: true, lines: [[150, ['คนโชคดี', O]], [112, ['ทำอะไรต่างจากเรา?', GD]], [56, ['นักจิตวิทยาตามดูมา 10 ปี', BR, 600]]] },
        two('h1', 74, 'นักจิตวิทยาคนหนึ่ง แอบซ่อนเงินรางวัล', 58, 'ไว้ในหนังสือพิมพ์ธรรมดา ๆ'),
        two('h2', 76, 'คนดวงซวยเปิดผ่าน... แต่มองไม่เห็น', 64, 'ทำไมกัน?'),
        two('m1', 78, 'เช้าวันเดียวกัน บ้านเดียวกัน', 58, 'แม่ "สายเฮง" ตื่นมายิ้มรับวัน'),
        two('m2', 74, 'ส่วนพ่อ "สายซวย" นาฬิกาไม่ปลุก', 58, 'รีบจนเดินชนขอบประตู'),
        two('s1', 76, 'หน้าร้านชานม มีแบงก์ร้อยตกอยู่', 54, 'ทีมทดลองแอบวางไว้ รอดูว่าใครจะเห็น'),
        two('s2', 74, 'พ่อก้มดูมือถือ เดินข้ามแบงก์ไป', 56, 'ยืนข้างคุณลุง แต่ไม่คุยกันสักคำ'),
        two('s3', 80, 'แม่เดินมาทางเดียวกัน', 62, 'เห็นปุ๊บ เก็บปั๊บ'),
        two('s4', 74, 'แล้วเลี้ยงชานมคุณลุงข้าง ๆ', 54, 'คุยไปคุยมา ได้เพื่อนใหม่เป็นนักธุรกิจ'),
        two('s5', 86, 'โอกาสเท่ากันเป๊ะ', 62, 'แล้วอะไรทำให้ผลต่างกัน?'),
        two('l1', 70, 'นักจิตวิทยาอังกฤษ ริชาร์ด ไวส์แมน', 58, 'ตามศึกษาคน 400 คน นานราว 10 ปี'),
        two('l2', 84, 'โจทย์ง่ายมาก', 58, 'นับสิ ว่าหนังสือพิมพ์นี้มีกี่รูป'),
        two('l3', 78, 'สายซวย ตั้งใจนับทีละรูป', 58, 'ใช้เวลาเฉลี่ยราว 2 นาที'),
        two('l4', 80, 'สายเฮง ใช้ไม่กี่วินาที', 56, 'เพราะหน้า 2 เขียนตัวโตครึ่งหน้าว่า...', { y: 280 }),
        two('l5', 76, 'กลางเล่มยังมีอีกข้อความ', 56, 'บอกว่าเห็น ก็รับเงินรางวัลไปเลย', { y: 280 }),
        two('l6', 76, 'แต่สายซวยก็ยังเปิดผ่าน', 58, 'ไม่ใช่ตาไม่ดี... แต่เกร็งเกินไป', { y: 280 }),
        two('l7', 68, 'อีกการทดลอง: ให้จ้องจุดกลางจอ', 50, 'พอมีเงินรางวัลมากดดัน ก็ไม่เห็นจุดใหญ่ที่ขอบจอ', { y: 280 }),
        two('l8', 88, 'ยิ่งเพ่ง ยิ่งพลาด', 58, 'ใจสบาย ตาถึงมองได้กว้าง'),
        two('g1', 76, 'งานเลี้ยงก็เหมือนกัน', 56, 'พ่อยืนมุมเดิม คุยกับเพื่อนคนเดิม'),
        two('g2', 66, 'แม่เล่นเกม: ทักเฉพาะคนเสื้อเหลือง', 54, 'เลยได้รู้จักคนที่ไม่เคยคิดจะคุยด้วย'),
        two('g3', 74, 'เหมือนเก็บแอปเปิลในสวน', 50, 'เดินทางเดิมทุกวัน ลูกก็หมด · ลองทางใหม่ ลูกเต็มต้น'),
        two('g4', 76, 'สายเฮงยิ้มบ่อยกว่า 2 เท่า', 56, 'สบตามากกว่า คนเลยอยากคุยด้วย'),
        two('g5', 90, 'ข้อ 1 เปิดรับโอกาส', 58, 'ใจสบาย · คนใหม่ · ทางใหม่'),
        two('g6', 72, 'มีคนชวนแม่ไปร่วมงานใหม่', 56, 'แม่ขอหยุดฟังใจตัวเองก่อนตอบ'),
        two('g7', 90, 'ข้อ 2 ฟังลางสังหรณ์', 52, 'สายเฮงเชื่อสัญชาตญาณ และหาเวลาให้ใจนิ่ง'),
        two('t1', 74, 'ถ้างั้น สายเฮงซื้อลอตเตอรี่', 62, 'ก็ต้องถูกบ่อยกว่าสิ?'),
        two('t2', 80, 'ไวส์แมนลองกับ 700 คน', 52, 'สายเฮงมั่นใจว่าจะถูก มากกว่าสายซวย 2 เท่า'),
        two('t3', 80, 'ผลออกมา... ถูกพอ ๆ กัน', 58, 'ดวงแบบสุ่ม ไม่มีใครคุมได้'),
        two('t4', 74, 'แต่กับเรื่องที่ต้องลงแรง', 56, 'คนที่เชื่อว่าจะสำเร็จ พยายามนานกว่า'),
        two('t5', 78, 'ข้อ 3 เชื่อว่าเรื่องดีกำลังมา', 58, 'เลยกล้าลอง และไม่เลิกง่าย ๆ'),
        two('b1', 74, 'คำถามสมมติจากงานวิจัย', 50, 'คุณอยู่ในธนาคาร โจรบุกปล้น ลูกหลงโดนแขนคุณ'),
        two('b2', 78, 'สายซวยตอบว่า', 60, '"ซวยชะมัด ทำไมต้องเป็นฉัน"'),
        two('b3', 78, 'สายเฮงตอบว่า', 60, '"โชคดีนะ ที่ไม่โดนหัว"'),
        two('b4', 84, 'ข้อ 4 พลิกร้ายให้เป็นดี', 52, 'เรื่องเดียวกัน แค่มองว่า "แย่กว่านี้ก็เป็นได้"'),
        two('k1', 72, 'ทั้ง 4 ข้อ ไม่ใช่ดวง แต่เป็นนิสัย', 64, 'แล้วฝึกกันได้ไหม?'),
        two('k2', 74, 'ไวส์แมนเปิด "โรงเรียนโชค"', 52, 'ให้อาสาสมัครใช้ชีวิตแบบสายเฮง 1 เดือน'),
        two('k3', 84, 'พ่อเลยลองบ้าง', 52, 'จดเรื่องดีวันละข้อ เปลี่ยนทางเดิน ทักคนใหม่'),
        cap('k4', [[78, ['ครบเดือน 80% บอกว่า', O]], [58, ['สุขขึ้น และรู้สึกโชคดีขึ้น', BR, 600]], [30, ['(ตัวเลขจากที่ผู้ร่วมทดลองรายงานเอง)', BR, 600]]]),
        two('f1', 72, 'วันที่ 30 ทางเดิมหน้าร้านชานม', 58, 'คราวนี้พ่อเงยหน้า... แล้วก็เห็น'),
        two('f2', 74, 'พ่อวิ่งเอาแบงก์ไปคืนคุณยาย', 56, 'ได้รอยยิ้ม กับเพื่อนใหม่อีกคน'),
        two('f3', 84, 'ถนนเดิม คนเดิม', 58, 'ที่เปลี่ยน คือสายตาที่ใช้มอง'),
        cap('r1', [[88, ['4 เคล็ดลับคนโชคดี', O]]], { y: 330 }),
        cap('q1', [[62, ['4 ข้อนี้ คุณทำข้อไหนอยู่แล้ว?', O]], [58, ['คอมเมนต์เลขมาเลย', BR, 600]], [70, ['1 · 2 · 3 · 4', GR]], [26, ['ที่มา: R. Wiseman, The Luck Factor (2003) · Skeptical Inquirer 27(3), 2003', BR, 600]]]),
      ];
      return Lc.map((c) => Object.assign({}, c, { t0: Rt(c.t0), t1: Rt(c.t1) }));
    })(),
    trans: SW.map(([x, , ty]) => ({ t: Rt(x) - 0.5, dur: 1.0, type: ty, color: '#9fc6ef' })),
    audio: (() => {
      const a = [[0.15, 'chime'], [0.5, 'twinkle']];
      SW.forEach(([x]) => a.push([x - 0.5, 'glide', { dur: 1 }]));
      a.push([A('h1') + 0.5, 'paper'], [A('h1') + 1.8, 'coin'], [A('h1') + 2.6, 'pop'], [A('h2') + 1.6, 'pop']);
      a.push([A('m1') + 0.6, 'twinkle'], [A('m1') + 1.2, 'soft'], [A('m2') + 1.0, 'pop'], [A('m2') + 1.3, 'pop'], [A('m2') + 3.5, 'bonk'], [A('m2') + 3.8, 'drip']);
      a.push([A('s1') + 0.8, 'pop'], [A('s1') + 1.2, 'shimmer'], [A('s2') + 2.2, 'paper'], [A('s2') + 4.3, 'pop'], [A('s3') + 2.0, 'bell'], [A('s3') + 3.1, 'paper'], [A('s3') + 3.4, 'coin'], [A('s3') + 3.7, 'chime']);
      a.push([A('s4') + 2.0, 'pop'], [A('s4') + 2.4, 'bubble'], [A('s4') + 3.3, 'pop'], [A('s4') + 4.6, 'pop'], [A('s4') + 4.8, 'coin'], [A('s5') + 0.6, 'pop'], [A('s5') + 2.6, 'bell']);
      a.push([A('l1') + 0.4, 'chime'], [A('l2') + 1.6, 'paper'], [A('l2') + 1.8, 'paper']); for (let i = 0; i < 16; i++) a.push([A('l3') + 0.6 + i * 0.3, 'tok']);
      a.push([A('l4') + 0.7, 'paper'], [A('l4') + 0.9, 'bell'], [A('l4') + 1.3, 'chime'], [A('l5') + 0.5, 'paper'], [A('l5') + 1.0, 'coin'], [A('l5') + 1.2, 'coin'], [A('l5') + 1.4, 'coin'], [A('l5') + 2.0, 'pop'], [A('l6') + 1.0, 'paper'], [A('l6') + 1.6, 'pop'], [A('l6') + 2.4, 'drip']);
      a.push([A('l7') + 0.4, 'soft'], [A('l7') + 1.6, 'tok'], [A('l7') + 2.6, 'tok'], [A('l7') + 3.6, 'pop'], [A('l8') + 0.5, 'soft'], [A('l8') + 1.4, 'pop'], [A('l8') + 1.8, 'twinkle']);
      a.push([A('g1') + 1.0, 'pop'], [A('g1') + 2.6, 'pop'], [A('g2') + 0.3, 'bell'], [A('g2') + 2.9, 'pop'], [A('g2') + 3.6, 'pop'], [A('g2') + 4.9, 'pop'], [A('g2') + 5.0, 'coin'], [A('g3') + 0.8, 'pop'], [A('g3') + 2.0, 'pop'], [A('g3') + 3.2, 'glide', { dur: 0.8 }], [A('g3') + 4.1, 'tok'], [A('g3') + 4.2, 'chime']);
      a.push([A('g4') + 1.0, 'pop'], [A('g4') + 1.4, 'bubble'], [A('g4') + 2.2, 'bubble'], [A('g5') + 0.3, 'bell'], [A('g5') + 0.5, 'shimmer'], [A('g6') + 0.8, 'pop'], [A('g6') + 2.6, 'soft'], [A('g6') + 3.4, 'soft'], [A('g6') + 4.2, 'soft'], [A('g7') + 0.3, 'bell'], [A('g7') + 0.5, 'shimmer'], [A('g7') + 0.8, 'coin']);
      a.push([A('t1') + 1.4, 'paper'], [A('t1') + 2.2, 'pop'], [A('t1') + 3.0, 'pop']); for (let i = 0; i < 10; i++) a.push([A('t2') + 0.4 + i * 0.2, 'tok']); a.push([A('t2') + 1.4, 'pop'], [A('t2') + 2.8, 'pop']);
      for (let i = 0; i < 6; i++) a.push([A('t3') + 0.3 + i * 0.2, 'tok']); a.push([A('t3') + 1.6, 'coin'], [A('t3') + 1.85, 'coin'], [A('t3') + 2.05, 'coin'], [A('t3') + 2.3, 'coin'], [A('t3') + 2.6, 'pop'], [A('t4') + 0.6, 'soft'], [A('t4') + 2.0, 'pop'], [A('t4') + 2.4, 'pop'], [A('t4') + 4.4, 'chime'], [A('t5') + 0.3, 'bell'], [A('t5') + 0.5, 'shimmer']);
      a.push([A('b1') + 0.4, 'soft'], [A('b1') + 3.4, 'bonk'], [A('b1') + 3.5, 'pop'], [A('b2') + 0.8, 'pop'], [A('b2') + 1.4, 'drip'], [A('b2') + 2.0, 'drip'], [A('b3') + 0.8, 'pop'], [A('b3') + 1.6, 'coin'], [A('b3') + 1.8, 'twinkle'], [A('b4') + 0.3, 'bell'], [A('b4') + 0.5, 'shimmer'], [A('b4') + 1.6, 'pop']);
      a.push([A('k1') + 2.6, 'pop'], [A('k1') + 4.0, 'pop'], [A('k2') + 1.2, 'chime'], [A('k2') + 1.8, 'paper']); for (let i = 0; i < 5; i++) a.push([A('k3') + 0.9 + i * 0.95, 'twinkle'], [A('k3') + 0.9 + i * 0.95, 'tok']);
      a.push([A('k4') + 0.5, 'soft'], [A('k4') + 1.0, 'bell'], [A('k4') + 1.3, 'bubble'], [A('k4') + 1.5, 'shimmer']);
      a.push([A('f1') + 1.5, 'paper'], [A('f1') + 3.0, 'bell'], [A('f2') + 1.3, 'paper'], [A('f2') + 2.3, 'pop'], [A('f2') + 3.6, 'coin'], [A('f2') + 3.9, 'pop'], [A('f2') + 4.2, 'chime'], [A('f2') + 4.4, 'shimmer'], [A('f3') + 0.5, 'pop'], [A('f3') + 0.6, 'twinkle']);
      a.push([A('r1') + 0.3, 'bell']); for (let i = 0; i < 4; i++) a.push([A('r1') + 0.5 + i * 0.9, 'tok']); a.push([A('r1') + 4.6, 'shimmer'], [A('q1') + 0.3, 'chime']);
      return a.map((x) => [Rt(x[0])].concat(x.slice(1)));
    })(),
    bed: [VE.voiceBed(VOICE), CK.musicBed(Rt(0.2), Rt(A('m2') + 0.8), CK.MUSIC.CUTE), CK.musicBed(Rt(A('m2') + 0.8), Rt(swAt(1)), CK.MUSIC.OOPS), CK.musicBed(Rt(swAt(1) + 0.2), Rt(swAt(2)), CK.MUSIC.CUTE),
      CK.musicBed(Rt(swAt(2) + 0.2), Rt(A('l6')), CK.MUSIC.WARM), CK.musicBed(Rt(A('l6')), Rt(A('l8')), CK.MUSIC.OOPS), CK.musicBed(Rt(A('l8')), Rt(swAt(4)), CK.MUSIC.CUTE),
      CK.musicBed(Rt(swAt(4) + 0.2), Rt(swAt(5)), CK.MUSIC.WARM), CK.musicBed(Rt(swAt(5) + 0.2), Rt(swAt(6)), CK.MUSIC.OOPS), CK.musicBed(Rt(swAt(6) + 0.2), Rt(A('k4')), CK.MUSIC.NIGHT),
      CK.musicBed(Rt(A('k4')), Rt(swAt(7)), CK.MUSIC.HOPE), CK.musicBed(Rt(swAt(7) + 0.2), Rt(A('r1')), CK.MUSIC.HOPE), CK.musicBed(Rt(A('r1')), Rt(E('q1')), CK.MUSIC.WARM)],
  });
})();
