// BATCH 46/47 (2026-12-08): set 4 REDONE + sets 5–6 in the competitor-viral style (vault "Viral formula - competitor shorts (2026-12-08)"):
// ~15–19 s, frame 0 = lime flash + red-arrow TREVOR LAWRENCE tag, short top title with 💀, one tint flash on the key word, cutout / money rain on
// the money or name line, boards KEPT (text rows / graphs, no people-image rows), ends on a debate question. Normal speed (no SPEED).
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {sfx} from '../e3/kit';
import {DT, Rw, GOAT_C, MILLS_C} from './batch26';
import {JESUS_C, GIFT_C} from './batch27';
import {COEN_C, LEFTY_C, ROGERS_C} from './batch28';
import {PEN_C, FIELDS_C as FIELDS31_C, TIGER_C, JOSH_C, MARINO_C, RPA_C, REDEEM_C} from './batch31';
import {CLOSET_C} from './batch28';
import {Foursome} from './batch20';

type At = (s: number) => number;
const V = {push: true, musicGain: 1.8, musicFloor: 0.6, arrowStart: true, green: true};
const sp = (c: Cfg, x: Partial<Cfg>) => make({...c, fast: true, points: [], paper: undefined, intro: undefined, flash: undefined, v3: V, ...x, revealText: undefined /* user: pop-up reveal stamp = AI tell, banned */, edit: true, speed: true, clean: true});

const B_TELL = (o: number, at: At) => <><DT t="BEFORE THE SNAP" />
  <Rw o={o} at={at(79300)} i={0} label="THE MOTION" ok /><Rw o={o} at={at(80100)} i={1} label="THE FORMATION" ok /><Rw o={o} at={at(82100)} i={2} label="DEFENSE SHOWS IT" ok hl /></>;
const B_FOUND = (o: number, at: At) => <><DT t="HOW TREVOR FOUND THEM" />
  <Rw o={o} at={at(67900)} i={0} label="HE FOLLOWS THEM" ok /><Rw o={o} at={at(70800)} i={1} label="INSTAGRAM ALGORITHM" ok hl /></>;
const B_FOUR = (o: number) => <Foursome o={o} jesusAt={1e9} tigerAt={1e9} />;
const B_GOAT2 = (o: number, at: At) => <><DT t="THE NBA GOAT LIST" />
  <Rw o={o} at={at(5700)} i={0} label="JORDAN?" /><Rw o={o} at={at(6300)} i={1} label="LEBRON?" /><Rw o={o} at={at(6900)} i={2} label="KOBE?" />
  <Rw o={o} at={at(7600)} i={3} label="??? (TREVOR'S PICK)" hl /></>;

// ── SET 4 REDO ──
const TELLS = sp(COEN_C, {top: 'He reads the defense [before the snap]', topEmoji: '1f480', hookText: 'WHY IS HE [WIDE OPEN]?', hookSeat: 'M', arrowAt: 66600,
  segs: [[76400, 77600], [66500, 70600], [77700, 83200], [107600, 114100]],
  shots: [[66500, 'W'], [69000, 'M', 1.06], [77700, 'W'], [80000, 'M', 1.08], [107600, 'W'], [110000, 'M', 1.1]],
  cutout: {src: 66600, file: 'img/jorho/coen.png', x: 640, y: 760, size: 500, dur: 1600}, boards: [{a: 79000, b: 82600, render: B_TELL}],
  sfx: (at) => [sfx('g-anime-wow-sound-effect', at(66600), 0.36, 1800), sfx('g-ding-sfx', at(110100), 0.26, 1200)],
  tension: 108300, flash: [108300, 'green'], cta: 'Do you agree?'});
const FANS = sp(LEFTY_C, {top: 'Bro found his [superfans] online', topEmoji: '1f480', hookText: 'HOW DOES HE [KNOW] THEM?', hookSeat: 'M', arrowAt: 60300,
  segs: [[70000, 71800], [60100, 62900], [64300, 71800], [100000, 105300]],
  shots: [[60100, 'W'], [64300, 'M'], [67000, 'M', 1.06], [100000, 'W'], [102500, 'M', 1.08]],
  cutout: undefined, boards: [{a: 67900, b: 71400, render: B_FOUND}], sfx: (at) => [sfx('g-ding-sfx', at(70800), 0.26, 1200)],
  tension: 100000, flash: [100000, 'red'], cta: 'Would you go to a Jags game with them?'});
