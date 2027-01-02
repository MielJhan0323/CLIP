// Howard Lutnick (Content Rewards). Style = user's ref 2 (refs/lutnick/ref2_timing_is_everything_720p.mp4): one-word captions mid-frame under the chin,
// key words coloured, 2-line white hook right below them for the first line only, one green market graphic, ambient pad that lifts on the payoff.
// Name line kept from the client's own examples. No flashes, meme SFX or TEXTPRO (the brief bans drama edits).
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {FPS} from '../../e3/kit';
import {buildPhrases} from '../shared/PhraseCaps';
import W87 from './lut_87.words.json';
import WB from './lut_bonus.words.json';
import WI from './lut_intern.words.json';
import WD from './lut_double.words.json';
import WM from './lut_mom.words.json';

loadFont({family: 'Montserrat', url: staticFile('fonts/montserrat-var-normal.ttf'), weight: '100 900'});
loadFont({family: 'InterHook', url: staticFile('fonts/inter-latin-700-normal.woff2'), weight: '700'});

type Word = {text: string; startMs: number; endMs: number};
type Shot = [from: number, cx: number, cy: number, zoom?: number, name?: string]; // source sec, face centre 0-1, name = someone else on screen
type Cfg = {src: string; hook: [text: string, color?: string][][]; hookEnd: number; segs: [number, number][]; shots: Shot[]; words: Word[];
  chart?: [number, number]; music: [file: string, volume: number, from: number]}; // hookEnd, chart = source sec
const HOWARD = 'Howard Lutnick  |  US Commerce Secretary';
const G = '#1EF04A', R = '#FF3434', Y = '#F7F72E', C = '#2FE6E6';

// caption colours, all clips: green money/wins, red losses, yellow story words
const KEYS: Record<string, string> = {BORROWING: Y, BORROWED: Y, MONEY: G, "MONEY'S": G, MAY: C, JUNE: '#FF5FB0', JULY: '#4AA8FF', GRANDFATHER: Y, MARKET: Y, HIGHS: G, TOTALLY: Y, BROKE: R, GONE: R, CRASH: R, CRASHES: R, BREAKS: R,
    OCTOBER: Y, STOCKBROKER: Y, CALIFORNIA: C, HIT: G, EARNED: G, PAY: Y, LOST: R, '10,000': G, BUCKS: G, '10': G, KILLED: G, RENT: R, TIMING: Y, EVERYTHING: Y,
  HUNDRED: G, MILLION: G, BILLION: G, DOLLARS: G, DOUBLES: G, BONUS: G, '$1,250': G, BURLINGTON: C, DUPONT: C, SPLIT: Y, STOCK: Y, FRIENDS: Y, '25': Y, '1983': C, '86': C,
  BOSS: Y, NOTES: C, NOTE: C, OFFICE: Y, NEVER: R, LAST: Y, EVERY: G, SUMMER: C, JOB: G, '250': G, WEEK: G, DEPOSIT: Y, BANK: G, COLLEGE: C, SCHOOL: C, STOP: R, KEEP: G, KEPT: G, PAYING: G, SEMESTER: Y, TABLE: Y, HULK: G,
  DOUBLE: G, '20': G, '40': G, GRAND: G, LOVE: G, HATE: R, PET: C, "PRESIDENT'S": Y, PRESIDENT: Y, FACE: R, FIRED: R, FIRES: R, COFFEE: C, NOTHING: R, ENERGY: G, '1991': C, PROMOTES: G, '29': Y,
  MOTHER: Y, MOM: Y, SIX: R, MONTHS: R, YEARS: G, TORNADO: C, INDIA: C, CANCER: R, CITY: C, GALLERIES: C, OPERA: C, DYING: R, LIVE: G, LEARNED: Y, TODAY: Y, JOY: G, ALIVE: G, GOOD: G, HAPPY: G};

