// BATCH 38 (2026-12-05, "make me byb clips now use the colored captions like this also add the animation" + TEXT_STYLE_GUIDE.md):
// the 3 strongest moments (both viral winners' patterns) re-cut in the edit look with the speed-edit pack captions (src/speedtext):
// a different pack preset per caption, per-word fade-in on the spoken frame, glow/bevel/shine, organic float, blur exit.
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {RAW37} from './batch37';
import {Foursome} from './batch20';
import {GOAT_C, keep} from './batch26';
import goatRaw from '../plans/data/nba_goat.words.json';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {sfx as S} from '../e3/kit';

const re = (key: string, x: Partial<Cfg>) => { const [c, y] = RAW37[key]; return make({...c, fast: true, boards: [], points: [], cutout: undefined, paper: undefined, intro: undefined, flash: undefined, ...y, edit: true, speed: true, clean: true, ...x}); };

// 2026-12-05 user: "re-edit NBA GOAT: diagrams + interesting part near the start, and the echo thing from the NBA GOAT ref"
// cold open = the table's reaction (ref opens on "I can feel the tension"), the question + newspaper by ~3 s, Trevor's repeated
// "NBA GOAT?" as an ECHO (punch-in, text echo rings, audio echo), legends cut-outs = the obvious answers, short pause, reveal.
const E0 = 4400, E1 = 5300; // Trevor repeats "NBA GOAT?" (source ms)
const EchoText = ({o, a, b, text}: {o: number; a: number; b: number; text: string}) => {
  if (o < a || o >= b) return null;
  const t = o - a;
  return <AbsoluteFill style={{pointerEvents: 'none'}}>
    {[2, 1, 0].map((i) => { const k = Math.max(0, t - i * 110); const sc = 1 + (i ? 0.18 * i + 0.25 * Math.min(1, k / 500) : 0) ; const op = i ? 0.42 / i * Math.max(0, 1 - k / 700) : Math.min(1, t / 60);
      return <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 1130, textAlign: 'center', fontFamily: 'LemonMilkBold', fontStyle: 'italic', fontWeight: 700, fontSize: 104,
        color: '#fdf418', opacity: op, transform: `scale(${sc})`, textShadow: '0 0 14px #fdf418, 0 0 34px #fdf418aa, 6px 6px 9px rgba(0,0,0,0.9)'}}>{text}</div>; })}
  </AbsoluteFill>;
};
const GOAT = make({...GOAT_C, fast: true, edit: true, speed: true, clean: true, boards: [], points: [], intro: undefined, flash: undefined,
  fix: {DelaVedova: 'Dellavedova', delavedova: 'Dellavedova'}, raw: keep(goatRaw, [[9000, 13200]]),
  top: 'He picked his NBA GOAT like a [2K] draft', topEmoji: '1f480', hookText: 'WHO IS YOUR [NBA GOAT]?', hookSeat: 'L', music: 'Investigations.mp3', arrowAt: 9100,
  segs: [[16400, 18400], [400, 1400], [2180, 3800], [E0, E1], [5660, 7100], [9000, 13200], [13240, 15100], [15500, 17000]],
  shots: [[16400, 'L', 1.06], [400, 'L'], [2180, 'L', 1.06], [E0, 'M', 1.35], [5660, 'L'], [9000, 'M', 1.04], [11200, 'M', 1.12], [13240, 'M', 1.14], [15500, 'L', 1.04]],
  paper: {a: 2180, b: 3800, word: 'NBA GOAT'},
  capsOff: [[E0, E1]],
  cutout: {src: 13900, file: 'img/jorho/dellavedova.png', dur: 1500},
  tension: 14220, revealText: 'DELLAVEDOVA', cta: "Who's YOUR NBA GOAT?",
  overlay: (o, at) => { const e0 = at(E0), e1 = at(E0) + (E1 - E0), l0 = at(5660), l1 = at(5660) + 1440;
    return <>
      <EchoText o={o} a={e0} b={e1} text="NBA GOAT?" />
      {[1, 2].map((i) => <Sequence key={i} from={Math.round(((e0 + i * 130) / 1000) * 30)} durationInFrames={Math.round(((E1 - E0) / 1000) * 30)} layout="none">
        <Audio src={staticFile('pod/nba_goat.mp4')} trimBefore={Math.round((E0 / 1000) * 30)} volume={0.32 / i} /></Sequence>)}
      {o >= l0 && o < l1 && [['jordan', -300], ['lebron', 0], ['kobe', 300]].map(([n, dx], i) => { const k = o - l0 - i * 140; if (k < 0) return null;
        return <Img key={n} src={staticFile(`img/jorho/${n}.png`)} style={{position: 'absolute', left: 540 - 170 + (dx as number), bottom: 1920 - 1500, width: 340,
          transform: `scale(${Math.min(1, 0.5 + k / 240)})`, transformOrigin: '50% 100%', opacity: Math.min(1, (l1 - o) / 150), filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.55))'}} />; })}
    </>; },
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(2180), 0.26, 1400), S('mg-whoosh', at(E0) - 80, 0.2, 500), S('g-anime-wow-sound-effect', at(14220), 0.4, 1800), S('g-fahhh-sfx', at(15600), 0.3, 1500)]});
const FOUR = re("Any 4 People Ever For A Round Of Golf. His First Pick Is Wild", {top: 'He drafted 4 all-time legends. [Pick #1] is wild', topEmoji: '1f480', react: {label: 'UNREAL', emoji: '1f64f'},
  boards: [{a: 23760, b: 26500, render: (o) => <Foursome o={o} jesusAt={1e9} tigerAt={1e9} />}]}); // empty slots + corner webcam while he thinks: the blank to fill
const TIGER = re("He Called Tiger The GOAT. Then He Got This", {top: 'He called Tiger the GOAT… then this [box] showed up', topEmoji: '1f480',
  paper: {a: 50460, b: 52140, word: 'GOAT'}}); // newspaper on his claim, sets up the gift

const C3 = {Goat: GOAT, Four: FOUR, Tiger: TIGER};
export const B38 = Object.fromEntries(Object.entries(C3).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C3, () => React.ReactElement>;
export const B38_MS = Object.fromEntries(Object.entries(C3).map(([k, v]) => [k, v.total])) as Record<keyof typeof C3, number>;
