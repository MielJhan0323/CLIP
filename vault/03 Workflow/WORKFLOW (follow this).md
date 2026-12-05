---
tags: [workflow, index]
updated: 2026-12-05
---
# WORKFLOW — follow this, step by step

One page. Everything we learned, in the order you do it. Read this instead of the long notes.
Talk short (caveman mode ON). Don't re-read big files you don't need.

---

## STEP 0 · Setup (fresh container only)
```bash
cd /home/user/clip && npm i
pip install "opencv-python-headless<5" mediapipe        # face tracking + person cut-outs
apt-get install -y libegl1 libgles2                      # mediapipe needs these
curl -so ~/selfie.tflite https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_multiclass_256x256/float32/latest/selfie_multiclass_256x256.tflite
```
Footage lives in gitignored folders (`public/pod*`, `public/b3`, `public/aspire/`). Re-download only if missing.
**Never** bypass YouTube's bot check — ask the user to upload the file instead.

---

## STEP 1 · Pick the moment
1. Search the transcript (`src/plans/data/<src>.words.json`) for: **money numbers**, a question + surprising answer, a famous name, a funny line.
2. **Money number = best.** Our #1 ever (24.3K views) = "Watch a $20,000 card lose 97% of its value" — graph in the first second.
3. Frame 0 = the person **asking the question** (or saying the stake). Never open on laughing/reaction.
4. Length **15–25 s** (sweet spot 16–18 s). Never under 15. End on a finished sentence.
5. Don't reuse a moment already sent (check the titles log).

## STEP 2 · Cut it
- Segments `segs: [[fromMs, toMs], …]` — cut dead air, keep the thinking pause before the answer.
- Move the most interesting part + the diagram **near the start**.
- Face crop: `python3 scripts/face_track.py <video> <from_s> <to_s>` → paste result into `shots`. No-face (b-roll) shots → centre crop.

## STEP 3 · Build the edit (only elements with a job)
| Element | Job | Rule |
|---|---|---|
| Intro | stop the scroll | frame 0 sharp, bars slide in 0.5 s, slow push-in |
| Top title | context | sentence case, 1 yellow word, 💀; number or gaming comparison |
| Hook text | the stake | question, never the answer |
| **One diagram, early** | show the stake | money → graph (green before / red after); claim → newspaper; blank → empty slots. **Never the numbered-people rows** |
| Captions | speech | speed-edit pack captions (`speed: true`), exact values, never re-tune |
| Name tag (once) | who | first shot only |
| WAIT FOR IT + spotlight | tension | right before the answer |
| 1 flash + reveal stamp | payoff | at 70–85 % |
| Echo (optional) | a repeated line | punch-in + big yellow text + 2 ghost copies + 2 quieter audio copies |
| End question + LIKE/SUB | comments | typed |
| Music | mood | ~14 dB under the voice (Aspire: louder, ×1.5, still under voice) |

**Cut:** open-loop line, ???/reaction face tags, beat pops, record scratch, point rings, darkening vignette, snow dots.

## STEP 4 · Campaign specifics
**BYB (Backyard Breaks / Trevor):** `make({...cfg, edit: true, speed: true, clean: true, boards: []})` — see `src/jorho/batch40.tsx` as the template.
**Aspire × IShowSpeed:** `makeAsp({...})` in `src/campaigns/aspire/clips.tsx` (template: `ASP_TOUR`).
- ONLY episode footage (`public/aspire/speed_ep.mp4`) — past-Speed pictures come from the episode's own b-roll (396–404 s early streams, 228–234 s, 650–667 s Africa, 676–680 s pyramids, 681–683 s Indonesia, 1852–1869 s gaming/crowds).
- Aspire logo always on. Black top/bottom bars. Face centred. No snow, no vignette.
- **Outline intro:** `python3 scripts/person_cutout.py public/aspire/speed_ep.mp4 <seg0_start> 2.2 public/aspire/fx/<name> ~/selfie.tflite 7` → `outline: {dir, n: 66, until: 1900, behind: 'WORD', color}` (until < first shot change).
- `cards: [[atMs, durMs, brollSrcSec, label?]]` b-roll photo cards on what he's talking about; `money: [atMs, durMs, big, label, footer]` stat card.
- Text must be true. No explicit content. No AI voice.

## STEP 5 · Render + check
```bash
scripts/render_set.sh B40 b40 Patch Peyton Colts     # BYB → out/b40_patch_4k.mp4 …
scripts/render_set.sh Asp aspire Mom Tour            # Aspire
```
- Check duration ≥ 15 s (printed). If short → extend segs, re-render.
- Look at the contact sheet (`out/<name>_sheet.jpg`): captions not overlapping, crop on the face, diagram early.
- Spot-check frame 0 with `npx remotion still … --frame=0 --scale=0.4` before long renders.

## STEP 6 · Send (EVERY clip, singles too)
SendUserFile the `_4k.mp4` (BYB in sets of 3), then **for each clip, three separate code blocks:**
1. **Title** — never repeat (log it in `02 Style Guide/video reference (client)/BYB titles log.md`).
2. **Caption**
   - BYB: ~40-char open-loop hook (never the answer) + `@BackyardBreaks #backyardbreaks #whatnot #bbpulls #shorts`, **< 100 chars total**, no #TrevorLawrence.
   - Aspire: hook + `#ad @aspirewithemmagrede @emmagrede #aspirewithemmagrede` + topic tags.
3. **Description** — 3–5 sentences: line 1 = second hook, story without spoiling it, end with a comment question; 8–15 hashtags + plain keywords. Aspire: add `#ad @emmagrede #aspirewithemmagrede` and rotate the CTA (none / "Full episode on YouTube, Apple Podcasts, Spotify or wherever you listen." / "Watch the full conversation on YouTube.").

## STEP 7 · Log + save
- New winner from the user → `Viral wins/README.md` + one line in the BYB master playbook.
- New user rule → add it HERE (one line, right step).
- `git add -A && git commit && git push` (stop hook requires it). Ask before deleting old renders.
