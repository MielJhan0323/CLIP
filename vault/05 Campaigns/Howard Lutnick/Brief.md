# Howard Lutnick (Content Rewards, added 2027-01-01)
Brief: https://docs.google.com/document/d/14UkOvFUBnInt54M5wqzBEKJVFzL4P83TPv-pazRs-pM · Refs: `refs/lutnick/` · Template: `makeLut` in `src/campaigns/lutnick/lutnick.tsx`
Pay $1.35 CPM · $7,000 budget · max $400/clip · min $2.70 at 2,000 views · TikTok, Instagram or YouTube Shorts (YouTube confirmed by user 01-01). IG also needs the analytics form https://forms.gle/1gC92YWnatTLD44A8 (insights screenshot) or no payout.

## Must
- **30–90 s** (not our usual 15–22 s). Only the 3 source videos. Howard is the main talker. One story that stands alone. English.
- Hook text on screen in the first second. Captions the whole clip. Paid partnership label ON (Instagram) + each platform's paid-content rules.
- Calm music or none. No sad/scary music, no fast "drama" edits. Never change his meaning or splice words into a new sentence.
- Positive angle: leadership, resilience, generosity, loyalty, crediting others.
## Never
- Villain / ruthless / bully framing, "questionable but here's why", leading with allegations or hostile questions, "destroyed / crushed / humiliated", tragedy as promo.
- Attacks on a named person, party or politician. Moments where the hosts do most of the talking.
- **Do not clip:** Part 1 50:28–56:40 · All-In 41:30–43:30, 1:10:34–1:22:49, 1:35:00–1:36:32.
- Rejected: <30 s or >90 s, other footage, no hook/captions, **"AI edited videos"**, botted views, <0.8 % engagement, IG without the form.
- **This campaign overrides the repo default:** no TIMSTANCE2, TEXTPRO, meme SFX, flashes or pitch-up here.

## Footage (YouTube bot check blocks the cloud box → user uploads the file)
- Part 1 https://www.youtube.com/watch?v=BkAVV7RiGwc · Part 2 https://www.youtube.com/watch?v=PG74X8-tydY (transcript saved next to this note) · All-In https://www.youtube.com/watch?v=182ckTL2KBA
  (Order confirmed by the files the user uploaded 01-01.)

## Approved moments
- Done as client examples: P2 8:33–8:38 + 7:53–9:10 (never leaving) · P2 28:27–29:53 (they saved my life) · P2 21:44–22:40 (killed with kindness) · All-In 1:37:33–1:38:16 (family first)
- Part 1: 5:10–5:42 mom's lesson · 17:39–19:24 intern notes · 49:35–50:21 "hire everybody you love" (stop at 50:21)
- Part 2: 1:11–2:10 dinner, doubled execs' stake (stop 2:10) · 14:29–14:58 money to families · 17:49–18:22 hired 4,000 · 19:17–20:11 Microsoft/Cisco helped · 31:14–33:13 pivot · 42:41–43:27 great at one thing
- All-In: 1:38:08–1:39:12 four kids. (Moments under 30 s need the lines around them.)

## Style
- Client examples (all 4): full-screen 9:16 on his face, 2–4 line white-box hook held all clip at the top, 2–3 word Montserrat caps with the spoken word yellow, small "Howard Lutnick | US Commerce Secretary" under it. Cuts only on source cuts.
- Ref 2 "Timing is everything" (user, 43.7 s): opens straight on borrowing money from everyone → all lost → one friend's options hit → everyone repaid → moral. One-word captions, key words green/red/yellow, gentle zoom steps, one green market b-roll, 2 cutaways to Gary. Its hook ("$1 Million Mistake… Brutal Lesson") is negative and the b-roll is outside footage → do not copy those two.
- Ref 1 "$100M bonus" (user, 21.5 s): opens on "$100 million → $1 million bonus", payoff = friend's $1,250 bonus. Hook box sits above the captions for the first 5 s only, name line swaps when Gary talks. Too short here (30 s minimum) and "got robbed, whose side" is debate bait → only usable with more of the story and a positive hook.
- Both ref moments are in **Part 1**: ref 1 = 40:17–40:38, ref 2 = 42:42–44:24 (found by audio match; outside the do-not-clip ranges). Neither is on the brief's approved list. Same moment again: at most once every 2 batches (user).