// Drawn here, not stock video: the brief rejects any footage from outside the 3 podcasts.
const MarketUp: React.FC<{t: number}> = ({t}) => {
  const pts = [[-60, 1560], [150, 1290], [290, 1430], [520, 1130], [650, 1250], [960, 560]], k = interpolate(t, [0, 1.3], [1.2, 5], {extrapolateRight: 'clamp'});
  const n = Math.floor(k), a = pts[n], b = pts[Math.min(5, n + 1)], tip = [a[0] + (b[0] - a[0]) * (k - n), a[1] + (b[1] - a[1]) * (k - n)];
  const from = n === 5 ? pts[4] : a, ang = (Math.atan2(tip[1] - from[1], tip[0] - from[0]) * 180) / Math.PI;
  const line = [...pts.slice(0, n + 1), tip].map((p) => p.join()).join(' ');
  return <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 60%, #03260c, #000 75%)'}}>
    <svg viewBox="0 0 1080 1920" style={{transform: `scale(${1.05 + t * 0.06}) rotate(-2deg)`}}>
      {[...Array(6)].map((_, i) => <g key={i} stroke="#1c9c3c" strokeWidth={4} opacity={0.5}><line x1={i * 260 - 100} x2={i * 260 - 100} y1={-100} y2={2020} /><line x1={-100} x2={1180} y1={i * 390 - 60} y2={i * 390 - 110} /></g>)}
      {[...Array(26)].map((_, i) => <rect key={i} x={random(`x${i}`) * 1080} y={(random(`y${i}`) * 1920 - t * 130 + 1920) % 1920} width={11} height={11} fill="#5dff86" opacity={0.3 + random(`o${i}`) * 0.6} />)}
      {[46, 24].map((w, i) => <g key={w} style={{filter: i ? undefined : 'blur(26px)'}}><polyline points={line} fill="none" stroke={i ? '#c4ffd2' : '#00ff3c'} strokeWidth={i ? 46 : 90} strokeLinejoin="miter" />
        <polygon points="110,0 -70,-115 -70,115" fill={i ? '#c4ffd2' : '#00ff3c'} transform={`translate(${tip.join()}) rotate(${ang}) scale(${i ? 1 : 1.2})`} /></g>)}
    </svg></AbsoluteFill>;
};

