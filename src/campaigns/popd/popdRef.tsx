// Popdarts — user ref 2026-12-04 (vault/05 Campaigns/Popdarts/refs/2026-12-04_user_ref.mp4): white top band with a Title Case
// curiosity title (red key word + emoji), 3:4 footage in the middle, white bottom band "GET POPDARTS FOR CHRISTMAS 🎁" (red/green),
// one-word coloured captions, yellow WATCH THIS pill before the throw, green flash on the hit, meme pops, flash transition.
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {MONT} from '../../e3/bars';
import {FPS, SfxTrack, clamp, pop, sfx} from '../../e3/kit';

type Seg = [file: string, from: number, to: number, rate?: number, x?: number]; // x: 16:9 sources — horizontal centre (0–1) of the 3:4 crop
import {musicGain} from '../../jorho/clips';
type W = [atMs: number, text: string, color?: string];
type PopCfg = {title: string; emoji: string; segs: Seg[]; cropY: number; words: W[]; watch?: [number, number]; flashes?: number[];
  pops?: [atMs: number, emoji: string, x: number, y: number, size: number, sound: string][]; extra?: [number, string, number][];
  wide?: boolean; zoom?: number; full?: boolean; acts?: [atMs: number, text: string, color?: string][]; music?: string; wait?: [number, number]; reveal?: [number, string, string]; endQ?: string; hook?: string;
  pan?: [srcS: number, cx: number][]; ring?: [srcA: number, srcB: number, x: number, y: number][];
  pov?: string; red?: number[]; tag?: string}; // v3 ref (user 12-07): POV title held all clip, RED tint on the release, GREEN (flashes) on the stick, stage tag bottom-right // pan: crop centre keyframes by source time (gameplay → board, talk → speakers); ring: red circle on the dart target

const TOP = 240, VH = 1440; // white band | 1080×1440 footage | white band
const G = '#58EE28', C = '#21F5E6', Y = '#F9FC35', RD = '#FF3B3B';
const f = (ms: number) => Math.round((ms / 1000) * FPS);

const Typed = ({o, a, b, text, y = 60, size = 66}: {o: number; a: number; b: number; text: string; y?: number; size?: number}) => {
  if (o < a || o >= b) return null;
  const chars = [...text], n = Math.min(chars.length, Math.ceil((o - a) / 45));
  return <div style={{position: 'absolute', left: 30, right: 30, top: y, textAlign: 'center', fontFamily: MONT, fontWeight: 800, fontStyle: 'normal', fontSize: size, color: 'white',
    textShadow: '0 0 16px rgba(255,255,255,0.5), 0 4px 10px rgba(0,0,0,0.85)', opacity: Math.min(1, (b - o) / 140)}}>{chars.slice(0, n).join('')}</div>;
};
// source-time → out-time for a seg list (first normal-speed seg holding the time)
const outMap = (segs: Seg[]) => (file: string, s: number) => {
  let acc = 0;
  for (const [fl, a, b, r] of segs) { if (fl === file && s >= a && s < b && (r ?? 1) === 1) return acc + (s - a) * 1000; acc += ((b - a) * 1000) / (r ?? 1); }
  return -1;
};
// one-word captions straight from a word-level transcript (only the normal-speed parts; slow-mo is muted)
type TW = {text: string; startMs: number};
const autoWords = (segs: Seg[], file: string, tw: TW[], colors: Record<string, string>, skip: [number, number][] = []): W[] => {
  const m = outMap(segs);
  return tw.flatMap((w) => {
    const s = w.startMs / 1000, t = m(file, s);
    if (t < 0 || skip.some(([a, b]) => s >= a && s < b)) return [];
    const txt = w.text.replace(/[.,?!]+$/g, '').toUpperCase();
    return txt ? [[t, txt, colors[txt]] as W] : [];
  });
};

