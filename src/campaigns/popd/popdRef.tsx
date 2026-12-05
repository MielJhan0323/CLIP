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
  wide?: boolean; zoom?: number; full?: boolean; acts?: [atMs: number, text: string, color?: string][]; music?: string; wait?: [number, number]; reveal?: [number, string, string]; endQ?: string};

const TOP = 240, VH = 1440; // white band | 1080×1440 footage | white band
const G = '#58EE28', C = '#21F5E6', Y = '#F9FC35', RD = '#FF3B3B';
const f = (ms: number) => Math.round((ms / 1000) * FPS);

const Typed = ({o, a, b, text, y = 60, size = 66}: {o: number; a: number; b: number; text: string; y?: number; size?: number}) => {
  if (o < a || o >= b) return null;
  const chars = [...text], n = Math.min(chars.length, Math.ceil((o - a) / 45));
  return <div style={{position: 'absolute', left: 30, right: 30, top: y, textAlign: 'center', fontFamily: MONT, fontWeight: 800, fontStyle: 'italic', fontSize: size, color: 'white',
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
    const scale = 1 + 0.05 * Math.max(0, 1 - inSeg / 220) + 0.035 * Math.min(1, inSeg / 4000);
    // v2 (user 2026-12-05 refs): full-frame footage, small text, SFX only supporting; punch-in zoom on the hits
    const F = !!c.full, BT = F ? 0 : TOP, BH = F ? 1920 : VH, K = F ? 0.4 : 1;
    const ph = (c.flashes ?? []).reduce((m, t) => o >= t && o < t + 500 ? Math.max(m, 0.12 * (1 - (o - t) / 500) ** 2) : m, 0);
    const act = (c.acts ?? []).find(([t], i, A) => o >= t && o < Math.min(t + 1400, A[i + 1]?.[0] ?? Infinity));
    const wi = c.words.findLastIndex(([t]) => o >= t);
    const w = wi >= 0 && o < (c.words[wi + 1]?.[0] ?? Infinity) && o < c.words[wi][0] + 700 ? c.words[wi] : undefined;
    return <AbsoluteFill style={{background: 'white'}}>
      <div style={{position: 'absolute', left: 0, top: BT, width: 1080, height: BH, overflow: 'hidden', background: '#000'}}>
        <AbsoluteFill style={{transform: `scale(${(scale + ph) * (c.zoom ?? 1)})`, transformOrigin: '50% 55%'}}>
          {c.segs.map(([file, a, b, r], i) => <Sequence key={i} from={f(starts[i])} durationInFrames={Math.max(1, f(starts[i] + ((b - a) * 1000) / (r ?? 1)) - f(starts[i]))}>
            <div style={c.wide ? {position: 'absolute', top: 0, height: BH, width: BH * 16 / 9, left: Math.max(1080 - BH * 16 / 9, Math.min(0, 540 - (c.segs[i][4] ?? 0.5) * BH * 16 / 9))}
              : {position: 'absolute', left: 0, top: F ? 0 : -c.cropY, width: 1080, height: 1920}}>
              <OffthreadVideo src={staticFile(file)} trimBefore={Math.round(a * FPS)} playbackRate={r ?? 1} muted={(r ?? 1) < 1} style={{width: '100%', height: '100%'}} /></div>
          </Sequence>)}
        </AbsoluteFill>
        {fl !== undefined && <AbsoluteFill style={{background: 'rgba(80,255,60,0.55)', mixBlendMode: 'color', opacity: interpolate(o - fl, [0, 80, 420], [1, 1, 0], clamp)}} />}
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
        {c.wait && <Typed o={o} a={c.wait[0]} b={c.wait[1]} text={'WAIT FOR IT\u2026 \u{1F480}'} y={F ? 330 : 60} size={F ? 52 : 66} />}
        {c.reveal && o >= c.reveal[0] && o < c.reveal[0] + 2200 && <div style={{position: 'absolute', left: 0, right: 0, top: F ? 1440 : 330, display: 'flex', justifyContent: 'center'}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: F ? 56 : 104, color: 'white', background: c.reveal[2], padding: '6px 34px', borderRadius: 14, border: '7px solid white',
            boxShadow: '0 12px 40px rgba(0,0,0,0.55)', transform: `rotate(-6deg) scale(${Math.min(1.15, pop(o, c.reveal[0], 12, 200))})`, opacity: Math.min(1, (c.reveal[0] + 2200 - o) / 200)}}>{c.reveal[1]}</div></div>}
        {c.endQ && <Typed o={o} a={eq} b={total + 100} text={c.endQ} y={F ? 330 : 60} size={F ? 52 : 66} />}
        {c.endQ && o >= eq + 600 && <div style={{position: 'absolute', left: 0, right: 0, top: F ? 410 : 190, display: 'flex', justifyContent: 'center'}}>
          <div style={{background: RD, color: 'white', fontFamily: MONT, fontWeight: 900, fontSize: F ? 34 : 44, padding: '8px 26px', borderRadius: 10, transform: `scale(${Math.min(1, pop(o, eq + 600))})`}}>LIKE + SUBSCRIBE FOR MORE</div></div>}
      </div>
      {c.music && <Audio src={staticFile(`music/${c.music}`)} volume={(fr) => musicGain(c.music!) * Math.min(1, fr / 9, (f(total) - fr) / 24)} />}
      {F ? <>
        {c.title && <div style={{position: 'absolute', left: 40, right: 40, top: 150, textAlign: 'center', fontFamily: MONT, fontWeight: 900, fontSize: 50, lineHeight: '60px', color: 'white',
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
      <div style={{position: 'absolute', left: 0, top: BT + BH - 8, width: 1080 * Math.min(1, o / total), height: 8, background: Y}} />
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
