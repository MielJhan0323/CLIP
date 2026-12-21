# TimTheTatman Fortnite First-Person (Reach Clipping, $10K) — brief 12-19
- Brief: https://reachclipping.whop.site/brief/i3TdeJWR9cnr8PMNBu9LCsm9 · VOD https://www.twitch.tv/videos/2962112970 (ref range 00:39:25–2:13:45)
- MUST: First-Person gameplay as main focus · caption includes #FortniteFP · English captions · ≥0.20% engagement · likes visible · stream audio clear (music under it) · 50%+ US/CA/AU/UK/NZ · keep up 30 days · submit link within 30 min of posting · submissions close Dec 23 2026 8 PM PT.
- BANNED: AI content/captions, logos, tagging/collabs, editing captions after posting, mentioning other games/IPs, negative portrayal of Tim/Fortnite, cross-agency submit, reposts/spam.
- Account: dedicated page strongly recommended unless you have a relevant clipping page with 100+ followers.
- Payout $1/1K views, min $10, max $750/clip, 10K view minimum.
- Audio: `public/tim/tim_audio.wav` starts at VOD 2360 s (tsv times + 2360 = VOD s). Twitch VOD download: fetch fMP4 segments (init-0.mp4 + N.mp4, 10 s each) — yt-dlp sections give empty files.
- Layout: fn.tsx split (cam top / FP gameplay bottom), camX 150 camY 405 camW 320 (skips TIMTHETATMAN logo + donation box). Style = VIRAL EDITING.
- Demo TimWin: VOD 7910+ (squad wipe → #1 → "34 win streak… about to do the ad, so that win streak is gone").
- 12-19 user: visual aids should be ANIMATED sticker scenes, not static pops (Tim broc: hot sauce bottle pours drops onto broccoli; butter flies into a microwave → DING → melted). `anims` in fn.tsx (Scene component); drawn bottle/microwave + real broccoli cut-out + butter sticker.
- 12-19 user: visual aids = REAL PNG cut-outs only (pngimg.com: microwave_open, butter_block, hotsauce_bottle) + Apple emoji (🩸), moved with transforms. No drawn SVG/CSS objects.
- 12-20: Uno reverse = VOD 3:18:20 (11900). Late-stream facecam is top-left: camX 20 camY 50 camW 440. Remotion 'Failed to fetch … disk space is low' = REALLY low disk (11 GB free failed, 18 GB ok) → clear scratch before rendering.
- 12-20 user: clips 16–18 s on average (not 20+).
- 12-20 user: prioritize CRAZY gameplay moments (uno reverse, clutch 1v1, near-death, invisible enemy) over chatting. Facecam moves per hour: top-left y50 (late), right x1450 y410 (clutch ~3:05), left y410 (~3:32).
- 12-20 user: foreshadowing edit for cocky-then-dies clips = `ominous` (hook line slowly desaturates + vignette + music ducks + faint suspense sting) then B&W 0.5× replay of the death (`monoSlow`) with his cocky line echoed back (`vo`). AFK clip = VOD 1:56:48 (tim.tsv times there are NOT VOD-aligned; trust ref timestamps).
- 12-20 refs (tim-uno-outline-mix, tim-clap, tim-chair): open ON the first reaction (uno ref opens on the 1st death 'NOOO'), 1–2-word caps captions lower-middle w/ 1 coloured word, typed *labels* mid-gameplay/under title (never on facecam), ending = punch-in + faded slow + 💀 + typed line + fade to black, ~17.8 s. Rat Dance = rat-dance-full.mp3 from 41.3 s (≈10 s before the chorus, so the chorus lands on the payoff).
- 12-20 user: NO punch-in shakes by default (read as random jolts) — `punch: []` unless a moment truly needs one. Foreshadow replay at 0.75× (0.5× too slow). Rat Dance vol 0.09.
- 12-20 user: foreshadow callback = replay of the COCKY LINE itself (his face full-frame, centred, B&W, 0.75×, title/captions hidden) right after the death — `faceFull`.
- 12-20 user: shakes only when they match the narrative (death/kill/win). Talking = zero shakes.

## ⭐ WINNER RECIPE — "bro really showed it at the end" (TimStance2, 12-21, user approved: "remember the elements, we will reproduce this")
Config = `TIMSTANCE2` in `src/campaigns/fn/fn.tsx`. Clone this for every new Tim clip.
- **Copy the reference 1:1**: same moment, same lines in the same order, same SFX spots. Find the ref's SFX by cross-correlating its audio with `public/sfx` (ref1 had a vine boom on "difference" and g-tuco-get-out at the end).
- **Length** 15–18 s (this one is 17.3). Every cut starts and ends after whole words; check with ASR on the render.
- **Dead time** (getting up, walking): keep about 1 s of the walk, then cut straight to the payoff. Never the whole transition.
- **SFX** (kit only, never on speech): g-akward-sfx at frame 0 (0.5) · g-fahhh-sfx on the first "bro?" (0.45) · user-vine-boom on the big number/claim (0.2) · g-tuco-get-out on the last line (0.6).
- **Flashes**: green at the start; red on fahhh, vine boom and the ending. Punch-in only on the vine boom and the ending.
- **Text**: small lowercase white title ("bro really [showed] it at the end 💀"), single-word colour captions in the middle. No typed lines, no skull pop-ups, no dark zoom ending.
- **Facecam**: per-piece `camOv` keeps his face in frame when the stream layout changes, and `gameOff` keeps the skin/gameplay underneath while his voice plays.
- **Music**: rat-dance, low (0.05).
- ⭐ 12-21 TIMTOY (infinite toy car, ref2 clone) also approved. Same recipe holds; if the ref's last beat is from later in the stream, download it and append it to the source (tim_toyc.mp4 = toy + VOD ~2885–2898).
- 12-21 performance: look-alike beat toy car / AFK / uno (unconfirmed by Studio data yet). Likely why: (1) hook a non-gamer gets in 1 s (do I look like Post Malone?) (2) viewer can judge it themselves = built-in comments (3) payoff is Tim's own body on the facecam, not a game mechanic (4) celebrity name (5) one simple arc, 17 s. Pick next clips by these 5; avoid clips that need Fortnite knowledge to get the joke.
- 12-21 DATA: look-alike = 73% stayed to watch (viewed vs swiped) + 131% avg viewed (people rewatch/loop). Other 3 ≈ 50% stayed = half swipe in the first 1–2 s → their hooks are the problem. Ending loops back into the opening question ("…I'm Post, bro?" → "do you guys think me and Post look alike") = replays. NEW RULE: first line must be understood by a non-gamer in 1 s, and the last line should lead back into the first so the Short loops.
- 12-21 look-alike Studio, 5.5 h after posting: 3.3K views (#1 of 10 on channel) · 74.3% stayed · 130.8% avg viewed (0:23 per view on 17.5 s) · watch time 15 h · 94.9% Shorts feed · "post malone" = 19.4% of search views · 18 likes, 0 comments. Big jump about 1.5 h in (pushed to a wider audience), flattening by hour 3–5. Lessons: a famous name in the title also pulls search; 0 comments → pin a question comment ("does he look like Post? 👇") on every upload.
- 12-21 NEXT candidates that fit the look-alike formula (VOD s): spelling fail "Congratulations rock star… am I spelling that wrong? am I not intelligent?" 9070–9100 · "first kill is Post Malone… imagine if I fell to my death" 9369–9383 · "I did a Cowboys video with Post Malone" 8371–8395 · "before I met Post I was a huge fan… is that guy real?" 9505–9530.
