# Calm look (kit-dhamma KD, Dec 2026) — the standard look of the clay clips
Dan's choice (23 Dec 2026): this look for every clay clip, dhamma or not ("looks real"); the cute look is retired. docs/cute.md now only documents the shared sets and props (KC.*), not the look or the cast.
Build: `node build.js video.js out.html --kit fact,clay,cute,dhamma --data vo=vo-<name>.json`. Start from `example-dhamma.js` (short) or `chan-khue-khrai-dhamma.js` (full clip with narration).
Fixed cast: `KD.cast(T, id)` with phum, girl, pal, dad, mom, teacher, grandpa, grandma, luangta.
Clips that are not dhamma: mood 0 (lighter) all the way through, darker or warmer only when the story turns; music may be livelier (HOPE, WARM), still no pops or boings.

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

## Narration (free, automatic)
Gemini TTS on the free tier through GitHub Actions; key only in the repo secret GEMINI_API_KEY. Dan's usual voice: **Daro** (library voice en-us-daro).
1. `voice/jobs/<name>.txt`: `#! voice: Daro`, `#! style: calm, warm Thai storyteller, unhurried and gentle, natural conversational Thai, clear pause between paragraphs`, `#! parts: 2` (about 1300 characters a part), then one paragraph per beat (cover first, no `end`), blank line between, hard words spelled as they sound. Wait for Dan's OK on the script, then commit + push to main.
2. About 2-3 min later branch `voice` holds the parts, status.json and a listen-back check (`check.issues`). Free quota is about 10 requests a day: fix the text once, not line by line. `#! redo: 2` makes a new take.
3. `python3 voice/join.py <name>` -> vo-<name>.json; build with `--data vo=vo-<name>.json`. Beats grow to fit the voice.
Never use this for CP work: free-tier text may be used by Google. Example clip: chan-khue-khrai-dhamma.js.
Old cute clip to dhamma mode: keep the story code, swap the cast, use KD.rest / KD.armP / KD.reach for arms (see that file).

## Crowds (Dec 2026, crowd-crush.js)
`KD.bake(ch, 0.05)` turns a posed figure into one light mesh + face; `KD.crowd(parent, baked, [{x,z,ry}])` places many (50 people = ~100 draw calls); `KD.crowdAt(list, shiftFn, leads, gap)` sways them and makes room for the lead. Keep the front row clear: the lead stands in the first row or nobody sees him. New arms: guard (boxer), tight (pinned at the sides); `KD.lieLeft(ch, x, y, z)` = curled on the left side. Sets: KC.alleySet, KC.meterSet, KC.stageSet.

## Wild animals (Dec 2026, choe-sat-rai.js)
`KC.beast(T, 'tiger'|'lion'|'bear')`, `KC.croc(T)`: call `userData.pose({ step, amp, run, crouch, pitch, paw, mouth, nod, turn, tail })` every frame, `KC.stride(dist, amp)` for the phase (options at the top of the v1.12 block in kit-cute.js). `KC.backMask(T, ch)`, `KC.dust`. Lying face down with the neck covered: NAPE + rotation.x = PI/2 (see `a.prone`). Sets: wildSet, jungleSet, mangroveSet, savannaSet, bearSet, yamaSet, crocSet. A person facing an animal: ry about -0.8, not more, or the face is lost.

## Arrows and squatting (Dec 2026, luk-son-2-dok.js)
`KC.arrow` / `KC.bow` (kit-cute v1.18): `userData.stick(true)` starts the shaft on the surface it hit, so nothing goes through a body; put the arrow in `ch.userData.up`, point it with `.aim(dir)`. Archer: `arms: 'archer'` + bow at `KD.ARCHER.grip`, draw with `bow.userData.set(0..1)`. Seats `hop` (stubbed toe, right foot up) and `squat` (`rise` 1 -> 0, knees apart: putting a thing on the floor). A limb may have its own `pole` in a SEAT. Sets: KC.arrowFieldSet, KC.cragSet (night, Maddakucchi).

