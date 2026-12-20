# CapCut-Style / Anti-AI Remotion Editing Rules (user 12-20)
Code: `src/styles/capcutTheme.ts` (springs, punch scales, safe zones, caption style, levels). Tim clips: `cc: true` on TIMB in `src/campaigns/fn/fn.tsx`.

1. Motion: no linear easing. Springs POP {12,220,0.7} captions/stickers · PUNCH {16,260,0.8} zooms · SLIDE {14,180,0.9} side reveals. Punch scales vary 1.06/1.11/1.15/1.08, only on speech emphasis.
2. Pacing: motion/text on frame 0. Cut silences >0.25 s + um/uh. Visual reset every 2–4 s on speech beats. Visuals 2 frames before the word.
3. Safe zones: top 180, bottom 380, right 140. Captions centred 60–68 % height. Montserrat 900. 1–3 words, white, 6 px black stroke, hard shadow 0 6px 0. Active word #FFD600 / #00FF66 scaled 1.12 (POP). Power words tilt ±3°, alternating.
4. Sound: SFX on every pop/punch. Dialogue 1.0, SFX 0.18–0.30, music 0.08–0.12. Real assets over CSS shapes.
5. Remotion: frame-driven, always clamp, shared theme file.

**Overrides kept from earlier user notes:** NO handheld drift / random shakes on talking shots (user 12-20: "ai slop") — shakes only on narrative peaks. SFX = whop kit (`public/sfx/g-*`) + user files, not a generic whoosh/pop set. SFX never on top of speech.
