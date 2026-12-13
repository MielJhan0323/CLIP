# Jynxzi Fortnite (Reach, $1/1K, MVR 10K, max $500/video)
- Footage ONLY: Jynxzi Fortnite stream Dec 11 — twitch.tv/videos/2955962691, 02:42:00–04:50:00 (VOD s 9720–17400). Local audio: public/jx/jx_audio.mp4 (t=0 → VOD 9720), transcript public/jx/jx.tsv.
- MAIN FOCUS must be Jynxzi + Post Malone skins ("POSTY 88" cowboy) OR new Battle Royale First Person mode. Funny / rage / reactions OK; nothing negative on Jynxzi, Fortnite, Post Malone. No hate-farming/drama framing. NO LOGOS (crop out YouTube sub-counter top-left, Twitch overlays). Hook + whole clip = stream footage, no filler.
- Caption: #Fortnite #Jynxzi + #PostMalone (page requires #PostMalone & #Jynxzi). English text. No AI-generated content.
- Layout: FN template (src/campaigns/fn/fn.tsx), facecam bottom-left of 1920×1080 (x 0–560, y ~650–1080).
- Fetch: `yt-dlp -f 1080p60 --download-sections "*A-B"` works (m3u8 TS, not fMP4).
jx · Post Malone skin goes crazy (JxPosty, 12-13)
- v2 hype (user 12-13 "more interesting, music hype, our text system"): montagem-uranium 0.12, deagzzz captions, `acts` *action* callouts (money_lime/checking_orange) above seam, Jynxzi name arrow, more punches, hype endTag (`hype: true, z: 0.85` = no sepia, full-screen face + POSTY MODE ON 🔥). Clone this for every Jynxzi clip.
- **PRIORITY (user 12-13): hype & exciting clips first** — wins, clutch kills, screaming reactions, first-person mode plays; skin-showcase only as filler.
- jx set 2 (12-13, hype): JxClutch 'Final circle 1v4 in Posty' · JxJump 'This double jump is insane' · JxChest 'Fortnite added infinite chests'. Used: clutch VOD 11085–11156, jump 10820–10866, chest 11005–11036, posty 10005–10095.
- **User 12-13 (v3):** "more SFX + VFX", "add a line between facecam and gameplay", "more virality — remember all mds", "stop the AI indicators like the yellow text above, just do the text from the OhnePixel ref vid (gm3_thor_v4)".
  → user then re-sent the DEAGZZZ spec → Jynxzi captions = deagzzz (`txt` unset); NO `acts` callouts above the seam (= the 'AI indicator'). `txt: 'gm3'` option kept in fn.tsx if asked.
  → `seam` = 12 px white glow line. Cold open = the peak (scream / "oh my god"), then rewind (record-scratch). SSJ green aura + person cutout (`ssjCut.crop [0,600,560,480]`, scripts/person_cutout.py on the facecam crop) on the peak. Riser in the setup pause. Slow-mo 0.75× on the death (clutch). Red flash = fail, green = win (one per clip). Auto whoosh on every cut (jx/ src). Fail ending = sepia endTag (ref), hype endings = colour (`hype`).
- User 12-13: wants the TYPED explainer text (*FINDS A NEW CHEST*, *GETS ELIMINATED*…) — `acts` typed letter-by-letter (deagzzz checking_orange/cyan/lime/pink rotating, typing SFX) on his chest above the seam, 3–5 per clip narrating each beat.
- User 12-13: video title ON the seam (`titleSeam`: white LEMON MILK 46 px, black stroke, yellow key word + emoji, pop-in) → captions move to gameplay (SEAM+110), typed acts on his chest; whoosh with every typed line.
- User 12-13: music too loud → Jynxzi beds 0.05 (was 0.12). Seam title = white rounded box, black LEMON MILK 40 px, yellow-highlighted key word + emoji.
- User 12-13: CapCut look, less AI → `txt: 'capcut'` (plain Montserrat white/black stroke, yellow key word, plain typed acts, plain seam line). Jynxzi arrow removed. Typing SFX louder (0.65). Music bed 0.03 (still too loud at 0.05).
- User 12-13: **TEXTPRO** (deagzzz colour styles from ref pic + spec) is a CONSTANT — reverted capcut plain text. Keeps: no arrow, typing SFX 0.65, music 0.03, white-box seam title.
- User 12-13: whoosh/whack SFX sounded generated → use user's `whoosh-wind.mp3` (cut whooshes, every OTHER cut only = less overstim) + `crack-the-whip.mp3` (typed action lines, replaces fast-whoosh/smash hit).
- User 12-13: every flash = a sound (auto from sfx in jx clips): cha-ching → GREEN, ding/ting → WHITE (screen 0.45), awkward (boowomp/aww/crickets/bruh) → RED. 0.35 s each. SSJ aura 1 s, no scream (ssj-powerup dropped). Glow ref https://www.youtube.com/shorts/iGIEnPuIhvk blocked by bot check — need upload.
- User 12-13: NO whip spam (removed from typed lines). Awkward boowomp + red flash only sometimes (1 per clip). TEXTPRO: extra wide glow layer (2.2× radius) on all text.
- User 12-13: music still too loud → 0.018.
- User 12-13: hype music, NOT only Brazilian phonk (rotate eclipser / midnight-club / versatile / pixy-legacy etc.). YT ref audio DbknXY-Mp5Y blocked (403) — need upload. New clips: JxDad (founder kid), JxDarth (Vader joke), JxYt (full-time YouTuber).
- User 12-13 ref DbknXY-Mp5Y (thumbnail via i.ytimg): seam title = WIDE white rounded box (left/right 60), Montserrat 800 50 px black, sentence case, 2 lines, emoji at end, no highlight. Titles as a sentence ('this kid said his dad founded Fortnite 😭').
- BUG 12-13: cold-open seg must NOT contain endTag.from / camZoom src time — at() maps to FIRST occurrence → end screen fired at 2 s and held ('stuck zooming forever'). Subtitles lowered (SEAM+190). Seam title = native TikTok per-line white text bg (Montserrat 700 44, hugging words, no shadow). Punch-in every ~1.5 s for virality.
- User 12-13: NEVER cut mid-sentence — every seg ends after the last word's endMs + ~0.2 s (barely finish the sentence, no long delay). Check words.json per cut.
- GOLDEN RULE applied 12-13: no rewinds; open on first sentence; title = that sentence. Dad/Darth re-cut.
