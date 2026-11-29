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
