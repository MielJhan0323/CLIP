# CapCut-Style / Anti-AI Remotion Editing Rules (user 12-20)
Code: `src/styles/capcutTheme.ts` (springs, punch scales, safe zones, caption style, levels). Tim clips: `cc: true` on TIMB in `src/campaigns/fn/fn.tsx`.

1. Motion: no linear easing. Springs POP {12,220,0.7} captions/stickers · PUNCH {16,260,0.8} zooms · SLIDE {14,180,0.9} side reveals. Punch scales vary 1.06/1.11/1.15/1.08, only on speech emphasis.
2. Pacing: motion/text on frame 0. Cut silences >0.25 s + um/uh. Visual reset every 2–4 s on speech beats. Visuals 2 frames before the word.
3. Safe zones: top 180, bottom 380, right 140. Captions centred 60–68 % height. Montserrat 900. 1–3 words, white, 6 px black stroke, hard shadow 0 6px 0. Active word #FFD600 / #00FF66 scaled 1.12 (POP). Power words tilt ±3°, alternating.
4. Sound: SFX on every pop/punch. Dialogue 1.0, SFX 0.18–0.30, music 0.08–0.12. Real assets over CSS shapes.
5. Remotion: frame-driven, always clamp, shared theme file.

**Overrides kept from earlier user notes:** NO handheld drift / random shakes on talking shots (user 12-20: "ai slop") — shakes only on narrative peaks. SFX = whop kit (`public/sfx/g-*`) + user files, not a generic whoosh/pop set. SFX never on top of speech.

## 7. B-roll, timing & tension (user 12-20)
- B-roll only for emotion/proof/tension, never to illustrate every noun. Never cover the face on confessions, strong opinions, the punchline or CTA.
- Horizontal B-roll: objectFit cover centred on the action, or a rounded card (radius 24) over a blurred/darkened bg. No black bars.
- B-roll lands 2–3 frames before its line. Holds: fast proof 0.8–1.5 s, story 1.8–2.8 s, max 3.5 s without a push-in (1.0→1.07). 1.5–3 s of face between clusters.
- Tension before payoff: music dips ~-10 dB for 0.3–0.5 s, tight punch-in 1.12–1.18 with no B-roll, line lands, then release with a beat/SFX/proof. Code: `tense: [start, payoff]` in fn.tsx (punch 1→1.14 + music dip to 0.3).
- Escalation: brisk hook cuts → alternating middle → never one flat tempo.

## 8. Purpose-matched hooks (first 3 s)
- Educational: clean headline card top-centre 2.5 s, then 1–3-word captions.
- Storytime/confession: minimal white bold, no neon gimmicks on frame 0.
- Hot take: aggressive frame-0 pop, uppercase, ±2° tilt, punch-in, accent #FFD600/#FF3B30.
- Listicle: persistent topic pill + big snappy number per point.
- Showcase/gameplay payoff: best frame on frame 0, SLIDE spring, fewer words.
- Checklist: text visible on frames 0–2; frame-0 visual + first spoken line + caption promise the same thing; cut throat-clearing.
- Tim gameplay clips: uniform 2.2 s zoom step OFF in cc mode.