## Small animals, ropes and a post (Dec 2026, sat-6-tua.js, kit-cute v1.19)
`KC.canid(T, 'dog'|'jackal')`, `KC.macaque`, `KC.songbird`, `KC.serpent`, plus `KC.belt(T, KC.croc(T))`: call `userData.pose({...})` every frame (options at the top of the v1.19 block: pull / sit / lie blend, coil, fly, sleep). Tie a rope to `userData.tie`: `KC.cord(T)` then `.userData.set(a, b, sag)` in world space; `KC.knot`, `KC.tetherPost`. Wrap them in `KD.prop(x, name)` and clash.js measures them too. Set: `KC.sixWaysSet` (anthill, pond, village, charnel ground, forest).
A seated adult: `seatY` 0.615, chair scaled 0.62, table top at y 1.2; higher and the feet float. `KC.loft` was inside out until v1.19 (dark, hollow-looking bodies); fixed, so tiger / lion / bear / croc look better on a rebuild.

## Driving, a balance, a viewer test (Dec 2026, lap-nai.js, kit-cute v1.20)
`KC.sedan(T)`: put the adult in `userData.cab` at `.driver`, `{ seat: 'chair', seatY: 0.615, arms: 'drive' }`; `.steer / .roll / .lamps / .glass / .recline`. New expressions: sleepy, yawn, asleep. Sets: `KC.nightRoadSet` (roll(dist)), `KC.restStopSet`, `KC.laneLabSet`; `KC.scales`, `KC.beer`, `KC.paperCup`.
One man in two places of one set: swap him by the camera's look x (`TKS.val(t)[3]`) while both places are out of the frame.
A silent beat inside a voiced clip (here 4 real seconds with the eyes shut): put `null` in the segment list at that beat; end it with a clear sound, and let the next voice line start ~0.5 s later.
`python3 voice/tighten.py vo.json normalised.wav 0.26` shortens long pauses inside paragraphs without a new take and prints the pauses (caption timing).

## Tear-off calendar, date line, plane (Dec 2026, samoa-kham-wan.js, kit-cute v1.21)
`KC.tearCal(T, { w, h, pages: [...] })`: `userData.tear(i, k, [dx, dy, dz], [rx, ry, rz])`; send pages up and out of the frame (dy ~8), or they vanish while still visible. A loose page held by a figure: `KC.dayPage`, wrist 0.15 behind the paper, fingers up, arm on the far side (pages are not measured by clash.js, so look at the frames).
Sets: `KC.datelineSet` (three islands, a glowing line that hops over the middle one, shop signs), `KC.clockSquareSet` (night square, clock tower with a bell), `KC.tradePortSet` (Pacific harbour, 1892). `KC.airplane`: open cockpit for a KD adult. `KC.fireworks`, `KC.strawHat`.

## Raft, two river banks, dining room (Dec 2026, baek-phae.js, kit-cute v1.22)
`KC.raft(T, { len, wid })`: `userData.build(0..1)` ties it piece by piece; carried on the head it hangs in `ch.userData.up` at y `userData.H`. See `carry`, `lift` (ground to overhead) and `prone` (lying on it, paddling; face to the camera = turn -0.95) in baek-phae.js.
Sets: `KC.twoBankSet` (dangerous / safe bank, `.water` = surface height, `.flow(t)`), `KC.laneSet` (old village lane), `KC.diningSet` (table top y 1.2; adults seatY 0.645 on `.seats`, child 0.69). A skirt on a chair looks torn at the waist: seat that figure with `skirt: false`.


