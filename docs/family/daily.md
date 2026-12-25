# Daily unattended clips for the page พ่อแม่หัวจะปวด (scheduled, one fresh chat per clip)
Set up by Dan, 25 Dec 2026: 2 clips a day, Facebook Reels first, TikTok with the same file. He only checks the clip, presses 'Render MP4' and posts. Nobody answers questions during a run: decide, build, deliver. Where docs/family/cast.md, music.md, blocking.md or the skill family-health-info-3d-video differ (old kit-clay cast, no voice, outline approval, TTS by Dan), this file wins.

## Type of clip: random (Dan, 25 Dec 2026: ให้ความรู้ ซึ้ง ตลก viral, many kinds, random)
Two runs a night: fam-b (00:17, posted in the evening) and fam-a (05:21, posted at noon). Right after the pull run `node pick-fam.js` ONCE and make what it says: it draws the type and the format, and keeps the last ones from coming back. Write both into the queue.json line as `"type"` and `"format"`; without them the draw repeats itself.
- info: every number and claim checked at the source, year on screen; dosing or treatment = "ปรึกษาแพทย์".
- touch: one ordinary moment, one turn, one line that hurts a little; ends hopeful ("ยังทัน"), never only guilt. No statistics. Model: paep-nueng-luk.js.
- funny: known to every parent, punchline in the last 3 s. Laugh with the parents, never at a child's body or intelligence.
- viral: built to be commented on or sent on: a question or a count in the first second, a reason to answer at the end. A "ตัวเลขชวนอึ้ง" sum shows its assumptions on screen; other facts need a source like info. No fake polls, no invented percentages, no "แชร์ด่วน".
Let the type change more than the words: camera, pace, wall colours, music (CK.MUSIC) and voice style line. Series badge: info = เรื่องต้องรู้, touch = เรื่องเล็กๆ ในบ้าน, funny = หัวจะปวดรายวัน, viral = บ้านไหนเป็นบ้าง.
- NO selling clips, baskets, brands or product links until Dan says so himself.

## Look
- Cast = kit-family.js (glossy bead eyes, temple patch, short arms). Build with `--kit clay,family`. `FAM.init(renderer)` first in setup; every prop from FAM.mat / FAM.box / FAM.ball; no CK.family, CK.chibi or CK.room (wrong colour space). Copy scene helpers, FW framing, bubbles and BEATS + voice timing from paep-nueng-luk.js. Reuse its sets, but change wall colours and furniture between clips.
- mom's / dad's hands reach ~0.6 from the shoulder, kids' ~0.35: put held things close to the chest and the hand targets on their sides. Heads are wide (mom, dad ~0.85, mama 0.75, nana 0.7, wawa 0.6 half width): keep two heads apart by the sum. `down:true` when someone looks at a phone, book or work.
- Supporting characters: there is no neighbour model in this kit yet. Write stories for the five, or extend SPEC in kit-family.js.
- Safe layout always: `--data reel=docs/family/safe.json`; faces, bubbles and captions between y 270 and 1250.

## Voice
Laomedeia (free Gemini, voice/jobs/<id>.txt, `#! parts: 1`, warm Thai mother telling it to other parents; lighter and quicker for funny and viral). Never write the names มามะ, นานะ, วาวา in the script: มามะ is read as "มาม้า" (= mother). Say ลูก, พี่, น้อง. Align with vo-align.py --first-is-cover, put pauses into `marks`. ONE take per clip; the free quota (~10 a day) is shared with RuNgee. Quota gone: build without voice and say it first. Never a paid voice.

## Steps
1. `git pull --rebase`, `./setup.sh`; read this file, docs/family/cast.md, the family section of DONE.md, queue.json, paep-nueng-luk.js. In DONE.md already: อุ้มครั้งสุดท้าย, นิทานเล่มเดิม, แป๊บนึงลูก.
2. `node pick-fam.js`, once. Think of 5 ideas in that format, keep the one a parent would send to their partner. Not the theme, hook or twist of the last 10 family clips. Reserve it in queue.json (`"slot":"fam-a|fam-b"`, `"type"`, `"format"`, title starting with "[พ่อแม่] ", `"kit":"clay,family"`, `"data":["vo=vo-<id>.json","reel=docs/family/safe.json"]`, render "hold"), `node queue.js`, commit, push.
3. Script -> voice -> video.js -> build -> shot.js sheet (one frame per beat, plus every moment a prop is held, handed over or put down) -> fix -> overlap.js. Look for: heads or hands inside other things, feet inside furniture, floating props, captions over faces.
4. Save captions/<id>.txt (style in the skill's post caption section, #พ่อแม่หัวจะปวด last), a DONE.md line marked `(auto, รอ Dan ดู)`, commit and push the sources. No built .html and no MP4 in git (public repo).
5. Deliver in Thai, short: `<id>.html`, `<id>-cover.png` (t=0, 1080x1920), the caption in a code block, sources for info and viral facts, and what Dan must check. Say plainly what is not finished.

## Don't
Real children's names or photos, violence, abuse, death of a child, sex, politics, the monarchy, medical dosing, shaming parents. No posting, no MP4 render in the sandbox, one clip per run.

## Dan's feedback (one line each time, newest first)
