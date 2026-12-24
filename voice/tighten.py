#!/usr/bin/env python3
"""Shorten long pauses INSIDE the paragraphs of a finished narration (no new take, no quota): python3 voice/tighten.py <vo.json> <normalised 24 kHz mono wav> [max pause 0.28]
Every silence longer than the maximum is cut in its middle with a 10 ms cross-fade; paragraph times are moved along. Prints the new silences as fractions of each paragraph (for caption timing)."""
import base64, json, subprocess, sys, tempfile, wave
import numpy as np
vo, wav, mx = sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 0.28
w = wave.open(wav); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32); d = json.load(open(vo)); H = int(sr * 0.01)
rms = np.sqrt(np.convolve(x ** 2, np.ones(H * 2) / (H * 2), 'same')); quiet = rms < 32768 * 10 ** (-38 / 20)
out, segs, fr = [], [], []; pos = 0; gap = np.zeros(int(sr * 0.5), np.float32); out.append(gap); pos += len(gap)
for a, b in [d['cover']] + d['segs']:
    y, q = x[int(a * sr):int(b * sr)], quiet[int(a * sr):int(b * sr)]; keep, i, marks, L = [], 0, [], 0; n = len(y)
    while i < n:
        j = i
        while j < n and q[j] == q[i]: j += 1
        c = y[i:j]
        if q[i] and j - i > mx * sr and i > 0 and j < n:
            h = int(mx * sr / 2); l, r = c[:h].copy(), c[-h:].copy(); f = np.linspace(1, 0, H); l[-H:] *= f; r[:H] *= f[::-1]; c = np.concatenate([l, r])
        if q[i] and len(c) > 0.13 * sr and i > 0 and j < n: marks.append((L + len(c) / 2) / sr)
        keep.append(c); L += len(c); i = j
    z = np.concatenate(keep); segs.append([round(pos / sr, 3), round((pos + len(z)) / sr, 3)]); fr.append((round(len(z) / sr, 2), [round(m, 2) for m in marks])); out += [z, gap]; pos += len(z) + len(gap)
o = np.clip(np.concatenate(out), -32768, 32767).astype(np.int16); t = tempfile.mkdtemp(); p = wave.open(t + '/o.wav', 'wb'); p.setnchannels(1); p.setsampwidth(2); p.setframerate(sr); p.writeframes(o.tobytes()); p.close()
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', t + '/o.wav', '-ac', '1', '-b:a', '64k', t + '/o.mp3'], check=True)
json.dump({'cover': segs[0], 'segs': segs[1:], 'b64': base64.b64encode(open(t + '/o.mp3', 'rb').read()).decode()}, open(vo, 'w'))
for i, f in enumerate(fr): print(i, *f)
print('total speech', round(sum(f[0] for f in fr), 2))
