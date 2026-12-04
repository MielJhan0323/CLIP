// KIT = Kitsch x Nic Vans "Saint Nic" campaign (2026-11-20, vault/05 Campaigns/Kit/Brief.md).
// Brief: ONLY the provided footage, must be cut into a story (no raw reposts), a Kitsch product on screen in every clip,
// Nic always shown sweet / fun / kind, never name or guess the "special someone".
// The source ad already has burned-in subtitles, so no extra word captions: typed hook on top, cuts, punch-ins, flashes,
// SFX, and a product call-out pill when a Kitsch product is on screen.
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, Img} from 'remotion';
import {FPS, SfxTrack, sfx, pop} from '../../e3/kit';
import {MONT} from '../../e3/bars';
import {OneWord, type Word} from '../../jorho/kit';

type Seg = [file: string, from: number, to: number]; // seconds in the source file
type Hit = [file: string, srcSec: number, sound: string, color?: 'green' | 'red' | 'yellow']; // placed where that source moment lands
type Pill = [file: string, srcSec: number, durMs: number, text: string];
// optional word captions (2026-11-20, Wa-Chaa): words per source file, a spelling fix map, caption y; hook highlight colour
type Raw = {text: string; startMs: number; endMs: number}[];
export type KitCfg = {segs: Seg[]; hook: string; emoji?: string; hits?: Hit[]; pills?: Pill[]; words?: Record<string, Raw>; fix?: Record<string, string>; capY?: number; hl?: string;
  typeMs?: number; typeLead?: number; noSfx?: boolean;
  // wide: 16:9 source shown full-width (x this zoom) in the middle over a blurred fill (YoungLA interviews 2026-11-20); hookTop: hook y
  wide?: number; hookTop?: number;
  // comedy-clip look (Jo Koy 2026-11-22, ref Comedy AEPP short): tight crop zoom, moody grade + vignette, no on-screen hook, plain captions
  zoom?: number; zoomY?: number; grade?: string; vignette?: boolean; capSize?: number;
  faceX?: Record<string, [number, number][]>;
  // 2026-11-29 standing rule HOOK → STAY → ENGAGE (typed, no pop-ups): open-loop line after the first piece, tension build before the reveal
  // (push-in, dark vignette, WAIT FOR IT, heartbeat), end prompt typed + LIKE + FOLLOW; all typed in the lower area, below the ad's own subtitles
  openLoop?: string; tension?: [file: string, srcSec: number]; cta?: string;
  // 2026-12-04 user ref ("titles that look like this"): timed slam-in title cards in 3 looks — 'green' (white Anton + neon-green word),
  // 'red' (glowing red on a dark-red band), 'yellow' (slanted yellow in *asterisks*). [file, srcSec, durMs, text with [hl], look]
  titles?: [file: string, srcSec: number, durMs: number, text: string, look: 'green' | 'red' | 'yellow'][]}; // per-file face x-track (0..1 over source sec): the 9:16 crop pans to keep the speaker centred // noSfx: original audio only (Wa-Chaa 2026-11-20 "can you not add sfx") // hook typing speed (ms per letter) and head start; Wa-Chaa 2026-11-20 "the top text should type out"

const f = (ms: number) => Math.round((ms / 1000) * FPS);

