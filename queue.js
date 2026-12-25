#!/usr/bin/env node
/* RuNgee clip queue. queue.json is the source; QUEUE.md is the readable table (written by this script, don't edit it by hand).
   node queue.js                      show the list
   node queue.js render [id]          Mac/PC with Google Chrome: pull, build and render every clip with render = "wait" (or just that id), save the MP4s, update the list, push
   node queue.js posted <id> tiktok|facebook|youtube     mark a clip as posted, push
   Options: --out <folder> (default ~/Movies/RuNgee)   --no-git
   render: hold (Dan has not approved it yet) -> wait -> done | failed */
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync, spawn } = require('child_process');
process.chdir(__dirname);
const a = process.argv.slice(2), oi = a.indexOf('--out');
const OUT = oi >= 0 ? path.resolve(a.splice(oi, 2)[1]) : path.join(os.homedir(), 'Movies', 'RuNgee');
const gi = a.indexOf('--no-git'), GIT = gi < 0; if (!GIT) a.splice(gi, 1);
const [cmd, id, where] = a, run = (c, x) => execFileSync(c, x, { stdio: 'inherit' });
const load = () => JSON.parse(fs.readFileSync('queue.json', 'utf8'));
const R = { hold: 'รอ Dan ดู', wait: 'รอเรนเดอร์', done: 'เรนเดอร์แล้ว', failed: 'เรนเดอร์ไม่ผ่าน' }, P = (v) => (v === 'posted' ? 'ลงแล้ว' : v || '-');
function save(q) {
  fs.writeFileSync('queue.json', '[\n' + q.map((c) => '  ' + JSON.stringify(c)).join(',\n') + '\n]\n');
  fs.writeFileSync('QUEUE.md', '# คิวคลิป RuNgee และพ่อแม่หัวจะปวด\nไฟล์นี้สร้างจาก queue.json ด้วย `node queue.js` (ห้ามแก้ตารางเอง)\n\n| คลิป | id | เรนเดอร์ | ไฟล์ MP4 | TikTok | Facebook | YouTube |\n|---|---|---|---|---|---|---|\n' +
    q.map((c) => '| ' + [c.title, c.id, R[c.render] || c.render, c.mp4 || '-', P(c.tiktok), P(c.facebook), P(c.youtube)].join(' | ') + ' |').join('\n') + '\n');
}
function pull() { if (GIT) run('git', ['pull', '--rebase', '--autostash', '-q']); }
function push(msg) {
  if (!GIT) return;
  run('git', ['add', 'queue.json', 'QUEUE.md']);
  try { execFileSync('git', ['diff', '--cached', '--quiet']); return; } catch (e) { /* there is something to commit */ }
  run('git', ['commit', '-qm', msg]); pull(); run('git', ['push', '-q']);
}
async function render(c) {
  const { chromium } = require('playwright-core'), html = c.id + '.html', file = path.join(OUT, c.id + '.mp4');
  if (!fs.existsSync('world.geo.json')) run('node', ['prep-world.js', 'world.geo.json']);
  run('node', ['build.js', c.id + '.js', html, '--kit', c.kit || 'fact,clay,cute,dhamma', '--title', c.title].concat(...(c.data || []).map((d) => ['--data', d])));
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ headless: false, args: ['--disable-background-timer-throttling', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding'], ...(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' }) });
  try {
    const p = await b.newPage({ viewport: { width: 700, height: 1000 }, acceptDownloads: true });
    let err = ''; p.on('pageerror', (e) => { err = err || e.message; });
    await p.goto('file://' + path.resolve(html)); await p.waitForFunction('window.__veReady===true', null, { timeout: 60000 }); await p.evaluate(() => document.fonts.ready);
    if (err) throw new Error('page error: ' + err);
    let dl = null; p.on('download', (d) => { dl = d; });
    await p.click('#mp4'); const t0 = Date.now(); let msg = '', last = 0;
    while (!/^MP4 (saved|failed)/.test(msg)) {
      if (Date.now() - t0 > 3600e3) throw new Error('took over 60 minutes: ' + msg);
      await new Promise((r) => setTimeout(r, 1000)); msg = await p.evaluate(() => document.getElementById('msg').textContent);
      if (Date.now() - last > 20000) { last = Date.now(); console.log(msg); }
    }
    console.log(msg);
    if (/failed/.test(msg)) throw new Error(msg);
    if (/\(sound:/.test(msg)) throw new Error('no AAC sound (use the real Google Chrome, not Chromium): ' + msg);
    for (let i = 0; !dl && i < 60; i++) await new Promise((r) => setTimeout(r, 500));
    if (!dl) throw new Error('the browser did not hand over the file');
    await dl.saveAs(file);
  } finally { await b.close(); }
  const mb = fs.statSync(file).size / 1048576; if (mb < 1) throw new Error('file too small: ' + mb.toFixed(2) + ' MB');
  console.log('OK', file, mb.toFixed(0) + ' MB'); return file;
}
(async () => {
  if (cmd === 'render') {
    pull(); if (process.platform === 'darwin') spawn('caffeinate', ['-i', '-w', String(process.pid)], { stdio: 'ignore', detached: true }).unref(); // keep the Mac awake
    const todo = load().filter((c) => (id ? c.id === id : c.render === 'wait')); let bad = 0;
    if (!todo.length) return console.log(id ? 'no clip with id ' + id : 'nothing waiting to be rendered');
    for (const c of todo) {
      let r; try { const f = await render(c); r = { render: 'done', mp4: path.basename(f) }; } catch (e) { bad++; r = { render: 'failed' }; console.error('FAILED', c.id, e.message); }
      const q = load(); Object.assign(q.find((x) => x.id === c.id), r); save(q); push('queue: ' + c.id + ' ' + r.render);
    }
    process.exitCode = bad ? 1 : 0;
  } else if (cmd === 'posted') {
    if (!['tiktok', 'facebook', 'youtube'].includes(where)) throw new Error('usage: node queue.js posted <id> tiktok|facebook|youtube');
    pull(); const q = load(), c = q.find((x) => x.id === id); if (!c) throw new Error('no clip with id ' + id);
    c[where] = 'posted'; save(q); push('queue: ' + id + ' posted on ' + where); console.log('marked', id, where);
  } else if (!cmd) { save(load()); console.log(fs.readFileSync('QUEUE.md', 'utf8')); } else throw new Error('unknown command ' + cmd);
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });
