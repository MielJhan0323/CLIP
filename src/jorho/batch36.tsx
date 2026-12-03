// BATCH 36 (2026-12-03, "15 more byb edits high virality … add everything we have learned"): every clip follows the BYB master
// playbook (vault/02 Style Guide/video reference (client)/BYB master playbook.md): QUESTION hook (no answer) → build (clues, ??? boards,
// labelled rings, cut-outs, emoji captions, SFX every ~2 s) → WAIT FOR IT tension → reveal at ~65–87 % + colour flash + REVEAL STAMP →
// short reaction → typed end prompt. Newspaper word-lock on 3/15 (GOAT always + RPA + pre-snap); formal opening graph on Fields & Patch;
// ~2/3 gaming top lines; camera on whoever has the mic (wide where unsure).
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {sfx} from '../e3/kit';
import {HC} from './hi';
import {Ticket} from './batch20';
import {DT, Rw, keep, B_GOAT, PACKS_C, GOAT_C, ANT_C} from './batch26';
import {GIFT_C, CELLY_C, EW_C} from './batch27';
import {PEYTON_C, ROGERS_C, COLTS_C, PLAYBOOK_C} from './batch28';
import {PATCH_C, RPA_C, PEN_C, FIELDS_C} from './batch31';
import {OverlayDrop, OverlayBars} from './graphs';
import psW from '../plans/data/v_presnap.words.json';
import psT from '../plans/data/v_presnap.seats.json';

type At = (s: number) => number;
type Raw = {text: string; startMs: number; endMs: number}[];
const re = (c: Cfg, x: Partial<Cfg>) => make({...c, fast: true, ...x});
const rows = (title: string, r: [number, string, boolean | undefined, boolean?][]) => (o: number, at: At) => <><DT t={title} />
  {r.map(([s, label, ok, hl], i) => <Rw key={i} o={o} at={at(s)} i={i} label={label} ok={ok} hl={hl} />)}</>;

// 1 · GOAT (newspaper "NBA GOAT?" always on GOAT)
const GOAT = re(GOAT_C, {top: 'His NBA GOAT pick broke the [whole table]', hookText: 'WHO IS HIS [NBA GOAT]?', hookSeat: 'L',
  segs: [[2180, 4300], [4400, 5600], [5660, 7100], [7100, 13200], [13240, 15100], [15500, 18400]],
  shots: [[2180, 'L'], [4400, 'M'], [5660, 'L'], [7100, 'M', 1.04], [10500, 'M', 1.08], [13240, 'M', 1.12], [15500, 'L'], [17200, 'M', 1.06]],
  paper: {a: 4400, b: 5600, word: 'NBA GOAT?'}, boards: [{a: 8000, b: 11500, render: B_GOAT}],
  tension: 13840, revealText: 'DELLAVEDOVA', openLoop: 'Guess his answer…', cta: "Who's YOUR NBA GOAT?"});
// 2 · RPA guess (newspaper "TRUE RPA")
const RPA = re(RPA_C, {top: 'The $20K card everyone chases… [guess who]', hookText: "WHO'S ON THE [$20K] CARD?", hookSeat: 'W',
  segs: [[119440, 121200], [95580, 98000], [103080, 105400], [111760, 113400], [121200, 123700], [124480, 128200]],
  shots: [[119440, 'W', 1.06], [95580, 'W'], [103080, 'W', 1.06], [111760, 'W'], [121200, 'W', 1.1], [124480, 'W']],
  paper: {a: 96700, b: 98000, word: 'TRUE RPA'}, boards: [], points: [[111800, 'L', 'THE GUESS']],
  tension: 122120, revealText: 'JUSTIN FIELDS', openLoop: 'Guess who it is before the end', cta: 'Who did you think it was?'});
// 3 · Fields value crash (opening line graph)
const FIELDS = re(FIELDS_C, {top: 'This card went from [26 PS5 Pros] to this', hookText: 'IT WAS WORTH [$20,000]', hookSeat: 'W',
  raw: keep(FIELDS_C.raw, [[129300, 131400]]),
  segs: [[124480, 128460], [103080, 105400], [112020, 114100], [119440, 123700], [128660, 132700, 1500]],
  shots: [[124480, 'W', 1.06], [103080, 'W'], [112020, 'W', 1.06], [119440, 'W'], [122120, 'W', 1.1], [128660, 'W', 1.12]],
  intro: {dur: 2400, overlay: true, render: (o) => <OverlayDrop o={o} a={150} title="JUSTIN FIELDS TRUE RPA" from={['2021', '$20,000']} to={['NOW', '???']} />},
  boards: [], tension: 131440, revealText: '$500', openLoop: 'Guess what it is now…', cta: 'Would you have sold at $20K?'});
