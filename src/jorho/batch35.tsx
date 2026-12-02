// BATCH 35 (2026-12-02) — batch 34 clips 3–10 RESTRUCTURED (user: "they lack a hook and they reveal too early … the reveal needs to be
// before interest falls and right where tension is highest … more stimulation throughout … something new every few moments, not over-stim").
// Shape (NBA GOAT engine): HOOK = the question / setup (no answer) → BUILD (context, guesses, a ??? diagram, a ring on whoever matters,
// cut-outs, emoji captions, sfx every ~2 s) → TENSION (WAIT FOR IT, push-in, heartbeat) → REVEAL at ~70–85 % → short reaction → end prompt.
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {sfx} from '../e3/kit';
import {AbsoluteFill} from 'remotion';
import {Foursome, Top10} from './batch20';
import {DT, Rw} from './batch26';
import {OverlayBars} from './graphs';
import {JESUS_C} from './batch27';
import {LEFTY_C, CLOSET_C} from './batch28';
import {REDEEM_C, TIGER_C, JOSH_C, MARINO_C} from './batch31';
import {WHACK_C} from './batch27';

type At = (s: number) => number;
const re = (c: Cfg, x: Partial<Cfg>) => make({...c, fast: true, ...x});
const B_FOUR = (o: number) => <Foursome o={o} jesusAt={1e9} tigerAt={1e9} />;
const B_CL = (o: number, at: At) => <><DT t="1-OF-1 VALUE" />
  <Rw o={o} at={at(74000)} i={0} label="CLEMSON 1/1: ~$2,000" ok /><Rw o={o} at={at(75000)} i={1} label="NFL 1/1: ???" hl /></>;
const B_RED = (o: number, at: At) => <><DT t="WHY A REDEMPTION?" />
  <Rw o={o} at={at(17440)} i={0} label="PLAYER SIGNS LATE" ok={false} /><Rw o={o} at={at(19940)} i={1} label="YOU GET AN IOU CARD" ok={false} hl /></>;
const B_TIG = (o: number, at: At) => <><DT t="WHAT'S INSIDE" />
  <Rw o={o} at={at(99840)} i={0} label="GAME-WORN SHIRT" ok /><Rw o={o} at={at(100980)} i={1} label="LAUNDRY TAG" ok />
  <Rw o={o} at={at(101700)} i={2} label="GLOVE" ok /><Rw o={o} at={at(102060)} i={3} label="CAP" ok hl /></>;
const B_TOPA = (o: number, at: At) => <AbsoluteFill style={{transform: 'translateY(40px) scale(0.95)'}}><Top10 o={o} checkAt={at(65560)} /></AbsoluteFill>;
const B_LEFT2 = (o: number, at: At) => <><DT t="ROLLOUTS" />
  <Rw o={o} at={at(34440)} i={0} label="COACHES: ROLL RIGHT" ok={false} /><Rw o={o} at={at(35540)} i={1} label="TREVOR: ???" hl /></>;
const B_WH = (o: number, at: At) => <><DT t="TREVOR'S REVIEW" />
  <Rw o={o} at={at(78000)} i={0} label="VIDEO 1: ???" hl /><Rw o={o} at={at(78700)} i={1} label="VIDEO 2: ???" hl /></>;

// 3 · Jesus: Q → "need a week to think" (empty foursome) → JESUS (reveal) → reaction → Tiger
const JESUS = re(JESUS_C, {revealText: 'JESUS', top: "Trevor drafted his dream golf group like it's [2K]", hookText: 'HIS DREAM [FOURSOME]?', hookSeat: 'L',
  segs: [[11280, 13800], [16860, 19700], [23760, 28500], [32240, 34200], [34780, 37400]] /* QC: end on the Jesus reaction (reveal ~74 %) */,
  shots: [[11280, 'L'], [16860, 'L', 1.06], [23760, 'M'], [32240, 'M', 1.1], [34780, 'L']],
  boards: [{a: 23760, b: 26900, render: B_FOUR}], points: [[23760, 'M', 'THINKING…']],
  tension: 33460, openLoop: 'Guess who he picks first…', cta: "Who's in YOUR dream foursome?",
  sfx: (at) => [sfx('g-sudden-suspense-sound-effect', at(23760), 0.28, 1400), sfx('g-anime-wow-sound-effect', at(33460), 0.4, 1800), sfx('bass-boosted-vine-boom', at(36500), 0.28, 1200), sfx('g-ding-sfx', at(48000), 0.26, 1200)]});
