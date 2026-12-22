#!/usr/bin/env python3
"""Free narration with Gemini TTS (same voices as Google AI Studio). Runs in GitHub Actions; the key is only the repo secret GEMINI_API_KEY.
voice/jobs/<name>.txt = optional '#! key: value' lines (voice, style, model, parts, redo), then one paragraph per beat with a blank line between.
Writes to branch 'voice': <name>/part1.wav ..., <name>/status.json, voices.json (matches for the voice name). A part is cached by its text + voice + style,
so unchanged parts use no quota (free tier: about 10 requests a day, 3 a minute)."""
import base64, hashlib, json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path
API = 'https://generativelanguage.googleapis.com/v1beta'
OUT = Path(sys.argv[1]); JOBS = Path(__file__).resolve().parent / 'jobs'; KEY = os.environ.get('GEMINI_API_KEY', '').strip()
PREBUILT = 'Zephyr Puck Charon Kore Fenrir Leda Orus Aoede Callirrhoe Autonoe Enceladus Iapetus Umbriel Algieba Despina Erinome Algenib Rasalgethi Laomedeia Achernar Alnilam Schedar Gacrux Pulcherrima Achird Zubenelgenubi Vindemiatrix Sadachbia Sadaltager Sulafat'.split()

def call(path, body=None, params=None):
    url = f'{API}/{path}' + ('?' + urllib.parse.urlencode(params) if params else '')
    rq = urllib.request.Request(url, data=json.dumps(body).encode() if body else None, headers={'x-goog-api-key': KEY, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(rq, timeout=600) as r: return r.status, json.loads(r.read())
    except urllib.error.HTTPError as e: return e.code, {'error': e.read().decode('utf8', 'replace')[:900]}

def find_voice(name):
    """prebuilt name / library id, or a library voice whose display name is `name` -> (id, matches)"""
    if name in PREBUILT: return name, []
    hits, tok = [], None
    for _ in range(8):
        p = {'page_size': 1000};
        if tok: p['page_token'] = tok
        st, r = call('voices', params=p)
        if st != 200: return None, [{'status': st, **r}]
        for v in r.get('voices', []):
            if name.lower() in json.dumps([v.get('id'), v.get('name'), v.get('display_name'), v.get('displayName')], ensure_ascii=False).lower(): hits.append(v)
        tok = r.get('next_page_token') or r.get('nextPageToken')
        if not tok: break
    exact = [v for v in hits if name.lower() in [str(v.get(k, '')).lower() for k in ('id', 'name', 'display_name', 'displayName')]]
    pick = exact or hits
    th = [v for v in pick if 'th' in str(v.get('language_code') or v.get('languageCode') or '').lower()]
    pick = th or pick
    return (pick[0].get('id') or pick[0].get('name')) if pick else None, hits[:20]

def audio_of(r):
    found = []
    def walk(o):
        if isinstance(o, dict):
            if o.get('type') == 'audio' and isinstance(o.get('data'), str): found.append(o['data'])
            for v in o.values(): walk(v)
        elif isinstance(o, list):
            for v in o: walk(v)
    walk(r); return base64.b64decode(found[-1]) if found else None

def listen(wav, paras):
    """hear the result back: what was really said, paragraph by paragraph (separate free quota)"""
    ask = 'This is Thai narration of the script below. Listen carefully and list ONLY paragraphs where the audio differs from the script or a word is pronounced wrongly (wrong tone, foreign accent that changes the word, skipped or added words). The script uses phonetic spelling on purpose. Answer JSON: {"accent": "one sentence on how natural the Thai sounds, 1-10", "issues": [{"no": n, "script": "...", "heard": "..."}]}\n\n' + '\n'.join(f'{i + 1}. {p}' for i, p in enumerate(paras))
    for m in ('gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-3.5-flash-lite'):
        code, r = call(f'models/{m}:generateContent', {'contents': [{'parts': [{'inline_data': {'mime_type': 'audio/wav', 'data': base64.b64encode(wav).decode()}}, {'text': ask}]}], 'generationConfig': {'responseMimeType': 'application/json'}})
        if code == 200:
            try: return {'model': m, **json.loads(''.join(p.get('text', '') for p in r['candidates'][0]['content']['parts']))}
            except Exception as e: err = str(e)
        else: err = f'{code} {str(r)[:200]}'
    return {'error': err}

def run(job):
    head, body = {}, []
    for ln in job.read_text(encoding='utf8').splitlines():
        m = re.match(r'#!\s*(\w+)\s*:\s*(.+)', ln)
        if m: head[m[1]] = m[2].strip()
        else: body.append(ln)
    paras = [p.strip() for p in '\n'.join(body).split('\n\n') if p.strip()]
    d = OUT / job.stem; d.mkdir(parents=True, exist_ok=True); name = head.get('voice', 'Charon'); model = head.get('model', 'gemini-3.8-flash-tts')
    old = json.loads((d / 'status.json').read_text()) if (d / 'status.json').exists() else {}
    n = int(head.get('parts', 0)) or max(1, round(sum(map(len, paras)) / 1300)); tot = sum(map(len, paras)); parts, cur, acc = [], [], 0
    for p in paras:
        cur.append(p); acc += len(p)
        if acc >= tot * (len(parts) + 1) / n and len(parts) < n - 1: parts.append(cur); cur = []
    parts.append(cur)
    want = [hashlib.sha1(json.dumps([p, name, head.get('style'), model, head.get('redo')], ensure_ascii=False).encode()).hexdigest()[:16] for p in parts]
    if [x.get('hash') for x in old.get('parts', [])] == want and all(x.get('ok') and x.get('check') for x in old['parts']): print(job.stem, 'cached'); return True
    vid, hits = find_voice(name); (OUT / 'voices.json').write_text(json.dumps({'asked': name, 'picked': vid, 'matches': hits}, ensure_ascii=False, indent=1))
    st = {'voice': name, 'voice_id': vid, 'model': model, 'parts': []}; ok = True
    if not vid: st['error'] = f'voice {name} not found'; (d / 'status.json').write_text(json.dumps(st, ensure_ascii=False, indent=1)); print(st, hits[:2]); return False
    for i, p in enumerate(parts):
        f = d / f'part{i + 1}.wav'; prev = next((x for x in old.get('parts', []) if x.get('hash') == want[i] and x.get('ok') and x['file'] == f.name), None)
        if prev and f.exists():
            if not prev.get('check'): prev['check'] = listen(f.read_bytes(), p)
            st['parts'].append(prev); continue
        content = {'type': 'text', 'text': '\n<long pause>\n'.join(p)}
        if head.get('style'): content['annotations'] = [{'type': 'speech_metadata', 'style': head['style']}]
        req = {'model': model, 'input': [{'type': 'user_input', 'content': [content]}], 'response_format': {'type': 'audio'}, 'generation_config': {'speech_config': [{'voice': vid}]}}
        res = {'file': f.name, 'hash': want[i], 'paragraphs': len(p), 'ok': False}
        for att in range(3):
            code, r = call('interactions', req); wav = audio_of(r) if code == 200 else None
            if wav: f.write_bytes(wav); res.update(ok=True, bytes=len(wav)); break
            res['error'] = f"{code} {json.dumps(r, ensure_ascii=False)[:700]}"; print(res['error'])
            if code not in (429, 500, 503) or 'per day' in res['error'].lower() or 'PerDay' in res['error']: break
            time.sleep(35)
        if res['ok']: res.pop('error', None); res['check'] = listen(f.read_bytes(), p)
        ok = ok and res['ok']; st['parts'].append(res); time.sleep(21 if i < len(parts) - 1 else 0)
    (d / 'status.json').write_text(json.dumps(st, ensure_ascii=False, indent=1)); print(job.stem, json.dumps(st, ensure_ascii=False)[:600]); return ok

if __name__ == '__main__':
    if not KEY: (OUT / 'error.txt').write_text('GEMINI_API_KEY secret is missing'); sys.exit('GEMINI_API_KEY secret is missing')
    (OUT / 'error.txt').unlink(missing_ok=True)
    sys.exit(0 if all([run(j) for j in sorted(JOBS.glob('*.txt'))]) else 1)
