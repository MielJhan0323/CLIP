// BATCH 49 (2026-12-17): the 3 proven BYB winners re-cut under the GOLDEN RULE (CLAUDE.md 12-13): open on ONE strong first sentence,
// no cold-open rewind, title = that sentence + curiosity tail, cut everything slow after it. TEXTPRO captions (deagzzz colour system),
// flash-in + ding/awkward opener, early diagram that SHOWS the stake (viral formula 12-07), WAIT FOR IT tension → 1 colour flash on the
// answer word, cutout of the name, debate-question end. Normal speed. No reveal stamp / progress bar.
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {sfx} from '../e3/kit';
import {DT, Rw, GOAT_C} from './batch26';
import {PEN_C, FIELDS_C} from './batch31';
import {OverlayDrop} from './graphs';
import {Img, staticFile} from 'remotion';

// 12-18 user: options card felt AI → lottery reel: player heads flick over the video, slow down, land on ??? (pop per flick, ding on land)
const HEADS: [string, string][] = [['jordan', 'JORDAN'], ['lebron', 'LEBRON'], ['kobe', 'KOBE'], ['stephen_curry', 'CURRY'], ['magic_johnson', 'MAGIC'],
  ['shaquille_oneal', 'SHAQ'], ['larry_bird', 'BIRD'], ['tim_duncan', 'DUNCAN'], ['giannis_antetokounmpo', 'GIANNIS']];
