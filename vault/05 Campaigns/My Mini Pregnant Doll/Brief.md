# My Mini Pregnant Doll (Clip Influence, ZURU) — brief 2027-01-01
- Guidelines doc: https://docs.google.com/document/d/1lh8GkQg31axwGc0x-2vN_pImzw7-Oz_mFeWrLM31ULw (tabs: Guidelines + Strategy & Inspiration)
- Clip examples doc: https://docs.google.com/document/d/1UPBtDKBhEj4d9Q9c_0kO9EZB9EgdwBIihicI5wwebSI
- Asset pack (Drive): https://drive.google.com/drive/folders/1nG_zobXpLSuC8syNmyjvFCNiwfc5SSqz — IMAGES (21), MORE PREG DOLL VIDS (14 raw .MOV = usable footage), VIDEOS (141 UGC/creator TikToks = study only). ID list: gdown --folder lists them; direct download hit Drive quota 2027-01-01 (retry later / ask user to upload).
- MUST: #myminipregnantdoll · tag @mymini_official (TT/IG) / @mymini (YT) · hook text on screen first seconds · no typos · 30%+ US · no editor/AI watermarks · ≥0.20% engagement.
- Recommended tags: #pregnantdoll #pregnancydoll #mymini #myminibaby #myminiunhinged
- BANNED: re-using UGC creators' content (the VIDEOS folder / doc examples) · teen pregnancy · alcohol/smoking/unsafe pregnancy · calling the doll gross or bad for kids · anything negative about race · Barbie/Bratz/Miniverse/Haven names or tags in posts.
- Tone: bold + cheeky, always positive. Treat her like a character with a life, not a product. Dolls: Nicky (black hair), Maria (brown), Brittany (blonde).
- Viral angles: "pregnant doll", "who's the father", "where's ken", "fastest birth ever", "bounced back in a second", POVs, trending sounds, tag-a-friend, name the baby, gender reveal, guess boy/girl.
- Hooks list (brief): Don't freak out… we're having a BABY · My doll had a baby before I did · Went to Target for milk, came out a mum · Shortest labour in history · Secret Santa got me a baby · Popping the sac ASMR · Who's the dad? Wrong answers only · Help me name my baby · Called in sick because my doll's in labour · Gender reveal · This is your sign to become a mini mum · Guess boy or girl before the end · Storytime: mum in 5 seconds · Rate my birth plan · Deliver my future child with me.

## Ref analysis (15 refs, 2027-01-01, local `refs/mymini/`, sheets `refs/mymini/sheets/`)
- 8–15 s, one small white TikTok caption (POV / relatable / "the way she holds her baby at the end"), held all clip, no heavy edit.
- Trending sound or no voice; ASMR close-ups (sac pop, baby out); belly close-up → baby out → she holds baby = the arc every winner uses.
- Doll acted as a person (car, tractor, therapist skit) wins on meme pages; unboxing/haul = lower energy.
- Official ZURU post (`public/mymini/zuru_official.mp4`, 51 s, no audio) = box → standing pregnant → lying → sac close-up → baby out → flat belly → bunny suit → holding baby. Allowed (brand content, not UGC).

## Demo MmLabour (2027-01-01) — `src/campaigns/mymini/mm.tsx` (`makeMm`)
TIMSTANCE2 recipe on doll footage: awkward + green flash at 0 → fahhh + red on "WAIT... WHERE'S KEN" → vine boom + red + punch on "IT'S A BABY" → 0.5× replay on Let Me Know slowed → typed *bounced back in 1 second* → tuco + red + slam "WHO'S THE DAD?" 👀. Title small white below the My Mini logo (top 400, never over the logo). 18.7 s. Status: sent, awaiting feedback.

