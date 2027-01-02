# CLAUDE.md — Master YouTube Shorts Clipping & Retention System

## PROJECT SPECIFICS (keep)
- Caveman ALWAYS. No reply if not needed.
- **SESSION START: read EVERY .md in `vault/` (all of them, every session) + `vault/01 References/Drive references (all links).md` before any edit. User sent them all; forgetting = failure.**
- **NO pop-up reveal stamp / yellow payoff text (`revealText`) — AI tell, banned 12-08. Also banned: progress bar, slanted pop-up text.**
- Templates: BYB `src/jorho/batch40.tsx` · Aspire `src/campaigns/aspire/clips.tsx` (last block) · Pop Darts `src/campaigns/popd/popdRef.tsx` (last block).
- References: BYB `vault/02 Style Guide/video reference (client)/BYB master playbook.md` + `BYB titles log.md` · Aspire `vault/05 Campaigns/Aspire IShowSpeed/Brief.md` · Pop Darts `vault/05 Campaigns/Popdarts/Brief.md` · Fortnite (OhnePixel×Caedrel) `vault/05 Campaigns/Fortnite OhnePixel Caedrel/Brief.md` (prioritize OhnePixel; funny/relatable/viral moments first; VFX = refs kit; **clone the ⭐ Thor WINNER recipe: talker cam switch, comedy SFX per beat, riser in the setup pause, 1 big facecam VFX at the peak, no white flashes**).
- Render: `scripts/render_set.sh <Prefix> <out> <Keys…>`. **BYB: normal speed, NO `SPEED` (user 12-07, replaces 1.2×).** **Every clip ≥ 15 s final (all campaigns).** Keep early diagrams in every clip: the 0–4 s diagram must SHOW the spoken number/claim (value graph, checklist, stat board — see `vault/02 Style Guide/Viral formula - 3 BYB winners (2026-12-07).md`); BYB keep config boards (never `boards: []`).
- Aspire outline intro: `python3 scripts/person_cutout.py public/aspire/speed_ep.mp4 <start_s> 2.2 public/aspire/fx/<name> ~/selfie.tflite 7`.
- Edit style: `vault/02 Style Guide/CapCut directives (final).md` (every clip).
- **⭐ GOLDEN RULE — HOOK (user 12-13, all campaigns unless told otherwise):** build each clip around ONE strong, surprising FIRST SENTENCE. Clip opens on it (no rewind/backstory first). The title (text hook) must match that first sentence in meaning AND be entertaining/attention-grabbing (curiosity tail, e.g. "…then says his name", "…wait for the sub count"). Clean captions. Then cut EVERYTHING after it that is slow, uninteresting or not relevant to that first sentence — every second must pay off the hook. If a moment has no strong first sentence or can't stay relevant → drop it and pick a different clip. Trust instinct on what's surprising/viral.
- **⭐ CHOOSING CLIPS + HOOK PSYCHOLOGY (user 01-02, all campaigns): `vault/02 Style Guide/Hook playbook - Kallaway.md`** — score each moment (snap, speed, stranger test, stakes, payoff, brief fit); hook = context → contrast word → snapback.
- **Cuts: every segment must end after the last word finishes (+0.2 s) — never chop a sentence (user 12-13).**
- **SFX = whop ai resource kit only (`public/sfx/g-*`) + user-supplied files. No generated-sounding SFX. Every clip opens with a flash-in + awkward or ding (vary). Flash on every money/ding/awkward hit.**
- **TEXTPRO = the deagzzz colour text system** (`src/campaigns/fn/deag.tsx`, spec `vault/02 Style Guide/DEAGZZZ_TEXT_STYLES_PROMPT.md` + user ref pic). ALWAYS ON for every clip: rotating colour captions, typed *action* lines w/ typing SFX, slam ending. Never swap for plain text.
- **VIRAL EDITING = named editing style (user 12-19):** `vault/02 Style Guide/Viral editing/VIRAL EDITING (style).md` (refs inside). Use when user says "viral editing".
- **⭐ DEFAULT FORMULA = TIMSTANCE2, ALL campaigns (user 12-21, "we found a formula, keep it"):** clone the ref 1:1 + SFX set: awkward + green flash at start → fahhh + red flash on the first wild line → user-vine-boom + red flash + punch on the big line → user-tuco-get-out (user file) + red flash at the end. Never under speech. Never cut reactions; 1 slow replay (0.5×, Let Me Know slowed) of the biggest reaction; voices 1.2× pitched up; strip the source show music with demucs (vocals stem); never cut SFX (full file length); no colour grade, black flash 2 on cuts; reframe only on real camera cuts, faces centred, no zoom pulse. Add campaign extras (gunshot on reveal, logo) on top, never instead.
- **Bad Taste ⭐ WINNER = BT_WORMS v6** (`src/campaigns/modo/modo.tsx`, recipe at bottom of `vault/05 Campaigns/Bad Taste/Brief.md`).
- **UEFN (Sydeon/QJ/Masayoshi) = UEFN MANUAL** in `vault/05 Campaigns/UEFN Sydeon QuarterJade Masayoshi/Brief.md`; template `SYBUILD` (fn.tsx). Sound + white flash on every cut, a sound on every funny line, no logos.
- **My Mini Pregnant Doll** = `vault/05 Campaigns/My Mini Pregnant Doll/Brief.md`; template `makeSoft` (`src/campaigns/mymini/mm.tsx`) — SOFT/showcase style like the ref folder + kid-friendly music from `public/music/kids/` (user 01-01), NOT Tim/TIMSTANCE2/TEXTPRO. Never reuse UGC creator clips; official/asset-pack footage only.
- **Howard Lutnick** = `vault/05 Campaigns/Howard Lutnick/Brief.md`; template `makeLut` (`src/campaigns/lutnick/lutnick.tsx`) — 30–90 s, calm, positive, white-box hook + clean captions; NO TIMSTANCE2/TEXTPRO/meme SFX/flashes (client brief bans drama edits).
- **Tim ⭐ WINNER = TIMSTANCE2 recipe** (`vault/05 Campaigns/TimTheTatman FortniteFP/Brief.md`, bottom): copy the ref 1:1, awkward→fahhh→vine boom→tuco, no chopped words, ~1 s of dead time max.
- Setup (fresh container): see `vault/03 Workflow/WORKFLOW (follow this).md` step 1. Never bypass YouTube bot check.

