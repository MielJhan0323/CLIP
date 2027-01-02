// MODO RIPS (ClipFarm brief 2026-12-19): only the provided Modo Rips video; every clip shows the RIP, the PULL and the HYPE.
// Look = the deagzzz Speed race reference (user 12-18): full-frame vertical, TEXTPRO lite phrase captions (CapCut look),
// typed *action* lines with typing SFX, colour flash on each hit, slam ending. Never say Modo works with Pokémon.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {PhraseCaps, buildPhrases} from '../shared/PhraseCaps';
import {DEAG, CAPTION_ROT, DeagText} from '../fn/deag';
import W0 from '../modo_words.json';
import BE28 from './beast_e2_8.words.json';
import BE33 from './beast_e3_3.words.json';
import BE212 from './beast_e2_12.words.json';
import BE213 from './beast_e2_13.words.json';
import BE31 from './beast_e3_1.words.json';
import BE312 from './beast_e3_12.words.json';
import BE25 from './beast_e2_5.words.json';
import BE21 from './beast_e2_1.words.json';
import BE15 from './beast_e1_5.words.json';
import BE24 from './beast_e2_4.words.json';
import BE210 from './beast_e2_10.words.json';
import BE18 from './beast_e1_8.words.json';
import BE16 from './beast_e1_6.words.json';
import BE12X from './beast_e1_2x.words.json';
import BE34 from './beast_e3_4.words.json';
import BECH from './beast_e2_chess.words.json';
import BEMAG from './beast_mag.words.json';
import BE37 from './beast_e3_7.words.json';
import BE36 from './beast_e3_6.words.json';
import BE216 from './beast_e2_16.words.json';
import BE35 from './beast_e3_5.words.json';
import BGBTN from './bg_button2.words.json';
import BGDIS from './bg_distract.words.json';
import BGROA from './bg_roach.words.json';
import BGFLG from './bg_flags.words.json';
import BE19 from './beast_e1_9.words.json';
import BT1 from './bt_ep1.words.json';
import BT2 from './bt_ep2.words.json';
import BTW from './bt_worms_fx.words.json';
import BTW3 from './bt_worms_v3.words.json';
import BTW5 from './bt_worms_v5.words.json';
import NANAK from './nana_kevin.words.json';
import NANAS from './nana_society.words.json';
import NANAP from './nana_peel.words.json';
import NANAK2 from './nana_king.words.json';
import NANAC from './nana_couch.words.json';
import NANAF from './nana_fly.words.json';
import NANAM from './nana_mark.words.json';
import BTG from './bt_garlic.words.json';
import BTC from './bt_chilli.words.json';
import BTB from './bt_beer.words.json';
import BTN from './bt_natto.words.json';
import BTO from './bt_nobody.words.json';
import BTP from './bt_plate.words.json';
import BTM from './bt_mezcal.words.json';
import BTH from './bt_hoff.words.json';
import CSAM from './bt_clash_samsung.words.json';
import CSAMQ from './bt_clash_samsungq.words.json';
import CS61 from './bt_clash_61.words.json';
import CSKV from './bt_clash_korver.words.json';
import CSRV from './bt_clash_reveal.words.json';
import CSMS from './bt_clash_miss.words.json';
import C2016 from './bt_clash_2016.words.json';
import CPRES from './bt_clash_pres.words.json';
import BTS from './bt_static.words.json';
import BTE from './bt_ears.words.json';
import BTL from './bt_loser.words.json';
import BTMY from './bt_mayo.words.json';
import BTRV from './bt_review.words.json';
import BTSB from './bt_sub.words.json';
import BTTP from './bt_tap.words.json';
import BTSM from './bt_samosa.words.json';
import BTHS from './bt_hotsauce.words.json';
import BTHR from './bt_horse.words.json';
import BTRP from './bt_reaper.words.json';

loadFont({family: 'LemonMilk', url: staticFile('fonts/LEMONMILK-Bold.otf'), weight: '700'});
loadFont({family: 'LemonMilkIt', url: staticFile('fonts/LEMONMILK-BoldItalic.otf'), weight: '700'});
const FPS = 30;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type Wd = {text: string; startMs: number; endMs: number};
const WORDS = W0 as Wd[];

// shot: source second, crop centre x (px in the 1920×1080 source), scale. PANEL = the app's card panel on the left (0–565 px)
type Shot = {t: number; cx: number; k: number; cy?: number};
const PANEL = (t: number): Shot => ({t, cx: 282, k: 1.92, cy: 414}); // logo sits under the title
// segs 3rd value = playback rate (0.5 = slow replay: muted, skipped by caption/sfx mapping)
type Cfg = {segs: ([number, number] | [number, number, number])[]; shots: Shot[]; title: [string, string, string]; emoji: string;
  acts: {t: number; text: string; st: 'checking_orange' | 'money_lime'; d?: number}[]; flashes: {t: number; col: string}[]; black?: number[]; bw?: [number, number][]; endEmoji?: string;
  punch: number[]; sfx: {t: number; f: string; v: number; d: number}[]; end: string; music: [string, number, number]; mute?: [number, number][]; src?: string; words?: Wd[]; capCol?: string; plainTitle?: boolean; introZoom?: boolean; whiteTop?: number; logo?: string; noDrift?: boolean; sq?: boolean; dark?: boolean; noEnd?: boolean; swap?: [string, number, number, number, number]; capKey?: Record<string, string>; rings?: {t: number; d: number; x: number; y: number; r: number}[]; actTop?: number; logoTop?: boolean; capWord?: boolean; tparts?: [string, string?][]; wideK?: number};

