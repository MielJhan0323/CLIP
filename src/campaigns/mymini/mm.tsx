// My Mini Pregnant Doll (Clip Influence, 2027-01-01). Footage = official ZURU/My Mini post (not UGC). Recipe = TIMSTANCE2 (awkward+green → fahhh+red →
// vine boom+red+punch → tuco+red end, 0.5× replay on Let Me Know slowed, black 2-frame cut flash, no grade) + TEXTPRO (rotating captions, typed *actions*, slam end).
import {loadFont} from '@remotion/fonts';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FPS, SfxTrack, clamp, sfx} from '../../e3/kit';
import {DEAG, CAPTION_ROT, DeagText} from '../fn/deag';

loadFont({family: 'LemonMilk', url: staticFile('fonts/LEMONMILK-Bold.otf'), weight: '700'});
loadFont({family: 'LemonMilkIt', url: staticFile('fonts/LEMONMILK-BoldItalic.otf'), weight: '700'});

type Seg = [from: number, to: number, rate?: number, txt?: string]; // txt: '*x*' = typed action, else caption
type MmCfg = {src: string; title: string; emoji: string; segs: Seg[]; green: number[]; fah: number; boom: number; end: string; endEmoji: string; music: [string, number]; pop?: number; bars?: number};
const f = (ms: number) => Math.round((ms / 1000) * FPS);

