# Dhamma mode (kit-dhamma KD v1.0, Dec 2026)
Dan's choice (23 Dec 2026): the cute look is too cute for dhamma clips. Same clay dioramas, calmer tone, adult proportions. What-if / everyday clips keep the cute look.
Build: `node build.js video.js out.html --kit fact,clay,cute,dhamma`. Start from `example-dhamma.js`.

## Tone
- `KD.run(cfg)` instead of `VE.run(cfg)`: gold captions with a thin dark outline, warm vignette, cream brand. Caption colours KD.pal.gold (600) + KD.pal.cream (400).
- `L = KD.lights(scene, renderer)`; `L.mood(k)` each frame and `bgAt` from KD.SKY[0|1]: 0 = present-day scenes (lighter), 1 = sutta scenes (calm, golden). Glide between them over ~1 s at the cut into the sutta.
- `KD.calm(set.g)` on every KC set: earth colours, confetti pebbles hidden. No mushrooms, balls or candy props in sutta scenes. Labels: KD.label. Progress: KD.line (no REC pill).
- Camera slower and a little lower (elevation 0.22-0.32), distance 32-36. Sound: bell, wind, soft bed (WARM / NIGHT / HOPE); no pop / bubble / boing.

## Figures (never KC.monk / KC.buddha / KC.seated / KC.cast here)
- KD.person / KD.monk / KD.buddha; set `userData.nm` (used by clash.js). Child: `child: true, scale: ~0.8`. Lead looks: hairStyle short|boy|bun|long|topknot|old.
- Poses: `KD.pose(ch, { seat, arms })`, seats stand | lotus (ขัดสมาธิ) | side (พับเพียบ) | kneel (คุกเข่า) | chair (seatY); arms hang | lap | knees | anjali (พนมมือ) | teach | bowl. Blend with `arms2, mix`. Own wrist target: `R: { p, d, n }` (hip-relative).
- Bones have fixed lengths and are solved with IK. Never set arm/leg rotation or scale by hand, and never build a lap or legs by hand: that is what made the old sitting figures look cut in half.
- `KD.sit(parent, ch, x, y, z, ry, { arms, cushion: colour|false })` seats a figure (cushion included). Seat changes happen on a cut, not on screen.
- Monks lotus; lay people in front of a monk: side or kneel + anjali. Buddha: people-coloured skin, bald, halo ring, eyes lowered, always the largest and highest seat.

## No clipping: plan, then measure
1. Before animating: `KD.place([{x,z,r,fix}], gap)` spreads people (r = KD.foot(ch); fixed props in the same list).
2. Walking: `KD.path(from, to, blockers, 0.45-0.6)` + `KD.walk(ch, path, u)`; the path goes round everything and the stride follows the distance.
3. Props: `KD.prop(obj, 'name')` for everything that is handled or moves; `KD.hold(ch, 'R'|'L', prop, offset)` to hold it. On purpose in the air: `userData.fly = true`. Light effects: `userData.fx = true`.
4. Measure: `node clash.js out.html 0.5 <DUR> 0.5` (about 2 s per sample; run long clips in ranges). Reports body part × thing, time range, floating figures / props, a hand in the own face, a face hidden from the camera. Fix until `clean`. A one-sample hidden face while someone walks past is fine.
Limits: leg cloth is not measured (legs under it are), transparent things are skipped, contact up to 0.05 units is allowed.
