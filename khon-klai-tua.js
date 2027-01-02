/* พ่อแม่หัวจะปวด — คนที่ล่วงละเมิดเด็ก ส่วนใหญ่ไม่ใช่คนแปลกหน้า (info, Dan picked it, 2 Jan 2027). Prevention only: adults are plain clay pawns, nothing of what happens is shown or described.
   Sources: CDC About Child Sexual Abuse (about 90% known and trusted by the child or family, US); RAINN warning signs (ignoring boundaries, gifts for no reason, isolating a child); NSPCC Talk PANTS (body belongs to them, no means no even to family, secrets that upset you; what to say when a child tells); hotline 1300 (MSDHS, 24 h).
   Build: node build.js khon-klai-tua.js khon-klai-tua.html --kit clay,family,famhud --title "คนที่ล่วงละเมิดเด็ก ส่วนใหญ่ไม่ใช่คนแปลกหน้า" --data reel=docs/family/safe.json --data vo=vo-khon-klai-tua.json */
(function () {
  const T = THREE, U = VE.u, PI = Math.PI, F = FH.make({ cover: 4, s1: 9, s2: 9, s3: 8, s4: 8, s5: 12, s6: 13, s7: 7, end: 1.6 }, { s1: 0.4, s5: 0.8, s6: 1.2, s7: 1.6 });
  const { at, end, P, ease, mix, DUR } = F, FW = FH.FW, cap = FH.cap, { Y, R, G } = FH, X = { cov: 0, ten: 60, sig: 120, liv: 180, talk: 240 };
  F.cam([[0, end('cover'), FW(0, 0.6, 3.9, 2.35), FW(0, 0.6, 3.6, 2.3)], [at('s1'), end('s1'), FW(X.ten, 0, 5.6, 2.6, 0.14), FW(X.ten, 0, 5.4, 2.55, 0.14)], [at('s2'), end('s2'), FW(X.sig, 0, 5.8, 1.72, 0.1), FW(X.sig, 0, 5.6, 1.7, 0.1)], [at('s3'), end('s3'), FW(X.liv, 0.4, 5.4, 2.95), FW(X.liv, 0.4, 5.2, 2.92)], [at('s4'), end('s4'), FW(X.liv, 0.4, 4.7, 2.95), FW(X.liv, 0.4, 4.5, 2.92)],
    [at('s5'), end('s5'), FW(X.liv, 0.4, 4.9, 3.2), FW(X.liv, 0.4, 4.7, 3.15)], [at('s6'), end('s6'), FW(X.talk, 0.5, 4.7, 3.1), FW(X.talk, 0.5, 4.5, 3.05)], [at('s7'), end('s7'), FW(X.talk + 0.08, 0.4, 4.7, 3.15), FW(X.talk + 0.08, 0.4, 4.4, 3.1)]]);
  FH.run(F, {
    file: 'khon-klai-tua', title: 'คนที่ล่วงละเมิดเด็ก ส่วนใหญ่ไม่ใช่คนแปลกหน้า', turn: 's4', iris: '#6a5a9a', danger: (t) => (t < end('cover') ? 0.55 : 0),
    setup(S, scene) {
      const C = S.room(0, '#5d5f86', '#7d6a86', '#8a8cae'); S.rug(C, 2.4, '#8a5f86', '#a67a9c'); const cols = ['#e8a35d', '#c7b46a', '#d9796a', '#8fb4d6', '#c9a0dc'], cp = [-2.3, -1.2, 0, 1.2, 2.3].map((x, i) => S.pawn(C, cols[i], x, 0, -0.95, 1.95));
      const Z = S.room(X.ten, '#b6c3dd', '#8f9cc0'); const ten = []; for (let i = 0; i < 10; i++) { const r = i < 5 ? 0 : 1, p = S.pawn(Z, FAM.mat('#8d93a3', 0.7), (i % 5 - 2) * 1.0, r ? 0 : 0.55, r ? 0.55 : -0.65, 1.0); ten.push(p); } S.box(Z, 5.4, 0.55, 1.1, '#cdd6ea', 0, 0.27, -0.65, 0.06);
      const G0 = S.room(X.sig, '#f0cfa6', '#c9986a'); [-1.75, 0, 1.75].forEach((x, i) => S.ped(G0, x, ['#e8505b', '#6a5a9a', '#3f7fb5'][i], 0.74, 0.34)); const pr = [S.grp(G0, -1.75, 0.38, 0), S.grp(G0, 0, 0.38, 0), S.grp(G0, 1.75, 0.38, 0)];
      S.box(pr[0], 0.78, 0.62, 0.62, '#f4a95d', 0, 0.31, 0, 0.05); S.box(pr[0], 0.84, 0.16, 0.68, '#f4a95d', 0, 0.68, 0, 0.04); S.box(pr[0], 0.14, 0.78, 0.7, '#e8505b', 0, 0.39, 0, 0.02); for (const k of [-1, 1]) { const q = S.ball(pr[0], 0.17, '#e8505b', k * 0.16, 0.86, 0, 1.2, 0.7, 0.6); q.rotation.z = k * 0.5; }
      S.pawn(pr[1], '#8d93a3', 0.24, 0, 0, 0.92); S.pawn(pr[1], '#7fd1b3', -0.34, 0, 0.1, 0.5); S.box(pr[1], 1.15, 0.05, 0.9, '#4b4470', 0, 0.02, 0, 0.02);
      { const q = FAM.mesh(new T.CylinderGeometry(0.46, 0.46, 0.1, 8), S.M('#d8303f')); q.rotation.set(PI / 2, PI / 8, 0); q.position.set(0, 0.95, 0); pr[2].add(q); S.cyl(pr[2], 0.045, 0.045, 0.6, '#8a7a72', 0, 0.28, -0.02); const tx = FAM.tex(256, 128, (c) => { c.fillStyle = '#fff'; c.font = '800 96px Kanit,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ไม่', 128, 68); }); const f = new T.Mesh(new T.PlaneGeometry(0.7, 0.35), FAM.mat('#ffffff', 0.8, { map: tx, transparent: true })); f.position.set(0, 0.95, 0.056); pr[2].add(f); }
      const L = S.room(X.liv, '#a9cfc3', '#c08d60', '#fff6ea'); S.rug(L, 2.5, '#d9796a', '#eda28c'); S.window(L, 0, 3.3, -1.86); const guest = S.pawn(L, '#8d93a3', -1.75, 0, 0.1, 1.85);
      const K = S.room(X.talk, '#d9b7a0', '#a8795a', '#fff6ea'); S.rug(K, 2.4, '#7f9cc0', '#a3bbd8'); const sg = S.grp(K, 0, 0, 0); S.stool(sg, 0.95, 0.2, 0.42, 0.42, '#e8a35d'); S.cyl(K, 0.5, 0.56, 0.42, '#6fb7a9', -0.75, 0.21, 0.7); S.window(K, -1.45, 3.2, -1.86);
      const [mom, dad, nana] = S.cast('mom', 'dad', 'nana'); return { mom, dad, nana, ten, pr, guest, cp, sg };
    },
    update(t, s, b) {
      const { S, mom: M, dad: D, nana: N } = s; for (const o of [M, D, N]) o.visible = false; let x = 0, ki = 0.9, hi = 0.66;
      if (b === 'cover') { S.place(N, 0, 0, 1.0, 0).tick(t, null, { head: [0, 0.18 * Math.sin(t * 1.5), 0] }); ki = 0.8; hi = 0.5; }
      else if (b === 's1') { x = X.ten; const c0 = FAM.col('#8d93a3'), c1 = FAM.col('#d8505b'); s.ten.forEach((p, i) => { const k = i === 9 ? 0 : ease(P('s1', 2) + i * 0.14, P('s1', 2) + 0.25 + i * 0.14, t); p.userData.m.color.copy(c0).lerp(c1, k); p.position.y = (i < 5 ? 0.55 : 0) + 0.14 * Math.sin(Math.min(1, k) * PI); }); }
      else if (b === 's2') { x = X.sig; s.pr.forEach((g, i) => { const k = U.clamp((t - P('s2', i + 1)) / 0.35); g.visible = k > 0; g.scale.setScalar(Math.max(0.01, U.easeBack(k))); }); }
      else if (b === 's3' || b === 's4' || b === 's5') {
        x = X.liv; s.guest.visible = b === 's3';
        if (b === 's3') { const sd = t > P('s3', 2); S.place(N, x - 0.2, 0, 0.75, t > P('s3', 1) ? 0.3 : 0.1, sd ? 'sad' : 'normal').tick(t, null, { head: [0.08, 0.3, 0] }); S.place(M, x + 1.45, 0, 0.1, -0.45).tick(t, null, { talk: t > P('s3', 1) && t < end('s3') - 0.8, head: [0.12, -0.15, 0], arm: t > P('s3', 1) ? { '-1': [0.55, 0.42, 0.35] } : undefined }); }
        if (b === 's4') { const ok = t > P('s4', 2); S.place(N, x - 0.85, 0, 0.7, 0.4, ok ? 'happy' : 'normal').tick(t, null, { talk: t > P('s4', 1) && t < P('s4', 1) + 1, head: [-0.1, 0.2, 0], arm: ok ? null : { 1: [0.3, 0.4, 0.36], '-1': [0.3, 0.4, 0.36] } }); S.place(M, x + 0.95, 0, 0.1, -0.4, ok ? 'happy' : 'normal').tick(t, null, { head: [0.14 + (ok ? 0.06 * Math.sin(t * 6) : 0), -0.15, 0], arm: null }); }
        if (b === 's5') { S.place(N, x - 0.85, 0, 0.7, 0.4, t > P('s5', 3) ? 'happy' : 'normal').tick(t, null, { head: [-0.1, 0.25, 0] }); S.place(D, x + 0.95, 0, 0.1, -0.4).tick(t, null, { talk: t > P('s5', 1), head: [0.12, -0.15, 0], arm: { '-1': [0.45, 0.46 + 0.04 * Math.sin(t * 4), 0.4] } }); }
      } else { x = X.talk; const q = b === 's7'; s.sg.visible = !q; S.place(N, x - 0.75, 0.42, 0.7, q ? 0.15 : 0.5, 'normal').tick(t, null, { talk: b === 's6' && t < P('s6', 1), head: [q ? 0.05 : 0, q ? 0.35 * ease(P('s7', 1), P('s7', 1) + 0.6, t) : 0.15, 0] }); if (!q) S.place(M, x + 0.95, FAM.seat(M, 0.42), 0.2, -0.55).tick(t, null, { legs: 'sit', talk: t > P('s6', 2) && t < P('s6', 5), head: [0.06, -0.12, 0], arm: { '-1': [0.35, 0.3, 0.42] } }); else S.place(M, x + 1.0, 0, -0.3, -0.5).tick(t, null, { head: [0.08, -0.2, 0] }); if (q) { ki = 0.78; hi = 0.56; } }
      S.light(x, ki, hi);
    },
    hud(g, t, s, b, h) {
      const hd = FH.headTop, wq = FH.wq;
      if (b === 's1' && t > P('s1', 2) + 1.3) { const p = wq(X.ten, 2.15, -0.65); h.big('9 ใน 10', p[0], p[1] - 40, P('s1', 2) + 1.3, FH.RED, 120); }
      if (b === 's2') [['ให้ของขวัญ', 'ไม่มีเหตุผล'], ['หาทางอยู่', 'สองต่อสอง'], ['เด็กบอกว่าไม่', 'ก็ไม่หยุด']].forEach((n, i) => { const p = wq(X.sig + [-1.75, 0, 1.75][i], 0.16, 0.8), c = ['#b92c3a', '#4b3f7a', '#2f5f96'][i]; h.tag(n[0], p[0], p[1] + 6, P('s2', i + 1), c, 36); h.tag(n[1], p[0], p[1] + 74, P('s2', i + 1) + 0.15, c, 36); });
      if (b === 's3') { h.bubble('ไปหอมแก้มเขาหน่อยสิ', hd(s.mom), P('s3', 1), P('s3', 2) - 0.05, '#b92c3a', 46); h.bubble('ไม่หอม ไม่น่ารักเลยนะ', hd(s.mom), P('s3', 2), end('s3') - 0.2, '#b92c3a', 46); }
      if (b === 's4') { h.bubble('หนูไม่เอาค่ะ', hd(s.nana), P('s4', 1), P('s4', 2) - 0.1, '#2f8f70', 48); h.bubble('โอเค ไม่เป็นไรลูก', hd(s.mom), P('s4', 2), end('s4') - 0.2, '#b8682b', 46); }
      if (b === 's5') h.list('3 ประโยคที่ควรสอนลูก', [['ร่างกายหนู เป็นของหนู', P('s5', 1)], ['ไม่อยากให้จับ บอกว่า “ไม่” ได้เสมอ', P('s5', 2)], ['ความลับที่ไม่สบายใจ เล่าได้', P('s5', 3)]], at('s5') + 0.1, '#6a5a9a', 'n', 290);
      if (b === 's6') { [['พ่อแม่เชื่อหนู', 2], ['หนูไม่ผิด', 3], ['ดีแล้วที่บอก', 4]].forEach(([w, i]) => h.bubble(w, hd(s.mom), P('s6', i), P('s6', i + 1) - 0.05, '#b92c3a', 54)); if (t > P('s6', 5) - 0.1) h.hotline('สายด่วน พม. (24 ชม.)', '1300', 'แจ้งเหตุและขอคำปรึกษา', P('s6', 5)); }
    },
    caps: [cap(0, at('s1') - 0.15, [[78, 'คนที่ล่วงละเมิดเด็ก', '#fff'], [84, 'ส่วนใหญ่ ไม่ใช่', Y], [124, 'คนแปลกหน้า', R]]), cap(at('s1') + 0.15, P('s1', 1) - 0.1, [[68, 'เราสอนลูกว่า', '#fff'], [88, 'อย่าคุยกับคนแปลกหน้า', Y]]), cap(P('s1', 1), end('s1') - 0.3, [[68, 'แต่ส่วนใหญ่เป็นคนที่', '#fff'], [92, 'รู้จักและไว้ใจ', R, P('s1', 2)]], 'CDC สหรัฐฯ'),
      cap(at('s2') + 0.2, end('s2') - 0.3, [[92, 'สัญญาณที่ควรสังเกต', Y], [58, 'เจอข้อเดียวไม่ได้แปลว่าผิด แต่ควรจับตา', '#fff', P('s2', 3)]], 'RAINN สหรัฐฯ'), cap(at('s3') + 0.2, end('s3') - 0.3, [[70, 'บางที เราเอง', '#fff'], [92, 'ที่สอนให้ลูกยอม', R]]),
      cap(at('s4') + 0.2, end('s4') - 0.3, [[74, 'กล้าพูดว่า “ไม่” กับคนในบ้าน', Y], [66, 'มีแนวโน้มจะกล้ากับคนอื่นด้วย', '#fff', P('s4', 2)]], 'NSPCC อังกฤษ'), cap(at('s6') + 0.2, P('s6', 5) - 0.2, [[88, 'ถ้าวันหนึ่งลูกเล่า', Y], [66, 'ตั้งสติ อย่าเพิ่งซักไซ้', '#fff', P('s6', 1)]], 'NSPCC อังกฤษ'),
      cap(at('s7') + 0.2, end('s7'), [[64, 'ถ้าคนที่ทำให้ลูกไม่สบายใจ', '#fff'], [84, 'เป็นคนที่คุณไว้ใจ', R, P('s7', 1)], [78, 'ลูกจะกล้าบอกคุณไหม?', Y, P('s7', 2)]])],
    audio: [[0.1, 'hb'], [1.1, 'hb'], [2.1, 'hb'], ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => [P('s1', 2) + i * 0.14, 'softpop']), [P('s1', 2) + 1.3, 'drop'], [P('s2', 1), 'pop'], [P('s2', 2), 'pop'], [P('s2', 3), 'pop'], [P('s3', 1), 'softpop'], [P('s3', 2), 'nope'], [P('s4', 1), 'softpop'], [P('s4', 2), 'ding'], [P('s5', 1), 'pop'], [P('s5', 2), 'pop'], [P('s5', 3), 'pop'], [P('s6', 2), 'softpop'], [P('s6', 3), 'softpop'], [P('s6', 4), 'softpop'], [P('s6', 5), 'ding'], [P('s7', 1), 'hb'], [P('s7', 2), 'hb']],
  });
})();
