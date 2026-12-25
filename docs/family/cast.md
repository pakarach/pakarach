> 25 Dec 2026: the cast was rebranded. New clips use kit-family.js (`FAM.make`), see docs/family/daily.md; the CK.family look below is the old one. Same people, ages, signatures and privacy rule. Dad now wears dull blue; the parents have a pain patch on the temple.

# Main cast (fixed, every video) — kit-clay v2 `CK.family(T, who, extra)`
Inspired by Dan's own family, drawn from the page's cartoon. Never change hair, colours or signature items; only expressions, poses, props and situational extras (pajamas, raincoat, mask, sick flush) with the signature item still visible.
- พ่อ `dad`: short black hair, round black glasses, grey tee, dark pants.
- แม่ `mom`: brown hair in a bun, yellow cardigan over white top (long sleeves), navy pants.
- พี่มามะ `mama`: boy, 4, black hair with a curl on top, red/white striped shirt (stripes painted flush), blue shorts. Energetic.
- น้องนานะ `nana`: boy, 2, mint bear-ear hoodie, butter-yellow shorts. Copies his big brother.
- น้องวาวา `wawa`: baby girl, brown hair with short baby bangs from the hairline, pink bow, pastel-blue pacifier, pink onesie. Smallest, loudest.
- Ages fixed. Another age needed (newborn, school-age, teen, elder) -> a supporting character or a flashback ("ตอนน้องวาวาเพิ่งเกิด"); never age the kids.
- Privacy: never the children's real names, photos, voices, school, neighbourhood or anything linking to a real family; cartoon names only.
- Supporting cast per video (`CK.neighbor(T,i,extra)` / `CK.chibi`): neighbour kids and parents, grandparents, teacher, doctor/nurse; a NEW Thai fruit nickname each video, for kids and adults alike (มะปราง, ส้มโอ, ขนุน, ลำไย, เงาะ, มังคุด, ลองกอง...; adults as แม่/ลุง/ยาย + fruit), not repeating a name from the last 3-5 clips in DONE.md, never copying the main cast's signatures. Fruit names only (Dan, Nov 2026): no flower/plant/food/other nicknames. They can carry the bad example so the family stays "us".

# Audience is dynamic (decide per topic, state it in the outline)
Whole household (contagious illness, home safety, food hygiene) = whole family + grandparents where they matter. Mainly mothers (pregnancy, breastfeeding, postpartum) = แม่ leads; mainly fathers (car seat, lifting, paternal postpartum depression) = พ่อ leads. Babies = วาวา, toddlers = นานะ, preschoolers = มามะ; elders/teens = a supporting character leads. Mention forgotten groups (toddlers, grandparents) when relevant.

# Channel signature (fixed)
`brand:{name:'พ่อแม่หัวจะปวด', series, color:'#ff8fab', icon:'heart', bg:['#ffe8f0','#fff4e6'], endLine:'ติดตามไว้ หัวจะได้ไม่ปวด', motif:{notes:['C5','E5','G5'], gap:0.09, timbre:'bell'}}` (only `series` changes), `vignette:'rgba(255,150,190,.16)'`. Sting (<= 0.8 s under the hook), brand mark (y 90-190) and 1.5 s end frame are automatic. Backgrounds light and saturated, never grey.

# Story shape (6-8 scenes, 60-80 s)
1 hook title + family in a familiar moment (cover from t=0, `instant:true`) -> 2 how it starts / looks harmless -> 3 WHY: simple 3D mechanism (airway tube, swelling + mucus, transparent intestine with a cute-faced stool) -> 4 danger signs: night mood, `danger(t)` red vignette + heartbeat, worried faces, clear 'go to doctor if...' list -> 5 numbers: counters + 3D bars / token grids, one big true stat + source footnote -> 6 Thai context / who is most affected, forgotten groups -> 7 prevention: the 1-2 key actions each on its OWN page with the why; quick tips 1-5 on ONE page (HUD step list, current step highlighted); extra item (vaccine/doctor) own page -> 8 warm closing (family together) + one source line.

# Tone & accuracy
Urgent but never gory or blaming; end hopeful with clear actions. Research real numbers first (WHO, Lancet, กรมควบคุมโรค, AAP, กรมสุขภาพจิต, Pediatrics); never invent; unverified -> don't show; check vaccine/drug availability in Thailand or write 'ปรึกษาแพทย์เรื่อง...'. Observational stats: 'พบความเชื่อมโยง' + footnote. One source line on screen, full refs for the caption. No repeat of topic/hook/plot vs the last 3-5 videos (see DONE.md family section); label AI-generated where asked. Toilet/body topics: everyone clothed; diapers only as props.
