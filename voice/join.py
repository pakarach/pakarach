#!/usr/bin/env python3
"""Fetch a finished narration from branch 'voice', align every part to its paragraphs and pack one vo json for build.js.
usage: python3 voice/join.py <name> [vo-<name>.json]     (run from the engine folder; first paragraph = cover line)"""
import base64, json, re, subprocess, sys, tempfile, os
from pathlib import Path
name = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f'vo-{name}.json'; GAP = 0.6
sh = lambda *a, **k: subprocess.run(a, check=True, capture_output=True, **k).stdout
sh('git', 'fetch', '-q', 'origin', 'voice'); st = json.loads(sh('git', 'show', f'FETCH_HEAD:{name}/status.json')); assert all(p['ok'] for p in st['parts']), st
body = '\n'.join(l for l in Path(f'voice/jobs/{name}.txt').read_text(encoding='utf8').splitlines() if not l.startswith('#!')); paras = [p.strip() for p in body.split('\n\n') if p.strip()]
tmp = Path(tempfile.mkdtemp()); segs, off, k, files = [], 0.0, 0, []
for p in st['parts']:
    w = tmp / p['file']; w.write_bytes(sh('git', 'show', f'FETCH_HEAD:{name}/{p["file"]}')); t = tmp / 's.txt'; t.write_text('\n\n'.join(paras[k:k + p['paragraphs']]), encoding='utf8'); k += p['paragraphs']; j = tmp / 'v.json'
    print(sh('python3', 'vo-align.py', str(w), str(t), str(j)).decode()); segs += [[round(a + off, 3), round(b + off, 3)] for a, b in json.loads(j.read_text())['segs']]
    off += float(sh('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(w))) + GAP; files.append(w)
f = ''.join(f'[{i}:a]aresample=24000,apad=pad_dur={GAP}[a{i}];' for i in range(len(files))) + ''.join(f'[a{i}]' for i in range(len(files))) + f'concat=n={len(files)}:v=0:a=1,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=24000[o]'
mp3 = tmp / 'v.mp3'; sh('ffmpeg', '-loglevel', 'error', '-y', *sum([['-i', str(x)] for x in files], []), '-filter_complex', f, '-map', '[o]', '-ac', '1', '-b:a', '64k', str(mp3))
json.dump({'cover': segs[0], 'segs': segs[1:], 'b64': base64.b64encode(mp3.read_bytes()).decode()}, open(out, 'w')); Path(out).with_suffix('.mp3').write_bytes(mp3.read_bytes()); print(len(segs), 'paragraphs ->', out)
