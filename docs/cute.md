# RuNgee cute clay look (kit-cute KC v1.0, Dec 2026)

Skill: rungee-cute-clay-shorts. Build: `node build.js video.js out.html --kit fact,clay,cute` (order matters: FK.softSfx, CK.chibi + CK.musicBed, then KC).
Working files: example-cute.js (What if gravity vanished, one scene, every helper used), cast-cute.js (cast sheet).

## Look (fixed)
- Soft clay diorama: rounded shapes (KC.rbox / KC.box), matte clay material with a fine bump (KC.mat), pastel palette (KC.pal), sky-blue backdrop `bgAt: () => KC.pal.sky`.
- Corner-room diorama on a floating wooden base (KC.room): back wall with an arched door, left wall with an arched window + sill, an outside world of grass, road, trees, houses and cars.
- Camera: fov ~30, far (distance 27-33), elevated (elevation 0.32-0.42 rad), azimuth ~0.4-0.62 so the room corner reads. `KC.cam(az, el, dist, look)` gives the position.
- Light: `KC.lights(T, scene, renderer)` first in setup (PCF soft shadows, warm key, pale hemi), `KC.shadows(scene, R.noCast)` last (walls and window bars receive only, so there's no diagonal wall shadow).
- Post (core cfg.post): `post: KC.post(KC.focusOn((S) => S.kid, 1.6))` = 1.5x supersample + AO (contact darkening) + depth of field focused on the lead + soft glow. DOF range 18 / max 11 px keeps the room readable; only the outside and extreme foreground blur.
- Captions: `capStyle: KC.CAP` (orange fill KC.pal.orange, thick cream outline, warm shadow); second line in KC.pal.brown weight 600. `vignette: KC.VIGNETTE`.
- HUD: `KC.hudRec(g, t, W, { p, label, blink, until })` = REC pill + progress bar at y 1452-1516 (inside the safe zone). Any running counter (story seconds, days, years) can use it.
- Brand: RuNgee brand object unchanged (`series` per clip).

## Cast (KC.cast(T, id, extra))
Fixed looks, button eyes (`eye:'button'`), soft smile, blush. ids: boy, girl, dad, mom, grandpa, grandma, dog, cat. Names are working ids until Dan names them.
- Kids scale ~1.05-1.1, adults 1.25-1.38. Two people at the same depth: |dx| >= 2.2 (kids) / 2.6 (adults). Back row on a 0.95 riser, z -2.
- Expressions: setExpr(happy|giggle|worried|sick|sleepy|angry|cry) before tick(t,{wave}); pose arms after tick (CK rules in README).
- Floating/jumping chibi: `KC.groundBlob(ch)` keeps the blob shadow on the floor.
- They are actors in the story; they don't address the viewer unless Dan asks for a host.
- Never reuse the family-health cast (CK.FAMILY) or Fufu Kindy looks; new one-off characters (history, true stories) = KC.cast base + new hair/clothes/props, still button eyes.

## Props
Monks and Buddha (KC.monk / KC.buddha): bald, ONE plain ear per side (KC.monk removes the bald style's side tufts and back band; never add extra ear/tuft spheres), Buddha = gold skin + robe + halo. Seated: KC.seated(T, ch, {robe}); hands that read as hands: KC.thumbs(T, ch, skin). Sitting on a chair/bed/dentist chair: KC.legsForward(T, ch, {pants, shoes, len, drop}) — never just hide the legs (the figure looks cut in half).
v1.5 props: skyIsle (floating grass island on a rock), deer, leafBunch, wheel (dhamma wheel, spokes light up), heart, console, beads (rope that can snap), piggy, gift, dentChair, stone, crown.
KC.room, desk (top y 1.71), chair, bed (top ~1.45), nightstand (top 1.1), mug, laptop, globe, book(c,w,h,d), pencil, ball, plant, potSmall, pillow, rug, tree, house, car, dog, cat. Add new props in the same style (rounded, pastel, matte) to kit-cute.js, not inside video.js.

v1.6 (Dec 2026, khwam-suk-thuk-wan.js): ticket({num}), coin, notebook(c), ring(pct, c, base, r) + userData.set(p); KC.phone(...).userData.draw(fn) for a canvas screen. Held props: place at hand1/hand-1 world position each frame and lookAt(camera).

## Motion helpers
- Floating/drifting: `f = KC.floater(obj, {d, k, dx, dz, spin})`, `KC.floatAt(list, t, t0)`; rise grows with s^2 (gentle start). `manual:true` for objects you pose yourself (use KC.fpos).
- Sparkles: `KC.sparkles(T, scene, n, box)` + `KC.sparkAt(list, t, amount)`. Dust trails: `KC.trail(T, scene, f)` + `KC.trailAt(tr, t, t0)`.

## Audio
FK.softSfx() + core pop/bubble/twinkle; music `CK.musicBed(t0, t1, CK.MUSIC.CUTE)` (OOPS for tension, WARM to close). Voice: `VE.voiceBed(voice)` first in `bed`.

## Pitfalls
- Objects rising past the captions: fine, but keep the lead below y ~800 px (camera look point rises with them).
- Moving props must not pass through a face: give drift (dx/dz) away from the lead, check frames mid-float.
- Post is heavier: shot.js still runs in ~10 s per frame batch; if Dan's preview stutters, use `KC.post(f, { ss: 1.0 })`.

v1.7 (Dec 2026, khon-chok-di.js): newspaper({w,h,msg}) + userData.draw / KC.newsDraw, banknote, clover, rainCloud (userData.tick), appleTree(s,n), peg, clipboard, umbrella, bandage(ch, side).show(v). Sets: bankSet, lottoSet (no lamp: front stays clear for peg crowds); options classSet({desks:false, teacher:false, wall, floor}), streetSet({lamp:false}) (the front-right lamp post crosses faces at the tea counter), gardenSet({frontTrees:false}) (the front blossom tree hides anyone at x > 3). Six people in the garden fit only at distance ~32.

v1.8 (Dec 2026, chan-khue-khrai.js): monkey (swing it from KC.forestSet grips, see the FOREST block), mara, blank (faceless doll), reflect (mirror with a faceless doll), chariot (userData.parts/.set(i,k,t)/.pin/.roll), bananaTree (peeling shells), foam, bubble, hoe, sack, potBig, cracker (big/small pieces). Sets: deerParkSet, forestSet, riverSet, andhaSet, porchSet. A raised hand hides behind the big chibi head: raise the camera-side arm (arm-1) with scale.y 2, rotation.z -2.3. Keep the lead above y ~1340 px (camera look y ~2.2-2.6) or the source tag covers the body.

v1.9 (Dan: seated figures "เหมือนคนตัวขาด"): KC.seated now builds crossed legs, knees, bare feet and resting hands (o.hands 'lap' for monks/Buddha, 'knee' for lay people). Never leave a figure as head + torso on a blob. Wide shots: no figure half cut by the frame edge; widen the camera (dist +2-4) or move the extras inward.

v1.10 (Dec 2026, pi-nee-reo-jang.js): sliceCake(n) + userData.piece.userData.out(k, up), bigCal + userData.set(month, day), calPage, bigClock + userData.set(hours), snail, growChart, paperStack(n), miniDay / miniBeach (mini dioramas), palm, helmet(ch), partyHat(ch). Set: dropSet (drop tower + safety net, netMesh.userData.sag(k)). Pale tops (#ffdbe4, #ffe2b8, cloudSet floor) turn grey under the key light: use a stronger pastel for floors and rugs. Same set, new positions = still a jump cut: give it its own place name + fade.
