// BATCH 50 (2026-12-18, "make 12 more" → user picked: re-cut existing moments). GOLDEN RULE: open on the strongest first sentence,
// no cold-open rewind, title = that sentence + curiosity tail, cut the slow parts. TEXTPRO lite captions (CapCut look), opener flash +
// ding/awkward, riser into the tension pause, 1 colour flash on the reveal, CapCut-style cutout pops beside him (never over the face),
// no option-list cards (user 12-18: "kinda ai"). Normal speed. Cuts end after the last word (+0.2 s).
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {sfx} from '../e3/kit';
import {ANT_C} from './batch26';
import {JESUS_C, GIFT_C, CELLY_C} from './batch27';
import {LEFTY_C, PEYTON_C, ROGERS_C, COEN_C} from './batch28';
import {TIGER_C, FLIP_C, JOSH_C, MARINO_C} from './batch31';
import {OverlayDrop} from './graphs';
import {Pops, type Pop} from './batch49';

type At = (s: number) => number;
const V = {push: true, musicGain: 1.5, musicFloor: 0.6, arrowStart: true, green: true};
const sp = (c: Cfg, x: Partial<Cfg>, pops: Pop[] = []) => make({...c, fast: true, points: [], paper: undefined, intro: undefined, flash: undefined,
  cutout: undefined /* cutouts go to the side as pops, never over the face */, boards: [], v3: V,
  ...(pops.length ? {overlay: (o: number, at: At) => <Pops o={o} at={at} pops={pops} />} : {}), ...x,
  revealText: undefined /* banned 12-08 */, edit: true, speed: true, textpro: true, clean: true});
const L = 20, R = 690, Y = 600;
const pop = (img: string, a: number, side: 'L' | 'R', d = 1200): Pop => ({img: `img/jorho/${img}.png`, a, d, x: side === 'L' ? L : R, y: Y, h: 420, tilt: side === 'L' ? -5 : 5});
const popSfx = (at: At, p: Pop[]) => p.map((q) => sfx('g-pop-mouth-pop-bottle', at(q.a), 0.22, 300));
const riser = (at: At, t: number) => sfx('g-riser-loud', at(t) - 5300, 0.6, 5300);
const open = (at: At, t: number, k: 'ding' | 'awk') => k === 'ding' ? sfx('g-ding-sfx', at(t), 0.3, 1200) : sfx('g-akward-sfx', at(t), 0.3, 1200);

// 1) "Some hobby players have no respect." → Anthony Richardson's auto "looks like an ant"
const P_ANT = [pop('richardson', 12600, 'R')];
const ANT = sp(ANT_C, {top: 'This QB has [no respect] for his autograph', topEmoji: '1f480', hookText: 'NO [RESPECT]', hookSeat: 'M', arrowAt: 10700,
  segs: [[10580, 27520]], tension: 15000, flash: [15000, 'yellow'], fix: {goaded: 'goated'},
  sfx: (at) => [open(at, 10580, 'awk'), ...popSfx(at, P_ANT), riser(at, 15000), sfx('g-anime-wow-sound-effect', at(15000), 0.4, 1800)],
  cta: 'Whose autograph is the worst?'}, P_ANT);

// 2) "What would be your dream foursome on the golf course?" → "you got to throw Jesus in there"
const JESUS = sp(JESUS_C, {top: 'We asked Trevor his dream golf foursome… [pick #1] is wild', topEmoji: '26f3', hookText: 'DREAM [FOURSOME]?', hookSeat: 'M', arrowAt: 11400,
  segs: [[11280, 17000], [19020, 23000], [26500, 37200]], tension: 32200, flash: [32200, 'yellow'],
  sfx: (at) => [open(at, 11280, 'ding'), riser(at, 32200), sfx('g-anime-wow-sound-effect', at(32200), 0.4, 1800)],
  cta: 'Who is in YOUR dream foursome?'});

