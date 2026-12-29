# Daily unattended clips for the page พ่อแม่หัวจะปวด (scheduled, one fresh chat per clip)
Set up by Dan, 25 Dec 2026: 2 clips a day, Facebook Reels first, TikTok with the same file. He only checks the clip, presses 'Render MP4' and posts. Nobody answers questions during a run: decide, build, deliver. Where docs/family/cast.md, music.md, blocking.md or the skill family-health-info-3d-video differ (old kit-clay cast, no voice, outline approval, TTS by Dan), this file wins.

## Type of clip: info or ask only (Dan, 27 Dec 2026)
Touch, funny and viral clips are retired: Dan found both clips of 27 Dec (ro-rong-thao, khuen-fai-dap) cringe, not funny and not touching. Don't bring them back until he says so.
Two runs a night: fam-b (00:17, posted in the evening) and fam-a (05:21, posted at noon). Right after the pull run `node pick-fam.js` ONCE and make what it says. Write type and format into the queue.json line as `"type"` and `"format"`; without them the draw repeats itself.
- info: one useful thing explained clearly. Every number and claim checked at the source, source and year on screen; dosing or treatment = "ปรึกษาแพทย์".
- ask: one real question about raising children that a thoughtful parent has no ready answer to. Question in the first 2 s, then the best case for each side or what the research found (source and year on screen), then leave the viewer with a sharper question. Don't answer it for them, no moral, no guilt.
Tone for both: a smart friend who respects the viewer. Plain, specific, calm.
- No staged tear-jerking, no cute child punchline, no child voice, no "คุณแม่" jokes, no wise-child twist, no "วันนี้ยังทัน" or call to hug the child, no hearts or sad piano.
- The characters demonstrate the point; they don't act out a drama. At most 2 short speech bubbles per clip. Explain with things you can see: comparisons, cutaways, timelines, one clear diagram.
- Test before the script: would a parent learn something or argue about it at dinner? If it only makes them go "aww", drop it.
Series badge: info = เรื่องต้องรู้, ask = ชวนคิด. Model for tone: lueat-kamdao.js. paep-nueng-luk.js is a model for code only, not for story. Music: CK.MUSIC.CUTE or OOPS, low; no SAD or HOPE.
- NO selling clips, baskets, brands or product links until Dan says so himself.

## Look
- Cast = kit-family.js (glossy bead eyes, temple patch, short arms). Build with `--kit clay,family`. `FAM.init(renderer)` first in setup; every prop from FAM.mat / FAM.box / FAM.ball; no CK.family, CK.chibi or CK.room (wrong colour space). Copy scene helpers, FW framing, bubbles and BEATS + voice timing from paep-nueng-luk.js. Reuse its sets, but change wall colours and furniture between clips.
- mom's / dad's hands reach ~0.6 from the shoulder, kids' ~0.35: put held things close to the chest and the hand targets on their sides. Heads are wide (mom, dad ~0.85, mama 0.75, nana 0.7, wawa 0.6 half width): keep two heads apart by the sum. `down:true` when someone looks at a phone, book or work.
- Supporting characters: there is no neighbour model in this kit yet. Write stories for the five, or extend SPEC in kit-family.js.
- Safe layout always: `--data reel=docs/family/safe.json`; faces, bubbles and captions between y 270 and 1250.

## Voice
Laomedeia (free Gemini, voice/jobs/<id>.txt, `#! parts: 1`, clear, calm Thai narrator, friendly and matter-of-fact, no acting, no child voice). Never write the names มามะ, นานะ, วาวา in the script: มามะ is read as "มาม้า" (= mother). Say ลูก, พี่, น้อง. Align with vo-align.py --first-is-cover, put pauses into `marks`. ONE take per clip; the free quota (~10 a day) is shared with RuNgee. Quota gone: build without voice and say it first. Never a paid voice.

## Steps
1. `git pull --rebase`, `./setup.sh`; read this file, docs/family/cast.md, the family section of DONE.md, queue.json, paep-nueng-luk.js. In DONE.md already: อุ้มครั้งสุดท้าย, นิทานเล่มเดิม, แป๊บนึงลูก.
2. `node pick-fam.js`, once. Think of 5 ideas in that format, keep the one that teaches the most or is hardest to answer. Not the theme, hook or twist of the last 10 family clips. Reserve it in queue.json (`"slot":"fam-a|fam-b"`, `"type"`, `"format"`, title starting with "[พ่อแม่] ", `"kit":"clay,family"`, `"data":["vo=vo-<id>.json","reel=docs/family/safe.json"]`, render "hold"), `node queue.js`, commit, push.
3. Script -> voice -> video.js -> build -> shot.js sheet (one frame per beat, plus every moment a prop is held, handed over or put down) -> fix -> overlap.js. Look for: heads or hands inside other things, feet inside furniture, floating props, captions over faces.
4. Save captions/<id>.txt (line 1 = the fact or the question itself, plainly; line 2 = what the clip covers; at most 1 emoji; ~6 hashtags as in the skill, #พ่อแม่หัวจะปวด last), a DONE.md line marked `(auto, รอ Dan ดู)`, commit and push the sources. No built .html and no MP4 in git (public repo).
5. Deliver in Thai, short: `<id>.html`, `<id>-cover.png` (t=0, 1080x1920), the caption in a code block, sources, and what Dan must check. Say plainly what is not finished.

## Don't
Real children's names or photos, violence, abuse, death of a child, sex, politics, the monarchy, medical dosing, shaming parents. No posting, no MP4 render in the sandbox, one clip per run.

## Dan's feedback (one line each time, newest first)
- 29 Dec 2026, on luk-ai-du-thong: hidden legs under a flat blanket looked amputated. A seated or lying character always shows both legs (longLegs in luk-ai-du-thong.js), and dolls get arms and legs too.
- 27 Dec 2026, on ro-rong-thao and khuen-fai-dap: cringe, not funny, not touching. Knowledge only, or questions that make people think.
