# CLAUDE.md — Master Clipping Workflow (Quota-Max + High-RPM Virality)

Detail per campaign: `vault/03 Workflow/WORKFLOW (follow this).md`, BYB `vault/02 Style Guide/video reference (client)/BYB master playbook.md`, Aspire `vault/05 Campaigns/Aspire IShowSpeed/Brief.md`.
Templates: BYB `src/jorho/batch40.tsx` · Aspire `src/campaigns/aspire/clips.tsx` (last block). Render: `scripts/render_set.sh <Prefix> <out> <Keys…>`.

## 1. Claude Pro Quota & Anti-Loop Guardrails
- **Single-Pass Batching:** never clip one-by-one. For N clips: one transcript scan, one read (`tail -n 60 <latest_config> && tail -n 40 <titles log>`), one config write, one `Root.tsx` write, one `render_set.sh` run.
- **Silent & Linear:** no preamble/narration/step summaries. Track `[1✓ 2✓…]`; never revisit a step.
- **Caveman ALWAYS. No reply if not needed.** Ultra-terse for status/errors ONLY. Public copy (titles, captions, descriptions, on-screen hooks) = full natural high-converting copy.
- **No transcript echo:** timestamps only (`MM:SS.s - MM:SS.s`).
- **Quiet logs:** `scripts/render_set.sh … > /tmp/render.log 2>&1 && tail -n 5 /tmp/render.log || tail -n 25 /tmp/render.log`
- **Circuit breaker:** max 2 attempts per failing script; then STOP + 1-line error. No test renders, no post-render tweaks.
- **Session reset:** after Step 9 push, remind user to run `/clear`.

## 2. Virality, Revenue & Anti-Clone Rules
- **Clone, never rebuild:** copy the latest campaign config to keep fonts, margins, animations, audio mix.
- **Controlled variation:** keep the curve (0–3s hook → 3–12s build → 12–16s pause → 70–85% reveal) but rotate per clip in a set:
  - Hook angle: (1) money/number shock → (2) contrarian question → (3) name-drop / status claim.
  - 0–4s visual: (A) metric/graph → (B) headline/receipt cutout → (C) fill-in-the-blank slots → (D) kinetic keyword slam.
  - Texture: alternate SFX entry (whoosh / riser / pop) and punch-in (1.05× vs 1.12×).

## 3. Universal 9-Step Pipeline
1. **Setup** — fresh container only (see vault workflow step 1), else skip.
2. **Pick all moments in one scan** (unused, check titles log): money/hard numbers → counterintuitive Q&A → status/famous name → visceral one-liner. Never open on laughter/filler/slow context.
3. **Map cuts (17–22s speech):** 0–3s hook on frame 1 · 3–12s build + early diagram · 12–16s thinking pause · 16–22s payoff, finished sentence.
4. **Face-track** all ranges (`scripts/face_track.py`).
5. **Batch-write config** (one edit), varying per clip: title (4–5 words, 1 yellow word + number or gaming/pop comparison) · hook text (curiosity gap, no spoiler) · early VFX different from prior clip + punch · SFX (whoosh/pop on entry, riser before pause, impact on reveal) · reveal 70–85% · end question · campaign add-ons (Aspire: outline cut-out intro + 1–3 b-roll cards + 1 stat card).
6. **Batch-register** all N in `Root.tsx`, one edit.
7. **Render once** (quiet log). **BYB: always `SPEED=1.2`** (speed + pitch up, user ref 2026-12-05) → plan BYB cuts at 20–26 s speech so the sped-up clip lands ≥ 16 s.
8. **Deliver** 4K (BYB sets of 3) + 3 code blocks per clip: Title (batch-append to titles log) · Caption (BYB <100 chars + `@BackyardBreaks #backyardbreaks #whatnot #bbpulls #shorts`; Aspire + `#ad @aspirewithemmagrede @emmagrede #aspirewithemmagrede`) · Description (3–5 sentences, 2nd hook, no spoilers, comment-bait question, 8–15 hashtags/keywords, rotated CTA).
9. **Save & push** — new rule = 1 line in right step, log winners, commit, push, remind `/clear`.
