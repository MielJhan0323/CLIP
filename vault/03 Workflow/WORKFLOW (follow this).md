---
tags: [workflow, index]
updated: 2026-12-05
---
# WORKFLOW — one straight path, no rechecking

Do the steps in order, once each. Don't go back. Don't re-read files, re-view renders or re-render to "check".
**Caveman mode ON at all times. Don't think too much — just run the steps.** (user 2026-12-05)
User directive 2026-12-05: retention map for step 3 = 0–3 s hook (stake/question, never laugh/filler) · 3–12 s build · 12–16 s thinking pause · 16–22 s payoff.
**Edit style: follow `02 Style Guide/CapCut directives (final).md` on every clip (human CapCut feel + constant stimulation; BYB b41 set 1 = reference).**
Pop Darts no AI tells (user 2026-12-06): no progress bar, no slanted/rotated pop-up text. Step 5 SFX: whoosh/pop on text + diagram entry, riser before reveal, impact on reveal. Step 8: when asked to resend, send in order (BYB batch first, then Speed).
2026-12-07 user: all videos ≥ 15 s; BYB back to normal speed (no SPEED); keep early diagrams in every clip.

1. **Setup** (new container only, run once):
   ```bash
   cd /home/user/clip && npm i && pip install "opencv-python-headless<5" mediapipe && apt-get install -y libegl1 libgles2
   curl -so ~/selfie.tflite https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_multiclass_256x256/float32/latest/selfie_multiclass_256x256.tflite
   ```
   If a link hits YouTube's bot check: ask the user to upload the file, don't bypass.

2. **Pick the moment** from the transcript (`src/plans/data/<src>.words.json`), in this priority:
   money number → question + surprising answer → famous name → funny line. Skip moments whose title is already in the titles log.

3. **Write the segs** so the total is **17–22 s** of speech (leaves room for pause-trimming, so it never lands under 15 s):
   - seg 1 = the person asking the question / saying the stake (never a laugh or reaction);
   - the interesting part + diagram moment right after;
   - keep the thinking pause before the answer;
   - last seg ends on a finished sentence.

4. **Face-track** the range once: `python3 scripts/face_track.py <video> <from_s> <to_s>` → paste into `shots` (null rows = centre crop).

5. **Write the config** by copying the template, changing only the values:
   - **BYB:** copy a block from `src/jorho/batch40.tsx` (`sp(CFG, {...})`).
   - **Aspire:** copy `ASP_TOUR` in `src/campaigns/aspire/clips.tsx`.

   Fill in these fields every time, nothing else:

   | Field | Value |
   |---|---|
   | `top` / `title` | sentence case, 1 [yellow] word; a number ("Watch a $20,000 card lose 97%…") or a gaming comparison |
   | `hookText` | the stake as a question, never the answer |
   | 1 diagram, early | money → graph (green before, red after); claim → newspaper `paper`; blank → empty-slot board. Never numbered-people rows |
   | `tension` (NO `revealText`) | typed WAIT FOR IT → flash at 70–85 %, no stamp (banned 12-08) |
   | `cta` | end question |
   | Aspire only | `outline` (run `python3 scripts/person_cutout.py public/aspire/speed_ep.mp4 <seg1_start> 2.2 public/aspire/fx/<name> ~/selfie.tflite 7` first; `until` < first shot change), 1–3 `cards` from episode b-roll (396–404 s early streams, 228–234, 650–667 Africa, 676–680 pyramids, 681–683 Indonesia, 1852–1869 gaming/crowds), 1 `money` stat card |

   Fixed (never change): speed-edit captions, clean look, intro bars + push-in, name tag once, music under the voice, Aspire logo + black bars, no vignette, no snow, episode footage only, text must be true.

6. **Add the composition** to `src/Root.tsx` (one line per clip, copy the B40/Asp line).

7. **Render once**, all clips in one command:
   ```bash
   scripts/render_set.sh B40 b40 Patch Peyton Colts      # BYB
   scripts/render_set.sh Asp aspire Mom Tour             # Aspire
   ```

8. **Send** the `_4k.mp4` files (BYB in sets of 3) and, for every clip, three code blocks:
   - **Title:** new, also appended to `02 Style Guide/video reference (client)/BYB titles log.md`.
   - **Caption:**
     - BYB: a ~40-char open-loop hook + `@BackyardBreaks #backyardbreaks #whatnot #bbpulls #shorts`, under 100 chars, no #TrevorLawrence.
     - Aspire: a hook + `#ad @aspirewithemmagrede @emmagrede #aspirewithemmagrede` + topic tags.
   - **Description:** 3–5 sentences.
     - Line 1 is a second hook; don't spoil the answer; end with a comment question.
     - Add 8–15 hashtags plus plain keywords.
     - Aspire: add `#ad @emmagrede #aspirewithemmagrede` and rotate the CTA: none / "Full episode on YouTube, Apple Podcasts, Spotify or wherever you listen." / "Watch the full conversation on YouTube."

9. **Save:** new user rule → one line in the right step above; new winner → `Viral wins/README.md`. Then `git add -A && git commit && git push`.
