/* Cast sheet for the RuNgee cute clay cast (kit: cute). Build: node build.js cast-cute.js cast-cute.html --kit fact,clay,cute */
(function () {
  const T = THREE, U = VE.u, P = KC.pal;
  const BACK = ['dad', 'mom', 'grandpa', 'grandma'], FRONT = ['boy', 'girl', 'dog', 'cat'];
  const LK = [0, 2.3, 0]; let ST = null;
  VE.run({
    DUR: 9, endLen: 0, file: 'cast-cute', title: 'RuNgee cute cast', brandBar: false,
    brand: { name: 'RuNgee รู้งี้', series: '', color: '#2ee6c5', icon: 'globe', bg: P.sky },
    capStyle: KC.CAP, vignette: KC.VIGNETTE,
    post: KC.post(() => 37, { dof: { range: 14, max: 5, focus: (t, S, cam) => cam.position.distanceTo(new THREE.Vector3(0, 1.5, 0.2)) } }),
    setup({ scene, renderer }) {
      KC.lights(T, scene, renderer);
      KC.box(T, 11.5, 0.8, 6.4, '#d89a64', 0.3, scene, 0, -0.4, 0);
      KC.box(T, 11.0, 0.95, 2.4, '#e6b07a', 0.25, scene, 0, 0.475, -2.0);
      const S = { all: [] };
      BACK.forEach((id, i) => { const c = KC.cast(T, id); c.position.set(-3.9 + i * 2.6, 0.95, -2.0); c.userData.back = true; c.rotation.y = -0.18 + i * 0.12; scene.add(c); S.all.push({ id, c }); });
      FRONT.forEach((id, i) => { const c = KC.cast(T, id); c.position.set(-3.3 + i * 2.2, 0, 1.6); c.rotation.y = -0.2 + i * 0.13; if (id === 'dog' || id === 'cat') c.scale.setScalar(1.25); scene.add(c); S.all.push({ id, c }); });
      KC.shadows(scene); ST = S;
      return S;
    },
    update(t, S, { camera }) {
      const ex = t < 3 ? 'happy' : t < 6 ? 'giggle' : 'worried';
      S.all.forEach(({ id, c }, i) => { if (c.userData.tick) { c.userData.setExpr(ex); c.userData.tick(t, { wave: t > 3 && t < 6 && i % 2 === 0 }); } else c.rotation.z = 0.05 * Math.sin(t * 2 + i); });
      VE.camAt([{ t: 0, pos: KC.cam(0.22, 0.4, 37, LK), look: LK, fov: 29 }, { t: 9, pos: KC.cam(-0.18, 0.38, 35, LK), look: LK, fov: 29 }], t, camera, 0);
      S.cam = camera;
    },
    bgAt: () => P.sky,
    hud(g, t, { W, H }) {
      const S = ST; if (!S || !S.cam) return; const v = new THREE.Vector3();
      g.save(); g.font = '800 34px Kanit,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (const { id, c } of S.all) { c.getWorldPosition(v); v.y += c.userData.back ? 3.3 : -0.35; v.project(S.cam); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H; g.lineWidth = 9; g.strokeStyle = '#fff6e8'; g.strokeText(id, x, y); g.fillStyle = P.orange; g.fillText(id, x, y); }
      g.restore();
    },
    caps: [{ t0: 0, t1: 9, y: 330, instant: true, lines: [[110, ['RuNgee Cast', P.orange]], [52, ['ตากระดุม · ดินปั้น · พาสเทล', P.brown, 600]]] }],
  });
})();
