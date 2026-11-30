// Opening graphs (user 2026-11-29: "diagrams in the start too like the one redemption in references where the diagram is a graph …
// not for all but sometimes when cool things are in the beginning people stay because they think it's a high quality video").
// Drawn inside the board (1080 × BOX_H, camera in the top-right corner); the typed hook stays on top, so graphs live in y 380–1000.
import {Img, staticFile} from 'remotion';
import {MONT} from '../e3/bars';
import {pop} from '../e3/kit';

const ease3 = (x: number) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 3;
const AXIS = '#222', GRID = '#d6d0c4';

// line graph: points [label, value, valueText]; the line draws itself, the last point pops with its label
export const LineGraph = ({o, a, title, pts, max, color = '#E8261F'}: {o: number; a: number; title: string; pts: [string, number, string][]; max: number; color?: string}) => {
  const x0 = 140, x1 = 960, y0 = 960, y1 = 540, p = ease3((o - a) / 1300);
  const X = (i: number) => x0 + 40 + ((x1 - x0 - 80) * i) / (pts.length - 1), Y = (v: number) => y0 - ((y0 - y1) * v) / max;
  const d = pts.map(([, v], i) => `${i ? 'L' : 'M'}${X(i)},${Y(v)}`).join(' ');
  const len = pts.reduce((s, _, i) => (i ? s + Math.hypot(X(i) - X(i - 1), Y(pts[i][1]) - Y(pts[i - 1][1])) : 0), 0);
  return <>
    <div style={{position: 'absolute', left: 60, top: 360, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: '#111'}}>{title}</div>
    <svg width={1080} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {[0.25, 0.5, 0.75, 1].map((k) => <line key={k} x1={x0} x2={x1} y1={Y(max * k)} y2={Y(max * k)} stroke={GRID} strokeWidth={3} strokeDasharray="10 10" />)}
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AXIS} strokeWidth={7} strokeLinecap="round" />
      <line x1={x0} y1={y0} x2={x0} y2={y1 - 30} stroke={AXIS} strokeWidth={7} strokeLinecap="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
      {pts.map(([, v], i) => (p >= i / (pts.length - 1) - 0.001 ? <circle key={i} cx={X(i)} cy={Y(v)} r={18 * Math.min(1, pop(o, a + i * 1300 / (pts.length - 1), 11, 220))} fill={i ? color : '#1f8f12'} stroke="white" strokeWidth={5} /> : null))}
    </svg>
    {pts.map(([lab, v, txt], i) => <div key={i}>
      <div style={{position: 'absolute', left: X(i) - 120, width: 240, top: y0 + 18, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 34, color: '#444'}}>{lab}</div>
      {p >= i / (pts.length - 1) - 0.001 && <div style={{position: 'absolute', left: X(i) - 170, width: 340, top: Y(v) - 92, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 50,
        color: i ? color : '#1f8f12', WebkitTextStroke: '5px white', paintOrder: 'stroke fill', transform: `scale(${Math.min(1, pop(o, a + i * 1300 / (pts.length - 1), 11, 240))})`}}>{txt}</div>}
    </div>)}
  </>;
};

// bar graph: bars [label, value, valueText, color]; bars grow one after another
export const BarGraph = ({o, a, title, bars, max}: {o: number; a: number; title: string; bars: [string, number, string, string][]; max: number}) => {
  const base = 960, top = 560, w = 260, gap = (1080 - bars.length * w) / (bars.length + 1);
  return <>
    <div style={{position: 'absolute', left: 60, top: 360, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: '#111'}}>{title}</div>
    <div style={{position: 'absolute', left: 80, right: 80, top: base, height: 7, background: AXIS, borderRadius: 4}} />
    {bars.map(([lab, v, txt, col], i) => { const p = ease3((o - a - i * 450) / 700), h = Math.max(10, (base - top) * (v / max) * p);
      return <div key={i}>
        <div style={{position: 'absolute', left: gap + i * (w + gap), width: w, top: base - h, height: h, background: col, borderRadius: '18px 18px 0 0'}} />
        <div style={{position: 'absolute', left: gap + i * (w + gap) - 60, width: w + 120, top: base + 20, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 36, color: '#333'}}>{lab}</div>
        {p > 0.6 && <div style={{position: 'absolute', left: gap + i * (w + gap) - 80, width: w + 160, top: base - h - 78, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 52, color: col,
          WebkitTextStroke: '5px white', paintOrder: 'stroke fill', transform: `scale(${Math.min(1, pop(o, a + i * 450 + 420, 11, 240))})`}}>{txt}</div>}
      </div>; })}
  </>;
};
export const GraphIcon = ({e, x, y, s = 80}: {e: string; x: number; y: number; s?: number}) => <Img src={staticFile(`emoji-ios/${e}.png`)} style={{position: 'absolute', left: x, top: y, width: s, height: s}} />;

