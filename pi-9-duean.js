/* pi-9-duean (know-b, 30 Dec 2026): no Thai was ever born in January 2483, because that year had only nine months; so people born Jan-Mar before 2483 are one year younger than plain subtraction says. Series "เรื่องแปลก แต่จริง", Reel formula (docs/knowledge-reel.md), narration Daro.
   Build: node build.js pi-9-duean.js pi-9-duean.html --kit fact,clay,cute,dhamma --data vo=vo-pi-9-duean.json
   Sources (checked 30 Dec 2026):
   The law itself: พระราชบัญญัติปีประดิทิน พุทธศักราช ๒๔๘๓ (th.wikisource), section 4: year 2483 ends on 31 December, 2484 starts on 1 January; section 5: the change does not touch a person's age. Published in the Royal Gazette 17 Sep 2483, vol. 57 p. 419 (library.parliament.go.th node/5079, Wikipedia Thai solar calendar).
   2483 had only 9 months, January-March 2483 disappeared: Parliament Museum (parliamentmuseum.go.th/ar63-Calendar.html); 1 Apr - 31 Dec = 275 days (Sanook 9916126, and counted: 30+31+30+31+31+30+31+30+31). "No January, February, March 2483": Matichon (prachachuen/news_79043).
   New Year on 1 April before that, reason "same as other countries": Parliament library, proclamation of 24 Dec 2483 (wikisource).
   Age: Council of State, memo 377/2526 (Sept 2526): people born Jan-Mar before 2483 must add one more year when their full age is counted; a state-enterprise employee born 3 Feb 2466 was going to be retired in fiscal year 2526, right year = 2527. His name and employer are left out on purpose. Same rule as "minus 542": Whyte, Journal of the Siam Society 96 (2008).
   Example (invented people): Aug 2480 = Aug 1937 -> 90 in 2570; Feb 2480 = Feb 1938 -> 89 in Feb 2570. "Born Aug 2480" was already "before" "born Feb 2480": April started the year.
   Pictures are illustrative (ภาพจำลอง); the sheet on the easel is a shortened quote of the title and section 4. */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, CO = KD.pal.gold, CB = KD.pal.cream, RD = '#b5442e', GR = '#55743a', BR = '#5a3c22';
  const cl = U.clamp, ez = U.easeIO, lerp = U.lerp, ph = (t, a, b) => cl((t - a) / (b - a)), pk = (t, a, b, f) => ez(ph(t, a, a + (f || 0.3))) * (1 - ez(ph(t, b - (f || 0.3), b)));
  const SPAN = [['cover', 2], ['h1', 2], ['h2', 2], ['m1', 2], ['m2', 2], ['c1', 2], ['c2', 2], ['n1', 3.9], ['t1', 2], ['t2', 2], ['t3', 2], ['k1', 2], ['k2', 2], ['q1', 2], ['end', 1.6]], IDS = SPAN.map((x) => x[0]), LEAD = 0.14;
  const VO = window.DATA && DATA.vo, B = VE.beats(SPAN.map((x) => x.slice()), VO, LEAD), A = (id, d) => B.at(id) + (d || 0), E = (id) => B.end(id), VOICE = VE.voice(VO, B); window.__beats = IDS.map((id) => [id, A(id), E(id)]);
  const beatOf = (t) => { for (const id of IDS) if (t < E(id)) return id; return 'end'; };
  const PL = { cover: 'cal', h1: 'cal', h2: 'home', m1: 'old', m2: 'cal', c1: 'cal', c2: 'cal', n1: 'cal', t1: 'home', t2: 'home', t3: 'home', k1: 'work', k2: 'work', q1: 'home', end: 'home' };
  const TKS = KD.takes(B, [
    ['cover', null, [['cover', 0, 0.12, 0.12, 25.6, [-0.4, 5.45, 0]], ['cover', 1, 0.06, 0.12, 24.6, [-0.4, 5.35, 0]], ['h1', 0.5, 0.0, 0.13, 25.4, [-0.3, 4.5, 0]], ['h1', 1, -0.05, 0.14, 23.5, [-0.3, 3.9, 0]]]],
    ['h2', 'iris', [['h2', 0, 0.3, 0.17, 18.5, [0.9, 3.0, 0]], ['h2', 1, 0.16, 0.15, 14.4, [1.0, 2.85, 0]]]],
    ['m1', 'iris', [['m1', 0, 0.34, 0.2, 29, [0, 3.5, 0]], ['m1', 1, 0.14, 0.14, 22.5, [0, 3.55, 0]]]],
    ['m2', 'iris', [['m2', 0, 0.16, 0.12, 30.5, [-0.3, 3.7, 0]], ['m2', 0.75, 0.06, 0.12, 27.5, [-0.2, 3.5, 0]], ['c1', 0.3, -0.04, 0.12, 23.6, [-4.1, 4.2, 0]], ['c1', 0.72, -0.06, 0.12, 22.2, [-4.3, 4.25, 0]], ['c2', 0.24, 0.02, 0.12, 28.5, [-0.25, 3.35, 0]], ['c2', 0.95, 0.06, 0.12, 27.4, [-0.1, 3.3, 0]], ['n1', 0.36, 0.05, 0.13, 40, [2.0, 3.6, 0]], ['n1', 1, 0.0, 0.13, 38.5, [2.3, 3.7, 0]]]],
    ['t1', 'iris', [['t1', 0, 0.22, 0.17, 21, [0, 2.5, 0]], ['t1', 0.9, 0.07, 0.14, 19.6, [0, 2.4, 0]], ['t2', 0.4, 0.06, 0.13, 14.8, [-1.05, 2.15, 0]], ['t2', 0.95, 0.02, 0.13, 14.2, [-1.1, 2.15, 0]], ['t3', 0.14, 0.0, 0.13, 14.8, [1.05, 2.15, 0]], ['t3', 0.56, -0.04, 0.13, 14.0, [1.1, 2.15, 0]], ['t3', 0.74, 0.0, 0.12, 19.0, [0.75, 3.3, 0]], ['t3', 1, 0.03, 0.12, 18.2, [0.75, 3.3, 0]]]],
    ['k1', 'iris', [['k1', 0, 0.26, 0.17, 24, [0.0, 3.8, 0]], ['k1', 1, 0.12, 0.14, 21.5, [-0.1, 3.95, 0]], ['k2', 0.5, 0.02, 0.13, 20.6, [0.1, 3.95, 0]], ['k2', 1, -0.06, 0.13, 19.6, [0.1, 3.95, 0]]]],
    ['q1', 'iris', [['q1', 0, -0.24, 0.18, 21.5, [0.1, 3.0, 0]], ['q1', 0.7, -0.04, 0.16, 17.6, [0.35, 2.9, 0]], ['end', 1, 0.04, 0.15, 17.0, [0.3, 2.9, 0]]]] ]);
  const TK = TKS.list, V = (id, s) => A(id) + LEAD + s, C0 = V('c2', 1.0), C1 = V('c2', 3.3), DAYS = [0, 30, 61, 91, 122, 153, 183, 214, 244, 275];
  const SRC = { h1: 'พ.ร.บ.ปีประดิทิน พ.ศ. 2483', h2: 'ภาพจำลอง', m1: 'หอสมุดรัฐสภา · ภาพจำลอง', m2: 'พิพิธภัณฑ์รัฐสภา', c1: 'มาตรา 4 · ราชกิจจาฯ 17 ก.ย. 2483', c2: '1 เม.ย. – 31 ธ.ค. 2483', n1: 'พ.ร.บ.ปีประดิทิน พ.ศ. 2483', t1: 'ตัวอย่างสมมติ', t2: 'ตัวอย่างสมมติ · อายุครบในปี 2570', t3: 'ตัวอย่างสมมติ · อายุครบในปี 2570', k1: 'กฤษฎีกา เรื่องเสร็จที่ 377/2526 · ภาพจำลอง', k2: 'กฤษฎีกา เรื่องเสร็จที่ 377/2526', q1: 'ภาพจำลอง' };

  KD.run({
    DUR: B.DUR, file: 'pi-9-duean', title: 'ปีที่มีแค่ 9 เดือน', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'เรื่องแปลก แต่จริง', color: '#2ee6c5', icon: 'globe', bg: ['#4a3322', '#8a6a44'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
    post: KD.post(KC.focusOn((S) => S.foc, 0)),
    bgAt: (t) => { const b = beatOf(t); return b === 'cover' || b === 'h1' ? ['#59636b', '#b59a7a'] : ({ cal: ['#a9b8b8', '#dcc8a4'], home: ['#cdbf9f', '#e6d2ab'], old: ['#d9cfa6', '#efdcae'], work: ['#b9bdb0', '#d8cbb0'] })[PL[b]]; },
    setup({ scene, renderer }) {
      FK.softSfx(); KC.seed(83); const S = { L: KD.lights(scene, renderer) }, R = VE.registerSfx, AU = VE.audio;
      R('whoosh', (t) => AU.noise(t, 0.2, { type: 'bandpass', f: 700, f2: 2600, q: 0.8, vol: 0.03 })); R('hit', (t) => { AU.tone(t, 196, 0.12, { f2: 130, type: 'triangle', vol: 0.05, rel: 0.12 }); AU.noise(t, 0.06, { type: 'bandpass', f: 1500, f2: 800, q: 0.7, vol: 0.03 }); }); R('tock', (t) => AU.tone(t, 990, 0.03, { type: 'triangle', vol: 0.04, rel: 0.07 })); R('clack', (t) => { AU.tone(t, 520, 0.03, { f2: 380, type: 'triangle', vol: 0.05, rel: 0.05 }); AU.noise(t, 0.03, { type: 'bandpass', f: 1900, q: 1.2, vol: 0.025 }); }); R('fall', (t) => AU.tone(t, 620, 0.55, { f2: 210, type: 'sine', vol: 0.032, rel: 0.15 })); R('flip', (t) => { for (let i = 0; i < 4; i++) AU.noise(t + i * 0.05, 0.03, { type: 'bandpass', f: 1500 + i * 220, q: 1, vol: 0.03 }); });
      const hid = (o) => { o.visible = false; scene.add(o); return o; };
      const Z = (S.SETS = { cal: KC.yearBoardSet(), home: KC.elderPairSet(), old: KC.oldNewYearSet(), work: KC.retireSet() }); Object.values(Z).forEach((s) => { KD.calm(s.g, { k: 0.2 }); scene.add(s.g); s.g.visible = false; });
      const C = (S.C = {}); C.phum = hid(KD.cast(T, 'phum')); C.pa = hid(KD.cast(T, 'grandpa')); C.ya = hid(KD.cast(T, 'grandma')); const P = (k, nm, o) => { C[k] = hid(KD.person(T, o)); C[k].userData.nm = nm; };
      P('m', 'ชายสมัยก่อน', { hairStyle: 'short', hair: '#231b17', top: '#efe6d0', bottom: '#5d5470', scale: 1.05 }); P('w', 'หญิงสมัยก่อน', { hairStyle: 'short', hair: '#231b17', lashes: true, top: '#d8a48a', bottom: '#6d4a3a', skirt: true, sleeve: 'long', scale: 0.99 }); P('k', 'เด็กสมัยก่อน', { child: true, scale: 0.76, hairStyle: 'topknot', hair: '#231b17', top: '#d9b25a', bottom: '#7a5a48' });
      P('emp', 'พนักงาน', { hairStyle: 'short', hair: '#a39d94', brow: '#8f887e', top: '#8fa9b5', bottom: '#55504a', barefoot: false, scale: 1.04 }); P('boss', 'หัวหน้า', { hairStyle: 'short', hair: '#2b2420', glasses: true, top: '#e6dcc6', bottom: '#4f5866', sleeve: 'long', barefoot: false, scale: 1.05 });
      S.let = hid(new T.Group()); KC.box(T, 0.62, 0.84, 0.03, '#fbf3e0', 0.01, S.let, 0, 0, 0); for (let i = 0; i < 5; i++) KC.box(T, i ? 0.42 : 0.3, 0.035, 0.012, i ? '#b9a88a' : RD, 0.004, S.let, 0, 0.28 - i * 0.13, 0.018); KD.prop(S.let, 'หนังสือตอบ'); S.let.userData.fly = true; KD.prop(Z.work.box, 'กล่อง'); Z.work.box.userData.fly = true;
      Z.cal.tiles.forEach((o) => { KD.prop(o, 'แผ่นเดือน'); o.userData.fly = true; });
      const L = (s, o) => hid(KD.label(T, s, Object.assign({ px: 58, h: 0.5, color: BR }, o || {})));
      S.lb = { plus: L('เกินมา 1 ปี?', { h: 0.52, color: RD, tail: true }), a: L('เกิด ส.ค. 2480', { h: 0.44 }), b: L('เกิด ก.พ. 2480', { h: 0.44 }), ea: L('2570 − 2480 = 90', { h: 0.5, color: GR }), eb: L('2570 − 2480 = 90', { h: 0.5, color: BR }), er: L('ที่จริง = 89', { h: 0.56, color: RD }), hny: L('สวัสดีปีใหม่', { h: 0.5, tail: true }), p1: L('+1 ปี', { h: 0.62, color: GR }), ask: L('ย่าเกิดเดือนไหนครับ?', { h: 0.48, tail: true }), ans: L('กุมภาจ้ะ', { h: 0.52, tail: true }), yng: L('เด็กลง 1 ปี!', { h: 0.52, tail: true, color: GR }), full: L('หมดปี!', { h: 0.72, color: RD }) };
      S.foc = new T.Object3D(); scene.add(S.foc); S.v = new T.Vector3(); KC.shadows(scene, [].concat(...Object.values(Z).map((s) => s.noCast || []))); return S;
    },
    update(t, S, { camera }) {
      const b = beatOf(t), pl = PL[b], C = S.C, Z = S.SETS; Object.entries(Z).forEach(([k, s]) => (s.g.visible = k === pl)); TKS.cam(camera, t);
      Object.values(C).forEach((c) => (c.visible = false)); Object.values(S.lb).forEach((l) => (l.visible = false)); S.let.visible = false;
      const put = (n, x, y, z, ry, ex, P) => { const c = C[n]; c.visible = true; c.position.set(x, y, z); c.rotation.set(0, ry || 0, 0); KD.rest(c, Object.assign({ seat: 'stand', arms: 'hang', poleL: null, poleR: null, turn: 0, tilt: 0 }, P || {})); c.userData.setExpr(ex || 'neutral'); return c; };
      const foc = (x, y, z) => S.foc.position.set(x, y, z), say = (k, x, y, z, a, e) => { const l = S.lb[k], s = U.easeBack(ph(t, a, a + 0.32)) * (1 - ph(t, e - 0.22, e)); if (t < a || s < 0.02) return; l.visible = true; l.scale.set(l.userData.base[0] * s, l.userData.base[1] * s, 1); l.position.set(x, y, z); };
      const wave = (c, s, k, sp) => KD.armP(c, s, { p: [s * 0.62, 1.05 + 0.04 * Math.sin(t * (sp || 7)), 0.24], d: [s * 0.25 + 0.2 * Math.sin(t * (sp || 7)), 0.95, 0.08], n: [0, 0, 1] }, k), W3 = (x, y, z) => new T.Vector3(x, y, z);

      if (pl === 'cal') { const R = Z.cal, hook = b === 'cover' || b === 'h1', past = !hook; R.easel.visible = past; R.showB(b === 'c2' || b === 'n1');
        const u0 = t < 3.3 ? lerp(0.4, 0.6, t / 3.3) : lerp(0.6, 1.4, ph(t, 3.3, 4.2)), uf = [u0, 1.4 * ph(t, V('h1', 0.0), V('h1', 1.25)), 1.4 * ph(t, V('h1', 1.05), V('h1', 2.3))];
        R.tiles.forEach((o, i) => { const s = R.slotA(i), j = i - 9; o.visible = true; o.scale.setScalar(1); o.rotation.set(0, 0, 0); o.position.set(...s); o.userData.set(i + 1); let lit = 1;
          if (hook && j >= 0) { const u = uf[j]; o.visible = u < 1.39; o.position.set(s[0] + 0.35 * u * (j === 2 ? 0.6 : 1), s[1] + 7.5 * u - 13 * u * u, s[2] + 8.5 * u); o.rotation.set(-0.5 * u, 0.35 * Math.sin(u * 5), -0.75 * u); }
          if (b === 'm2') { const q = i === 0 ? pk(t, V('m2', 0.7), V('m2', 1.6)) : j >= 0 ? pk(t, V('m2', 1.75 + j * 0.42), V('m2', 2.5 + j * 0.42)) : 0; o.position.z += 0.45 * q; o.scale.setScalar(1 + 0.1 * q); }
          if (b === 'c2') { lit = i < 9 ? ez(ph(t, C0 + (C1 - C0) * i / 8, C0 + (C1 - C0) * i / 8 + 0.16)) : 0; const q = i < 9 ? pk(t, C0 + (C1 - C0) * i / 8 - 0.05, C0 + (C1 - C0) * i / 8 + 0.32, 0.15) : 0; o.position.z += 0.25 * q; if (t < C0 - 0.35) lit = 1 - ez(ph(t, A('c2') - 0.25, C0 - 0.35)); }
          if (b === 'c1') lit = 1 - ez(ph(t, E('c1') - 0.3, E('c1') + 0.05)) * 0.0;
          if (b === 'n1' && j >= 0) { const k = ph(t, V('n1', 1.1 + 0.36 * j), V("n1", 2.1 + 0.36 * j)), e = ez(k), d = R.slotB(j); o.position.set(lerp(s[0], d[0], e), lerp(s[1], d[1], e) + 0.9 * Math.sin(PI * e), s[2] + (2.8 - 0.8 * j) * Math.sqrt(Math.max(0, Math.sin(PI * e)))); o.rotation.z = -0.3 * Math.sin(2 * PI * e) * Math.pow(Math.sin(PI * e), 2); lit = lerp(0.0, 1, e); if (k >= 1) o.userData.set(j + 1); const q = pk(t, V('n1', 2.1 + 0.36 * j), V('n1', 2.42 + 0.36 * j), 0.15); o.position.z += 0.2 * q; }
          o.userData.lit(lit); });
        const pX = -3.05, pZ = 1.1; let d;
        if (hook) { d = put('phum', pX, 0, pZ, 0.42, t < V('h1', 3.5) ? 'surprised' : 'worried', { turn: 0.25, tilt: 0.05 }); const j = 1 - ez(ph(t, V('h1', 2.4), V('h1', 3.0))); for (const s of [-1, 1]) KD.armP(d, s, { p: [s * 0.52, 0.94 + 0.03 * Math.sin(t * 7 + s), 0.32], d: [-s * 0.1, 0.98, 0.12], n: [0, 0, 1] }, j); foc(lerp(-0.8, -0.4, ph(t, 0, 4)), 2.4, lerp(1.6, -0.6, ez(ph(t, 3.4, 5)))); }
        else { const toD = ez(ph(t, E('m2') - 0.5, V('c1', 0.6))) * (1 - ez(ph(t, E('c1') - 0.6, V('c2', 0.5)))); d = put('phum', pX, 0, pZ, lerp(0.55, -0.75, toD), b === 'c2' && t > V('c2', 5.0) ? 'surprised' : 'neutral', { turn: lerp(0.3, -0.35, toD) }); const pt = b === 'm2' ? pk(t, V('m2', 0.4), V('m2', 3.6), 0.4) : b === 'c2' ? pk(t, C0 - 0.3, C1 + 0.9, 0.35) : 0; if (pt > 0) KD.armP(d, 1, { p: [0.62, 0.92, 0.42], d: [0.7, 0.45, 0.15], n: [0, -0.4, 0.9] }, pt);
          say('full', 0, 1.35, 0.4, V('c2', 4.95), E('c2') + 0.4); const x = TKS.val(t)[3]; foc(x, 3, -0.8); } }

      if (pl === 'home') { const R = Z.home, sit = { seat: 'chair', seatY: 0.645, arms: 'lap' }, q = b === 'q1' || b === 'end', t3 = b === 't3', fl = t3 ? ez(ph(t, V('t3', 4.45), V('t3', 5.05))) : q ? 1 : 0; R.cakeR.userData.card.userData.flip(fl); R.str.visible = t3 && t > V('t3', 5.95); if (R.str.visible) { R.str.scale.setScalar(0.6 + 0.4 * ez(ph(t, V('t3', 5.95), V('t3', 6.4)))); R.str.userData.miss(ez(ph(t, V('t3', 7.5), V('t3', 8.0)))); }
        const near = ez(ph(t, V('t3', 6.2), V('t3', 6.8))), pa = put('pa', -R.X, 0.05, R.Z, 0.08, b === 't2' && t > V('t2', 2.6) ? 'smile' : q ? 'smile' : 'neutral', Object.assign({}, sit, { turn: q ? 0.35 : t3 ? 0.4 : 0.05 })), ya = put('ya', R.X, 0.05, R.Z, -0.08, b === 'h2' ? 'smile' : t3 ? (t < V('t3', 4.6) ? 'neutral' : t < V('t3', 6.2) ? 'surprised' : 'neutral') : 'smile', Object.assign({}, sit, { turn: q ? -0.35 * (1 - ez(ph(t, V('q1', 2.6), V('q1', 3.1)))) : t3 ? -0.1 : -0.05, nod: 0.03 }));
        const lk = b === 'h2' ? 0.5 : b === 't2' ? -0.5 : t3 ? 0.5 : q ? 0.6 : 0.4 * Math.sin((t - A('t1')) * 1.6), ph_ = put('phum', 0, 0.05, -2.75, 0, b === 'h2' ? (t > V('h2', 1.8) ? 'worried' : 'neutral') : t3 && t > V('t3', 4.6) && t < V('t3', 6.4) ? 'surprised' : q && t < V('q1', 2.3) ? 'talk' : 'smile', { turn: lk });
        if (b === 't2' && t > V('t2', 4.1)) KD.armP(pa, -1, { p: [-0.5, 0.92, 0.34], d: [-0.1, 0.98, 0.1], n: [0, 0, 1] }, ez(ph(t, V('t2', 4.1), V('t2', 4.5)))); if (q) for (const s of [-1, 1]) KD.armP(ya, s, { p: [s * 0.52, 0.9 + 0.03 * Math.sin(t * 7), 0.34], d: [s * 0.15, 0.97, 0.1], n: [0, 0, 1] }, ez(ph(t, V('q1', 4.2), V('q1', 4.6))));
        if (b === 'h2') { say('plus', R.X + 0.1, 3.75, -1.0, V('h2', 2.0), E('h2') + 0.4); foc(1.2, 2.5, -1); }
        const fy = 0.5, fz = 1.75; if (b === 't1' || b === 't2') { say('a', -R.X + 0.12, fy, fz, V('t1', 2.3), t < V('t2', 2.5) ? 999 : V('t2', 2.6)); say('b', R.X - 0.12, fy, fz, V('t1', 2.6), V('t2', 0.7)); say('ea', -R.X, fy, fz, V('t2', 2.65), E('t2') - 0.05); foc(b === 't1' ? 0 : -1.2, 2.5, -1); }
        if (t3) { say('b', R.X, fy, fz, V('t3', 0.35), V('t3', 1.95)); say('eb', R.X, fy, fz, V('t3', 2.0), V('t3', 4.5)); say('er', R.X, fy, fz, V('t3', 4.7), 999); foc(1.2, lerp(2.5, 3.5, near), lerp(-1, -3, near)); }
        if (q) { say('ask', -0.1, 3.95, -2.2, V('q1', 0.6), V('q1', 2.35)); say('ans', R.X, 3.8, -1.0, V('q1', 2.45), V('q1', 4.0)); say('yng', R.X - 0.1, 3.8, -1.0, V('q1', 4.35), 999); foc(0.8, 2.5, -1.2); } }

      if (pl === 'old') { const m = put('m', -1.65, 0, 0.6, 0.2, 'smile'), w = put('w', 1.7, 0, 0.55, -0.2, 'smile'), k = put('k', 0.05, 0.1 * 0, 1.35, 0.05, 'smile'); KD.pose(w, { arms: 'hang', arms2: 'anjali', mix: ez(ph(t, V('m1', 0.6), V('m1', 1.2))), nod: 0.12 }); KD.pose(m, { arms: 'hang', arms2: 'anjali', mix: ez(ph(t, V('m1', 1.2), V('m1', 1.8))), nod: 0.1 }); wave(k, 1, 1, 7); wave(k, -1, 1, 6.4); foc(0, 2.6, 0.8); }

      if (pl === 'work') { const R = Z.work, ok = ez(ph(t, V('k2', 5.2), V('k2', 5.85))), tn = ez(ph(t, V('k2', 0.3), V('k2', 1.1))); R.sign.userData.flip(ok); const e = put('emp', -1.6, 0, 0.55, lerp(-0.5, 0.35, tn), ok > 0.5 ? 'smile' : tn > 0.5 ? 'neutral' : 'worried', { nod: 0.16 * (1 - tn), turn: 0.1 }), o = put('boss', 1.75, 0, -1.95, -0.15, b === 'k1' ? 'neutral' : ok > 0.5 ? 'smile' : 'talk', { turn: -0.2 });
        e.updateMatrixWorld(true); R.box.position.copy(e.localToWorld(S.v.set(0, 1.62, 0.78))); R.box.rotation.y = e.rotation.y; R.box.userData.heldBy = e; for (const s of [-1, 1]) KD.reach(e, s, e.localToWorld(W3(s * 0.6, 1.86, 0.66)), { d: [-s * 0.05, 0.05, 1], n: [-s, 0, 0] }, 1);
        const g = ez(ph(t, A('k2') - 0.1, V('k2', 0.5))); if (g > 0) { const p = W3(1.05, lerp(2.25, 2.4, g), -1.0); S.let.visible = true; S.let.position.copy(p); S.let.rotation.set(-0.12, -0.12, 0.05); S.let.userData.heldBy = o; KD.reach(o, -1, p.clone().add(W3(0.0, -0.5, -0.06)), { d: [0.05, 0.95, 0.2], n: [0, 0, 1] }, g); }
        say('p1', 1.45, 5.75, -4.2, V('k2', 5.35), 999); foc(lerp(-1.2, 0.2, tn), 2.8, -0.6); }

      S.L.mood(pl === 'old' ? 0.8 : pl === 'home' ? 0.45 : 0.2); S.L.key.position.set(-5, 11, 14);
      Object.values(C).forEach((c) => c.visible && c.userData.tick(t));
    },
    hud(g, t) {
      const id = beatOf(t); if (id === 'end' || id === 'cover') return; g.save();
      const pill = (x, y, s) => { const px = 27; g.font = '600 ' + px + 'px Kanit,sans-serif'; const w = g.measureText(s).width + px * 1.3, h = px * 1.7; g.fillStyle = 'rgba(244,232,208,.92)'; g.beginPath(); g.roundRect(x, y - h / 2, w, h, h / 2); g.fill(); g.fillStyle = BR; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(s, x + px * 0.65, y + 2); };
      const tm = id === 'c2' && t > V('c2', 0.45); pill(70, tm ? 1562 : id[0] === 't' ? 1690 : id === 'h1' ? 1700 : id === 'm1' || PL[id] === 'home' ? 1530 : 1640, SRC[id]);
      if (tm) { const u = (t - C0) / ((C1 - C0) / 8), n = t < C0 ? 0 : Math.min(9, Math.floor(u) + 1), done = n >= 9; KD.timer(g, { n: String(n), p: Math.max(0.001, n / 12), label: done ? 'เดือน แล้วก็หมดปี' : 'เดือน ของปี 2483', right: DAYS[n] + ' วัน', hot: done, pulse: n && !done ? 1 - ph(u % 1, 0, 0.6) : done ? pk(t, C1, C1 + 0.5, 0.2) : 0 }); }
      g.restore();
    },
    caps: (() => { const out = [], RED = '#ffb08e', c = (id, a, b, lines) => out.push({ t0: a == null ? A(id) + 0.02 : V(id, a), t1: b == null ? E(id) - 0.02 : V(id, b) - 0.03, y: 300, lines }), big = (s, col, px) => [px || 118, [s, col || CO, 800]], sub = (s) => [66, [s, CB, 600]];
      out.push({ t0: 0, t1: E('cover') - 0.02, y: 320, instant: true, lines: [[118, ['ไม่มีคนไทยคนไหน', CB, 800]], [150, ['เกิด ม.ค. 2483', RED, 800]], [74, ['แม้แต่คนเดียว', CO, 800]]] });
      c('h1', null, 2.4, [big('ก.พ. ก็ไม่มี'), sub('มี.ค. ก็ไม่มี')]); c('h1', 2.4, null, [big('3 เดือนนี้หายไป', RED), sub('จากปฏิทินไทย')]);
      c('h2', null, 1.7, [big('แล้วย่าของคุณ')]); c('h2', 1.7, null, [big('อาจถูกนับอายุเกิน', RED, 108), sub('มา 1 ปี โดยไม่รู้ตัว')]);
      c('m1', null, 3.2, [big('ปีใหม่ไทยสมัยนั้น', null, 112), sub('ไม่ใช่ 1 มกราคม')]); c('m1', 3.2, null, [big('แต่เป็น 1 เมษายน')]);
      c('m2', null, 1.5, [big('ปีเริ่มที่ เม.ย.')]); c('m2', 1.5, null, [big('ม.ค. ก.พ. มี.ค.'), sub('อยู่ท้ายสุดของปี')]);
      c('c1', null, 1.75, [big('แล้วมีกฎหมาย')]); c('c1', 1.75, null, [big('ย้ายมา 1 มกราคม', null, 112), sub('ให้ตรงกับนานาประเทศ')]);
      c('c2', null, 2.3, [big('ปี 2483'), sub('เริ่มที่เดือนเมษายน')]); c('c2', 2.3, null, [big('มีแค่ 9 เดือน!', RED), sub('275 วัน ก็หมดปี')]);
      c('n1', null, null, [big('อีก 3 เดือน'), sub('ถูกยกไปเป็นต้นปี 2484')]);
      c('t1', null, 2.1, [big('ปู่กับย่าคู่นี้')]); c('t1', 2.1, null, [big('เกิดปี 2480'), sub('เหมือนกัน')]);
      c('t2', null, 1.15, [big('ปู่เกิด ส.ค.')]); c('t2', 1.15, null, [big('ปี 2570 ครบ 90'), sub('ลบกันตรง ๆ ถูกต้อง')]);
      c('t3', null, 1.8, [big('แต่ย่าเกิด ก.พ.')]); c('t3', 1.8, 3.65, [big('ลบได้ 90'), sub('เหมือนกัน')]); c('t3', 3.65, 6.0, [big('ที่จริงเพิ่ง 89!', RED)]); c('t3', 6.0, null, [big('มีปีหนึ่ง'), sub('ที่กุมภาไม่เคยมาถึง')]);
      c('k1', null, 2.5, [big('เคยเกิดขึ้นจริง')]); c('k1', 2.5, null, [big('เกือบต้องเกษียณ', RED), sub('เร็วไป 1 ปี')]);
      c('k2', null, 1.7, [big('กฤษฎีกาตอบว่า')]); c('k2', 1.7, 5.1, [big('เกิด ม.ค. – มี.ค.'), sub('ก่อนปี 2483')]); c('k2', 5.1, null, [big('นับเพิ่มอีก 1 ปี'), sub('ถึงจะครบอายุจริง')]);
      c('q1', null, 2.4, [big('ปีใหม่นี้ ลองถาม', null, 112), sub('วันเกิดปู่ย่าตายาย')]); c('q1', 2.4, null, [big('ท่านอาจเด็กกว่า'), sub('ที่เราคิด ตั้ง 1 ปี')]); return out; })(),
    trans: TKS.trans,
    audio: (() => { const a = [[0.05, 'hit'], [3.35, 'fall'], [V('h1', 0.15), 'fall'], [V('h1', 1.2), 'fall']]; TK.forEach((q, i) => i && a.push([q.t0 - 0.3, 'whoosh'])); ['h1', 'c1', 'k1'].forEach((id) => a.push([A(id), 'hit'])); for (let i = 0; i < 9; i++) a.push([C0 + (C1 - C0) * i / 8, i < 8 ? 'tock' : 'bell']);
      a.push([V('h2', 2.0), 'hit'], [V('m1', 3.4), 'chime'], [V('m2', 0.75), 'clack'], [V('m2', 1.75), 'clack'], [V('m2', 2.17), 'clack'], [V('m2', 2.59), 'clack'], [V('c1', 1.8), 'chime'], [V('c2', 4.95), 'hit'], [V('n1', 2.15), 'clack'], [V('n1', 2.46), 'clack'], [V('n1', 2.82), 'clack'], [V('n1', 3.0), 'chime'], [V('t1', 2.3), 'soft'], [V('t2', 4.3), 'chime'], [V('t3', 4.5), 'flip'], [V('t3', 5.0), 'bell'], [V('t3', 7.6), 'fall'], [V('k2', 5.25), 'flip'], [V('k2', 5.8), 'chime'], [V('q1', 4.4), 'bell']); return a.sort((x, y) => x[0] - y[0]); })(),
    bed: [VE.voiceBed(VOICE), CK.musicBed(0.1, A('m1') - 0.05, { bpm: 120, prog: ['Am', 'F', 'Dm', 'E'], pat: [0, -1, 1, -1, 2, -1, 1, -1, 0, -1, 1, -1, 2, -1, 3, -1], mv: 0.032, bv: 0.04, shk: 0.01, rel: 0.2, pad: 0.012 }), CK.musicBed(A('m1'), A('t1') - 0.05, { bpm: 126, prog: ['F', 'G', 'Am', 'C'], pat: [0, -1, 2, 1, 3, -1, 2, 1, 0, -1, 2, 3, 1, 2, 3, -1], mv: 0.032, bv: 0.042, shk: 0.012, rel: 0.2 }), CK.musicBed(A('t1'), A('k1') - 0.05, { bpm: 104, prog: ['C', 'Am', 'F', 'G'], pat: [0, -1, 1, -1, 2, -1, 3, -1, 1, -1, 2, -1, 3, -1, 2, -1], mv: 0.034, bv: 0.036, shk: 0.008, rel: 0.3 }), CK.musicBed(A('k1'), A('q1') - 0.05, { bpm: 88, prog: ['Dm', 'Am', 'F', 'C'], pat: [0, -1, -1, 1, -1, -1, 2, -1, 0, -1, -1, 1, -1, -1, 3, -1], mv: 0.036, bv: 0.032, pad: 0.016, rel: 0.6 }), CK.musicBed(A('q1'), E('end') - 0.6, { bpm: 132, prog: ['F', 'C', 'G', 'C'], pat: [0, -1, 2, 1, 3, -1, 2, 1, 0, -1, 2, 3, 1, 2, 3, -1], mv: 0.034, bv: 0.044, shk: 0.012, rel: 0.2, bell: true })],
  });
})();
