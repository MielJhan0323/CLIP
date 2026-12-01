// BATCH 34 (2026-12-01, "10 more byb high virality clips given all we've edited and learned" + "remember the jorho v2 diagrams …
// the sound effects and flashes … but the general structure is what I've sent before"): the moments NOT in batch 33, rebuilt with
// every rule: cold-open payoff, typed top line (7/10 gaming line, 3 plain), Jorho v2 boards, formal opening graph where a number
// leads (Closet), typed open loop, fast pacing, tension → colour flash + boom, meme SFX, cut-outs, camera on whoever has the mic,
// typed end prompt + progress bar.
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {OverlayBars} from './graphs';
import {AbsoluteFill} from 'remotion';
import {Top10} from './batch20';
import {DT, Rw} from './batch26';
const B_WHACK2 = (o: number, at: (s: number) => number) => <><DT t="TREVOR'S REVIEW" />
  <Rw o={o} at={at(92000)} i={0} label={'VIDEO 1: "WHACKED"'} ok={false} /><Rw o={o} at={at(93300)} i={1} label="VIDEO 2: ???" hl /></>;
import {GOAT_C, MILLS_C} from './batch26';
import {JESUS_C, WHACK_C} from './batch27';
import {LEFTY_C, CLOSET_C} from './batch28';
import {REDEEM_C, TIGER_C, JOSH_C, MARINO_C} from './batch31';

const re = (c: Cfg, x: Partial<Cfg>) => make({...c, fast: true, ...x});
const B_TOP = (o: number, at: (s: number) => number) => <AbsoluteFill style={{transform: 'translateY(40px) scale(0.95)'}}><Top10 o={o} checkAt={at(65560)} /></AbsoluteFill>;

const GOAT = re(GOAT_C, {top: "Trevor's NBA GOAT will [shock] you", hookText: 'HIS NBA [GOAT] IS…', tension: 13840, openLoop: 'Guess his answer…', cta: "Who's YOUR NBA GOAT?"});
const MILLS = re(MILLS_C, {top: "Davis Mills' neck has more range than the [GTA 6] map", hookText: '[EW]… DAVIS MILLS', tension: 9700, openLoop: 'Wait for the roast…', cta: 'Longest neck in the NFL?'});
const JESUS = re(JESUS_C, {top: "Trevor drafted his dream golf group like it's [2K]", hookText: 'HIS DREAM FOURSOME HAS [JESUS]', tension: 33460, openLoop: 'Guess who he picks first…', cta: "Who's in YOUR dream foursome?"});
const LEFTY = re(LEFTY_C, {top: 'Trevor unlocked a [Madden] ability as a kid', hookText: 'HE THROWS BETTER GOING [LEFT]', tension: 47920, openLoop: 'Wait for the last line…', cta: 'Can you throw on the run?'});
const TIGER = re(TIGER_C, {cutout: {src: 86200, file: 'img/jorho/tiger.png', x: 820, y: 620, size: 360, dur: 1500} /* QC: off the card */, top: "Tiger's shirt, glove AND cap in one card. Rarer than a [PS5] in 2020", tension: 86120, openLoop: "Wait till you see what's inside", cta: 'Would you give this card away?'});
const JOSH = re(JOSH_C, {hookSeat: 'W', shots: [[1660, 'M'], [12580, 'W'], [16100, 'M'], [19140, 'W']] /* QC: Grant explains + celebrates → wide, no headless crops */, tension: 19140, openLoop: "Something's off with this card…", cta: 'Did you know he changed his name?'});
const CLOSET = re(CLOSET_C, {top: 'One card could buy [1,300 PS5 Pros]', tension: 80420, openLoop: 'Wait for the NFL number…', cta: 'Sell it or keep it forever?', boards: [],
  intro: {dur: 2600, overlay: true, render: (o) => <OverlayBars o={o} a={150} title="1-OF-1 CARD VALUE" bars={[['CLEMSON 1/1', 20000, '~$2,000', '#FF9F43'], ['NFL 1/1', 1000000, '???', '#7CFC00']]} max={1000000} />}});
const REDEEM = re(REDEEM_C, {segs: [[24180, 27000], [8080, 13000], [17160, 23900], [28120, 32900]] /* QC: end on "most expensive sale ever" */, top: 'Waiting on a redemption is worse than a [PS5] preorder', tension: 31920, openLoop: 'The last line changes everything', cta: 'Ever waited months on a redemption?'});
const MARINO = re(MARINO_C, {top: 'Trevor rated Dan Marino like a [Madden] 99', hookText: 'TOP 10 [ALL TIME]?', segs: [[67020, 71000], [53440, 60000], [62060, 71300]], tension: 65360, hookSeat: 'W',
  shots: [[53440, 'W'], [56080, 'W', 1.06], [62060, 'W'], [65200, 'W', 1.1], [68700, 'W', 1.06]] /* QC r2: in v_nt_rip the M seat is not Trevor → wide; answer on camera */,
  openLoop: "Wait for Trevor's answer…", cta: 'Is Marino top 10 all time?', boards: [{a: 65900, b: 68600, render: B_TOP}] /* ends before the last line → clip ends on Trevor */ /* QC: answer on Trevor's face, board after it, no dead tail */});
const WHACK = re(WHACK_C, {boards: [{a: 91660, b: 94000, render: B_WHACK2}] /* QC: end on Trevor, not on a board */, top: 'Trevor said these guys are [whacked]… then this', hookText: 'TREVOR [FOLLOWS] THEM?!', tension: 83080, openLoop: 'Wait for his honest review…', cta: 'Would you watch the Traveling Trevors?'});

const C10 = {Goat: GOAT, Mills: MILLS, Jesus: JESUS, Lefty: LEFTY, Tiger: TIGER, Josh: JOSH, Closet: CLOSET, Redeem: REDEEM, Marino: MARINO, Whack: WHACK};
export const B34 = Object.fromEntries(Object.entries(C10).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C10, () => React.ReactElement>;
export const B34_MS = Object.fromEntries(Object.entries(C10).map(([k, v]) => [k, v.total])) as Record<keyof typeof C10, number>;
