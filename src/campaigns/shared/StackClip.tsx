// 12-28 UEFN "speaker cam" layout (user ref Delivery-Fee.mp4): source is pre-stacked by ffmpeg —
// top 1080x700 = facecam of WHOEVER IS TALKING (streams synced by audio + game timer), bottom 1080x1220 = gameplay.
// Overlays: Anton seam title, PhraseCaps (word-by-word phrase build), typed *action* text, flashes + SFX paired, punch.
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {PhraseCaps, buildPhrases} from './PhraseCaps';
import {DEAG, DeagText} from '../fn/deag';
import QJPOT from './qj_potato.words.json';
import QJBUILD from './qj_buildstack.words.json';
loadFont({family: 'Anton', url: staticFile('fonts/anton-400-normal.woff2'), weight: '400'});
loadFont({family: 'LemonMilk', url: staticFile('fonts/LEMONMILK-Bold.otf'), weight: '700'});
const FPS = 30; const SEAM = 700;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type W = {text: string; startMs: number; endMs: number};
type Cfg = {src: string; total: number; words: W[]; title: [string, string?][];
  acts: {t: number; text: string; st: 'checking_orange' | 'money_lime'; d: number}[];
  flashes: {t: number; col: string}[]; punch: number[]; sfx: {t: number; f: string; v: number; d: number}[]};

const mk = (c: Cfg) => {
  const phr = buildPhrases(c.words.map((w) => ({t: w.text, o: w.startMs / 1000, e: w.endMs / 1000})), c.total);
  const Comp: React.FC = () => {
    const o = useCurrentFrame() / FPS;
    const fl = c.flashes.reduce((m, f) => { const e = o - f.t; const fd = f.col === '#ffffff' ? 0.12 : 0.33; return e >= 0 && e < fd ? {a: (f.col === '#ffffff' ? 0.9 : 0.85) * (1 - e / fd), col: f.col} : m; }, {a: 0, col: '#fff'});
    const pk = c.punch.reduce((m, p) => { const e = o - p; return e >= 0 && e < 0.45 ? Math.max(m, 0.07 * (1 - e / 0.45)) : m; }, 0);
    const zin = interpolate(o, [0, 0.35], [1.08, 1], clamp);
    return <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${zin + pk})`}}><OffthreadVideo src={staticFile(c.src)} /></AbsoluteFill>
      {fl.a > 0 && <AbsoluteFill style={{background: fl.col, opacity: fl.a, mixBlendMode: fl.col === '#ffffff' ? 'screen' : 'multiply'}} />}
      <div style={{position: 'absolute', left: 30, right: 30, top: SEAM - 70, textAlign: 'center', fontFamily: 'Anton', fontSize: 66, lineHeight: 1.08, color: '#fff', textTransform: 'uppercase',
        WebkitTextStroke: '9px #000', paintOrder: 'stroke fill', letterSpacing: 0.5}}>{c.title.map(([tx, col], i) => <span key={i} style={col ? {color: col} : {}}>{tx}</span>)}</div>
      {c.acts.map((ac, i) => o >= ac.t && o <= ac.t + ac.d ? <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 1150, textAlign: 'center'}}>
        <DeagText st={{...DEAG[ac.st], anim: 'type', stag: 0.06, fade: 0.07}} words={ac.text.split(' ')} t={o - ac.t} life={ac.d} sizeMul={0.95} /></div> : null)}
      <PhraseCaps phrases={phr} o={o} top={1330} />
      {c.acts.map((ac, i) => <Sequence key={'ty' + i} from={Math.round(ac.t * FPS)} durationInFrames={Math.round(Math.min(1.2, ac.text.length * 0.06 + 0.2) * FPS)}>
        <Audio src={staticFile('sfx/g-typing-sfx.mp3')} volume={0.55} /></Sequence>)}
      {c.sfx.map((s, i) => <Sequence key={i} from={Math.round(s.t * FPS)} durationInFrames={Math.ceil(s.d * FPS)}><Audio src={staticFile(`sfx/${s.f}.mp3`)} volume={s.v} /></Sequence>)}
    </AbsoluteFill>;
  };
  return {Comp, total: c.total};
};

// QuarterJade × Masayoshi "picky pink potato": QJ VOD 3019.65–3048.75 cut to 21.6 s; cam = speaker (M = Masayoshi, Q = QuarterJade)
const QJ_POTATO = mk({src: 'jx/qj_potato.mp4', total: 21.6, words: QJPOT as W[],
  title: [['He had ONE brainrot… '], ['QuarterJade', '#FFE14D'], [' took it']],
  acts: [{t: 1.1, text: '*HIS ONLY BRAINROT*', st: 'checking_orange', d: 1.5}, {t: 9.2, text: '*STOLE IT ANYWAY*', st: 'money_lime', d: 1.4}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 5.8, col: '#ffffff'}, {t: 7.6, col: '#ff2a2a'}, {t: 10.75, col: '#ff2a2a'}, {t: 12.25, col: '#ffffff'}, {t: 20.5, col: '#ff2a2a'}],
  punch: [7.6, 10.75, 19.3],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 5.8, f: 'g-camera-flash-sfx', v: 0.5, d: 2.07}, {t: 7.6, f: 'g-fahhh-sfx', v: 0.45, d: 2.33},
    {t: 10.75, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 12.25, f: 'jorho-flash', v: 0.6, d: 1.95}, {t: 19.3, f: 'g-minecraft-hit-soundmp3converter', v: 0.6, d: 1.1},
    {t: 20.5, f: 'user-tuco-get-out', v: 0.3, d: 1.04}]});

// 12-29 QuarterJade VOD 6152.7–6178.6 + Sydeon VOD (synced +48.59 s on her build clip): Sydeon traps herself under her stairs;
// cam = speaker (Sydeon for her lines, QJ for "how do you build?" / "wait, this is fun"), QJ gameplay bottom, both streams' audio mixed
const QJ_BUILD = mk({src: 'jx/qj_buildstack.mp4', total: 18.1, words: QJBUILD as W[],
  title: [['Sydeon got '], ['STUCK', '#FF2A2A'], [' under her own stairs']],
  acts: [{t: 3.85, text: '*FIRST TIME BUILDING*', st: 'checking_orange', d: 1.5}],
  flashes: [{t: 0.02, col: '#ffffff'}, {t: 1.88, col: '#ffffff'}, {t: 6.4, col: '#ff2a2a'}, {t: 10.3, col: '#ffffff'}, {t: 12.14, col: '#ff2a2a'}, {t: 15.46, col: '#ffffff'}],
  punch: [0.05, 6.4, 7.5, 12.14, 14.98],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 1.88, f: 'g-camera-flash-sfx', v: 0.5, d: 2.07}, {t: 6.4, f: 'user-gunshot', v: 0.33, d: 3.71},
    {t: 7.5, f: 'user-vine-boom', v: 0.13, d: 1.31}, {t: 10.3, f: 'g-camera-flash-sfx', v: 0.5, d: 2.07}, {t: 12.14, f: 'g-fahhh-sfx', v: 0.6, d: 2.33},
    {t: 14.98, f: 'g-ceeday-huh-sound-effect-1', v: 0.6, d: 1.2}, {t: 15.46, f: 'g-camera-flash-sfx', v: 0.5, d: 2.07}]});

export const Stack = {QjPotato: QJ_POTATO.Comp, QjBuild: QJ_BUILD.Comp};
export const STACK_MS = {QjPotato: Math.round(QJ_POTATO.total * 1000), QjBuild: Math.round(QJ_BUILD.total * 1000)};
