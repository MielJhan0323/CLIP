// TEXTPRO = the deagzzz colour text system (user name, 12-13). Always on for every clip.
// deagzzz text styles (user spec 12-08, DEAGZZZ_TEXT_STYLES_PROMPT.md) — CSS approximation, all px ×0.75 (1440 → 1080 wide)
import React from 'react';
import {interpolate} from 'remotion';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const K = 0.75;
type Glow = [number, number, string]; // radius, opacity, color
type Shad = [number, number, number, string, number]; // dx, dy, blur, color, opacity
type Slot = {stops: string[]; glow: Glow[]; hl: string; sh: string; turb?: [string, string, number]; stroke?: [number, string]};
export type DS = {it: boolean; size: number; tr: number; skew: number; shadows: Shad[]; anim: 'word' | 'type' | 'pop' | 'slam' | 'fade'; stag: number; fade: number; exit: number; s0: number; s1: number; fl: number; rot: number; base: Slot; accent?: Slot};

const S = (stops: string[], glow: Glow[], hl: string, sh: string, turb?: [string, string, number], stroke?: [number, string]): Slot => ({stops, glow, hl, sh, turb, stroke});

export const DEAG: Record<string, DS> = {
  yellow_shine: {it: false, size: 81, tr: 0.1, skew: 0, anim: 'word', stag: 0.14, fade: 0.12, exit: 0.16, s0: 0.99, s1: 1.02, fl: 1.5, rot: 0.12,
    shadows: [[12.1, 12.8, 10, '#472900', 1], [32, 13.85, 21.3, '#191e00', 0.53], [12.9, 12.3, 5.2, '#000000', 0.27]],
    base: S(['#fdfeff', '#fefefa', '#fefcc6', '#fdfc3a', '#fefd18'], [[15.2, 0.84, '#839600'], [19.6, 1, '#625b00'], [11.5, 0.26, '#674300']], '#e6ce47', '#210a24', ['#ffffff', '#f6e800', 0.5])},
  pink_italic: {it: true, size: 80, tr: 0.09, skew: -0.31, anim: 'word', stag: 0.13, fade: 0.11, exit: 0.14, s0: 0.99, s1: 1.02, fl: 1.5, rot: 0.12,
    shadows: [[8.6, 8, 20.3, '#040000', 1], [12.5, 14.1, 3.3, '#310421', 1], [7.3, 5.9, 10.4, '#000000', 0.9]],
    base: S(['#f514e3', '#fd0ce8', '#fd0be9', '#fd09e9', '#fd06e6'], [[18, 0.18, '#250000'], [8, 0.61, '#a60083'], [14.7, 0.47, '#ff00e6']], '#f5aafe', '#62173e')},
  cyan_italic: {it: true, size: 83.7, tr: 0.1, skew: -0.07, anim: 'word', stag: 0.13, fade: 0.11, exit: 0.14, s0: 0.99, s1: 1.02, fl: 1.5, rot: 0.12,
    shadows: [[12.2, 14.6, 12.3, '#00000f', 0.99], [7, 0.1, 14.4, '#000000', 0.38], [8.7, 8.1, 8.3, '#000000', 0.52]],
    base: S(['#43ffff', '#12fcfd', '#09f2fd', '#08e1fd', '#0ad5fc'], [[3.8, 0.54, '#00a997'], [14.2, 1, '#006f6b'], [15, 0.33, '#00a3ff']], '#e0cfd0', '#360100')},
  white_yellow_accent: {it: false, size: 79.8, tr: 0.11, skew: 0, anim: 'word', stag: 0.13, fade: 0.11, exit: 0.12, s0: 0.99, s1: 1.02, fl: 1.5, rot: 0.12,
    shadows: [[0.9, 7.9, 19.5, '#090b00', 1], [13.3, 13.3, 2.2, '#2a2622', 0.79], [10.6, 6.2, 8.9, '#000000', 0.57]],
    base: S(['#fffefd', '#ffffff', '#ffffff', '#ffffff', '#ffffff'], [[1.1, 0.8, '#ffffff'], [14.3, 0.6, '#ffffff'], [20.8, 0.15, '#ffffff']], '#dcd8d4', '#3f3b66'),
    accent: S(['#fdfc00', '#fefb00', '#fefb00', '#fefc00', '#fefd01'], [[1.1, 1, '#fdf208'], [14.3, 0.9, '#fdf208'], [20.8, 0.2, '#fdf208']], '#dcd8d4', '#3f3b66')},
  money_lime: {it: false, size: 79.8, tr: 0.07, skew: 0, anim: 'pop', stag: 0, fade: 0.05, exit: 0.14, s0: 0.92, s1: 1.06, fl: 1.2, rot: 0.1,
    shadows: [[15.6, 14.9, 20.6, '#002200', 1], [13.3, 13.3, 4.4, '#072700', 1], [3.4, 3.6, 7.6, '#000000', 0.63]],
    base: S(['#fbfd00', '#a1fe00', '#86fd00', '#85fd00', '#78fe00'], [[10.5, 0.8, '#da9a00'], [21.9, 0.97, '#417a00'], [7.8, 0.3, '#14ba00']], '#fefb10', '#01b1a8', ['#e8ff40', '#5ad000', 0.6])},
  checking_orange: {it: true, size: 80.8, tr: 0.1, skew: -0.04, anim: 'type', stag: 0.06, fade: 0.07, exit: 0.06, s0: 1, s1: 1, fl: 1, rot: 0.08,
    shadows: [[-3.4, 1.6, 19.5, '#000300', 1], [13.1, 14.5, 8.2, '#2e0000', 1], [13.3, 10.3, 9.2, '#000000', 0.78]],
    base: S(['#fa7300', '#ff1500', '#ff0e00', '#ff0e00', '#ff0d00'], [[2.8, 0.56, '#ff0000'], [17.8, 1, '#b62600'], [25.5, 0.3, '#ff0000']], '#f5a720', '#752017')},
  aura_crimson: {it: false, size: 83, tr: 0.07, skew: 0, anim: 'slam', stag: 0, fade: 0.08, exit: 0.45, s0: 0.98, s1: 1.05, fl: 7.5, rot: 0.4,
    shadows: [[5.7, 3, 19.5, '#020000', 1], [13.2, 13.8, 4.6, '#340500', 1], [10.2, 8.4, 10.4, '#000000', 0.8]],
    base: S(['#d42c0c', '#dd2206', '#df2105', '#e11500', '#d51200'], [[1.8, 0.48, '#ff0000'], [24.2, 0.49, '#a41700'], [17.1, 0.46, '#fb5300']], '#fc9a72', '#370101', ['#ff6a18', '#520400', 0.55], [0.6, '#570201'])},
  ending_gold: {it: false, size: 79.9, tr: 0.08, skew: 0, anim: 'slam', stag: 0, fade: 0.06, exit: 0.25, s0: 1, s1: 1.05, fl: 7, rot: 0.35,
    shadows: [[28.6, 16.7, 20.2, '#4a0000', 0.89], [12.5, 11.1, 4.8, '#3f0807', 0.84], [-3.8, 0.6, 1, '#000000', 0.18]],
    base: S(['#fffd9a', '#fffd72', '#fffc52'], [[24, 0.82, '#ff2d04'], [31.1, 1, '#ac0000'], [4.5, 0.65, '#ff8814']], '#ffffff', '#ff9610', ['#ffffff', '#fffa14', 0.6])},
};
export const CAPTION_ROT = ['yellow_shine', 'pink_italic', 'cyan_italic', 'white_yellow_accent'];

