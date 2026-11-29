// BATCH 32 (2026-11-29): batch 31 BYB edits remade with TENSION ("add some tension to the vid, hold the viewer") + an open loop,
// on the standing HOOK → STAY → ENGAGE rule. ~70 % carry a gaming line (PS5 / GTA 6 / Madden), the rest stay plain (user: "maybe like
// 70 % of the videos should be gta or ps4 5 etc thing but the others should be followed").
// tension = the source ms of each clip's reveal: 2.6 s push-in + dark heartbeat vignette + music drop + WAIT FOR IT → flash + boom.
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {AbsoluteFill} from 'remotion';
import {Top10} from './batch20';
import {DT, Rw} from './batch26';
type At = (s: number) => number;
// boards moved so they never give the answer away during the tension build
const B_PS5 = (o: number, at: At) => <><DT t="$20,000 = ?" />
  <Rw o={o} at={at(131440)} i={0} label="2021: 26 PS5 PROS" ok /><Rw o={o} at={at(131700)} i={1} label="NOW: NOT EVEN 1" ok={false} hl /></>;
const B_FLIP = (o: number, at: At) => <><DT t="1-OF-1 VALUE" />
  <Rw o={o} at={at(76240)} i={0} label="CLEMSON: ~$2,000" ok /><Rw o={o} at={at(77000)} i={1} label="NFL: ???" hl /></>;
const B_TOP = (o: number, at: At) => <AbsoluteFill style={{transform: 'translateY(40px) scale(0.95)'}}><Top10 o={o} checkAt={at(65560)} /></AbsoluteFill>;
import {PATCH_C, RIP_C, RPA_C, REDEEM_C, PEN_C, TIGER_C, FLIP_C, JOSH_C, MARINO_C, FIELDS_C} from './batch31';

const re = (c: Cfg, x: Partial<Cfg>) => make({...c, fast: true, ...x}); // fast pacing (user 2026-11-29)
const PATCH = re(PATCH_C, {tension: 8500, openLoop: 'One of these is worth $15K…'}); // PS5 (kept)
const RIP = re(RIP_C, {top: 'Ripping packs with more focus than a [GTA 6] heist', tension: 43540, openLoop: 'Watch how they open it…'});
const RPA = re(RPA_C, {tension: 122120, openLoop: 'Guess who it is before the end'}); // plain
const REDEEM = re(REDEEM_C, {top: 'Waiting on a redemption is worse than a [PS5] preorder', tension: 31920, openLoop: 'The last line changes everything'});
const PEN = re(PEN_C, {tension: 31360, openLoop: 'Guess who told him…'}); // plain
const TIGER = re(TIGER_C, {top: 'This card has more loot than a [GTA 6] heist', tension: 86120, openLoop: "Wait till you see what's inside"});
const FLIP = re(FLIP_C, {top: 'This card flips better than a [PS5] on launch day', tension: 80420, boards: [{a: 74300, b: 77700, render: B_FLIP}], openLoop: 'Wait for the price…'});
const JOSH = re(JOSH_C, {tension: 19140, openLoop: "Something's off with this card…"}); // plain
const MARINO = re(MARINO_C, {top: 'Trevor hyped Dan Marino like a [Madden] 99 club card', tension: 65360, boards: [{a: 65400, b: 68900, render: B_TOP}], openLoop: "Wait for Trevor's answer…"});
const FIELDS = re(FIELDS_C, {top: "Bro's card value got robbed like [GTA 6]", tension: 131440, boards: [{a: 131440, b: 132600, render: B_PS5}], openLoop: "Guess what it's worth now…"});

const C10 = {Patch: PATCH, Rip: RIP, Rpa: RPA, Redeem: REDEEM, Pen: PEN, Tiger: TIGER, Flip: FLIP, Josh: JOSH, Marino: MARINO, Fields: FIELDS};
export const B32 = Object.fromEntries(Object.entries(C10).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C10, () => React.ReactElement>;
export const B32_MS = Object.fromEntries(Object.entries(C10).map(([k, v]) => [k, v.total])) as Record<keyof typeof C10, number>;