export const makePop = (c: PopCfg) => {
  const starts: number[] = []; let acc = 0;
  c.segs.forEach(([, a, b, r]) => { starts.push(acc); acc += ((b - a) * 1000) / (r ?? 1); });
  const total = acc;
  const cuts = starts.slice(1).filter((_, i) => (c.segs[i + 1][3] ?? 1) >= 0.2); // no flash into a freeze
  const eq = c.full ? total - 2600 : Math.max(total - 2900, (c.reveal?.[0] ?? 0) + 800);
  const Comp = () => {
    const o = (useCurrentFrame() * 1000) / FPS;
    const si = starts.findLastIndex((t) => o >= t);
    const inSeg = o - starts[si];
    const fl = (c.flashes ?? []).find((t) => o >= t && o < t + 420);
    const wf = cuts.find((t) => o >= t - 60 && o < t + 140); // white flash on every cut
    const scale = (1 + 0.05 * Math.max(0, 1 - inSeg / 220) + 0.035 * Math.min(1, inSeg / 4000)) * (c.full && Math.floor(inSeg / 2000) % 2 ? 1.06 : 1); // Layer 1: 1.00→1.06 step every 2 s
    // v2 (user 2026-12-05 refs): full-frame footage, small text, SFX only supporting; punch-in zoom on the hits
    const F = !!c.full, BT = F ? 0 : TOP, BH = F ? 1920 : VH, K = F ? 0.4 : 1;
    const ph = (c.flashes ?? []).reduce((m, t) => o >= t && o < t + 500 ? Math.max(m, 0.12 * (1 - (o - t) / 500) ** 2) : m, 0);
    const act = (c.acts ?? []).find(([t], i, A) => o >= t && o < Math.min(t + 1400, A[i + 1]?.[0] ?? Infinity));
    const wi = c.words.findLastIndex(([t]) => o >= t);
    const w = wi >= 0 && o < (c.words[wi + 1]?.[0] ?? Infinity) && o < c.words[wi][0] + 700 ? c.words[wi] : undefined;
    const srcAt = (i: number) => c.segs[i][1] + ((o - starts[i]) * (c.segs[i][3] ?? 1)) / 1000;
    const cxAt = (i: number) => { const P = c.pan, t = srcAt(i); if (!P?.length) return c.segs[i][4] ?? 0.5;
      const k = P.findLastIndex(([s]) => s <= t); if (k < 0) return P[0][1]; if (k >= P.length - 1) return P[k][1];
      const [s0, x0] = P[k], [s1, x1] = P[k + 1]; return s1 - s0 < 0.05 ? x0 : x0 + (x1 - x0) * Math.min(1, (t - s0) / (s1 - s0)); };
    const cropL = (cx: number) => Math.max(1080 - BH * 16 / 9, Math.min(0, 540 - cx * BH * 16 / 9));
    const sx = Math.max(0, starts.findLastIndex((t) => o >= t)), rg = (c.ring ?? []).find(([a, b]) => srcAt(sx) >= a && srcAt(sx) < b);
    return <AbsoluteFill style={{background: 'white'}}>
      <div style={{position: 'absolute', left: 0, top: BT, width: 1080, height: BH, overflow: 'hidden', background: '#000'}}>
        <AbsoluteFill style={{transform: `scale(${(scale + ph) * (c.zoom ?? 1)})`, transformOrigin: '50% 55%'}}>
          {c.segs.map(([file, a, b, r], i) => <Sequence key={i} from={f(starts[i])} durationInFrames={Math.max(1, f(starts[i] + ((b - a) * 1000) / (r ?? 1)) - f(starts[i]))}>
            <div style={c.wide ? {position: 'absolute', top: 0, height: BH, width: BH * 16 / 9, left: cropL(cxAt(i))}
              : {position: 'absolute', left: 0, top: F ? 0 : -c.cropY, width: 1080, height: 1920}}>
              <OffthreadVideo src={staticFile(file)} trimBefore={Math.round(a * FPS)} playbackRate={r ?? 1} muted={(r ?? 1) < 1} style={{width: '100%', height: '100%'}} /></div>
          </Sequence>)}
          {rg && <div style={{position: 'absolute', left: cropL(cxAt(sx)) + rg[2] * BH * 16 / 9 - 90, top: rg[3] * BH - 90, width: 180, height: 180, borderRadius: '50%', border: '9px solid #E8261F',
            boxShadow: '0 0 18px rgba(232,38,31,0.8)', transform: `scale(${Math.min(1, 0.4 + (srcAt(sx) - rg[0]) * 4)})`}} />}
        </AbsoluteFill>
        {fl !== undefined && <AbsoluteFill style={{background: 'rgba(80,255,60,0.55)', mixBlendMode: 'color', opacity: interpolate(o - fl, [0, 80, 420], [1, 1, 0], clamp)}} />}
        {(c.red ?? []).map((t, i) => o >= t && o < t + 420 ? <AbsoluteFill key={'r' + i} style={{background: 'rgba(255,40,40,0.6)', mixBlendMode: 'color', opacity: interpolate(o - t, [0, 80, 420], [1, 1, 0], clamp)}} /> : null)}
        {wf !== undefined && !F && <AbsoluteFill style={{background: 'white', opacity: interpolate(Math.abs(o - wf), [0, 140], [F ? 0.5 : 0.85, 0], clamp)}} />}
        {c.watch && o >= c.watch[0] && o < c.watch[1] && <div style={{position: 'absolute', left: 0, right: 0, top: 40, display: 'flex', justifyContent: 'center'}}>
          <div style={{background: Y, color: '#111', fontFamily: MONT, fontWeight: 900, fontSize: 46, padding: '8px 26px', borderRadius: 8, transform: `scale(${Math.min(1, pop(o, c.watch[0]))})`}}>WATCH THIS</div></div>}
        {(c.pops ?? []).map(([t, e, x, y, s], i) => o >= t && o < t + 1100 ? <Img key={i} src={staticFile(`emoji-ios/${e}.png`)} style={{position: 'absolute', left: x, top: y, width: s, height: s,
          transform: `scale(${Math.min(1.1, pop(o, t, 12, 220))}) rotate(${Math.sin((o - t) / 90) * 6}deg)`, opacity: Math.min(1, (t + 1100 - o) / 150), filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.5))'}} /> : null)}
        {act && <div style={{position: 'absolute', left: 40, right: 40, top: F ? 520 : 560, textAlign: 'center'}}>
          <span style={{display: 'inline-block', fontFamily: MONT, fontWeight: 900, fontSize: F ? 58 : 70, color: act[2] ?? 'white', WebkitTextStroke: '7px #111', paintOrder: 'stroke fill',
            textShadow: '0 4px 12px rgba(0,0,0,0.6)', transform: `scale(${Math.min(1, pop(o, act[0], 12, 160))})`}}>{act[1]}</span></div>}
        {w && !act && <div style={{position: 'absolute', left: 0, right: 0, top: F ? 1250 : 940, textAlign: 'center'}}>
          <span style={{display: 'inline-block', fontFamily: MONT, fontWeight: 900, fontSize: F ? 58 : 92, color: w[2] ?? 'white', WebkitTextStroke: F ? '7px #111' : '9px #111', paintOrder: 'stroke fill',
            textShadow: '0 6px 16px rgba(0,0,0,0.6)', transform: `scale(${F ? 0.85 + 0.15 * Math.min(1, pop(o, w[0], 12, 180)) : Math.min(1, pop(o, w[0], 12, 180))})`}}>{w[1]}</span></div>}
        {c.hook && o < 2600 && <Typed o={o} a={0} b={2600} text={c.hook} y={F ? 330 : 60} size={F ? 56 : 66} />}
        {c.wait && <Typed o={o} a={c.wait[0]} b={c.wait[1]} text={'WAIT FOR IT\u2026 \u{1F480}'} y={F ? 330 : 60} size={F ? 52 : 66} />}
        {c.reveal && o >= c.reveal[0] && o < c.reveal[0] + 2200 && <div style={{position: 'absolute', left: 0, right: 0, top: F ? 1440 : 330, display: 'flex', justifyContent: 'center'}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: F ? 56 : 104, color: 'white', background: c.reveal[2], padding: '6px 34px', borderRadius: 14, border: '7px solid white',
            boxShadow: '0 12px 40px rgba(0,0,0,0.55)', transform: `scale(${Math.min(1.15, pop(o, c.reveal[0], 12, 200))})`, opacity: Math.min(1, (c.reveal[0] + 2200 - o) / 200)}}>{c.reveal[1]}</div></div>}
        {c.endQ && <Typed o={o} a={eq} b={total + 100} text={c.endQ} y={F ? 330 : 60} size={F ? 52 : 66} />}
        {c.endQ && o >= eq + 600 && <div style={{position: 'absolute', left: 0, right: 0, top: F ? 410 : 190, display: 'flex', justifyContent: 'center'}}>
          <div style={{background: RD, color: 'white', fontFamily: MONT, fontWeight: 900, fontSize: F ? 34 : 44, padding: '8px 26px', borderRadius: 10, transform: `scale(${Math.min(1, pop(o, eq + 600))})`}}>LIKE + SUBSCRIBE FOR MORE</div></div>}
      </div>
      {c.music && <Audio src={staticFile(`music/${c.music}`)} volume={(fr) => musicGain(c.music!) * Math.min(1, fr / 9, (f(total) - fr) / 24)} />}
      {F ? <>
        {c.pov && <div style={{position: 'absolute', left: 40, right: 40, top: 130, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 54, lineHeight: '62px', color: C,
          WebkitTextStroke: '8px #0B1A2A', paintOrder: 'stroke fill', textShadow: '0 4px 14px rgba(0,0,0,0.7)', textTransform: 'uppercase'}}>
          {c.pov.split(/(\[[^\]]+\])/g).filter(Boolean).map((p, i) => p.startsWith('[') ? <span key={i} style={{color: G}}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>)}</div>}
        {c.tag && <div style={{position: 'absolute', right: 34, top: 1770, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: 'white', background: 'rgba(20,20,20,0.85)', padding: '4px 14px', borderRadius: 4}}>{c.tag}</div>}
        {!c.pov && c.title && <div style={{position: 'absolute', left: 40, right: 40, top: 150, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 50, lineHeight: '60px', color: 'white',
          WebkitTextStroke: '8px #111', paintOrder: 'stroke fill', textShadow: '0 4px 14px rgba(0,0,0,0.7)', textTransform: 'uppercase'}}>
          {c.title.split(/(\[[^\]]+\])/g).filter(Boolean).map((p, i) => p.startsWith('[') ? <span key={i} style={{color: G}}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>)}
          <Img src={staticFile(`emoji-ios/${c.emoji}.png`)} style={{width: 50, height: 50, marginLeft: 8, verticalAlign: '-6px'}} /></div>}
        <div style={{position: 'absolute', right: 30, top: 66, fontFamily: MONT, fontWeight: 900, fontSize: 26, color: 'white', background: 'rgba(22,163,74,0.85)', padding: '4px 12px', borderRadius: 6}}>
          GIVE THE GIFT OF POPDARTS <Img src={staticFile('emoji-ios/1f3af.png')} style={{width: 26, height: 26, verticalAlign: '-5px'}} /></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1690, display: 'flex', justifyContent: 'center'}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 36, color: 'white', background: 'rgba(0,0,0,0.55)', padding: '6px 20px', borderRadius: 8, whiteSpace: 'nowrap'}}>
            GET <span style={{color: '#FF3B3B'}}>POPDARTS</span> FOR <span style={{color: '#3BE06A'}}>CHRISTMAS</span>
            <Img src={staticFile('emoji-ios/1f381.png')} style={{width: 38, height: 38, marginLeft: 8, verticalAlign: '-6px'}} /></div></div>
      </> : <>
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
      </>}
      {/* progress bar removed 2026-12-06 (user: looks AI) */}
      <SfxTrack list={F ? (c.extra ?? []).map(([t, s, v]) => sfx(s, t, v, 2500)) : [sfx('fast-whoosh', 0, 0.35 * K, 400), ...cuts.map((t) => sfx('mg-whoosh', t - 120, 0.3 * K, 450)),
        ...(c.pops ?? []).map(([t, , , , , s]) => sfx(s, t, 0.45 * K, 1500)), ...(c.extra ?? []).map(([t, s, v]) => sfx(s, t, v * K, 1800)),
        ...(c.watch ? [sfx('jv2-pop-button', c.watch[0], 0.3 * K, 300)] : []), ...(c.wait ? [sfx('jv2-pop-button', c.wait[0], 0.25 * K, 300)] : []),
        ...(c.reveal ? [sfx(F ? 'ding' : 'vine-boom', c.reveal[0], 0.45 * K, 1500)] : [])]} />
    </AbsoluteFill>;
  };
  return {Comp, total};
};

