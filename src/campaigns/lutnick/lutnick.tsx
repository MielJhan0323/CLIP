// Howard Lutnick (Content Rewards). Layout copied from the client's 4 approved examples: full-screen 9:16 on his face, white-box hook held all clip,
// 2-3 word captions with the spoken word in yellow, name line under them. Calm bed only: the brief bans drama edits, so no flashes, meme SFX or TEXTPRO.
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {FPS} from '../../e3/kit';
import {buildPhrases, PW} from '../shared/PhraseCaps';
import W87 from './lut_87.words.json';

loadFont({family: 'Montserrat', url: staticFile('fonts/montserrat-var-normal.ttf'), weight: '100 900'});

type Word = {text: string; startMs: number; endMs: number};
type Shot = [from: number, cx: number, cy: number, zoom?: number, name?: string]; // source sec, face centre 0-1, name = someone else on screen
type Cfg = {src: string; hook: string[]; segs: [number, number][]; shots: Shot[]; words: Word[]; music?: [string, number]};
const HOWARD = 'Howard Lutnick  |  US Commerce Secretary';

export const makeLut = (c: Cfg) => {
  const starts: number[] = []; let acc = 0;
  c.segs.forEach(([a, b]) => { starts.push(acc); acc += b - a; });
  const dur = acc;
  // captions never run across a cut or a comma
  const phrases = c.segs.flatMap(([a, b], i) => c.words.filter((w) => w.startMs / 1000 >= a && w.startMs / 1000 < b)
    .map((w) => ({t: w.text, o: starts[i] + w.startMs / 1000 - a, e: starts[i] + Math.min(b, w.endMs / 1000) - a}))
    .reduce<PW[][]>((g, w) => { if (!g.length || /,$/.test(g[g.length - 1].at(-1)!.t)) g.push([w]); else g[g.length - 1].push(w); return g; }, []).flatMap((g) => buildPhrases(g, dur, 3)));
  const Comp = () => {
    const o = useCurrentFrame() / FPS, si = starts.findLastIndex((t) => o >= t), src = c.segs[si][0] + o - starts[si];
    const [, cx, cy, z = 1, name] = c.shots.findLast(([t]) => src >= t) ?? c.shots[0];
    const vw = (1920 * 16 / 9) * z, vh = 1920 * z, fit = (v: number, min: number) => Math.min(0, Math.max(min, v));
    const p = phrases.findLast((x) => o >= x.a && o < Math.min(x.b, x.w[x.w.length - 1].e! + 0.1));
    const now = p?.w.findLastIndex((w) => o >= w.o);
    return <AbsoluteFill style={{background: '#000', fontFamily: 'Montserrat'}}>
      {c.segs.map(([a, b], i) => <Sequence key={i} from={Math.round(starts[i] * FPS)} durationInFrames={Math.round((starts[i] + b - a) * FPS) - Math.round(starts[i] * FPS)}>
        <OffthreadVideo src={staticFile(c.src)} trimBefore={Math.round(a * FPS)} style={{position: 'absolute', width: vw, height: vh, maxWidth: 'none', left: fit(540 - cx * vw, 1080 - vw), top: fit(750 - cy * vh, 1920 - vh)}} /></Sequence>)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 215, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        {c.hook.map((l) => <div key={l} style={{background: '#fff', color: '#000', fontWeight: 700, fontSize: 42, lineHeight: '62px', padding: '0 20px', marginTop: -1}}>{l}</div>)}</div>
      {p && <div style={{position: 'absolute', left: 60, right: 60, top: 1375, display: 'flex', justifyContent: 'center', columnGap: 16, fontWeight: 900, fontSize: 62, lineHeight: '74px', textTransform: 'uppercase',
        WebkitTextStroke: '8px #000', paintOrder: 'stroke fill', textShadow: '0 4px 12px rgba(0,0,0,0.6)'}}>
        {p.w.map((w, i) => <span key={w.i} style={{color: i === now ? '#FFE21F' : '#fff'}}>{w.t}</span>)}</div>}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1480, textAlign: 'center', fontWeight: 600, fontSize: 25, color: '#fff', textShadow: '0 0 4px #000, 0 2px 6px rgba(0,0,0,0.9)'}}>{name ?? HOWARD}</div>
      {c.music && <Audio src={staticFile(`music/${c.music[0]}`)} volume={(f) => c.music![1] * Math.min(1, f / 15, (dur * FPS - f) / 24)} />}
    </AbsoluteFill>;
  };
  return {Comp, total: dur * 1000};
};

// 1987 crash story (user's "Why Timing Is Everything" ref). public/lutnick/87.mp4 = Part 1 cut at 43:02.0-44:26.0; all times below are on that file,
// so a better-quality copy cut at the same point drops straight in. Cuts only remove pauses and the two asides, order unchanged.
const G = 'Gary Vaynerchuk';
export const LUT_87 = makeLut({src: 'lutnick/87.mp4', hook: ['In 1987 he borrowed from', 'everyone he knew. Here\'s how', 'they all got paid back'],
  segs: [[0.7, 4.6], [5.62, 8.55], [13.05, 16.65], [17.3, 33.97], [36.5, 38.45], [42.35, 55.95], [56.1, 60.05], [60.6, 66.15], [80.05, 82.95]],
  shots: [[0, 0.55, 0.25, 1.1], [5.6, 0.555, 0.24, 1.22], [13, 0.54, 0.29, 1.1], [17.3, 0.52, 0.31, 1.22], [18.23, 0.55, 0.35, 1], [20.37, 0.54, 0.27, 1.22], [25.6, 0.56, 0.25, 1.1], [33.1, 0.56, 0.33, 1],
    [36.5, 0.52, 0.27, 1.22], [42.3, 0.53, 0.26, 1.1], [50, 0.56, 0.26, 1.1], [55.93, 0.31, 0.42, 1.05, G], [60.27, 0.57, 0.26, 1.15], [80, 0.55, 0.31, 1.15], [81.3, 0.32, 0.42, 1.05, G], [82.87, 0.54, 0.31, 1.15]],
  words: W87, music: ['interstellar-piano.mp3', 0.1]});
export const Lut87 = LUT_87.Comp;