const REEL_T = (() => { const t = [0]; let d = 85; while (t[t.length - 1] + d < 2300) { t.push(t[t.length - 1] + d); d *= 1.16; } return t; })();
const Reel = ({o, a, b}: {o: number; a: number; b: number}) => {
  if (o < a || o >= b) return null;
  const e = o - a; const k = REEL_T.filter((t) => t <= e).length - 1; const land = k >= REEL_T.length - 1;
  const since = e - REEL_T[k]; const sc = 1 + 0.12 * Math.max(0, 1 - since / 90) + (land ? 0.1 * Math.max(0, 1 - since / 200) : 0);
  const out = Math.min(1, (b - o) / 160), inn = Math.min(1, e / 120);
  const [f, n] = HEADS[k % HEADS.length];
  return <div style={{position: 'absolute', left: 0, right: 0, top: 1545, display: 'flex', justifyContent: 'center', opacity: Math.min(out, inn)}}>
    <div style={{width: 760, height: 320, borderRadius: 32, background: land ? '#fff35c' : 'white', border: '7px solid #111', boxShadow: '0 14px 34px rgba(0,0,0,.6)',
      transform: `scale(${sc * (0.85 + 0.15 * inn)}) rotate(${land ? 0 : (k % 2 ? -1.5 : 1.5)}deg)`, display: 'flex', alignItems: 'flex-end', overflow: 'hidden'}}>
      <div style={{width: 300, height: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', background: land ? '#111' : '#eee'}}>
        {land ? <div style={{alignSelf: 'center', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 230, color: '#fff35c'}}>?</div>
          : <Img src={staticFile(`img/heads/${f}.png`)} style={{height: 300, width: 300, objectFit: 'contain', objectPosition: '50% 100%'}} />}</div>
      <div style={{flex: 1, alignSelf: 'center', textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900, fontSize: land ? 66 : 78, lineHeight: 1.05, color: '#111'}}>{land ? <>TREVOR'S<br />PICK?</> : n}</div>
    </div></div>;
};

type At = (s: number) => number;
const V = {push: true, musicGain: 1.5, musicFloor: 0.6, arrowStart: true, green: true}; // 12-17 user: over-stim → fewer SFX, quieter bed
const sp = (c: Cfg, x: Partial<Cfg>) => make({...c, fast: true, points: [], paper: undefined, intro: undefined, flash: undefined, v3: V, ...x,
  revealText: undefined /* banned 12-08 */, edit: true, speed: true, textpro: true, clean: true});

export const B_GOAT_OLD = (o: number, at: At) => <><DT t="THE NBA GOAT LIST" />
  <Rw o={o} at={at(4400)} i={0} label="JORDAN?" /><Rw o={o} at={at(5000)} i={1} label="LEBRON?" /><Rw o={o} at={at(5700)} i={2} label="KOBE?" />
  <Rw o={o} at={at(6400)} i={3} label="??? (TREVOR'S PICK)" hl /></>;
const B_SIG = (o: number, at: At) => <><DT t="AUTOGRAPH CHECK" />
  <Rw o={o} at={at(24100)} i={0} label="BEAUTIFUL SIGNATURES" ok /><Rw o={o} at={at(26000)} i={1} label="SAME EVERY TIME" ok />
  <Rw o={o} at={at(26900)} i={2} label="THE GOATED PEN" ok hl /></>;

// 1) "Who is your NBA GOAT?" → full thinking pause (tension) → the answer → table reaction
const GOAT = sp(GOAT_C, {top: "Trevor's NBA GOAT is [not] who you think", topEmoji: '1f480', hookText: 'WHO IS HIS NBA [GOAT]?', hookSeat: 'M', arrowAt: 2300,
  segs: [[2200, 18800]], tension: 13800, flash: [13900, 'yellow'],
  boards: [], overlay: (o, at) => <Reel o={o} a={at(4400)} b={at(4400) + 3300} />,
  sfx: (at) => [sfx('g-ding-sfx', at(2200), 0.3, 1200), ...REEL_T.slice(0, -1).map((t) => sfx('g-pop-mouth-pop-bottle', at(4400) + t, 0.12, 200)), sfx('g-ding-sfx', at(4400) + REEL_T[REEL_T.length - 1], 0.3, 1200),    sfx('g-anime-wow-sound-effect', at(13850), 0.4, 1800), sfx('g-fahhh-sfx', at(15700), 0.35, 1800)],
  cta: "Who's YOUR NBA GOAT?"});

// 2) "Back in 2021 you pull this card, I promise you $20,000" → "What is it now?" → $500 → why (redemptions)
const FIELDS = sp(FIELDS_C, {top: "This card was [$20,000]… guess what it's worth now", topEmoji: '1f480', hookText: 'WHAT IS IT [NOW]?', hookSeat: 'M', arrowAt: 124600,
  segs: [[124480, 140200]], tension: 131400, flash: [131440, 'red'],
  shots: [[124480, 'W'], [126300, 'M', 1.06], [128660, 'M', 1.1], [131000, 'M', 1.12], [133600, 'W'], [136500, 'W', 1.06]],
  intro: {dur: 2600, overlay: true, render: (o) => <OverlayDrop o={o} a={150} title="JUSTIN FIELDS TRUE RPA" from={['2021', '$20,000']} to={['NOW', '???']} />},
  boards: [],
  sfx: (at) => [sfx('g-akward-sfx', at(124480), 0.3, 1200), sfx('g-anime-wow-sound-effect', at(131440), 0.38, 1800)],
  cta: 'Sell at $20K or hold?'});

// 3) "Look how beautiful the signatures… he's got a goated pen" → "You know who told me that once?" → Peyton Manning called him
const PEN = sp(PEN_C, {top: 'His signature is so clean a [legend] called him', topEmoji: '1f480', hookText: 'WHO TOLD [HIM]?', hookSeat: 'M', arrowAt: 22600,
  segs: [[22480, 29900], [30960, 39800]], tension: 31360, flash: [31360, 'yellow'],
  shots: [[22480, 'M'], [25500, 'M', 1.06], [27900, 'M'], [30960, 'M', 1.08], [36000, 'M', 1.1]],
  boards: [{a: 24100, b: 27700, render: B_SIG}],
  sfx: (at) => [sfx('g-ding-sfx', at(22480), 0.3, 1200), sfx('g-anime-wow-sound-effect', at(31360), 0.38, 1800)],
  cta: "Rate Trevor's signature 1 to 10"});

const C = {Goat: GOAT, Fields: FIELDS, Pen: PEN};
export const B49 = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C, () => React.ReactElement>;
export const B49_MS = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, v.total])) as Record<keyof typeof C, number>;
