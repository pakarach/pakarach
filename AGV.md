# คำสั่งสำหรับ Antigravity (AGV): เรนเดอร์คลิป RuNgee
AGV มีหน้าที่เรนเดอร์ MP4 กับอัปเดตลิสต์เท่านั้น ห้ามแก้โค้ดคลิป (`*.js`), เสียง (`vo-*.json`) หรือ kit และห้ามโพสต์คลิป

## ครั้งแรก (เครื่องต้องมี Google Chrome, Node 18+ และ git ที่ push repo นี้ได้)
```
git clone https://github.com/pakarach/pakarach.git ~/rungee && cd ~/rungee && ./setup.sh
```

## ทุกครั้ง
```
cd ~/rungee && git pull --rebase --autostash && ./setup.sh && node queue.js render
```
- เรนเดอร์ทุกคลิปที่สถานะเป็น "รอเรนเดอร์" แล้วเก็บที่ `~/Movies/RuNgee/<id>.mp4` (เปลี่ยนที่เก็บด้วย `--out <โฟลเดอร์>`)
- หน้าต่าง Chrome จะเปิดขึ้นมาเอง ห้ามปิดจนกว่าจะเสร็จ
- สคริปต์อัปเดต `queue.json` กับ `QUEUE.md` แล้ว push ให้เอง ห้ามใส่ MP4 ลง git
- ถ้าขึ้น FAILED: รายงานข้อความ error ให้ Dan แล้วหยุด อย่าแก้เอนจินเอง สั่งทำใหม่ด้วย `node queue.js render <id>`

## หลังโพสต์
`node queue.js posted <id> tiktok` (หรือ `facebook`, `youtube`)

แคปชันของแต่ละคลิปอยู่ที่ `captions/<id>.txt` ดูลิสต์ได้ที่ `QUEUE.md`