export const makeMm = (c: MmCfg) => {
  const starts: number[] = []; let acc = 0;
  c.segs.forEach(([a, b, r]) => { starts.push(acc); acc += ((b - a) * 1000) / (r ?? 1); });
  const total = acc, last = starts[starts.length - 1], slow = c.segs.findIndex(([, , r]) => (r ?? 1) < 1);
  const red = [c.fah, c.boom, last];
  const Comp = () => {
    const o = (useCurrentFrame() * 1000) / FPS;
    const si = starts.findLastIndex((t) => o >= t), inSeg = o - starts[si], txt = c.segs[si][3];
    const punch = [c.boom, last].reduce((m, t) => o >= t && o < t + 600 ? Math.max(m, 0.08 * (1 - (o - t) / 600) ** 2) : m, 0) + (si === starts.length - 1 ? 0.06 * Math.min(1, inSeg / 900) : 0);
    const tint = (ts: number[], col: string) => ts.map((t, i) => o >= t && o < t + 450 ? <AbsoluteFill key={col + i} style={{background: col, mixBlendMode: 'color', opacity: interpolate(o - t, [0, 80, 450], [1, 1, 0], clamp)}} /> : null);
    const black = starts.slice(1).some((t) => o >= t && o < t + 67);
    const isEnd = si === starts.length - 1;
    return <AbsoluteFill style={{background: '#000'}}>
      {/* bars = black top/bottom margin (px each); punch stays inside the frame */}
      <AbsoluteFill style={{top: c.bars ?? 0, bottom: c.bars ?? 0, height: 'auto', overflow: 'hidden'}}><AbsoluteFill style={{transform: `scale(${1 + punch})`, transformOrigin: '50% 45%'}}>
        {c.segs.map(([a, b, r], i) => <Sequence key={i} from={f(starts[i])} durationInFrames={Math.max(1, f(starts[i] + ((b - a) * 1000) / (r ?? 1)) - f(starts[i]))}>
          <OffthreadVideo src={staticFile(c.src)} trimBefore={Math.round(a * FPS)} playbackRate={r ?? 1} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Sequence>)}
      </AbsoluteFill></AbsoluteFill>
      {tint(c.green, 'rgba(80,255,60,0.55)')}{tint(red, 'rgba(255,40,40,0.6)')}
      {black && <AbsoluteFill style={{background: '#000'}} />}
      {/* small lowercase title, held (TIMSTANCE2) */}
      <div style={{position: 'absolute', left: 40, right: 40, top: 400, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 800, fontSize: 52, lineHeight: '62px', color: 'white',
        textShadow: '0 0 3px #000, 0 3px 10px rgba(0,0,0,0.85)'}}>
        {c.title.split(/(\[[^\]]+\])/g).filter(Boolean).map((p, i) => p.startsWith('[') ? <span key={i} style={{color: '#F9FC35'}}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>)}
        <Img src={staticFile(`emoji-ios/${c.emoji}.png`)} style={{width: 54, height: 54, marginLeft: 8, verticalAlign: '-10px'}} /></div>
      {/* TEXTPRO: rotating caption / typed action per seg; slam ending */}
      {txt && !isEnd && <div style={{position: 'absolute', left: 0, right: 0, top: 1240}}>
        {txt.startsWith('*') ? <DeagText st={{...DEAG[['checking_orange', 'cyan_italic', 'money_lime'][si % 3]], anim: 'type', stag: 0.045, fade: 0.06, exit: 0.15}} words={txt.slice(1, -1).split(' ')} t={inSeg / 1000} life={(starts[si + 1] - starts[si]) / 1000} sizeMul={0.9} />
          : <DeagText st={DEAG[CAPTION_ROT[si % 4]]} words={txt.split(' ')} t={inSeg / 1000} life={(starts[si + 1] - starts[si]) / 1000} sizeMul={1.1} acc={(i) => i === txt.split(' ').length - 1} />}</div>}
      {isEnd && <div style={{position: 'absolute', left: 0, right: 0, top: 1200}}>
        <DeagText st={DEAG.ending_gold} words={c.end.split(' ')} t={inSeg / 1000 - 0.2} life={99} sizeMul={1.15} />
        {inSeg > 500 && <Img src={staticFile(`emoji-ios/${c.endEmoji}.png`)} style={{position: 'absolute', left: 470, top: 130, width: 140, height: 140, transform: `scale(${interpolate(inSeg, [500, 620, 720], [0.4, 1.15, 1], clamp)})`}} />}</div>}
      <Audio src={staticFile(`music/${c.music[0]}`)} volume={(fr) => { const t = (fr * 1000) / FPS; return c.music[1] * Math.min(1, fr / 6, (f(total) - fr) / 18) * (slow >= 0 && t >= starts[slow] && t < starts[slow + 1] ? 0.15 : 1); }} />
      {slow >= 0 && <Sequence from={f(starts[slow])} durationInFrames={f(starts[slow + 1] - starts[slow])}><Audio src={staticFile('music/let-me-know-slowed.mp3')} volume={(fr) => 0.35 * Math.min(1, fr / 6, (f(starts[slow + 1] - starts[slow]) - fr) / 8)} /></Sequence>}
      <SfxTrack list={[sfx('g-akward-sfx', 0, 0.5), sfx('g-fahhh-sfx', c.fah, 0.45), sfx('user-vine-boom', c.boom, 0.2), sfx('user-tuco-get-out', last, 0.6),
        ...(c.pop !== undefined ? [sfx('g-pop-mouth-pop-bottle', c.pop, 0.4)] : []),
        ...c.segs.flatMap(([, , , t], i) => t?.startsWith('*') ? [sfx('g-typing-sfx', starts[i], 0.55, Math.max(500, t.length * 45))] : [])]} />
    </AbsoluteFill>;
  };
  return {Comp, total};
};

// Demo 1 — "shortest labour in history" (brief hook list + "fastest birth ever" / "bounced back in a second" / "who's the dad")
export const MM_LABOUR = makeMm({src: 'mymini/zuru_official.mp4', bars: 170, title: 'shortest labour in [history]', emoji: '1f62d', music: ['Fluffing_a_Duck.mp3', 0.14],
  segs: [[12.3, 13.9, 1, 'SHE FELT A KICK'], [14.5, 16.5, 1, '*contractions start*'], [19.2, 21.2, 1, "WAIT... WHERE'S KEN"], [28.0, 31.2, 1, '*IT IS HAPPENING*'],
    [32.3, 34.3, 1, "IT'S A BABY"], [29.6, 31.1, 0.5, 'ONE MORE TIME'], [39.2, 41.2, 1, '*bounced back in 1 second*'], [48.0, 50.9]],
  green: [0], fah: 3600, boom: 8800, pop: 5700, end: "WHO'S THE DAD?", endEmoji: '1f440'});
