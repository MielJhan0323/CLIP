// Popdarts — user ref 2026-12-04 (vault/05 Campaigns/Popdarts/refs/2026-12-04_user_ref.mp4): white top band with a Title Case
// curiosity title (red key word + emoji), 3:4 footage in the middle, white bottom band "GET POPDARTS FOR CHRISTMAS 🎁" (red/green),
// one-word coloured captions, yellow WATCH THIS pill before the throw, green flash on the hit, meme pops, flash transition.
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {MONT} from '../../e3/bars';
import {FPS, SfxTrack, clamp, pop, sfx} from '../../e3/kit';

type Seg = [file: string, from: number, to: number, rate?: number];
type W = [atMs: number, text: string, color?: string];
type PopCfg = {title: string; emoji: string; segs: Seg[]; cropY: number; words: W[]; watch?: [number, number]; flashes?: number[];
  pops?: [atMs: number, emoji: string, x: number, y: number, size: number, sound: string][]; extra?: [number, string, number][]};

const TOP = 240, VH = 1440; // white band | 1080×1440 footage | white band
const G = '#58EE28', C = '#21F5E6', Y = '#F9FC35', RD = '#FF3B3B';
const f = (ms: number) => Math.round((ms / 1000) * FPS);

export const makePop = (c: PopCfg) => {
  const starts: number[] = []; let acc = 0;
  c.segs.forEach(([, a, b, r]) => { starts.push(acc); acc += ((b - a) * 1000) / (r ?? 1); });
  const total = acc;
  const cuts = starts.slice(1);
  const Comp = () => {
    const o = (useCurrentFrame() * 1000) / FPS;
    const si = starts.findLastIndex((t) => o >= t);
    const inSeg = o - starts[si];
    const fl = (c.flashes ?? []).find((t) => o >= t && o < t + 420);
    const wf = cuts.find((t) => o >= t - 60 && o < t + 140); // white flash on every cut
    const scale = 1 + 0.05 * Math.max(0, 1 - inSeg / 220) + 0.035 * Math.min(1, inSeg / 4000);
    const wi = c.words.findLastIndex(([t]) => o >= t);
    const w = wi >= 0 && o < (c.words[wi + 1]?.[0] ?? Infinity) && o < c.words[wi][0] + 700 ? c.words[wi] : undefined;
    return <AbsoluteFill style={{background: 'white'}}>
      <div style={{position: 'absolute', left: 0, top: TOP, width: 1080, height: VH, overflow: 'hidden', background: '#000'}}>
        <AbsoluteFill style={{transform: `scale(${scale})`, transformOrigin: '50% 55%'}}>
          {c.segs.map(([file, a, b, r], i) => <Sequence key={i} from={f(starts[i])} durationInFrames={Math.max(1, f(starts[i] + ((b - a) * 1000) / (r ?? 1)) - f(starts[i]))}>
            <div style={{position: 'absolute', left: 0, top: -c.cropY, width: 1080, height: 1920}}>
              <OffthreadVideo src={staticFile(file)} trimBefore={Math.round(a * FPS)} playbackRate={r ?? 1} muted={(r ?? 1) < 1} style={{width: '100%', height: '100%'}} /></div>
          </Sequence>)}
        </AbsoluteFill>
        {fl !== undefined && <AbsoluteFill style={{background: 'rgba(80,255,60,0.55)', mixBlendMode: 'color', opacity: interpolate(o - fl, [0, 80, 420], [1, 1, 0], clamp)}} />}
        {wf !== undefined && <AbsoluteFill style={{background: 'white', opacity: interpolate(Math.abs(o - wf), [0, 140], [0.85, 0], clamp)}} />}
        {c.watch && o >= c.watch[0] && o < c.watch[1] && <div style={{position: 'absolute', left: 0, right: 0, top: 40, display: 'flex', justifyContent: 'center'}}>
          <div style={{background: Y, color: '#111', fontFamily: MONT, fontWeight: 900, fontSize: 46, padding: '8px 26px', borderRadius: 8, transform: `scale(${Math.min(1, pop(o, c.watch[0]))})`}}>WATCH THIS</div></div>}
        {(c.pops ?? []).map(([t, e, x, y, s], i) => o >= t && o < t + 1100 ? <Img key={i} src={staticFile(`emoji-ios/${e}.png`)} style={{position: 'absolute', left: x, top: y, width: s, height: s,
          transform: `scale(${Math.min(1.1, pop(o, t, 12, 220))}) rotate(${Math.sin((o - t) / 90) * 6}deg)`, opacity: Math.min(1, (t + 1100 - o) / 150), filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.5))'}} /> : null)}
        {w && <div style={{position: 'absolute', left: 0, right: 0, top: 940, textAlign: 'center'}}>
          <span style={{display: 'inline-block', fontFamily: MONT, fontWeight: 900, fontSize: 92, color: w[2] ?? 'white', WebkitTextStroke: '9px #111', paintOrder: 'stroke fill',
            textShadow: '0 6px 16px rgba(0,0,0,0.6)', transform: `scale(${Math.min(1, pop(o, w[0], 12, 180))})`}}>{w[1]}</span></div>}
      </div>
      {/* top title */}
      <div style={{position: 'absolute', left: 30, right: 30, top: 0, height: TOP, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 62, lineHeight: '72px', color: '#111', textAlign: 'center'}}>
          {c.title.split(/(\[[^\]]+\])/g).filter(Boolean).map((p, i) => p.startsWith('[') ? <span key={i} style={{color: RD}}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>)}
          <Img src={staticFile(`emoji-ios/${c.emoji}.png`)} style={{width: 60, height: 60, marginLeft: 10, verticalAlign: '-8px'}} /></div></div>
      {/* required CTA — held the whole clip, under the footage */}
      <div style={{position: 'absolute', left: 0, right: 0, top: TOP + VH, height: 1920 - TOP - VH, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 54, color: '#111', letterSpacing: 0.5, whiteSpace: 'nowrap', transform: `scale(${1 + 0.03 * Math.max(0, Math.sin((o / 2000) * Math.PI * 2)) ** 6})`}}>
          GET <span style={{color: '#E3161B'}}>POPDARTS</span> FOR <span style={{color: '#16A34A'}}>CHRISTMAS</span>
          <Img src={staticFile('emoji-ios/1f381.png')} style={{width: 56, height: 56, marginLeft: 10, verticalAlign: '-8px'}} /></div></div>
      <div style={{position: 'absolute', left: 0, top: TOP + VH - 8, width: 1080 * Math.min(1, o / total), height: 8, background: Y}} />
      <SfxTrack list={[sfx('fast-whoosh', 0, 0.35, 400), ...cuts.map((t) => sfx('mg-whoosh', t - 120, 0.3, 450)),
        ...(c.pops ?? []).map(([t, , , , , s]) => sfx(s, t, 0.45, 1500)), ...(c.extra ?? []).map(([t, s, v]) => sfx(s, t, v, 1800)),
        ...(c.watch ? [sfx('jv2-pop-button', c.watch[0], 0.3, 300)] : [])]} />
    </AbsoluteFill>;
  };
  return {Comp, total};
};

// 1) reel 2: $25,000 throw → T-nobber → shirt rip. Out-time map: src s in seg0 = s·1000; replay 7600–10489; seg2 src s = 10489 + (s−7.6)·1000
const R2 = 'popd/wcw_reel2.mp4';
const B = (s: number) => 10489 + (s - 7.6) * 1000;
export const PD_RIP = makePop({title: 'One Throw Made Him [Rip His Shirt]', emoji: '1f480', cropY: 380,
  segs: [[R2, 0, 7.6], [R2, 5.9, 7.2, 0.45], [R2, 7.6, 14.4]],
  watch: [2600, 6300], flashes: [6550, B(9.25)],
  words: [[250, 'ONE'], [550, 'THROW'], [850, 'FOR'], [1150, '$25,000', G], [2700, 'WATCH'], [3000, 'HIS', 'white'], [3300, 'AIM', Y],
    [5000, 'LOCKED'], [5350, 'IN', C], [6550, 'T-NOBBER!', G], [7000, '+10', C], [7700, 'AGAIN', Y], [8300, 'SLOW', 'white'], [8650, 'MO', C],
    [10600, 'THE'], [10900, 'CROWD', G], [11250, 'WENT'], [11550, 'CRAZY', Y], [B(9.3), 'NO'], [B(9.6), 'WAY', RD], [B(11.2), 'POPDARTS', G], [B(11.7), 'HYPE', Y],
    [B(13.0), 'WOULD'], [B(13.3), 'YOU?', Y]],
  pops: [[6600, '1f4e3', 700, 700, 300, 'air-horn'], [B(9.35), '1f631', 80, 560, 280, 'vine-boom']],
  extra: [[6550, 'crowd-cheer', 0.4]]});
export const PdRip = PD_RIP.Comp;
