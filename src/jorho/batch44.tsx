// BATCH 44 (2026-12-07, BYB sets 2–3 after b43 set 1): b43 recipe — NORMAL SPEED, every clip ≥ 15 s, early newspaper diagram,
// WAIT FOR IT → upright reveal stamp + colour flash, pointer ring + label, typed end question. Last 6 unused BYB moments.
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {sfx} from '../e3/kit';
import {PACKS_C, MILLS_C} from './batch26';
import {JESUS_C} from './batch27';
import {COEN_C} from './batch28';
import {PEN_C, JOSH_C} from './batch31';

const sp = (c: Cfg, x: Partial<Cfg>) => make({...c, fast: true, points: [], boards: [], paper: undefined, intro: undefined, flash: undefined, ...x, edit: true, speed: true, clean: true});

// set 2 · Money/brand → Contrarian → Name-drop
const PACKS = sp(PACKS_C, {top: 'The [T-Law] pack idea', topEmoji: '1f633', hookText: "WHAT'S IN THE [T-LAW] PACK?", hookSeat: 'M',
  paper: {a: 4580, b: 6080, word: 'BACKYARDPACKS.COM'}, tension: 21620, revealText: 'ALL TREVOR', flash: [21620, 'yellow'], points: [[22760, 'M', 'KIND OF WEIRD 😳']], cta: 'Would you rip a T-Law pack?'});
const JESUS = sp(JESUS_C, {top: "Trevor's [dream] golf foursome", topEmoji: '26f3', hookText: "WHO'S IN HIS [FOURSOME]?", hookSeat: 'M',
  paper: {a: 11280, b: 12780, word: 'DREAM FOURSOME'}, tension: 51320, revealText: 'THE GOAT', flash: [51320, 'green'], points: [[33460, 'M', 'JESUS?! 💀']], cta: "Who's in YOUR dream foursome?"});
const PEN = sp(PEN_C, {top: 'The advice behind his [signature]', topEmoji: '1f440', hookText: 'WHO TOLD HIM [THAT]?', hookSeat: 'M',
  paper: {a: 22460, b: 23960, word: 'THE AUTOS'}, tension: 37000, revealText: 'NICE SIGNATURE', flash: [37000, 'green'], points: [[33320, 'M', 'HE CALLED 😳']], cta: "Rate Trevor's signature 1 to 10"});
// set 3 · Roast → Question → Name-drop
const MILLS = sp(MILLS_C, {top: 'The [longest neck] in the NFL?', topEmoji: '1f480', hookText: 'WHY THE [EW]?', hookSeat: 'L',
  paper: {a: 3360, b: 4860, word: 'THE PULL'}, tension: 10380, revealText: 'MIKE GLENNON', flash: [10380, 'red'], points: [[11940, 'M', 'TREVOR 💀']], cta: 'Who has the longest neck in the NFL?'});
const GLOVE = sp(JOSH_C, {top: 'Is this card [true gold]?', topEmoji: '1f633', hookText: 'IS THAT [REAL] GOLD?', hookSeat: 'M',
  segs: [[5360, 6240], [1660, 5360], [5920, 10100], [10600, 16500], [17140, 18900]], cutout: undefined,
  sfx: (at) => [sfx('g-akward-sfx', at(8180), 0.34, 1500), sfx('g-ding-sfx', at(14140), 0.26, 1200)],
  paper: {a: 1660, b: 3160, word: 'TRUE GOLD'}, tension: 10000, revealText: 'A GLOVE', flash: [10000, 'yellow'], points: [[12580, 'M', 'JOSH ALLEN 👀']], cta: 'Gold or teal? Be honest'});
const COEN = sp(COEN_C, {top: 'The coach who taught Trevor [the most]', topEmoji: '1f440', hookText: 'WHO [TAUGHT] HIM MOST?', hookSeat: 'M',
  paper: {a: 10100, b: 11600, word: 'KURT WARNER'}, tension: 34260, revealText: 'DEFENSES', flash: [34260, 'yellow'], points: [[35300, 'M', 'THE LESSON 🧠']], cta: 'Best coach Trevor ever had?'});

const C6 = {Packs: PACKS, Jesus: JESUS, Pen: PEN, Mills: MILLS, Glove: GLOVE, Coen: COEN};
export const B44 = Object.fromEntries(Object.entries(C6).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C6, () => React.ReactElement>;
export const B44_MS = Object.fromEntries(Object.entries(C6).map(([k, v]) => [k, v.total])) as Record<keyof typeof C6, number>;
