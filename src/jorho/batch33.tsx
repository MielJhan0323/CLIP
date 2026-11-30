// BATCH 33 (2026-11-29, "give me 10 with all the collective knowledge … high virality … high hook"): every rule so far on the BYB
// card moments — cold-open payoff, provocative typed top line (7/10 PS5/GTA, 3 plain), OPENING GRAPH on 3 (answer hidden as ???),
// typed open loop, fast pacing, tension build → colour flash + boom on the reveal, meme SFX, cut-outs, typed end prompt + progress bar.
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {OverlayDrop, OverlayBars} from './graphs';
import {PACKS_C, ANT_C} from './batch26';
import {GIFT_C, CELLY_C, EW_C} from './batch27';
import {PATCH_C, RPA_C, PEN_C, FLIP_C, FIELDS_C} from './batch31';

const re = (c: Cfg, x: Partial<Cfg>) => make({...c, fast: true, ...x});
const FIELDS = re(FIELDS_C, {top: 'This card went from [26 PS5 Pros] to this', hookText: 'IT CRASHED HARDER THAN [GTA 6] DELAYS', tension: 131440,
  openLoop: 'Guess what it is now…', cta: 'Would you have sold at $20K?', boards: [],
  intro: {dur: 2600, overlay: true, render: (o) => <OverlayDrop o={o} a={150} title="JUSTIN FIELDS TRUE RPA" from={['2021', '$20,000']} to={['NOW', '???']} />}});
const PATCH = re(PATCH_C, {top: 'One patch = [20 PS5 Pros]. The other is a napkin', tension: 8500, openLoop: 'One of these is worth $15K…', cta: 'Which patch would you rather pull?',
  intro: {dur: 2600, overlay: true, render: (o) => <OverlayBars o={o} a={150} title="SAME CARD, DIFFERENT PATCH" bars={[['PLAIN PATCH', 900, '???', '#BBBBBB'], ['NICE PATCH', 15000, '$15,000+', '#7CFC00']]} max={15000} />}});
const FLIP = re(FLIP_C, {top: 'One card = [1,300 PS5 Pros]?!', hookText: 'BOUGHT FOR 10, NOW [20]', tension: 80420, openLoop: 'Wait for the NFL price…', cta: "What's your best card flip?", boards: [],
  intro: {dur: 2600, overlay: true, render: (o) => <OverlayBars o={o} a={150} title="1-OF-1 CARD VALUE" bars={[['CLEMSON 1/1', 20000, '~$2,000', '#FF9F43'], ['NFL 1/1', 1000000, '???', '#7CFC00']]} max={1000000} />}});
const PACKS = re(PACKS_C, {top: "Ripping packs like it's [GTA 6] release day", hookText: 'EVERY CARD IS [TREVOR]', tension: 20800, openLoop: "Wait for what's inside…", cta: 'Would you rip a Trevor-only pack?'});
const ANT = re(ANT_C, {top: "Bro's autograph has lower resolution than a [PS1] game", hookText: 'AUTO THE SIZE OF AN [ANT]', tension: 16160, openLoop: 'Wait for the roast…', cta: 'Rate his autograph 1 to 10'});
const CELLY = re(CELLY_C, {top: 'This celly would go harder than any [Madden] TD', hookText: '10… 10… [10!]', tension: 27580, openLoop: 'Wait for the celly…', cta: 'Should Trevor do this celly?'});
const EW = re(EW_C, {top: "Trevor looked at this card like it's a [PS4] in 2026", hookText: 'HE SAID [EW]', tension: 78180, openLoop: 'Wait for his face…', cta: 'Guess whose card it was'});
const GIFT = re(GIFT_C, {top: 'Bro gifted Trevor… [Trevor]', hookText: 'THE GIFT WAS… [HIMSELF]', tension: 31860, openLoop: 'Wait for his reaction…', cta: 'Would you gift a player their own card?'});
const PEN = re(PEN_C, {top: 'A legend gave Trevor this [signature] advice', tension: 31360, openLoop: 'Guess who told him…', cta: "Rate Trevor's signature 1 to 10"});
const RPA = re(RPA_C, {top: 'The card everyone chases… guess [the name]', tension: 122120, openLoop: 'Guess who it is before the end', cta: 'Who did you think it was?'});

const C10 = {Fields: FIELDS, Patch: PATCH, Flip: FLIP, Packs: PACKS, Ant: ANT, Celly: CELLY, Ew: EW, Gift: GIFT, Pen: PEN, Rpa: RPA};
export const B33 = Object.fromEntries(Object.entries(C10).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C10, () => React.ReactElement>;
export const B33_MS = Object.fromEntries(Object.entries(C10).map(([k, v]) => [k, v.total])) as Record<keyof typeof C10, number>;
