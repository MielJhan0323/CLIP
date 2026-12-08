// BYB "GUESS DOC" format (user 12-08: everyone in BYB has the same meme edits → new format = guess-the-answer game + storytime narration in a
// documentary look). Letterboxed film frame (graded, grain, vignette, timecode), serif question header, film subtitles, text narration over a
// frozen still in the first 2.2 s, then the clip; right before the answer is spoken the frame FREEZES with 3 options + 3·2·1, then he says it.
// No yellow reveal stamp, no progress bar, no slanted text, no meme SFX.
import {loadFont} from '@remotion/fonts';
import {AbsoluteFill, Audio, Freeze, Img, OffthreadVideo, Sequence, interpolate, Easing, staticFile, useCurrentFrame} from 'remotion';
import closetW from '../plans/data/t4_natty_ticket.words.json';
import ripW from '../plans/data/v_nt_rip.words.json';
import golfW from '../plans/data/t2_dream_golf_four.words.json';

loadFont({family: 'InstrumentSerif', url: staticFile('fonts/instrument-serif-latin-400-normal.woff2'), weight: '400'});
loadFont({family: 'InstrumentSerif', url: staticFile('fonts/instrument-serif-latin-400-italic.woff2'), weight: '400', style: 'italic'});
loadFont({family: 'CourierPrime', url: staticFile('fonts/courier-prime-700-normal.woff2'), weight: '700'});
loadFont({family: 'InterB', url: staticFile('fonts/inter-latin-700-normal.woff2'), weight: '700'});

const FPS = 30, INTRO = 2.2, FREEZE = 3.6;
const FY = 600, FH = 760; // film frame on the 1080×1920 canvas
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type W = {text: string; startMs: number; endMs: number};
type Cfg = {src: string; words: W[]; segs: [number, number][]; freezeAt: number; answerAt: number; still: number;
  file: string; q: [string, string]; opts: [string, string, string]; ans: 0 | 1 | 2; intro: [string, string];
  name: [string, string]; cx?: number; zoom?: number; cta: string};

type Piece = {kind: 'intro' | 'clip' | 'freeze'; a: number; b: number; o: number; d: number};
const plan = (c: Cfg) => {
  const ps: Piece[] = [{kind: 'intro', a: c.still, b: c.still, o: 0, d: INTRO}];
  let t = INTRO;
  c.segs.forEach(([a, b]) => {
    if (a === c.freezeAt) { ps.push({kind: 'freeze', a, b: a, o: t, d: FREEZE}); t += FREEZE; }
    ps.push({kind: 'clip', a, b, o: t, d: (b - a) / 1000}); t += (b - a) / 1000;
  });
  const at = (ms: number) => { const p = ps.find((q) => q.kind === 'clip' && ms >= q.a && ms < q.b); return p ? p.o + (ms - p.a) / 1000 : -1; };
  return {ps, total: t, at};
};

const Film = ({c, from, still, push}: {c: Cfg; from: number; still?: boolean; push: number}) => {
  const z = (c.zoom ?? 1.4) * push, cropW = 1920 / z, k = 1080 / cropW, cx = c.cx ?? 960;
  const v = <OffthreadVideo src={staticFile(c.src)} startFrom={Math.round((from / 1000) * FPS)} muted={still}
    style={{position: 'absolute', width: 1920 * k, height: 1080 * k, left: -(cx - cropW / 2) * k, top: (FH - 1080 * k) / 2, maxWidth: 'none',
      filter: 'sepia(0.18) saturate(0.82) contrast(1.1) brightness(0.97)'}} />;
  return still ? <Freeze frame={0}>{v}</Freeze> : v;
};

