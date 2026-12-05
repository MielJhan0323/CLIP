// BATCH 40 (2026-12-05, "give me 5 speed edits" + new #1 winner: the redemption clip "Watch a $20,000 card lose 97% of its value",
// 24.3K views — value graph drawn over the dimmed video from the first second, number stake in the top line).
// Speed-edit captions + clean look + intro. One diagram per clip, placed early, each with a job. Never the numbered rows board.
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {PACKS_C} from './batch26';
import {PEYTON_C, COLTS_C} from './batch28';
import {PATCH_C, PEN_C} from './batch31';
import {OverlayBars} from './graphs';

const sp = (c: Cfg, x: Partial<Cfg>) => make({...c, fast: true, points: [], boards: [], paper: undefined, intro: undefined, flash: undefined, ...x, edit: true, speed: true, clean: true});

// 1 · Patch: number graph from the first frame (the winner's pattern)
const PATCH = sp(PATCH_C, {top: 'Same card. One patch is worth [$15,000] more', topEmoji: '1f480', hookText: '$15K… OR [???]', hookSeat: 'W',
  segs: [[0, 3700], [9800, 15400], [4059, 7300], [7500, 9700, 1500]],
  shots: [[0, 'W', 1.06], [9800, 'W'], [12800, 'W', 1.08], [4059, 'W'], [7500, 'W', 1.12]],
  intro: {dur: 2400, overlay: true, render: (o) => <OverlayBars o={o} a={150} title="SAME CARD, DIFFERENT PATCH" bars={[['PLAIN PATCH', 900, '???', '#BBBBBB'], ['NICE PATCH', 15000, '$15,000+', '#7CFC00']]} max={15000} />},
  tension: 8500, revealText: 'A NAPKIN', cta: 'Which patch would you rather pull?'});
// 2 · Peyton: opens on the question, newspaper locks it, Peyton cut-out = the payoff face
const PEYTON = sp(PEYTON_C, {top: 'His rookie-year lifeline was a [Madden] cover legend', topEmoji: '1f480', hookText: 'WHO DOES HE [CALL]?', hookSeat: 'L',
  segs: [[20540, 24900], [26480, 29000], [38120, 42800], [43760, 49600], [1600, 2200], [50960, 53800]],
  shots: [[20540, 'L'], [26480, 'M'], [38120, 'M', 1.06], [43760, 'M', 1.1], [1600, 'M', 1.12], [50960, 'M']],
  paper: {a: 22200, b: 24000, word: 'HIS GUY'},
  cutout: {src: 1700, file: 'img/jorho/peyton.png', x: 820, y: 620, size: 380, dur: 1400},
  tension: 1680, revealText: 'PEYTON MANNING', cta: 'Who would YOU call?'});
// 3 · Colts: the question, newspaper on "come back?", then the last line
const COLTS = sp(COLTS_C, {top: 'Their offseason invite ended with a [plot twist]', topEmoji: '1f480', hookText: 'WOULD TREVOR [COME BACK]?', hookSeat: 'W',
  srcPad: 30, segs: [[3660, 5600], [5600, 9100], [9860, 11500], [12440, 14700], [15420, 19000], [19160, 20900, 2400]],
  shots: [[3660, 'W'], [5000, 'M', 1.06], [9860, 'W'], [12440, 'W'], [14260, 'M', 1.06], [19160, 'W', 1.1]],
  paper: {a: 5600, b: 7100, word: 'COME BACK?'},
  tension: 20620, revealText: 'THE COLTS?!', cta: 'Would Trevor ever go to the Colts?'});
// 4 · Packs: the pitch first, newspaper names the pack, then what's inside
const PACKS = sp(PACKS_C, {top: 'This pack would break every [FIFA] pack rule', topEmoji: '1f480', hookText: "WHAT'S IN THE [T-LAW PACK]?", hookSeat: 'L',
  segs: [[2620, 9400], [15660, 17100], [17280, 22000], [22680, 25000], [24120, 27700]],
  shots: [[2620, 'L'], [6060, 'L', 1.06], [15660, 'L'], [17280, 'L', 1.08], [20800, 'M', 1.1], [22680, 'L'], [24120, 'L', 1.06]],
  paper: {a: 15660, b: 17100, word: 'T-LAW PACK'},
  tension: 20800, revealText: 'ALL TREVOR', cta: 'Would you rip a Trevor-only pack?'});
// 5 · Pen: "You know who told me that once" first, newspaper on the signature claim, reveal Peyton
const PEN = sp(PEN_C, {top: 'Ask him who taught him to sign like [this]', topEmoji: '1f480', hookText: 'WHO TOLD HIM [THAT]?', hookSeat: 'M',
  segs: [[27900, 29400], [9300, 11420], [20520, 25000], [25500, 27200], [30960, 33000], [35880, 39600]],
  shots: [[27900, 'M', 1.06], [9300, 'L'], [20520, 'L'], [25500, 'L', 1.06], [30960, 'M', 1.1], [35880, 'M']],
  paper: {a: 9300, b: 10600, word: 'SIGNATURE'},
  tension: 31360, revealText: 'PEYTON MANNING', cta: "Rate Trevor's signature 1 to 10"});

const C5 = {Patch: PATCH, Peyton: PEYTON, Colts: COLTS, Packs: PACKS, Pen: PEN};
export const B40 = Object.fromEntries(Object.entries(C5).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C5, () => React.ReactElement>;
export const B40_MS = Object.fromEntries(Object.entries(C5).map(([k, v]) => [k, v.total])) as Record<keyof typeof C5, number>;