// 4 · Lefty: "is it God-given?" → worked on it as a kid → coaches only roll right → he hated it → threw left → REVEAL "better moving left" → "best QB I've ever seen"
const LEFTY = re(LEFTY_C, {revealText: 'LEFT', top: 'Trevor unlocked a [Madden] ability as a kid', hookText: 'IS IT [GOD-GIVEN]?', hookSeat: 'L',
  segs: [[1760, 5950], [11260, 13500], [26600, 29000], [32100, 33300], [33860, 39000], [47920, 50600], [50840, 52800]],
  shots: [[1760, 'L'], [3700, 'L', 1.08], [11260, 'M'], [26600, 'M', 1.06], [32100, 'M', 1.1], [33860, 'M'], [47920, 'M', 1.1], [50840, 'L', 1.06]],
  boards: [{a: 33860, b: 37400, render: B_LEFT2}], points: [[11400, 'M', 'TREVOR AS A KID']],
  tension: 47920, openLoop: 'Wait for his secret…', cta: 'Can you throw on the run?',
  sfx: (at) => [sfx('g-akward-sfx', at(32800), 0.3, 1500), sfx('g-anime-wow-sound-effect', at(48840), 0.4, 1800), sfx('bass-boosted-vine-boom', at(51080), 0.3, 1200)]});
// 5 · Tiger: "I got you a bunch of gifts" → 4 years in his PC → TIGER → what's inside (board) → REVEAL "That's for me? Yes, for you"
const TIGER = re(TIGER_C, {revealText: 'FOR YOU', top: 'This card is rarer than a [PS5] in 2020', hookText: '4 YEARS IN HIS [COLLECTION]…', hookSeat: 'L', arrowAt: 86200,
  segs: [[82020, 86000], [86000, 91300], [97600, 102700], [103860, 108000]],
  shots: [[82020, 'L', 1.06], [86000, 'M', 1.08], [97600, 'W'], [103860, 'M', 1.1]] /* QC r2: Grant talks 97.6–102.7 → wide */,
  boards: [{a: 99600, b: 103100, render: B_TIG}], points: [],
  tension: 105600, openLoop: "Wait till you see what's inside", cta: 'Would you give this card away?',
  sfx: (at) => [sfx('g-sudden-suspense-sound-effect', at(82020), 0.28, 1400), sfx('g-anime-wow-sound-effect', at(86120), 0.36, 1800), sfx('cha-ching', at(91060), 0.28, 900), sfx('g-ding-sfx', at(107800), 0.26, 1200)]});
// 6 · Josh: "is that gold?" → teal? → a glove → JOSH ALLEN true gold → wait… → REVEAL "not rookie Josh Allen — the real Josh Hines-Allen"
const JOSH = re(JOSH_C, {revealText: 'HINES-ALLEN', top: 'This true gold card has a [secret]', hookText: 'IS THAT [GOLD]?!', hookSeat: 'W',
  segs: [[1660, 4300], [4300, 8000], [8180, 12100], [12580, 15000], [18120, 25500]],
  shots: [[1660, 'W'], [5300, 'M', 1.06], [8180, 'W'], [12580, 'W', 1.06], [18120, 'W'], [22360, 'W', 1.1]],
  boards: [], cutout: {src: 22360, file: 'img/jorho/hines_allen.png', x: 880, y: 520, size: 300, dur: 2900}, fix: {heinz: 'Hines', Heinz: 'Hines'}, points: [[4400, 'M', 'TREVOR']],
  tension: 19140, openLoop: "Something's off with this card…", cta: 'Did you know he changed his name?',
  sfx: (at) => [sfx('g-sudden-suspense-sound-effect', at(5360), 0.26, 1400), sfx('g-anime-wow-sound-effect', at(12580), 0.36, 1800), sfx('g-akward-sfx', at(22800), 0.32, 1500)]});
// 7 · Closet: graph hook → "you've never had signed jerseys at your house?" → closet → 1-of-1 Clemson ~$2,000 vs NFL ??? → REVEAL "$500 to a million"
const CLOSET = re(CLOSET_C, {revealText: '$1 MILLION', top: 'Guess what his NFL 1-of-1 is [worth]', hookText: '1 CARD = [???]', hookSeat: 'L',
  segs: [[48000, 53000], [59380, 64600], [70060, 77500], [77640, 81500]],
  shots: [[48000, 'L'], [50860, 'M'], [59380, 'M', 1.06], [70060, 'L'], [74000, 'L', 1.06], [77640, 'L', 1.1], [79500, 'W']],
  intro: {dur: 2400, overlay: true, render: (o) => <OverlayBars o={o} a={150} title="1-OF-1 CARD VALUE" bars={[['CLEMSON 1/1', 20000, '~$2,000', '#FF9F43'], ['NFL 1/1', 1000000, '???', '#7CFC00']]} max={1000000} />},
  boards: [{a: 72660, b: 76100, render: B_CL}], points: [[59500, 'M', 'HIS CLOSET']],
  tension: 78700, openLoop: 'Wait for the NFL number…', cta: 'Sell it or keep it forever?',
  sfx: (at) => [sfx('g-sudden-suspense-sound-effect', at(70060), 0.26, 1400), sfx('cha-ching', at(76240), 0.28, 900), sfx('g-anime-wow-sound-effect', at(80420), 0.4, 1800)]});
