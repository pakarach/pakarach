/* RuNgee cute clay — "อริยสัจ 4: ใบไม้กำมือเดียว" (series พุทธวิธี), ~4:20.
   Build: node build.js ariyasat-4.js ariyasat-4.html --kit fact,clay,cute
   Sources: SN 56.31 สีสปาสูตร, SN 56.11 ธัมมจักกัปปวัตตนสูตร, MN 44 จูฬเวทัลลสูตร, วินัย มหาวรรค; doctor simile = วิสุทธิมรรค (อรรถกถา/คัมภีร์ชั้นหลัง). */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, P = KC.pal, O = P.orange, BR = P.brown, GR = '#4f9e36', GD = '#d9961a';
  const cl = U.clamp, ez = U.easeIO, eo = U.easeOut, win = (t, a, b) => t >= a && t < b, ph = (t, a, b) => cl((t - a) / (b - a));
  /* ---------- beats (design seconds); voice-over grows them later ---------- */
  const SPAN = [['cover', 2.6], ['h1', 5.0], ['h2', 5.0], ['h3', 5.4], ['h4', 4.8],
    ['r1', 5.0], ['r2', 5.2], ['r3', 5.0], ['r4', 5.2], ['r5', 4.6], ['r6', 5.4], ['r7', 4.8],
    ['d1', 5.6], ['d2', 5.0], ['d3', 5.0], ['d4', 4.8], ['d5', 4.8], ['d6', 6.6], ['d7', 4.8],
    ['s1', 5.6], ['s2', 6.0], ['s3', 5.8], ['s4', 5.8],
    ['t1', 4.6], ['t2', 5.6], ['t3', 5.6], ['t4', 4.8],
    ['u1', 5.0], ['u2', 5.0], ['u3', 5.0], ['u4', 5.2], ['u5', 5.2],
    ['n1', 5.4], ['n2', 5.6], ['n3', 5.6], ['n4', 5.8],
    ['m1', 5.0], ['m2', 6.0], ['m3', 6.6], ['m4', 6.6],
    ['w1', 5.2], ['w2', 6.4], ['w3', 6.0], ['w4', 6.6], ['w5', 5.8], ['w6', 5.8],
    ['e1', 5.6], ['e2', 7.6], ['e3', 8.0], ['end', 1.5]];
  const D0 = {}, D1 = {}; let acc = 0; SPAN.forEach(([id, d]) => { D0[id] = acc; acc += d; D1[id] = acc; }); const DDUR = acc;
  const A = (id) => D0[id], E = (id) => D1[id];
  const VO = window.DATA && DATA.vo;
  const B = VE.beats(SPAN, VO);
  const RS = SPAN.map(([id]) => [D0[id], D1[id], B.at(id), B.end(id)]);
  const Rt = (d) => { for (const [a, b, r0, r1] of RS) if (d <= b) return r0 + (r1 - r0) * cl((d - a) / (b - a)); return B.DUR; };
  const Dt = (t) => { for (const [a, b, r0, r1] of RS) if (t <= r1) return a + (b - a) * cl((t - r0) / (r1 - r0)); return DDUR; };
  const VOICE = VE.voice(VO, B);
  const beatOf = (t) => { for (const [id] of SPAN) if (t < D1[id]) return id; return 'end'; };

  /* ---------- places ---------- */
  const CXo = 46, DX = -52, DZ = -24, GX = 0, GZ = -84;
  const C = (az, el, d, lk, t, fov) => ({ t, pos: KC.cam(az, el, d, lk), look: lk, fov: fov || 30 });
  const RL = [-0.2, 1.3, 1.2], CL = [CXo - 0.6, 2.8, 0.0], DL = [DX, 2.6, DZ + 0.6], GL = [GX, 2.8, GZ + 0.8];
  const rl = (dx, dy, dz) => [RL[0] + dx, RL[1] + dy, RL[2] + dz], cL = (dx, dy, dz) => [CL[0] + dx, CL[1] + dy, CL[2] + dz], dL = (dx, dy, dz) => [DL[0] + dx, DL[1] + dy, DL[2] + dz], gL = (dx, dy, dz) => [GL[0] + dx, GL[1] + dy, GL[2] + dz];
  const IRIS = [E('h4') - 0.5, E('d7') - 0.5, E('s4') - 0.5, E('m4') - 0.5, E('w6') - 0.5]; // iris switches (design time, mid of iris)
  const CAM = [
    // grove: cover + hook
    C(0.2, 0.3, 17, gL(0.4, 1.5, 0), 0), C(0.24, 0.3, 19, gL(0.2, 0.5, 0), A('h1')), C(0.4, 0.3, 24, gL(0, 0.2, 0), A('h2')),
    C(0.5, 0.48, 40, gL(0, 0.4, -1), A('h3') + 0.6), C(0.56, 0.5, 44, gL(0, 0.6, -1), E('h3')), C(0.2, 0.22, 14, gL(0.4, 1.4, 0), IRIS[0] - 0.02),
    // room: chapter 1
    C(0.5, 0.4, 31, rl(0, 0, 0), IRIS[0] + 0.02), C(0.42, 0.36, 26, rl(-0.4, -0.3, 0.6), A('r2')), C(0.3, 0.36, 26, rl(-1.4, 0, 0.2), A('r3') + 0.4),
    C(0.56, 0.38, 28, rl(0.8, -0.2, 0.2), A('r4') + 0.3), C(0.5, 0.34, 22, rl(0.2, -0.6, 0.8), A('r5') + 0.4), C(0.46, 0.34, 21, rl(0.1, -0.6, 0.9), E('r6')),
    C(0.5, 0.38, 28, rl(-0.6, 0, 0), A('r7') + 0.8), C(0.58, 0.38, 28, rl(0.8, 0, -0.4), A('d1') + 1.0), C(0.6, 0.38, 29, rl(1.0, 0, -0.4), A('d1') + 4.3),
    // glide to the clinic
    C(0.5, 0.38, 31, cL(0.4, 0.6, 0), A('d2') + 0.1), C(0.4, 0.34, 28, cL(0.8, 1.0, -0.6), A('d3')), C(0.46, 0.34, 28, cL(0.8, 1.0, -0.8), A('d4') + 0.5),
    C(0.52, 0.36, 28, cL(0.8, 1.0, -0.6), A('d5') + 0.5), C(0.46, 0.38, 32, cL(1.6, 1.4, -0.8), A('d6') + 0.6), C(0.5, 0.44, 33, cL(0, 1.6, -0.6), IRIS[1] - 0.02),
    // deer park: chapter 3
    C(0.42, 0.44, 33, dL(0, 0.6, 0), IRIS[1] + 0.02), C(0.36, 0.42, 28, dL(-0.6, 0.4, 0.6), A('s2')), C(0.42, 0.4, 32, dL(0, 1.6, 0.2), A('s3') + 0.4),
    C(0.4, 0.38, 31, dL(0, 2.0, 0.2), A('s4') + 0.4), C(0.38, 0.36, 29, dL(0, 2.2, 0.2), IRIS[2] - 0.02),
    // room: four truths
    C(0.5, 0.38, 29, rl(0, 0, 0), IRIS[2] + 0.02), C(0.44, 0.38, 30, rl(0, 0.4, -0.4), A('t2')), C(0.46, 0.36, 25, rl(0.6, -0.2, 0.6), A('t3') + 0.3),
    C(0.4, 0.36, 26, rl(-0.6, -0.2, 0.4), A('t4') + 0.3), C(0.5, 0.36, 25, rl(0.4, 0, 0.6), A('u1') + 0.3), C(0.56, 0.38, 26, rl(0.8, 0.4, 0.4), A('u2') + 0.5),
    C(0.44, 0.38, 27, rl(0.0, 0.8, 0.4), A('u3') + 0.5), C(0.4, 0.34, 23, rl(0.2, -0.4, 1.0), A('u4') + 0.5), C(0.5, 0.38, 29, rl(0.4, 0.4, 0.4), A('u5') + 0.6),
    C(0.42, 0.36, 26, rl(-0.6, 0, 0.4), A('n1') + 0.5), C(0.5, 0.36, 25, rl(0.4, 0, 0.8), A('n2') + 0.6), C(0.56, 0.36, 25, rl(0.8, -0.2, 0.8), A('n3') + 0.6),
    C(0.5, 0.42, 31, rl(0.2, 0.2, 0.4), A('n4') + 0.8), C(0.36, 0.44, 30, rl(0.3, 0, 1.6), A('m1') + 0.6), C(0.32, 0.4, 25, rl(-1.6, 0, 2.2), A('m2') + 1.0),
    C(0.36, 0.38, 25, rl(0.6, 0, 2.6), A('m3') + 1.8), C(0.42, 0.36, 24, rl(3.0, 0, 1.4), A('m4') + 1.6), C(0.46, 0.36, 23, rl(3.2, 0.2, 1.2), IRIS[3] - 0.02),
    // deer park: twist
    C(0.46, 0.34, 29, dL(0, 1.0, 0.2), IRIS[3] + 0.02), C(0.4, 0.32, 30, dL(0, 1.8, 0), A('w2') + 0.4), C(0.3, 0.26, 19, dL(0.2, 0.2, -0.6), A('w3') + 0.4),
    C(0.36, 0.3, 27, dL(0, 2.2, -0.4), A('w4') + 0.4), C(0.1, 0.28, 22, dL(-1.0, 1.4, 0.6), A('w5') + 0.5), C(0.3, 0.36, 31, dL(0, 1.8, 0.2), A('w6') + 0.6), C(0.34, 0.4, 34, dL(0, 2.4, 0.2), IRIS[4] - 0.02),
    // grove: ending
    C(0.1, 0.26, 21, gL(-0.3, 0.2, 0.4), IRIS[4] + 0.02), C(0.14, 0.28, 22, gL(-0.3, 0.2, 0.4), A('e2')), C(0.42, 0.36, 30, gL(0, 0.6, -0.4), A('e3') + 0.6), C(0.48, 0.42, 36, gL(0, 0.8, -0.6), DDUR),
  ];
  const place = (t) => t < IRIS[0] ? 'G' : t < A('d2') - 0.3 ? 'R' : t < IRIS[1] ? 'C' : t < IRIS[2] ? 'D' : t < IRIS[3] ? 'R' : t < IRIS[4] ? 'D' : 'G';
  const ANCHOR = { G: [GX, 0, GZ], R: [0, 0, 0], C: [CXo, 0, 0], D: [DX, 0, DZ] };

  /* room blocking */
  const B0 = [0, 0, 1.6], G1 = [2.6, 0, 1.6], G2 = [3.5, 0, -0.3], P1 = [-2.6, 0, 0.2], DD = [1.9, 0, -2.2], DOOR = [2.2, 0, -5.0];
  const STONE = [[-3.0, 3.1], [-1.9, 3.7], [-0.7, 4.1], [0.5, 4.2], [1.7, 4.0], [2.8, 3.5], [3.8, 2.8], [4.4, 1.9]];
  const SGRP = [0, 0, 1, 1, 1, 2, 2, 2], SCOL = ['#9fc3ff', '#a8e6a1', '#d4b8ff'], SNAME = ['เห็นถูก', 'คิดถูก', 'พูดถูก', 'ทำถูก', 'เลี้ยงชีพถูก', 'เพียรถูก', 'รู้ตัวถูก', 'ตั้งมั่นถูก'];
  const STEP = () => [[A('m2') + 0.3, 0], [A('m2') + 2.8, 1], [A('m3') + 0.4, 2], [A('m3') + 2.4, 3], [A('m3') + 4.4, 4], [A('m4') + 0.3, 5], [A('m4') + 1.4, 6], [A('m4') + 2.5, 7]];
  const TRUTH = ['ทุกข์', 'สมุทัย', 'นิโรธ', 'มรรค'], DOC = ['โรค', 'สาเหตุ', 'หายโรค', 'ยา'], DUTY = ['รู้', 'ละ', 'ทำให้แจ้ง', 'ลงมือทำ'];

  /* gauge level (0..1) of the boy's suffering */
  const GAUGE = [[A('r1'), 0.3], [A('r2') + 1.2, 0.3], [A('r2') + 2.4, 0.05], [A('r3') + 0.6, 0.05], [A('r3') + 2.0, 0.28], [A('r4') + 1.6, 0.3], [A('r4') + 3.4, 0.55], [A('r5') + 1.0, 0.55], [A('r5') + 1.6, 0.9],
    [A('u1'), 0.86], [A('u2') + 1.0, 0.9], [A('u3') + 1.0, 0.93], [A('u4') + 1.0, 0.97], [A('n2') + 0.6, 0.97], [A('n2') + 1.4, 0.7], [A('n2') + 2.4, 0.42], [A('n2') + 3.6, 0.15], [A('n3') + 2.0, 0.06]];
  const gauge = (t) => { let v = GAUGE[0][1]; for (let i = 0; i < GAUGE.length; i++) { const [a, x] = GAUGE[i]; if (t >= a) { v = x; const nx = GAUGE[i + 1]; if (nx && t < nx[0]) v = U.lerp(x, nx[1], ez(ph(t, a, nx[0]))); } } return v; };
  const showGauge = (t) => (win(t, A('r1'), A('d1') + 3.0) || win(t, IRIS[2] + 0.3, A('m1'))) ? 1 : 0;

  /* source tags */
  const TAG = (t) => {
    const b = beatOf(t);
    if (/^h/.test(b) || b === 'e1') return ['พระไตรปิฎก', 'สีสปาสูตร (สํ.ม.)'];
    if (/^r|^d[1-5]$|^n[1-3]$/.test(b)) return ['เรื่องสมมติ', 'ภาพจำลอง'];
    if (b === 'd6') return null;
    if (/^s|^t|^u|^w[1-5]$|^n4$|^m1$/.test(b)) return ['พระไตรปิฎก', 'ธัมมจักกัปปวัตตนสูตร'];
    if (/^m/.test(b)) return ['พระไตรปิฎก', 'จูฬเวทัลลสูตร: แบ่ง 3 กลุ่ม'];
    if (b === 'w6') return ['พระวินัย มหาวรรค', 'ชื่อวันตามคติไทย'];
    return null;
  };
  const CHAP = (t) => {
    const b = beatOf(t);
    if (/^h/.test(b)) return 'บทนำ · ใบไม้กำมือเดียว';
    if (/^r/.test(b)) return 'บทที่ 1 · ทุกข์ของภูมิ';
    if (/^d/.test(b)) { const q = { d2: 1, d3: 2, d4: 3, d5: 4 }[b]; return q ? 'บทที่ 2 · คำถามหมอ ' + q + '/4' : 'บทที่ 2 · ไปหาหมอ'; }
    if (/^s/.test(b)) return 'บทที่ 3 · ย้อนไปราว 2,500 ปี';
    const k = { t: 0, u: 1, n: 2, m: 3 }[b[0]]; if (k != null) return 'อริยสัจ ข้อ ' + (k + 1) + '/4 · ' + TRUTH[k];
    if (b === 'w4') return 'รู้ 3 รอบ · ' + Math.min(12, Math.max(0, Math.floor((t - A('w4') - 0.6) / 0.38) + 1)) + '/12 อาการ';
    if (/^w/.test(b)) return 'บทที่ 4 · วันแรกที่สอน';
    return null;
  };

  let ST = null;
  VE.run({
    DUR: B.DUR, file: 'ariyasat-4', title: 'อริยสัจ 4 ใบไม้กำมือเดียว', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'พุทธวิธี', color: '#2ee6c5', icon: 'globe', bg: ['#0f1630', '#1b2a55'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
    capStyle: KC.CAP, vignette: KC.VIGNETTE,
    post: KC.post(KC.focusOn((S) => S.foc, 0)),
    setup({ scene, renderer }) {
      FK.softSfx(); KC.seed(23);
      const AU = VE.audio, R = VE.registerSfx;
      R('coin', (t) => { AU.tone(t, 1320, 0.08, { vol: 0.03, rel: 0.06 }); AU.tone(t + 0.07, 1760, 0.12, { vol: 0.025, rel: 0.1 }); });
      R('ting', (t) => { AU.tone(t, 1175, 0.18, { vol: 0.035, rel: 0.15 }); AU.tone(t + 0.12, 1568, 0.25, { vol: 0.03, rel: 0.2 }); });
      R('crack', (t) => AU.noise(t, 0.12, { type: 'bandpass', f: 2600, f2: 1400, q: 1.5, vol: 0.045 }));
      R('snap', (t) => { AU.noise(t, 0.08, { type: 'bandpass', f: 1800, q: 1.2, vol: 0.035 }); AU.tone(t, 700, 0.1, { f2: 420, vol: 0.025, rel: 0.08 }); });
      R('gong', (t) => { AU.tone(t, 392, 1.6, { vol: 0.03, rel: 1.4 }); AU.tone(t, 588, 1.2, { vol: 0.015, rel: 1.0 }); });
      const L = KC.lights(T, scene, renderer); const S = { L };
      const add = (o, x, y, z, ry, par) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; (par || scene).add(o); return o; };
      const lab = (txt, o) => { const l = KC.label(T, txt, o); l.visible = false; scene.add(l); return l; };
      /* ===== ROOM ===== */
      const room = KC.room(T); scene.add(room.g); S.room = room;
      add(KC.rug(T, 2.8, '#ffe39a'), 0.4, 0, 1.6);
      add(KC.desk(T), -4.0, 0, -0.6); add(KC.chair(T), -2.7, 0, -0.2, -PI / 2 + 0.3);
      S.laptop = add(KC.laptop(T), -3.9, 1.71, -0.2, PI / 2 - 0.4); add(KC.globe(T), -4.3, 1.71, -1.7);
      [['#7aa7e8', 0.16], ['#ff8a65', 0.14], ['#ffd166', 0.15]].forEach(([c, w], i) => add(KC.book(T, c, w, 0.7, 0.55), -4.4, 1.71 + 0.35, 0.9 + i * 0.18, PI / 2));
      add(KC.nightstand(T), 0.0, 0, -4.3);
      S.plant = add(KC.plant(T, 1.1), -1.7, 0, -4.1);
      S.sprout = add(KC.potSmall(T, '#9bd66f'), 0.0, 1.1, -4.3);
      add(KC.ball(T), 4.2, 0, 3.6);
      S.boy = add(KC.cast(T, 'boy'), ...B0, 0.5); S.girl = add(KC.cast(T, 'girl', { top: '#ffb3c6', bottom: '#ffb3c6' }), ...DOOR, 0); S.gp = add(KC.cast(T, 'grandpa'), ...DOOR, 0); S.dad = add(KC.cast(T, 'dad'), ...DOOR, 0);
      S.cat = add(KC.cast(T, 'cat'), -3.4, 0, 1.9, 0.9); S.cat.scale.setScalar(1.15);
      S.piggy = add(KC.piggy(T), -1.6, 0, 3.0, 0.5); S.piggy.scale.setScalar(1.3);
      S.coins = []; for (let i = 0; i < 3; i++) { const c = KC.mesh(T, new T.CylinderGeometry(0.13, 0.13, 0.04, 20), KC.mat(T, '#ffc94a', { roughness: 0.4 }), 0, 0, 0, scene); c.rotation.x = PI / 2; c.visible = false; S.coins.push(c); }
      S.gift = add(KC.gift(T, '#7aa7e8', '#ffd166'), 1.6, 0, 3.1, -0.3);
      S.con = KC.console(T, '#7aa7e8'); S.con.visible = false; scene.add(S.con);
      S.con2 = KC.console(T, '#ffc94a'); S.con2.scale.setScalar(1.25); S.con2.visible = false; scene.add(S.con2);
      S.con2.userData.draw((x, w, h) => { x.fillStyle = '#c9a6ff'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffe39a'; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(20 + i * 28, 40 + 50 * Math.sin(i), 9, 0, 6.3); x.fill(); } x.fillStyle = '#fff'; x.font = '800 40px Kanit'; x.textAlign = 'center'; x.fillText('NEW', w / 2, h * 0.72); });
      S.notif = lab('ติ๊ง! รุ่นใหม่มาแล้ว', { px: 60, h: 0.62, tail: true });
      S.newTag = lab('รุ่นใหม่!', { px: 60, h: 0.6, tail: true, color: GD });
      S.bub = { gp1: lab('"ทุกข์นี้ รักษาได้นะ"', { px: 56, h: 0.7, tail: true, color: BR }), gp2: lab('ยังไม่ใช่', { px: 60, h: 0.66, tail: true, color: BR }), gp3: lab('ถ้าไม่อยาก ยังทุกข์ไหม?', { px: 54, h: 0.66, tail: true, color: BR }), ouch: lab('โอ๊ย ปวดฟัน', { px: 56, h: 0.66, tail: true, color: BR }) };
      S.t2 = [['เกิด', 'sprout'], ['แก่', 'gp'], ['เจ็บ', 'dad'], ['ตาย', 'plant']].map(([s, k]) => ({ k, l: lab(s, { px: 72, h: 0.8, tail: true }) }));
      S.t3 = [['พลัดพรากของรัก', 'con'], ['เจอสิ่งไม่รัก', 'scr'], ['อยากแล้วไม่ได้', 'con2']].map(([s, k]) => ({ k, l: lab(s, { px: 56, h: 0.6, tail: true, color: BR }) }));
      S.heart = KC.heart(T, '#ff6f91'); S.heart.visible = false; scene.add(S.heart);
      S.crown = KC.crown(T); S.crown.visible = false; scene.add(S.crown);
      S.ropes = [0, 1, 2].map(() => KC.beads(T, scene, 20, '#e8463c', 0.075));
      S.rlab = ['กามตัณหา', 'ภวตัณหา', 'วิภวตัณหา'].map((s) => lab(s, { px: 46, h: 0.46, color: '#c0392b' }));
      S.stones = STONE.map(([x, z], i) => { const s = KC.stone(T, SCOL[SGRP[i]]); s.position.set(x, 0, z); s.visible = false; scene.add(s); const l = lab(SNAME[i], { px: 46, h: 0.44, color: BR }); return { s, l }; });
      S.spark = KC.sparkles(T, scene, 30, [-3, 4, 1.2, 6, -1, 4]);
      /* ===== CLINIC ===== */
      const ci = add(KC.skyIsle(T, 13, 10), CXo, 0, 0); KC.box(T, 12, 5.6, 0.4, '#cdeee6', 0.2, ci, 0, 2.8, -4.4);
      KC.box(T, 2.2, 1.6, 0.1, '#fff8ec', 0.08, ci, -3.4, 3.6, -4.15); KC.box(T, 1.6, 0.9, 0.08, '#ffd166', 0.06, ci, -3.4, 3.7, -4.05);
      KC.box(T, 1.6, 1.0, 0.9, '#fff6e8', 0.1, ci, 3.6, 0.5, -3.2); add(KC.plant(T, 0.9), CXo + 5.2, 0, -3.4);
      S.chair = add(KC.dentChair(T), CXo, 0, -0.8, 0);
      S.dad2 = add(KC.cast(T, 'dad'), CXo, 0.5, -0.45, 0); S.dad2.rotation.x = -0.36; KC.legsForward(T, S.dad2, { pants: '#c9a77c', shoes: '#7a5a44', len: 1.3, drop: 0.3 });
      S.dent = add(KC.cast(T, 'mom', { top: '#ffffff', bottom: '#9fdcc0', longSleeve: true, hair: '#3b2a22' }), CXo + 2.5, 0, 0.6, -0.9);
      S.boy2 = add(KC.cast(T, 'boy'), CXo - 2.7, 0, 2.2, 0.5); S.gp2 = add(KC.cast(T, 'grandpa'), CXo - 5.0, 0, 0.8, 0.6);
      S.tooth = add(KC.tooth(T, 1), CXo + 1.8, 5.0, -2.2); S.tooth.scale.setScalar(1.5);
      S.brush = add(KC.toothbrush(T), CXo - 0.2, 5.4, -1.2); S.brush.visible = false;
      S.dq = [['ปวด!', 0], ['ฟันผุ', 1], ['หายได้', 2]].map(([s]) => lab(s, { px: 60, h: 0.62, tail: true }));
      S.dmap = TRUTH.map((s, i) => lab(s + ' = ' + DOC[i], { px: 56, h: 0.62, color: i % 2 ? GR : O }));
      /* ===== DEER PARK (Isipatana) ===== */
      const di = add(KC.skyIsle(T, 17, 14), DX, 0, DZ);
      [[-6.5, -5.2], [-3.5, -6.0], [0.5, -6.2], [4.0, -5.8], [6.8, -4.6], [-7.4, -1.5], [7.4, -1.2], [-7.2, 3.6], [7.0, 4.2]].forEach(([x, z], i) => { const tr = KC.tree(T, 1.2 + 0.25 * (i % 3)); tr.position.set(x, 0, z); di.add(tr); });
      S.deer = [[-5.6, 3.8, 0.7], [5.4, 5.0, -0.6]].map(([x, z, r]) => add(KC.deer(T), DX + x, 0, DZ + z, r));
      KC.box(T, 2.6, 0.7, 2.2, '#e8d9b8', 0.2, scene, DX, 0.35, DZ - 1.3); S.bd = add(KC.thumbs(T, KC.seated(T, KC.buddha(T), { robe: '#e98a2e' }), '#f2c45a'), DX, 0.7, DZ - 1.2, 0);
      S.asc = [-100, -60, -22, 68, 104].map((deg, i) => {
        const a = deg * PI / 180, r = i === 2 ? 3.3 : 3.6, c = KC.thumbs(T, KC.seated(T, KC.monk(T, { robe: '#d9c7a0', robe2: '#c4b086', skin: '#e6b48c', brow: '#4a3226', scale: 1.22 }), { robe: '#d9c7a0', cushion: '#cbb48a' }), '#e6b48c');
        c.userData.robeMats = []; c.traverse((m) => { if (m.isMesh && m.material && m.material.color && m.material.color.getHexString() === 'd9c7a0') c.userData.robeMats.push(m.material); });
        const hs = c.userData.headSpace, hm = KC.mat(T, '#3a2a20'); const knot = KC.mesh(T, new T.SphereGeometry(0.27, 18, 14), hm, 0, 0.78, -0.12, hs); const cap = KC.mesh(T, new T.SphereGeometry(0.745, 32, 12, 0, PI * 2, 0, 1.0), hm, 0, 0, 0, hs); cap.rotation.x = -0.3;
        c.userData.hair = [knot, cap]; c.position.set(DX + Math.sin(a) * r, 0, DZ - 1.2 + Math.cos(a) * r); c.userData.face = Math.atan2(-Math.sin(a), -Math.cos(a)); c.rotation.y = c.userData.face; scene.add(c); return c; });
      S.kon = S.asc[2];
      S.wheel = add(KC.wheel(T, 12), DX, 6.4, DZ - 1.8); S.wheel.scale.setScalar(0);
      const mk = (x, side) => { const g = add(KC.skyIsle(T, 3.0, 2.6, { depth: 1.3 }), DX + x, 5.0, DZ - 0.4); g.scale.setScalar(0); g.userData.side = side; return g; };
      S.cliffA = mk(-3.9, 0); S.cliffB = mk(3.9, 1);
      { const c = KC.cake(T); c.position.set(-0.5, 0, 0.2); S.cliffA.add(c); const pw = KC.pillow(T); pw.position.set(0.7, 0.2, -0.2); S.cliffA.add(pw); }
      for (let i = 0; i < 6; i++) { const k = KC.mesh(T, new T.ConeGeometry(0.16, 0.7, 8), KC.mat(T, '#8c8f99'), -0.9 + (i % 3) * 0.9, 0.35, -0.5 + Math.floor(i / 3) * 0.9, S.cliffB); k.rotation.z = (i % 2 ? 0.2 : -0.2); }
      S.cliffL = [lab('หลงสุข', { px: 56, h: 0.62, color: BR }), lab('ทรมานตัว', { px: 56, h: 0.62, color: BR }), lab('ทางสายกลาง', { px: 60, h: 0.7, color: O })];
      S.path = []; for (let i = 0; i < 5; i++) { const s = KC.stone(T, '#ffe39a'); s.position.set(DX + 0.15 * Math.sin(i * 1.7), 0, DZ + 1.6 + i * 1.05); s.scale.setScalar(0); scene.add(s); S.path.push(s); }
      S.konBub = lab('โกณฑัญญะ รู้แล้วหนอ!', { px: 56, h: 0.72, tail: true, color: BR });
      S.gems = [['พุทธ', '#ffc94a'], ['ธรรม', '#9fc3ff'], ['สงฆ์', '#e8913a']].map(([s, c]) => { const o = KC.mesh(T, new T.SphereGeometry(0.42, 24, 18), KC.mat(T, c, { roughness: 0.35, emissive: c, emissiveIntensity: 0.35 }), 0, 0, 0, scene); o.visible = false; return { o, l: lab(s, { px: 56, h: 0.58, color: BR }) }; });
      S.dspark = KC.sparkles(T, scene, 26, [DX - 4, DX + 4, 1, 7, DZ - 4, DZ + 3]);
      /* ===== GROVE (Kosambi, simsapa) ===== */
      const gi = add(KC.skyIsle(T, 22, 17), GX, 0, GZ);
      const TP = []; for (let i = 0; i < 40 && TP.length < 30; i++) { const x = (KC.rnd() - 0.5) * 20, z = (KC.rnd() - 0.5) * 15; if (z > -2.5 && Math.abs(x) < 7.5) continue; if (TP.some(([a, b]) => Math.hypot(a - x, b - z) < 2.4)) continue; TP.push([x, z]); }
      TP.forEach(([x, z], i) => { const tr = KC.tree(T, 1.1 + 0.35 * ((i * 7) % 3)); tr.position.set(x, 0, z); gi.add(tr); });
      S.gb = add(KC.thumbs(T, KC.buddha(T), '#f2c45a'), GX, 0, GZ, 0);
      S.bunch = KC.leafBunch(T, 5); S.bunch.scale.setScalar(0.72); S.gb.userData.hand1.add(S.bunch); S.bunch.position.set(0, 0.05, 0.08);
      [[-2.9, 2.2, 0.6], [2.9, 2.2, -0.6], [-4.9, 0.4, 1.1], [4.9, 0.4, -1.1]].forEach(([x, z, r]) => add(KC.seated(T, KC.monk(T, { scale: 1.2 }), { robe: '#e8913a' }), GX + x, 0, GZ + z, Math.atan2(-x, -z) + r * 0.2));
      S.fall = []; for (let i = 0; i < 26; i++) { const l = KC.leaf(T, ['#8fd36a', '#e6c35c', '#7cc95c'][i % 3]); l.scale.setScalar(0.6); l.userData = { x: (KC.rnd() - 0.5) * 18, z: (KC.rnd() - 0.5) * 12 - 1, ph: KC.rnd(), sp: 0.07 + KC.rnd() * 0.05 }; scene.add(l); S.fall.push(l); }
      S.leafL = TRUTH.map((s, i) => lab(s, { px: 64, h: 0.62, color: i % 2 ? GR : O }));
      S.hookL = [lab('ในมือ', { px: 60, h: 0.66, tail: true }), lab('ทั้งป่า', { px: 72, h: 1.3, color: GR })];
      S.gspark = KC.sparkles(T, scene, 22, [GX - 2, GX + 2, 2, 6, GZ - 1, GZ + 2]);
      S.foc = new T.Object3D(); scene.add(S.foc);
      KC.shadows(scene, room.noCast);
      S.v = new T.Vector3(); S.w = new T.Vector3(); ST = S;
      return S;
    },
    update(tR, S, { camera }) {
      const t = Dt(tR), b = beatOf(t), pl = place(t), v = S.v, w = S.w;
      VE.camAt(CAM, t, camera, 0.1);
      if (win(t, A('r5') + 1.1, A('r5') + 1.7)) { const k = 1 - ph(t, A('r5') + 1.1, A('r5') + 1.7); camera.position.x += 0.12 * k * Math.sin(t * 60); camera.position.y += 0.08 * k * Math.cos(t * 50); }
      // key light follows the active place so shadows stay inside the shadow box
      const an = ANCHOR[pl]; S.L.key.position.set(an[0] - 3, 15, an[2] + 13); S.L.key.target.position.set(an[0], 0, an[2]); S.L.key.target.updateMatrixWorld();
      const hp = (o, dy) => { o.getWorldPosition(v); v.y += dy; return v; };
      const popL = (l, a, z, pos, k0) => { const on = t >= a && t < z; l.visible = on; if (!on) return; const k = U.easeBack(cl((t - a) / 0.35)) * (1 - cl((t - z + 0.3) / 0.3)), bs = l.userData.base; l.scale.set(bs[0] * k * (k0 || 1), bs[1] * k * (k0 || 1), 1); if (pos) l.position.copy(pos); };
      const walk = (c, p0, p1, a, z) => { const u = ez(ph(t, a, z)); c.position.set(U.lerp(p0[0], p1[0], u), (u > 0 && u < 1) ? 0.08 * Math.abs(Math.sin(u * PI * 7)) : 0, U.lerp(p0[2], p1[2], u)); if (u > 0 && u < 1) c.rotation.y = Math.atan2(p1[0] - p0[0], p1[2] - p0[2]); return u; };
      const armsFwd = (c, k, spread) => { const ud = c.userData; ud.arm1.rotation.x = U.lerp(-0.12, -1.15, k); ud['arm-1'].rotation.x = U.lerp(-0.12, -1.15, k); ud.arm1.rotation.z = U.lerp(ud.arm1.rotation.z, spread || 0.32, k); ud['arm-1'].rotation.z = U.lerp(ud['arm-1'].rotation.z, -(spread || 0.32), k); };
      const holdAt = (c, obj, tilt) => { const ud = c.userData; ud.hand1.getWorldPosition(v); ud['hand-1'].getWorldPosition(w); obj.position.copy(v).add(w).multiplyScalar(0.5); obj.position.y += 0.08; obj.rotation.set(-0.45 + (tilt || 0), c.rotation.y, 0); };

      /* ---------------- ROOM ---------------- */
      const inRoom = pl === 'R';
      // boy
      const boy = S.boy, bu = boy.userData;
      let bx = B0[0], bz = B0[2], bry = 0.5, bex = 'happy';
      const ST8 = STEP(); let si = -1; for (const [a, i] of ST8) if (t >= a) si = i;
      if (t >= A('m2') && si >= 0) { const [a, i] = ST8[si]; const prev = i ? STONE[i - 1] : [B0[0], B0[2]], u = ez(ph(t, a, a + 0.7)); bx = U.lerp(prev[0], STONE[i][0], u); bz = U.lerp(prev[1], STONE[i][1], u); boy.position.y = 0.16 + 0.5 * Math.sin(PI * u) * (u < 1 ? 1 : 0); bry = u < 1 ? Math.atan2(STONE[i][0] - prev[0], STONE[i][1] - prev[1]) : 0.45; }
      else boy.position.y = 0;
      boy.position.x = bx; boy.position.z = bz;
      if (win(t, A('r3') + 0.4, A('r4'))) bry = U.lerp(0.5, -0.35, ez(ph(t, A('r3') + 0.4, A('r3') + 1.2)));
      else if (win(t, A('r4'), A('r4') + 1.2)) bry = U.lerp(-0.35, 0.9, ez(ph(t, A('r4'), A('r4') + 1.2)));
      else if (win(t, A('r4') + 1.2, A('r5') + 0.4)) bry = 0.9;
      boy.rotation.y = bry;
      if (t < A('r2') + 2) bex = 'happy'; else if (t < A('r3') + 1.4) bex = 'giggle'; else if (t < A('r5') + 1.2) bex = 'worried'; else if (t < A('r7') + 2.5) bex = 'cry';
      else if (t < A('n2') + 2.6) bex = 'worried'; else if (t < A('m4')) bex = (t > A('n3') && t < A('n4')) ? 'giggle' : 'happy'; else bex = 'sleepy';
      if (t >= A('m4') + 4.2) bex = 'sleepy';
      if (win(t, A('m2'), A('m4') + 4.0)) bex = 'happy';
      bu.setExpr(bex); bu.tick(t, { wave: win(t, A('r2') + 2.2, A('r2') + 3.6) });
      // what the boy holds: console from r2 until the drop, again from n3 until m1
      const hold1 = win(t, A('r2') + 1.8, A('r5') + 0.6), hold2 = win(t, A('n3') + 1.4, A('m1') + 0.4);
      const ak = hold1 ? eo(ph(t, A('r2') + 1.4, A('r2') + 1.9)) : hold2 ? eo(ph(t, A('n3') + 0.8, A('n3') + 1.4)) : 0;
      if (ak > 0) armsFwd(boy, ak);
      if (win(t, A('m4') + 0.4, A('m4') + 6)) { const k = ez(ph(t, A('m4') + 3.8, A('m4') + 4.4)); bu.arm1.rotation.x = bu['arm-1'].rotation.x = U.lerp(bu.arm1.rotation.x, -0.55, k); bu.arm1.rotation.z = U.lerp(bu.arm1.rotation.z, 0.12, k); bu['arm-1'].rotation.z = U.lerp(bu['arm-1'].rotation.z, -0.12, k); }
      KC.groundBlob(boy, boy.position.y > 0.1 && t >= A('m2') ? 0.16 : 0);
      // piggy coins (r1)
      S.coins.forEach((c, i) => { const s = ((t - A('r1') - 0.4 - i * 0.55) % 1.65), on = inRoom && win(t, A('r1') + 0.4, E('r1')) && s > 0 && s < 0.7; c.visible = on; if (!on) return; S.piggy.getWorldPosition(v); c.position.set(v.x, v.y + 2.2 - 3.5 * s * s * 2.2, v.z); c.rotation.z = s * 6; });
      S.piggy.visible = t < A('r3'); S.piggy.scale.setScalar(1.3 * (1 - ez(ph(t, A('r2') + 3.6, A('r3')))) + 0.001);
      // gift (r2)
      S.gift.visible = win(t, A('r1'), A('r3')); S.gift.userData.lid.position.y = 0.72 + 1.2 * eo(ph(t, A('r2') + 0.3, A('r2') + 0.9)); S.gift.userData.lid.rotation.z = 0.6 * eo(ph(t, A('r2') + 0.3, A('r2') + 0.9));
      S.gift.scale.setScalar(1 - ez(ph(t, A('r2') + 3.6, A('r3'))) + 0.001);
      // console 1
      const C1 = S.con; C1.visible = inRoom && t >= A('r2') + 0.6 && t < A('m1') + 1.6;
      if (C1.visible) {
        if (t < A('r2') + 1.8) { const u = eo(ph(t, A('r2') + 0.6, A('r2') + 1.8)); S.gift.getWorldPosition(v); holdAt(boy, C1); C1.position.lerpVectors(new T.Vector3(v.x, 0.9 + u * 1.2, v.z), C1.position.clone(), ez(ph(t, A('r2') + 1.2, A('r2') + 1.8))); C1.rotation.y += (1 - u) * 6; }
        else if (hold1) holdAt(boy, C1);
        else if (t < A('n3') + 1.4) { const u = ph(t, A('r5') + 0.6, A('r5') + 1.15); const fl = [B0[0] + 0.6, 0.08, B0[2] + 1.0]; if (u < 1) { holdAt(boy, C1); const p0 = C1.position.clone(); C1.position.set(U.lerp(p0.x, fl[0], u), U.lerp(p0.y, fl[1], u * u), U.lerp(p0.z, fl[2], u)); C1.rotation.set(-0.45 - u * 1.12, 0.5 + u * 2, u * 0.4); }
          else if (t < A('n3') + 0.8) { C1.position.set(...fl); C1.rotation.set(-PI / 2, 0, 0.4); } else { const k = ez(ph(t, A('n3') + 0.8, A('n3') + 1.4)); holdAt(boy, C1); const p1 = C1.position.clone(), r1 = C1.rotation.clone(); C1.position.set(U.lerp(fl[0], p1.x, k), U.lerp(fl[1], p1.y, k), U.lerp(fl[2], p1.z, k)); C1.rotation.set(U.lerp(-PI / 2, r1.x, k), U.lerp(0, r1.y, k), U.lerp(0.4, 0, k)); } }
        else if (hold2) holdAt(boy, C1);
        else { const k = ez(ph(t, A('m1') + 0.4, A('m1') + 1.5)); holdAt(boy, C1); const p = C1.position.clone(); C1.position.set(U.lerp(p.x, -3.6, k), U.lerp(p.y, 1.8, k) + Math.sin(PI * k) * 1.5, U.lerp(p.z, 0.55, k)); C1.rotation.set(U.lerp(-0.45, -PI / 2, k), 0, 0); }
      }
      C1.userData.scratch.visible = t > A('r5') + 1.1;
      // laptop notification (r3)
      popL(S.notif, A('r3') + 0.3, E('r3') - 0.1, (S.laptop.getWorldPosition(v), v.setY(3.4), v));
      // girl (r4): enters with the new console, later steps aside
      const girl = S.girl, gu = girl.userData; girl.visible = inRoom && t >= A('r4');
      if (girl.visible) {
        if (t < A('m1') + 0.5) { walk(girl, DOOR, G1, A('r4'), A('r4') + 2.2); if (t >= A('r4') + 2.2) girl.rotation.y = -0.5; }
        else { walk(girl, G1, G2, A('m1') + 0.5, A('m1') + 1.8); if (t >= A('m1') + 1.8) girl.rotation.y = -0.6; }
        gu.setExpr(t < A('r5') + 1.2 ? 'happy' : t < A('n3') ? 'worried' : 'giggle'); gu.tick(t, {}); if (t < A('m1') + 0.5) armsFwd(girl, 1);
        KC.groundBlob(girl);
      }
      S.con2.visible = girl.visible && t < A('m1') + 0.5; if (S.con2.visible) holdAt(girl, S.con2);
      popL(S.newTag, A('r4') + 2.2, A('r5') + 0.4, (S.con2.getWorldPosition(v), v.setY(v.y + 1.1), v));
      // grandpa: enters at r7, stays at P1
      const gp = S.gp, pu = gp.userData; gp.visible = inRoom && t >= A('r7');
      if (gp.visible) { walk(gp, DOOR, P1, A('r7'), A('r7') + 2.4); if (t >= A('r7') + 2.4) gp.rotation.y = 0.75; pu.setExpr(t > A('n4') ? 'giggle' : 'happy'); pu.tick(t, { wave: win(t, A('n1') + 0.4, A('n1') + 2.0) });
        if (win(t, A('t4') + 0.2, A('t4') + 3)) gp.userData.head.rotation.y = 0.4 * Math.sin(t * 7); else gp.userData.head.rotation.y = 0; KC.groundBlob(gp); }
      popL(S.bub.gp1, A('r7') + 2.2, E('r7') - 0.1, hp(gp, 4.3)); popL(S.bub.gp2, A('t4') + 0.6, E('t4') - 0.1, hp(gp, 4.3)); popL(S.bub.gp3, A('n1') + 1.0, E('n1') - 0.1, hp(gp, 4.3));
      // dad: toothache (d1, t2)
      const dad = S.dad, du = dad.userData; dad.visible = inRoom && (win(t, A('d1'), A('d1') + 4) || win(t, A('t2'), E('t2')));
      if (dad.visible) { if (b === 'd1') walk(dad, DOOR, DD, A('d1') + 0.2, A('d1') + 2.0); else dad.position.set(...DD); if (t >= A('d1') + 2.0 || b === 't2') dad.rotation.y = 0.2; du.setExpr('sick'); du.tick(t, {}); du['arm-1'].rotation.z = -2.5; du['arm-1'].rotation.x = -0.5; KC.groundBlob(dad); }
      popL(S.bub.ouch, A('d1') + 1.6, A('d1') + 3.8, hp(dad, 4.6));
      // cat
      S.cat.rotation.y = 0.9 + 0.2 * Math.sin(t * 0.8); S.cat.position.y = 0;
      // t2 labels (birth, ageing, sickness, death)
      { const g = 1.2 * ez(ph(t, A('t2'), A('t2') + 1.0)) * (1 - ez(ph(t, E('t2'), E('t2') + 0.5))); S.sprout.scale.setScalar(0.4 + 0.8 * (t >= A('t2') ? Math.min(1, g / 1.2) : 0) + (t > E('t2') ? 0.6 : 0)); }
      S.plant.rotation.z = -0.35 * ez(ph(t, A('t2') + 1.8, A('t2') + 3.0)) * (1 - ez(ph(t, E('t3'), E('t3') + 1)));
      const T2P = { sprout: () => hp(S.sprout, 1.1), gp: () => hp(gp, 4.2), dad: () => hp(dad, 4.6), plant: () => hp(S.plant, 2.8) };
      S.t2.forEach(({ k, l }, i) => popL(l, A('t2') + 0.4 + i * 0.6, E('t2') - 0.1, T2P[k]()));
      const T3P = { con: () => (C1.getWorldPosition(v), v.set(v.x - 1.9, 3.6, v.z), v), scr: () => (C1.getWorldPosition(v), v.set(v.x + 0.3, 1.9, v.z + 0.6), v), con2: () => (S.con2.getWorldPosition(v), v.set(v.x + 0.4, v.y + 2.0, v.z), v) };
      S.t3.forEach(({ k, l }, i) => popL(l, A('t3') + 0.4 + i * 0.9, E('t3') - 0.1, T3P[k]()));
      // heart + three ropes of craving (u1..n2)
      const hOn = inRoom && win(t, A('u1') + 0.6, E('n4')); S.heart.visible = hOn;
      if (hOn) { boy.localToWorld(v.set(0, 1.0, 0.75)); const pulse = t < A('n2') + 3 ? 1 + 0.12 * Math.sin(t * 11) : 1 + 0.04 * Math.sin(t * 3); const k = U.easeBack(cl((t - A('u1') - 0.6) / 0.4)); S.heart.position.copy(v); S.heart.position.y += 0.12 * Math.sin(t * 2);
        if (win(t, A('u5'), A('n2') + 0.6)) { S.heart.position.x += 0.12 * Math.sin(t * 23); S.heart.position.z += 0.08 * Math.cos(t * 19); }
        S.heart.scale.setScalar(0.42 * k * pulse); S.heart.rotation.y = boy.rotation.y; const calm = ez(ph(t, A('n2') + 0.6, A('n2') + 3.6)); S.heart.material.color.set('#e8463c').lerp(new T.Color('#ffb3c6'), calm); }
      const crOn = inRoom && win(t, A('u3') + 0.4, A('n2') + 2.4); S.crown.visible = crOn;
      if (crOn) { const k = U.easeBack(cl((t - A('u3') - 0.4) / 0.4)) * (1 - ez(ph(t, A('n2') + 1.8, A('n2') + 2.4))); S.crown.position.set(-0.8, 3.9 + 0.15 * Math.sin(t * 2), 0.6); S.crown.scale.setScalar(1.1 * k + 0.001); S.crown.rotation.y = t * 0.8; }
      const ROPE = [[A('u2') + 0.6, () => (S.con2.getWorldPosition(w), w)], [A('u3') + 0.8, () => w.copy(S.crown.position)], [A('u4') + 0.6, () => (C1.getWorldPosition(w), w)]];
      S.ropes.forEach((r, i) => { const [a, tgt] = ROPE[i], cut0 = A('n2') + 0.6 + i * 1.0, on = inRoom && hOn && t >= a && t < cut0 + 0.9; r.show(on); if (!on) { S.rlab[i].visible = false; return; }
        const grow = eo(ph(t, a, a + 0.6)), p0 = S.heart.position.clone(), p1 = tgt().clone(); p1.lerpVectors(p0, p1, grow); r.snap(ph(t, cut0, cut0 + 0.8)); r.set(p0, p1, win(t, A('u5'), cut0) ? 0.05 + 0.04 * Math.sin(t * 9 + i) : 0.35);
        popL(S.rlab[i], a + 0.4, cut0, v.lerpVectors(p0, p1, 0.5).add(new T.Vector3(0, 0.55, 0)), 1); });
      // stepping stones (m1..m4)
      S.stones.forEach(({ s, l }, i) => { const a = A('m1') + 1.2 + i * 0.32, on = inRoom && t >= a && t < IRIS[3] + 0.3; s.visible = on; if (!on) { l.visible = false; return; } s.scale.set(U.easeBack(cl((t - a) / 0.35)) + 0.001, 1, 0.8 * U.easeBack(cl((t - a) / 0.35)) + 0.001);
        const glow = si >= i ? 1 : 0; s.material.emissive = s.material.emissive || new T.Color(); s.material.emissive.set(SCOL[SGRP[i]]); s.material.emissiveIntensity = 0.35 * glow;
        const grpA = [A('m2'), A('m3'), A('m4')][SGRP[i]], grpZ = [E('m2'), E('m3'), IRIS[3]][SGRP[i]]; popL(l, Math.max(grpA + 0.3, ST8[i][0]), grpZ, v.set(STONE[i][0], 0.95 + (i % 2) * 0.5, STONE[i][1])); });
      KC.sparkAt(S.spark, t, inRoom && (win(t, A('n3') + 1.4, E('n4')) || win(t, A('m4') + 3.8, IRIS[3])) ? 0.8 : 0);

      /* ---------------- CLINIC ---------------- */
      const inC = pl === 'C';
      if (inC || Math.abs(t - A('d2')) < 3) {
        const d2u = S.dad2.userData; d2u.setExpr(t < A('d4') ? 'sick' : t < A('d5') + 1 ? 'worried' : 'happy'); d2u.tick(t, {}); if (t < A('d4')) { d2u['arm-1'].rotation.z = -2.5; d2u['arm-1'].rotation.x = -0.5; }
        const de = S.dent.userData; de.setExpr('happy'); de.tick(t, {}); if (win(t, A('d2') + 0.5, A('d6'))) { de.arm1.rotation.x = -1.0; de.arm1.rotation.z = 0.5 + 0.1 * Math.sin(t * 3); }
        const b2 = S.boy2.userData; b2.setExpr(t < A('d4') ? 'worried' : 'happy'); b2.tick(t, { wave: win(t, A('d6') + 0.6, A('d6') + 2) });
        const g2 = S.gp2.userData; g2.setExpr('happy'); g2.tick(t, {});
        S.tooth.rotation.y = 0.3 * Math.sin(t * 0.7); S.tooth.position.y = 5.0 + 0.12 * Math.sin(t * 1.3); S.tooth.userData.stain.opacity = 1 - ez(ph(t, A('d4') + 1.0, A('d4') + 2.6));
        S.brush.visible = win(t, A('d5') + 0.4, A('d6')); if (S.brush.visible) { S.brush.position.set(CXo + 1.6 + 0.25 * Math.sin(t * 14), 5.8 + 0.05 * Math.sin(t * 9), -1.4); S.brush.rotation.set(0.3, -0.2, PI + 0.15); }
        popL(S.dq[0], A('d2') + 0.8, E('d2'), hp(S.dad2, 4.7)); popL(S.dq[1], A('d3') + 0.6, E('d3'), v.set(CXo - 0.4, 5.2, -1.8)); popL(S.dq[2], A('d4') + 2.4, E('d4'), v.set(CXo - 0.4, 5.2, -1.8));
        const MP = [[-2.4, 1.0], [2.4, 1.0], [-2.4, -0.5], [2.4, -0.5]];
        S.dmap.forEach((l, i) => popL(l, A('d6') + 0.6 + i * 0.6, IRIS[1] + 0.3, v.set(CXo + 1.0 + MP[i][0], 4.6 + MP[i][1], -1.6)));
      } else S.dmap.forEach((l) => (l.visible = false));

      /* ---------------- DEER PARK ---------------- */
      const inD = pl === 'D';
      if (inD) {
        const bd = S.bd.userData; bd.setExpr('happy'); bd.tick(t, { breath: 0.25 });
        const teach = win(t, A('s3'), IRIS[2]) || win(t, A('w1'), A('w5') + 1.5);
        bd['arm-1'].rotation.x = -0.75; bd['arm-1'].rotation.z = -0.15; bd.arm1.rotation.x = teach ? -1.15 : -0.75; bd.arm1.rotation.z = teach ? 0.55 : 0.15;
        S.asc.forEach((c, i) => { const ud = c.userData; const turn = t < A('s2') + 3.2 ? PI : t < A('s3') ? PI * (1 - ez(ph(t, A('s2') + 3.2, A('s3')))) : 0; c.rotation.y = ud.face + turn;
          ud.setExpr(t < A('s3') ? 'worried' : (i === 2 && t > A('w5')) ? 'giggle' : 'happy'); ud.tick(t, { breath: 0.3 }); ud['arm-1'].rotation.x = ud.arm1.rotation.x = -0.6; ud.arm1.rotation.z = 0.2; ud['arm-1'].rotation.z = -0.2; });
        // Kondañña ordained: robe turns saffron, topknot goes
        const ord = ez(ph(t, A('w6') + 0.8, A('w6') + 2.2)); S.kon.userData.robeMats.forEach((m) => m.color.set('#d9c7a0').lerp(new T.Color('#e98a2e'), ord)); S.kon.userData.hair.forEach((h) => (h.visible = ord < 0.5));
        S.deer.forEach((d, i) => { d.rotation.y = (i ? -0.6 : 0.7) + 0.15 * Math.sin(t * 0.6 + i); });
        // middle way
        [S.cliffA, S.cliffB].forEach((c, i) => { const k = U.easeBack(cl((t - A('s3') - 0.4 - i * 0.6) / 0.5)) * (1 - ez(ph(t, A('s4') + 0.6, A('s4') + 1.6))); c.scale.setScalar(k * 0.75 + 0.001); c.position.y = 5.0 + 0.15 * Math.sin(t * 1.4 + i); c.visible = k > 0.01; });
        S.path.forEach((s, i) => { const k = U.easeBack(cl((t - A('s3') - 1.8 - i * 0.2) / 0.35)); s.scale.setScalar(k + 0.001); s.visible = k > 0.01; s.material.emissive = s.material.emissive || new T.Color(); s.material.emissive.set('#ffd166'); s.material.emissiveIntensity = t > A('s4') ? 0.3 + 0.15 * Math.sin(t * 3 - i) : 0; });
        popL(S.cliffL[0], A('s3') + 0.7, A('s4') + 1.2, v.set(DX - 3.9, 3.6, DZ + 0.6)); popL(S.cliffL[1], A('s3') + 1.3, A('s4') + 1.2, v.set(DX + 3.9, 3.6, DZ + 0.6)); popL(S.cliffL[2], A('s3') + 2.6, A('s4') + 1.2, v.set(DX + 0.4, 3.9, DZ + 1.4));
        // wheel
        const wk = t < IRIS[2] ? U.easeBack(cl((t - A('s4') - 0.6) / 0.6)) : 1; S.wheel.scale.setScalar(1.15 * wk + 0.001); S.wheel.rotation.z = -t * 0.25; S.wheel.position.y = 5.8 + 0.1 * Math.sin(t * 1.5);
        S.wheel.userData.spokes.forEach((s, i) => { const lit = (t > A('w4') + 0.6 + i * 0.38 && t < IRIS[4]) ? 1 : 0; s.material.emissiveIntensity = lit * (0.7 + 0.2 * Math.sin(t * 6 + i)); });
                popL(S.konBub, A('w5') + 1.4, E('w5'), (hp(S.bd, 4.2), v.x -= 1.5, v.z += 1.6, v));
        S.gems.forEach(({ o, l }, i) => { const a = A('w6') + 0.6 + i * 0.5, on = t >= a && t < IRIS[4]; o.visible = on; if (!on) { l.visible = false; return; } const k = U.easeBack(cl((t - a) / 0.4)); o.scale.setScalar(k); o.position.set(DX - 2.2 + i * 2.2, 4.2 + 0.4 * eo(ph(t, a, a + 1.2)) + 0.1 * Math.sin(t * 2 + i), DZ + 1.6); popL(l, a + 0.3, IRIS[4], v.set(o.position.x, o.position.y + 0.85, o.position.z)); });
        KC.sparkAt(S.dspark, t, win(t, A('w5'), IRIS[4]) ? 0.9 : win(t, A('s4'), IRIS[2]) ? 0.4 : 0);
      } else { KC.sparkAt(S.dspark, t, 0); S.gems.forEach(({ o, l }) => { o.visible = false; l.visible = false; }); }

      /* ---------------- GROVE ---------------- */
      const inG = pl === 'G';
      { const gb = S.gb.userData; gb.setExpr('happy'); gb.tick(t, { breath: 0.25 }); const up = inG ? 1 : 0; gb.arm1.rotation.x = -1.25 * up - 0.12; gb.arm1.rotation.z = 0.35; gb['arm-1'].rotation.z = -0.3;
        S.bunch.rotation.set(1.25, 0, 0); S.bunch.userData.leaves.forEach((l, i) => { l.children[0].material.emissive = l.children[0].material.emissive || new T.Color(); l.children[0].material.emissive.set('#c8ff8a'); l.children[0].material.emissiveIntensity = (t > A('h4') && t < IRIS[0]) || t > A('e1') ? 0.25 + 0.15 * Math.sin(t * 4 + i) : 0; }); }
      S.fall.forEach((l, i) => { l.visible = inG; if (!inG) return; const u = (t * l.userData.sp + l.userData.ph) % 1; l.position.set(GX + l.userData.x + 0.5 * Math.sin(t * 1.3 + i), 10 - u * 10, GZ + l.userData.z); l.rotation.set(t * 1.1 + i, t * 0.7, Math.sin(t * 2 + i) * 0.6); });
      popL(S.hookL[0], A('h2') + 0.5, E('h2'), (S.bunch.getWorldPosition(v), v.set(v.x + 1.3, v.y + 0.6, v.z + 0.4), v)); popL(S.hookL[1], A('h2') + 1.4, E('h3'), v.set(GX + 6.5, 4.6, GZ - 4.5));
      const LF = [[-2.7, 2.3], [-2.7, 1.55], [-2.7, 0.8], [-2.7, 0.05]];
      S.bunch.getWorldPosition(w); S.leafL.forEach((l, i) => popL(l, A('e1') + 0.8 + i * 0.6, E('e1'), v.set(w.x + LF[i][0], w.y + LF[i][1], w.z + 0.3)));
      KC.sparkAt(S.gspark, t, inG && (t > A('h4') || t < A('h1')) ? 0.8 : 0);

      /* focus */
      let F;
      if (pl === 'G') F = t < A('h3') || t > A('e1') ? (S.bunch.getWorldPosition(v), v.clone()) : hp(S.gb, 3.0).clone();
      else if (pl === 'C') F = t < A('d6') ? hp(S.dad2, 3.2).clone() : new T.Vector3(CXo + 1, 4.6, -1.6);
      else if (pl === 'D') F = hp(S.bd, 2.8).clone();
      else F = (b === 'r3') ? new T.Vector3(-2.2, 2.6, 0.6) : (b === 'r7' || b === 't4' || b === 'n1') ? hp(gp, 2.4).clone().lerp(hp(boy, 2.0), 0.5) : hp(boy, 2.0).clone();
      S.foc.position.copy(F);
      window.__dbg = { camera, t };
    },
    bgAt: () => P.sky,
    hud(g, tR, { W }) {
      const t = Dt(tR), b = beatOf(t);
      const pill = (x, y, txt, o) => { o = o || {}; g.font = (o.w || 800) + ' ' + (o.px || 32) + 'px Kanit,sans-serif'; const tw = g.measureText(txt).width, h = (o.px || 32) * 1.7; g.fillStyle = o.bg || 'rgba(255,248,236,.94)'; g.beginPath(); g.roundRect(x, y - h / 2, tw + (o.px || 32) * 1.4, h, h / 2); g.fill(); if (o.stroke) { g.strokeStyle = o.stroke; g.lineWidth = 4; g.stroke(); } g.fillStyle = o.fg || '#5a4034'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(txt, x + (o.px || 32) * 0.7, y + 2); return tw + (o.px || 32) * 1.4; };
      g.save();
      // chapter / progress
      const ch = CHAP(t); if (ch && t < E('w6')) KC.hudRec(g, t, W, { p: t / E('e3'), label: ch, blink: false });
      // source tag
      const tg = TAG(t); if (tg && t > A('h1') + 0.2) { const x = pill(56, 1365, tg[0], { px: 30, bg: tg[0] === 'เรื่องสมมติ' ? 'rgba(255,248,236,.94)' : '#e8743f', fg: tg[0] === 'เรื่องสมมติ' ? '#7a4a32' : '#fff8ec' }); pill(56 + x + 10, 1365, tg[1], { px: 28, w: 600 }); }
      // อรรถกถา banner (d6)
      if (b === 'd6') { const a = cl((t - A('d6')) / 0.3); g.globalAlpha = a; g.fillStyle = '#e8743f'; g.beginPath(); g.roundRect(56, 1268, 560, 132, 30); g.fill(); g.fillStyle = '#fff8ec'; g.font = '800 62px Kanit,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('อรรถกถา', 92, 1312); g.font = '600 28px Kanit,sans-serif'; g.fillText('คัมภีร์วิสุทธิมรรค ราว พ.ศ. 1000 (หลังพุทธกาล)', 92, 1366); g.globalAlpha = 1; }
      // doctor row: ทุกข์=โรค ... (from d6 to w6)
      if (t >= A('d6') + 3.2 && t < E('w6') && b !== 'd6' || (b === 'd6' && t > A('d6') + 5.2)) {
        const act = { t: 0, u: 1, n: 2, m: 3 }[b[0]], all = b === 'w2' || b === 'w3';
        const x0 = 66, wd = 205, y = 1268;
        TRUTH.forEach((s, i) => { const on = all || act === i, k = cl((t - A('d6') - 3.2 - i * 0.3) / 0.3); if (b === 'd6' || t < E('d6')) g.globalAlpha = k; g.fillStyle = on ? (i % 2 ? '#4f9e36' : '#e8743f') : 'rgba(255,248,236,.9)'; g.beginPath(); g.roundRect(x0 + i * (wd + 8), y - 34, wd, 68, 34); g.fill();
          g.fillStyle = on ? '#fff8ec' : '#7a4a32'; g.font = '800 28px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s + ' · ' + (/^w/.test(b) ? DUTY[i] : DOC[i]), x0 + i * (wd + 8) + wd / 2, y + 2); g.globalAlpha = 1; });
      }
      // gauge: ทุกข์ใจ (left side)
      const gv = showGauge(t);
      if (gv) {
        const lv = gauge(t), x = 46, y0 = 830, y1 = 1190, a = cl((t - A('r1')) / 0.4);
        g.globalAlpha = Math.min(a, 1); g.fillStyle = 'rgba(255,248,236,.92)'; g.beginPath(); g.roundRect(x - 10, y0 - 66, 104, y1 - y0 + 110, 30); g.fill();
        g.fillStyle = '#5a4034'; g.font = '800 26px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ทุกข์ใจ', x + 42, y0 - 36);
        g.fillStyle = 'rgba(122,74,50,.15)'; g.beginPath(); g.roundRect(x + 26, y0, 32, y1 - y0, 16); g.fill();
        const gr = g.createLinearGradient(0, y1, 0, y0); gr.addColorStop(0, '#9fdcc0'); gr.addColorStop(0.5, '#ffd166'); gr.addColorStop(1, '#e8463c');
        const hh = Math.max(24, (y1 - y0) * lv); g.fillStyle = gr; g.beginPath(); g.roundRect(x + 26, y1 - hh, 32, hh, 16); g.fill();
        // face at the level
        const fy = y1 - hh, mood = lv; g.fillStyle = mood > 0.6 ? '#ff8a65' : mood > 0.3 ? '#ffd166' : '#9fdcc0'; g.beginPath(); g.arc(x + 42, fy, 22, 0, 6.3); g.fill(); g.strokeStyle = '#5a4034'; g.lineWidth = 3.5; g.fillStyle = '#5a4034';
        g.beginPath(); g.arc(x + 35, fy - 4, 2.8, 0, 6.3); g.arc(x + 49, fy - 4, 2.8, 0, 6.3); g.fill(); g.beginPath(); if (mood > 0.5) g.arc(x + 42, fy + 13, 7, PI * 1.15, PI * 1.85); else g.arc(x + 42, fy + 2, 8, PI * 0.15, PI * 0.85); g.stroke();
        g.globalAlpha = 1;
      }
      // recap card (e2)
      if (b === 'e2' || (b === 'e3' && t < A('e3') + 0.4)) {
        const a = cl((t - A('e2')) / 0.4) * (1 - cl((t - A('e3')) / 0.4)), x0 = 60, y0 = 770, wd = W - 60 - 170, rh = 128;
        g.globalAlpha = a; g.fillStyle = 'rgba(255,248,236,.96)'; g.beginPath(); g.roundRect(x0, y0, wd, 110 + rh * 4 + 20, 36); g.fill();
        g.font = '600 28px Kanit,sans-serif'; g.fillStyle = '#7a4a32'; g.textAlign = 'center'; g.textBaseline = 'middle';
        const cx = [x0 + 150, x0 + 420, x0 + 680]; ['ความจริง', 'เทียบหมอ', 'หน้าที่'].forEach((s, i) => g.fillText(s, cx[i], y0 + 56));
        TRUTH.forEach((s, i) => { const k = cl((t - A('e2') - 0.5 - i * 0.6) / 0.35), y = y0 + 110 + rh * i + rh / 2; g.globalAlpha = a * k; g.fillStyle = i % 2 ? 'rgba(79,158,54,.12)' : 'rgba(232,116,63,.12)'; g.beginPath(); g.roundRect(x0 + 20, y - rh / 2 + 8, wd - 40, rh - 16, 26); g.fill();
          g.fillStyle = i % 2 ? '#4f9e36' : '#e8743f'; g.font = '800 54px Kanit,sans-serif'; g.fillText(s, cx[0], y + 2); g.fillStyle = '#5a4034'; g.font = '800 42px Kanit,sans-serif'; g.fillText(DOC[i], cx[1], y + 2); g.fillText(DUTY[i], cx[2], y + 2); });
        g.globalAlpha = 1;
      }
      g.restore();
    },
    caps: (() => {
      const cap = (id, lines, o) => Object.assign({ t0: A(id) + 0.2, t1: E(id) - 0.12, y: 300, lines }, o || {});
      const L = [
        { t0: 0, t1: A('h1') - 0.05, y: 330, instant: true, lines: [[150, ['อริยสัจ 4', O]], [110, ['ใบไม้กำมือเดียว', GR]], [110, ['ที่ดับทุกข์ได้', O]]] },
        cap('h1', [[76, ['ป่าประดู่ลาย เมืองโกสัมพี', O]], [54, ['พระพุทธเจ้าหยิบใบไม้ขึ้นมากำมือหนึ่ง', BR, 600]]]),
        cap('h2', [[78, ['ใบไม้ในมือ กับใบไม้ทั้งป่า', O]], [64, ['อันไหนมากกว่ากัน?', BR, 600]]]),
        cap('h3', [[72, ['สิ่งที่ท่านรู้ มากเท่าใบไม้ทั้งป่า', O]], [58, ['แต่ที่สอน มีแค่กำมือเดียว', BR, 600]]]),
        cap('h4', [[96, ['ในกำมือนั้น มีอะไร?', O]], [54, ['คำตอบ เริ่มที่ห้องของเด็กคนหนึ่ง', BR, 600]]]),
        cap('r1', [[92, ['ภูมิ 10 ขวบ', O]], [58, ['เก็บค่าขนมมา 6 เดือน', BR, 600]]]),
        cap('r2', [[82, ['ได้เครื่องเกมเครื่องแรก!', O]], [54, ['ใจฟู · เกจทุกข์ใจ เกือบศูนย์', BR, 600]]]),
        cap('r3', [[86, ['3 วันต่อมา... ติ๊ง!', O]], [58, ['รุ่นใหม่ออกแล้ว จอใหญ่กว่า', BR, 600]]]),
        cap('r4', [[80, ['แพรวถือรุ่นใหม่มาอวด', O]], [58, ['เครื่องของภูมิ ดูเก่าไปทันที', BR, 600]]]),
        cap('r5', [[110, ['มือลื่น... เป๊าะ!', O]], [60, ['จอเป็นรอย', BR, 600]]]),
        cap('r6', [[72, ['ของชิ้นเดิม เมื่อวานทำให้ดีใจ', O]], [60, ['วันนี้ทำให้ทุกข์ เพราะอะไร?', BR, 600]]]),
        cap('r7', [[80, ['ปู่เดินเข้ามาในห้อง', O]], [58, ['ยิ้มแล้วบอกว่า...', BR, 600]]]),
        cap('d1', [[70, ['คืนนั้น พ่อปวดฟันจนนอนไม่หลับ', O]], [54, ['เช้ามา ภูมิกับปู่พาพ่อไปหาหมอ', BR, 600]]]),
        cap('d2', [[86, ['หมอถาม 4 ข้อ', O]], [62, ['1. เป็นอะไร? → ปวดฟัน', BR, 600]]]),
        cap('d3', [[86, ['2. เพราะอะไร?', O]], [54, ['ฟันผุ เพราะกินหวานแล้วไม่แปรง', BR, 600]]]),
        cap('d4', [[86, ['3. หายได้ไหม?', O]], [58, ['หายได้ ถ้าแก้ที่ต้นเหตุ', BR, 600]]]),
        cap('d5', [[86, ['4. รักษายังไง?', O]], [58, ['อุดฟัน แล้วแปรงฟันทุกวัน', BR, 600]]]),
        cap('d6', [[66, ['คัมภีร์วิสุทธิมรรค เทียบไว้แบบนี้', O]], [56, ['ทุกข์ = โรค · สมุทัย = สาเหตุ', BR, 600]], [56, ['นิโรธ = หายโรค · มรรค = ยา', BR, 600]]]),
        cap('d7', [[80, ['แต่ 4 ข้อนี้ มาจากไหน?', O]], [58, ['ย้อนไปราว 2,500 ปีก่อน...', BR, 600]]]),
        cap('s1', [[76, ['ป่าอิสิปตนะ เมืองพาราณสี', O]], [54, ['หลังตรัสรู้ ท่านมาหานักบวช 5 คน', BR, 600]]]),
        cap('s2', [[62, ['5 คนนี้เคยอยู่กับท่าน ตอนทรมานตัวแทบตาย', O]], [50, ['พอท่านเลิก เขาก็จากไป คิดว่าท่านเลิกเพียร', BR, 600]]]),
        cap('s3', [[70, ['คำสอนแรก: ทางสุดโต่ง 2 ทาง', O]], [52, ['หลงสุข กับ ทรมานตัว ไม่ใช่ทางพ้นทุกข์', BR, 600]]]),
        cap('s4', [[66, ['ทางสายกลาง พาไปรู้ความจริง 4 ข้อ', O]], [56, ['อริยสัจ 4 = ความจริงอันประเสริฐ', BR, 600]]]),
        cap('t1', [[110, ['ข้อ 1 ทุกข์', O]], [58, ['เหมือน "โรค" ที่ทุกคนเป็น', BR, 600]]]),
        cap('t2', [[96, ['เกิด แก่ เจ็บ ตาย', O]], [58, ['ท่านว่าเป็นทุกข์ ไม่เว้นใคร', BR, 600]]]),
        cap('t3', [[66, ['พลัดพรากของรัก · เจอสิ่งไม่รัก', O]], [58, ['อยากได้แล้วไม่ได้ ก็ทุกข์', BR, 600]]]),
        cap('t4', [[76, ['ภูมิทุกข์ เพราะจอเป็นรอย?', O]], [58, ['ปู่ส่ายหัว...', BR, 600]]]),
        cap('u1', [[104, ['ข้อ 2 สมุทัย', O]], [56, ['เหตุของทุกข์ คือ "ตัณหา" ความอยาก', BR, 600]]]),
        cap('u2', [[110, ['อยากได้', O]], [58, ['อยากได้รุ่นใหม่ จอใหญ่กว่า', BR, 600]]]),
        cap('u3', [[110, ['อยากเป็น', O]], [58, ['อยากเป็นคนเท่ในกลุ่มเพื่อน', BR, 600]]]),
        cap('u4', [[100, ['อยากไม่ให้มี', O]], [56, ['อยากให้รอยหาย ไม่อยากให้ใครเห็น', BR, 600]]]),
        cap('u5', [[76, ['3 เส้นนี้ ดึงใจคนละทาง', O]], [54, ['รอยเล็กนิดเดียว แต่ใจถูกดึงแรงมาก', BR, 600]]]),
        cap('n1', [[104, ['ข้อ 3 นิโรธ', O]], [56, ['ทุกข์ดับได้ ถ้าเหตุของมันดับ', BR, 600]]]),
        cap('n2', [[70, ['ภูมิลองวางความอยาก ทีละเส้น', O]], [58, ['เชือกขาด... เกจทุกข์ใจลดลง', BR, 600]]]),
        cap('n3', [[70, ['รอยยังอยู่ เครื่องก็เครื่องเดิม', O]], [60, ['ของไม่เปลี่ยน แต่ใจเบาลง', BR, 600]]]),
        cap('n4', [[80, ['ความอยากดับ ทุกข์ก็ดับ', O]], [54, ['ดับสนิทถาวร ท่านเรียกว่า นิพพาน', BR, 600]], [40, ['(ของภูมิ เป็นแค่ตัวอย่างเล็กๆ)', BR, 600]]]),
        cap('m1', [[104, ['ข้อ 4 มรรค', O]], [60, ['ยารักษา คือทาง 8 ข้อ', BR, 600]]]),
        cap('m2', [[70, ['กลุ่มปัญญา: เห็นถูก คิดถูก', O]], [48, ['เห็นว่าทุกข์มาจากความอยาก · ไม่คิดอิจฉาเพื่อน', BR, 600]]]),
        cap('m3', [[60, ['กลุ่มศีล: พูดถูก ทำถูก เลี้ยงชีพถูก', O]], [48, ['บอกพ่อตรงๆ เรื่องจอ · เก็บเงินเองแบบสุจริต', BR, 600]]]),
        cap('m4', [[56, ['กลุ่มสมาธิ: เพียรถูก รู้ตัวถูก ตั้งมั่นถูก', O]], [50, ['รู้ทันตอนใจเริ่มอยาก แล้วหายใจช้าๆ', BR, 600]]]),
        cap('w1', [[76, ['กลับไปที่ป่าอิสิปตนะ', O]], [52, ['ท่านบอกว่า 4 ข้อ มีหน้าที่ไม่เหมือนกัน', BR, 600]]]),
        cap('w2', [[72, ['ทุกข์ ให้รู้ · สมุทัย ให้ละ', O]], [54, ['นิโรธ ให้ทำให้แจ้ง · มรรค ให้ลงมือทำ', BR, 600]]]),
        cap('w3', [[70, ['เราพยายามหนีทุกข์มาทั้งชีวิต', O]], [52, ['แต่ที่ต้องละ คือความอยาก ไม่ใช่ตัวทุกข์', BR, 600]]]),
        cap('w4', [[82, ['รู้ 3 รอบ ครบ 12 อาการ', O]], [52, ['ไม่ครบ ท่านจะไม่ประกาศว่าตรัสรู้', BR, 600]], [40, ['รู้ว่าคืออะไร · ต้องทำอะไร · ทำเสร็จแล้ว', BR, 600]]]),
        cap('w5', [[70, ['ฟังจบ โกณฑัญญะเห็นธรรมคนแรก', O]], [58, ['"สิ่งใดมีเกิด สิ่งนั้นมีดับ"', BR, 600]]]),
        cap('w6', [[78, ['วันนั้นคือ วันอาสาฬหบูชา', O]], [48, ['พระพุทธ พระธรรม พระสงฆ์ ครบ 3 เป็นครั้งแรก', BR, 600]]]),
        cap('e1', [[72, ['ใบไม้กำมือเดียว ก็คือ 4 ข้อนี้', O]], [50, ['ท่านเลือกสอน เพราะใช้ดับทุกข์ได้จริง', BR, 600]]]),
        cap('e2', [[90, ['สรุป อริยสัจ 4', O]]], { y: 330 }),
        cap('e3', [[64, ['ทุกข์ล่าสุดของคุณ มาจากอยากแบบไหน?', O]], [52, ['1 อยากได้ · 2 อยากเป็น · 3 อยากไม่ให้มี', BR, 600]], [56, ['คอมเมนต์เลขเลย!', GR]], [30, ['ที่มา: พระไตรปิฎก สํ.ม. 56.11, 56.31 · ม.มู. 44 · วิ.มหาวรรค · วิสุทธิมรรค', BR, 600]]]),
      ];
      return L.map((c) => Object.assign({}, c, { t0: Rt(c.t0), t1: Rt(c.t1) }));
    })(),
    trans: IRIS.map((x) => ({ t: Rt(x) - 0.5, dur: 1.0, type: 'iris', color: '#9fc6ef' })),
    audio: [
      [0.15, 'chime'], [A('h1') + 0.3, 'glide', { dur: 1.2 }], [A('h2') + 0.5, 'pop'], [A('h2') + 1.4, 'pop'], [A('h3') + 0.6, 'glide', { dur: 2 }], [A('h4') + 0.4, 'twinkle'], [A('h4') + 0.8, 'shimmer'],
      [IRIS[0] - 0.5, 'glide', { dur: 1 }], [A('r1') + 0.4, 'coin'], [A('r1') + 0.95, 'coin'], [A('r1') + 1.5, 'coin'], [A('r1') + 2.05, 'coin'], [A('r1') + 3.0, 'coin'],
      [A('r2') + 0.3, 'pop'], [A('r2') + 0.6, 'twinkle'], [A('r2') + 1.8, 'chime'], [A('r2') + 2.3, 'giggle'],
      [A('r3') + 0.3, 'ting'], [A('r3') + 0.5, 'pop'], [A('r4') + 0.3, 'soft'], [A('r4') + 2.2, 'shimmer'], [A('r4') + 2.4, 'pop'],
      [A('r5') + 0.6, 'glide', { dur: 0.5 }], [A('r5') + 1.12, 'crack'], [A('r5') + 1.15, 'tok'], [A('r6') + 0.4, 'soft'],
      [A('r7') + 0.3, 'soft'], [A('r7') + 2.2, 'pop'], [A('d1') + 0.3, 'soft'], [A('d1') + 1.6, 'pop'], [A('d1') + 3.6, 'glide', { dur: 1.6 }],
      [A('d2') + 0.3, 'bell'], [A('d2') + 0.8, 'pop'], [A('d3') + 0.3, 'bell'], [A('d3') + 0.6, 'pop'], [A('d4') + 0.3, 'bell'], [A('d4') + 1.2, 'shimmer'], [A('d4') + 2.4, 'pop'], [A('d5') + 0.3, 'bell'], [A('d5') + 0.6, 'splash'],
      [A('d6') + 0.3, 'chime'], [A('d6') + 0.6, 'pop'], [A('d6') + 1.2, 'pop'], [A('d6') + 1.8, 'pop'], [A('d6') + 2.4, 'pop'], [A('d7') + 0.4, 'glide', { dur: 1.4 }],
      [IRIS[1] - 0.5, 'glide', { dur: 1 }], [A('s1') + 0.2, 'gong'], [A('s2') + 3.2, 'soft'], [A('s3') + 0.4, 'pop'], [A('s3') + 1.0, 'pop'], [A('s3') + 1.8, 'tok'], [A('s3') + 2.6, 'pop'], [A('s4') + 0.6, 'shimmer'], [A('s4') + 0.8, 'chime'],
      [IRIS[2] - 0.5, 'glide', { dur: 1 }], [A('t1') + 0.2, 'bell'], [A('t2') + 0.4, 'pop'], [A('t2') + 1.0, 'pop'], [A('t2') + 1.6, 'pop'], [A('t2') + 2.2, 'pop'], [A('t3') + 0.4, 'pop'], [A('t3') + 1.3, 'pop'], [A('t3') + 2.2, 'pop'], [A('t4') + 0.6, 'pop'],
      [A('u1') + 0.2, 'bell'], [A('u1') + 0.6, 'pop'], [A('u2') + 0.6, 'glide', { dur: 0.6 }], [A('u3') + 0.4, 'twinkle'], [A('u3') + 0.8, 'glide', { dur: 0.6 }], [A('u4') + 0.6, 'glide', { dur: 0.6 }], [A('u5') + 0.4, 'soft'],
      [A('n1') + 0.2, 'bell'], [A('n1') + 1.0, 'pop'], [A('n2') + 0.6, 'snap'], [A('n2') + 1.6, 'snap'], [A('n2') + 2.6, 'snap'], [A('n2') + 3.6, 'twinkle'], [A('n3') + 1.4, 'chime'], [A('n3') + 2.0, 'giggle'], [A('n4') + 0.4, 'shimmer'],
      [A('m1') + 0.2, 'bell'], ...STONE.map((_, i) => [A('m1') + 1.2 + i * 0.32, 'tok']), ...STEP().map(([a]) => [a + 0.6, 'pop']), [A('m4') + 4.0, 'twinkle'],
      [IRIS[3] - 0.5, 'glide', { dur: 1 }], [A('w1') + 0.3, 'gong'], ...[0, 1, 2, 3].map((i) => [A('w2') + 0.5 + i * 0.8, 'pop']), [A('w3') + 0.4, 'soft'],
      ...Array.from({ length: 12 }, (_, i) => [A('w4') + 0.6 + i * 0.38, 'tok']), [A('w4') + 5.3, 'chime'], [A('w5') + 0.6, 'shimmer'], [A('w5') + 1.4, 'bell'], [A('w6') + 0.6, 'chime'], [A('w6') + 1.1, 'chime'], [A('w6') + 1.6, 'chime'],
      [IRIS[4] - 0.5, 'glide', { dur: 1 }], [A('e1') + 0.8, 'pop'], [A('e1') + 1.4, 'pop'], [A('e1') + 2.0, 'pop'], [A('e1') + 2.6, 'pop'], [A('e2') + 0.3, 'bell'], ...[0, 1, 2, 3].map((i) => [A('e2') + 0.5 + i * 0.6, 'tok']), [A('e3') + 0.3, 'chime'],
    ].map((a) => [Rt(a[0])].concat(a.slice(1))),
    bed: [VE.voiceBed(VOICE), CK.musicBed(Rt(0.2), Rt(IRIS[0]), CK.MUSIC.WARM), CK.musicBed(Rt(IRIS[0] + 0.2), Rt(A('r5') + 0.8), CK.MUSIC.CUTE), CK.musicBed(Rt(A('r5') + 1.0), Rt(E('r7')), CK.MUSIC.OOPS),
      CK.musicBed(Rt(A('d1')), Rt(IRIS[1]), CK.MUSIC.CUTE), CK.musicBed(Rt(IRIS[1] + 0.2), Rt(IRIS[2]), CK.MUSIC.WARM), CK.musicBed(Rt(IRIS[2] + 0.2), Rt(A('u5')), CK.MUSIC.CUTE), CK.musicBed(Rt(A('u5')), Rt(A('n2') + 2.6), CK.MUSIC.OOPS),
      CK.musicBed(Rt(A('n2') + 2.6), Rt(IRIS[3]), CK.MUSIC.CUTE), CK.musicBed(Rt(IRIS[3] + 0.2), Rt(E('e3')), CK.MUSIC.WARM)],
  });
})();