const STAP = sp(JESUS_C, {top: 'His 4th golfer is a [singer]', topEmoji: '1f480', hookText: "WHO'S HIS [FAVORITE] ARTIST?", hookSeat: 'M', arrowAt: 60400,
  segs: [[68800, 69900], [11280, 13800], [60400, 62300], [65900, 69900], [70100, 75900]], fix: {cablepton: 'Stapleton'},
  shots: [[11280, 'W'], [60400, 'L'], [65900, 'M'], [68000, 'M', 1.08], [70100, 'W'], [72000, 'M'], [74000, 'M', 1.06]],
  cutout: undefined, boards: [{a: 11280, b: 13800, render: B_FOUR}], sfx: (at) => [sfx('g-ding-sfx', at(72200), 0.26, 1200)],
  tension: 68800, flash: [68800, 'green'], cta: 'Who would YOU pick?'});

// ── SET 5 ──
const GOAT = sp(GOAT_C, {top: '6 words. Who is your [NBA GOAT]?', topEmoji: '1f480', hookText: 'HIS NBA [GOAT] IS…', boards: [{a: 5600, b: 9000, render: B_GOAT2}],
  flash: [15600, 'red'], cta: 'Who is YOUR NBA GOAT?'});
const MILLS = sp(MILLS_C, {top: 'Bro has [0 chill]', topEmoji: '1f480', flash: [6940, 'red'], cta: 'Who has the longer neck?'});
const ROGERS = sp(ROGERS_C, {top: 'Trevor vs [Rogers Realm] incoming', topEmoji: '1f480', segs: [[12820, 15100], [0, 4300], [9200, 17500], [22180, 25700]],
  shots: [[0, 'W'], [9200, 'W'], [12800, 'M', 1.06], [15000, 'W'], [22180, 'L', 1.06]], flash: [14720, 'red'], cta: 'Who wins this one?'});

// ── SET 6 ──
const GIFT = sp(GIFT_C, {top: 'Gifting Trevor… [Trevor]', topEmoji: '1f480', flash: [31860, 'green'], cta: 'Would you gift a player his own auto?'});
const PEN = sp(PEN_C, {top: "Peyton's advice on his [signature]", topEmoji: '1f480', flash: [31360, 'yellow'], cta: 'Rate this signature 1 to 10'});
const FIELDS = sp(FIELDS31_C, {top: 'Imagine pulling this for [$20,000]', topEmoji: '1f480', hookText: 'WHAT IS IT [NOW]?',
  segs: [[124480, 129400], [119440, 123700], [124480, 132600]], flash: [131440, 'red'], cta: 'Sell at $20K or hold?'});

const C4 = {Tells: TELLS, Fans: FANS, Stap: STAP};
const C56 = {Goat: GOAT, Mills: MILLS, Rogers: ROGERS, Gift: GIFT, Pen: PEN, Fields: FIELDS};
export const B46 = Object.fromEntries(Object.entries(C4).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C4, () => React.ReactElement>;
export const B46_MS = Object.fromEntries(Object.entries(C4).map(([k, v]) => [k, v.total])) as Record<keyof typeof C4, number>;
export const B47 = Object.fromEntries(Object.entries(C56).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C56, () => React.ReactElement>;
export const B47_MS = Object.fromEntries(Object.entries(C56).map(([k, v]) => [k, v.total])) as Record<keyof typeof C56, number>;

// ── SETS 7–8 (B48, 2026-12-08, same competitor-viral style as B47; boards kept) ──
const CLOSET = sp(CLOSET_C, {top: 'His 1-of-1 is worth [$1M]?', topEmoji: '1f480', flash: [80420, 'green'], cta: 'Would you sell it for a million?'});
const TIGER = sp(TIGER_C, {top: "Tiger's real [shirt] in a card", topEmoji: '1f480', flash: [91060, 'green'], cta: 'Would you give this card away?'});
const JOSH = sp(JOSH_C, {top: 'Wrong [Josh Allen] bro', topEmoji: '1f480', flash: [22800, 'yellow'], cta: 'Did you know he changed his name?'});
const MARINO = sp(MARINO_C, {top: 'Is Marino [top 10] all time?', topEmoji: '1f480', flash: [70480, 'red'], cta: 'Is Marino top 10 all time?'});
const RPA = sp(RPA_C, {top: '1 card everyone [chases]', topEmoji: '1f480', flash: [122120, 'yellow'], cta: 'Who did you think it was?'});
const REDEEM = sp(REDEEM_C, {top: 'Your big hit is an [IOU]', topEmoji: '1f480', flash: [31920, 'green'], cta: 'Ever waited months on a redemption?'});
const C78 = {Closet: CLOSET, Tiger: TIGER, Josh: JOSH, Marino: MARINO, Rpa: RPA, Redeem: REDEEM};
export const B48 = Object.fromEntries(Object.entries(C78).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C78, () => React.ReactElement>;
export const B48_MS = Object.fromEntries(Object.entries(C78).map(([k, v]) => [k, v.total])) as Record<keyof typeof C78, number>;