// 4 · Patch (opening bar graph)
const PATCH = re(PATCH_C, {top: 'One patch = [20 PS5 Pros]. Guess the other', hookText: '$15K… OR [???]', hookSeat: 'W',
  segs: [[0, 3700], [9800, 15400], [4059, 7300], [7500, 9700, 1500]],
  shots: [[0, 'W', 1.06], [9800, 'W'], [12800, 'W', 1.08], [4059, 'W'], [7500, 'W', 1.12]],
  intro: {dur: 2400, overlay: true, render: (o) => <OverlayBars o={o} a={150} title="SAME CARD, DIFFERENT PATCH" bars={[['PLAIN PATCH', 900, '???', '#BBBBBB'], ['NICE PATCH', 15000, '$15,000+', '#7CFC00']]} max={15000} />},
  boards: [], tension: 8500, revealText: 'A NAPKIN', openLoop: 'One of these is worth $15K…', cta: 'Which patch would you rather pull?'});
// 5 · Packs
const PACKS = re(PACKS_C, {top: "Ripping packs like it's [GTA 6] release day", hookText: "WHAT'S IN THE [T-LAW PACK]?", hookSeat: 'L',
  arrowAt: 22000, segs: [[6060, 9400], [2620, 6060], [15660, 17100], [17280, 22000], [22680, 25000]],
  shots: [[6060, 'L'], [2620, 'L', 1.06], [15660, 'L'], [17280, 'L', 1.08], [20800, 'M', 1.1], [22680, 'L']],
  boards: [{a: 2700, b: 6000, render: rows('BACKYARD PACKS', [[3500, 'RIP IT ONLINE', true], [4600, 'SHIPPED TO YOUR HOUSE', true], [5600, 'EVERY CARD = ???', undefined, true]])}],
  tension: 20800, revealText: 'ALL TREVOR', openLoop: "Wait for what's inside…", cta: 'Would you rip a Trevor-only pack?'});
// 6 · Ant
const ANT = re(ANT_C, {top: "Bro's autograph has lower resolution than a [PS1] game", hookText: 'SOME PLAYERS HAVE [NO RESPECT]', hookSeat: 'L',
  segs: [[9300, 12000], [20520, 25000], [12240, 14700], [14980, 16300], [16960, 20000, 1200]],
  shots: [[9300, 'L'], [20520, 'L', 1.06], [12240, 'L', 1.08], [14980, 'L', 1.12], [16960, 'W']],
  boards: [{a: 21000, b: 24500, render: rows('AUTOGRAPH CHECK', [[21200, "TREVOR: SAME EVERY TIME", true], [22800, "RICHARDSON: ???", undefined, true]])}],
  cutout: {src: 12800, file: 'img/jorho/richardson.png', x: 820, y: 620, size: 360, dur: 1200},
  tension: 16060, revealText: 'AN ANT', openLoop: 'Wait for the roast…', cta: 'Rate his autograph 1 to 10'});
// 7 · Celly
const CELLY = re(CELLY_C, {top: 'This celly would go harder than any [Madden] TD', hookText: 'TREVOR NEEDS A [CELLY]', hookSeat: 'L',
  segs: [[3960, 8000], [12960, 15200], [20840, 25300], [25500, 29000], [30000, 32300]],
  shots: [[3960, 'L'], [6000, 'M'], [12960, 'M', 1.06], [20840, 'L'], [25500, 'L', 1.1], [29400, 'M']],
  boards: [{a: 20840, b: 24300, render: rows('THE IDEA', [[21000, 'NO CHOREOGRAPHY', true], [22400, 'SOMETHING EASY', true], [23600, 'THE CELLY = ???', undefined, true]])}],
  tension: 27580, revealText: '10! 10! 10!', openLoop: 'Wait for the celly…', cta: 'Should Trevor do this celly?'});
