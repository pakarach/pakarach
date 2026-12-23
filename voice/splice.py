#!/usr/bin/env python3
"""Insert the paragraphs of a second narration into a finished one, so the approved takes stay as they are.
usage: python3 voice/splice.py vo-A.json vo-B.json <n> vo-out.json     (B goes in after segs[n-1] of A, i.e. after n beats, cover not counted; B's first paragraph is a normal beat)"""
import array, base64, json, math, subprocess, sys, tempfile
from pathlib import Path
A, B = (json.load(open(p)) for p in sys.argv[1:3]); n = int(sys.argv[3]); out = sys.argv[4]; d = Path(tempfile.mkdtemp())
for k, v in (('a', A), ('b', B)): (d / f'{k}.mp3').write_bytes(base64.b64decode(v['b64']))
end = lambda f: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)]))
cut = (A['segs'][n - 1][1] + A['segs'][n][0]) / 2; L = end(d / 'b.mp3'); sh = lambda S, o: [[round(a + o, 3), round(b + o, 3)] for a, b in S]
def level(f, S):  # speech level only, so the new part is not louder than the old one
    x = array.array('h', subprocess.check_output(['ffmpeg', '-v', 'error', '-i', str(f), '-ac', '1', '-ar', '8000', '-f', 's16le', '-'])); v = [q for a, b in S for q in x[int(a * 8000):int(b * 8000)]]; return math.sqrt(sum(q * q for q in v) / len(v))
gain = level(d / 'a.mp3', A['segs']) / level(d / 'b.mp3', [B['cover']] + B['segs'])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', d / 'a.mp3', '-i', d / 'b.mp3', '-filter_complex', f'[0:a]asplit[x][y];[x]atrim=0:{cut},asetpts=PTS-STARTPTS[p];[y]atrim={cut},asetpts=PTS-STARTPTS[q];[1:a]volume={gain},atrim=0:{L},asetpts=PTS-STARTPTS[m];[p][m][q]concat=n=3:v=0:a=1[o]', '-map', '[o]', '-ac', '1', '-b:a', '64k', d / 'o.mp3'], check=True)
segs = A['segs'][:n] + sh([B['cover']] + B['segs'], cut) + sh(A['segs'][n:], L)
json.dump({'cover': A['cover'], 'segs': segs, 'b64': base64.b64encode((d / 'o.mp3').read_bytes()).decode()}, open(out, 'w')); print(len(segs) + 1, 'paragraphs,', round(cut, 2), '+', round(L, 2), 's, gain', round(gain, 2))
