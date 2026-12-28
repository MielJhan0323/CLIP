// 12-28 user ref "Delivery-Fee.mp4": phrase captions that BUILD word by word.
// The whole phrase is laid out (centred) up front; each word appears in place on its spoken frame with a
// ~2-frame fade (no slide, no bounce). LEMON MILK caps, wide tracking, per-word colour rotation
// cyan (light-to-deep gradient) / white / yellow (gradient + faint glow), soft dark blur shadow. Wraps to 2 lines.
import React from 'react';
import {interpolate} from 'remotion';

export type PW = {t: string; o: number; e?: number};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const COLS: React.CSSProperties[] = [
  {backgroundImage: 'linear-gradient(180deg, #d6ffff 0%, #5ae6ff 45%, #12b8ec 100%)'},
  {backgroundImage: 'linear-gradient(180deg, #ffffff 0%, #f1f1f1 100%)'},
  {backgroundImage: 'linear-gradient(180deg, #fff9b0 0%, #ffe53a 50%, #ffc400 100%)'},
];
const GLOW = [
  'drop-shadow(0 0 9px rgba(0,0,0,.85)) drop-shadow(0 4px 5px rgba(0,0,0,.7))',
  'drop-shadow(0 0 9px rgba(0,0,0,.85)) drop-shadow(0 4px 5px rgba(0,0,0,.7))',
  'drop-shadow(0 0 6px rgba(255,214,0,.45)) drop-shadow(0 0 10px rgba(0,0,0,.8)) drop-shadow(0 4px 5px rgba(0,0,0,.7))',
];

export const buildPhrases = (ws: PW[], total: number, maxWords = 4) => {
  const out: {w: (PW & {i: number})[]; a: number; b: number}[] = [];
  ws.forEach((w, i) => {
    const l = out[out.length - 1]; const p = ws[i - 1];
    const gap = p ? w.o - (p.e ?? p.o + 0.25) : 9;
    const chars = l ? l.w.reduce((n, x) => n + x.t.length + 1, 0) + w.t.length : 0;
    if (l && l.w.length < maxWords && gap < 0.5 && chars <= 22 && !/[.?!]$/.test(p.t)) l.w.push({...w, i});
    else out.push({w: [{...w, i}], a: w.o, b: 0});
  });
  out.forEach((p, k) => (p.b = Math.min(out[k + 1]?.a ?? total, (p.w[p.w.length - 1].e ?? p.w[p.w.length - 1].o + 0.3) + 0.9)));
  return out;
};

export const PhraseCaps: React.FC<{phrases: ReturnType<typeof buildPhrases>; o: number; top: number; size?: number}> = ({phrases, o, top, size = 64}) => {
  const p = phrases.find((x) => o >= x.a && o < x.b);
  if (!p) return null;
  return <div style={{position: 'absolute', left: 70, right: 70, top, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: size * 0.32, rowGap: 0,
    fontFamily: 'LemonMilk', fontWeight: 700, fontSize: size, letterSpacing: '0.06em', lineHeight: 1.12, textTransform: 'uppercase'}}>
    {p.w.map((w) => {
      const txt = w.t.replace(/[^A-Za-z0-9$%'?!\-]/g, '').replace(/^-+|-+$/g, '');
      if (!txt) return null;
      // 12-28 user: thicker outline, heavier shadow, each word fades in AND zooms (1.35 -> 1, 0.15 s, slight overshoot)
      const e = o - w.o;
      const op = interpolate(e, [0, 0.06], [0, 1], clamp);
      const sc = interpolate(e, [0, 0.1, 0.16], [1.35, 0.96, 1], clamp);
      const ci = w.i % 3;
      return <span key={w.i} style={{position: 'relative', display: 'inline-block', opacity: op, transform: `scale(${sc})`, transformOrigin: '50% 60%'}}>
        <span style={{position: 'absolute', inset: 0, color: '#000', WebkitTextStroke: `${Math.round(size * 0.23)}px #000`, paintOrder: 'stroke fill',
          filter: 'drop-shadow(0 7px 0 rgba(0,0,0,.95)) drop-shadow(0 0 16px rgba(0,0,0,.85))'}}>{txt}</span>
        <span style={{position: 'relative', ...COLS[ci], WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', WebkitTextFillColor: 'transparent',
          filter: ci === 2 ? 'drop-shadow(0 0 6px rgba(255,214,0,.5))' : 'none'}}>{txt}</span>
      </span>;
    })}
  </div>;
};
