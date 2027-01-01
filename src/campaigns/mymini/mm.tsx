// My Mini Pregnant Doll (Clip Influence, 2027-01-01). Footage = official ZURU/My Mini post (not UGC). Recipe = TIMSTANCE2 (awkward+green → fahhh+red →
// vine boom+red+punch → tuco+red end, 0.5× replay on Let Me Know slowed, black 2-frame cut flash, no grade) + TEXTPRO (rotating captions, typed *actions*, slam end).
import {loadFont} from '@remotion/fonts';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FPS, SfxTrack, clamp, sfx} from '../../e3/kit';
import {DEAG, CAPTION_ROT, DeagText} from '../fn/deag';

loadFont({family: 'LemonMilk', url: staticFile('fonts/LEMONMILK-Bold.otf'), weight: '700'});
loadFont({family: 'LemonMilkIt', url: staticFile('fonts/LEMONMILK-BoldItalic.otf'), weight: '700'});

type Seg = [from: number, to: number, rate?: number, txt?: string]; // txt: '*x*' = typed action, else caption
type MmCfg = {src: string; title: string; emoji: string; segs: Seg[]; green: number[]; fah: number; boom: number; end: string; endEmoji: string; music: [string, number]; pop?: number};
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
      <AbsoluteFill style={{transform: `scale(${1 + punch})`, transformOrigin: '50% 45%'}}>
        {c.segs.map(([a, b, r], i) => <Sequence key={i} from={f(starts[i])} durationInFrames={Math.max(1, f(starts[i] + ((b - a) * 1000) / (r ?? 1)) - f(starts[i]))}>
          <OffthreadVideo src={staticFile(c.src)} trimBefore={Math.round(a * FPS)} playbackRate={r ?? 1} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Sequence>)}
      </AbsoluteFill>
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
export const MM_LABOUR = makeMm({src: 'mymini/zuru_official.mp4', title: 'shortest labour in [history]', emoji: '1f62d', music: ['Fluffing_a_Duck.mp3', 0.14],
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
    {text && <div style={{position: 'absolute', left: 90, right: 90, top: c.textTop ?? 560, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 700, fontSize: 50, lineHeight: '62px', color: 'white',
      textShadow: '0 0 2px rgba(0,0,0,0.9), 0 2px 8px rgba(0,0,0,0.6)', opacity: st ? Math.min(1, (o - starts[si]) / 200) : 1}}>{text}
      {emoji && <Img src={staticFile(`emoji-ios/${emoji}.png`)} style={{width: 50, height: 50, marginLeft: 8, verticalAlign: '-9px'}} />}</div>}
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
