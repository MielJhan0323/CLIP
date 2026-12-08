# Fortnite new Chapter co-stream — OhnePixel × Caedrel (campaign, user 2026-12-08)
Payout: approved + ≥ 10,000 views. Every rule must pass.

## Rules
- Source ONLY: OhnePixel or Caedrel's new Fortnite Chapter co-stream, Dec 7th. Footage: https://www.twitch.tv/ohnepixel · https://www.twitch.tv/CAEDREL
- OhnePixel and/or Caedrel + the new Fortnite Chapter = main focus.
- Stream footage only, start to finish. Hook too. NO unrelated hook, filler, meme cutaways, stock B-roll, outside photos/cutouts.
- Platforms: TikTok, IG Reels, YouTube Shorts, X. Audience ≥ 50 % US/CA/AU/UK/NZ.
- Caption: #Fortnite + #OhnePixel and/or #Caedrel (both if both in clip).
- No negative portrayal of creators or Fortnite. No hate farming, rage-bait captions, drama framing, pile-on cuts.
- No view/engagement manipulation (bots, reposts, collab posts).
- No older streams, no other creators.
- NO LOGOS of any kind (no channel/brand watermarks, no BYB-style tags).
- Account niche must fit (gaming/streamer clips).

## What to clip
- First reactions to the new Chapter: map, weapons, mechanics, changes.
- Big plays: wins, clutches, eliminations.
- Funny moments + OhnePixel × Caedrel banter.

## Edit notes (our system)
- All standing rules apply: ≥ 15 s, normal speed, no reveal stamp / progress bar / slanted text, 3 blocks per clip.
- Overlays only from stream footage itself (zoom/punch-ins on gameplay or facecam, captions, text, colour flashes, SFX OK). No cutouts/money rain/meme clips.

## Reference shorts (user 2026-12-08, refs/fn/f1–f6; Drive folders 1mRJw21ot5_qEUSVNc2GNrxehtOOhc8rW, 1x2rAMZFc8DNcIAXOrfAqOYpTA_eNr5Ho)
f1 "Most insane Fortnite skin 😳" 16 s · f2 "OhnePixel thought he was worthy of Thor's hammer 💀" 14 s · f3 "insane new fortnite map 😳" 22 s · f4 "Bro thinks he's OG 💀💀💀" 29 s · f5 "ONE chest away from a Pirate Coin 😭" 31 s · f6 "CS2 player tries Fortnite 💀" 21 s
- Layout: STACKED split — facecam crop top ~40 %, gameplay crop bottom ~60 %, no black bands.
- Title pinned on the seam between cams: short, white bold w/ 1 yellow word + emoji ("Rarest Fortnite skin 😳", "New Fortnite Map is insane 😳", "CS2 Pros playing Fortnite 😭").
- Captions on gameplay half: 1–3 words, heavy black outline, yellow/green key word, *action* captions ("*GRUNT*").
- Moments: first reactions (map, rare skin, mythic item), funny fails, near-miss loot, Victory Royale. Ends on the reaction, no end card.
- 14–31 s. Light edit: punch-ins + captions; payoff = the in-game event (Victory screen, item found).

## Batch log
- Source used: Caedrel VOD v2951862789 (Dec 7), Fortnite chapter 25369–34279 s; OhnePixel (StaleStork661) on comms. OhnePixel VOD v2952001871 Fortnite 7804–16860 s — Audio_Only section download returned empty twice (2-strike) → not used yet.
- Template: `src/campaigns/fn/fn.tsx` (stacked cam 0–700 / game 700–1920, facecam crop x0–350 y45+, game crop 956 px wide at gameX). Words via faster_whisper small.en word_timestamps → `src/campaigns/fn/<name>.words.json`.
- fn1 (2026-12-08): Thor = VOD 27400–27428 · Lock = 25413–25509 · Boss = 29470–29514. Whisper "Victory royale" at 31876 was FALSE (no win on screen) — always verify on frames.
- Titles: Bro thought he was worthy 💀 · Caedrel thinks he is OG 😳 · Caedrel & OhnePixel found the boss hammer 🔥
- User 12-08 on Thor: Super Saiyan ONLY on the last grunt, on the FACECAM (not gameplay): their green flame aura (`public/img/fn_ssj_green.png`, screen, flicker) BEHIND the streamer (person_cutout.py on facecam crop drawn over it) + slight shake of both panels. NO hue/tint, no lightning. KEEP the "augh" moan SFX (g-anime-ahh) on the grunts.
- User 12-08: "prioritize OhnePixel" → next sets from OhnePixel's own VOD (his facecam on top). His VOD: yt-dlp fails (fMP4 HLS) → use scratchpad hls.py style segment fetch from the VOD m3u8 (audio_only / chunked variants).
- User 12-08: "render faster" → transcode sources to 30 fps before rendering; render only changed clips.
- fn2 OhnePixel POV (VOD 2952001871, StaleStork661 = OhnePixel): OHam = VOD 11983–12012 (throw/return) · OSlam = 12045–12066 (slam + infinity tower) · OCar = 16180–16233 (Mustang GT → rollercoaster). Titles: OhnePixel got the boss hammer 🔥 · OhnePixel discovered a new move 😳 · OhnePixel found a rollercoaster 😂
- **User 12-08 CLIP PRIORITY: funny, relatable, viral-potential moments first** (fails, reactions, banter, "bro thought…" moments) over plain gameplay/kills.
- User 12-08: "SFX on lock, VFX needs more — follow the references": VFX = ref kit only → white flash frame on every cut, punch-in + impact shake (≤12 px, 0.35 s) on key lines, bold 1–2-word captions (yellow/green key word), emoji in title. SSJ moment: green aura behind streamer + green glow outline (line_ frames) + rising energy + white flash on power-up. No emoji pop-ups / hue tints (not in refs).
- User 12-08: top webcam SWITCHES to whoever is talking (OhnePixel ⇄ Caedrel), gameplay stays one POV. Sync: audio xcorr + word matching (Thor: ohne_t = caed_t + 26.0 in clip files). Speaker per word = log RMS ratio of the two streams (own mic louder). Hold ≥ ~1 s per cam. `camB` in fn.tsx.
- User 12-08: tighten silence between lines — auto segs from word gaps (pad 0.2 s before / 0.35 s after, merge gaps < 0.45 s); white cut-flash only on big jumps (> 2 s source gap). Keep ≥ 15 s.
- Thor last grunts ("Push!") = CAEDREL (purple Skull Trooper at the hammer) → SSJ stays on Caedrel cam.
- 12-08 BUG lesson: interpolate with clamp holds the FIRST output value before the input range → any 'flash/shake from p' must start [-0.01, 0, …] → [0, peak, …]. Always contact-sheet every render before sending (white-screen clips went out once).