// 1) reel 2: $25,000 throw → T-nobber → shirt rip. Out-time map: src s in seg0 = s·1000; replay 7600–10489; seg2 src s = 10489 + (s−7.6)·1000
const R2 = 'popd/wcw_reel2.mp4';
const B = (s: number) => (s - 4.6) * 1000;
export const PD_RIP = makePop({title: '', emoji: '1f480', cropY: 380,
  segs: [[R2, 4.6, 11.6]],
  flashes: [B(6.55), B(9.25)], endQ: 'Would you rip your shirt?', words: [], acts: [[B(5.6), '*THROWS*']],
  full: true,
  extra: [[B(6.55), 'g-correct-sfx', 0.35], [B(9.3), 'fahhh', 0.4]], music: 'funk-sigilo.mp3'});
export const PdRip = PD_RIP.Comp;

// ===== West Coast Wildcard 5-min cut (16:9): funny moments with a real story (user 2026-12-05: "prioritize the clips that are funny and have actual meat")
import TW5 from '../../plans/data/popd_wcw5.words.json';
const V = 'popd/wcw_5min.mp4';
const KEY: Record<string, string> = {WIGGLE: G, KNOBBER: G, 'T': G, PURPOSE: Y, DEFINITELY: Y, ACCIDENT: C, '$10': G, ',000': G, CHAMPION: Y, INSANE: RD, UNBELIEVABLE: G,
  INTIMIDATED: RD, BEAT: Y, BEATEN: RD, FANS: C, WIN: G, CHANCE: Y, GOOD: G, 'MR': RD, FINAL: Y, RARE: C};