export const makeKit = (c: KitCfg) => {
  const starts: number[] = [];
  let acc = 0;
  for (const [, a, b] of c.segs) { starts.push(acc); acc += (b - a) * 1000; }
  const total = acc;
  const at = (file: string, sec: number) => { // source moment -> output ms (first segment that contains it)
    const i = c.segs.findIndex(([fl, a, b]) => fl === file && sec >= a && sec < b);
    return i < 0 ? -1 : starts[i] + (sec - c.segs[i][1]) * 1000;
  };
  const hits = (c.hits ?? []).map(([fl, s, sound, color]) => ({at: at(fl, s), sound, color: color ?? (sound.includes('akward') ? 'yellow' as const : undefined)})).filter((h) => h.at >= 0);
  const tR = c.tension ? at(c.tension[0], c.tension[1]) : -1, TW = 2400;
  const tK = (o: number) => (tR < 0 || o < tR - TW || o >= tR ? 0 : (o - (tR - TW)) / TW);
  const pills = (c.pills ?? []).map(([fl, s, dur, text]) => ({at: at(fl, s), dur, text})).filter((p) => p.at >= 0);
  const capWords: Word[] = c.words ? c.segs.flatMap(([fl, a, b], i) => (c.words![fl] ?? []).filter((w) => w.startMs / 1000 >= a && w.startMs / 1000 < b).map((w) => {
    const t = starts[i] + (w.startMs / 1000 - a) * 1000; const raw = w.text.trim(); const key = raw.toLowerCase().replace(/[^a-z']/g, '');
    return {text: c.fix?.[key] ?? raw, at: t, end: Math.min(t + (w.endMs - w.startMs) + 150, starts[i] + (b - a) * 1000), color: '#FFFFFF'}; }))
    .sort((x, y) => x.at - y.at).map((w, i) => ({...w, color: i % 3 === 0 ? (c.hl ?? '#FF4FA3') : '#FFFFFF'})) : [];
  const list = [sfx('fast-whoosh', 0, 0.45, 400), ...starts.slice(1).map((t) => sfx('mg-whoosh', t - 120, 0.35, 450)),
    ...hits.map((h) => sfx(h.sound, h.at, 0.65, 1800)), ...pills.map((p) => sfx('jv2-pop-button', p.at, 0.3, 300)),
    ...(c.titles ?? []).map(([fl, s0]) => sfx('jv2-sudden-suspense-boom', at(fl, s0), 0.22, 700)).filter((x) => x.at >= 0),
    ...(tR > 0 ? [sfx('heartbeat-loud', tR - TW, 0.28, TW), sfx('keyboard-typing', tR - TW, 0.14, 300)] : []),
    ...(c.openLoop && starts[1] ? [sfx('keyboard-typing', starts[1], 0.14, c.openLoop.length * 24)] : []),
    ...(c.cta ? [sfx('keyboard-typing', total - 2800, 0.14, c.cta.length * 24)] : [])];

  const Comp = () => {
    const o = (useCurrentFrame() * 1000) / FPS;
    const si = starts.findLastIndex((t) => o >= t);
    const inSeg = o - starts[si];
    const segLen = (c.segs[si][2] - c.segs[si][1]) * 1000;
    const hitK = hits.reduce((k, h) => (o >= h.at && o < h.at + 300 ? Math.max(k, 1 - (o - h.at) / 300) : k), 0);
    // every new shot lands with a small punch-in, then a slow push; key moments punch harder
    const scale = (1 + 0.05 * Math.max(0, 1 - inSeg / 220) + 0.04 * (inSeg / Math.max(segLen, 1)) + 0.07 * hitK) * (1 + 0.07 * tK(o) ** 1.5);
    const flash = hits.find((h) => h.color && o >= h.at && o < h.at + 500);
    const plain = c.hook.replace(/[[\]]/g, '');
    const n = Math.min(plain.length, Math.max(1, Math.floor((o + (c.typeLead ?? 400)) / (c.typeMs ?? 38))));
    let left = n;
    return <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${scale * (c.zoom ?? 1)})`, transformOrigin: `50% ${c.zoomY ?? 50}%`, filter: c.grade}}>
        {c.segs.map(([fl, a, b], i) => <Sequence key={i} from={f(starts[i])} durationInFrames={Math.max(1, f(starts[i] + (b - a) * 1000) - f(starts[i]))}>
          {c.wide ? <AbsoluteFill>
            <AbsoluteFill style={{filter: 'blur(40px) brightness(0.55)', transform: 'scale(1.2)'}}><OffthreadVideo src={staticFile(fl)} trimBefore={Math.round(a * FPS)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></AbsoluteFill>
            <div style={{position: 'absolute', left: (1080 - 1080 * c.wide) / 2, top: 960 - (607.5 * c.wide) / 2, width: 1080 * c.wide, height: 607.5 * c.wide}}>
              <OffthreadVideo src={staticFile(fl)} trimBefore={Math.round(a * FPS)} style={{width: '100%', height: '100%'}} /></div>
          </AbsoluteFill> : c.faceX?.[fl] ? (() => { const tr = c.faceX![fl]; const t = a + Math.max(0, o - starts[i]) / 1000;
              const j = tr.findIndex(([x]) => x > t); const A = tr[Math.max(0, j - 1)] ?? tr[0], B = j < 0 ? tr[tr.length - 1] : tr[j];
              const fx = !A ? 0.5 : B[0] === A[0] ? A[1] : A[1] + (B[1] - A[1]) * Math.min(1, Math.max(0, (t - A[0]) / (B[0] - A[0])));
              const W = 1920 * 16 / 9, left = Math.min(0, Math.max(1080 - W, 540 - fx * W));
              return <div style={{position: 'absolute', left, top: 0, width: W, height: 1920}}><OffthreadVideo src={staticFile(fl)} trimBefore={Math.round(a * FPS)} style={{width: '100%', height: '100%'}} /></div>; })()
          : <OffthreadVideo src={staticFile(fl)} trimBefore={Math.round(a * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />}
        </Sequence>)}
      </AbsoluteFill>
      {flash && <AbsoluteFill style={{background: flash.color === 'green' ? 'rgba(60,230,40,0.45)' : flash.color === 'yellow' ? 'rgba(255,215,0,0.5)' : 'rgba(240,30,30,0.45)',
        mixBlendMode: 'color', opacity: Math.min(1, (o - flash.at) / 60, (flash.at + 500 - o) / 140)}} />}
      {tK(o) > 0 && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 38%, rgba(0,0,0,0.8) 100%)', opacity: tK(o) * (0.75 + 0.25 * Math.abs(Math.sin((o - tR) / 140)))}} />}
      {c.vignette && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.72) 100%)'}} />}
      {/* typed hook, stays the whole clip */}
      <div style={{position: 'absolute', left: 50, right: 50, top: c.hookTop ?? 70, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 56, lineHeight: '66px', color: 'white', textAlign: 'center', WebkitTextStroke: '7px #111',
          paintOrder: 'stroke fill', textShadow: '0 4px 14px rgba(0,0,0,0.6)'}}>
          {c.hook.split(/(\[[^\]]+\])/g).filter(Boolean).map((p, i) => { const hl = p.startsWith('['); const body = hl ? p.slice(1, -1) : p; const t = body.slice(0, Math.max(0, left)); left -= body.length;
            return t ? <span key={i} style={{color: hl ? (c.hl ?? '#FF4FA3') : 'white'}}>{t}</span> : null; })}
          {n < plain.length && <span style={{color: 'white', opacity: Math.floor(o / 120) % 2 ? 0.2 : 1}}>|</span>}
          {n >= plain.length && c.emoji && <Img src={staticFile(`emoji-ios/${c.emoji}.png`)} style={{width: 70, height: 70, marginLeft: 12, verticalAlign: '-12px'}} />}
        </div>
      </div>
      {/* product call-out */}
      {pills.filter((p) => o >= p.at && o < p.at + p.dur).map((p, i) => { const k = pop(o, p.at); const out = Math.min(1, (p.at + p.dur - o) / 200);
        return <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 1560, display: 'flex', justifyContent: 'center', opacity: out}}>
          <div style={{transform: `scale(${k})`, background: 'white', color: '#111', fontFamily: MONT, fontWeight: 900, fontSize: 46, padding: '14px 34px', borderRadius: 60,
            boxShadow: '0 8px 24px rgba(0,0,0,0.35)', border: '5px solid #FF4FA3'}}>{p.text}</div>
        </div>; })}
      {c.openLoop && starts[1] !== undefined && o >= starts[1] && o < starts[1] + 2600 && tK(o) === 0 && !(c.cta && o >= total - 2800) && <KTyped o={o} a={starts[1]} text={c.openLoop} />}
      {tK(o) > 0 && !(c.cta && o >= total - 2800) && <KTyped o={o} a={tR - TW} text="WAIT FOR IT…" color="#FFD400" />}
      {c.cta && o >= total - 2800 && <KTyped o={o} a={total - 2800} text={c.cta} />}
      {c.cta && o >= total - 2500 + c.cta.length * 24 && <KTyped o={o} a={total - 2500 + c.cta.length * 24} text="LIKE + FOLLOW FOR MORE" color="#FFD400" y={1720} size={44} />}
      {c.cta && <div style={{position: 'absolute', left: 0, bottom: 0, width: 1080 * Math.min(1, o / total), height: 10, background: '#FFD400'}} />}
      {(c.titles ?? []).map(([fl, s0, dur, text, look], i) => { const a0 = at(fl, s0); return a0 >= 0 && o >= a0 && o < a0 + dur ? <TitleCard key={'tc' + i} o={o} a={a0} b={a0 + dur} text={text} look={look} /> : null; })}
      {capWords.length > 0 && <OneWord o={o} words={capWords} y={c.capY ?? 1300} size={c.capSize ?? 78} />}
      {!c.noSfx && <SfxTrack list={list} />}
    </AbsoluteFill>;
  };
  return {Comp, total};
};

// typed line (no bubble): white Montserrat with a dark stroke, 24 ms per letter + cursor
const KTyped = ({o, a, text, color = 'white', y = 1610, size = 54}: {o: number; a: number; text: string; color?: string; y?: number; size?: number}) => {
  const n = Math.max(0, Math.min(text.length, Math.floor((o - a) / 24)));
  return <div style={{position: 'absolute', left: 50, right: 50, top: y, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: `${size + 10}px`,
    color, WebkitTextStroke: '7px #111', paintOrder: 'stroke fill', textShadow: '0 4px 14px rgba(0,0,0,0.6)'}}>{text.slice(0, n)}{n < text.length && <span style={{opacity: Math.floor(o / 110) % 2 ? 0.25 : 1}}>|</span>}</div>;
};

// slam-in title cards (2026-12-04 ref): Anton caps, big, punchy; hold, then a quick fade
const TitleCard = ({o, a, b, text, look}: {o: number; a: number; b: number; text: string; look: 'green' | 'red' | 'yellow'}) => {
  const k = o - a < 180 ? 1.35 - 0.35 * ((o - a) / 180) : 1; const op = Math.min(1, (o - a) / 60, (b - o) / 160);
  const parts = text.split(/(\[[^\]]+\])/g).filter(Boolean);
  const base = {fontFamily: 'Anton', fontSize: look === 'red' ? 104 : 116, lineHeight: 1.02, letterSpacing: '0.01em', textTransform: 'uppercase' as const, textAlign: 'center' as const};
  const body = parts.map((p, i) => { const hl = p.startsWith('['); const t = hl ? p.slice(1, -1) : p;
    if (look === 'green') return <span key={i} style={{color: hl ? '#3CFF5C' : 'white', textShadow: hl ? '0 0 22px rgba(60,255,92,0.75)' : '0 0 14px rgba(0,0,0,0.6)'}}>{t}</span>;
    return <span key={i}>{t}</span>; });
  if (look === 'red') return <div style={{position: 'absolute', left: 0, right: 0, top: 230, opacity: op, transform: `scale(${k})`}}>
    <div style={{background: 'linear-gradient(90deg, rgba(70,0,0,0.55), rgba(110,0,0,0.85) 50%, rgba(70,0,0,0.55))', padding: '18px 30px', boxShadow: '0 0 40px rgba(255,0,0,0.35)'}}>
      <div style={{...base, color: '#FF2B2B', WebkitTextStroke: '3px #3a0000', paintOrder: 'stroke fill', textShadow: '0 0 18px rgba(255,40,40,0.85), 0 0 40px rgba(255,0,0,0.5)'}}>{body}</div></div></div>;
  if (look === 'yellow') return <div style={{position: 'absolute', left: 40, right: 40, top: 230, opacity: op, transform: `scale(${k}) skewX(-9deg)`}}>
    <div style={{...base, color: '#F6F05A', WebkitTextStroke: '6px #1d1d00', paintOrder: 'stroke fill', textShadow: '0 0 16px rgba(246,240,90,0.55), 0 6px 18px rgba(0,0,0,0.6)'}}>*{body}*</div></div>;
  return <div style={{position: 'absolute', left: 40, right: 40, top: 230, opacity: op, transform: `scale(${k})`}}>
    <div style={{...base, WebkitTextStroke: '7px #0b0b0b', paintOrder: 'stroke fill'}}>{body}</div></div>;
};
