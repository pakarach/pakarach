/* RuNgee calm clay — "ปฏิจจสมุปบาท: 12 ขั้นในใจ" (series พุทธวิธี), ~3 min, narration Daro.
   Build: node build.js paticca-12.js paticca-12.html --kit fact,clay,cute,dhamma --data vo=vo-paticca-12.json
   Sources (Tipitaka): DN 15 มหานิทานสูตร + SN 12.60 (Ananda says it looks easy; tangled thread); SN 12.2 วิภังคสูตร (the 12 factors); SN 12.67 นฬกลาปิยสูตร (Sariputta, Mahakotthita, two sheaves of reeds);
   SN 12.43 ทุกขสูตร (when craving ceases, clinging ceases). The 12 steps are told as one moment in the mind (ท่านพุทธทาส's reading); วิสุทธิมรรค explains them over three lives: said on screen in the theatre scene.
   Ours (tagged): the domino picture, Poom's story, the house with six windows, the theatre.
   Sets: room, kuru, house, stage, deer, wat, school. Camera: KD.takes, every time is beat-relative so the clip follows the voice. */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, CO = KD.pal.gold, CB = KD.pal.cream, BR = '#5a3c22', GR = '#5f7d3c', RD = '#b5442e', BL = '#3f5f86', PU = '#6b5a80';
  const cl = U.clamp, ez = U.easeIO, eb = U.easeBack, lerp = U.lerp, ph = (t, a, b) => cl((t - a) / (b - a)), win = (t, a, b) => t >= a && t < b;
  const SPAN = [['cover', 2.6], ['h1', 5.0], ['h2', 4.8], ['h3', 6.4], ['h4', 4.2],
    ['k1', 6.2], ['k2', 4.8], ['k3', 5.6], ['k4', 6.6], ['k5', 6.6],
    ['w1', 4.4], ['w2', 4.6], ['w3', 4.2], ['w4', 4.6], ['w5', 7.0],
    ['b6', 5.2], ['b7', 4.0], ['b8', 4.8], ['b9', 5.4],
    ['s10', 5.8], ['s11', 5.0], ['s12', 6.2],
    ['n1', 5.4], ['n2', 4.0], ['n3', 6.0], ['n4', 5.2],
    ['j1', 5.2], ['j2', 5.4], ['j3', 5.8],
    ['z1', 5.8], ['z2', 5.6], ['z3', 7.0],
    ['m1', 6.8], ['m2', 5.4], ['r1', 6.2], ['q1', 6.2], ['end', 1.5]];
  const VO = window.DATA && DATA.vo, B = VE.beats(SPAN.map((x) => x.slice()), VO), A = (id) => B.at(id), E = (id) => B.end(id), IDS = SPAN.map((x) => x[0]), VOICE = VE.voice(VO, B);
  window.__beats = IDS.map((id) => [id, A(id), E(id)]);
  const beatOf = (t) => { for (const id of IDS) if (t < E(id)) return id; return 'end'; }, F = (id, f) => A(id) + f * B.dur(id);
  const Z4 = F('z3', 0.52); /* cut to the bed */
  const VB = { DUR: B.DUR, at: (id) => (id === 'z4' ? Z4 : A(id)), dur: (id) => (id === 'z4' ? E('z3') - Z4 : B.dur(id)) };

  /* domino rows: near left -> far right as the camera sees it, so the numbers face us and stay readable after the fall */
  const NAMES = ['อวิชชา', 'สังขาร', 'วิญญาณ', 'นามรูป', 'สฬายตนะ', 'ผัสสะ', 'เวทนา', 'ตัณหา', 'อุปาทาน', 'ภพ', 'ชาติ', 'ชรามรณะ'], COL = ['#e6d3ae', '#ead9b8', '#e2cfae', '#ead9b8', '#e6d3ae', '#e3c7a2', '#e0b79a', '#d99a7c', '#d28a6e', '#c98a78', '#b98a86', '#a88a90'];
  const ITEMS = NAMES.map((name, i) => ({ n: String(i + 1), name, c: COL[i] })), DIR = [0.402, -0.916], RS = 0.6, RF = [-1.8, 3.75], HS = 0.8, HF = [-2.2, 5.0], PITCH = KC.DOMINO.step;
  const rAt = (i) => [RF[0] + DIR[0] * PITCH * RS * i, RF[1] + DIR[1] * PITCH * RS * i], hAt = (i) => [HF[0] + DIR[0] * PITCH * HS * i, HF[1] + DIR[1] * PITCH * HS * i];
  const POOM = [1.35, -3.5], P8 = rAt(7), KNEEL = [P8[0] - 1.02 * 0.9, P8[1] - 1.02 * 0.43], G8 = hAt(7);

  const TAKES = [
    ['cover', null, [['cover', 0, 0.42, 0.37, 23.2, [-0.6, 2.2, 0.0]], ['cover', 1, 0.41, 0.36, 22.4, [-0.55, 2.15, -0.1]]]],
    ['h1', 'iris', [['h1', 0, 0.44, 0.34, 25, [0.2, 2.3, -0.8]], ['h1', 1, 0.36, 0.26, 17.5, [0.8, 1.9, -1.0]], ['h2', 1, 0.3, 0.24, 14.5, [0.9, 1.9, -1.0]]]],
    ['h3', 'fade', [['h3', 0, 0.3, 0.26, 15, [1.1, 1.5, -2.6]], ['h3', 1, 0.36, 0.28, 16, [0.9, 1.5, -2.2]], ['h4', 0.6, 0.42, 0.37, 23, [-0.6, 1.5, -0.1]], ['h4', 1, 0.42, 0.37, 22.6, [-0.6, 1.5, -0.1]]]],
    ['k1', 'iris', [['k1', 0, 0.42, 0.34, 31, [0.1, 2.3, -0.4]], ['k1', 1, 0.34, 0.29, 26, [0.4, 1.9, -0.2]], ['k2', 0.7, 0.28, 0.27, 24, [0.1, 2.1, -0.4]], ['k3', 0.5, 0.32, 0.32, 26, [0.3, 1.5, 0.5]], ['k3', 1, 0.32, 0.32, 25.5, [0.3, 1.5, 0.6]], ['k4', 1, 0.36, 0.35, 28, [0.1, 1.5, 0.4]]]],
    ['k5', 'iris', [['k5', 0, 0.4, 0.38, 32, [-0.4, 2.0, 0.4]], ['k5', 1, 0.42, 0.33, 27, [-1.0, 1.7, 1.2]], ['w1', 0.6, 0.42, 0.3, 21, [-1.9, 1.3, 2.2]], ['w2', 0.6, 0.4, 0.3, 20.5, [-1.7, 1.4, 1.8]], ['w3', 0.6, 0.38, 0.3, 24, [-1.5, 2.0, 0.2]], ['w4', 0.6, 0.38, 0.31, 24.5, [-1.4, 2.0, 0.2]], ['w5', 0.35, 0.36, 0.28, 25, [-1.6, 2.5, -0.8]], ['w5', 1, 0.36, 0.28, 24, [-1.6, 2.5, -0.9]]]],
    ['b6', 'iris', [['b6', 0, 0.42, 0.36, 20.5, [-0.2, 1.5, -0.4]], ['b6', 1, 0.4, 0.32, 17, [0.3, 1.2, -1.4]], ['b8', 0.5, 0.36, 0.29, 15, [0.6, 1.2, -1.9]], ['b9', 1, 0.34, 0.28, 15, [0.75, 1.2, -2.1]]]],
    ['s10', 'iris', [['s10', 0, 0.16, 0.26, 32, [0, 3.7, -0.6]], ['s10', 1, 0.12, 0.22, 25.5, [0, 3.3, -1.2]], ['s11', 1, 0.06, 0.2, 23.5, [0, 3.3, -1.4]]]],
    ['s12', 'fade', [['s12', 0, 0.12, 0.24, 17.5, [-0.2, 2.1, -1.4]], ['s12', 1, 0.16, 0.27, 20.5, [-0.1, 2.2, -1.0]]]],
    ['n1', 'iris', [['n1', 0, 0.42, 0.34, 31, [0, 2.2, -0.4]], ['n1', 1, 0.34, 0.29, 27.5, [0.45, 1.9, -0.2]], ['n3', 0.4, 0.3, 0.27, 26, [0.45, 1.7, 0.0]], ['n4', 1, 0.34, 0.3, 27, [0.45, 1.9, 0.0]]]],
    ['j1', 'iris', [['j1', 0, 0.4, 0.34, 32, [-0.4, 2.7, -0.6]], ['j1', 1, 0.36, 0.3, 27.5, [-0.2, 2.2, 0.0]], ['j2', 0.6, 0.36, 0.3, 26.5, [0.0, 2.0, 0.4]], ['j3', 0.4, 0.36, 0.3, 26, [0.1, 1.8, 0.7]], ['j3', 1, 0.36, 0.3, 25.5, [0.1, 1.8, 0.7]]]],
    ['z1', 'fade', [['z1', 0, 0.42, 0.36, 21, [-0.6, 1.6, 0.4]], ['z1', 1, 0.4, 0.31, 16.5, [-0.8, 1.3, 0.7]], ['z2', 1, 0.36, 0.3, 15, [-0.8, 1.25, 0.7]], ['z3', 0.5, 0.4, 0.34, 17.5, [-0.7, 1.2, 0.5]]]],
    ['z4', 'fade', [['z4', 0, 0.56, 0.36, 18.5, [-2.7, 1.7, -2.4]], ['z4', 1, 0.54, 0.34, 16, [-2.8, 1.6, -2.6]]]],
    ['m1', 'iris', [['m1', 0, 0.36, 0.32, 31, [0.2, 2.3, 0.0]], ['m1', 1, 0.3, 0.26, 21, [0.2, 2.0, 1.0]], ['m2', 0.5, 0.24, 0.28, 22, [0.0, 2.1, 0.6]], ['m2', 1, 0.22, 0.28, 22.5, [0.0, 2.1, 0.6]]]],
    ['r1', 'iris', [['r1', 0, 0.44, 0.38, 31, [-0.5, 1.9, 0.4]], ['r1', 1, 0.42, 0.34, 25.5, [-0.7, 1.6, 0.9]], ['q1', 1, 0.4, 0.33, 24.5, [-0.7, 1.6, 0.9]], ['end', 1, 0.4, 0.33, 24.5, [-0.7, 1.6, 0.9]]]] ];
  const TKS = KD.takes(VB, TAKES, { dur: 0.9, color: '#cdb492' }), PLACE = ['room', 'room', 'room', 'kuru', 'house', 'room', 'stage', 'stage', 'deer', 'wat', 'room', 'room', 'school', 'house'];
  const takeOf = (t) => { let k = 0; TKS.list.forEach((q, i) => { if (t >= q.t0) k = i; }); return k; }, place = (t) => PLACE[takeOf(t)];

  /* when each domino goes: main count (HUD) */
  const FALL = ['w1', 'w2', 'w3', 'w4', 'w5', 'b6', 'b7', 'b8', 'b9', 's10', 's11', 's12'].map((id) => A(id) + 0.42);
  const done = (n) => Array.from({ length: 12 }, (_, i) => (i < n ? -99 : 1e9));
  const TAG = (id) => ({ k: ['พระไตรปิฎก · มหานิทานสูตร / นิทานสูตร'], n: ['พระไตรปิฎก · นฬกลาปิยสูตร'], j: ['พระไตรปิฎก · ทุกขสูตร (สํ.นิ.)'] }[id[0]] || { h1: ['เรื่องแต่ง · 23.07 น.'], h2: ['เรื่องแต่ง · 23.08 น.'], h3: ['เรื่องแต่ง · 02.00 น.'], h4: ['โดมิโน = ภาพเปรียบของเรา'], b6: ['เรื่องแต่ง · 23.08 น.'], b7: ['เรื่องแต่ง · 23.08 น.'], b8: ['เรื่องแต่ง · 23.08 น.'], b9: ['เรื่องแต่ง · 23.09 น.'], z1: ['เรื่องแต่ง · 23.08 น. อีกครั้ง'], z2: ['เรื่องแต่ง · 23.08 น. อีกครั้ง'], z3: ['เรื่องแต่ง · คืนเดิม'], m1: ['เรื่องแต่ง · เช้าวันรุ่งขึ้น'], m2: ['เรื่องแต่ง · เช้าวันรุ่งขึ้น'] }[id] || (/^s/.test(id) ? ['เล่าตามแนวท่านพุทธทาส: เกิดในใจชั่วขณะเดียว', 'วิสุทธิมรรคอธิบายแบบข้าม 3 ชาติ'] : /^k5|^w/.test(id) ? ['ความหมายย่อจาก วิภังคสูตร (สํ.นิ.)'] : /^r|^q/.test(id) ? ['ที่มา: ที.ม. มหานิทานสูตร · สํ.นิ. 2, 43, 60, 67'] : null));
  const TAGS = (id) => (id === 'k5' ? ['โดมิโน = ภาพเปรียบของเรา'] : TAG(id));

  KD.run({
    DUR: B.DUR, file: 'paticca-12', title: 'ปฏิจจสมุปบาท 12 ขั้นในใจ', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'พุทธวิธี', color: '#2ee6c5', icon: 'globe', bg: ['#4a3322', '#8a6a44'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
    post: KD.post(KC.focusOn((S) => S.foc, 0)),
    bgAt: (t) => { const p = place(t), k = takeOf(t); if (p === 'room') return ['#4c5468', '#9a8576']; if (p === 'stage') return ['#4a3a3c', '#8a6654']; if (p === 'house') return k === 4 ? ['#8d8a80', '#d8b98a'] : KD.SKY[0]; if (p === 'school') return KD.SKY[0]; return KD.SKY[1]; },
    setup({ scene, renderer }) {
      FK.softSfx(); KC.seed(23); const S = { L: KD.lights(scene, renderer) }, R = VE.registerSfx, AU = VE.audio;
      R('domino', (t) => { AU.tone(t, 390, 0.05, { type: 'triangle', vol: 0.05, rel: 0.05 }); AU.tone(t + 0.012, 820, 0.03, { type: 'triangle', vol: 0.024, rel: 0.04 }); AU.noise(t, 0.05, { type: 'bandpass', f: 1500, f2: 900, q: 1, vol: 0.022 }); });
      R('heart', (t) => { AU.tone(t, 150, 0.09, { f2: 112, type: 'sine', vol: 0.045, rel: 0.08 }); AU.tone(t + 0.2, 135, 0.09, { f2: 105, type: 'sine', vol: 0.032, rel: 0.08 }); });
      R('tickk', (t) => AU.tone(t, 1150, 0.018, { type: 'sine', vol: 0.02, rel: 0.03 })); R('paper', (t) => AU.noise(t, 0.16, { type: 'bandpass', f: 2600, f2: 1500, q: 1.2, vol: 0.022 }));
      const G = (S.G = {}), nm = (c, n) => { c.userData.nm = n; return c; }, add = (o, p, x, y, z, ry) => { o.position.set(x, y, z); o.rotation.y = ry || 0; p.add(o); return o; };
      const seat = (p, ch, x, y, z, ry, P0) => { KD.sit(p, ch, x, y, z, ry, P0); ch.userData.base = { seat: ch.userData.P.seat, arms: ch.userData.P.arms }; return ch; };
      const sets = (S.sets = { room: KC.room(T, { door: false, wall: '#8e9bab', floor: '#a9835f' }), kuru: KC.kuruSet(T), house: KC.sixHouseSet(T), stage: KC.theatreSet(T), deer: KC.deerParkSet(T), wat: KC.monasterySet(T), school: KC.schoolSet(T) }); Object.keys(sets).forEach((k) => (G[k] = sets[k].g));
      /* ---- room ---- */
      const rm = G.room; add(KC.bed(T, { quilt: ['#c9b9a6', '#a9b4b8', '#bfae98', '#b8c0b4', '#d3c4ac', '#a8a6a4'] }), rm, -3.5, 0, -2.45); add(KC.nightstand(T), rm, -1.3, 0, -4.4); S.clock = add(KC.bigClock(T, 0.62), rm, -1.3, 1.1, -4.6, 0.2); add(KC.pillow(T, '#e9dcc4'), rm, -3.5, 1.42, -3.98); S.mnt = add(KC.moon(T, 0.75), rm, -9.5, 7.4, -7.0); add(KC.plant(T, 0.95), rm, 4.3, 0, -4.5);
      S.quilt = KC.mesh(T, KC.rbox(T, 2.5, 1.0, 2.5, 0.42, 12), KC.mat(T, '#7f90a8'), -3.5, 1.74, -1.45, rm); S.quilt.userData.fx = true;
      S.phN = add(KC.phone(T, '#55607a'), rm, -1.0, 1.14, -4.05); S.phN.rotation.set(-PI / 2, 0, 0.3); S.phN.scale.setScalar(0.7);
      S.phF = add(KC.phone(T, '#55607a'), rm, RF[0] + 0.72, 0.42, RF[1] + 0.92, 0.42); S.phF.rotation.x = -0.28; S.phF.scale.setScalar(1.2); S.bookF = add(KC.box(T, 0.56, 0.42, 0.24, '#8a5a3c', 0.05), rm, RF[0] + 0.6, 0.21, RF[1] + 0.58, 0.42);
      [S.phF, S.phN].forEach((p) => p.userData.draw((x, W, H) => { x.fillStyle = '#dfe9ee'; x.fillRect(0, 0, W, H); x.fillStyle = '#8fb58f'; x.beginPath(); x.roundRect(60, 120, 180, 90, 28); x.fill(); x.fillStyle = '#fff'; x.font = '600 34px Kanit,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('ขอโทษนะ', 150, 166); x.fillStyle = '#55606a'; x.font = '600 34px Kanit,sans-serif'; x.fillText('อ่านแล้ว', 176, 244); }));
      S.rowR = KC.dominoRow(T, { items: ITEMS, from: RF, dir: DIR, s: RS }); rm.add(S.rowR);
      rm.children.forEach((m) => { if (m.isMesh && Math.abs(m.position.x + 5.2) < 0.01 && Math.abs(m.position.z - 5.4) < 0.01) { m.position.x = -5.1; m.castShadow = false; } }); sets.room.outs.trees.concat(sets.room.outs.houses, sets.room.outs.cars).forEach((o) => o.traverse((m) => m.isMesh && [].concat(m.material).forEach((q) => q.color && q.color.multiplyScalar(0.55))));
      /* ---- Kuru ---- */
      const ku = G.kuru; S.bud = seat(ku, nm(KD.buddha(T), 'พระพุทธเจ้า'), -1.5, 0.6, -2.1, 0.25, {}); S.ana = seat(ku, nm(KD.monk(T, { scale: 1.0, skin: '#dba878' }), 'พระอานนท์'), 2.5, 0, -0.5, -0.8, { seat: 'kneel', arms: 'anjali', cushion: false }); S.spool = add(KC.spool(T), ku, 1.0, 0, 2.3); S.tang = add(KC.tangle(T, 0.92), ku, 1.0, 0, 2.7);
      S.beads = Array.from({ length: 12 }, (_, i) => { const u = i / 11, m = KC.mesh(T, new T.SphereGeometry(0.17, 20, 14), new T.MeshStandardMaterial({ color: '#8a5a44', emissive: '#ffc862', emissiveIntensity: 0, roughness: 0.7 }), lerp(-2.5, 3.1, u), 0.2, 2.9 + 0.45 * Math.sin(u * PI * 1.5), ku); return m; }); S.str = KC.mesh(T, new T.TubeGeometry(new T.CatmullRomCurve3(S.beads.map((b) => b.position.clone())), 80, 0.045, 8), KC.mat(T, '#b5442e'), 0, 0, 0, ku);
      /* ---- house ---- */
      S.rowH = KC.dominoRow(T, { items: ITEMS, from: HF, dir: DIR, s: HS }); G.house.add(S.rowH); S.gapH = KC.mesh(T, new T.CircleGeometry(0.6, 40), new T.MeshBasicMaterial({ color: '#ffe08a', transparent: true, opacity: 0, depthWrite: false }), G8[0], 0.02, G8[1], G.house); S.gapH.rotation.x = -PI / 2; S.gapH.userData.fx = true;
      S.orb = KC.mesh(T, new T.SphereGeometry(0.32, 24, 18), new T.MeshStandardMaterial({ color: '#fff0c0', emissive: '#ffcf70', emissiveIntensity: 0.9 }), 0, 0, 0, G.house); S.orb.userData.fx = true;
      S.body = add(new T.Group(), G.house, 0, 0, 0); KC.box(T, 0.62, 0.8, 0.4, '#b98a68', 0.18, S.body, 0, 0.4, 0); KC.mesh(T, new T.SphereGeometry(0.3, 22, 16), KC.mat(T, '#b98a68'), 0, 1.1, 0, S.body); S.mind = add(KC.heart(T, '#c9604e'), G.house, 0, 0, 0); S.mind.scale.setScalar(0.9); [S.body, S.mind].forEach((o) => (o.userData.fx = true));
      /* ---- theatre ---- */
      const st = G.stage; S.rowS = KC.dominoRow(T, { items: ITEMS.slice(9), from: [2.0, 0.55], dir: DIR, s: 0.82, y: 0.7 }); st.add(S.rowS); S.stool = add(new T.Group(), st, -2.6, 0.7, -0.6); KC.box(T, 0.8, 0.9, 0.8, '#8a5a3c', 0.1, S.stool, 0, 0.45, 0); S.cdl = add(KC.candle(T), S.stool, 0, 0.9, 0); S.cdl.scale.setScalar(2.0); S.stk = 0;
      /* ---- deer park: Sariputta, Mahakotthita, two sheaves of reeds ---- */
      const dp = G.deer; dp.traverse((x) => { if (x.isMesh && Math.abs(x.position.z + 2) < 0.01 && x.position.y === 0.3) x.visible = false; }); sets.deer.deer[0].visible = false; sets.deer.deer[1].position.set(5.3, 0, 3.9); nm(sets.deer.deer[1], 'กวาง');
      S.sari = seat(dp, nm(KD.monk(T, { scale: 1.08, skin: '#d8a577' }), 'พระสารีบุตร'), -2.55, 0, -0.9, 0.62, {}); S.kot = seat(dp, nm(KD.monk(T, { scale: 1.02, skin: '#e6b98d' }), 'พระมหาโกฏฐิกะ'), 3.35, 0, -1.2, -0.55, {});
      S.shA = add(new T.Group(), dp, -1.5, 0, 1.9); S.shA.add(KC.sheaf(T, 3.1)); S.shB = add(new T.Group(), dp, 1.5, 0, 1.9); S.shB.add(KC.sheaf(T, 3.1));
      /* ---- Jetavana ---- */
      const wt = G.wat; sets.wat.path.forEach((q) => (q.position.y = 0)); wt.children.forEach((o) => { if (Math.abs(o.position.x - 2.6) < 0.01 && Math.abs(o.position.z - 3.8) < 0.01) o.visible = false; if (Math.abs(o.position.x + 1.4) < 0.01 && Math.abs(o.position.z + 2.2) < 0.01) o.traverse((m) => m.isMesh && sets.wat.noCast.push(m)); }); KC.box(T, 3.0, 0.5, 2.4, '#d8bd8c', 0.14, wt, -1.4, 0.59, -1.9); S.bud2 = seat(wt, nm(KD.buddha(T, { scale: 1.26 }), 'พระพุทธเจ้า'), -1.4, 0.84, -1.95, 0.3, {});
      S.lt = seat(wt, KD.cast(T, 'luangta'), 3.0, 0, 0.1, -0.7, { arms: 'anjali' }); S.boyJ = seat(wt, KD.cast(T, 'phum'), -2.75, 0, 1.2, 0.75, { seat: 'kneel', arms: 'anjali', cushion: false });
      S.dj = [6, 7, 8].map((i) => { const d = KC.domino(T, Object.assign({ s: 0.95 }, ITEMS[i])); d.rotation.y = 0.36; wt.add(d); return d; }); S.gapJ = KC.box(T, 0.62, 0.12, 0.9, new T.MeshStandardMaterial({ color: '#ffdf8a', emissive: '#ffae2a', emissiveIntensity: 0.8 }), 0.05, wt, 0, 0.09, 0); S.gapJ.userData.fx = true;
      Object.entries(G).forEach(([k, g]) => { KD.calm(g, { k: /kuru|house|stage|school/.test(k) ? 0.3 : 1 }); scene.add(g); g.visible = false; }); S.sets.house.win.forEach((w) => w.set(0)); S.sets.house.door.set(0);
      /* ---- moving cast ---- */
      const C = (S.C = { phum: KD.cast(T, 'phum'), sad: KD.cast(T, 'phum', { top: '#4d5262', bottom: '#3c3f4c' }), pal: KD.cast(T, 'pal'), ghost: nm(KD.person(T, Object.assign({}, KD.CAST.pal, { glasses: false, skin: '#8d8a92', hair: '#6a6872', top: '#7c7a84', bottom: '#6a6872', expr: 'angry', brow: '#3f3d46' })), 'เงาในหัว') }); Object.values(C).forEach((c) => { c.visible = false; scene.add(c); });
      S.phone = KC.phone(T, '#55607a'); S.phone.scale.setScalar(0.78); S.phone.rotation.set(-0.5, PI, 0); S.phone.position.set(0, 0.56, 0.56); S.phone.userData.nm = 'มือถือ'; C.phum.userData.up.add(S.phone);
      S.palPh = KC.phone(T, '#7a5a4a'); S.palPh.scale.setScalar(0.8); S.palPh.userData.draw((x, W, H) => { x.fillStyle = '#2f2a2c'; x.fillRect(0, 0, W, H); x.strokeStyle = '#f3e6cf'; x.lineWidth = 12; x.strokeRect(58, 200, 130, 74); x.fillStyle = '#f3e6cf'; x.fillRect(192, 222, 14, 30); x.fillStyle = '#e0573a'; x.fillRect(68, 210, 20, 54); });
      S.tears = [-1, 1].map((s) => { const m = KC.mesh(T, new T.SphereGeometry(0.075, 14, 12), new T.MeshStandardMaterial({ color: '#bfe0f2', roughness: 0.15, transparent: true, opacity: 0.9 }), s * 0.34, 0, 0.9, null); m.scale.y = 1.4; m.userData.s = s; return m; });
      S.script = KC.book(T, '#a8583f', 0.62, 0.8, 0.08); S.script.userData.nm = 'บทละคร'; C.phum.userData.up.add(S.script); S.script.position.set(0, 0.54, 0.6); S.script.rotation.set(0.75, 0, 0);
      S.d8 = KC.domino(T, Object.assign({ s: RS }, ITEMS[7])); scene.add(S.d8); KC.shadows(S.d8);
      /* the face is lit by the phone at night */
      S.glow = new T.PointLight(0xbfd8ff, 0, 3.4, 1.6); scene.add(S.glow);
      const lab = (s, o) => { const l = KD.label(T, s, o); l.visible = false; scene.add(l); return l; }, L1 = (s, o) => lab(s, Object.assign({ px: 54, h: 0.56, tail: true, color: BR }, o || {})), L0 = (s, o) => lab(s, Object.assign({ px: 56, h: 0.6, color: BR }, o || {}));
      S.lb = { sorry: L1('ขอโทษนะ', { color: GR }), read: L0('อ่านแล้ว', { px: 70, h: 0.72, color: BL }), read2: L0('อ่านแล้ว', { px: 70, h: 0.66, color: BL }), q: L0('?', { px: 100, h: 1.1, color: RD }), easy: L1('ดูเข้าใจง่ายครับ'), on1: L0('สิ่งนี้มี', { color: BR }), on2: L0('สิ่งนี้จึงมี', { color: RD }),
        dark: L1('หืม... ใจเป็นอะไรนะ?'), wait: L1('เขาต้องตอบเราสิ'), know: L0('ตัวรับรู้', { color: '#a9761a' }), kai: L0('กาย', { color: BR }), jai: L0('ใจ', { color: RD }), pang: L1('จี๊ด!', { px: 74, h: 0.78, color: RD }), now: L1('ตอบสิ! เดี๋ยวนี้!', { color: RD }), hate: L1('เขาเกลียดเราแน่ ๆ', { color: PU }),
        role: L0('บท: คนถูกทิ้ง', { color: PU }), who: L1('ใครผลักตัวแรก?'), no: L1('ไม่ใช่ทั้งคู่'), self: L0('เราทำเอง?', { px: 50, h: 0.52 }), other: L0('คนอื่นทำ?', { px: 50, h: 0.52 }), c1: L0('เหตุ', { color: GR }), off8: L0('ดับ', { color: GR, px: 60, h: 0.56 }), off9: L0('ดับ', { color: GR, px: 60, h: 0.56 }), gap: L0('ฝึกตรงนี้', { tail: true, px: 64, h: 0.64, color: GR }), aha: L1('อ๋อ... เรากำลังอยากอยู่', { color: GR }), stop: L0('หยุด', { px: 72, h: 0.7, color: GR }), zz: L0('Zzz', { px: 60, h: 0.6, color: BL }),
        bat: L1('โทษที! แบตหมด'), oh: L1('อ้าว... เหรอ'), gone: L1('ไม่มีจริง', { color: PU }), r8: L0('หยุดได้ตรงนี้', { color: GR, px: 58, h: 0.6 }), yn: L0('พระอานนท์', { px: 44, h: 0.44 }), sr: L0('พระสารีบุตร', { px: 44, h: 0.44 }), kt: L0('พระมหาโกฏฐิกะ', { px: 44, h: 0.44 }) };
      S.six = ['ตา', 'หู', 'จมูก', 'ลิ้น', 'กาย', 'ใจ'].map((s) => L0(s, { px: 58, h: 0.54 }));
      S.puffs = [0, 1, 2, 3].map(() => { const p = KC.puff(T, '#efe2cc', 0.85); p.visible = false; p.userData.fx = true; scene.add(p); return p; });
      S.spark = KC.sparkles(T, scene, 26, [-4, 4, 1.2, 6.5, -3, 3.5]); S.foc = new T.Object3D(); scene.add(S.foc); S.v = new T.Vector3();
      KC.shadows(scene, [].concat(...Object.values(sets).map((s) => s.noCast || []))); S.quilt.castShadow = true; return S;
    },
    update(t, S, { camera }) {
      const b = beatOf(t), k = takeOf(t), pl = PLACE[k], C = S.C, LB = S.lb, v = S.v, since = (id) => t - A(id);
      Object.entries(S.G).forEach(([q, g]) => (g.visible = q === pl)); TKS.cam(camera, t);
      const L = S.L; L.fill.intensity = pl === 'room' ? 0.55 : pl === 'stage' || pl === 'wat' ? 0.6 : 0.36; const night = pl === 'room'; L.mood(/room|school/.test(pl) || k >= 13 ? 0 : 1); if (night) { L.key.intensity *= 0.8; L.hemi.intensity *= 0.82; L.key.color.set('#dcdff0'); } if (pl === 'stage') { const o = k === 7 ? ez(ph(t, F('s12', 0.4), F('s12', 0.6))) : 0; L.key.intensity *= 1 - 0.28 * o; L.hemi.intensity *= 1 - 0.2 * o; } if (k === 4) { L.key.intensity *= 0.86; L.hemi.intensity *= 0.86; }
      Object.values(C).forEach((c) => (c.visible = false)); Object.values(LB).concat(S.six, S.puffs).forEach((l) => (l.visible = false)); S.phone.visible = S.script.visible = S.d8.visible = false; S.glow.intensity = 0; S.tears.forEach((m) => m.parent && m.parent.remove(m)); if (S.palPh.parent) S.palPh.parent.remove(S.palPh);
      let foc = [0, 2, 0], spark = 0; const show = (l, x, y, z, a, e) => { if (!win(t, a, e)) return; const q = Math.max(0.01, eb(cl((t - a) / 0.35)) * (1 - cl((t - e + 0.2) / 0.2))), o = typeof l === 'string' ? LB[l] : l, s = o.userData.base; o.visible = q > 0.03; o.scale.set(s[0] * q, s[1] * q, 1); o.position.set(x, y, z); };
      const puff = (i, x, y, z, a, s) => { const u = (t - a) / 0.8; if (u < 0 || u > 1) return; const p = S.puffs[i]; p.visible = true; p.position.set(x, y + u * 0.5, z); p.scale.setScalar(s * (0.5 + 1.1 * U.easeOut(u))); p.userData.mat.opacity = 0.85 * (1 - u); };
      const put = (c, x, y, z, ry, ex, P) => { c.visible = true; c.rotation.set(0, ry, 0); c.position.set(x, y, z); KD.rest(c, Object.assign({ seat: 'stand', arms: 'hang', turn: 0, tilt: 0 }, P || {})); c.userData.setExpr(ex); c.userData.tick(t); return c; };
      const face = (c, ex, P) => { KD.rest(c, Object.assign({}, c.userData.base, { turn: 0, tilt: 0 }, P || {})); c.userData.setExpr(c.userData.o.halo ? 'calm' : ex); c.userData.tick(t); };
      const teach = (c, q) => KD.pose(c, { arms2: 'teach', mix: q }), bump = (a, e, r) => ez(ph(t, a, a + (r || 0.6))) * (1 - ez(ph(t, e - (r || 0.6), e)));
      const tears = (c) => S.tears.forEach((m) => { const u = ((t * 0.42 + (m.userData.s > 0 ? 0.5 : 0)) % 1); c.userData.headSpace.add(m); const y = lerp(-0.12, -0.62, u); m.position.set(m.userData.s * 0.36 * (1 - 0.12 * u), y, Math.sqrt(Math.max(0, 1.0 - y * y)) * 0.93); m.scale.set(1, 1.4, 1).multiplyScalar(Math.min(1, u * 6, (1 - u) * 6)); });
      const phoneOn = (c, k_) => { S.phone.visible = true; c.updateWorldMatrix(true, true); S.phone.getWorldPosition(v); S.glow.position.copy(v).add(new T.Vector3(0, 0.25, 0)); S.glow.intensity = 0.55 * (k_ == null ? 1 : k_); };

      /* ================= ROOM ================= */
      if (pl === 'room') {
        const row = S.rowR, hide = k === 1 || k === 11 || (k === 2 && t < A('h4')); row.visible = !hide; row.position.y = 0; row.scale.setScalar(1); row.userData.off[7] = false; S.phF.visible = S.bookF.visible = k === 0; S.quilt.visible = S.phN.visible = k === 11;
        const hr = k === 2 ? 2 : k === 10 ? lerp(26, 23.13, ez(ph(t, A('z1') - 0.3, F('z1', 0.2)))) : k === 11 ? 23.6 : 23.13; S.clock.userData.set && S.clock.userData.set(hr);
        if (k === 0) { row.userData.play(t, done(0)); const c = put(C.phum, POOM[0], 0, POOM[1], 0.12, 'sad', { seat: 'hug', arms: 'hug', bow: 0.16, nod: 0.1 }); foc = [0.6, 1.4, -1.2]; }
        if (k === 1) { const rd = t > F('h2', 0.3), c = put(C.phum, 0.9, 0, -1.1, 0.3, b === 'h1' ? 'worried' : t < F('h2', 0.62) ? 'neutral' : 'worried', { seat: 'lotus', arms: 'phone', nod: 0.2 }); phoneOn(c); show('sorry', 1.0, 2.75, -0.2, F('h1', 0.55), F('h2', 0.28)); show('read', 1.0, 2.75, -0.2, F('h2', 0.32), E('h2') - 0.1); foc = [0.9, 1.6, -0.9]; }
        if (k === 2) { const c = put(C.phum, POOM[0], 0, POOM[1], 0.12, 'sad', { seat: 'hug', arms: 'hug', bow: 0.16 + 0.012 * Math.sin(t * 3), nod: 0.12 }); tears(c); row.userData.play(t, done(0)); row.userData.list.forEach((d, i) => { const u = eb(ph(t, F('h4', 0.05) + i * 0.09, F('h4', 0.05) + i * 0.09 + 0.45)); d.scale.setScalar(Math.max(0.001, RS * u)); }); show('q', rAt(3)[0] + 0.2, 2.0, rAt(3)[1], F('h4', 0.5), E('h4') - 0.1); foc = b === 'h3' ? [1.7, 1.4, -3.2] : [0.6, 1.4, -1.4]; }
        else row.userData.list.forEach((d) => d.scale.setScalar(RS));
        if (k === 5) { const T0 = FALL.map((x, i) => (i < 5 ? -99 : i < 9 ? x : 1e9)); row.userData.play(t, T0, 0.62); const ex = b === 'b6' ? 'neutral' : b === 'b7' ? 'worried' : b === 'b8' ? 'angry' : 'sad', sh = b === 'b8' ? 0.02 * Math.sin(t * 24) * bump(F('b8', 0.4), F('b8', 0.95), 0.2) : 0; const c = put(C.phum, POOM[0] - 0.05 + sh, 0, POOM[1] + 0.15, 0.2, ex, { seat: 'lotus', arms: 'phone', nod: b === 'b9' ? 0.3 : 0.2, bow: b === 'b8' ? 0.1 * bump(A('b8'), E('b8'), 0.4) : 0 }); phoneOn(c); if (b === 'b9' && t > F('b9', 0.45)) tears(c);
          const X = POOM[0], Y = 2.55, Zz = POOM[1] + 0.9; show('read2', X, Y, Zz, F('b6', 0.42), E('b6') - 0.1); show('pang', X + 0.1, Y, Zz, F('b7', 0.4), E('b7') - 0.1); show('now', X, Y, Zz, F('b8', 0.42), E('b8') - 0.1); show('hate', X - 0.2, Y, Zz, F('b9', 0.45), E('b9') - 0.1); foc = [1.6, 1.4, -2.8]; }
        if (k === 10) { const tk = F('z2', 0.5), T0 = done(6); T0[6] = F('z1', 0.42); const got = t >= tk; row.userData.off[7] = got; row.userData.play(t, T0, 0.6); if (got) { /* the slab before the gap drops flat after number 8 is lifted out */ T0[6] = F('z1', 0.42); }
          const c = put(C.phum, KNEEL[0], 0, KNEEL[1], 0.66, b === 'z1' ? (t < F('z1', 0.45) ? 'neutral' : 'worried') : b === 'z2' ? (t < F('z2', 0.45) ? 'worried' : 'smile') : 'smile', { seat: 'kneel', arms: 'hang', nod: b === 'z2' ? 0.16 : 0.1 });
          KD.armP(c, -1, { p: [-0.2, 0.42, 0.42], d: [0.25, 0.9, 0.3], n: [0.9, 0, 0.3] }); S.phone.visible = true; const pp = S.phone; pp.position.set(-0.13, 0.62, 0.52); phoneOn(c, 0.8);
          const up = ez(ph(t, tk, tk + 0.9)), rch = ez(ph(t, tk - 0.8, tk - 0.1)), D = S.d8, w0 = [P8[0], 0, P8[1]], w1 = [KNEEL[0] + 0.78, 0.55, KNEEL[1] + 0.66]; if (got) { D.visible = true; D.position.set(lerp(w0[0], w1[0], up), lerp(0, w1[1], up) + 0.35 * Math.sin(PI * up), lerp(w0[2], w1[2], up)); D.rotation.y = lerp(row.userData.yaw, 0.45, up); D.userData.tip(0); D.userData.heldBy = c; D.userData.fly = true; }
          const h = got ? D.position.clone().add(v.set(-0.26, 0.62, -0.02)) : new T.Vector3(P8[0] - 0.24, 0.86, P8[1] - 0.12); KD.reach(c, 1, h, { d: [0.3, -0.25, 1], n: [0.6, -0.7, 0] }, rch);
          show('read2', KNEEL[0], 2.8, KNEEL[1] + 0.6, F('z1', 0.22), F('z1', 0.55)); show('pang', KNEEL[0], 2.8, KNEEL[1] + 0.6, F('z1', 0.58), E('z1') - 0.1); show('aha', KNEEL[0] - 0.1, 2.65, KNEEL[1] + 0.6, F('z2', 0.34), E('z2') - 0.05); show('stop', P8[0] + 0.75, 1.55, P8[1] + 0.3, A('z3') + 0.15, Z4 - 0.4); foc = [-0.7, 1.4, 0.4]; }
        else { S.phone.position.set(0, 0.56, 0.56); S.d8.userData.heldBy = null; }
        if (k === 11) { const c = C.phum; c.visible = true; KD.lieLeft(c, -3.6, 1.47, -1.25, PI / 2); c.userData.setExpr('calm'); c.userData.tick(t); S.quilt.scale.y = 1 + 0.02 * Math.sin(t * 1.6); S.d8.visible = true; S.d8.rotation.y = 0.35; S.d8.scale.setScalar(0.42); S.d8.position.set(-1.62, 1.1, -4.02); show('zz', -3.0, 3.0 + 0.08 * Math.sin(t * 1.5), -3.2, Z4 + 0.7, E('z3') - 0.1); foc = [-3.4, 1.7, -3.4]; } else S.d8.scale.setScalar(RS);
      }

      /* ================= KURU ================= */
      if (pl === 'kuru') {
        face(S.bud, 'calm'); teach(S.bud, bump(F('k2', 0.05), F('k4', 0.98), 0.9)); face(S.ana, b === 'k1' ? 'smile' : b === 'k2' ? 'neutral' : 'worried', { nod: b === 'k2' || b === 'k3' ? 0.14 : 0 });
        const g = ez(ph(t, F('k3', 0.22), F('k3', 0.5))), un = ez(ph(t, A('k4') + 0.1, F('k4', 0.24))), sp = 1 - g; S.spool.visible = sp > 0.02 && t < A('k4'); S.spool.scale.setScalar(Math.max(0.01, sp)); S.tang.visible = g > 0.02 && un < 0.98; S.tang.scale.setScalar(Math.max(0.01, eb(g) * (1 - un))); S.tang.rotation.y = 0.5 * g;
        S.str.visible = un > 0.02; S.str.scale.set(Math.max(0.01, un), 1, 1); S.str.position.x = 0.1 * (1 - un); S.beads.forEach((m, i) => { m.visible = un > 0.02; m.position.x = lerp(0.1, lerp(-2.5, 3.1, i / 11), un); const lit = ph(t, F('k4', 0.56) + i * 0.13, F('k4', 0.56) + i * 0.13 + 0.25); m.material.emissiveIntensity = 0.9 * lit; m.material.color.set('#8a5a44').lerp(new T.Color('#ffdc92'), lit); });
        show('yn', 2.6, 3.55, -0.3, A('k1') + 0.5, F('k1', 0.44)); show('easy', 2.4, 3.6, -0.2, F('k1', 0.5), E('k1') - 0.1); show('on1', -1.7, 1.15, 3.4, F('k4', 0.56), E('k4') - 0.4); show('on2', 2.0, 1.15, 3.2, F('k4', 0.76), E('k4') - 0.4); foc = /k3|k4/.test(b) ? [0.3, 0.9, 1.6] : [0.4, 2, -1]; }

      /* ================= HOUSE WITH SIX WINDOWS ================= */
      if (pl === 'house') {
        const row = S.rowH, H = S.sets.house, end = k === 13; row.userData.off[7] = end; S.orb.visible = S.body.visible = S.mind.visible = false;
        if (!end) {
          row.userData.play(t, FALL.map((x, i) => (i < 5 ? x : 1e9)), 0.75); S.gapH.material.opacity = 0;
          const ex = b === 'k5' ? 'neutral' : b === 'w1' ? 'worried' : b === 'w5' ? 'surprised' : 'neutral'; put(C.phum, -2.95, 0, 1.2, 0.5, ex, { turn: -0.18 + 0.3 * Math.sin(t * 1.1) * (b === 'w1' ? 1 : 0) });
          show('dark', -2.4, 3.4, 1.5, F('w1', 0.5), E('w1') - 0.1); show('wait', -2.4, 3.4, 1.5, F('w2', 0.42), E('w2') - 0.1);
          H.door.set(ez(ph(t, F('w3', 0.42), F('w3', 0.6)))); S.orb.visible = win(t, F('w3', 0.3), F('w4', 0.3)); { const u = ez(ph(t, F('w3', 0.3), F('w3', 0.62))); H.house.localToWorld(v.set(0, 1.0 + 0.1 * Math.sin(t * 2), 2.2)); S.orb.position.copy(v); S.orb.scale.setScalar(Math.max(0.01, u * (1 - ph(t, F('w4', 0.1), F('w4', 0.3))))); show('know', v.x + 0.1, 2.0, v.z + 0.3, F('w3', 0.5), E('w3') - 0.1); }
          if (win(t, F('w4', 0.2), F('w5', 0.2))) { const u = Math.max(0.01, eb(ph(t, F('w4', 0.24), F('w4', 0.4))) * (1 - ph(t, F('w5', 0.08), F('w5', 0.2)))), u2 = Math.max(0.01, eb(ph(t, F('w4', 0.42), F('w4', 0.58))) * (1 - ph(t, F('w5', 0.08), F('w5', 0.2)))); S.body.visible = S.mind.visible = true; H.house.localToWorld(v.set(-0.75, 0, 2.3)); S.body.position.copy(v); S.body.scale.setScalar(u); S.body.rotation.y = 0.3; show('kai', v.x, 1.95, v.z + 0.2, F('w4', 0.32), E('w4') - 0.1); H.house.localToWorld(v.set(0.85, 0.85, 2.3)); S.mind.position.copy(v); S.mind.scale.setScalar(0.9 * u2 * (1 + 0.05 * Math.sin(t * 6))); S.mind.rotation.y = 0.3; show('jai', v.x, 1.95, v.z + 0.2, F('w4', 0.5), E('w4') - 0.1); }
          H.win.forEach((w, i) => { const a = F('w5', 0.3) + i * 0.42 * B.dur('w5') / 6; w.set(ez(ph(t, a, a + 0.3))); const p = w.w(); show(S.six[i], p.x, p.y - 0.04, p.z + 0.22, a, E('w5') + 9); }); foc = /k5|w1|w2/.test(b) ? [hAt(3)[0], 0.8, hAt(3)[1]] : [-1.6, 2, -1.6];
        } else {
          H.win.forEach((w) => w.set(0.75)); H.door.set(0.75); row.userData.play(t, done(0).map((_, i) => (i < 7 ? A('r1') + 0.5 + i * 0.13 : 1e9)), 0.55); S.gapH.material.opacity = 0.75 * ez(ph(t, F('r1', 0.45), F('r1', 0.6))) * (0.8 + 0.2 * Math.sin(t * 3));
          const c = put(C.phum, -1.75, 0, 0.1, 0.5, 'smile', {}), D = S.d8; D.visible = true; D.scale.setScalar(0.5); c.updateWorldMatrix(true, true); D.position.copy(c.userData.up.localToWorld(v.set(0, 0.12, 0.62))); D.rotation.y = 0.5; D.userData.heldBy = c; for (const s of [-1, 1]) KD.armP(c, s, { p: [s * 0.27, 0.36, 0.56], d: [-s * 0.15, 0.1, 1], n: [-s, 0, 0] }); show('r8', G8[0] + 0.1, 2.0, G8[1] + 0.2, F('r1', 0.6), E('q1')); if (t > F('r1', 0.6)) spark = 0.5; foc = [0.2, 1.0, 0.6]; }
        if (!end) S.d8.userData.heldBy = null;
      }

      /* ================= THEATRE ================= */
      if (pl === 'stage') {
        const st = S.sets.stage, on = t >= F('s11', 0.42), T0 = [FALL[9], FALL[10], FALL[11]]; S.rowS.userData.play(t, T0, 0.7); const key = on ? 1 : 2; if (S.stk !== key && t > 0) { st.board('คนถูกทิ้ง', on); S.stk = key; } const out = k === 7 ? ez(ph(t, F('s12', 0.36), F('s12', 0.5))) : 0; st.bulbs(on ? 0.9 * (1 - 0.7 * out) : 0); st.sign.visible = k === 6; st.lamp(k === 7 ? 0.75 : ez(ph(t, F('s11', 0.4), F('s11', 0.6))), 0); S.cdl.userData.f.visible = out < 0.5; S.cdl.userData.f.scale.setScalar(Math.max(0.05, (1 + 0.12 * Math.sin(t * 13)) * (1 - out)));
        if (k === 6) { if (!on) { const c = put(C.phum, 0, 0.7, -1.5, 0.08, t < F('s10', 0.5) ? 'neutral' : 'worried', { arms: 'phone', nod: 0.25 }); S.script.visible = true; for (const s of [-1, 1]) KD.armP(c, s, { p: [s * 0.35, 0.38, 0.5], d: [-s * 0.1, 0.35, 0.95], n: [-s, 0, 0] }); } else put(C.sad, 0, 0.7, -1.5, 0.08, 'sad', { nod: 0.16 }); for (let i = 0; i < 4; i++) puff(i, [-0.4, 0.4, 0, 0.1][i], [1.4, 1.7, 2.6, 1.0][i], -1.0, F('s11', 0.36) + i * 0.05, 1.1); show('role', 0, 4.35, -0.8, F('s10', 0.45), F('s11', 0.3)); foc = [0, 2.4, -1.4]; }
        else { const c = put(C.sad, 0, 0.7, -1.7, 0.1, 'sad', { seat: 'hug', arms: 'hug', bow: 0.16, nod: 0.16 }); tears(c); foc = [0, 1.9, -1.4]; }
      }

      /* ================= DEER PARK: reeds ================= */
      if (pl === 'deer') {
        const pull = ez(ph(t, F('n3', 0.45), F('n3', 0.72))), fall = Math.pow(ph(t, F('n3', 0.62), F('n3', 0.86)), 2), LA = 0.47; face(S.kot, b === 'n1' ? 'talk' : b === 'n4' ? 'smile' : 'neutral'); face(S.sari, b === 'n2' ? 'neutral' : b === 'n4' ? 'smile' : 'neutral', { turn: b === 'n2' ? 0.22 * Math.sin((t - A('n2')) * 3.6) * bump(F('n2', 0.25), F('n2', 0.95), 0.3) : 0 }); teach(S.sari, bump(A('n3'), E('n4'), 0.7));
        S.shA.rotation.z = -lerp(LA, PI / 2 - 0.105, fall); S.shB.rotation.z = lerp(LA, -0.2, pull); S.shA.position.y = 0.3 * fall; S.shA.position.set(-1.5, 0.33 * fall, 1.9); S.shB.position.set(1.5 + 0.5 * pull, 0, 1.9);
        show('sr', -2.6, 3.0, 0.2, A('n2') + 0.2, F('n2', 0.4)); show('kt', 3.2, 2.95, 0.2, A('n1') + 0.4, F('n1', 0.34)); show('who', 2.8, 2.95, 0.2, F('n1', 0.38), E('n1') - 0.1); show('no', -2.4, 3.1, 0.2, F('n2', 0.42), E('n2') - 0.1); show('self', -1.3, 4.25, 0.6, F('n1', 0.42), F('n2', 0.7)); show('other', 1.4, 4.25, 0.6, F('n1', 0.66), F('n2', 0.7)); show('c1', 0.2, 1.25, 2.6, F('n4', 0.45), E('n4') - 0.1); foc = /n1|n2/.test(b) ? [0, 1.8, -0.4] : [0, 1.4, 1.4]; }

      /* ================= JETAVANA ================= */
      if (pl === 'wat') {
        face(S.bud2, 'calm'); teach(S.bud2, bump(F('j2', 0.02), F('j3', 0.9), 0.9)); face(S.lt, 'smile'); face(S.boyJ, b === 'j3' ? 'smile' : 'neutral');
        const dx = 0.94, dz = -0.35, d8 = ez(ph(t, F('j2', 0.5), F('j2', 0.62))), d9 = ez(ph(t, F('j2', 0.74), F('j2', 0.86))), op = ez(ph(t, A('j3'), F('j3', 0.3))), X = [-1.0 - 0.35 * op, 0.45 + 0.35 * op, 1.75 + 0.35 * op]; S.dj.forEach((d, i) => { const u = eb(ph(t, F('j1', 0.15) + i * 0.14, F('j1', 0.15) + i * 0.14 + 0.45)); d.position.set(X[i] + 0.1, 0, 2.9 - X[i] * 0.36); d.scale.setScalar(Math.max(0.01, 0.95 * u)); const off = i === 1 ? d8 : i === 2 ? d9 : 0; if (!d.userData.c0) d.userData.c0 = d.userData.mat.color.clone(); d.userData.mat.color.copy(d.userData.c0).lerp(new T.Color('#9c988e'), off); });
        const p = S.dj.map((d) => d.position); show('off8', p[1].x, 1.95, p[1].z, F('j2', 0.55), E('j2') - 0.05); show('off9', p[2].x, 1.95, p[2].z, F('j2', 0.78), E('j2') - 0.05);
        const m = [(p[0].x + p[1].x) / 2, (p[0].z + p[1].z) / 2]; S.gapJ.position.set(m[0], 0.09, m[1]); S.gapJ.rotation.y = 0.36; S.gapJ.visible = op > 0.05; S.gapJ.scale.setScalar(Math.max(0.01, op)); S.gapJ.material.emissiveIntensity = 0.7 + 0.3 * Math.sin(t * 3); show('gap', m[0], 1.5, m[1], F('j3', 0.32), E('j3') - 0.1); foc = b === 'j1' && t < F('j1', 0.4) ? [-1, 2.4, -1] : [0.4, 1.4, 1.8]; }

      /* ================= SCHOOL ================= */
      if (pl === 'school') {
        put(C.phum, -1.2, 0.03, 2.2, 0.55, t < F('m1', 0.62) ? 'worried' : b === 'm1' ? 'surprised' : 'smile', { turn: 0.15 }); const c = C.pal, a = A('m1') - 0.3, z = F('m1', 0.42), pt = S.path || (S.path = KD.path([6.2, 3.4], [1.35, 2.5], [], 0.5)), u = ph(t, a, z); c.visible = true; c.rotation.set(0, -0.35, 0); c.position.y = 0.03; KD.rest(c, { seat: 'stand', arms: 'hang' }); KD.walk(c, pt, u); if (u >= 1) c.rotation.y = -0.35; c.userData.setExpr(u < 1 ? 'worried' : b === 'm1' ? 'talk' : 'smile'); c.userData.tick(t);
        const hh = ez(ph(t, F('m1', 0.42), F('m1', 0.52))); KD.armP(c, -1, { p: [-0.42, 0.66, 0.42], d: [0.05, 1, 0.1], n: [0.2, 0, 1] }, hh); KD.hold(c, 'R', S.palPh, [0, 0.2, 0.06]); show('bat', 1.6, 3.45, 2.7, F('m1', 0.4), E('m1') - 0.1); show('oh', -1.3, 3.45, 2.4, F('m1', 0.74), E('m1') - 0.05);
        const gu = eb(ph(t, A('m2') + 0.1, A('m2') + 0.5)) * (1 - ez(ph(t, F('m2', 0.6), F('m2', 0.72)))); if (gu > 0.02) { const g = put(C.ghost, 0.45, 0.03, -1.4, 0.1, 'angry', {}); g.scale.setScalar(0.92 * Math.max(0.02, gu)); } for (let i = 0; i < 4; i++) puff(i, 0.45 + [-0.5, 0.5, 0, 0.2][i], [1.2, 1.6, 2.6, 0.8][i], -0.8, F('m2', 0.6) + i * 0.05, 1.2); show('gone', 0.45, 3.4, -0.6, F('m2', 0.7), E('m2') - 0.1); if (t > F('m2', 0.75)) spark = 0.6; foc = [0, 1.9, 2.0]; }
      S.foc.position.set(...foc); KC.sparkAt(S.spark, t, spark);
    },
    hud(g, t, { W }) {
      const id = beatOf(t); if (id === 'end' || id === 'cover') return; const y0 = 1500, tg = TAGS(id); g.save();
      if (tg) tg.forEach((s, i) => { g.font = '600 28px Kanit,sans-serif'; const w = g.measureText(s).width + 36, y = 1418 - (tg.length - 1 - i) * 54; g.fillStyle = 'rgba(244,232,208,.92)'; g.beginPath(); g.roundRect(66, y - 23, w, 46, 23); g.fill(); g.fillStyle = BR; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(s, 84, y + 2); });
      if (t < F('h4', 0.3)) { g.restore(); return; }
      /* 12 small slabs: fallen = gold and leaning */
      const re = t >= A('z1'), c8 = t >= F('z2', 0.5), n = FALL.filter((x) => t >= x + 0.2).length, dn = (i) => (re ? i < 6 || (i === 6 && t > F('z1', 0.45)) : i < n), cur = re ? (t > F('z1', 0.45) ? 7 : 6) : n; for (let i = 0; i < 12; i++) { const x = 92 + i * 57, f = dn(i); g.save(); g.translate(x, y0 + 26); if (f) g.rotate(0.62); g.globalAlpha = i === 7 && c8 ? 0 : 1; g.fillStyle = f ? '#e8b860' : 'rgba(255,240,214,.42)'; g.beginPath(); g.roundRect(-11, -52, 22, 52, 5); g.fill(); g.restore(); if (i === 7 && c8) { g.strokeStyle = '#fff3c4'; g.lineWidth = 4; g.setLineDash([7, 6]); g.strokeRect(x - 13, y0 - 26, 26, 50); g.setLineDash([]); } }
      g.font = '800 44px Kanit,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineWidth = 8; g.strokeStyle = 'rgba(52,34,22,.75)'; g.lineJoin = 'round'; const s = cur + '/12'; g.strokeText(s, 790, y0 + 2); g.fillStyle = '#ffe3a1'; g.fillText(s, 790, y0 + 2); g.restore();
    },
    caps: (() => { const out = [], c = (id, lines, o) => out.push(Object.assign({ t0: A(id) + 0.05, t1: E(id) - 0.05, y: 300, lines }, o || {})), M = (s, z) => [z || 82, [s, CO, 600]], N = (s, z) => [z || 60, [s, CB, 400]], two = (id, a, b_, o) => c(id, [M(a), N(b_)], o), step = (n, id, a, b_) => c(id, [[96, [n + '  ', CB, 400], [a, CO, 800]], N(b_, 62)]);
      out.push({ t0: 0, t1: E('cover') - 0.02, y: 320, instant: true, lines: [[150, ['ทุกข์ เกิดยังไง?', CO, 800]], [104, ['ปฏิจจสมุปบาท', CB, 800]], [70, ['12 ขั้นในใจ', CO, 600]]] });
      two('h1', 'ภูมิทะเลาะกับเพื่อน', 'เลยพิมพ์ไปว่า "ขอโทษนะ"'); two('h2', 'จอขึ้นว่า "อ่านแล้ว"', 'แต่ไม่มีคำตอบ'); two('h3', 'ตี 2 ภูมิยังร้องไห้อยู่', 'ทั้งที่ไม่มีใครว่าอะไรเลย สักคำ'); two('h4', 'แล้วทุกข์ก้อนนี้', 'มาจากไหน?');
      two('k1', 'พระอานนท์เคยทูลว่า', 'เรื่องนี้ดูลึก แต่ท่านว่าเข้าใจง่าย'); two('k2', 'พระพุทธเจ้าตรัสว่า', '"อย่าพูดอย่างนั้น อานนท์"'); two('k3', 'เพราะไม่เข้าใจเรื่องนี้', 'ใจคนถึงยุ่งเหมือนด้ายพันกัน'); c('k4', [[92, ['ปฏิจจสมุปบาท', CO, 800]], N('สิ่งนี้มี สิ่งนี้จึงมี', 66)]); two('k5', 'ลองนึกถึงโดมิโน 12 ตัว', 'ตัวแรกล้ม ตัวต่อไปก็ล้มตาม');
      step(1, 'w1', 'อวิชชา', 'ไม่รู้ทันทุกข์'); step(2, 'w2', 'สังขาร', 'ใจปรุงรอไว้แล้ว'); step(3, 'w3', 'วิญญาณ', 'ตัวรับรู้'); step(4, 'w4', 'นามรูป', 'กายกับใจ พร้อมรับ'); step(5, 'w5', 'สฬายตนะ', 'ตา หู จมูก ลิ้น กาย ใจ เปิดครบ 6 บาน');
      step(6, 'b6', 'ผัสสะ', 'ตาเห็นคำว่า "อ่านแล้ว"'); step(7, 'b7', 'เวทนา', 'เจ็บจี๊ดขึ้นมา'); step(8, 'b8', 'ตัณหา', 'อยากให้ตอบ เดี๋ยวนี้!'); step(9, 'b9', 'อุปาทาน', 'ยึดเลยว่า เขาเกลียดเราแน่ ๆ');
      step(10, 's10', 'ภพ', 'ใจเขียนบทให้ตัวเอง เป็นคนถูกทิ้ง'); step(11, 's11', 'ชาติ', '"คนถูกทิ้ง" เกิดขึ้นเต็มตัว'); step(12, 's12', 'ชรามรณะ', 'ความสุขคืนนั้นดับไป เหลือแต่ความเศร้า');
      two('n1', 'แล้วใครผลักตัวแรก?', 'เราทำเอง หรือคนอื่นทำ?'); two('n2', 'พระสารีบุตรตอบว่า', 'ไม่ใช่ทั้งคู่'); two('n3', 'เหมือนไม้อ้อ 2 มัดพิงกัน', 'ดึงมัดหนึ่งออก อีกมัดก็ล้ม'); two('n4', 'ไม่มีตัวร้าย มีแต่เหตุ', 'และเหตุนั้น หยุดได้');
      two('j1', 'ตาเห็น ใจรู้สึก', '2 อย่างนี้ ห้ามไม่ได้'); two('j2', 'แต่พระพุทธเจ้าตรัสว่า', 'เมื่อตัณหาดับ อุปาทานก็ดับ'); two('j3', 'ช่องว่างที่ฝึกได้', 'อยู่ระหว่างตัวที่ 7 กับตัวที่ 8');
      two('z1', 'ย้อนไปคืนเดิม "อ่านแล้ว"', 'ยังเจ็บจี๊ดเหมือนเดิม'); two('z2', 'แต่คราวนี้ภูมิรู้ทัน', 'อ๋อ กำลังอยากให้เขาตอบ'); two('z3', 'โดมิโนหยุดตรงนั้น', 'ภูมิวางมือถือ แล้วหลับไป');
      two('m1', 'เช้ามา เพื่อนวิ่งมาบอก', '"โทษที! แบตหมด กำลังพิมพ์ตอบพอดี"'); two('m2', 'คนที่เกลียดภูมิเมื่อคืน', 'ไม่เคยมีอยู่จริง');
      c('r1', [[88, ['ปฏิจจสมุปบาท 12 ขั้น', CO, 800]], N('รู้ทันตรงไหน ก็หยุดได้ตรงนั้น')]); c('q1', [N('วันนี้ โดมิโนของคุณ', 64), [88, ['ล้มถึงตัวที่เท่าไหร่?', CO, 800]], N('คอมเมนต์เลขไว้', 58)]); return out; })(),
    trans: TKS.trans,
    audio: (() => { const a = [[0.15, 'chime']], p = (id, f, s) => a.push([F(id, f), s]); TKS.list.forEach((q, i) => i && a.push([q.t0 - 0.45, 'glide', { dur: 0.9 }])); FALL.forEach((x, i) => a.push([x + (i < 9 ? 0.3 : 0.34), 'domino']));
      p('h1', 0.55, 'soft'); p('h2', 0.32, 'chime'); for (let i = 0; i < 8; i++) a.push([A('h2') + 1.6 + i * 0.5, 'tickk']); for (let i = 0; i < 12; i++) a.push([F('h4', 0.05) + i * 0.09, 'tickk']); p('k1', 0.1, 'bell'); p('k3', 0.25, 'paper'); p('k4', 0.1, 'shimmer'); for (let i = 0; i < 12; i += 2) a.push([F('k4', 0.56) + i * 0.13, 'tickk']); p('w3', 0.42, 'shimmer'); for (let i = 0; i < 6; i++) a.push([F('w5', 0.3) + i * 0.42 * B.dur('w5') / 6, 'soft']);
      p('b7', 0.4, 'heart'); p('b8', 0.4, 'heart'); p('b8', 0.65, 'heart'); p('b9', 0.45, 'heart'); p('s10', 0.45, 'paper'); p('s11', 0.4, 'bell'); p('s12', 0.42, 'soft'); p('n1', 0.1, 'bell'); p('n3', 0.84, 'paper'); p('j1', 0.1, 'bell'); p('j2', 0.52, 'soft'); p('j2', 0.76, 'soft'); p('j3', 0.32, 'chime'); for (let i = 0; i < 9; i++) a.push([A('z1') - 0.3 + i * 0.16, 'tickk']); p('z1', 0.48, 'domino'); p('z1', 0.58, 'heart'); p('z2', 0.5, 'chime'); p('z2', 0.62, 'domino'); p('m1', 0.4, 'soft'); p('m2', 0.6, 'soft'); p('m2', 0.72, 'shimmer'); for (let i = 0; i < 7; i++) a.push([A('r1') + 0.8 + i * 0.13, 'domino']); p('r1', 0.6, 'chime'); p('q1', 0.1, 'shimmer'); return a; })(),
    bed: (() => { const M = CK.MUSIC, seq = [[0.2, 'WARM'], [A('h3'), 'NIGHT'], [A('k1'), 'WARM'], [A('b6'), 'NIGHT'], [A('n1'), 'WARM'], [A('z1'), 'NIGHT'], [F('z2', 0.5), 'HOPE'], [A('r1'), 'WARM']]; return [VE.voiceBed(VOICE)].concat(seq.map(([t0, m], i) => CK.musicBed(t0 + (i ? 0.1 : 0), i + 1 < seq.length ? seq[i + 1][0] : E('q1'), M[m]))); })(),
  });
})();
