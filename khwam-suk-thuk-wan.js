/* RuNgee cute clay — "วิธีใช้ชีวิตให้มีความสุขในทุกวัน" (series จัดอันดับ Top 10, Top 5), ~171 s.
   One day of dad (06:00 -> 22:00) in one diorama room; lottery dream -> Brickman 1978 -> #5..#1 -> twist -> recap.
   Build: node build.js khwam-suk-thuk-wan.js khwam-suk-thuk-wan.html --kit fact,clay,cute */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, P = KC.pal, O = P.orange, BR = P.brown, GOLD = '#e0a020', PINK = '#ff7a93', GR = '#5aa83c';
  const cl = U.clamp, ez = U.easeIO, eo = U.easeOut, win = (t, a, b) => t >= a && t < b, ph = (t, a, b) => cl((t - a) / (b - a));
  const pop = (t, a) => U.easeBack(cl((t - a) / 0.35));
  const SH = 19.8, DUR = 171.5 + SH, REC_END = 153, VX = 60, BU = 153.2, BU1 = 172.9; /* SH = Buddha segment (โลกธัมมสูตร) inserted before the recap */
  /* พุทธวจนะ inserts: design time p freezes for L real seconds (mini Buddha + quote card); everything else is written in design time t = D(real) */
  const INS = [
    { p: 44.5, L: 5.4, at: [-0.8, 0.9, -1.0], ref: 'ขุททกนิกาย ธรรมบท ข้อ 204', l1: 'สันโดษ เป็นทรัพย์อย่างยิ่ง', l2: 'พอใจในสิ่งที่ตนมี คือทรัพย์ที่ดีที่สุด' },
    { p: 63.42, L: 5.4, at: [-8.8, 0.5, 0.0], ref: 'มัชฌิมนิกาย เทวธาวิตักกสูตร (MN 19)', l1: 'พระพุทธเจ้าตรัสรู้ใต้ต้นโพธิ์', l2: 'และชวนภิกษุไปภาวนาที่โคนไม้ ที่สงบ' },
    { p: 77.9, L: 5.4, at: [-2.5, 1.0, 0.6], ref: 'ขุททกนิกาย อิติวุตตกะ ทานสูตร (Iti 26)', l1: 'ถ้ารู้ผลของการให้ เหมือนที่เรารู้', l2: 'คนจะไม่กินคนเดียว โดยไม่แบ่งใคร' },
    { p: 92.45, L: 5.4, at: [0.6, 1.0, 0.8], ref: 'ขุททกนิกาย สุตตนิบาต มงคลสูตร', l1: 'กตัญญู เป็นมงคลอันสูงสุด', l2: 'คู่กับความถ่อมตน และพอใจในสิ่งที่มี' },
    { p: 112.05, L: 5.4, at: [-1.0, 4.7, -2.8], ref: 'มัชฌิมนิกาย ภัทเทกรัตตสูตร (MN 131)', l1: 'อย่าตามคิดถึงอดีต อย่าพะวงอนาคต', l2: 'ให้เห็นชัด สิ่งที่อยู่ตรงหน้า' },
    { p: 132.45, L: 5.4, at: [-1.0, 4.7, -2.8], ref: 'สังยุตตนิกาย อุปัฑฒสูตร (SN 45.2)', l1: 'มิตรดี คือพรหมจรรย์ทั้งหมด', l2: 'พระอานนท์คิดว่าแค่ครึ่ง พระพุทธเจ้าตอบว่า "ทั้งหมด"' },
  ];
  { let o = 0; INS.forEach((q) => { q.r0 = q.p + o; q.r1 = q.r0 + q.L; o += q.L; }); }
  const INS_ALL = INS.reduce((a, q) => a + q.L, 0), RDUR = DUR + INS_ALL;
  const R = (d) => d + INS.filter((q) => q.p < d).reduce((a, q) => a + q.L, 0);
  const D = (r) => { for (const q of INS) { if (r < q.r0) return r - (q.r0 - q.p); if (r < q.r1) return q.p; } return r - INS_ALL; };
  const insAt = (r) => INS.find((q) => r >= q.r0 && r < q.r1);
  /* story beats (seconds) */
  const B = { hook: 2.6, dream: 6.8, rank: 15.6, five: 20.2, lot: 29.2, n5: 49.2, n4: 63.6, n3: 78.2, n2: 92.8, n1: 112.2, twist: 132.6, recap: 153.2 + SH, ask: 163.2 + SH };
  /* story clock (minutes since 00:00) */
  const CLK = [[0, 360], [2.6, 360], [48.9, 395], [49.2, 450], [63.4, 470], [63.6, 720], [78, 740], [78.2, 900], [92.6, 915], [92.8, 1140], [112, 1175], [112.2, 1200], [132.4, 1260], [132.6, 1290], [153, 1320]];
  const clock = (t) => { for (let i = 1; i < CLK.length; i++) if (t <= CLK[i][0]) return U.lerp(CLK[i - 1][1], CLK[i][1], ph(t, CLK[i - 1][0], CLK[i][0])); return 1320; };
  const hhmm = (m) => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(Math.floor(m % 60)).padStart(2, '0');

  const C = (t, az, el, d, lk, fov) => ({ t, pos: KC.cam(az, el, d, lk), look: lk, fov: fov || 30 });
  const OUT = [-7.2, 2.1, 0.2];
  const CAM = [
    C(0, 0.5, 0.36, 25, [0.4, 2.9, 1.6]), C(2.5, 0.52, 0.37, 25.5, [0.4, 2.9, 1.6]),
    C(2.7, 0.44, 0.36, 26, [1.4, 2.9, -0.6]), C(6.6, 0.46, 0.37, 26.5, [1.2, 2.9, -0.2]), C(9, 0.5, 0.37, 26, [0.4, 2.9, 1.4]), C(15.4, 0.54, 0.38, 27, [0.6, 3.0, 1.0]),
    C(20, 0.52, 0.4, 29, [0.6, 3.2, 0.6]), C(29, 0.5, 0.38, 29, [0.6, 3.1, -0.2]), C(38, 0.47, 0.37, 28, [0.4, 3.0, -0.6]), C(48.9, 0.44, 0.36, 28.5, [0.4, 3.0, -0.4]),
    C(49.1, -0.95, 0.33, 25, [OUT[0], 2.1, -1.2]), C(56, -0.9, 0.33, 25, OUT), C(63.4, -0.84, 0.34, 26, [OUT[0], 2.1, 1.4]),
    C(63.5, 0.56, 0.37, 26, [1.2, 2.9, 1.2]), C(70, 0.52, 0.38, 27, [1.0, 3.0, 1.0]), C(78, 0.5, 0.38, 27.5, [1.0, 3.0, 1.0]),
    C(78.1, 0.66, 0.35, 24, [-2.4, 2.9, 1.2]), C(85, 0.62, 0.36, 25, [-2.2, 3.0, 1.0]), C(92.6, 0.6, 0.37, 26, [-2.0, 3.0, 1.0]),
    C(92.7, 0.5, 0.4, 32, [0.0, 3.0, 0.6]), C(102, 0.48, 0.39, 31.5, [0.0, 3.0, 0.4]), C(112, 0.48, 0.38, 31, [0.0, 3.0, 0.4]),
    C(114, 0.44, 0.35, 29.5, [0.1, 2.9, 0.3]), C(122, 0.5, 0.37, 31, [0.0, 3.0, 0.4]), C(132, 0.48, 0.36, 30.5, [0.0, 2.9, 0.2]),
    C(141, 0.47, 0.36, 31, [0.0, 2.9, 0.3]), C(148, 0.52, 0.4, 32, [0.0, 3.1, 0.6]), C(BU - 0.1, 0.53, 0.4, 32.5, [0.0, 3.1, 0.6]),
    C(BU, 0.45, 0.26, 31, [VX, 3.3, -1.0]), C(160, 0.32, 0.25, 30, [VX, 3.3, -1.0]), C(166, 0.2, 0.24, 29.5, [VX, 3.3, -1.0]), C(BU1 - 0.05, 0.1, 0.24, 29, [VX, 3.3, -1.0]),
    C(BU1 + 0.05, 0.52, 0.4, 32, [0.0, 3.1, 0.6]), C(163 + SH, 0.55, 0.41, 33, [0.0, 3.2, 0.6]), C(DUR, 0.56, 0.42, 34, [0.0, 3.2, 0.6]),
  ];
  /* dad path: [t, x, z, ry] keys; walking bob while moving */
  const DAD = [[0, 0.4, 2.0, 0.45], [2.6, 0.4, 2.0, 0.45], [2.65, 1.0, -0.9, 0.35], [6.8, 1.0, -0.9, 0.35], [8.4, 0.4, 2.0, 0.45], [29.2, 0.4, 2.0, 0.45], [30.8, 4.0, 0.9, -0.2], [48.9, 4.0, 0.9, -0.3],
    [49.0, -7.2, -3.4, -0.6], [49.2, -7.2, -3.4, -0.6], [62.6, -7.2, 3.0, -0.75], [63.4, -7.2, 3.0, -0.75],
    [63.5, 0.0, 1.8, 0.75], [78, 0.0, 1.8, 0.75], [78.1, -2.3, 1.2, 0.55], [92.6, -2.3, 1.2, 0.55], [92.7, 0.4, -1.3, 0.35], [DUR, 0.4, -1.3, 0.35]];
  const keyAt = (K, t) => { let i = 1; while (i < K.length - 1 && t > K[i][0]) i++; const a = K[i - 1], b = K[i], u = ez(ph(t, a[0], b[0])); return [U.lerp(a[1], b[1], u), U.lerp(a[2], b[2], u), U.lerp(a[3], b[3], u), b[0] - a[0] > 0.3 && u > 0 && u < 1 && Math.hypot(b[1] - a[1], b[2] - a[2]) > 0.3]; };
  const BARS = [['คนถูกหวย', 4.0, -1.8, GOLD], ['เพื่อนบ้าน', 3.82, 0.6, '#7aa7e8']];

  VE.run({
    DUR: RDUR, file: 'khwam-suk-thuk-wan', title: 'วิธีใช้ชีวิตให้มีความสุขในทุกวัน', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'จัดอันดับ Top 10', color: '#2ee6c5', icon: 'globe', bg: ['#0f1630', '#1b2a55'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
    capStyle: KC.CAP, vignette: KC.VIGNETTE,
    post: KC.post(KC.focusOn((S) => S.foc, 0)),
    setup({ scene, renderer }) {
      FK.softSfx(); KC.seed(21);
      const AU = VE.audio;
      VE.registerSfx('coins', (t) => { for (let i = 0; i < 6; i++) AU.tone(t + i * 0.07, 1400 + (i % 3) * 260, 0.06, { type: 'triangle', vol: 0.03, rel: 0.05 }); });
      VE.registerSfx('step', (t) => AU.tone(t, 420, 0.05, { type: 'triangle', vol: 0.025, rel: 0.04 }));
      KC.lights(T, scene, renderer);
      const S = {}, add = (o, x, y, z, ry) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; scene.add(o); return o; };
      const R = KC.room(T, { door: false }); scene.add(R.g); S.room = R;
      // clear the outside walking path
      R.outs.cars[1].position.set(-13, -0.2, -4.6); R.outs.trees[0].position.set(-10.4, -0.2, -2.4); R.outs.trees[1].position.set(-11.8, -0.2, -5.6);
      add(KC.rug(T, 2.6, '#ffe39a'), 0.4, 0, 1.2);
      add(KC.bed(T), 3.4, 0, -2.7);
      add(KC.pillow(T), 3.4, 1.55, -4.0);
      add(KC.nightstand(T), 1.3, 0, -4.4);
      add(KC.mug(T), 1.3, 1.1, -4.4, 0.4).scale.setScalar(0.6);
      S.tv = add(KC.tv(T), -1.8, 0, -4.7);
      S.tv.userData.draw((x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#bfe3ff'); g.addColorStop(1, '#ffe8c8'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#7cc95c'; x.beginPath(); x.ellipse(w / 2, h + 40, w * 0.7, 140, 0, 0, PI * 2); x.fill(); x.fillStyle = '#ffd166'; x.beginPath(); x.arc(w * 0.75, 90, 40, 0, PI * 2); x.fill(); });
      add(KC.desk(T), -4.3, 0, 1.7);
      add(KC.laptop(T), -4.25, 1.71, 2.6, PI / 2);
      add(KC.chair(T), -2.95, 0, 2.3, -PI / 2);
      add(KC.plant(T), -4.4, 0, -3.8);
      [['#7aa7e8', 0.16], ['#ff8a65', 0.14], ['#ffd166', 0.15]].forEach(([c, w], i) => add(KC.book(T, c, w, 0.7, 0.55), -4.5, 2.06, 0.5 + i * 0.19, PI / 2));
      add(KC.potSmall(T, '#9bd66f'), R.sill.x, R.sill.y, R.sill.z - 0.8);
      // dinner table (from 19:00)
      S.table = add(KC.table(T, 1.45, 0.85), 0.4, 0, 0.6);
      S.food = new T.Group(); scene.add(S.food);
      [[0.0, 0.5, '#ffb35c'], [0.95, 0.35, '#9bd66f'], [0.45, 1.25, '#ff8a65']].forEach(([x, z, c]) => { KC.mesh(T, new T.CylinderGeometry(0.42, 0.34, 0.08, 28), KC.mat(T, '#ffffff'), x, 0.9, z, S.food); const f = KC.mesh(T, new T.SphereGeometry(0.28, 18, 10, 0, PI * 2, 0, PI / 2), KC.mat(T, c), x, 0.93, z, S.food); f.scale.y = 0.5; });
      KC.mesh(T, new T.CylinderGeometry(0.32, 0.24, 0.24, 24), KC.mat(T, '#fff6e8'), -0.3, 0.97, 1.1, S.food);
      // cast
      S.dad = add(KC.cast(T, 'dad'), 0.4, 0, 2.0, 0.45);
      S.mom = add(KC.cast(T, 'mom'), 3.9, 0, 0.6, -0.4);
      S.gp = add(KC.cast(T, 'grandpa'), -2.2, 0, -1.2, 0.5);
      S.gm = add(KC.cast(T, 'grandma'), 6.8, 0, 1.6, -0.6);
      S.boy = add(KC.cast(T, 'boy'), -0.9, 0, 3.0, 0.4);
      S.girl = add(KC.cast(T, 'girl'), 1.7, 0, 3.0, 0.15);
      S.dog = add(KC.cast(T, 'dog'), -6.2, 0, -2.4, -0.6); S.dog.scale.setScalar(1.15);
      S.cat = add(KC.cast(T, 'cat'), 4.1, 0, 2.9, -0.4); S.cat.scale.setScalar(1.15);
      // props
      S.ticket = KC.ticket(T); S.ticket.scale.setScalar(0.95); scene.add(S.ticket);
      S.coins = []; for (let i = 0; i < 9; i++) { const c = KC.coin(T); c.scale.setScalar(0.8 + 0.25 * (i % 3)); scene.add(c); S.coins.push(c); }
      S.dream = new T.Group(); scene.add(S.dream);
      [[0, 0, 0, 1.15], [0.95, -0.1, 0, 0.85], [-0.95, -0.12, 0, 0.85], [0.4, 0.45, -0.1, 0.8], [-0.45, 0.45, -0.1, 0.8]].forEach(([x, y, z, r]) => KC.mesh(T, new T.SphereGeometry(r, 20, 16), new T.MeshStandardMaterial({ color: '#ffffff', roughness: 1, transparent: true, opacity: 0.9, depthWrite: false }), x, y, z, S.dream));
      S.dots = [0.22, 0.32].map((r) => KC.mesh(T, new T.SphereGeometry(r, 14, 10), new T.MeshStandardMaterial({ color: '#ffffff', roughness: 1, transparent: true, opacity: 0.9, depthWrite: false }), 0, 0, 0, scene));
      S.dreamTxt = KC.label(T, '30 ล้าน!', { px: 72, h: 0.7, bg: null, color: GOLD }); S.dream.add(S.dreamTxt); S.dreamTxt.position.set(0, 0.05, 1.2);
      S.rank = KC.label(T, 'ไทย อันดับ 52', { px: 64, h: 0.8 }); scene.add(S.rank);
      S.rankSub = KC.label(T, 'จาก 147 ประเทศ', { px: 48, h: 0.5, bg: null, color: BR }); scene.add(S.rankSub);
      S.five = [5, 4, 3, 2, 1].map((n, i) => { const l = KC.label(T, String(n), { px: 80, h: 0.85, color: n === 1 ? GOLD : O }); scene.add(l); return l; });
      // Brickman bars
      S.bars = BARS.map(([name, v, x, c]) => { const col = KC.box(T, 1.3, 1, 1.3, c, 0.2, scene, x - 0.2, 0, -2.4); const nm = KC.label(T, name, { px: 54, h: 0.55, color: BR }); scene.add(nm); const val = KC.label(T, v.toFixed(2), { px: 72, h: 0.7, color: c === GOLD ? GOLD : '#4f7fc4' }); scene.add(val); return { col, nm, val, v, x: x - 0.2 }; });
      // #4 gift + money split
      S.gift = KC.gift(T, '#ff9fb2'); S.gift.scale.setScalar(0.55); scene.add(S.gift);
      S.self = KC.label(T, 'ใช้กับตัวเอง', { px: 52, h: 0.55, color: BR }); scene.add(S.self);
      S.other = KC.label(T, 'ใช้กับคนอื่น', { px: 52, h: 0.55, color: O }); scene.add(S.other);
      S.amt = KC.label(T, '$5 หรือ $20 ก็สุขพอกัน', { px: 52, h: 0.55, color: GOLD }); scene.add(S.amt);
      S.hearts = []; for (let i = 0; i < 10; i++) { const h = KC.heart(T, i % 3 ? PINK : '#ffb0c0'); scene.add(h); S.hearts.push(h); }
      // #3 notebook + results
      S.note = KC.notebook(T, '#7aa7e8'); scene.add(S.note);
      S.res = [['ออกกำลังกาย ↑', GR], ['อาการป่วย ↓', '#4f7fc4'], ['มองอนาคต ↑', O]].map(([s, c]) => { const l = KC.label(T, s, { px: 50, h: 0.52, color: c }); scene.add(l); return l; });
      // #2 phone + wandering thoughts + ring
      S.phone = KC.phone(T); S.phone.scale.setScalar(1.3); scene.add(S.phone);
      S.thinks = ['งานพรุ่งนี้...', 'เงินพอไหม...', 'ไลก์กี่คน...'].map((s) => { const g = new T.Group(); const m = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 1, transparent: true, opacity: 0.85, depthWrite: false }); [[0, 0, 0.62], [0.55, -0.05, 0.45], [-0.55, -0.05, 0.45]].forEach(([x, y, r]) => KC.mesh(T, new T.SphereGeometry(r, 16, 12), m, x, y, 0, g)); const l = KC.label(T, s, { px: 44, h: 0.42, bg: null, color: BR }); l.position.set(0, 0, 0.7); g.add(l); scene.add(g); return g; });
      S.ring = KC.ring(T, 0.469, O, '#fff3e0', 0.85); scene.add(S.ring);
      S.ringTxt = KC.label(T, '46.9%', { px: 64, h: 0.55, bg: null, color: O }); scene.add(S.ringTxt);
      S.ringSub = KC.label(T, 'ของเวลาที่ตื่น ใจลอย', { px: 44, h: 0.42, bg: null, color: BR }); scene.add(S.ringSub);
      // #1 labels
      S.h724 = KC.label(T, 'ตามชีวิต 724 คน', { px: 56, h: 0.6 }); scene.add(S.h724);
      S.hYear = KC.label(T, '1938 → วันนี้', { px: 56, h: 0.6, color: BR }); scene.add(S.hYear);
      S.age50 = KC.label(T, 'อายุ 50 · ความสัมพันธ์ดี', { px: 46, h: 0.5, tail: true }); scene.add(S.age50);
      S.age80 = KC.label(T, 'อายุ 80 · แข็งแรงสุด', { px: 46, h: 0.5, tail: true, color: GR }); scene.add(S.age80);
      // twist
      S.miss = KC.label(T, 'ไม่ถูกสักตัว...', { px: 56, h: 0.6, tail: true, color: '#4f7fc4' }); scene.add(S.miss);
      S.sm1 = KC.label(T, 'คนถูกหวย 3.33', { px: 48, h: 0.5, color: GOLD }); scene.add(S.sm1);
      S.sm2 = KC.label(T, 'คนทั่วไป 3.82', { px: 48, h: 0.5, color: '#4f7fc4' }); scene.add(S.sm2);
      S.smT = KC.label(T, 'เพลินกับเรื่องเล็กๆ', { px: 44, h: 0.45, bg: null, color: BR }); scene.add(S.smT);
      // Buddha island (โลกธัมมสูตร) — ภาพจำลองตามคติความเชื่อ
      const isle = KC.skyIsle(T, 11, 9); isle.position.set(VX, 0, 0); scene.add(isle);
      add(KC.bodhi(T, 1.1), VX - 2.6, 0, -2.6);
      [[VX + 3.8, 2.6, 0.8], [VX - 4.2, 2.4, 0.7], [VX + 3.4, -2.8, 0.9]].forEach(([x, z, k]) => { const b = KC.mesh(T, new T.SphereGeometry(0.55, 18, 14), KC.mat(T, '#8fd36a'), x, 0.3, z, scene); b.scale.set(k, 0.65 * k, k); });
      add(KC.lotus(T), VX, 0, -0.4);
      S.bud = add(KC.buddha(T), VX, 0.42, -0.4, 0.15);
      S.LD = [['ได้ลาภ', 0], ['เสื่อมลาภ', 0], ['ได้ยศ', 0], ['เสื่อมยศ', 0], ['สรรเสริญ', 0], ['นินทา', 0], ['สุข', 1], ['ทุกข์', 2]].map(([w, k], i) => { const l = KC.label(T, w, { px: k ? 70 : 50, h: k ? 0.78 : 0.52, color: k === 1 ? O : k === 2 ? '#4f7fc4' : BR }); l.userData.a = i / 8 * PI * 2; l.userData.k = k; scene.add(l); return l; });
      S.sim = KC.label(T, 'ภาพจำลองตามคติความเชื่อ', { px: 40, h: 0.4, bg: null, color: BR }); scene.add(S.sim);
      S.mini = new T.Group(); S.mini.add(KC.lotus(T, 0.5)); { const mb = KC.buddha(T, { scale: 0.62 }); mb.position.y = 0.2; S.mini.add(mb); S.miniB = mb; } scene.add(S.mini);
      S.miniGlow = new T.Sprite(new T.SpriteMaterial({ map: KC.tex(T, 64, 64, (x) => { const g2 = x.createRadialGradient(32, 32, 0, 32, 32, 32); g2.addColorStop(0, 'rgba(255,230,150,.9)'); g2.addColorStop(1, 'rgba(255,230,150,0)'); x.fillStyle = g2; x.fillRect(0, 0, 64, 64); }), transparent: true, depthWrite: false })); scene.add(S.miniGlow);
      S.spark = KC.sparkles(T, scene, 40, [-4.5, 5, 1.0, 6.5, -4, 4]);
      S.spark2 = KC.sparkles(T, scene, 26, [VX - 5, VX + 5, 1.0, 7, -4, 3]);
      S.foc = new T.Object3D(); scene.add(S.foc);
      KC.shadows(scene, R.noCast);
      S.v = new T.Vector3(); S.v2 = new T.Vector3();
      return S;
    },
    update(tR, S, { camera }) {
      const t = D(tR), IQ = insAt(tR);
      if (IQ) { const u = (tR - IQ.r0) / IQ.L; VE.camAt(CAM, IQ.p, camera, 0.1); const dv = new T.Vector3(); camera.getWorldDirection(dv); camera.position.addScaledVector(dv, 1.4 * Math.sin(PI * u)); }
      else VE.camAt(CAM, t, camera, 0.1);
      const v = S.v, hp = (o, dy) => { o.updateMatrixWorld(true); o.userData.head.getWorldPosition(v); v.y += dy || 0; return v; };
      const handP = (o, k) => { o.updateMatrixWorld(true); o.userData[k].getWorldPosition(S.v2); return S.v2; };
      const show = (l, a, b, x, y, z) => { const on = win(t, a, b); l.visible = on; if (!on) return false; const k = pop(t, a) * (1 - cl((t - (b - 0.3)) / 0.3)), bs = l.userData.base; if (bs) l.scale.set(bs[0] * k, bs[1] * k, 1); else l.scale.setScalar(k); if (x != null) l.position.set(x, y + 0.08 * Math.sin(t * 2.2 + x), z); return true; };
      const out = win(t, 49.0, 63.45), dinner = t >= 92.7;
      // ---------- dad ----------
      const d = S.dad, du = d.userData, [dx, dz, dry, walking] = keyAt(DAD, t);
      d.position.set(dx, walking ? 0.1 * Math.abs(Math.sin(t * 9)) : 0, dz); d.rotation.y = dry;
      const dExpr = t < B.hook ? 'happy' : t < 8.2 ? 'sleepy' : t < B.rank ? 'happy' : t < B.five ? 'worried' : t < B.lot ? 'happy' : t < 44.6 ? 'happy' : t < B.n5 ? 'worried'
        : t < B.n3 ? (win(t, 65, 72) ? 'giggle' : 'happy') : t < B.n2 ? 'happy' : t < B.n1 ? 'worried' : t < B.twist ? 'giggle' : t < 134.6 ? 'cry' : 'giggle';
      du.setExpr(dExpr); du.tick(tR, { wave: win(t, B.ask + 0.4, DUR - 1.6) });
      const A1 = du.arm1, A2 = du['arm-1'];
      const holdTicket = t < 15.4 && !win(t, 2.6, 7.4);
      if (holdTicket) { A1.rotation.z = 1.25; A1.rotation.x = 0.5; }
      if (win(t, 3.2, 5.6)) { const k = Math.sin(PI * ph(t, 3.2, 5.6)); A1.rotation.z = 0.5 + 1.8 * k; A2.rotation.z = -0.5 - 1.8 * k; }
      if (win(t, 64.4, 66.8)) { const k = ez(ph(t, 64.4, 65.0)) * (1 - ez(ph(t, 66.2, 66.8))); A1.rotation.z = U.lerp(A1.rotation.z, 0.35, k); A2.rotation.z = U.lerp(A2.rotation.z, -0.35, k); A1.rotation.x = A2.rotation.x = -1.2 * k; }
      if (win(t, 78.1, 92.7)) { A2.rotation.z = -0.35; A2.rotation.x = -1.05; }
      const phoneUp = win(t, 92.7, 113.0) || win(t, 132.6, 136.2);
      if (phoneUp) { const k = win(t, 112.2, 113.0) ? 1 - ez(ph(t, 112.2, 113.0)) : win(t, 132.6, 136.2) ? ez(ph(t, 132.6, 133.1)) * (1 - ez(ph(t, 135.6, 136.2))) : 1; A1.rotation.z = U.lerp(A1.rotation.z, 0.3, k); A1.rotation.x = -1.35 * k; }
      if (win(t, 137.2, 141.6)) { const k = Math.sin(PI * ph(t, 137.2, 141.6)); A1.rotation.z = 0.5 + 1.7 * k; A2.rotation.z = -0.5 - 1.7 * k; }
      KC.groundBlob(d);
      // ---------- other cast ----------
      const fam = ['mom', 'gp', 'boy', 'girl'];
      fam.forEach((k) => { S[k].visible = dinner; });
      S.cat.visible = dinner; S.table.visible = S.food.visible = dinner;
      if (dinner) {
        const happyT = t >= B.n1, sad2 = win(t, B.n2, B.n1);
        fam.forEach((k, i) => { const c = S[k], ud = c.userData; ud.setExpr(happyT ? (win(t, B.twist, 134.6) ? 'worried' : 'giggle') : sad2 ? (i === 2 && win(t, 95, 100) ? 'happy' : 'worried') : 'happy');
          ud.tick(tR + i * 0.7, { wave: (k === 'boy' && win(t, 95, 99.5)) || (happyT && win(t, 113, 116.5) && i % 2 === 0) || (win(t, B.ask + 0.4, DUR - 1.6) && k === 'girl') });
          if (win(t, 137.2, 141.6) && (k === 'boy' || k === 'girl')) { const kk = Math.sin(PI * ph(t, 137.2, 141.6)); ud.arm1.rotation.z = 0.5 + 1.6 * kk; ud['arm-1'].rotation.z = -0.5 - 1.6 * kk; }
          c.position.y = (happyT && win(t, 112.6, 114.2) && (k === 'boy' || k === 'girl')) ? 0.6 * Math.sin(PI * ph(t, 112.6 + i * 0.1, 113.6 + i * 0.1)) : 0; if (c.position.y < 0) c.position.y = 0; KC.groundBlob(c); });
        S.cat.rotation.y = -0.4 + 0.15 * Math.sin(t * 1.3);
      }
      // grandma: visits at noon, at the table for dinner
      const gm = S.gm, gu = gm.userData; gm.visible = win(t, 63.5, 78.05) || dinner;
      if (dinner) { gm.position.set(-3.1, 0, 2.1); gm.rotation.y = 0.7; }
      else { const u = ez(ph(t, 63.8, 65.0)); gm.position.set(U.lerp(6.8, 2.75, u), u > 0 && u < 1 ? 0.08 * Math.abs(Math.sin(t * 9)) : 0, 1.7); gm.rotation.y = u < 1 ? -1.2 : -0.55; }
      gu.setExpr(win(t, 66.3, 78) || t >= B.n1 ? 'giggle' : win(t, B.n2, B.n1) ? 'worried' : 'happy');
      gu.tick(tR + 0.3, { wave: win(t, 65.0, 66.0) });
      if (win(t, 66.0, 78)) { gu.arm1.rotation.z = 0.35; gu['arm-1'].rotation.z = -0.35; gu.arm1.rotation.x = gu['arm-1'].rotation.x = -1.1; }
      KC.groundBlob(gm);
      // dog: morning walk, then home
      const dg = S.dog;
      if (out) { const u = ez(ph(t, 49.2, 62.6)); dg.position.set(-6.5, 0.12 * Math.abs(Math.sin(t * 11)), U.lerp(-1.9, 4.4, u)); dg.rotation.y = -0.3; }
      else if (t < 49) { dg.position.set(-1.6, 0, 3.2); dg.rotation.y = 0.5 + 0.2 * Math.sin(t * 0.8); }
      else { dg.position.set(3.9, 0, 1.8); dg.rotation.y = -0.6 + 0.2 * Math.sin(t); }
      if (dinner) dg.position.set(-2.6, 0, 3.4);
      dg.rotation.z = 0.04 * Math.sin(t * 5);
      // ---------- props ----------
      // ticket in hand / on table
      S.ticket.visible = t < B.rank || win(t, B.twist, 137.2);
      if (holdTicket) { const h = handP(d, 'hand1'); S.ticket.position.set(h.x + 0.1, h.y + 0.42, h.z + 0.15); S.ticket.lookAt(camera.position); }
      else if (t < B.rank) { S.ticket.position.set(1.3, 1.17, -4.15); S.ticket.rotation.set(-PI / 2, 0, 0.4); }
      else if (win(t, B.twist, 137.2)) { const h = handP(d, 'hand-1'); S.ticket.position.set(h.x - 0.2, h.y + 0.2, h.z + 0.2); S.ticket.lookAt(camera.position); }
      // dream bubble + coins
      const dOn = win(t, 0, 2.6) || win(t, 8.6, 15.4); S.dream.visible = dOn; S.dots.forEach((o) => (o.visible = dOn));
      if (dOn) { const k = t < 2.6 ? 1 : pop(t, 8.6) * (1 - cl((t - 15.0) / 0.4)); hp(d, 0); S.dream.position.set(v.x + 2.5, v.y + (t < 2.6 ? 1.7 : 2.2) + 0.08 * Math.sin(t * 2), v.z - 1.2); S.dream.scale.setScalar(k); S.dream.lookAt(camera.position);
        S.dots.forEach((o, i) => { o.position.set(v.x + 1.0 + i * 0.45, v.y + 1.0 + i * 0.4, v.z - 0.6); o.scale.setScalar(k); }); }
      S.coins.forEach((c, i) => {
        let on = false;
        if (dOn) { on = true; const a = t * 0.9 + i / 9 * PI * 2, k = t < 2.6 ? 1 : pop(t, 8.8 + i * 0.08) * (1 - cl((t - 15.0) / 0.4)); hp(d, 0); c.position.set(v.x + Math.cos(a) * 2.0, v.y + 0.1 + 0.6 * Math.sin(a * 1.7 + i), v.z - 1.1 + Math.sin(a) * 0.45); c.scale.setScalar((0.55 + 0.15 * (i % 3)) * k); c.rotation.set(0.2, t * 2 + i, 0); }
        else if (win(t, 33.0, 49.0)) { on = true; const b = S.bars[0], top = b.v * 0.9 * ez(ph(t, 33.0, 35.0)); const f = ph(t, 44.6 + i * 0.06, 45.6 + i * 0.06), fx = (i % 3 - 1) * 0.42, fz = (Math.floor(i / 3) - 1) * 0.42;
          c.position.set(b.x + fx + f * (i % 2 ? 0.9 : -0.9), U.lerp(top + 0.25 + (i % 2) * 0.12, 0.25, f * f) + (f > 0 && f < 1 ? 0 : 0), -2.4 + fz + f * 1.6); c.rotation.set(PI / 2 * (1 - f) + f * 3 * i, i, 0); c.scale.setScalar(0.6); }
        c.visible = on; });
      // rank + five
      show(S.rank, B.rank + 0.4, B.five, 2.9, 4.5, 1.2); show(S.rankSub, B.rank + 0.9, B.five, 2.9, 3.85, 1.2);
      S.five.forEach((l, i) => show(l, B.five + 0.5 + i * 0.25, B.lot, -2.4 + i * 1.45, 5.4 - Math.abs(i - 2) * 0.25, -1.6));
      // bars
      S.bars.forEach((b, i) => { const on = win(t, B.lot, 49.0); b.col.visible = on; const hgt = Math.max(0.01, b.v * 0.9 * ez(ph(t, 33.0 + i * 0.3, 35.0 + i * 0.3)));
        if (on) { b.col.scale.y = hgt; b.col.position.y = hgt / 2; }
        show(b.nm, 30.0 + i * 0.3, 49.0, b.x, 0.35, -1.3); show(b.val, 35.2 + i * 0.3, 49.0, b.x, hgt + 0.6, -2.4); });
      // gift
      S.gift.visible = win(t, 63.5, 78.05);
      if (S.gift.visible) { if (t < 66.2) { const a = handP(d, 'hand1').clone(), b = handP(d, 'hand-1'); S.gift.position.set((a.x + b.x) / 2, (a.y + b.y) / 2 - 0.15, (a.z + b.z) / 2 + 0.1); }
        else { const a = handP(gm, 'hand1').clone(), b = handP(gm, 'hand-1'); const u = ez(ph(t, 66.0, 66.4)); S.gift.position.lerp(S.v2.set((a.x + b.x) / 2, (a.y + b.y) / 2 - 0.15, (a.z + b.z) / 2 + 0.1), u); }
        S.gift.rotation.y = 0.4; }
      show(S.self, 68.6, 77.85, -1.9, 4.0, 0.2); show(S.other, 69.2, 77.85, 2.9, 4.6, 0.4); show(S.amt, 74.0, 77.85, 1.0, 5.2, 0.4);
      // hearts: gift (66-70), notebook (80-88), family (112-120)
      S.hearts.forEach((h, i) => { let on = false, s = 0, src = null;
        if (win(t, 66.2, 71.5)) { s = (t - 66.2 - i * 0.22); src = 'gm'; }
        else if (win(t, 80.0, 92.4)) { s = ((t - 80.0 - i * 0.6) % 3.2); src = 'note'; }
        else if (win(t, 112.4, 121)) { s = (t - 112.4 - i * 0.25); src = 'fam'; }
        if (src && s > 0 && s < 3) { on = true; if (src === 'note') S.note.getWorldPosition(v), v.y += 0.2; else if (src === 'gm') hp(gm, 0.6); else v.set(0.4, 4.7, -0.6);
          const a = i * 2.4; h.position.set(v.x + Math.cos(a) * (0.3 + s * 0.35), v.y + s * 0.9, v.z + Math.sin(a) * 0.3); h.scale.setScalar((src === 'fam' ? 0.42 : 0.28) * eo(cl(s / 0.4)) * (1 - cl((s - 2.4) / 0.6))); h.rotation.set(0, 0, 0.3 * Math.sin(t * 3 + i)); h.lookAt(camera.position); }
        h.visible = on; });
      // notebook in hand
      S.note.visible = win(t, 78.1, 92.7);
      if (S.note.visible) { const h = handP(d, 'hand-1'); S.note.position.set(h.x + 0.15, h.y + 0.05, h.z + 0.35); S.note.rotation.set(0.9, 0.55, 0); }
      S.res.forEach((l, i) => show(l, 88.0 + i * 0.5, 92.4, 0.5 + (i % 2) * 0.3, 4.4 - i * 0.62, 1.8));
      // phone
      S.phone.visible = phoneUp || win(t, 113.0, 132.6) || (t >= 136.2 && dinner);
      if (phoneUp) { const h = handP(d, 'hand1'); S.phone.position.set(h.x, h.y + 0.35, h.z + 0.12); S.phone.lookAt(win(t, 132.6, 136.2) ? camera.position : hp(d, 0).clone()); if (!win(t, 132.6, 136.2)) S.phone.rotateY(PI); }
      else if (S.phone.visible) { S.phone.position.set(1.1, 0.88, 0.0); S.phone.rotation.set(-PI / 2, 0, 0.5); }
      const night = win(t, 132.6, 136.2);
      S.phone.userData.draw((x, w, h) => { x.fillStyle = night ? '#fff6e8' : '#cfe6ff'; x.fillRect(0, 0, w, h); x.textAlign = 'center'; x.textBaseline = 'middle';
        if (night) { x.fillStyle = '#e8463c'; x.fillRect(0, 0, w, 70); x.fillStyle = '#fff'; x.font = '800 34px Kanit'; x.fillText('ผลสลาก', w / 2, 36); x.fillStyle = '#7a4a32'; x.font = '800 46px Kanit'; x.fillText('ไม่ถูก', w / 2, 230); }
        else { for (let i = 0; i < 5; i++) { x.fillStyle = ['#ffd5e1', '#ffe8b0', '#d8f0c8', '#e3d4ff', '#ffd2bf'][i]; x.fillRect(16, 20 + i * 92, w - 32, 80); } } });
      // wandering thoughts + ring
      S.thinks.forEach((g, i) => { const on = win(t, B.n2 + 1.0 + i * 0.5, 102.6); g.visible = on; if (!on) return; const k = pop(t, B.n2 + 1.0 + i * 0.5) * (1 - cl((t - 102.2) / 0.4)); hp(d, 0);
        g.position.set(v.x + [-1.9, 0.1, 2.1][i], v.y + [1.6, 2.4, 1.6][i] + 0.1 * Math.sin(t * 2 + i), v.z); g.scale.setScalar(0.8 * k); g.lookAt(camera.position); });
      [S.ring, S.ringTxt, S.ringSub].forEach((o, i) => show(o, 102.6 + i * 0.3, 112.0, 0.4, [5.4, 5.4, 4.25][i], -1.3 + (i === 1 ? 0.3 : 0)));
      if (S.ring.visible) { S.ring.userData.set(0.469 * ez(ph(t, 102.8, 104.6))); S.ring.lookAt(camera.position); }
      // #1 labels
      show(S.h724, 117.2, 122.0, -1.7, 5.0, 0.6); show(S.hYear, 117.8, 122.0, 2.5, 5.0, 0.6);
      if (show(S.age50, 122.6, 132.4)) { hp(d, 1.35); S.age50.position.set(v.x + 0.3, v.y, v.z); }
      if (show(S.age80, 123.4, 132.4)) { hp(S.gp, 1.3); S.age80.position.set(v.x - 0.2, v.y, v.z); }
      // twist
      if (show(S.miss, 133.4, 137.2)) { hp(d, 1.35); S.miss.position.set(v.x + 0.4, v.y, v.z); }
      show(S.sm1, 143.2, 148.2, -1.7, 4.4, 0.8); show(S.sm2, 143.8, 148.2, 2.5, 4.4, 0.8); show(S.smT, 144.4, 148.2, 0.4, 5.1, 0.6);
      // Buddha segment
      const bu = win(t, BU - 0.05, BU1); S.bud.visible = bu;
      if (bu) { const bd = S.bud.userData; bd.setExpr('happy'); bd.tick(tR, {}); if (t > 167.4) { const k = ez(ph(t, 167.4, 168.2)); bd.arm1.rotation.z = U.lerp(bd.arm1.rotation.z, 1.0, k); bd.arm1.rotation.x = 0.9 * k; } if (bd.halo) bd.halo.rotation.z = t * 0.2; }
      const spin = t * 0.5 - 0.6 * ez(ph(t, 167.2, 172)) * (t - 167.2);
      S.LD.forEach((l, i) => { const a0 = BU + 3.4 + i * 0.18, on = win(t, a0, BU1); l.visible = on; if (!on) return; const hi = l.userData.k && win(t, 161, BU1), k = pop(t, a0) * (hi ? 1 + 0.15 * Math.sin(t * 4) : win(t, 161, BU1) ? 0.75 : 1), b = l.userData.base, a = l.userData.a + spin;
        l.scale.set(b[0] * k, b[1] * k, 1); l.position.set(VX + Math.cos(a) * 3.7, 3.6 + Math.sin(a) * 2.5, -2.6); });
      S.sim.visible = false;
      KC.sparkAt(S.spark2, tR, bu ? 0.9 : 0);
      // sparkles
      KC.sparkAt(S.spark, tR, t < B.hook ? 0.6 : win(t, 8.6, 15.4) ? 0.4 : win(t, B.n1, 121) ? 1 : win(t, 137.2, 153) ? 0.8 : t >= B.recap ? 0.5 : 0.08);
      // พุทธวจนะ insert: mini Buddha on a lotus
      S.mini.visible = S.miniGlow.visible = !!IQ;
      if (IQ) { const lt = tR - IQ.r0, k = U.easeBack(cl(lt / 0.5)) * (1 - ez(cl((lt - IQ.L + 0.5) / 0.4))), a = IQ.at;
        S.mini.position.set(a[0], a[1] + 0.15 * Math.sin(tR * 1.6), a[2]); S.mini.scale.setScalar(Math.max(0.001, k)); S.mini.rotation.y = Math.atan2(camera.position.x - a[0], camera.position.z - a[2]);
        const mb = S.miniB.userData; mb.setExpr('happy'); mb.tick(tR, {}); if (mb.halo) mb.halo.rotation.z = tR * 0.3;
        S.miniGlow.position.set(a[0], a[1] + 1.4, a[2] - 0.3); S.miniGlow.scale.setScalar(4.2 * k); S.miniGlow.material.opacity = 0.75 * k; }
      // focus
      const F = IQ ? new T.Vector3(IQ.at[0], IQ.at[1] + 1.2, IQ.at[2]) : win(t, BU - 0.05, BU1) ? new T.Vector3(VX, 3.0, -0.2) : out ? hp(d, 0).clone() : win(t, B.lot, 49.0) ? new T.Vector3(0.0, 2.6, -2.2) : win(t, 92.7, DUR) ? new T.Vector3(0.4, 2.6, 0.4) : hp(d, 0).clone();
      S.foc.position.copy(F);
      window.__dbg = { s: { dad: S.dad, mom: S.mom, gp: S.gp, gm: S.gm, boy: S.boy, girl: S.girl }, camera };
    },
    bgAt: () => P.sky,
    hud(g, tR, { W }) {
      const t = D(tR), IQ = insAt(tR), m = clock(t);
      if (IQ) { const lt = tR - IQ.r0, a = cl((lt - 0.2) / 0.4) * (1 - cl((lt - IQ.L + 0.45) / 0.4)); g.save(); g.globalAlpha = a; g.font = '800 36px Kanit,sans-serif'; const s1 = 'พระไตรปิฎก', tw = g.measureText(s1).width, y = 1236;
        g.fillStyle = '#ffc94a'; g.beginPath(); g.roundRect(W / 2 - tw / 2 - 30, y, tw + 60, 60, 30); g.fill(); g.fillStyle = '#5a4034'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s1, W / 2, y + 31);
        g.lineJoin = 'round'; g.lineWidth = 7; g.strokeStyle = 'rgba(255,248,236,.95)'; g.font = '700 28px Kanit,sans-serif'; g.strokeText(IQ.ref, W / 2, y + 92); g.fillStyle = '#5a4034'; g.fillText(IQ.ref, W / 2, y + 92);
        g.font = '400 22px Kanit,sans-serif'; g.strokeText('ภาพจำลองตามคติความเชื่อ', W / 2, y + 130); g.fillStyle = 'rgba(90,64,52,.85)'; g.fillText('ภาพจำลองตามคติความเชื่อ', W / 2, y + 130); g.restore(); }
      if (t >= B.hook && t < REC_END) KC.hudRec(g, tR, W, { p: (m - 360) / (1320 - 360), label: 'REC : ' + hhmm(m) + ' · วันจันทร์', blink: true });
      if (win(t, BU + 0.2, BU1)) { const a = cl((t - BU - 0.2) / 0.4) * (1 - cl((t - BU1 + 0.4) / 0.4)); g.save(); g.globalAlpha = a; g.font = '800 38px Kanit,sans-serif'; const s1 = 'พระไตรปิฎก', tw = g.measureText(s1).width, x = W / 2 - tw / 2 - 30, y = 1440;
        g.fillStyle = '#ffc94a'; g.beginPath(); g.roundRect(x, y, tw + 60, 64, 32); g.fill(); g.fillStyle = '#5a4034'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s1, W / 2, y + 33);
        g.font = '600 26px Kanit,sans-serif'; g.fillStyle = 'rgba(90,64,52,.85)'; g.fillText('อังคุตตรนิกาย อัฏฐกนิบาต · โลกธัมมสูตร (AN 8.5–8.6)', W / 2, y + 100); g.font = '400 22px Kanit,sans-serif'; g.fillText('ภาพจำลองตามคติความเชื่อ', W / 2, y + 134); g.restore(); }
      const panel = (y, h, a) => { g.globalAlpha = a; g.fillStyle = 'rgba(255,248,236,.94)'; g.beginPath(); g.roundRect(60, y, W - 200, h, 30); g.fill(); };
      // weekly nature tracker (#5)
      if (win(t, 53.8, 63.4)) {
        const a = cl((t - 53.8) / 0.4) * (1 - cl((t - 63.0) / 0.4)), y = 1230; g.save(); panel(y, 200, a);
        const D = ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'], fill = cl((t - 54.2) / 3.6) * 7, x0 = 100, cw = (W - 280) / 7;
        g.font = '800 30px Kanit,sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#5a4034'; g.fillText('อยู่กับธรรมชาติ / สัปดาห์', x0, y + 40);
        const mins = Math.round(Math.min(7, fill) / 7 * 120); g.textAlign = 'right'; g.fillStyle = O; g.fillText(mins + ' / 120 นาที', W - 160, y + 40);
        D.forEach((dd, i) => { const f = cl(fill - i), bx = x0 + i * cw; g.fillStyle = 'rgba(122,74,50,.12)'; g.beginPath(); g.roundRect(bx, y + 78, cw - 14, 60, 14); g.fill();
          if (f > 0) { g.fillStyle = '#7cc95c'; g.beginPath(); g.roundRect(bx, y + 78, Math.max(16, (cw - 14) * f), 60, 14); g.fill(); }
          g.textAlign = 'center'; g.fillStyle = '#5a4034'; g.font = '800 28px Kanit,sans-serif'; g.fillText(dd, bx + (cw - 14) / 2, y + 108); g.font = '600 22px Kanit,sans-serif'; g.fillStyle = 'rgba(90,64,52,.75)'; g.fillText('~17 น.', bx + (cw - 14) / 2, y + 162); });
        if (t > 59.0) { const lx = x0 + 3.5 * cw - 7; g.fillStyle = '#e8463c'; g.fillRect(lx - 3, y + 70, 6, 76); g.font = '800 22px Kanit,sans-serif'; g.textAlign = 'center'; g.fillText('60', lx, y + 62); }
        g.restore();
      }
      // 10-week gratitude tracker (#3)
      if (win(t, 82.8, 92.4)) {
        const a = cl((t - 82.8) / 0.4) * (1 - cl((t - 92.0) / 0.4)), y = 1230; g.save(); panel(y, 150, a);
        const n = cl((t - 83.2) / 3.4) * 10, x0 = 100, cw = (W - 280) / 10;
        g.font = '800 28px Kanit,sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#5a4034'; g.fillText('จดสัปดาห์ละครั้ง · 10 สัปดาห์', x0, y + 36);
        for (let i = 0; i < 10; i++) { const bx = x0 + i * cw, on = n > i; g.fillStyle = on ? '#ff9fb2' : 'rgba(122,74,50,.12)'; g.beginPath(); g.roundRect(bx, y + 70, cw - 12, 56, 12); g.fill(); if (on) { g.fillStyle = '#fff'; g.font = '800 30px Kanit,sans-serif'; g.textAlign = 'center'; g.fillText('♥', bx + (cw - 12) / 2, y + 99); } }
        g.restore();
      }
      // recap card
      if (t >= B.recap && t < DUR - 1.5) {
        const a = cl((t - B.recap) / 0.5), y = 630; g.save(); panel(y, 800, a);
        const L = [['5', 'ออกไปเจอธรรมชาติ', '120 นาที/สัปดาห์ · สงบใจที่โคนไม้'], ['4', 'ใช้เงินกับคนอื่น', 'น้อยก็สุข · ทาน การแบ่งปัน'], ['3', 'จดเรื่องที่ขอบคุณ', 'สัปดาห์ละครั้ง · กตัญญูเป็นมงคล'], ['2', 'อยู่กับสิ่งที่ทำตรงหน้า', 'วางมือถือ · ไม่ตามอดีต ไม่พะวงอนาคต'], ['1', 'ความสัมพันธ์', 'คนรอบตัวที่อบอุ่น · กัลยาณมิตร']];
        g.textBaseline = 'middle';
        L.forEach(([n, s, sub], i) => { const k = cl((t - B.recap - 0.3 - i * 0.35) / 0.35); if (k <= 0) return; const ry = y + 70 + i * 122; g.globalAlpha = a * k;
          g.fillStyle = n === '1' ? '#ffc94a' : '#f08a5d'; g.beginPath(); g.roundRect(100, ry - 44, 88, 88, 22); g.fill(); g.fillStyle = '#fff'; g.font = '800 54px Kanit,sans-serif'; g.textAlign = 'center'; g.fillText('#' + n, 144, ry + 2);
          g.textAlign = 'left'; g.fillStyle = '#5a4034'; g.font = '800 46px Kanit,sans-serif'; g.fillText(s, 215, ry - 14); g.font = '600 30px Kanit,sans-serif'; g.fillStyle = 'rgba(90,64,52,.75)'; g.fillText(sub, 215, ry + 30); });
        g.globalAlpha = a * cl((t - B.recap - 2.4) / 0.5); g.font = '400 21px Kanit,sans-serif'; g.fillStyle = 'rgba(90,64,52,.8)'; g.textAlign = 'center';
        g.fillText('ที่มา: Brickman 1978 · White 2019 · Dunn 2008 · Emmons & McCullough 2003', W / 2 - 70, y + 690);
        g.fillText('Killingsworth & Gilbert 2010 · Harvard Study of Adult Development · WHR 2026', W / 2 - 70, y + 724);
        g.fillText('พระไตรปิฎก: ธรรมบท 204 · MN 19 · Iti 26 · มงคลสูตร · MN 131 · SN 45.2 · AN 8.5–8.6', W / 2 - 70, y + 758);
        g.restore();
      }
    },
    caps: INS.map((q) => ({ t0: q.r0 + 0.25, t1: q.r1 - 0.3, y: 300, lines: [[80, [q.l1, GOLD]], [56, [q.l2, BR, 600]]] })).concat([
      { t0: 0, t1: 2.6, y: 300, instant: true, lines: [[132, ['ถูกหวย 30 ล้าน', GOLD]], [124, ['จะมีความสุข', O]], [124, ['ทุกวันไหม?', O]]] },
      { t0: 2.8, t1: 6.6, y: 300, lines: [[90, ['เช้าวันจันทร์ 6 โมง', O]], [58, ['พ่อตื่นมา หน้าบึ้งตั้งแต่ลืมตา', BR, 600]]] },
      { t0: 6.8, t1: 11.0, y: 300, lines: [[84, ['งานก็เยอะ เงินก็ไม่พอ', O]], [58, ['พ่อเลยฝากความหวังไว้ที่ใบนี้', BR, 600]]] },
      { t0: 11.2, t1: 15.4, y: 300, lines: [[86, ['ถ้าถูก 30 ล้าน', GOLD]], [58, ['คงมีความสุขทุกวัน... จริงเหรอ?', BR, 600]]] },
      { t0: 15.6, t1: 20.0, y: 300, foot: 'World Happiness Report 2026 (ปีก่อนอยู่อันดับ 49)', lines: [[84, ['ความสุขคนไทยปีนี้', O]], [58, ['อันดับ 52 จาก 147 ประเทศ', BR, 600]]] },
      { t0: 20.2, t1: 24.6, y: 300, lines: [[80, ['นักวิจัยตามหาคำตอบ', O]], [58, ['มาหลายสิบปี เจอ 5 วิธีที่ทำได้ทุกวัน', BR, 600]]] },
      { t0: 24.8, t1: 29.0, y: 300, lines: [[84, ['และข้อ 1 ไม่ต้องใช้เงิน', O]], [58, ['แต่ก่อนอื่น... มาดูคนที่ถูกหวยจริงๆ', BR, 600]]] },
      { t0: 29.2, t1: 34.0, y: 300, foot: 'Brickman, Coates & Janoff-Bulman · 1978 · อิลลินอยส์ สหรัฐฯ', lines: [[80, ['ปี 1978 นักวิจัยไปคุยกับ', O]], [58, ['คนถูกหวย 22 คน (คนละ $50,000 ขึ้นไป)', BR, 600]]] },
      { t0: 34.2, t1: 39.0, y: 300, lines: [[80, ['เทียบกับเพื่อนบ้าน 22 คน', O]], [58, ['ให้คะแนนความสุข 0–5', BR, 600]]] },
      { t0: 39.2, t1: 44.4, y: 300, lines: [[84, ['4.00 กับ 3.82', GOLD]], [58, ['ต่างกันน้อยจนสถิติบอกว่า "ไม่ต่าง"', BR, 600]]] },
      { t0: 44.6, t1: 48.8, y: 300, lines: [[76, ['เงินก้อนโต ไม่ได้สุขขึ้นเท่าที่คิด', O]], [58, ['แล้วอะไรล่ะ ที่ทำให้สุขได้ทุกวัน?', BR, 600]]] },
      { t0: 49.4, t1: 53.6, y: 300, lines: [[88, ['#5 ออกไปเจอธรรมชาติ', O]], [58, ['เช้านี้ พ่อพาหมาเดินเล่นก่อนไปทำงาน', BR, 600]]] },
      { t0: 53.8, t1: 58.6, y: 300, foot: 'White และคณะ · Scientific Reports 2019', lines: [[76, ['งานวิจัยคนเกือบ 20,000 คนในอังกฤษ', O]], [56, ['ครบ 120 นาที/สัปดาห์ สุขภาพกายใจดีกว่า', BR, 600]]] },
      { t0: 58.8, t1: 63.2, y: 300, lines: [[76, ['ซอยเป็นวันละนิด หรือรวดเดียวก็ได้', O]], [56, ['แต่ต่ำกว่า 60 นาที ผลไม่ต่างจากไม่ออกเลย', BR, 600]]] },
      { t0: 63.8, t1: 68.0, y: 300, lines: [[88, ['#4 ใช้เงินกับคนอื่น', O]], [58, ['เที่ยงนี้ พ่อซื้อขนมมาฝากยาย', BR, 600]]] },
      { t0: 68.2, t1: 73.0, y: 300, foot: 'Dunn, Aknin & Norton · Science 2008', lines: [[80, ['ปี 2008 มีการทดลองแจกเงิน', O]], [58, ['สุ่มให้ใช้กับตัวเอง หรือใช้กับคนอื่น', BR, 600]]] },
      { t0: 73.2, t1: 77.8, y: 300, lines: [[80, ['กลุ่มที่ใช้กับคนอื่น สุขกว่า', O]], [58, ['ได้ $5 หรือ $20 ก็ผลพอกัน', BR, 600]]] },
      { t0: 78.4, t1: 82.6, y: 300, lines: [[88, ['#3 จดเรื่องที่ขอบคุณ', O]], [58, ['บ่ายสาม พ่อพักงาน จดเรื่องดีๆ สั้นๆ', BR, 600]]] },
      { t0: 82.8, t1: 87.6, y: 300, foot: 'Emmons & McCullough · 2003', lines: [[78, ['งานวิจัยปี 2003 ให้จดสัปดาห์ละครั้ง', O]], [56, ['10 สัปดาห์ เทียบกับคนที่จดแต่เรื่องหงุดหงิด', BR, 600]]] },
      { t0: 87.8, t1: 92.4, y: 300, lines: [[80, ['กลุ่มที่จดเรื่องขอบคุณ', O]], [56, ['ออกกำลังกายมากขึ้น ป่วยน้อยลง มองอนาคตดีกว่า', BR, 600]]] },
      { t0: 93.0, t1: 97.2, y: 300, lines: [[84, ['#2 อยู่กับสิ่งที่ทำตรงหน้า', O]], [58, ['มื้อเย็น... แต่ใจพ่ออยู่ในมือถือ', BR, 600]]] },
      { t0: 97.4, t1: 102.2, y: 300, foot: 'Killingsworth & Gilbert · Science 2010', lines: [[78, ['แอปถามคนแบบสุ่ม 250,000 ครั้ง', O]], [58, ['"ตอนนี้ คิดเรื่องอื่นอยู่ไหม?"', BR, 600]]] },
      { t0: 102.4, t1: 107.4, y: 300, lines: [[80, ['คนใจลอย 46.9% ของเวลาที่ตื่น', O]], [56, ['และตอนใจลอย มักทุกข์กว่าตอนอยู่กับตรงหน้า', BR, 600]]] },
      { t0: 107.6, t1: 112.0, y: 300, foot: 'World Happiness Report 2026', lines: [[76, ['รายงานความสุขโลก 2026 ก็พบว่า', O]], [56, ['ใช้โซเชียลหนักๆ มาคู่กับความสุขที่ลดลงของคนรุ่นใหม่', BR, 600]]] },
      { t0: 112.4, t1: 116.8, y: 300, lines: [[96, ['#1 ความสัมพันธ์', GOLD]], [58, ['พ่อวางมือถือ แล้วหันมาคุยกับทุกคน', BR, 600]]] },
      { t0: 117.0, t1: 122.0, y: 300, foot: 'Harvard Study of Adult Development (เริ่ม 1938)', lines: [[76, ['Harvard ตามชีวิตคน 724 คน', O]], [58, ['ตั้งแต่ปี 1938 นานกว่า 85 ปี', BR, 600]]] },
      { t0: 122.2, t1: 127.4, y: 300, lines: [[76, ['คนที่พอใจในความสัมพันธ์ตอนอายุ 50', O]], [58, ['คือคนที่สุขภาพดีที่สุด ตอนอายุ 80', BR, 600]]] },
      { t0: 127.6, t1: 132.4, y: 300, lines: [[80, ['ไม่ใช่เงิน ไม่ใช่ชื่อเสียง', O]], [58, ['แต่คือคนรอบตัวที่อบอุ่น', BR, 600]]] },
      { t0: 132.8, t1: 137.0, y: 300, lines: [[84, ['สามทุ่มครึ่ง พ่อเช็กผลหวย', O]], [58, ['ไม่ถูกสักตัว...', BR, 600]]] },
      { t0: 137.2, t1: 142.4, y: 300, lines: [[84, ['แต่พ่อกลับยิ้มได้', O]], [58, ['เพราะวันนี้ ทำมาครบทั้ง 5 ข้อแล้ว', BR, 600]]] },
      { t0: 142.6, t1: 148.0, y: 300, foot: 'Brickman และคณะ 1978 (คะแนนเต็ม 5)', lines: [[76, ['งานปี 1978 ยังพบอีกเรื่อง', O]], [56, ['คนถูกหวย เพลินกับเรื่องเล็กๆ น้อยกว่าคนทั่วไป', BR, 600]]] },
      { t0: 148.2, t1: 153.0, y: 300, lines: [[80, ['ความสุข ไม่ได้รอในวันที่รวย', O]], [58, ['มันอยู่ในบ้านหลังนี้มาตลอด', BR, 600]]] },
      { t0: BU + 0.2, t1: 157.6, y: 300, lines: [[76, ['แต่ "สุขทุกวัน" ไม่ได้แปลว่าสุขทั้งวัน', O]], [58, ['พระพุทธเจ้าสอนเรื่องนี้ไว้กว่า 2,500 ปีก่อน', BR, 600]]] },
      { t0: 157.8, t1: 162.6, y: 300, lines: [[80, ['สุขกับทุกข์ คือ "โลกธรรม"', O]], [58, ['เกิดกับทุกคน แม้แต่ผู้ที่ฝึกใจดีแล้ว', BR, 600]]] },
      { t0: 162.8, t1: 167.6, y: 300, lines: [[76, ['ไม่เที่ยง มาแล้วก็ไป', O]], [58, ['ไม่มีใครสุขทั้งวัน ไม่มีใครทุกข์ทั้งวัน', BR, 600]]] },
      { t0: 167.8, t1: 172.7, y: 300, lines: [[76, ['ผู้รู้ทัน ไม่หลงไปกับสุข', O]], [58, ['และไม่จมไปกับทุกข์', BR, 600]]] },
      { t0: 153.2 + SH, t1: 163.0 + SH, y: 300, lines: [[88, ['สรุป 5 วิธี', O]], [58, ['สุขได้ทุกวัน ไม่ต้องรอรวย', BR, 600]]] },
      { t0: 163.2 + SH, t1: DUR - 1.6, y: 300, lines: [[92, ['วันนี้คุณทำได้กี่ข้อแล้ว?', O]], [62, ['คอมเมนต์ 0–5 ได้เลย', BR, 600]]] },
    ].map((c) => Object.assign({}, c, { t0: R(c.t0), t1: R(c.t1) }))),
    trans: [{ t: 2.6, dur: 0.5, type: 'iris' }, { t: 49.0, dur: 0.5, type: 'iris' }, { t: 63.45, dur: 0.5, type: 'iris' }, { t: 78.05, dur: 0.5, type: 'iris' }, { t: 92.65, dur: 0.5, type: 'iris' }, { t: BU - 0.05, dur: 0.6, type: 'iris' }, { t: BU1, dur: 0.6, type: 'iris' }].map((x) => Object.assign({}, x, { t: R(x.t) })),
    audio: [[0.15, 'chime'], [0.4, 'coins'], [2.6, 'glide'], [3.4, 'soft'], [8.8, 'coins'], [11.2, 'twinkle'], [15.8, 'tok'], [16.2, 'pop'], [20.7, 'pop'], [20.95, 'pop'], [21.2, 'pop'], [21.45, 'pop'], [21.7, 'bell'],
      [29.2, 'soft'], [33.0, 'tok'], [35.2, 'pop'], [35.5, 'pop'], [39.2, 'tok'], [44.6, 'coins'], [45.0, 'bubble'], [49.0, 'glide'], [49.4, 'bell'], [54.2, 'tok'], [59.0, 'pop'],
      [63.45, 'glide'], [63.8, 'bell'], [65.0, 'step'], [66.2, 'twinkle'], [66.4, 'bubble'], [68.6, 'pop'], [69.2, 'pop'], [74.0, 'coins'], [78.05, 'glide'], [78.4, 'bell'], [80.0, 'bubble'], [83.2, 'tok'], [88.0, 'pop'], [88.5, 'pop'], [89.0, 'pop'],
      [92.65, 'glide'], [93.0, 'bell'], [94.0, 'bubble'], [94.5, 'bubble'], [95.0, 'bubble'], [102.8, 'soft'], [107.6, 'tok'], [112.2, 'glide', { dur: 0.8 }], [112.4, 'chime'], [112.6, 'shimmer'], [113.0, 'bell'], [117.2, 'pop'], [117.8, 'pop'],
      [122.6, 'pop'], [123.4, 'pop'], [132.8, 'tok'], [133.4, 'bubble'], [137.2, 'twinkle'], [143.2, 'pop'], [143.8, 'pop'], [148.2, 'chime'], [153.4 + SH, 'soft'], [153.8 + SH, 'pop'], [154.2 + SH, 'pop'], [154.5 + SH, 'pop'], [154.9 + SH, 'pop'], [155.3 + SH, 'chime'], [163.2 + SH, 'bell'], [BU - 0.05, 'glide', { dur: 0.8 }], [BU + 0.3, 'chime'], [BU + 3.4, 'twinkle'], [157.8, 'bell'], [161.0, 'pop'], [161.3, 'pop'], [162.8, 'soft'], [167.8, 'chime'], [BU1, 'glide', { dur: 0.8 }]].map((a) => [R(a[0])].concat(a.slice(1))).concat(INS.flatMap((q) => [[q.r0 + 0.05, 'chime'], [q.r0 + 0.3, 'twinkle']])),
    bed: [CK.musicBed(R(0), R(29.2), CK.MUSIC.CUTE), CK.musicBed(R(29.2), R(49.0), CK.MUSIC.OOPS), CK.musicBed(R(49.0), R(92.7), CK.MUSIC.CUTE), CK.musicBed(R(92.7), R(112.2), CK.MUSIC.OOPS), CK.musicBed(R(112.2), R(BU), CK.MUSIC.WARM), CK.musicBed(R(BU), R(BU1), CK.MUSIC.HOPE), CK.musicBed(R(BU1), R(DUR - 1.5), CK.MUSIC.WARM)],
  });
})();