// 2) Wiggle knobber → "were you going for that?" → "I was definitely going for it" / "Of course you were"
const WG: Seg[] = [[V, 118.4, 123.0, 1, 0.47], [V, 129.2, 132.3, 1, 0.52], [V, 133.0, 135.85, 1, 0.52], [V, 137.95, 139.1, 1, 0.52]];
const wg = outMap(WG);
export const PD_WIGGLE = makePop({title: 'Was This Shot [On Purpose?]', emoji: '1f914', cropY: 0, wide: true, segs: WG, music: 'Monkeys_Spinning_Monkeys.mp3',
  words: autoWords(WG, V, TW5 as TW[], KEY), wait: [wg(V, 134.4), wg(V, 138.5)], reveal: [wg(V, 138.7), 'HE CLAIMS IT', G], flashes: [wg(V, 120.3)], extra: [[wg(V, 120.3), 'g-correct-sfx', 0.35], [wg(V, 138.7), 'rizz-sound-effect', 0.4]],
  full: true, acts: [[900, '*THROWS*'], [wg(V, 120.4), '*WIGGLE KNOBBER*', G]], endQ: 'Luck or skill?'});
export const PdWiggle = PD_WIGGLE.Comp;

// 3) Fans get a shot at $10,000 — he throws, it lands right next to the target (slow-mo into the landing, no replay)
const FN: Seg[] = [[V, 213.3, 214.3, 1, 0.5], [V, 143.0, 144.55, 1, 0.5], [V, 207.7, 211.4, 1, 0.5], [V, 213.3, 215.4, 1, 0.5], [V, 215.4, 219.4, 1, 0.38]];
const fn = outMap(FN), fnLand = 1000 + 1550 + 3700 + 1450;
export const PD_FAN = makePop({title: 'One Throw For [$10,000]', emoji: '1f633', cropY: 0, wide: true, segs: FN, music: 'Jeopardy_Think.mp3',
  words: autoWords(FN, V, TW5 as TW[], KEY), wait: [5750, 7350], reveal: [fnLand, 'SO CLOSE', RD],
  full: true, acts: [[150, '*ONE THROW*', Y], [6800, '*THROWS*'], [fn(V, 216.6), '*HIS REACTION*', Y]], extra: [[fnLand, 'g-studio-audience-awwww-sound-fx', 0.4]], endQ: 'Would you take the shot?'});
export const PdFan = PD_FAN.Comp;

// 4) Kid vs "Mr. T" in the final: "He's beaten me before, but I know I can beat him" → the winning throw → champion
const CH: Seg[] = [[V, 237.0, 238.4, 1, 0.5], [V, 191.75, 194.3, 1, 0.5], [V, 201.85, 204.0, 1, 0.5], [V, 235.2, 238.4, 1, 0.5], [V, 238.4, 240.0, 1, 0.5], [V, 244.0, 247.0, 1, 0.5], [V, 264.7, 267.7, 1, 0.5]];
const ch = outMap(CH), chHit = 1400 + 2550 + 2150 + 3200 + 850;
export const PD_CHAMP = makePop({title: 'Kid vs [The Villain] In The Final', emoji: '1f525', cropY: 0, wide: true, segs: CH, music: 'kai-cenat-suspense.mp3',
  words: autoWords(CH, V, TW5 as TW[], KEY), wait: [1400 + 2550 + 2150 + 400, 1400 + 2550 + 2150 + 3200], reveal: [ch(V, 265.1), 'CHAMPION', G], flashes: [chHit, ch(V, 265.1)],
  full: true, acts: [[100, '*THE FINAL THROW*', Y], [1400 + 2550 + 2150 + 3200, '*FINAL THROW*', Y], [chHit + 300, '*CROWD WENT NUTS*', G]], extra: [[chHit, 'slot-jackpot', 0.35]], endQ: 'Could you beat the villain?'});
export const PdChamp = PD_CHAMP.Comp;

// ===== batch 2026-12-05 (workflow run): 5 more from the WCW 5-min cut
const KEY2: Record<string, string> = {...KEY, '$25': G, STAKES: Y, MONEY: G, NATIONAL: Y, TITLE: Y, DARTS: Y, TWO: Y, KIDDING: RD, STRENGTH: G, 'T-KNOBBER': G, '-KNOBBER': G,
  VILLAINS: RD, BOUNCE: C, BEAT: Y, DAD: Y, "DAD'S": Y, PLAY: G, AVOID: RD, ABSOLUTELY: G, WINS: G, PROFESSOR: C, STUDENT: Y, STOLEN: RD, LIMPEE: G, NERVOUS: Y};

// 5) $25,000 on the line → the whole crowd throws for a T-knobber
const SK: Seg[] = [[V, 19.9, 24.2, 1, 0.367], [V, 14.7, 19.5, 1, 0.602], [V, 25.2, 40.3, 1, 0.577]];
const sk = outMap(SK);
export const PD_STAKES = makePop({title: '[$25,000] Waiting For One Winner', emoji: '1f633', cropY: 0, wide: true, segs: SK, music: 'Jeopardy_Think.mp3',
  words: autoWords(SK, V, TW5 as TW[], KEY2), wait: [sk(V, 31.9), sk(V, 35.8)], flashes: [200, sk(V, 35.9)],
  full: true, hook: "WHO TAKES THE $25,000? 😳", pan: [[14.7, 0.64], [25.2, 0.64], [26.95, 0.64], [27, 0.6], [31.6, 0.6], [31.7, 0.5]], acts: [[sk(V, 26.2), '*EVERYONE GETS A POPDART*', Y], [sk(V, 35.9), '*THE WHOLE CROWD THROWS*', G]], extra: [[sk(V, 35.9), 'g-correct-sfx', 0.3]], endQ: 'Would you throw for $25K?'});
export const PdStakes = PD_STAKES.Comp;

