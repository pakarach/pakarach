/* RuNgee cute clay — "หน้าหนาว หายไปไหน?" (series ทันข่าว), ~128 s design (grows with VO). One world of floating clay islands; the camera flies island to island.
   Build: node build.js nao-hai-pai-nai.js nao-hai-pai-nai.html --kit fact,clay,cute --data asia=nao-asia.json --data vo=vo-nao-hai-pai-nai.json
   Facts: TMD (Bangkok 9.9 C 12 Jan 2498; Sakon Nakhon -1.4 C 2 Jan 2517; winter 2569 from 9 Nov, ~2 C warmer than normal, El Nino, Bangkok low ~19-21 C Jan 2570;
   Jan 2568 Bangkok 15.2 C, La Nina), Limjirakan & Limsakul 2012 (JMSJ, 1970-2009: fewer cold nights/days, more warm nights), World Bank 2025 (cool-season sunrise UHI up to 6.4 C). */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, P = KC.pal, O = P.orange, BR = P.brown, BL = '#3f7fd0', RED = '#e8463c';
  const cl = U.clamp, ez = U.easeIO, win = (t, a, b) => t >= a && t < b, ph = (t, a, b) => cl((t - a) / (b - a));
  const VO = window.DATA && DATA.vo, ASIA = window.DATA && DATA.asia;
  const BEATS = [['cover', 2.6], ['fan', 4.6], ['gp', 4.8], ['ask', 4.6], ['back', 3.4], ['y98', 5.6], ['rec', 5.0], ['isan', 5.6], ['now', 3.6], ['tmd', 5.4], ['jan', 5.4], ['gap', 4.8],
    ['r1', 5.4], ['r1b', 6.0], ['r1c', 5.6], ['r2', 5.4], ['r2b', 5.8], ['r2c', 6.2], ['r3', 5.6], ['r3b', 5.8], ['twist', 6.0], ['pay', 6.0], ['recap', 6.6], ['ask2', 7.0], ['end', 1.5]];
  const B = VE.beats(BEATS.map((b) => b.slice()), VO), at = B.at, end = B.end, DUR = B.DUR;
  const VOICE = VE.voice(VO, B);
  const lt = (t, id) => t - at(id), inB = (t, id) => win(t, at(id), end(id));
  const FB0 = at('back') + 1.7, FB1 = at('now') + 1.7, FLY = 1.3; // iris midpoints; island-to-island flight time
  /* islands (centre x, y, z) */
  const IS = { room: [0, 0, 0], canal: [80, 0, 0], isan: [160, 0, 0], space: [80, 90, -60], roof: [-80, 0, 0], city: [0, 0, -90], map: [-80, 0, -90], market: [80, 0, -90] };
  const SC = [[0, 'room'], [FB0, 'canal'], [at('isan') + FLY / 2, 'isan'], [FB1, 'room'], [at('r1') + FLY / 2, 'space'], [at('r1b') + FLY / 2, 'roof'], [at('r2') + FLY / 2, 'city'],
    [at('r3') + FLY / 2, 'map'], [at('twist') + FLY / 2, 'market'], [at('pay') + FLY / 2, 'room']];
  const scn = (t) => { let s = 'room'; for (const [a, n] of SC) if (t >= a) s = n; return s; };
  const V = (is, az, el, d, lk, t, fov) => { const c = IS[is], L = [c[0] + lk[0], c[1] + lk[1], c[2] + lk[2]]; return { t, pos: KC.cam(az, el, d, L), look: L, fov: fov || 30 }; };
  const CAM = [
    V('room', 0.5, 0.4, 29, [0.2, 2.3, 0.4], 0), V('room', 0.5, 0.38, 26, [0.8, 2.2, 1.0], at('fan')), V('room', 0.44, 0.36, 25, [-0.8, 2.3, 0.6], at('gp')), V('room', 0.5, 0.4, 29, [0.2, 2.3, 0.4], at('ask')), V('room', 0.52, 0.42, 31, [0.2, 2.3, 0.4], FB0 - 0.01),
    V('canal', 0.42, 0.4, 31, [0.2, 2.2, 0.4], FB0 + 0.01), V('canal', 0.5, 0.46, 25, [1.0, 1.9, 0.6], at('y98') + 1.2), V('canal', 0.56, 0.46, 30, [0.2, 2.2, 0.4], at('rec') + 0.6), V('canal', 0.6, 0.46, 31, [0.2, 2.2, 0.4], at('isan')),
    V('isan', 0.4, 0.42, 30, [0.0, 2.2, 0.4], at('isan') + FLY), V('isan', 0.36, 0.38, 26, [0.6, 2.0, 0.8], end('isan') - 0.6), V('isan', 0.34, 0.38, 25.5, [0.6, 2.0, 0.8], FB1 - 0.01),
    V('room', 0.5, 0.4, 29, [0.2, 2.3, 0.4], FB1 + 0.01), V('room', 0.42, 0.36, 24, [-2.0, 2.8, -1.6], at('tmd') + 0.8), V('room', 0.42, 0.36, 24, [-3.0, 2.7, 1.2], at('jan') + 0.4), V('room', 0.5, 0.38, 25, [-3.6, 2.6, 1.4], at('gap') + 0.6), V('room', 0.48, 0.38, 25.5, [-3.6, 2.6, 1.4], at('r1')),
    V('space', 0.3, 0.16, 27, [-1.5, 1.8, 0], at('r1') + FLY), V('space', 0.4, 0.18, 25, [-1.5, 1.8, 0], end('r1')),
    V('roof', 0.5, 0.34, 25, [0.2, 3.0, 0], at('r1b') + FLY), V('roof', 0.44, 0.34, 24, [0.4, 2.8, 0.2], end('r1b')), V('roof', 0.62, 0.3, 21, [-2.2, 2.6, 1.0], at('r1c') + 0.8), V('roof', 0.66, 0.3, 21.5, [-2.2, 2.8, 1.0], end('r1c')),
    V('city', 0.2, 0.46, 34, [0, 4.0, -6.6], at('r2') + FLY), V('city', 0.1, 0.42, 30, [0, 4.2, -6.6], at('r2b') + 0.4), V('city', 0.04, 0.42, 29, [0, 4.2, -6.6], end('r2b') - 0.2), V('city', 0.0, 0.5, 48, [0, 5.0, 0.6], at('r2c') + 0.8), V('city', 0.04, 0.5, 49, [0, 5.0, 0.6], end('r2c')),
    V('map', 0.0, 0.95, 27, [0, 0, 0.6], at('r3') + FLY), V('map', 0.1, 0.85, 21, [6.6, 0, 3.4], at('r3') + FLY + 1.4), V('map', 0.14, 0.85, 20.5, [6.6, 0, 3.4], end('r3') - 0.2), V('map', -0.1, 0.9, 26, [-5.4, 0, -1.0], at('r3b') + 0.8), V('map', -0.06, 0.92, 27, [-5.4, 0, -0.8], end('r3b')),
    V('market', 0.45, 0.36, 27, [0, 2.3, 0.5], at('twist') + FLY), V('market', 0.5, 0.36, 25, [0, 2.3, 0.5], end('twist')),
    V('room', 0.48, 0.38, 26, [0.0, 2.3, 0.8], at('pay') + FLY), V('room', 0.5, 0.42, 30, [0.2, 2.8, 0.4], at('recap') + 0.3), V('room', 0.56, 0.4, 29, [0.2, 2.4, 0.6], at('ask2') + 0.3), V('room', 0.6, 0.42, 30, [0.2, 2.4, 0.6], DUR),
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
      R('crackle', (t) => { for (let i = 0; i < 10; i++) AU.noise(t + i * 0.17 + (i % 3) * 0.05, 0.03, { type: 'highpass', f: 2500, vol: 0.02 }); });
      const S = { L: KC.lights(T, scene, renderer) }, add = (o, x, y, z, ry, par) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; (par || scene).add(o); return o; };
      const G = {}; for (const k in IS) { G[k] = new T.Group(); G[k].position.set(...IS[k]); scene.add(G[k]); } S.G = G;
      const hairOf = (ch) => ch.userData.headSpace.children.find((o) => o.isGroup && !o.userData.beanie);
      const wear = (ch, hat, pom, scarf) => { if (hat) { const h = hairOf(ch); if (h) h.visible = false; const b = KC.beanie(T, hat, pom); b.userData.beanie = true; ch.userData.headSpace.add(b); } if (scarf) { const s = KC.scarf(T, scarf, 0.32); s.position.y = ch.userData.head.position.y - 0.62; ch.add(s); } return ch; };
      S.people = []; const person = (id, ex, par, x, z, ry) => { const c = add(KC.cast(T, id, ex), x, 0, z, ry, par); S.people.push(c); return c; };
      S.therms = []; const therm = (par, x, z, ry, fn) => { const th = add(KC.thermo(T), x, 0, z, ry, par); th.userData.fn = fn; S.therms.push(th); return th; };
      S.puffs = []; const breath = (ch, isl, n) => { n = n || 1; for (let i = 0; i < n; i++) { const p = KC.puff(T, '#ffffff', 0.7); p.visible = false; scene.add(p); S.puffs.push({ ch, isl, p, ph: i / n + KC.rnd() * 0.3 }); } };
      S.flames = [];
      // ===== room (now) =====
      const room = KC.room(T, { door: false }); G.room.add(room.g); S.room = room;
      add(KC.rug(T, 2.4, '#ffe39a'), 0.2, 0, 1.2, 0, G.room);
      add(KC.bed(T), 3.3, 0, -2.9, 0, G.room);
      [['#c9dcff', 0], ['#ffd5e1', 1], ['#d8f0c8', 2]].forEach(([c, i]) => add(KC.blanket(T, c, 2.2, 0.32, 1.7), 3.3, 1.62 + i * 0.33, -2.3, 0.04 * (i - 1), G.room));
      add(KC.nightstand(T), 1.1, 0, -4.3, 0, G.room); add(KC.mug(T, '#ffd5b8'), 1.1, 1.1, -4.3, 0.4, G.room).scale.setScalar(0.7);
      S.tv = add(KC.tv(T), -2.2, 0, -4.5, 0, G.room);
      S.therm = therm(G.room, -3.7, 1.6, 0.75, (t) => (win(t, at('jan'), end('gap')) ? U.lerp(30, 20, ez(ph(t, at('jan'), at('jan') + 1.4))) : 30));
      S.fan = add(KC.fan(T), 3.3, 0, 1.0, -PI / 2 - 0.25, G.room);
      add(KC.plant(T, 0.9), 4.3, 0, 0.9, 0, G.room);
      S.gp = wear(person('grandpa', null, G.room, -1.7, 0.7, 0.45), '#7aa7e8', '#fff6e8', '#ff5d73');
      S.boy = person('boy', null, G.room, 1.1, 1.6, 0.15);
      S.boyHair = hairOf(S.boy); S.boyHat = KC.beanie(T, '#ffd166', '#ff8a65'); S.boyHat.userData.beanie = true; S.boy.userData.headSpace.add(S.boyHat);
      S.boyScarf = KC.scarf(T, '#7cc95c', 0.3); S.boyScarf.position.y = S.boy.userData.head.position.y - 0.6; S.boy.add(S.boyScarf);
      S.dog = add(KC.cast(T, 'dog'), -0.2, 0, 3.0, 0.4, G.room); S.dog.scale.setScalar(1.2);
      // ===== canal, Bangkok 2498 =====
      { const g = G.canal; add(KC.island(T, 15, 13), 0, 0, 0, 0, g); add(KC.water(T, 15, 3.4), 0, 0, 4.6, 0, g);
        add(KC.stiltHouse(T), -3.2, 0, -2.6, 0.15, g);
        [[-6.2, -4.6, 1.1], [5.6, -4.2, 1.3], [6.4, -0.4, 1.0], [-6.4, 1.2, 0.9]].forEach(([x, z, s]) => add(KC.tree(T, s), x, 0, z, 0, g));
        add(KC.rug(T, 1.6, '#e9d6b8'), 1.0, 0, 0.8, 0, g);
        S.stove = add(KC.brazier(T), 2.4, 0, 0.5, 0, g); S.flames.push(S.stove.userData.flame);
        S.yg = wear(person('boy', { hair: '#2b211d', brow: '#2b211d', top: '#f7f1e6', bottom: '#8a6a52', shoes: '#c9a77c', longSleeve: true }, g, 0.6, 0.9, 0.5), '#c98a5a', '#fff6e8', '#9a6440');
        S.mom55 = wear(person('mom', { hair: '#2b211d', top: '#e9d6b8', bottom: '#8a5a7a', shoes: '#c9a77c' }, g, -1.6, 0.6, 0.35), null, null, '#b86a8a');
        S.boat = add(KC.boat(T, '#a8754e'), -3.6, 0.02, 4.8, 0.1, g); S.boat.scale.setScalar(0.85);
        S.rower = add(KC.cast(T, 'dad', { top: '#5f6fa8', bottom: '#2b2b3a', hat: '#e8c77a', hair: '#2b211d' }), 0.2, S.boat.userData.seatY - 0.3, 0, PI / 2 - 0.4, S.boat); S.people.push(S.rower);
        S.oar = add(KC.box(T, 0.08, 0.08, 2.4, '#7a4a32', 0.03), 0.9, 0.9, 0.5, 0, S.boat);
        S.dog55 = add(KC.dog(T, { fur: '#c99a6a', ear: '#8a5a3a', collar: '#f2b880' }), -0.4, 0, 2.2, 0.3, g); S.dog55.scale.setScalar(1.15);
        S.mist = []; for (let i = 0; i < 7; i++) { const p = add(KC.puff(T, '#ffffff', 0.35), -6 + i * 2, 0.6, 4.2 + (i % 2) * 1.2, 0, g); p.scale.setScalar(1.2 + (i % 3) * 0.4); S.mist.push(p); }
        therm(g, -6.2, 3.2, 0.75, (t) => U.lerp(30, 9.9, ez(ph(t, FB0, at('y98') + 1.4))));
        breath(S.yg, 'canal', 2); breath(S.mom55, 'canal'); }
      // ===== isan, Sakon Nakhon 2517 =====
      { const g = G.isan; S.isl = add(KC.island(T, 15, 13, { top: '#c9b98a' }), 0, 0, 0, 0, g);
        S.rice = [add(KC.rice(T, 6.2, 4.0), -3.6, 0, -3.6, 0, g), add(KC.rice(T, 5.6, 4.0), 3.8, 0, -3.6, 0, g), add(KC.rice(T, 4.2, 3.0), 5.0, 0, 2.6, 0, g)];
        add(KC.stiltHouse(T, { wall: '#c98a5a', roof: '#8a6a52', post: '#7a4a32' }), -4.6, 0, 1.6, 0.6, g).scale.setScalar(0.85);
        [[6.6, -0.6, 1.0], [-6.6, -0.4, 0.9]].forEach(([x, z, s]) => add(KC.tree(T, s), x, 0, z, 0, g));
        S.fire = add(KC.campfire(T), 0.8, 0, 1.0, 0, g); S.flames.push(S.fire.userData.flame);
        S.vil = [wear(person('grandma', { top: '#c97a5a', bottom: '#5a4a6a' }, g, -0.9, 1.4, 0.9), null, null, '#7aa7e8'),
          wear(person('dad', { top: '#5f6fa8', bottom: '#3a3a4a' }, g, 2.6, 0.2, -1.0), '#d9534f', '#fff6e8', null),
          wear(person('girl', { top: '#ffd166', bottom: '#8a6a52' }, g, -1.2, 3.0, 0.5), '#9fdcc0', '#fff6e8', '#ff9fb2')];
        S.vil.forEach((v) => breath(v, 'isan'));
        therm(g, -6.4, 4.0, 0.7, (t) => U.lerp(20, -1.4, ez(ph(t, at('isan') + FLY, at('isan') + FLY + 1.6))));
        S.frost = KC.sparkles(T, scene, 46, [IS.isan[0] - 7, IS.isan[0] + 7, 0.3, 1.4, -6, 5.5]); }
      // ===== space: planet + greenhouse shell + sun rays =====
      { const g = G.space; S.planet = add(KC.planet(T, 2.4), 0, 0, 0, 0, g);
        S.shell = KC.mesh(T, new T.SphereGeometry(3.2, 40, 28), new T.MeshBasicMaterial({ color: '#ffb36b', transparent: true, opacity: 0, depthWrite: false }), 0, 0, 0, g);
        S.ghgP = []; for (let i = 0; i < 12; i++) { const p = KC.puff(T, '#ffc79a', 0.7); const a = i / 12 * PI * 2; p.position.set(Math.cos(a) * 3.2, 0.7 * Math.sin(i * 1.7), Math.sin(a) * 3.2); p.scale.setScalar(0.001); g.add(p); S.ghgP.push(p); }
        S.sun = add(KC.moon(T, 1.6, '#ffd166'), -10, 3.0, -3, 0, g);
        S.rays = []; for (let i = 0; i < 5; i++) { const r = KC.mesh(T, new T.CylinderGeometry(0.06, 0.06, 1, 8), new T.MeshBasicMaterial({ color: '#ffd166' }), 0, 0, 0, scene); r.visible = false; S.rays.push(r); }
        for (let i = 0; i < 70; i++) KC.mesh(T, new T.SphereGeometry(0.05 + KC.rnd() * 0.07, 8, 6), new T.MeshBasicMaterial({ color: '#fff6d8' }), (KC.rnd() - 0.5) * 70, (KC.rnd() - 0.5) * 44, -16 - KC.rnd() * 14, g); }
      // ===== rooftop at night =====
      { const g = G.roof; add(KC.island(T, 13, 11, { top: '#c9ccd2', base: '#b9bec8' }), 0, 0, 0, 0, g);
        KC.box(T, 13, 0.7, 0.4, '#dfe2e8', 0.1, g, 0, 0.35, -5.3); KC.box(T, 0.4, 0.7, 10.2, '#dfe2e8', 0.1, g, -6.3, 0.35, 0); KC.box(T, 0.4, 0.7, 10.2, '#dfe2e8', 0.1, g, 6.3, 0.35, 0);
        add(KC.tank(T), -4.4, 0, -3.4, 0, g); add(KC.plant(T, 0.8), 5.0, 0, -3.8, 0, g); add(KC.potSmall(T, '#7cc95c'), 4.6, 0, 3.6, 0, g).scale.setScalar(2);
        KC.mesh(T, new T.CylinderGeometry(0.04, 0.04, 3.2, 8), KC.mat(T, '#9aa3ad'), 5.2, 1.6, 1.2, g); KC.mesh(T, new T.CylinderGeometry(0.02, 0.02, 1.2, 6), KC.mat(T, '#9aa3ad'), 5.2, 2.9, 1.2, g).rotation.z = PI / 2;
        add(KC.blanket(T, '#ffe39a', 3.4, 0.25, 2.0), 1.2, 0.12, 0.6, 0, g); add(KC.pillow(T, '#ffffff'), 0.5, 0.36, 0.6, PI / 2, g).scale.set(0.8, 0.8, 0.9);
        S.rb = add(KC.cast(T, 'boy'), 2.35, 1.05, 0.6, 0, g); S.rb.rotation.set(-PI / 2, 0, PI / 2, 'YXZ'); S.rb.children[0].visible = false; // head toward -x on the pillow, face up
        S.cover = add(KC.blanket(T, '#7aa7e8', 1.25, 0.5, 1.5), 2.3, 1.45, 0.6, 0, g);
        S.dogR = add(KC.dog(T), -2.4, 0, 2.6, 0.6, g); S.dogR.scale.setScalar(1.15);
        S.moons = []; for (let i = 0; i < 8; i++) S.moons.push(add(KC.moon(T, 0.42, '#bfe0ff'), -4.2 + i * 1.2, 4.0 + 0.5 * Math.sin(i / 7 * PI), -3.6, 0, g));
        add(KC.moon(T, 0.9, '#fff1b8'), 5.2, 6.0, -4.6, 0, g);
        therm(g, -3.4, 2.6, 0.7, (t) => (inB(t, 'r1c') ? U.lerp(20, 24, ez(ph(t, at('r1c') + 1.0, at('r1c') + 3.6))) : 20)); }
      // ===== city vs suburb =====
      { const g = new T.Group(), gs = new T.Group(); g.position.set(7, 0, -6.6); gs.position.set(-7.6, 0, 6.8); G.city.add(g); G.city.add(gs); add(KC.island(T, 12, 12), -7, 0, 0, 0, g); add(KC.island(T, 11, 11), 7.6, 0, 0, 0, gs);
        KC.box(T, 12, 0.08, 1.4, '#a7b0bb', 0.03, g, -7, 0.04, 1.2); KC.box(T, 1.4, 0.08, 12, '#a7b0bb', 0.03, g, -6.0, 0.04, 0);
        S.cityTrees = [[-11, -4], [-9.5, 4.2], [-3.2, -4.2], [-11.6, -0.4], [-3.2, 4.4], [-8.6, -2.2]].map(([x, z]) => add(KC.tree(T, 1.0), x, 0, z, 0, g));
        S.towers = [[-10.0, -3.6, 2.0, 5.6, 2.0, '#e8e2f5'], [-7.8, -3.8, 1.7, 4.2, 1.7, '#ffe8d6'], [-3.6, -3.6, 2.0, 6.4, 2.0, '#e2f0ff'], [-10.2, 4.0, 2.0, 4.6, 2.0, '#f0e6ff'], [-3.4, 4.0, 1.8, 5.2, 1.8, '#fff0e0'], [-8.2, 4.4, 1.5, 3.4, 1.5, '#e2f0ff']]
          .map(([x, z, w, h, d, c]) => { const tw = add(KC.tower(T, w, h, d, c), x, 0, z, 0, g); tw.scale.y = 0.001; tw.userData.h = h; const ac = add(KC.acUnit(T), x + w / 2 + 0.25, 0.1, z + 0.3, PI / 2, g); ac.visible = false; tw.userData.ac = ac; return tw; });
        S.cars = [add(KC.car(T, '#ffd166', '#7ad1a8'), -11, 0.08, 1.2, 0, g), add(KC.car(T, '#8fb7ff', '#ff9fb2'), -6.0, 0.08, -5, PI / 2, g), add(KC.car(T, '#ff8a65', '#fff3e0'), -2, 0.08, 1.2, PI, g)];
        add(KC.rice(T, 5.4, 3.6, '#9bd66f'), 8.6, 0, -2.6, 0, gs); [[4.4, 3.4], [6.0, 4.2], [11.0, 3.6], [4.2, -3.8]].forEach(([x, z]) => add(KC.tree(T, 1.0), x, 0, z, 0, gs));
        add(KC.house(T, '#fff3e0', '#ff8a65'), 8.4, 0, 2.6, -0.3, gs).scale.setScalar(1.2);
        S.heat = []; for (let i = 0; i < 12; i++) { const p = KC.puff(T, '#ffa36b', 0.55); p.visible = false; scene.add(p); S.heat.push(p); } }
      // ===== clay map of Asia + west Pacific =====
      { const g = G.map, k = 0.3, LX = (lon) => (lon - 125) * k, LZ = (lat) => -(lat - 18.5) * k; S.LX = LX; S.LZ = LZ;
        add(KC.island(T, 74 * k + 0.6, 59 * k + 0.6, { top: '#8fc8f5' }), 0, 0, 0, 0, g);
        if (ASIA) for (const p of ASIA.polys) { const sh = new T.Shape(); p.p.forEach(([lon, lat], i) => (i ? sh.lineTo(LX(lon), -LZ(lat)) : sh.moveTo(LX(lon), -LZ(lat))));
          const col = p.n === 'Thailand' ? '#ffd166' : p.n === 'China' ? '#c9e6a8' : '#9bd66f';
          const m = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: p.n === 'Thailand' ? 0.42 : 0.3, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 }), KC.mat(T, col)); m.rotation.x = -PI / 2; m.position.y = 0.02; g.add(m); }
        S.warm = KC.mesh(T, new T.CylinderGeometry(1, 1, 0.06, 40), new T.MeshBasicMaterial({ color: '#ff8c42', transparent: true, opacity: 0, depthWrite: false }), LX(152), 0.14, LZ(1), g); S.warm.scale.set(2.2, 1, 1.0);
        S.coldM = []; for (let i = 0; i < 6; i++) { const p = KC.puff(T, '#cfe6ff', 0.85); p.visible = false; scene.add(p); S.coldM.push(p); } }
      // ===== market + bus stop, Bangkok Jan 2568 =====
      { const g = G.market; add(KC.island(T, 15, 13, { top: '#d8d2c8' }), 0, 0, 0, 0, g); KC.box(T, 15, 0.08, 2.4, '#a7b0bb', 0.03, g, 0, 0.04, 4.6);
        for (let i = 0; i < 6; i++) KC.box(T, 0.9, 0.04, 0.16, '#ffffff', 0.02, g, -6 + i * 2.4, 0.1, 4.6);
        add(KC.busStop(T), 3.6, 0, 1.6, -0.2, g); add(KC.stall(T, '#ff8a65'), -3.4, 0, -1.6, 0.15, g); add(KC.stall(T, '#7aa7e8'), 0.6, 0, -3.2, -0.1, g);
        S.pot = add(KC.mug(T, '#c9d3e6'), -3.0, 1.08, -1.5, 0, g); S.pot.scale.set(0.8, 0.6, 0.8);
        S.steam = []; for (let i = 0; i < 3; i++) { const p = KC.puff(T, '#ffffff', 0.6); p.visible = false; scene.add(p); S.steam.push(p); }
        [[6.4, -3.6, 1.0], [-6.4, 2.0, 0.9]].forEach(([x, z, s]) => add(KC.tree(T, s), x, 0, z, 0, g));
        S.mk = [wear(person('mom', { top: '#c9b8f0', bottom: '#5f6fa8' }, g, -3.4, -0.2, 0.25), '#ff8a65', '#fff6e8', '#ffd166'),
          wear(person('grandma', { top: '#9fdcc0' }, g, -1.0, 0.8, -0.2), null, null, '#ff5d73'),
          wear(person('girl', { top: '#ff9fb2', bottom: '#7a7fb0' }, g, 0.9, 1.6, -0.3), '#7aa7e8', '#fff6e8', '#ffd166'),
          wear(person('dad', { top: '#4a5a7a', bottom: '#3a3a4a' }, g, 3.4, 1.4, -0.3), '#7cc95c', '#fff6e8', '#c9a6ff')];
        S.mk.forEach((v, i) => breath(v, 'market', i === 3 ? 2 : 1));
        therm(g, -6.0, 3.0, 0.75, (t) => U.lerp(28, 15.2, ez(ph(t, at('twist') + FLY, at('twist') + FLY + 1.4)))); }
      // labels
      S.lab = {};
      const L = (k, txt, o) => { const l = KC.label(T, txt, o); l.visible = false; scene.add(l); S.lab[k] = l; return l; };
      L('hot', 'ร้อนจัง...', { px: 60, h: 0.8, tail: true });
      L('gpSay', 'สมัยปู่ หนาวจนต้องก่อไฟ!', { px: 60, h: 0.82, tail: true });
      L('young', 'ปู่ตอนเด็ก', { px: 56, h: 0.62, color: BR });
      L('bkk', 'บ้านริมคลอง กรุงเทพฯ', { px: 56, h: 0.8, color: BR });
      L('ghost', 'ปี 2498 : 9.9°C', { px: 48, h: 0.5, color: BL });
      L('sakon', 'สกลนคร', { px: 64, h: 1.0, color: BR });
      L('ghg', 'ก๊าซเรือนกระจก', { px: 56, h: 0.8, color: O });
      L('cold', 'คืนหนาว ลดลง', { px: 54, h: 0.62, color: BL });
      L('warm', 'คืนร้อน เพิ่มขึ้น', { px: 54, h: 0.62, color: RED });
      L('dawn', 'ตี 5 เช้ามืด', { px: 54, h: 0.62, color: BR });
      L('city', 'ในเมือง', { px: 64, h: 1.25, color: RED });
      L('sub', 'ชานเมือง', { px: 64, h: 1.15, color: BL });
      L('thai', 'ไทย', { px: 60, h: 0.8, color: BR }); L('china', 'จีน', { px: 60, h: 0.8, color: BR });
      L('pac', 'แปซิฟิก อุ่นผิดปกติ', { px: 56, h: 0.8, color: RED });
      L('wave', 'ลมหนาวจากจีน', { px: 56, h: 0.8, color: BL });
      L('mkt', 'ตลาดเช้า กรุงเทพฯ', { px: 56, h: 0.8, color: BR });
      L('r1', '1  โลกอุ่นขึ้น', { px: 64, h: 0.82 }); L('r2', '2  เมืองอมร้อน', { px: 64, h: 0.82 }); L('r3', '3  เอลนีโญปีนี้', { px: 64, h: 0.82 });
      S.foc = new T.Object3D(); scene.add(S.foc);
      KC.shadows(scene, room.noCast);
      S.v = new T.Vector3(); S.w = new T.Vector3(); S.up = new T.Vector3(0, 1, 0); S.cA = new T.Color('#d9c26a'); S.cF = new T.Color('#f4f8ff'); S.isTop = new T.Color('#c9b98a');
      return S;
    },
    update(t, S, { camera }) {
      VE.camAt(CAM, t, camera, 0.08);
      const sc = scn(t), fb = sc === 'canal' || sc === 'isan', night = sc === 'roof', sp = sc === 'space';
      const c = IS[sc], L = S.L; L.key.position.set(c[0] - 3, c[1] + 15, c[2] + 13); L.key.target.position.set(c[0], c[1], c[2]); L.key.target.updateMatrixWorld();
      L.hemi.color.set(fb ? '#ffe2bd' : night ? '#b8c8ff' : '#eef5ff'); L.hemi.intensity = night ? 0.56 : sp ? 0.45 : 0.7; L.key.intensity = night ? 0.3 : sp ? 1.0 : 0.72; L.key.color.set(fb ? '#ffd9a8' : night ? '#c8d4ff' : '#ffecd2');
      const hp = (o, dy) => { o.getWorldPosition(S.v); S.v.y += dy; return S.v; };
      const isW = (k, x, y, z) => S.w.set(IS[k][0] + x, IS[k][1] + y, IS[k][2] + z);
      // ---------- focus ----------
      let F;
      if (sc === 'room') F = (inB(t, 'gp') || inB(t, 'ask') || t >= at('pay')) ? hp(S.gp, 2.6).clone().lerp(hp(S.boy, 2.4), 0.5) : win(t, at('tmd'), end('gap')) ? hp(S.therm, 2.6).clone().lerp(hp(S.gp, 2.6), 0.3) : hp(S.boy, 2.4).clone();
      else if (sc === 'canal') F = hp(S.yg, 2.0).clone();
      else if (sc === 'isan') F = isW('isan', 0.6, 1.6, 1.0).clone();
      else if (sc === 'space') F = isW('space', 0, 0, 0).clone();
      else if (sc === 'roof') F = inB(t, 'r1c') ? isW('roof', -2.2, 2.6, 1.6).clone() : isW('roof', 0.6, 1.6, 0.6).clone();
      else if (sc === 'city') F = inB(t, 'r2c') ? isW('city', 0, 2.0, 0).clone() : isW('city', 0, 2.5, -6.6).clone();
      else if (sc === 'map') F = inB(t, 'r3') ? isW('map', 6.4, 0, 3.6).clone() : isW('map', -5.4, 0, -1.0).clone();
      else F = isW('market', 0, 2.0, 0.6).clone();
      if (inB(t, 'recap')) F = isW('room', 0.2, 4.6, 0.4).clone();
      S.foc.position.copy(F);
      // ---------- people ----------
      const cozy = t >= at('pay') + FLY;
      const gpE = t < 2.4 ? 'happy' : inB(t, 'fan') ? 'happy' : inB(t, 'gp') ? 'giggle' : inB(t, 'ask') ? 'worried' : win(t, at('tmd'), end('gap')) ? 'worried' : t >= at('pay') ? 'giggle' : 'happy';
      const boyE = t < end('fan') ? 'sick' : t < end('gap') ? 'worried' : t >= at('pay') + FLY + 0.4 ? 'giggle' : 'happy';
      S.people.forEach((p) => { if (p === S.gp || p === S.boy) return; p.userData.setExpr(p === S.mk[3] ? 'worried' : fb ? 'happy' : 'giggle'); p.userData.tick(t, { wave: false }); });
      S.gp.userData.setExpr(gpE); S.gp.userData.tick(t, { wave: (inB(t, 'gp') && lt(t, 'gp') < 3.2) || (t >= at('ask2') + 0.4 && t < end('ask2') - 1) });
      if (inB(t, 'gp')) { const u = ez(ph(t, at('gp') + 0.3, at('gp') + 0.9)); S.gp.userData['arm-1'].rotation.z = U.lerp(S.gp.userData['arm-1'].rotation.z, -2.2, u); }
      S.boy.userData.setExpr(boyE); S.boy.userData.tick(t, { wave: t >= at('ask2') + 0.6 && t < end('ask2') - 1 });
      if (t < end('fan')) { S.boy.userData.arm1.rotation.z = 0.9 + 0.35 * Math.sin(t * 9); S.boy.userData.arm1.rotation.x = -1.0; } else S.boy.userData.arm1.rotation.x = 0;
      S.boyHat.visible = S.boyScarf.visible = cozy; if (S.boyHair) S.boyHair.visible = !cozy;
      { const a = at('pay') + FLY + 0.2; if (win(t, a, a + 1.0)) { const u = ph(t, a, a + 1.0); S.boy.userData.arm1.rotation.z = 2.4 * Math.sin(PI * u); S.boy.userData['arm-1'].rotation.z = -2.4 * Math.sin(PI * u); S.boy.position.y = 0.4 * Math.sin(PI * u); } else S.boy.position.y = 0; }
      KC.groundBlob(S.boy);
      S.dog.rotation.y = 0.4 + (t >= at('ask2') ? 0.25 * Math.sin(t * 5) : 0);
      // hands to the fire / hugging himself
      { const u = Math.sin(t * 3); S.yg.userData.arm1.rotation.set(-1.2, 0, 0.5 + 0.05 * u); S.yg.userData['arm-1'].rotation.set(-1.2, 0, -0.5 - 0.05 * u); }
      S.vil.forEach((v, i) => { v.userData.arm1.rotation.set(-1.1, 0, 0.45 + 0.08 * Math.sin(t * 3 + i)); v.userData['arm-1'].rotation.set(-1.1, 0, -0.45 - 0.08 * Math.sin(t * 3 + i)); });
      S.mk[3].userData.arm1.rotation.set(-0.9, 0, 0.9); S.mk[3].userData['arm-1'].rotation.set(-0.9, 0, -0.9); S.mk[3].rotation.z = 0.03 * Math.sin(t * 30);
      // roof: sleeping boy, blanket gets thinner then kicked off
      S.rb.userData.setExpr('sleepy'); S.rb.userData.tick(t, { wave: false });
      { const k = inB(t, 'r1b') ? ez(ph(t, at('r1b') + 1.8, end('r1b') - 0.6)) : t >= end('r1b') ? 1 : 0, off = cl((k - 0.7) / 0.3); S.cover.scale.set(1, Math.max(0.15, 1 - 0.85 * k), 1); S.cover.position.y = 1.45 - 0.3 * k; S.cover.position.x = 2.3 + 1.8 * off; S.cover.rotation.z = 0.3 * off; }
      // fan, flames, boat, mist
      const fanOn = t < at('pay') ? 1 : 0; S.fan.userData.blades.rotation.z = -(fanOn ? t : at('pay')) * 22; S.fan.userData.head.rotation.y = fanOn * 0.35 * Math.sin(t * 0.8);
      S.flames.forEach((f, i) => f.scale.set(1 + 0.12 * Math.sin(t * 17 + i), 1 + 0.2 * Math.sin(t * 13 + i), 1));
      S.boat.position.x = -3.0 - 0.18 * Math.max(0, t - FB0); S.boat.rotation.z = 0.03 * Math.sin(t * 1.6); S.oar.rotation.y = 0.5 * Math.sin(t * 2.2);
      S.rower.userData.arm1.rotation.set(-1.0 + 0.4 * Math.sin(t * 2.2), 0, 0.4); S.rower.userData['arm-1'].rotation.set(-1.0 + 0.4 * Math.sin(t * 2.2), 0, -0.4);
      S.mist.forEach((p, i) => { p.position.x = -6 + i * 2 + 0.6 * Math.sin(t * 0.3 + i); p.userData.mat.opacity = 0.32 + 0.08 * Math.sin(t * 0.7 + i); });
      // breath puffs
      S.puffs.forEach(({ ch, isl, p, ph: q }) => { const s = (t * 0.55 + q) % 1, on = sc === isl; p.visible = on; if (!on) return; ch.updateMatrixWorld(); S.v.set(0, ch.userData.head.position.y - 0.15, 0.85); ch.localToWorld(S.v); p.position.set(S.v.x + s * 0.5, S.v.y + s * 0.5, S.v.z + s * 0.5); p.scale.setScalar(0.12 + s * 0.28); p.userData.mat.opacity = 0.75 * (1 - s); });
      S.steam.forEach((p, i) => { const s = (t * 0.4 + i / 3) % 1, on = sc === 'market'; p.visible = on; if (!on) return; hp(S.pot, 0.7); p.position.set(S.v.x + 0.15 * Math.sin(s * 6 + i), S.v.y + s * 1.6, S.v.z); p.scale.setScalar(0.2 + s * 0.4); p.userData.mat.opacity = 0.65 * (1 - s); });
      // frost on the Sakon Nakhon fields
      const fr = sc === 'isan' ? ez(ph(t, at('isan') + FLY, at('isan') + FLY + 1.6)) : 0; S.rice.forEach((r) => r.userData.mat.color.copy(S.cA).lerp(S.cF, fr * 0.6)); S.isl.userData.top.color.copy(S.isTop).lerp(S.cF, fr * 0.6); KC.sparkAt(S.frost, t, fr);
      S.therms.forEach((th) => th.userData.set(th.userData.fn(t)));
      // ---------- space ----------
      if (sp) { S.planet.rotation.y = t * 0.25; const w = ez(ph(t, at('r1') + FLY + 0.6, at('r1') + FLY + 2.4)); S.shell.material.opacity = 0.3 * w; S.ghgP.forEach((p, i) => { p.scale.setScalar(0.001 + 0.45 * w); p.position.y = 0.7 * Math.sin(i * 1.7 + t * 0.6); });
        S.rays.forEach((r, i) => { const s = ((t - at('r1')) * 0.55 + i / 5) % 1, a = isW('space', -8.6, 2.6 - i * 0.35, -2.4 + i * 0.5).clone(), b = isW('space', -2.2, 0.6 - i * 0.3, 0.8 + i * 0.25).clone(); r.visible = true;
          const bounce = s > 0.6, trapped = bounce && w > 0.3, p0 = bounce ? b : a, p1 = bounce ? (trapped ? isW('space', -3.0, 1.2 + i * 0.35, 1.6 - i * 0.2).clone() : isW('space', -7.5, 4 + i * 0.5, 2).clone()) : b, u = bounce ? (s - 0.6) / 0.4 : s / 0.6;
          const head = p0.clone().lerp(p1, u), dir = p1.clone().sub(p0).normalize(); r.position.copy(head).addScaledVector(dir, -0.6); r.scale.set(1, 1.2, 1); r.quaternion.setFromUnitVectors(S.up, dir); r.material.color.set(bounce ? '#ff6a3d' : '#ffd166'); }); }
      else S.rays.forEach((r) => (r.visible = false));
      // ---------- roof moons: cold nights (blue) turn into warm nights (orange) ----------
      S.moons.forEach((m, i) => { const flipT = at('r1b') + 1.8 + (7 - i) * 0.45, k = i >= 6 ? 1 : i >= 2 && t >= flipT ? 1 : 0, wv = '#ffb36b', cv = '#bfe0ff'; m.userData.mat.color.set(k ? wv : cv); m.userData.mat.emissive.set(k ? '#ff9a5a' : '#9fc8ff'); m.userData.halo.material.color.set(k ? wv : cv);
        m.scale.setScalar(1 + 0.3 * Math.sin(PI * cl((t - flipT) / 0.4)) * (i >= 2 && i < 6 ? 1 : 0)); });
      // ---------- city ----------
      const cu = sc === 'city' ? ez(ph(t, at('r2') + FLY + 0.2, at('r2') + FLY + 3.2)) : 0;
      S.towers.forEach((tw, i) => { const k = cl(cu * 1.5 - i * 0.08); tw.scale.y = k <= 0 ? 0.001 : Math.max(0.001, U.easeBack(k)); tw.userData.ac.visible = k > 0.9; tw.userData.ac.userData.fan.rotation.z = t * 12; });
      S.cityTrees.forEach((tr, i) => tr.scale.setScalar(Math.max(0.001, 1 - cl(cu * 1.4 - i * 0.07))));
      S.cars.forEach((cr) => (cr.visible = cu > 0.6)); S.cars[0].position.x = -12.6 + ((t * 0.12) % 1) * 11.2; S.cars[2].position.x = -1.4 - ((t * 0.12 + 0.5) % 1) * 11.2; S.cars[1].position.z = -5.6 + ((t * 0.12 + 0.3) % 1) * 11.2;
      S.heat.forEach((p, i) => { const tw = S.towers[i % S.towers.length], on = sc === 'city' && t >= at('r2b') + 0.4 && cu > 0.9, s = ((t - at('r2b')) * 0.35 + i / 12) % 1; p.visible = on; if (!on) return;
        tw.getWorldPosition(S.v); p.position.set(S.v.x + 0.3 * Math.sin(i + t), tw.userData.h + s * 3.2, S.v.z + 0.3 * Math.cos(i)); p.scale.setScalar(0.35 + s * 0.9); p.userData.mat.opacity = 0.6 * (1 - s) * cl((t - at('r2b') - 0.4) / 0.6); });
      // ---------- map ----------
      const mp = sc === 'map'; S.warm.material.opacity = mp ? 1.0 * ez(ph(t, at('r3') + FLY + 0.4, at('r3') + FLY + 2.0)) * (0.85 + 0.15 * Math.sin(t * 3)) : 0;
      S.coldM.forEach((p, i) => { const s = ((t - at('r3b')) * 0.32 + i / 6) % 1, on = mp && t >= at('r3b') + 0.4; p.visible = on; if (!on) return;
        isW('map', U.lerp(S.LX(112), S.LX(101), s) + (i % 2 - 0.5) * 1.2, 0.9 + 0.3 * Math.sin(i + t), U.lerp(S.LZ(40), S.LZ(14), s)); p.position.copy(S.w); p.scale.setScalar(0.5 + 0.7 * Math.sin(PI * s)); p.userData.mat.opacity = 0.9 * Math.sin(PI * s) * (s < 0.7 ? 1 : (1 - s) / 0.3); });
      // ---------- labels ----------
      const pop = (k, a, b, pos) => { const l = S.lab[k], on = win(t, a, b); l.visible = on; if (!on) return; const kk = U.easeBack(cl((t - a) / 0.35)) * (1 - cl((t - b + 0.3) / 0.3)), bs = l.userData.base; l.scale.set(bs[0] * kk, bs[1] * kk, 1); if (pos) l.position.copy(pos); };
      pop('hot', at('fan') + 0.6, end('fan') - 0.1, hp(S.boy, 4.0).clone().add(new T.Vector3(0.3, 0.08 * Math.sin(t * 3), 0)));
      pop('gpSay', at('gp') + 0.5, end('gp') - 0.1, hp(S.gp, 4.7).clone());
      pop('bkk', FB0 + 0.3, at('y98') + 1.2, isW('canal', 2.6, 1.4, 3.4).clone());
      pop('young', at('y98') + 1.4, at('isan'), hp(S.yg, 3.9).clone());
      pop('sakon', at('isan') + FLY + 0.3, FB1 - 0.2, isW('isan', -0.6, 3.9, -2.8).clone());
      { S.therm.updateMatrixWorld(); S.v.set(-1.2, S.therm.userData.yOf(9.9), 1.1); S.therm.localToWorld(S.v); pop('ghost', at('gap') + 0.3, end('gap'), S.v.clone()); }
      pop('ghg', at('r1') + FLY + 1.0, end('r1'), isW('space', 0, -3.9, 1.0).clone());
      pop('cold', at('r1b') + FLY + 0.2, end('r1b'), isW('roof', -2.0, 3.2, -3.0).clone()); pop('warm', at('r1b') + 2.4, end('r1b'), isW('roof', 0.9, 2.3, -2.4).clone());
      pop('dawn', at('r1c') + 0.4, end('r1c'), isW('roof', -1.6, 4.9, 2.4).clone());
      pop('city', at('r2c') + 0.8, end('r2c'), isW('city', -3.2, 8.0, -4.0).clone()); pop('sub', at('r2c') + 1.6, end('r2c'), isW('city', -1.0, 3.6, 7.0).clone());
      pop('thai', at('r3') + FLY, end('r3b'), isW('map', S.LX(101), 1.2, S.LZ(15.5)).clone()); pop('china', at('r3') + FLY + 0.3, end('r3b'), isW('map', S.LX(104), 1.2, S.LZ(33)).clone());
      pop('pac', at('r3') + FLY + 1.0, end('r3'), isW('map', S.LX(145), 1.3, S.LZ(9)).clone());
      pop('wave', at('r3b') + 0.6, end('r3b'), isW('map', S.LX(111), 1.8, S.LZ(26)).clone());
      pop('mkt', at('twist') + FLY, end('twist'), isW('market', -1.4, 4.4, -3.0).clone());
      ['r1', 'r2', 'r3'].forEach((k, i) => pop(k, at('recap') + 0.8 + i * 0.6, end('recap'), isW('room', 0.6, 7.0 - i * 0.95 + 0.06 * Math.sin(t * 2 + i), 1.2).clone()));
      // TV: winter announcement
      if (sc === 'room' && win(t, at('tmd') - 0.2, end('gap'))) { const u = ph(t, at('tmd'), at('tmd') + 2);
        S.tv.userData.draw((x, w, h) => { x.fillStyle = '#fff6e8'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8463c'; x.fillRect(0, 0, w, 66); x.fillStyle = '#fff'; x.font = '800 38px Kanit'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('ข่าวอากาศ', 18, 34);
          x.fillStyle = '#7a4a32'; x.font = '800 40px Kanit'; x.textAlign = 'center'; x.fillText('เข้าหน้าหนาว 9 พ.ย.', 256, 140); x.globalAlpha = cl(u * 2 - 0.6); x.fillStyle = '#e8463c'; x.fillText('อุ่นกว่าปกติ ~2°C', 256, 220); x.globalAlpha = 1; }); }
    },
    bgAt: (t) => { const s = scn(t); if (s === 'canal' || s === 'isan') return ['#f6dfbe', '#e7c69a']; if (s === 'roof') return ['#4a5a96', '#27336a']; if (s === 'space') return ['#1b2350', '#0f1630']; return P.sky; },
    hud(g, t, { W, H }) {
      const s = scn(t);
      if (s === 'canal' || s === 'isan') { g.save(); g.fillStyle = 'rgba(255,214,160,.13)'; g.fillRect(0, 0, W, H); const r = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75); r.addColorStop(0, 'rgba(120,80,40,0)'); r.addColorStop(1, 'rgba(120,80,40,.28)'); g.fillStyle = r; g.fillRect(0, 0, W, H); g.restore(); }
      if (s === 'roof') { g.save(); g.fillStyle = 'rgba(30,40,100,.16)'; g.fillRect(0, 0, W, H); g.restore(); }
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
        c('isan', [[72, ['2 มกราคม 2517 สกลนคร', O]], [140, ['−1.4°C', BL]], [54, ['ต่ำที่สุดเท่าที่ไทยเคยวัดได้', BR, 600]]], 280, 0.8),
        c('now', [[92, ['แล้วตอนนี้ล่ะ?', O]]], 330, 0.1, 2.6),
        c('tmd', [[70, ['ปีนี้ อุตุฯ ประกาศเข้าหน้าหนาว', O]], [70, ['9 พ.ย. 2569', O]], [54, ['แต่คาดว่าอุ่นกว่าปกติ ราว 2 องศา', BR, 600]]], 290),
        c('jan', [[70, ['ช่วงเย็นที่สุด ม.ค. 2570', O]], [58, ['กรุงเทพฯ ต่ำสุดราว', BR, 600]], [140, ['19–21°C', O]]], 280),
        c('gap', [[76, ['ห่างจากวันนั้น ราว 10 องศา', O]], [58, ['เกิดอะไรขึ้นกับหน้าหนาว?', BR, 600]]]),
        c('r1', [[80, ['เหตุผลที่ 1 : โลกอุ่นขึ้น', O]], [54, ['ก๊าซเรือนกระจก ห่มโลกไว้เหมือนผ้าห่ม', BR, 600]]], 300, 0.6),
        c('r1b', [[70, ['สถานีอากาศทั่วไทย 40 ปี', O]], [58, ['คืนหนาวน้อยลง คืนร้อนมากขึ้น', BR, 600]], [42, ['ข้อมูล พ.ศ. 2513–2552 (Limjirakan & Limsakul 2012)', BR, 600]]], 290, 0.6),
        c('r1c', [[72, ['กลางคืน อุ่นขึ้นเร็วกว่ากลางวัน', O]], [54, ['ช่วงเช้ามืด ที่เคยหนาวสุด เลยหนาวน้อยลง', BR, 600]]]),
        c('r2', [[78, ['เหตุผลที่ 2 : เมืองอมร้อน', O]], [56, ['ทุ่งหญ้า ต้นไม้ กลายเป็นตึกกับถนน', BR, 600]]], 300, 0.6),
        c('r2b', [[74, ['คอนกรีต ถนน รถ แอร์', O]], [54, ['เก็บความร้อนทั้งวัน แล้วคายออกตอนกลางคืน', BR, 600]]]),
        c('r2c', [[66, ['เช้ามืดหน้าหนาว ในเมืองอุ่นกว่ารอบนอก', O]], [120, ['ได้ถึง 6.4°C', RED]], [42, ['World Bank 2025 · แบบจำลองอากาศ กทม.', BR, 600]]], 280),
        c('r3', [[78, ['เหตุผลที่ 3 : ปีนี้มีเอลนีโญ', O]], [54, ['อุตุฯ ชี้ ทำให้หน้าหนาวปีนี้อุ่นกว่าปกติ', BR, 600]]], 300, 0.6),
        c('r3b', [[70, ['ลมหนาวจากจีน ยังลงมาทุกปี', O]], [56, ['แต่มาเป็นระลอกสั้นๆ ไม่กี่วันก็อุ่นอีก', BR, 600]], [42, ['อุตุฯ เคยคาด บางปีเหลือระลอกละ 2–3 วัน', BR, 600]]], 290),
        c('twist', [[78, ['แต่หน้าหนาว ยังไม่หายไปไหน!', O]], [58, ['ม.ค. 2568 กรุงเทพฯ ลงไปถึง 15.2°C', BR, 600]], [44, ['หนาวสุดในรอบหลายปี ปีนั้นมีลานีญา', BR, 600]]], 290, 0.6),
        c('pay', [[76, ['ปู่ไม่ได้จำผิด', O]], [76, ['หลานก็ไม่ได้ขี้ร้อน', O]], [56, ['หนาวยังมา แต่น้อยลง และสั้นลง', BR, 600]]], 290, 0.6),
        c('recap', [[86, ['หนาวน้อยลง เพราะ...', O]]], 300),
        c('ask2', [[78, ['หน้าหนาวปีไหน', O]], [78, ['ที่คุณจำได้ว่าหนาวสุด?', O]], [54, ['คอมเมนต์บอกหน่อย!', BR, 600]], [34, ['ที่มา: กรมอุตุนิยมวิทยา · Limjirakan & Limsakul 2012 · World Bank 2025', BR, 600]]], 290, 0.2, B.dur('ask2') - 0.1),
      ];
    })(),
    trans: [{ t: at('back') + 1.2, dur: 1.0, type: 'iris', color: '#e7c69a' }, { t: at('now') + 1.2, dur: 1.0, type: 'iris', color: '#9fc6ef' }],
    audio: [
      [0.15, 'chime'], [at('fan'), 'soft'], [at('fan') + 0.3, 'whirr', { dur: 4 }], [at('fan') + 0.6, 'pop'], [at('gp') + 0.5, 'pop'], [at('gp') + 1.0, 'giggle'], [at('ask'), 'boing'],
      [at('back') + 0.2, 'rewind'], [at('back') + 1.2, 'glide', { dur: 1.0 }], [at('y98') + 0.2, 'crackle'], [at('y98') + 0.4, 'wind', { dur: 2.2 }], [at('y98') + 1.4, 'bell'], [at('rec'), 'tok'], [at('rec') + 0.5, 'shimmer'],
      [at('isan'), 'glide', { dur: FLY }], [at('isan') + FLY, 'wind', { dur: 2.4 }], [at('isan') + FLY + 0.6, 'twinkle'], [at('isan') + FLY + 1.6, 'bell'], [at('isan') + 2.6, 'crackle'], [at('now'), 'fwd'], [at('now') + 1.2, 'glide', { dur: 1.0 }],
      [at('tmd'), 'soft'], [at('tmd') + 0.5, 'tok'], [at('jan') + 0.4, 'tok'], [at('jan') + 1.4, 'bell'], [at('gap') + 0.3, 'pop'], [at('gap') + 1.2, 'boing'],
      [at('r1'), 'glide', { dur: FLY }], [at('r1') + FLY, 'chime'], [at('r1') + FLY + 0.8, 'shimmer'], [at('r1b'), 'glide', { dur: FLY }], ...Array.from({ length: 4 }, (_, i) => [at('r1b') + 1.8 + (5 - i) * 0.45, 'pop']), [at('r1b') + 2.4, 'pop'],
      [at('r1c'), 'soft'], [at('r1c') + 0.4, 'pop'], [at('r1c') + 1.0, 'tok'], [at('r2'), 'glide', { dur: FLY }], [at('r2') + FLY, 'chime'], ...Array.from({ length: 6 }, (_, i) => [at('r2') + FLY + 0.3 + i * 0.4, 'pop']), [at('r2b') + 0.4, 'soft'], [at('r2c') + 0.8, 'pop'], [at('r2c') + 1.6, 'pop'], [at('r2c') + 2.2, 'bell'],
      [at('r3'), 'glide', { dur: FLY }], [at('r3') + FLY, 'chime'], [at('r3') + FLY + 1.0, 'pop'], [at('r3b') + 0.6, 'wind', { dur: 2.6 }], [at('r3b') + 3.2, 'wind', { dur: 1.6 }],
      [at('twist'), 'glide', { dur: FLY }], [at('twist') + FLY, 'shimmer'], [at('twist') + FLY + 0.4, 'wind', { dur: 1.6 }], [at('twist') + FLY + 1.4, 'bell'],
      [at('pay'), 'glide', { dur: FLY }], [at('pay') + FLY + 0.2, 'boing'], [at('pay') + FLY + 0.6, 'giggle'],
      [at('recap') + 0.2, 'chime'], [at('recap') + 0.8, 'pop'], [at('recap') + 1.4, 'pop'], [at('recap') + 2.0, 'pop'], [at('ask2'), 'chime'], [at('ask2') + 0.6, 'giggle'],
    ],
    bed: [VE.voiceBed(VOICE), CK.musicBed(0.2, at('back') + 1.2, CK.MUSIC.CUTE), CK.musicBed(at('back') + 1.7, at('now') + 1.2, CK.MUSIC.NIGHT), CK.musicBed(at('now') + 1.7, at('twist'), CK.MUSIC.CUTE), CK.musicBed(at('twist'), end('ask2'), CK.MUSIC.WARM)],
  });
})();
