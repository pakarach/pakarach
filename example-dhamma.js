/* KD kit example: 0-1 s pose sheet, 1 s onward the deer park (Buddha + five monks + a boy who walks in). Build: --kit fact,clay,cute,dhamma */
(function () {
  const T = THREE, U = VE.u, G = KD.pal.gold, CR = KD.pal.cream;
  KD.run({
    DUR: 14, file: 'example-dhamma', title: 'dhamma', coverAt0: true,
    brand: { name: 'RuNgee รู้งี้', series: 'พุทธวิธี', color: '#2ee6c5', icon: 'globe', bg: ['#0f1630', '#1b2a55'], endLine: 'รู้งี้... ติดตามไว้', motif: { notes: ['G4', 'D5', 'G5'], gap: 0.08, timbre: 'synth' } },
    post: KD.post(KD.focusOn((S) => S.foc)), bgAt: () => KD.SKY[1],
    setup({ scene, renderer }) {
      FK.softSfx(); const S = { L: KD.lights(scene, renderer) }; S.L.mood(1);
      const A = (S.A = new T.Group()), B = (S.B = new T.Group()); scene.add(A, B);
      /* pose sheet */
      KC.box(T, 13.4, 0.5, 9.4, '#b9a27a', 0.2, A, 0, -0.25, 0);
      const st = (c, x, z, ry, p, nm) => { c.position.set(x, 0, z); c.rotation.y = ry; c.userData.nm = nm; A.add(c); return KD.pose(c, p); };
      S.all = [];
      const bu = KD.buddha(T); bu.userData.nm = 'พระพุทธเจ้า'; KD.sit(A, bu, 0, 0, -2.4, 0, {}); S.foc = bu;
      const sit = (c, x, z, ry, p, nm) => { c.userData.nm = nm; KD.sit(A, c, x, 0, z, ry, p); return c; };
      const mk = sit(KD.monk(T, { old: true, glasses: true }), -3.7, -1.6, 0.45, { arms: 'teach' }, 'หลวงตา'); mk.userData.setExpr('smile');
      sit(KD.person(T, { hairStyle: 'bun', lashes: true, top: '#f0e4cc', bottom: '#8a6a52', skirt: true, sleeve: 'long', expr: 'pray' }), 3.7, -1.6, -0.35, { seat: 'side', arms: 'anjali', cushion: false }, 'แม่');
      st(KD.person(T, { top: '#8fa39a', bottom: '#5d5446' }), -4.4, 2.2, 0.35, { seat: 'stand' }, 'พ่อ').userData.setExpr('neutral');
      sit(KD.person(T, { child: true, scale: 0.78, hairStyle: 'boy', hair: '#5a3a26', top: '#c9d3cc', bottom: '#5b6478', expr: 'neutral' }), -1.5, 2.1, 0.1, { arms: 'knees', cushion: false }, 'ภูมิ');
      st(KD.monk(T, { scale: 1.05 }), 4.6, 2.2, -0.2, { seat: 'stand', arms: 'anjali' }, 'พระ');
      sit(KD.person(T, { hairStyle: 'old', hair: '#cfc8bd', brow: '#cfc8bd', old: true, top: '#e6dcc6', bottom: '#7a6650' }), 1.6, 2.1, -0.1, { seat: 'kneel', arms: 'knees', cushion: false }, 'ปู่').userData.setExpr('smile');
      /* deer park */
      const D = KC.deerParkSet(T); D.deer[0].visible = false; D.deer[1].position.set(4.9, 0, 3.9); KD.calm(D.g); D.g.traverse((x) => { if (x.isMesh && x.geometry.parameters && x.geometry.parameters.width === 2.9) x.scale.set(1.12, 1, 1.42); }); D.deer[1].userData.nm = 'กวาง'; B.add(D.g);
      S.b2 = KD.buddha(T); S.b2.userData.nm = 'พระพุทธเจ้า'; KD.sit(B, S.b2, 0, 0.6, -2.1, 0, {});
      const mon = KD.place([{ x: 0, z: -2.0, r: 1.75, fix: 1 }, { x: 4.9, z: 3.9, r: 1.0, fix: 1 }].concat([[-3.4, -1.9], [-4.1, 0.6], [-2.4, 2.2], [3.4, -1.9], [4.1, 0.6]].map(([x, z]) => ({ x, z, r: 1.06 }))), 0.1); S.mon = mon;
      S.five = mon.slice(2).map((p, i) => { const c = KD.monk(T, { scale: 0.98, skin: ['#dba878', '#e6b98d', '#cf9a6b', '#e2b184', '#d8a577'][i], old: i === 0 }); c.userData.nm = 'พระ' + (i + 1); KD.sit(B, c, p.x, 0, p.z, Math.atan2(-p.x, -2.1 - p.z) * 0.62 + (p.x < 0 ? 0.25 : -0.25), { arms: 'anjali' }); c.userData.setExpr('neutral'); return c; });
      S.boy = KD.person(T, { child: true, scale: 0.8, hairStyle: 'boy', hair: '#5a3a26', top: '#c9d3cc', bottom: '#5b6478' }); S.boy.userData.nm = 'ภูมิ'; B.add(S.boy);
      S.path = KD.path([6.3, 2.2], [1.5, 3.2], mon, 0.45);
      KC.shadows(scene, []); return S;
    },
    update(t, S, { camera }) {
      const a = t < 1; S.A.visible = a; S.B.visible = !a; S.foc = a ? S.foc : S.b2; const lk = a ? [0, 2.0, 0] : [0, 2.4, -0.2];
      VE.camAt([{ t: 0, pos: KC.cam(0.12, 0.3, a ? 38 : U.lerp(36, 33.5, t / 14), lk), look: lk, fov: 30 }], t, camera, 0);
      (a ? S.A : S.B).traverse((x) => { if (x.userData.kd) x.userData.tick(t); });
      if (!a) { const u = U.clamp((t - 1.5) / 4.5); KD.walk(S.boy, S.path, U.easeIO(u)); if (u >= 1) { const k = U.easeIO(U.clamp((t - 6.2) / 0.9)); S.boy.rotation.y = U.lerp(S.path.at(1).ry, -Math.PI + 0.32, U.easeIO(U.clamp((t - 6) / 0.8))); KD.pose(S.boy, { seat: 'stand', arms: 'hang', arms2: 'anjali', mix: k, step: null }); } const tk = U.easeIO(U.clamp((t - 7.4) / 1.2)); KD.pose(S.b2, { arms: 'lap', arms2: 'teach', mix: tk }); }
    },
    hud(g, t, { W }) { KD.line(g, W, t / 14); },
    caps: [{ t0: 1.2, t1: 13.8, y: 270, lines: [[78, ['ถ้าร่างกายเป็นตัวเราจริง', G, 600]], [56, ['เราต้องสั่งได้ ว่าจงเป็นแบบนี้', CR, 400]]] }],
    trans: [], audio: [], bed: [],
  });
})();