---

## PART A: SYSTEM RULES (GOAL: SAVE CLAUDE PRO TOKENS & PREVENT LOOPS)

1. **Single-Pass Batching (Purpose: Cut API calls by 65%):**
   - Never process clips one by one. For a set of N clips (e.g., 3 clips for BYB), read the transcript **once** to get all N timestamp ranges, read the config/log **once** (`tail -n 60 <latest_config> && tail -n 40 titles.log`), write all N configs in **one edit**, register all N clips in `Root.tsx` in **one edit**, and run `render_set.sh` **once**.
2. **Silent & Linear Execution (Purpose: Eliminate chat narration bloat):**
   - Output zero preamble, zero step-by-step commentary, and zero post-action summaries.
   - Track progress silently (`[1✓ 2✓...]`) and never re-verify a completed step.
3. **Caveman Mode Guardrail (Purpose: Save output tokens without hurting video copy):**
   - Use ultra-terse caveman phrasing for internal status and errors ONLY.
   - **Exception:** All public-facing text (Step 8 Titles, Captions, Descriptions, and on-screen video hooks) MUST be written in full, natural, high-converting human English matching the active campaign's voice.
4. **No Transcript Pasting (Purpose: Prevent context window overflow):**
   - Never paste raw transcript quotes into chat. Reference exact timestamp ranges only (`MM:SS.s - MM:SS.s`).
5. **Quiet Terminal Output (Purpose: Stop build logs from eating token quota):**
   - Always redirect verbose stdout to a log file and print only the tail:
     `./render_set.sh > /tmp/render.log 2>&1 && tail -n 5 /tmp/render.log || tail -n 25 /tmp/render.log`
6. **2-Strike Circuit Breaker (Purpose: Prevent infinite retry loops):**
   - Maximum **2 attempts** on any failing script, build, or edit. On the 2nd failure, **STOP IMMEDIATELY** and output a 1-line error summary. Never run single-clip test renders or post-render visual tweaks.
7. **Session Reset (Purpose: Keep starting token cost near zero):**
   - Immediately after Step 9 `git push`, remind the user to run `/clear` before starting the next batch.