// 8 · Ew
const EW = re(EW_C, {top: "Trevor looked at this card like it's a [PS4] in 2026", hookText: 'TREVOR REACTS TO [THIS] CARD', hookSeat: 'W',
  segs: [[73380, 76100], [50040, 53440], [53440, 60000], [77100, 82400], [83540, 85400]],
  shots: [[73380, 'W', 1.06], [50040, 'W'], [53440, 'W', 1.06], [56080, 'W', 1.1], [77100, 'W', 1.1], [80300, 'W']],
  boards: [],
  tension: 78180, revealText: 'EW', openLoop: 'Wait for his face…', cta: 'What card makes YOU say ew?'});
// 9 · Gift (riddle build → the ticket)
const GIFT = re(GIFT_C, {top: 'What he gifted Trevor is [wild]', hookText: 'HE BROUGHT TREVOR [A GIFT]', hookSeat: 'W', hi: {gift: [HC.green, '1f381'], ticket: [HC.yellow, '1f39f'], championship: HC.yellow, national: HC.yellow, mvp: HC.cyan, signature: [HC.cyan, '270d'], thank: HC.green},
  segs: [[9800, 12000], [12300, 13800], [17520, 20500], [21540, 27900], [30480, 33300, 600]],
  shots: [[9800, 'W'], [12300, 'L', 1.06], [17520, 'W'], [21540, 'L', 1.08], [24400, 'M'], [30480, 'M', 1.1]],
  points: [[17600, 'M', 'TREVOR']],
  boards: [{a: 25800, b: 27900, render: (o, at) => <Ticket o={o} a={at(25800)} signAt={at(27200)} />}],
  tension: 24540, revealText: 'HIS OWN NATTY TICKET', openLoop: 'What could it be?…', cta: 'Would you gift a player their own card?'});
// 10 · Pen (who told him?)
const PEN = re(PEN_C, {top: "Trevor's autograph has [Madden] 99 consistency", hookText: 'WHO TOLD HIM [THAT]?', hookSeat: 'M',
  segs: [[27900, 29400], [9300, 11420], [20520, 25000], [25500, 27200], [30960, 33000], [35880, 39600]],
  shots: [[27900, 'M', 1.06], [9300, 'L'], [20520, 'L'], [25500, 'L', 1.06], [30960, 'M', 1.1], [35880, 'M']],
  boards: [{a: 21000, b: 24500, render: rows('AUTOGRAPH CHECK', [[21200, 'SAME EVERY TIME', true], [22800, 'WHO TAUGHT HIM? ???', undefined, true]])}],
  tension: 31360, revealText: 'PEYTON MANNING', openLoop: 'Guess who told him…', cta: "Rate Trevor's signature 1 to 10"});
// 11 · Peyton (who does he call?)
const PEYTON = re(PEYTON_C, {cutout: {src: 1700, file: 'img/jorho/peyton.png', x: 820, y: 620, size: 380, dur: 1400}, top: 'Trevor has a [Madden] legend on speed dial', hookText: 'WHO DOES HE [CALL]?', hookSeat: 'L',
  segs: [[20540, 24900], [26480, 29000], [38120, 42800], [43760, 49600], [1600, 2200], [50960, 53800]],
  shots: [[20540, 'L'], [26480, 'M'], [38120, 'M', 1.06], [43760, 'M', 1.1], [1600, 'M', 1.12], [50960, 'M']],
  boards: [{a: 44000, b: 47500, render: rows('THE CLUES', [[44200, 'HAD A ROUGH START', true], [45400, 'PLAYED IN INDY', true], [46600, 'LED LEAGUE IN INTs', true]])}],
  tension: 1680, revealText: 'PEYTON MANNING', openLoop: 'Guess who it is…', cta: 'Who would YOU call?'});
// 12 · Colts joke
const COLTS = re(COLTS_C, {top: 'They invited Trevor back… then said [THIS]', hookText: 'WOULD TREVOR [COME BACK]?', hookSeat: 'W',
  srcPad: 30, segs: [[3660, 5600], [5600, 9100], [9860, 11500], [12440, 14700], [15420, 19000], [19160, 20900, 2400]],
  shots: [[3660, 'W'], [5000, 'M', 1.06], [9860, 'W'], [12440, 'W'], [14260, 'M', 1.06], [19160, 'W', 1.1]],
  boards: [], points: [[12500, 'M', 'TREVOR']],
  tension: 20620, revealText: 'THE COLTS?!', openLoop: 'Wait for the last line…', cta: 'Would Trevor ever go to the Colts?'});