const rgba = (hex: string, a: number) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.min(1, a).toFixed(3)})`; };
const grad = (stops: string[]) => `linear-gradient(180deg, ${stops.map((c, i) => `${c} ${Math.round((i / (stops.length - 1)) * 100)}%`).join(', ')})`;

// t = seconds since entry, life = total seconds on screen, words = tokens, acc(i) = token i uses accent slot
export const DeagText: React.FC<{st: DS; words: string[]; t: number; life: number; acc?: (i: number) => boolean; sizeMul?: number; wt?: number[]; lite?: boolean}> = ({st, words, t, life, acc = () => false, sizeMul = 1, wt, lite}) => {
  const fs = st.size * K * sizeMul;
  const prog = Math.min(1, t / Math.max(life, 0.01));
  let sc = st.s0 + (st.s1 - st.s0) * prog, ty = 0, sy = 1, blur = 0;
  if (st.anim === 'pop') sc *= interpolate(t, [0, 0.06, 0.14], [0.6, 1.12, 1], clamp);
  if (st.anim === 'slam') { const k = interpolate(t, [0, 0.22], [1, 0], clamp); ty = -50 * k; sy = 1 + 0.5 * k; blur = 6 * k; }
  const op = interpolate(t, [0, st.anim === 'word' || st.anim === 'type' ? 0.001 : st.fade], [0, 1], clamp) * interpolate(t, [life - st.exit, life], [1, 0], clamp);
  const fx = Math.sin(t * 2.1) * st.fl * K, fy = Math.cos(t * 1.7) * st.fl * K, rot = Math.sin(t * 1.3) * st.rot;
  // per-character opacity for word_fade / typewriter
  let ci = 0;
  const tokens = words.map((w, wi) => ({w, wi, chars: w.split('').map((ch) => ({ch, i: ci++}))}));
  const alpha = (wi: number, chi: number) => wt ? interpolate(t - (wt[wi] ?? 0), [0, 0.07], [0, 1], clamp) : st.anim === 'word' ? interpolate(t - wi * st.stag, [0, st.fade], [0, 1], clamp) : st.anim === 'type' ? interpolate(t - chi * st.stag, [0, st.fade], [0, 1], clamp) : 1;
  const font: React.CSSProperties = {fontFamily: st.it ? 'LemonMilkIt' : 'LemonMilk', fontWeight: 700, fontSize: fs, letterSpacing: `${st.tr}em`, lineHeight: 1.18, textTransform: 'uppercase', whiteSpace: 'nowrap'};
  const layer = (kind: 'back' | 'fill' | 'bevel' | 'turb') => tokens.map(({w, wi, chars}) => {
    const sl = acc(wi) && st.accent ? st.accent : st.base;
    const sh = kind === 'back' && lite ? [`0 ${3 * K * 4}px ${5 * K * 4}px rgba(0,0,0,0.75)`, ...sl.glow.slice(1, 2).map(([r, a, c]) => `0 0 ${r * K * 0.7}px ${rgba(c, Math.min(0.55, a * 0.6))}`)].join(', ')
      : kind === 'back' ? [...st.shadows.map(([dx, dy, b, c, a]) => `${dx * K}px ${dy * K}px ${b * K}px ${rgba(c, a)}`), ...sl.glow.map(([r, a, c]) => `0 0 ${r * K}px ${rgba(c, a)}`), ...sl.glow.filter(([, a]) => a > 0.7).map(([r, a, c]) => `0 0 ${r * K * 0.6}px ${rgba(c, a - 0.3)}`), ...sl.glow.slice(1).map(([r, a, c]) => `0 0 ${r * K * 2.2}px ${rgba(c, Math.min(1, a * 0.75))}`) /* user 12-13: stronger text glow */].join(', ') : undefined;
    const ph = t * 4.0;
    const bg = kind === 'fill' ? grad(sl.stops)
      : kind === 'bevel' ? `linear-gradient(160deg, ${rgba(sl.hl, 0.85)} 0%, rgba(0,0,0,0) 32%, rgba(0,0,0,0) 62%, ${rgba(sl.sh, 0.7)} 100%)`
      : sl.turb ? `radial-gradient(circle at ${50 + 40 * Math.sin(ph)}% ${50 + 30 * Math.cos(ph * 1.3)}%, ${sl.turb[0]} 0%, rgba(0,0,0,0) 45%), radial-gradient(circle at ${50 + 40 * Math.cos(ph * 0.8 + 2)}% ${50 + 30 * Math.sin(ph * 1.1)}%, ${sl.turb[1]} 0%, rgba(0,0,0,0) 50%)` : 'none';
    return <span key={wi} style={{marginRight: wi < words.length - 1 ? '0.3em' : 0}}>
      {chars.map(({ch, i}) => <span key={i} style={{opacity: alpha(wi, i), ...(kind === 'back'
        ? {color: sl.stops[Math.floor(sl.stops.length / 2)], textShadow: sh, WebkitTextStroke: lite ? `${2.5 * K * 4}px rgba(0,0,0,0.55)` : sl.stroke ? `${sl.stroke[0] * K * 4}px ${sl.stroke[1]}` : undefined}
        : {backgroundImage: bg, backgroundSize: kind === 'turb' ? `${fs * 2}px ${fs * 1.3}px` : undefined, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', opacity: alpha(wi, i) * (kind === 'turb' ? (sl.turb?.[2] ?? 0) : kind === 'bevel' ? 0.75 : 1)})}}>{ch}</span>)}
    </span>;
  });
  const box: React.CSSProperties = {...font, position: 'absolute', left: 0, right: 0, top: 0, textAlign: 'center'};
  return <div style={{position: 'relative', height: fs * 1.18, opacity: op, transform: `translate(${fx}px, ${fy + ty}px) rotate(${rot}deg) scale(${sc}, ${sc * sy}) skewX(${st.skew * 20}deg)`, filter: blur ? `blur(${blur}px)` : undefined}}>
    {(lite ? ['back', 'fill'] as const : ['back', 'fill', 'bevel', 'turb'] as const).map((k) => <div key={k} style={box}>{layer(k)}</div>)}
  </div>;
};
export const TEXTPRO = DEAG;
