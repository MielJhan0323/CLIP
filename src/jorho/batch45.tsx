// BATCH 45 (2026-12-07, BYB set 4): 3 FRESH moments (unused source spans) + the viral-winner recipe (vault "Viral formula - 3 BYB winners"):
// normal speed, ≥ 15 s, 0–4 s diagram that SHOWS the claim, boards KEPT (text checklists / blank slots — no people rows), new layer every ~2 s.
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {sfx} from '../e3/kit';
import {DT, Rw} from './batch26';
import {JESUS_C} from './batch27';
import {COEN_C, LEFTY_C} from './batch28';
import {Foursome} from './batch20';

type At = (s: number) => number;
const sp = (c: Cfg, x: Partial<Cfg>) => make({...c, fast: true, points: [], paper: undefined, intro: undefined, flash: undefined, ...x, edit: true, speed: true, clean: true});

const B_TELL = (o: number, at: At) => <><DT t="BEFORE THE SNAP" />
  <Rw o={o} at={at(79300)} i={0} label="THE MOTION" ok /><Rw o={o} at={at(80100)} i={1} label="THE FORMATION" ok /><Rw o={o} at={at(82100)} i={2} label="DEFENSE SHOWS IT" ok hl /></>;
const B_FOUND = (o: number, at: At) => <><DT t="HOW TREVOR FOUND THEM" />
  <Rw o={o} at={at(67900)} i={0} label="HE FOLLOWS THEM" ok /><Rw o={o} at={at(70800)} i={1} label="INSTAGRAM ALGORITHM" ok hl /></>;
const B_FOUR = (o: number) => <Foursome o={o} jesusAt={1e9} tigerAt={1e9} />;

// 1 · Coverage tells (Name/lesson): "that guy's wide open" first → coach taught him → newspaper → checklist → payoff "I got the seam"
const TELLS = sp(COEN_C, {top: 'How Trevor reads the defense [before the snap]', topEmoji: '1f633', hookText: 'WHY IS HE [WIDE OPEN]?', hookSeat: 'M', arrowAt: 66600,
  segs: [[76400, 77600], [66500, 70600], [77700, 83200], [87100, 89000], [107600, 114100]],
  shots: [[66500, 'M'], [69000, 'M', 1.06], [77700, 'W'], [80000, 'M', 1.08], [87100, 'W'], [107600, 'M'], [110000, 'M', 1.1]],
  cutout: {src: 66600, file: 'img/jorho/coen.png', x: 640, y: 760, size: 500, dur: 1600}, boards: [{a: 79000, b: 82600, render: B_TELL}],
  sfx: (at) => [sfx('g-anime-wow-sound-effect', at(66600), 0.36, 1800), sfx('g-ding-sfx', at(87600), 0.26, 1200)],
  paper: {a: 68400, b: 69900, word: 'COVERAGE TELLS'}, tension: 108300, revealText: 'THE SEAM', flash: [108300, 'green'], points: [[110100, 'M', 'MOST CONFIDENCE 🧠']], cta: 'Would you trust the formation tell?'});
// 2 · Instagram (Status): "in my algorithm" first → newspaper names the crew → checklist → payoff "we need more Jax fans"
const FANS = sp(LEFTY_C, {top: 'Trevor found them on his [Instagram]', topEmoji: '1f440', hookText: 'HOW DOES HE [KNOW] THEM?', hookSeat: 'M', arrowAt: 60300,
  segs: [[70000, 71800], [60100, 62900], [64300, 71800], [97100, 98100], [100000, 105300], [105400, 109100]],
  shots: [[60100, 'L'], [64300, 'M'], [67000, 'M', 1.06], [97100, 'M'], [100000, 'M', 1.08], [105400, 'W'], [107200, 'M', 1.06]],
  cutout: undefined, boards: [{a: 67900, b: 71400, render: B_FOUND}], sfx: (at) => [sfx('g-ding-sfx', at(70800), 0.26, 1200)],
  paper: {a: 60300, b: 61800, word: 'TRAVELING TREVORS'}, tension: 100000, revealText: 'MORE JAX FANS', flash: [100000, 'yellow'], points: [[105600, 'M', 'THE FANS 🔥']], cta: 'Would you go to a Jags game with them?'});
// 3 · Favorite artist (Question): answer line first → blank foursome slots → payoff the name, then the mom & dad shout-out
const STAP = sp(JESUS_C, {top: "Trevor's dream foursome needs [music]", topEmoji: '1f525', hookText: "WHO'S HIS [FAVORITE] ARTIST?", hookSeat: 'M', arrowAt: 60400,
  segs: [[68800, 69900], [11280, 13800], [60400, 62300], [65900, 69900], [70100, 75900]], fix: {cablepton: 'Stapleton'},
  shots: [[11280, 'L'], [60400, 'L'], [65900, 'M'], [68000, 'M', 1.08], [70100, 'M'], [72000, 'W'], [74000, 'M', 1.06]],
  cutout: undefined, boards: [{a: 11280, b: 13800, render: B_FOUR}], sfx: (at) => [sfx('g-ding-sfx', at(72200), 0.26, 1200)],
  tension: 68800, revealText: 'CHRIS STAPLETON', flash: [68800, 'green'], points: [[72200, 'M', 'MOM & DAD 😳']], cta: 'Would you golf with Chris Stapleton?'});

const C3 = {Tells: TELLS, Fans: FANS, Stap: STAP};
export const B45 = Object.fromEntries(Object.entries(C3).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C3, () => React.ReactElement>;
export const B45_MS = Object.fromEntries(Object.entries(C3).map(([k, v]) => [k, v.total])) as Record<keyof typeof C3, number>;
