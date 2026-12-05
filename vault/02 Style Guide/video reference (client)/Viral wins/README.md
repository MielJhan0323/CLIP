# Viral wins (our own edits that went viral)
One note per video the user sends: file/link, views if given, batch + clip name, what made it work (hook, reveal timing, text,
diagram, SFX), and the user's comments verbatim. New batches copy these patterns first. (Started 2026-12-04.)


## b34 GOAT — "Trevor's NBA GOAT will shock you" (user 2026-12-04: above-average, 2K+ views; one of these two hit 3K)
Files: `b34_goat_viral.mp4` (18.4 s), `b34_goat_sheet.jpg`, `b34_goat_phone.jpg` (user's screenshot). Config: `src/jorho/batch34.tsx` GOAT.
- Top line hides the answer and promises a shock: "Trevor's NBA GOAT will **shock** you 💀".
- Hook typed over Trevor's smirk at frame 0: "HIS NBA **GOAT** IS… 💀" (an unfinished sentence = curiosity).
- "Guess his answer… 💀" open loop while the question is asked.
- Jorho v2 GOAT list board with real player photos: Jordan → LeBron → Kobe → "??? (TREVOR'S PICK)" (builds the obvious answers, then a blank).
- Long thinking pause kept (Trevor smiling, silent) under "WAIT FOR IT… 💀" + push-in → yellow flash → Dellavedova cut-out.
- Big reaction (the guys in wigs grabbing their heads, "No! No!"), end on Trevor: "I can feel the tension 😬".
- End: "Who's YOUR NBA GOAT? 💀" (a question everyone has an answer to) + LIKE + SUBSCRIBE.

## b35 Jesus — "Trevor drafted his dream golf group like it's 2K" (user 2026-12-04: above-average, 2K+ views)
Files: `b35_jesus_viral.mp4` (16.6 s), `b35_jesus_sheet.jpg`, `b35_jesus_phone.jpg`. Config: `src/jorho/batch35.tsx` JESUS.
- Question hook (no answer): "HIS DREAM **FOURSOME**? 💀" over Grant asking; gaming top line ("like it's 2K").
- "Guess who he picks first… 💀"; "All-time humans. Could be anybody." widens the guess space.
- Empty foursome board (TREVOR + 3 "?" slots) during "I need like a week to think" = visible blank to fill.
- WAIT FOR IT + Trevor label → reveal stamp **JESUS** 🙏 at ~74 %, Grant's "unbelievable" reaction as the ending.
- End question everyone can answer: "Who's in YOUR dream foursome? 💀".

### Pattern shared by both winners (use first in new batches)
1. A **universal question** viewers have their own answer to (NBA GOAT, dream foursome).
2. Hook = the question / an unfinished sentence; top line promises a surprise without saying it.
3. A board that lists the obvious options or shows blank slots, so the viewer guesses.
4. A real thinking pause before the answer (kept, with WAIT FOR IT), then a surprising, funny answer.
5. The table's big reaction, end on the comment question "Who's YOUR …?".

## 2026-12-04 — user's posted BYB clips (screenshot `2026-12-04_posted_titles_screenshot.webp`), "use these as reference"
| Posted title (top line) | Cover / first frame | Views (same day) |
|---|---|---|
| **He Took Forever To Answer. It Was Worth It 💀** (NBA GOAT) | one big full-frame photo of the answer (Dellavedova in Cavs jersey) + green word "Dellavedova" | **2,076** |
| Nobody Had THIS Name On Their NBA GOAT List 😳 (NBA GOAT) | collage of Jordan / LeBron / Kobe over the table, green "goat?" | 7 |
| His Most Expensive Card Ever Had One Big Problem 💀 (redemption) | table shot, green "redeem" | 3 |
| True Gold RPA. Worth Almost Nothing Now 😳 (Fields RPA) | table shot | – |
What to copy: **Title Case curiosity line in the black top band, ending in one emoji** ("He Took Forever To Answer. It Was Worth It 💀"):
a situation + a promise that the payoff is worth waiting for, no answer given. **One big, clear face/photo** (the answer person, full
frame) as the cover moment beats a busy collage. Single green word captions mid-frame. Same GOAT footage got 2,076 vs 7 → the
title + cover moment decide it.

## 2026-12-04 — effects reference (user: "i want effects like this")
File: `2026-12-04_effects_reference.mp4` (GOAT question re-cut, 16 s). What it does:
- Full-screen footage, no title band; saturated/contrasty grade, soft vignette, dark fade-out at the end
- Captions: 1–3 word phrases building word by word, big centred caps on the shirt, key words green/cyan
- *TREVOR LAWRENCE* yellow italic name tag with a red ▼ over his head on his first shot
- Blur/glow frame on every cut
- Topic image over the head (NBA legends collage on "greatest of all time"); player cut-out with his name in green
- Spotlight + red arrow; emoji + red *THINKING* over the head; red ring on the face + ??? 😳 while he thinks
- Reaction tag after the answer (💀 OH NO, 😂, *HIS NBA GOAT* 😭)
Applied as the `edit: true` look in make() (batch17) — b37 clips 4–20 re-made with it.

## 2026-12-05 — user-confirmed winners (screens saved here)
| Clip | Top line (on video) | YT title | Length | Views | Avg % viewed |
|---|---|---|---|---|---|
| Peyton signature | "Peyton Manning gave Trevor this **signature** advice 💀" | Peyton Manning gave him this signature advice 🖊️ | 0:18 | **6.1K** (#1 of 10, 5 d) | 108.8 % |
| Dream golf foursome | "Trevor drafted his dream golf group like it's **2K** 💀" | Who would YOU put in your foursome? ⛳ | 0:17 | 3.4K (2.5 d) | 98.8 % |
| 26 PS5 Pros | "This card went from **26 PS5 Pros** to this 💀" | It went from 26 PS5 Pros to this 💀 | 0:17 | 2.0K | 100.4 % |
| Ant autograph | "Bro's autograph has lower resolution than a **PS1 game** 💀" | His autograph looks like an ant 🐜 | 0:16 | 1.9K | 86.6 % |
Lessons:
- All four are the boxed look (black bands, sentence-case top line, one yellow key word, 💀), one-word captions, WAIT FOR IT…, 16–18 s.
- Funniest top lines use a **gaming / pop-culture comparison** (PS1 game, 26 PS5 Pros, like it's 2K) — use one on most clips.
- A big famous-face cut-out next to Trevor (Peyton) = the cover frame of the #1 clip.
- Replays push avg % viewed ≥ 100 %: keep clips ~16–18 s with a loop-friendly ending.

## 2026-12-05 — NEW #1: Redemption value crash (24.3K views, $45.27) — screen: `2026-12-05_redemption_value_24.3k.png`
Source: `src/jorho/batch8.tsx` → `REDEEM_V2` (B8RedeemV2), footage `pod2/u3_redemptions.mp4`, 0:17.
Top line: "Watch a $20,000 card lose 97% of its value 💀". **4× the old #1 (Peyton 6.1K).**
What it does:
- Frame 0 = the man holding the card saying "this card, I promise you, $20,000" — the stake is spoken in the first second.
- **Value line graph drawn straight over the dimmed footage**: green $20,000 flat line → red line crashes → red $500, small "-98% VALUE" label.
  Full width, thin lines, clean labels, no board/box. The graph IS the hook.
- Top line = "Watch a [exact $] [thing] [do something extreme / exact %]" — a number promise, plain words, no gaming comparison needed.
- Green/red tints on the numbers, strobe on the drop, then the explanation (why redemptions are hated) + typed action text.
Lessons:
- **Money numbers + a graph in the first 2 s beat everything else.** Lead with the number whenever the clip has one.
- "Watch a $X …" top lines work: the viewer stays to see the number move.
- Keep it ~17 s.
