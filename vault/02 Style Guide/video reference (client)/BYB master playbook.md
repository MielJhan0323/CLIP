# BYB master playbook (everything learned, kept up to date)

Started 2026-12-03 (user: "add everything we have learned and will learn to references folder"). **Every new rule or lesson
from feedback goes here too**, with the date. Details live in `Virality Formula.md`, `Jorho v2 style.md`, `START HERE.md`.

## 1. Structure of every BYB Short (HOOK → STAY → ENGAGE), 15–25 s
1. **Hook (0–3 s): the QUESTION or setup, never the answer.** Typed hook text at the top of the video box (+ typing sound).
   The top line (black band) is a provocative claim/question that does NOT spoil the payoff (2026-12-02: "they lack a hook
   and reveal too early").
2. **Build:** context → guesses → a **??? board** (Jorho v2 diagram that poses the question, never shows the answer),
   something new every ~1.5–2.5 s: bigger one-word captions (76 px) with iOS emoji pops, a labelled ring on whoever matters,
   cut-outs of people named, SFX. Not over-stimulating — one new thing at a time.
3. **Tension:** typed "WAIT FOR IT… 💀" in the bottom band, 2.6 s push-in + dark heartbeat vignette, music drop,
   heartbeat + riser.
4. **Reveal at ~70–85 % of the clip, at peak tension**, before interest drops: one colour flash (green/yellow/red),
   boom, meme SFX (wow / fahhh / awkward / vine boom), ~~big yellow REVEAL STAMP~~ — BANNED 12-08 (AI tell).
5. **Short reaction / punchline**, then the typed end prompt: the clip's own comment question + "LIKE + SUBSCRIBE FOR MORE"
   (never typed before the reveal). Thin yellow progress bar the whole clip. End on a face, not a board; end on a finished
   sentence (hold the last frame if needed).

## 2. On-screen text
- Typed, never pop-up bubbles or pills (2026-11-29). Open loop line after the hook ("Guess what it's worth now…").
- ~70 % of clips carry a gaming line in the top caption (PS4/PS5/GTA 6/Madden/2K) where it fits; ~30 % plain.
  Examples: "Bro could've bought 20 PS5 Pros with this card 💀", "Bro's card value got robbed like GTA 6 💀".
  Numbers must be true (PS5 Pro US $749.99).
- Typed lines end with 💀 (not the LIKE + SUBSCRIBE line). Only one bottom line at a time (end > wait > open loop).

## 3. Diagrams & graphs
- **Jorho v2 diagrams** (boards with rows, X-Y neck graph with heads, foursome slots, top-10 list, PSA slab…), ≤ 3.5 s, in the
  build, with ??? until the reveal. Boards start exactly on a camera cut (no 1-frame flashes).
- **Opening graph** on ~3 of 10 clips when a number leads: formal overlay over the dimmed video (thin lines, green → red drop,
  plain white labels, answer as ???), not a goofy board (2026-11-30, ref: viral "$20,000 card lose 97%").
- **Newspaper word-lock** (`ArticleHighlight`): ALWAYS on NBA GOAT ("NBA GOAT?"), otherwise ~20 % of clips when the
  dialogue has one punchy keyword/question. Never two per clip.

## 4. Camera (golden rule)
- The camera follows **whoever has the mic / whoever the scene concerns** (2026-11-30). Never hold a bystander while Grant
  talks. Seats differ per source — check them (t1: Grant L, Trevor M; v_nt_rip: M is NOT Trevor → use wide). When unsure, wide.
- Fast pacing: zoom punch every ~1.4 s inside long shots; tighter dead-air cuts; every angle ≥ 1.3 s.

## 5. Sound
- Music sits ~14 dB under the voice; every song must be in the loudness table (`MUSIC_LUFS` in src/jorho/clips.tsx) — songs
  missing there played 13 dB too loud (2026-11-25). Different song per clip.
- Meme SFX audible (wow, awkward, fahhh, vine boom, ding, cha-ching); tension bed (heartbeat/riser/boom) quieter under them.
- Keyboard typing sound under every typed line.

## 6. Captions / descriptions (posting)
- Caption < 100 characters incl. spaces and tags. Always **#backyardbreaks #whatnot #bbpulls** (+ #shorts). **No #TrevorLawrence**.
- Description: 3–5 sentence story + 8–15 hashtags (with #backyardbreaks #whatnot #bbpulls) + plain keyword tags.
- Title: hook line + emoji; optionally "@BackyardBreaks".
- Channel links (Backyard Break Grounds): Whatnot `whatnot.com/user/backyardbreaks` first, then YouTube @BackyardBreaks,
  TikTok/Instagram/Twitch `backyardbreaks` (from the official channel's About page, 2026-12-03).

## 7. QC
- After rendering, the `shorts-reviewer` agent checks hook, reveal timing, dead stretches, glitches, focus — **max 2 rounds**,
  the 2nd only if the 1st finds real problems; anything left after that I verify myself with stills.
- Known traps fixed in the builder: pieces capped at the source's real length (black tails), boards start frame-exact on the
  earliest nearby cut, intro graph covers the whole cold open, Trevor label only on Trevor/wide shots.

## 8. Log of lessons (append here)
- 2026-11-29 tension + open loop; typed text not pop-ups; typing sound + 💀; colour flash must not be covered by a white flash.
- 2026-11-30 formal overlay graphs; golden rule camera; reviewer sub-agent.
- 2026-12-02 question hook + late reveal at peak tension; reveal stamp; more stimulation without over-stim; newspaper ~20 %.
- 2026-12-03 channel links; this playbook.
- 2026-12-03 (b36 QC): spoilers come from MANY places — top line, open loop, highlighted captions of guesses ("With Fields?"),
  cut-outs shown early (Peyton), riddle lines ("gifting you with you"). Check all of them. Boards ≤ ~3.6 s. The Trevor label never
  within 1.5 s of the reveal. Freeze-frame holds take a frame ≥ 0.5 s before the source end (else black). Hooks > ~2.5 s are split
  so captions start early. Never name an unclear person/brand in the top line (e.g. "Rogers Realm" spelling unknown).
- 2026-12-04 (user): **every caption includes @BackyardBreaks** (still < 100 chars with #backyardbreaks #whatnot #bbpulls #shorts);
  the user adds it to descriptions himself. **Video titles must never repeat** — check `BYB titles log.md` before writing a title
  and add every new one there. **Every viral video the user sends (edits of ours that went viral) and every suggestion he makes
  goes into this references folder** (`Viral wins/` + this log), so each new batch is built from what actually performed.
- 2026-12-04: b33 Packs ("Ripping packs like it's GTA 6 release day", cold-open payoff + early board) did NOT go viral — user had
  it removed from the references. Only log videos the user confirms went viral in `Viral wins/`.
- 2026-12-04: **winners = b34 GOAT and b35 Jesus (2K+ views, one 3K)** — both are universal-question clips ("who's your…?") with a
  question hook, a guess board, a kept thinking pause and a surprising answer + table reaction. See `Viral wins/README.md`; build
  new batches around this pattern first.
- 2026-12-04 (user screenshot of posted clips, see `Viral wins/README.md`): top line in **Title Case, curiosity + payoff promise,
  one emoji at the end** ("He Took Forever To Answer. It Was Worth It 💀" = 2,076 views; same GOAT footage with a collage cover = 7).
  Reveal moment = **one big full-frame photo of the answer** (good cover frame). Keep word captions single + green-highlighted.

## Edit look (2026-12-04, from the user's effects reference)
Default for new BYB edits: `edit: true` → full-screen, phrase captions, name tag, blur cuts, spotlight + ??? ring on the build, reaction tag over the head after the reveal (`react: {label, emoji}`), dark fade-out. Typed bottom lines, reveal stamp, boards and newspaper rules still apply.

## 2026-12-04 user feedback
- "Weird box in the center, get rid of that" → edit look has NO board cards, newspaper or graph intros (make() strips them when `edit: true`). Info goes in captions, face tags and the reveal stamp instead.
- "Someone said the caption hook is better than the video hook — put effort into the caption and description too." Rules:
  - Caption = its own hook, written fresh (not the on-screen hook copied): an open loop / curiosity gap that names a stake (a number, a famous name, a "you won't believe") but NEVER gives the answer.
  - ≤ 100 chars total incl. "@BackyardBreaks #backyardbreaks #whatnot #bbpulls #shorts" (56) → ~40 chars of hook. Front-load the strongest 3–4 words.
  - Description: first sentence is a second hook (feed shows ~1 line), then the story without the punchline spelled out in line 1, end with a comment question. 8–15 hashtags + plain keywords.
- 2026-12-04 user: player photos / icons go **bottom-centre of the video, behind the text, a bit bigger** (660 px wide) — never small in a corner. Rest of the edit look approved ("everything is good").
- 2026-12-05 winners (Viral wins/README): sentence-case top line with a gaming/pop-culture comparison (PS1 game, 26 PS5 Pros, like it's 2K) + one yellow word + 💀; famous-face cut-out on the cover; 16–18 s.
- 2026-12-05 (user: "use the colored captions like this, also add the animation" + `TEXT_STYLE_GUIDE (speed edit).md`): BYB captions now use the
  speed-edit pack text (`speed: true` → `src/speedtext/`): exact preset values copied from the guide, a different preset per caption (a7 order),
  per-word fade-in on the spoken frame, Montserrat ExtraBold base with every 4th line in Lemon Milk. Don't re-tune the numbers.
- 2026-12-05 user: "very messy… things just thrown together. Every element needs a purpose." → `clean: true`:
  keep only elements with a job — title (context), captions (speech), hook (stake), name tag once (who), WAIT FOR IT + spotlight
  (tension), one flash + reveal stamp (payoff), end question (comments). Cut: open-loop line, ???/reaction face tags, beat pops,
  record scratch, point rings. **Intro** ("key frames for the margin / zoom in at the beginning"): frame 0 = sharp full-screen
  footage, black bars slide in over 0.5 s (ease-out) with the title, slow 1.5 s push-in. Hook text stays unscaled (screen space).
- 2026-12-05 user: "still add the Jorho v2 diagrams — graphs, webcams, newspaper — not the numbered people list" → `clean` keeps
  boards/paper/intro graphs (corner webcam during boards). **Never the numbered rows board (`Rw` 1-2-3-4 lists).** One diagram per clip,
  placed where it does a job (newspaper = lock the question/claim; empty slots = the blank to fill; graph = when a number leads).
- 2026-12-05 user: "diagrams and the interesting part near the start + the echo thing from the NBA GOAT ref" → GOAT re-edit (b38):
  cold open on the table's reaction ("No! I can feel the tension") with the question typed over it, newspaper by ~1.5 s, the
  repeated line as an ECHO (punch-in, big yellow text with 2 expanding ghost copies, audio echo = 2 delayed quieter copies),
  topic cut-outs of the obvious answers, short pause, reveal. Front-load diagrams; don't save them for the middle.
- 2026-12-05 user: "don't put the laughing part first, people might scroll — just the regular clip asking first" → NO reaction cold
  opens. Frame 0 = the person asking the question (hook typed over it). Diagrams go right after, e.g. on the thinking pause (~5 s).
- 2026-12-05 **NEW #1 = the redemption value-crash clip (24.3K views, 4× anything else)** — see `Viral wins/README.md`. Rule from now:
  any clip with a money number opens on it: graph drawn over the dimmed footage in the first 2 s (OverlayDrop / OverlayBars /
  ValueGraph), green = before, red = after, and a top line like "Watch a $20,000 card lose 97% of its value 💀" (exact $ + extreme result).

- 2026-12-05 user: **ALWAYS give the caption + description with EVERY edit sent** (batches and single clips, every campaign), each in its own copyable code block, right with the files.
- 2026-12-05 user ref `Viral wins/2026-12-05_ref_speedup_pitch.mp4` ("speed up and pitch up… byb future edits like this"): every BYB clip is sped up + pitched up ×1.2 (`SPEED=1.2 scripts/render_set.sh …`), cuts planned at 20–26 s speech so it ends ≥16 s. Ref also: two-colour top title ("True RPA To 500$? That's Tuff 💀"), small single-word captions, NFL game-footage cutaway of the player named.
- 2026-12-07 user: "byb should go back to non sped up" → NO SPEED / pitch from now on (overrides the 12-05 speed-up rule above). All clips ≥ 15 s. Keep the early diagrams.
- 2026-12-07 user viral refs (refs/viral/*.mp4): our 3 winners all had a diagram that SHOWS the spoken stake in 0–4 s (value graph, checklist, video card → stat board) + a new layer every ~2 s. b41–b44 sp() cleared boards → stop doing that; keep boards (not Rw rows). See [[Viral formula - 3 BYB winners (2026-12-07)]].

- 2026-12-08: competitor-viral recipe (19 refs) → arrowStart + green open, short 💀 title, 1 flash, cutout/money, debate-question end, 15–19 s. See "Viral formula - competitor shorts (2026-12-08)".

- **BANNED (user 12-08, AI tell): pop-up reveal stamp / big yellow payoff text (e.g. "THE SEAM", "JESUS"). Never set `revealText`. Reveal = colour flash + SFX + caption only. "WAIT FOR IT" only as typed text top/bottom.**
- 2026-12-08: NEW FORMAT "Guess Doc" (src/byb/guessdoc.tsx) — user: BYB feed saturated with same meme edits. Guess game (freeze before the answer, A/B/C + 3·2·1 + Jeopardy think) + storytime narration (on-screen text; ElevenLabs out of credits / 2nd acct blocked) + documentary look (letterboxed graded frame, grain, timecode, serif header question, film subtitles, name card). No meme SFX, no reveal stamp. Freeze must land right before the answer word; end question replaces options.
- 2026-12-17 (b49): BYB now follows the GOLDEN RULE (open on the first sentence, no cold-open rewind, title = that sentence + curiosity tail) and uses TEXTPRO captions (`textpro: true` in make → deagzzz colour chunks). Opener = lime flash + ding/awkward.
- 2026-12-17 user on b49: 'caps off center, over-stim, text hooks need to be good' → TEXTPRO wrapper = block + textAlign center (no flex); BYB SFX = opener + reveal + 1 tail hit only, music gain 1.5; titles = 2 lines max, punchy, matching the first sentence + curiosity tail.
- **12-18 user: option-list cards over the cam feel AI** → use a lottery reel instead: player heads (`public/img/heads`) flick in the bottom black band, slow down, land on the reveal (pop per flick, ding on land). Never cover the face. Code: `Reel` in `src/jorho/batch49.tsx`.
- **12-18 user ref (deagzzz Speed race clip): captions must look CapCut-edited, not AI** → TEXTPRO `lite`: colour fill + thin dark outline + drop shadow + soft glow only (no bevel/turbulence), full phrases ≤ 6 words on 1–2 lines, each word pops in exactly when spoken, colour rotates per phrase.
