// BATCH 41 (2026-12-06, "edit me some byb clips… 1 set only"): set 1 of 6 — Name-drop → Contrarian Q → Status, batch40 sp() recipe.
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {GOAT_C} from './batch26';
import {TIGER_C} from './batch31';
import {ROGERS_C} from './batch28';

const sp = (c: Cfg, x: Partial<Cfg>) => make({...c, fast: true, points: [], boards: [], paper: undefined, intro: undefined, flash: undefined, ...x, edit: true, speed: true, clean: true});

// 1 · Rogers: the rivalry line first, newspaper names the other crew, payoff "box him"
const ROGERS = sp(ROGERS_C, {top: 'This break rivalry just got [Fight Night] serious', topEmoji: '1f94a', hookText: 'WHO ARE THEY [CALLING OUT]?', hookSeat: 'W',
  paper: {a: 9200, b: 10800, word: 'ROGERS REALM'}, tension: 14300, revealText: 'BOX HIM?!', flash: [14720, 'yellow'], points: [[21000, 'L', 'HIS REACTION 💀']], cta: 'Traveling Trevors or Rogers Realm?'});
// 2 · GOAT: the question, his cut-out is the payoff
const GOAT = sp(GOAT_C, {top: 'His NBA GOAT pick is a [2K] bench guy', topEmoji: '1f480', hookText: "WHO'S HIS [NBA GOAT]?", hookSeat: 'M',
  paper: {a: 4400, b: 5600, word: 'NBA GOAT?'}, tension: 13300, revealText: 'DELLAVEDOVA', flash: [13850, 'green'], points: [[16000, 'L', 'HIS FACE 💀']], cta: "Who's YOUR NBA GOAT?"});
// 3 · Tiger: what's inside the card, Tiger cut-out on the name, reveal the shirt
const TIGER = sp(TIGER_C, {top: "Tiger's [real shirt] inside one card", topEmoji: '26f3', hookText: "WHAT'S INSIDE [THIS CARD]?", hookSeat: 'M',
  paper: {a: 82100, b: 83600, word: 'TIGER WOODS'}, tension: 102200, revealText: "TIGER'S SHIRT", flash: [91060, 'green'], points: [[106000, 'M', 'HIS REACTION']], cta: 'Keep it or sell it?'});

const C3 = {Rogers: ROGERS, Goat: GOAT, Tiger: TIGER};
export const B41 = Object.fromEntries(Object.entries(C3).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C3, () => React.ReactElement>;
export const B41_MS = Object.fromEntries(Object.entries(C3).map(([k, v]) => [k, v.total])) as Record<keyof typeof C3, number>;