export const MmLabour = MM_LABOUR.Comp;

// SOFT style (user 2027-01-01: "don't make it like Tim, softer like the reference folder"): one small white caption held all clip, calm music,
// plain hard cuts, no flashes / meme SFX / big text / punch. Only sound besides music = a soft pop on the sac (ASMR, brief hook "popping the sac").
type SoftSeg = [from: number, to: number, src?: string, text?: string, emoji?: string]; // per-shot text (showcase) overrides the held caption
type SoftCfg = {src: string; caption?: string; emoji?: string; segs: SoftSeg[]; music: [string, number, number?]; pop?: number; textTop?: number};
export const makeSoft = (c: SoftCfg) => {
  const starts: number[] = []; let acc = 0;
  c.segs.forEach(([a, b]) => { starts.push(acc); acc += (b - a) * 1000; });
  const total = acc;
  const Comp = () => {
    const o = (useCurrentFrame() * 1000) / FPS, si = starts.findLastIndex((t) => o >= t);
    const [, , , st, se] = c.segs[si], text = st ?? c.caption, emoji = st ? se : c.emoji;
    return <AbsoluteFill style={{background: '#000'}}>
    {c.segs.map(([a, b, src], i) => <Sequence key={i} from={f(starts[i])} durationInFrames={f(starts[i] + (b - a) * 1000) - f(starts[i])}>
      <OffthreadVideo src={staticFile(src ?? c.src)} trimBefore={Math.round(a * FPS)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Sequence>)}
    {text && <div style={{position: 'absolute', left: 90, right: 90, top: c.textTop ?? 560, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 800, fontSize: 62, lineHeight: '76px', color: 'white',
      WebkitTextStroke: '7px #000', paintOrder: 'stroke fill', textShadow: '0 3px 10px rgba(0,0,0,0.6)', opacity: st ? Math.min(1, (o - starts[si]) / 200) : 1}}>{text}
      {emoji && <Img src={staticFile(`emoji-ios/${emoji}.png`)} style={{width: 60, height: 60, marginLeft: 8, verticalAlign: '-10px'}} />}</div>}
    <Audio src={staticFile(`music/${c.music[0]}`)} trimBefore={Math.round((c.music[2] ?? 0) * FPS)} volume={(fr) => c.music[1] * Math.min(1, fr / 9, (f(total) - fr) / 24)} />
    {c.pop !== undefined && <SfxTrack list={[sfx('g-pop-mouth-pop-bottle', c.pop, 0.3)]} />}
  </AbsoluteFill>;
  };
  return {Comp, total};
};
// Soft demo — doc format #5 ("the way she holds her baby at the end") + curiosity tail; arc = pregnant → sac → baby out → holds baby (every ref's arc)
export const MM_SOFT = makeSoft({src: 'mymini/zuru_official.mp4', caption: 'wait for the way she holds her baby at the end', emoji: '1f979', music: ['blue-yung-kai.mp3', 0.35],
  segs: [[12.3, 14.0], [14.5, 16.0], [19.2, 21.2], [27.5, 31.2], [32.3, 34.8], [45.0, 47.0], [47.6, 50.9]], pop: 1700 + 1500 + 1000 + 3700 * 0.8});
export const MmSoft = MM_SOFT.Comp;

// Showcase (user 2027-01-01 ref "Introducing NEW My Mini Mom & Baby Surprise"): basic edit, the 3 models + features, one small line per shot, kid-friendly bed.
// Shot 1 keeps the ad's own "Born to be besties" text, so no extra line there.
const OB = 'mymini/official_mombaby.mp4';
export const MM_SHOW = makeSoft({src: OB, textTop: 250, music: ['kids/mm-mom-baby.mp3', 0.5],
  segs: [[3.0, 4.6], [10.6, 12.2, OB, 'she comes with everything baby needs', '1f37c'], [13.5, 14.9, OB, 'Nicky is expecting', '1f930'],
    [21.0, 23.2, OB, 'her tummy opens up...'], [30.0, 33.5, OB, '...and a tiny baby is inside', '1f979'], [48.5, 51.0, OB, 'a bunny outfit for baby', '1f430'],
    [51.8, 54.9, OB, 'mum and baby, together', '1f495']]});
export const MmShow = MM_SHOW.Comp;

// MEME duet-style (user ref 2027-01-01 "The doll got COOKED"): black bars + square footage, 2-colour top title, one-word captions, one typed *label*,
// fast cuts, white flash on a few cuts + green tint on the payoff. No voice (ref VO was a UGC creator) → the story is told by the captions over kid music.
type MemeSeg = [from: number, to: number, src: string, posY?: number];
type MemeCfg = {title: [string, string]; emoji: string; segs: MemeSeg[]; lines: [atMs: number, text: string][]; label: [atMs: number, text: string];
  white: number[]; green: number[]; pop?: number; music: [string, number]; extra?: [atMs: number, file: string, vol: number][]};
const BOX = 1080, BOXT = 420; // square footage box, black bars around it
export const makeMeme = (c: MemeCfg) => {
  const starts: number[] = []; let acc = 0;
  c.segs.forEach(([a, b]) => { starts.push(acc); acc += (b - a) * 1000; });
  const total = acc;
  // each line → one word at a time, 330 ms per word, CAPS word = green highlight
  const words = c.lines.flatMap(([t, l]) => l.split(' ').map((w, i) => [t + i * 330, w] as [number, string]));
  const Comp = () => {
    const o = (useCurrentFrame() * 1000) / FPS;
    const wi = words.findLastIndex(([t]) => o >= t), w = wi >= 0 && o < words[wi][0] + 450 ? words[wi][1] : undefined;
    const lb = o >= c.label[0] && o < c.label[0] + 1400 ? c.label[1].slice(0, Math.ceil((o - c.label[0]) / 45)) : undefined;
    const fl = (ts: number[], bg: string, blend?: 'color') => ts.map((t, i) => o >= t && o < t + 300 ? <AbsoluteFill key={bg + i} style={{background: bg, mixBlendMode: blend, opacity: interpolate(o - t, [0, 60, 300], [blend ? 1 : 0.8, blend ? 1 : 0.8, 0], clamp)}} /> : null);
    return <AbsoluteFill style={{background: '#000'}}>
      <div style={{position: 'absolute', left: 0, top: BOXT, width: BOX, height: BOX, overflow: 'hidden'}}>
        {c.segs.map(([a, b, src, py], i) => <Sequence key={i} from={f(starts[i])} durationInFrames={f(starts[i] + (b - a) * 1000) - f(starts[i])}>
          <OffthreadVideo src={staticFile(src)} trimBefore={Math.round(a * FPS)} muted style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `50% ${py ?? 50}%`}} /></Sequence>)}
        {fl(c.white, 'white')}{fl(c.green, 'rgba(80,255,60,0.55)', 'color')}
        {w && <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 64,
          color: w === w.toUpperCase() && /[A-Z]/.test(w) ? '#58EE28' : 'white', WebkitTextStroke: '8px #000', paintOrder: 'stroke fill'}}>{w.toLowerCase() === w ? w : w.toLowerCase()}</div>}
        {lb && <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 800, fontStyle: 'normal', fontSize: 44, color: 'white',
          WebkitTextStroke: '6px #000', paintOrder: 'stroke fill'}}>{lb}</div>}
      </div>
      <div style={{position: 'absolute', left: 30, right: 30, top: BOXT - 110, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 900, fontSize: 64, whiteSpace: 'nowrap'}}>
        <span style={{color: '#58EE28'}}>{c.title[0]} </span><span style={{color: '#FF3B3B'}}>{c.title[1]}</span>
        <Img src={staticFile(`emoji-ios/${c.emoji}.png`)} style={{width: 64, height: 64, marginLeft: 10, verticalAlign: '-10px'}} /></div>
      <Audio src={staticFile(`music/${c.music[0]}`)} volume={(fr) => c.music[1] * Math.min(1, fr / 6, (f(total) - fr) / 18)} />
      <SfxTrack list={[sfx('g-typing-sfx', c.label[0], 0.4, c.label[1].length * 45), ...(c.pop !== undefined ? [sfx('g-pop-mouth-pop-bottle', c.pop, 0.35)] : []), ...(c.extra ?? []).map(([t, n, v]) => sfx(n, t, v))]} />
    </AbsoluteFill>;
  };
  return {Comp, total};
};
const Z = 'mymini/zuru_official.mp4';
// cuts (out ms): 0 1300 2500 3800 5100 6500 8500 10000 11600 13200 14700 → 17100
export const MM_MEME = makeMeme({title: ['This doll is', 'BUILT DIFFERENT'], emoji: '1f62d', music: ['kids/jaunty-gumption.mp3', 0.3],
  // ref SFX found by cross-correlation (ting 0 · g-shock 3.5 · vine boom 8.6 · rizz 9.8) mapped to our beats + camera flash on white flashes, swoosh on cuts, ding on the end
  extra: [[0, 'jorho-ting', 0.5], [3850, 'g-shock-sfx', 0.35], [7790, 'user-vine-boom', 0.25], [12310, 'g-rizz-sfx', 0.35], [2500, 'g-camera-flash-sfx', 0.3], [6500, 'g-camera-flash-sfx', 0.3],
    [10000, 'g-camera-flash-sfx', 0.3], [1300, 'g-swoosh-sound-effects-1', 0.25], [5100, 'g-swoosh-sound-effects-1', 0.25], [8500, 'g-swoosh-sound-effects-1', 0.25], [13200, 'g-swoosh-sound-effects-1', 0.25], [14750, 'g-ding-sfx', 0.35]],
  segs: [[12.3, 13.6, Z, 45], [5.0, 6.2, Z], [3.0, 4.3, OB, 62], [14.5, 15.8, Z], [19.2, 20.6, Z], [28.0, 30.0, Z], [32.3, 33.8, Z], [21.0, 22.6, OB], [39.2, 40.8, Z, 55], [51.8, 53.3, OB], [47.6, 50.0, Z, 40]],
  lines: [[100, 'why is nobody talking about this DOLL'], [3850, "she's PREGNANT"], [5150, 'and the baby comes out in a little JELLY sack'],
    [10050, 'then her belly FLIPS inside'], [11650, "and she's BACK in one second"], [14750, 'tag someone who needs her']],
  label: [1350, '*pregnant doll*'], white: [2500, 6500, 10000], green: [11600, 14700], pop: 6700});
export const MmMeme = MM_MEME.Comp;

// UNBOX (user 01-02 "give me 1 doll one"): official @zurutoys ASMR unboxing (new footage), soft showcase style = makeSoft, 1 line per shot, kid bed.
const ZU = 'mymini/zurutoys_unbox.mp4';
export const MM_UNBOX = makeSoft({src: ZU, textTop: 1300, music: ['kids/carefree.mp3', 0.4], pop: 12000,
  segs: [[5.2, 6.8, ZU, 'POV: you unbox the viral pregnant doll', '1f380'], [9.2, 10.8], [10.0, 11.4, ZU, 'everything baby needs', '1f37c'], [12.0, 13.6],
    [15.2, 17.2, ZU, 'her tummy opens up...'], [19.2, 21.0, ZU, "and there's a baby inside", '1f979'], [24.0, 26.0],
    [34.0, 35.6, ZU, 'hi little one', '1f476'], [39.5, 41.5, ZU, 'mum bounces right back', '2728'], [44.5, 46.5, ZU, 'cosy in her bunny suit', '1f430'], [48.2, 51.0, ZU, 'mum and baby, together', '1f495']]});
export const MmUnbox = MM_UNBOX.Comp;