- 12-08 user: "glitchy, flashes plain/don't fit" → NO white flashes (cut or SSJ). Cuts = smooth zoom-settle 1.07→1 (0.3 s). Pieces ≥ ~2.8 s (no micro-cuts). Cam switch holds ≥ 2 s. Hit shake max 6 px.

## ⭐ WINNER REFERENCE — Thor (fn_thor, 12-08, user: "this is good, you know how to make things interesting") — CLONE THIS RECIPE EVERY CLIP
Config: `THOR` in `src/campaigns/fn/fn.tsx`. Recipe:
1. Frame 1 = the stake line ("You're not yet worthy") + title on seam w/ 1 yellow word + 💀, whoosh + jorho-flash SFX, key punch + small shake.
2. Cam switches to whoever is talking (camB, OhnePixel ⇄ Caedrel), each hold ≥ 2 s. No micro-cuts: pieces ≥ ~2.8 s, dead air trimmed only at phrase gaps.
3. Comedy SFX on each beat: anime "augh" moan on grunt 1, SpongeBob disappointed on grunt 2, vine boom on the fail line ("I can't do it").
4. **Tension build: riser in the pause before the action** ("do it" → 1st grunt; `g-riser-thor.mp3` = last 1.36 s of g-riser-sfx, fades in, lands exactly on the grunt). Use a riser in every natural setup → action pause.
5. Escalation peak (last attempt) = one big signature VFX on the facecam: green Super Saiyan aura + cutout outline + rising streaks + slight shake + SSJ SFX. No hue change.
6. NO white flashes, no reveal text, no progress bar. Cuts = smooth zoom-settle (1.07→1). Shake max 6 px.
7. End on the complete funny line ("like faster or something"), ~20 s.

- fn4 (12-08): OAlmost = Ohne VOD 11284–11311 (endgame fight, #11, "almost almost") · OKick = VOD 8800–8833 (120k V-Bucks, pirate token, "host removed you as a guest"). Titles: "OhnePixel [almost] had it 😭" · "Caedrel [kicked] OhnePixel 😭". Skipped: username leak (Discord window on screen), pirate console (low hype). Cut swear words (brand-safe). Titles ≤ 1 line on seam (~30 chars).
- 12-08 user: facecam zoom on the key reaction line (`camZoom`, 1→1.15) + soft vine boom (0.16) = good. Use the BYB/Speed red curved arrow + red italic *Name* tag at frame 0 (`nameTag`, tip beside the face, 1.3 s) on every Fortnite clip.
- 12-08 user: slow-mo + pitch-down on the payoff word (segs [a,b,0.75] → needs public/fn/<src>_slow_<a>.wav: ffmpeg -ss a -to b -af "asetrate=48000*0.75,aresample=48000"). Cut dead air right before the payoff line.
- 12-08 user ref gm3_thor_v4 ("make the text like this"): title = small LEMON MILK yellow glow at the very top; captions = LEMON MILK 88px ON the seam (white 6px seam line), new bright colour per chunk (red/green/cyan/magenta/yellow/white), white stroke + soft shadow; ending = full-screen facecam (desat/sepia, dust, slow push) + 😭 + red-glow yellow *TAG* (`endTag`).
- **Text style (user 12-08, latest):** deagzzz styles (`src/campaigns/fn/deag.tsx`) — captions rotate yellow_shine → pink_italic → cyan_italic → white_yellow_accent (accent = `hi` word), `*actions*` money_lime/checking_orange, endTag aura_crimson (with *) / ending_gold. Spec: DEAGZZZ_TEXT_STYLES_PROMPT.md. Replaces the gm3 palette captions.
- **Music (user 12-08):** bg bed via `music: [file, vol]` (~0.07 phonk/funk, ~0.1 comedy/piano), fades in, swells ×2.2 over last 2.5 s. Thor = stream audio only ("normal no music like this first one").