// 6) T-knobber on the first dart: "two darts here in Vegas" → "Dad's strength is real"
const FD: Seg[] = [[V, 45.4, 47.3, 1, 0.634], [V, 49.5, 60.0, 1, 0.609], [V, 61.9, 70.2, 1, 0.504], [V, 76.8, 80.0, 1, 0.412]];
const fd = outMap(FD);
export const PD_FIRST = makePop({title: 'Dad Hit A [T-Knobber] On Dart One', emoji: '1f480', cropY: 0, wide: true, segs: FD, music: 'Monkeys_Spinning_Monkeys.mp3',
  words: autoWords(FD, V, TW5 as TW[], KEY2), wait: [fd(V, 61.9), fd(V, 63.8)], reveal: [fd(V, 63.9), "DAD'S STRENGTH", G], flashes: [fd(V, 54.9), fd(V, 63.9)],
  full: true, hook: "WATCH DAD'S FIRST DART 👀", pan: [[45.4, 0.5], [47.3, 0.5], [49.5, 0.35], [50, 0.25], [51, 0.2], [52, 0.32], [53, 0.32], [54, 0.4], [55, 0.55], [56, 0.47], [58, 0.5], [60, 0.5], [66.6, 0.5], [66.7, 0.44], [70.2, 0.44], [76.8, 0.43]],
  ring: [[45.4, 47.3, 0.52, 0.66], [61.9, 65.8, 0.52, 0.66]], acts: [[fd(V, 54.9), '*TWO DARTS*', G]], extra: [[fd(V, 63.9), 'slot-jackpot', 0.3]], endQ: 'Can dad do it again?'});
export const PdFirst = PD_FIRST.Comp;

// 7) Kid on his dad: "Do you want to play him or avoid him?" → professor vs student → "one of us wins"
const DD: Seg[] = [[V, 107.3, 110.95, 1, 0.386], [V, 99.3, 106.9, 1, 0.225], [V, 111.3, 117.2, 1, 0.626]];
const dd = outMap(DD);
export const PD_DAD = makePop({title: 'He Wants [His Dad] In The Final', emoji: '1f440', cropY: 0, wide: true, segs: DD, music: 'kai-cenat-suspense.mp3',
  words: autoWords(DD, V, TW5 as TW[], KEY2), wait: [dd(V, 111.3), dd(V, 112.7)], reveal: [dd(V, 112.7), 'ABSOLUTELY', G], flashes: [dd(V, 106.2), dd(V, 112.7)],
  full: true, hook: "WOULD YOU FACE YOUR DAD?", pan: [[99.3, 0.5], [100.6, 0.5], [100.7, 0.66], [106.9, 0.66], [107.3, 0.62], [110, 0.66], [117.2, 0.68]], acts: [[dd(V, 99.3), '*PROFESSOR VS STUDENT*', C]], extra: [[dd(V, 112.7), 'rizz-sound-effect', 0.3]], endQ: 'Would you want to face your dad?'});
export const PdDad = PD_DAD.Comp;

// 8) Mr. T, "one of the villains of this sport": why his opponent's darts kept bouncing
const VL: Seg[] = [[V, 80.9, 97.45, 1, 0.408]];
const vl = outMap(VL);
export const PD_VILLAIN = makePop({title: 'Meet [The Villain] Of Pop Darts', emoji: '1f480', cropY: 0, wide: true, segs: VL, music: 'funk-sigilo.mp3',
  words: autoWords(VL, V, TW5 as TW[], KEY2), wait: [vl(V, 86.4), vl(V, 90.6)], reveal: [vl(V, 91.4), 'BOUNCE OUT', RD], flashes: [vl(V, 82.9), vl(V, 91.4)],
  full: true, hook: "WHO'S THE VILLAIN? 💀", pan: [[80.9, 0.5], [84.9, 0.5], [85, 0.66], [91.9, 0.66], [92, 0.5], [92.9, 0.5], [93, 0.6]], acts: [[vl(V, 82.3), '*MR. T*', RD], [vl(V, 92.5), '*HIS SECRET: POSITION A*', Y]], extra: [[vl(V, 91.4), 'g-studio-audience-awwww-sound-fx', 0.3]], endQ: 'Hero or villain?'});
export const PdVillain = PD_VILLAIN.Comp;

// 9) "It is stolen. A stolen limpee" → headed to the big show
const ST: Seg[] = [[V, 229.0, 233.0, 1, 0.674], [V, 223.8, 229.0, 1, 0.143], [V, 268.1, 277.0, 1, 0.421]];
const st = outMap(ST);
export const PD_STOLEN = makePop({title: 'The Shot They Called [Stolen]', emoji: '1f631', cropY: 0, wide: true, segs: ST, music: 'Jeopardy_Think.mp3',
  words: autoWords(ST, V, TW5 as TW[], KEY2), wait: [st(V, 223.8), st(V, 227.0)], reveal: [st(V, 269.6), 'UNBELIEVABLE', G], flashes: [300, st(V, 269.6)],
  full: true, hook: "WAS THIS SHOT STOLEN? 😱", pan: [[223.8, 0.62], [228.4, 0.62], [228.5, 0.45], [233, 0.45], [268.1, 0.5]], ring: [[223.8, 228.4, 0.62, 0.44], [228.5, 233, 0.42, 0.47]], acts: [[st(V, 224.0), '*AN OPENING*', Y], [st(V, 270.7), '*HEADED TO THE BIG SHOW*', G]], extra: [[st(V, 269.6), 'slot-jackpot', 0.3]], endQ: 'Is a limpee a real win?'});
export const PdStolen = PD_STOLEN.Comp;

// 2026-12-06 gameplay batch (user: "focus on gameplay give me 5 more") — crop on the board / speaker, red ring on the target, matched SFX only
const LD: Seg[] = [[V, 143.0, 146.5, 1, 0.5], [V, 146.8, 148.1, 1, 0.5], [V, 149.7, 153.1, 1, 0.5], [V, 154.0, 161.8, 1, 0.5], [V, 161.9, 164.2, 1, 0.5]];
const ld = outMap(LD);
export const PD_LADY = makePop({title: 'She Got One Throw At [$10,000]', emoji: '1f633', cropY: 0, wide: true, segs: LD, music: 'Jeopardy_Think.mp3',
  words: autoWords(LD, V, TW5 as TW[], KEY2), wait: [ld(V, 154.2), ld(V, 157.0)], flashes: [ld(V, 144.2)],
  full: true, hook: 'ONE THROW. $10,000. 😳', pan: [[143, 0.64], [146.45, 0.64], [146.5, 0.5], [161.85, 0.5], [161.9, 0.55]], ring: [[154.0, 161.8, 0.52, 0.65]],
  acts: [[ld(V, 149.8), '*$10,000 ON THE LINE*', G], [ld(V, 157.2), '*SHE THROWS*', Y], [ld(V, 162.0), '*RESPECT*', Y]], extra: [[ld(V, 144.2), 'cha-ching', 0.3], [ld(V, 149.8), 'g-shock-sfx', 0.25]], endQ: 'Would you take this throw?'});
