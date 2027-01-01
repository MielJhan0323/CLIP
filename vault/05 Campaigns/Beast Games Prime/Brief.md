# Beast Games: World Champions (Prime Video, Clouted) — 12-19
- Full brief text: `Clouted brief (full text).txt`. Footage = approved Drive folder ONLY (Season 3 Ep 1–3, 44 short 1080p clips + 3 sample videos): https://drive.google.com/drive/folders/1tLQGOTolf2q0uiOKzaRWNfVipiEp5RXD
- Caption MUST: say what happens + "Beast Games: World Champions is on Prime Video." + end `#PrimePartner #BeastGames`.
- Rules: 9:16, high quality, well-lit, clear speech, clip's own audio (extra music TBD → none for now), English, on-screen text matching the angle, no AI voice, no explicit/NSFW/violent/political, NEVER use a player's country/nationality as the angle, likes visible, no reel covers, no age restriction, 40%+ US/UK/CA/AU, no paid promo, no handles with another streamer platform's name.
- Angles: close call · big reaction · big stakes · funny · last one standing.
- Look = Sample 2: full-screen vertical, plain white hook line at top (1 yellow phrase), word-by-word captions with yellow key word, quick face cuts.
- Engine: `src/campaigns/modo/modo.tsx` (`mk` with src/words/capCol/plainTitle). Transcripts of all 44 clips: scratchpad beast/tx.json (regenerate with base.en).
- Demo BeastButton: Ep2 clip 8 (half-million button).
- 12-19 user: SFX must never sit on speech — place after the last word of a line; music under voice.
- 12-19 user: title = full WHITE BLOCK at top (whiteTop 380, black Montserrat 800, yellow key phrase), footage moved down under it. NEVER cut reactions (keep screams/faces between lines).
- 12-19 user: subtitle lines ≤ 3 words (modo engine), title highlight RED #e5161d on white block, subtitle accent GREEN. Queen clip re-hooked on Magnus Carlsen.
- 12-19 user CapCut sub ref: `capWord` = ONE lowercase word at a time, Montserrat 800 92px, yellow/cyan/white rotation, 3px black outline + soft shadow, blur-in. Batch 3: rock-paper-scissors boulder, heart smash, gladiator. Imposter Syndrome bg (user file) optional, 0.05.
- 12-19 user: framing must sit on the speaker or the topic object (checked per 0.5 s with crop-box sheets: scratchpad crop_sheet.py). More generic hits w/ flash: akward / vine boom (bass-boosted-vine-boom) / fahhh / ding, all in speech gaps. Prioritize moments where something interesting, someone cool or new is coming.
- 12-19 user: vine boom = user file public/sfx/user-vine-boom.mp3 (bass-boosted one is wrong). Titles SHORT (≤ ~8 words) with MULTIPLE highlight colours via `tparts` (red/blue/green/orange/purple). No bg music for now.
- 12-19 user: NO punch-in pulses on Beast clips (looked like jumping/pulsating) → punch: [] everywhere; keep only the opening zoom-out.
- 12-19 user: NEVER frame a wall/gap while someone talks. Check every shot with YuNet face detector (scratchpad reframe.py, /tmp/yunet.onnx) + old/new box sheet; object/view shots (boulder, heart smash, wheel, operation board) stay on the object.
- 2027-01-01: Drive folder downloads again (gdown --folder, all 47 files). Transcripts: scratchpad bg/tx.json (base.en, word times). OpenCV 5 breaks face_track.py → `pip install "opencv-python-headless<5"`.
- 2027-01-01 user: "new unique hype vids, add your own kick" → BEAST_BITE (e1_8: money hook "every bite = $8,000 for charity" first, then the infinite Starbucks hype; kick = green flash + typed *$8,000 PER BITE* + money sfx; whisper brand words fixed: Jack Link's / Feastables / Beast City)
  + BEAST_ARROW (e1_6: blindfolded puzzle while rivals shoot arrows; riser → hit at 19.25 s = red flash + B&W + red ring on the puzzle + vine boom). Crop cx must stay 303–1617 at k 1.78 (else black strip at the edge).
- Used clips so far: e1_5 e1_6 e1_8 e1_9 e2_1 e2_4 e2_5 e2_8 e2_10 e2_12 e2_13 e3_1 e3_3 e3_5 e3_12 + bg_*. Still free: e1_2 (slapbox, 13 s), e1_4, e1_12, e2_14, e3_2, e3_4 (trust no one), e3_10.