## Log
| clip | moment | status |
|---|---|---|
| Lut87 v2 | 1987 crash story (ref 2), Part 1 43:02–44:25, 55 s | v2 sent 01-01 in ref 2 style (user asked to copy its text position, music style and b-roll), awaiting feedback. v1 = client-example layout |
| LutBonus | $100M bonus (ref 1), Part 1 39:57–40:38, 35 s. Not on approved list | sent 01-02, awaiting feedback |
| LutIntern | intern notes to the boss, Part 1 17:54–19:28, 56 s. **Approved list** | sent 01-02, awaiting feedback |
| LutDouble | double pay → the catch → president at 29, Part 1 20:37–21:58 + 23:16 + 25:46 + 46:51–47:08, 38 s. Score 9. Not on approved list | sent 01-02, awaiting feedback |
| LutMom | mom's six months, Part 1 3:53–5:43, 58 s. Score 12. Lesson part is on the **approved list** | sent 01-02, awaiting feedback |

- **No `finish_4k.sh` here**: its sharpening makes his skin look painted/AI, and the brief rejects AI-looking edits. Deliver the plain 1080p render + loudnorm -14.
- Sources: 720p works (1080p better); 144p/240p is too soft. Keep crop zoom ≤ 1.22 on 720p.
- **Next idea:** All-In 1:39:40–1:41:30, "the teacher doesn't like me" lesson (respect the people fighting for you; credits his wife). Not on the approved list, outside do-not-clip. Better than the approved "four kids" part, where the hosts talk a lot and wide shots leave him tiny.
- Title used: "He Borrowed Money From Everyone… Then October 1987 Happened"
- **User rules (01-01), every Lutnick clip:** copy ref 2's layout (now built into `makeLut`): one-word captions at mid-frame under the chin with coloured key words, 2-line white hook right below them only for the first line he says. **Hook, title and caption = his first words + context (who / when), suspense only, NEVER the ending** ("paid everyone back" was a spoiler).
- B-roll: ref 2 uses one green market graphic on "the market keeps going up". Ours is drawn in code (`MarketUp`), because stock footage breaks "only the 3 videos". Max one per clip.
- Music: ref 2 = sustained ambient pad with slow sliding lead, soft beat enters late at the payoff. Ours = `music/ambient-316-cc0.mp3` (Freesound 353145 "316" by BuytheField, CC0): start at (78 s − payoff time) so the rhythm returns on the payoff. Gain 0.08 ≈ 15 dB under the voice.
- Second bed: `music/ambient-vibes-cc0.mp3` (Freesound 706092 "Minimalist vibraphone ambience" by xkeril, CC0, levelled). Alternate beds within a batch.
- Hook pattern that fits the no-spoiler rule: line 1 = what he says first, line 2 = "Then came / happened <event>". Used: October 1987, Bonus Day, Last Day → vary the next batch.
- Ref 1 and ref 2 moments are both used now → not again until 2 batches later. Render one clip at a time (two in parallel ran out of memory).
- **Pick clips with `vault/02 Style Guide/Hook playbook - Kallaway.md` (user 01-02)**: score them, hook = context + contrast word. LutBonus/LutIntern were redone as LutDouble/LutMom for this.
- Next ideas scored: "Who the hell is Howard?" Part 1 27:33–29:15 (10; swearing-light, one friend's call jumps him up the line). All-In 24:28–25:45 waiting for Elon (strong name, but it makes Elon look good, not Howard → weak brief fit).