const Clip = ({c}: {c: Cfg}) => {
  const f = useCurrentFrame(), o = f / FPS;
  const {ps, total, at} = plan(c);
  const cur = ps.find((p) => o >= p.o && o < p.o + p.d) ?? ps[ps.length - 1];
  const fz = ps.find((p) => p.kind === 'freeze')!;
  // subtitles: ≤5 words, break on gaps > 400 ms / sentence ends
  const ws = c.words.map((w) => ({t: w.text, a: at(w.startMs)})).filter((w) => w.a >= 0);
  const subs: {t: string[]; a: number; b: number}[] = [];
  ws.forEach((w, i) => { const l = subs[subs.length - 1]; const prev = c.words.find((x) => x.text === ws[i - 1]?.t);
    if (l && l.t.length < 5 && w.a - ws[i - 1].a < 0.4 && !/[.?!]$/.test(ws[i - 1].t) && prev !== undefined) l.t.push(w.t); else subs.push({t: [w.t], a: w.a, b: 0}); });
  subs.forEach((s, i) => (s.b = Math.min(subs[i + 1]?.a ?? total, s.a + 2.2)));
  const sub = cur.kind === 'clip' ? subs.find((s) => o >= s.a && o < s.b) : undefined;
  const inF = o >= fz.o && o < fz.o + fz.d, fo = o - fz.o;
  const ansO = at(c.answerAt);
  const endK0 = interpolate(o, [total - 2.2, total - 1.8], [0, 1], clamp);
  const showOpts = (inF || (ansO >= 0 && o >= fz.o + fz.d && o < ansO + 1.6)) && endK0 < 1;
  const optFade = (inF ? 1 : interpolate(o, [ansO + 1.0, ansO + 1.6], [1, 0], clamp)) * (1 - endK0);
  const firstClip = ps.find((p) => p.kind === 'clip')!;
  const nameK = interpolate(o - firstClip.o, [0.2, 0.6, 2.6, 3.0], [0, 1, 1, 0], clamp);
  const tc = cur.kind === 'intro' ? c.still : cur.kind === 'freeze' ? cur.a : cur.a + (o - cur.o) * 1000;
  const tcs = (ms: number) => { const s = Math.floor(ms / 1000); return `00:${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}:${String(Math.floor((ms % 1000) / 33.4)).padStart(2, '0')}`; };
  const endK = interpolate(o, [total - 2.2, total - 1.8], [0, 1], clamp);
  const serif = {fontFamily: 'InstrumentSerif', fontWeight: 400} as const;
  return <AbsoluteFill style={{background: '#0B0A09'}}>
    {/* header: file label + the question (the hook stays on screen the whole time) */}
    <div style={{position: 'absolute', top: 250, left: 70, right: 70, fontFamily: 'CourierPrime', fontSize: 26, letterSpacing: 6, color: 'rgba(240,230,210,0.6)'}}>
      {c.file}
    </div>
    <div style={{position: 'absolute', top: 300, left: 70, right: 70, ...serif, fontSize: 104, lineHeight: 1.0, color: '#F3ECDD'}}>
      {c.q[0]} <span style={{fontStyle: 'italic', color: '#E9C46A'}}>{c.q[1]}</span>
    </div>
    {/* film frame */}
    <div style={{position: 'absolute', left: 0, top: FY, width: 1080, height: FH, overflow: 'hidden', background: '#000'}}>
      {ps.map((p, i) => <Sequence key={i} from={Math.round(p.o * FPS)} durationInFrames={Math.round(p.d * FPS)}>
        {p.kind === 'clip' ? <Film c={c} from={p.a} push={1 + 0.035 * Math.min(1, (o - p.o) / p.d)} />
          : <Film c={c} from={p.kind === 'intro' ? c.still : p.a} still push={p.kind === 'intro' ? 1.0 + 0.05 * (o - p.o) / p.d : 1.06 + 0.02 * (o - p.o) / p.d} />}
      </Sequence>)}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)'}} />
      {(cur.kind !== 'clip') && <AbsoluteFill style={{background: 'rgba(0,0,0,0.35)'}} />}
      <div style={{position: 'absolute', left: 28, top: 22, fontFamily: 'CourierPrime', fontSize: 24, color: 'rgba(255,255,255,0.75)', letterSpacing: 2}}>
        {cur.kind === 'clip' ? '●' : '❚❚'} {tcs(tc)}
      </div>
      {/* intro narration (storytime) */}
      {/* name card */}
      {nameK > 0 && <div style={{position: 'absolute', left: 40, bottom: 40, opacity: nameK, transform: `translateX(${(1 - nameK) * -20}px)`}}>
        <div style={{...serif, fontSize: 54, color: '#fff', textShadow: '0 2px 12px rgba(0,0,0,0.8)'}}>{c.name[0]}</div>
        <div style={{fontFamily: 'InterB', fontWeight: 700, fontSize: 20, letterSpacing: 5, color: 'rgba(255,255,255,0.75)'}}>{c.name[1].toUpperCase()}</div>
      </div>}
      {/* countdown */}
      {inF && fo > 0.9 && <div style={{position: 'absolute', right: 40, top: 20, ...serif, fontSize: 150, color: '#F3ECDD', lineHeight: 1,
        opacity: interpolate((fo - 0.9) % 0.9, [0, 0.15, 0.75, 0.9], [0, 1, 1, 0.2], clamp)}}>{Math.max(1, 3 - Math.floor((fo - 0.9) / 0.9))}</div>}
    </div>
    {/* intro narration (storytime) under the frame */}
    {cur.kind === 'intro' && c.intro.map((l, i) => { const k = interpolate(o, [0.15 + i * 0.9, 0.55 + i * 0.9], [0, 1], clamp);
      return <div key={i} style={{position: 'absolute', left: 60, right: 60, top: FY + FH + 46 + i * 84, textAlign: 'center', ...serif, fontStyle: i ? 'italic' : 'normal',
        fontSize: 68, color: i ? '#E9C46A' : '#F3ECDD', opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>{l}</div>; })}
    {/* subtitles (film style) */}
    {sub && !showOpts && <div style={{position: 'absolute', top: FY + FH + 46, left: 60, right: 60, textAlign: 'center', ...serif, fontSize: 64, color: '#F3ECDD', lineHeight: 1.1}}>
      {sub.t.join(' ')}
    </div>}
    {/* options */}
    {showOpts && <div style={{position: 'absolute', top: FY + FH + 40, left: 90, right: 90, opacity: optFade}}>
      {c.opts.map((t, i) => { const k = interpolate(o - fz.o, [0.15 + i * 0.22, 0.45 + i * 0.22], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
        return <div key={i} style={{display: 'flex', alignItems: 'baseline', gap: 30, padding: '14px 0', borderBottom: '1px solid rgba(243,236,221,0.18)', opacity: k, transform: `translateX(${(1 - k) * 30}px)`}}>
          <span style={{fontFamily: 'CourierPrime', fontSize: 34, color: '#E9C46A', width: 40}}>{'ABC'[i]}</span>
          <span style={{...serif, fontSize: 68, color: '#F3ECDD'}}>{t}</span>
        </div>; })}
      {inF && <div style={{marginTop: 26, fontFamily: 'CourierPrime', fontSize: 26, letterSpacing: 6, color: 'rgba(243,236,221,0.6)', opacity: interpolate(fo, [0.9, 1.2], [0, 1], clamp)}}>LOCK IN YOUR ANSWER</div>}
    </div>}
    {/* end question */}
    {endK > 0 && <div style={{position: 'absolute', top: FY + FH + 230, left: 70, right: 70, textAlign: 'center', ...serif, fontStyle: 'italic', fontSize: 58, color: '#E9C46A', opacity: endK}}>{c.cta}</div>}
    {/* film grain */}
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 0.09, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
      <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 9} /></filter>
      <rect width="100%" height="100%" filter="url(#g)" />
    </svg>
    {/* audio: music bed (ducked in the freeze), clip voice via the film sequences, freeze cue */}
    <Audio src={staticFile('music/experience-einaudi.mp3')} volume={(fr) => { const t = fr / FPS; return t >= fz.o && t < fz.o + fz.d ? 0.02 : 0.13; }} />
    <Sequence from={0} durationInFrames={Math.round(2.2 * FPS)}><Audio src={staticFile('sfx/projector.mp3')} volume={0.22} /></Sequence>
    <Sequence from={Math.round(fz.o * FPS)} durationInFrames={Math.round(FREEZE * FPS)}><Audio src={staticFile('sfx/camera-shutter.mp3')} volume={0.4} /></Sequence>
    <Sequence from={Math.round((fz.o + 0.3) * FPS)} durationInFrames={Math.round((FREEZE - 0.3) * FPS)}><Audio src={staticFile('music/Jeopardy_Think.mp3')} volume={0.3} /></Sequence>
    {ansO >= 0 && <Sequence from={Math.round(ansO * FPS)} durationInFrames={45}><Audio src={staticFile('sfx/g-correct-sfx.mp3')} volume={0.18} /></Sequence>}
  </AbsoluteFill>;
};

// ── 3 clips (2026-12-08) ──
const CLOSET: Cfg = {src: 'pod/t4_natty_ticket.mp4', words: closetW as W[], segs: [[59400, 64600], [70100, 78650], [78650, 81700]], freezeAt: 78650, answerAt: 78700, still: 73000,
  file: 'THE GUESS — FILE 01', q: ["What's his NFL 1-of-1", 'worth?'], opts: ['$20K', '$100K', '$500K to $1M'], ans: 2,
  intro: ['Two 1-of-1 Trevor cards.', 'One is worth way more.'], name: ['Trevor Lawrence', 'Quarterback · Jacksonville'], cta: 'Did you guess right? Drop your letter.'};
const RPA: Cfg = {src: 'b3/v_nt_rip.mp4', words: ripW as W[], segs: [[95600, 98050], [103100, 105400], [111000, 114100], [118500, 121300], [121300, 123700]], freezeAt: 121300, answerAt: 122100, still: 97000,
  file: 'THE GUESS — FILE 02', q: ['Whose name is on the', 'true RPA?'], opts: ['Davis Mills', 'Justin Fields', 'Kyle Pitts'], ans: 1,
  intro: ['The card everyone chases.', 'The name is still hidden.'], name: ['Trevor Lawrence', 'Opening the box'], cta: 'Who did you pick? A, B or C?'};
const TIGER: Cfg = {src: 'pod/t2_dream_golf_four.mp4', words: golfW as W[], segs: [[82000, 85900], [85900, 91300], [97500, 102800], [103900, 108000]], freezeAt: 85900, answerAt: 86100, still: 84000,
  file: 'THE GUESS — FILE 03', q: ['Whose card did he keep for', '4 years?'], opts: ['Tom Brady', 'Tiger Woods', 'Peyton Manning'], ans: 1,
  intro: ['He kept this card for four years.', 'Just to give it to Trevor.'], name: ['Trevor Lawrence', 'Quarterback · Jacksonville'], cta: 'Would you give this card away?'};

const C = {Closet: CLOSET, Rpa: RPA, Tiger: TIGER};
export const GD = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, () => <Clip c={v} />])) as Record<keyof typeof C, () => React.ReactElement>;
export const GD_MS = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, plan(v).total * 1000])) as Record<keyof typeof C, number>;
