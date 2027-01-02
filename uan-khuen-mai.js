/* uan-khuen-mai (comedy test, 2 Jan 2027, Dan asked): a deadpan survival video about the question "เค้าอ้วนขึ้นไหม". Series "รู้ไว้ รอดได้" as a parody of our own safety clips. Three voices: Daro (narrator), Aoede (wife), Puck (husband).
   Build: ./uan-khuen-mai.sh (needs the three vo files; a missing one = silent line with caption only). All fiction, no facts claimed.
   Comedy timing: every wrong answer = a gravestone drops in the SAME shot (no cut); silence before each punch line; the joke moves on within 3-6 s. */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, CO = KD.pal.gold, CB = KD.pal.cream, RED = '#ffb08e', BR = '#5a3c22';
  const cl = U.clamp, ez = U.easeIO, lerp = U.lerp, ph = (t, a, b) => cl((t - a) / (b - a)), pk = (t, a, b, f) => ez(ph(t, a, a + (f || 0.3))) * (1 - ez(ph(t, b - (f || 0.3), b)));
  const VO = window.DATA && DATA.vo, LEAD = 0.12;
  /* [beat, length when it has no voice, silence kept after the voice] */
  const PLAN = [['cover', 2.3, 0.45], ['h1', 5.9, 0.25], ['r1', 3.3], ['m1', 2.6, 0.2], ['a1', 1.5, 0.12], ['w1', 1.9, 0.35], ['d1', 1.35], ['m2', 3.6, 0.15], ['l2', 2.5], ['w2', 1.7, 0.35], ['d2', 1.3], ['m3', 2.2, 0.35], ['a3', 1.5, 0.05], ['d3', 1.3], ['m4', 2.1, 0.15], ['f4', 1.5], ['w4', 1.9, 0.45], ['d4', 1.5], ['m5', 6.6, 0.45], ['w5', 2.0, 0.4], ['d5', 1.4], ['m6', 2.0, 0.2], ['a6', 2.0, 0.55], ['w6', 1.1, 0.25], ['d6', 1.6], ['s1', 3.4, 0.4], ['s2', 2.9, 0.3], ['end', 1.3]];
  const sg = {}; PLAN.filter((p) => p[0] !== 'cover' && p[0] !== 'end').forEach((p, i) => (sg[p[0]] = VO && VO.segs && VO.segs[i])); sg.cover = VO && VO.cover;
  const IDS = PLAN.map((p) => p[0]), SPAN = PLAN.map(([id, d, tail]) => [id, sg[id] ? +(sg[id][1] - sg[id][0] + LEAD + (tail || 0.2)).toFixed(2) : d]);
  const B = VE.beats(SPAN, null, LEAD), A = (id, d) => B.at(id) + (d || 0), E = (id) => B.end(id), VOICE = VE.voice(VO, B); window.__beats = IDS.map((id) => [id, +A(id).toFixed(2), +E(id).toFixed(2)]);
  const beatOf = (t) => { for (const id of IDS) if (t < E(id)) return id; return 'end'; };
  const PL = (b) => (['m5', 'w5', 'd5'].includes(b) ? 'moon' : ['s1', 's2', 'end'].includes(b) ? 'hill' : 'room');
  const TOMB = [['วิธีที่ 1', 'ตอบ\nเร็วไป'], ['วิธีที่ 2', 'มอง\nนานไป'], ['วิธีที่ 3', 'พูดจริง\nไป'], ['วิธีที่ 4', 'แกล้งตาย\nตายจริง'], ['วิธีที่ 5', 'หนี\nไม่พ้น'], ['วิธีที่ 6', 'ไม่น่า\nถามกลับ']], DB = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'];
  const HX = 1.35, HZ = 0.35, WX = -1.35, WZ = 0.35, WED = { x: WX, z: WZ, ry: 0.42 };
  const TKS = KD.takes(B, [
    ['cover', null, [['cover', 0, 0.02, 0.08, 18.5, [0, 3.25, 0]], ['cover', 1, 0.02, 0.07, 17, [0.1, 3.2, 0]], ['h1', 0.55, 0.0, 0.06, 15, [0.6, 3.1, 0]], ['r1', 0.05, 0, 0.05, 11, [1.2, 3.2, 0]], ['r1', 0.95, -0.02, 0.03, 7.6, [1.35, 3.25, 0]], ['m1', 0.5, 0.0, 0.07, 16.5, [0.1, 3.2, 0]], ['a1', 0.5, 0.0, 0.07, 16, [0.3, 3.2, 0]], ['w1', 0.5, 0.05, 0.06, 14.5, [-0.35, 3.1, 0]], ['d1', 0.3, 0.02, 0.07, 17, [0.5, 3.0, 0]], ['m2', 0.5, 0.02, 0.08, 16.5, [0, 3.1, 0]], ['l2', 0.9, 0.0, 0.06, 13.8, [0.2, 3.0, 0]], ['w2', 0.6, 0.02, 0.05, 13.2, [0.15, 3.05, 0]], ['d2', 0.35, 0.02, 0.07, 17, [0.5, 3.0, 0]], ['m3', 0.5, 0.0, 0.06, 15, [0.4, 3.1, 0]], ['a3', 0.6, 0.0, 0.05, 12.5, [0.9, 3.1, 0]], ['d3', 0.4, 0.0, 0.07, 17, [0.5, 3.0, 0]], ['m4', 0.6, 0.0, 0.08, 16.5, [0.3, 3.0, 0]], ['f4', 0.7, 0.02, 0.24, 18.5, [0.45, 2.8, -0.2]], ['w4', 0.6, 0.04, 0.26, 17.5, [0.35, 2.6, -0.2]], ['d4', 1, 0.04, 0.12, 17, [0.5, 2.9, 0]]]],
    ['m5', 'iris', [['m5', 0, 0.16, 0.05, 15.5, [1.35, 3.5, 0]], ['m5', 0.95, 0.06, 0.04, 13, [1.45, 3.3, 0]], ['w5', 0.28, 0.0, 0.04, 15.5, [0.05, 3.2, 0]], ['w5', 1, 0.0, 0.04, 14.8, [0, 3.2, 0]], ['d5', 0.5, 0.0, 0.06, 16.5, [0.3, 3.1, 0]], ['d5', 1, 0.0, 0.06, 16.5, [0.3, 3.1, 0]]]],
    ['m6', 'iris', [['m6', 0, 0.0, 0.07, 16.5, [0.1, 3.2, 0]], ['a6', 0.7, 0.0, 0.05, 13.8, [0.3, 3.1, 0]], ['w6', 0.35, 0.04, 0.03, 9.2, [-1.25, 3.25, 0]], ['w6', 0.95, 0.04, 0.03, 9.0, [-1.25, 3.25, 0]], ['d6', 0.5, 0.0, 0.07, 17, [0.5, 3.0, 0]], ['d6', 1, 0.0, 0.07, 17, [0.5, 3.0, 0]]]],
    ['s1', 'fade', [['s1', 0, 0.16, 0.13, 23, [0, 3.0, -1]], ['s1', 1, 0.04, 0.12, 20, [0, 3.2, -1]], ['s2', 0.6, 0.0, 0.1, 18.5, [0, 3.2, 0]], ['end', 1, 0.0, 0.1, 18, [0, 3.2, 0]]]] ]);
  const TK = TKS.list, F = TKS.fr;
  const TD = 0.24 /* drop time */, land = (i) => A(DB[i]) + TD;

  KD.run({
    DUR: B.DUR, file: 'uan-khuen-mai', title: 'เมียถามว่า อ้วนขึ้นไหม', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'รู้ไว้ รอดได้', color: '#2ee6c5', icon: 'globe', bg: ['#4a3322', '#8a6a44'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
    post: KD.post(KC.focusOn((S) => S.foc, 0)),
    bgAt: (t) => ({ room: KD.SKY[0], moon: ['#0d1020', '#2b2c42'], hill: ['#3d4262', '#c99a78'] })[PL(beatOf(t))],
    setup({ scene, renderer }) {
      FK.softSfx(); KC.seed(51); const S = { L: KD.lights(scene, renderer) }, R = VE.registerSfx, AU = VE.audio;
      R('whoosh', (t) => AU.noise(t, 0.2, { type: 'bandpass', f: 700, f2: 2600, q: 0.8, vol: 0.03 })); R('drop', (t) => AU.tone(t, 900, 0.2, { f2: 320, type: 'sine', vol: 0.03, rel: 0.03 })); R('slam', (t) => { AU.tone(t, 170, 0.14, { f2: 105, type: 'triangle', vol: 0.06, rel: 0.16 }); AU.noise(t, 0.12, { type: 'bandpass', f: 520, f2: 260, q: 0.7, vol: 0.055 }); }); R('toll', (t) => { [392, 784.5, 1180].forEach((f, i) => AU.tone(t, f, 0.05, { type: 'sine', vol: 0.045 / (1 + i), rel: 1.1 })); });
      R('heart', (t) => { AU.tone(t, 150, 0.09, { f2: 112, type: 'sine', vol: 0.055, rel: 0.08 }); AU.tone(t + 0.2, 135, 0.09, { f2: 105, type: 'sine', vol: 0.04, rel: 0.08 }); }); R('tock', (t) => AU.tone(t, 990, 0.03, { type: 'triangle', vol: 0.045, rel: 0.07 })); R('fall', (t) => { AU.tone(t, 140, 0.1, { f2: 100, type: 'sine', vol: 0.06, rel: 0.12 }); AU.noise(t, 0.1, { type: 'bandpass', f: 420, q: 0.7, vol: 0.045 }); }); R('ting', (t) => AU.tone(t, 1568, 0.03, { type: 'sine', vol: 0.04, rel: 0.5 }));
      const hid = (o) => { o.visible = false; scene.add(o); return o; };
      const Z = (S.SETS = { room: KC.dressRoomSet(T), moon: KC.moonSet(T, DATA.world), hill: KC.tombHillSet(T, TOMB) }); Object.values(Z).forEach((s) => { KD.calm(s.g, { k: 0.25 }); scene.add(s.g); s.g.visible = false; });
      const C = (S.C = {}), P = (k, nm, o) => { C[k] = hid(KD.person(T, o)); C[k].userData.nm = nm; return C[k]; }, HUS = { hairStyle: 'short', hair: '#2f2622' }, WIF = { hairStyle: 'long', hair: '#3b2a22', lashes: true }, SUIT = { top: '#ebe7dc', bottom: '#e2ddd0', sleeve: 'long', barefoot: false, shoes: '#c9c2b2' };
      P('h', 'ผัว', Object.assign({ top: '#7f9aa3', bottom: '#5d5446', scale: 1.06 }, HUS)); P('w', 'เมีย', Object.assign({ top: '#cf8f7e', bottom: '#8a5a62', skirt: true, scale: 1.0 }, WIF)); P('hs', 'ผัว (ชุดอวกาศ)', Object.assign({ scale: 1.0 }, HUS, SUIT)); P('ws', 'เมีย (ชุดอวกาศ)', Object.assign({ scale: 0.96 }, WIF, SUIT));
      /* the husband is the one with a belly */ const belly = (c, col) => { const m = KC.mesh(T, new T.SphereGeometry(0.34, 32, 24), KC.mat(T, col), 0, 0.27, 0.1, c.userData.up); m.scale.set(0.98, 0.92, 0.88); }; belly(C.h, '#7f9aa3'); belly(C.hs, '#ebe7dc');
      for (const k of ['hs', 'ws']) { const u = C[k].userData.up; KC.bubble2(T, C[k]).children[0].material.opacity = 0.07; KC.box(T, 0.4, 0.28, 0.14, '#cfc8b8', 0.05, u, 0, 0.66, 0.3); [[-0.1, '#b5442e'], [0.1, '#4f7f9a']].forEach(([x, q]) => { const m = KC.mesh(T, new T.CylinderGeometry(0.05, 0.05, 0.06, 18), KC.mat(T, q), x, 0.67, 0.38, u); m.rotation.x = PI / 2; }); }
      S.sweat = [[-0.42, 0.42, 0], [0.5, 0.36, 0.35], [0.28, 0.5, 0.7]].map(([x, y, d]) => { const m = KC.mesh(T, new T.SphereGeometry(0.06, 14, 12), KC.mat(T, '#a9d8e6', { roughness: 0.15, emissive: '#5f9fb5', emissiveIntensity: 0.3 }), x, y, 1, C.h.userData.headSpace); m.scale.set(0.8, 1.35, 0.6); m.userData.o = [x, y, d]; m.userData.fx = true; return m; });
      S.mag = KD.prop(KC.magnifier(), 'แว่นขยาย'); S.mag.scale.setScalar(0.3); KD.hold(C.h, 'R', S.mag, [0.0, 0.62, 0.06]);
      S.tomb = TOMB.map(([a, b]) => hid(KC.tombstone(T, a, b))); S.tomb.forEach((q) => { KD.calm(q, { k: 0.1 }); q.userData.fly = true; }); S.dust = TOMB.map(() => { const d = KC.dust(T, 12); d.scale.setScalar(1.7); scene.add(d); return d; });
      S.foc = new T.Object3D(); scene.add(S.foc); KC.shadows(scene, [].concat(...Object.values(Z).map((s) => s.noCast || []))); return S;
    },
    update(t, S, { camera }) {
      const b = beatOf(t), pl = PL(b), C = S.C, Z = S.SETS; Object.entries(Z).forEach(([k, s]) => (s.g.visible = k === pl)); TKS.cam(camera, t);
      Object.values(C).forEach((c) => { c.visible = false; c.userData.fly = false; }); S.sweat.forEach((m) => (m.visible = false)); S.mag.visible = false;
      const put = (n, x, y, z, ry, ex, P) => { const c = C[n]; c.visible = true; c.position.set(x, y, z); c.rotation.set(0, ry || 0, 0); KD.rest(c, Object.assign({ seat: 'stand', arms: 'hang', poleL: null, poleR: null, turn: 0, tilt: 0 }, P || {})); c.userData.setExpr(ex || 'neutral'); return c; };
      const foc = (x, y, z) => S.foc.position.set(x, y, z), talk = (id, e) => { const s = sg[id] ? sg[id][1] - sg[id][0] : SPAN.find((q) => q[0] === id)[1] - 0.5, d = t - A(id) - LEAD; return b === id && d > 0 && d < s && Math.floor(d * 7) % 2 === 0 ? 'talk' : e; };
      const gyM = Z.moon.gy, idx = IDS.indexOf(b), bi = (id) => IDS.indexOf(id);
      /* gravestones: drop in front of the husband, stay, fly up again at the start of the next method */
      S.tomb.forEach((q, i) => { const t0 = A(DB[i]), t1 = i === 3 || i === 4 || i === 5 ? E(DB[i]) : E(DB[i]), up = i < 3 ? 0.34 : 0, x = i === 3 ? 1.5 : i === 4 ? 1.45 : 1.3, z = i === 3 ? 1.25 : 1.5, y0 = i === 4 ? gyM(x, z) - 0.04 : 0; q.visible = t >= t0 && t < t1 + up; if (q.visible) { const d = ph(t, t0, t0 + TD), u = ph(t, t1, t1 + up), w = t - t0 - TD; q.position.set(x, y0 + 9 * (1 - d * d) + 10 * u * u, z); q.rotation.set(0, -0.1, w > 0 ? 0.05 * Math.sin(w * 26) * Math.exp(-w * 7) : 0); } S.dust[i].visible = false; S.dust[i].position.set(x, y0, z + 0.1);  });
      const di = DB.indexOf(b), crushed = di >= 0 && t > A(b) + TD * 0.9;

      if (pl === 'room') {
        /* wife: always calm, always in the same place */
        let we = 'smile', wt = 0.25, wn = 0; if (b === 'r1') we = 'smile'; if (['w1', 'w2', 'w4'].includes(b)) { we = talk(b, 'angry'); wt = 0.35; } if (b === 'l2') we = t > A('l2') + 1.3 ? 'neutral' : 'smile'; if (di >= 0) { we = t > A(b) + 0.55 ? 'smile' : 'neutral'; } if (b === 'cover') we = talk('cover', 'smile'); if (b === 'a3') we = 'neutral'; if (b === 'f4') { we = 'neutral'; wn = 0.15; } if (b === 'w4') wn = 0.2; if (b === 'a6') { we = t > E('a6') - 0.55 ? 'neutral' : 'surprised'; wt = 0.4; } if (b === 'w6') { we = talk('w6', 'neutral'); wt = -0.3; }
        const w = put('w', WED.x, 0, WED.z, WED.ry, we, { turn: wt, nod: wn, bow: wn * 0.3 }); 
        /* her hands: one on the waist, skirt-check pose at the start */ const hip = b === 'cover' || b === 'h1' || b === 'r1' ? 1 : ['w1', 'w2', 'w4', 'f4', 'a6', 'w6'].includes(b) ? 1 : 0.0; if (hip) { for (const s of b === 'cover' || b === 'h1' || b === 'r1' ? [1, -1] : [-1, 1]) KD.armP(w, s, { p: [s * 0.4, 0.24, 0.1], d: [-s * 0.75, -0.4, 0.5], n: [-s * 0.3, -0.2, -0.9] }, 1); }
        foc(0, 2.6, 0.6);
        /* husband */
        if (!crushed) { let e = 'neutral', o = {}, x = HX, ry = -0.42; if (b === 'cover') e = 'surprised'; if (b === 'h1') { e = t < A('h1') + 0.9 ? 'surprised' : 'worried'; o.turn = 0.2; }
          if (b === 'r1') { e = 'choke'; o.turn = 0.25; o.tilt = 0.02 * Math.sin(t * 31); } if (b === 'm1') { e = 'neutral'; } if (b === 'a1') { e = talk('a1', 'smile'); o.turn = -0.1; } if (b === 'w1') e = t > A('w1') + 0.7 ? 'choke' : 'smile'; if (b === 'd1') e = 'choke';
          if (b === 'm2') e = 'neutral'; const lk = b === 'l2' ? ez(ph(t, A('l2'), A('l2') + 0.5)) : b === 'w2' ? 1 : 0; if (b === 'l2' || b === 'w2' || b === 'd2') { const q = b === 'l2' ? t - A('l2') : 2.5; e = b === 'l2' ? 'neutral' : t > A('w2') + 0.5 ? 'choke' : 'neutral'; o.bow = (b === 'w2' ? 0.26 : 0.26 * lk); o.nod = b === 'l2' ? 0.25 * Math.sin(q * 2.3) : 0; o.turn = -0.55 * (b === 'l2' ? lk : 1); ry = lerp(-0.42, -0.72, b === 'l2' ? lk : 1); }
          if (b === 'm3') { e = 'neutral'; o.nod = -0.05; } if (b === 'a3') { e = talk('a3', 'worried'); o.turn = -0.15; } if (b === 'd3') e = 'choke'; if (b === 'm4') e = t > A('m4') + 1.0 ? 'worried' : 'neutral';
          if (b === 'm6') e = 'smile'; if (b === 'a6') { e = talk('a6', 'smile'); o.turn = -0.1; } if (b === 'w6' || b === 'd6') e = 'choke';
          const fk = b === 'f4' ? Math.pow(ph(t, A('f4') + 0.25, A('f4') + 0.85), 2) : b === 'w4' || b === 'd4' ? 1 : 0;
          const h = put('h', x, 0, HZ, ry, fk > 0 ? (b === 'w4' && t > A('w4') + 0.9 ? 'choke' : 'asleep') : e, o);
          if (fk > 0 || b === 'f4' && t > A('f4')) { h.rotation.order = 'YXZ'; const sw = b === 'f4' ? 0.05 * Math.sin((t - A('f4')) * 12) * (1 - ph(t, A('f4') + 0.1, A('f4') + 0.3)) : 0; h.position.set(0.05, 0.47 * fk, 0.95); h.rotation.set(-PI / 2 * fk, lerp(ry, -0.95, ez(ph(t, A('f4'), A('f4') + 0.3))), sw); h.userData.fly = true; if (fk >= 1) { const j = t - A('f4') - 0.85; if (j < 0.3 && b === 'f4') h.position.y += 0.12 * Math.sin(PI * ph(j, 0, 0.3)); } foc(1, 2, 0.4); } else { h.rotation.order = 'XYZ'; if (b === 'm4') { const u = ph(t, A('m4') + 0.45, E('m4') - 0.45); if (!S.pth) S.pth = KD.path([HX, HZ], [0.05, 0.95], [], 0.1); if (u > 0 && u < 1) KD.walk(h, S.pth, u); else if (u >= 1) { h.position.set(0.05, 0, 0.95); h.rotation.y = lerp(S.pth.at(1).ry, -0.42, ez(ph(t, E('m4') - 0.45, E('m4') - 0.1))); } } }
          if (b === 'a1') KD.armP(h, -1, { p: [-0.5, 1.15, 0.35], d: [-0.1, 1, 0.1], n: [0.2, 0, 1] }, pk(t, A('a1'), E('a1') + 0.4, 0.15)), KD.armP(h, 1, { p: [0.5, 1.15, 0.35], d: [0.1, 1, 0.1], n: [-0.2, 0, 1] }, pk(t, A('a1'), E('a1') + 0.4, 0.15));
          if (lk > 0) { S.mag.visible = lk > 0.3; S.mag.rotation.set(0, 0, 0); KD.armP(h, -1, { p: [-0.28, 0.66, 0.66], d: [0.1, 0.98, 0.12], n: [0.2, 0, 1] }, lk); }
          if (b === 'a3') KD.armP(h, -1, { p: [-0.3, 0.72, 0.5], d: [0.1, 0.95, 0.25], n: [0.6, 0, 0.8] }, ez(ph(t, A('a3'), A('a3') + 0.25)));
          if (b === 'a6' || b === 'm6') { const q = b === 'm6' ? ez(ph(t, A('m6') + 0.9, A('m6') + 1.3)) : 1; for (const s of [1, -1]) KD.armP(h, s, { p: [s * 0.44, 0.3, 0.1], d: [-s * 0.75, -0.4, 0.5], n: [-s * 0.3, -0.2, -0.9] }, q); }
          if (b === 'h1' || b === 'r1' || b === 'w2' || b === 'a3') S.sweat.forEach((m) => { const [x0, y0, d] = m.userData.o, u = ((t * 0.55 + d) % 1), y = y0 - 0.75 * u; m.visible = b !== 'h1' || t > A('h1') + 2.4; const xx = x0 * (1 + 0.35 * u); m.position.set(xx, y, Math.sqrt(Math.max(0.05, 1.05 - xx * xx - y * y))); m.scale.setScalar(Math.sin(PI * cl(u * 1.05)) * 1.1); m.scale.y *= 1.4; });
          if (b === 'r1') foc(HX, 3.1, 0.7); }
        if (b === 'w6') foc(WX, 3, 0.6); if (di >= 0) foc(1.5, 2.2, 1.6);
      }
      if (pl === 'moon') { const M = Z.moon, bo = 0.05 * Math.abs(Math.sin(t * 1.5)), hx = 1.45, wx = -0.75; M.earth.rotation.z = 0.2;
        if (!crushed) { const see = t > A('w5') + 0.75, h = put('hs', hx, gyM(hx, 0) - 0.03 + (b === 'm5' ? bo : 0), 0, see ? -0.45 : 0.1, see ? 'choke' : b === 'w5' ? 'neutral' : 'smile', { turn: see ? -0.35 : 0, nod: b === 'm5' ? -0.08 : 0 }); h.userData.fly = true; const q = pk(t, A('m5') + 0.9, A('w5') + 0.3, 0.5); for (const s of [1, -1]) KD.armP(h, s, { p: [s * 0.86, 0.72, 0.16], d: [s * 0.95, 0.2, 0.15], n: [0, 0.3, 1] }, q); }
        if (t > A('w5') - 0.5) put('ws', wx, gyM(wx, 0) - 0.03, 0, 0.45, b === 'w5' ? talk('w5', 'smile') : 'smile', { turn: 0.25 });
        foc(0.7, 2.6, 0.5); }
      if (pl === 'hill') { const s1 = b === 's1', w = put('w', 0, 0, 1.75, 0, s1 ? 'smile' : 'smile', { turn: s1 ? 0.3 * Math.sin((t - A('s1')) * 1.3) : 0, nod: 0 }); for (const s of [1, -1]) KD.armP(w, s, { p: [s * 0.4, 0.24, 0.1], d: [-s * 0.75, -0.4, 0.5], n: [-s * 0.3, -0.2, -0.9] }, 1); foc(0, 2.6, 1.6); }

      S.L.mood(pl === 'hill' ? 0.8 : 0); if (pl === 'moon') { S.L.key.intensity *= 1.05; S.L.hemi.intensity *= 0.62; S.L.key.color.set('#fff6e6'); } if (pl === 'hill') { S.L.hemi.intensity *= 0.8; } S.L.key.position.set(-5, 11, 14);
      Object.values(C).forEach((c) => c.visible && c.userData.tick(t));
    },
    hud(g, t, { W }) { const id = beatOf(t); if (id === 'cover' || id === 'end') return; g.save();
      const n = DB.filter((d, i) => t > land(i)).length, k = n ? ph(t, land(n - 1), land(n - 1) + 0.3) : 1;
      if (id === 'r1') { const s = t - A('r1') - 0.15, q = Math.min(2.999, Math.max(0, s)); KD.timer(g, { n: String(3 - Math.floor(q)), p: 1 - q / 3, label: 'เวลาที่เหลือ (วินาที)', hot: q > 1, pulse: 1 - ph(q % 1, 0, 0.35) }); }
      else { const s1 = id === 's1' || id === 's2', px = 50 * (1 + 0.25 * Math.sin(PI * k)); g.fillStyle = 'rgba(40,24,16,.78)'; g.beginPath(); g.roundRect(66, 1452, 440, 84, 24); g.fill(); g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = '600 40px Kanit,sans-serif'; g.fillStyle = '#f3e6cf'; g.fillText('ผู้รอดชีวิต', 96, 1496); g.font = '800 ' + px + 'px Kanit,sans-serif'; g.textAlign = 'center'; g.fillStyle = n ? '#ff8a66' : '#ffe3a1'; g.fillText('0 จาก ' + (s1 ? 6 : n), 392, 1496); }
      g.restore(); },
    caps: (() => { const out = [], c = (id, a, b, lines, o) => out.push(Object.assign({ t0: a == null ? A(id) + 0.02 : A(id) + a, t1: b == null ? E(id) - 0.02 : A(id) + b, y: 300, lines }, o || {})), big = (s, col, z) => [z || 112, [s, col || CO, 800]], sub = (s, z) => [z || 64, [s, CB, 600]];
      out.push({ t0: 0, t1: E('cover') - 0.02, y: 320, instant: true, lines: [[92, ['เมียถามว่า', CB, 800]], [150, ['อ้วนขึ้นไหม?', RED, 800]]] });
      c('h1', null, 2.5, [sub('คำถามนี้มีเวลาตอบแค่'), big('3 วินาที', CO, 140)]); c('h1', 4.05, null, [sub('และยังไม่เคยมี'), big('ใครรอด', RED, 140)]);
      c('m1', null, null, [sub('วิธีที่ 1'), big('ตอบให้เร็วที่สุด')]); c('a1', 0.08, null, [big('“ไม่อ้วน! ไม่อ้วนเลย!”', CB, 84)]); c('w1', 0.08, null, [big('“ยังไม่ทันมองเลยนะ”', RED, 90)]);
      c('m2', null, null, [sub('วิธีที่ 2'), big('มองดูให้ดีก่อน')]); c('w2', 0.08, null, [big('“ทำไมต้องมองนาน”', RED, 96)]);
      c('m3', null, null, [sub('วิธีที่ 3'), big('พูดความจริง')]); c('a3', 0.08, null, [big('“ก็... นิดนึง”', CB, 120)]);
      c('m4', null, null, [sub('วิธีที่ 4'), big('แกล้งตาย')]); c('w4', 0.08, null, [big('“ลุกขึ้นมาตอบก่อน”', RED, 92)]);
      c('m5', null, 2.55, [sub('วิธีที่ 5'), big('หนีไปดวงจันทร์')]); c('m5', 2.95, 3.95, [big('ไม่มีอากาศ')]); c('m5', 4.25, 5.15, [big('ไม่มีเสียง')]); c('m5', 5.5, null, [big('ไม่มีเมีย', CO, 130)]); c('w5', 0.35, null, [big('“สรุป... อ้วนใช่ไหม”', RED, 92)]);
      c('m6', null, null, [sub('วิธีสุดท้าย'), big('ถามกลับ')]); c('a6', 0.08, null, [big('“แล้วเค้าล่ะ', CB, 92), big('อ้วนขึ้นไหม”', CB, 92)]); c('w6', 0.05, null, [big('“อ้วน”', RED, 210)], { y: 370 });
      c('s1', null, null, [sub('จำนวนผู้รอดชีวิต'), big('0 คน', RED, 170)]); c('s2', null, null, [big('ส่งให้เพื่อน', CO, 120), sub('ก่อนที่เมียมันจะถาม', 74)]); return out; })(),
    trans: TKS.trans,
    audio: (() => { const a = []; TK.forEach((q, i) => i && a.push([q.t0 - 0.3, 'whoosh'])); DB.forEach((d, i) => a.push([A(d), 'drop'], [land(i), 'slam'], [land(i) + 0.12, 'toll'])); for (let i = 0; i < 3; i++) a.push([A('r1') + 0.15 + i, 'tock'], [A('r1') + 0.55 + i, 'heart']); ['m1', 'm2', 'm3', 'm4', 'm6'].forEach((m) => a.push([A(m), 'tok'])); a.push([A('a1'), 'soft'], [A('l2') + 0.3, 'ting'], [A('f4') + 0.85, 'fall'], [A('m5') + 0.3, 'shimmer'], [A('w5') + 0.1, 'soft'], [A('s1') + 1.9, 'toll'], [A('s2') + 0.1, 'chime']); return a.sort((x, y) => x[0] - y[0]); })(),
    /* music plays only under the narrator; it stops dead for every answer */
    bed: (() => { const T1 = { bpm: 112, prog: ['Am', 'F', 'Dm', 'E'], pat: [0, -1, 1, -1, 2, -1, 1, -1, 0, -1, 1, -1, 2, -1, 3, -1], mv: 0.034, bv: 0.04, shk: 0.01, rel: 0.2, pad: 0.012 }, L = [['h1', 'h1', T1], ['m1', 'm1', T1], ['m2', 'l2', T1], ['m3', 'm3', T1], ['m4', 'm4', T1], ['m5', 'm5', { bpm: 84, prog: ['F', 'C', 'Am', 'G'], pat: [0, -1, -1, 1, -1, -1, 2, -1, 0, -1, -1, 1, -1, -1, 3, -1], mv: 0.036, bv: 0.03, pad: 0.016, rel: 0.6 }], ['m6', 'm6', T1], ['s1', 'end', { bpm: 96, prog: ['F', 'C', 'G', 'C'], pat: [0, -1, 2, 1, 3, -1, 2, 1, 0, -1, 2, 3, 1, 2, 3, -1], mv: 0.034, bv: 0.04, shk: 0.01, rel: 0.25, bell: true }]]; return [VE.voiceBed(VOICE)].concat(L.map(([a, b, m]) => CK.musicBed(A(a) + 0.05, E(b) - (b === 'end' ? 0.5 : 0.1), m))); })(),
  });
})();
