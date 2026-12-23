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
  hook?: string; // on-screen text hook 0–2.6 s, "[KEY]" → yellow, never spoils
  segs: Seg[];
  keys?: Record<string, string>; // caption words to colour
  tags?: [atMs: number, text: string, color: string][]; // "*KEY PHRASE*" above the caption
  flashes?: [atMs: number, color: string][]; // full-frame colour flash
  leaks?: number[]; // out-ms of light-leak transitions
  punch?: [atMs: number, toMs: number][]; // close-up punch-in windows
  sfx?: [atMs: number, file: string, vol: number][]; // files in packs/vipfx/speed_sfx
  music?: string; snow?: boolean; src?: string; raw?: boolean; // raw = no colour grade/gradient, plain white captions (user 12-23 minor editing) // video file (default speed_ep)
  xs?: [src: number, x: number][]; // camera framing keyframes by source time (overrides seg x)
  shots?: [src: number, cx: number, cy: number, fh: number][]; // face track per camera shot (scripts/face_track.py): face centre + face height, 0–1 of source
  // intro trick (user ref: speed's outline at the start): first seg, person cut-out (scripts/person_cutout.py) with a white outline + glow,
  // big word BEHIND him, background desaturated (not darkened), punch-in
  outline?: {dir: string; n: number; until: number; behind: string; color: string; size?: number};
  cards?: [atMs: number, durMs: number, src: number, label?: string][]; // episode b-roll of past Speed as a tilted photo card
  money?: [atMs: number, durMs: number, amount: string, label: string, footer?: string]; // payment card (what he's talking about)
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
      const txt = w.text.trim().toUpperCase().replace(/[",]/g, ''); if (!txt) continue;
      if (!cur || cur.words.length >= 4 || chars + txt.length > 16 || t - prevEnd > 350) { cur = {start: t, end: t, words: []}; out.push(cur); chars = 0; }
      cur.words.push([t, txt]); chars += txt.length + 1; cur.end = Math.max(cur.end, e); prevEnd = cur.end;
      if (/[.?!]$/.test(txt)) cur = null;
    }
    acc += (b - a) * 1000;
  }
  return out.sort((x, y) => x.start - y.start);
};

const xAt = (c: AspCfg, src: number) => c.xs?.filter(([t]) => t <= src + 0.02).at(-1)?.[1];
const shotAt = (c: AspCfg, src: number) => c.shots?.filter(([t]) => t <= src + 0.02).at(-1);
// face-locked crop like the ref: face centred, eyes ~36% down, face ~560 px tall; returns css box for the 1920×1080 source
// letterbox like the ref: black bars, video box VT..VT+VH
const VT = 430, VH = 1220;
const faceBox = (sh: [number, number, number, number], mult: number) => {
  const [, cx, cy, fh] = sh, k = Math.min(2.4, Math.max(VH / 1080, 420 / (fh * 1080))) * mult, W = 1920 * k, H = 1080 * k;
  return {width: W, height: H, left: Math.max(1080 - W, Math.min(0, 540 - cx * W)), top: Math.max(VH - H, Math.min(0, 0.4 * VH - cy * H))};
};

