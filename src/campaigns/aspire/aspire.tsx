// Aspire with Emma Grede × IShowSpeed (Clipping Culture) — brief: vault/05 Campaigns/Aspire IShowSpeed/Brief.md
// Look = user's ref refs/2026-12-05_ref_first_purchase.mp4, rebuilt from the user's editing packs (vault/06 Editing packs/README.md):
// full-frame 9:16, pack CC (contrast/sat/sharpen + vignette + soft gradient), Lemon Milk Bold Italic glow captions that build word by word,
// "*KEY PHRASE*" tags, colour flashes on key lines, light-leak transitions (vipfx), punch zooms, snow overlay (vipfx), Aspire logo always on.
import {loadFont} from '@remotion/fonts';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FPS, SfxTrack, clamp, sfx} from '../../e3/kit';
import {musicGain} from '../../jorho/clips';

const LM = 'LemonMilk';
loadFont({family: LM, url: staticFile('fonts/LEMONMILK-BoldItalic.otf'), weight: '700', style: 'italic'});

export const V = 'aspire/speed_ep.mp4';
type Seg = [from: number, to: number, x?: number, zoom?: number]; // x: horizontal centre (0–1) of the 9:16 crop; zoom: extra punch-in
type TW = {text: string; startMs: number; endMs: number};
export type AspCfg = {
  title: string; // "[KEY]" words → yellow, "{KEY}" → red
  segs: Seg[];
  keys?: Record<string, string>; // caption words to colour
  tags?: [atMs: number, text: string, color: string][]; // "*KEY PHRASE*" above the caption
  flashes?: [atMs: number, color: string][]; // full-frame colour flash
  leaks?: number[]; // out-ms of light-leak transitions
  punch?: [atMs: number, toMs: number][]; // close-up punch-in windows
  sfx?: [atMs: number, file: string, vol: number][]; // files in packs/vipfx/speed_sfx
  music?: string; snow?: boolean;
  xs?: [src: number, x: number][]; // camera framing keyframes by source time (overrides seg x)
};

export const Y = '#FFE23B', RD = '#FF3B3B', G = '#4BFF5A', BL = '#3BC8FF', PK = '#FF4BD8';
const f = (ms: number) => Math.round((ms / 1000) * FPS);
const glow = (c: string) => `0 0 10px ${c}, 0 0 22px ${c}99, 0 4px 8px rgba(0,0,0,0.9)`;
const LEAKS = ['purple_gold_transitions/03.mp4', 'blue_green_transitions/05.mp4', 'purple_gold_transitions/11.mp4', 'blue_green_transitions/15.mp4'];

