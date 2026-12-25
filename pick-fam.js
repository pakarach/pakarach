#!/usr/bin/env node
/* Random clip type for พ่อแม่หัวจะปวด: node pick-fam.js  -> {"type","format","brief"}.
   Reads queue.json ("type" and "format" of the [พ่อแม่] lines). Never one of the last 2 types, never a format of the last 8 clips. Use the first answer; don't reroll. */
const TYPES = {
  info: { brief: 'ให้ความรู้ 60-90 วิ', formats: { 'ทำไมลูกถึง...': 'one puzzling behaviour, the real reason, what to do', 'เข้าใจผิดกันบ่อย': '3 beliefs parents hold, true or not', 'ตามวัย': 'what is normal at each age', 'ทำได้ใน 1 นาที': 'one skill, step by step', 'สัญญาณที่ต้องไปหาหมอ': 'normal vs not normal, clear list' } },
  touch: { brief: 'ซึ้ง 45-60 วิ', formats: { 'เวลาผ่านไป': 'a small habit that ends one day', 'มุมของลูก': 'the same evening seen by the child', 'คนที่ไม่มีใครเห็น': 'the tired parent nobody thanks, until someone notices', 'ปู่ย่าตายาย': 'we were once the child at that door', 'พี่กับน้อง': 'the older one gives something up' } },
  funny: { brief: 'ตลก 20-40 วิ', formats: { 'บานปลาย': 'one situation, worse three times, punchline', 'คิดไว้ vs ของจริง': 'the plan, then what happens', 'สารคดีสัตว์โลก': 'nature-documentary narration of a toddler', 'ประโยคเด็ดของลูก': 'child logic the parent cannot answer', 'พ่อเลี้ยง vs แม่เลี้ยง': 'same task, two ways, both win and both fail' } },
  viral: { brief: 'viral 25-50 วิ', formats: { 'บ้านไหนเป็นบ้าง': 'numbered list, viewers count how many they have', 'ทายซิ': 'a question at 0 s, countdown, surprising answer', 'จัดอันดับ': 'top 5 of something every parent argues about', 'POV': 'the viewer is the baby, the toy or the fridge', 'ตัวเลขชวนอึ้ง': 'one everyday thing added up over years, sum shown on screen', 'ถ้าลูก...': 'a playful what-if taken to the end' } },
};
const q = JSON.parse(require('fs').readFileSync(__dirname + '/queue.json', 'utf8')).filter((c) => c.type && TYPES[c.type]);
const any = (a) => a[Math.floor(Math.random() * a.length)], last = q.slice(-2).map((c) => c.type), used = q.slice(-8).map((c) => c.format);
const type = any(Object.keys(TYPES).filter((t) => !last.includes(t))), F = TYPES[type].formats, free = Object.keys(F).filter((f) => !used.includes(f)), format = any(free.length ? free : Object.keys(F));
console.log(JSON.stringify({ type, format, brief: TYPES[type].brief + ' | ' + F[format] }));
