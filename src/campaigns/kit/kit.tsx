// KIT = Kitsch x Nic Vans "Saint Nic" campaign (2026-11-20, vault/05 Campaigns/Kit/Brief.md).
// Brief: ONLY the provided footage, must be cut into a story (no raw reposts), a Kitsch product on screen in every clip,
// Nic always shown sweet / fun / kind, never name or guess the "special someone".
// The source ad already has burned-in subtitles, so no extra word captions: typed hook on top, cuts, punch-ins, flashes,
// SFX, and a product call-out pill when a Kitsch product is on screen.
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, Img, Audio} from 'remotion';
import LUFS from '../../jorho/music_lufs.json';
import {FPS, SfxTrack, sfx, pop} from '../../e3/kit';
import {MONT} from '../../e3/bars';
import {OneWord, type Word} from '../../jorho/kit';

type Seg = [file: string, from: number, to: number, rate?: number]; // seconds in the source file; rate < 1 = slow-mo replay (muted)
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
  titles?: [file: string, srcSec: number, durMs: number, text: string, look: 'green' | 'red' | 'yellow'][];
  // 2026-12-04 Popdarts: required brand line held the whole clip under the video + small corner CTA; low music bed (~14 dB under the game audio)
  brand?: {main: string; corner?: string}; music?: string; musicDb?: number}; // per-file face x-track (0..1 over source sec): the 9:16 crop pans to keep the speaker centred // noSfx: original audio only (Wa-Chaa 2026-11-20 "can you not add sfx") // hook typing speed (ms per letter) and head start; Wa-Chaa 2026-11-20 "the top text should type out"

const f = (ms: number) => Math.round((ms / 1000) * FPS);

