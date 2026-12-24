/* จ้องกระจก แล้วหน้าเปลี่ยน (strange-face-in-the-mirror illusion): Reel formula, series เรื่องแปลก แต่จริง, slot know-b, 24 Dec 2026.
   Build: node build.js chong-krajok.js chong-krajok.html --kit fact,clay,cute,dhamma --data vo=vo-chong-krajok.json
   Sources: G. B. Caputo (psychologist, University of Urbino), "Strange-face-in-the-mirror illusion", Perception 39(7) 2010, 1007-1008: 50 healthy young adults, dim lamp, mirror at about 40 cm, 10 minutes; after about a minute all began to see apparitions;
     66% huge deformations of the own face, 48% fantastical / monstrous beings, 28% an unknown person, 28% archetypal face, 18% animal (cat, pig, lion), 18% a parent's face with changed traits (8% alive, 10% deceased = 5 of 50): zenodo.org/records/896651, PMC4258311, mindhacks.com 18 Sep 2010.
   Why (proposed, not proven): Troxler fading makes the features fade, the brain fills the gap from its wiring, expectations and experience; blinking or moving the eyes brings the face back: Scientific American, Illusion Chasers "Locking eyes with a monster" + "Vanished without a trace". Troxler 1804, coloured patches on a wall.
   Caution line: apparitions are more intense in schizophrenia (Caputo et al. 2012, Schizophrenia Bulletin, via PMC4258311).
   The on-screen test is real: the pastel patches do not change at all while the voice says they fade.
   The timer counts real seconds from "เริ่ม!" until the light comes back. */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, CO = KD.pal.gold, CB = KD.pal.cream, RED = '#ffb08e', BR = '#5a3c22';
  const cl = U.clamp, ez = U.easeIO, lerp = U.lerp;
  const SPAN = [['cover', 1.8], ['h1', 6], ['h2', 7], ['r1', 3.2], ['r2', 3.4], ['r3', 2.5], ['r4', 2.8], ['q1', 2.4], ['x1', 8.6], ['x2', 4.6], ['w1', 7], ['w2', 4.2], ['w3', 4.2], ['t1', 6], ['l1', 4], ['s1', 4], ['s2', 6], ['end', 1.5]];
  const TAIL = 0.22, LEAD = 0.14;
  const VO = window.DATA && DATA.vo, VS = VO && Object.assign({}, VO, { cover: VO.cover && [VO.cover[0], VO.cover[1] - 0.4], segs: VO.segs.map(([a, b]) => [a, b - TAIL]) });
  /* the stare lasts exactly 60 real seconds: the silent part of the dot test takes up the difference */
  const at2 = (Q) => Q.at('l1') + 0.22 * Q.dur('l1') - Q.at('h1') - 0.93 * Q.dur('h1'), B0 = VE.beats(SPAN.map((x) => x.slice()), VS, LEAD), fix = 60 - at2(B0); SPAN.find((x) => x[0] === 'x1')[1] += Math.max(-0.8, Math.min(2, fix)); window.__stare = 60 - fix;
  const B = VE.beats(SPAN.map((x) => x.slice()), VS, LEAD), A = (id) => B.at(id), E = (id) => B.end(id), VOICE = VE.voice(VO, B), IDS = SPAN.map((x) => x[0]);
  window.__beats = IDS.map((id) => [id, +A(id).toFixed(2), +E(id).toFixed(2)]);
  const beatOf = (t) => { for (const id of IDS) if (t < E(id)) return id; return 'end'; };
  const X0 = 0.3, Z0 = -0.1, LK = [X0 + 0.62, 3.02, -1.7];
  const TAKES = [
    ['cover', null, [['cover', 0, 0.46, 0.15, 12.6, [X0 + 0.52, 3.2, -1.7]], ['cover', 0.55, 0.44, 0.14, 11, [X0 + 0.56, 3.3, -1.7]], ['cover', 0.95, 0.42, 0.16, 11.8, [X0 + 0.56, 3.25, -1.7]], ['h1', 0.28, 0.34, 0.24, 20, [0, 3.0, -1.2]], ['h1', 0.62, 0.36, 0.22, 18, [0.2, 3.0, -1.2]], ['h1', 1, 0.43, 0.17, 14.2, LK]]],
    ['h2', 'iris', [['h2', 0, 0.3, 0.2, 15, [-6.3, 2.9, 5.2]], ['h2', 0.3, 0.26, 0.28, 20, [-4.8, 2.6, 3.6]], ['h2', 0.6, 0.14, 0.52, 45, [0.35, 2.2, -0.8]], ['h2', 1, 0.05, 0.48, 41, [0.5, 2.3, -0.9]]]],
    ['r1', 'iris', [['r1', 0, 0.44, 0.17, 14.4, LK], ['r1', 0.9, 0.4, 0.15, 12.6, LK], ['r2', 0.9, 0.5, 0.16, 13, LK], ['r3', 0.9, 0.43, 0.14, 12.2, LK], ['r4', 0.9, 0.4, 0.14, 11.4, LK], ['q1', 1, 0.36, 0.22, 17.5, [0.3, 3.0, -1.2]]]],
    ['x1', 'fade', [['x1', 0, 0.4, 0.2, 15, LK], ['x2', 1, 0.4, 0.2, 15, LK]]],
    ['w1', 'iris', [['w1', 0, 0.1, 0.3, 25, [-0.2, 2.9, -1]], ['w1', 0.5, 0.0, 0.24, 21, [-0.15, 2.95, -0.6]], ['w1', 1, -0.1, 0.2, 18, [-0.15, 3.05, -0.6]]]],
    ['w2', 'iris', [['w2', 0, 0.46, 0.16, 14, LK], ['w2', 0.9, 0.42, 0.14, 12, LK], ['w3', 0.4, 0.4, 0.2, 14, [X0 + 0.5, 3.3, -1.2]], ['w3', 1, 0.44, 0.18, 13.6, [X0 + 0.55, 3.2, -1.4]]]],
    ['t1', 'fade', [['t1', 0, 0.5, 0.16, 14.6, [X0 + 0.45, 3.02, -1.7]], ['t1', 1, 0.46, 0.13, 11.6, [X0 + 0.5, 3.1, -1.8]], ['l1', 0.5, 0.42, 0.17, 14, [X0 + 0.4, 3.0, -1.4]], ['s1', 0.2, 0.24, 0.2, 16.5, [0.4, 2.9, -0.4]], ['s1', 1, 0.16, 0.18, 14.5, [0.4, 2.95, 0]]]],
    ['s2', 'iris', [['s2', 0, 0.34, 0.22, 21, [-0.1, 3.0, -0.8]], ['s2', 0.5, 0.4, 0.18, 16.5, [0.1, 3.0, -1.1]], ['s2', 1, 0.43, 0.16, 14.6, [0.4, 3.0, -1.3]], ['end', 1, 0.44, 0.16, 14, [0.4, 3.0, -1.3]]]] ];
  const TKS = KD.takes(B, TAKES), FR = TKS.fr, TK = TKS.list;
  const PL = { h2: 'lab', w1: 'study', x1: 'none', x2: 'none' }, plOf = (id) => PL[id] || 'mirror';
  const START = FR('h1', 0.93), LIGHT = FR('l1', 0.22);
  /* who is in the glass: [time, face]; mist rolls over the glass at each change */
  const WHO = [[0, 'mon'], [FR('cover', 0.56), 'cat'], [E('cover') + 0.02, 'self'], [FR('r2', 0.12), 'str'], [FR('r3', 0.12), 'cat'], [FR('r4', 0.12), 'mon'], [A('w2') - 0.4, 'self'], [FR('w3', 0.36), 'str'], [FR('w3', 0.6), 'cat'], [FR('w3', 0.84), 'gma'], [A('t1') - 0.3, 'self'], [FR('t1', 0.34), 'mom'], [LIGHT, 'self'], [A('s2') - 0.4, 'fr'], [FR('s2', 0.6), 'cat2']];
  const NOMIST = [A('w2') - 0.4, A('t1') - 0.3, LIGHT, A('s2') - 0.4];
  const NUM = { r1: ['66%', 0.2], r2: ['28%', 0.2], r3: ['18%', 0.2], r4: ['48%', 0.2] };
  const SRC = { h2: 'G. Caputo ม.เออร์บิโน อิตาลี 2010 · ภาพจำลอง', r1: 'Caputo 2010 · คนสุขภาพดี 50 คน', r2: 'Caputo 2010 · คนสุขภาพดี 50 คน', r3: 'Caputo 2010 · คนสุขภาพดี 50 คน', r4: 'Caputo 2010 · คนสุขภาพดี 50 คน', w1: 'I. Troxler ค.ศ. 1804 · ภาพจำลอง', w2: 'คำอธิบายที่นักวิจัยเสนอ · Scientific American', w3: 'คำอธิบายที่นักวิจัยเสนอ · Scientific American', t1: 'Caputo 2010 · 10% ของ 50 คน', s1: 'ผู้ป่วยจิตเภทเห็นภาพแรงกว่า · Caputo 2012' };
  const mix = (a, b, k) => '#' + new T.Color(a).lerp(new T.Color(b), k).getHexString();
  /* room light: 1 = lamp on, 0 = only candles */
  const bright = (t) => { const id = beatOf(t); if (t < A('h1')) return 0.12; if (id === 'h1') return ez(cl((t - A('h1')) / 0.5)) * (1 - ez(cl((t - FR('h1', 0.2)) / 0.5))); if (id === 'l1') return t < LIGHT ? 0 : ez(cl((t - LIGHT) / 0.4)); return id === 's1' ? 1 : id === 's2' || id === 'end' ? 0.16 : 0; };

  KD.run({
    DUR: B.DUR, file: 'chong-krajok', title: 'จ้องกระจก 1 นาที หน้าจะเปลี่ยน', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'เรื่องแปลก แต่จริง', color: '#2ee6c5', icon: 'globe', bg: ['#4a3322', '#8a6a44'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
    post: KD.post(KC.focusOn((S) => S.foc, 0)),
    bgAt: (t) => { const p = plOf(beatOf(t)); if (p === 'lab') return ['#262c40', '#5b5464']; if (p === 'study') return ['#8f8470', '#c9b08a']; const k = bright(t); return [mix('#232a3f', '#b9c6c4', k), mix('#4f444a', '#e2d3b6', k)]; },
    setup({ scene, renderer }) {
      FK.softSfx(); KC.seed(17); const S = { L: KD.lights(scene, renderer) }, R = VE.registerSfx, AU = VE.audio;
      R('whoosh', (t) => AU.noise(t, 0.2, { type: 'bandpass', f: 700, f2: 2600, q: 0.8, vol: 0.028 }));
      R('mist', (t) => { AU.noise(t, 0.6, { type: 'bandpass', f: 1900, f2: 800, q: 0.9, vol: 0.022 }); AU.tone(t + 0.05, 392, 0.5, { f2: 330, type: 'sine', vol: 0.02, rel: 0.3 }); });
      R('hit', (t) => { AU.tone(t, 196, 0.12, { f2: 130, type: 'triangle', vol: 0.05, rel: 0.12 }); AU.noise(t, 0.06, { type: 'bandpass', f: 1500, f2: 800, q: 0.7, vol: 0.028 }); });
      R('heart', (t) => { AU.tone(t, 150, 0.09, { f2: 112, type: 'sine', vol: 0.045, rel: 0.08 }); AU.tone(t + 0.2, 135, 0.09, { f2: 105, type: 'sine', vol: 0.032, rel: 0.08 }); });
      R('tick', (t) => AU.tone(t, 1250, 0.018, { type: 'sine', vol: 0.02, rel: 0.03 }));
      R('click', (t) => { AU.noise(t, 0.03, { type: 'bandpass', f: 2400, f2: 1600, q: 1.2, vol: 0.05 }); AU.tone(t, 620, 0.03, { type: 'triangle', vol: 0.03, rel: 0.03 }); });
      const G = (S.G = {}), nm = (c, n) => { c.userData.nm = n; return c; };
      const mi = (S.mi = KC.mirrorSet(T)), lb = (S.lb = KC.mirrorLabSet(T)), st = (S.st = KC.studySet(T)); G.mirror = mi.g; G.lab = lb.g; G.study = st.g;
      Object.values(G).forEach((g) => { KD.calm(g, { k: 0.45 }); scene.add(g); g.visible = false; });

      /* the lead, and everybody who can stand in the glass (same clothes, other head) */
      const LEAD = { hairStyle: 'long', hair: '#33251e', lashes: true, top: '#cf9f45', bottom: '#4f566c', sleeve: 'long', scale: 1.04 }, FRD = { hairStyle: 'short', hair: '#2b211c', top: '#6f8f8a', bottom: '#4d4a52', sleeve: 'short', scale: 1.08 };
      const mk = (n, o, p) => { const c = nm(KD.person(T, o), n); c.visible = false; (p || scene).add(c); return c; }, tw = (n, o) => mk(n, o, mi.mir);
      S.C = { lead: mk('มุก', LEAD), frd: mk('ต้น', FRD), res: mk('ผู้วิจัย', { hairStyle: 'short', hair: '#6a5a4c', glasses: true, top: '#f0ead9', bottom: '#5b6172', sleeve: 'long', scale: 1.08 }), dr: mk('ทรอกซ์เลอร์', { hairStyle: 'boy', hair: '#6b4630', top: '#4c5a66', trim: '#f4ead4', bottom: '#5b4a3c', sleeve: 'long', scale: 1.08 }) };
      const tail = (o) => Object.assign({}, LEAD, { expr: 'none' }, o);
      S.W = { self: tw('เงา', LEAD), str: tw('เงาคนแปลกหน้า', Object.assign({}, LEAD, { hairStyle: 'old', hair: '#5d5148', brow: '#4a3f37', lashes: false, old: true, mustache: '#4a3f37', skin: '#cf9a6e' })), cat: KD.catHead(tw('เงาแมว', tail({ hairStyle: 'none', skin: '#d99a55' }))), mon: KD.monsterHead(tw('เงาปีศาจ', tail({ hairStyle: 'none', skin: '#7c9080' }))), gma: tw('เงาคนแก่', Object.assign({}, LEAD, { hairStyle: 'bun', hair: '#b9b0a4', brow: '#a9a094', old: true })), mom: tw('เงาแม่', { hairStyle: 'bun', hair: '#b5aca0', brow: '#a39a8e', old: true, lashes: true, top: '#7f95b8', bottom: '#8a6a52', sleeve: 'long', scale: 1.04 }), fr: tw('เงาต้น', FRD), cat2: KD.catHead(tw('เงาแมวต้น', Object.assign({}, FRD, { hairStyle: 'none', expr: 'none', skin: '#a9a39b' })), '#a9a39b') };
      S.W.mon.userData.o.skin = '#7c9080';
      /* fifty volunteers, seen from behind */
      const looks = [['short', '#33251e', '#8d9aa6'], ['long', '#4a3026', '#b88a80'], ['boy', '#5a4030', '#a7a583'], ['bun', '#2f2622', '#c9b694'], ['short', '#6b4a34', '#6f8784'], ['long', '#2b211d', '#9a88a6'], ['boy', '#2a2320', '#b5744f'], ['bun', '#6a4630', '#87a0b0']].map(([h, c, top], i) => { const p = KD.person(T, { hairStyle: h, hair: c, top, bottom: ['#4d4a52', '#5b5468', '#4f5a66'][i % 3], sleeve: i % 2 ? 'long' : 'short', scale: 0.95 + 0.02 * (i % 4) }); KD.pose(p, { seat: 'stand', arms: 'hang' }); return KD.bake(p, 0.055); });
      S.cr = KD.crowd(lb.g, looks, lb.spots.map((q) => ({ x: q.x, z: q.z, ry: PI })));
      S.clip = KD.prop(KC.clipboard(T), 'กระดานจด'); S.C.res.userData.up.add(S.clip); S.clip.position.set(0, 0.44, 0.56); S.clip.rotation.set(-0.75, PI, 0); S.clip.userData.heldBy = S.C.res;
      S.brain = KC.brain(T, ['#ffc6b8', '#eda99c']); S.brain.userData.fx = true; S.brain.visible = false; scene.add(S.brain); S.chips = [0, 2, 1].map((k) => { const c = KC.faceChip(T, k); c.userData.fx = true; c.visible = false; scene.add(c); return c; });
      const lab = (s, o) => { const l = KD.label(T, s, Object.assign({ px: 54, h: 0.58, tail: true, color: BR }, o || {})); l.visible = false; scene.add(l); return l; };
      S.lab = { yr: lab('ค.ศ. 1804', { px: 64, h: 0.72, tail: false }), no: lab('อย่าลองนะ!', { px: 60, h: 0.62, color: '#b5442e' }), ha: lab('ผีไม่มีจริงหรอก', { px: 52, h: 0.56 }) };
      S.pt = new T.PointLight(0xb9c4e6, 0, 30); S.pt.position.set(-6, 8, 6); scene.add(S.pt);
      S.foc = new T.Object3D(); scene.add(S.foc);
      KC.shadows(scene, [].concat(mi.noCast, lb.noCast, st.noCast)); S.cr.forEach((o) => o.traverse((m) => { if (m.isMesh && m.material.transparent) m.castShadow = false; }));
      return S;
    },
    update(t, S, { camera }) {
      const id = beatOf(t), pl = plOf(id), C = S.C, W = S.W, mi = S.mi, at = (b, f, w) => ez(cl((t - FR(b, f)) / w));
      Object.entries(S.G).forEach(([k, g]) => (g.visible = k === pl)); TKS.cam(camera, t);
      const b = pl === 'mirror' ? bright(t) : pl === 'lab' ? 0.25 : 0.75; S.L.mood(0); const hi = pl === 'mirror' ? 0.8 : 1; S.L.key.intensity *= lerp(0.42, hi, b); S.L.hemi.intensity *= lerp(0.5, hi, b); S.L.fill.intensity = lerp(0.12, 0.2, b);
      [C, W].forEach((o) => Object.values(o).forEach((c) => { c.visible = false; })); Object.values(S.lab).forEach((l) => (l.visible = false)); S.brain.visible = false; S.chips.forEach((c) => (c.visible = false));
      const place = (c, x, z, ry, ex, P) => { c.visible = true; c.position.set(x, 0, z); c.rotation.set(0, ry || 0, 0); KD.rest(c, Object.assign({ seat: 'stand', arms: 'hang', turn: 0, tilt: 0 }, P || {})); if (ex) c.userData.setExpr(ex); return c; };
      const say = (k, x, y, z, a, e) => { if (t < a || t > e) return; const l = S.lab[k], s = U.easeBack(cl((t - a) / 0.35)) * (1 - cl((t - e + 0.25) / 0.25)); if (s < 0.02) return; l.visible = true; l.scale.set(l.userData.base[0] * s, l.userData.base[1] * s, 1); l.position.set(x, y, z); };
      const foc = (x, y, z) => S.foc.position.set(x, y, z);

      if (pl === 'mirror') { mi.tick(t); mi.lamp(b > 0.2 ? b : 0); mi.candle(lerp(0.62, 0.25, b), lerp(1.0, 0.2, b));
        let who = WHO[0][1]; for (const [q, w] of WHO) if (t >= q) who = w; let m = 0; for (const [q] of WHO.slice(1)) if (!NOMIST.includes(q)) m = Math.max(m, 1 - Math.abs(t - q) / 0.34); mi.mist((id === 'w3' ? 0.75 : 0.97) * ez(cl(m * 1.25)), id === 't1' ? '#d9c4a0' : '#8f9aa6');
        const fin = id === 's2' || id === 'end', turned = id === 's1' || (id === 'l1' && t > LIGHT);
        /* the starer: lead, or her friend in the last scene */
        const st = fin ? C.frd : C.lead, sway = 0.012 * Math.sin(t * 0.8), near = id === 't1' || id === 'l1' ? at('t1', 0, 0.01) : 0, z = lerp(Z0, -0.72, near) , x = X0;
        const jump = id === 'q1' ? at('q1', 0.04, 0.35) * (1 - 0.35 * at('q1', 0.6, 0.6)) : fin ? at('s2', 0.64, 0.3) : 0, lean = id === 'r1' ? 0.1 * at('r1', 0.2, 0.8) : id === 'r2' ? 0.1 * (1 - at('r2', 0.5, 0.8)) : 0;
        const ex = who === 'mom' ? 'smile' : fin ? (jump > 0.3 ? 'surprised' : 'smile') : id === 'cover' || jump > 0.3 ? 'surprised' : id === 'r1' ? 'worried' : 'neutral';
        const P = { arms: 'hang', arms2: 'guard', mix: jump, bow: lean, step: null }, rot = PI, touch = id === 't1' ? at('t1', 0.48, 1.0) : id === 'l1' ? 1 - at('l1', 0.2, 0.5) : 0;
        const act = (c, zz, e) => { place(c, x + sway, zz + 0.42 * jump, rot, e, P); if (fin && jump < 0.05) for (const s of [-1, 1]) KD.armP(c, s, { p: [s * 0.4, 0.1, 0.16], d: [-s * 0.75, -0.55, 0.3], n: [-s * 0.3, 0, -1] }, 1); if (touch > 0) KD.armP(c, -1, { p: [-0.24, 0.84, 0.92], d: [0.02, 1, 0.06], n: [0, 0, 1] }, touch); return c; };
        if (!turned) act(st, z, ex);
        if (!turned && W[who]) { const c = act(W[who], z, ['cat', 'mon', 'cat2'].includes(who) ? null : who === 'str' ? 'neutral' : who === 'gma' ? 'neutral' : ex);
          /* r1: the face bends like soft clay */
          const q = who === 'self' && id === 'r1' ? at('r1', 0.14, 0.7) : 0, a = t * 2.6; KD.warp(c, 1 + q * 0.36 * Math.sin(a), 1 - q * 0.3 * Math.sin(a) + q * 0.12, 1, q * 0.26 * Math.sin(a * 0.7 + 1));
          const f = KD.faceMesh(c); if (f && who === 'self') f.material.opacity = id === 'w2' ? 1 - at('w2', 0.3, (E('w2') - A('w2')) * 0.5) : id === 'w3' ? 0 : 1; }
        if (turned) { const k = at('l1', 0.45, 0.9), c = C.lead; const zz = lerp(-0.72, 0.5, at('l1', 0.42, 1.4)), n = id === 's1' ? at('s1', 0.12, 0.5) : 0; const walk = zz > -0.5 && zz < 0.49; place(c, x, zz, PI - (PI - 0.12) * k, 'smile', { step: walk ? (zz + 0.5) * 6.35 : null }); if (n > 0) KD.armP(c, 1, { p: [0.36, 0.7, 0.52], d: [-0.05, 1, 0.06], n: [0, 0, 1] }, n); const c2 = W.self; place(c2, x, zz, PI - (PI - 0.12) * k, 'smile', { step: walk ? (zz + 0.5) * 6.35 : null }); if (n > 0) KD.armP(c2, 1, { p: [0.36, 0.7, 0.52], d: [-0.05, 1, 0.06], n: [0, 0, 1] }, n); KD.faceMesh(c2).material.opacity = 1; KD.warp(c2, 1, 1, 1, 0); if (id === 's1') { say('no', x + 0.1, 4.45, zz + 0.2, FR('s1', 0.55), E('s1') - 0.1); C.lead.userData.setExpr('neutral'); c2.userData.setExpr('neutral'); } }
        if (fin) say('ha', X0 + 0.75, 4.75, 0, FR('s2', 0.06), FR('s2', 0.42));
        foc(X0 + 0.5, 3, turned || fin ? -0.6 : -2.6);
        /* the brain hands out other faces */
        if (id === 'w3') { const k = U.easeBack(cl((t - A('w3') - 0.35) / 0.4)), bx = X0 + 0.2, by = 4.6 + 0.06 * Math.sin(t * 3), bz = 0.0; S.brain.visible = k > 0.02; S.brain.scale.setScalar(0.92 * k); S.brain.position.set(bx, by, bz); S.brain.rotation.set(0.15, 0.5 + 0.1 * Math.sin(t * 2), 0); const hd = [X0, 3.05, mi.zm + 0.35];
          S.chips.forEach((c, i) => { const go = FR('w3', [0.36, 0.6, 0.84][i]) - 0.5, u = cl((t - go) / 0.5), a = t * 1.6 + i * 2.1, k0 = cl((t - A('w3') - 0.6 - i * 0.12) / 0.3); if (u >= 1 || k0 <= 0) return; c.visible = true; const o = [[bx + 1.02, by + 0.2], [bx + 0.98, by - 0.62], [bx + 1.78, by - 0.18]][i].concat(bz + 0.2); o[1] += 0.06 * Math.sin(a * 2), e = u * u; const tx = hd[0] + 0.55; c.position.set(lerp(o[0], tx, e), lerp(o[1], hd[1], e) + 0.35 * Math.sin(PI * u), lerp(o[2], hd[2], e)); c.scale.setScalar(k0 * (1 - 0.35 * u)); c.quaternion.copy(camera.quaternion); }); }
      }

      if (pl === 'lab') { const n = S.lb.spots.length, k0 = FR('h2', 0.62); S.pt.intensity = 0.5; for (let i = 0; i < n; i++) { const q = S.lb.spots[i], w = (q.x + 7) / 14 * 0.7 + (3 - q.z) / 10 * 0.5; S.lb.face(i, cl((t - k0 - w) / 0.4) * (0.86 + 0.14 * Math.sin(t * 3 + i * 1.7))); } S.cr.forEach((o, i) => { o.rotation.y = PI + 0.05 * Math.sin(t * 0.9 + i * 2.2); });
        const c = place(C.res, -6.55, 5.35, 0.55, 'neutral', { nod: 0.16 }); for (const s of [-1, 1]) KD.armP(c, s, { p: [s * 0.3, 0.24, 0.42], d: [-s * 0.1, 0.62, 0.62], n: [-s, 0, 0] }, 1); const f = at('h2', 0.25, 1.6); foc(lerp(-6.5, 0, f), 3, lerp(5.2, 0, f)); } else S.pt.intensity = 0;

      if (pl === 'study') { S.st.tick(t); const c = place(C.dr, 1.5, 0.6, -1.02, 'neutral', { step: null }); KD.armP(c, -1, { p: [-0.1, 0.92, 0.4], d: [0.25, 0.95, -0.02], n: [0.2, 0, -1] }, 0); S.st.fade(cl((t - FR('w1', 0.5)) / 2.2)); foc(-0.6, 3, -0.8); say('yr', 1.4, 4.75, 0.4, FR('w1', 0.06), FR('w1', 0.5)); }
      [C, W].forEach((o) => Object.values(o).forEach((c) => { if (c.visible) c.userData.tick(t); }));
    },
    hud(g, t, { W, H }) {
      const id = beatOf(t); if (id === 'end' || id === 'cover') return; g.save();
      const pill = (x, y, s, px) => { g.font = '600 ' + px + 'px Kanit,sans-serif'; const w = g.measureText(s).width + px * 1.3, h = px * 1.7; g.fillStyle = 'rgba(244,232,208,.92)'; g.beginPath(); g.roundRect(x, y - h / 2, w, h, h / 2); g.fill(); g.fillStyle = BR; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(s, x + px * 0.65, y + 2); };
      /* the test: a dot and pastel patches of equal lightness. Nothing here moves or changes except the thin ring round the dot */
      if (id === 'x1' || id === 'x2') { const cx = W / 2, cy = 960; g.fillStyle = '#b9b8b6'; g.fillRect(0, 0, W, H); const C6 = ['#dfa9ad', '#cbb489', '#9fc3a0', '#8dc3cc', '#a9b5dd', '#cfabd2', '#d9ae92', '#93c4b8'];
        for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + 0.39, x = cx + Math.cos(a) * 400, y = cy + Math.sin(a) * 430, r = 185, q = g.createRadialGradient(x, y, 0, x, y, r); const n = parseInt(C6[i].slice(1), 16), c = (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255); for (let j = 0; j <= 6; j++) { const u = j / 6; q.addColorStop(u, 'rgba(' + c + ',' + (0.72 * (0.5 + 0.5 * Math.cos(PI * u))).toFixed(3) + ')'); } g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
        g.fillStyle = '#2f2622'; g.beginPath(); g.arc(cx, cy, 13, 0, 7); g.fill(); const u = cl((t - A('x1') - 0.4) / (E('x1') - A('x1') - 0.4)); g.lineWidth = 6; g.strokeStyle = 'rgba(47,38,34,.2)'; g.beginPath(); g.arc(cx, cy, 34, 0, 7); g.stroke(); g.strokeStyle = '#2f2622'; g.beginPath(); g.arc(cx, cy, 34, -PI / 2, -PI / 2 + PI * 2 * u); g.stroke(); g.restore(); return; }
      if (SRC[id]) pill(64, 1330, SRC[id], 27);
      if (t >= START && t < E('l1') - 0.1 && plOf(id) === 'mirror') { const el = Math.min(t, LIGHT) - START; KD.timer(g, { n: String(Math.floor(el + 0.02)), p: el / (LIGHT - START), label: 'วินาทีที่จ้องกระจก', right: t >= LIGHT ? 'เปิดไฟ!' : '', hot: el > (LIGHT - START) - 10, pulse: t < LIGHT ? Math.exp(-(el % 1) * 7) * 0.6 : 0 }); }
      if (NUM[id]) { const [s, f] = NUM[id], a = cl((t - FR(id, f)) / 0.18) * cl((E(id) - 0.15 - t) / 0.15); if (a > 0) { const k = 1 + 0.45 * Math.pow(1 - a, 2); g.globalAlpha = a; g.save(); g.translate(W / 2 - 60, 1190); g.scale(k, k); g.font = '800 200px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 30; g.strokeStyle = 'rgba(52,34,22,.92)'; g.strokeText(s, 0, 0); g.fillStyle = '#ffc98a'; g.fillText(s, 0, 0); g.restore(); g.globalAlpha = 1; } }
      /* one slow blink brings the own face back */
      if (id === 'l1') { const k = Math.max(0, 1 - Math.abs(t - LIGHT) / 0.26), e = ez(cl(k * 1.3)); if (e > 0) { g.fillStyle = '#1d1512'; const h = H * 0.62 * e; g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, h * 0.82); g.quadraticCurveTo(W / 2, h * 1.18, 0, h * 0.82); g.fill(); g.beginPath(); g.moveTo(0, H); g.lineTo(W, H); g.lineTo(W, H - h * 0.62); g.quadraticCurveTo(W / 2, H - h * 0.95, 0, H - h * 0.62); g.fill(); } }
      g.restore();
    },
    caps: (() => { const out = [], c = (id, a, b, lines, y) => { const L = E(id) - A(id); out.push({ t0: A(id) + a * L + (a ? 0 : 0.02), t1: A(id) + b * L - 0.02, y: y || 300, lines }); }, big = (s, col) => [118, [s, col || CO, 800]], sub = (s) => [66, [s, CB, 600]];
      out.push({ t0: 0, t1: E('cover') - 0.02, y: 330, instant: true, lines: [[132, ['จ้องกระจก 1 นาที', CB, 800]], [150, ['หน้าจะเปลี่ยน!', RED, 800]]] });
      c('h1', 0.04, 0.44, [big('ปิดไฟ'), sub('ให้เหลือแค่แสงสลัว')]); c('h1', 0.44, 0.98, [big('จ้องตาตัวเอง'), sub('ในกระจก อย่าหันไปไหน')]);
      c('h2', 0.05, 0.5, [big('ให้ 50 คน ลองทำ'), sub('นักจิตวิทยาอิตาลี ปี 2010')]); c('h2', 0.5, 0.98, [big('เห็นบางอย่าง ทุกคน', RED), sub('หลังผ่านไปราว 1 นาที')]);
      c('r1', 0.06, 0.98, [big('หน้าตัวเองบิดเบี้ยว')]); c('r2', 0.04, 0.98, [big('คนแปลกหน้า'), sub('จ้องกลับมา')]); c('r3', 0.04, 0.98, [big('หน้าสัตว์'), sub('แมว หมู สิงโต')]); c('r4', 0.04, 0.98, [big('ปีศาจ!', RED), sub('สัตว์ประหลาดที่ไม่ใช่คน')]);
      c('q1', 0.02, 0.45, [big('ผีหลอกเหรอ?')]); c('q1', 0.45, 0.96, [big('พิสูจน์กับตาคุณเอง')]);
      c('x1', 0.03, 0.42, [big('จ้องจุดกลางจอ'), sub('อย่ากะพริบ อย่าขยับตา')], 270); c('x2', 0.5, 0.97, [big('สียังอยู่ครบ!', RED), sub('สมองคุณเลิกมองมันเอง')], 270);
      c('w1', 0.03, 0.46, [big('รู้กันมา 200 กว่าปี'), sub('หมอชาวสวิส ชื่อทรอกซ์เลอร์')]); c('w1', 0.46, 0.98, [big('ภาพที่นิ่งนานไป'), sub('สมองค่อย ๆ เลิกมอง')]);
      c('w2', 0.03, 0.98, [big('ตา จมูก ปาก'), sub('ค่อย ๆ เลือนหาย')]); c('w3', 0.03, 0.98, [big('สมองเลยเดา'), sub('เอาหน้าอื่นมาเติมช่องว่าง')]);
      c('t1', 0.02, 0.4, [big('ที่ขนลุกที่สุด', RED)]); c('t1', 0.4, 0.98, [big('5 คน เห็นพ่อแม่'), sub('ที่จากไปแล้ว')]);
      c('l1', 0.02, 0.97, [big('กะพริบตา เปิดไฟ'), sub('หน้าเดิมก็กลับมา')]); c('s1', 0.02, 0.97, [big('ขวัญอ่อน อย่าลอง', RED), sub('หรือกำลังรักษาอาการทางจิต')]);
      c('s2', 0.03, 0.52, [big('เพื่อนไม่กลัวผี?'), sub('ส่งคลิปนี้ไปท้าเลย')]); c('s2', 0.52, 0.98, [big('เห็นหน้าใคร?')]); return out; })(),
    trans: TKS.trans,
    audio: (() => { const a = [[0.05, 'hit']]; TK.forEach((q, i) => i && a.push([q.t0 - 0.3, 'whoosh'])); a.push([FR('h1', 0.2), 'click'], [LIGHT + 0.1, 'click'], [LIGHT + 0.25, 'chime'], [START, 'bell'], [FR('h2', 0.62), 'shimmer']); WHO.slice(1).forEach(([q]) => { if (!NOMIST.includes(q)) a.push([q - 0.3, 'mist']); }); ['r1', 'r2', 'r3', 'r4'].forEach((id) => a.push([FR(id, 0.2), 'hit'])); for (let t = START + 0.5; t < A('q1'); t += 1) if (beatOf(t) !== 'h2') a.push([t, 'heart']); for (let k = 1; k < 200; k++) { const t = START + k; if (t < LIGHT) a.push([t, 'tick']); } a.push([FR('x2', 0.5), 'bell'], [FR('t1', 0.36), 'bell'], [FR('s2', 0.6), 'hit']); return a; })(),
    bed: [VE.voiceBed(VOICE), CK.musicBed(0.1, A('x1'), { bpm: 100, prog: ['Am', 'Am', 'F', 'E'], pat: [0, -1, -1, 1, -1, 2, -1, -1, 0, -1, -1, 1, -1, 3, -1, -1], mv: 0.032, bv: 0.036, shk: 0.006, rel: 0.4, pad: 0.014 }), CK.musicBed(A('x1'), A('w1'), { bpm: 60, prog: ['Am', 'F'], pat: [0, -1, -1, -1, -1, -1, -1, -1, 2, -1, -1, -1, -1, -1, -1, -1], mv: 0.02, bv: 0.012, pad: 0.018, rel: 0.9 }), CK.musicBed(A('w1'), A('t1'), { bpm: 112, prog: ['Am', 'F', 'C', 'G'], pat: [0, -1, 1, -1, 2, -1, 1, -1, 0, -1, 1, -1, 3, -1, 2, -1], mv: 0.032, bv: 0.04, shk: 0.01, rel: 0.25 }), CK.musicBed(A('t1'), LIGHT, { bpm: 72, prog: ['F', 'Am', 'F', 'G'], pat: [0, -1, -1, 1, -1, -1, 2, -1, 0, -1, -1, 1, -1, -1, 3, -1], mv: 0.034, bv: 0.024, pad: 0.018, rel: 0.7 }), CK.musicBed(LIGHT, E('s2'), { bpm: 120, prog: ['C', 'G', 'Am', 'F'], pat: [0, -1, 2, 1, 3, -1, 2, 1, 0, -1, 2, 3, 1, 2, 3, -1], mv: 0.036, bv: 0.045, shk: 0.012, bell: true, rel: 0.25 })],
  });
})();
