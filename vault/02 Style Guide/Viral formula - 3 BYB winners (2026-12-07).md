---
tags: [rules, style, viral, byb]
updated: 2026-12-07
source: user 12-07 — refs/viral/v1_20k.mp4 ("Watch a $20,000 card lose 97% of its value"), v2_peyton_sig.mp4 ("Peyton Manning gave Trevor this signature advice"), v3_lebron.mp4 ("Trevor's NBA GOAT is better than LeBron?")
---
# Why these 3 went viral → do this on EVERY BYB clip

User: "the graph pulls people in on what the video is about… pairing visual interest with what is said (a card having 20k in value) makes people stay… you can't find a single time the video gets boring, something is always happening, never dead in one spot."

## 1. 0–4 s: a DIAGRAM that explains the stake, synced to the words
- v1: green flash → "$20,000" value line drawn at 1.0 s; the line CRASHES red to "$500" exactly when he says "five hundred bucks" (4.5 s). The graph = the story in one picture.
- v2: "THE GOATED PEN 💀" + red arrow circling the signature (0–2 s) → "AUTOGRAPH CHECK" checklist card ticking ✓ items as he says them (4–6.5 s).
- v3: fake YouTube-video card "Who is Trevor Lawrence's NBA GOAT?" (0.5–2.5 s) → newspaper word-lock "NBA GOAT" (2.5–4 s).
- Rule: the opening visual must SHOW the number/claim being said (money → graph with the real number; quality claim → checklist; question → video card/newspaper). Never a decorative card.

## 2. Never dead: a new layer every 1.5–2.5 s for the WHOLE clip
- Shot change / speaker swap ~every 2–3 s (wide → Trevor → wig guy → wide).
- Word-by-word coloured captions always on (one word, colour rotates).
- Top title held all clip, 2 lines, 1 yellow word + 💀.
- Mid-clip layers: action caption "*the hobby hates redemptions*" (v1 10.5 s), "*thinking…*" + a carousel of guess faces cycling under him (v3 6.5–10 s), "Guess who told him… 💀" typed line (v2 2–4 s), "WAIT FOR IT… 💀" (v2 7–9 s).

## 3. Payoff = visual + audio hit on the exact word
- v2: Peyton cut-out pops beside Trevor on "Peyton" (9.5 s).
- v3: red full-frame flash + name "Dellavedova" on the reveal (10.5–11 s), then a STAT BOARD (Jordan/LeBron/Dellavedova — MVPs 5/4/0, rings 6/4/1, red box on the joke pick) to milk it (12–15 s).
- v1: the redemption fact + "most expensive sale ever" kicker at the end.

## 4. End
- Typed debate question ("Rate Trevor's signature 1 to 10 💀") + LIKE + SUBSCRIBE FOR MORE.

## FIX for our current recipe (b41–b44 lost this!)
- The `sp()` wrapper in batch41–44 sets `boards: []` → the clips kept only the newspaper and LOST the graph/checklist/stat boards that made these 3 go viral.
- From now on: keep the config's boards (graphs, checklists, stat boards, guess carousels, video cards) — only drop rows of PEOPLE images (`Rw` with `img`, the numbered-people list the user banned); text checklists like "AUTOGRAPH CHECK 1 ✓ 2 ✓" are fine (they were in winner v2). Diagram in 0–4 s tied to the spoken number/claim, plus 1 more board mid/late. Newspaper is a filler, not the main diagram.
