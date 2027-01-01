// Howard Lutnick (Content Rewards). Layout copied from the client's 4 approved examples: full-screen 9:16 on his face, white-box hook held all clip,
// 2-3 word captions with the spoken word in yellow, name line under them. Calm bed only: the brief bans drama edits, so no flashes, meme SFX or TEXTPRO.
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {FPS} from '../../e3/kit';
import {buildPhrases} from '../shared/PhraseCaps';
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
  const words = c.segs.flatMap(([a, b], i) => c.words.filter((w) => w.startMs / 1000 >= a && w.startMs / 1000 < b)
    .map((w) => ({t: w.text, o: starts[i] + w.startMs / 1000 - a, e: starts[i] + Math.min(b, w.endMs / 1000) - a})));
  const phrases = buildPhrases(words, dur, 3);
  const Comp = () => {
    const o = useCurrentFrame() / FPS, si = starts.findLastIndex((t) => o >= t), src = c.segs[si][0] + o - starts[si];
    const [, cx, cy, z = 1, name] = c.shots.findLast(([t]) => src >= t) ?? c.shots[0];
    const vw = (1920 * 16 / 9) * z, vh = 1920 * z, fit = (v: number, min: number) => Math.min(0, Math.max(min, v));
    const p = phrases.find((x) => o >= x.a && o < Math.min(x.b, x.w[x.w.length - 1].e! + 0.1));
    const now = p?.w.findLastIndex((w) => o >= w.o);
    return <AbsoluteFill style={{background: '#000', fontFamily: 'Montserrat'}}>
      {c.segs.map(([a, b], i) => <Sequence key={i} from={Math.round(starts[i] * FPS)} durationInFrames={Math.round((starts[i] + b - a) * FPS) - Math.round(starts[i] * FPS)}>
        <OffthreadVideo src={staticFile(c.src)} trimBefore={Math.round(a * FPS)} style={{position: 'absolute', width: vw, height: vh, maxWidth: 'none', left: fit(540 - cx * vw, 1080 - vw), top: fit(700 - cy * vh, 1920 - vh)}} /></Sequence>)}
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

// 1987 crash story (user's "Why Timing Is Everything" ref, Part 1). Times are on public/lutnick/87.mp4 = the source cut to the moment.
export const LUT_87 = makeLut({src: 'lutnick/87.mp4', hook: ['In 1987 he borrowed from', 'everyone he knew. Here\'s how', 'they all got paid back'], segs: [[0, 43.6]],
  shots: [[0, 0.5, 0.3]], words: W87, music: ['interstellar-piano.mp3', 0.1]});
export const Lut87 = LUT_87.Comp;
