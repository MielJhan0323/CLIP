// Speed-edit captions, built 1:1 from vault/02 Style Guide/TEXT_STYLE_GUIDE (speed edit).md (Appendix C):
// per-word fade-in on the spoken frame (0.10 s, 93→100 %), each caption plays a DIFFERENT preset (a7 order) with its own
// pack entrance curve (Appendix B), small organic float, fade + blur exit. Base font Montserrat ExtraBold; a few lines in Lemon Milk.
import {loadFont} from '@remotion/fonts';
import {staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {XSLine, XS_DEFAULT, lineFit, presetEnter, resolveFont, resolvePooriStyle, xsFontFaces, type XSStyle} from './textStyle';
import type {TextPresetId} from './pooriMath';

xsFontFaces.forEach(([family, url, weight, style]) => loadFont({family, url: staticFile(url), weight, style}).catch(() => undefined));

export const A7_ORDER: TextPresetId[] = ['vipfx_text', 'vipfx_text_popup', 'se_text4', 'vipfx_text_scale', 'poori_text_shine', 'vipfx_text_money', 'se_text1',
  'vipfx_text_colorchange', 'se_text3', 'vipfx_text_fade', 'poori_text', 'se_text3', 'vipfx_text_popup', 'se_text1', 'vipfx_text_fade', 'poori_text_green_stroke',
  'vipfx_text', 'vipfx_text_realization', 'vipfx_text_scale', 'vipfx_text_texture', 'poori_text_blue_pop', 'vipfx_text_stroke', 'se_text2'] as TextPresetId[];

// guide palette: yellow #fdf418, green #16f014, red #ff1f14, cyan #24eeff, pink #ff48ec, orange #ff7816
const TOK: [string, [number, number, number]][] = [['yellow', [253, 244, 24]], ['green', [22, 240, 20]], ['red', [255, 31, 20]], ['cyan', [36, 238, 255]],
  ['pink', [255, 72, 236]], ['orange', [255, 120, 22]], ['white', [255, 255, 255]]];
export const tokenOf = (hex?: string) => {
  if (!hex || !/^#[0-9a-f]{6}$/i.test(hex)) return 'white';
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  let best = 'white', bd = Infinity;
  for (const [name, v] of TOK) { const d = v.reduce((s, x, i) => s + (x - c[i]) ** 2, 0); if (d < bd) { bd = d; best = name; } }
  return best;
};

export type SWord = {text: string; at: number; end?: number; color?: string}; // ms (output time); color = hex or guide token (+ ':italic:poppins' etc.)
type Cap = {f0: number; f1: number; lines: {t: string; c: string; f: number}[][]; preset: TextPresetId; lemon: boolean};

const smooth = (x: number) => { const k = Math.max(0, Math.min(1, x)); return k * k * (3 - 2 * k); };
const floatXYR = (t: number, seed: number, amp: number, rot: number) => ({x: Math.sin(t * 1.7 + seed) * amp, y: Math.cos(t * 1.3 + seed * 0.7) * amp, r: Math.sin(t * 1.1 + seed * 1.3) * rot});

// group words: max 6 words, max ~18 chars per line, 1–2 lines; break on pauses > 350 ms and sentence ends
export const buildCaps = (words: SWord[], fps: number, lemonEvery = 4): Cap[] => {
  const groups: SWord[][] = []; let cur: SWord[] = [];
  words.forEach((w) => {
    const prev = cur[cur.length - 1], len = cur.map((x) => x.text).join(' ').length;
    if (prev && (cur.length >= 6 || len + w.text.length > 30 || w.at - (prev.end ?? prev.at + 300) > 350 || /[.?!]$/.test(prev.text))) { groups.push(cur); cur = []; }
    cur.push(w);
  });
  if (cur.length) groups.push(cur);
  return groups.map((g, i) => {
    const lines: SWord[][] = [[]];
    g.forEach((w) => { const l = lines[lines.length - 1]; if (l.length && [...l, w].map((x) => x.text).join(' ').length > 18 && lines.length < 2) lines.push([w]); else l.push(w); });
    const f0 = Math.round((g[0].at / 1000) * fps), last = g[g.length - 1];
    const endMs = Math.min(groups[i + 1]?.[0].at ?? Infinity, (last.end ?? last.at + 400) + 350);
    return {f0, f1: Math.max(f0 + 6, Math.round((endMs / 1000) * fps)), preset: A7_ORDER[i % A7_ORDER.length], lemon: i % lemonEvery === lemonEvery - 1,
      lines: lines.map((l) => l.map((w) => ({t: w.text.toUpperCase(), c: w.color && !w.color.startsWith('#') ? w.color : tokenOf(w.color), f: Math.round((w.at / 1000) * fps)})))};
  });
};

export const SpeedCaps = ({caps, y, size = 76, hide}: {caps: Cap[]; y: number; size?: number; hide?: boolean}) => {
  const f = useCurrentFrame(), {fps, width} = useVideoConfig();
  const c = caps.find((x) => f >= x.f0 && f < x.f1);
  if (!c || hide) return null;
  const base = resolveFont(c.lemon ? 'lemonmilk' : 'montserrat', XS_DEFAULT);
  const st0: XSStyle = {...base, size};
  const t = (f - c.f0) / fps, rem = (c.f1 - f) / fps, dur = (c.f1 - c.f0) / fps;
  const isSe = c.preset.startsWith('se_text');
  const pe = !isSe ? presetEnter(c.preset, t, dur, 1.4) : {sc: 1, op: 1};
  const scDrift = isSe ? 1 : 1 + Math.min(0.03, 0.02 * t);
  const exitO = dur > 0.36 ? Math.min(1, rem / (isSe ? 0.15 : 0.12)) : 1;
  const exitBlur = !isSe && exitO < 0.99 ? (1 - exitO) * 3.5 : 0;
  const fl = floatXYR(t, c.f0, isSe ? 0.9 : 1.8, isSe ? 0.1 : 0.22);
  const wf = Math.max(2, Math.round((isSe ? 0.14 : 0.10) * fps));
  const st = resolvePooriStyle(c.preset, st0, t, dur);
  const fit = Math.min(...c.lines.map((l) => lineFit(l.map((w) => w.t), st)));
  return <div style={{position: 'absolute', left: 0, width, top: y, opacity: exitO * pe.op, filter: exitBlur > 0.15 ? `blur(${exitBlur.toFixed(1)}px)` : undefined,
    transform: `translate(${fl.x.toFixed(1)}px, ${fl.y.toFixed(1)}px) rotate(${fl.r.toFixed(2)}deg) scale(${(pe.sc * scDrift).toFixed(4)})`, transformOrigin: '50% 45%'}}>
    {c.lines.map((l, i) => <XSLine key={i} t={t} dur={dur} st={st0} seed={c.f0 + i} fitOverride={fit} preset={c.preset}
      gs={l.map((w) => { const wp = f < w.f ? 0 : Math.min(1, (f - w.f + 1) / wf); return {t: w.t, c: w.c, o: wp, b: wp > 0 && wp < 1 ? 2.2 * (1 - wp) : 0 }; })} />)}
  </div>;
};
