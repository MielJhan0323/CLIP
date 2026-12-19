// MODO RIPS (ClipFarm brief 2026-12-19): only the provided Modo Rips video; every clip shows the RIP, the PULL and the HYPE.
// Look = the deagzzz Speed race reference (user 12-18): full-frame vertical, TEXTPRO lite phrase captions (CapCut look),
// typed *action* lines with typing SFX, colour flash on each hit, slam ending. Never say Modo works with Pokémon.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {DEAG, CAPTION_ROT, DeagText} from '../fn/deag';
import W0 from '../modo_words.json';
import BE28 from './beast_e2_8.words.json';
import BE33 from './beast_e3_3.words.json';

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
  acts: {t: number; text: string; st: 'checking_orange' | 'money_lime'; d?: number}[]; flashes: {t: number; col: string}[]; black?: number[]; bw?: [number, number][]; endEmoji?: string;
  punch: number[]; sfx: {t: number; f: string; v: number; d: number}[]; end: string; music: [string, number, number]; mute?: [number, number][]; src?: string; words?: Wd[]; capCol?: string; plainTitle?: boolean; introZoom?: boolean; whiteTop?: number};

const mk = (c: Cfg) => {
  const offs: number[] = []; let acc = 0; for (const [a, b] of c.segs) { offs.push(acc); acc += b - a; }
  const total = acc;
  const at = (s: number) => { for (let i = 0; i < c.segs.length; i++) { const [a, b] = c.segs[i]; if (s >= a - 0.05 && s <= b + 0.05) return offs[i] + Math.max(0, s - a); } return -1; };
  const words0 = (c.words ?? WORDS).filter((w) => c.segs.some(([a, b]) => w.startMs / 1000 >= a && w.endMs / 1000 <= b + 0.05)).map((w) => ({...w, o: at(w.startMs / 1000), e: at(w.endMs / 1000)}));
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
    const iz = c.introZoom ? interpolate(o, [0, 0.5], [1.3, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)}) : 1; // zoom-out intro (user 12-19)
    const k = shot.k * (1 + 0.035 * Math.min(1, sinceShot / 2.5) + pk) * iz;
    const cy = shot.cy ?? 540;
    const WT = c.whiteTop ?? 0, vc = WT ? WT + (1920 - WT) / 2 : 960; // white block on top (user 12-19): footage moved down under it
    const x = 540 - shot.cx * k, y = vc - cy * k;
    const phi = ph.findIndex((p) => o >= p.a && o < p.b);
    const flash = c.flashes.reduce((m, fl) => { const e = o - at(fl.t); return e >= 0 && e < 0.3 ? {a: 0.75 * (1 - e / 0.3), col: fl.col} : m; }, {a: 0, col: '#fff'});
    // CapCut 'black flash 2' (ref 6.4–7.2 s): frame dips to near-black over 0.3 s, snaps back on the hit
    const blk = (c.black ?? []).reduce((m, bt) => { const e = at(bt) - o; return e > 0 && e <= 0.3 ? Math.max(m, 0.85 * (1 - e / 0.3)) : m; }, 0);
    const isBw = (c.bw ?? []).some(([a, b]) => src >= a && src < b);
    const endA = o > total - 1.6; // warm vintage end grade (ref Clix 'W CLIX')
    const grade = isBw ? 'grayscale(1) contrast(1.25)' : endA ? 'sepia(0.35) saturate(0.8) contrast(1.08) brightness(0.92)' : 'none';
    const fadeOut = interpolate(o, [total - 0.45, total], [0, 0.85], clamp);
    const tA = o < 0.15 ? 1 - o / 0.15 : 0; // opener flash-in
    const [t1, hi, t2] = c.title;
    return <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {c.segs.map(([a, b], i) => <Sequence key={i} from={Math.round(offs[i] * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <div style={{position: 'absolute', left: x, top: y, width: 1920 * k, height: 1080 * k, filter: grade}}>
          <OffthreadVideo src={staticFile(c.src ?? 'modo/modo.mp4')} startFrom={Math.round(a * FPS)} style={{width: '100%', height: '100%'}}
            volume={(fr) => { const s = a + fr / FPS; return (c.mute ?? []).some(([m0, m1]) => s >= m0 && s < m1) ? 0 : 1; }} />
        </div></Sequence>)}
      {WT > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: WT, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 60px 0'}}>
        <div style={{textAlign: 'center', fontFamily: 'Montserrat, Arial', fontWeight: 800, fontSize: 56, lineHeight: 1.25, color: '#111'}}>
          {t1}<span style={{color: '#e8b900'}}>{hi}</span>{t2} <Img src={staticFile(`emoji-ios/${c.emoji}.png`)} style={{width: 52, height: 52, verticalAlign: '-9px'}} /></div></div>}
      {/* TikTok-style title (white bg per line) */}
      {!WT && <div style={{position: 'absolute', left: 60, right: 60, top: 150, textAlign: 'center', fontFamily: 'Montserrat, Arial', fontWeight: 800, fontSize: 50, lineHeight: 1.32, opacity: interpolate(o, [0, 0.12], [0, 1], clamp)}}>
        <span style={c.plainTitle ? {color: '#fff', textShadow: '0 3px 8px rgba(0,0,0,.85)'} : {background: '#fff', color: '#111', borderRadius: 10, padding: '4px 16px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>
          {t1}<span style={{color: c.plainTitle ? '#ffe81a' : '#e8b900'}}>{hi}</span>{t2} <Img src={staticFile(`emoji-ios/${c.emoji}.png`)} style={{width: 46, height: 46, verticalAlign: '-8px'}} /></span></div>}
      {/* typed *action* lines */}
      {c.acts.map((ac, i) => { const a = at(ac.t), d = ac.d ?? 1.6; if (o < a || o > a + d) return null;
        return <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center'}}>
          <DeagText st={/^\*/.test(ac.text) ? {...DEAG[ac.st], anim: 'type', stag: 0.06, fade: 0.07} : DEAG[ac.st]} words={ac.text.split(' ')} t={o - a} life={d} sizeMul={0.95} /></div>; })}
      {/* captions like ref (Clix podcast edit): words build in one by one, white caps, ONE keyword coloured + glow, lower-middle */}
      {phi >= 0 && o < total - 1.6 && (() => { const p = ph[phi]; const ws = p.w.map((w) => ({t: w.t.replace(/[^A-Za-z0-9$%',.\-]/g, '').toUpperCase(), o: w.o})).filter((w) => w.t);
        const money = ws.findIndex((w) => /\$|\d/.test(w.t)); const key = money >= 0 ? money : ws.reduce((m, w, i) => (w.t.length > ws[m].t.length ? i : m), 0);
        const col = money >= 0 ? '#5dff3a' : c.capCol ?? ['#ffe81a', '#5dff3a', '#2ee8ff'][phi % 3];
        const big = money >= 0 && ws.length === 1;
        return <div style={{position: 'absolute', left: 40, right: 40, top: 1240, textAlign: 'center', fontFamily: 'LemonMilk', fontWeight: 700, fontSize: big ? 84 : 56, letterSpacing: 3, lineHeight: 1.15}}>
          {ws.map((w, i) => { const e = o - w.o; if (e < 0) return null; const sc = interpolate(e, [0, 0.08, 0.14], [0.7, 1.08, 1], clamp);
            const kc = i === key ? col : '#fff';
            return <span key={i} style={{display: 'inline-block', margin: '0 10px', transform: `scale(${sc})`, color: kc,
              textShadow: `0 4px 10px rgba(0,0,0,.8), 0 0 ${i === key ? 22 : 6}px ${i === key ? kc : 'rgba(0,0,0,.5)'}`, WebkitTextStroke: '1.5px rgba(0,0,0,.45)'}}>{w.t}</span>; })}</div>; })()}
      {/* ending like ref: warm grade + emoji + typed orange *W …* line */}
      {endA && <div style={{position: 'absolute', left: 0, right: 0, top: 1150, textAlign: 'center'}}>
        <Img src={staticFile(`emoji-ios/${c.endEmoji ?? '1f480'}.png`)} style={{width: 150, height: 150, transform: `scale(${interpolate(o - (total - 1.6), [0, 0.1, 0.18], [0.5, 1.1, 1], clamp)})`}} />
        <div style={{marginTop: 20}}><DeagText st={{...DEAG.checking_orange, anim: 'type', stag: 0.06, fade: 0.07}} words={c.end.split(' ')} t={o - (total - 1.6)} life={1.6} sizeMul={0.9} lite /></div></div>}
      {fadeOut > 0 && <AbsoluteFill style={{background: '#000', opacity: fadeOut}} />}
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
      <Sequence from={Math.round((total - 1.6) * FPS)} durationInFrames={Math.round(0.8 * FPS)}><Audio src={staticFile('sfx/g-typing-sfx.mp3')} volume={0.55} /></Sequence>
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
  end: '*W PULL*', bw: [[63.45, 64.2]], endEmoji: '1f480', music: ['rat-dance-full.mp3', 0.07, 107],
});


// BEAST GAMES (Clouted brief, #PrimePartner #BeastGames): approved folder footage only, clip audio only (music TBD), sample-2 look
// (full-screen vertical, one plain white hook line on top, word-by-word captions, key word yellow). Big stakes: the half-million button.
const BEAST_BUTTON = mk({
  src: 'beast/e2_8.mp4', words: BE28 as Wd[], capCol: '#ffe81a', plainTitle: true,
  segs: [[0, 1.6], [4.0, 6.7], [7.6, 12.8], [14.5, 17.5], [22.0, 25.2]],
  shots: [{t: 0, cx: 1050, k: 1.78}, {t: 4.0, cx: 1150, k: 1.78}, {t: 6.0, cx: 1500, k: 1.78}, {t: 7.6, cx: 860, k: 1.78}, {t: 9.0, cx: 960, k: 1.78},
    {t: 10.0, cx: 700, k: 1.78}, {t: 12.0, cx: 900, k: 1.78}, {t: 14.5, cx: 720, k: 1.78}, {t: 22.0, cx: 960, k: 1.78}, {t: 23.0, cx: 960, k: 1.78}, {t: 24.4, cx: 1600, k: 1.78}],
  title: ['This button is worth ', 'half a million dollars', '… would you press it?'], emoji: '1f633',
  acts: [{t: 4.1, text: '*$500,000 BUTTON*', st: 'money_lime', d: 1.8}, {t: 14.6, text: '*HE THINKS ABOUT IT*', st: 'checking_orange', d: 2.0}],
  flashes: [{t: 0.02, col: '#ffffff'}, {t: 5.0, col: '#3dff5a'}, {t: 22.0, col: '#3dff5a'}], black: [22.0],
  punch: [0.05, 4.1, 5.0, 7.7, 9.5, 10.0, 12.0, 14.6, 22.0, 23.1],
  sfx: [{t: 0.0, f: 'g-ding-sfx', v: 0.25, d: 1.2}, {t: 5.0, f: 'g-money-sfx', v: 0.22, d: 1.3}, {t: 14.5, f: 'g-riser-loud', v: 0.5, d: 3.0}, {t: 22.0, f: 'g-money-sfx', v: 0.22, d: 1.3}, {t: 23.5, f: 'g-akward-sfx', v: 0.22, d: 1.4}],
  end: '*WOULD YOU TAKE THE DEAL?*', endEmoji: '1f4b0', music: ['rat-dance-full.mp3', 0, 0]});

// BEAST SNAKES (user 12-19: same footage as sample 3, white-box title, impostor-syndrome hit, intro zoom). Letterboxed source → k 2.1 hides the bars.
const SK = (t: number, cx: number): Shot => ({t, cx, k: 2.36}); // picture is 1920×820 inside the frame (bars 130 px)
const BEAST_SNAKES = mk({
  src: 'beast/e3_3.mp4', words: BE33 as Wd[], capCol: '#ffe81a', introZoom: true, whiteTop: 380,
  segs: [[2.0, 6.8], [14.5, 41.9]] /* user 12-19: never cut the reactions */,
  shots: [SK(2.0, 640), SK(4.0, 760), SK(5.0, 620), SK(6.0, 700), SK(14.5, 1240), SK(15.5, 960), SK(16.0, 760), SK(17.0, 1440), SK(18.0, 960), SK(21.0, 670), SK(22.0, 960), SK(23.0, 1150),
    SK(24.0, 420), SK(25.0, 670), SK(26.3, 780), SK(27.0, 1060), SK(28.0, 860), SK(29.0, 780), SK(30.0, 1150), SK(31.4, 580), SK(36.0, 960), SK(37.0, 1150), SK(39.0, 1060), SK(40.0, 770)],
  title: ['Nobody knew why there was a ', 'glass box', ' on their board… until this'], emoji: '1f633',
  acts: [{t: 18.35, text: '*SNAKES INCOMING*', st: 'checking_orange', d: 1.6}],
  flashes: [{t: 2.02, col: '#ffffff'}, {t: 18.35, col: '#ff3b3b'}, {t: 21.75, col: '#ffffff'}, {t: 29.85, col: '#ff3b3b'}], black: [18.35],
  punch: [2.05, 3.7, 4.7, 14.6, 15.6, 17.3, 20.6, 22.7, 24.4, 26.4, 28.5, 31.5, 33.2, 37.1, 39.4],
  sfx: [{t: 2.0, f: 'g-ding-sfx', v: 0.14, d: 0.9}, {t: 16.15, f: 'g-riser-loud', v: 0.4, d: 1.1}, {t: 18.35, f: 'g-impostor-syndrome', v: 0.3, d: 1.5},
    {t: 21.75, f: 'g-shock-sfx', v: 0.18, d: 0.9}, {t: 29.85, f: 'g-akward-sfx', v: 0.2, d: 1.4}, {t: 36.45, f: 'g-ceeday-huh-sound-effect-1', v: 0.18, d: 0.6}],
  end: '*WOULD YOU STAY IN?*', endEmoji: '1f480', music: ['rat-dance-full.mp3', 0, 0]});
export const Modo = {BeastSnakes: BEAST_SNAKES.Comp, BeastButton: BEAST_BUTTON.Comp, Demo: DEMO.Comp};
export const MODO_MS = {BeastSnakes: Math.round(BEAST_SNAKES.total * 1000), BeastButton: Math.round(BEAST_BUTTON.total * 1000), Demo: Math.round(DEMO.total * 1000)};