## Invisible gas, bathroom, resort (Dec 2026, nam-un-gas.js, kit-cute v1.23)
`KC.gasDots(T, { n, src, fan, gap, box, keep, body })`: an invisible gas as counted dots (1 dot = a real amount), `userData.set(t, count, { fan, gap, out })`; `keep` clears a tunnel in front of a face, `body` clears a standing person. `KC.gasMeter` (`.show('500', colour)`), `KC.gasHeater`, `KC.gasTank`, `KC.exFan`. Bathing without nudity: head and shoulders behind the low wall of `KC.gasBathSet`, `top: KD.pal.skin, sleeve: 'none', skirt: true` = a towel round the waist.
Sets: `KC.gasBathSet`, `KC.guestRoomSet` (the same door from the bedroom), `KC.hillResortSet` (11 lamps), `KC.fanWallSet`. Labels in front of dots: pull them 30 % towards the camera.

## Face mites, skin cut open, giant face, baby (Dec 2026, rai-bon-na.js, kit-cute v1.24)
KC.mite follows any path (belly on the path, `rev` = tail first); KC.pitPath / KC.linePath / KC.faceOn(ch).path give the paths. KC.skinSet: look at y -1.6 for the cut, 0.5 for the surface. Giant face = KD.person at scale 4.2, y -9.72, with KC.bedTop behind it; camera dist 17-20, look y 3.1. Mites carry userData.fx (clash.js skips them): check them in frames. KC.swaddle sits in a seated person's userData.up. Low armchair: seat top 0.67 with seatY 0.63, higher seats lift the feet.

## Elephant to touch, blind figures (Dec 2026, ta-bod-khlam-chang.js, kit-cute v1.25)
`KC.elephant(T)` (back y 4.4, faces +z): `userData.pose({ t, ear, turn, nod, trunk: [x,y,z], tail: [x,y,z] })` every frame, trunk tip and tail tuft in the elephant's own space; `userData.at` = points for hands (head, ear, foot): `el.localToWorld` then `KD.reach`. An arm that must go round something: `poleL` / `poleR` in the pose (reset to null). `KD.person({ blind: true })` keeps the eyes shut in every expression, also when angry or talking.
`KC.winnow` (กระด้ง), `KC.broom`, `KC.pillar`, `KC.hose` (tube whose centre line moves). Set: `KC.elephantCourtSet` (sandy court, palace hall, dais y 0.7). Four people + elephant need camera distance 32-35.

## Choking alone, one-room flat, block of windows (Dec 2026, tid-kho-khon-diao.js, kit-cute v1.26)
Arms `choke` (hands at the throat) + expression `choke`; `KD.fist(ch, 'R'|'L', on)`. `KC.dineChair` has real proportions (seatY 0.645, top rail y 1.74): bend over it with seat `rise` + `bow`, hands on the rail through `KD.reach` (see beat t4).
Sets: `KC.soloSet` (flat at night, `.city(t)` = fireworks behind the glass), `KC.flatsSet` (12 windows, `.dim(k)` leaves the 3 people who live alone), `KC.bottleSet` (squeeze a corked bottle), `KC.towerSet` (two high strikers for comparing two numbers, 0-120).

## Falling, a hole through the Earth (Dec 2026, lum-thalu-lok.js, kit-cute v1.27)
`KC.cutEarth(T, DATA.world, { pole: [lat, lon] })`: clay Earth with a wedge cut out and a tunnel under any place; `.at(lat, lon, h)` for labels, `.axis` = real rotation axis. `KC.shaftSet`: street slice + one shaft through every layer; keep the figure near y 0 and scroll the world with `.go(d)`. `KC.oceanHoleSet`, `KC.flatArrow`, `KC.signPost`, `KC.bubble2` (clear helmet).
A falling figure: `air()` in lum-thalu-lok.js (seat run + arms up, turned round the body centre); bring it to z +0.8 while it turns sideways, or it goes through the walls. A real clock against clip time: `mono([[clipTime, realSeconds], ...])` + a table.

