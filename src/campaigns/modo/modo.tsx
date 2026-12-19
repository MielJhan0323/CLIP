// MODO RIPS (ClipFarm brief 2026-12-19): only the provided Modo Rips video; every clip shows the RIP, the PULL and the HYPE.
// Look = the deagzzz Speed race reference (user 12-18): full-frame vertical, TEXTPRO lite phrase captions (CapCut look),
// typed *action* lines with typing SFX, colour flash on each hit, slam ending. Never say Modo works with Pokémon.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {DEAG, CAPTION_ROT, DeagText} from '../fn/deag';
import W0 from '../modo_words.json';

loadFont({family: 'LemonMilk', url: staticFile('fonts/LEMONMILK-Bold.otf'), weight: '700'});
loadFont({family: 'LemonMilkIt', url: staticFile('fonts/LEMONMILK-BoldItalic.otf'), weight: '700'});
const FPS = 30;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type Wd = {text: string; startMs: number; endMs: number};
const WORDS = W0 as Wd[];

// shot: source second, crop centre x (px in the 1920×1080 source), scale. PANEL = the app's card panel on the left (0–565 px)
type Shot = {t: number; cx: number; k: number; cy?: number};
const PANEL = (t: number): Shot => ({t, cx: 282, k: 1.92, cy: 414}); // logo sits under the title
type Cfg = {segs: [number, number][]; shots: Shot[]; title: [string, string, string]; emoji: string;
  acts: {t: number; text: string; st: 'checking_orange' | 'money_lime'; d?: number}[]; flashes: {t: number; col: string}[]; black?: number[];
  punch: number[]; sfx: {t: number; f: string; v: number; d: number}[]; end: string; music: [string, number, number]; mute?: [number, number][]};

