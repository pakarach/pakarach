#!/usr/bin/env node
/* What passes through what, in 3D (kit-dhamma figures vs figures, sets and props; floating figures/props; faces hidden from the camera).
   usage: node clash.js out.html t0 t1 step [--tol 0.05]    Needs KD.run (or window.__kd = { scene, camera }).  Exit code 1 when something is found. */
const path = require('path'), fs = require('fs'), { chromium } = require('playwright');
const [html, t0, t1, st] = process.argv.slice(2), ti = process.argv.indexOf('--tol'), tol = ti > 0 ? +process.argv[ti + 1] : 0.05, nm = path.join(__dirname, 'node_modules');
(async () => {
  const exe = ['/opt/google/chrome/chrome', '/opt/pw-browsers/chromium-1194/chrome-linux/chrome'].find(fs.existsSync);
  const b = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 500, height: 700 } });
  p.on('pageerror', (e) => console.log('PAGEERROR', e.message));
  await p.route('**/three.min.js', (r) => r.fulfill({ path: path.join(nm, 'three/build/three.min.js'), contentType: 'application/javascript' })); await p.route('https://fonts.g*/**', (r) => r.fulfill({ body: '', contentType: 'text/css' }));
  await p.goto('file://' + path.resolve(html)); await p.waitForFunction('window.__veReady===true', null, { timeout: 30000 });
  const agg = {}, N = Math.round((+t1 - +t0) / +st); let n = 0;
  for (let i = 0; i <= N; i++) { const t = +(+t0 + i * +st).toFixed(3); const r = await p.evaluate(([t, tol]) => { const rr = window.__kd.renderer; if (rr && !rr.__off) { rr.__off = 1; rr.render = () => {}; } window.__renderAt(t); return KD.clash(window.__kd.scene, window.__kd.camera, { tol }); }, [t, tol]); n++;
    for (const x of r) { const k = x.a + '  ×  ' + x.b; (agg[k] = agg[k] || []).push([t, x.d]); } }
  await b.close(); const ks = Object.keys(agg);
  for (const k of ks) { const L = agg[k], m = L.reduce((a, c) => (c[1] > a[1] ? c : a)); console.log(k + '   ' + L[0][0] + '-' + L[L.length - 1][0] + ' s (' + L.length + ' samples, worst ' + m[1] + ' at ' + m[0] + ' s)'); }
  console.log(ks.length ? ks.length + ' problem(s) in ' + n + ' samples' : 'clean: ' + n + ' samples'); process.exit(ks.length ? 1 : 0);
})();