// 13 · Pre-snap (newspaper "BEFORE THE SNAP")
const PRESNAP = make({src: 'b3/v_presnap.mp4', track: psT as never, raw: psW as Raw, wideX: 900, fast: true, music: 'pixy-legacy.mp3', from: 0, arrowAt: 13200, mark: 'arrow',
  top: "Does an NFL QB know who's open [before the snap]?", hookText: 'DOES HE KNOW [BEFORE THE SNAP]?', hookSeat: 'L',
  segs: [[1720, 5600], [5820, 9000], [28260, 32300], [18880, 22900], [13160, 18200]],
  shots: [[1720, 'L'], [5820, 'L', 1.06], [28260, 'M'], [18880, 'M', 1.08], [13160, 'M', 1.12]],
  paper: {a: 5820, b: 7300, word: 'BEFORE THE SNAP'},
  hi: {open: [HC.green, '1f440'], '50': HC.yellow, '65': HC.yellow, '70': HC.yellow, '15': HC.red, coverage: HC.cyan, tricks: [HC.red, '1f92f'], there: HC.red, here: HC.green},
  sfx: (at) => [sfx('g-sudden-suspense-sound-effect', at(28260), 0.28, 1400), sfx('g-akward-sfx', at(22700), 0.32, 1500), sfx('g-anime-wow-sound-effect', at(13820), 0.38, 1800)],
  boards: [], v3: {push: true, musicGain: 1.8, musicFloor: 0.6},
  tension: 13820, revealText: '50-65%', openLoop: 'Guess the percentage…', cta: 'Could you read a defense pre-snap?'});
// 14 · Playbook
const PLAYBOOK = re(PLAYBOOK_C, {top: "Trevor's playbook makes [Madden] look easy", hookText: 'HOW MANY [NEW PLAYS]?', hookSeat: 'L',
  segs: [[0, 2600], [14260, 18000], [36840, 42900], [49220, 54900, 1500]],
  shots: [[0, 'L'], [14260, 'M'], [36840, 'M', 1.08], [39500, 'M'], [49220, 'M', 1.1]], points: [[36900, 'M', 'THE QB']],
  boards: [{a: 14300, b: 17500, render: rows('THE PLAYBOOK', [[14700, 'INSTALLED: HUNDREDS', true], [16500, 'NEW EACH WEEK: ???', undefined, true]])}],
  tension: 52580, revealText: '8-10 A WEEK', openLoop: 'Wait for the number…', cta: 'Could you learn 10 new plays a week?'});
// 15 · Rogers Realm
const ROGERS = re(ROGERS_C, {top: "The Traveling Trevors' next rival is a [GTA 6] side mission", hookText: 'TRAVELING TREVORS VS [???]', hookSeat: 'W',
  segs: [[9200, 10600], [10600, 12460], [0, 6100], [17580, 20300], [12820, 15100], [15480, 17000], [22180, 24600]],
  shots: [[9200, 'W', 1.06], [0, 'W'], [17580, 'M'], [12820, 'W', 1.1], [15480, 'W'], [22180, 'W', 1.06]],
  boards: [],
  tension: 13580, revealText: 'BOX HIM?!', openLoop: 'Wait for his idea…', cta: 'Who wins: Trevors or Rogers Realm?'});

const C15 = {Goat: GOAT, Rpa: RPA, Fields: FIELDS, Patch: PATCH, Packs: PACKS, Ant: ANT, Celly: CELLY, Ew: EW, Gift: GIFT, Pen: PEN, Peyton: PEYTON, Colts: COLTS, Presnap: PRESNAP, Playbook: PLAYBOOK, Rogers: ROGERS};
export const B36 = Object.fromEntries(Object.entries(C15).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C15, () => React.ReactElement>;
export const B36_MS = Object.fromEntries(Object.entries(C15).map(([k, v]) => [k, v.total])) as Record<keyof typeof C15, number>;
