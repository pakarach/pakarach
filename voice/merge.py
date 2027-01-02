#!/usr/bin/env python3
"""Several voices in one clip: pack finished narrations into one vo json, one seg (or null) per beat.
usage: python3 voice/merge.py vo-out.json "cover=mia:0,h1=mai:0,..." mai=vo-A.json mia=vo-B.json ...   (index 0 = the first paragraph; a missing file leaves null = a silent beat)"""
import base64, json, subprocess, sys, tempfile, os
from pathlib import Path
out, plan = sys.argv[1], [x.split('=') for x in sys.argv[2].split(',')]; src = dict(a.split('=') for a in sys.argv[3:]); tmp = Path(tempfile.mkdtemp()); off, base, segs, files = 0.0, {}, {}, []
for k, f in src.items():
    if not os.path.exists(f): continue
    v = json.load(open(f)); segs[k] = [v['cover']] + v['segs']; p = tmp / f'{k}.mp3'; p.write_bytes(base64.b64decode(v['b64'])); w = tmp / f'{k}.wav'
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', str(p), '-ac', '1', '-ar', '24000', str(w)], check=True); base[k] = off; files.append(w)
    off += float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(w)], check=True, capture_output=True, text=True).stdout)
def seg(s):
    if not s: return None
    k, i = s.split(':'); return [round(x + base[k], 3) for x in segs[k][int(i)]] if k in segs else None
S = [(b, seg(s)) for b, s in plan]; m = tmp / 'o.mp3'
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y'] + sum([['-i', str(f)] for f in files], []) + ['-filter_complex', ''.join(f'[{i}:a]' for i in range(len(files))) + f'concat=n={len(files)}:v=0:a=1[o]', '-map', '[o]', '-b:a', '64k', str(m)], check=True)
json.dump({'cover': dict(S).get('cover'), 'segs': [s for b, s in S if b != 'cover'], 'b64': base64.b64encode(m.read_bytes()).decode()}, open(out, 'w')); print([(b, s and round(s[1] - s[0], 2)) for b, s in S])
