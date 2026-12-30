/* มดซอมบี้ มีจริง ในป่าเมืองไทย (Ophiocordyceps, Khao Chong, Trang): Reel formula, series เรื่องแปลก แต่จริง, slot know-b, 31 Dec 2026.
   Build: node build.js mot-zombie.js mot-zombie.html --kit fact,clay,cute,dhamma --data vo=vo-mot-zombie.json
   Sources: Khao Chong, Trang; convulsions make infected ants fall, healthy trail ants never fell; random walk, alone; biting synchronised around noon; leaf veins on the underside; about 25 ± 3 cm above the soil; lock-jaw with atrophied jaw muscles; stalk from the back of the head; no fungal cells inside the brain: Hughes et al. 2011, BMC Ecology 11:13 (PMC3118224);
     up to 26 dead ants per square metre, 'graveyards', southern Thailand: Pontoppidan et al. 2009, PLOS ONE; stalk after a few days, spores after a week or two, fungus failed to develop when the leaves were moved: Andersen et al. 2009, Am. Nat. (phys.org 169223504);
     no fungal cells in the brain, network around the muscles: Fredericksen et al. 2017, PNAS (PMC5703306; done on the American relative Camponotus castaneus); 'like a puppeteer pulls the strings': D. Hughes, Penn State 2017;
     human body too warm for it: B. Dentinger, Univ. of Utah, NPR 30 Jan 2023.
   The forest clock (09:30 -> 12:00) is illustrative: infected ants were seen 09:30-12:45, biting around noon. Ants are drawn far larger than life, colours simplified. */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, CO = KD.pal.gold, CB = KD.pal.cream, RED = '#ffb08e', BR = '#5a3c22', GR = '#55743a', V = (x, y, z) => new T.Vector3(x, y, z);
  const cl = U.clamp, ez = U.easeIO, lerp = U.lerp;
  const SPAN = [['cover', 2.2], ['h1', 3.4], ['h2', 3.4], ['n1', 3.4], ['n2', 5.2], ['w1', 3.8], ['w2', 6.6], ['w3', 3], ['w4', 2], ['d1', 4.6], ['d2', 2.6], ['g1', 7], ['b1', 4.2], ['b2', 3.8], ['b3', 3.2], ['s1', 4.9], ['s2', 5.8], ['end', 1.6]];
  const TAIL = -0.06, LEAD = 0.14;
  const VO = window.DATA && DATA.vo, VS = VO && VO.segs && Object.assign({}, VO, { cover: VO.cover && [VO.cover[0], VO.cover[1] - 0.2], segs: VO.segs.map(([a, b]) => [a, b - TAIL]) });
  const B = VE.beats(SPAN.map((x) => x.slice()), VS, LEAD), A = (id) => B.at(id), E = (id) => B.end(id), VOICE = VS ? VE.voice(VO, B) : null, IDS = SPAN.map((x) => x[0]);
  window.__beats = IDS.map((id) => [id, +A(id).toFixed(2), +E(id).toFixed(2)]);
  const beatOf = (t) => { for (const id of IDS) if (t < E(id)) return id; return 'end'; };
  const PL = { cover: 'leaf', h1: 'trail', h2: 'trail', n1: 'trail', n2: 'trail', w1: 'lab', w2: 'sap', w3: 'leaf', w4: 'leaf', d1: 'leaf', d2: 'leaf', g1: 'grave', b1: 'lab', b2: 'lab', b3: 'lab' }, plOf = (id) => PL[id] || 'wood';
  const TZ = -1.4, KZ = 0.56, KN = 0.5, SP = 0.44, X0 = -2.7, FR0 = (id, f) => A(id) + f * (E(id) - A(id)), tF = FR0('n2', 0.4), tS = FR0('n2', 0.16), xz = (t) => X0 + SP * (Math.min(t, FR0('n2', 0.16)) - A('h1')), xF = xz(1e9);
  const TAKES = [
    ['cover', null, [['cover', 0, -0.2, 0.06, 17.5, [0.1, 7.5, 0]], ['cover', 1, -0.36, 0.05, 14, [0.0, 7.35, 0.2]]]],
    ['h1', 'iris', [['h1', 0, 0.75, 0.2, 13, [xz(A('h1')) + 0.5, 3.0, TZ]], ['h1', 1, 0.45, 0.2, 12, [xz(E('h1')) + 0.3, 3.0, TZ]], ['h2', 1, 0.3, 0.2, 12.5, [xz(E('h2')) + 0.1, 3.0, TZ]], ['n1', 0.6, 0.16, 0.26, 20.5, [0.8, 2.5, -0.8]], ['n1', 1, 0.14, 0.27, 20.5, [1.5, 2.4, -0.6]], ['n2', 0.35, 0.12, 0.27, 19, [2.1, 2.2, -0.2]], ['n2', 0.6, 0.12, 0.3, 20, [2.0, 1.35, 0.4]], ['n2', 1, 0.05, 0.3, 21, [1.2, 1.4, 0.6]]]],
    ['w1', 'iris', [['w1', 0, 0.35, 0.2, 21, [0, 2.4, 0]], ['w1', 1, 0.05, 0.22, 17, [0.1, 2.3, 0]]]],
    ['w2', 'iris', [['w2', 0, 0.4, 0.12, 21, [0.7, 2.7, 0]], ['w2', 0.55, 0.24, 0.1, 22, [0.9, 4.6, 0]], ['w2', 1, 0.14, 0.08, 18, [0.8, 5.9, 0]]]],
    ['w3', 'iris', [['w3', 0, 0.3, 0.1, 21, [0, 6.4, 0]], ['w3', 1, 0.1, 0.06, 17.5, [-0.1, 6.2, 0.3]], ['w4', 1, -0.02, 0.05, 14.5, [-0.3, 6.7, 0.6]], ['d1', 0.4, -0.16, 0.06, 16.5, [-0.1, 6.35, 0.3]], ['d1', 1, -0.26, 0.05, 17.5, [0.0, 6.3, 0.4]], ['d2', 1, -0.1, 0.12, 24, [0.4, 4.6, 0.6]]]],
    ['g1', 'iris', [['g1', 0, 0.42, 0.34, 27, [0.2, 1.6, -0.4]], ['g1', 0.45, 0.24, 0.5, 29, [0, 1.3, 0]], ['g1', 1, 0.08, 0.56, 28, [0, 1.1, 0.2]]]],
    ['b1', 'iris', [['b1', 0, 0.3, 0.2, 19, [0.2, 2.6, 0]], ['b1', 1, 0.1, 0.2, 11, [1.25, 2.35, 1.0]], ['b2', 0.4, 0.02, 0.22, 10.5, [1.25, 2.3, 1.0]], ['b2', 1, 0.16, 0.24, 15.5, [0.2, 2.2, 0]], ['b3', 0.5, 0.26, 0.12, 24, [0, 4.6, 0]], ['b3', 1, 0.3, 0.12, 25, [0, 4.7, 0]]]],
    ['s1', 'iris', [['s1', 0, 0.36, 0.2, 23, [0, 2.7, 0.6]], ['s1', 1, 0.14, 0.18, 19, [0, 2.7, 0.6]], ['s2', 0.4, 0.1, 0.18, 21, [0, 2.9, 0.6]], ['s2', 1, 0.02, 0.18, 21, [0.1, 2.9, 0.6]], ['end', 1, 0.0, 0.18, 20.5, [0.1, 2.9, 0.6]]]] ];
  const TKS = KD.takes(B, TAKES), FR = TKS.fr, TK = TKS.list;
  const BITE = FR('w3', 0.72), C0 = A('h2'), SRC = { h1: 'ภาพจำลอง ขยายมดให้ใหญ่มาก', h2: 'Hughes, BMC Ecology 2011 · ภาพจำลอง', n1: 'ป่าเขาช่อง จ.ตรัง · BMC Ecology 2011', n2: 'Hughes, BMC Ecology 2011 · ภาพจำลอง', w1: 'รา Ophiocordyceps · ภาพจำลองแบบมองทะลุ', w2: 'เฉลี่ย 25 ± 3 ซม. (2011) · มดขยายใหญ่', w3: 'Hughes, BMC Ecology 2011 · ภาพจำลอง', w4: 'กล้ามเนื้อกรามฝ่อ (BMC Ecology 2011)', d1: 'Andersen, Am. Nat. 2009 · ภาพจำลอง', d2: 'สปอร์: ราว 1–2 สัปดาห์หลังตาย (2009)', g1: 'Pontoppidan, PLOS ONE 2009 · ภาคใต้ของไทย', b1: 'BMC Ecology 2011 · PNAS 2017', b2: 'PNAS 2017 ตรวจในมดญาติกันที่สหรัฐฯ', b3: 'D. Hughes, ม.เพนน์สเตต 2017', s1: 'B. Dentinger, ม.ยูทาห์ (NPR 2023)' };

  const CT = [FR('g1', 0.42), 0.4 * B.dur('g1')], cnt = (t) => (t < CT[0] ? 0 : Math.min(26, Math.floor((t - CT[0]) / CT[1] * 25) + 1));

  KD.run({
    DUR: B.DUR, file: 'mot-zombie', title: 'มดซอมบี้ มีจริง ในป่าเมืองไทย', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'เรื่องแปลก แต่จริง', color: '#2ee6c5', icon: 'globe', bg: ['#4a3322', '#8a6a44'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
    post: KD.post(KC.focusOn((S) => S.foc, 0)),
    bgAt: (t) => ({ lab: ['#4c463e', '#6a5c4a'], leaf: ['#b9c6ac', '#e2d6b0'], trail: ['#bccab2', '#e4d9b4'], sap: ['#c2cfb6', '#e8dcb4'], grave: ['#a9b49c', '#cfc49e'], wood: KD.SKY[0] })[plOf(beatOf(t))],
    setup({ scene, renderer }) {
      FK.softSfx(); KC.seed(31); const S = { L: KD.lights(scene, renderer) }, R = VE.registerSfx, AU = VE.audio;
      R('whoosh', (t) => AU.noise(t, 0.2, { type: 'bandpass', f: 700, f2: 2600, q: 0.8, vol: 0.028 }));
      R('hit', (t) => { AU.tone(t, 196, 0.12, { f2: 130, type: 'triangle', vol: 0.05, rel: 0.12 }); AU.noise(t, 0.06, { type: 'bandpass', f: 1500, f2: 800, q: 0.7, vol: 0.028 }); });
      R('skitter', (t) => { for (let i = 0; i < 8; i++) AU.noise(t + i * 0.055 + (i % 3) * 0.008, 0.016, { type: 'bandpass', f: 2600 + (i % 4) * 340, f2: 2100, q: 2.2, vol: 0.026 }); });
      R('squish', (t) => { AU.tone(t, 260, 0.22, { f2: 420, type: 'sine', vol: 0.03, rel: 0.1 }); AU.noise(t, 0.2, { type: 'bandpass', f: 900, f2: 1700, q: 1.4, vol: 0.014 }); });
      R('crunch', (t) => { for (let i = 0; i < 3; i++) AU.noise(t + i * 0.035, 0.03, { type: 'bandpass', f: 1900 - i * 300, f2: 900, q: 1.1, vol: 0.05 }); });
      R('tick', (t) => AU.tone(t, 1250, 0.018, { type: 'sine', vol: 0.014, rel: 0.03 })); R('blip', (t) => AU.tone(t, 784, 0.03, { type: 'sine', vol: 0.018, rel: 0.05 }));
      const G = (S.G = { leaf: KC.leafSet(T), trail: KC.antTrailSet(T), sap: KC.saplingSet(T), grave: KC.graveSet(T), lab: KC.antLabSet(T), wood: KC.jungleSet(T) });
      const ant = (o, n) => { const a = KC.ant(T, o); a.userData.nm = n; a.visible = false; scene.add(a); return a; };
      S.Z = ant({ k: KZ }, 'มดติดเชื้อ'); S.N = Array.from({ length: 7 }, (_, i) => ant({ k: KN }, 'มดปกติ ' + i)); S.cl = ant({ k: 0.42 }, 'มดปีน'); S.big = ant({ k: 1.15 }, 'มดบนใบ'); S.gh = ant({ k: 1.5, ghost: true }, 'มดมองทะลุ');
      const mk = KC.ant(T, { k: 0.3 }); mk.userData.pose({ stalk: 1, dead: 1, bite: 1 }); const bk = KC.antBake(mk); S.dead = G.grave.slots.map(({ leaf }) => { const m = bk(); leaf.add(m); m.position.set(0, 0.5, 0.06); m.rotation.set(PI / 2, 0, 0); return m; });
      Object.entries(G).forEach(([k, s]) => { KD.calm(s.g, { k: k === 'wood' ? 0.9 : 0.35 }); scene.add(s.g); s.g.visible = false; });
      S.dead.forEach((m) => m.material.color.set('#ffffff'));
      const mkP = (n, o) => { const c = KD.person(T, o); c.userData.nm = n; c.visible = false; scene.add(c); return c; };
      S.C = { res: mkP('นักวิจัย', { hairStyle: 'bun', hair: '#4a3328', lashes: true, glasses: true, top: '#d9c9a0', bottom: '#6b6a4c', sleeve: 'long', scale: 1.0 }), phum: KD.cast(T, 'phum', { scale: 1.0 }), pal: KD.cast(T, 'pal', { scale: 1.0 }) }; scene.add(S.C.phum, S.C.pal);
      S.clip = KD.prop(KC.clipboard(T), 'กระดานจด'); S.C.res.userData.up.add(S.clip); S.clip.position.set(0, 0.44, 0.56); S.clip.rotation.set(-0.75, PI, 0); S.clip.userData.heldBy = S.C.res;
      S.bar = KC.puppetBar(T); S.bar.userData.fx = true; scene.add(S.bar); S.st = Array.from({ length: 6 }, () => { const s = KC.string(T); scene.add(s); return s; });
      S.mag = KC.magnifier(T); S.mag.userData.fx = true; scene.add(S.mag);
      const glow = (c, r) => { const m = KC.mesh(T, new T.SphereGeometry(r, 12, 10), new T.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false }), 0, 0, 0, scene); m.userData.fx = m.userData.noCast = true; m.visible = false; return m; };
      S.sp = Array.from({ length: 46 }, () => glow('#fff0b8', 0.07));
      const lab = (s, o) => { const l = KD.label(T, s, Object.assign({ px: 54, h: 0.58, tail: true, color: BR }, o || {})); l.visible = false; scene.add(l); return l; };
      S.lb = { ok: lab('ปกติ', { color: GR, h: 0.62 }), bad: lab('ติดเชื้อ', { color: '#b5442e', h: 0.62 }), brain: lab('สมอง', { h: 0.42 }), no: lab('ไม่มีรา', { h: 0.46, color: GR }), mus: lab('รา ล้อมกล้ามเนื้อ', { h: 0.48, color: '#b5442e' }), heat: lab('ตัวคน ราว 37°C', { h: 0.55, color: '#b5442e' }) };
      S.foc = new T.Object3D(); scene.add(S.foc);
      /* the lonely walk on the ground */
      S.path = new T.CatmullRomCurve3([[xF - 0.5, 1.5], [xF - 0.1, 2.2], [xF - 1.0, 2.6], [xF - 1.5, 1.7], [xF - 2.4, 1.6], [xF - 2.8, 2.6], [xF - 3.7, 2.3]].map(([x, z]) => V(x, 0, z))); S.pl = S.path.getLength();
      KC.shadows(scene, [].concat(...Object.values(G).map((s) => s.noCast || []))); return S;
    },
    update(t, S, { camera }) {
      const id = beatOf(t), pl = plOf(id), G = S.G, C = S.C, at = (b, f, w) => ez(cl((t - FR(b, f)) / w));
      Object.entries(G).forEach(([k, s]) => (s.g.visible = k === pl)); TKS.cam(camera, t); S.L.mood(0); if (pl === 'grave') { S.L.key.intensity *= 0.86; S.L.hemi.intensity *= 0.9; }
      [S.Z, S.cl, S.big, S.gh, S.bar, S.mag].concat(S.N, S.st, S.sp, Object.values(C), Object.values(S.lb)).forEach((o) => (o.visible = false));
      const say = (k, p, a, e) => { if (t < a || t > e) return; const l = S.lb[k], s = U.easeBack(cl((t - a) / 0.35)) * (1 - cl((t - e + 0.25) / 0.25)); if (s < 0.02) return; l.visible = true; l.scale.set(l.userData.base[0] * s, l.userData.base[1] * s, 1); l.position.copy(p); };
      const foc = (v) => S.foc.position.copy(v), wp = (o, x, y, z) => { o.updateWorldMatrix(true, false); return o.localToWorld(V(x || 0, y || 0, z || 0)); }, toCam = (p, d) => p.clone().addScaledVector(camera.position.clone().sub(p).normalize(), d);

      /* ===== THE BRANCH ===== */
      if (pl === 'trail') { const top = G.trail.top, Z = S.Z, log = (k) => KC.onLog(G.trail.R / k); Z.visible = true; S.N.forEach((n, i) => { const pt = i < 3 ? t : Math.min(t, tS) + Math.max(0, t - tF - 0.55), wait = i >= 3 && t > tS && t < tF + 0.55, x = X0 + SP * (pt - A('h1')) + (i < 3 ? 2.85 * (i + 1) : -2.85 * (i - 2)); if (Math.abs(x) > 6.9) return; n.visible = true; n.position.set(x, top, TZ); n.rotation.set(0, PI / 2, 0); n.userData.pose({ t: t + i * 1.7, step: wait ? null : KC.antStep(SP * pt, KN) + i, surf: log(KN) }); });
        const sh = at('n2', 0.14, 0.25), u = cl((t - tF) / 0.75), g = t - tF - 0.75;
        if (u <= 0) { Z.position.set(xz(t), top, TZ); Z.rotation.set(0, PI / 2, 0); const mv = t < FR('n2', 0.16); Z.userData.pose({ t, step: mv ? KC.antStep(SP * t, KZ) : null, shake: sh, surf: log(KZ) }); }
        else if (u < 1) { Z.position.set(xF - 0.5 * u, top * (1 - u * u) + 0.8 * Math.sin(PI * u), lerp(TZ, 1.5, u)); Z.rotation.set(0, PI / 2 - 1.0 * u, 0); Z.rotateZ(-2 * PI * ez(u)); Z.position.y += 0.35 * Math.sin(PI * u); Z.userData.pose({ t, shake: 0.6, air: Math.sin(PI * u) }); }
        else { const w = cl((g - 0.35) / (E('n2') + 0.5 - tF - 1.1)), s = 0.72 * w, p = S.path.getPointAt(s), d = S.path.getTangentAt(Math.max(0.001, s)), r0 = PI / 2 - 1.0, r1 = Math.atan2(d.x, d.z), k = ez(cl(g / 0.6)); Z.position.set(p.x, 0, p.z); Z.rotation.set(0, r0 + (Math.atan2(Math.sin(r1 - r0), Math.cos(r1 - r0))) * k, 0); Z.userData.pose({ t, step: KC.antStep(s * S.pl, KZ), shake: Math.max(0, 0.5 - g) }); }
        /* threads from above: a hint of who is in charge */
        const k = at('h1', 0.42, 0.7) * (1 - at('h2', 0.86, 0.5)); if (k > 0.02) { S.st.forEach((s, i) => { const b = wp(Z.userData.pts.knee(i)), a = b.clone().add(V((i % 2 ? 0.1 : -0.1), 6.5, 0.1)); s.visible = true; s.userData.set(a, a.clone().lerp(b, k)); }); }
        const zp = wp(Z.userData.pts.back); foc(zp); say('bad', zp.clone().add(V(0, 0.95, 0.2)), FR('n1', 0.62), tF - 0.1); say('bad', zp.clone().add(V(0, 0.95, 0.2)), tF + 1.3, E('n2') + 0.2); const n = S.N[3]; if (n.visible) say('ok', wp(n.userData.pts.back).add(V(0, 0.9, 0.2)), FR('n1', 0.45), tF + 0.5); }

      /* ===== THE CLEAR ANT ===== */
      if (pl === 'lab') { const g = S.gh; g.visible = true; const tug = id === 'b3' ? at('b3', 0.42, 0.4) : 0, w1 = id === 'w1'; g.position.set(0, G.lab.topY, 0); g.rotation.set(0, w1 ? 0.95 - 0.1 * (t - A('w1')) : 0.62, 0); g.userData.fungus(w1 ? 1.05 * cl((t - FR('w1', 0.22)) / (0.6 * B.dur('w1'))) : 1.05); g.userData.pose({ t, step: tug > 0 ? t * 7 : null, amp: tug, look: tug * 0.18 * Math.sin(t * 7) }); const hp = wp(g.userData.brain); foc(id === 'b1' || id === 'b2' ? hp.clone().lerp(V(0.3, 2, 0.4), id === 'b2' ? at('b2', 0.5, 0.9) : 0) : V(0.2, 2, 0.6));
        if (id === 'b1' || id === 'b2') { const k = at('b1', 0.3, 1.2) * (1 - at('b2', 0.42, 0.6)); if (k > 0.01) { const m = S.mag, p = toCam(hp, 1.7).add(V((1 - k) * 5, (1 - k) * -3, 0)); m.visible = true; m.position.copy(p); m.scale.setScalar(0.92); m.up.set(0, 1, 0); m.lookAt(camera.position); m.rotateZ(0.6); }
          say('brain', toCam(hp, 1.9).add(V(0, 1.18, 0)), FR('b1', 0.72), FR('b2', 0.02)); say('no', toCam(hp, 1.9).add(V(0, 1.18, 0)), FR('b2', 0.12), FR('b2', 0.46)); say('mus', V(TKS.val(t)[3] - 0.15, 3.4, 0.6), FR('b2', 0.56), E('b2') + 0.1); }
        if (id === 'b3') { const k = at('b3', 0.0, 0.9), b = S.bar; b.visible = true; b.position.set(0, lerp(13, 7.4, k), 0); b.scale.setScalar(1.15); b.rotation.set(0.12 * tug * Math.sin(t * 7), 0.62, 0.16 * tug * Math.sin(t * 7 + 1)); b.updateWorldMatrix(true, true); const q = at('b3', 0.2, 0.5); S.st.forEach((s, i) => { const a = b.userData.tie[i].getWorldPosition(V(0, 0, 0)), e = wp(g.userData.pts.knee(i)); s.visible = q > 0.02; s.userData.set(a, a.clone().lerp(e, Math.max(0.02, q))); }); } }

      /* ===== UP TO 25 CENTIMETRES ===== */
      if (pl === 'sap') { const s = G.sap, a = S.cl, d = s.cm(lerp(4, 22, 0)), D = s.cm(18.6), u = cl((t - A('w2') + 0.3) / (0.62 * B.dur('w2') + 0.3)), y = d + D * (1 - Math.pow(1 - u, 1.35)); a.visible = true; KC.setOn(a, V(s.X, y, s.r(y)), V(0, 0, 1), V(0, 1, 0)); a.userData.pose({ t, step: u < 1 ? KC.antStep(y, 0.42) : null, surf: KC.onLog(s.r(y) / 0.42) }); s.zone(at('w2', 0.33, 0.5)); foc(V(s.X, y, 0.4)); }

      /* ===== THE LEAF ===== */
      if (pl === 'leaf') { const L = G.leaf, a = S.big, cv = id === 'cover', an = PI - 0.5, u = cv ? 1 : ez(cl((t - A('w3') + 0.2) / (BITE - 0.35 - A('w3') + 0.2))), b = cv ? 1 : ez(cl((t - BITE + 0.12) / 0.2)), q = 2.3 * (1 - u), ex = -0.95, ey = 5.0; a.visible = true; L.on(a, ex - Math.sin(an) * q, ey - Math.cos(an) * q, an); const dead = cv ? 1 : at('d1', 0.0, 0.8), tw = id === 'w4' ? 0.35 * (1 - at('w4', 0.55, 0.6)) : 0, sk = cv ? 1 : cl((t - FR('d1', 0.42)) / (0.56 * B.dur('d1'))); a.userData.pose({ t, step: u < 1 ? KC.antStep(-q, 1.15) : null, bite: b, shake: tw, dead, low: b, stalk: ez(sk) });
        const h = wp(a.userData.pts.head); foc(h.lerp(V(0.4, 1, 1), id === 'd2' ? 0.25 * at('d2', 0.3, 0.8) : 0));
        const s0 = FR('d1', 0.93); if (cv || t > s0) { const o = wp(a.userData.pts.spore); S.sp.forEach((m, i) => { const v = cv ? t + 9 : t - s0, T0 = i * 0.05, c = (v - T0) / 2.4; if (c < 0) return; const w = cv ? c % 1 : c; if (w > 1) return; m.visible = true; const an2 = i * 2.4, r = 0.4 + 1.5 * ((i * 0.38) % 1); m.position.set(o.x + r * Math.cos(an2) * w + 0.15 * Math.sin(t * 2 + i), lerp(o.y, 0.25, Math.pow(w, 1.25)), o.z + (0.3 + r * Math.abs(Math.sin(an2))) * w); m.material.opacity = 0.95 * Math.sin(PI * Math.min(1, w * 1.02 + 0.02)); }); }
        if (id === 'd2' || id === 'd1') { const n = S.N[0], x = 3.4 - 0.95 * (t - A('d2') + 1); n.visible = true; n.position.set(x, 0, 2.3); n.rotation.set(0, -PI / 2, 0); n.userData.pose({ t, step: KC.antStep(0.95 * t, KN) }); } }

      /* ===== ONE SQUARE METRE ===== */
      if (pl === 'grave') { const r = C.res; r.visible = true; r.position.set(1.5, 0, -3.25); r.rotation.set(0, -0.12, 0); KD.rest(r, { seat: 'stand', arms: 'hang', nod: 0.3 }); r.userData.setExpr(t > FR('g1', 0.7) ? 'surprised' : 'neutral'); for (const s of [-1, 1]) KD.armP(r, s, { p: [s * 0.3, 0.24, 0.42], d: [-s * 0.1, 0.62, 0.62], n: [-s, 0, 0] }, 1); r.userData.tick(t);
        const c = cnt(t); S.dead.forEach((m, i) => { const o = (i * 11) % 26, k = o < c ? 1 : 0, a = CT[0] + o / 25 * CT[1]; m.visible = k > 0; m.scale.setScalar(k ? Math.max(0.05, U.easeBack(cl((t - a) / 0.25))) : 0.01); }); foc(V(0, 0.9, 0.6)); }

      /* ===== TWO FRIENDS ===== */
      if (pl === 'wood') { const p = C.phum, q = C.pal, go = at('s2', 0.42, 0.5); p.visible = q.visible = true; q.position.set(1.35, 0, 0.2); q.rotation.set(0, lerp(-0.35, -0.75, go), 0); KD.rest(q, { seat: 'stand', arms: 'hang' }); const w = Math.max(0, t - FR('s2', 0.42)), wx = 0.5 * Math.sin(Math.min(w, 9) * 0.9); q.userData.setExpr(go > 0.5 ? 'surprised' : 'smile');
        p.position.set(-1.05 - 0.55 * Math.min(1, w * 0.6), 0, 0.7 + 0.25 * wx); p.rotation.set(0, lerp(0.3, 0.45, go), 0); p.userData.fly = go > 0; KD.rest(p, { seat: 'stand', arms: 'hang', step: w > 0 ? w * 8.5 : null }); if (go > 0) for (const s of [-1, 1]) KD.armP(p, s, { p: [s * 0.78, 0.86 + 0.09 * Math.sin(t * 9 + s), 0.22], d: [s * 0.8, 0.6, 0.1], n: [0, 0, 1] }, go); p.userData.setExpr(go > 0.4 ? 'surprised' : 'smile');
        for (const c of [p, q]) c.userData.tick(t); foc(wp(p.userData.headSpace));
        if (id === 's1') { S.sp.forEach((m, i) => { const v = (t * 0.33 + i * 0.618) % 1, a = i * 2.4, r = lerp(4.6, 1.15, v); m.visible = i < 30; m.position.set(-1.05 + r * Math.cos(a) * 0.8, 1.2 + 2.4 * ((i * 0.38) % 1), 0.9 + r * Math.abs(Math.sin(a)) * 0.7); m.material.opacity = 0.9 * Math.sin(PI * v); }); say('heat', V(-1.0, 4.15, 0.7), FR('s1', 0.5), E('s1') + 0.1); }
        if (go > 0) { const b = S.bar, y = lerp(11, 5.05, at('s2', 0.36, 0.7)); b.visible = true; b.scale.setScalar(0.6); b.position.set(p.position.x, y, p.position.z + 0.45); b.rotation.set(0.1 * Math.sin(t * 8), 0.2, 0.16 * Math.sin(t * 8 + 1)); b.updateWorldMatrix(true, true); [-1, 1].forEach((s, i) => { const J = p.userData.J, k = J && J[(s > 0 ? 'L' : 'R') + 'kn'], e = wp(p, k.x, k.y + 0.14, k.z + 0.08), st = S.st[i]; st.visible = true; st.userData.set(b.userData.tie[s > 0 ? 3 : 2].getWorldPosition(V(0, 0, 0)), e); }); } }
    },
    hud(g, t, { W }) {
      const id = beatOf(t); if (id === 'cover' || id === 'end') return; g.save();
      const pill = (x, y, s, px) => { g.font = '600 ' + px + 'px Kanit,sans-serif'; const w = g.measureText(s).width + px * 1.3, h = px * 1.7; g.fillStyle = 'rgba(244,232,208,.92)'; g.beginPath(); g.roundRect(x, y - h / 2, w, h, h / 2); g.fill(); g.fillStyle = BR; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(s, x + px * 0.65, y + 2); };
      if (SRC[id]) pill(64, 1325, SRC[id], 27);
      if (t >= C0 && t < E('w4')) { const u = cl((t - C0) / (BITE - C0)), m = Math.round(570 + 150 * u), hot = t > A('w3'); KD.timer(g, { n: String(m / 60 | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'), px: 54, p: 1 - u, label: t < BITE ? 'เวลาในป่า ใกล้เที่ยงเข้ามาทุกที' : 'ราวเที่ยง: มันกัดแล้ว', hot, pulse: hot ? 0.4 + 0.4 * Math.sin(t * 6) : 0 }); }
      if (id === 'd1' || id === 'd2') { const d = id === 'd1' ? 1 + Math.floor(2.99 * cl((t - FR('d1', 0.3)) / (0.6 * B.dur('d1')))) : Math.round(lerp(4, 14, cl((t - A('d2')) / 1.6))); KD.timer(g, { n: d + ' วัน', px: 58, p: d / 14, label: 'หลังกัดใบไม้ (โดยประมาณ)' }); }
      if (id === 'g1') { const c = cnt(t); KD.timer(g, { n: String(c), p: c / 26, label: 'มดตาย ใน 1 ตารางเมตร', right: 'ตัว', hot: c === 26 }); }
      g.restore();
    },
    caps: (() => { const out = [], c = (id, a, b, lines, y) => { const L = E(id) - A(id); out.push({ t0: A(id) + a * L + (a ? 0 : 0.02), t1: A(id) + b * L - 0.02, y: y || 300, lines }); }, big = (s, col, px) => [px || 118, [s, col || CO, 800]], sub = (s) => [66, [s, CB, 600]];
      out.push({ t0: 0, t1: E('cover') - 0.02, y: 330, instant: true, lines: [[156, ['มดซอมบี้', RED, 800]], [112, ['มีจริง ในป่าไทย!', CB, 800]]] });
      c('h1', 0.02, 0.4, [big('มันยังเดินได้')]); c('h1', 0.4, 0.98, [big('แต่ขาของมัน', RED), sub('มีตัวอื่นคุมอยู่')]);
      c('h2', 0.02, 0.32, [big('ราวเที่ยงวันนี้')]); c('h2', 0.32, 0.98, [big('มันจะกัดใบไม้', RED), sub('เป็นครั้งสุดท้ายในชีวิต')]);
      c('n1', 0.02, 0.37, [big('ที่จังหวัดตรัง')]); c('n1', 0.37, 0.98, [big('มดงานปกติ'), sub('เดินตามกันเป็นแถว')]);
      c('n2', 0.02, 0.24, [big('ตัวที่ติดเชื้อ', RED)]); c('n2', 0.24, 0.62, [big('ชักจนร่วง!', RED)]); c('n2', 0.62, 0.98, [big('เดินสะเปะสะปะ'), sub('อยู่ตัวเดียว')]);
      c('w1', 0.02, 0.5, [big('ตัวที่คุมคือ เชื้อรา', RED, 104)]); c('w1', 0.5, 0.98, [big('โตแทรกทั่วร่าง')]);
      c('w2', 0.02, 0.33, [big('มันปีนต้นไม้เล็ก ๆ', null, 104)]); c('w2', 0.33, 0.68, [big('หยุดราว 25 ซม.', RED), sub('สูงจากพื้นป่า')]); c('w2', 0.68, 0.98, [big('ตรงที่อากาศ'), sub('เหมาะกับเชื้อราพอดี')]);
      c('w3', 0.02, 0.4, [big('ราวเที่ยง')]); c('w3', 0.4, 0.98, [big('กัดเส้นใบเต็มแรง', RED, 108)]); c('w4', 0.02, 0.98, [big('กรามล็อก!', RED), sub('ปล่อยไม่ได้อีกเลย')]);
      c('d1', 0.02, 0.28, [big('ตายคาใบไม้')]); c('d1', 0.28, 0.98, [big('ก้านเชื้อรา', RED), sub('งอกออกมาจากหลังหัว')]); c('d2', 0.02, 0.98, [big('ปล่อยสปอร์'), sub('รอเกาะมดตัวถัดไป')]);
      c('g1', 0.02, 0.36, [big('“สุสานมด”', RED), sub('นักวิจัยเรียกที่แบบนี้')]); c('g1', 0.36, 0.72, [big('แค่ 1 ตารางเมตร'), sub('จุดที่แน่นที่สุด')]); c('g1', 0.72, 0.98, [big('มดตาย 26 ตัว', RED)]);
      c('b1', 0.02, 0.53, [big('ที่น่าขนลุกที่สุด')]); c('b1', 0.53, 0.98, [big('คือสมองของมัน', RED)]); c('b2', 0.02, 0.45, [big('ในสมอง ไม่มีราเลย', null, 104)]); c('b2', 0.45, 0.98, [big('มันล้อมกล้ามเนื้อ', RED, 108), sub('แทนที่จะเข้าสมอง')]);
      c('b3', 0.02, 0.98, [big('เหมือนคนเชิดหุ่น'), sub('ที่คอยดึงเชือก')]);
      c('s1', 0.02, 0.26, [big('คนไม่ต้องกลัว')]); c('s1', 0.26, 0.98, [big('ร่างเราอุ่นเกินไป'), sub('สำหรับราพวกนี้')]);
      c('s2', 0.02, 0.42, [big('ส่งให้เพื่อน'), sub('ที่ชอบหนังซอมบี้')]); c('s2', 0.42, 1.12, [big('ถ้าสมองเป็นของเรา', null, 104), [84, ['แต่ขาไม่ใช่?', RED, 700]]]); return out; })(),
    trans: TKS.trans,
    audio: (() => { const a = [[0.05, 'hit'], [0.3, 'shimmer']]; TK.forEach((q, i) => i && a.push([q.t0 - 0.3, 'whoosh'])); a.push([FR('h1', 0.1), 'skitter'], [FR('h1', 0.45), 'hit'], [FR('h2', 0.3), 'skitter'], [FR('n1', 0.4), 'skitter'], [FR('n2', 0.15), 'skitter'], [FR('n2', 0.24), 'skitter'], [tF, 'glide'], [tF + 0.72, 'hit'], [FR('n2', 0.75), 'skitter'], [FR('w1', 0.3), 'squish'], [FR('w1', 0.5), 'squish'], [FR('w1', 0.7), 'squish'], [FR('w2', 0.1), 'skitter'], [FR('w2', 0.3), 'skitter'], [FR('w2', 0.45), 'bell'], [FR('w3', 0.15), 'skitter'], [BITE, 'crunch'], [BITE + 0.05, 'hit'], [FR('w4', 0.05), 'tok'], [FR('d1', 0.45), 'squish'], [FR('d1', 0.65), 'squish'], [FR('d1', 0.93), 'shimmer'], [FR('b1', 0.35), 'glide'], [FR('b2', 0.14), 'bell'], [FR('b2', 0.52), 'squish'], [FR('b3', 0.2), 'soft'], [FR('b3', 0.45), 'hit'], [FR('s1', 0.5), 'chime'], [FR('s2', 0.42), 'soft'], [FR('s2', 0.5), 'chime']); for (let i = 0; i < 26; i++) a.push([CT[0] + i / 25 * CT[1], 'blip']); for (let s = Math.ceil(C0); s < BITE; s++) a.push([s, 'tick']); return a; })(),
    bed: [VOICE && VE.voiceBed(VOICE), CK.musicBed(0.1, A('w1') - 0.1, { bpm: 112, prog: ['Am', 'Am', 'F', 'E'], pat: [0, -1, -1, 1, -1, 2, -1, -1, 0, -1, -1, 1, -1, 3, -1, -1], mv: 0.032, bv: 0.036, shk: 0.006, rel: 0.3, pad: 0.012 }), CK.musicBed(A('w1'), A('d1') - 0.1, { bpm: 130, prog: ['Dm', 'Am', 'F', 'E'], pat: [0, -1, 1, -1, 2, -1, 1, -1, 0, -1, 1, -1, 3, -1, 2, -1], mv: 0.032, bv: 0.04, shk: 0.01, rel: 0.22 }), CK.musicBed(A('d1'), A('b1') - 0.1, { bpm: 104, prog: ['Am', 'F', 'Dm', 'E'], pat: [0, -1, 2, -1, -1, 1, -1, 3, 0, -1, 2, -1, -1, 1, -1, -1], mv: 0.032, bv: 0.036, shk: 0.007, rel: 0.25, pad: 0.012 }), CK.musicBed(A('b1'), A('s1') - 0.1, { bpm: 84, prog: ['Am', 'Em', 'F', 'E'], pat: [0, -1, -1, 1, -1, -1, 2, -1, 0, -1, -1, 1, -1, -1, 3, -1], mv: 0.034, bv: 0.03, pad: 0.018, rel: 0.6 }), CK.musicBed(A('s1'), E('end') - 0.6, { bpm: 126, prog: ['C', 'G', 'Am', 'F'], pat: [0, -1, 2, 1, 3, -1, 2, 1, 0, -1, 2, 3, 1, 2, 3, -1], mv: 0.034, bv: 0.044, shk: 0.012, rel: 0.2 })].filter(Boolean),
  });
})();