const mk = (c: Cfg & {capPhrase?: boolean; refLook?: boolean; flicker?: [number, number][]; redTint?: boolean; capRed?: boolean; broll?: {t: number; d: number; src: string}[]; vivid?: boolean; capKeys?: Record<string, number>; capDeag?: boolean; flashMul?: number}) => {
  const offs: number[] = []; let acc = 0; for (const [a, b, r = 1] of c.segs) { offs.push(acc); acc += (b - a) / r; }
  const total = acc;
  const at = (s: number) => { for (let i = 0; i < c.segs.length; i++) { const [a, b, r = 1] = c.segs[i]; if (r === 1 && s >= a - 0.05 && s <= b + 0.05) return offs[i] + Math.max(0, s - a); } return -1; };
  const words0 = (c.words ?? WORDS).filter((w) => c.segs.some(([a, b, r = 1]) => r === 1 && w.startMs / 1000 >= a && w.endMs / 1000 <= b + 0.05)).map((w) => ({...w, o: at(w.startMs / 1000), e: at(w.endMs / 1000)}));
  const words = words0;
  // phrases ≤ 3 words (user 12-19: shorter lines), break on pause > 0.45 s or end punctuation
  const phr = c.capPhrase || c.capDeag ? buildPhrases(words.map((w) => ({t: w.text, o: w.o, e: w.e})), total) : [];
  const ph: {w: {t: string; o: number}[]; a: number; b: number}[] = [];
  words.forEach((w, i) => { const l = ph[ph.length - 1]; const p = words[i - 1];
    if (l && l.w.length < 3 && w.o - p.e < 0.45 && !/[.?!]$/.test(p.text)) l.w.push({t: w.text, o: w.o}); else ph.push({w: [{t: w.text, o: w.o}], a: w.o, b: 0}); });
  ph.forEach((p, i) => (p.b = Math.min(ph[i + 1]?.a ?? total, p.w[p.w.length - 1].o + 1.1)));

  const Comp: React.FC = () => {
    const f = useCurrentFrame(); const o = f / FPS;
    // which source second is on screen
    let si = 0; for (let i = 0; i < c.segs.length; i++) if (o >= offs[i]) si = i;
    const src = c.segs[si][0] + (o - offs[si]) * (c.segs[si][2] ?? 1);
    const shot = [...c.shots].reverse().find((s) => s.t <= src + 0.001) ?? c.shots[0];
    const sinceShot = src - shot.t;
    const pk = c.punch.reduce((m, p) => { const e = o - at(p); return e >= 0 && e < 0.35 ? Math.max(m, 0.1 * (1 - e / 0.35)) : m; }, 0);
    const iz = c.introZoom ? interpolate(o, [0, 0.5], [1.3, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)}) : 1; // zoom-out intro (user 12-19)
    const k = (c.wideK ?? shot.k) * (1 + (c.noDrift ? 0 : 0.035 * Math.min(1, sinceShot / 2.5)) + pk) * iz;
    const cy = shot.cy ?? 540;
    const WT = c.whiteTop ?? 0, vc = WT ? WT + (1920 - WT) / 2 : 960; // white block on top (user 12-19): footage moved down under it
    const scx = c.wideK ? Math.min(1920 - 540 / k, Math.max(540 / k, shot.cx)) : shot.cx; // wideK: keep the frame edge off screen
    const x = 540 - scx * k, y = (c.sq ? 540 : vc) - cy * k; // sq = ref2 layout: black bg, 1080×1080 footage window at y 420
    const phi = ph.findIndex((p) => o >= p.a && o < p.b);
    const flash = c.flashes.reduce((m, fl) => { const e = o - at(fl.t); const fd = c.redTint && fl.col === '#ff2a2a' ? 0.45 : c.refLook && fl.col === '#ff2a2a' ? 0.33 : c.logoTop && fl.col === '#ffffff' ? 0.1 : 0.3; return e >= 0 && e < fd ? {a: (c.flashMul ?? 1) * (fd < 0.3 ? 0.9 : 0.75) * (1 - e / fd), col: fl.col} : m; }, {a: 0, col: '#fff'}); // logoTop: white flash = quick & abrupt (user 12-21)
    // CapCut 'black flash 2' (ref 6.4–7.2 s): frame dips to near-black over 0.3 s, snaps back on the hit
    const blk = (c.black ?? []).reduce((m, bt) => { const e = at(bt) - o; return e > 0 && e <= 0.3 ? Math.max(m, 0.85 * (1 - e / 0.3)) : m; }, 0);
    const isBw = (c.bw ?? []).some(([a, b]) => src >= a && src < b);
    const endA = o > total - 1.6; // warm vintage end grade (ref Clix 'W CLIX')
    const grade = isBw ? 'grayscale(1) contrast(1.25)' : endA && !c.noEnd ? 'sepia(0.35) saturate(0.8) contrast(1.08) brightness(0.92)' : 'none';
    const fadeOut = interpolate(o, [total - 0.45, total], [0, 0.85], clamp);
    const tA = o < 0.15 ? 1 - o / 0.15 : 0; // opener flash-in
    const [t1, hi, t2] = c.title;
    return <AbsoluteFill style={{background: c.sq ? '#fff' : '#000', overflow: 'hidden'}}>
      <div style={c.sq ? {position: 'absolute', left: 0, top: 420, width: 1080, height: 1080, overflow: 'hidden'} : {position: 'absolute', inset: 0}}>
      {c.segs.map(([a, b, r = 1], i) => <Sequence key={i} from={Math.round(offs[i] * FPS)} durationInFrames={Math.round(((b - a) / r) * FPS)}>
        {c.wideK && <div style={{position: 'absolute', left: 540 - 960 * 1.8, top: vc - 540 * 1.8, width: 1920 * 1.8, height: 1080 * 1.8, filter: 'blur(38px) brightness(0.55)'}}><OffthreadVideo src={staticFile(c.src ?? 'modo/modo.mp4')} startFrom={Math.round(a * FPS)} playbackRate={r} muted style={{width: '100%', height: '100%'}} /></div>}
        <div style={{position: 'absolute', left: x, top: y, width: 1920 * k, height: 1080 * k, filter: c.dark ? 'brightness(0.82) contrast(1.15) saturate(1.12)' : c.vivid ? 'contrast(1.22) saturate(1.45) brightness(1.02) sepia(0.08)' : grade}}>
          <OffthreadVideo src={staticFile(c.src ?? 'modo/modo.mp4')} startFrom={Math.round(a * FPS)} playbackRate={r} style={{width: '100%', height: '100%'}}
            volume={(fr) => { const s = a + fr / FPS; return r !== 1 ? 0 :  (c.mute ?? []).some(([m0, m1]) => s >= m0 && s < m1) ? 0 : 1; }} />
        </div></Sequence>)}
      {(c.dark || c.vivid) && <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,.55) 100%)'}} />}
      </div>
      {c.sq && <div style={{position: 'absolute', left: 50, right: 50, top: 250, textAlign: 'center', fontFamily: 'Montserrat, Arial', fontWeight: 800, fontSize: 60, lineHeight: 1.22, color: '#111'}}>
        {(c.tparts ?? []).map(([tx, col], i) => <span key={i} style={col ? {color: col} : {}}>{tx}</span>)} <Img src={staticFile(`emoji-ios/${c.emoji}.png`)} style={{width: 56, height: 56, verticalAlign: '-8px'}} /></div>}
      {WT > 0 && !c.sq && <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: WT, background: c.refLook ? '#000' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: c.logoTop ? '150px 50px 0' : '40px 60px 0'}}>
        <div style={{textAlign: 'center', fontFamily: 'Montserrat, Arial', fontWeight: 800, fontSize: c.tparts ? 66 : 56, lineHeight: 1.25, color: c.refLook ? '#fff' : '#111'}}>
          {c.tparts ? c.tparts.map(([tx, col], i) => <span key={i} style={col ? {color: c.refLook ? (col === '#e5161d' ? '#ff2a2a' : '#3dff5a') : col} : {}}>{tx}</span>) : <>{t1}<span style={{color: '#e5161d'}}>{hi}</span>{t2}</>} <Img src={staticFile(`emoji-ios/${c.emoji}.png`)} style={{width: 52, height: 52, verticalAlign: '-9px'}} /></div></div>}
      {/* TikTok-style title (white bg per line) */}
      {!WT && !c.sq && <div style={{position: 'absolute', left: 60, right: 60, top: 150, textAlign: 'center', fontFamily: 'Montserrat, Arial', fontWeight: 800, fontSize: 50, lineHeight: 1.32, opacity: interpolate(o, [0, 0.12], [0, 1], clamp)}}>
        <span style={c.plainTitle ? {color: '#fff', textShadow: '0 3px 8px rgba(0,0,0,.85)'} : {background: '#fff', color: '#111', borderRadius: 10, padding: '4px 16px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>
          {t1}<span style={{color: c.plainTitle ? '#ffe81a' : '#e8b900'}}>{hi}</span>{t2} <Img src={staticFile(`emoji-ios/${c.emoji}.png`)} style={{width: 46, height: 46, verticalAlign: '-8px'}} /></span></div>}
      {/* typed *action* lines */}
      {c.acts.map((ac, i) => { const a = at(ac.t), d = ac.d ?? 1.6; if (o < a || o > a + d) return null;
        return <div key={i} style={{position: 'absolute', left: 0, right: 0, top: c.actTop ?? 470, textAlign: 'center'}}>
          <DeagText st={/^\*/.test(ac.text) ? {...DEAG[ac.st], anim: 'type', stag: 0.06, fade: 0.07} : DEAG[ac.st]} words={ac.text.split(' ')} t={o - a} life={d} sizeMul={0.95} /></div>; })}
      {/* captions like ref (Clix podcast edit): words build in one by one, white caps, ONE keyword coloured + glow, lower-middle */}
      {/* capWord (user 12-19 CapCut ref): ONE lowercase word at a time, Montserrat 800, yellow/cyan/white rotation, black outline + soft shadow, blur-in */}
      {(c.broll ?? []).map((b, i) => <Sequence key={'br' + i} from={Math.round(b.t * 30)} durationInFrames={Math.round(b.d * 30)}>
        {/* 12-28 user: stock B-roll like the Clash refs, fills the frame under the title */}
        <AbsoluteFill style={{top: WT, height: 1920 - WT, background: '#000'}}><OffthreadVideo src={staticFile(b.src)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></AbsoluteFill></Sequence>)}
      {c.capPhrase && <PhraseCaps phrases={phr} o={o} top={1225} red={c.capRed} keys={c.capKeys} />}
      {c.capDeag && (() => { const pi = phr.findIndex((x) => o >= x.a && o < x.b); if (pi < 0) return null; const p = phr[pi]; // 12-28 user: TEXTPRO captions like Tim
        const words = p.w.map((w) => w.t.replace(/[.,]+$/, '').replace(/fuck/gi, 'f*ck').replace(/shit/gi, 'sh*t')).filter(Boolean);
        const hi = words.findIndex((w) => c.capKeys?.[w.toUpperCase().replace(/[^A-Z0-9]/g, '')] !== undefined);
        return <div style={{position: 'absolute', left: 150, right: 150, top: 1230}}>
          <DeagText st={DEAG[CAPTION_ROT[pi % CAPTION_ROT.length]]} words={words} t={o - p.a} life={p.b - p.a} sizeMul={0.82} acc={(i) => i === (hi >= 0 ? hi : words.length - 1)} /></div>; })()}
      {c.capWord && !c.capPhrase && (c.noEnd || o < total - 1.6) && (() => { const aw = ph.flatMap((p) => p.w); let wi = -1; aw.forEach((w, i) => { if (w.o <= o) wi = i; });
        if (wi < 0) return null; const w = aw[wi]; const nx = aw[wi + 1]?.o ?? total; if (o > Math.min(nx, w.o + 0.8)) return null;
        const txt = w.t.replace(/[^A-Za-z0-9$%'\-]/g, '').toLowerCase().replace(/^-+|-+$/g, ''); if (!txt) return null;
        const e = o - w.o; const bl = interpolate(e, [0, 0.1], [7, 0], clamp); const sc = interpolate(e, [0, 0.1], [1.12, 1], clamp);
        const NUM: Record<string, string> = {three: '3', two: '2', one: '1'}; const num = c.capKey ? NUM[txt] : undefined; const kc = c.capKey?.[txt];
        const col = kc ?? (/\$|\d/.test(txt) ? '#3dff5a' : ['#fff200', '#22e6f2', '#ffffff'][wi % 3]);
        return <div style={{position: 'absolute', left: 0, right: 0, top: num ? 1130 : c.sq ? 1180 : 1250, textAlign: 'center', fontFamily: 'Montserrat, Arial', fontWeight: 800, fontSize: num ? 190 : kc ? 104 : c.capKey ? 80 : 92, textTransform: kc ? 'uppercase' : 'none',
          color: col, WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', textShadow: '0 0 12px rgba(0,0,0,.75), 0 4px 10px rgba(0,0,0,.6)',
          transform: `scale(${sc})`, filter: `blur(${bl}px)`}}>{num ?? txt}</div>; })()}
      {(c.rings ?? []).map((rg, i) => { const e = o - rg.t; if (e < 0 || e > rg.d) return null; const sc = interpolate(e, [0, 0.12, 0.2], [1.4, 0.95, 1], clamp);
        return <div key={'rg' + i} style={{position: 'absolute', left: rg.x - rg.r, top: rg.y - rg.r, width: rg.r * 2, height: rg.r * 2, borderRadius: '50%', border: '9px solid #ff1a1a', boxShadow: '0 0 14px rgba(0,0,0,.6)', transform: `scale(${sc})`}} />; })}
      {!c.capWord && !c.capPhrase && !c.capDeag && phi >= 0 && o < total - 1.6 && (() => { const p = ph[phi]; const ws = p.w.map((w) => ({t: w.t.replace(/[^A-Za-z0-9$%',.\-]/g, '').toUpperCase(), o: w.o})).filter((w) => w.t);
        const money = ws.findIndex((w) => /\$|\d/.test(w.t)); const key = money >= 0 ? money : ws.reduce((m, w, i) => (w.t.length > ws[m].t.length ? i : m), 0);
        const col = money >= 0 ? '#5dff3a' : c.capCol ?? ['#ffe81a', '#5dff3a', '#2ee8ff'][phi % 3];
        const big = money >= 0 && ws.length === 1;
        return <div style={{position: 'absolute', left: 40, right: 40, top: 1240, textAlign: 'center', fontFamily: 'LemonMilk', fontWeight: 700, fontSize: big ? 84 : 56, letterSpacing: 3, lineHeight: 1.15}}>
          {ws.map((w, i) => { const e = o - w.o; if (e < 0) return null; const sc = interpolate(e, [0, 0.08, 0.14], [0.7, 1.08, 1], clamp);
            const kc = i === key ? col : '#fff';
            return <span key={i} style={{display: 'inline-block', margin: '0 10px', transform: `scale(${sc})`, color: kc,
              textShadow: `0 4px 10px rgba(0,0,0,.8), 0 0 ${i === key ? 22 : 6}px ${i === key ? kc : 'rgba(0,0,0,.5)'}`, WebkitTextStroke: '1.5px rgba(0,0,0,.45)'}}>{w.t}</span>; })}</div>; })()}
      {/* ending like ref: warm grade + emoji + typed orange *W …* line */}
      {endA && !c.noEnd && <div style={{position: 'absolute', left: 0, right: 0, top: 1150, textAlign: 'center'}}>
        <Img src={staticFile(`emoji-ios/${c.endEmoji ?? '1f480'}.png`)} style={{width: 150, height: 150, transform: `scale(${interpolate(o - (total - 1.6), [0, 0.1, 0.18], [0.5, 1.1, 1], clamp)})`}} />
        <div style={{marginTop: 20}}><DeagText st={{...DEAG.checking_orange, anim: 'type', stag: 0.06, fade: 0.07}} words={c.end.split(' ')} t={o - (total - 1.6)} life={1.6} sizeMul={0.9} lite /></div></div>}
      {c.logo && <Img src={staticFile(c.logo)} style={{position: 'absolute', left: 540 - (c.logoTop ? 165 : 190), top: c.logoTop ? 36 : c.sq ? 110 : 1440, width: c.logoTop ? 330 : 380}} />}
      {fadeOut > 0 && <AbsoluteFill style={{background: '#000', opacity: fadeOut}} />}
      {blk > 0 && <AbsoluteFill style={{background: '#000', opacity: blk}} />}
      {flash.a > 0 && <AbsoluteFill style={{top: c.refLook || c.redTint ? WT : 0, background: flash.col, opacity: (c.refLook || c.redTint) && flash.col === '#ff2a2a' ? Math.min(1, flash.a * 1.15) : flash.a, mixBlendMode: (c.refLook || c.redTint) && flash.col === '#ff2a2a' ? 'multiply' : 'screen'}} />}
      {/* 12-28 ref f31b700d: strobe flicker (exposure dips every other 2 frames) on hype beats */}
      {(c.flicker ?? []).some(([a, b]) => o >= a && o < b) && Math.floor(o * FPS / 2) % 2 === 1 && <AbsoluteFill style={{background: '#000', opacity: 0.13}} />}
      {tA > 0 && <AbsoluteFill style={{background: '#fff', opacity: tA}} />}
      {/* audio */}
      <Audio src={staticFile(`music/${c.music[0]}`)} startFrom={Math.round(c.music[2] * FPS)}
        volume={(fr) => { const t = fr / FPS; return c.music[1] * (t < 1.6 ? 1.8 : 1) * Math.min(1, (total - t) / 0.4) * (c.swap && t >= c.swap[3] && t < c.swap[3] + c.swap[4] ? 0 : 1); }} />
      {c.swap && <Sequence from={Math.round(c.swap[3] * FPS)} durationInFrames={Math.round(c.swap[4] * FPS)}><Audio src={staticFile(`music/${c.swap[0]}`)} startFrom={Math.round(c.swap[2] * FPS)} volume={c.swap[1]} /></Sequence>}
      {c.sfx.map((s, i) => { const a = at(s.t); return a < 0 ? null : <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.max(1, Math.round(s.d * FPS))}>
        <Audio src={staticFile(`sfx/${s.f}.mp3`)} volume={(fr) => s.v * Math.min(1, (s.d * FPS - fr) / 4)} /></Sequence>; })}
      {c.acts.map((ac, i) => <Sequence key={'ty' + i} from={Math.round(at(ac.t) * FPS)} durationInFrames={Math.round(Math.min(1.2, ac.text.length * 0.06 + 0.2) * FPS)}>
        <Audio src={staticFile('sfx/g-typing-sfx.mp3')} volume={0.55} /></Sequence>)}
      {!c.noEnd && <Sequence from={Math.round((total - 1.6) * FPS)} durationInFrames={Math.round(0.8 * FPS)}><Audio src={staticFile('sfx/g-typing-sfx.mp3')} volume={0.55} /></Sequence>}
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
  shots: [{t: 0.0, cx: 1050, k: 1.78}, {t: 4.0, cx: 1150, k: 1.78}, {t: 6.0, cx: 1500, k: 1.78}, {t: 7.6, cx: 860, k: 1.78}, {t: 9.0, cx: 960, k: 1.78}, {t: 10.0, cx: 733, k: 1.78}, {t: 12.0, cx: 900, k: 1.78}, {t: 14.5, cx: 753, k: 1.78}, {t: 22.0, cx: 960, k: 1.78}, {t: 23.0, cx: 1113, k: 1.78}, {t: 24.4, cx: 1600, k: 1.78}],
  title: ['This button is worth ', 'half a million dollars', '… would you press it?'], emoji: '1f633',
  acts: [{t: 4.1, text: '*$500,000 BUTTON*', st: 'money_lime', d: 1.8}, {t: 14.6, text: '*HE THINKS ABOUT IT*', st: 'checking_orange', d: 2.0}],
  flashes: [{t: 0.02, col: '#ffffff'}, {t: 5.0, col: '#3dff5a'}, {t: 22.0, col: '#3dff5a'}], black: [22.0],
  punch: [],
  sfx: [{t: 0.0, f: 'g-ding-sfx', v: 0.25, d: 1.2}, {t: 5.0, f: 'g-money-sfx', v: 0.22, d: 1.3}, {t: 14.5, f: 'g-riser-loud', v: 0.5, d: 3.0}, {t: 22.0, f: 'g-money-sfx', v: 0.22, d: 1.3}, {t: 23.5, f: 'g-akward-sfx', v: 0.22, d: 1.4}],
  end: '*WOULD YOU TAKE THE DEAL?*', endEmoji: '1f4b0', music: ['rat-dance-full.mp3', 0, 0]});

// BEAST SNAKES (user 12-19: same footage as sample 3, white-box title, impostor-syndrome hit, intro zoom). Letterboxed source → k 2.1 hides the bars.
const SK = (t: number, cx: number): Shot => ({t, cx, k: 2.36}); // picture is 1920×820 inside the frame (bars 130 px)
const BEAST_SNAKES = mk({
  src: 'beast/e3_3.mp4', words: BE33 as Wd[], capCol: '#3dff5a', introZoom: true, whiteTop: 380,
  segs: [[2.0, 6.8], [14.5, 16.25], [17.2, 19.4], [20.85, 25.5], [27.12, 29.95], [31.45, 36.6]] /* user 12-19: shorter, keep the big reactions */,
  shots: [SK(2.0, 940), SK(2.1, 740), SK(3.0, 640), SK(3.5, 700), SK(4.0, 800), SK(5.0, 700), SK(6.0, 730), SK(14.5, 1540), SK(15.35, 1420), SK(16.85, 1530), SK(18.39, 1100), SK(20.85, 980), SK(21.4, 760), SK(22.3, 1040), SK(23.4, 1050), SK(26.0, 800), SK(26.8, 620), SK(27.12, 1458), SK(27.8, 1100), SK(28.3, 910), SK(29.4, 678), SK(30.3, 880), SK(31.9, 660), SK(32.8, 520), SK(33.3, 420), SK(34.9, 560)],
  title: ['Nobody knew why there was a ', 'glass box', ' on their board… until this'], emoji: '1f633',
  acts: [{t: 18.35, text: '*SNAKES INCOMING*', st: 'checking_orange', d: 1.6}],
  flashes: [{t: 2.02, col: '#ffffff'}, {t: 18.35, col: '#ff3b3b'}, {t: 21.75, col: '#ffffff'}, {t: 29.85, col: '#ff3b3b'}], black: [18.35],
  punch: [],
  sfx: [{t: 2.0, f: 'g-ding-sfx', v: 0.14, d: 0.9}, {t: 16.15, f: 'g-riser-loud', v: 0.4, d: 1.1}, {t: 18.35, f: 'g-impostor-syndrome', v: 0.3, d: 1.5},
    {t: 21.75, f: 'g-shock-sfx', v: 0.18, d: 0.9}, {t: 29.85, f: 'g-akward-sfx', v: 0.2, d: 1.4}, {t: 36.45, f: 'g-ceeday-huh-sound-effect-1', v: 0.18, d: 0.6}],
  end: '*WOULD YOU STAY IN?*', endEmoji: '1f480', music: ['rat-dance-full.mp3', 0, 0]});

// ===== BEAST BATCH (user 12-19: 5 more, high virality, sample-like moments, white top block, keep reactions, SFX only between lines) =====
const BW = {capCol: '#3dff5a', introZoom: true, whiteTop: 380, music: ['rat-dance-full.mp3', 0, 0] as [string, number, number]};
// 1 MAGNUS (user 12-19: Magnus = hook): #1 player is here judging → their risky queen plan. was CHESS PLAN: "we might win in five moves, but we need to give up our queen" → who's watching → Magnus Carlsen
const BEAST_QUEEN = mk({...BW, src: 'beast/e2_12.mp4', words: BE212 as Wd[],
  segs: [[40.1, 43.7], [44.0, 49.85], [0, 8.85]], shots: [{t: 0.0, cx: 1146, k: 1.78}, {t: 0.75, cx: 943, k: 1.78}, {t: 6.76, cx: 1238, k: 1.78}, {t: 9.63, cx: 1183, k: 1.78}, {t: 13.64, cx: 1204, k: 1.78}, {t: 15.6, cx: 1071, k: 1.78}, {t: 17.14, cx: 1119, k: 1.78}, {t: 18.02, cx: 1315, k: 1.78}, {t: 20.52, cx: 970, k: 1.78}, {t: 25.73, cx: 1127, k: 1.78}, {t: 30.03, cx: 979, k: 1.78}, {t: 32.82, cx: 960, k: 1.78}, {t: 33.49, cx: 979, k: 1.78}, {t: 37.5, cx: 1050, k: 1.78}, {t: 39.87, cx: 962, k: 1.78}, {t: 42.17, cx: 1373, k: 1.78}],
  title: ['', 'Magnus Carlsen', ' was judging every move… then they tried this'], emoji: '1f633',
  acts: [{t: 3.85, text: '*RISKY PLAN*', st: 'checking_orange', d: 1.4}],
  flashes: [{t: 40.12, col: '#ffffff'}, {t: 0.02, col: '#ff2a2a'}, {t: 8.62, col: '#ffffff'}], black: [0.02],
  punch: [],
  sfx: [{t: 40.1, f: 'g-ding-sfx', v: 0.14, d: 0.9}, {t: 49.65, f: 'g-shock-sfx', v: 0.18, d: 0.6}, {t: 8.62, f: 'g-ding-sfx', v: 0.12, d: 0.8}],
  end: '*MAGNUS IS WATCHING*', endEmoji: '1f480'});
// 2 TRAPDOOR CHESS: "Pieces are about to fall" → they take the queen down → "it's not over"
const BEAST_TRAP = mk({...BW, src: 'beast/e2_13.mp4', words: BE213 as Wd[],
  segs: [[0, 27.2]], shots: [{t: 0.0, cx: 1035, k: 1.78}, {t: 1.63, cx: 1231, k: 1.78}, {t: 4.38, cx: 1238, k: 1.78}, {t: 5.55, cx: 1284, k: 1.78}, {t: 8.01, cx: 664, k: 1.78}, {t: 11.43, cx: 1098, k: 1.78}, {t: 13.85, cx: 703, k: 1.78}, {t: 15.6, cx: 1617, k: 1.78}, {t: 16.77, cx: 1411, k: 1.78}, {t: 18.1, cx: 979, k: 1.78}, {t: 19.52, cx: 1058, k: 1.78}, {t: 20.73, cx: 943, k: 1.78}, {t: 22.11, cx: 983, k: 1.78}, {t: 23.9, cx: 1060, k: 1.78}, {t: 25.28, cx: 973, k: 1.78}, {t: 26.19, cx: 968, k: 1.78}],
  title: ['In this chess game, lose a piece and it ', 'falls through the floor', ''], emoji: '1f633',
  acts: [{t: 13.05, text: '*THE QUEEN IS GONE*', st: 'checking_orange', d: 1.8}],
  flashes: [{t: 0.02, col: '#ff3b3b'}, {t: 9.5, col: '#ff3b3b'}, {t: 13.05, col: '#ffffff'}], black: [9.5],
  punch: [],
  sfx: [{t: 0.0, f: 'g-akward-sfx', v: 0.14, d: 0.9}, {t: 6.7, f: 'g-riser-loud', v: 0.4, d: 1.3}, {t: 9.5, f: 'g-impostor-syndrome', v: 0.28, d: 1.5}, {t: 13.05, f: 'g-shock-sfx', v: 0.18, d: 0.9}, {t: 24.75, f: 'g-ceeday-huh-sound-effect-1', v: 0.16, d: 0.6}],
  end: '*IT IS NOT OVER*', endEmoji: '1f633'});
// 3 OPERATION: "one simple rule… touch the metal and your heart shatters" → a spine surgeon steps up
const BEAST_OP = mk({...BW, src: 'beast/e3_1.mp4', words: BE31 as Wd[],
  segs: [[8.0, 24.3], [38.2, 43.8]], shots: [{t: 0.0, cx: 1640, k: 2.36}, {t: 0.79, cx: 645, k: 2.36}, {t: 8.34, cx: 851, k: 2.36}, {t: 9.51, cx: 812, k: 2.36}, {t: 15.68, cx: 960, k: 2.36}, {t: 16.31, cx: 1078, k: 2.36}, {t: 18.02, cx: 960, k: 2.36}, {t: 19.73, cx: 1298, k: 2.36}, {t: 22.94, cx: 927, k: 2.36}, {t: 26.36, cx: 1329, k: 2.36}, {t: 31.91, cx: 960, k: 2.36}, {t: 35.66, cx: 1056, k: 2.36}, {t: 38.54, cx: 837, k: 2.36}],
  title: ['Touch the metal once and you go home… then a ', 'surgeon', ' steps up'], emoji: '1f633',
  acts: [{t: 18.05, text: '*ONE TOUCH AND YOU ARE OUT*', st: 'checking_orange', d: 1.4}],
  flashes: [{t: 8.02, col: '#ffffff'}, {t: 18.05, col: '#ff3b3b'}, {t: 43.65, col: '#ffffff'}], black: [18.05],
  punch: [],
  sfx: [{t: 8.0, f: 'g-ding-sfx', v: 0.14, d: 0.8}, {t: 13.8, f: 'g-riser-loud', v: 0.4, d: 3.0}, {t: 18.05, f: 'g-impostor-syndrome', v: 0.28, d: 1.35}, {t: 43.65, f: 'g-anime-wow-sound-effect', v: 0.18, d: 1.0}],
  end: '*STEADY HANDS ONLY*', endEmoji: '1f633'});
// 4 LAMBORGHINI TRADE: "win over a million dollars worth of stuff" → trade a Lambo so someone eliminates themselves
const BEAST_LAMBO = mk({...BW, src: 'beast/e3_12.mp4', words: BE312 as Wd[],
  segs: [[9.1, 25.4], [29.9, 31.3]], shots: [{t: 0.0, cx: 960, k: 1.78}, {t: 1.96, cx: 1029, k: 1.78}, {t: 3.59, cx: 795, k: 1.78}, {t: 7.42, cx: 1135, k: 1.78}, {t: 8.76, cx: 793, k: 1.78}, {t: 10.47, cx: 1160, k: 1.78}, {t: 13.14, cx: 1196, k: 1.78}, {t: 15.35, cx: 1069, k: 1.78}, {t: 17.64, cx: 912, k: 1.78}, {t: 20.06, cx: 1503, k: 1.78}, {t: 23.73, cx: 1551, k: 1.78}, {t: 24.69, cx: 1357, k: 1.78}, {t: 26.07, cx: 872, k: 1.78}, {t: 30.78, cx: 432, k: 1.78}],
  title: ['Would you eliminate yourself for a ', 'Lamborghini', '?'], emoji: '1f633',
  acts: [{t: 25.25, text: '*A LAMBO FOR YOUR SPOT*', st: 'money_lime', d: 1.5}],
  flashes: [{t: 9.12, col: '#ffffff'}, {t: 12.75, col: '#3dff5a'}, {t: 25.25, col: '#3dff5a'}], black: [25.25],
  punch: [],
  sfx: [{t: 9.1, f: 'g-ding-sfx', v: 0.14, d: 0.8}, {t: 12.75, f: 'g-money-sfx', v: 0.18, d: 0.25}, {t: 25.25, f: 'g-money-sfx', v: 0.2, d: 1.2}],
  end: '*WOULD YOU TAKE IT?*', endEmoji: '1f633'});
// 5 HALF A MILLION: "half a million dollars is one arm length away" → "Nope. They've got families" → crowd erupts
const BEAST_HALF = mk({...BW, src: 'beast/e2_5.mp4', words: BE25 as Wd[],
  segs: [[0, 16.8]], shots: [{t: 0.0, cx: 1331, k: 1.78}, {t: 6.46, cx: 902, k: 1.78}, {t: 11.22, cx: 1091, k: 1.78}],
  title: ['Half a million dollars, one arm\'s length away… ', 'would you grab it', '?'], emoji: '1f4b0',
  acts: [{t: 10.25, text: '*HE THINKS ABOUT IT*', st: 'checking_orange', d: 1.1}],
  flashes: [{t: 0.02, col: '#ffffff'}, {t: 5.15, col: '#3dff5a'}, {t: 14.0, col: '#ffffff'}], black: [14.0],
  punch: [],
  sfx: [{t: 0.0, f: 'g-ding-sfx', v: 0.14, d: 0.9}, {t: 5.15, f: 'g-money-sfx', v: 0.18, d: 0.8}, {t: 10.25, f: 'g-riser-loud', v: 0.35, d: 1.1}, {t: 13.95, f: 'g-anime-wow-sound-effect', v: 0.16, d: 0.55}],
  end: '*WOULD YOU GRAB IT?*', endEmoji: '1f4b0'});

// ===== BEAST BATCH 3 (user 12-19: new viral clips, CapCut one-word subs from ref, Imposter Syndrome bg optional) =====
const FF = (t: number, cx: number): Shot => ({t, cx, k: 1.78});
const BW3 = {capCol: '#3dff5a', introZoom: true, whiteTop: 380, capWord: true};
// 1 BOULDER RPS: "This is not normal rock-paper-scissors" → 100-lb boulder per win → basket already 300 → hold tight
const BEAST_ROCK = mk({...BW3, src: 'beast/e2_1.mp4', words: BE21 as Wd[], music: ['rat-dance-full.mp3', 0, 0],
  segs: [[1.2, 3.95], [5.45, 24.4]],
  shots: [FF(1.2, 720), FF(1.4, 920), FF(4.0, 960), FF(5.45, 820), FF(6.0, 920), FF(7.4, 620), FF(8.4, 600), FF(8.8, 560), FF(11.35, 700), FF(14.4, 960), FF(18.4, 1000), FF(20.3, 850), FF(21.4, 1250), FF(22.3, 973)],
  tparts: [['This isn\'t normal '], ['rock ', '#e5161d'], ['paper ', '#1e6bff'], ['scissors', '#12a83a']], title: ['This isn\'t normal ', 'rock paper scissors', '… win and the other team gets a 100-pound boulder'], emoji: '1f633',
  acts: [{t: 17.9, text: '*300 POUNDS ALREADY*', st: 'checking_orange', d: 1.4}],
  flashes: [{t: 1.22, col: '#ffffff'}, {t: 10.55, col: '#ffffff'}, {t: 13.15, col: '#ff2a2a'}, {t: 17.92, col: '#ffffff'}, {t: 21.32, col: '#ff2a2a'}], black: [10.5],
  punch: [],
  sfx: [{t: 1.2, f: 'g-ding-sfx', v: 0.14, d: 0.9}, {t: 10.55, f: 'g-ding-sfx', v: 0.11, d: 0.6}, {t: 13.12, f: 'g-akward-sfx', v: 0.16, d: 0.4}, {t: 17.9, f: 'user-vine-boom', v: 0.16, d: 0.5}, {t: 21.3, f: 'g-fahhh-sfx', v: 0.16, d: 0.5}],
  end: '*HOLD TIGHT*', endEmoji: '1f480'});
// 2 HEART SMASH: "I'm about to break her real heart" → who wants to smash → "this is nothing" → smash → "that really is sad"
const BEAST_HEART = mk({...BW3, src: 'beast/e1_5.mp4', words: BE15 as Wd[], music: ['rat-dance-full.mp3', 0, 0],
  segs: [[6.0, 9.35], [9.75, 15.8], [16.7, 25.2], [27.6, 33.75]],
  shots: [FF(6.0, 800), FF(6.4, 640), FF(6.9, 540), FF(8.0, 900), FF(9.75, 960), FF(11.75, 880), FF(12.3, 960), FF(12.7, 1080), FF(13.0, 823), FF(14.0, 1100), FF(15.2, 900), FF(15.6, 860), FF(16.0, 1085), FF(17.0, 1020), FF(17.5, 1200), FF(18.6, 420), FF(19.4, 1150), FF(21.6, 1100), FF(22.0, 910), FF(26.0, 950), FF(28.5, 880), FF(30.0, 560), FF(31.0, 600), FF(32.0, 950)],
  tparts: [['She\'s about to '], ['break', '#ff7a00'], [' her '], ['heart', '#e5161d']], title: ['She said she\'s about to ', 'break her heart', '… she wasn\'t joking'], emoji: '1f633',
  acts: [{t: 30.05, text: '*SMASH TIME*', st: 'checking_orange', d: 1.2}],
  flashes: [{t: 6.02, col: '#ff2a2a'}, {t: 7.84, col: '#ffffff'}, {t: 10.15, col: '#ffffff'}, {t: 15.72, col: '#ff2a2a'}, {t: 17.25, col: '#ffffff'}, {t: 21.62, col: '#ff2a2a'}, {t: 30.52, col: '#ff2a2a'}, {t: 32.1, col: '#ffffff'}], black: [30.45],
  punch: [],
  sfx: [{t: 6.0, f: 'g-akward-sfx', v: 0.16, d: 0.9}, {t: 7.82, f: 'g-ding-sfx', v: 0.11, d: 0.3}, {t: 10.13, f: 'user-vine-boom', v: 0.14, d: 0.45}, {t: 15.7, f: 'g-akward-sfx', v: 0.15, d: 0.5}, {t: 17.22, f: 'g-ding-sfx', v: 0.11, d: 0.8}, {t: 21.6, f: 'g-fahhh-sfx', v: 0.15, d: 0.4}, {t: 30.5, f: 'user-vine-boom', v: 0.16, d: 1.1}, {t: 32.08, f: 'g-ding-sfx', v: 0.1, d: 0.2}],
  end: '*HEARTBREAKER*', endEmoji: '1f480'});
// 3 GLADIATOR: "Anybody scared of heights?" → obstacle course in the sky → fall off = entire team eliminated
const BEAST_GLAD = mk({...BW3, src: 'beast/e2_4.mp4', words: BE24 as Wd[], music: ['rat-dance-full.mp3', 0, 0],
  segs: [[0, 17.05], [17.4, 19.85]],
  shots: [FF(0.0, 1573), FF(2.0, 643), FF(2.4, 650), FF(3.0, 960), FF(5.0, 600), FF(6.0, 800), FF(6.5, 940), FF(7.5, 1100), FF(8.0, 950), FF(8.5, 960), FF(10.0, 1000), FF(11.0, 1100), FF(11.5, 950), FF(12.0, 990), FF(13.5, 1030), FF(14.0, 1020), FF(14.5, 1050), FF(17.0, 960), FF(18.0, 800), FF(19.4, 830)],
  tparts: [['Fall off and your '], ['whole team', '#1e6bff'], [' goes '], ['home', '#e5161d']], title: ['Scared of heights? Fall off and your ', 'whole team', ' goes home'], emoji: '1f633',
  acts: [{t: 16.95, text: '*ENTIRE TEAM OUT*', st: 'checking_orange', d: 1.3}],
  flashes: [{t: 0.02, col: '#ffffff'}, {t: 11.0, col: '#ffffff'}, {t: 16.95, col: '#ff2a2a'}], black: [16.95],
  punch: [],
  sfx: [{t: 0.0, f: 'g-ding-sfx', v: 0.14, d: 0.9}, {t: 16.95, f: 'g-fahhh-sfx', v: 0.16, d: 0.5}],
  end: '*DON\'T LOOK DOWN*', endEmoji: '1f480'});

// ===== BEAST 2027-01-01 (user: "new unique hype vids, add your own kick") =====
// 1 BITE: money hook first ("every time they eat one … $8,000") → back to the infinite Starbucks hype → "total at the end of the season". Kick: green $ flash + typed money line on the number.
const BEAST_BITE = mk({...BW3, src: 'beast/e1_8.mp4', words: BE18 as Wd[], music: ['rat-dance-full.mp3', 0, 0],
  segs: [[14.05, 20.6], [0.95, 4.8], [5.5, 8.95], [9.3, 10.65], [13.1, 14.0], [21.0, 23.2]],
  shots: [FF(0.0, 960), FF(0.42, 868), FF(2.29, 651), FF(2.96, 756), FF(3.96, 960), FF(5.17, 1066), FF(5.8, 960), FF(6.67, 824), FF(7.34, 1079), FF(10.89, 816), FF(12.35, 960), FF(12.93, 1300), FF(14.06, 1142), FF(15.1, 950), FF(17.18, 1067), FF(18.69, 970), FF(19.81, 945), FF(21.31, 1058), FF(22.48, 795)],
  tparts: [['Every bite = '], ['$8,000', '#12a83a'], [' for '], ['charity', '#1e6bff']], title: ['Every bite they take = ', '$8,000', ' for charity'], emoji: '1f633',
  acts: [{t: 18.4, text: '*$8,000 PER BITE*', st: 'money_lime', d: 1.6}, {t: 9.35, text: '*INFINITE STARBUCKS*', st: 'checking_orange', d: 1.2}],
  flashes: [{t: 14.06, col: '#ffffff'}, {t: 18.4, col: '#3dff5a'}, {t: 9.35, col: '#ffffff'}, {t: 22.64, col: '#3dff5a'}], black: [9.3],
  punch: [],
  sfx: [{t: 14.05, f: 'g-ding-sfx', v: 0.14, d: 0.9}, {t: 20.4, f: 'g-money-sfx', v: 0.2, d: 0.8}, {t: 10.45, f: 'user-vine-boom', v: 0.14, d: 0.45}, {t: 22.98, f: 'g-ding-sfx', v: 0.12, d: 0.6}],
  end: '*$8,000 A BITE*', endEmoji: '1f4b8'});
// 2 ARROWS: "people are shooting at us" → blindfolded build, teammates call it → riser → arrow hits the puzzle (19.25) → "he just shot the puzzle". Kick: red ring on the hit + B&W beat.
const BEAST_ARROW = mk({...BW3, src: 'beast/e1_6.mp4', words: BE16 as Wd[], music: ['rat-dance-full.mp3', 0, 0],
  segs: [[1.95, 12.7], [13.5, 24.95]],
  shots: [FF(1.0, 912), FF(2.04, 1610), FF(3.63, 1213), FF(4.63, 960), FF(5.26, 960), FF(6.17, 1114), FF(8.63, 983), FF(9.63, 1213), FF(10.8, 904), FF(12.14, 563), FF(13.97, 899), FF(15.01, 549), FF(15.85, 628), FF(18.48, 640), FF(20.15, 960), FF(20.94, 1288), FF(22.4, 1480), FF(23.98, 960)],
  tparts: [['Blindfolded', '#1e6bff'], [' while they '], ['shoot at you', '#e5161d']], title: ['Blindfolded', ' while they shoot at you', ''], emoji: '1f631',
  acts: [{t: 5.3, text: '*BLINDFOLDED*', st: 'checking_orange', d: 1.2}, {t: 16.0, text: '*ARROWS INCOMING*', st: 'checking_orange', d: 1.4}],
  flashes: [{t: 1.97, col: '#ffffff'}, {t: 10.85, col: '#ffffff'}, {t: 19.25, col: '#ff2a2a'}, {t: 22.5, col: '#ff2a2a'}], black: [13.5], bw: [[19.25, 20.1]],
  rings: [{t: 16.5, d: 1.0, x: 420, y: 810, r: 200}],
  punch: [],
  sfx: [{t: 1.95, f: 'g-akward-sfx', v: 0.16, d: 0.9}, {t: 17.25, f: 'g-riser-sfx', v: 0.4, d: 2.0}, {t: 19.25, f: 'user-vine-boom', v: 0.5, d: 0.4}, {t: 24.85, f: 'g-ding-sfx', v: 0.12, d: 0.4}],
  end: '*BULLSEYE*', endEmoji: '1f3af'});

// ===== BEAST 2027-01-01 v2 (user: "less gameplay, something people comment on — suspense like the button, trickery, relatable") =====
// 3 QUIT: cold open on MrBeast's offer "$1M, would you leave?" → the slapbox champ's "I came ready to win" → "I might not win if you offered me that" → same guy later "I may be fat, but I'm fast".
// src e1_2x = e1_2 + e1_4 22.3–24.6 appended at 12.97 s. Comment bait: would YOU take it?
const BEAST_QUIT = mk({...BW3, src: 'beast/e1_2x.mp4', words: BE12X as Wd[], music: ['rat-dance-full.mp3', 0, 0],
  segs: [[0.0, 12.97], [13.0, 15.27]],
  shots: [FF(0.0, 900), FF(1.9, 1190), FF(2.9, 960), FF(6.0, 630), FF(7.9, 1060), FF(10.7, 760), FF(12.97, 960)],
  tparts: [['Would you quit for '], ['$1,000,000', '#12a83a'], ['?']], title: ['Would you quit for ', '$1,000,000', '?'], emoji: '1f914',
  acts: [{t: 7.5, text: '*WOULD HE TAKE IT?*', st: 'checking_orange', d: 1.4}],
  flashes: [{t: 0.02, col: '#ffffff'}, {t: 13.0, col: '#ffffff'}], black: [],
  punch: [],
  sfx: [{t: 0.0, f: 'g-ding-sfx', v: 0.14, d: 0.9}, {t: 7.7, f: 'g-sudden-suspense-sound-effect', v: 0.3, d: 0.8}, {t: 12.2, f: 'g-akward-sfx', v: 0.16, d: 0.7}, {t: 15.1, f: 'user-vine-boom', v: 0.2, d: 0.45}],
  end: '*WOULD YOU?*', endEmoji: '1f914'});
// 4 SNAKE TRICK: "Hey, why are you asleep? … he's gonna wake him up" → "why'd you put that here? No! No!" → "in these games, trust no one" → "bring it on" → snake close-up.
const BEAST_TRICK = mk({...BW3, src: 'beast/e3_4.mp4', words: BE34 as Wd[], music: ['rat-dance-full.mp3', 0, 0],
  segs: [[0.0, 20.0]],
  shots: [FF(0.0, 960), FF(2.0, 1050), FF(3.0, 960), FF(6.09, 956), FF(9.76, 700), FF(11.0, 960), FF(12.0, 560), FF(14.0, 830), FF(15.0, 670), FF(16.02, 1030), FF(17.6, 960), FF(18.98, 1013)],
  tparts: [['He tried to '], ['wake up', '#e5161d'], [' the '], ['snake', '#12a83a']], title: ['He tried to ', 'wake up', ' the snake'], emoji: '1f40d',
  acts: [{t: 10.1, text: '*TRUST NO ONE*', st: 'checking_orange', d: 1.4}],
  flashes: [{t: 0.02, col: '#ffffff'}, {t: 17.6, col: '#ffffff'}], black: [],
  punch: [],
  sfx: [{t: 0.0, f: 'g-akward-sfx', v: 0.16, d: 0.9}, {t: 3.5, f: 'user-vine-boom', v: 0.18, d: 0.35}, {t: 14.6, f: 'g-riser-sfx', v: 0.3, d: 2.0}, {t: 17.6, f: 'g-shock-sfx', v: 0.3, d: 0.6}, {t: 19.9, f: 'g-ding-sfx', v: 0.12, d: 0.4}],
  end: '*TRUST NO ONE*', endEmoji: '1f480'});

// 5 TRAPDOOR CHESS (user 01-01: ≥20 s, linear, don't sacrifice pacing): "this is trapdoor chess, you're the pieces" → calls "if she goes there he can take her" → "I'm in your territory" → "see you later, buddy" (he drops) → "Checkmate!".
// src e2_chess = e2_11 45.4–53.2 + e2_14 (starts at 7.8 s)
const BEAST_CHESS = mk({...BW3, src: 'beast/e2_chess.mp4', words: BECH as Wd[], music: ['rat-dance-full.mp3', 0, 0],
  segs: [[0.1, 7.75], [7.8, 31.0]],
  shots: [FF(0.0, 960), FF(0.4, 962), FF(5.1, 1108), FF(7.87, 1194), FF(11.97, 960), FF(12.87, 883), FF(19.37, 560), FF(20.93, 689), FF(23.2, 826), FF(24.03, 1150), FF(26.0, 791), FF(28.47, 1304), FF(30.1, 910)],
  tparts: [['Get taken and you '], ['fall through the floor', '#e5161d']], title: ['Get taken and you ', 'fall through the floor', ''], emoji: '1f480',
  acts: [{t: 17.0, text: "*HE'S IN THEIR TERRITORY*", st: 'checking_orange', d: 1.6}],
  flashes: [{t: 0.12, col: '#ffffff'}, {t: 7.8, col: '#ffffff'}, {t: 20.4, col: '#ff2a2a'}, {t: 24.1, col: '#3dff5a'}],
  punch: [],
  sfx: [{t: 0.1, f: 'g-ding-sfx', v: 0.14, d: 0.9}, {t: 20.4, f: 'user-vine-boom', v: 0.2, d: 0.45}, {t: 23.8, f: 'g-fahhh-sfx', v: 0.16, d: 0.45}, {t: 30.9, f: 'g-ding-sfx', v: 0.12, d: 0.4}],
  end: '*CHECKMATE*', endEmoji: '1f451'});

// 6 MAGNUS CAMEO (user 01-01: "not hooked, too zoomed — Magnus appears, build up to him for most of the video"). Linear e2_12 14.8→43.6:
// team picks "the chess guy" as king → "Norway has the all-time best player… that's not me… Magnus Carlsen" → "you mean the guy right over there?" → pause+riser → REVEAL 33.9 (~70%) → "No way" → "#1 player in the world".
const BEAST_MAGNUS = mk({...BW3, src: 'beast/e2_12.mp4', words: BEMAG as Wd[], music: ['rat-dance-full.mp3', 0, 0], wideK: 0.8,
  segs: [[14.8, 38.4], [39.95, 43.6]],
  shots: [{t: 0, cx: 1156, k: 1}, {t: 15.6, cx: 1079, k: 1}, {t: 17.14, cx: 1140, k: 1}, {t: 18.02, cx: 1200, k: 1}, {t: 20.52, cx: 972, k: 1}, {t: 25.73, cx: 1094, k: 1}, {t: 30.03, cx: 993, k: 1}, {t: 32.8, cx: 960, k: 1}, {t: 33.49, cx: 975, k: 1}, {t: 37.5, cx: 1046, k: 1}, {t: 39.87, cx: 962, k: 1}],
  tparts: [['He was '], ['watching', '#e5161d'], [' the whole time']], title: ['He was ', 'watching', ' the whole time'], emoji: '1f62d',
  acts: [{t: 33.95, text: '*MAGNUS CARLSEN*', st: 'money_lime', d: 1.6}],
  flashes: [{t: 14.82, col: '#ffffff'}, {t: 33.95, col: '#ffffff'}, {t: 39.95, col: '#ff2a2a'}],
  punch: [],
  sfx: [{t: 14.8, f: 'g-akward-sfx', v: 0.16, d: 0.9}, {t: 29.7, f: 'g-ding-sfx', v: 0.12, d: 0.35}, {t: 32.2, f: 'g-riser-sfx', v: 0.35, d: 1.75}, {t: 33.95, f: 'g-shock-sfx', v: 0.3, d: 0.6}, {t: 38.3, f: 'user-vine-boom', v: 0.2, d: 0.45}, {t: 43.5, f: 'g-ding-sfx', v: 0.12, d: 0.4}],
  end: '*THE GOAT*', endEmoji: '1f451'});

// 7 CULT (user 01-01 "more beast games", suspense-hint titles, wideK, linear ≥20 s): camp tour → "some weird stuff going on here" → meditation circle → "would have looked like a cult" (83%).
const BEAST_CULT = mk({...BW3, src: 'beast/e3_7.mp4', words: BE37 as Wd[], music: ['rat-dance-full.mp3', 0, 0], wideK: 0.8,
  segs: [[12.45, 15.15], [0.0, 1.35], [1.95, 12.45], [15.15, 26.1]], // user 01-02: cold open on "weird stuff going on here", then the tour in order
  shots: [{t: 0, cx: 929, k: 1}, {t: 9.13, cx: 947, k: 1}, {t: 15.31, cx: 941, k: 1}, {t: 24.23, cx: 1064, k: 1}],
  tparts: [['"There is some '], ['weird stuff', '#e5161d'], [' going on here"']], title: ['There is some ', 'weird stuff', ' going on here'], emoji: '1f62d',
  acts: [{t: 15.4, text: '*THE CIRCLE*', st: 'checking_orange', d: 1.2}],
  flashes: [{t: 12.47, col: '#ffffff'}, {t: 0.02, col: '#ffffff'}, {t: 21.65, col: '#ff2a2a'}],
  punch: [],
  sfx: [{t: 12.45, f: 'g-akward-sfx', v: 0.16, d: 0.9}, {t: 11.6, f: 'g-sudden-suspense-sound-effect', v: 0.28, d: 0.85}, {t: 21.65, f: 'user-vine-boom', v: 0.2, d: 0.42}, {t: 26.0, f: 'g-ding-sfx', v: 0.12, d: 0.4}],
  end: '*CULT?*', endEmoji: '1f480'});
// 8 DIRTY: sweet "you guys are my family… talanoa session" → twist "if anybody wants to play dirty… we take out the laundry real quick" (85%).
const BEAST_DIRTY = mk({...BW3, src: 'beast/e3_6.mp4', words: BE36 as Wd[], music: ['rat-dance-full.mp3', 0, 0], wideK: 0.8,
  segs: [[0.0, 11.3], [13.4, 28.6]],
  shots: [{t: 0, cx: 549, k: 1}, {t: 1.58, cx: 1069, k: 1}, {t: 4.3, cx: 701, k: 1}, {t: 7.38, cx: 1092, k: 1}, {t: 11.68, cx: 511, k: 1}, {t: 14.81, cx: 918, k: 1}, {t: 19.6, cx: 547, k: 1}, {t: 22.86, cx: 958, k: 1}],
  tparts: [["\"They're not as "], ['nice', '#e5161d'], [' as they look"']], title: ["They're not as ", 'nice', ' as they look'], emoji: '1f62d',
  acts: [{t: 23.6, text: '*PLAY DIRTY?*', st: 'checking_orange', d: 1.2}],
  flashes: [{t: 0.02, col: '#ffffff'}, {t: 13.4, col: '#ffffff'}, {t: 28.0, col: '#ff2a2a'}],
  punch: [],
  sfx: [{t: 0.0, f: 'g-ding-sfx', v: 0.14, d: 0.9}, {t: 23.62, f: 'g-sudden-suspense-sound-effect', v: 0.28, d: 0.7}, {t: 28.0, f: 'user-vine-boom', v: 0.2, d: 0.42}],
  end: '*TAKE OUT THE LAUNDRY*', endEmoji: '1f9fa'});

// 9 BUNKER (user 01-02: "something actually happens, a real hook; title = the first seconds; quotes only if someone says it"):
// MrBeast "After this game, the bunker won't be crowded… get out = plane home" → "steady hit" → riser → HEART SMASHED (31.0) → "I'm going home". Title = his exact first line.
const BEAST_BUNKER = mk({...BW3, src: 'beast/e2_16.mp4', words: BE216 as Wd[], music: ['rat-dance-full.mp3', 0, 0], wideK: 0.8,
  segs: [[12.8, 34.3]],
  shots: [{t: 0, cx: 960, k: 1}, {t: 13.56, cx: 1102, k: 1}, {t: 14.85, cx: 950, k: 1}, {t: 16.31, cx: 1123, k: 1}, {t: 17.93, cx: 749, k: 1}, {t: 19.39, cx: 960, k: 1}, {t: 21.56, cx: 1200, k: 1}, {t: 23.19, cx: 920, k: 1}, {t: 28.99, cx: 900, k: 1}, {t: 31.78, cx: 841, k: 1}, {t: 33.03, cx: 1190, k: 1}],
  tparts: [['"After this game, the bunker '], ["won't be crowded", '#e5161d'], ['"']], title: ['After this game, the bunker ', "won't be crowded", ''], emoji: '1f633',
  acts: [{t: 29.0, text: '*STEADY HANDS...*', st: 'checking_orange', d: 1.6}],
  flashes: [{t: 12.82, col: '#ffffff'}, {t: 31.0, col: '#ff2a2a'}], bw: [[31.0, 31.75]],
  punch: [],
  sfx: [{t: 12.8, f: 'g-ding-sfx', v: 0.12, d: 0.5}, {t: 16.3, f: 'g-sudden-suspense-sound-effect', v: 0.28, d: 0.85}, {t: 20.4, f: 'user-vine-boom', v: 0.18, d: 0.42}, {t: 29.05, f: 'g-riser-sfx', v: 0.35, d: 1.9}, {t: 31.0, f: 'g-shock-sfx', v: 0.32, d: 0.7}],
  end: "*I'M GOING HOME*", endEmoji: '1f62d'});

// ===== BEAST v2 2027-01-02 (user: hook video = context lean → "but" stop → snapback; title = first seconds; higher-quality edits: full-length louder SFX, 3 typed lines, 0.5× replay w/ Let Me Know) =====
const B2_MAGNUS = mk({...BW3, src: 'beast/e2_12.mp4', words: BEMAG as Wd[], music: ['rat-dance-full.mp3', 0, 0], wideK: 0.8, swap: ['let-me-know-slowed.mp3', 0.35, 0, 15.7, 2.0], 
  segs: [[22.7, 38.4], [37.4, 38.4, 0.5], [39.95, 50.45]],
  shots: [{t: 0, cx: 1156, k: 1}, {t: 15.6, cx: 1079, k: 1}, {t: 17.14, cx: 1140, k: 1}, {t: 18.02, cx: 1200, k: 1}, {t: 20.52, cx: 972, k: 1}, {t: 25.73, cx: 1094, k: 1}, {t: 30.03, cx: 993, k: 1}, {t: 32.8, cx: 960, k: 1}, {t: 33.49, cx: 975, k: 1}, {t: 37.5, cx: 1046, k: 1}, {t: 39.87, cx: 962, k: 1}],
  tparts: [['The '], ['all-time best', '#e5161d'], [' player is '], ['here', '#1e6bff']], title: ['', '', ''], emoji: '1f633',
  acts: [{t: 28.3, text: '*MAGNUS CARLSEN?!*', st: 'checking_orange', d: 1.4}, {t: 33.95, text: '*THE GOAT*', st: 'money_lime', d: 1.3}, {t: 44.5, text: '*JUDGING EVERY MOVE*', st: 'checking_orange', d: 1.5}],
  flashes: [{t: 22.72, col: '#3dff5a'}, {t: 28.9, col: '#ff2a2a'}, {t: 33.95, col: '#ffffff'}, {t: 49.7, col: '#ff2a2a'}],
  punch: [],
  sfx: [{t: 22.7, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 28.88, f: 'g-anime-wow-sound-effect', v: 0.6, d: 4.21}, {t: 32.6, f: 'g-riser-sfx', v: 0.5, d: 2.04}, {t: 33.95, f: 'g-camera-flash-sfx', v: 0.45, d: 2.06}, {t: 37.0, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 49.66, f: 'user-tuco-get-out', v: 0.95, d: 1.03}],
  end: '*THE GOAT WAS WATCHING*', endEmoji: '1f451'});
const B2_BITE = mk({...BW3, src: 'beast/e1_8.mp4', words: BE18 as Wd[], music: ['rat-dance-full.mp3', 0, 0], wideK: 0.8, swap: ['let-me-know-slowed.mp3', 0.35, 0, 22.25, 1.3], 
  segs: [[0.95, 23.2], [22.55, 23.2, 0.5]],
  shots: [FF(0.0, 960), FF(0.42, 868), FF(2.29, 651), FF(2.96, 756), FF(3.96, 960), FF(5.17, 1066), FF(5.8, 960), FF(6.67, 824), FF(7.34, 1079), FF(10.89, 816), FF(12.35, 960), FF(12.93, 1300), FF(14.06, 1142), FF(15.1, 950), FF(17.18, 1067), FF(18.69, 970), FF(19.81, 945), FF(21.31, 1058), FF(22.48, 795)],
  tparts: [['They have '], ['no idea', '#e5161d'], [' what this snack does']], title: ['', '', ''], emoji: '1f633',
  acts: [{t: 9.36, text: '*INFINITE STARBUCKS*', st: 'checking_orange', d: 1.2}, {t: 18.4, text: '*$8,000 PER BITE*', st: 'money_lime', d: 1.7}, {t: 21.1, text: '*SECRET TOTAL*', st: 'checking_orange', d: 1.2}],
  flashes: [{t: 0.97, col: '#3dff5a'}, {t: 14.06, col: '#ffffff'}, {t: 18.4, col: '#3dff5a'}, {t: 20.45, col: '#ff2a2a'}, {t: 22.98, col: '#ff2a2a'}],
  punch: [],
  sfx: [{t: 0.95, f: 'g-ding-sfx', v: 0.5, d: 2.98}, {t: 8.9, f: 'g-swoosh-sound-effects-1', v: 0.6, d: 0.36}, {t: 13.85, f: 'g-sudden-suspense-sound-effect', v: 0.55, d: 1.41}, {t: 19.05, f: 'g-money-sfx', v: 0.6, d: 3.08}, {t: 20.42, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 22.99, f: 'user-tuco-get-out', v: 0.95, d: 1.03}],
  end: '*$8,000 A BITE*', endEmoji: '1f4b8'});
const B2_BUNKER = mk({...BW3, src: 'beast/e2_16.mp4', words: BE216 as Wd[], music: ['rat-dance-full.mp3', 0, 0], wideK: 0.8, bw: [[31.0, 31.75]], swap: ['let-me-know-slowed.mp3', 0.35, 0, 19.1, 2.0], 
  segs: [[12.8, 31.9], [30.9, 31.9, 0.5], [31.9, 35.1]],
  shots: [{t: 0, cx: 960, k: 1}, {t: 13.56, cx: 1102, k: 1}, {t: 14.85, cx: 950, k: 1}, {t: 16.31, cx: 1123, k: 1}, {t: 17.93, cx: 749, k: 1}, {t: 19.39, cx: 960, k: 1}, {t: 21.56, cx: 1200, k: 1}, {t: 23.19, cx: 920, k: 1}, {t: 28.99, cx: 900, k: 1}, {t: 31.78, cx: 841, k: 1}, {t: 33.03, cx: 1190, k: 1}],
  tparts: [['"After this game, the bunker '], ["won't be crowded", '#e5161d'], ['"']], title: ['', '', ''], emoji: '1f633',
  acts: [{t: 18.0, text: '*PLANE HOME*', st: 'checking_orange', d: 1.3}, {t: 29.0, text: '*STEADY HANDS...*', st: 'checking_orange', d: 1.6}, {t: 33.4, text: '*GOING HOME*', st: 'checking_orange', d: 1.2}],
  flashes: [{t: 12.82, col: '#3dff5a'}, {t: 20.36, col: '#ff2a2a'}, {t: 31.0, col: '#ff2a2a'}, {t: 34.05, col: '#ff2a2a'}],
  punch: [],
  sfx: [{t: 12.8, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 16.2, f: 'g-sudden-suspense-sound-effect', v: 0.6, d: 1.41}, {t: 20.36, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 28.96, f: 'g-riser-sfx', v: 0.5, d: 2.04}, {t: 31.0, f: 'g-shock-sfx', v: 0.7, d: 1.46}, {t: 32.2, f: 'g-studio-audience-awwww-sound-fx', v: 0.5, d: 3.0}, {t: 34.05, f: 'user-tuco-get-out', v: 0.95, d: 1.03}],
  end: "*I'M GOING HOME*", endEmoji: '1f62d'});
const B2_ARROW = mk({...BW3, src: 'beast/e1_6.mp4', words: BE16 as Wd[], music: ['rat-dance-full.mp3', 0, 0], wideK: 0.8, bw: [[19.25, 20.1]], rings: [{t: 16.5, d: 1.0, x: 420, y: 810, r: 200}], swap: ['let-me-know-slowed.mp3', 0.35, 0, 17.35, 1.8], 
  segs: [[1.95, 12.7], [13.5, 20.1], [19.2, 20.1, 0.5], [20.1, 25.1]],
  shots: [FF(1.0, 912), FF(2.04, 1610), FF(3.63, 1213), FF(4.63, 960), FF(5.26, 960), FF(6.17, 1114), FF(8.63, 983), FF(9.63, 1213), FF(10.8, 904), FF(12.14, 563), FF(13.97, 899), FF(15.01, 549), FF(15.85, 628), FF(18.48, 640), FF(20.15, 960), FF(20.94, 1288), FF(22.4, 1480), FF(23.98, 960)],
  tparts: [['"People are '], ['shooting', '#e5161d'], [' at us"']], title: ['', '', ''], emoji: '1f631',
  acts: [{t: 5.3, text: '*BLINDFOLDED*', st: 'checking_orange', d: 1.2}, {t: 16.0, text: '*ARROWS INCOMING*', st: 'checking_orange', d: 1.4}, {t: 22.5, text: '*HE SHOT THE PUZZLE*', st: 'checking_orange', d: 1.5}],
  flashes: [{t: 1.97, col: '#3dff5a'}, {t: 12.5, col: '#ff2a2a'}, {t: 19.25, col: '#ff2a2a'}, {t: 22.72, col: '#ffffff'}, {t: 24.85, col: '#ff2a2a'}],
  punch: [],
  sfx: [{t: 1.95, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 4.5, f: 'g-swoosh-sound-effects-1', v: 0.6, d: 0.36}, {t: 12.5, f: 'g-fahhh-sfx', v: 0.6, d: 2.32}, {t: 17.2, f: 'g-riser-sfx', v: 0.5, d: 2.04}, {t: 19.25, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 22.72, f: 'g-anime-wow-sound-effect', v: 0.6, d: 4.21}, {t: 24.86, f: 'user-tuco-get-out', v: 0.95, d: 1.03}],
  end: '*BULLSEYE*', endEmoji: '1f3af'});
const B2_CULT = mk({...BW3, src: 'beast/e3_7.mp4', words: BE37 as Wd[], music: ['rat-dance-full.mp3', 0, 0], wideK: 0.8, 
  segs: [[12.45, 15.15], [0.0, 1.35], [1.95, 12.45], [15.15, 26.3]],
  shots: [{t: 0, cx: 929, k: 1}, {t: 9.13, cx: 947, k: 1}, {t: 15.31, cx: 941, k: 1}, {t: 24.23, cx: 1064, k: 1}],
  tparts: [['"There is some '], ['weird stuff', '#e5161d'], [' going on here"']], title: ['', '', ''], emoji: '1f62d',
  acts: [{t: 15.4, text: '*THE CIRCLE*', st: 'checking_orange', d: 1.2}, {t: 21.65, text: '*A CULT?!*', st: 'checking_orange', d: 1.2}, {t: 24.1, text: '*CRUSH THEM*', st: 'checking_orange', d: 1.1}],
  flashes: [{t: 12.47, col: '#3dff5a'}, {t: 0.02, col: '#ffffff'}, {t: 21.65, col: '#ff2a2a'}],
  punch: [],
  sfx: [{t: 12.45, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 0.0, f: 'g-swoosh-sound-effects-1', v: 0.6, d: 0.36}, {t: 11.6, f: 'g-sudden-suspense-sound-effect', v: 0.6, d: 1.41}, {t: 15.15, f: 'g-swoosh-sound-effects-1', v: 0.6, d: 0.36}, {t: 21.65, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 25.27, f: 'user-tuco-get-out', v: 0.95, d: 1.03}],
  end: '*CULT?*', endEmoji: '1f480'});

// ===== BEAST v3 2027-01-02 (user: "analyze the video" → first seconds = context lean → stop-scroll ("but…") → snapback; vague 3–5 word CAPS title; fx every ~1–2 s, nothing forced: no Let Me Know/replay, vine+red only on earned beats) =====
const B3_MAGNUS = mk({...BW3, src: 'beast/e2_12.mp4', words: BEMAG as Wd[], music: ['rat-dance-full.mp3', 0, 0], wideK: 0.8, 
  segs: [[21.4, 38.4], [39.95, 50.45]],
  shots: [{t: 0, cx: 1156, k: 1}, {t: 15.6, cx: 1079, k: 1}, {t: 17.14, cx: 1140, k: 1}, {t: 18.02, cx: 1200, k: 1}, {t: 20.52, cx: 972, k: 1}, {t: 25.73, cx: 1094, k: 1}, {t: 30.03, cx: 993, k: 1}, {t: 32.8, cx: 960, k: 1}, {t: 33.49, cx: 975, k: 1}, {t: 37.5, cx: 1046, k: 1}, {t: 39.87, cx: 962, k: 1}],
  tparts: [['WAIT FOR THE '], ['GOAT', '#e5161d']], title: ['', '', ''], emoji: '1f633',
  acts: [{t: 23.0, text: "*ALL-TIME BEST?*", st: 'checking_orange', d: 1.2}, {t: 30.9, text: "*RIGHT OVER THERE?*", st: 'checking_orange', d: 1.4}, {t: 33.95, text: "*MAGNUS CARLSEN*", st: 'money_lime', d: 1.5}, {t: 41.5, text: "*#1 IN THE WORLD*", st: 'money_lime', d: 1.5}],
  flashes: [{t: 21.42, col: '#ffffff'}, {t: 28.88, col: '#ff2a2a'}, {t: 33.95, col: '#ffffff'}, {t: 37.0, col: '#ff2a2a'}],
  punch: [],
  sfx: [{t: 21.4, f: 'g-ding-sfx', v: 0.5, d: 2.98}, {t: 22.7, f: 'g-swoosh-sound-effects-1', v: 0.55, d: 0.36}, {t: 24.76, f: 'g-sudden-suspense-sound-effect', v: 0.6, d: 1.41}, {t: 28.88, f: 'g-anime-wow-sound-effect', v: 0.6, d: 4.21}, {t: 32.6, f: 'g-riser-sfx', v: 0.5, d: 2.04}, {t: 33.95, f: 'g-camera-flash-sfx', v: 0.45, d: 2.06}, {t: 37.0, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 39.95, f: 'g-swoosh-sound-effects-1', v: 0.55, d: 0.36}, {t: 49.66, f: 'user-tuco-get-out', v: 0.95, d: 1.03}],
  end: "*THE GOAT WAS WATCHING*", endEmoji: '1f451'});
const B3_BUNKER = mk({...BW3, src: 'beast/e2_16.mp4', words: BE216 as Wd[], music: ['rat-dance-full.mp3', 0, 0], wideK: 0.8, bw: [[31.0, 31.75]], 
  segs: [[12.8, 35.1]],
  shots: [{t: 0, cx: 960, k: 1}, {t: 13.56, cx: 1102, k: 1}, {t: 14.85, cx: 950, k: 1}, {t: 16.31, cx: 1123, k: 1}, {t: 17.93, cx: 749, k: 1}, {t: 19.39, cx: 960, k: 1}, {t: 21.56, cx: 1200, k: 1}, {t: 23.19, cx: 920, k: 1}, {t: 28.99, cx: 900, k: 1}, {t: 31.78, cx: 841, k: 1}, {t: 33.03, cx: 1190, k: 1}],
  tparts: [['NOBODY IS '], ['SAFE', '#e5161d'], [' NOW']], title: ['', '', ''], emoji: '1f633',
  acts: [{t: 16.2, text: "*THE BUNKER*", st: 'checking_orange', d: 1.2}, {t: 18.0, text: "*PLANE HOME*", st: 'checking_orange', d: 1.3}, {t: 25.3, text: "*STEADY HANDS...*", st: 'checking_orange', d: 1.6}, {t: 33.4, text: "*GOING HOME*", st: 'checking_orange', d: 1.2}],
  flashes: [{t: 12.82, col: '#3dff5a'}, {t: 16.2, col: '#ffffff'}, {t: 20.36, col: '#ff2a2a'}, {t: 31.0, col: '#ff2a2a'}],
  punch: [],
  sfx: [{t: 12.8, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 14.2, f: 'g-swoosh-sound-effects-1', v: 0.5, d: 0.36}, {t: 16.2, f: 'g-sudden-suspense-sound-effect', v: 0.6, d: 1.41}, {t: 20.36, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 24.5, f: 'g-swoosh-sound-effects-1', v: 0.5, d: 0.36}, {t: 28.96, f: 'g-riser-sfx', v: 0.5, d: 2.04}, {t: 31.0, f: 'g-shock-sfx', v: 0.7, d: 1.46}, {t: 32.2, f: 'g-studio-audience-awwww-sound-fx', v: 0.5, d: 3.0}, {t: 34.05, f: 'user-tuco-get-out', v: 0.95, d: 1.03}],
  end: "*I'M GOING HOME*", endEmoji: '1f62d'});
const B3_CULT = mk({...BW3, src: 'beast/e3_7.mp4', words: BE37 as Wd[], music: ['rat-dance-full.mp3', 0, 0], wideK: 0.8, 
  segs: [[12.45, 15.15], [1.95, 11.6], [15.15, 26.3]],
  shots: [{t: 0, cx: 929, k: 1}, {t: 9.13, cx: 947, k: 1}, {t: 15.31, cx: 941, k: 1}, {t: 24.23, cx: 1064, k: 1}],
  tparts: [['SOMETHING IS '], ['OFF', '#e5161d'], [' HERE']], title: ['', '', ''], emoji: '1f62d',
  acts: [{t: 12.5, text: "*WEIRD STUFF?*", st: 'checking_orange', d: 1.3}, {t: 7.8, text: "*THE WORKOUT SPOT*", st: 'checking_orange', d: 1.3}, {t: 16.0, text: "*THE CIRCLE*", st: 'checking_orange', d: 1.2}, {t: 21.7, text: "*A CULT?!*", st: 'checking_orange', d: 1.3}],
  flashes: [{t: 12.47, col: '#ffffff'}, {t: 1.97, col: '#ffffff'}, {t: 21.65, col: '#ff2a2a'}],
  punch: [],
  sfx: [{t: 12.45, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 4.95, f: 'g-swoosh-sound-effects-1', v: 0.55, d: 0.36}, {t: 9.2, f: 'g-swoosh-sound-effects-1', v: 0.5, d: 0.36}, {t: 15.1, f: 'g-sudden-suspense-sound-effect', v: 0.6, d: 1.41}, {t: 15.2, f: 'g-swoosh-sound-effects-1', v: 0.55, d: 0.36}, {t: 21.65, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 24.0, f: 'g-swoosh-sound-effects-1', v: 0.5, d: 0.36}],
  end: "*CULT?*", endEmoji: '1f480'});

// BEAST JOUST (user 12-20: stick fight, almost hits the button, team panics). Hook = "Be careful with the button." Reactions kept, one continuous take.
const BEAST_JOUST = mk({...BW3, src: 'beast/e2_10.mp4', words: BE210 as Wd[], music: ['rat-dance-full.mp3', 0, 0],
  segs: [[16.3, 18.25], [11.0, 16.3], [20.2, 22.25], [27.3, 34.75]],
  shots: [FF(11.0, 830), FF(12.25, 700), FF(13.0, 1100), FF(14.0, 1000), FF(16.0, 960), FF(16.3, 773), FF(17.0, 563), FF(19.4, 420), FF(20.5, 863), FF(21.5, 1250), FF(27.5, 1183), FF(28.5, 1373), FF(30.0, 1550), FF(31.5, 1343), FF(34.0, 960)],
  tparts: [['Be careful with the '], ['button', '#e5161d'], ['… then this happened']], title: ['Be careful with the ', 'button', '… then this happened'], emoji: '1f633',
  acts: [{t: 11.1, text: '*THE BUTTON*', st: 'checking_orange', d: 1.1}, {t: 14.5, text: '*ALMOST PRESSES IT*', st: 'checking_orange', d: 1.6}],
  flashes: [{t: 16.32, col: '#ffffff'}, {t: 15.95, col: '#ff2a2a'}, {t: 27.3, col: '#ffffff'}], black: [15.95],
  punch: [],
  sfx: [{t: 16.3, f: 'g-ding-sfx', v: 0.14, d: 0.35}, {t: 13.4, f: 'g-riser-loud', v: 0.45, d: 2.5}, {t: 15.95, f: 'user-vine-boom', v: 0.5, d: 0.35}, {t: 27.3, f: 'g-ding-sfx', v: 0.12, d: 0.3}],
  end: '*SO CLOSE*', endEmoji: '1f62d'});

// BEAST FRIEND (user 12-20: relatable): best friend hypes him up so he forgets the button. Hook = "Francis, did you not hit the button?"
const BEAST_FRIEND = mk({...BW3, src: 'beast/e3_5.mp4', words: BE35 as Wd[], music: ['rat-dance-full.mp3', 0, 0],
  segs: [[6.25, 42.95]],
  shots: [FF(6.25, 900), FF(9.0, 873), FF(12.2, 960), FF(15.7, 960), FF(17.5, 960), FF(19.0, 960), FF(20.0, 960), FF(21.0, 960), FF(22.0, 960), FF(23.0, 960), FF(24.0, 623), FF(25.0, 960), FF(26.0, 960), FF(27.2, 980), FF(28.4, 820), FF(29.2, 450), FF(30.3, 330), FF(30.7, 1320), FF(31.1, 1600), FF(31.8, 1063), FF(33.0, 960), FF(34.8, 1003), FF(36.0, 960), FF(37.5, 960), FF(39.9, 960), FF(41.5, 960)],
  tparts: [['His '], ['best friend', '#1e6bff'], [' made him miss the '], ['button', '#e5161d']], title: ['His best friend made him miss the ', 'button', ''], emoji: '1f480',
  acts: [{t: 6.4, text: '*THE DISTRACTION*', st: 'checking_orange', d: 1.6}, {t: 24.0, text: '*TIMER RUNS OUT*', st: 'checking_orange', d: 1.6}, {t: 31.9, text: '*IT WAS A PLAN*', st: 'checking_orange', d: 1.6}],
  flashes: [{t: 6.27, col: '#ffffff'}, {t: 26.95, col: '#ff2a2a'}, {t: 34.45, col: '#ff2a2a'}, {t: 42.9, col: '#ffffff'}], black: [26.95, 34.45],
  punch: [],
  sfx: [{t: 6.25, f: 'g-ding-sfx', v: 0.14, d: 0.35}, {t: 22.35, f: 'g-riser-loud', v: 0.45, d: 0.85}, {t: 26.95, f: 'g-akward-sfx', v: 0.2, d: 0.25}, {t: 34.45, f: 'user-vine-boom', v: 0.5, d: 0.35}, {t: 42.9, f: 'g-akward-sfx', v: 0.2, d: 0.6}],
  end: '*TRUST NO ONE*', endEmoji: '1f480'});

// BEAST TARGET (user 12-20: relatable): "When people start seeing the money it automatically puts the target on you."
const BEAST_TARGET = mk({...BW3, src: 'beast/e1_9.mp4', words: BE19 as Wd[], music: ['rat-dance-full.mp3', 0, 0],
  segs: [[25.1, 29.3], [18.0, 25.0], [29.2, 37.3]],
  shots: [FF(18.0, 1093), FF(20.0, 1593), FF(22.0, 973), FF(24.0, 1053), FF(25.1, 960), FF(27.0, 960), FF(29.2, 960), FF(31.0, 960), FF(33.0, 960), FF(35.0, 913)],
  tparts: [['Money', '#12a83a'], [' puts a '], ['target', '#e5161d'], [' on your back']], title: ['', 'Money', ' puts a target on your back'], emoji: '1f440',
  acts: [{t: 18.1, text: '*REAL MONEY*', st: 'money_lime', d: 1.5}, {t: 34.3, text: '*TARGET LOCKED*', st: 'checking_orange', d: 1.5}],
  flashes: [{t: 25.12, col: '#ffffff'}, {t: 34.0, col: '#3dff5a'}, {t: 37.15, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 25.1, f: 'g-akward-sfx', v: 0.16, d: 0.4}, {t: 34.0, f: 'g-money-sfx', v: 0.2, d: 0.4}, {t: 37.15, f: 'g-akward-sfx', v: 0.2, d: 0.5}],
  end: '*WATCH YOUR BACK*', endEmoji: '1f440'});


// BAD TASTE (Sorted Food, 12-21): refs = white title bar on top, full-bleed footage, one-word captions, shock/vine/ding hits, @SortedFood pill logo.
// Twist: the table blames Juliet (she spat it out) → the quiet player in red had the bad taste all along.
const BT_SPAT = mk({src: 'bt/ep1.mp4', words: BT1 as Wd[], capWord: true, introZoom: true, whiteTop: 380, logo: 'img/bt_logo.png',
  music: ['rat-dance-full.mp3', 0.05, 41.3],
  segs: [[810.3, 814.85], [855.6, 858.7], [875.6, 878.45], [895.4, 904.95]],
  shots: [FF(810.3, 1080), {t: 812.0, cx: 960, k: 1.5}, FF(855.6, 1000), FF(856.0, 1150), FF(857.4, 450), {t: 875.6, cx: 960, k: 1.5}, FF(876.9, 880),
    FF(895.4, 1150), FF(896.0, 450), {t: 898.0, cx: 960, k: 1.5}, {t: 900.0, cx: 1330, k: 1.5}, FF(903.0, 940)],
  tparts: [['She '], ['spat it out', '#e5161d'], ['… but she wasn\'t the one']], title: ['She ', 'spat it out', '… but she wasn\'t the one'], emoji: '1f62d',
  acts: [], flashes: [{t: 810.32, col: '#ffffff'}, {t: 814.75, col: '#ff2a2a'}, {t: 878.3, col: '#ff2a2a'}, {t: 900.05, col: '#ffffff'}], black: [900.05],
  punch: [900.05, 902.0],
  sfx: [{t: 810.3, f: 'g-ding-sfx', v: 0.3, d: 0.5}, {t: 814.7, f: 'g-shock-sfx', v: 0.35, d: 0.4}, {t: 878.3, f: 'g-akward-sfx', v: 0.25, d: 0.35},
    {t: 897.2, f: 'g-riser-loud', v: 0.25, d: 2.8}, {t: 900.05, f: 'user-gunshot', v: 0.45, d: 0.7}],
  end: '*SHE HID IT*', endEmoji: '1f62d'});

// BAD TASTE WORMS (12-21): 1:1 clone of ref2 "He Ate WORMS & Hid It" (audio-mapped): mealworms → interesting faces → reveal 3-2-1 → "I ate worms, baby".
const BT_WORMS = mk({src: 'bt/worms_v6.mp4', words: BTW5 as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 1:1 clone of ref2 (12-21 dense frame analysis): ep2 85.0–90.2 | 152.95–155.45 | 312.75–320.85 | kitchen 322.24–323.8 | 333.84–335.95 @1.12× pitched up,
  // graded to the ref curves, + 0.5× replay of the arms-up reaction (17.48, slowed audio kept) + suit-man laugh (20.64). Top-only white header like the refs.
  music: ['ts-pmo.mp3', 0.4, 0], swap: ['let-me-know-slowed.mp3', 0.35, 0, 16.27, 3.17],
  capKey: {},
  segs: [[0, 20.36]],
  shots: [{t: 0, cx: 960, k: 1.38}, {t: 1.6, cx: 963, k: 1.38}, {t: 3.07, cx: 941, k: 1.38}, {t: 4.0, cx: 1000, k: 1.38}, {t: 4.33, cx: 1449, k: 1.38},
    {t: 6.43, cx: 1153, k: 1.38}, {t: 7.71, cx: 978, k: 1.38}, {t: 9.08, cx: 1403, k: 1.38}, {t: 10.11, cx: 960, k: 1.38}, {t: 10.73, cx: 560, k: 2.4, cy: 300},
    {t: 12.41, cx: 900, k: 1.38}, {t: 13.2, cx: 960, k: 1.38}, {t: 14.5, cx: 1121, k: 1.38}, {t: 16.27, cx: 1121, k: 1.7}, {t: 19.43, cx: 1154, k: 1.38}, {t: 20.13, cx: 960, k: 1.38}],
  tparts: [['He Found '], ['WORMS', '#e5161d'], [' In His Food And Had To '], ['Hide It', '#12a83a']], title: ['He Found ', 'WORMS', ' In His Food And Had To Hide It'], emoji: '1f62d',
  acts: [{t: 3.07, text: '*SHOCKED*', st: 'checking_orange', d: 0.9}, {t: 4.45, text: '*CHEWING WORMS*', st: 'checking_orange', d: 1.85},
    {t: 12.41, text: '*JAW DROPS*', st: 'checking_orange', d: 0.79}, {t: 13.2, text: '*HOSTS LOSE IT*', st: 'checking_orange', d: 1.25}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 2.53, col: '#ff2a2a'}, {t: 10.73, col: '#ffffff'}, {t: 19.3, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 2.53, f: 'g-shock-sfx', v: 0.7, d: 1.46}, {t: 4.28, f: 'g-fahhh-sfx', v: 0.6, d: 2.32}, {t: 5.4, f: 'g-riser-loud', v: 0.35, d: 5.33},
    {t: 10.73, f: 'user-gunshot', v: 1.0, d: 3.71}, {t: 12.05, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 19.3, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_CHILLI = mk({src: 'bt/chilli.mp4', words: BTC as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-25 Ep 3 (Clipfarm brief): "six hottest chillies" 736.3–745.25 | James "lovely textures… default" 1072.2–1077.45 | reveal 3-2-1 → "No!" 1104.2–1112.95
  // | 0.5× replay of James's reaction 1110.6–1112.4 (Let Me Know slowed) | "You're crying… not incapacitated" 1121.4–1128.3 @1.2× pitched, demucs vocals
  music: ['ts-pmo.mp3', 0.4, 0], swap: ['let-me-know-slowed.mp3', 0.35, 0, 19.13, 3.6],
  capKey: {},
  segs: [[0, 29.13]],
  shots: [{t: 0, cx: 1100, k: 1.38}, {t: 1.067, cx: 960, k: 1.38}, {t: 2.833, cx: 960, k: 1.38}, {t: 4.767, cx: 960, k: 1.38}, {t: 7.433, cx: 600, k: 1.38},
    {t: 9.267, cx: 720, k: 1.38}, {t: 11.867, cx: 840, k: 1.38}, {t: 13.267, cx: 960, k: 1.38}, {t: 16.4, cx: 720, k: 1.38}, {t: 17.533, cx: 1300, k: 1.38},
    {t: 17.9, cx: 600, k: 1.38}, {t: 19.167, cx: 960, k: 1.38}, {t: 19.967, cx: 720, k: 1.7}, {t: 22.767, cx: 1020, k: 1.38}, {t: 23.8, cx: 860, k: 1.38},
    {t: 24.7, cx: 960, k: 1.38}, {t: 26.767, cx: 1120, k: 1.38}],
  tparts: [['He Ate The '], ['6 Hottest Chillies', '#e5161d'], [' And Called It '], ['Lovely', '#12a83a']], title: ['He Ate The ', '6 Hottest Chillies', ' And Called It Lovely'], emoji: '1f62d',
  acts: [{t: 4.8, text: '*6 HOTTEST CHILLIES*', st: 'checking_orange', d: 2.0}, {t: 9.3, text: '*STRAIGHT FACE*', st: 'checking_orange', d: 1.4},
    {t: 15.5, text: '*HE HAD IT*', st: 'checking_orange', d: 1.2}, {t: 22.8, text: '*CRYING*', st: 'checking_orange', d: 0.9}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 7.3, col: '#ff2a2a'}, {t: 15.0, col: '#ffffff'}, {t: 28.4, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 7.3, f: 'g-fahhh-sfx', v: 0.5, d: 2.32}, {t: 9.67, f: 'g-riser-loud', v: 0.3, d: 5.33},
    {t: 15.0, f: 'user-gunshot', v: 1.0, d: 3.71}, {t: 22.75, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 28.4, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_BEER = mk({src: 'bt/beer.mp4', words: BTB as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-25 Ep 3: "world's strongest beer… 75% alcohol" 95.3–102.6 | "That ain't beer" 109.3–112.3 | chug-off 203.8–210.4 | reveal 265–272.6 | 0.5× replay 270.4–272 | Barry line 274–279.75
  music: ['ts-pmo.mp3', 0.4, 0], swap: ['let-me-know-slowed.mp3', 0.35, 0, 20.42, 3.2],
  capKey: {}, segs: [[0, 29.01]],
  shots: [{t: 0.0, cx: 986, k: 1.38}, {t: 1.233, cx: 601, k: 1.38}, {t: 3.567, cx: 1374, k: 1.38}, {t: 5.667, cx: 960, k: 1.38}, {t: 6.067, cx: 960, k: 1.38}, {t: 7.1, cx: 989, k: 1.38}, {t: 8.033, cx: 1380, k: 1.38}, {t: 8.567, cx: 1108, k: 1.38}, {t: 8.7, cx: 540, k: 1.38}, {t: 10.7, cx: 960, k: 1.38}, {t: 12.367, cx: 1226, k: 1.38}, {t: 13.967, cx: 993, k: 1.38}, {t: 14.2, cx: 888, k: 1.38}, {t: 15.0, cx: 828, k: 1.38}, {t: 16.033, cx: 1359, k: 1.38}, {t: 16.8, cx: 940, k: 1.38}, {t: 18.5, cx: 894, k: 1.38}, {t: 19.5, cx: 1380, k: 1.38}, {t: 20.4, cx: 904, k: 1.38}, {t: 22.633, cx: 1380, k: 1.38}, {t: 23.6, cx: 892, k: 1.38}, {t: 23.7, cx: 960, k: 1.38}, {t: 24.933, cx: 540, k: 1.38}, {t: 26.167, cx: 540, k: 1.38}, {t: 27.033, cx: 911, k: 1.38}],
  tparts: [['One Of These Beers Was '], ['75% Alcohol', '#e5161d'], [' And They Had To '], ['Chug It', '#12a83a']], title: ['One Of These Beers Was ', '75% Alcohol', ' And They Had To Chug It'], emoji: '1f62d',
  acts: [{t: 4.5, text: '*75% ALCOHOL*', st: 'checking_orange', d: 1.5}, {t: 8.7, text: '*CHUG OFF*', st: 'checking_orange', d: 1.2}, {t: 18.2, text: '*BARRY HAD IT*', st: 'checking_orange', d: 1.4}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 6.1, col: '#ff2a2a'}, {t: 16.7, col: '#ffffff'}, {t: 20.42, col: '#ff2a2a'}, {t: 28.4, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 6.1, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 11.37, f: 'g-riser-loud', v: 0.3, d: 5.33},
    {t: 16.7, f: 'user-gunshot', v: 0.9, d: 3.71}, {t: 20.42, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 28.4, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_NATTO = mk({src: 'bt/natto.mp4', words: BTN as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-25 Ep 3 dessert: natto reveal 1225.4–1229.95 | coffee mushroom 1232–1236.75 | "something came out of Ben's" 1305.9–1309.6 | natto strand + kitchen 1324.6–1331.55
  // | 0.5× replay kitchen crew 1324.2–1325.8 | "so obvious" 1340.2–1342.3 | Ben "could not hide the stringy natto" 1403.8–1408.4
  music: ['ts-pmo.mp3', 0.4, 0], swap: ['let-me-know-slowed.mp3', 0.35, 0, 16.63, 3.2],
  capKey: {}, segs: [[0, 26.07]],
  shots: [{t: 0.0, cx: 1062, k: 1.38}, {t: 1.0, cx: 960, k: 1.38}, {t: 2.467, cx: 960, k: 1.38}, {t: 3.667, cx: 545, k: 1.38}, {t: 3.9, cx: 1380, k: 1.38}, {t: 5.633, cx: 960, k: 1.38}, {t: 7.767, cx: 650, k: 1.38}, {t: 8.267, cx: 540, k: 1.38}, {t: 10.7, cx: 960, k: 1.38}, {t: 10.833, cx: 1380, k: 1.38}, {t: 16.633, cx: 1380, k: 1.38}, {t: 19.833, cx: 942, k: 1.38}, {t: 20.833, cx: 961, k: 1.38}, {t: 21.6, cx: 542, k: 1.38}, {t: 22.767, cx: 939, k: 1.38}],
  tparts: [['He Got Caught By A '], ['Natto Strand', '#e5161d'], [' In His '], ['Dessert', '#12a83a']], title: ['He Got Caught By A ', 'Natto Strand', ' In His Dessert'], emoji: '1f62d',
  acts: [{t: 1.8, text: '*FERMENTED BEANS*', st: 'checking_orange', d: 1.6}, {t: 11.0, text: '*CAUGHT*', st: 'checking_orange', d: 0.9}, {t: 15.0, text: '*NATTO STRAND*', st: 'checking_orange', d: 1.5}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 3.65, col: '#ff2a2a'}, {t: 10.9, col: '#ffffff'}, {t: 16.63, col: '#ff2a2a'}, {t: 25.45, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 3.65, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 5.57, f: 'g-riser-loud', v: 0.3, d: 5.33},
    {t: 10.9, f: 'user-gunshot', v: 0.9, d: 3.71}, {t: 16.63, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 25.45, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_NOBODY = mk({src: 'bt/nobody.mp4', words: BTO as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-25 Ep 3 Szechuan round: nobody owns up 547.85–553.7 | "didn't make it bad enough" 557–559.4 | tingling 560.5–569.7 | "you've made it nice" 580.7–588.8 | "used to be good at this" 590.4–592.3 | "I win" 596.3–601.7
  music: ['ts-pmo.mp3', 0.4, 0],
  capKey: {}, segs: [[0, 28.01]],
  shots: [{t: 0.0, cx: 584, k: 1.38}, {t: 3.967, cx: 1380, k: 1.38}, {t: 4.867, cx: 995, k: 1.38}, {t: 5.9, cx: 1380, k: 1.38}, {t: 6.9, cx: 1300, k: 1.38}, {t: 8.767, cx: 1127, k: 1.38}, {t: 11.567, cx: 1277, k: 1.38}, {t: 12.9, cx: 1380, k: 1.38}, {t: 14.433, cx: 1259, k: 1.38}, {t: 14.533, cx: 960, k: 1.38}, {t: 14.733, cx: 579, k: 1.38}, {t: 16.133, cx: 960, k: 1.38}, {t: 17.233, cx: 540, k: 1.38}, {t: 20.033, cx: 992, k: 1.38}, {t: 21.267, cx: 1380, k: 1.38}, {t: 21.367, cx: 960, k: 1.38}, {t: 22.3, cx: 540, k: 1.38}, {t: 23.0, cx: 1380, k: 1.38}, {t: 24.0, cx: 957, k: 1.38}, {t: 25.267, cx: 920, k: 1.38}, {t: 26.4, cx: 1380, k: 1.38}],
  tparts: [['Nobody Had The '], ['Bad Taste', '#e5161d'], [' Because The Chefs '], ['Made It Nice', '#12a83a']], title: ['Nobody Had The ', 'Bad Taste', ' Because The Chefs Made It Nice'], emoji: '1f62d',
  acts: [{t: 4.3, text: '*NOBODY*', st: 'checking_orange', d: 0.9}, {t: 9.3, text: '*TONGUE TINGLING*', st: 'checking_orange', d: 1.5}, {t: 21.4, text: '*CHEFS FAILED*', st: 'checking_orange', d: 1.3}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 3.8, col: '#ff2a2a'}, {t: 15.2, col: '#ffffff'}, {t: 17.5, col: '#ff2a2a'}, {t: 27.4, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 3.8, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 9.87, f: 'g-riser-loud', v: 0.3, d: 5.33},
    {t: 17.5, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 27.4, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_PLATE = mk({src: 'bt/plate.mp4', words: BTP as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-25 Ep 3: "would you like to see the chillies" 779.75–792.3 | 0.5× replay of the shocked face 784.5–786 | chilli names 792.7–802.5 | "I just want to survive" 802.6–810.2
  music: ['ts-pmo.mp3', 0.4, 0], swap: ['let-me-know-slowed.mp3', 0.35, 0, 10.46, 3.0],
  capKey: {}, segs: [[0, 28.59]],
  shots: [{t: 0, cx: 960, k: 1.38}, {t: 2.533, cx: 1024, k: 1.38}, {t: 4.1, cx: 1080, k: 1.38}, {t: 5.267, cx: 1150, k: 1.38}, {t: 8.767, cx: 1250, k: 1.38},
    {t: 9.8, cx: 960, k: 1.38}, {t: 10.467, cx: 1100, k: 1.38}, {t: 13.433, cx: 960, k: 1.38}, {t: 15.067, cx: 960, k: 1.38}, {t: 18.4, cx: 960, k: 1.38},
    {t: 20.1, cx: 871, k: 1.38}, {t: 21.5, cx: 960, k: 1.38}, {t: 22.833, cx: 963, k: 1.38}, {t: 23.433, cx: 960, k: 1.38}, {t: 25.767, cx: 960, k: 1.38}, {t: 27.8, cx: 971, k: 1.38}],
  tparts: [['They Showed Them The '], ['Chillies', '#e5161d'], [' And Everyone '], ['Panicked', '#12a83a']], title: ['They Showed Them The ', 'Chillies', ' And Everyone Panicked'], emoji: '1f62d',
  acts: [{t: 6.0, text: '*GLOVES ON*', st: 'checking_orange', d: 1.2}, {t: 14.8, text: '*DEATH SPIRAL CHILLIES*', st: 'checking_orange', d: 1.8}, {t: 26.6, text: '*JUST SURVIVE*', st: 'checking_orange', d: 1.2}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 5.15, col: '#ff2a2a'}, {t: 10.46, col: '#ff2a2a'}, {t: 27.9, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 5.15, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 10.46, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 27.9, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_MEZCAL = mk({src: 'bt/mezcal.mp4', words: BTM as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-25 Ep 3 midway cheers: "£500 worth of Mezcal" 661.45–674 | 0.5× replay of the kitchen crew 673–674.5 | "take this bottle back… missing out" 674–687.5 | "fill it with Mezcal?" 689.7–692.85
  music: ['ts-pmo.mp3', 0.4, 0], swap: ['let-me-know-slowed.mp3', 0.35, 0, 10.46, 3.0],
  capKey: {}, segs: [[0, 27.99]],
  shots: [{t: 0, cx: 1380, k: 1.38}, {t: 4.433, cx: 960, k: 1.38}, {t: 6.9, cx: 1150, k: 1.38}, {t: 9.3, cx: 960, k: 1.38}, {t: 14.0, cx: 960, k: 1.38},
    {t: 16.267, cx: 1380, k: 1.38}, {t: 18.267, cx: 960, k: 1.38}, {t: 21.967, cx: 1380, k: 1.38}, {t: 24.767, cx: 960, k: 1.38}, {t: 25.2, cx: 900, k: 1.38}],
  tparts: [['She Brought '], ['£500 Mezcal', '#e5161d'], [" And Didn't "], ['Share It', '#12a83a']], title: ['She Brought ', '£500 Mezcal', " And Didn't Share It"], emoji: '1f62d',
  acts: [{t: 7.3, text: '*£500 MEZCAL*', st: 'money_lime', d: 1.2}, {t: 10.6, text: '*CHEFS WATCHING*', st: 'checking_orange', d: 1.4}, {t: 21.0, text: '*NO SHARING*', st: 'checking_orange', d: 1.2}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 8.5, col: '#3dff5a'}, {t: 10.46, col: '#ff2a2a'}, {t: 24.9, col: '#ff2a2a'}, {t: 27.25, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 8.5, f: 'g-money-sfx', v: 0.3, d: 3.08}, {t: 10.46, f: 'user-vine-boom', v: 0.8, d: 1.31},
    {t: 24.9, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 27.25, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_HOFF = mk({src: 'bt/hoff.mp4', words: BTH as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-26 Ep 3: chugging 126.6-133.45 | (no slow replay, user 12-26) | polished that off 169-174.55 | deep fear he has the bad one 229.1-235.75
  music: ['ts-pmo.mp3', 0.4, 0],
  capKey: {}, segs: [[0, 16.51]],
  shots: [{t: 0.0, cx: 580, k: 1.38}, {t: 0.1, cx: 966, k: 1.38}, {t: 0.967, cx: 1377, k: 1.38}, {t: 2.0, cx: 1380, k: 1.38}, {t: 2.867, cx: 960, k: 1.38}, {t: 5.067, cx: 739, k: 1.38}, {t: 6.7, cx: 1380, k: 1.38}, {t: 8.1, cx: 974, k: 1.38}, {t: 8.867, cx: 1380, k: 1.38}, {t: 10.367, cx: 960, k: 1.38}, {t: 11.033, cx: 568, k: 1.38}, {t: 12.533, cx: 960, k: 1.38}, {t: 13.667, cx: 1029, k: 1.38}],
  tparts: [["He Downed His "], ["Beer Dal", "#e5161d"], [" Not Knowing If It Was "], ["75% Alcohol", "#12a83a"]], title: ["He Downed His ", "Beer Dal", " Not Knowing If It Was 75% Alcohol"], emoji: '1f62d',
  acts: [{t: 4.0, text: "*CHUGS IT*", st: 'checking_orange', d: 1.0}, {t: 8.1, text: "*POLISHED OFF*", st: 'checking_orange', d: 1.2}, {t: 11.3, text: "*DEEP FEAR*", st: 'checking_orange', d: 1.2}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 3.96, col: '#ff2a2a'}, {t: 5.71, col: '#ff2a2a'}, {t: 15.78, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 3.96, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 5.71, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 15.78, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const CLASH_SAMSUNG = mk({src: 'bt/clash_samsung.mp4', words: CSAM as Wd[], capWord: true, introZoom: true, whiteTop: 430, noEnd: true, noDrift: true, actTop: 1110 /* user 12-28: typed text ABOVE the subtitles */,
  // 12-28 CLASH "Guess The Secret LeBron Teammate": Samsung phones story 1455.4-1468.15 | "strange thing before a finals game" 1480.4-1486.42 | reveal "he was sponsored by Samsung" + reaction 1760.45-1769.45 (@1.2x, demucs vocals)
  music: ['ts-pmo.mp3', 0.4, 0],
  capKey: {}, segs: [[0, 23.4]],
  // 12-28 user: faces centred, follow the speaker, don't sit on one guy: punch-zoom steps on the long opener, cut to whoever talks
  shots: [{t: 0, cx: 925, k: 1.38}, {t: 2.4, cx: 925, k: 1.75, cy: 440}, {t: 5.4, cx: 925, k: 1.5, cy: 500}, {t: 7.867, cx: 1040, k: 1.38}, {t: 9.45, cx: 1220, k: 1.6, cy: 480}, {t: 10.467, cx: 500, k: 1.38},
    {t: 10.8, cx: 495, k: 1.38}, {t: 12.6, cx: 495, k: 1.62, cy: 470}, {t: 13.3, cx: 1395, k: 1.38}, {t: 15.433, cx: 309, k: 1.75, cy: 654}, {t: 18.55, cx: 980, k: 1.75, cy: 654}, {t: 19.2, cx: 560, k: 1.38}, {t: 20.133, cx: 309, k: 1.75, cy: 654}, {t: 21.75, cx: 1250, k: 1.75, cy: 654}],
  tparts: [["LeBron Gave The Whole Team "], ["Free Phones", "#e5161d"], [" Before The Finals… Then "], ["The Truth Came Out", "#12a83a"]], title: ["LeBron Gave The Whole Team ", "Free Phones", " Before The Finals… Then The Truth Came Out"], emoji: '1f62d',
  acts: [{t: 3.2, text: "*NEW PHONES FOR EVERYONE*", st: 'money_lime', d: 1.4}, {t: 20.45, text: "*PLOT TWIST*", st: 'checking_orange', d: 1.2}], // 12-28 user: more context texts
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 4.1, col: '#ffffff'}, {t: 7.87, col: '#ffffff'}, {t: 10.25, col: '#ff2a2a'}, {t: 12.6, col: '#ffffff'}, {t: 14.6, col: '#ff2a2a'}, {t: 16.2, col: '#ff2a2a'}, {t: 18.05, col: '#3dff5a'}], black: [],
  punch: [4.1, 16.2, 18.05, 19.95],
  // 12-28 user "more sfx": a sound on every hit, each paired with one flash, >= 1.6 s apart
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 4.1, f: 'g-ding-sfx', v: 0.5, d: 2.98}, {t: 7.87, f: 'g-camera-flash-sfx', v: 0.5, d: 2.07}, {t: 10.25, f: 'g-fahhh-sfx', v: 0.45, d: 2.32},
    {t: 12.6, f: 'jorho-flash', v: 0.6, d: 1.95}, {t: 14.6, f: 'g-fahhh-sfx', v: 0.3, d: 2.32}, {t: 16.2, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 18.05, f: 'g-money-sfx', v: 0.5, d: 3.09}, {t: 19.95, f: 'user-gunshot', v: 0.6, d: 3.45}],
  end: '', endEmoji: ''});const CLASH_SAMSUNGQ = mk({src: 'bt/clash_samsungq.mp4', words: CSAMQ as Wd[], capWord: true, introZoom: true, whiteTop: 430, noEnd: true, noDrift: true, actTop: 1110 /* user 12-28: typed text ABOVE the subtitles */,
  // 12-28 version B (user: add the question, same length): guest's "my favorite LeBron story… getting ready for the NBA Finals" 1450.36-1463.98 | "is that a Samsung" | "strange thing before a finals game?" 1480.88-1483.70 | reveal 1760.45-1769.45
  music: ['ts-pmo.mp3', 0.4, 0],
  capKey: {}, segs: [[0, 23.87]],
  // 12-28 user: faces centred, follow the speaker, don't sit on one guy: punch-zoom steps on the long opener, cut to whoever talks
  shots: [{t: 0, cx: 960, k: 1.38}, {t: 0.1, cx: 576, k: 1.75, cy: 654}, {t: 2.9, cx: 925, k: 1.38}, {t: 6.6, cx: 925, k: 1.75, cy: 440}, {t: 9.6, cx: 925, k: 1.5, cy: 500}, {t: 11.367, cx: 1040, k: 1.38}, {t: 12.62, cx: 1220, k: 1.6, cy: 480},
    {t: 13.6, cx: 495, k: 1.38}, {t: 15.33, cx: 495, k: 1.62, cy: 470}, {t: 15.967, cx: 309, k: 1.75, cy: 654}, {t: 19.08, cx: 980, k: 1.75, cy: 654}, {t: 19.7, cx: 560, k: 1.38}, {t: 20.633, cx: 309, k: 1.75, cy: 654}, {t: 22.28, cx: 1250, k: 1.75, cy: 654}],
  tparts: [["LeBron Gave The Whole Team "], ["Free Phones", "#e5161d"], [" Before The Finals… Then "], ["The Truth Came Out", "#12a83a"]], title: ["LeBron Gave The Whole Team ", "Free Phones", " Before The Finals… Then The Truth Came Out"], emoji: '1f62d',
  // 12-28 user: version B approved as rendered ("the question b is good on its own")
  acts: [{t: 0.4, text: "*FAVORITE LEBRON STORY?*", st: 'checking_orange', d: 1.8}, {t: 7.4, text: "*NEW PHONES FOR EVERYONE*", st: 'money_lime', d: 1.4}, {t: 11.5, text: "*HOSTS CONFUSED*", st: 'checking_orange', d: 1.3},
    {t: 16.8, text: "*SPONSORED*", st: 'checking_orange', d: 1.1}, {t: 20.95, text: "*PLOT TWIST*", st: 'checking_orange', d: 1.2}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 2.9, col: '#ffffff'}, {t: 8.31, col: '#ffffff'}, {t: 11.367, col: '#ffffff'}, {t: 13.4, col: '#ff2a2a'}, {t: 15.0, col: '#ffffff'}, {t: 16.72, col: '#ff2a2a'}, {t: 18.8, col: '#3dff5a'}, {t: 20.4, col: '#ff2a2a'}], black: [],
  punch: [8.31, 16.72, 18.8, 20.4],
  // 12-28 user "more sfx": a sound on every hit, each paired with one flash, >= 1.6 s apart
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 2.9, f: 'g-camera-flash-sfx', v: 0.5, d: 2.07}, {t: 8.31, f: 'g-ding-sfx', v: 0.5, d: 2.98}, {t: 11.367, f: 'jorho-flash', v: 0.6, d: 1.95}, {t: 13.4, f: 'g-fahhh-sfx', v: 0.45, d: 2.32},
    {t: 15.0, f: 'g-camera-flash-sfx', v: 0.5, d: 2.07}, {t: 16.72, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 18.8, f: 'g-money-sfx', v: 0.5, d: 3.09}, {t: 20.4, f: 'user-gunshot', v: 0.6, d: 3.45}],
  end: '', endEmoji: ''});
const CLASH_61 = mk({src: 'bt/clash_61.mp4', words: CS61 as Wd[], capWord: true, introZoom: true, whiteTop: 430, noEnd: true, noDrift: true, actTop: 1110,
  // 12-28 CLASH (version-B recipe): 61-point game: guest #1 1414.2-1430.95 (+ panel laughing) | Kobe 81 joke 1434.05-1439.45 (@1.2x, demucs vocals); 2-3 context texts, every sound paired with one flash
  music: ['ts-pmo.mp3', 0.4, 0],
  capKey: {}, segs: [[0, 18.8]],
  shots: [{t: 0, cx: 350, k: 1.75, cy: 560}, {t: 4.4, cx: 620, k: 1.38}, {t: 6.233, cx: 350, k: 1.75, cy: 560}, {t: 9.6, cx: 740, k: 1.38}, {t: 10.667, cx: 980, k: 1.38}, {t: 11.533, cx: 960, k: 1.38}, {t: 13.967, cx: 1200, k: 1.38}, {t: 18.3, cx: 960, k: 1.38}],
  tparts: [["LeBron Was Told To "], ["Sit Out", "#e5161d"], ["… Then He Dropped "], ["61 Points", "#12a83a"]], title: ["LeBron Was Told To ", "Sit Out", "… Then He Dropped 61 Points"], emoji: '1f62d',
  acts: [{t: 2.6, text: "*FACE INJURY*", st: 'checking_orange', d: 1.3}, {t: 9.35, text: "*61 POINTS*", st: 'money_lime', d: 1.2}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 4.4, col: '#ffffff'}, {t: 7.5, col: '#ffffff'}, {t: 9.35, col: '#3dff5a'}, {t: 11.6, col: '#ff2a2a'}, {t: 14.0, col: '#ffffff'}, {t: 16.3, col: '#ff2a2a'}], black: [],
  punch: [9.35, 16.3],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 4.4, f: 'g-camera-flash-sfx', v: 0.5, d: 2.07}, {t: 7.5, f: 'jorho-flash', v: 0.6, d: 1.95}, {t: 9.35, f: 'g-money-sfx', v: 0.5, d: 3.09}, {t: 11.6, f: 'g-fahhh-sfx', v: 0.35, d: 2.32}, {t: 14.0, f: 'g-camera-flash-sfx', v: 0.5, d: 2.07}, {t: 16.3, f: 'user-vine-boom', v: 0.8, d: 1.31}],
  end: '', endEmoji: ''});

const CLASH_KORVER = mk({src: 'bt/clash_korver.mp4', words: CSKV as Wd[], capWord: true, introZoom: true, whiteTop: 430, noEnd: true, noDrift: true, actTop: 1110,
  // 12-28 CLASH (version-B recipe): celebrity look-alike: "Ashton Kutcher" / "That is not Kyle Korver" 581.75-605.6 (@1.2x, demucs vocals); 2-3 context texts, every sound paired with one flash
  music: ['ts-pmo.mp3', 0.4, 0],
  capKey: {}, segs: [[0, 17.4]],
  shots: [{t: 0, cx: 1050, k: 1.75, cy: 560}, {t: 0.933, cx: 1100, k: 1.38}, {t: 3.367, cx: 860, k: 1.38}, {t: 4.267, cx: 760, k: 1.38}, {t: 5.433, cx: 960, k: 1.38}, {t: 6.4, cx: 940, k: 1.38}, {t: 8.5, cx: 890, k: 1.38}, {t: 10.7, cx: 960, k: 1.38}, {t: 13.0, cx: 760, k: 1.38}, {t: 13.867, cx: 500, k: 1.38}, {t: 14.867, cx: 900, k: 1.38}, {t: 16.2, cx: 500, k: 1.38}],
  tparts: [["Who Do People Say He Looks Like? "], ["Ashton Kutcher", "#e5161d"], ["… The Hosts Thought "], ["Kyle Korver", "#12a83a"]], title: ["Who Do People Say He Looks Like? ", "Ashton Kutcher", "… The Hosts Thought Kyle Korver"], emoji: '1f62d',
  acts: [{t: 4.1, text: "*ASHTON KUTCHER?!*", st: 'checking_orange', d: 1.2}, {t: 11.35, text: "*THEN HE SPOKE*", st: 'checking_orange', d: 1.2}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 3.66, col: '#ffffff'}, {t: 6.4, col: '#ff2a2a'}, {t: 8.5, col: '#ffffff'}, {t: 11.35, col: '#ff2a2a'}, {t: 14.87, col: '#ffffff'}], black: [],
  punch: [3.66, 6.4],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 3.66, f: 'g-ding-sfx', v: 0.5, d: 2.98}, {t: 6.4, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 8.5, f: 'g-camera-flash-sfx', v: 0.5, d: 2.07}, {t: 11.35, f: 'g-fahhh-sfx', v: 0.35, d: 2.32}, {t: 14.87, f: 'jorho-flash', v: 0.6, d: 1.95}],
  end: '', endEmoji: ''});

const CLASH_REVEAL = mk({src: 'bt/clash_reveal.mp4', words: CSRV as Wd[], capWord: true, introZoom: true, whiteTop: 430, noEnd: true, noDrift: true, actTop: 1110,
  // 12-28 CLASH (version-B recipe): the reveal: "step behind the curtain" + countdown + celebration 1737.3-1753.5 | "Mario Chalmers was the secret teammate" 1783.42-1787.55 (@1.2x, demucs vocals); 2-3 context texts, every sound paired with one flash
  music: ['ts-pmo.mp3', 0.4, 0],
  capKey: {}, segs: [[0, 17.39]],
  shots: [{t: 0, cx: 960, k: 1.38}, {t: 1.733, cx: 1300, k: 1.38}, {t: 3.5, cx: 440, k: 1.38}, {t: 4.767, cx: 800, k: 1.38}, {t: 5.933, cx: 1000, k: 1.38}, {t: 7.267, cx: 960, k: 1.38}, {t: 9.833, cx: 700, k: 1.38}, {t: 13.533, cx: 960, k: 1.38}],
  tparts: [["The Secret "], ["LeBron Teammate", "#e5161d"], [" Finally Steps Out… "], ["The Hosts Lose It", "#12a83a"]], title: ["The Secret ", "LeBron Teammate", " Finally Steps Out… The Hosts Lose It"], emoji: '1f62d',
  acts: [{t: 7.0, text: "*THE REVEAL*", st: 'checking_orange', d: 1.2}, {t: 13.6, text: "*MARIO CHALMERS*", st: 'money_lime', d: 1.4}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 7.0, col: '#ffffff'}, {t: 9.833, col: '#ffffff'}, {t: 13.54, col: '#3dff5a'}], black: [],
  punch: [7.0, 13.54],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 4.45, f: 'g-riser-sfx', v: 0.7, d: 2.05}, {t: 7.0, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 9.833, f: 'g-camera-flash-sfx', v: 0.5, d: 2.07}, {t: 13.54, f: 'g-money-sfx', v: 0.5, d: 3.09}],
  end: '', endEmoji: ''});
const CLASH_MISS = mk({src: 'bt/clash_miss.mp4', words: CSMS as Wd[], capPhrase: true, refLook: true, flicker: [[5.48, 6.0], [13.7, 14.2]], introZoom: true, whiteTop: 430, noEnd: true, noDrift: true, actTop: 1090,
  // 12-28 CLASH: 2017 Finals corner three 1506.75-1526.55 (skips "it's a different voice") + host "I don't believe his best LeBron story is missing a huge shot" 1542.2-1545.72
  // 12-28 ref f31b700d look: black title bar + white title, solid red flash fading 0.33 s with the radio click, strobe flicker on the 2 big beats
  // captions = PhraseCaps (user ref Delivery-Fee.mp4: phrase builds word by word, cyan/white/yellow)
  music: ['ts-pmo.mp3', 0.4, 0],
  capKey: {}, segs: [[0, 19.2]],
  shots: [{t: 0, cx: 1150, k: 1.38}, {t: 2.133, cx: 960, k: 1.38}, {t: 2.433, cx: 1150, k: 1.38}, {t: 5.45, cx: 1150, k: 1.75, cy: 440}, {t: 7.3, cx: 1150, k: 1.5, cy: 500},
    {t: 8.467, cx: 1320, k: 1.75, cy: 560}, {t: 13.867, cx: 1150, k: 1.38}, {t: 15.833, cx: 420, k: 1.38}, {t: 18.767, cx: 960, k: 1.38}],
  tparts: [["He Missed The Corner Three In The "], ["2017 Finals", "#e5161d"], ["… Then "], ["LeBron Said This", "#12a83a"]], title: ["He Missed The Corner Three In The ", "2017 Finals", "… Then LeBron Said This"], emoji: '1f62d',
  acts: [{t: 5.5, text: "*MISSED IT*", st: 'checking_orange', d: 1.2}, {t: 13.2, text: "*10 TIMES OVER*", st: 'money_lime', d: 1.3}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 2.433, col: '#ffffff'}, {t: 5.48, col: '#ff2a2a'}, {t: 8.467, col: '#ffffff'}, {t: 12.0, col: '#ffffff'}, {t: 13.7, col: '#ff2a2a'}, {t: 15.833, col: '#ffffff'}], black: [],
  punch: [5.48, 13.7],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 2.433, f: 'g-camera-flash-sfx', v: 0.5, d: 2.07}, {t: 5.48, f: 'user-radio-click', v: 0.8, d: 0.2}, {t: 5.5, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 8.467, f: 'jorho-flash', v: 0.6, d: 1.95},
    {t: 12.0, f: 'g-ding-sfx', v: 0.5, d: 2.98}, {t: 13.7, f: 'user-radio-click', v: 0.8, d: 0.2}, {t: 13.72, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 15.833, f: 'g-camera-flash-sfx', v: 0.5, d: 2.07}],
  end: '', endEmoji: ''});
const CLASH_2016 = mk({src: 'bt/clash_2016.mp4', words: C2016 as Wd[], capDeag: true, vivid: true, redTint: true, capRed: true, introZoom: true, whiteTop: 430, noEnd: true, noDrift: true, actTop: 1090,
  // 12-28 CLASH: clone of user ref 88e46f53 ('Bro really said he won in 2016'), same footage 680.85-711.3 (lb), oh-my-god sfx on 'into a hole'
  music: ['ts-pmo.mp3', 0.4, 0],
  capKey: {}, segs: [[0, 21.55]],
  shots: [{t: 0.0, cx: 1070, k: 1.38}, {t: 0.367, cx: 1360, k: 1.38}, {t: 1.567, cx: 1070, k: 1.38}, {t: 2.533, cx: 1360, k: 1.38}, {t: 3.633, cx: 1070, k: 1.5}, {t: 4.167, cx: 1360, k: 1.38},
    {t: 5.3, cx: 460, k: 1.38}, {t: 6.833, cx: 1070, k: 1.5}, {t: 7.867, cx: 960, k: 1.2}, {t: 8.933, cx: 1070, k: 1.6}, {t: 9.533, cx: 515, k: 1.38}, {t: 10.7, cx: 460, k: 1.38}, {t: 13.0, cx: 1070, k: 1.45}, {t: 15.267, cx: 460, k: 1.38}, {t: 17.833, cx: 960, k: 1.2}],
  tparts: [["One Answer "], ["Gave Him Away", "#12a83a"]], title: ["One Answer ", "Gave Him Away", ""], emoji: '1f480',
  acts: [{t: 9.2, text: "*WAIT…*", st: 'money_lime', d: 1.0}, {t: 14.4, text: "*THAT WAS A MISTAKE*", st: 'checking_orange', d: 1.4}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 5.3, col: '#ffffff'}, {t: 9.04, col: '#ff2a2a'}, {t: 10.7, col: '#ffffff'}, {t: 14.29, col: '#ff2a2a'}, {t: 17.16, col: '#ff2a2a'}, {t: 20.27, col: '#ffffff'}], black: [],
  punch: [9.04, 14.29, 17.16],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 5.3, f: 'g-camera-flash-sfx', v: 0.5, d: 2.07}, {t: 9.04, f: 'user-radio-click', v: 0.8, d: 0.2}, {t: 9.1, f: 'g-fahhh-sfx', v: 0.45, d: 2.32},
    {t: 14.29, f: 'user-radio-click', v: 0.8, d: 0.2}, {t: 14.32, f: 'user-omg', v: 0.9, d: 1.35}, {t: 17.16, f: 'user-radio-click', v: 0.8, d: 0.2}, {t: 17.18, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 20.27, f: 'g-ding-sfx', v: 0.5, d: 1.3}],
  end: '', endEmoji: ''});
const CLASH_PRES = mk({src: 'bt/clash_pres.mp4', words: CPRES as Wd[], capDeag: true, flashMul: 0.45, redTint: true, capRed: true, vivid: true, introZoom: true, whiteTop: 430, noEnd: true, noDrift: true, actTop: 1090,
  // 12-28 CLASH: 'president' story (lb 1363-1390). v2 (user: hook non-existent, flash only in one part, bland filter, one-colour caps, no suspense, thin sfx/vfx):
  // opens straight on the story (cuts the host question), suspense typed hook at frame 0, flash + sound on every beat, vivid grade + vignette, key-word colour pops
  music: ['ts-pmo.mp3', 0.4, 0],
  capKey: {}, segs: [[2.85, 17.9]], broll: [{t: 2.29, d: 1.3, src: 'clash/broll/escalade_pic.mp4'}, {t: 3.99, d: 1.6, src: 'clash/broll/suit_rev.mp4'}],
  capKeys: {LEBRON: 0, ESCALADE: 3, BLACK: 3, SUIT: 3, PRESIDENT: 3, THREE: 2, INCREDIBLE: 2, PRACTICE: 0},
  shots: [{t: 0.0, cx: 927, k: 1.38}, {t: 8.383, cx: 888, k: 1.38}, {t: 10.05, cx: 1061, k: 1.38}, {t: 11.25, cx: 960, k: 1.38}, {t: 11.35, cx: 674, k: 1.38}, {t: 13.917, cx: 1252, k: 1.38}],
  tparts: [["LeBron "], ["Pulled Up", "#12a83a"], [" Like…"]], title: ["LeBron ", "Pulled Up", " Like…"], emoji: '1f62d',
  acts: [{t: 0.1, text: "*WAIT FOR LEBRON'S ANSWER*", st: 'money_lime', d: 2.0}, {t: 8.4, text: "*HE MEANT IT*", st: 'checking_orange', d: 1.3}],
  flashes: [{t: 0.02, col: '#ff2a2a'}, {t: 7.72, col: '#ff2a2a'}], black: [],
  punch: [0.02, 7.72],
  sfx: [{t: 0, f: 'g-ding-sfx', v: 0.6, d: 2.0}, {t: 2.24, f: 'g-swoosh-sound-effects-1', v: 0.7, d: 0.36}, {t: 3.95, f: 'jorho-swish', v: 0.7, d: 0.24},
    {t: 5.36, f: 'g-riser-sfx', v: 0.35, d: 2.04}, {t: 7.72, f: 'user-radio-click', v: 0.8, d: 0.2}, {t: 7.74, f: 'user-vine-boom', v: 0.85, d: 1.31},
    {t: 10.05, f: 'user-omg', v: 0.8, d: 1.35}, {t: 12.6, f: 'g-ceeday-huh-sound-effect-1', v: 0.6, d: 1.2}, {t: 14.27, f: 'g-camera-nice', v: 0.6, d: 0.73}],
  end: '', endEmoji: ''});



const BT_STATIC = mk({src: 'bt/static.mp4', words: BTS as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-26 Ep 3: Szechuan round: licking static 457.2-461.3 | cant talk 450.3-451.85 | buzz/hot flush 461.6-467.1 | lip shake 476-477.5 | 0.5x replay 478-479.6 | Becky pinching 479.4-486.3
  music: ['ts-pmo.mp3', 0.4, 0], swap: ['let-me-know-slowed.mp3', 0.35, 0, 10.54, 3.2],
  capKey: {}, segs: [[0, 20.17]],
  shots: [{t: 0.0, cx: 970, k: 1.38}, {t: 1.833, cx: 1380, k: 1.38}, {t: 3.433, cx: 921, k: 1.38}, {t: 4.7, cx: 960, k: 1.38}, {t: 5.0, cx: 960, k: 1.38}, {t: 6.267, cx: 960, k: 1.38}, {t: 9.133, cx: 1380, k: 1.38}, {t: 9.333, cx: 960, k: 1.38}, {t: 9.6, cx: 1379, k: 1.38}, {t: 11.233, cx: 804, k: 1.38}, {t: 13.633, cx: 707, k: 1.38}, {t: 13.8, cx: 791, k: 1.38}, {t: 13.9, cx: 709, k: 1.38}, {t: 15.0, cx: 960, k: 1.38}, {t: 16.1, cx: 1094, k: 1.38}, {t: 18.167, cx: 960, k: 1.38}, {t: 19.533, cx: 1380, k: 1.38}],
  tparts: [["Their Tongues Were "], ["Buzzing", "#e5161d"], [" And Everyone Called It A "], ["Bluff", "#12a83a"]], title: ["Their Tongues Were ", "Buzzing", " And Everyone Called It A Bluff"], emoji: '1f62d',
  acts: [{t: 3.5, text: "*CAN'T TALK*", st: 'checking_orange', d: 1.0}, {t: 8.4, text: "*HOT FLUSH*", st: 'checking_orange', d: 0.9}, {t: 14.0, text: "*PINCHING HERSELF*", st: 'checking_orange', d: 1.6}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 1.6, col: '#ff2a2a'}, {t: 10.54, col: '#ff2a2a'}, {t: 19.45, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 1.6, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 10.54, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 19.45, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_EARS = mk({src: 'bt/ears.mp4', words: BTE as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-26 Ep 3: blindfold round: superpowers 1035.9-1039.9 | voice quivers 1040.9-1048.35 | sweet sound of perspiration 1048.4-1051.75 | starting to sweat 1001.9-1006.3
  music: ['ts-pmo.mp3', 0.4, 0],
  capKey: {}, segs: [[0, 16.62]],
  shots: [{t: 0.0, cx: 1380, k: 1.38}, {t: 3.3, cx: 960, k: 1.38}, {t: 3.8, cx: 860, k: 1.38}, {t: 8.0, cx: 960, k: 1.38}, {t: 9.0, cx: 860, k: 1.38}, {t: 9.6, cx: 638, k: 1.38}, {t: 11.0, cx: 1380, k: 1.38}, {t: 12.333, cx: 960, k: 1.38}],
  tparts: [["He Got Blindfolded And Gained "], ["Superpowers", "#e5161d"], [" In His "], ["Ears", "#12a83a"]], title: ["He Got Blindfolded And Gained ", "Superpowers", " In His Ears"], emoji: '1f62d',
  acts: [{t: 1.9, text: "*SUPERPOWERS*", st: 'checking_orange', d: 1.2}, {t: 6.0, text: "*LISTENING*", st: 'checking_orange', d: 1.2}, {t: 14.1, text: "*SWEATING*", st: 'checking_orange', d: 1.0}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 3.2, col: '#ff2a2a'}, {t: 12.2, col: '#ff2a2a'}, {t: 15.9, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 3.2, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 12.2, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 15.9, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_LOSER = mk({src: 'bt/loser.mp4', words: BTL as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-26 Ep 3: results: massive loser its us minus seven 1437.1-1446.95 | not a fix 1447.2-1453.1 | three ladies 1458.8-1464.3 | 0.5x replay 1462.9-1464.4 | James wins 1465.3-1468.9 | I suffered 1473.4-1477.35
  music: ['ts-pmo.mp3', 0.4, 0], swap: ['let-me-know-slowed.mp3', 0.35, 0, 17.71, 3.2],
  capKey: {}, segs: [[0, 27.65]],
  shots: [{t: 0.0, cx: 960, k: 1.38}, {t: 1.1, cx: 944, k: 1.38}, {t: 4.267, cx: 520, k: 1.38}, {t: 5.633, cx: 960, k: 1.38}, {t: 8.2, cx: 960, k: 1.38}, {t: 13.133, cx: 616, k: 1.38}, {t: 13.333, cx: 960, k: 1.38}, {t: 15.9, cx: 1027, k: 1.38}, {t: 16.8, cx: 840, k: 1.38}, {t: 17.733, cx: 1025, k: 1.38}, {t: 18.3, cx: 594, k: 1.38}, {t: 20.533, cx: 1380, k: 1.38}, {t: 20.733, cx: 1330, k: 1.38}, {t: 22.167, cx: 1330, k: 1.38}, {t: 23.733, cx: 960, k: 1.38}, {t: 24.633, cx: 1300, k: 1.38}, {t: 25.967, cx: 1009, k: 1.38}],
  tparts: [["The Hosts Lost Their Own "], ["Game Show", "#e5161d"], [" With "], ["-7 Points", "#12a83a"]], title: ["The Hosts Lost Their Own ", "Game Show", " With -7 Points"], emoji: '1f62d',
  acts: [{t: 5.0, text: "*-7 POINTS*", st: 'checking_orange', d: 1.2}, {t: 9.8, text: "*NOT A FIX*", st: 'checking_orange', d: 1.0}, {t: 21.4, text: "*JAMES WINS*", st: 'checking_orange', d: 1.2}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 3.62, col: '#ff2a2a'}, {t: 7.05, col: '#ff2a2a'}, {t: 17.71, col: '#ffffff'}, {t: 26.95, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 3.62, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 7.05, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 26.95, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_MAYO = mk({src: 'bt/mayo.mp4', words: BTMY as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-26 Ep 3: garlic-style recap of the dessert round: vegan mayo 1243.75-1253.3 | coffee/mayo hiding the filling + micro reaction 1269-1277.95 | accuse 100% 1363.1-1367.4 | reveal 1398.4-1405.6 | 0.5x replay laugh 1408.9-1409.65
  music: ['ts-pmo.mp3', 0.4, 0], swap: ['let-me-know-slowed.mp3', 0.35, 0, 24.9, 2.24],
  capKey: {}, segs: [[0, 27.14]],
  shots: [{t: 0.0, cx: 960, k: 1.38}, {t: 0.433, cx: 606, k: 1.38}, {t: 6.133, cx: 1380, k: 1.38}, {t: 7.067, cx: 960, k: 1.38}, {t: 7.967, cx: 984, k: 1.38}, {t: 9.067, cx: 1380, k: 1.38}, {t: 14.867, cx: 559, k: 1.38}, {t: 15.433, cx: 960, k: 1.38}, {t: 16.867, cx: 972, k: 1.38}, {t: 17.767, cx: 960, k: 1.38}, {t: 18.267, cx: 960, k: 1.38}, {t: 18.9, cx: 668, k: 1.38}, {t: 19.0, cx: 1043, k: 1.38}, {t: 19.133, cx: 565, k: 1.38}, {t: 20.633, cx: 1002, k: 1.38}, {t: 22.067, cx: 570, k: 1.38}, {t: 24.667, cx: 1124, k: 1.38}, {t: 25.4, cx: 997, k: 1.38}],
  tparts: [["The Dessert Was Hiding "], ["Vegan Mayo", "#e5161d"], [" Under The "], ["Mousse", "#12a83a"]], title: ["The Dessert Was Hiding ", "Vegan Mayo", " Under The Mousse"], emoji: '1f62d',
  acts: [{t: 3.4, text: "*VEGAN MAYO*", st: 'checking_orange', d: 1.2}, {t: 14.0, text: "*MICRO REACTION*", st: 'checking_orange', d: 1.4}, {t: 18.0, text: "*100% SURE*", st: 'checking_orange', d: 1.0}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 6.7, col: '#ff2a2a'}, {t: 22.4, col: '#ffffff'}, {t: 26.1, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 6.7, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 22.4, f: 'user-gunshot', v: 0.55, d: 3.71}, {t: 26.1, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_REVIEW = mk({src: 'bt/review.mp4', words: BTRV as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-26 Ep 3: one-star reviews 384.8-423 + 0.5x replay Millie laughing 416.4-418
  music: ['ts-pmo.mp3', 0.4, 0], swap: ['let-me-know-slowed.mp3', 0.35, 0, 13.55, 2.67],
  capKey: {}, segs: [[0, 21.33]],
  shots: [{t: 0.0, cx: 960, k: 1.38}, {t: 1.6, cx: 720, k: 1.38}, {t: 3.6, cx: 540, k: 1.38}, {t: 5.167, cx: 1142, k: 1.38}, {t: 7.033, cx: 960, k: 1.38}, {t: 8.067, cx: 540, k: 1.38}, {t: 9.067, cx: 960, k: 1.38}, {t: 9.167, cx: 960, k: 1.38}, {t: 10.3, cx: 999, k: 1.38}, {t: 11.367, cx: 556, k: 1.38}, {t: 12.467, cx: 960, k: 1.38}, {t: 17.0, cx: 550, k: 1.38}, {t: 19.233, cx: 540, k: 1.38}],
  tparts: [["They Had To Give "], ["One-Star Reviews", "#e5161d"], [" To A "], ["Delicious Dish", "#12a83a"]], title: ["They Had To Give ", "One-Star Reviews", " To A Delicious Dish"], emoji: '1f62d',
  acts: [{t: 1.0, text: "*ONE-STAR REVIEWS*", st: 'checking_orange', d: 1.4}, {t: 8.3, text: "*MUSHROOMS?*", st: 'checking_orange', d: 0.9}, {t: 19.3, text: "*SPIT IT OUT*", st: 'checking_orange', d: 1.2}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 6.92, col: '#ff2a2a'}, {t: 12.32, col: '#ff2a2a'}, {t: 20.65, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 6.92, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 12.32, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 20.65, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_SUB = mk({src: 'bt/sub.mp4', words: BTSB as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-26 Ep 3: kitchen sub rule 817.7-846.9 | only here for mezcal / Barry's hair 873.8-881.1
  music: ['ts-pmo.mp3', 0.4, 0],
  capKey: {}, segs: [[0, 21.17]],
  shots: [{t: 0.0, cx: 1167, k: 1.38}, {t: 2.833, cx: 543, k: 1.38}, {t: 4.067, cx: 627, k: 1.38}, {t: 5.733, cx: 1067, k: 1.38}, {t: 7.067, cx: 1380, k: 1.38}, {t: 9.867, cx: 883, k: 1.38}, {t: 11.9, cx: 1380, k: 1.38}, {t: 12.933, cx: 540, k: 1.38}, {t: 14.433, cx: 1380, k: 1.38}, {t: 17.367, cx: 1345, k: 1.38}, {t: 18.233, cx: 553, k: 1.38}, {t: 20.433, cx: 1355, k: 1.38}],
  tparts: [["They Could Send A "], ["Chef", "#e5161d"], [" To Eat It For Them\u2026 For A "], ["Mezcal", "#12a83a"]], title: ["They Could Send A ", "Chef", " To Eat It For Them\u2026 For A Mezcal"], emoji: '1f62d',
  acts: [{t: 4.0, text: "*SUB IN A CHEF*", st: 'checking_orange', d: 1.2}, {t: 12.2, text: "*NO POINTS*", st: 'checking_orange', d: 0.9}, {t: 16.5, text: "*MEZCAL PROMISE*", st: 'checking_orange', d: 1.3}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 7.0, col: '#ff2a2a'}, {t: 14.4, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 7.0, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 14.4, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 20.4, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_TAP = mk({src: 'bt/tap.mp4', words: BTTP as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-26 Ep 3: blindfold tap 902.2-914.6 | oh no / 6 chillies 927.6-948.4 | James so sorry / not spicy 952-962.2 + 0.5x replay 958-959.6 | oh no insane 981.8-988.1
  music: ['ts-pmo.mp3', 0.4, 0], swap: ['let-me-know-slowed.mp3', 0.35, 0, 20.25, 2.7],
  capKey: {}, segs: [[0, 29.37]],
  shots: [{t: 0.0, cx: 966, k: 1.38}, {t: 1.4, cx: 960, k: 1.38}, {t: 3.067, cx: 960, k: 1.38}, {t: 3.6, cx: 960, k: 1.38}, {t: 4.633, cx: 960, k: 1.38}, {t: 6.9, cx: 699, k: 1.38}, {t: 8.433, cx: 1380, k: 1.38}, {t: 8.867, cx: 960, k: 1.38}, {t: 13.033, cx: 960, k: 1.38}, {t: 14.2, cx: 958, k: 1.38}, {t: 18.1, cx: 592, k: 1.38}, {t: 20.267, cx: 902, k: 1.38}, {t: 20.3, cx: 967, k: 1.38}, {t: 23.433, cx: 1037, k: 1.38}, {t: 24.567, cx: 1003, k: 1.38}, {t: 25.967, cx: 1380, k: 1.38}],
  tparts: [["Only The One With The "], ["6 Chillies", "#e5161d"], [" Could "], ["See", "#12a83a"]], title: ["Only The One With The ", "6 Chillies", " Could See"], emoji: '1f62d',
  acts: [{t: 2.0, text: "*TAP = BAD TASTE*", st: 'checking_orange', d: 1.3}, {t: 11.4, text: "*6 CHILLIES*", st: 'checking_orange', d: 1.0}, {t: 18.5, text: "*NOT SPICY?*", st: 'checking_orange', d: 1.1}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 8.35, col: '#ff2a2a'}, {t: 14.3, col: '#ff2a2a'}, {t: 28.65, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 8.35, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 14.3, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 28.65, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_SAMOSA = mk({src: 'bt/samosa.mp4', words: BTSM as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-26 Ep 1 garlic-style: raw garlic samosa 402-408.4 | cardamom 414.3-418.2 | gasp in the kitchen 437.45-443.4 | reveal 601.1-609.3 + 0.5x replay 608.4-609.6 | huge clove 612.55-625.45
  music: ['ts-pmo.mp3', 0.4, 0], swap: ['let-me-know-slowed.mp3', 0.35, 0, 20.3, 2.1],
  capKey: {}, segs: [[0, 31.57]],
  shots: [{t: 0.0, cx: 960, k: 1.38}, {t: 1.633, cx: 1380, k: 1.38}, {t: 3.9, cx: 1059, k: 1.38}, {t: 5.167, cx: 960, k: 1.38}, {t: 5.2, cx: 960, k: 1.38}, {t: 5.333, cx: 960, k: 1.38}, {t: 6.6, cx: 540, k: 1.38}, {t: 8.033, cx: 886, k: 1.38}, {t: 8.567, cx: 1283, k: 1.38}, {t: 10.133, cx: 1380, k: 1.38}, {t: 11.833, cx: 868, k: 1.38}, {t: 19.967, cx: 1258, k: 1.38}, {t: 20.367, cx: 989, k: 1.38}, {t: 21.233, cx: 1300, k: 1.38}, {t: 22.767, cx: 960, k: 1.38}, {t: 24.733, cx: 1300, k: 1.38}, {t: 27.733, cx: 960, k: 1.38}, {t: 29.333, cx: 1380, k: 1.38}, {t: 29.9, cx: 1049, k: 1.38}],
  tparts: [["They Hid "], ["Raw Garlic", "#e5161d"], [" With The Skin On Inside A "], ["Samosa", "#12a83a"]], title: ["They Hid ", "Raw Garlic", " With The Skin On Inside A Samosa"], emoji: '1f62d',
  acts: [{t: 3.3, text: "*RAW GARLIC*", st: 'checking_orange', d: 1.1}, {t: 8.8, text: "*GASP IN THE KITCHEN*", st: 'checking_orange', d: 1.6}, {t: 28.3, text: "*HUGE CLOVE*", st: 'checking_orange', d: 1.1}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 5.15, col: '#ff2a2a'}, {t: 13.42, col: '#ff2a2a'}, {t: 19.7, col: '#ffffff'}, {t: 30.8, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 5.15, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 13.42, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 19.7, f: 'user-gunshot', v: 0.55, d: 3.71}, {t: 30.8, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_HOTSAUCE = mk({src: 'bt/hotsauce.mp4', words: BTHS as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-26 Ep 1 crystal death hot sauce 1011-1023.6 | hazmat/glass 1084.3-1089.6 | point 1331.3-1337.2 | tasting it 1375.6-1395.5
  music: ['ts-pmo.mp3', 0.4, 0],
  capKey: {}, segs: [[0, 27.65]],
  shots: [{t: 0.0, cx: 960, k: 1.38}, {t: 3.033, cx: 814, k: 1.38}, {t: 7.4, cx: 1260, k: 1.38}, {t: 7.633, cx: 1203, k: 1.38}, {t: 9.3, cx: 1380, k: 1.38}, {t: 9.833, cx: 1233, k: 1.38}, {t: 11.533, cx: 960, k: 1.38}, {t: 13.367, cx: 922, k: 1.38}, {t: 13.7, cx: 1015, k: 1.38}, {t: 15.433, cx: 760, k: 1.38}, {t: 17.533, cx: 1031, k: 1.38}, {t: 17.633, cx: 1347, k: 1.38}, {t: 18.933, cx: 960, k: 1.38}, {t: 20.9, cx: 1170, k: 1.38}, {t: 21.8, cx: 1011, k: 1.38}, {t: 25.7, cx: 900, k: 1.38}, {t: 26.4, cx: 1380, k: 1.38}],
  tparts: [["They Brushed It With "], ["2 Million Scoville", "#e5161d"], [" "], ["Hot Sauce", "#12a83a"]], title: ["They Brushed It With ", "2 Million Scoville", " Hot Sauce"], emoji: '1f62d',
  acts: [{t: 6.0, text: "*2 MILLION SCOVILLE*", st: 'checking_orange', d: 1.4}, {t: 10.0, text: "*HAZMAT GEAR*", st: 'checking_orange', d: 1.1}, {t: 20.1, text: "*BOWELS EVAPORATING*", st: 'checking_orange', d: 1.5}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 7.25, col: '#ff2a2a'}, {t: 13.65, col: '#ff2a2a'}, {t: 26.95, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 7.25, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 13.65, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 26.95, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_HORSE = mk({src: 'bt/horse.mp4', words: BTHR as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-26 Ep 2 torture pudding: horseradish + whiskey gravy 453.9-466.7 | show disgust rule 473.05-476.3 | horrible 506.3-510.1 | fake gag 583.9-589.2 | reveal 639.5-650.7
  music: ['ts-pmo.mp3', 0.4, 0],
  capKey: {}, segs: [[0, 29.44]],
  shots: [{t: 0.0, cx: 960, k: 1.38}, {t: 0.367, cx: 960, k: 1.38}, {t: 3.733, cx: 960, k: 1.38}, {t: 4.033, cx: 960, k: 1.38}, {t: 4.133, cx: 540, k: 1.38}, {t: 4.167, cx: 540, k: 1.38}, {t: 4.7, cx: 960, k: 1.38}, {t: 4.767, cx: 960, k: 1.38}, {t: 4.833, cx: 960, k: 1.38}, {t: 5.567, cx: 960, k: 1.38}, {t: 7.467, cx: 960, k: 1.38}, {t: 8.5, cx: 1380, k: 1.38}, {t: 9.467, cx: 1380, k: 1.38}, {t: 9.8, cx: 1014, k: 1.38}, {t: 10.8, cx: 673, k: 1.38}, {t: 12.5, cx: 960, k: 1.38}, {t: 15.7, cx: 1046, k: 1.38}, {t: 16.8, cx: 572, k: 1.38}, {t: 18.0, cx: 637, k: 1.38}, {t: 19.133, cx: 1216, k: 1.38}, {t: 20.1, cx: 960, k: 1.38}, {t: 20.5, cx: 960, k: 1.38}, {t: 25.4, cx: 540, k: 1.38}, {t: 26.267, cx: 1380, k: 1.38}, {t: 26.633, cx: 1358, k: 1.38}, {t: 27.633, cx: 1181, k: 1.38}, {t: 28.6, cx: 619, k: 1.38}],
  tparts: [["The Roast Was "], ["Pummeled", "#e5161d"], [" With "], ["Horseradish", "#12a83a"]], title: ["The Roast Was ", "Pummeled", " With Horseradish"], emoji: '1f62d',
  acts: [{t: 2.4, text: "*HORSERADISH*", st: 'checking_orange', d: 1.1}, {t: 7.4, text: "*14 PARTS WHISKEY*", st: 'checking_orange', d: 1.4}, {t: 18.2, text: "*FAKE GAG*", st: 'checking_orange', d: 1.0}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 3.75, col: '#ff2a2a'}, {t: 13.8, col: '#ff2a2a'}, {t: 25.0, col: '#ffffff'}, {t: 28.8, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 3.75, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 13.8, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 25.0, f: 'user-gunshot', v: 0.55, d: 3.71}, {t: 28.8, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_REAPER = mk({src: 'bt/reaper.mp4', words: BTRP as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-26 Ep 2 fondant: Carolina Reaper 1024.85-1035.45 | race/rehearsal/married 1038.2-1057.2 | point reveal 1343.8-1357.2 | took a while 1381.5-1385.3
  music: ['ts-pmo.mp3', 0.4, 0],
  capKey: {}, segs: [[0, 26.73]],
  shots: [{t: 0.0, cx: 1178, k: 1.38}, {t: 2.767, cx: 925, k: 1.38}, {t: 4.0, cx: 960, k: 1.38}, {t: 6.0, cx: 540, k: 1.38}, {t: 8.733, cx: 1380, k: 1.38}, {t: 8.8, cx: 608, k: 1.38}, {t: 8.867, cx: 540, k: 1.38}, {t: 10.067, cx: 590, k: 1.38}, {t: 12.933, cx: 960, k: 1.38}, {t: 15.533, cx: 1380, k: 1.38}, {t: 16.833, cx: 960, k: 1.38}, {t: 19.267, cx: 1380, k: 1.38}, {t: 19.733, cx: 596, k: 1.38}, {t: 20.267, cx: 854, k: 1.38}, {t: 21.1, cx: 1380, k: 1.38}, {t: 21.267, cx: 1055, k: 1.38}, {t: 23.767, cx: 891, k: 1.38}, {t: 24.667, cx: 603, k: 1.38}],
  tparts: [["Carolina Reaper In The Dessert\u2026 The Day Before His "], ["5K Race", "#e5161d"], [" And "], ["Rehearsal", "#12a83a"]], title: ["Carolina Reaper In The Dessert\u2026 The Day Before His ", "5K Race", " And Rehearsal"], emoji: '1f62d',
  acts: [{t: 4.0, text: "*600,000 SCOVILLE*", st: 'checking_orange', d: 1.4}, {t: 10.5, text: "*RACE TOMORROW*", st: 'checking_orange', d: 1.2}, {t: 13.4, text: "*ALL-DAY REHEARSAL*", st: 'checking_orange', d: 1.4}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 1.92, col: '#ff2a2a'}, {t: 16.68, col: '#ff2a2a'}, {t: 18.35, col: '#ffffff'}, {t: 25.95, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 1.92, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 16.68, f: 'g-fahhh-sfx', v: 0.45, d: 2.32}, {t: 18.35, f: 'user-gunshot', v: 0.55, d: 3.71}, {t: 25.95, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const BT_GARLIC = mk({src: 'bt/garlic_v1.mp4', words: BTG as Wd[], capWord: true, introZoom: true, whiteTop: 430, logoTop: true, noEnd: true, logo: 'img/bt_logo.png', noDrift: true, actTop: 1620,
  // 12-22 clone of ref5 "The dumpling was raw Garlic??" on the BT_WORMS v6 recipe: ep2 739.85–750 | reveal 926.3–929.35 | 932.72–934.7 | 959.88–964.8 @1.2× pitched,
  // demucs vocals, + 0.5× replay of William raising his glass (927.3–929, Let Me Know slowed)
  music: ['ts-pmo.mp3', 0.4, 0], swap: ['let-me-know-slowed.mp3', 0.35, 0, 16.78, 3.4],
  capKey: {},
  segs: [[0, 20.17]],
  shots: [{t: 0, cx: 960, k: 1.38}, {t: 0.225, cx: 725, k: 1.38}, {t: 1.69, cx: 1030, k: 1.38}, {t: 3.06, cx: 1396, k: 1.38}, {t: 4.63, cx: 1030, k: 1.38},
    {t: 7.06, cx: 600, k: 1.38}, {t: 8.517, cx: 1026, k: 1.38}, {t: 9.417, cx: 888, k: 1.38}, {t: 9.917, cx: 916, k: 1.38}, {t: 10.65, cx: 895, k: 1.38},
    {t: 11.009, cx: 960, k: 1.38}, {t: 12.04, cx: 1040, k: 1.38}, {t: 12.676, cx: 1150, k: 1.38}, {t: 14.91, cx: 975, k: 1.38}, {t: 16.11, cx: 640, k: 1.38},
    {t: 16.776, cx: 1026, k: 1.7}, {t: 17.056, cx: 888, k: 1.7}, {t: 18.256, cx: 905, k: 1.7}],
  tparts: [['This Dumpling Was '], ['RAW GARLIC', '#e5161d'], [' And He Had To '], ['Act Normal', '#12a83a']], title: ['This Dumpling Was ', 'RAW GARLIC', ' And He Had To Act Normal'], emoji: '1f62d',
  acts: [{t: 7.1, text: '*COVERS MOUTH*', st: 'checking_orange', d: 1.3}, {t: 9.45, text: '*SHOCKED*', st: 'checking_orange', d: 0.9},
    {t: 17.1, text: "*THIS AIN'T REAL*", st: 'checking_orange', d: 2.2}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 7.48, col: '#ff2a2a'}, {t: 8.52, col: '#ffffff'}, {t: 19.6, col: '#ff2a2a'}], black: [],
  punch: [],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.8, d: 1.49}, {t: 7.48, f: 'g-fahhh-sfx', v: 0.6, d: 2.32}, {t: 8.52, f: 'user-gunshot', v: 1.0, d: 3.71},
    {t: 15.2, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 19.1, f: 'user-tuco-get-out', v: 0.95, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const NANA_KEVIN = mk({src: 'nana/kevin_v2.mp4', words: NANAK as Wd[], capWord: true, introZoom: true, whiteTop: 430, noEnd: true, noDrift: true, actTop: 1620,
  // 12-22 Nana Hats Format A (LOL moment): Shark Tank 141.84–159.7 @1.2× pitched, demucs vocals, + founder grin; no slow-mo (user 12-22), no music (brief bans non-library music)
  music: ['Fluffing_a_Duck.mp3', 0.22, 0],
  capKey: {},
  segs: [[0, 15.700000]],
  shots: [{t: 0, cx: 965, k: 1.38}, {t: 0.41, cx: 836, k: 1.38}, {t: 2.63, cx: 960, k: 1.38}, {t: 4.74, cx: 877, k: 1.38}, {t: 5.66, cx: 907, k: 1.38},
    {t: 7.08, cx: 836, k: 1.38}, {t: 10.38, cx: 917, k: 1.38}, {t: 12.78, cx: 845, k: 1.38}, {t: 13.47, cx: 845, k: 1.38}, {t: 14.61, cx: 900, k: 1.38}, {t: 14.88, cx: 895, k: 1.38}],
  tparts: [['Kevin Wanted '], ['Nana Hats', '#e5161d'], [' Cheaper… Then Came '], ['The Comeback', '#12a83a']], title: ['Kevin Wanted ', 'Nana Hats', ' Cheaper… Then Came The Comeback'], emoji: '1f62d',
  acts: [{t: 2.7, text: '*KEVIN DOING MATH*', st: 'checking_orange', d: 1.5}, {t: 13.55, text: "*LORI IS GONE*", st: 'checking_orange', d: 1.3}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 13.07, col: '#ff2a2a'}, {t: 14.6, col: '#ff2a2a'}], black: [],
  punch: [13.07],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.6, d: 1.49}, {t: 13.07, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 14.6, f: 'user-tuco-get-out', v: 0.9, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const NANA_KEVIN_RAT = mk({src: 'nana/kevin_v2.mp4', words: NANAK as Wd[], capWord: true, introZoom: true, whiteTop: 430, noEnd: true, noDrift: true, actTop: 1620,
  // 12-22 Nana Hats Format A (LOL moment): Shark Tank 141.84–159.7 @1.2× pitched, demucs vocals, + founder grin; no slow-mo (user 12-22), no music (brief bans non-library music)
  music: ['rat-dance-full.mp3', 0.25, 41.3],
  capKey: {},
  segs: [[0, 15.700000]],
  shots: [{t: 0, cx: 965, k: 1.38}, {t: 0.41, cx: 836, k: 1.38}, {t: 2.63, cx: 960, k: 1.38}, {t: 4.74, cx: 877, k: 1.38}, {t: 5.66, cx: 907, k: 1.38},
    {t: 7.08, cx: 836, k: 1.38}, {t: 10.38, cx: 917, k: 1.38}, {t: 12.78, cx: 845, k: 1.38}, {t: 13.47, cx: 845, k: 1.38}, {t: 14.61, cx: 900, k: 1.38}, {t: 14.88, cx: 895, k: 1.38}],
  tparts: [['Kevin Wanted '], ['Nana Hats', '#e5161d'], [' Cheaper… Then Came '], ['The Comeback', '#12a83a']], title: ['Kevin Wanted ', 'Nana Hats', ' Cheaper… Then Came The Comeback'], emoji: '1f62d',
  acts: [{t: 2.7, text: '*KEVIN DOING MATH*', st: 'checking_orange', d: 1.5}, {t: 13.55, text: "*LORI IS GONE*", st: 'checking_orange', d: 1.3}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 13.07, col: '#ff2a2a'}, {t: 14.6, col: '#ff2a2a'}], black: [],
  punch: [13.07],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.6, d: 1.49}, {t: 13.07, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 14.6, f: 'user-tuco-get-out', v: 0.9, d: 1.04}],
  end: '', endEmoji: '1f62d'});

const NANA_SOCIETY = mk({src: 'nana/society.mp4', words: NANAS as Wd[], capWord: true, introZoom: true, whiteTop: 430, noEnd: true, noDrift: true, actTop: 1620, music: ['ts-pmo.mp3', 0.3, 0], capKey: {}, black: [], end: '', endEmoji: '1f62d',
  // 12-23 Format A: patent → "a lot of banana preservation devices" → "is there a banana preservation society?" → Sharks laugh → Daymond out (310.62–331.95 @1.2×, 1.1 s hold)
  segs: [[0, 18.88]],
  shots: [{t: 0, cx: 887, k: 1.38}, {t: 1.467, cx: 960, k: 1.38}, {t: 3.933, cx: 719, k: 1.38}, {t: 5.267, cx: 960, k: 1.38}, {t: 6.267, cx: 912, k: 1.38}, {t: 7.0, cx: 893, k: 1.38},
    {t: 8.167, cx: 914, k: 1.38}, {t: 8.967, cx: 826, k: 1.38}, {t: 10.3, cx: 878, k: 1.38}, {t: 11.033, cx: 960, k: 1.38}, {t: 13.5, cx: 817, k: 1.38}, {t: 14.767, cx: 899, k: 1.38}, {t: 16.267, cx: 1031, k: 1.38}],
  tparts: [['Shark Asked If There\'s A '], ['Banana Preservation Society', '#e5161d'], [' For '], ['Nana Hats', '#12a83a']], title: ['Shark Asked If There\'s A ', 'Banana Preservation Society', ' For Nana Hats'], emoji: '1f62d',
  acts: [{t: 10.4, text: '*SHARKS LOSE IT*', st: 'checking_orange', d: 1.6}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 10.07, col: '#ff2a2a'}, {t: 17.2, col: '#ff2a2a'}], punch: [10.07],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.6, d: 1.49}, {t: 10.07, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 17.2, f: 'user-tuco-get-out', v: 0.9, d: 1.04}]});

const NANA_PEEL = mk({src: 'nana/peel.mp4', words: NANAP as Wd[], capWord: true, introZoom: true, whiteTop: 430, noEnd: true, noDrift: true, actTop: 1620, music: ['Sneaky_Snitch.mp3', 0.22, 0], capKey: {}, black: [], end: '', endEmoji: '1f62d',
  // 12-23 Format A: Mark "throw Lori under the bus" → Lori "she slipped on a banana peel" → Queen / British Empire banter → "you guys have a deal" (457.0–485.2 + 509.4–512.4 @1.2×; deal is shown)
  segs: [[0, 26.01]],
  shots: [{t: 0, cx: 934, k: 1.38}, {t: 1.233, cx: 926, k: 1.38}, {t: 3.133, cx: 916, k: 1.38}, {t: 4.967, cx: 960, k: 1.38}, {t: 6.933, cx: 846, k: 1.38}, {t: 8.1, cx: 977, k: 1.38},
    {t: 9.833, cx: 894, k: 1.38}, {t: 11.0, cx: 960, k: 1.38}, {t: 13.667, cx: 960, k: 1.38}, {t: 15.233, cx: 866, k: 1.38}, {t: 15.933, cx: 931, k: 1.38}, {t: 17.167, cx: 853, k: 1.38},
    {t: 18.2, cx: 960, k: 1.38}, {t: 20.933, cx: 1050, k: 1.38}, {t: 22.8, cx: 1014, k: 1.38}, {t: 23.5, cx: 961, k: 1.38}, {t: 24.667, cx: 828, k: 1.38}, {t: 25.167, cx: 1035, k: 1.38}],
  tparts: [['They Tried To Throw '], ['Lori Under The Bus', '#e5161d'], [' Over '], ['Nana Hats', '#12a83a']], title: ['They Tried To Throw ', 'Lori Under The Bus', ' Over Nana Hats'], emoji: '1f62d',
  acts: [{t: 6.6, text: '*LORI CLAPS BACK*', st: 'checking_orange', d: 1.4}, {t: 23.7, text: '*DEAL*', st: 'money_lime', d: 1.2}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 4.3, col: '#ff2a2a'}, {t: 24.96, col: '#ff2a2a'}], punch: [4.3],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.6, d: 1.49}, {t: 4.3, f: 'user-vine-boom', v: 0.8, d: 1.31}, {t: 24.96, f: 'user-tuco-get-out', v: 0.9, d: 1.04}]});

const NANA_MARK = mk({src: 'nana/mark.mp4', words: NANAM as Wd[], capWord: true, introZoom: true, whiteTop: 430, noEnd: true, noDrift: true, actTop: 1620, music: ['Monkeys_Spinning_Monkeys.mp3', 0.22, 0], capKey: {}, black: [], end: '', endEmoji: '1f62d',
  // 12-23 Format A (wholesome): Mark Cuban "every single person who watched this show…" → $600k sold → "putting hats on bananas, congratulations" (266.2–299.2 @1.2×, 1.1 s hold)
  segs: [[0, 28.61]],
  shots: [{t: 0, cx: 724, k: 1.38}, {t: 1.267, cx: 900, k: 1.38}, {t: 6.233, cx: 839, k: 1.38}, {t: 11.267, cx: 1011, k: 1.38}, {t: 15.267, cx: 1094, k: 1.38}, {t: 17.767, cx: 1130, k: 1.38},
    {t: 19.767, cx: 726, k: 1.38}, {t: 23.6, cx: 980, k: 1.38}],
  tparts: [['Mark Cuban Told The '], ['Nana Hats', '#e5161d'], [' Founder '], ['This', '#12a83a']], title: ['Mark Cuban Told The ', 'Nana Hats', ' Founder This'], emoji: '1f633',
  acts: [{t: 5.3, text: '*CRAZY IDEA*', st: 'checking_orange', d: 1.2}, {t: 13.45, text: '*$600K SOLD*', st: 'money_lime', d: 1.6}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 13.45, col: '#3dff5a'}, {t: 26.0, col: '#ff2a2a'}, {t: 27.5, col: '#ff2a2a'}], punch: [13.45, 26.0],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.6, d: 1.49}, {t: 13.45, f: 'g-money-sfx', v: 0.3, d: 3.08}, {t: 26.0, f: 'user-vine-boom', v: 0.7, d: 1.31}, {t: 27.5, f: 'user-tuco-get-out', v: 0.9, d: 1.04}]});

const NANA_KING = mk({src: 'nana/king.mp4', words: NANAK2 as Wd[], capWord: true, introZoom: true, whiteTop: 430, noEnd: true, noDrift: true, actTop: 1620, music: ['Fluffing_a_Duck.mp3', 0.22, 0], capKey: {}, black: [], end: '', endEmoji: '1f62d',
  // 12-24 pitch: "that's where Nana Hats comes in… which one of you sharks wants to join me, the Nana King" (59.3–87.35 @1.2×, 1 s hold)
  segs: [[0, 24.4]],
  shots: [{t: 0.0, cx: 994, k: 1.38}, {t: 0.8, cx: 1117, k: 1.38}, {t: 2.033, cx: 960, k: 1.38}, {t: 3.933, cx: 827, k: 1.38}, {t: 5.333, cx: 960, k: 1.38}, {t: 6.767, cx: 950, k: 1.38}, {t: 7.967, cx: 960, k: 1.38}, {t: 9.0, cx: 980, k: 1.38}, {t: 10.033, cx: 960, k: 1.38}, {t: 11.4, cx: 1204, k: 1.38}, {t: 12.367, cx: 924, k: 1.38}, {t: 15.0, cx: 960, k: 1.38}, {t: 16.2, cx: 960, k: 1.38}, {t: 18.633, cx: 729, k: 1.38}],
  tparts: [['He Called Himself The '], ['Nana King', '#e5161d'], [' On '], ['Shark Tank', '#12a83a']], title: ['He Called Himself The ', 'Nana King', ' On Shark Tank'], emoji: '1f451',
  acts: [{t: 12.2, text: '*12 HATS*', st: 'money_lime', d: 1.4}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 20.45, col: '#ff2a2a'}, {t: 23.4, col: '#ff2a2a'}], punch: [20.45],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.6, d: 1.49}, {t: 20.45, f: 'user-vine-boom', v: 0.7, d: 1.31}, {t: 23.4, f: 'user-tuco-get-out', v: 0.9, d: 1.04}]});

const NANA_COUCH = mk({src: 'nana/couch.mp4', words: NANAC as Wd[], capWord: true, introZoom: true, whiteTop: 430, noEnd: true, noDrift: true, actTop: 1620, music: ['Monkeys_Spinning_Monkeys.mp3', 0.22, 0], capKey: {}, black: [], end: '', endEmoji: '1f633',
  // 12-24 founder story: idea in 2016 → 2020 → first 15,000 units from his living room couch → $483K → projecting $600K, making $240K → "Wow"
  segs: [[0, 26.43]],
  shots: [{t: 0.0, cx: 844, k: 1.38}, {t: 0.5, cx: 960, k: 1.38}, {t: 1.633, cx: 960, k: 1.38}, {t: 2.433, cx: 887, k: 1.38}, {t: 3.2, cx: 960, k: 1.38}, {t: 4.2, cx: 978, k: 1.38}, {t: 5.667, cx: 1081, k: 1.38}, {t: 10.067, cx: 960, k: 1.38}, {t: 14.4, cx: 1027, k: 1.38}, {t: 18.833, cx: 839, k: 1.38}, {t: 19.2, cx: 1200, k: 1.38}, {t: 21.1, cx: 842, k: 1.38}, {t: 21.8, cx: 1019, k: 1.38}, {t: 25.233, cx: 866, k: 1.38}],
  tparts: [['He Launched '], ['Nana Hats', '#e5161d'], [' From His '], ['Living Room Couch', '#12a83a']], title: ['He Launched ', 'Nana Hats', ' From His Living Room Couch'], emoji: '1f633',
  acts: [{t: 18.7, text: '*15,000 UNITS*', st: 'checking_orange', d: 1.3}, {t: 20.95, text: '*$483K*', st: 'money_lime', d: 1.5}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 20.95, col: '#3dff5a'}, {t: 25.15, col: '#ff2a2a'}], punch: [20.95, 25.15],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.6, d: 1.49}, {t: 20.95, f: 'g-money-sfx', v: 0.3, d: 3.08}, {t: 25.15, f: 'user-vine-boom', v: 0.7, d: 1.31}]});

const NANA_FLY = mk({src: 'nana/fly.mp4', words: NANAF as Wd[], capWord: true, introZoom: true, whiteTop: 430, noEnd: true, noDrift: true, actTop: 1620, music: ['Sneaky_Snitch.mp3', 0.22, 0], capKey: {}, black: [], end: '', endEmoji: '1f62d',
  // 12-24 Peter offers half → Mark "I do the other half… two continents" → 15% + 15% → Lori "very very very aggressive, you haven't heard from the fruit fly"
  segs: [[0, 30.0]],
  shots: [{t: 0.0, cx: 1008, k: 1.38}, {t: 0.767, cx: 835, k: 1.38}, {t: 2.0, cx: 904, k: 1.38}, {t: 3.167, cx: 877, k: 1.38}, {t: 4.333, cx: 936, k: 1.38}, {t: 5.433, cx: 960, k: 1.38}, {t: 6.633, cx: 999, k: 1.38}, {t: 7.933, cx: 540, k: 1.38}, {t: 10.767, cx: 960, k: 1.38}, {t: 13.467, cx: 1010, k: 1.38}, {t: 15.2, cx: 1026, k: 1.38}, {t: 15.967, cx: 940, k: 1.38}, {t: 16.933, cx: 1380, k: 1.38}, {t: 19.1, cx: 960, k: 1.38}, {t: 20.367, cx: 1040, k: 1.38}, {t: 21.267, cx: 1016, k: 1.38}, {t: 22.133, cx: 796, k: 1.38}, {t: 24.567, cx: 876, k: 1.38}, {t: 26.067, cx: 909, k: 1.38}, {t: 27.667, cx: 912, k: 1.38}],
  tparts: [['Lori Called Herself The '], ['Fruit Fly', '#e5161d'], [' For '], ['Nana Hats', '#12a83a']], title: ['Lori Called Herself The ', 'Fruit Fly', ' For Nana Hats'], emoji: '1f62d',
  acts: [{t: 5.0, text: '*MARK JUMPS IN*', st: 'checking_orange', d: 1.3}],
  flashes: [{t: 0.02, col: '#3dff5a'}, {t: 28.5, col: '#ff2a2a'}, {t: 29.0, col: '#ff2a2a'}], punch: [28.5],
  sfx: [{t: 0, f: 'g-akward-sfx', v: 0.6, d: 1.49}, {t: 28.5, f: 'user-vine-boom', v: 0.7, d: 1.31}, {t: 29.0, f: 'user-tuco-get-out', v: 0.9, d: 1.04}]});


// 12-31 Beast Games S3 CANADA (The Clip Ship): no added music (brief), subtitled campaign files, MrBeast first. Ep2 $500K bribe button.
const BG_BUTTON = mk({...BW3, src: 'beast/bg_button2.mp4', words: BGBTN as Wd[], music: ['rat-dance-full.mp3', 0, 0],
  // 12-31 v4 (user): open on 'their teams must be shaking' -> press -> replay check -> 'he didn't mean it' -> crying -> verdict relief (didn't hit it). 40-50 s ok.
  segs: [[0.5, 18.3], [18.6, 22.9], [27.0, 29.5], [50.5, 61.6], [68.6, 73.0], [79.5, 87.6]],
  shots: [FF(0.5, 1000), FF(1.0, 960), FF(2.0, 1214), FF(3.0, 1300), FF(4.0, 960), FF(6.0, 1180), FF(7.0, 1300), FF(9.0, 1000), FF(11.0, 700), FF(16.0, 960), FF(18.6, 960),
    FF(27.0, 960), FF(50.5, 700), FF(51.0, 960), FF(53.0, 683), FF(55.0, 900), FF(57.0, 450), FF(68.6, 450), FF(71.0, 1000), FF(79.5, 960), FF(81.0, 1300), FF(86.0, 960)],
  tparts: [['$500,000 is '], ['one button', '#e5161d'], [' away…'], [' did he just press it?', '#1e6bff']], title: ['$500,000 is ', 'one button', ' away'], emoji: '1f4b0',
  acts: [{t: 3.0, text: '*NOBODY PRESSES IT…*', st: 'checking_orange', d: 1.4}, {t: 27.0, text: '*CHECKING THE REPLAY*', st: 'checking_orange', d: 1.4}, {t: 79.5, text: '*THE VERDICT*', st: 'checking_orange', d: 1.4}],
  flashes: [{t: 0.52, col: '#ffffff'}, {t: 9.25, col: '#ff2a2a'}, {t: 85.75, col: '#3dff5a'}], black: [9.25],
  punch: [],
  sfx: [{t: 0.5, f: 'g-ding-sfx', v: 0.1, d: 2.98}, {t: 1.3, f: 'g-riser-loud', v: 0.3, d: 5.33}, {t: 9.25, f: 'user-vine-boom', v: 0.5, d: 1.31}, {t: 72.85, f: 'g-riser-loud', v: 0.22, d: 5.33}, {t: 85.75, f: 'g-ding-sfx', v: 0.12, d: 1.8}],
  end: '*WATCH ON PRIME VIDEO*', endEmoji: '1f440'});

// 12-31 Ep3 operation game: Wali (purple) hypes his best friend (Venezuela, yellow) while the timer runs out -> "that was my strategy"
const BG_DISTRACT = mk({...BW3, src: 'beast/bg_distract.mp4', words: BGDIS as Wd[], music: ['rat-dance-full.mp3', 0, 0],
  segs: [[4.6, 12.3], [22.3, 30.5], [34.5, 45.0], [45.5, 65.4], [73.5, 77.6]],
  shots: [FF(4.6, 700), FF(5.0, 400), FF(7.0, 1000), FF(11.0, 1050), FF(22.3, 1216), FF(23.0, 700), FF(24.0, 960), FF(26.0, 1100), FF(29.0, 1000), FF(30.0, 843),
    FF(34.5, 1181), FF(36.0, 1300), FF(38.0, 1000), FF(41.0, 400), FF(42.0, 960), FF(45.5, 1000), FF(46.0, 350), FF(49.0, 1150), FF(52.0, 500), FF(53.0, 1100), FF(57.0, 520), FF(62.0, 1099), FF(73.5, 492)],
  tparts: [['His '], ['best friend', '#1e6bff'], [' hyped him up… '], ['then the timer', '#e5161d'], [' hit zero']], title: ['His best friend hyped him up… ', 'then the timer', ' hit zero'], emoji: '1f480',
  acts: [{t: 26.1, text: '*THE TIMER IS RUNNING*', st: 'checking_orange', d: 1.6}, {t: 54.8, text: '*IT WAS A PLAN*', st: 'checking_orange', d: 1.6}],
  flashes: [{t: 4.62, col: '#ffffff'}, {t: 45.55, col: '#ff2a2a'}, {t: 54.75, col: '#ff2a2a'}], black: [45.55],
  punch: [],
  sfx: [{t: 4.6, f: 'g-akward-sfx', v: 0.18, d: 1.49}, {t: 39.6, f: 'g-riser-loud', v: 0.3, d: 5.33}, {t: 45.55, f: 'user-vine-boom', v: 0.5, d: 1.31}, {t: 56.75, f: 'g-fahhh-sfx', v: 0.3, d: 2.32}, {t: 75.9, f: 'g-akward-sfx', v: 0.2, d: 1.49}],
  end: '*TRUST NO ONE*', endEmoji: '1f480'});




// 12-31 Ep3 twist: MrBeast brings out hissing cockroaches + snakes ($5M on the line)
const BG_ROACH = mk({...BW3, src: 'beast/bg_roach.mp4', words: BGROA as Wd[], music: ['rat-dance-full.mp3', 0, 0],
  segs: [[6.9, 18.8], [21.8, 37.8], [38.8, 42.5], [63.9, 71.8], [80.9, 86.6]],
  shots: [FF(6.9, 960), FF(8.0, 400), FF(11.0, 900), FF(13.0, 1100), FF(14.0, 800), FF(16.0, 1100), FF(17.0, 960), FF(18.0, 900), FF(21.8, 1100), FF(23.0, 960), FF(26.0, 818), FF(27.0, 960), FF(29.0, 1136),
    FF(30.0, 600), FF(31.0, 920), FF(32.0, 414), FF(33.0, 921), FF(34.0, 1000), FF(37.0, 1000), FF(38.0, 1061), FF(39.0, 722), FF(40.0, 850), FF(63.9, 743), FF(65.0, 960), FF(71.0, 500), FF(80.9, 960), FF(82.0, 982), FF(83.0, 960)],
  tparts: [['MrBeast\'s '], ['next twist', '#e5161d'], [' is '], ['alive', '#12a83a'], ['…']], title: ['MrBeast\'s ', 'next twist', ' is alive'], emoji: '1f631',
  acts: [{t: 21.9, text: '*WHAT IS IN THERE?*', st: 'checking_orange', d: 1.4}, {t: 64.0, text: '*$5,000,000 ON THE LINE*', st: 'checking_orange', d: 1.6}],
  flashes: [{t: 6.92, col: '#ffffff'}, {t: 30.7, col: '#ff2a2a'}, {t: 71.6, col: '#ffffff'}, {t: 84.25, col: '#ff2a2a'}], black: [30.7],
  punch: [],
  sfx: [{t: 6.9, f: 'g-akward-sfx', v: 0.16, d: 1.49}, {t: 18.7, f: 'g-riser-loud', v: 0.25, d: 5.33}, {t: 30.7, f: 'user-vine-boom', v: 0.45, d: 1.31}, {t: 71.6, f: 'g-ding-sfx', v: 0.12, d: 2.98}, {t: 84.25, f: 'g-fahhh-sfx', v: 0.3, d: 2.32}],
  end: '*WATCH ON PRIME VIDEO*', endEmoji: '1f922'});

// 12-31 Ep1 flags: partners picked blind -> green = team, red = duel -> reveal
const BG_FLAGS = mk({...BW3, src: 'beast/bg_flags.mp4', words: BGFLG as Wd[], music: ['rat-dance-full.mp3', 0, 0],
  segs: [[6.4, 15.8], [19.3, 31.4], [42.5, 47.2], [47.5, 51.2], [57.0, 61.5], [64.8, 73.0], [86.6, 93.9]],
  shots: [FF(6.4, 960), FF(9.0, 548), FF(19.3, 628), FF(21.0, 550), FF(22.0, 600), FF(23.0, 960), FF(24.0, 1000), FF(27.0, 450), FF(29.0, 1562), FF(30.0, 960),
    FF(42.5, 700), FF(43.0, 597), FF(45.0, 521), FF(46.0, 960), FF(57.0, 538), FF(58.0, 960), FF(64.8, 960), FF(69.0, 1841), FF(71.0, 1592), FF(86.6, 281), FF(87.0, 1404), FF(89.0, 960), FF(90.0, 1060)],
  tparts: [['Team up or '], ['duel', '#e5161d'], ['… and they '], ['picked blind', '#1e6bff']], title: ['Team up or ', 'duel', '… they picked blind'], emoji: '1f633',
  acts: [{t: 19.4, text: '*GREEN = TEAM*', st: 'checking_orange', d: 1.4}, {t: 27.0, text: '*RED = DUEL*', st: 'checking_orange', d: 1.4}],
  flashes: [{t: 6.42, col: '#ffffff'}, {t: 61.4, col: '#ff2a2a'}, {t: 93.7, col: '#ffffff'}], black: [61.4],
  punch: [],
  sfx: [{t: 6.4, f: 'g-ding-sfx', v: 0.1, d: 2.98}, {t: 49.0, f: 'g-riser-loud', v: 0.25, d: 5.33}, {t: 61.4, f: 'user-vine-boom', v: 0.45, d: 1.31}, {t: 92.3, f: 'g-akward-sfx', v: 0.18, d: 1.49}],
  end: '*WATCH ON PRIME VIDEO*', endEmoji: '1f440'});

export const Modo = {B3Magnus: B3_MAGNUS.Comp, B3Bunker: B3_BUNKER.Comp, B3Cult: B3_CULT.Comp, B2Magnus: B2_MAGNUS.Comp, B2Bite: B2_BITE.Comp, B2Bunker: B2_BUNKER.Comp, B2Arrow: B2_ARROW.Comp, B2Cult: B2_CULT.Comp, BeastBunker: BEAST_BUNKER.Comp, BeastCult: BEAST_CULT.Comp, BeastDirty: BEAST_DIRTY.Comp, BeastMagnus: BEAST_MAGNUS.Comp, BeastChess: BEAST_CHESS.Comp, BeastQuit: BEAST_QUIT.Comp, BeastTrick: BEAST_TRICK.Comp, BeastBite: BEAST_BITE.Comp, BeastArrow: BEAST_ARROW.Comp, BgButton: BG_BUTTON.Comp, BgRoach: BG_ROACH.Comp, BgFlags: BG_FLAGS.Comp, BgDistract: BG_DISTRACT.Comp, ClashMiss: CLASH_MISS.Comp, Clash2016: CLASH_2016.Comp, ClashPres: CLASH_PRES.Comp, Clash61: CLASH_61.Comp, ClashKorver: CLASH_KORVER.Comp, ClashReveal: CLASH_REVEAL.Comp, ClashSamsung: CLASH_SAMSUNG.Comp, ClashSamsungQ: CLASH_SAMSUNGQ.Comp, BtSamosa: BT_SAMOSA.Comp, BtHotsauce: BT_HOTSAUCE.Comp, BtHorse: BT_HORSE.Comp, BtReaper: BT_REAPER.Comp, BtMayo: BT_MAYO.Comp, BtReview: BT_REVIEW.Comp, BtSub: BT_SUB.Comp, BtTap: BT_TAP.Comp, BtHoff: BT_HOFF.Comp, BtStatic: BT_STATIC.Comp, BtEars: BT_EARS.Comp, BtLoser: BT_LOSER.Comp, BtPlate: BT_PLATE.Comp, BtMezcal: BT_MEZCAL.Comp, BtBeer: BT_BEER.Comp, BtNatto: BT_NATTO.Comp, BtNobody: BT_NOBODY.Comp, BtChilli: BT_CHILLI.Comp, NanaKing: NANA_KING.Comp, NanaCouch: NANA_COUCH.Comp, NanaFly: NANA_FLY.Comp, NanaKevinRat: NANA_KEVIN_RAT.Comp, NanaSociety: NANA_SOCIETY.Comp, NanaPeel: NANA_PEEL.Comp, NanaMark: NANA_MARK.Comp, NanaKevin: NANA_KEVIN.Comp, BtGarlic: BT_GARLIC.Comp, BtWorms: BT_WORMS.Comp, BtSpat: BT_SPAT.Comp, BeastFriend: BEAST_FRIEND.Comp, BeastTarget: BEAST_TARGET.Comp, BeastJoust: BEAST_JOUST.Comp, BeastRock: BEAST_ROCK.Comp, BeastHeart: BEAST_HEART.Comp, BeastGlad: BEAST_GLAD.Comp, BeastQueen: BEAST_QUEEN.Comp, BeastTrap: BEAST_TRAP.Comp, BeastOp: BEAST_OP.Comp, BeastLambo: BEAST_LAMBO.Comp, BeastHalf: BEAST_HALF.Comp, BeastSnakes: BEAST_SNAKES.Comp, BeastButton: BEAST_BUTTON.Comp, Demo: DEMO.Comp};
export const MODO_MS = {B3Magnus: Math.round(B3_MAGNUS.total * 1000), B3Bunker: Math.round(B3_BUNKER.total * 1000), B3Cult: Math.round(B3_CULT.total * 1000), B2Magnus: Math.round(B2_MAGNUS.total * 1000), B2Bite: Math.round(B2_BITE.total * 1000), B2Bunker: Math.round(B2_BUNKER.total * 1000), B2Arrow: Math.round(B2_ARROW.total * 1000), B2Cult: Math.round(B2_CULT.total * 1000), BeastBunker: Math.round(BEAST_BUNKER.total * 1000), BeastCult: Math.round(BEAST_CULT.total * 1000), BeastDirty: Math.round(BEAST_DIRTY.total * 1000), BeastMagnus: Math.round(BEAST_MAGNUS.total * 1000), BeastChess: Math.round(BEAST_CHESS.total * 1000), BeastQuit: Math.round(BEAST_QUIT.total * 1000), BeastTrick: Math.round(BEAST_TRICK.total * 1000), BeastBite: Math.round(BEAST_BITE.total * 1000), BeastArrow: Math.round(BEAST_ARROW.total * 1000), BgButton: Math.round(BG_BUTTON.total * 1000), BgRoach: Math.round(BG_ROACH.total * 1000), BgFlags: Math.round(BG_FLAGS.total * 1000), BgDistract: Math.round(BG_DISTRACT.total * 1000), ClashMiss: Math.round(CLASH_MISS.total * 1000), Clash2016: Math.round(CLASH_2016.total * 1000), ClashPres: Math.round(CLASH_PRES.total * 1000), Clash61: Math.round(CLASH_61.total * 1000), ClashKorver: Math.round(CLASH_KORVER.total * 1000), ClashReveal: Math.round(CLASH_REVEAL.total * 1000), ClashSamsung: Math.round(CLASH_SAMSUNG.total * 1000), ClashSamsungQ: Math.round(CLASH_SAMSUNGQ.total * 1000), BtSamosa: Math.round(BT_SAMOSA.total * 1000), BtHotsauce: Math.round(BT_HOTSAUCE.total * 1000), BtHorse: Math.round(BT_HORSE.total * 1000), BtReaper: Math.round(BT_REAPER.total * 1000), BtMayo: Math.round(BT_MAYO.total * 1000), BtReview: Math.round(BT_REVIEW.total * 1000), BtSub: Math.round(BT_SUB.total * 1000), BtTap: Math.round(BT_TAP.total * 1000), BtHoff: Math.round(BT_HOFF.total * 1000), BtStatic: Math.round(BT_STATIC.total * 1000), BtEars: Math.round(BT_EARS.total * 1000), BtLoser: Math.round(BT_LOSER.total * 1000), BtPlate: Math.round(BT_PLATE.total * 1000), BtMezcal: Math.round(BT_MEZCAL.total * 1000), BtBeer: Math.round(BT_BEER.total * 1000), BtNatto: Math.round(BT_NATTO.total * 1000), BtNobody: Math.round(BT_NOBODY.total * 1000), BtChilli: Math.round(BT_CHILLI.total * 1000), NanaKing: Math.round(NANA_KING.total * 1000), NanaCouch: Math.round(NANA_COUCH.total * 1000), NanaFly: Math.round(NANA_FLY.total * 1000), NanaKevinRat: Math.round(NANA_KEVIN_RAT.total * 1000), NanaSociety: Math.round(NANA_SOCIETY.total * 1000), NanaPeel: Math.round(NANA_PEEL.total * 1000), NanaMark: Math.round(NANA_MARK.total * 1000), NanaKevin: Math.round(NANA_KEVIN.total * 1000), BtGarlic: Math.round(BT_GARLIC.total * 1000), BtWorms: Math.round(BT_WORMS.total * 1000), BtSpat: Math.round(BT_SPAT.total * 1000), BeastFriend: Math.round(BEAST_FRIEND.total * 1000), BeastTarget: Math.round(BEAST_TARGET.total * 1000), BeastJoust: Math.round(BEAST_JOUST.total * 1000), BeastRock: Math.round(BEAST_ROCK.total * 1000), BeastHeart: Math.round(BEAST_HEART.total * 1000), BeastGlad: Math.round(BEAST_GLAD.total * 1000), BeastQueen: Math.round(BEAST_QUEEN.total * 1000), BeastTrap: Math.round(BEAST_TRAP.total * 1000), BeastOp: Math.round(BEAST_OP.total * 1000), BeastLambo: Math.round(BEAST_LAMBO.total * 1000), BeastHalf: Math.round(BEAST_HALF.total * 1000), BeastSnakes: Math.round(BEAST_SNAKES.total * 1000), BeastButton: Math.round(BEAST_BUTTON.total * 1000), Demo: Math.round(DEMO.total * 1000)};