export const makeKit = (c: KitCfg) => {
  const starts: number[] = [];
  let acc = 0;
  const R = (i: number) => c.segs[i][3] ?? 1;
  c.segs.forEach(([, a, b], i) => { starts.push(acc); acc += ((b - a) * 1000) / R(i); });
  const total = acc;
  const at = (file: string, sec: number) => { // source moment -> output ms (first segment that contains it)
    const i = c.segs.findIndex(([fl, a, b]) => fl === file && sec >= a && sec < b);
    return i < 0 ? -1 : starts[i] + ((sec - c.segs[i][1]) * 1000) / R(i);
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
    const segLen = ((c.segs[si][2] - c.segs[si][1]) * 1000) / R(si);
    const hitK = hits.reduce((k, h) => (o >= h.at && o < h.at + 300 ? Math.max(k, 1 - (o - h.at) / 300) : k), 0);
    // every new shot lands with a small punch-in, then a slow push; key moments punch harder
    const scale = (1 + 0.05 * Math.max(0, 1 - inSeg / 220) + 0.04 * (inSeg / Math.max(segLen, 1)) + 0.07 * hitK) * (1 + 0.07 * tK(o) ** 1.5);
    const flash = hits.find((h) => h.color && o >= h.at && o < h.at + 500);
    const plain = c.hook.replace(/[[\]]/g, '');
    const n = Math.min(plain.length, Math.max(1, Math.floor((o + (c.typeLead ?? 400)) / (c.typeMs ?? 38))));
    let left = n;
    return <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${scale * (c.zoom ?? 1)})`, transformOrigin: `50% ${c.zoomY ?? 50}%`, filter: c.grade}}>
        {c.segs.map(([fl, a, b], i) => <Sequence key={i} from={f(starts[i])} durationInFrames={Math.max(1, f(starts[i] + ((b - a) * 1000) / R(i)) - f(starts[i]))}>
          {c.wide ? <AbsoluteFill>
            <AbsoluteFill style={{filter: 'blur(40px) brightness(0.55)', transform: 'scale(1.2)'}}><OffthreadVideo src={staticFile(fl)} trimBefore={Math.round(a * FPS)} playbackRate={R(i)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></AbsoluteFill>
            <div style={{position: 'absolute', left: (1080 - 1080 * c.wide) / 2, top: 960 - (607.5 * c.wide) / 2, width: 1080 * c.wide, height: 607.5 * c.wide}}>
              <OffthreadVideo src={staticFile(fl)} trimBefore={Math.round(a * FPS)} playbackRate={R(i)} muted={R(i) < 1} style={{width: '100%', height: '100%'}} /></div>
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
      {c.brand && <BrandLine o={o} text={c.brand.main} y={960 + (607.5 * (c.wide ?? 1)) / 2 + 26} />}
      {c.brand?.corner && <div style={{position: 'absolute', right: 34, top: 960 - (607.5 * (c.wide ?? 1)) / 2 - 62, fontFamily: MONT, fontWeight: 900, fontSize: 30, color: 'white',
        WebkitTextStroke: '5px #111', paintOrder: 'stroke fill', opacity: 0.95}}>{c.brand.corner}</div>}
      {c.music && <Audio src={staticFile(`music/${c.music}`)} loop volume={Math.pow(10, ((c.musicDb ?? -31) - ((LUFS as Record<string, number>)[c.music] ?? -12)) / 20)} />}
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

// title cards (2026-12-04 ref; v2 "glitchy … just the style of text, not pasted onto the video"): text only — no band, no box —
// smooth pop (1.08 → 1 over 220 ms, eased) + fade; soft glow kept small so it sits on the footage
const TitleCard = ({o, a, b, text, look}: {o: number; a: number; b: number; text: string; look: 'green' | 'red' | 'yellow'}) => {
  const p = Math.min(1, (o - a) / 220), k = 1.08 - 0.08 * (1 - (1 - p) ** 3); const op = Math.min(1, (o - a) / 120, (b - o) / 200);
  const parts = text.split(/(\[[^\]]+\])/g).filter(Boolean);
  const base = {fontFamily: 'Anton', fontSize: 112, lineHeight: 1.02, letterSpacing: '0.01em', textTransform: 'uppercase' as const, textAlign: 'center' as const,
    WebkitTextStroke: '6px rgba(0,0,0,0.85)', paintOrder: 'stroke fill' as const};
  const col = look === 'red' ? '#FF2E2E' : look === 'yellow' ? '#F6F05A' : 'white';
  const glow = look === 'red' ? '0 0 14px rgba(255,46,46,0.55)' : look === 'yellow' ? '0 0 12px rgba(246,240,90,0.4)' : '0 4px 14px rgba(0,0,0,0.55)';
  const body = parts.map((q, i) => { const hl = q.startsWith('['); const t = hl ? q.slice(1, -1) : q;
    return <span key={i} style={hl ? {color: '#3CFF5C', textShadow: '0 0 14px rgba(60,255,92,0.55)'} : undefined}>{t}</span>; });
  return <div style={{position: 'absolute', left: 40, right: 40, top: 230, opacity: op, transform: `scale(${k})${look === 'yellow' ? ' skewX(-9deg)' : ''}`, willChange: 'transform'}}>
    <div style={{...base, color: col, textShadow: glow}}>{look === 'yellow' ? <>*{body}*</> : body}</div></div>;
};

// Popdarts required CTA (2026-12-04 brief: "GET POPDARTS FOR CHRISTMAS" on every video, readable, never over the gameplay):
// held under the video the whole clip, Christmas red/green, gentle pulse every 2 s so it reads as part of the edit
const BrandLine = ({o, text, y}: {o: number; text: string; y: number}) => {
  const k = 1 + 0.035 * Math.max(0, Math.sin(((o % 2000) / 2000) * Math.PI * 2)) ** 6;
  const parts = text.split(/(\[[^\]]+\])/g).filter(Boolean);
  return <div style={{position: 'absolute', left: 30, right: 30, top: y, display: 'flex', justifyContent: 'center', transform: `scale(${k})`}}>
    <div style={{fontFamily: 'Anton', fontSize: 74, lineHeight: 1.05, textTransform: 'uppercase', textAlign: 'center', color: 'white', letterSpacing: '0.01em',
      WebkitTextStroke: '6px #0b3d1a', paintOrder: 'stroke fill', textShadow: '0 4px 14px rgba(0,0,0,0.6)'}}>
      {parts.map((q, i) => q.startsWith('[') ? <span key={i} style={{color: '#FF3B3B'}}>{q.slice(1, -1)}</span> : <span key={i}>{q}</span>)}</div></div>;
};