// caption phrases (≤ 4 words / 20 chars, split on pauses + punctuation), words appear one by one
type Ph = {start: number; end: number; words: [number, string][]};
const phrases = (segs: Seg[], tw: TW[]): Ph[] => {
  const out: Ph[] = []; let acc = 0;
  for (const [a, b] of segs) { // per seg, so a teaser that repeats later gets its own captions in both places
    let cur: Ph | null = null, prevEnd = -1e9, chars = 0;
    for (const w of tw) {
      const s = w.startMs / 1000; if (s < a || s >= b) continue;
      const t = acc + (s - a) * 1000, e = acc + (Math.min(w.endMs / 1000, b) - a) * 1000;
      const txt = w.text.toUpperCase().replace(/[",]/g, ''); if (!txt) continue;
      if (!cur || cur.words.length >= 4 || chars + txt.length > 20 || t - prevEnd > 350) { cur = {start: t, end: t, words: []}; out.push(cur); chars = 0; }
      cur.words.push([t, txt]); chars += txt.length + 1; cur.end = Math.max(cur.end, e); prevEnd = cur.end;
      if (/[.?!]$/.test(txt)) cur = null;
    }
    acc += (b - a) * 1000;
  }
  return out.sort((x, y) => x.start - y.start);
};

const xAt = (c: AspCfg, src: number) => c.xs?.filter(([t]) => t <= src + 0.02).at(-1)?.[1];

export const makeAsp = (c: AspCfg, tw: TW[]) => {
  const starts: number[] = []; let acc = 0;
  c.segs.forEach(([a, b]) => { starts.push(acc); acc += (b - a) * 1000; });
  const total = acc, ph = phrases(c.segs, tw);
  const Comp = () => {
    const o = (useCurrentFrame() * 1000) / FPS;
    const si = Math.max(0, starts.findLastIndex((t) => o >= t)), inSeg = o - starts[si];
    const pw = (c.punch ?? []).find(([a, b]) => o >= a && o < b);
    const zoom = (c.segs[si][3] ?? 1) * (1 + 0.04 * Math.max(0, 1 - inSeg / 200) + 0.03 * Math.min(1, inSeg / 5000)) * (pw ? 1 + 0.18 * Math.min(1, (o - pw[0]) / 140) : 1);
    const shake = pw && o - pw[0] < 260 ? Math.sin(o / 18) * 6 * (1 - (o - pw[0]) / 260) : 0;
    const fl = (c.flashes ?? []).find(([t]) => o >= t && o < t + 380);
    const segEnd = starts[si] + (c.segs[si][1] - c.segs[si][0]) * 1000;
    const p = ph.find((x, i) => o >= x.start && o < Math.min(Math.max(x.end + 250, x.start + 500), x.start >= starts[si] ? segEnd : x.start) && o < (ph[i + 1]?.start ?? Infinity));
    const tag = (c.tags ?? []).find(([t], i, A) => o >= t && o < Math.min(t + 1600, A[i + 1]?.[0] ?? Infinity));
    return <AbsoluteFill style={{background: '#000'}}>
      {/* footage — full-frame 9:16 crop of the 16:9 episode, pack CC */}
      <AbsoluteFill style={{transform: `scale(${zoom}) translateX(${shake}px)`, transformOrigin: '50% 38%', filter: 'contrast(1.14) saturate(1.28) brightness(1.03)'}}>
        {c.segs.map(([a, b, x], i) => <Sequence key={i} from={f(starts[i])} durationInFrames={Math.max(1, f(starts[i] + (b - a) * 1000) - f(starts[i]))}>
          <div style={{position: 'absolute', top: 0, height: 1920, width: 3413, left: Math.max(1080 - 3413, Math.min(0, 540 - (xAt(c, i === si ? a + inSeg / 1000 : a) ?? x ?? 0.5) * 3413))}}>
            <OffthreadVideo src={staticFile(V)} trimBefore={Math.round(a * FPS)} style={{width: '100%', height: '100%'}} /></div>
        </Sequence>)}
      </AbsoluteFill>
      {/* CC: vignette + soft warm/cool gradient (PERFECT / QUALITY CC look) */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(255,170,90,0.10), rgba(0,0,0,0) 45%, rgba(70,110,255,0.10))', mixBlendMode: 'soft-light'}} />
      {fl && <AbsoluteFill style={{background: fl[1], mixBlendMode: 'color', opacity: interpolate(o - fl[0], [0, 60, 380], [0.85, 0.85, 0], clamp)}} />}
      {(c.leaks ?? []).map((t, i) => <Sequence key={i} from={Math.max(0, f(t - 350))} durationInFrames={f(1000)}>
        <AbsoluteFill style={{mixBlendMode: 'screen'}}><OffthreadVideo src={staticFile(`packs/vipfx/${LEAKS[i % LEAKS.length]}`)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></AbsoluteFill></Sequence>)}
      {c.snow && <Sequence from={0}><AbsoluteFill style={{mixBlendMode: 'screen', opacity: 0.55}}>
        <OffthreadVideo src={staticFile('packs/vipfx/snow_overlay.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></AbsoluteFill></Sequence>}
      {/* title */}
      <div style={{position: 'absolute', left: 60, right: 60, top: 170, textAlign: 'center', fontFamily: LM, fontStyle: 'italic', fontWeight: 700, fontSize: 40, lineHeight: '50px',
        color: 'white', textShadow: '0 3px 10px rgba(0,0,0,0.9)'}}>
        {c.title.split(/(\[[^\]]+\]|\{[^}]+\})/g).filter(Boolean).map((s, i) => s[0] === '[' ? <span key={i} style={{color: Y, textShadow: glow(Y)}}>{s.slice(1, -1)}</span>
          : s[0] === '{' ? <span key={i} style={{color: RD, textShadow: glow(RD)}}>{s.slice(1, -1)}</span> : <span key={i}>{s}</span>)}</div>
      {/* Aspire logo watermark (required, always visible) */}
      <Img src={staticFile('aspire/logos/logo1.png')} style={{position: 'absolute', right: 40, top: 60, width: 340, opacity: 1, filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.7))'}} />
      {/* key-phrase tag */}
      {tag && <div style={{position: 'absolute', left: 40, right: 40, top: 1160, textAlign: 'center', fontFamily: LM, fontStyle: 'italic', fontWeight: 700, fontSize: 38, color: tag[2],
        textShadow: glow(tag[2]), transform: `scale(${interpolate(o - tag[0], [0, 120], [1.25, 1], clamp)})`, opacity: interpolate(o - tag[0], [0, 80], [0, 1], clamp)}}>*{tag[1]}*</div>}
      {/* captions: build word by word, key words coloured + glow */}
      {p && <div style={{position: 'absolute', left: 80, right: 80, top: 1225, textAlign: 'center', fontFamily: LM, fontStyle: 'italic', fontWeight: 700, fontSize: 58, lineHeight: '70px', color: 'white'}}>
        {p.words.filter(([t]) => o >= t).map(([t, w], i) => { const k = c.keys?.[w.replace(/[.?!]/g, '')];
          return <span key={i} style={{display: 'inline-block', marginRight: 16, color: k ?? 'white', textShadow: k ? glow(k) : '0 4px 10px rgba(0,0,0,0.95), 0 0 2px #000',
            letterSpacing: interpolate(o - t, [0, 140], [6, 0], clamp), transform: `scale(${interpolate(o - t, [0, 120], [1.15, 1], clamp)})`}}>{w}</span>; })}</div>}
      {c.music && <Audio src={staticFile(`music/${c.music}`)} volume={(fr) => 0.7 * musicGain(c.music!) * Math.min(1, fr / 9, (f(total) - fr) / 24)} />}
      <SfxTrack list={(c.leaks ?? []).map((t) => sfx('mg-whoosh', t - 150, 0.12, 500))} />
      {(c.sfx ?? []).map(([t, s, v], i) => <Sequence key={i} from={Math.max(0, f(t))} durationInFrames={f(3000)}>
        <Audio src={staticFile(`packs/vipfx/speed_sfx/${s}`)} volume={(fr) => v * Math.min(1, (f(3000) - fr) / 6)} /></Sequence>)}
    </AbsoluteFill>;
  };
  return {Comp, total};
};
