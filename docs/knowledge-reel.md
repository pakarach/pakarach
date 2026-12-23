# Knowledge clips in the clay look = the Reel formula (approved by Dan, 23 Dec 2026)
Model clip: `crowd-crush-reel.js` (69 s). Dhamma clips do not use this: they may be long and calm.
How it was found: 2:55 documentary pace = "too slow to hold people"; 57 s with a new shot every 1-3 s = "too many jumps"; 69 s with long takes = OK.

## Numbers
- 60-90 s (it need not be exactly 60). Never over 3:00: Instagram stops recommending longer Reels to non-followers, YouTube Shorts ends there.
- 13-15 beats of 3.5-7 s, voice starts 0.14 s into a beat, 0.28 s trimmed from the tail (LEAD, TAIL in the model clip).
- About 7 transitions in the whole clip (iris, one fade for an emotional turn). No hard cuts inside a scene, no flash, no camera shake.

## Story order
1. 0 s, cover = hook: one shocking claim that is true and sourced, 2 lines of 150 px, camera already pushing in on the lead.
2. Who and where, plus the threat ("in a few minutes they will...").
3. The quiet turn: one real number, an emptied picture. Real tragedies: no bodies, no injuries, respectful words.
4. Why it happens, shown with one simple object (balloon between two boards) + one big number.
5. A test the viewer can do right now, then the running device starts (here a real 30 s countdown).
6. The tips, numbered, acted out by the same lead in ONE take. The device runs until the last tip.
7. The twist that pays off the story, then the one thing to do.
8. Share line with a reason to share today (event, season, person). Put the comment question in the pinned comment.

## Picture
- `const TKS = KD.takes(B, [[firstBeat, transition, [[beat, fraction, az, el, dist, look], ...]], ...])`; `TKS.cam(camera, t)` in update, `trans: TKS.trans`, `TKS.fr(beat, f)` for every time inside a scene. A take is 4-21 s, one smooth curve, always moving.
- Inside a take the story moves, not the cut: the lead walks, the crowd flows, the camera travels to the next thing. State must be continuous (one position function for the lead over the whole take).
- `KD.timer(g, {...})` = the running counter bar. It must be real seconds, or a real count.
- Captions: main line 118 px (800), second line 66 px (600), y 300, 1.5-4 s each, at most 2 captions a beat. Warm red #ffb08e for the danger words. Do not repeat a caption in a 3D label.
- Getting up from the floor on screen: seat 'rise' with P.rise 0..1.

## Sound
- Voice style line: "gripping Thai storyteller for a short survival video, brisk and tense, natural conversational flow, confident and urgent but not shouting, short pauses, clear pause between paragraphs" (change "survival" to the topic).
- Music in sections: 120 bpm minor before the tips, 138 during the device, 84 for the twist, 132 major to close. Soft heartbeat before the tips, a tick each second during the timer. The limits of docs/sound.md still hold.

## Test
Frames every ~2 s (not one per beat) so a jump shows, clash.js until `clean`, nothing important behind the timer bar (y 1362-1518).

## Longer news clip in the same formula (Dec 2026)
`ai-hack-wave.js` (2:35, 9 takes, 8 transitions, 7 sets, running device = 4 doors locked). Sets and robots: v1.17 block in kit-cute.js. Voice tail: check that the trimmed part is silent; this voice needed TAIL = -0.04, because the model clip's 0.28 cut off last syllables.
