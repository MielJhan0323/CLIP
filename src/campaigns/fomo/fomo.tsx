// fomo × ClipFarm — Creator Aura Edits (12-23). Cinematic aura style per brief refs (fomo TikToks):
// interview quote leads, b-roll cut on the beat (baked into src by scratchpad/fomo/build_fomo.py), clean white Inter captions
// with serif-italic accent words (numbers gold), small lowercase "fomo" wordmark, soft vignette + bottom fade, aura music, subtle whooshes/impacts.
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {SANS, SERIF} from '../../mgFonts';

const FPS = 30;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type Wd = {text: string; startMs: number; endMs: number};
type Cfg = {src: string; total: number; words: Wd[]; accent: string[]; gold: string[]; title: [string, string, string];
  music: [string, number, number]; sfx: {t: number; f: string; v: number; d: number}[]; flashes: number[]; punch: number[]; endCard?: number};

const phrases = (ws: Wd[]) => {
  const out: {w: {t: string; o: number}[]; s: number; e: number}[] = [];
  let cur: {t: string; o: number}[] = []; let last = -1, end = 0;
  ws.forEach((x) => {
    const t = x.text.trim(); if (!t) return; const s = x.startMs / 1000;
    if (cur.length && (cur.length >= 3 || s - last > 0.35 || /[.,?!]$/.test(cur[cur.length - 1].t))) { out.push({w: cur, s: cur[0].o, e: end}); cur = []; }
    cur.push({t, o: s}); last = x.endMs / 1000; end = last;
  });
  if (cur.length) out.push({w: cur, s: cur[0].o, e: end});
  return out;
};

const mk = (c: Cfg) => {
  const ph = phrases(c.words);
  const Comp: React.FC = () => {
    const f = useCurrentFrame(); const o = f / FPS;
    const pi = ph.findIndex((p, i) => o >= p.s && o < (ph[i + 1]?.s ?? p.e + 0.6) && o < p.e + 0.6);
    const fl = c.flashes.reduce((m, t) => { const e = o - t; return e >= 0 && e < 0.18 ? Math.max(m, 0.85 * (1 - e / 0.18)) : m; }, 0);
    const pu = c.punch.reduce((m, t) => { const e = o - t; return e >= 0 && e < 0.5 ? Math.max(m, 0.07 * Math.sin(Math.min(1, e / 0.12) * Math.PI / 2) * (1 - Math.max(0, e - 0.12) / 0.38)) : m; }, 0);
    const drift = 1.04 + 0.03 * (o / c.total);
    const tA = interpolate(o, [0, 0.15], [0, 1], clamp);
    return <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${drift + pu})`}}>
        <OffthreadVideo src={staticFile(c.src)} style={{width: 1080, height: 1920}} />
      </AbsoluteFill>
      {/* cinematic: vignette + bottom fade (hides source lower-third) */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 45%, rgba(0,0,0,.55) 100%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 700, background: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,.85) 30%, #000 46%, #000 100%)'}} />
      {/* wordmark */}
      <div style={{position: 'absolute', right: 64, top: 120, fontFamily: SANS, fontWeight: 800, fontSize: 40, color: '#fff', letterSpacing: -1, opacity: 0.92, textShadow: '0 2px 10px rgba(0,0,0,.6)'}}>fomo</div>
      {/* hook title (first 3 s) */}
      {o < 3.2 && <div style={{position: 'absolute', left: 70, right: 70, top: 250, textAlign: 'center', opacity: tA * interpolate(o, [2.8, 3.2], [1, 0], clamp), color: '#fff', textShadow: '0 4px 18px rgba(0,0,0,.8)'}}>
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 58, letterSpacing: -1.5}}>{c.title[0]}</span>
        <span style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 84, color: '#f3d27a', margin: '0 10px'}}>{c.title[1]}</span>
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 58, letterSpacing: -1.5}}>{c.title[2]}</span></div>}
      {/* captions: 1–3 words, lowercase Inter 800, accent words serif italic, numbers gold glow */}
      {pi >= 0 && (!c.endCard || o < c.endCard) && <div style={{position: 'absolute', left: 50, right: 50, top: 1230, textAlign: 'center', lineHeight: 1.05}}>
        {ph[pi].w.map((w, i) => { const e = o - w.o; if (e < 0) return null;
          const raw = w.t.replace(/[^A-Za-z0-9$%'\-]/g, ''); const k = raw.toLowerCase();
          const gold = c.gold.includes(k) || /\d/.test(k); const acc = gold || c.accent.includes(k);
          const bl = interpolate(e, [0, 0.12], [8, 0], clamp); const y = interpolate(e, [0, 0.14], [18, 0], clamp); const op = interpolate(e, [0, 0.1], [0, 1], clamp);
          return <span key={i} style={{display: 'inline-block', margin: '0 12px', opacity: op, filter: `blur(${bl}px)`, transform: `translateY(${y}px)`,
            fontFamily: acc ? SERIF : SANS, fontStyle: acc ? 'italic' : 'normal', fontWeight: acc ? 400 : 800, fontSize: acc ? 122 : 84, letterSpacing: acc ? 0 : -2,
            color: gold ? '#f3d27a' : '#fff', textShadow: gold ? '0 0 28px rgba(243,190,90,.55), 0 4px 14px rgba(0,0,0,.8)' : '0 4px 16px rgba(0,0,0,.85)'}}>{acc ? k : k}</span>; })}
      </div>}
      {fl > 0 && <AbsoluteFill style={{background: '#fff', opacity: fl}} />}
      <Audio src={staticFile(`music/${c.music[0]}`)} startFrom={Math.round(c.music[2] * FPS)} volume={(fr) => c.music[1] * Math.min(1, fr / 6) * Math.min(1, (c.total * FPS - fr) / 15)} />
      {c.sfx.map((s, i) => <Sequence key={i} from={Math.round(s.t * FPS)} durationInFrames={Math.max(1, Math.round(s.d * FPS))}><Audio src={staticFile(`sfx/${s.f}.mp3`)} volume={s.v} /></Sequence>)}
    </AbsoluteFill>;
  };
  return {Comp, total: c.total};
};

import SRW from './seyong_rewards.words.json';
const SEYONG_REWARDS = mk({src: 'fomo/seyong_rewards.mp4', total: 15.87, words: (SRW as Wd[]).filter((w) => w.text.trim() !== 'And' && w.text.trim() !== 'You' && w.text.trim() !== 'know,'),
  // Se Yong Park (fomo co-founder), The Block @ Breakpoint 543.08–555.5 + 968.26–970.85; b-roll from fomo's own TikTok (charts, basketball event, Times Square, skyline logo)
  accent: ['creators', 'social', 'trading', 'great', 'category'], gold: ['30', 'million', '10'],
  title: ['fomo has paid', '~$30 million', 'to its creators'],
  music: ['empire-slowed.mp3', 0.42, 0],
  flashes: [3.85, 9.65, 13.8], punch: [1.3, 3.93],
  sfx: [{t: 1.28, f: 'mg-boom', v: 0.4, d: 4.91}, {t: 3.8, f: 'mg-whoosh', v: 0.45, d: 2.19}, {t: 9.6, f: 'mg-swoosh', v: 0.4, d: 4.05}, {t: 13.6, f: 'mg-whoosh', v: 0.45, d: 2.19}]});

export const Fomo = {SeyongRewards: SEYONG_REWARDS.Comp};
export const FOMO_MS = {SeyongRewards: Math.round(SEYONG_REWARDS.total * 1000)};