export const makeAsp = (c: AspCfg, tw: TW[]) => {
  const starts: number[] = []; let acc = 0;
  c.segs.forEach(([a, b]) => { starts.push(acc); acc += (b - a) * 1000; });
  const total = acc, ph = phrases(c.segs, tw);
  const Comp = () => {
    const o = (useCurrentFrame() * 1000) / FPS;
    const si = Math.max(0, starts.findLastIndex((t) => o >= t)), inSeg = o - starts[si];
    const pw = (c.punch ?? []).find(([a, b]) => o >= a && o < b);
    const src = c.segs[si][0] + inSeg / 1000, sh = shotAt(c, src);
    const shotEl = sh ? (src - Math.max(sh[0], c.segs[si][0])) * 1000 : inSeg; // ms since this shot started on screen
    // ref-style jump zooms: hold 1.0 → step to 1.12 every ~1.8 s inside a shot, slow push-in, eased punch on key lines
    const ip = o < 450 ? 1 + 0.14 * Math.pow(1 - o / 450, 3) : 1; // intro punch
    const mult = ip * (Math.floor(shotEl / 1800) % 2 ? 1.12 : 1) * (1 + 0.025 * Math.min(1, (shotEl % 1800) / 1800))
      * (pw ? 1 + 0.2 * interpolate(o - pw[0], [0, 160], [0, 1], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 3)}) : 1);
    const zoom = sh ? 1 : (c.segs[si][3] ?? 1) * mult, shake = 0;
    const fl = (c.flashes ?? []).find(([t]) => o >= t && o < t + 420);
    const segEnd = starts[si] + (c.segs[si][1] - c.segs[si][0]) * 1000;
    const p = ph.find((x, i) => o >= x.start && o < Math.min(Math.max(x.end + 250, x.start + 500), x.start >= starts[si] ? segEnd : x.start) && o < (ph[i + 1]?.start ?? Infinity));
    const ol = c.outline, olK = ol ? interpolate(o, [ol.until - 350, ol.until], [1, 0], clamp) : 0;
    const card = (c.cards ?? []).find(([t, d]) => o >= t && o < t + d), mon = c.money && o >= c.money[0] && o < c.money[0] + c.money[1] ? c.money : undefined;
    const tag = (c.tags ?? []).find(([t], i, A) => o >= t && o < Math.min(t + 1600, A[i + 1]?.[0] ?? Infinity));
    return <AbsoluteFill style={{background: '#000'}}>
      {/* footage — full-frame 9:16 crop of the 16:9 episode, pack CC */}
      <div style={{position: 'absolute', left: 0, right: 0, top: VT, height: VH, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${zoom}) translateX(${shake}px)`, transformOrigin: '50% 38%', filter: `${c.raw ? '' : 'contrast(1.14) saturate(1.28) brightness(1.03)'}${ol && si === 0 && o < ol.until ? ` grayscale(${olK}) blur(${(2.5 * olK).toFixed(2)}px)` : ''}`}}>
        {c.segs.map(([a, b, x], i) => <Sequence key={i} from={f(starts[i])} durationInFrames={Math.max(1, f(starts[i] + (b - a) * 1000) - f(starts[i]))}>
          <div style={{position: 'absolute', ...(sh && i === si ? faceBox(sh, mult) : {top: 0, height: VH, width: VH * 16 / 9, left: Math.max(1080 - VH * 16 / 9, Math.min(0, 540 - (xAt(c, i === si ? a + inSeg / 1000 : a) ?? x ?? 0.5) * VH * 16 / 9))})}}>
            <OffthreadVideo src={staticFile(c.src ?? V)} trimBefore={Math.round(a * FPS)} style={{width: '100%', height: '100%'}} /></div>
        </Sequence>)}
      </AbsoluteFill>
      {/* intro outline trick: word behind him, cut-out with white outline + glow on top */}
      {ol && si === 0 && o < ol.until && sh && <>
        <AbsoluteFill style={{opacity: olK}}><div style={{position: 'absolute', left: 0, right: 0, top: 0.06 * VH, textAlign: 'center', fontFamily: LM, fontStyle: 'italic', fontWeight: 700,
          fontSize: ol.size ?? 400, lineHeight: `${(ol.size ?? 400) * 1.05}px`, color: ol.color, textShadow: glow(ol.color), transform: `scale(${interpolate(o, [0, 220], [1.35, 1], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 3)})})`}}>{ol.behind}</div></AbsoluteFill>
        <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '50% 38%', filter: 'contrast(1.14) saturate(1.28) brightness(1.03)'}}>
          <div style={{position: 'absolute', ...faceBox(sh, mult)}}>
            <Img src={staticFile(`${ol.dir}/line_${String(Math.min(ol.n - 1, Math.floor(o * FPS / 1000))).padStart(3, '0')}.png`)} style={{position: 'absolute', width: '100%', height: '100%', opacity: olK,
              filter: `drop-shadow(0 0 ${14 + 8 * Math.sin(o / 90)}px ${ol.color}) drop-shadow(0 0 4px ${ol.color})`}} />
            <Img src={staticFile(`${ol.dir}/cut_${String(Math.min(ol.n - 1, Math.floor(o * FPS / 1000))).padStart(3, '0')}.png`)} style={{position: 'absolute', width: '100%', height: '100%'}} />
          </div></AbsoluteFill></>}
      {/* soft warm/cool gradient (no darkening vignette — user 2026-12-05) */}
      {!c.raw && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(255,170,90,0.10), rgba(0,0,0,0) 45%, rgba(70,110,255,0.10))', mixBlendMode: 'soft-light'}} />}
      {fl && <AbsoluteFill style={{background: fl[1], mixBlendMode: 'hard-light', opacity: interpolate(o - fl[0], [0, 90, 420], [0.72, 0.72, 0], clamp)}} />}
      {(c.leaks ?? []).map((t, i) => <Sequence key={i} from={Math.max(0, f(t - 350))} durationInFrames={f(1000)}>
        <AbsoluteFill style={{mixBlendMode: 'screen'}}><OffthreadVideo src={staticFile(`packs/vipfx/${LEAKS[i % LEAKS.length]}`)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></AbsoluteFill></Sequence>)}
      {c.snow && <Sequence from={0}><AbsoluteFill style={{mixBlendMode: 'screen', opacity: 0.55}}>
        <OffthreadVideo src={staticFile('packs/vipfx/snow_overlay.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></AbsoluteFill></Sequence>}
      </div>
      {/* b-roll photo card (episode footage of past Speed) */}
      {card && <div style={{position: 'absolute', left: 34, top: VT + 46, width: 456, padding: 10, background: 'white', borderRadius: 14, boxShadow: '0 14px 34px rgba(0,0,0,0.6)',
        transform: `translateX(${interpolate(o - card[0], [0, 220], [-520, 0], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 3)})}px) rotate(${interpolate(o - card[0], [0, 260], [-12, -4], clamp)}deg)`,
        opacity: interpolate(o - card[0] - card[1], [-180, 0], [1, 0], clamp)}}>
        <div style={{width: 436, height: 245, overflow: 'hidden', borderRadius: 6}}>
          <Sequence from={f(card[0])} layout="none"><OffthreadVideo src={staticFile(c.src ?? V)} muted trimBefore={Math.round(card[2] * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Sequence></div>
        {card[3] && <div style={{position: 'absolute', left: 0, right: 0, bottom: -52, textAlign: 'center', fontFamily: LM, fontStyle: 'italic', fontWeight: 700, fontSize: 30, color: Y, textShadow: glow(Y)}}>{card[3]}</div>}
      </div>}
      {/* payment card: what he's talking about */}
      {mon && <div style={{position: 'absolute', left: 34, top: VT + 46, width: 456, padding: '26px 30px', background: 'white', borderRadius: 18, boxShadow: '0 14px 34px rgba(0,0,0,0.6)', fontFamily: 'Montserrat, sans-serif',
        transform: `translateX(${interpolate(o - mon[0], [0, 220], [-520, 0], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 3)})}px) rotate(-4deg)`, opacity: interpolate(o - mon[0] - mon[1], [-180, 0], [1, 0], clamp)}}>
        <div style={{fontSize: 26, fontWeight: 700, color: '#5f6368', letterSpacing: 1}}>{mon[3]}</div>
        <div style={{fontSize: mon[2].length > 7 ? 74 : 96, fontWeight: 900, color: '#1e8e3e', lineHeight: '110px', transform: `scale(${interpolate(o - mon[0], [200, 360], [1.3, 1], clamp)})`, transformOrigin: 'left center'}}>{mon[2]}</div>
        <div style={{fontSize: 24, fontWeight: 700, color: '#5f6368'}}>{mon[4] ?? 'PAYMENT ✓'}</div></div>}
      {/* title (top black bar) */}
      <div style={{position: 'absolute', left: 70, right: 70, top: VT - 30, transform: 'translateY(-100%)', textAlign: 'center', fontFamily: LM, fontStyle: 'italic', fontWeight: 700, fontSize: 56, lineHeight: '70px',
        color: 'white', textShadow: '0 3px 10px rgba(0,0,0,0.9)'}}>
        {c.title.split(/(\[[^\]]+\]|\{[^}]+\})/g).filter(Boolean).map((s, i) => s[0] === '[' ? <span key={i} style={{color: Y, textShadow: glow(Y)}}>{s.slice(1, -1)}</span>
          : s[0] === '{' ? <span key={i} style={{color: RD, textShadow: glow(RD)}}>{s.slice(1, -1)}</span> : <span key={i}>{s}</span>)}</div>
      {/* Aspire logo watermark (required, always visible) */}
      <Img src={staticFile('aspire/logos/logo1.png')} style={{position: 'absolute', right: 36, top: VT + 30, width: 260, opacity: 1, filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.7))'}} />
      {/* text hook (cold open, 0–2.6 s) */}
      {c.hook && o < 2600 && <div style={{position: 'absolute', left: 60, right: 60, top: 1170, display: 'flex', justifyContent: 'center', opacity: interpolate(o, [0, 80, 2450, 2600], [0, 1, 1, 0], clamp)}}>
        <div style={{background: 'rgba(0,0,0,0.78)', borderRadius: 16, padding: '10px 26px', fontFamily: LM, fontStyle: 'italic', fontWeight: 700, fontSize: 50, lineHeight: '62px', color: 'white', textAlign: 'center',
          transform: `scale(${interpolate(o, [0, 140], [1.2, 1], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 3)})})`}}>
          {c.hook.split(/(\[[^\]]+\])/g).filter(Boolean).map((x, i) => x[0] === '[' ? <span key={i} style={{color: Y, textShadow: glow(Y)}}>{x.slice(1, -1)}</span> : <span key={i}>{x}</span>)}</div></div>}
      {/* key-phrase tag */}
      {tag && <div style={{position: 'absolute', left: 160, right: 160, top: 1300, textAlign: 'center', fontFamily: LM, fontStyle: 'italic', fontWeight: 700, fontSize: 36, color: tag[2],
        textShadow: glow(tag[2]), transform: `scale(${interpolate(o - tag[0], [0, 120], [1.25, 1], clamp)})`, opacity: interpolate(o - tag[0], [0, 80], [0, 1], clamp)}}>*{tag[1]}*</div>}
      {/* captions: build word by word, key words coloured + glow */}
      {p && <div style={{position: 'absolute', left: 190, right: 190, top: 1360, textAlign: 'center', fontFamily: LM, fontStyle: 'italic', fontWeight: 700, fontSize: 60, lineHeight: '72px', color: 'white'}}>
        {p.words.filter(([t]) => o >= t).map(([t, w], i) => { const k = c.raw ? undefined : c.keys?.[w.replace(/[.?!,]/g, '').toUpperCase()];
          return <span key={i} style={{display: 'inline-block', marginRight: 20, color: k ?? 'white', textShadow: k ? glow(k) : '0 4px 10px rgba(0,0,0,0.95), 0 0 2px #000',
            letterSpacing: interpolate(o - t, [0, 140], [6, 0], clamp), transform: `scale(${interpolate(o - t, [0, 120], [1.08, 1], clamp)})`, transformOrigin: 'left center'}}>{w}</span>; })}</div>}
      {c.music && <Audio src={staticFile(`music/${c.music}`)} volume={(fr) => 1.5 * musicGain(c.music!) * Math.min(1, fr / 9, (f(total) - fr) / 24)} />}
      <SfxTrack list={[...(c.leaks ?? []).map((t) => sfx('mg-whoosh', t - 150, 0.12, 500)), ...(c.cards ?? []).map(([t]) => sfx('mg-swoosh', t - 60, 0.16, 500)),
        ...(c.money ? [sfx('mg-swoosh', c.money[0] - 60, 0.16, 500)] : []), ...(c.outline ? [sfx('mg-whoosh', 0, 0.2, 600)] : [])]} />
      {(c.sfx ?? []).map(([t, s, v], i) => <Sequence key={i} from={Math.max(0, f(t))} durationInFrames={f(3000)}>
        <Audio src={staticFile(`packs/vipfx/speed_sfx/${s}`)} volume={(fr) => v * Math.min(1, (f(3000) - fr) / 6)} /></Sequence>)}
    </AbsoluteFill>;
  };
  return {Comp, total};
};
