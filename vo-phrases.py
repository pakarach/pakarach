#!/usr/bin/env python3
"""Phrase onsets per beat for FH.P(id, i) (kit-famhud). A phrase ends at '...' in the voice script; first paragraph = cover.
 no voice yet:  python3 vo-phrases.py voice/jobs/<id>.txt vo-<id>.json            -> estimated segs + marks, no audio (silent draft)
 after vo-align: python3 vo-phrases.py voice/jobs/<id>.txt vo-<id>.json --audio    -> marks from the real pauses, matched to the script by length"""
import sys, json, re, base64, subprocess
txt, out = sys.argv[1:3]; P = [p.strip() for p in re.sub(r'(?m)^#!.*$', '', open(txt, encoding='utf8').read()).split('\n\n') if p.strip()]
L = lambda s: len(re.sub(r'[\u0e31\u0e34-\u0e3a\u0e47-\u0e4e\s]', '', s)); ph = [[q.strip() for q in p.split('...') if q.strip()] for p in P]
if '--audio' not in sys.argv:
    segs, marks, t = [], {}, 0
    for k, qs in enumerate(ph):
        on, x = [], 0
        for q in qs: on.append(round(x, 2)); x += L(q) / 11.0 + 0.5
        x -= 0.4
        if k == 0: cov = [0, round(x, 2)]
        else: segs.append([round(t, 2), round(t + x, 2)]); marks['s%d' % k] = on
        t += x + 1
    json.dump({'segs': segs, 'cover': cov, 'marks': marks, 'est': True}, open(out, 'w')); print('estimate', round(t, 1), 's'); sys.exit()
import numpy as np
v = json.load(open(out)); raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', '-', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], input=base64.b64decode(v['b64']), capture_output=True).stdout
x = np.frombuffer(raw, np.int16) / 32768; n = len(x) // 160; db = 20 * np.log10(np.sqrt((x[:n * 160].reshape(n, 160) ** 2).mean(1)) + 1e-9); marks = {}
for k, (a, b) in enumerate(v['segs'], 1):
    g, s = [], None
    for i in range(int(a * 100), int(b * 100)):
        if db[i] < -40: s = i if s is None else s
        else:
            if s is not None and i - s >= 12 and i / 100 - a > 0.3: g.append((i / 100 - a, (i - s) / 100))
            s = None
    qs = ph[k]; need = len(qs) - 1; w = [L(q) for q in qs]; tot = sum(w); exp = [sum(w[:i + 1]) / tot * (b - a) for i in range(need)]
    INF = 1e9; D = [[INF] * (len(g) + 1) for _ in range(need + 1)]; D[0] = [0] * (len(g) + 1); B = {}
    for i in range(1, need + 1):
        for j in range(1, len(g) + 1):
            c = D[i - 1][j - 1] + (g[j - 1][0] - exp[i - 1]) ** 2 - 1.5 * min(g[j - 1][1], 0.7)
            if c < D[i][j - 1]: D[i][j] = c; B[i, j] = 1
            else: D[i][j] = D[i][j - 1]; B[i, j] = 0
    r = []; j = len(g); i = need
    if D[need][len(g)] >= INF / 2: r = exp; print('s%d: fewer pauses than phrases, estimated' % k)
    else:
        while i > 0:
            if B[i, j]: r.insert(0, g[j - 1][0]); i -= 1
            j -= 1
    marks['s%d' % k] = [0] + [round(float(q), 2) for q in r]; print('s%d' % k, round(b - a, 2), list(zip(marks['s%d' % k], [q[:14] for q in qs])))
v['marks'] = marks; json.dump(v, open(out, 'w'))