// 3) "I've had this in my PC for four years." → Tiger game-worn patch auto → "that's for me?"
const P_TIGER = [pop('tiger', 84100, 'R', 1400)];
const TIGER = sp(TIGER_C, {top: 'He kept this [Tiger] card for 4 years… then gave it away', topEmoji: '1f633', hookText: '4 YEARS IN HIS [PC]', hookSeat: 'M', arrowAt: 82100,
  segs: [[82020, 91260], [97600, 108380]], tension: 84100, flash: [84100, 'green'],
  sfx: (at) => [open(at, 82020, 'ding'), ...popSfx(at, P_TIGER), sfx('g-money-sfx', at(84200), 0.32, 1200), sfx('g-anime-wow-sound-effect', at(105600), 0.38, 1800)],
  cta: 'Would you give this card away?'}, P_TIGER);

// 4) "So look, I actually brought you a gift." → a signed ticket from Trevor's OWN national championship
const GIFT = sp(GIFT_C, {top: 'He brought Trevor a gift… it was [Trevor]', topEmoji: '1f480', hookText: 'A GIFT FOR [TREVOR]', hookSeat: 'M', arrowAt: 9900,
  segs: [[9800, 15580], [21540, 33420]], tension: 21540, flash: [21600, 'yellow'],
  sfx: (at) => [open(at, 9800, 'awk'), riser(at, 21540), sfx('g-anime-wow-sound-effect', at(21600), 0.4, 1800), sfx('g-correct-sfx', at(30500), 0.3, 1200)],
  cta: 'Would you gift a player his own auto?'});

// 5) "I bought this one for 10. If you hold it, now it's 20." → a 1-of-1 NFL could be $500K to a million
const FLIP = sp(FLIP_C, {top: 'He bought it for [$10]… wait till he prices the 1-of-1', topEmoji: '1f4b0', hookText: 'BOUGHT FOR [10]', hookSeat: 'L', arrowAt: 1900,
  segs: [[1760, 4900], [70060, 84000]], tension: 77100, flash: [77100, 'green'],
  intro: {dur: 2600, overlay: true, render: (o) => <OverlayDrop o={o} a={150} title="CARDS = STOCKS?" from={['BOUGHT', '$10']} to={['NOW', '$20']} />},
  sfx: (at) => [open(at, 1760, 'ding'), sfx('g-money-sfx', at(4100), 0.3, 1200), riser(at, 77100), sfx('g-anime-wow-sound-effect', at(77100), 0.4, 1800)],
  cta: "What's your best card flip?"});

// 6) "Your coaches only want to do rollouts to your right." → he trained left → "best QB I've ever seen"
const LEFTY = sp(LEFTY_C, {top: 'Every coach made him roll [right]… so he did this', topEmoji: '1f92f', hookText: 'ONLY ROLL [RIGHT]?', hookSeat: 'M', arrowAt: 24200,
  segs: [[24080, 33850], [44820, 53100]], tension: 46700, flash: [46700, 'yellow'],
  sfx: (at) => [open(at, 24080, 'ding'), riser(at, 46700), sfx('g-anime-wow-sound-effect', at(46700), 0.38, 1800), sfx('g-ding-sfx', at(50800), 0.26, 1200)],
  cta: 'Lefty rollout or righty rollout?'});

// 7) "Do you think if we gave you a celly right now, you'd throw it up?" → the PSA 10 celly
const CELLY = sp(CELLY_C, {top: 'We gave an NFL QB a touchdown celly… would he [do it]?', topEmoji: '1f602', hookText: 'A [CELLY] FOR TREVOR', hookSeat: 'M', arrowAt: 4100,
  segs: [[3960, 9000], [15660, 32280]], tension: 25500, flash: [25500, 'green'],
  sfx: (at) => [open(at, 3960, 'awk'), riser(at, 25500), sfx('g-correct-sfx', at(25500), 0.34, 1200), sfx('g-anime-wow-sound-effect', at(31900), 0.36, 1800)],
  cta: 'Should he do the PSA 10 celly?'});

