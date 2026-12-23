#!/usr/bin/env python3
"""Insert the paragraphs of a second narration into a finished one, so the approved takes stay as they are.
usage: python3 voice/splice.py vo-A.json vo-B.json <n> vo-out.json     (B goes in after segs[n-1] of A, i.e. after n beats, cover not counted; B's first paragraph is a normal beat)"""
import base64, json, subprocess, sys, tempfile
from pathlib import Path
A, B = (json.load(open(p)) for p in sys.argv[1:3]); n = int(sys.argv[3]); out = sys.argv[4]; d = Path(tempfile.mkdtemp())
for k, v in (('a', A), ('b', B)): (d / f'{k}.mp3').write_bytes(base64.b64decode(v['b64']))
end = lambda f: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)]))
cut = (A['segs'][n - 1][1] + A['segs'][n][0]) / 2; L = end(d / 'b.mp3'); sh = lambda S, o: [[round(a + o, 3), round(b + o, 3)] for a, b in S]
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', d / 'a.mp3', '-i', d / 'b.mp3', '-filter_complex', f'[0:a]asplit[x][y];[x]atrim=0:{cut},asetpts=PTS-STARTPTS[p];[y]atrim={cut},asetpts=PTS-STARTPTS[q];[1:a]atrim=0:{L},asetpts=PTS-STARTPTS[m];[p][m][q]concat=n=3:v=0:a=1[o]', '-map', '[o]', '-ac', '1', '-b:a', '64k', d / 'o.mp3'], check=True)
segs = A['segs'][:n] + sh([B['cover']] + B['segs'], cut) + sh(A['segs'][n:], L)
json.dump({'cover': A['cover'], 'segs': segs, 'b64': base64.b64encode((d / 'o.mp3').read_bytes()).decode()}, open(out, 'w')); print(len(segs) + 1, 'paragraphs,', round(cut, 2), '+', round(L, 2), 's')