// 8 · Redeem: "why do you have to redeem it?" → players sign late → the hobby hates it → REVEAL "this box had your most expensive sale ever"
const REDEEM = re(REDEEM_C, {revealText: 'BIGGEST SALE EVER', hookText: 'WHY DID HIS CARD COME [LATE]?', hookSeat: 'M',
  segs: [[7020, 9600], [9660, 13000], [17160, 23900], [28120, 32900, 1800]] /* QC r2: hold the reaction 1.8 s → reveal ~85 %, end prompt completes */,
  shots: [[7020, 'M'], [9660, 'L'], [11300, 'M'], [17160, 'L'], [21000, 'L', 1.06], [24180, 'L'], [28120, 'L'], [31280, 'M', 1.1]],
  boards: [{a: 17160, b: 20660, render: B_RED}], points: [[9700, 'L', 'THE EXPERT']],
  tension: 31640, openLoop: 'The last line changes everything', cta: 'Ever waited months on a redemption?',
  sfx: (at) => [sfx('g-sudden-suspense-sound-effect', at(17160), 0.28, 1400), sfx('g-akward-sfx', at(25940), 0.3, 1500), sfx('g-anime-wow-sound-effect', at(31920), 0.4, 1800)]});
// 9 · Marino: "Dan Marino… top 10 for you?" → the pulls before it (empty top-10 list) → REVEAL "gotta be" → "he could rip it"
const MARINO = re(MARINO_C, {top: 'Is Dan Marino a top 10 QB [all time]?', revealText: 'GOTTA BE', hookText: 'TOP 10 [ALL TIME]?', hookSeat: 'W',
  segs: [[62060, 64900], [50040, 60000], [65260, 71000]],
  shots: [[62060, 'W', 1.06], [53440, 'W'], [56080, 'W', 1.06], [65260, 'W', 1.1], [67020, 'W'], [69700, 'W', 1.08]],
  boards: [],
  tension: 65260, openLoop: "Wait for Trevor's answer…", cta: 'Is Marino top 10 all time?',
  sfx: (at) => [sfx('g-sudden-suspense-sound-effect', at(53440), 0.26, 1400), sfx('g-anime-wow-sound-effect', at(65360), 0.38, 1800), sfx('bass-boosted-vine-boom', at(70480), 0.28, 1200)]});
// 10 · Whack: "how much do you know of us?" → "I follow you guys" → algorithm → "what did you think?" → REVEAL "these guys are whacked" → "pretty funny"
const WHACK = re(WHACK_C, {revealText: 'WHACKED', top: 'These fans dress as Trevor at every game… then he [reviews] them', hookText: 'TREVOR WATCHES THEIR [VIDEOS]?!', hookSeat: 'L', flash: [83080, 'yellow'],
  segs: [[61120, 62800], [64320, 66700], [67100, 71400], [72480, 77300], [77860, 83400], [91660, 93700], [97140, 98350]],
  shots: [[61120, 'L'], [64320, 'M'], [67100, 'M', 1.06], [72480, 'L'], [77860, 'M'], [82600, 'M', 1.12], [91660, 'M'], [97140, 'M', 1.06]],
  boards: [{a: 77860, b: 81300, render: B_WH}], points: [[64400, 'M', 'HE FOLLOWS THEM']],
  tension: 83080, openLoop: 'Wait for his honest review…', cta: 'Would you watch the Traveling Trevors?',
  sfx: (at) => [sfx('g-sudden-suspense-sound-effect', at(72480), 0.26, 1400), sfx('bass-boosted-vine-boom', at(83080), 0.32, 1200), sfx('g-ding-sfx', at(98060), 0.26, 1200)]});

const C8 = {Jesus: JESUS, Lefty: LEFTY, Tiger: TIGER, Josh: JOSH, Closet: CLOSET, Redeem: REDEEM, Marino: MARINO, Whack: WHACK};
export const B35 = Object.fromEntries(Object.entries(C8).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C8, () => React.ReactElement>;
export const B35_MS = Object.fromEntries(Object.entries(C8).map(([k, v]) => [k, v.total])) as Record<keyof typeof C8, number>;
