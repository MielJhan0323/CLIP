# UEFN — Sydeon / QuarterJade / Masayoshi (Reach Clipping)
- Brief: https://reachclipping.whop.site/brief/h1VGiW6kjHcarS5gnkNbXxsJ · $1/1K views, min 10K, max $750/clip · ≥50% US/CA/AU/UK/NZ.
- Caption MUST include #fortnitecreative #uefn + name ≥1 creator (Sydeon / QuarterJade / Masayoshi). Captions ≤100 chars.
- **NO logos of any kind.** No AI video. English only. Creators = main focus; Fortnite Creative gameplay = focus (user 12-27). No negative portrayal.
- Footage: Dec 21 VODs only — QuarterJade 2965352724 (45:50–2:35:45), Sydeon 2965361933 (34:00–end), Masayoshi 2965367354 (26:50–2:34:30).
- Transcripts: scratchpad/uefn/qj.tsv (audio t0 = VOD 2750 s), sy.tsv (audio t0 = VOD 2040 s).
- Facecam crop: QuarterJade camX 0 camY 465 camW 420 · Sydeon camX 0 camY 765 camW 430.
- Clips made: QJSTEAL (stole his only brainrot, he left), SYDOOM (base raid, Dr Doom stuck), SYBUILD (same moment as the user's ref, own cut).
- Edit style = **UEFN manual** below. Renders: use `scripts/render_chunks.sh Fn<Key> uefn_<key>` (render_set dies on long jumpy seg lists).

# UEFN MANUAL (from user ref "Sydeon built a house and can't get out", analysed 12-28)
How the ref is built (measured: scene cuts, luma/hue jumps, SFX matched against the kit by cross-correlation):
1. **Hook = funniest line first, out of order.** Ref opens on "I'm stuck underneath my own stairs" (said ~40 s later in the VOD), then rewinds to "everybody's building / I've never played build". Re-order lines so the story still reads.
2. **Layout:** facecam top (~36%), gameplay bottom, keep her character in frame (gameX on the player, not the HUD).
3. **Title on the seam:** Anton caps, white + black stroke, 1–2 key words yellow (#FFE14D), the payoff word red (#FF2A2A), 😭 at the end. Short: "<CREATOR> <did X> AND <bad result>". No white box.
4. **Captions:** ONE small lowercase word at a time (Montserrat 800, yellow, every 3rd green, black stroke) right under the title. No TEXTPRO, no typed *action* lines in this style.
5. **A sound on EVERY cut + a white flash on every cut** (ref: jorho-flash / camera-flash on cuts at 2.0, 8.0, 15.8).
6. **A sound on every funny line — USER FILES + kit only (user 12-28: "no pop, no bell, don't make your own"):**
   - every cut: g-camera-flash-sfx + white flash (nothing else on cuts)
   - open: g-akward-sfx + white flash
   - deadpan / self-own lines: user-vine-boom + red flash
   - big fail ("until I died"): user-gunshot + red flash
   - most confused line: g-fahhh-sfx + red tint
   - last line: user-tuco-get-out + red flash (extend the last seg so it plays in full)
   - BANNED here: jv2-pop-button, taco-bell-bong, spongebob-boowomp, anime wow, any sound not from the user or the whop kit
7. **Colour tints** between cuts on reactions: red (#FF2A2A) and purple (#B44DFF), ~0.3 s. Never two tints back-to-back.
8. **Music:** ref bed is the stream's own audio (no kit track matched). User wants music → rat-dance-full.mp3 at 0.05 under everything.
9. Length 18–25 s, 6–8 cuts, ≥1 sound every ~2–3 s. Skip the ref's SpongeBob meme cutaway (creator must stay the focus).
Config template: `SYBUILD` in `src/campaigns/fn/fn.tsx` (option `uefn: {word: colour}` turns this style on).

## SFX LOUDNESS (measured from the ref, 12-28 — "copy the reference")
Ref SFX level vs her voice (speech RMS): cut flash −3…−5 dB (LOUD) · awkward open −10 dB · deadpan hit −7 dB · ending sound −8.5 dB · fahhh ≈ voice level.
Kit file levels: g-akward −31 dB · jorho-flash −21 · g-camera-flash −21 · user-vine-boom −8 (very hot) · user-gunshot −17 · g-fahhh −32 · user-tuco −17.
→ volumes for a −22 dB stream voice: akward 0.9 · jorho-flash 0.6 · camera-flash 0.5 · vine boom 0.15 · gunshot 0.33 · fahhh 1.0 · tuco 0.25. Re-measure if the creator's mic is louder/quieter.
Ref cut list (Sydeon build, src = sy_build.mp4): stairs line → everybody's building/never played/don't know how → don't want to build → how do you build → how do I get out of my building → shot my own building/no problem → storm lines → wait this is fun. ~21 s. Cut flashes on 2.0/8.0/15.8 s + every other cut.

## FIXES 12-28 (user: "you cut her off", "flashes not in the same second", fahhh/awkward/get out/gunshot placement)
- Cut ends: check the word list AND the audio energy (20 ms windows) — end each seg inside a real dip after the last word; if the next word starts with no gap, end in the deepest dip before it. Whisper word ends are often 0.1 s early.
- Never start a seg on filler ("um").
- Flashes ≥ 1 s apart in OUTPUT time: if two cuts are < 1 s apart, flash only the first (the 2nd cut keeps its sound).
- Placement = TIM RECIPE (user 12-28 final): awkward + white on the open · awkward + RED on the clueless line ("I don't know how to build") · tuco + red in the silence after "how do I get out of my building" · gunshot (no flash) on "I shot my own building" · fahhh + red on the most confused line ("in the… what?") · quiet vine boom after the last line.
- ONE flash per sound hit; white flashes on cuts only where no other flash is within ~1.5–2 s (user: "double flash"). Output flash times for SYBUILD: 0 · 2.0 · 6.15 · 7.9 · 11.7 · 15.7 · 20.4.
- 12-28 v-final rules (user "double flash still there", "you got rid of SFX", "SFX/VFX everywhere, high dopamine"):
  - The engine auto-adds a red flash for awkward/fahhh sounds on jx/ clips — put the manual flash on the SAME time as those sounds, never next to them.
  - Don't flash on a moment where the game already turns red/pink (Fortnite edit walls) — it reads as a 2nd flash. Check a 20 fps strip after render.
  - Sounds never get removed to fix flashes: EVERY cut keeps a cut sound, every funny line keeps a hit (vine boom 0.12–0.15 on small lines), punch shake on every hit, emoji pop (😭 💀 🤣, 0.8–0.9 s) on 4 lines.
  - SYBUILD final: 14 sounds, 10 punches, 4 emoji pops, 7 flashes (0 · 2.0 · 5.6 · 7.9 · 11.7 · 15.7 · 20.4).
- 12-28 "flashes too close in that one part": game colour bursts (pink edit walls, purple close-ups of the skin) COUNT as flashes to the viewer. Line flashes up with them (red ran over the pink walls into the cut), start the next seg after the purple shot, and leave no white cut flash within ~4 s. Final SYBUILD flashes: 0 · 2.0 · 5.9 · 11.0 · 15.0 · 19.7 (22.5 s).
- 12-28 "three flash sounds in a row": cut sounds (jorho-flash / camera-flash) never closer than ~3 s; when cuts bunch up, only ONE of them gets the flash sound, the others stay silent (or get the line hit instead).
- 12-28: tuco "get out" goes ON HER DEATH (storm death card, src 92.25) + red flash; the cut after "get out of my building" gets a flash sound instead. UEFN clips (`uefn` set) no longer auto-flash on awkward/fahhh — only listed flashes show.
- 12-28 user: UEFN captions sit in the MIDDLE of the bottom (gameplay) half (top 1270), one word at a time, rotating yellow / cyan / white.
- 12-28 SPEAKER-CAM layout (user: "whoever is talking is whose facecam should be on screen", ref Delivery-Fee.mp4) = src/campaigns/shared/StackClip.tsx (QJ_POTATO).
  - Download the same window from each streamer's VOD (QJ 2965352724, SY 2965361933, Masayoshi 2965367354), sync by audio xcorr + check the game event timers match.
  - Who talks: compare each word's loudness across streams (own mic = ~+10 dB louder in own stream).
  - ffmpeg pre-stacks top 1080x700 speaker cam (Masa crop 405x263@0,6; QJ crop 418x271@0,480) + bottom 1080x1220 QJ gameplay (crop 956x1080@540,0).
  - Captions = PhraseCaps at top 1330; typed *action* at 1150; Anton seam title, no emoji.