---

## PART B: EDITING & RETENTION RULES (GOAL: MAXIMIZE YOUTUBE SHORTS VIRALITY)

### 1. Viewer Scroll Psychology (Purpose: Stop instant swipes without causing viewer fatigue)
Doomscrolling viewers decide within **0–2 seconds** whether a Short is worth watching, and they swipe instantly if an edit feels choppy, slow, or visually cluttered.
- **0–2s — The Organic Cold-Open Hook (Purpose: Stop the scroll immediately without sounding choppy):**
  - Cut directly on the **exact natural starting word** of the stake, question, or tension. Never start on laughter, filler words ("um", "so", "like"), or slow backstory.
  - **Anti-Chop Rule:** Never cut mid-breath or mid-word just to shave 0.5 seconds. Keep a 1-second lead-in phrase if it makes the opening sound natural and smooth.
  - **Frame 1 Value Signal:** Pair the opening line immediately with on-screen hook text + a clean visual cue (diagram, B-roll card, or subtle zoom) and crisp SFX so viewers immediately see high effort.
- **2–15s — Rhythmic Pacing (Purpose: Eliminate dry air without overstimulating):**
  - Keep **one focal point on screen at a time**, shifting cleanly every **1.5–2.5 seconds** (subtle zoom step, single keyword highlight, or framed B-roll card) to maintain dopamine while keeping the story easy to follow.
- **70–85% Mark — Peak Tension Reveal (Purpose: Hold viewers to the end and drive replays):**
  - Keep the speaker's natural thinking pause right before the answer so suspense builds, then trigger the visual + audio payoff **at the exact peak of curiosity**, ending on a complete, punchy sentence.

### 2. Two-Layer Visual Engine & Anti-Glitch Limits (Purpose: Keep edits dynamic, safe, and error-free)
- **Preserve Trained Campaign Style:** Clone the active campaign's latest config (`REFERENCES.md` + `tail -n 60` of latest config) so all proven fonts, safe margins, animation curves, and audio mix levels remain intact.
- **Layer 1 — Baseline Dopamine Flow (Always Active):** Fill every dry stretch with smooth, single-action movements (`1.00x → 1.06x` zoom steps, clean kinetic captions, single-word highlights) every ~2 seconds.
- **Layer 2 — Signature Moment Triggers (Additive Peaks):** Whenever a high-value line is spoken (money, shocking confession, receipt, famous name), add **one Signature VFX + SFX trigger** on top of Layer 1 so peak moments hit noticeably harder.
- **Strict Anti-Glitch & Anti-Overstim Guardrails:**
  - **One Overlay at a Time:** Never stack a Signature VFX, B-roll card, and camera shake on the exact same frame. Leave **1.2–1.5 seconds** of breathing room between Signature Triggers.
  - **Safe Zones & Duration Caps:** Never cover the speaker's face or bottom captions. Reaction popups/flashes = **0.6s–1.0s**; B-roll/stat cards = **1.8s–2.8s**.
  - **Clear Voice Priority:** Keep dialogue 100% intelligible; pair visual cues with single-hit SFX at template volume levels (never overlap risers, booms, and pops).
  - **Verified Assets Only:** ONLY use existing VFX components, overlay layers, asset paths, and SFX filenames already present in the active campaign template or `REFERENCES.md`. **Never invent new file paths, custom CSS keyframes, or experimental JSX props.**
- **Batch Variety Rule (Purpose: Prevent clips from looking like 1:1 clones):**
  - Rotate execution across consecutive clips in a set: alternate hook angles (Money Shock → Contrarian Question → Name-Drop), 0–4s visuals (Metric/graph → Headline cutout → Blank slots → Keyword slam), and SFX/zoom textures. Never use the exact same trigger twice in a row inside one clip.

### 3. Significant Moment → Signature Trigger Matrix (Purpose: Map standout lines to exact visual/audio payoffs)