export const makeLut = (c: Cfg) => {
  const starts: number[] = []; let acc = 0;
  c.segs.forEach(([a, b]) => { starts.push(acc); acc += b - a; });
  const dur = acc;
  const words = buildPhrases(c.segs.flatMap(([a, b], i) => c.words.filter((w) => w.startMs / 1000 >= a && w.startMs / 1000 < b)
    .map((w) => ({t: w.text.replace(/[.,?!]+$/, ''), o: starts[i] + w.startMs / 1000 - a, e: starts[i] + Math.min(b, w.endMs / 1000) - a}))), dur, 1);
  const Comp = () => {
    const o = useCurrentFrame() / FPS, si = starts.findLastIndex((t) => o >= t), src = c.segs[si][0] + o - starts[si];
    const [, cx, cy, z0 = 1, name] = c.shots.findLast(([t]) => src >= t) ?? c.shots[0];
    const z = z0 * interpolate(o, [0, 3.5], [1, 1.07], {extrapolateRight: 'clamp'}); // slow push-in during the hook: the eye needs motion
    const vw = (1920 * 16 / 9) * z, vh = 1920 * z, fit = (v: number, min: number) => Math.min(0, Math.max(min, v));
    const w = words.findLast((x) => o >= x.a && o < Math.min(x.b, x.w[0].e! + 0.35))?.w[0].t;
    const hookOn = src < c.hookEnd, chart = c.chart && src >= c.chart[0] && src < c.chart[1];
    return <AbsoluteFill style={{background: '#000', fontFamily: 'Montserrat'}}>
      {c.segs.map(([a, b], i) => <Sequence key={i} from={Math.round(starts[i] * FPS)} durationInFrames={Math.round((starts[i] + b - a) * FPS) - Math.round(starts[i] * FPS)}>
        <OffthreadVideo src={staticFile(c.src)} trimBefore={Math.round(a * FPS)} style={{position: 'absolute', width: vw, height: vh, maxWidth: 'none', left: fit(540 - cx * vw, 1080 - vw), top: fit(600 - cy * vh, 1920 - vh)}} /></Sequence>)}
      {chart && <MarketUp t={src - c.chart![0]} />}
      {w && <div style={{position: 'absolute', left: 0, right: 0, top: 975, textAlign: 'center', fontWeight: 900, fontSize: 70, lineHeight: '84px', letterSpacing: '-0.045em', textTransform: 'uppercase',
        color: KEYS[w.toUpperCase()] ?? '#fff', textShadow: '0 5px 6px rgba(0,0,0,0.75), 0 0 14px rgba(0,0,0,0.55)'}}>{w}</div>}
      {hookOn && <div style={{position: 'absolute', left: 0, right: 0, top: 1098, display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'InterHook', fontWeight: 700, fontSize: 60, letterSpacing: '-0.035em'}}>
        {c.hook.map((l, i) => <div key={i} style={{background: '#fff', color: '#000', lineHeight: '74px', padding: '0 22px', marginTop: i ? -2 : 0, borderRadius: 14, whiteSpace: 'pre'}}>{l.map(([t, col], n) => <span key={n} style={{color: col}}>{t}</span>)}</div>)}</div>}
      {!chart && <div style={{position: 'absolute', left: 0, right: 0, top: hookOn ? 1258 : 1066, textAlign: 'center', fontWeight: 600, fontSize: 25, color: '#fff', textShadow: '0 0 4px #000, 0 2px 6px rgba(0,0,0,0.9)'}}>{name ?? HOWARD}</div>}
      <Audio src={staticFile(`music/${c.music[0]}`)} trimBefore={Math.round(c.music[2] * FPS)} volume={(f) => c.music[1] * Math.min(1, f / 15, (dur * FPS - f) / 24)} />
    </AbsoluteFill>;
  };
  return {Comp, total: dur * 1000};
};

// 1987 crash story (user's "Why Timing Is Everything" ref). public/lutnick/87.mp4 = Part 1 cut at 43:02.0-44:26.0; all times below are on that file,
// so a better-quality copy cut at the same point drops straight in. Cuts only remove pauses and the two asides, order unchanged.
const GV = 'Gary Vaynerchuk';
export const LUT_87 = makeLut({src: 'lutnick/87.mp4', hookEnd: 5, chart: [13.05, 14.6],
  // hook = his first line + context, never the ending (user 01-01)
  hook: [[['He '], ['Borrowed Money', '#12C23F'], [' From Everyone']], [['Then '], ['October 1987', '#E01515'], [' Happened']]],
  segs: [[0.7, 4.6], [5.62, 8.55], [13.05, 16.65], [17.3, 33.97], [36.5, 38.45], [42.35, 55.95], [56.1, 60.05], [60.6, 66.15], [80.05, 82.95]],
  shots: [[0, 0.55, 0.25, 1.1], [5.6, 0.555, 0.24, 1.22], [13, 0.54, 0.29, 1.1], [17.3, 0.52, 0.31, 1.22], [18.23, 0.55, 0.35, 1], [20.37, 0.54, 0.27, 1.22], [25.6, 0.56, 0.25, 1.1], [33.1, 0.56, 0.33, 1],
    [36.5, 0.52, 0.27, 1.22], [42.3, 0.53, 0.26, 1.1], [50, 0.56, 0.26, 1.1], [55.93, 0.31, 0.42, 1.05, GV], [60.27, 0.57, 0.26, 1.15], [80, 0.55, 0.31, 1.15], [81.3, 0.32, 0.42, 1.05, GV], [82.87, 0.54, 0.31, 1.15]],
  // pad-only breakdown (62-78 s of the track) sits under the lead-up, rhythm returns on "and it hit"
  words: W87, music: ['ambient-316-cc0.mp3', 0.08, 40]});