// 8) "Do you have a guy you look up to?" → "He was one of them" (Peyton) → called him when his rookie year went bad
const P_PEY = [pop('peyton', 25600, 'R', 1400)];
const PEYTON = sp(PEYTON_C, {top: 'Every QB needs someone to call… his is a [legend]', topEmoji: '1f410', hookText: 'WHO DOES HE [CALL]?', hookSeat: 'M', arrowAt: 20600,
  segs: [[20540, 26400], [37620, 51700]], tension: 25600, flash: [25600, 'yellow'],
  sfx: (at) => [open(at, 20540, 'ding'), ...popSfx(at, P_PEY), riser(at, 25600), sfx('g-anime-wow-sound-effect', at(25650), 0.38, 1800)],
  cta: 'Who would YOU call?'}, P_PEY);

// 9) "I heard you say Liam Coen has taught you more…" → "Was that true?" → "Yeah, definitely."
const P_COEN = [pop('coen', 6700, 'R', 1300)];
const COEN = sp(COEN_C, {top: 'He said one coach taught him more than his [whole career]', topEmoji: '1f92f', hookText: 'ONE COACH [CHANGED] IT', hookSeat: 'M', arrowAt: 4800,
  segs: [[4720, 23520]], tension: 18300, flash: [18300, 'green'],
  sfx: (at) => [open(at, 4720, 'ding'), ...popSfx(at, P_COEN), riser(at, 18300), sfx('g-correct-sfx', at(18300), 0.32, 1200)],
  cta: 'Best coach-QB duo in the league?'}, P_COEN);

// 10) "Josh Allen, true gold." → not that Josh Allen: "the real Josh Hines-Allen before he changed his name"
const P_JOSH = [pop('josh_allen', 12600, 'L'), pop('hines_allen', 22800, 'R', 1500)];
const JOSH = sp(JOSH_C, {top: 'He pulled Josh Allen in [true gold]… but wait for the name', topEmoji: '1f480', hookText: '[TRUE GOLD] JOSH ALLEN', hookSeat: 'M', arrowAt: 10700,
  segs: [[10600, 25800]], tension: 22800, flash: [22800, 'green'],
  sfx: (at) => [open(at, 10600, 'ding'), ...popSfx(at, P_JOSH), riser(at, 22800), sfx('g-akward-sfx', at(24800), 0.3, 1200)],
  cta: 'Did you know he changed his name?'}, P_JOSH);

// 11) "The other team's cheering more than the Jags here" → Traveling Trevors vs Rogers Realm
const ROGERS = sp(ROGERS_C, {top: 'The other team was cheering [louder] than the Jags', topEmoji: '1f633', hookText: '[LOUDER] THAN THE JAGS', hookSeat: 'W', arrowAt: 200,
  segs: [[0, 20500]], tension: 13600, flash: [13600, 'red'],
  sfx: (at) => [open(at, 0, 'awk'), riser(at, 13600), sfx('g-fahhh-sfx', at(13600), 0.34, 1800)],
  cta: 'Loudest away crowd you have seen?'});

// 12) "Dan Marino. Where is he all time for you? Top 10?" → "He could rip it" → next card: "Ew. Put it away."
const MARINO = sp(MARINO_C, {top: 'Is Dan Marino [top 10] all time? Then they pulled this', topEmoji: '1f480', hookText: 'MARINO [TOP 10]?', hookSeat: 'M', arrowAt: 62200,
  segs: [[62060, 73700], [75720, 83400]], tension: 78200, flash: [78200, 'red'],
  sfx: (at) => [open(at, 62060, 'ding'), sfx('g-correct-sfx', at(67000), 0.3, 1200), riser(at, 78200), sfx('g-akward-sfx', at(78200), 0.34, 1300)],
  cta: 'Is Marino top 10 all time?'});

const C = {Ant: ANT, Jesus: JESUS, Tiger: TIGER, Gift: GIFT, Flip: FLIP, Lefty: LEFTY, Celly: CELLY, Peyton: PEYTON, Coen: COEN, Josh: JOSH, Rogers: ROGERS, Marino: MARINO};
export const B50 = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C, () => React.ReactElement>;
export const B50_MS = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, v.total])) as Record<keyof typeof C, number>;