// ---- formal OVERLAY graphs (user 2026-11-30: "more formal rather than goofy … the graph is the main focus, the video can be seen",
// ref: the viral "$20,000 card lose 97%" short): drawn straight over the dimmed video, thin lines, clean white labels, no board/PiP.
const LBL = {fontFamily: MONT, fontWeight: 800, textShadow: '0 2px 10px rgba(0,0,0,0.7)'} as const;
export const OverlayDrop = ({o, a, title, from, to}: {o: number; a: number; title: string; from: [string, string]; to: [string, string]}) => {
  const p1 = ease3((o - a) / 600), p2 = ease3((o - a - 650) / 800);
  const sx = 110, mx = 560, ex = 900, sy = 330, ey = 760;
  const L1 = mx - sx, L2 = Math.hypot(ex - mx, ey - sy);
  return <>
    <div style={{...LBL, position: 'absolute', left: 110, top: 190, fontSize: 32, color: 'rgba(255,255,255,0.85)', letterSpacing: 2}}>{title}</div>
    <svg width={1080} height={1077} style={{position: 'absolute', left: 0, top: 0}}>
      <line x1={sx} y1={sy} x2={sx + L1 * p1} y2={sy} stroke="#7CFC00" strokeWidth={7} strokeLinecap="round" />
      {p2 > 0 && <path d={`M${mx},${sy} C${mx + 120},${sy + 20} ${mx + 140},${sy + 120} ${(mx + ex) / 2},${(sy + ey) / 2} S${ex - 60},${ey - 20} ${ex},${ey}`} fill="none" stroke="#FF3B30" strokeWidth={7}
        strokeLinecap="round" strokeDasharray={L2 * 1.15} strokeDashoffset={L2 * 1.15 * (1 - p2)} />}
    </svg>
    <div style={{...LBL, position: 'absolute', left: sx - 6, top: sy - 84, fontSize: 64, color: '#7CFC00', opacity: Math.min(1, (o - a) / 200)}}>{from[1]}</div>
    <div style={{...LBL, position: 'absolute', left: sx, top: sy + 22, fontSize: 28, color: 'rgba(255,255,255,0.8)'}}>{from[0]}</div>
    {p2 > 0.95 && <><div style={{...LBL, position: 'absolute', left: ex - 170, top: ey + 18, width: 260, textAlign: 'right', fontSize: 64, color: '#FF3B30', transform: `scale(${Math.min(1, pop(o, a + 1450, 11, 240))})`, transformOrigin: '100% 0'}}>{to[1]}</div>
      <div style={{...LBL, position: 'absolute', left: ex - 170, top: ey + 96, width: 260, textAlign: 'right', fontSize: 28, color: 'rgba(255,255,255,0.8)'}}>{to[0]}</div></>}
  </>;
};
export const OverlayBars = ({o, a, title, bars, max}: {o: number; a: number; title: string; bars: [string, number, string, string][]; max: number}) => {
  const base = 820, top = 330, w = 150, gap = 170, x0 = (1080 - bars.length * w - (bars.length - 1) * gap) / 2;
  return <>
    <div style={{...LBL, position: 'absolute', left: 110, top: 190, fontSize: 32, color: 'rgba(255,255,255,0.85)', letterSpacing: 2}}>{title}</div>
    <div style={{position: 'absolute', left: 110, right: 110, top: base, height: 3, background: 'rgba(255,255,255,0.7)'}} />
    {bars.map(([lab, v, txt, col], i) => { const p = ease3((o - a - i * 500) / 800), h = Math.max(4, (base - top) * (v / max) * p), x = x0 + i * (w + gap);
      return <div key={i}>
        <div style={{position: 'absolute', left: x, width: w, top: base - h, height: h, background: col, opacity: 0.9}} />
        <div style={{...LBL, position: 'absolute', left: x - 90, width: w + 180, top: base + 16, textAlign: 'center', fontSize: 28, color: 'rgba(255,255,255,0.85)', letterSpacing: 1}}>{lab}</div>
        {p > 0.7 && <div style={{...LBL, position: 'absolute', left: x - 120, width: w + 240, top: base - h - 76, textAlign: 'center', fontSize: 56, color: col}}>{txt}</div>}
      </div>; })}
  </>;
};
