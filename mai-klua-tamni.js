/* RuNgee cute clay — "ไม่กลัวโดนตำหนิ" (series พุทธวิธี), ~3:48.
   Hook: 99 praise, 1 insult, awake at 2 a.m. -> 4 chapters: Atula (Dhp 227-228), Akkosaka Sutta (SN 7.2), Radha (Dhp 76), sort the comments (DN 1) + spotlight effect (Gilovich 2000) -> rock in the wind (Dhp 81).
   Build: node build.js mai-klua-tamni.js mai-klua-tamni.html --kit fact,clay,cute   (voice: --data vo=vo.json) */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, P = KC.pal, O = P.orange, BR = P.brown, RED = '#e8463c', GRN = '#5aa83c';
  const cl = U.clamp, eo = U.easeOut, ez = U.easeIO, eb = U.easeBack, win = (t, a, b) => t >= a && t < b, ph = (t, a, b) => cl((t - a) / (b - a));
  const VO = window.DATA && DATA.vo;
  const B = VE.beats([
    ['cover', 2.6], ['h1', 4.6], ['h2', 4.6], ['h3', 4.8], ['h4', 5.2],
    ['k1', 2.8], ['c1a', 4.8], ['c1b', 4.8], ['c1c', 4.2], ['c1d', 4.8], ['c1e', 4.6], ['c1f', 4.8], ['c1g', 5.4], ['c1h', 6.0], ['c1i', 4.8], ['c1j', 4.4],
    ['k2', 2.8], ['c2a', 5.0], ['c2b', 4.8], ['c2c', 4.8], ['c2d', 4.4], ['c2e', 4.8], ['c2f', 4.2], ['c2g', 5.8], ['c2h', 5.6], ['c2i', 5.6], ['c2j', 4.4],
    ['k3', 2.8], ['c3a', 5.2], ['c3b', 5.6], ['c3c', 5.2], ['c3d', 5.0], ['c3e', 5.0], ['c3f', 5.6], ['c3g', 4.6], ['c3h', 4.4],
    ['k4', 2.8], ['c4a', 6.0], ['c4b', 5.4], ['c4c', 5.4], ['c4d', 5.4], ['c4e', 6.8], ['c4f', 5.0],
    ['e1', 6.4], ['recap', 7.6], ['ask', 7.8], ['end', 1.5],
  ], VO);
  const A = (id, o) => B.at(id, o), E = (id) => B.end(id);
  const VOICE = VE.voice(VO, B);
  const VX = 70; // temple yard station (room is at the origin)
  const IRIS1 = E('h4'), IRIS2 = E('c3h');
  const inYard = (t) => t >= IRIS1 && t < IRIS2;

  /* ---------- camera ---------- */
  const C = (t, az, el, d, lk, fov) => ({ t, pos: KC.cam(az, el, d, lk), look: lk, fov: fov || 30 });
  const Y = (x, y, z) => [VX + x, y, z];
  const CAM = [
    C(0, 0.5, 0.36, 24, [0.6, 2.2, 0.9]), C(A('h1'), 0.52, 0.37, 24, [0.6, 2.25, 0.9]), C(E('h1') - 0.6, 0.55, 0.38, 22, [0.9, 2.2, 0.8]),
    C(A('h2') + 0.6, 0.35, 0.95, 15, [3.0, 2.0, 0.3]), C(E('h2') - 0.3, 0.38, 0.98, 14.2, [3.0, 2.0, 0.3]),
    C(A('h3') + 0.7, 0.5, 0.36, 19, [0.9, 2.2, 1.1]), C(E('h3'), 0.47, 0.35, 19.5, [0.8, 2.3, 1.1]),
    C(A('h4') + 1.6, 0.38, 0.26, 24, [-1.2, 3.6, 0]), C(IRIS1 - 0.01, 0.3, 0.22, 26, [-3.0, 5.0, -0.5]),
    C(IRIS1 + 0.01, 0.5, 0.46, 34, Y(0, 2.0, 0)), C(A('c1a'), 0.5, 0.44, 32, Y(0, 2.0, 0.8)),
    C(A('c1a') + 2.5, 0.42, 0.4, 26, Y(-0.2, 2.0, 2.8)), C(A('c1b') + 0.8, 0.14, 0.4, 25, Y(-2.0, 2.3, -0.5)), C(E('c1c') - 0.3, 0.18, 0.4, 24.5, Y(-2.0, 2.3, -0.5)),
    C(A('c1d') + 1.0, 0.16, 0.4, 25, Y(1.7, 2.3, -0.5)), C(E('c1d') - 0.2, 0.2, 0.4, 24.5, Y(1.7, 2.3, -0.5)),
    C(A('c1e') + 0.9, 0.14, 0.4, 25, Y(3.2, 2.2, 2.3)), C(E('c1e') - 0.2, 0.17, 0.4, 25.5, Y(3.2, 2.2, 2.3)),
    C(A('c1f') + 1.0, 0.45, 0.46, 36, Y(0.4, 2.4, 0)), C(E('c1f'), 0.45, 0.46, 36.5, Y(0.4, 2.4, 0)),
    C(A('c1g') + 1.0, 0.45, 0.5, 26, Y(-0.5, 2.6, -0.8)), C(E('c1h'), 0.5, 0.5, 27, Y(-0.4, 2.6, -0.6)),
    C(A('c1i') + 1.0, 0.5, 0.44, 30, Y(0.2, 2.3, 0.3)), C(A('c1j') + 0.8, 0.25, 0.38, 27, Y(2.2, 2.3, -0.6)), C(E('c1j'), 0.22, 0.38, 27, Y(2.0, 2.3, -0.8)),
    C(A('k2') + 1.2, 0.3, 0.44, 30, Y(0.8, 2.3, -1.0)), C(A('c2a') + 1.0, 0.22, 0.36, 24, Y(1.0, 2.4, -1.4)), C(E('c2b'), 0.26, 0.36, 23, Y(1.2, 2.4, -1.4)),
    C(A('c2c') + 1.0, 0.16, 0.36, 23.5, Y(0.8, 2.5, -1.5)), C(E('c2f'), 0.2, 0.36, 24, Y(0.9, 2.5, -1.5)),
    C(A('c2g') + 0.8, 0.3, 0.37, 22.5, Y(1.3, 2.4, -1.3)), C(E('c2g'), 0.3, 0.37, 23, Y(1.3, 2.4, -1.3)),
    C(A('c2h') + 1.0, 0.2, 0.4, 26, Y(0.9, 2.5, -1.3)), C(A('c2i') + 1.0, 0.28, 0.38, 24, Y(1.4, 2.4, -1.2)), C(E('c2j'), 0.3, 0.42, 29, Y(0.8, 2.4, -1.0)),
    C(A('k3') + 1.2, 0.3, 0.44, 30, Y(0, 2.3, 0.4)), C(A('c3a') + 1.0, 0.25, 0.36, 23.5, Y(0.6, 2.3, 0.4)), C(E('c3b'), 0.18, 0.36, 23.5, Y(0, 2.3, 0.4)),
    C(A('c3c') + 0.8, 0.12, 0.37, 23.5, Y(0, 2.5, 0.4)), C(E('c3d'), 0.12, 0.38, 24.5, Y(0, 2.7, 0.5)),
    C(A('c3e') + 0.8, 0.15, 0.42, 23, Y(0, 2.0, 1.4)), C(E('c3e'), 0.18, 0.42, 23.5, Y(0, 2.0, 1.4)),
    C(A('c3f') + 1.2, 0.2, 0.4, 28, Y(-0.3, 2.6, -0.4)), C(E('c3g'), 0.24, 0.42, 29, Y(-0.3, 2.6, -0.4)),
    C(IRIS2 - 0.01, 0.48, 0.24, 30, Y(0, 5.5, -1)),
    C(IRIS2 + 0.01, 0.5, 0.44, 30, [0.0, 2.2, 0.8]), C(A('c4a') + 1.0, 0.5, 0.38, 23, [0.0, 2.2, 1.2]),
    C(A('c4b') + 0.8, 0.46, 0.38, 20, [-0.8, 1.9, 2.1]), C(E('c4d'), 0.5, 0.38, 20.5, [-0.7, 1.9, 2.0]),
    C(A('c4e') + 0.8, 0.5, 0.36, 22, [0.4, 2.3, 1.1]), C(E('c4f'), 0.52, 0.36, 22.5, [0.4, 2.3, 1.1]),
    C(A('e1') + 1.0, 0.45, 0.36, 22, [-0.5, 2.3, 1.4]), C(E('e1'), 0.47, 0.37, 23, [-0.4, 2.3, 1.3]),
    C(A('recap') + 1.0, 0.5, 0.4, 28, [0.0, 2.4, 0.8]), C(B.DUR, 0.56, 0.42, 29, [0.2, 2.4, 0.8]),
  ];

  /* ---------- bubbles / labels ---------- */
  const PRAISE = ['น่ารักมาก!', 'เต้นเก่งจัง', 'ชอบมากกก', 'สู้ๆ นะ', 'ปังมาก!', 'ดูซ้ำ 5 รอบ', 'ท่าสวย!', 'เก่งมาก!'];
  const PRAISE_P = [[-2.0, 2.7, 0.6], [2.1, 2.8, 0.4], [-1.8, 1.5, 1.6], [2.3, 1.6, 1.5], [-1.3, 4.0, -0.8], [1.2, 4.3, -1.0], [-2.1, 0.6, 2.4], [2.2, 0.8, 2.2]];
  let ST = null;

  VE.run({
    DUR: B.DUR, file: 'mai-klua-tamni', title: 'ไม่กลัวโดนตำหนิ', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'พุทธวิธี', color: '#2ee6c5', icon: 'globe', bg: ['#0f1630', '#1b2a55'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
    capStyle: KC.CAP, vignette: KC.VIGNETTE,
    post: KC.post(KC.focusOn((S) => S.lead, 1.6)),
    setup({ scene, renderer }) {
      FK.softSfx(); KC.seed(23);
      const AU = VE.audio, R = VE.registerSfx;
      R('swear', (t) => { for (let i = 0; i < 5; i++) AU.tone(t + i * 0.07, 520 - i * 30 + (i % 2) * 90, 0.06, { type: 'triangle', vol: 0.035, rel: 0.03 }); });
      R('whoosh2', (t) => AU.noise(t, 0.45, { type: 'bandpass', f: 900, f2: 2200, q: 0.9, vol: 0.035 }));
      KC.lights(T, scene, renderer);
      const S = { lights: [], hudL: [] }; ST = S;
      scene.traverse((o) => { if (o.isLight) S.lights.push([o, o.intensity]); });
      const add = (o, x, y, z, ry, par) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; (par || scene).add(o); o.userData.s0 = o.scale.x; return o; };
      const lbl = (txt, o) => { const l = { txt, o: Object.assign({ px: 64, color: O, bg: '#fff8ec', stroke: '#f4b487', h: 0.8, tail: false }, o), position: new T.Vector3(), scale: new T.Vector3(1, 1, 1), visible: false, userData: { base: [1, 1] } }; S.hudL.push(l); return l; };

      /* ===== ROOM (modern) ===== */
      const room = KC.room(T); scene.add(room.g); S.room = room;
      add(KC.rug(T), 0.3, 0, 1.0);
      add(KC.desk(T), -4.0, 0, -0.4); add(KC.chair(T), -2.55, 0, 0.6, -PI / 2 + 0.25);
      add(KC.laptop(T), -4.1, 1.71, -0.4, 0.6); add(KC.globe(T), -4.2, 1.71, 0.9);
      [['#7aa7e8', 0.16], ['#ff8a65', 0.14], ['#ffd166', 0.15]].forEach(([c, w], i) => add(KC.book(T, c, w, 0.7, 0.55), -4.3, 2.06, -1.6 + i * 0.19, PI / 2));
      add(KC.bed(T), 3.1, 0, 0.6); add(KC.pillow(T), 3.1, 1.6, -0.95);
      add(KC.nightstand(T), 1.0, 0, -1.4); add(KC.mug(T), 1.0, 1.1, -1.4, 0.4);
      add(KC.plant(T), -4.4, 0, 3.8);
      [[-0.9, '#7cc95c'], [0.5, '#9bd66f']].forEach(([dz, c]) => add(KC.potSmall(T, c), room.sill.x, room.sill.y, room.sill.z + dz));
      S.cat = add(KC.cast(T, 'cat'), 3.6, 1.45, 1.7, -0.4); S.cat.scale.setScalar(1.15);
      S.blanket = KC.box(T, 1.9, 0.7, 1.75, '#ffd5e1', 0.3, scene, 3.1, 1.95, 0.6); S.blanket.visible = false;
      S.moon = KC.mesh(T, new T.SphereGeometry(0.9, 24, 18), new T.MeshBasicMaterial({ color: '#fff3c4' }), -11, 7.2, room.winZ, scene); S.moon.visible = false;
      S.girl = add(KC.cast(T, 'girl'), 0.4, 0, 1.2, 0.5);
      S.phone = add(KC.phone(T), 0, 0, 0); S.phoneLight = new T.PointLight('#bfe0ff', 0, 5); scene.add(S.phoneLight);
      S.praise = PRAISE.map((s, i) => { const l = lbl(s, { px: 58, h: 0.5, tail: true, color: i % 3 === 1 ? GRN : O }); l.userData.p = PRAISE_P[i]; return l; });
      S.hate = lbl('ห่วยแตก!', { px: 64, h: 0.7, tail: true, color: '#ffffff', bg: RED, stroke: '#b8322a' });
      S.leaf = add(KC.leaf(T), 1.9, 2.3, 1.5); S.leaf.visible = false;
      S.windLeaves = []; for (let i = 0; i < 6; i++) { const l = add(KC.leaf(T, i % 2 ? '#9bd66f' : '#c9e88a'), 0, 0, 0); l.scale.setScalar(0.7); l.visible = false; S.windLeaves.push(l); }
      S.rock = add(KC.rock(T, 1.15), -2.1, 0, 2.0); S.rock.visible = false;
      S.basket1 = add(KC.basket(T, '#9fdcc0'), -3.1, 0, 0.9); S.basket2 = add(KC.basket(T, '#a9cdf0'), -0.7, 0, 3.3);
      S.bTag1 = lbl('ติจริง → เก็บไว้แก้', { px: 50, h: 0.5, color: GRN }); S.bTag2 = lbl('ไม่จริง → ชี้แจง', { px: 50, h: 0.5, color: '#3f6fb8' });
      S.cm1 = lbl('ท่อนท้ายช้าไปนิด', { px: 54, h: 0.55, tail: true, color: BR }); S.cm2 = lbl('ลอกท่าเขามา!', { px: 54, h: 0.55, tail: true, color: BR });
      S.reply = lbl('คิดท่าเองค่ะ :)', { px: 54, h: 0.55, tail: true, color: '#3f6fb8' }); S.hate2 = lbl('ห่วยแตก!', { px: 64, h: 0.7, tail: true, color: '#ffffff', bg: RED, stroke: '#b8322a' });
      S.no = lbl('ไม่รับนะ', { px: 58, h: 0.6, tail: true, color: O });

      /* ===== TEMPLE YARD (VX) ===== */
      const yd = new T.Group(); yd.position.set(VX, 0, 0); scene.add(yd); S.yd = yd;
      KC.box(T, 17, 0.9, 14, '#d89a64', 0.3, yd, 0, -0.6, 0); KC.box(T, 16.4, 0.3, 13.4, P.grass, 0.12, yd, 0, -0.15, 0);
      for (let i = 0; i < 6; i++) { const s = KC.mesh(T, new T.CylinderGeometry(0.42, 0.45, 0.08, 18), KC.mat(T, '#efe6d8'), 0.6 - i * 0.15, 0.02, 5.6 - i * 1.15, yd); s.scale.z = 0.8; }
      const sala = KC.sala(T); sala.position.set(3.9, 0, -3.4); yd.add(sala);
      const bodhi = KC.bodhi(T, 1.05); bodhi.position.set(-4.8, 0, -3.6); yd.add(bodhi);
      [[-7.2, 2.5, 0.9], [7.0, 3.0, 1.0], [-6.8, -5.6, 1.1], [6.6, -5.8, 0.95], [-1.6, -5.9, 0.9], [7.2, -1.2, 0.8]].forEach(([x, z, s]) => { const t = KC.tree(T, s); t.position.set(x, 0, z); yd.add(t); });
      [[-6.0, 5.2], [5.6, 5.4], [-3.4, 5.9]].forEach(([x, z]) => { const b = KC.mesh(T, new T.SphereGeometry(0.55, 18, 14), KC.mat(T, '#8fd36a'), x, 0.3, z, yd); b.scale.y = 0.65; });
      S.lotus = add(KC.lotus(T), -0.6, 0, -1.8, 0, yd);
      const yp = (x, y, z) => [VX + x, y, z];
      S.bud = add(KC.buddha(T), ...yp(-0.6, 0.42, -1.8), 0.35);
      S.revata = add(KC.monk(T), ...yp(-3.9, 0, -0.9), 1.1);
      S.sari = add(KC.monk(T, { robe: '#d9822e', robe2: '#b8601f' }), ...yp(3.9, 0.34, -3.6), 0.25);
      S.ananda = add(KC.monk(T, { robe: '#f0a04a', robe2: '#d0802a' }), ...yp(4.8, 0, 2.3), -1.0);
      S.atula = add(KC.cast(T, 'dad', { hair: '#2a2228', top: '#ffffff', bottom: '#f3ead8', shoes: '#c98a5a', scale: 1.32 }), 0, 0, 0);
      S.fol = [KC.cast(T, 'mom', { hair: '#2a2228', bun: true, scrunchie: '#ffd166', top: '#ffe0b8', bottom: '#d9a86a', shoes: '#c98a5a', scale: 1.22 }),
        KC.cast(T, 'dad', { hair: '#3a2a20', top: '#cfe8d0', bottom: '#b89a70', shoes: '#c98a5a', scale: 1.24 }),
        KC.cast(T, 'grandma', { glasses: false, top: '#f6d6c8', bottom: '#c9a77c', scale: 1.18 })].map((c) => add(c, 0, 0, 0));
      S.brah = add(KC.cast(T, 'grandpa', { glasses: false, bald: false, hair: '#eeeae4', bangs: 'part', bun: true, scrunchie: '#eeeae4', mustache: '#eeeae4', brow: '#b9b2ab', top: '#fffaf0', inner: null, bottom: '#fffaf0', shoes: '#c98a5a', scale: 1.3 }), 0, 0, 0);
      S.brahMonk = add(KC.monk(T, { old: true, skin: '#e8b892' }), ...yp(2.4, 0, -1.3));
      S.radha = add(KC.cast(T, 'grandpa', { glasses: false, top: '#c9b28a', bottom: '#a88f68', inner: null, shoes: '#e8b892', scale: 1.25 }), ...yp(1.4, 0, 0.4), -0.6);
      S.radhaMonk = add(KC.monk(T, { old: true, skin: '#e8b892', scale: 1.25 }), ...yp(1.5, 0, 0.8), -0.6);
      S.tray = add(KC.tray(T), ...yp(0.7, 2.6, -0.3));
      S.chest = add(KC.chest(T), ...yp(0, 0, 2.3), 0.15); S.chest.scale.setScalar(1.45); S.chest.userData.s0 = 1.45;
      S.map = add(KC.mapScroll(T), ...yp(-0.1, 3.4, 1.0));
      S.spoon = KC.mesh(T, new T.CylinderGeometry(0.16, 0.1, 0.12, 16), KC.mat(T, '#c98a5a'), 0, 0, 0, scene); KC.mesh(T, new T.SphereGeometry(0.13, 12, 8), KC.mat(T, '#ffffff'), 0, 0.07, 0, S.spoon).scale.y = 0.5; S.spoon.visible = false;
      S.yLbl = {};
      [['revata', 'พระเรวตะ'], ['sari', 'พระสารีบุตร'], ['ananda', 'พระอานนท์'], ['atula', 'อตุละ'], ['brah', 'พราหมณ์'], ['radha', 'ราธะ']].forEach(([k, s]) => (S.yLbl[k] = lbl(s, { px: 46, h: 0.46, color: BR })));
      S.blame = ['เงียบ = โดนติ', 'ยาว = โดนติ', 'สั้น = โดนติ'].map((s) => lbl(s, { px: 50, h: 0.52, color: '#ffffff', bg: RED, stroke: '#b8322a' }));
      S.bub = {};
      [['silent', 'เงียบ ไม่ได้เรื่อง!', BR], ['long', 'ยาวไป!', BR], ['short', 'สั้นไป!', BR], ['zz', 'Zzz...', '#7a7fb0'], ['swear', '#@%&!!', RED], ['swear2', '!!!', RED],
        ['guest', 'มีแขกมาไหม?', O], ['have', 'มีสิ!', BR], ['whose', 'ของใคร?', O], ['mine', 'ของข้าสิ', BR], ['notTake', 'เราไม่รับ', O],
        ['fix1', 'ตรงนี้ยังไม่ดี', O], ['fix2', 'ทำใหม่นะ', O], ['thanks', 'ขอบคุณครับ!', GRN], ['rice', 'ข้าวทัพพีเดียว', BR]].forEach(([k, s, c]) => (S.bub[k] = lbl(s, { px: 54, h: 0.55, tail: true, color: c })));
      S.spark = KC.sparkles(T, scene, 26, [VX - 3, VX + 3, 1.0, 6, -3.5, 3.5]);
      S.sparkR = KC.sparkles(T, scene, 22, [-4, 3, 1, 6, -2, 3.5]);
      KC.shadows(scene, room.noCast);
      S.v = new T.Vector3(); S.v2 = new T.Vector3();
      return S;
    },
    update(t, S, { camera }) {
      VE.camAt(CAM, t, camera, 0.12);
      const v = S.v;
      const pop = (o, a, b, s, dur) => { const k = eb(ph(t, a, a + (dur || 0.35))) * (1 - ph(t, b - 0.3, b)); o.visible = k > 0.01; if (o.visible) o.scale.setScalar((s == null ? o.userData.s0 : s) * Math.max(0.001, k)); return k; };
      const popL = (l, a, b, k0) => { const k = eb(ph(t, a, a + 0.3)) * (1 - ph(t, b - 0.25, b)) * (k0 || 1); l.visible = k > 0.01; if (l.visible) { const bs = l.userData.base; l.scale.set(bs[0] * k, bs[1] * k, 1); } return k; };
      const headW = (ch, dy) => { ch.userData.head.getWorldPosition(v); v.y += dy == null ? 1.25 : dy; return v; };
      const over = (l, ch, a, b, dy, dx) => { if (!win(t, a, b)) { l.visible = false; return; } headW(ch, dy); l.position.set(v.x + (dx || 0), v.y + 0.06 * Math.sin(t * 2.4), v.z); popL(l, a, b); };
      const face = (ch, tx, tz, k) => { const a = Math.atan2(tx - ch.position.x, tz - ch.position.z), c = Math.atan2(camera.position.x - ch.position.x, camera.position.z - ch.position.z); let d = c - a; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; ch.rotation.y = a + d * (k == null ? 0.35 : k); };
      const walk = (ch, keys) => { // keys [[t,x,z]] in yard coords
        let i = 0; while (i < keys.length - 1 && t > keys[i + 1][0]) i++;
        const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)], u = b === a ? 0 : ez(ph(t, a[0], b[0])), mv = u > 0 && u < 1 && (a[1] !== b[1] || a[2] !== b[2]);
        ch.position.set(VX + U.lerp(a[1], b[1], u), mv ? 0.07 * Math.abs(Math.sin(t * 9)) : 0, U.lerp(a[2], b[2], u));
        if (mv) ch.rotation.y = Math.atan2(b[1] - a[1], b[2] - a[2]); return mv; };
      const yard = inYard(t);

      /* ---- night lighting (h2) ---- */
      const night = ph(t, A('h2') - 0.2, A('h2') + 0.5) * (1 - ph(t, E('h2') - 0.4, E('h2')));
      S.lights.forEach(([l, i0]) => (l.intensity = i0 * (1 - 0.62 * night)));
      S.moon.visible = night > 0.05; S.blanket.visible = night > 0.5;

      /* ---- ROOM: girl + phone ---- */
      const G = S.girl, gu = G.userData, ch4 = t >= IRIS2;
      const lying = night > 0.5;
      if (!yard) {
        G.visible = true;
        if (lying) { G.position.set(3.1, 2.12, 1.02); G.rotation.set(-PI / 2, 0, 0); }
        else { G.rotation.set(0, 0, 0); G.position.set(ch4 ? 0.2 : 0.4, 0, ch4 ? 1.0 : 1.2); G.rotation.y = 0.5; }
        let ex = 'happy';
        if (t < A('h1')) ex = 'worried'; else if (t < A('h1') + 2.6) ex = 'happy'; else if (t < A('h1') + 3.2) ex = 'giggle'; else if (t < E('h3')) ex = t < A('h2') - 0.4 && t > A('h1') + 3.2 ? 'worried' : lying ? 'worried' : 'sleepy';
        if (t >= A('h3') && t < E('h3')) ex = 'worried';
        if (t >= A('h4')) ex = 'happy';
        if (ch4) { ex = 'happy'; if (win(t, A('c4c'), A('c4c') + 1.6)) ex = 'worried'; if (win(t, A('c4d') + 1.0, A('c4d') + 2.4)) ex = 'angry'; if (win(t, A('c4e'), E('c4e'))) ex = 'giggle'; if (t >= A('recap')) ex = 'giggle'; }
        gu.setExpr(ex); gu.tick(t, { wave: t >= A('ask') + 1.0 && t < A('ask') + 4.0 });
        // phone pose (except while waving/sorting gestures)
        const holdPhone = t < A('h3') || (t >= A('h3') && t < A('h4') + 1.0) || win(t, A('c4a'), A('c4d') + 0.9) || win(t, A('c4e'), E('c4f'));
        S.phone.visible = holdPhone && !yard;
        if (S.phone.visible) {
          headW(G, 0);
          if (lying) { S.phone.position.set(v.x + 0.85, v.y + 0.9, v.z + 0.7); S.phone.lookAt(v); S.phoneLight.position.copy(S.phone.position); }
          else { const fx = Math.sin(G.rotation.y), fz = Math.cos(G.rotation.y); S.phone.position.set(v.x + fx * 0.95, v.y - 0.45, v.z + fz * 0.95); S.phone.lookAt(v.x, v.y - 0.1, v.z); }
          if (!lying) { gu['arm-1'].rotation.x = -1.05; gu.arm1.rotation.x = -1.05; gu['arm-1'].rotation.z = -0.2; gu.arm1.rotation.z = 0.2; }
        }
        S.phoneLight.intensity = lying ? 1.4 * night : 0;
        if (win(t, A('c4d') + 1.0, A('c4d') + 3.0)) { gu.arm1.rotation.x = -1.5; gu.arm1.rotation.z = 0.25; } // palm out: ไม่รับ
        if (win(t, A('e1'), E('e1'))) { gu.arm1.rotation.z = 0.35; gu['arm-1'].rotation.z = -0.35; }
      } else G.visible = false;
      S.lead = yard ? S.lead : G;

      // praise + hate bubbles (cover/h1), hate alone at night
      S.praise.forEach((l, i) => {
        const a = A('h1') + 0.25 + i * 0.2, b = A('h2') - 0.3, on = t < b && !yard && (t >= A('h1') || (i > 0 && i < 4));
        if (!on) { l.visible = false; return; } const p = l.userData.p; l.position.set(0.4 + p[0], p[1] + 0.08 * Math.sin(t * 2 + i), 1.2 + p[2]);
        if (t < A('h1')) { l.visible = true; const bs = l.userData.base; l.scale.set(bs[0], bs[1], 1); } else popL(l, a, b);
      });
      { const h = S.hate; h.visible = false;
        if (t < A('h1') + 3.0) { h.position.set(0.5, 3.15 + 0.06 * Math.sin(t * 3), 1.6); popL(h, t < A('h1') ? -1 : A('h1') + 2.6, A('h2') - 0.3, t < A('h1') ? 1.25 : 1.0); if (t < A('h1')) { h.visible = true; const bs = h.userData.base; h.scale.set(bs[0] * 1.25, bs[1] * 1.25, 1); } }
        if (win(t, A('h1') + 3.0, A('h2') - 0.3)) { h.position.set(0.55, 2.95, 1.7); popL(h, A('h1') + 2.6, A('h2') - 0.3, 1.35 + 0.1 * Math.sin(t * 6)); }
        if (win(t, A('h2'), E('h2'))) { h.position.set(3.7, 3.5 + 0.05 * Math.sin(t * 2), 1.6); popL(h, A('h2') + 0.6, E('h2'), 1.1 + 0.25 * ph(t, A('h2'), E('h2'))); }
        if (win(t, A('h3'), E('h3'))) { h.position.set(-0.9, 3.9, 1.0); popL(h, A('h3') + 0.2, E('h3'), 0.85); } }
      // leaf gauge object
      { const on = win(t, A('h3'), A('h4') + 1.6); S.leaf.visible = on; if (on) { const k = eb(ph(t, A('h3'), A('h3') + 0.4)); S.leaf.scale.setScalar(k * 1.1); S.leaf.position.set(1.9 + 0.15 * Math.sin(t * 5), 2.3 + 0.12 * Math.sin(t * 3.1), 1.5); S.leaf.rotation.set(0.2 * Math.sin(t * 7), 0.3, 0.5 * Math.sin(t * 9)); } }
      // ch4 baskets + sorting
      { const a = A('c4b') - 0.4, b = E('c4d') + 0.4; pop(S.basket1, a, b); pop(S.basket2, a + 0.2, b);
        [[S.bTag1, S.basket1], [S.bTag2, S.basket2]].forEach(([l, bk]) => { if (!win(t, a + 0.3, b)) { l.visible = false; return; } l.position.set(bk.position.x, 1.45, bk.position.z); popL(l, a + 0.3, b); });
        const fly = (l, a0, a1, b1, to, end) => { if (!win(t, a0, end)) { l.visible = false; return; } headW(G, 0); const s = [v.x - 0.5, v.y + 1.1, v.z + 0.5], u = ez(ph(t, a1, b1));
          l.position.set(U.lerp(s[0], to[0], u), U.lerp(s[1], to[1], u) + Math.sin(u * PI) * 0.9, U.lerp(s[2], to[2], u)); popL(l, a0, end, 1 - 0.65 * u); };
        fly(S.cm1, A('c4b') + 0.3, A('c4b') + 2.4, A('c4b') + 3.6, [-3.1, 0.9, 0.9], A('c4b') + 3.9);
        fly(S.cm2, A('c4c') + 0.3, A('c4c') + 2.2, A('c4c') + 3.4, [-0.7, 0.9, 3.3], A('c4c') + 3.7);
        over(S.reply, G, A('c4c') + 3.2, E('c4c'), 1.2, 0.4);
        // hate comes in, bounces off the open palm, drifts away
        if (win(t, A('c4d') + 0.2, E('c4d'))) { const u = ph(t, A('c4d') + 0.2, A('c4d') + 1.3), w = ph(t, A('c4d') + 1.6, E('c4d') - 0.2); headW(G, 0);
          const sx = 4.0, sy = 4.6, sz = 3.0, hx = v.x + 1.4, hy = v.y + 0.5, hz = v.z + 1.2;
          S.hate2.position.set(U.lerp(sx, hx, eo(u)) + w * 3.5, U.lerp(sy, hy, eo(u)) + w * 2.8 + 0.4 * Math.sin(w * PI), U.lerp(sz, hz, eo(u)) - w * 2);
          popL(S.hate2, A('c4d') + 0.2, E('c4d'), 1 - 0.7 * w); } else S.hate2.visible = false;
        over(S.no, G, A('c4d') + 1.1, A('c4d') + 3.4, 1.25, -0.5); }
      // ending: rock + wind leaves
      pop(S.rock, A('e1') + 0.3, A('ask') + 0.2, 1, 0.6);
      S.windLeaves.forEach((l, i) => { const a = A('e1') + 0.6 + i * 0.45, u = ph(t, a, a + 2.8); l.visible = u > 0 && u < 1; if (!l.visible) return; l.position.set(4.5 - u * 9.5, 3.2 + i * 0.25 + 0.4 * Math.sin(u * 9 + i), 2.8 - i * 0.2); l.rotation.set(u * 6 + i, u * 4, u * 8); });
      KC.sparkAt(S.sparkR, t, win(t, A('e1'), A('ask')) ? 0.8 : 0);

      /* ---- TEMPLE YARD ---- */
      const vis = (o, on) => { o.visible = on; };
      // Atula + friends: ch1 only
      const ch1 = win(t, A('k1') - 0.5, E('c1j'));
      const FM = { in: [[0.6, 5.2], [-0.4, 5.9], [1.6, 5.9], [0.6, 6.5]], R: [[-2.2, -0.6], [-1.3, -1.4], [-1.3, 0.2], [-0.4, -0.6]], S: [[1.7, -0.4], [0.8, -1.2], [0.8, 0.4], [-0.1, -0.4]],
        A: [[3.2, 2.4], [2.4, 1.6], [2.3, 3.1], [1.5, 2.3]], Bd: [[-0.6, 1.4], [-2.0, 1.8], [0.8, 1.8], [-0.6, 2.7]] };
      const gKeys = (i) => { const f = (k) => FM[k][i]; return [[A('k1'), ...f('in')], [A('c1a') + 0.3, ...f('in')], [A('c1b'), ...f('R')], [A('c1d') - 0.6, ...f('R')], [A('c1d') + 0.5, ...f('S')],
        [A('c1e') - 0.4, ...f('S')], [A('c1e') + 0.4, ...f('A')], [A('c1g') - 0.2, ...f('A')], [A('c1g') + 1.0, ...f('Bd')]]; };
      [S.atula].concat(S.fol).forEach((ch, i) => {
        vis(ch, ch1); if (!ch1) return; const mv = walk(ch, gKeys(i));
        let tx = VX - 3.9, tz = -0.9; if (t >= A('c1d') - 0.6) { tx = VX + 3.4; tz = -0.6; } if (t >= A('c1e') - 0.4) { tx = VX + 4.8; tz = 2.3; } if (t >= A('c1f')) { tx = camera.position.x; tz = camera.position.z; } if (t >= A('c1g') - 0.2) { tx = VX - 0.6; tz = -1.8; }
        if (!mv) face(ch, tx, tz, 0.35);
        const u = ch.userData; let ex = 'happy';
        if (win(t, A('c1c'), A('c1d') - 0.4) || win(t, A('c1d') + 2.4, A('c1e') - 0.2) || win(t, A('c1e') + 2.6, A('c1f'))) ex = i === 0 ? 'angry' : 'worried';
        if (win(t, A('c1d') + 1.2, A('c1d') + 3.6) && i > 0) ex = 'sleepy';
        if (win(t, A('c1g'), E('c1i'))) ex = t > A('c1h') + 1.5 ? 'happy' : 'worried';
        u.setExpr(ex); u.tick(t + i * 0.7);
      });
      vis(S.revata, win(t, A('c1b') - 0.3, E('c1f'))); if (ch1) { S.revata.rotation.y = 1.1; S.revata.userData.setExpr('sleepy'); S.revata.userData.tick(t); S.revata.userData.arm1.rotation.z = 0.15; S.revata.userData['arm-1'].rotation.z = -0.15; }
      const sariOn = win(t, A('c1d') - 0.4, E('c1f')) || win(t, A('k3') - 0.5, E('c3h'));
      vis(S.sari, sariOn); if (sariOn) { const su = S.sari.userData;
        if (t < A('k2')) { S.sari.position.set(VX + 3.4, 0, -0.6); S.sari.rotation.y = -1.0; su.setExpr('happy'); su.tick(t, { wave: win(t, A('c1d') + 0.3, A('c1d') + 3.4) }); }
        else { S.sari.position.set(VX - 1.4, 0, 0.4); face(S.sari, VX + 1.4, 0.4, 0.45); su.setExpr(win(t, A('c3c'), E('c3c')) ? 'worried' : 'happy'); su.tick(t);
          if (win(t, A('c3c') + 0.2, E('c3c'))) { su.arm1.rotation.x = -1.4; su.arm1.rotation.z = 0.3 + 0.1 * Math.sin(t * 6); } } }
      const anOn = win(t, A('c1e') - 0.3, E('c1f')); vis(S.ananda, anOn); if (anOn) { S.ananda.rotation.y = -1.1; S.ananda.userData.setExpr('happy'); S.ananda.userData.tick(t); }
      // Buddha + lotus
      const budOn = win(t, A('c1g'), E('c2j') + 0.4) || win(t, A('c3f'), E('c3h'));
      { const a = t < E('c2j') + 0.4 ? A('c1g') : A('c3f'), b = t < E('c2j') + 0.4 ? E('c2j') + 0.4 : E('c3h');
        if (budOn) { const k = pop(S.bud, a, b, S.bud.userData.s0, 0.6); S.bud.position.y = 0.42; face(S.bud, t < A('k3') ? VX + 2.4 : VX, t < A('k3') ? -1.3 : 1.5, 0.45); S.bud.userData.setExpr(win(t, A('c2b'), E('c2b')) ? 'sleepy' : 'happy'); S.bud.userData.tick(t); S.bud.userData.halo.rotation.z = t * 0.2; }
        else S.bud.visible = false; S.lotus.visible = true; }
      // Brahmin (c1j - c2i), monk version after
      const brOn = win(t, A('c1j'), A('c2i') + 1.6), bmOn = win(t, A('c2i') + 1.4, E('c2j'));
      vis(S.brah, brOn); if (brOn) { const bu = S.brah.userData;
        const mv = walk(S.brah, [[A('c1j') + 0.2, 7.2, 0.6], [A('c1j') + 2.6, 3.8, -0.4], [A('k2') + 0.6, 3.8, -0.4], [A('c2a') + 1.2, 2.4, -1.3]]);
        if (!mv) face(S.brah, VX - 0.6, -1.8, 0.45);
        let ex = 'angry'; if (t >= A('c2c')) ex = 'worried'; if (win(t, A('c2d'), E('c2d')) || win(t, A('c2f'), E('c2f'))) ex = 'happy'; if (t >= A('c2g')) ex = 'worried'; if (t >= A('c2h') + 2.4) ex = 'happy';
        bu.setExpr(ex); bu.tick(t, { wave: win(t, A('c2b'), E('c2b')) });
        if (win(t, A('c2b'), E('c2b'))) { bu['arm-1'].rotation.z = -(2.2 + 0.4 * Math.sin(t * 10)); S.brah.position.y = 0.06 * Math.abs(Math.sin(t * 7)); }
        if (win(t, A('c2g') + 1.4, A('c2h') + 2.4)) { bu['arm-1'].rotation.x = -1.2; bu.arm1.rotation.x = -1.2; }
        if (t > A('c2i') + 1.2) S.brah.scale.setScalar(S.brah.userData.s0 * (1 - ph(t, A('c2i') + 1.2, A('c2i') + 1.6)) + 0.001); else S.brah.scale.setScalar(S.brah.userData.s0); }
      vis(S.brahMonk, bmOn); if (bmOn) { pop(S.brahMonk, A('c2i') + 1.4, E('c2j') + 0.3, S.brahMonk.userData.s0, 0.5); face(S.brahMonk, VX - 0.6, -1.8, 0.45); S.brahMonk.userData.setExpr('happy'); S.brahMonk.userData.tick(t); }
      // tray: appears in c2d, hovers, flies to the brahmin in c2g, gone after c2h
      { const on = win(t, A('c2d') + 0.3, A('c2h') + 2.6); S.tray.visible = on;
        if (on) { const k = eb(ph(t, A('c2d') + 0.3, A('c2d') + 0.8)) * (1 - ph(t, A('c2h') + 2.2, A('c2h') + 2.6)); S.tray.scale.setScalar(Math.max(0.001, k));
          const u = ez(ph(t, A('c2g') + 0.4, A('c2g') + 1.6)); headW(S.brah, -1.05); const hx = v.x + 0.5, hz = v.z + 0.55;
          S.tray.position.set(U.lerp(VX + 0.9, hx, u), U.lerp(2.8, v.y, u) + 0.1 * Math.sin(t * 2.2) * (1 - u) + Math.sin(u * PI) * 1.0, U.lerp(-1.0, hz, u)); S.tray.rotation.y = t * 0.4 * (1 - u); } }
      // Radha
      const raOn = win(t, A('k3') - 0.5, A('c3b') + 3.6), rmOn = win(t, A('c3b') + 3.4, E('c3h'));
      vis(S.radha, raOn); if (raOn) { S.radha.position.set(VX + 1.4, 0, 0.4); face(S.radha, VX - 1.4, 0.4, 0.45); S.radha.userData.setExpr(t < A('c3b') ? 'worried' : 'happy'); S.radha.userData.tick(t);
        if (win(t, A('c3b') + 0.6, A('c3b') + 3.2)) { S.radha.userData['arm-1'].rotation.x = -1.3; S.radha.userData.arm1.rotation.x = -1.3; }
        if (t > A('c3b') + 3.3) S.radha.scale.setScalar(S.radha.userData.s0 * (1 - ph(t, A('c3b') + 3.3, A('c3b') + 3.6)) + 0.001); else S.radha.scale.setScalar(S.radha.userData.s0); }
      vis(S.radhaMonk, rmOn); if (rmOn) { pop(S.radhaMonk, A('c3b') + 3.4, E('c3h') + 0.5, S.radhaMonk.userData.s0, 0.5); S.radhaMonk.position.set(VX + 1.4, 0, 0.4); face(S.radhaMonk, VX - 1.4, 0.4, 0.45);
        S.radhaMonk.userData.setExpr(win(t, A('c3c'), A('c3c') + 1.4) ? 'worried' : win(t, A('c3d'), E('c3e')) ? 'giggle' : 'happy'); S.radhaMonk.userData.tick(t); }
      { const on = win(t, A('c3b') + 0.6, A('c3b') + 3.2); S.spoon.visible = on; if (on) { headW(S.radha, -1.0); S.spoon.position.set(v.x - 0.55, v.y, v.z + 0.15); S.spoon.scale.setScalar(eb(ph(t, A('c3b') + 0.6, A('c3b') + 0.9))); } }
      // map + chest
      { const on = win(t, A('c3d') + 0.4, A('c3e') + 1.2); S.map.visible = on; if (on) { const k = eb(ph(t, A('c3d') + 0.4, A('c3d') + 1.0)) * (1 - ph(t, A('c3e') + 0.8, A('c3e') + 1.2)); S.map.scale.setScalar(Math.max(0.001, k) * 1.35);
        S.map.position.set(VX, 4.6 + 0.1 * Math.sin(t * 2), 1.0); S.map.lookAt(camera.position); } }
      { const on = win(t, A('c3e') - 0.2, A('c3f') + 1.0); S.chest.visible = on; if (on) { const r = eo(ph(t, A('c3e') - 0.2, A('c3e') + 0.8)); S.chest.position.y = -1.0 + r * 1.0; S.chest.userData.lid.rotation.x = -1.7 * eb(ph(t, A('c3e') + 1.2, A('c3e') + 1.8)); S.chest.scale.setScalar(1.45 * (1 - ph(t, A('c3f') + 0.6, A('c3f') + 1.0)) + 0.001); } }
      // labels & speech bubbles in the yard
      if (yard) {
        over(S.yLbl.atula, S.atula, A('c1a') + 0.6, A('c1b'), 1.05);
        over(S.yLbl.revata, S.revata, A('c1b') + 0.4, E('c1c'), 1.05);
        over(S.yLbl.sari, S.sari, ch1 ? A('c1d') + 0.4 : A('c3b') + 0.2, ch1 ? E('c1d') : A('c3c'), 1.05);
        over(S.yLbl.ananda, S.ananda, A('c1e') + 0.3, E('c1e'), 1.05);
        over(S.yLbl.brah, S.brah, A('c2a') + 0.4, A('c2b'), 1.05);
        over(S.yLbl.radha, S.radha, A('c3a') + 0.4, A('c3b'), 1.05);
        over(S.bub.silent, S.atula, A('c1c') + 0.3, E('c1c'), 1.2);
        over(S.bub.zz, S.fol[1], A('c1d') + 1.4, A('c1d') + 4.0, 1.15);
        over(S.bub.long, S.atula, A('c1d') + 2.4, E('c1d') + 0.3, 1.2);
        over(S.bub.short, S.atula, A('c1e') + 2.6, E('c1e'), 1.2);
        [S.revata, S.sari, S.ananda].forEach((m, i) => over(S.blame[i], m, A('c1f') + 0.3 + i * 0.5, E('c1f'), 1.15));
        over(S.bub.swear, S.brah, A('c1j') + 2.2, E('c1j'), 1.2);
        over(S.bub.swear2, S.brah, A('c2b') + 0.2, A('c2b') + 2.4, 1.25); over(S.bub.swear, S.brah, A('c2b') + 2.4, E('c2b'), 1.25);
        over(S.bub.guest, S.bud, A('c2c') + 1.4, E('c2c'), 1.3, 0.9);
        over(S.bub.have, S.brah, A('c2d') + 0.3, E('c2d'), 1.2);
        over(S.bub.whose, S.bud, A('c2e') + 0.4, E('c2e'), 1.3, 0.9);
        over(S.bub.mine, S.brah, A('c2f') + 0.3, E('c2f'), 1.2);
        over(S.bub.notTake, S.bud, A('c2g') + 0.1, A('c2g') + 3.6, 1.3, 0.9);
        over(S.bub.rice, S.radha, A('c3b') + 0.8, A('c3b') + 3.2, 1.2);
        over(S.bub.fix1, S.sari, A('c3c') + 0.5, A('c3c') + 2.8, 1.15); over(S.bub.fix2, S.sari, A('c3c') + 2.9, E('c3c'), 1.15);
        over(S.bub.thanks, S.radhaMonk, A('c3d') + 0.4, A('c3d') + 3.0, 1.2);
      } else { Object.values(S.bub).concat(Object.values(S.yLbl), S.blame).forEach((l) => (l.visible = false)); }
      KC.sparkAt(S.spark, t, win(t, A('c1g'), A('c1g') + 2.0) || win(t, A('c2i') + 1.2, A('c2i') + 3.4) || win(t, A('c3e') + 1.2, E('c3e')) || win(t, A('c3f'), A('c3f') + 2.0) ? 0.9 : 0);
      S.cat.rotation.z = 0.04 * Math.sin(t * 1.3); if (night > 0.3) S.cat.position.set(1.6, 0, 2.6); else S.cat.position.set(3.6, 1.45, 1.7);

      /* ---- focus target ---- */
      let lead = G;
      if (yard) {
        lead = S.atula;
        if (win(t, A('c1b'), A('c1c'))) lead = S.revata; if (win(t, A('c1d'), A('c1d') + 2.4)) lead = S.sari; if (win(t, A('c1e'), A('c1e') + 2.4)) lead = S.ananda;
        if (win(t, A('c1g'), E('c1h'))) lead = S.bud; if (t >= A('c1j')) lead = S.brah;
        if (win(t, A('c2c'), A('c2d')) || win(t, A('c2e'), A('c2f')) || win(t, A('c2g'), A('c2g') + 1.4) || win(t, A('c2h'), A('c2i'))) lead = S.bud;
        if (t >= A('c2i') + 1.4) lead = S.brahMonk;
        if (t >= A('k3')) lead = t < A('c3b') + 3.4 ? S.radha : S.radhaMonk; if (win(t, A('c3c'), E('c3c'))) lead = S.sari; if (win(t, A('c3e'), E('c3e'))) lead = S.chest; if (win(t, A('c3f'), E('c3g'))) lead = S.bud;
      }
      S.lead = lead; S.cam = camera;
    },
    bgAt: (t) => { const S = ST; const n = t >= A('h2') - 0.2 && t < E('h2') ? ph(t, A('h2') - 0.2, A('h2') + 0.5) * (1 - ph(t, E('h2') - 0.4, E('h2'))) : 0; return n > 0.5 ? ['#3a4680', '#1f2a58'] : P.sky; },
    trans: [{ t: IRIS1 - 0.5, dur: 1.0, type: 'iris', color: '#fff3e0' }, { t: IRIS2 - 0.5, dur: 1.0, type: 'iris', color: '#fff3e0' }],
    hud(g, t, { W, H }) {
      { const S = ST, cam = S && S.cam; if (cam) { const vv = new THREE.Vector3(), th = Math.tan(cam.fov * Math.PI / 360);
        for (const l of S.hudL) { if (!l.visible) continue; const k = l.scale.x; if (k < 0.02) continue; vv.copy(l.position); const d = vv.distanceTo(cam.position); vv.project(cam); if (vv.z > 1) continue;
          const x = (vv.x + 1) / 2 * W, y = (1 - vv.y) / 2 * H, o = l.o, hp = o.h * H / (2 * d * th) * k, fs = hp / 1.5;
          g.save(); g.font = '800 ' + fs + 'px Kanit,sans-serif'; const tw = g.measureText(l.txt).width, bw = tw + fs * 1.1, bh = hp, tl = o.tail ? fs * 0.4 : 0;
          if (o.bg) { g.fillStyle = o.bg; g.strokeStyle = o.stroke; g.lineWidth = Math.max(2, fs * 0.09); g.beginPath(); g.roundRect(x - bw / 2, y - bh / 2, bw, bh, bh / 2); if (o.tail) { g.moveTo(x - tl, y + bh / 2 - 1); g.lineTo(x, y + bh / 2 + tl); g.lineTo(x + tl, y + bh / 2 - 1); } g.fill(); g.stroke(); }
          else { g.lineJoin = 'round'; g.lineWidth = fs * 0.22; g.strokeStyle = '#fff6e8'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeText(l.txt, x, y); }
          g.fillStyle = o.color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(l.txt, x, y + fs * 0.04); g.restore(); } } }
      const pill = (txt, big, col) => { g.save(); g.font = (big ? '800 40px' : '700 32px') + ' Kanit,sans-serif'; const tw = g.measureText(txt).width, h = big ? 66 : 54, x = W / 2 - tw / 2 - 30, y = 168;
        g.fillStyle = 'rgba(255,248,236,.94)'; g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); g.roundRect(x, y, tw + 60, h, h / 2); g.fill(); g.stroke();
        g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, W / 2, y + h / 2 + 1); g.restore(); };
      const TAGS = [['c1a', 'c1g', 'อรรถกถาธรรมบท · ภาพจำลอง', true, '#b5603a'], ['c1g', 'c1i', 'พระไตรปิฎก · ธรรมบท 227–228', false, '#3f6fb8'],
        ['k2', 'c2j', 'พระไตรปิฎก · อักโกสกสูตร · ภาพจำลอง', false, '#3f6fb8'], ['c3a', 'c3f', 'อรรถกถาธรรมบท · ภาพจำลอง', true, '#b5603a'], ['c3f', 'c3h', 'พระไตรปิฎก · ธรรมบท 76', false, '#3f6fb8'],
        ['c4a', 'c4b', 'พระไตรปิฎก · พรหมชาลสูตร', false, '#3f6fb8'], ['c4e', 'e1', 'เรื่องจริงยุคนี้ · Gilovich et al. 2000', false, GRN], ['e1', 'recap', 'พระไตรปิฎก · ธรรมบท 81', false, '#3f6fb8']];
      for (const [a, b, s, big, c] of TAGS) if (win(t, A(a) + 0.2, A(b))) pill(s, big, c);
      // chapter REC bar
      const CH = [['k1', 'บทที่ 1/4 · ใครๆ ก็โดนติ'], ['k2', 'บทที่ 2/4 · ไม่รับ ก็เป็นของเขา'], ['k3', 'บทที่ 3/4 · คำติ = ขุมทรัพย์'], ['k4', 'บทที่ 4/4 · แยกให้เป็น']];
      if (win(t, A('k1'), E('c4f'))) { let lab = CH[0][1]; CH.forEach(([k, s]) => { if (t >= A(k)) lab = s; }); KC.hudRec(g, t, W, { p: ph(t, A('k1'), E('c4f')), label: lab, blink: true }); }
      // heart gauge: leaf <-> rock
      if (win(t, A('h3') + 0.3, E('ask'))) {
        const LV = [[A('h3'), 0.06], [A('c1i'), 0.06], [A('c1i') + 1.6, 0.3], [A('c2h'), 0.3], [A('c2h') + 1.6, 0.55], [A('c3g'), 0.55], [A('c3g') + 1.6, 0.78], [A('e1'), 0.78], [A('e1') + 2.0, 1.0]];
        let lv = LV[0][1]; for (let i = 0; i < LV.length - 1; i++) if (t >= LV[i][0]) lv = U.lerp(LV[i][1], LV[i + 1][1], ez(ph(t, LV[i][0], LV[i + 1][0])));
        const x0 = 150, x1 = W - 250, y = 1330, a = ph(t, A('h3') + 0.3, A('h3') + 0.7) * (1 - ph(t, E('ask') - 0.4, E('ask')));
        g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(255,248,236,.92)'; g.beginPath(); g.roundRect(56, y - 66, W - 56 - 150, 132, 28); g.fill();
        g.font = '800 30px Kanit,sans-serif'; g.textBaseline = 'middle'; g.fillStyle = '#5a4034'; g.textAlign = 'left'; g.fillText('ใจตอนนี้', 84, y - 38);
        g.font = '600 26px Kanit,sans-serif'; g.textAlign = 'center'; g.fillStyle = lv < 0.5 ? '#5a8a3a' : 'rgba(90,64,52,.45)'; g.fillText('ใบไม้ ไหวตามลม', x0 + 80, y + 40); g.fillStyle = lv > 0.5 ? '#6a625c' : 'rgba(90,64,52,.45)'; g.fillText('ภูเขาหิน ไม่หวั่นไหว', x1 - 100, y + 40);
        const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, '#b6e38a'); gr.addColorStop(1, '#b9b2ab'); g.fillStyle = gr; g.beginPath(); g.roundRect(x0, y - 9, x1 - x0, 18, 9); g.fill();
        // leaf icon
        g.save(); g.translate(x0 - 40, y); g.rotate(0.6 + 0.25 * Math.sin(t * 8) * (1 - lv)); g.fillStyle = '#7cc95c'; g.beginPath(); g.moveTo(0, -24); g.quadraticCurveTo(20, 0, 0, 24); g.quadraticCurveTo(-20, 0, 0, -24); g.fill(); g.restore();
        // rock icon
        g.fillStyle = '#9d958e'; g.beginPath(); g.ellipse(x1 + 44, y + 4, 30, 22, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#b9b2ab'; g.beginPath(); g.ellipse(x1 + 38, y - 2, 18, 12, -0.3, 0, Math.PI * 2); g.fill();
        const mx = x0 + (x1 - x0) * lv + (1 - lv) * 16 * Math.sin(t * 9); g.fillStyle = O; g.beginPath(); g.arc(mx, y, 20, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#fff6e8'; g.lineWidth = 6; g.stroke();
        g.restore();
      }
      // spotlight effect bars
      if (win(t, A('c4e') + 0.6, E('c4e'))) {
        const a = ph(t, A('c4e') + 0.6, A('c4e') + 1.0) * (1 - ph(t, E('c4e') - 0.3, E('c4e'))), y0 = 960; g.save(); g.globalAlpha = a;
        g.fillStyle = 'rgba(255,248,236,.95)'; g.beginPath(); g.roundRect(70, y0, W - 220, 280, 30); g.fill();
        const rows = [['เจ้าตัวเดาว่า คนจะสังเกต', 0.5, O, A('c4e') + 1.0], ['คนที่สังเกตจริงๆ', 0.23, GRN, A('c4e') + 2.6]];
        rows.forEach(([s, p, c, a0], i) => { const yy = y0 + 70 + i * 120, u = eo(ph(t, a0, a0 + 1.0)), bw = (W - 520) * p * u;
          g.font = '700 32px Kanit,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#5a4034'; g.fillText(s, 110, yy - 22);
          g.fillStyle = 'rgba(122,74,50,.12)'; g.beginPath(); g.roundRect(110, yy + 10, W - 520, 34, 17); g.fill(); g.fillStyle = c; g.beginPath(); g.roundRect(110, yy + 10, Math.max(34, bw), 34, 17); g.fill();
          g.font = '800 56px Kanit,sans-serif'; g.fillStyle = c; g.fillText(Math.round(p * 100 * u) + '%', 110 + (W - 520) + 24, yy + 26); });
        g.restore();
      }
      // recap panel
      if (win(t, A('recap') + 0.3, E('recap'))) {
        const a = ph(t, A('recap') + 0.3, A('recap') + 0.7) * (1 - ph(t, E('recap') - 0.3, E('recap'))), y0 = 520; g.save(); g.globalAlpha = a;
        g.fillStyle = 'rgba(255,248,236,.95)'; g.beginPath(); g.roundRect(70, y0, W - 220, 720, 34); g.fill();
        const R = [['ใครๆ ก็โดนติ', 'โดนติ ไม่ได้แปลว่าผิด'], ['คำด่า ไม่รับ', 'ก็ยังเป็นของคนด่า'], ['คำติที่จริง', '= แผนที่ขุมทรัพย์'], ['แยกให้เป็น', 'ติจริงเก็บ · ไม่จริงชี้แจง · ด่าล้วนไม่รับ']];
        R.forEach(([h, s], i) => { const a0 = A('recap') + 0.7 + i * 0.9, k = eb(ph(t, a0, a0 + 0.35)); if (k <= 0) return; const yy = y0 + 95 + i * 170; g.save(); g.globalAlpha = a * Math.min(1, k);
          g.fillStyle = O; g.beginPath(); g.roundRect(110, yy - 44, 88, 88, 22); g.fill(); g.font = '800 56px Kanit,sans-serif'; g.fillStyle = '#fff6e8'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), 154, yy + 2);
          g.textAlign = 'left'; g.font = '800 52px Kanit,sans-serif'; g.fillStyle = O; g.fillText(h, 230, yy - 18); g.font = '600 34px Kanit,sans-serif'; g.fillStyle = BR; g.fillText(s, 230, yy + 34); g.restore(); });
        g.restore();
      }
    },
    caps: [
      { t0: 0, t1: E('cover') - 0.1, y: 320, instant: true, lines: [[150, ['ไม่กลัว', O]], [150, ['โดนตำหนิ', O]], [58, ['โดนด่า ต้อง "รับ" ไหม?', BR, 600]]] },
      ...[
        ['h1', [[84, ['โพสต์คลิปเต้นครั้งแรก', O]], [56, ['คนชม 99 คอมเมนต์ · ด่าแค่ 1', BR, 600]]]],
        ['h2', [[96, ['ตี 2 ยังไม่หลับ', O]], [56, ['คิดวนแต่คอมเมนต์เดียวนั้น', BR, 600]]]],
        ['h3', [[86, ['ใจตอนนี้ = ใบไม้', O]], [56, ['ลมพัดนิดเดียว ก็ไหวทั้งต้น', BR, 600]]]],
        ['h4', [[82, ['2,500 กว่าปีก่อน', O]], [56, ['พระพุทธเจ้าก็เคยโดนด่าต่อหน้า', BR, 600]], [56, ['และตอบกลับ แค่ประโยคเดียว...', BR, 600]]]],
        ['k1', [[60, ['บทที่ 1', BR, 600]], [104, ['ใครๆ ก็โดนติ', O]]]],
        ['c1a', [[80, ['อตุละ ชาวเมืองสาวัตถี', O]], [56, ['พาเพื่อน 500 คน ไปฟังธรรมที่วัด', BR, 600]]]],
        ['c1b', [[84, ['ไปหาพระเรวตะก่อน', O]], [56, ['ท่านชอบความสงบ นั่งเงียบ ไม่พูดเลย', BR, 600]]]],
        ['c1c', [[84, ['อตุละไม่พอใจ', O]], [56, ['"นั่งเงียบแบบนี้ ไม่ได้เรื่อง!"', BR, 600]]]],
        ['c1d', [[84, ['ไปหาพระสารีบุตร', O]], [56, ['ท่านแสดงธรรมยาว ลึกมาก... "ยาวไป!"', BR, 600]]]],
        ['c1e', [[84, ['ไปหาพระอานนท์', O]], [56, ['ท่านพูดสั้นๆ กระชับ... "สั้นไป!"', BR, 600]]]],
        ['c1f', [[80, ['เงียบก็โดน ยาวก็โดน', O]], [80, ['สั้นก็โดน!', O]], [54, ['ไม่มีแบบไหนรอดเลย', BR, 600]]]],
        ['c1g', [[80, ['พระพุทธเจ้าตรัสว่า', O]], [56, ['เรื่องนี้มีมาแต่โบราณ ไม่ใช่เพิ่งมีวันนี้', BR, 600]]]],
        ['c1h', [[80, ['ไม่มีใครในโลก', O]], [80, ['ที่ไม่ถูกนินทา', O]], [52, ['คนที่ถูกติล้วนๆ หรือชมล้วนๆ', BR, 600]], [52, ['ไม่เคยมี ไม่มี และจะไม่มี', BR, 600]]]],
        ['c1i', [[82, ['โดนติ ไม่ได้แปลว่าผิด', O]], [56, ['ขนาดพระเถระผู้ใหญ่ ยังโดนเลย', BR, 600]]]],
        ['c1j', [[82, ['แต่ถ้ามีคนมาด่า', O]], [82, ['ถึงหน้าเลยล่ะ?', O]]]],
        ['k2', [[60, ['บทที่ 2', BR, 600]], [88, ['ไม่รับ ก็ยังเป็นของเขา', O]]]],
        ['c2a', [[80, ['พราหมณ์คนหนึ่ง โกรธจัด', O]], [52, ['เพราะคนตระกูลเดียวกัน ไปบวชกับพระพุทธเจ้า', BR, 600]]]],
        ['c2b', [[84, ['เดินมาด่าต่อหน้า', O]], [56, ['คำหยาบเต็มปาก ไม่ยั้งเลย', BR, 600]]]],
        ['c2c', [[82, ['พระองค์ฟังจนจบ', O]], [56, ['แล้วถามเบาๆ ว่า "บ้านท่านมีแขกมาไหม?"', BR, 600]]]],
        ['c2d', [[84, ['"มีสิ"', O]], [56, ['"ข้าก็จัดอาหารเลี้ยงแขก"', BR, 600]]]],
        ['c2e', [[80, ['"ถ้าแขกไม่รับประทาน', O]], [80, ['อาหารนั้นเป็นของใคร?"', O]]]],
        ['c2f', [[86, ['"ก็เป็นของข้าสิ"', O]], [56, ['พราหมณ์ตอบทันที', BR, 600]]]],
        ['c2g', [[80, ['"คำด่าของท่าน', O]], [80, ['เราไม่รับ', O]], [80, ['มันจึงเป็นของท่าน"', O]]]],
        ['c2h', [[76, ['ด่าตอบ = กินข้าวร่วมวง', O]], [56, ['ไม่โกรธตอบ = ชนะศึกที่ชนะยาก', BR, 600]]]],
        ['c2i', [[80, ['ตอนจบ พราหมณ์คนนั้น', O]], [80, ['ขอบวชเสียเอง', O]], [54, ['ไม่นานก็บรรลุเป็นพระอรหันต์', BR, 600]]]],
        ['c2j', [[80, ['คำด่ามั่วๆ ไม่รับก็จบ', O]], [80, ['แต่ถ้าคำติ "ถูก" ล่ะ?', O]]]],
        ['k3', [[60, ['บทที่ 3', BR, 600]], [96, ['คำติ = ขุมทรัพย์', O]]]],
        ['c3a', [[80, ['ราธะ พราหมณ์แก่ยากจน', O]], [52, ['อยู่ช่วยงานในวัด อยากบวช แต่ไม่มีใครรับ', BR, 600]]]],
        ['c3b', [[80, ['พระสารีบุตรจำได้', O]], [54, ['ราธะเคยใส่บาตรท่าน แค่ข้าวทัพพีเดียว', BR, 600]], [54, ['ท่านจึงรับบวชให้', BR, 600]]]],
        ['c3c', [[80, ['ท่านเตือนราธะบ่อยมาก', O]], [56, ['ผิดตรงไหน บอกตรงนั้น', BR, 600]]]],
        ['c3d', [[80, ['ราธะไม่โกรธ กลับดีใจ', O]], [56, ['ทำตามทุกคำเตือน', BR, 600]]]],
        ['c3e', [[84, ['ไม่กี่วันต่อมา', O]], [56, ['ราธะบรรลุเป็นพระอรหันต์', BR, 600]]]],
        ['c3f', [[54, ['พระพุทธเจ้าตรัสว่า', BR, 600]], [82, ['คนชี้โทษเรา', O]], [82, ['= คนบอกขุมทรัพย์', O]]]],
        ['c3g', [[82, ['คบคนแบบนี้', O]], [56, ['มีแต่ดีขึ้น ไม่มีเลวลง', BR, 600]]]],
        ['c3h', [[76, ['แล้วคอมเมนต์ในมือถือล่ะ?', O]], [56, ['อันไหนติจริง อันไหนแค่ด่า?', BR, 600]]]],
        ['k4', [[60, ['บทที่ 4', BR, 600]], [104, ['แยกให้เป็น', O]]]],
        ['c4a', [[54, ['พระพุทธเจ้าสอนภิกษุว่า', BR, 600]], [82, ['อย่าเพิ่งโกรธ', O]], [52, ['ถ้าโกรธ จะดูไม่ออกว่าเขาพูดจริงหรือไม่จริง', BR, 600]]]],
        ['c4b', [[80, ['ติจริง → เก็บไว้แก้', O]], [54, ['"ท่อนท้ายช้าไปนิด" ...จริงแฮะ', BR, 600]]]],
        ['c4c', [[80, ['ไม่จริง → ชี้แจงสั้นๆ', O]], [54, ['อะไรไม่จริง ก็บอกว่าไม่จริง', BR, 600]]]],
        ['c4d', [[80, ['ด่าล้วนๆ → ไม่รับ', O]], [54, ['ปล่อยให้เป็นของคนด่าไป', BR, 600]]]],
        ['c4e', [[54, ['งานวิจัย Cornell ปี 2000', BR, 600]], [76, ['ใส่เสื้อน่าอายเข้าห้อง', O]], [52, ['เจ้าตัวเดาว่าคนจะสังเกตครึ่งห้อง', BR, 600]]]],
        ['c4f', [[80, ['คนอื่นสนใจเรา', O]], [80, ['น้อยกว่าที่คิด', O]], [54, ['คอมเมนต์ด่า 1 อัน ก็เหมือนกัน', BR, 600]]]],
        ['e1', [[54, ['พระพุทธเจ้าตรัสว่า', BR, 600]], [78, ['ภูเขาหิน ไม่ไหวเพราะลม', O]], [52, ['บัณฑิตก็ไม่หวั่นไหว เพราะนินทาหรือคำชม', BR, 600]]]],
        ['recap', [[84, ['สรุป 4 ข้อ', O]]]],
        ['ask', [[80, ['คำติครั้งไหน', O]], [80, ['ทำให้คุณเก่งขึ้น?', O]], [48, ['เล่าในคอมเมนต์ หรือตอบเลข 1–4 ข้อที่ใช้บ่อยสุด', BR, 600]],
          [30, ['ที่มา: ธรรมบท 76, 81, 227–228 · อักโกสกสูตร (สํ.ส.) · พรหมชาลสูตร (ที.สี.)', BR, 600]], [30, ['อรรถกถาธรรมบท · Gilovich, Medvec & Savitsky 2000', BR, 600]]]],
      ].map(([id, lines]) => ({ t0: A(id) + 0.15, t1: E(id) - 0.12, y: id === 'recap' ? 330 : 300, lines })),
    ],
    audio: [
      [0.15, 'chime'], [A('h1') + 0.2, 'soft'], ...PRAISE.map((_, i) => [A('h1') + 0.25 + i * 0.2, 'pop']), [A('h1') + 2.6, 'boing'], [A('h1') + 3.0, 'tok'],
      [A('h2'), 'glide', { dur: 1.0 }], [A('h2') + 1.0, 'tok'], [A('h2') + 2.6, 'tok'], [A('h3') + 0.3, 'soft'], [A('h3') + 0.6, 'bubble'], [A('h4') + 0.4, 'glide', { dur: 1.6 }], [A('h4') + 2.8, 'bell'],
      [IRIS1 - 0.5, 'glide', { dur: 1.0 }], [A('k1') + 0.2, 'chime'], [A('c1a') + 0.5, 'soft'], [A('c1b') + 0.4, 'glide', { dur: 1.0 }], [A('c1c') + 0.3, 'boing'], [A('c1d') + 0.4, 'glide', { dur: 1.0 }], [A('c1d') + 1.4, 'twinkle'], [A('c1d') + 2.4, 'boing'],
      [A('c1e') + 0.4, 'glide', { dur: 1.0 }], [A('c1e') + 2.6, 'boing'], [A('c1f') + 0.3, 'tok'], [A('c1f') + 0.8, 'tok'], [A('c1f') + 1.3, 'tok'], [A('c1g') + 0.1, 'shimmer'], [A('c1g') + 0.3, 'bell'], [A('c1h') + 0.3, 'chime'],
      [A('c1i') + 0.3, 'soft'], [A('c1i') + 1.6, 'twinkle'], [A('c1j') + 0.3, 'whoosh2'], [A('c1j') + 2.2, 'swear'],
      [A('k2') + 0.2, 'chime'], [A('c2a') + 0.4, 'soft'], [A('c2b') + 0.2, 'swear'], [A('c2b') + 1.4, 'swear'], [A('c2b') + 2.6, 'swear'], [A('c2c') + 1.4, 'bell'], [A('c2d') + 0.3, 'pop'], [A('c2d') + 0.5, 'twinkle'],
      [A('c2e') + 0.4, 'bubble'], [A('c2f') + 0.3, 'pop'], [A('c2g') + 0.1, 'bell'], [A('c2g') + 0.4, 'whoosh2'], [A('c2g') + 1.6, 'boing'], [A('c2h') + 0.3, 'soft'], [A('c2h') + 1.6, 'twinkle'],
      [A('c2i') + 1.2, 'shimmer'], [A('c2i') + 1.5, 'chime'], [A('c2j') + 0.4, 'tok'],
      [A('k3') + 0.2, 'chime'], [A('c3a') + 0.4, 'soft'], [A('c3b') + 0.8, 'pop'], [A('c3b') + 3.4, 'shimmer'], [A('c3c') + 0.5, 'tok'], [A('c3c') + 2.9, 'tok'], [A('c3d') + 0.4, 'giggle'], [A('c3d') + 0.5, 'pop'],
      [A('c3e') + 0.0, 'soft'], [A('c3e') + 1.2, 'shimmer'], [A('c3e') + 1.4, 'chime'], [A('c3f') + 0.2, 'bell'], [A('c3g') + 1.6, 'twinkle'], [IRIS2 - 0.5, 'glide', { dur: 1.0 }],
      [A('k4') + 0.2, 'chime'], [A('c4a') + 0.4, 'soft'], [A('c4b') - 0.3, 'pop'], [A('c4b') + 0.3, 'pop'], [A('c4b') + 2.4, 'whoosh2'], [A('c4b') + 3.6, 'tok'], [A('c4c') + 0.3, 'pop'], [A('c4c') + 2.2, 'whoosh2'], [A('c4c') + 3.2, 'bubble'],
      [A('c4d') + 0.2, 'swear'], [A('c4d') + 1.3, 'boing'], [A('c4d') + 1.6, 'whoosh2'], [A('c4e') + 0.3, 'bell'], [A('c4e') + 1.0, 'soft'], [A('c4e') + 2.6, 'soft'], [A('c4e') + 3.6, 'chime'], [A('c4f') + 0.3, 'giggle'],
      [A('e1') + 0.3, 'glide', { dur: 1.6 }], [A('e1') + 0.6, 'soft'], [A('e1') + 2.0, 'shimmer'], [A('recap') + 0.3, 'chime'], ...[0, 1, 2, 3].map((i) => [A('recap') + 0.7 + i * 0.9, 'pop']), [A('ask') + 0.3, 'bell'], [A('ask') + 1.0, 'giggle'],
    ],
    bed: [VE.voiceBed(VOICE), CK.musicBed(0.2, A('h2') - 0.1, CK.MUSIC.CUTE), CK.musicBed(A('h2'), E('h3'), CK.MUSIC.NIGHT), CK.musicBed(A('h4'), E('c1j'), CK.MUSIC.CUTE),
      CK.musicBed(A('k2'), A('c2g'), CK.MUSIC.OOPS), CK.musicBed(A('c2g'), E('c2j'), CK.MUSIC.WARM), CK.musicBed(A('k3'), E('c4f'), CK.MUSIC.CUTE), CK.musicBed(A('e1'), E('ask'), CK.MUSIC.WARM)],
  });
})();