export const Lut87 = LUT_87.Comp;

// $100M bonus (user's ref 1). bonus.mp4 = Part 1 cut at 39:54.0-40:42.0. The unclear line at 37.4-38.5 is left out.
export const LUT_BONUS = makeLut({src: 'lutnick/bonus.mp4', hookEnd: 7, chart: [17.75, 19.4],
  hook: [[['His Boss Let Him Invest '], ['$100M', '#12C23F']], [['Then Came '], ['Bonus Day', '#E01515']]],
  segs: [[2.6, 4.4], [4.8, 12.4], [12.95, 17], [17.75, 19.45], [20.05, 23.2], [24.75, 28.1], [29.1, 30.05], [30.5, 37.4], [38.46, 44.16]],
  shots: [[0, 0.61, 0.33, 1], [4.7, 0.57, 0.27, 1.1], [12.9, 0.53, 0.29, 1.22], [14.5, 0.58, 0.34, 1], [17.63, 0.54, 0.25, 1.1], [20, 0.54, 0.26, 1.22], [24.7, 0.53, 0.27, 1.1], [29, 0.52, 0.28, 1.22],
    [30.43, 0.63, 0.34, 1], [33.27, 0.55, 0.25, 1.1], [37.3, 0.28, 0.45, 1.1, GV], [41.23, 0.53, 0.27, 1.15]],
  words: WB, music: ['ambient-vibes-cc0.mp3', 0.08, 0]});
export const LutBonus = LUT_BONUS.Comp;

// Intern notes to the boss (approved list, Part 1 17:39-19:24). intern.mp4 = Part 1 cut at 17:52.0-19:30.0. Skips the host's swearing aside.
export const LUT_INTERN = makeLut({src: 'lutnick/intern.mp4', hookEnd: 7.4,
  hook: [[['He Kept Writing His '], ['Boss Notes', '#12C23F']], [['Then His '], ['Last Day', '#E01515'], [' Came']]],
  segs: [[2.4, 7.35], [7.5, 9.45], [10.15, 16.42], [36.5, 40.78], [41.5, 48.6], [54.6, 57.7], [58.4, 62.9], [64.65, 65.8], [67.2, 68.85], [69.7, 75.55], [75.92, 77.35], [77.58, 79.35],
    [81.05, 82.55], [83, 85], [85.7, 86.95], [87.7, 88.85], [89.3, 95.6]],
  shots: [[0, 0.6, 0.26, 1.1], [7.5, 0.6, 0.28, 1.22], [10, 0.6, 0.3, 1.1], [36.4, 0.61, 0.3, 1.22], [41.4, 0.61, 0.29, 1.1], [54.5, 0.62, 0.33, 1.22], [58.3, 0.61, 0.28, 1.1], [64.6, 0.61, 0.3, 1.22],
    [67.1, 0.61, 0.3, 1.1], [69.6, 0.62, 0.3, 1.22], [75.9, 0.61, 0.3, 1.1], [77.37, 0.65, 0.33, 1], [80.97, 0.3, 0.42, 1.05, GV], [82.57, 0.61, 0.28, 1.22], [85.6, 0.6, 0.28, 1.1], [87.6, 0.6, 0.26, 1.22], [89.2, 0.63, 0.27, 1.1]],
  // rhythm returns (78 s in the track) on "he kept paying me"
  words: WI, music: ['ambient-316-cc0.mp3', 0.08, 31.6]});
export const LutIntern = LUT_INTERN.Comp;