export const PdLady = PD_LADY.Comp;

const RH: Seg[] = [[V, 171.7, 176.5, 1, 0.5], [V, 164.8, 171.6, 1, 0.5], [V, 177.0, 179.2, 1, 0.5], [V, 179.3, 181.9, 1, 0.5]];
const rh = outMap(RH);
export const PD_RHYTHM = makePop({title: 'He Said Nobody Can [Touch Him]', emoji: '1f525', cropY: 0, wide: true, segs: RH, music: 'kai-cenat-suspense.mp3',
  words: autoWords(RH, V, TW5 as TW[], KEY2), wait: [rh(V, 168.0), rh(V, 171.5)], reveal: [rh(V, 178.5), 'OUT THE WINDOW', RD],
  full: true, hook: '"THEY CAN\'T TOUCH ME" 😤', pan: [[171.7, 0.53], [176.5, 0.53], [164.8, 0.5], [171.6, 0.5], [177.0, 0.45], [181.9, 0.45]], ring: [[166.0, 171.6, 0.52, 0.66]],
  acts: [[rh(V, 174.1), '*TOO CONFIDENT?*', RD], [rh(V, 165.6), '*SEMIFINAL*', Y], [rh(V, 167.5), '*FOR HIS TOURNAMENT LIFE*', RD]], flashes: [rh(V, 175.8), rh(V, 178.5)], extra: [[rh(V, 175.8), 'g-mogged-bp-sfx', 0.25], [rh(V, 178.5), 'g-fahhh-sfx', 0.3]], endQ: 'Was he right?'});
export const PdRhythm = PD_RHYTHM.Comp;

const CP: Seg[] = [[V, 240.2, 243.9, 1, 0.5], [V, 248.0, 251.9, 1, 0.5], [V, 252.6, 257.0, 1, 0.5], [V, 261.5, 268.1, 1, 0.5]];
const cp = outMap(CP);
export const PD_CHAMPION = makePop({title: 'The Throw That Made Him [Champion]', emoji: '1f3c6', cropY: 0, wide: true, segs: CP, music: 'funk-sigilo.mp3',
  words: autoWords(CP, V, TW5 as TW[], KEY2), wait: [cp(V, 248.2), cp(V, 251.8)], reveal: [cp(V, 265.2), 'CHAMPION', G], flashes: [cp(V, 252.7), cp(V, 265.2)],
  full: true, hook: 'WATCH THE WINNING THROW 👀', pan: [[240.2, 0.63], [243.9, 0.63], [248.0, 0.5], [257.0, 0.5], [261.5, 0.51], [268.1, 0.51]], ring: [[240.2, 243.9, 0.65, 0.45]],
  acts: [[cp(V, 240.3), '*CHAMPIONSHIP THROW*', Y], [cp(V, 252.7), 'BAMMMM!', G], [cp(V, 255.0), '*CROWD WENT NUTS*', Y]], extra: [[cp(V, 252.7), 'g-correct-sfx', 0.3], [cp(V, 255.0), 'crowd-cheer', 0.25], [cp(V, 265.2), 'slot-jackpot', 0.3]], endQ: 'Clutch or lucky?'});
export const PdChampion = PD_CHAMPION.Comp;

const SN: Seg[] = [[V, 0.0, 4.3, 1, 0.5], [V, 40.4, 43.4, 1, 0.5], [V, 182.3, 190.0, 1, 0.5], [V, 190.9, 191.7, 1, 0.5]];
const sn = outMap(SN);
export const PD_SOUND = makePop({title: 'The Most Satisfying [Sound] In Sports', emoji: '1f525', cropY: 0, wide: true, segs: SN, music: 'Monkeys_Spinning_Monkeys.mp3',
  words: autoWords(SN, V, TW5 as TW[], KEY2), wait: [sn(V, 186.4), sn(V, 189.0)], reveal: [sn(V, 189.1), 'T-KNOBBER?', Y],
  full: true, hook: 'TURN YOUR SOUND ON 🔊', pan: [[0, 0.5], [43.4, 0.5], [182.3, 0.45], [187.9, 0.45], [188.0, 0.66], [191.7, 0.66]],
  acts: [[sn(V, 182.5), '*THE GUN SHOW* 💪', Y], [sn(V, 185.3), '*NO PUSH-UPS NEEDED*', G]], flashes: [sn(V, 182.6), sn(V, 185.3)], extra: [[sn(V, 182.6), 'g-rizz-sfx', 0.3], [sn(V, 184.0), 'g-studio-audience-awwww-sound-fx', 0.3], [sn(V, 185.3), 'bruh', 0.3]], endQ: 'Best sound in sports?'});
export const PdSound = PD_SOUND.Comp;

const NX: Seg[] = [[V, 283.0, 298.0, 1, 0.5]];
const nx = outMap(NX);
export const PD_NEXT = makePop({title: 'The East Coast Champ Is [Waiting]', emoji: '1f440', cropY: 0, wide: true, segs: NX, music: 'kai-cenat-suspense.mp3',
  words: autoWords(NX, V, TW5 as TW[], KEY2), wait: [nx(V, 286.3), nx(V, 289.3)], reveal: [nx(V, 290.5), 'EAST COAST CHAMP', RD],
  full: true, hook: 'WHO DOES HE FACE NEXT? 👀', pan: [[283, 0.5], [287.9, 0.5], [288.0, 0.55], [291.5, 0.55], [291.6, 0.55], [298, 0.55]],
  acts: [[nx(V, 285.2), '*THE YOUNG GUNS*', Y], [nx(V, 288.1), 'BAMMMM!', G], [nx(V, 294.4), '*CROWD WENT NUTS*', G]], flashes: [nx(V, 288.1), nx(V, 290.5)], extra: [[nx(V, 288.1), 'g-correct-sfx', 0.3], [nx(V, 294.4), 'crowd-cheer', 0.25]], endQ: 'Who wins that matchup?'});
export const PdNext = PD_NEXT.Comp;

