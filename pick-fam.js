#!/usr/bin/env node
/* Random clip type for พ่อแม่หัวจะปวด: node pick-fam.js  -> {"type","format","brief"}.
   Reads queue.json ("type" and "format" of the [พ่อแม่] lines). Dan, 27 Dec 2026: only info and ask (touch, funny and viral are retired: cringe). The two types take turns; never a format of the last 8 clips. Use the first answer; don't reroll. */
const TYPES = {
  info: { brief: 'ให้ความรู้ 60-90 วิ', formats: { 'ทำไมลูกถึง...': 'one puzzling behaviour, the real reason, what to do', 'เข้าใจผิดกันบ่อย': '3 beliefs parents hold, true or not', 'ตามวัย': 'what is normal at each age', 'ทำได้ใน 1 นาที': 'one skill, step by step', 'สัญญาณที่ต้องไปหาหมอ': 'normal vs not normal, clear list', 'งานวิจัยบอกว่า': 'one good study, what they did, what they found, what it does not prove' } },
  ask: { brief: 'ตั้งคำถามชวนคิด 45-75 วิ', formats: { 'ถ้าเป็นเราล่ะ': 'put an adult in the exact situation we put children in, then ask if it still seems fair', 'สองคำตอบ': 'one real situation, two reasonable ways to answer, what each one teaches', 'กฎนี้เพื่อใคร': 'a house rule everybody uses: is it for the child or for our convenience?', 'เส้นอยู่ตรงไหน': 'when does help become doing it for them, praise become pressure, caution become fear', 'ประโยคที่เราพูดบ่อย': 'one sentence parents say every day, what a child may actually learn from it', 'ทำไมพ่อแม่ถึง...': 'why we adults do something with our children, the research, no blame' } },
};
const q = JSON.parse(require('fs').readFileSync(__dirname + '/queue.json', 'utf8')).filter((c) => c.type && TYPES[c.type]);
const any = (a) => a[Math.floor(Math.random() * a.length)], last = q.slice(-1).map((c) => c.type), used = q.slice(-8).map((c) => c.format);
const type = any(Object.keys(TYPES).filter((t) => !last.includes(t))), F = TYPES[type].formats, free = Object.keys(F).filter((f) => !used.includes(f)), format = any(free.length ? free : Object.keys(F));
console.log(JSON.stringify({ type, format, brief: TYPES[type].brief + ' | ' + F[format] }));
