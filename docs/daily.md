# Daily unattended clips (scheduled, one fresh chat per clip)
Set up by Dan, 24 Dec 2026. He opens the chat in the morning, presses 'Render MP4' and posts. Nobody answers questions during the run: decide, build, deliver, and say in one line what you decided. The rungee-cute-clay-shorts skill and its docs still hold; the only difference is that there is no outline approval.

## Slots
| slot | what | length | voice parts |
|---|---|---|---|
| dhamma | one teaching from the Tipitaka, series พุทธวิธี (cosmology = พุทธจักรวาล, a person's life = พุทธโปรไฟล์) | ~3 min | 2 |
| know-a | useful today: survival, health, safety, money basics, how-to (รู้ไว้ รอดได้, ความรู้รอบตัว) | 60-90 s, Reel formula | 1 |
| know-b | surprising: strange fact, what-if, space, animals, body, history, or a trending-news explainer (ทันข่าว) | 60-90 s, Reel formula | 1 |
| jaifu | one TRUE heartwarming story, series ใจฟูสตอรี่ (Dan liked khong-khwan-17-pi, 2 Jan 2027, and asked for one every day) | ~1:45-2:20 | 2 |
| shopee | affiliate clip from Dan's product screenshots (affiliate-photo-review-clips skill) | 22-28 s | 0, music only |

## Steps
1. `git pull --rebase`, `./setup.sh`. Read this file, docs/dhamma.md, docs/checklist.md, docs/sound.md, DONE.md and queue.json; know-a / know-b also docs/knowledge-reel.md.
2. Pick the topic. Not in DONE.md or queue.json, and not the same theme, hook or twist as the last 10 clips. Think of 5, keep the one a stranger would stop scrolling for and send to someone. Check that it can be sourced before choosing it. Vary the subject from day to day.
3. Reserve it at once so another slot does not take it: add `{"id":"<id>","title":"<title>","slot":"<slot>","date":"YYYY-MM-DD","kit":"fact,clay,cute,dhamma","data":["vo=vo-<id>.json"],"render":"hold","mp4":"","tiktok":"","facebook":"","youtube":""}` to queue.json, run `node queue.js`, commit, push. In a conflict keep both lines. If the clip is given up, remove the line.
4. Research. Dhamma: open the sutta itself (84000.org, suttacentral.net), name it on screen, the Buddha's own words only, fiction tagged เรื่องแต่ง. Knowledge: official or primary sources, two for a surprising number, year on screen. Not verified = not in the clip.
   Web without prompts: nobody is there to press Allow. Always run WebSearch first (`allowed_domains` for 84000.org, suttacentral.net, who.int ... works) and WebFetch only an address that a search result or an already fetched page gave you. Never type, guess or shorten an address: that makes the run stop and ask. If a page still asks or refuses, use another search result; never use curl or a browser instead.
5. Write the script, check it against docs/checklist.md, then generate the voice ONCE. The free quota is about 10 a day and all slots plus Dan's own clips share it: no retakes for small slips, list them for Dan with the time. Quota gone or run failed: build without voice and say so first in the reply. Never a paid voice.
6. Build and test as in the skill ('Before sending'): clash.js until `clean`, frames looked at, no console errors, voice decodes, t=0 is a finished cover.
7. Save `captions/<id>.txt`: a teaser of 1-2 lines that does not give the clip away, a blank line, about 6 hashtags with #รู้งี้ #RuNgee. Add the DONE.md line, marked `(auto, รอ Dan ดู)`. Commit + push the clip's js, vo json, caption, DONE.md, queue.json, QUEUE.md and any new kit part. No built .html and no MP4 in git. Leave render at `hold`.

## Deliver (last message in the chat, Thai, short)
- SendUserFile: `<id>.html` and `<id>-cover.png` (t=0, full 1080x1920).
- Caption in a code block, ready to paste. Then: topic in one line, sources, and only what Dan must check (doubtful words with times, anything not finished). Say plainly if something is wrong with the clip.

## Don't
- Topics: killings, gore, suicide, sex, partisan politics, the monarchy, investment tips, a cure for a disease, real private people, film / game characters, anything about CP Group or Dan's work.
- No posting, no messages to anyone, no MP4 render in the sandbox.
- One clip per run. If it cannot be finished well, deliver what works and say what is missing; don't start a second topic.

## Dan's feedback on daily clips (add one line each time he comments, newest first)
- 29 Dec 2026 (mao-lap): "hard to tell, a normal drunk sleeps like that too". Every clip that warns about a danger must show NORMAL next to DANGER (same picture, then the one test that tells them apart), early in the clip, with what to do in both cases. Dan said ok to this as a rule for every night.

## Slot jaifu (ใจฟูสตอรี่)
- Model clip: `khong-khwan-17-pi.js` (sets, hand-overs, cover with the series name, caption style). New story, new sets and a new hook each day; do not reuse its scene order.
- The story must be true: at least two sources, one of them the original outlet or the person's own account. Viral stories are often invented: check for fact-checks first; AI-written kindness sites and 'share this' posts are not sources. Details that only one source gives: leave out, or tell Dan.
- Vary it: strangers, animals, old people, children, work, Thailand and abroad; not two days in a row with the same theme, ending or country. Any year is fine, it need not be news.
- Real people are allowed in this slot only, and only when they told the story publicly themselves: first names, generic figures (no likeness), nothing about them beyond the story, no addresses, a child only with what the family made public. Tag 'เรื่องจริง · ภาพจำลอง', source line at the end. Poems, letters and posts: say what they are about, do not quote them.
- Shape: a hook that makes the viewer ask 'would I?', go back to the start, the quiet turn, a long wait or effort shown as a real count, the reunion, one last twist, one question anyone can answer. Warm, not cringe: no begging for tears, no moral lecture. Illness or death in a few respectful words, never shown; no killings, abuse or suicide.