// 2026-12-07 GAMEPLAY batch (user: "make sure its gameplay footage like the reference" + "use the footage you downloaded before"):
// ref recipe — hook = the throw itself, then the build/replay, then the reaction; board centred + red ring on the target; ref action captions; matched SFX only
const G1: Seg[] = [[V, 62.8, 65.8, 1, 0.5], [V, 45.4, 47.3, 1, 0.5], [V, 49.5, 56.0, 1, 0.5], [V, 76.8, 80.0, 1, 0.5]];
const g1 = outMap(G1);
export const PD_G_KNOB = makePop({title: 'Watch Where This [Dart] Lands', emoji: '1f3af', cropY: 0, wide: true, segs: G1, music: 'Monkeys_Spinning_Monkeys.mp3',
  words: autoWords(G1, V, TW5 as TW[], KEY2), reveal: [g1(V, 63.9), 'T-KNOBBER', G], flashes: [g1(V, 63.9), g1(V, 49.6)],
  full: true, hook: 'WATCH THE DART 🎯', pan: [[45.4, 0.5], [47.3, 0.5], [49.5, 0.35], [50, 0.25], [51, 0.2], [52, 0.32], [53, 0.32], [54, 0.4], [55, 0.55], [56, 0.47], [62.8, 0.5], [65.8, 0.5], [76.8, 0.43]],
  ring: [[62.8, 65.8, 0.52, 0.66], [45.4, 47.3, 0.52, 0.66]], acts: [[g1(V, 64.6), 'BAMMMM!', G], [g1(V, 49.6), '*CROWD WENT NUTS*', Y]],
  extra: [[g1(V, 63.9), 'g-correct-sfx', 0.3], [g1(V, 49.6), 'crowd-cheer', 0.25]], endQ: 'Could you hit this?'});
export const PdGKnob = PD_G_KNOB.Comp;

const G2: Seg[] = [[V, 166.0, 171.6, 1, 0.5], [V, 180.0, 190.0, 1, 0.5], [V, 171.7, 173.9, 1, 0.5]];
const g2 = outMap(G2);
export const PD_G_SEMI = makePop({title: 'Semifinal Throws Under [Pressure]', emoji: '1f525', cropY: 0, wide: true, segs: G2, music: 'Jeopardy_Think.mp3',
  words: autoWords(G2, V, TW5 as TW[], KEY2), wait: [g2(V, 186.4), g2(V, 189.0)], flashes: [g2(V, 184.0)],
  full: true, hook: 'ONE MISS AND HE\'S OUT 😬', pan: [[166, 0.5], [171.6, 0.5], [180, 0.45], [190, 0.45], [171.7, 0.53]], ring: [[166.0, 171.6, 0.52, 0.66]],
  acts: [[g2(V, 167.5), '*FOR HIS TOURNAMENT LIFE*', RD], [g2(V, 182.5), '*THROWS*', Y], [g2(V, 184.0), '*MISSES*', RD]],
  extra: [[g2(V, 184.0), 'g-studio-audience-awwww-sound-fx', 0.3]], endQ: 'Who are you rooting for?'});
export const PdGSemi = PD_G_SEMI.Comp;

const G3: Seg[] = [[V, 252.6, 255.0, 1, 0.5], [V, 223.8, 227.0, 1, 0.5], [V, 240.2, 243.9, 1, 0.5], [V, 248.0, 251.9, 1, 0.5], [V, 255.0, 257.0, 1, 0.5], [V, 264.8, 266.9, 1, 0.5]];
const g3 = outMap(G3);
export const PD_G_FINAL = makePop({title: 'The Last Throw Of The [Final]', emoji: '1f3c6', cropY: 0, wide: true, segs: G3, music: 'funk-sigilo.mp3',
  words: autoWords(G3, V, TW5 as TW[], KEY2), wait: [g3(V, 248.1), g3(V, 251.8)], reveal: [g3(V, 265.2), 'CHAMPION', G], flashes: [300, g3(V, 255.1), g3(V, 265.2)],
  full: true, hook: 'THIS THROW WON IT ALL 🏆', pan: [[223.8, 0.62], [227, 0.62], [240.2, 0.63], [243.9, 0.63], [248, 0.5], [257, 0.5], [264.8, 0.51]],
  ring: [[223.8, 227.0, 0.62, 0.44], [240.2, 243.9, 0.65, 0.45]], acts: [[300, 'BAMMMM!', G], [g3(V, 240.3), '*THE WINNING THROW*', Y], [g3(V, 255.1), '*CROWD WENT NUTS*', Y]],
  extra: [[300, 'g-correct-sfx', 0.3], [g3(V, 255.1), 'crowd-cheer', 0.25], [g3(V, 265.2), 'slot-jackpot', 0.3]], endQ: 'Clutch or lucky?'});
export const PdGFinal = PD_G_FINAL.Comp;

const G4: Seg[] = [[V, 84.9, 91.0, 1, 0.5], [V, 100.7, 106.0, 1, 0.5], [V, 93.0, 97.0, 1, 0.5]];
const g4 = outMap(G4);
export const PD_G_DUEL = makePop({title: 'Two Matches, [One] Bracket', emoji: '1f3af', cropY: 0, wide: true, segs: G4, music: 'kai-cenat-suspense.mp3',
  words: autoWords(G4, V, TW5 as TW[], KEY2), flashes: [g4(V, 86.4), g4(V, 101.2)],
  full: true, hook: 'WHO SURVIVES THE BRACKET? 👀', pan: [[84.9, 0.66], [91, 0.66], [100.7, 0.66], [106, 0.66], [93, 0.6]],
  acts: [[g4(V, 85.2), '*MR. T THROWS*', Y], [g4(V, 101.2), '*THE KID THROWS*', G], [g4(V, 93.2), '*POST-MATCH*', Y]],
  extra: [[g4(V, 86.4), 'g-shock-sfx', 0.25]], endQ: 'Who wins the final?'});
export const PdGDuel = PD_G_DUEL.Comp;