## Salt, water and jars (Dec 2026, kluea-kon-diao.js, kit-cute v1.28)
`KC.saltGlass(T, { r, h, n, lump })`: big clear glass, `userData.set({ w, lv, melt, y, t })`; the grains are always the same number, only `w` (width) and `lv` (water) change. `KC.saltCloud` = the same grains in a river, `KC.saltLump`, `KC.khan` (brass bowl), `KC.glassBits`. Glass and water are not measured by clash.js: keep people > r * w + 0.5 from its centre.
`KC.jarRack(T, 4 colours)`: 4 jars tip into a trough that falls at the rack's origin; jar colours = HUD chip colours. Set: `KC.shoreSet` (sand bank, broad river, far bank). Nothing may fall in front of the Buddha: start low, beside him.

## Lying down, recovery position, bedroom, hospital (Dec 2026, mao-lap.js, kit-cute v1.29)
`KD.lie(ch, x, y, z, k, { sit, P })`: lies along x, head to +x; k 0 = on the back, 1 = recovery position on the left side facing the camera, any value between = rolling. `sit` raises the upper body (hospital bed). Rescuer: seat `squat` with bow 0.42 at z -1.3, `KD.reach` to points of the lying body (`userData.J`). Visible breathing: scale `userData.up` in z after `tick`.
Sets: `KC.mattressSet` (door to a hall, night window), `KC.stomachSet` (needs `renderer.localClippingEnabled = true`), `KC.wardSet`; `KC.levelTube`, `KC.bodyQuilt`, `KC.bucket`.

## Vacuum chamber, thin air, boiling (Dec 2026, nam-lai-dueat.js, kit-cute v1.30)
`KC.vacSet` (cut-open chamber + control room), `KC.airColumnSet` (1 unit = 1 km: beach, Everest 8.85, balloon basket at 19; scroll with `.g.position.y = -km`), `KC.veinSet`, `KC.lungJar`; `KC.airDots` (air as dots, `H` = thins out with height, `from` + `k` = streams in or out), `KC.boilGlass`, `KC.tongue`, `KC.roundGauge`, `KC.wheelValve`.
Fainting on screen: pose seat `recover` (roll 0), slerp the figure's quaternion from standing to lying (see `fall`), knees need no cut. A real clock that must hit a spoken word: compute the length of the beat before it (see `LN.r5`).

