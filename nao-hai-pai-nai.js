/* RuNgee cute clay — "หน้าหนาว หายไปไหน?" (series ทันข่าว), ~128 s design (grows with VO).
   Build: node build.js nao-hai-pai-nai.js nao-hai-pai-nai.html --kit fact,clay,cute
   Facts: TMD (Bangkok 9.9 C 12 Jan 2498; Sakon Nakhon -1.4 C 2 Jan 2517; winter 2569 from 9 Nov, ~2 C warmer than normal, El Nino, Bangkok low ~19-21 C Jan 2570;
   Jan 2568 Bangkok 15.2 C, La Nina), Limjirakan & Limsakul 2012 (JMSJ, 1970-2009: fewer cold nights/days, more warm nights), World Bank 2025 (cool-season sunrise UHI up to 6.4 C). */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, P = KC.pal, O = P.orange, BR = P.brown, BL = '#3f7fd0', RED = '#e8463c';
  const cl = U.clamp, ez = U.easeIO, eo = U.easeOut, win = (t, a, b) => t >= a && t < b, ph = (t, a, b) => cl((t - a) / (b - a));
  const VO = window.DATA && DATA.vo;
  const BEATS = [['cover', 2.6], ['fan', 4.6], ['gp', 4.8], ['ask', 4.6], ['back', 3.4], ['y98', 5.6], ['rec', 5.0], ['isan', 5.6], ['now', 3.6], ['tmd', 5.4], ['jan', 5.4], ['gap', 4.8],
    ['r1', 5.4], ['r1b', 6.0], ['r1c', 5.6], ['r2', 5.4], ['r2b', 5.8], ['r2c', 6.2], ['r3', 5.6], ['r3b', 5.8], ['twist', 6.0], ['pay', 6.0], ['recap', 6.6], ['ask2', 7.0], ['end', 1.5]];
  const B = VE.beats(BEATS.map((b) => b.slice()), VO), at = B.at, end = B.end, DUR = B.DUR;
  const VOICE = VE.voice(VO, B); let S1 = { night: 0 };
  const lt = (t, id) => t - at(id), inB = (t, id) => win(t, at(id), end(id));
  const FB0 = at('back') + 1.7, FB1 = at('now') + 1.7; // flashback (iris midpoints)
  const NIGHT0 = at('r1c') + 0.6, NIGHT1 = end('r1c') - 0.3;
  const CITY = (t) => ez(ph(t, at('r2') + 0.6, at('r2') + 4.2));
  const LK = [0.2, 2.3, 0.4], C = (az, el, d, lk, t, fov) => ({ t, pos: KC.cam(az, el, d, lk), look: lk, fov: fov || 30 });
  const OUT = [-8.6, 3.0, -2.2];
  const CAM = [
    C(0.5, 0.4, 29, LK, 0), C(0.5, 0.38, 26, [0.8, 2.2, 1.0], at('fan')), C(0.44, 0.36, 25, [-0.8, 2.3, 0.6], at('gp')), C(0.5, 0.4, 29, LK, at('ask')),
    C(0.52, 0.42, 31, LK, at('back')), C(0.46, 0.38, 26, [-0.8, 2.2, 0.6], at('y98') + 0.4), C(0.4, 0.36, 27, [-1.6, 2.6, 0.2], at('rec')), C(0.38, 0.36, 27.5, [-1.6, 2.6, 0.2], end('rec') - 0.2),
    C(-0.35, 0.75, 34, [-7.5, 1.5, -1.0], at('isan') + 1.0), C(-0.3, 0.74, 35, [-7.5, 1.5, -1.0], end('isan') - 0.4), C(0.5, 0.4, 29, LK, at('now') + 1.6),
    C(0.46, 0.38, 27, [-1.6, 2.6, 0.6], at('tmd') + 0.6), C(0.42, 0.36, 24, [-3.2, 2.7, 1.4], at('jan') + 0.4), C(0.5, 0.38, 25, [-3.6, 2.6, 1.4], at('gap') + 0.6), C(0.48, 0.38, 25.5, [-3.6, 2.6, 1.4], end('gap') - 0.4),
    C(0.5, 0.44, 30, [0.2, 3.4, 0.4], at('r1') + 0.6), C(0.56, 0.38, 26, [2.6, 2.0, -2.0], at('r1b') + 0.4), C(0.5, 0.4, 28, [1.4, 2.4, -0.6], at('r1c') + 0.4),
    C(0.48, 0.4, 28.5, [1.4, 2.4, -0.6], end('r1c') - 0.2), C(-0.2, 0.95, 36, [-5, 1.5, -2], at('r2') + 1.2), C(-0.8, 0.42, 31, OUT, at('r2') + 3.0), C(-0.92, 0.44, 32, [-9.0, 3.6, -3.0], at('r2b') + 0.4), C(-0.82, 0.4, 33, [-9.0, 3.4, -1.6], at('r2c') + 0.4), C(-0.78, 0.4, 33, [-9.0, 3.4, -1.6], end('r2c') - 0.6),
    C(0.0, 0.9, 34, [-3, 1.5, -1], at('r3') + 0.3), C(0.62, 0.5, 20, [-2.2, 1.9, -4.2], at('r3') + 1.4), C(0.6, 0.5, 20.5, [-2.2, 1.9, -4.2], end('r3') - 0.3), C(0.5, 0.42, 30, [-1.2, 3.4, -1.2], at('r3b') + 0.6), C(0.5, 0.38, 27, [0.0, 2.3, 0.8], at('twist') + 0.4),
    C(0.48, 0.38, 26, [0.0, 2.3, 0.8], at('pay')), C(0.5, 0.42, 30, [0.2, 2.8, 0.4], at('recap') + 0.3), C(0.56, 0.4, 29, [0.2, 2.4, 0.6], at('ask2') + 0.3), C(0.6, 0.42, 30, [0.2, 2.4, 0.6], DUR),
  ];

  VE.run({
    DUR, file: 'nao-hai-pai-nai', title: 'หน้าหนาว หายไปไหน?', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'ทันข่าว', color: '#2ee6c5', icon: 'globe', bg: ['#0f1630', '#1b2a55'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
    capStyle: KC.CAP, vignette: KC.VIGNETTE,
    post: KC.post(KC.focusOn((S) => S.foc, 0)),
    setup({ scene, renderer }) {
      FK.softSfx(); KC.seed(23);
      const AU = VE.audio, R = VE.registerSfx;
      R('rewind', (t) => { for (let i = 0; i < 12; i++) AU.tone(t + i * 0.2, 900 - i * 40, 0.08, { type: 'triangle', vol: 0.03, rel: 0.05 }); });
      R('fwd', (t) => { for (let i = 0; i < 12; i++) AU.tone(t + i * 0.2, 420 + i * 40, 0.08, { type: 'triangle', vol: 0.03, rel: 0.05 }); });
      R('wind', (t, o) => AU.noise(t, (o && o.dur) || 1.6, { type: 'bandpass', f: 900, f2: 450, q: 0.8, vol: 0.035, att: 0.4 }));
      R('whirr', (t, o) => AU.noise(t, (o && o.dur) || 2, { type: 'bandpass', f: 1400, f2: 1300, q: 3, vol: 0.012, att: 0.3 }));
      const S = { L: KC.lights(T, scene, renderer) }, add = (o, x, y, z, ry, par) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; (par || scene).add(o); return o; };
      const room = KC.room(T, { door: false }); scene.add(room.g); S.room = room;
      S.grassM = []; room.g.traverse((o) => { if (o.isMesh && o.material && o.material.color && o.material.color.getHexString() === P.grass.slice(1)) S.grassM.push(o.material); });
      S.grassM = [...new Set(S.grassM)];
      add(KC.rug(T, 2.4, '#ffe39a'), 0.2, 0, 1.2);
      S.bed = add(KC.bed(T), 3.3, 0, -2.9);
      S.blk = [['#c9dcff', 0], ['#ffd5e1', 1], ['#d8f0c8', 2]].map(([c, i]) => { const b = add(KC.blanket(T, c, 2.2, 0.32, 1.7), 3.3, 1.62 + i * 0.33, -2.3, 0.04 * (i - 1)); b.userData.p0 = b.position.clone(); return b; });
      add(KC.nightstand(T), 1.1, 0, -4.3); S.mug = add(KC.mug(T, '#ffd5b8'), 1.1, 1.1, -4.3, 0.4); S.mug.scale.setScalar(0.7);
      S.tv = add(KC.tv(T), -2.2, 0, -4.5);
      S.therm = add(KC.thermo(T), -3.7, 0, 1.6, 0.75);
      S.fan = add(KC.fan(T), 3.3, 0, 1.0, -PI / 2 - 0.25);
      add(KC.plant(T, 0.9), 4.3, 0, 0.9);
      // cast
      S.gp = add(KC.cast(T, 'grandpa'), -1.7, 0, 0.7, 0.45);
      S.gp.userData.headSpace.add(KC.beanie(T, '#7aa7e8', '#fff6e8')); { const sc = KC.scarf(T, '#ff5d73', 0.34); sc.position.y = S.gp.userData.head.position.y - 0.62; S.gp.add(sc); }
      S.boy = add(KC.cast(T, 'boy'), 1.1, 0, 1.6, 0.15);
      S.boyHat = KC.beanie(T, '#ffd166', '#ff8a65'); S.boyHat.userData.beanie = true; S.boy.userData.headSpace.add(S.boyHat); S.boyScarf = KC.scarf(T, '#7cc95c', 0.3); S.boyScarf.position.y = S.boy.userData.head.position.y - 0.6; S.boy.add(S.boyScarf);
      const hairOf = (ch) => ch.userData.headSpace.children.find((o) => o.isGroup && !o.userData.beanie);
      S.boyHair = hairOf(S.boy);
      S.dog = add(KC.cast(T, 'dog'), -0.2, 0, 3.0, 0.4); S.dog.scale.setScalar(1.2);
      // flashback: young grandpa (one-off, KC boy base + black hair, white shirt, beanie, scarf), charcoal stove
      S.yg = add(KC.cast(T, 'boy', { hair: '#2b211d', brow: '#2b211d', top: '#f7f1e6', bottom: '#8a6a52', shoes: '#c9a77c', longSleeve: true }), -1.9, 0, 0.9, 0.55);
      { const h = hairOf(S.yg); if (h) h.visible = false; } S.yg.userData.headSpace.add(KC.beanie(T, '#c98a5a', '#fff6e8')); { const sc = KC.scarf(T, '#9a6440', 0.3); sc.position.y = S.yg.userData.head.position.y - 0.6; S.yg.add(sc); }
      S.stove = add(KC.brazier(T), -0.1, 0, 0.9);
      S.breath = [0, 1, 2].map(() => { const p = KC.puff(T, '#ffffff', 0.7); p.visible = false; scene.add(p); return p; });
      // labels
      S.lab = {};
      const L = (k, txt, o) => { const l = KC.label(T, txt, o); l.visible = false; scene.add(l); S.lab[k] = l; return l; };
      L('hot', 'ร้อนจัง...', { px: 60, h: 0.8, tail: true });
      L('gpSay', 'สมัยปู่ หนาวจนต้องก่อไฟ!', { px: 60, h: 0.82, tail: true });
      L('young', 'ปู่ตอนเด็ก', { px: 56, h: 0.62, color: BR });
      L('tval', '9.9°C', { px: 72, h: 0.9, color: BL });
      L('ghost', 'ปี 2498 : 9.9°C', { px: 48, h: 0.5, color: BL });
      L('sakon', 'สกลนคร', { px: 64, h: 1.4, color: BR });
      L('ghg', 'ก๊าซเรือนกระจก', { px: 56, h: 0.7, color: O });
      L('cold', 'คืนหนาว ลดลง', { px: 54, h: 0.62, color: BL });
      L('warm', 'คืนร้อน เพิ่มขึ้น', { px: 54, h: 0.62, color: RED });
      L('moon', 'เช้ามืด', { px: 54, h: 0.62, color: BR });
      L('city', 'ในเมือง', { px: 64, h: 1.25, color: RED });
      L('sub', 'ชานเมือง', { px: 64, h: 1.15, color: BL });
      L('wave', 'ลมหนาวจากจีน', { px: 56, h: 1.2, color: BL });
      L('r1', '1  โลกอุ่นขึ้น', { px: 64, h: 0.82 }); L('r2', '2  เมืองอมร้อน', { px: 64, h: 0.82 }); L('r3', '3  เอลนีโญปีนี้', { px: 64, h: 0.82 });
      // planet + greenhouse shell
      S.pl = new T.Group(); S.pl.position.set(0.2, 6.2, -0.4); scene.add(S.pl); S.pl.add(KC.planet(T, 1.3));
      S.shell = KC.mesh(T, new T.SphereGeometry(1.75, 36, 24), new T.MeshBasicMaterial({ color: '#ffb36b', transparent: true, opacity: 0, depthWrite: false }), 0, 0, 0, S.pl);
      S.ghgP = []; for (let i = 0; i < 8; i++) { const p = KC.puff(T, '#ffc79a', 0.7); p.scale.setScalar(0.32); const a = i / 8 * PI * 2; p.position.set(Math.cos(a) * 1.8, 0.3 * Math.sin(i * 1.7), Math.sin(a) * 1.8); S.pl.add(p); S.ghgP.push(p); }
      S.pl.visible = false;
      // city: towers rising outside (left of the room), heat puffs
      S.towers = [[-8.4, -6.8, 1.6, 4.6, 1.6, '#e8e2f5'], [-11.0, -5.6, 1.8, 6.0, 1.8, '#ffe8d6'], [-8.6, -3.6, 1.4, 3.6, 1.4, '#e2f0ff'], [-12.6, -2.6, 1.6, 5.2, 1.6, '#f0e6ff'],
        [-10.2, -0.8, 1.5, 4.0, 1.5, '#fff0e0'], [-3.2, -9.6, 1.8, 5.4, 1.6, '#e8e2f5'], [0.6, -10.4, 1.6, 4.4, 1.6, '#e2f0ff'], [-6.6, -10.6, 1.6, 6.5, 1.6, '#ffe8d6']]
        .map(([x, z, w, h, d, c]) => { const tw = add(KC.tower(T, w, h, d, c), x, -0.2, z); tw.scale.y = 0.001; tw.visible = false; tw.userData.h = h; return tw; });
      S.heat = []; for (let i = 0; i < 10; i++) { const p = KC.puff(T, '#ffa36b', 0.55); p.visible = false; scene.add(p); S.heat.push(p); }
      // cold air from the north through the window
      S.coldP = []; for (let i = 0; i < 7; i++) { const p = KC.puff(T, '#cfe6ff', 0.75); p.visible = false; scene.add(p); S.coldP.push(p); }
      S.frost = KC.sparkles(T, scene, 40, [-14, -6.2, 0.2, 2.5, -10, 5]);
      S.snowP = KC.sparkles(T, scene, 30, [-4.5, 4.5, 1.5, 8.5, -4, 4]);
      S.foc = new T.Object3D(); scene.add(S.foc); S1 = S;
      KC.shadows(scene, room.noCast);
      S.v = new T.Vector3(); S.cA = new T.Color(P.grass); S.cF = new T.Color('#eef6ff');
      return S;
    },
    update(t, S, { camera }) {
      VE.camAt(CAM, t, camera, 0.1);
      const fb = win(t, FB0, FB1), night = win(t, NIGHT0, NIGHT1) ? ez(ph(t, NIGHT0, NIGHT0 + 0.8)) * (1 - ez(ph(t, NIGHT1 - 0.8, NIGHT1))) : 0;
      const isan = fb && t >= at('isan') + 0.3, cozy = t >= at('twist') + 1.0;
      // lights: warm memory tint, night, frost
      const L = S.L; L.hemi.color.set(fb ? '#ffe2bd' : '#eef5ff'); L.hemi.intensity = 0.7 - 0.38 * night; L.key.intensity = 0.72 - 0.5 * night; S.night = night; L.key.color.set(fb ? '#ffd9a8' : '#ffecd2');
      const fr = isan ? ez(ph(t, at('isan') + 0.4, at('isan') + 2.0)) : 0; S.grassM.forEach((m) => m.color.copy(S.cA).lerp(S.cF, fr * 0.85));
      KC.sparkAt(S.frost, t, fr); KC.sparkAt(S.snowP, t, 0);
      const hp = (o, dy) => { o.getWorldPosition(S.v); S.v.y += dy; return S.v; };
      // who is on stage
      S.gp.visible = S.boy.visible = S.fan.visible = S.tv.visible = !fb; S.yg.visible = S.stove.visible = fb;
      // focus
      let F = hp(fb ? S.yg : S.boy, 2.4).clone();
      if (inB(t, 'gp') || inB(t, 'ask') || inB(t, 'pay') || inB(t, 'ask2')) F = hp(S.gp, 2.6).clone().lerp(hp(S.boy, 2.4), 0.5);
      if (win(t, at('isan') + 0.4, end('isan'))) F.set(-8, 2.0, -1);
      if (win(t, at('tmd'), end('gap')) || inB(t, 'twist')) F = hp(S.therm, 2.6).clone().lerp(hp(S.boy, 2.4), inB(t, 'twist') ? 0.6 : 0.2);
      if (win(t, at('r1'), end('r1'))) F.copy(S.pl.position);
      if (inB(t, 'r1b')) F.set(3.3, 2.2, -2.3);
      if (win(t, at('r2') + 0.4, end('r2c'))) F.set(-9.0, 3.4, -2.5);
      if (inB(t, 'r3')) F.set(-2.2, 1.8, -4.4);
      if (inB(t, 'r3b')) F.set(-1.5, 3.0, 0.2);
      if (inB(t, 'recap')) F.set(0.2, 4.6, 0.4);
      S.foc.position.copy(F);
      // ---------- people ----------
      const gpE = t < 2.4 ? 'happy' : inB(t, 'fan') ? 'happy' : inB(t, 'gp') ? 'giggle' : inB(t, 'ask') ? 'worried' : win(t, at('tmd'), end('gap')) ? 'worried' : inB(t, 'r1b') ? 'worried' : t >= at('twist') ? 'giggle' : 'happy';
      const boyE = t < 2.4 ? 'sick' : inB(t, 'fan') ? 'sick' : inB(t, 'gp') ? 'worried' : inB(t, 'ask') ? 'worried' : win(t, at('tmd'), end('gap')) ? 'worried' : win(t, at('r1'), end('r3b')) ? 'happy' : t >= at('twist') + 0.6 ? 'giggle' : 'happy';
      S.gp.userData.setExpr(gpE); S.gp.userData.tick(t, { wave: inB(t, 'gp') && lt(t, 'gp') < 3.2 || (t >= at('ask2') + 0.4 && t < end('ask2') - 1) });
      if (inB(t, 'gp')) { const u = ez(ph(t, at('gp') + 0.3, at('gp') + 0.9)); S.gp.userData['arm-1'].rotation.z = U.lerp(S.gp.userData['arm-1'].rotation.z, -2.2, u); }
      S.boy.userData.setExpr(boyE); S.boy.userData.tick(t, { wave: t >= at('ask2') + 0.6 && t < end('ask2') - 1 });
      // boy fans himself in the heat
      if (t < end('fan')) { const a = 0.9 + 0.35 * Math.sin(t * 9); S.boy.userData.arm1.rotation.z = a; S.boy.userData.arm1.rotation.x = -1.0; } else S.boy.userData.arm1.rotation.x = 0;
      S.boyHat.visible = S.boyScarf.visible = cozy; if (S.boyHair) S.boyHair.visible = !cozy;
      if (win(t, at('twist') + 0.4, at('twist') + 1.4)) { const u = ph(t, at('twist') + 0.4, at('twist') + 1.4); S.boy.userData.arm1.rotation.z = 2.4 * Math.sin(PI * u); S.boy.userData['arm-1'].rotation.z = -2.4 * Math.sin(PI * u); S.boy.position.y = 0.4 * Math.sin(PI * u); } else S.boy.position.y = 0;
      KC.groundBlob(S.boy);
      S.yg.userData.setExpr(t < at('rec') ? 'giggle' : 'happy'); S.yg.userData.tick(t, { wave: inB(t, 'y98') && lt(t, 'y98') > 1.0 && lt(t, 'y98') < 3.0 });
      if (fb) { const u = 0.5 + 0.5 * Math.sin(t * 3); S.yg.userData.arm1.rotation.set(-1.2, 0, 0.5 + 0.1 * u); S.yg.userData['arm-1'].rotation.set(-1.2, 0, -0.5 - 0.1 * u); }
      S.dog.rotation.set(0, 0.4 + (t >= at('ask2') ? 0.25 * Math.sin(t * 5) : 0), 0);
      // fan spins until the cold twist
      const fanOn = t < at('twist') + 1.0 ? 1 : 1 - ph(t, at('twist') + 1.0, at('twist') + 2.6);
      S.fan.userData.blades.rotation.z = -(t * 22 * Math.min(1, fanOn + 0.001) - (t > at('twist') + 1.0 ? (t - at('twist') - 1.0) * 22 * (1 - fanOn) * 0.5 : 0));
      S.fan.userData.head.rotation.y = 0.35 * Math.sin(t * 0.8) * fanOn;
      // breath puffs + stove flame (flashback)
      S.stove.userData.flame.scale.set(1 + 0.12 * Math.sin(t * 17), 1 + 0.2 * Math.sin(t * 13), 1);
      S.breath.forEach((p, i) => { const s = (t * 0.6 + i / 3) % 1, on = fb && t > FB0 + 0.6; p.visible = on; if (!on) return; hp(S.yg, 2.25); p.position.set(S.v.x + 0.2 + s * 0.9, S.v.y + s * 0.5, S.v.z + 0.55 + s * 0.4); p.scale.setScalar(0.12 + s * 0.3); p.userData.mat.opacity = 0.7 * (1 - s); });
      // ---------- labels ----------
      const pop = (k, a, b, pos) => { const l = S.lab[k], on = win(t, a, b); l.visible = on; if (!on) return; if (!l.userData.fixed && document.fonts && document.fonts.check('800 40px Kanit')) { const tx = l.userData.txt; l.userData.txt = null; l.userData.set(tx); l.userData.fixed = true; } const kk = U.easeBack(cl((t - a) / 0.35)) * (1 - cl((t - b + 0.3) / 0.3)), bs = l.userData.base; l.scale.set(bs[0] * kk, bs[1] * kk, 1); if (pos) l.position.copy(pos); };
      pop('hot', at('fan') + 0.6, end('fan') - 0.1, hp(S.boy, 4.0).clone().add(new T.Vector3(0.3, 0.08 * Math.sin(t * 3), 0)));
      pop('gpSay', at('gp') + 0.5, end('gp') - 0.1, hp(S.gp, 4.7).clone());
      pop('young', FB0 + 0.4, at('isan'), hp(S.yg, 4.3).clone());
      // thermometer
      const tv = fb ? (t < at('y98') + 1.4 ? U.lerp(30, 9.9, ez(ph(t, FB0, at('y98') + 1.4))) : t < at('isan') ? 9.9 : U.lerp(9.9, -1.4, ez(ph(t, at('isan') + 0.4, at('isan') + 1.8))))
        : t < at('jan') ? 30 : t < end('gap') ? U.lerp(30, 20, ez(ph(t, at('jan'), at('jan') + 1.4))) : inB(t, 'r1c') ? U.lerp(20, 23, ez(ph(t, at('r1c') + 1.0, at('r1c') + 3.5))) : inB(t, 'twist') || inB(t, 'pay') ? U.lerp(30, 15.2, ez(ph(t, at('twist') + 0.2, at('twist') + 1.6))) : 30;
      S.therm.userData.set(tv);
      const tLab = null;
      if (tLab) { S.lab.tval.userData.set(tLab); S.lab.tval.visible = true; S.therm.updateMatrixWorld(); S.v.set(0.9, S.therm.userData.yOf(tv) + 0.1, 0.4); S.therm.localToWorld(S.v); S.lab.tval.position.copy(S.v); const bs = S.lab.tval.userData.base; S.lab.tval.scale.set(bs[0], bs[1], 1); } else S.lab.tval.visible = false;
      { S.v.set(-1.2, S.therm.userData.yOf(9.9), 1.1); S.therm.localToWorld(S.v); pop('ghost', at('gap') + 0.3, end('gap'), S.v.clone()); }
      pop('sakon', at('isan') + 0.8, end('isan') - 0.1, new T.Vector3(-9.0, 4.6 + 0.1 * Math.sin(t * 2), -0.5));
      // ---------- reason 1: planet + blankets + night ----------
      const plOn = win(t, at('r1') - 0.2, end('r1') + 0.2); S.pl.visible = plOn;
      if (plOn) { const u = U.easeBack(cl((t - at('r1') + 0.2) / 0.6)) * (1 - cl((t - end('r1')) / 0.4)); S.pl.scale.setScalar(Math.max(0.001, u)); S.pl.children[0].rotation.y = t * 0.3;
        const w = ez(ph(t, at('r1') + 1.2, at('r1') + 3.2)); S.shell.material.opacity = 0.3 * w; S.ghgP.forEach((p, i) => { p.visible = w > 0.02; p.scale.setScalar(0.32 * w); p.position.y = 0.3 * Math.sin(i * 1.7 + t); }); }
      pop('ghg', at('r1') + 1.6, end('r1'), new T.Vector3(0.2, 8.4, -0.4));
      S.blk.forEach((b, i) => { const s0 = at('r1b') + 1.2 + (2 - i) * 1.0, u = i === 0 ? 0 : ez(ph(t, s0, s0 + 0.9)), back = t >= at('twist') ? ez(ph(t, at('twist') + 1.2, at('twist') + 2.2)) : 0, k = u * (1 - back);
        b.visible = k < 0.98; b.position.set(b.userData.p0.x + 1.6 * k, b.userData.p0.y + 2.6 * Math.sin(PI * 0.5 * k), b.userData.p0.z + 1.0 * k); b.scale.setScalar(Math.max(0.02, 1 - k)); b.rotation.z = 0.8 * k; });
      pop('cold', at('r1b') + 1.0, end('r1b'), new T.Vector3(2.2, 5.0, -2.6)); pop('warm', at('r1b') + 2.2, end('r1b'), new T.Vector3(4.4, 4.2, -2.0));
      pop('moon', NIGHT0 + 0.5, NIGHT1, new T.Vector3(-2.8, 6.6, -3.2));
      // ---------- reason 2: city ----------
      const cu = t < at('r2') ? 0 : t < at('twist') ? CITY(t) : 1 - ez(ph(t, at('twist'), at('twist') + 1.2));
      S.towers.forEach((tw, i) => { const k = cl(cu * 1.4 - i * 0.05); tw.visible = k > 0.002; tw.scale.y = Math.max(0.001, k <= 0 ? 0.001 : U.easeBack(k)); });
      S.room.outs.trees.forEach((tr, i) => { if (tr.position.x < -9 && tr.position.z > 0) return; tr.scale.setScalar(Math.max(0.001, 1 - cl(cu * 1.3 - i * 0.04))); });
      S.room.outs.houses[0].scale.setScalar(Math.max(0.001, 1 - cu));
      S.heat.forEach((p, i) => { const tw = S.towers[i % S.towers.length], on = win(t, at('r2b') + 0.4, end('r2c')) && cu > 0.9, s = ((t - at('r2b')) * 0.35 + i / 10) % 1; p.visible = on; if (!on) return;
        p.position.set(tw.position.x + 0.3 * Math.sin(i + t), tw.userData.h - 0.2 + s * 3.2, tw.position.z + 0.3 * Math.cos(i)); p.scale.setScalar(0.3 + s * 0.8); p.userData.mat.opacity = 0.6 * (1 - s) * cl((t - at('r2b') - 0.4) / 0.6); });
      pop('city', at('r2c') + 0.8, end('r2c'), new T.Vector3(-10.4, 5.0, -3.0)); pop('sub', at('r2c') + 1.6, end('r2c'), new T.Vector3(-11.2, 4.4, 1.6));
      // ---------- reason 3: TV news + cold waves ----------
      if (inB(t, 'r3') || inB(t, 'r3b')) { const u = ph(t, at('r3') + 0.6, at('r3') + 3.0);
        S.tv.userData.draw((x, w, h) => { x.fillStyle = '#bfe3ff'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8463c'; x.fillRect(0, 0, w, 62); x.fillStyle = '#fff'; x.font = '800 38px Kanit'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('ข่าวอากาศ', 18, 32);
          x.fillStyle = '#7cc95c'; x.beginPath(); x.ellipse(70, 170, 60, 80, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(460, 190, 50, 90, 0, 0, 7); x.fill();
          x.fillStyle = 'rgba(255,120,60,' + (0.85 * u) + ')'; x.beginPath(); x.ellipse(290, 200, 120 * (0.4 + 0.6 * u), 48, 0, 0, 7); x.fill();
          x.fillStyle = '#7a4a32'; x.font = '800 34px Kanit'; x.textAlign = 'center'; x.fillText('เอลนีโญ', 290, 110); x.font = '600 24px Kanit'; x.fillText('ทะเลแปซิฟิก อุ่นกว่าปกติ', 290, 290); }); }
      S.coldP.forEach((p, i) => { const on = inB(t, 'r3b') && t > at('r3b') + 0.5, s = ((t - at('r3b') - 0.5) * 0.4 + i / 7) % 1; p.visible = on; if (!on) return;
        p.position.set(U.lerp(-6, 0.5, s) + (i % 3 - 1) * 1.2, U.lerp(11, 3.6, s) + 0.3 * Math.sin(i * 2 + t), U.lerp(-9, 0.8, s) + (i % 2) * 0.8); p.scale.setScalar(0.8 + 0.6 * Math.sin(PI * s)); p.userData.mat.opacity = 0.85 * Math.sin(PI * s); });
      pop('wave', at('r3b') + 0.6, end('r3b'), new T.Vector3(-2.2, 5.3, -3.6));
      // ---------- recap ----------
      ['r1', 'r2', 'r3'].forEach((k, i) => pop(k, at('recap') + 0.8 + i * 0.6, end('recap'), new T.Vector3(0.6, 7.0 - i * 0.95 + 0.06 * Math.sin(t * 2 + i), 1.2)));
      KC.sparkAt(S.snowP, t, inB(t, 'twist') || inB(t, 'pay') ? 0.6 : 0);
    },
    bgAt: (t) => { if (win(t, FB0, FB1)) return ['#f6dfbe', '#e7c69a']; if (win(t, NIGHT0, NIGHT1)) return ['#5a6aa0', '#33437a']; return P.sky; },
    hud(g, t, { W, H }) {
      if (win(t, FB0, FB1)) { g.save(); g.fillStyle = 'rgba(255,214,160,.13)'; g.fillRect(0, 0, W, H); const r = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75); r.addColorStop(0, 'rgba(120,80,40,0)'); r.addColorStop(1, 'rgba(120,80,40,.28)'); g.fillStyle = r; g.fillRect(0, 0, W, H); g.restore(); }
      if (S1.night > 0) { g.save(); g.fillStyle = 'rgba(30,40,100,' + (0.22 * S1.night) + ')'; g.fillRect(0, 0, W, H); g.restore(); }
      if (t < at('fan') || t >= at('recap')) return;
      const p = t / at('recap');
      let label;
      if (inB(t, 'back')) label = '<< ย้อนเวลา พ.ศ. ' + Math.round(U.lerp(2569, 2498, ez(ph(t, at('back') + 0.3, end('back') - 0.2))));
      else if (inB(t, 'y98') || inB(t, 'rec')) label = 'REC · ม.ค. 2498';
      else if (inB(t, 'isan')) label = 'REC · ม.ค. 2517';
      else if (inB(t, 'now')) label = 'ย้อนกลับ >> พ.ศ. ' + Math.round(U.lerp(2517, 2569, ez(ph(t, at('now') + 0.2, end('now') - 0.4))));
      else if (inB(t, 'twist')) label = 'REC · ม.ค. 2568';
      else if (t >= at('tmd')) label = 'REC · หน้าหนาว 2569/70';
      else label = 'REC · ธ.ค. 2569';
      KC.hudRec(g, t, W, { p, label, blink: true });
    },
    caps: (() => {
      const c = (id, lines, y, a, b) => ({ t0: at(id) + (a == null ? 0.2 : a), t1: b != null ? at(id) + b : end(id) - 0.2, y: y || 300, lines });
      return [
        { t0: 0, t1: at('fan'), y: 330, instant: true, lines: [[150, ['หน้าหนาว', O]], [150, ['หายไปไหน?', O]], [56, ['ทำไมไม่หนาวเหมือนสมัยก่อน', BR, 600]]] },
        c('fan', [[84, ['ธันวาคมแล้ว...', O]], [58, ['ทำไมยังต้องเปิดพัดลมอยู่เลย?', BR, 600]]]),
        c('gp', [[80, ['ปู่ยืนยันเสียงแข็ง', O]], [58, ['สมัยก่อน หนาวกว่านี้เยอะ!', BR, 600]]]),
        c('ask', [[80, ['ปู่จำเว่อร์ไป...', O]], [80, ['หรือหนาวหายไปจริง?', O]], [52, ['ไปดูตัวเลขจริงกัน', BR, 600]]], 290),
        c('back', [[96, ['ย้อนเวลา...', O]]], 330, 0.1, 1.3),
        c('y98', [[72, ['12 มกราคม 2498', O]], [58, ['เช้านั้น กรุงเทพฯ วัดได้', BR, 600]], [140, ['9.9°C', BL]]], 280, 0.4),
        c('rec', [[76, ['หนาวที่สุด', O]], [76, ['เท่าที่กรุงเทพฯ เคยวัดได้', O]], [54, ['ถึงวันนี้ ยังไม่มีวันไหนหนาวกว่า', BR, 600]]], 290),
        c('isan', [[72, ['2 มกราคม 2517 สกลนคร', O]], [140, ['−1.4°C', BL]], [54, ['ต่ำที่สุดเท่าที่ไทยเคยวัดได้', BR, 600]]], 280),
        c('now', [[92, ['แล้วตอนนี้ล่ะ?', O]]], 330, 0.1, 2.6),
        c('tmd', [[70, ['ปีนี้ อุตุฯ ประกาศเข้าหน้าหนาว', O]], [70, ['9 พ.ย. 2569', O]], [54, ['แต่คาดว่าอุ่นกว่าปกติ ราว 2 องศา', BR, 600]]], 290),
        c('jan', [[70, ['ช่วงเย็นที่สุด ม.ค. 2570', O]], [58, ['กรุงเทพฯ ต่ำสุดราว', BR, 600]], [140, ['19–21°C', O]]], 280),
        c('gap', [[76, ['ห่างจากวันนั้น ราว 10 องศา', O]], [58, ['เกิดอะไรขึ้นกับหน้าหนาว?', BR, 600]]]),
        c('r1', [[80, ['เหตุผลที่ 1 : โลกอุ่นขึ้น', O]], [54, ['ก๊าซเรือนกระจก ห่มโลกไว้เหมือนผ้าห่ม', BR, 600]]]),
        c('r1b', [[70, ['สถานีอากาศทั่วไทย 40 ปี', O]], [58, ['คืนหนาวน้อยลง คืนร้อนมากขึ้น', BR, 600]], [42, ['ข้อมูล พ.ศ. 2513–2552 (Limjirakan & Limsakul 2012)', BR, 600]]], 290),
        c('r1c', [[72, ['กลางคืน อุ่นขึ้นเร็วกว่ากลางวัน', O]], [54, ['ช่วงเช้ามืด ที่เคยหนาวสุด เลยหนาวน้อยลง', BR, 600]]]),
        c('r2', [[78, ['เหตุผลที่ 2 : เมืองอมร้อน', O]], [56, ['ทุ่งหญ้ารอบบ้าน กลายเป็นตึกกับถนน', BR, 600]]]),
        c('r2b', [[74, ['คอนกรีต ถนน รถ แอร์', O]], [54, ['เก็บความร้อนทั้งวัน แล้วคายออกตอนกลางคืน', BR, 600]]]),
        c('r2c', [[66, ['เช้ามืดหน้าหนาว ในเมืองอุ่นกว่ารอบนอก', O]], [120, ['ได้ถึง 6.4°C', RED]], [42, ['World Bank 2025 · แบบจำลองอากาศ กทม.', BR, 600]]], 280),
        c('r3', [[78, ['เหตุผลที่ 3 : ปีนี้มีเอลนีโญ', O]], [54, ['อุตุฯ ชี้ ทำให้หน้าหนาวปีนี้อุ่นกว่าปกติ', BR, 600]]]),
        c('r3b', [[70, ['ลมหนาวจากจีน ยังลงมาทุกปี', O]], [56, ['แต่มาเป็นระลอกสั้นๆ ไม่กี่วันก็อุ่นอีก', BR, 600]], [42, ['อุตุฯ เคยคาด บางปีเหลือระลอกละ 2–3 วัน', BR, 600]]], 290),
        c('twist', [[78, ['แต่หน้าหนาว ยังไม่หายไปไหน!', O]], [58, ['ม.ค. 2568 กรุงเทพฯ ลงไปถึง 15.2°C', BR, 600]], [44, ['หนาวสุดในรอบหลายปี ปีนั้นมีลานีญา', BR, 600]]], 290),
        c('pay', [[76, ['ปู่ไม่ได้จำผิด', O]], [76, ['หลานก็ไม่ได้ขี้ร้อน', O]], [56, ['หนาวยังมา แต่น้อยลง และสั้นลง', BR, 600]]], 290),
        c('recap', [[86, ['หนาวน้อยลง เพราะ...', O]]], 300),
        c('ask2', [[78, ['หน้าหนาวปีไหน', O]], [78, ['ที่คุณจำได้ว่าหนาวสุด?', O]], [54, ['คอมเมนต์บอกหน่อย!', BR, 600]], [34, ['ที่มา: กรมอุตุนิยมวิทยา · Limjirakan & Limsakul 2012 · World Bank 2025', BR, 600]]], 290, 0.2, B.dur('ask2') - 0.1),
      ];
    })(),
    trans: [{ t: at('back') + 1.2, dur: 1.0, type: 'iris', color: '#e7c69a' }, { t: at('now') + 1.2, dur: 1.0, type: 'iris', color: '#9fc6ef' }],
    audio: [
      [0.15, 'chime'], [at('fan'), 'soft'], [at('fan') + 0.3, 'whirr', { dur: 4 }], [at('fan') + 0.6, 'pop'], [at('gp') + 0.5, 'pop'], [at('gp') + 1.0, 'giggle'], [at('ask'), 'boing'],
      [at('back') + 0.2, 'rewind'], [at('back') + 1.2, 'glide', { dur: 1.0 }], [at('y98') + 0.4, 'wind', { dur: 2.2 }], [at('y98') + 1.4, 'bell'], [at('rec'), 'tok'], [at('rec') + 0.5, 'shimmer'],
      [at('isan'), 'wind', { dur: 2.4 }], [at('isan') + 1.2, 'twinkle'], [at('isan') + 1.8, 'bell'], [at('now'), 'fwd'], [at('now') + 1.2, 'glide', { dur: 1.0 }],
      [at('tmd'), 'soft'], [at('tmd') + 0.5, 'tok'], [at('jan') + 0.4, 'tok'], [at('jan') + 1.4, 'bell'], [at('gap') + 0.3, 'pop'], [at('gap') + 1.2, 'boing'],
      [at('r1'), 'chime'], [at('r1') + 0.2, 'pop'], [at('r1') + 1.4, 'shimmer'], [at('r1b') + 1.0, 'pop'], [at('r1b') + 2.2, 'pop'], [at('r1b') + 2.2, 'glide', { dur: 0.8 }], [at('r1b') + 3.2, 'glide', { dur: 0.8 }],
      [at('r1c'), 'soft'], [at('r1c') + 1.1, 'pop'], [at('r2'), 'chime'], ...Array.from({ length: 8 }, (_, i) => [at('r2') + 0.8 + i * 0.4, 'pop']), [at('r2b') + 0.4, 'soft'], [at('r2c') + 0.8, 'pop'], [at('r2c') + 1.6, 'pop'], [at('r2c') + 2.2, 'bell'],
      [at('r3'), 'chime'], [at('r3') + 0.6, 'tok'], [at('r3b') + 0.6, 'wind', { dur: 2.6 }], [at('r3b') + 3.2, 'wind', { dur: 1.6 }],
      [at('twist'), 'shimmer'], [at('twist') + 0.4, 'boing'], [at('twist') + 1.0, 'giggle'], [at('twist') + 1.4, 'bell'], [at('pay') + 0.3, 'giggle'],
      [at('recap') + 0.2, 'chime'], [at('recap') + 0.8, 'pop'], [at('recap') + 1.4, 'pop'], [at('recap') + 2.0, 'pop'], [at('ask2'), 'chime'], [at('ask2') + 0.6, 'giggle'],
    ],
    bed: [VE.voiceBed(VOICE), CK.musicBed(0.2, at('back') + 1.2, CK.MUSIC.CUTE), CK.musicBed(at('back') + 1.7, at('now') + 1.2, CK.MUSIC.NIGHT), CK.musicBed(at('now') + 1.7, at('twist'), CK.MUSIC.CUTE), CK.musicBed(at('twist'), end('ask2'), CK.MUSIC.WARM)],
  });
})();