// Both below are picked with the hook playbook (vault/02 Style Guide/Hook playbook - Kallaway.md): context, contrast word, then his own line snaps the other way.
// Double pay, Part 1. double.mp4 = 20:22.0 +106 s, 46:44.0 +32 s, 25:38.0 +30 s, 23:04.0 +28 s, joined; story order is the real one. The swearing line is left out.
export const LUT_DOUBLE = makeLut({src: 'lutnick/double.mp4', hookEnd: 26.7,
  hook: [[['They '], ['Doubled His Pay', '#12C23F']], [['But There Was A '], ['Catch', '#E01515']]],
  segs: [[15.5, 20.2], [21.28, 23.45], [24.72, 26.66], [81.8, 85.2], [85.58, 87], [88.42, 89.95], [90.8, 91.95], [97.33, 98.15], [98.4, 103], [180.5, 182.5], [188.05, 189.0], [146.72, 147.72], [148.56, 149.72], [154.55, 155.3], [156.42, 158.6], [113.3, 114.4], [115.2, 118.8], [120.8, 122.85], [123.4, 124.42]],
  shots: [[0, 0.62, 0.26, 1.1], [16.83, 0.65, 0.33, 1], [19.83, 0.6, 0.27, 1.1], [21.9, 0.67, 0.25, 1.1], [24.7, 0.62, 0.26, 1.15], [81.27, 0.6, 0.32, 1.1], [85.5, 0.61, 0.31, 1.2], [90.7, 0.57, 0.33, 1.1], [97.17, 0.64, 0.24, 1.1],
    [113, 0.56, 0.28, 1.1], [115, 0.63, 0.35, 1], [117.17, 0.49, 0.23, 1.15], [120.5, 0.55, 0.29, 1.2], [123.3, 0.55, 0.28, 1.1], [146.5, 0.58, 0.3, 1.2], [154.5, 0.59, 0.27, 1.1], [180, 0.61, 0.24, 1.1], [188, 0.61, 0.24, 1.2]],
  words: WD, music: ['ambient-vibes-cc0.mp3', 0.08, 0]});
export const LutDouble = LUT_DOUBLE.Comp;

// His mom's six months, Part 1 3:53-5:43 (lesson at 5:10 is on the approved list). mom.mp4 = Part 1 cut at 3:46.0-5:46.0. Skips the bar/driving part and the host.
export const LUT_MOM = makeLut({src: 'lutnick/mom.mp4', hookEnd: 14.3,
  hook: [[['His Mom Got '], ['6 Months To Live', '#E01515']], [['But She Had '], ['Other Plans', '#12C23F']]],
  segs: [[7.2, 8.55], [9.35, 10.56], [10.95, 15.95], [16.65, 18.5], [19.0, 24.84], [27.05, 33.3], [33.75, 39.85], [40.2, 42.7], [43, 44.72], [64.05, 65.22], [89.05, 92.6], [92.78, 97.75], [99.55, 102.66], [103, 110.36], [111.12, 117]],
  shots: [[0, 0.59, 0.33, 1.1], [12.37, 0.66, 0.33, 1], [14.17, 0.6, 0.3, 1.1], [16.6, 0.6, 0.29, 1.2], [18.9, 0.6, 0.28, 1.1], [27, 0.61, 0.32, 1.2], [33.7, 0.62, 0.29, 1.1], [40.1, 0.62, 0.28, 1.2], [42.9, 0.61, 0.28, 1.1], [62, 0.73, 0.37, 1],
    [89.02, 0.6, 0.3, 1.1], [92.63, 0.645, 0.4, 1], [97.77, 0.6, 0.3, 1.1], [102.9, 0.6, 0.32, 1.2], [107.1, 0.6, 0.3, 1.1], [112.63, 0.68, 0.39, 1]],
  // rhythm returns (78 s in the track) on "so I learned to live"
  words: WM, music: ['ambient-316-cc0.mp3', 0.08, 45.0]});
export const LutMom = LUT_MOM.Comp;