const mk = (c: Cfg) => {
  const offs: number[] = []; let acc = 0; for (const [a, b] of c.segs) { offs.push(acc); acc += b - a; }
  const total = acc;
  const at = (s: number) => { for (let i = 0; i < c.segs.length; i++) { const [a, b] = c.segs[i]; if (s >= a - 0.05 && s <= b + 0.05) return offs[i] + Math.max(0, s - a); } return -1; };
  const words0 = WORDS.filter((w) => c.segs.some(([a, b]) => w.startMs / 1000 >= a && w.endMs / 1000 <= b + 0.05)).map((w) => ({...w, o: at(w.startMs / 1000), e: at(w.endMs / 1000)}));
  const words = words0;
  // phrases ≤ 6 words, break on pause > 0.45 s or end punctuation
  const ph: {w: {t: string; o: number}[]; a: number; b: number}[] = [];
  words.forEach((w, i) => { const l = ph[ph.length - 1]; const p = words[i - 1];
    if (l && l.w.length < 6 && w.o - p.e < 0.45 && !/[.?!]$/.test(p.text)) l.w.push({t: w.text, o: w.o}); else ph.push({w: [{t: w.text, o: w.o}], a: w.o, b: 0}); });
  ph.forEach((p, i) => (p.b = Math.min(ph[i + 1]?.a ?? total, p.w[p.w.length - 1].o + 1.1)));

  const Comp: React.FC = () => {
    const f = useCurrentFrame(); const o = f / FPS;
    // which source second is on screen
    let si = 0; for (let i = 0; i < c.segs.length; i++) if (o >= offs[i]) si = i;
    const src = c.segs[si][0] + (o - offs[si]);
    const shot = [...c.shots].reverse().find((s) => s.t <= src + 0.001) ?? c.shots[0];
    const sinceShot = src - shot.t;
    const pk = c.punch.reduce((m, p) => { const e = o - at(p); return e >= 0 && e < 0.35 ? Math.max(m, 0.1 * (1 - e / 0.35)) : m; }, 0);
    const k = shot.k * (1 + 0.035 * Math.min(1, sinceShot / 2.5) + pk);
    const cy = shot.cy ?? 540;
    const x = 540 - shot.cx * k, y = 960 - cy * k;
    const phi = ph.findIndex((p) => o >= p.a && o < p.b);
    const flash = c.flashes.reduce((m, fl) => { const e = o - at(fl.t); return e >= 0 && e < 0.3 ? {a: 0.75 * (1 - e / 0.3), col: fl.col} : m; }, {a: 0, col: '#fff'});
    // CapCut 'black flash 2' (ref 6.4–7.2 s): frame dips to near-black over 0.3 s, snaps back on the hit
    const blk = (c.black ?? []).reduce((m, bt) => { const e = at(bt) - o; return e > 0 && e <= 0.3 ? Math.max(m, 0.85 * (1 - e / 0.3)) : m; }, 0);
    const tA = o < 0.15 ? 1 - o / 0.15 : 0; // opener flash-in
    const [t1, hi, t2] = c.title;
    return <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {c.segs.map(([a, b], i) => <Sequence key={i} from={Math.round(offs[i] * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <div style={{position: 'absolute', left: x, top: y, width: 1920 * k, height: 1080 * k}}>
          <OffthreadVideo src={staticFile('modo/modo.mp4')} startFrom={Math.round(a * FPS)} style={{width: '100%', height: '100%'}}
            volume={(fr) => { const s = a + fr / FPS; return (c.mute ?? []).some(([m0, m1]) => s >= m0 && s < m1) ? 0 : 1; }} />
        </div></Sequence>)}
      {/* TikTok-style title (white bg per line) */}
      <div style={{position: 'absolute', left: 60, right: 60, top: 150, textAlign: 'center', fontFamily: 'Montserrat, Arial', fontWeight: 800, fontSize: 50, lineHeight: 1.32, opacity: interpolate(o, [0, 0.12], [0, 1], clamp)}}>
        <span style={{background: '#fff', color: '#111', borderRadius: 10, padding: '4px 16px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>
          {t1}<span style={{color: '#e8b900'}}>{hi}</span>{t2} <Img src={staticFile(`emoji-ios/${c.emoji}.png`)} style={{width: 46, height: 46, verticalAlign: '-8px'}} /></span></div>
      {/* typed *action* lines */}
      {c.acts.map((ac, i) => { const a = at(ac.t), d = ac.d ?? 1.6; if (o < a || o > a + d) return null;
        return <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center'}}>
          <DeagText st={DEAG[ac.st]} words={ac.text.split(' ')} t={o - a} life={d} sizeMul={0.95} /></div>; })}
      {/* TEXTPRO lite captions, word-synced */}
      {phi >= 0 && (() => { const p = ph[phi]; const ws = p.w.map((w) => [w.t.replace(/[^A-Za-z0-9$%'?!,.\-]/g, '').toUpperCase(), w.o - p.a] as [string, number]).filter(([w]) => w);
        let n1 = 0, len = 0; for (const [w] of ws) { if (n1 > 0 && len + w.length > 14) break; len += w.length + 1; n1++; }
        const lines = [ws.slice(0, n1), ws.slice(n1)].filter((l) => l.length); const st = DEAG[CAPTION_ROT[phi % CAPTION_ROT.length]];
        return <div style={{position: 'absolute', left: 0, right: 0, top: 1380, textAlign: 'center'}}>
          {lines.map((l, li) => <DeagText key={li} st={st} words={l.map(([w]) => w)} wt={l.map(([, t]) => t)} t={o - p.a} life={p.b - p.a} sizeMul={1.1} lite
            acc={(kk) => li === lines.length - 1 && kk === l.length - 1} />)}</div>; })()}
      {/* ending slam */}
      {o > total - 1.5 && <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center'}}>
        <DeagText st={DEAG.ending_gold} words={c.end.split(' ')} t={o - (total - 1.5)} life={1.5} /></div>}
      {blk > 0 && <AbsoluteFill style={{background: '#000', opacity: blk}} />}
      {flash.a > 0 && <AbsoluteFill style={{background: flash.col, opacity: flash.a, mixBlendMode: 'screen'}} />}
      {tA > 0 && <AbsoluteFill style={{background: '#fff', opacity: tA}} />}
      {/* audio */}
      <Audio src={staticFile(`music/${c.music[0]}`)} startFrom={Math.round(c.music[2] * FPS)}
        volume={(fr) => { const t = fr / FPS; return c.music[1] * (t < 1.6 ? 1.8 : 1) * Math.min(1, (total - t) / 0.4); }} />
      {c.sfx.map((s, i) => { const a = at(s.t); return a < 0 ? null : <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.max(1, Math.round(s.d * FPS))}>
        <Audio src={staticFile(`sfx/${s.f}.mp3`)} volume={(fr) => s.v * Math.min(1, (s.d * FPS - fr) / 4)} /></Sequence>; })}
      {c.acts.map((ac, i) => <Sequence key={'ty' + i} from={Math.round(at(ac.t) * FPS)} durationInFrames={Math.round(Math.min(1.2, ac.text.length * 0.06 + 0.2) * FPS)}>
        <Audio src={staticFile('sfx/g-typing-sfx.mp3')} volume={0.55} /></Sequence>)}
    </AbsoluteFill>;
  };
  return {Comp, total};
};

// DEMO: "Come on, come on…" (the rip) → the $1,698 pull on the app → the theater erupts → "That's paying off my student loans"
const DEMO = mk({
  segs: [[52.95, 61.75], [63.45, 64.2], [65.3, 68.75], [69.25, 71.6]],
  shots: [{t: 52.95, cx: 1150, k: 1.8}, PANEL(54.6), {t: 59.0, cx: 1150, k: 1.8}, PANEL(60.7), {t: 63.45, cx: 1440, k: 1.8},
    {t: 65.3, cx: 900, k: 1.8}, {t: 67.2, cx: 960, k: 1.8}, {t: 69.25, cx: 880, k: 1.8}],
  title: ['Ripping packs on ', 'Modo Rips', '… wait for the pull'], emoji: '1f440',
  acts: [{t: 53.3, text: '*RIPS A PACK*', st: 'checking_orange'}, {t: 57.3, text: '*THE PULL*', st: 'checking_orange', d: 1.4},
    {t: 60.8, text: '*$1,698 HIT*', st: 'money_lime', d: 1.0}, {t: 63.5, text: '*THEATER LOSES IT*', st: 'checking_orange'}],
  flashes: [{t: 57.3, col: '#ffffff'}, {t: 60.8, col: '#3dff5a'}, {t: 69.3, col: '#ffffff'}], black: [57.3, 60.8],
  punch: [57.3, 59.9, 60.8, 63.45, 69.3],
  sfx: [{t: 52.95, f: 'g-ding-sfx', v: 0.35, d: 1.2}, {t: 53.0, f: 'g-riser-loud', v: 0.55, d: 4.3}, {t: 57.3, f: 'g-anime-wow-sound-effect', v: 0.45, d: 1.5},
    {t: 60.8, f: 'g-money-sfx', v: 0.4, d: 1.2}, {t: 69.3, f: 'g-ding-sfx', v: 0.3, d: 1.0}],
  end: '*STUDENT LOANS PAID*', music: ['rat-dance-full.mp3', 0.07, 107],
});

export const Modo = {Demo: DEMO.Comp};
export const MODO_MS = {Demo: Math.round(DEMO.total * 1000)};
