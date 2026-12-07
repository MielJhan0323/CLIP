// BATCH 43 (2026-12-07, BYB set 1): b41 recipe, NORMAL SPEED (user 12-07: no speed-up), every clip ≥ 15 s, early newspaper diagram.
// Money Shock → Contrarian twist → Name-drop.
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {PATCH_C} from './batch31';
import {COLTS_C, PEYTON_C} from './batch28';

const sp = (c: Cfg, x: Partial<Cfg>) => make({...c, fast: true, points: [], boards: [], paper: undefined, intro: undefined, flash: undefined, ...x, edit: true, speed: true, clean: true});

// 1 · Patch (15.8 s): napkin line first, $15K newspaper, payoff "way nicer one"
const PATCH = sp(PATCH_C, {top: 'One patch is worth [$15K]', topEmoji: '1f633', hookText: '$15K OR A [NAPKIN]?', hookSeat: 'W',
  paper: {a: 2740, b: 4240, word: '$15,000+'}, tension: 11520, revealText: 'WAY NICER', flash: [11520, 'green'], points: [[13820, 'M', 'THE SWOOSH 👀']], cta: 'Which patch would you rather pull?'});
// 2 · Colts (16.4 s): the twist line first, the lair newspaper, payoff "the Colts"
const COLTS = sp(COLTS_C, {top: 'Invited to Jacksonville… then [this]', topEmoji: '1f480', hookText: 'WHERE ARE THEY [GOING]?', hookSeat: 'M',
  paper: {a: 6840, b: 8340, word: 'THE LAIR'}, tension: 20620, revealText: 'THE COLTS?!', flash: [20620, 'yellow'], points: [[20700, 'M', 'HIS FACE 💀']], cta: 'Would you go to the Lair or the Colts?'});
// 3 · Peyton (18.3 s): rookie-year line first, mentor newspaper, Peyton cut-out, payoff "interceptions too"
const PEYTON = sp(PEYTON_C, {top: 'Who Trevor called as a [rookie]', topEmoji: '1f440', hookText: 'WHO DID HE [CALL]?', hookSeat: 'M',
  paper: {a: 20600, b: 22000, word: 'HIS MENTOR'}, tension: 48740, revealText: 'INTERCEPTIONS TOO', flash: [48740, 'yellow'], points: [[50960, 'M', 'ROUGH YEARS 😳']], cta: 'Who would you call for advice?'});

const C3 = {Patch: PATCH, Colts: COLTS, Peyton: PEYTON};
export const B43 = Object.fromEntries(Object.entries(C3).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C3, () => React.ReactElement>;
export const B43_MS = Object.fromEntries(Object.entries(C3).map(([k, v]) => [k, v.total])) as Record<keyof typeof C3, number>;