| When the Speaker Says... (Trigger) | Apply This Visual / B-Roll Action | Pair With This SFX |
| :--- | :--- | :--- |
| **Money / High Value / Price / Loss** *(e.g., "$10M", "lost everything", "cost $50k")* | Subtle green screen flash/tint + falling money B-roll overlay OR animated metric counter | Cash register / cha-ching / crisp coin pop |
| **Outrageous / Unhinged / Shocking Claim** *(e.g., wild confession, crazy stat, savage roast)* | Single skull/reaction popup (`💀`) OR quick camera punch-in (`1.08x`) | Clean bass drop / "fahh" / comedic boom |
| **Receipt / Proof / News / Viral Claim** *(e.g., "they literally wrote an article", "look at the numbers")* | Framed newspaper/article cutout or screenshot highlight with drop shadow | Paper slap / camera shutter / crisp whoosh |
| **Celebrity / Big Brand / Status Name-Drop** *(e.g., Elon, Drake, Rolex, Harvard)* | Subject/logo B-roll card cleanly framed above/beside speaker | Subtle riser + single clean pop |
| **Hard Pivot / Twist / Key Lesson** *(e.g., "here's what nobody tells you", "the truth is...")* | Smooth zoom punch (`1.05x–1.10x`) + single highlighted keyword slam | Low tension whoosh or crisp hit |
| **Mystery / Secret / Blank-to-Fill** *(e.g., "there's only one reason why...")* | Empty slot card / blurred reveal box held until peak tension (70–85% mark) | Ticking / subtle riser → impact hit on reveal |

- **Match Campaign Tone:** High-energy viral campaigns (e.g., BYB) use bolder reaction popups (`💀`), green money flashes, and meme/impact SFX; brand-safe/authority campaigns (e.g., Aspire) prioritize clean B-roll cards, stat cards, and subtle whooshes/pops, using reaction popups only for genuinely comedic moments.

---

## PART C: 9-STEP EXECUTION PIPELINE (RUN IN STRICT ORDER)

**Step 1: Environment Setup (Conditional)** — Install tools ONLY in a brand-new container; otherwise skip to Step 2.

**Step 2: Select All Hooks in One Scan** — Read the transcript **once**, extract all needed unused clips (check `titles.log` tail) in priority: 1) Money / Hard Numbers → 2) Counterintuitive Q&A → 3) Status / Famous Name → 4) Visceral One-Liner. Apply the Organic Cold-Open Hook rule.

**Step 3: Map Cut Timestamps (17–22s Speech Target, never under 15 s final; BYB normal speed)** — 0–2s hook + frame-1 value signal · 2–12s build, 1 visual beat every ~2s · 12–16s tension hold (natural pause) · 16–22s payoff at 70–85%, finished sentence.

**Step 4: Run Face-Tracking** — `face_track.py` across all ranges in the batch.

**Step 5: Batch-Write Clip Configs, VFX & SFX** — clone the latest campaign block for all N clips in a **single edit**, varying execution:
  1. Title: 4–5 words max, 1 yellow highlight word + a number OR gaming/pop-culture comparison.
  2. Hook Text: curiosity gap / open question / bold contradiction (never spoil).
  3. Early VFX (0–4s): pattern interrupt different from the prior clip + smooth zoom/motion punch.
  4. Layer 1 + Layer 2 triggers per Part B (1 focal point at a time).
  5. Payoff Reveal (70–85%): tension cue + reveal right after the pause.
  6. End Question: debate-sparking prompt.
  7. Campaign Add-Ons (Aspire: outline cutout intro + 1–3 varied b-roll cards + 1 stat card).

**Step 6: Register Clips in `Root.tsx`** — all N entries in **one edit**.

**Step 7: Batch-Render in 4K** — `render_set.sh` once, quiet log redirection (BYB normal speed, no SPEED).

**Step 8: Deliver Files & Publishing Metadata** — 4K files (BYB sets of 3) + **3 code blocks per clip**:
  1. Title (batch-append all new titles to the titles log in one write).
  2. Caption: hook + campaign tags (BYB ≤ 100 chars TOTAL incl. spaces, emoji + tags — count with python before sending + `@BackyardBreaks #backyardbreaks #whatnot #bbpulls #shorts`; Aspire + `#ad @aspirewithemmagrede @emmagrede #aspirewithemmagrede`).
  3. Description: 3–5 sentences, 2nd hook, zero spoilers, comment-bait question + 8–15 hashtags/keywords + rotated campaign CTA.

**Step 9: Persist Learnings & Push** — 1-line new rules in the matching section, log winners, `git commit`, `push`, remind `/clear`.