## Horses, a goad, a cut block (Dec 2026, ma-4-tua.js, kit-cute v1.31)
`KC.horse(T, { coat, mane, sock, blaze })` (back y 2.85, faces +z): `userData.pose({ t, neck 0..1, ear, eye, turn, rear, stomp, step })` every frame. Side view = ry -PI/2, needs camera distance 27. A stick that touches the rump comes in on the near side (local x +0.5), or it goes through the tail; horses are not in clash.js limb by limb, so zoom into those frames.
`KC.goad`, `KC.stripShadow` (a stick's shadow on the ground), `KC.layerBlock` (hair / skin / bone, `.set(0..3, t, hit)`), set `KC.horseYardSet`. With the 4 chips in the HUD aim the camera lower (look y ~1.6), or the chips cover what stands on the ground. Lying people: `skirt: false`, a skirt turns into a stiff bell.

## Kitchen counter, burning pan, cut-open pan (Dec 2026, kratha-fai-luk.js, kit-cute v1.32)
`KC.counterSet`: the cook stands BEHIND the counter (z -0.42) and faces the camera; lid, glass and tray have home places in `.at`, objects are moved by the clip each frame. `KC.panFire(T, r)`: `.set(k, t, { cut, ball })`, `cut` = flames only right of x (a lid sliding in from the left), `ball` = fireball. Transparent smoke and flames are not in clash.js.
`KC.oilCutSet` (water sinks in oil, steam ball true to scale), `KC.twoPanSet` (normal next to danger, labels on the counter front, source pill at y 1690), `KC.exitSet` (house front, `.door(k)`, `.fire(k, t)`).

## Year boards, month tiles, flip cards (Dec 2026, pi-9-duean.js, kit-cute v1.33)
`KC.yearBoardSet` (3 x 4 month tiles on two standing boards + a law sheet on an easel, `.slotA(i)` / `.slotB(j)`, `.showB`), `KC.monthTile` (`.set(n)`, `.lit(k)`), `KC.flipCard` (one card, two sides), `KC.numCake` (age on a cake), `KC.cardString` (cards on a string, one goes missing). Sets: `KC.elderPairSet`, `KC.oldNewYearSet`, `KC.retireSet`. A tile that leaves its slot must come forward before it moves sideways (sqrt of the sine), or it cuts through its neighbour.

## Hens, hatching eggs, a worn handle, a sewn ship (Dec 2026, mae-kai-fak-khai.js, kit-cute v1.34)
`KC.hen` (scale 1.5; best at ry 0.8-1.0 or side view, a hen looking up straight at the camera loses her eyes), `KC.chick`, `KC.egg` (`.set({ warm, crack, wob, hatch })`: the chick rises with the shell cap on its head), `KC.nest` (when a hen sits in it show only eggs 0-2). `KC.workKnife` (`.wear(k)`), `KC.sewnShip` (`.sail`, `.rot(k)`, `.mast`), `KC.boundHeart` (`.loose(k)`), `KC.puddle`. Sets: `KC.henYardSet`, `KC.woodShopSet`, `KC.knifeStageSet`.
Pale cream (#ecd9bd and lighter) on smooth shapes turns mint green under the calm light: use #cdab82-like tones. Add figures to a set AFTER KD.calm. With chips in the HUD keep everything above y 1310 px (camera look y about 1 lower than without). `KC.tearCal` pages print "ธ.ค." unless `m` is given.

## Big phone, money trail, two chats (Dec 2026, on-ngoen-phit.js, kit-cute v1.35)
`KC.bigPhone(T)`: person-high phone, `userData.show(key, fn)` redraws the screen only when the key changes; ready screens in `KC.phoneUI` (msgIn, call, send, frozen, dial, chat); `userData.at(u, v)` = a point on the glass for `KD.reach`. `KC.iceBlock` (frozen account), `KC.cashBand`, `KC.slotBox` (an account), `KC.miniBank`, `KC.askCard` (a '?' board that hides a person, sinks to reveal them; mark it fx).
Sets: `KC.snackStallSet` (seller behind the counter, phone beside her), `KC.moneyTrailSet` (3 places at `.X`, camera distance ~22, `.trail(a, b, k, red)`), `KC.twoChatSet` (normal next to danger as two chats). Running device = a real count of calls instead of seconds.

## Ants, huge leaves, a clear body, puppet strings (Dec 2026, mot-zombie.js, kit-cute v1.36)
`KC.ant(T, { k, ghost })` (3 units long at k 1, faces +z): `userData.pose({ t, step, amp, shake, bite, stalk, dead, air, surf })` every frame, `step = KC.antStep(distance, k)`; on a round branch or stem `surf: KC.onLog(R / k)`. Ants in one line need 2.85 units between them at k 0.5, or the antennae touch. `ghost: true` = clear shell with brain and muscles, `.fungus(0..1)`. `KC.antBake` for many still ants.
`KC.bigLeaf`, `KC.puppetBar` + `KC.string` (tie to `pts.knee(i)`; a person's knee = `ch.localToWorld(userData.J.Lkn)`). Sets: `KC.antTrailSet`, `KC.saplingSet` (ruler), `KC.leafSet` (`.on(ant, x, y, angle)`), `KC.graveSet` (26 seedlings), `KC.antLabSet`.
clash.js does not measure ants: check their vertices against the branch, leaf and each other with a small script.

## Yakkha that changes looks, devas, Sakka's hall (Jan 2027, yak-kin-krot.js, kit-cute v1.37)
`KD.yakkha(T)`: `userData.grow(0..1)` every frame, ugly and short -> tall and handsome (it sets the scale, multiply afterwards for a smaller copy). `KD.deva(T, { big })`: crown, necklace, armlets. Celestial hall: `KC.tavatimsaSet` (`.seat`; back-row devas at x +-2.5, front row +-3.4), `KC.sakkaThrone`, `KC.riceBowl`, `KC.riceBall` (a flying bite: start and end it small, or it hides a mouth), `KC.layerCake`, `KC.famTableSet` (table top y 1.2, `KC.bigPhone` at `.phone` scale 0.85). Keep a set's beam below the captions (world y under 6 at camera distance 26-29).

## Pool cut open, people in deep water (Jan 2027, jom-nam-ngiap.js, kit-cute v1.38)
Seat `water` (P.kick 0..1, P.step) + arms `press`; y = water level - 2.85 * scale puts the mouth at the surface, `userData.fly = true`. See `drown` and `play` in the clip. `KC.poolSet` (deck at y 0, `.W` water, `.wave(t, k)`, `.flops(n)`, `.lights(k)`), `KC.tankSet` (two people in glass tanks = normal next to danger, `.divider(false)` = one tank).
`KC.lifebuoy`, `KC.floatRing`, `KC.reachPole`, `KC.splash`, `KC.ripple`, `KC.towel`. An arm over a floating ring: raise the body (~0.4) and turn the elbow up with `poleL`. Labels under water: z > 1.75, or the water tints them.

## Space, tilted Earth, torch on a table (Jan 2027, klai-tae-nao.js, kit-cute v1.39)
`KC.solarSet(DATA.world)`: sun, tilted Earth (`.lean(sunDir)`, `.noonFace(lon, lat)`), orbit `.orb(u)`, 392 beads, two thermometers, `.beam(i, lat, k)` = sunlight cut exactly by the sphere. Labels must not sit in front of the globe (they leave a dark AO smudge). An Earth on the front half of the orbit comes down in the picture: lift the orbit ~1 when something stands below it.
`KC.torch` + `KC.lightCone` (exact ellipse, brightness = 1 / area) in `KC.torchDeskSet`; `KC.sunHillSet` (giant sun, campfire, wind; hide `.ridge` + add `KC.starRush` = the hill flies through space); `KC.sameDaySet` (cold isle next to a beach). Winter clothes for KD: `KC.knit`, `KC.cape` (hands in front, elbows down: see beat cover, or the elbows poke out). `KD.calm` also dulls sunDisc: set its colour again afterwards.

## Dark to light: riding, lanes, night street (Jan 2027, mued-pai-sawang.js, kit-cute v1.40)
Seat `ride` (P.rw, P.rd) = astride a horse or an elephant's neck, trousers only. `KC.riseSet` (`.st[i]` = five places from the ground to a palace terrace; change place with a quick shrink / grow, see `stepOf`), `KC.fourLaneSet` (`.show(a, b)`), `KC.afterPartySet` (2 a.m. street; `.sign` only when the camera is high), `KC.heartLamp` (inner light over a head), `KC.dustPan`. Helpers in the clip: `broom()` (two hands on a broom), `torch()` (torch + beam to a point on the ground). With chips in the HUD aim ~0.7 lower than without. Street scenes: give people shoes (`barefoot: false, shoes`).

## Standing on shoulders, a plank on the shoulders, spirit level (Jan 2027, yuen-bon-lai.js, kit-cute v1.41)
Seat `shoulders` + `KD.shoulderY(lower)`: one adult stands on another (see `tower` in the clip; upper figure scale 0.9, z -0.1, trousers, keep the lower head almost still or it meets the thighs). `KC.yoke` = plank across the shoulders with two people sitting on it (see `carry`). Gripping an upright pole: wrist 0.13 behind it, fingers pointing at it, or the forearm cuts the pole.
Set: `KC.acroSet` (village square, `.seats` for a baked audience, `.flags(t)`), `KC.bambooPole`, `KC.drum`. `KC.levelHud` = 2D spirit level as the running device; colour follows `o.a` (how far it swings), not the bubble.
When beats are longer than their voice, use `VN` / `F` of this clip: fractions of the spoken part, so captions stay on the words.

## Downhill road, pedal, brake cut open, escape ramp (Jan 2027, brake-long-khao.js, kit-cute v1.42)
`KC.cutDoor(KC.sedan(T))` + `KC.carControls(T, car)`: driver's side open (camera az -0.6 .. -1.0), seat `pedal` with P.press 0..1 and `.pedal(k)` for the same k; `.gear(k)`, `.hand(k)`, reach `.knob` / `.grip`, `.hazard(on)`. Gear and hand brake are seen from az -0.1 .. -0.4, el ~0.55.
Sets: `KC.hillRoadSet` (put the car in `.deck`, cliff on +x so az < 0), `KC.brakeLabSet` (firm pedal next to sinking pedal), `KC.rampSet` (`.drive(obj, s, wheelbase, sink)`, `.sAt(z)`), `KC.viewBaySet`. `KC.coach` = long-distance bus. With the timer bar on, aim lower (look y ~1.35) so that the pedal stays above it.
KD.calm hides any mesh whose radius is exactly 0.09: use 0.095.

## Dancing crowd, old European town, school camp (Jan 2027, ten-mai-yut.js, kit-cute v1.43)
`KD.dance(ch, step, { k 0..1, v 0..2, w, lift })`: k blends from standing to dancing, so dancing can start and die down on screen. `KD.flip(ch, 16, poseAt, 0.055)` = a MOVING figure on one mesh; `.make()` goes into `KD.crowd` like a baked one, `.set(u)` once per frame per look (8 looks x 34 copies is fine). In a crowd use `w: 0` (narrow arms) and 1.7 between neighbours; clash.js does not measure crowd against crowd, count shared 0.14 voxels instead.
Clothes about 1500: `KD.person({ tunic: true })` for men (lift at most 0.14), `{ skirt: true, flare: 0.33-0.5 }` for women, `KC.coif` (grey-white: cream looks like blond hair), `KC.feltCap`, `KC.doctorCap`. Instruments `KC.pipe`, `KC.tabor` (`.play(t, k, speed)`).
Sets: `KC.strasSet` (`.build(0..1)` lays or removes the stage plank by plank), `KC.campSet` (figures at scale 0.62), `KC.twoRingSet` (danger next to right way), `KC.shrineSet`. `KC.spot` = glowing ring under a person.
One paragraph spoken over two sets: split its segment at a pause (see `KS`).

## Comedy, several voices, gravestones, moon (Jan 2027, uan-khuen-mai.js, kit-cute v1.44)
`voice/merge.py` packs several voices (one job per speaker) into one vo json, one seg or `null` per beat; see `uan-khuen-mai.sh`. Beat lengths come from `PLAN` in the clip (voice + a chosen silence), not from VE.beats, so punch lines keep their timing.
`KC.tombstone(T, head, text)`, sets `KC.dressRoomSet`, `KC.moonSet(T, DATA.world, { flag })`, `KC.tombHillSet(T, [[head, text] x 6])`. Falling flat like a plank: rotation order YXZ, see beat f4.

## True heartwarming story, toy shop, tree rooms, snow square (Jan 2027, khong-khwan-17-pi.js, kit-cute v1.45)
Model clip for ใจฟูสตอรี่ in the calm look (2:18, 14 takes). Sets: `KC.toyStoreSet`, `KC.treeRoomSet({ wall, door, chair })` (rug top y 0.055: people and props stand on it), `KC.snowSquareSet` (`.snow(t)`), `KC.skyFieldSet` (figure on a cloud, catcher below). Props: xmasTree, rcTruck, ragDoll, teddy, envelope, letter, bauble (picture inside), ballCap, batToy, mitt, baseball, ballStool.
Handing a thing over: both palms meet, then the thing lerps between the two hands (`hand`, beats g2, r2), a box between two palms: `carry` (m3). Children with gifts: pose, add the gift to `userData.up`, `KD.bake`, `KD.crowd`.