const G5: Seg[] = [[V, 213.3, 215.4, 1, 0.5], [V, 154.0, 161.8, 1, 0.5], [V, 215.4, 219.4, 1, 0.38], [V, 32.0, 36.0, 1, 0.5]];
const g5 = outMap(G5);
export const PD_G_FANS = makePop({title: 'Fans Throwing For [$10,000]', emoji: '1f633', cropY: 0, wide: true, segs: G5, music: 'Jeopardy_Think.mp3',
  words: autoWords(G5, V, TW5 as TW[], KEY2), wait: [g5(V, 155.0), g5(V, 157.0)], flashes: [g5(V, 215.5), g5(V, 32.1)],
  full: true, hook: 'FANS GET ONE THROW 😳', pan: [[213.3, 0.5], [215.4, 0.5], [154, 0.5], [161.8, 0.5], [215.41, 0.38], [219.4, 0.38], [32, 0.5]],
  ring: [[154.0, 161.8, 0.52, 0.65]], acts: [[g5(V, 157.2), '*SHE THROWS*', Y], [g5(V, 215.5), '*SO CLOSE*', RD], [g5(V, 32.1), '*EVERYONE THROWS*', G]],
  extra: [[g5(V, 215.5), 'g-studio-audience-awwww-sound-fx', 0.3], [g5(V, 32.1), 'crowd-cheer', 0.25]], endQ: 'Would you take the $10K throw?'});
export const PdGFans = PD_G_FANS.Comp;

// 2026-12-07 NATIONAL CHAMPIONSHIP batch — ref v3 (refs/2026-12-07_popd_ref2.mp4): POV title all clip, RED tint on the release, GREEN on the result,
// live commentary only (no captions/music), stage tag, CTA; split-screen stage panel cx .74, faces column cx .22, close-ups ~.5. Every clip ≥ 15 s.
const N = 'popd/nat_espn.mov';
const nat = (key: string, pov: string, tag: string, segs: [number, number, number][], red: number[], green: number[], extra: [number, string, number][], endQ: string) => {
  const S: Seg[] = segs.map(([a, b, cx]) => [N, a, b, 1, cx]); const m = outMap(S);
  return makePop({title: pov, emoji: '1f3c6', cropY: 0, wide: true, full: true, zoom: 1.12, segs: S, words: [], pov, tag,
    red: red.map((s) => m(N, s)), flashes: green.map((s) => m(N, s)), extra: extra.map(([s, n, v]) => [m(N, s), n, v] as [number, string, number]), endQ});
};
export const PD_N_KYLE = nat('Kyle', 'POV: one dart away from [the final]', 'SEMIFINAL', [[1168.5, 1175.9, 0.74], [1175.95, 1179.8, 0.52], [1202.0, 1210.0, 0.55]],
  [1169.8], [1171.3], [[1171.3, 'crowd-cheer', 0.25]], 'Who are you rooting for?');
export const PD_N_FENDER = nat('Fender', 'POV: the darts keep [crashing]', 'SEMIFINAL', [[1006.9, 1024.0, 0.74]],
  [1007.3], [1011.6], [[1011.6, 'g-fahhh-sfx', 0.3]], 'Ever seen a dart do that?');
export const PD_N_STEAL = nat('Steal', 'POV: your dad [steals] your point', 'SEMIFINAL', [[1426.7, 1445.2, 0.74]],
  [1431.5], [1434.0], [[1434.0, 'g-correct-sfx', 0.3]], 'Would you go easy on your kid?');
export const PD_N_FLIP = nat('Flip', 'POV: you hit the first [T-nobber] of the night', 'SEMIFINAL', [[1539.0, 1543.7, 0.4], [1545.1, 1551.3, 0.35], [1561.0, 1573.7, 0.52]],
  [1539.3], [1540.0], [[1540.0, 'slot-jackpot', 0.3], [1545.2, 'crowd-cheer', 0.25]], 'Ever hit a T-nobber?');
export const PD_N_TRIPLE = nat('Triple', 'POV: one more dart for [the triple]', 'SEMIFINAL', [[1598.5, 1602.5, 0.55], [1583.0, 1592.3, 0.74], [1604.0, 1608.5, 0.5], [1608.7, 1610.3, 0.55]],
  [1599.3], [1600.0], [[1600.0, 'g-correct-sfx', 0.3]], 'Could you make that throw?');
export const PD_N_SON = nat('Son', 'POV: you beat your [dad] in the semis', 'SEMIFINAL', [[1789.5, 1798.6, 0.74], [1801.8, 1806.0, 0.45], [1809.8, 1814.0, 0.5], [1817.9, 1825.0, 0.55]],
  [1790.6], [1805.8], [[1805.8, 'crowd-cheer', 0.25]], 'Who wins: you or your dad?');
export const PD_N_WALL = nat('Wall', 'POV: you build a [wall] around the target', 'FINAL', [[2225.5, 2233.1, 0.74], [2233.3, 2237.5, 0.55], [2241.2, 2245.8, 0.5]],
  [2226.6], [2229.4], [[2229.4, 'g-correct-sfx', 0.3]], 'Smart play or lucky?');
export const PD_N_BACK = nat('Back', 'POV: you steal it [right back]', 'FINAL', [[2351.2, 2366.2, 0.74], [2370.0, 2375.8, 0.55]],
  [2356.8], [2357.6], [[2357.6, 'g-correct-sfx', 0.3]], 'Best steal of the night?');
export const PD_N_MM = nat('Mm', 'POV: this dart has to be [perfect]', 'FINAL', [[2465.6, 2484.6, 0.74]],
  [2469.0], [2470.2], [[2470.2, 'crowd-cheer', 0.25]], 'Touching or not?');
export const PD_N_CHAMP = nat('Champ', "POV: you're 13 and win the [national title]", 'FINAL', [[2606.0, 2610.5, 0.72], [2610.55, 2617.3, 0.22], [2617.4, 2619.3, 0.5], [2620.8, 2636.2, 0.45]],
  [2608.9], [2612.6], [[2612.6, 'slot-jackpot', 0.3], [2620.9, 'crowd-cheer', 0.25]], 'Could you beat a 13-year-old?');
export const PdNKyle = PD_N_KYLE.Comp, PdNFender = PD_N_FENDER.Comp, PdNSteal = PD_N_STEAL.Comp, PdNFlip = PD_N_FLIP.Comp, PdNTriple = PD_N_TRIPLE.Comp,
  PdNSon = PD_N_SON.Comp, PdNWall = PD_N_WALL.Comp, PdNBack = PD_N_BACK.Comp, PdNMm = PD_N_MM.Comp, PdNChamp = PD_N_CHAMP.Comp;