## ⭐ STYLE RULE (user 2027-01-01): SOFT, like the reference folder — NOT the Tim/TIMSTANCE2 recipe
"dont make it like tim and others make it a softer approach like the reference folder". Overrides the default formula + TEXTPRO for this campaign.
Template `makeSoft` (mm.tsx): one small white lowercase caption held all clip (Montserrat 700, 50 px, top 560, iOS emoji), calm music (Blue, 0.35),
plain hard cuts, no flashes / tints / punch / meme SFX / typed lines / slam; only a soft pop on the baby coming out. Arc: pregnant → sac → baby out → holds baby. ~15–17 s.
Demo MmSoft = "wait for the way she holds her baby at the end 🥹", 16.7 s. Status: sent, awaiting feedback. (MmLabour = rejected style.)

## ⭐ SHOWCASE style + kid music (user 2027-01-01, ref = official "Introducing NEW My Mini Mom & Baby Surprise", local `public/mymini/official_mombaby.mp4`)
"i need more kid friendly bg music like this and basic editing like this reference showcasing doll features and models".
- BASIC edit: show the 3 models (lineup shot 3.0–4.6 s keeps the ad's own "Born to be besties 💕"), then the features in order: box → doll standing → tummy opens → tiny baby inside → outfit → mum holds baby.
  One small white line per shot (`makeSoft` per-seg text, `textTop: 250` so it never sits on the doll's face), plain cuts, no SFX.
- MUSIC = kid-friendly only, pool `public/music/kids/`: mm-mom-baby (user, the ad's track), mm-tiny-baby (user, 15.4 s), + Kevin MacLeod (CC BY 4.0 → add
  "Music: Kevin MacLeod (incompetech.com), CC BY 4.0" to the description when used): carefree, wallpaper, life-of-riley, happy-alley, merry-go, sunshine-a, jaunty-gumption.
  Older kid-safe ones: Fluffing_a_Duck, Monkeys_Spinning_Monkeys, joyful-chess-guide. Rotate, never the same bed twice in a batch.
- Demo MmShow (15.9 s, mm-mom-baby). Status: sent, awaiting feedback.
- 01-01 user: showcase captions need a clearer outline + a bit bigger → makeSoft text = Montserrat 800, 62 px, 7 px black stroke (was 50 px shadow only).

## MEME duet style (user ref 01-01 "The doll got COOKED 😭", `makeMeme`)
Ref: black bars + square footage box, 2-colour top title (green + red), one-word captions (CAPS word = green), one typed *pregnant doll* label,
fast 1–2 s cuts, white flash on a few cuts, green tint on the payoff. The ref's voice is a UGC creator → NOT reusable; the story is told by
one-word captions over kid music (Monkeys Spinning Monkeys). Demo MmMeme "This doll is BUILT DIFFERENT 😭", 17.1 s. Status: sent.
- 01-01 user: meme version needs more SFX + better music "like the reference". Ref SFX (demucs no_vocals + cross-correlation vs public/sfx): jorho-ting @0, g-shock-sfx @3.5 ("she's pregnant"),
  vine-boom @8.6 ("sack"), g-rizz-sfx @9.8. Ref music = a trending sound NOT in our library (no match). MmMeme v2: that SFX set on our beats + camera-flash on white flashes,
  swoosh on cuts, ding on the end; bed = kids/jaunty-gumption 0.3 (Kevin MacLeod, credit in description).
- 2027-01-02 user "1 doll one": MM_UNBOX = official @zurutoys ASMR unboxing (refs/mymini/ref_7663679000467868941 → public/mymini/zurutoys_unbox.mp4, vertical 51 s), makeSoft showcase, 1 line per shot at textTop 1300, kids/carefree (Kevin MacLeod credit). 20.4 s.
- Drive asset pack still won't download (gdown lists 176 files, gets 0). Official accounts in the Drive list: zurutoys_*, folders MYMINI_MOM / MYMINI_MOM_CS / MYMINI_ADVENT_CS. "mymini_*" uploader = unverified, don't assume official.
- ⭐ 2027-01-02 user: title/caption must match the FIRST few seconds of the video (MmUnbox title → "POV: you unbox the viral pregnant doll 🎀", its first on-screen line). "" quotes only if someone says it.
