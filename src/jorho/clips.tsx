// Jorho edits (v2 kit). Each clip: the ting on frame 0 under the intro reveal, a white strobe on the beat that
// carries a shot change, green tints with a swish on the names, a red tint on the laugh, one cut-out photo.
import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import peytonWords from '../plans/data/u4_peyton.words.json';
import peytonTrack from '../plans/data/u4_peyton.seats.json';
import golfWords from '../plans/data/t2_dream_golf_four.words.json';
import golfTrack from '../plans/data/t2_dream_golf_four.seats.json';
import redeemWords from '../plans/data/u3_redemptions.words.json';
import redeemTrack from '../plans/data/u3_redemptions.seats.json';
import coenWords from '../plans/data/u6_coen_duo.words.json';
import coenTrack from '../plans/data/u6_coen_duo.seats.json';
import antWords from '../plans/data/t1_tiger_auto_pen.words.json';
import antTrack from '../plans/data/t1_tiger_auto_pen.seats.json';
import travWords from '../plans/data/t3_traveling_trevors.words.json';
import travTrack from '../plans/data/t3_traveling_trevors.seats.json';
import joshWords from '../plans/data/t5_ex_teammate.words.json';
import joshTrack from '../plans/data/t5_ex_teammate.seats.json';
import cellyWords from '../plans/data/u2_psa10_celly.words.json';
import cellyTrack from '../plans/data/u2_psa10_celly.seats.json';
import ticketWords from '../plans/data/t4_natty_ticket.words.json';
import ticketTrack from '../plans/data/t4_natty_ticket.seats.json';
import entersWords from '../plans/data/u5_trevor_enters.words.json';
import entersTrack from '../plans/data/u5_trevor_enters.seats.json';
import {Cam, FPS, Music, camRect, faceAt, SfxTrack, SpeechTrack, sfx, timeline, type CamCfg, type Seat, type Sfx, type TL, type Track} from '../e3/kit';
import {SpeedCaps, buildCaps} from '../speedtext/caps';
import {DEAG, CAPTION_ROT, DeagText} from '../campaigns/fn/deag';
import {Asterisk, BOX_H, BOX_TOP, HeadRing, LIGHT, CallOut, Cutout, Frame, GREEN, MemePop, OneWord, PhraseCaps, RED, STROBE_CUT, Tints, strobe, wordsFrom, type Word} from './kit';

const GRADE = 'contrast(1.06) saturate(1.05)';
// "viral warm" (user 2026-11-14: the 500K-view redemptions edit, "add the filter this video has"): measured vs our raw u3 footage it has
// ~2× saturation, blue −34 % / green −19 % (red kept), crushed blacks (p5 0.037→0.008), +15 % contrast, a touch darker.
export const VIRAL_WARM = 'sepia(0.5) saturate(1.95) contrast(1.22) brightness(0.85)';
// Music sits a fixed 14 dB under the voice (voices measure ≈ −13.5 LUFS) so it never pulls focus (user, 2026-11-01).
// Gain per file from its measured loudness; the spec's `level` is ignored.
const MUSIC_LUFS: Record<string, number> = {'wtf-u-tryna-say.mp3': -9.8, 'ts-pmo.mp3': -18.7, 'kai-cenat-suspense.mp3': -21.1, 'joyful-chess-guide.mp3': -9.0, 'say-goodbye-lodoni.mp3': -16.4, 'pixy-legacy.mp3': -6.5, 'zelda-fairy-spring.mp3': -15.0, 'zelda-ocarina.mp3': -14.4, 'midnight-club.mp3': -14.1, 'funk-sigilo.mp3': -16.0, 'montagem-alquimia.mp3': -5.4, 'lose-you-adturnup.mp3': -10.0, 'interstellar-piano.mp3': -13.5, 'tak-tak.mp3': -9.2, 'funk-do-balkan.mp3': -6.2, 'joyful-chess-slowed.mp3': -9.9, 'eclipser.mp3': -3.1, 'Jeopardy_Think.mp3': -18.9, 'Fluffing_a_Duck.mp3': -16.3, 'Monkeys_Spinning_Monkeys.mp3': -17.3, 'du-bist-full.mp3': -9.1, 'blue-yung-kai.mp3': -12.2, 'jorho-qkthr.mp3': -13.8, 'jorho-lullaby.mp3': -14.2, 'Sneaky_Snitch.mp3': -17.5, 'versatile.mp3': -8.4, 'Investigations.mp3': -18.7, 'experience-einaudi.mp3': -12.8, 'spooky-phonk-fennecxx.mp3': -4.6, 'acido-iii.mp3': -7.6, 'Curb_Credits.mp3': -20.5, 'acido.mp3': -22.4, 'acido_1e6rXyW.mp3': -11.4, 'amor-na-praia.mp3': -4.0, 'du-bist-gut-genug.mp3': -6.2, 'funk-abnormal.mp3': -6.3, 'montagem-pegadora.mp3': -4.7, 'montagem-uranium.mp3': -3.5, 'spooky-phonk-fennecxx-spooky.mp3': 1.5, 'tipo-insta-buzeira.mp3': -4.1, 'vem-pere-reka.mp3': -9.2}; // 2026-11-25: songs missing here defaulted to -12 → phonk/funk played up to 13 dB too loud ("music of some is too loud")
const MUSIC_TARGET = -27.5;
const capCache = new WeakMap<Word[], ReturnType<typeof buildCaps>>();
const speedCaps = (w: Word[], off: [number, number][]) => { let c = capCache.get(w); if (!c) { c = buildCaps(w.filter((x) => !inAny(x.at, off)).map((x) => ({text: x.text, at: x.at, end: x.end, color: x.color})), 30); capCache.set(w, c); } return c; };
export const musicGain = (file: string) => Math.pow(10, (MUSIC_TARGET - (MUSIC_LUFS[file] ?? -12)) / 20);
const inAny = (s: number, spans: [number, number][]) => spans.some(([a, b]) => s >= a && s < b);
// music duck envelope: `floor` inside each window, ramping back to 1 over `ramp` ms on both sides (ramp 0 = hard switch)
const duckK = (t: number, spans: [number, number][], floor: number, ramp: number) => {
  let k = 1;
  for (const [a, b] of spans) {
    const d = t < a ? a - t : t >= b ? t - b : 0;
    const e = ramp > 0 ? Math.min(1, d / ramp) : d > 0 ? 1 : 0;
    k = Math.min(k, floor + (1 - floor) * e * e * (3 - 2 * e));
  }
  return k;
};
type Shot = [from: number, who: Seat]; // output time → framing (hard cuts only, like the refs)
const shotAt = (shots: Shot[], o: number) => shots.reduce<Seat>((w, [t, s]) => (o >= t ? s : w), 'W');

type Cut = {file: string; from: number; to: number; x: number; h: number};
export type Spec = {
  inBox?: (o: number) => ReactNode; extraSfx?: Sfx[]; capsOff?: [number, number][]; light?: boolean;
  awkward?: {at: number; sfx?: 'ja-ding' | 'crickets' | 'taco-bell-bong'}[]; // awkward pauses / cringe (user, 2026-11-01)
  vo?: {file: string; from: number; to: number; words: Word[]}; // intro voiceover at out 0 (Alex), speech ducked under it
  mute?: [number, number][]; // output windows where the clip's own speech is silenced (e.g. replaced by an echo)
  camFx?: (o: number) => CSSProperties; // per-frame transform/filter on the camera only (mirror flips, VHS grade, punch-ins)
  speechGain?: number; // hot recordings (shouting): scale the clip's own speech
  capSize?: number; // caption px (campaign briefs that ask for BIG captions)
  fahVol?: number;
  fah?: number[]; // "fahhh" right after roasts / shots at people / crazy statements (user, 2026-11-01)
  overlay?: (o: number, face: (who: 'L' | 'M' | 'R') => {x: number; y: number; k: number}) => ReactNode; // face(): tracked face in FRAME px (stickers stay accurate) // full-frame layer (light look: meme pops go in the blurred area under the box) // Jorho v2: graphics inside the video box, extra sounds
  phrase?: boolean; // phrase captions without full-screen
  intro?: boolean; // bars slide in + push-in over the first 0.5–1.5 s
  textpro?: boolean; // 2026-12-17: TEXTPRO = deagzzz colour captions (CLAUDE.md: always on, every campaign)
  speed?: boolean; // 2026-12-05 user TEXT_STYLE_GUIDE: speed-edit pack captions (src/speedtext), a different preset per caption
  full?: boolean; // 2026-12-04 edit look: full-screen footage, phrase captions
  grade?: string; // CSS filter on the footage (default GRADE; VIRAL_WARM = the 500K-view look)
  tl: TL; src: string; track: Track; top: string; topEmoji?: string; words: Word[]; wordY: number; wideX: number | ((src: number) => number); shots: Shot[];
  strobes: number[]; beeps?: number[]; tints: [number, string][]; swish: number[]; cut?: Cut; cuts?: Cut[];
  music: {file: string; from: number; level: number; until?: number; dips?: [number, number][]; gain?: number; floor?: number; ramp?: number; start?: number; swell?: [number, number]}; // start = bed fades in here (viral #3: at the first cut); swell = [from ms, ×gain] for a LOUD ending (viral #3: the laugh) // floor/ramp = dip depth (default 0.25) and fade ms (default 0) // gain = per-clip multiplier (user: "music too quiet") // until = hard stop; dips = windows at −12 dB (suspense before a reveal)
};
// TEXTPRO captions (deagzzz styles): ≤ 2-word chunks, colour style rotates per chunk, accent = last word
const tpCache = new WeakMap<Word[], {t: string[]; w: number[]; a: number; b: number}[]>();
// 12-18 user ref (deagzzz Speed clip): full phrases (≤ 6 words, 2 lines), each word appears exactly when it's spoken, colour rotates per phrase
const TextProCaps = ({o, words, y, off}: {o: number; words: Word[]; y: number; off: [number, number][]}) => {
  let ch = tpCache.get(words);
  if (!ch) { ch = []; const ws = words.filter((w) => !inAny(w.at, off));
    ws.forEach((w, i) => { const l = ch![ch!.length - 1]; const prev = ws[i - 1];
      if (l && l.t.length < 6 && w.at - prev.at < 450 && !/[.?!]$/.test(prev.text.trim())) { l.t.push(w.text); l.w.push(w.at); } else ch!.push({t: [w.text], w: [w.at], a: w.at, b: 0}); });
    ch.forEach((c, i) => (c.b = Math.min(ch![i + 1]?.a ?? c.w[c.w.length - 1] + 700, c.w[c.w.length - 1] + 1100))); tpCache.set(words, ch); }
  const i = ch.findIndex((c) => o >= c.a && o < c.b); if (i < 0) return null; const c = ch[i];
  const ws = c.t.map((t) => t.replace(/[^A-Za-z0-9$%'?!,.\-]/g, '').toUpperCase());
  const keep = ws.map((w, k) => [w, (c.w[k] - c.a) / 1000] as [string, number]).filter(([w]) => w);
  // greedy 2-line split: line 1 ≤ 14 chars
  let n1 = 0, len = 0; for (const [w] of keep) { if (n1 > 0 && len + w.length > 14) break; len += w.length + 1; n1++; }
  const lines = [keep.slice(0, n1), keep.slice(n1)].filter((l) => l.length);
  const st = DEAG[CAPTION_ROT[i % CAPTION_ROT.length]]; const t = (o - c.a) / 1000, life = (c.b - c.a) / 1000;
  return <div style={{position: 'absolute', left: 0, right: 0, top: y - 70, textAlign: 'center'}}>
    {lines.map((l, li) => <DeagText key={li} st={st} words={l.map(([w]) => w)} wt={l.map(([, at]) => at)} t={t} life={life} sizeMul={1.08} lite
      acc={(k) => li === lines.length - 1 && k === l.length - 1} />)}</div>;
};
export const Jorho = ({s}: {s: Spec}) => {
  const frame = useCurrentFrame();
  const o = (frame / FPS) * 1000;
  // the shot list is in output time; Cam asks by source time, so keep a reverse lookup on the output clock
  const cam: CamCfg = {src: s.src, tl: s.tl, track: s.track, grade: s.grade ?? GRADE, box: s.full ? [1080, 1920] : [1080, BOX_H], baseH: s.full ? 900 : 640, faceY: s.full ? 0.4 : 0.42, wideX: s.wideX,
    who: () => shotAt(s.shots, o)};
  return <Frame o={o} top={s.top} light={s.light} full={s.full} emoji={s.topEmoji} intro={s.intro}
    over={<>
      {s.overlay?.(o, (who) => {
        const r = camRect(cam, o); const fa = faceAt(s.track, who, r.src);
        const top = s.full ? 0 : s.light ? LIGHT.box[0] - (BOX_H - (LIGHT.box[1] - LIGHT.box[0])) / 2 : BOX_TOP;
        return {x: (fa.x - r.x0) * r.k, y: top + (fa.y - r.y0) * r.k, k: r.k};
      })}
      {!inAny(o, s.capsOff ?? []) && (s.textpro ? <TextProCaps o={o} words={s.words} y={s.wordY} off={s.capsOff ?? []} /> : s.speed ? <SpeedCaps caps={speedCaps(s.words, s.capsOff ?? [])} y={s.wordY - 60} /> : s.full || s.phrase ? <PhraseCaps o={o} words={s.words} y={s.wordY} /> : <OneWord o={o} words={s.words} y={s.wordY} size={s.capSize} />)}
      <SpeechTrack src={s.src} tl={s.tl} gain={1.05 * (s.speechGain ?? 1)} duck={s.vo || s.mute ? (t) => (s.vo && t < s.vo.to - s.vo.from + 150 ? 0.12 : 1) * (inAny(t, s.mute ?? []) ? 0 : 1) : undefined} />
      {s.vo && <Sequence durationInFrames={Math.round(((s.vo.to - s.vo.from) / 1000) * FPS)}><Audio src={staticFile(s.vo.file)} trimBefore={Math.round((s.vo.from / 1000) * FPS)} /></Sequence>}
      <Music file={s.music.file} songFrom={s.music.from} level={(t) => (s.music.until !== undefined && t >= s.music.until ? 0 : musicGain(s.music.file) * (s.music.gain ?? 1) * Math.min(1, (s.tl.total - t) / 400) * duckK(t, s.music.dips ?? [], s.music.floor ?? 0.25, s.music.ramp ?? 0)
        * (s.music.start !== undefined ? Math.max(0, Math.min(1, (t - s.music.start) / 120)) : 1)
        * (s.music.swell && t >= s.music.swell[0] ? 1 + (s.music.swell[1] - 1) * Math.min(1, (t - s.music.swell[0]) / 250) : 1))} />
      <SfxTrack list={[
        sfx('jorho-ting', 0, 0.38),
        ...s.strobes.map((t) => sfx('jorho-flash', t, 0.45)),
        ...s.swish.map((t) => sfx('jorho-swish', t, 0.3)),
        ...(s.beeps ?? []).map((t) => sfx('jorho-beep', t, 0.25)),
        ...(s.extraSfx ?? []),
        ...(s.fah ?? []).map((t) => sfx('fahhh', t, s.fahVol ?? 0.32, 1500)),
        ...(s.awkward ?? []).map((w) => sfx(w.sfx ?? 'ja-ding', w.at, w.sfx === 'crickets' ? 0.25 : 0.3, w.sfx === 'crickets' ? 2000 : 1300)),
      ]} />
    </>}>
    <AbsoluteFill style={{filter: strobe(o, s.strobes) || undefined}}>
      {s.camFx ? <AbsoluteFill style={s.camFx(o)}><Cam c={cam} o={o} /></AbsoluteFill> : <Cam c={cam} o={o} />}
      {[...(s.cut ? [s.cut] : []), ...(s.cuts ?? [])].map((c) => <Cutout key={c.file} o={o} {...c} />)}
    </AbsoluteFill>
    {s.full ? <div style={{position: 'absolute', left: 0, top: BOX_TOP, width: 1080, height: BOX_H}}>{s.inBox?.(o)}</div> : s.inBox?.(o)}
    <Tints o={o} list={s.tints} />
  </Frame>;
};

// ---- u4 · "Peyton Manning called me about my signature" --------------------------------------------------------
const pTl = timeline([[1000, 1620, 480], [1620, 2300], [2700, 7100], [7700, 9500], [11300, 13050], [13600, 14450], [14800, 19950]]);
export const PEYTON_MS = pTl.total;
const P = {peyton: pTl.out(1680), called: pTl.out(4440), nice: pTl.out(9040), real: pTl.out(12420), text: pTl.out(17640), great: pTl.out(19640)};
const PEYTON: Spec = {
  tl: pTl, src: 'pod2/u4_peyton.mp4', track: peytonTrack as unknown as Track, top: 'Imagine having Peyton Manning on speed dial', wordY: 1170, wideX: 700,
  words: wordsFrom(peytonWords, pTl, {}, {Peyton: '#21F5E6', Manning: '#21F5E6'}),
  shots: [[0, 'W'], [P.called + STROBE_CUT, 'M'], [pTl.segOut[3], 'W'], [pTl.segOut[4], 'L'], [pTl.segOut[5], 'W'], [pTl.segOut[6], 'M'], [P.text - 240 + STROBE_CUT, 'W']],
  strobes: [P.called, P.text - 240],
  beeps: [pTl.segOut[0] + 620],
  tints: [[P.peyton, GREEN], [P.nice, GREEN], [P.real, RED], [P.great, GREEN]],
  swish: [P.peyton, P.nice, P.great],
  cut: {file: 'peyton.png', from: P.peyton, to: P.called - 120, x: 270, h: 640},
  music: {file: 'blue-yung-kai.mp3', from: 37240 - P.called, level: 0.33},
};
export const JorhoPeyton = () => <Jorho s={PEYTON} />;

// ---- t2 · "dream golf foursome: throw Jesus in there … Tiger, the goat" ----------------------------------------
const gTl = timeline([[11250, 13900], [16820, 18500], [32200, 33440, 480], [33440, 34150], [34750, 35700], [45450, 48450], [50400, 54400]]);
export const GOLF_MS = gTl.total;
const G = {dream: gTl.out(12380), humans: gTl.out(17740), jesus: gTl.out(33460), like: gTl.out(34780), tiger: gTl.out(48000), world: gTl.out(52140),
  heIs: gTl.out(52760)};
const GOLF: Spec = {
  tl: gTl, src: 'pod/t2_dream_golf_four.mp4', track: golfTrack as unknown as Track, top: "Trevor's dream golf foursome is undefeated", wordY: 1150, wideX: 720,
  words: wordsFrom(golfWords, gTl, {for: 'four', '-time': 'time'}, {Jesus: '#F9FC35', Tiger: '#21F5E6', goat: '#58EE28'}),
  shots: [[0, 'W'], [gTl.segOut[2], 'L'], [G.jesus + STROBE_CUT, 'M'], [gTl.segOut[5], 'W'], [G.heIs - 200 + STROBE_CUT, 'M']],
  strobes: [G.jesus, G.heIs - 200],
  beeps: [gTl.segOut[2] + 1240],
  tints: [[G.dream, GREEN], [G.humans, GREEN], [G.like, RED], [G.tiger, GREEN]],
  swish: [G.dream, G.humans, G.tiger],
  cut: {file: 'tiger.png', from: G.tiger, to: G.world + 250, x: 290, h: 640},
  music: {file: 'du-bist-full.mp3', from: 42050 - G.jesus, level: 0.32},
};
export const JorhoGolf = () => <Jorho s={GOLF} />;

// ---- u3 · "this card was $20,000… what is it now? 500 bucks maybe" ---------------------------------------------
const rTl = timeline([[0, 1780], [1780, 2900, 480], [2900, 6000], [7000, 9600], [27050, 27900], [28950, 33700]]);
export const REDEEM_MS = rTl.total;
const RD = {k20: rTl.out(1140), d200: rTl.segOut[2], maybe: rTl.out(5520), redeem: rTl.out(8840), sale: rTl.out(32460) - 200};
const REDEEM: Spec = {
  tl: rTl, src: 'pod2/u3_redemptions.mp4', track: redeemTrack as unknown as Track, top: 'Imagine your card going from $20,000 to $500', wordY: 1160, wideX: 700,
  words: wordsFrom(redeemWords, rTl, {'20': '$20,000', '000': '', '200': '$200?', '500': '$500'}, {'$20,000': '#58EE28', '$500': '#F9FC35', redeem: '#21F5E6'}),
  shots: [[0, 'W'], [RD.d200 + STROBE_CUT, 'M'], [rTl.segOut[3], 'R'], [rTl.segOut[4], 'M'], [rTl.segOut[5], 'W'], [RD.sale + STROBE_CUT, 'M']],
  strobes: [RD.d200, RD.sale],
  beeps: [rTl.segOut[1] + 1120],
  tints: [[RD.k20, GREEN], [RD.maybe, RED], [RD.redeem, GREEN]],
  swish: [RD.k20, RD.redeem],
  music: {file: 'du-bist-full.mp3', from: 42050 - RD.d200, level: 0.32},
};
export const JorhoRedeem = () => <Jorho s={REDEEM} />;

// ---- u6 · "Liam Coen has taught me more in this past year than my whole football life" ---------------------------
const cTl = timeline([[4700, 6500, 480], [6500, 7900], [11400, 17950], [18300, 23000]]);
export const COEN_MS = cTl.total;
const C = {liam: cTl.segOut[1], taught: cTl.out(7280), life: cTl.out(14800), why: cTl.out(17240), yeah: cTl.segOut[3], half: cTl.out(21680)};
const COEN: Spec = {
  tl: cTl, src: 'pod2/u6_coen_duo.mp4', track: coenTrack as unknown as Track, top: "Liam Coen really changed Trevor's whole game fr", wordY: 1160, wideX: 690,
  words: wordsFrom(coenWords, cTl, {Cohen: 'Coen'}, {Liam: '#21F5E6', Coen: '#21F5E6', definitely: '#58EE28'}),
  shots: [[0, 'W'], [C.liam + STROBE_CUT, 'L'], [cTl.segOut[2], 'W'], [C.yeah + STROBE_CUT, 'M']],
  strobes: [C.liam, C.yeah],
  beeps: [cTl.segOut[0] + 1800],
  tints: [[C.liam + STROBE_CUT, GREEN], [C.taught, GREEN], [C.life, GREEN], [C.why, RED], [C.half, GREEN]],
  swish: [C.liam + STROBE_CUT, C.taught, C.life, C.half],
  cut: {file: 'coen.png', from: C.liam + STROBE_CUT, to: C.life - 300, x: 250, h: 640},
  music: {file: 'blue-yung-kai.mp3', from: 37240 - C.yeah, level: 0.33},
};
export const JorhoCoen = () => <Jorho s={COEN} />;

// ---- t1 · "you have a goated pen … have you ever seen [beep] Anthony Richardson's? His auto looks like an ant" -------
const aTl = timeline([[3400, 4980], [9340, 12020], [12160, 12750, 480], [12750, 25260], [25500, 27400]]);
export const ANT_MS = aTl.total;
const A = {goated: aTl.out(3960), anthony: aTl.segOut[3], haveNt: aTl.out(14700), auto: aTl.out(14980), ant: aTl.out(16160),
  big: aTl.out(19020), mention: aTl.out(20640), consistent: aTl.out(21540), look: aTl.out(23860), goated2: aTl.out(26900)};
const ANT: Spec = {
  tl: aTl, src: 'pod/t1_tiger_auto_pen.mp4', track: antTrack as unknown as Track, top: 'Bro said his autograph looks like an ant', wordY: 1170, wideX: 760,
  words: wordsFrom(antWords, aTl, {goaded: 'goated', "Richardson's": 'Richardson'}, {Anthony: '#21F5E6', Richardson: '#21F5E6', ant: '#F9FC35', goated: '#58EE28'}),
  shots: [[0, 'W'], [aTl.segOut[1], 'M'], [A.anthony + STROBE_CUT, 'L'], [A.haveNt, 'M'], [A.auto, 'L'], [A.big + STROBE_CUT, 'W'], [A.mention, 'R'],
    [A.look, 'M'], [aTl.segOut[4], 'W']],
  strobes: [A.anthony, A.big],
  beeps: [aTl.segOut[2] + 590],
  tints: [[A.goated, GREEN], [A.anthony + STROBE_CUT, GREEN], [A.ant, RED], [A.consistent, GREEN], [A.goated2, GREEN]],
  swish: [A.goated, A.anthony + STROBE_CUT, A.consistent, A.goated2],
  cut: {file: 'richardson.png', from: A.anthony + STROBE_CUT, to: A.ant + 700, x: 610, h: 500},
  music: {file: 'du-bist-full.mp3', from: 42051 - A.anthony, level: 0.32},
};
export const JorhoAnt = () => <Jorho s={ANT} />;

// ---- t5 · "Josh Allen, true gold … that's not rookie Josh Allen, that is the real Josh Hines-Allen" ----------------
const jTl = timeline([[1660, 4900], [10600, 12520, 480], [12520, 16800], [18100, 25640]]);
export const JOSH_MS = jTl.total;
const J = {gold: jTl.out(2580), josh: jTl.segOut[2], fire: jTl.out(16400), rookie: jTl.out(18500), not: jTl.out(19380), real: jTl.out(22040),
  hines: jTl.out(22800), changed: jTl.out(24840)};
const JOSH: Spec = {
  tl: jTl, src: 'pod/t5_ex_teammate.mp4', track: joshTrack as unknown as Track, top: "Pulled Josh Allen but it's the wrong Josh Allen", wordY: 1170, wideX: 820,
  words: wordsFrom(joshWords, jTl, {Heinz: 'Hines'}, {Josh: '#21F5E6', Allen: '#21F5E6', Hines: '#58EE28', gold: '#F9FC35'}),
  shots: [[0, 'W'], [J.josh + STROBE_CUT, 'M'], [jTl.out(15120), 'W'], [jTl.segOut[3], 'M'], [J.real + STROBE_CUT, 'W'], [J.changed, 'M']],
  strobes: [J.josh, J.real],
  beeps: [jTl.segOut[1] + 1920],
  tints: [[J.gold, GREEN], [J.josh + STROBE_CUT, GREEN], [J.fire, GREEN], [J.not, RED], [J.hines, GREEN]],
  swish: [J.gold, J.josh + STROBE_CUT, J.fire, J.hines],
  cuts: [{file: 'josh_allen.png', from: J.josh + STROBE_CUT, to: J.not + 300, x: 640, h: 520},
    {file: 'hines_allen.png', from: J.hines, to: J.changed + 500, x: 560, h: 420}],
  music: {file: 'du-bist-full.mp3', from: 83336 - J.josh, level: 0.32},
};
export const JorhoJosh = () => <Jorho s={JOSH} />;

// ---- t3 · "everybody knows the Traveling Trevors… I was like these guys are [beep] whacked … we need more Jags fans" --
const tTl = timeline([[59480, 63040], [64360, 66720], [77860, 83040, 480], [83040, 84200], [91560, 92900], [96990, 98440], [99990, 105440]]);
export const TRAV_MS = tTl.total;
const T = {trav: tTl.out(60340), videos: tTl.out(65080), dude: tTl.out(81480), whacked: tTl.segOut[3], second: tTl.segOut[4], funny: tTl.out(97920),
  jags: tTl.out(100740), about: tTl.out(104100)};
const TRAV: Spec = {
  tl: tTl, src: 'pod/t3_traveling_trevors.mp4', track: travTrack as unknown as Track, top: "Trevor's first thoughts on the Traveling Trevors", wordY: 1170, wideX: 715,
  words: wordsFrom(travWords, tTl, {uh: '', trevers: 'Trevors', traveling: 'Traveling', i: 'I', Jax: 'Jags', whacked: 'whacked'},
    {Traveling: '#21F5E6', Trevors: '#21F5E6', whacked: '#F9FC35', funny: '#58EE28', Jags: '#58EE28'})
    .filter((w) => !(w.at >= tTl.segOut[3] + 200 && w.at < tTl.segOut[4])), // no caption over the laugh
  shots: [[0, 'W'], [tTl.out(59800), 'L'], [tTl.segOut[1], 'M'], [tTl.segOut[2], 'W'], [T.dude, 'M'], [T.whacked + STROBE_CUT, 'W'], [T.second, 'M'],
    [T.jags + STROBE_CUT, 'W'], [T.about, 'M']],
  strobes: [T.whacked, T.jags],
  beeps: [tTl.segOut[2] + 5180],
  tints: [[T.trav, GREEN], [T.videos, GREEN], [T.whacked + 420, RED], [T.funny, GREEN], [T.jags + STROBE_CUT, GREEN]],
  swish: [T.trav, T.videos, T.funny, T.jags + STROBE_CUT],
  music: {file: 'blue-yung-kai.mp3', from: 37245 - T.whacked, level: 0.33},
};
export const JorhoTrav = () => <Jorho s={TRAV} />;

// ================= batch 5 (2026-11-01): 3 new clips + 2 new moments from clips used before =====================
// ---- t3 (first half) · "coaches only roll you right… so I threw way more going to my [beep] left" ----------------------
const lTl = timeline([[16200, 18900], [22400, 23760], [25700, 31260], [32050, 33300], [33820, 36040, 480], [36040, 36520], [44780, 46300],
  [46700, 50600], [50800, 52800]]);
export const LEFTY_J_MS = lTl.total;
const L = {kid: lTl.out(18080), right: lTl.out(28740), hated: lTl.out(32800), left: lTl.segOut[5], better: lTl.out(48840), best: lTl.segOut[8]};
const LEFTY: Spec = {
  tl: lTl, src: 'pod/t3_traveling_trevors.mp4', track: travTrack as unknown as Track, top: 'Trevor trained himself to throw better going left', wordY: 1170, wideX: 715,
  words: wordsFrom(travWords, lTl, {}, {left: '#58EE28', right: '#F9FC35', hated: '#21F5E6', best: '#58EE28'}),
  shots: [[0, 'M'], [lTl.segOut[2], 'W'], [lTl.segOut[3], 'M'], [L.left + STROBE_CUT, 'W'], [lTl.segOut[6], 'M'], [L.best + STROBE_CUT, 'L']],
  strobes: [L.left, L.best],
  beeps: [lTl.segOut[4] + 2220],
  tints: [[L.kid, GREEN], [L.hated, RED], [L.left + STROBE_CUT, GREEN], [L.better, GREEN]],
  swish: [L.kid, L.left + STROBE_CUT, L.better],
  music: {file: 'jorho-qkthr.mp3', from: 28003 - L.left, level: 0.42}, // user track (2026-11-01)
};
export const JorhoLefty = () => <Jorho s={LEFTY} />;

// ---- t4 · "a signed ticket from your [beep] national championship game… that's for me?" ---------------------------------
const kTl = timeline([[9780, 11500], [12300, 13660], [14340, 17300], [21520, 23930, 480], [23930, 29000], [29400, 29800], [31800, 33300], [35500, 36100]]);
export const TICKET_J_MS = kTl.total;
const K2 = {gift: kTl.out(11260), weird: kTl.out(14680), national: kTl.segOut[4], mvp: kTl.out(25680), forMe: kTl.segOut[6], thank: kTl.out(33120),
  awesome: kTl.segOut[7]};
const TICKET: Spec = {
  tl: kTl, src: 'pod/t4_natty_ticket.mp4', track: ticketTrack as unknown as Track, top: 'Gifting Trevor a ticket to his own natty game', wordY: 1170, wideX: 760,
  words: wordsFrom(ticketWords, kTl, {}, {gift: '#58EE28', national: '#21F5E6', championship: '#21F5E6', MVP: '#F9FC35', Clemson: '#58EE28'}),
  shots: [[0, 'W'], [kTl.segOut[2], 'M'], [kTl.segOut[3], 'W'], [K2.national + STROBE_CUT, 'M'], [kTl.segOut[5], 'W'], [K2.forMe, 'M'], [K2.awesome - 240 + STROBE_CUT, 'W']],
  strobes: [K2.national, K2.awesome - 240],
  beeps: [kTl.segOut[3] + 2410],
  tints: [[K2.gift, GREEN], [K2.weird, RED], [K2.national + STROBE_CUT, GREEN], [K2.mvp, GREEN], [K2.thank, GREEN]],
  swish: [K2.gift, K2.national + STROBE_CUT, K2.mvp, K2.thank],
  music: {file: 'jorho-lullaby.mp3', from: 59977 - K2.national, level: 0.42}, // user track (2026-11-01)
};
export const JorhoTicket = () => <Jorho s={TICKET} />;

// ---- u2 · "you get a [beep] PSA 10… you point and go 10, 10, 10" -----------------------------------------------------
const yTl = timeline([[3940, 8100], [8380, 9000], [9480, 11500], [16800, 18200], [20800, 22640, 480], [22640, 25400], [25480, 28200], [28600, 29700],
  [30700, 31500], [31900, 32600]]);
export const CELLY_J_MS = yTl.total;
const Y = {celly: yTl.out(5200), maybe: yTl.segOut[1], psa: yTl.segOut[5], ten: yTl.out(27580), easy: yTl.out(28660), like: yTl.segOut[8], yo: yTl.segOut[9]};
const CELLY: Spec = {
  tl: yTl, src: 'pod2/u2_psa10_celly.mp4', track: cellyTrack as unknown as Track, top: "Trevor's new touchdown celly is a PSA 10 fr", wordY: 1170, wideX: 760,
  words: wordsFrom(cellyWords, yTl, {selly: 'celly', '1010': '10', tutti: 'TD'}, {celly: '#58EE28', touchdown: '#58EE28', PSA: '#21F5E6', '10': '#F9FC35'}),
  shots: [[0, 'W'], [Y.maybe, 'M'], [yTl.segOut[2], 'W'], [Y.psa + STROBE_CUT, 'M'], [yTl.segOut[6], 'W'], [Y.ten + STROBE_CUT, 'M'], [Y.like, 'W']],
  strobes: [Y.psa, Y.ten],
  beeps: [yTl.segOut[4] + 1840],
  tints: [[Y.celly, GREEN], [Y.maybe, RED], [Y.psa + STROBE_CUT, GREEN], [Y.easy, GREEN], [Y.yo, GREEN]],
  swish: [Y.celly, Y.psa + STROBE_CUT, Y.easy, Y.yo],
  music: {file: 'jorho-lullaby.mp3', from: 120465 - Y.psa, level: 0.42}, // user pick (2026-11-01); later section than JorhoTicket
};
export const JorhoCelly = () => <Jorho s={CELLY} />;

// ---- t2 (later) · "I've had this in my PC for four years… exquisite, [beep] Tiger, game-worn patch auto" -----------------
const gT = timeline([[76800, 81300], [82000, 86060, 480], [86060, 91400], [97560, 102940], [105580, 108300]]);
export const TIGER_J_MS = gT.total;
const TG = {gifts: gT.out(78900), four: gT.out(83400), tiger: gT.segOut[2], auto: gT.out(88880), wow: gT.out(102500), golfer: gT.out(107800)};
const TIGERGIFT: Spec = {
  tl: gT, src: 'pod/t2_dream_golf_four.mp4', track: golfTrack as unknown as Track, top: 'Imagine getting this as a gift for being a golfer', wordY: 1150, wideX: 720,
  words: wordsFrom(golfWords, gT, {'-5': '9.5', '9': ''}, {Tiger: '#21F5E6', Game: '#58EE28', worn: '#58EE28', Auto: '#F9FC35', golfer: '#58EE28'}),
  shots: [[0, 'W'], [gT.segOut[1], 'L'], [TG.tiger + STROBE_CUT, 'M'], [gT.segOut[3], 'W'], [gT.segOut[4], 'M']],
  strobes: [TG.tiger, gT.segOut[4]],
  beeps: [gT.segOut[1] + 4060],
  tints: [[TG.gifts, GREEN], [TG.tiger + STROBE_CUT, GREEN], [TG.auto, GREEN], [TG.wow, GREEN], [TG.golfer + 300, RED]],
  swish: [TG.gifts, TG.tiger + STROBE_CUT, TG.auto, TG.wow],
  cut: {file: 'tiger.png', from: TG.tiger + STROBE_CUT, to: gT.segOut[3] - 200, x: 600, h: 520},
  music: {file: 'blue-yung-kai.mp3', from: 60209 - TG.tiger, level: 0.33},
};
export const JorhoTigerGift = () => <Jorho s={TIGERGIFT} />;

// ---- u5 · "All hail the king" ×3 … [beep] "Boys." (13.8 s source → freeze holds bring it to 15 s) ------------------------
const eTl = timeline([[0, 9800, 480], [9800, 13500, 1160]]);
export const ENTERS_J_MS = eTl.total;
const EN = {king1: eTl.out(1460), king2: eTl.out(3960), king3: eTl.out(6280), boys: eTl.segOut[1] + 40, here: eTl.out(12820)};
const ENTERS: Spec = {
  tl: eTl, src: 'pod2/u5_trevor_enters.mp4', track: entersTrack as unknown as Track, top: 'When Trevor Lawrence walks into your stream', wordY: 1170, wideX: 960,
  words: wordsFrom(entersWords, eTl, {}, {king: '#F9FC35', Boys: '#58EE28'}),
  shots: [[0, 'W'], [EN.king2 + STROBE_CUT, 'M'], [EN.king3, 'W'], [EN.boys + STROBE_CUT, 'M']],
  strobes: [EN.king2, EN.boys],
  beeps: [eTl.segOut[0] + 9800],
  tints: [[EN.king1, GREEN], [EN.king3, GREEN], [EN.boys + STROBE_CUT, GREEN], [EN.here, GREEN]],
  swish: [EN.king1, EN.king3, EN.boys + STROBE_CUT],
  music: {file: 'du-bist-full.mp3', from: 90093 - EN.king2, level: 0.32},
};
export const JorhoEnters = () => <Jorho s={ENTERS} />;

// test of the light look on the same source as the top performer (not a deliverable)
export const JorhoTicketLight = () => <Jorho s={{...TICKET, light: true, wordY: 1290}} />;

// ---- DEMO of the top-performer formula (gift_ticket): t1 "his auto looks like an ant" -------------------------------------
// paradox top line, light look, one arc 15.7 s, 3 meme pops on trigger words, 1 strobe, no beep, quiet music.
const fTl = timeline([[9340, 12020], [12160, 20380], [20460, 22200], [24080, 25260], [25500, 27400]]);
export const FORMULA_MS = fTl.total;
const FM = {anthony: fTl.out(12800), haveNt: fTl.out(14700), auto: fTl.out(14980), ant: fTl.out(16160), big: fTl.out(19020), respect: fTl.out(19940),
  mention: fTl.segOut[2], look: fTl.segOut[3], goated: fTl.out(26900)};
const FORMULA: Spec = {
  tl: fTl, src: 'pod/t1_tiger_auto_pen.mp4', track: antTrack as unknown as Track, top: 'His autograph is smaller than an ant', wordY: 1290, wideX: 760, light: true,
  words: wordsFrom(antWords, fTl, {goaded: 'goated', "Richardson's": 'Richardson'}, {Anthony: '#21F5E6', Richardson: '#21F5E6', ant: '#F9FC35', goated: '#58EE28'}),
  shots: [[0, 'W'], [FM.anthony, 'L'], [FM.haveNt, 'M'], [FM.auto, 'L'], [FM.ant + STROBE_CUT, 'L'], [FM.big, 'W'], [FM.mention, 'R'], [FM.look, 'M'], [fTl.segOut[4], 'W']],
  strobes: [FM.ant],
  fah: [fTl.out(16380)], // right after "…looks like an ANT"
  awkward: [{at: FM.haveNt}], // "…no disrespect." / "I haven't." (awkward-moment ding)
  tints: [[FM.goated, GREEN]],
  swish: [FM.anthony, FM.goated],
  music: {file: 'du-bist-full.mp3', from: 42051 - FM.ant, level: 0},
  overlay: (o) => <>
    <MemePop o={o} at={FM.anthony} to={FM.haveNt + 400} src="img/jorho/richardson.png" x={330} y={1462} size={420} />
    <MemePop o={o} at={FM.ant} to={FM.big} src="emoji-ios/1f41c.png" x={390} y={1480} size={300} />
    <MemePop o={o} at={FM.respect} to={FM.mention + 300} src="emoji-ios/1f480.png" x={390} y={1480} size={300} />
  </>,
};
export const JorhoFormulaAnt = () => <Jorho s={FORMULA} />;

// ---- NBA GOAT (Delly) · Jorho + top-performer formula (2026-11-01) ------------------------------------------------------
// public/pod/nba_goat.mp4 (1920x1080, 18.8 s). Word times are the audio-verified phrase times from vault "NBA GOAT pick".
export const gTrack = {stepMs: 1000, fromMs: 0, L: Array(20).fill([440, 488]), M: Array(20).fill([980, 460]), R: Array(20).fill([1490, 505])} as unknown as Track;
const ngTl = timeline([[0, 1800], [2250, 3600], [4350, 7450], [7450, 10500], [12950, 13980], [13980, 15000], [15000, 17400], [17450, 18760]]); // v2: no beep hold
export const NBAGOAT_MS = ngTl.total;
export const NG_RAW: [string, number][] = [['Bring', 20], ['it', 200], ['up,', 330], ['but', 560], ['I', 700], ['want', 800], ['to', 950], ['ask', 1050], ['you', 1250],
  ['the', 1350], ['question', 1450], ['before', 1650], ['Who', 2300], ['is', 2560], ['your', 2760], ['NBA', 2960], ['GOAT?', 3260], ['NBA', 4400], ['GOAT?', 4850],
  ['Greatest', 5560], ['of', 6050], ['all', 6250], ['time', 6420], ['NBA', 6650], ['player', 7000], ['Gotta', 13480], ['be', 13800], ['Matthew', 14000],
  ['Dellavedova', 14350], ['I', 17500], ['can', 17650], ['feel', 17800], ['the', 18050], ['tension', 18200]];
const NG = {goat: ngTl.out(3260), goat2: ngTl.out(4850), quiet: ngTl.segOut[3], gotta: ngTl.segOut[4], name: ngTl.segOut[5], delly: ngTl.out(14350),
  laugh: ngTl.out(15100), tension: ngTl.segOut[7]};
const NBAGOAT: Spec = {
  tl: ngTl, src: 'pod/nba_goat.mp4', track: gTrack, top: 'His NBA GOAT has never been an All-Star', wordY: 1290, wideX: 960, light: true,
  words: wordsFrom(NG_RAW.map(([text, startMs]) => ({text, startMs})), ngTl, {}, {NBA: '#F9FC35', GOAT: '#58EE28', Matthew: '#21F5E6', Dellavedova: '#21F5E6',
    tension: '#F9FC35'}),
  shots: [[0, 'W'], [ngTl.segOut[1], 'L'], [ngTl.segOut[2], 'M'], [ngTl.out(5560), 'L'], [NG.quiet, 'M'], [NG.name + STROBE_CUT, 'M'], [NG.laugh, 'W'], [NG.tension, 'R']],
  strobes: [NG.name],
  tints: [[NG.goat, GREEN], [NG.laugh + 200, RED]],
  swish: [NG.goat],
  fah: [ngTl.out(14950)],
  awkward: [{at: NG.quiet + 300, sfx: 'crickets'}],
  // v2 (user: stop overusing the beep + Du bist): Jeopardy think music under the question/silence, hard stop before the answer;
  // Curb Your Enthusiasm credits on the laugh after "Dellavedova"
  music: {file: 'Jeopardy_Think.mp3', from: 150, level: 0, until: NG.gotta},
  extraSfx: [sfx('curb-credits', NG.laugh + 250, 0.6)],
  overlay: (o) => <>
    <MemePop o={o} at={NG.goat} to={NG.goat2 + 600} src="cutouts/lebron.png" x={330} y={1450} size={420} />
    <MemePop o={o} at={NG.name + STROBE_CUT} to={NG.laugh + 600} src="cutouts/delly1.png" x={330} y={1450} size={420} />
    <MemePop o={o} at={NG.laugh + 650} to={NG.tension} src="emoji-ios/1f480.png" x={390} y={1480} size={300} />
  </>,
};
export const JorhoNbaGoat = () => <Jorho s={NBAGOAT} />;

// ---- PLAYBOOK DEMO (2026-11-01): t3 "these guys are whacked", black look, every playbook step -----------------------------
const pbTl = timeline([[59480, 63040], [64360, 66720], [77860, 84200], [96990, 98440], [99990, 101720]]);
export const PLAYBOOK_DEMO_MS = pbTl.total;
const PB = {trav: pbTl.out(60340), trevor: pbTl.segOut[1], whacked: pbTl.out(83060), funny: pbTl.out(97920), jags: pbTl.out(100740)};
const PLAYBOOK_DEMO: Spec = {
  tl: pbTl, src: 'pod/t3_traveling_trevors.mp4', track: travTrack as unknown as Track, top: 'Trevor thinks his biggest fans are whacked', wordY: 1300, wideX: 715,
  words: wordsFrom(travWords, pbTl, {uh: '', trevers: 'Trevors', traveling: 'Traveling', i: 'I', Jax: 'Jags'},
    {Traveling: '#21F5E6', Trevors: '#21F5E6', whacked: '#F9FC35', funny: '#58EE28', Jags: '#58EE28'}),
  shots: [[0, 'L'], [PB.trevor, 'M'], [PB.whacked + STROBE_CUT, 'W'], [pbTl.segOut[3], 'M']],
  strobes: [PB.whacked],
  tints: [[PB.trav, GREEN], [PB.whacked + 380, RED]],
  swish: [PB.trav],
  fah: [PB.whacked + 300],
  music: {file: 'joyful-chess-slowed.mp3', from: 20062 - PB.whacked, level: 0}, // user add 2026-11-01; strobe on a beat
  overlay: (o, face) => <>
    {/* anchored to the tracked faces: label just above the wig guy's head, arrow tip right next to Trevor's face */}
    <Asterisk o={o} a={800} b={2400} text="the traveling trevors" cx={Math.min(800, Math.max(280, face('L').x))} y={face('L').y - 300} color="#21F5E6" />
    <CallOut o={o} a={PB.trevor + 150} b={PB.trevor + 2300} x={face('M').x + 70} y={face('M').y - 90} label="TREVOR LAWRENCE" flip />
    <MemePop o={o} at={PB.whacked + STROBE_CUT} to={PB.whacked + 1500} src="emoji-ios/1f480.png" x={660} y={1000} size={300} />
    <Asterisk o={o} a={PB.whacked + 1300} b={pbTl.segOut[3]} text="fans in shambles" y={520} />
  </>,
};
export const JorhoPlaybookDemo = () => <Jorho s={PLAYBOOK_DEMO} />;

// ---- Lefty v4 (user 2026-11-01): intro voiceover "Trevor Lawrence explains why he throws better… going left", NO beep pause ------
import leftyVo from '../../public/narr/lefty_intro.json';
const lvTl = timeline([[13400, 18900], [22400, 23760], [25700, 31260], [32050, 33300], [33820, 36040], [36040, 36520], [44780, 46300], [46700, 50600],
  [50800, 52800]]);
export const LEFTY_VO_MS = lvTl.total;
const VO_LEN = 4120 - 20;
const LV = {kid: lvTl.out(18080), hated: lvTl.out(32800), left: lvTl.segOut[5], better: lvTl.out(48840), best: lvTl.segOut[8]};
const VO_WORDS: Word[] = leftyVo[0].words.map((w: {text: string; at: number}) => ({text: w.text.replace(/[.,]$/, ''), at: w.at - 20,
  color: /Trevor|Lawrence/.test(w.text) ? '#21F5E6' : /left/i.test(w.text) ? '#58EE28' : undefined})) as Word[];
const LEFTY_VO: Spec = {
  ...LEFTY, tl: lvTl,
  vo: {file: 'narr/lefty_intro_loud.mp3', from: 20, to: 4120, words: VO_WORDS},
  words: [...VO_WORDS.map((w, i) => ({...w, color: w.color ?? ['#F9FC35', '#FFFFFF'][i % 2]})),
    ...wordsFrom(travWords, lvTl, {}, {left: '#58EE28', right: '#F9FC35', hated: '#21F5E6', best: '#58EE28'}).filter((w) => w.at > VO_LEN + 150)],
  shots: [[0, 'M'], [lvTl.segOut[2], 'W'], [lvTl.segOut[3], 'M'], [LV.left + STROBE_CUT, 'W'], [lvTl.segOut[6], 'M'], [LV.best + STROBE_CUT, 'L']],
  strobes: [LV.left, LV.best],
  beeps: [],
  tints: [[LV.kid, GREEN], [LV.hated, RED], [LV.left + STROBE_CUT, GREEN], [LV.better, GREEN]],
  swish: [LV.kid, LV.left + STROBE_CUT, LV.better],
  music: {file: 'jorho-qkthr.mp3', from: 28003 - LV.left, level: 0.42},
};
export const JorhoLeftyVO = () => <Jorho s={LEFTY_VO} />;

// ================= BATCH 7 (2026-11-02): 5 Trevor clips in the Jorho PLAYBOOK style ======================================
const callTrevor = (o: number, face: (w: 'L' | 'M' | 'R') => {x: number; y: number; k: number}, a: number) =>
  <CallOut o={o} a={a} b={a + 2100} x={face('M').x + 70} y={face('M').y - 90} label="TREVOR LAWRENCE" flip />;

// 1 · NBA GOAT (black): question → *thinking* + crickets + Jeopardy → "Matthew Dellavedova" (strobe, big Delly, fahhh) → Curb + comment
const b1 = timeline([[0, 1800], [2250, 3600], [4350, 7450], [7450, 10500], [12950, 13980], [13980, 15000], [15000, 17400], [17450, 18760]]);
const B1 = {goat: b1.out(3260), trev: b1.segOut[2], quiet: b1.segOut[3], gotta: b1.segOut[4], name: b1.segOut[5], laugh: b1.out(15100), tension: b1.segOut[7]};
const NBA_B7: Spec = {
  tl: b1, src: 'pod/nba_goat.mp4', track: gTrack, top: "Trevor's NBA GOAT has never been an All-Star", wordY: 1300, wideX: 960,
  words: wordsFrom(NG_RAW.map(([text, startMs]) => ({text, startMs})), b1, {}, {NBA: '#F9FC35', GOAT: '#58EE28', Matthew: '#21F5E6', Dellavedova: '#21F5E6'}),
  shots: [[0, 'W'], [b1.segOut[1], 'L'], [B1.trev, 'M'], [b1.out(5560), 'L'], [B1.quiet, 'M'], [B1.name + STROBE_CUT, 'M'], [B1.laugh, 'W'], [B1.tension, 'R']],
  strobes: [B1.name], tints: [[B1.goat, GREEN], [B1.laugh + 200, RED]], swish: [B1.goat],
  fah: [b1.out(14950)], awkward: [{at: B1.quiet + 300, sfx: 'crickets'}],
  music: {file: 'Jeopardy_Think.mp3', from: 150, level: 0, until: B1.gotta}, extraSfx: [sfx('curb-credits', B1.laugh + 250, 0.6)],
  overlay: (o, face) => <>
    <Asterisk o={o} a={700} b={B1.trev} text="the easiest question in sports" y={500} color="#F9FC35" />
    {callTrevor(o, face, B1.trev + 100)}
    <Asterisk o={o} a={B1.quiet + 200} b={B1.gotta} text="thinking" cx={face('M').x} y={face('M').y - 300} color="#58EE28" />
    <MemePop o={o} at={B1.name + STROBE_CUT} to={B1.laugh + 500} src="cutouts/delly1.png" x={600} y={1000} size={440} />
    <Asterisk o={o} a={B1.laugh + 600} b={B1.tension} text="he was not joking" y={520} />
  </>,
};
export const B7NbaGoat = () => <Jorho s={NBA_B7} />;
export const B7_NBA_MS = b1.total;

// 2 · Peyton (light): Peyton cut-out on the name → "he called me… about my signature" (strobe) → "we text… he's great" → comment
const b2 = timeline([[1000, 1620], [1620, 2300], [2700, 7100], [7700, 9500], [11300, 13050], [13600, 14450], [14800, 19950]]);
const B2 = {peyton: b2.out(1680), called: b2.out(4440), sig: b2.out(2980), nice: b2.out(9040), real: b2.out(12420), text: b2.out(17640), great: b2.out(19640)};
const PEYTON_B7: Spec = {
  tl: b2, src: 'pod2/u4_peyton.mp4', track: peytonTrack as unknown as Track, top: 'Peyton called Trevor about his signature', wordY: 1290, wideX: 700,
  light: true,
  words: wordsFrom(peytonWords, b2, {}, {Peyton: '#21F5E6', Manning: '#21F5E6', signature: '#58EE28', nice: '#58EE28'}),
  shots: [[0, 'M'], [B2.called + STROBE_CUT, 'M'], [b2.segOut[3], 'W'], [b2.segOut[4], 'L'], [b2.segOut[5], 'W'], [b2.segOut[6], 'M']],
  strobes: [B2.called], tints: [[B2.peyton, GREEN], [B2.nice, GREEN], [B2.great, GREEN]], swish: [B2.peyton],
  music: {file: 'blue-yung-kai.mp3', from: 37245 - B2.called, level: 0},
  extraSfx: [sfx('ding-2', b2.segOut[1] + 200, 0.3)],
  overlay: (o, face) => <>
    <MemePop o={o} at={B2.peyton} to={B2.called + 400} src="img/jorho/peyton.png" x={330} y={1462} size={420} />
    {ringTrevor(o, face, b2.segOut[1] + 200)}
    <Asterisk o={o} a={B2.sig} b={B2.called} text="the signature" cx={face('M').x} y={face('M').y - 300} color="#58EE28" />
    <Asterisk o={o} a={B2.text} b={b2.total} text="the GOAT checks in" y={1500} color="#F9FC35" />
  </>,
};
export const B7Peyton = () => <Jorho s={PEYTON_B7} />;
export const B7_PEYTON_MS = b2.total;

// 3 · Redemptions (black): "$20,000… what is it now? $200? $500 maybe" (red, 💸, fahhh) → why → "people dislike that" → "most expensive sale ever"
const b3 = timeline([[0, 1780], [1780, 2900], [2900, 6000], [7000, 9600], [24100, 27900], [28950, 33700]]);
const B3 = {k20: b3.out(1140), now: b3.out(2580), maybe: b3.out(5520), redeem: b3.out(8840), dislike: b3.out(25940), sale: b3.out(32460)};
const REDEEM_B7: Spec = {
  tl: b3, src: 'pod2/u3_redemptions.mp4', track: redeemTrack as unknown as Track, top: 'His $20,000 card is worth $500 now', wordY: 1300, wideX: 700,
  words: wordsFrom(redeemWords, b3, {'20': '$20,000', '000': '', '200': '$200?', '500': '$500'}, {'$20,000': '#58EE28', '$500': '#F9FC35', redeem: '#21F5E6'}),
  shots: [[0, 'W'], [b3.segOut[2], 'M'], [b3.segOut[3], 'R'], [b3.segOut[4], 'W'], [b3.segOut[5], 'M']],
  strobes: [b3.segOut[2]], tints: [[B3.k20, GREEN], [B3.maybe, RED], [B3.sale, GREEN]], swish: [B3.k20],
  fah: [B3.maybe + 500],
  music: {file: 'joyful-chess-slowed.mp3', from: 20062 - b3.segOut[2], level: 0},
  extraSfx: [sfx('ding-2', b3.segOut[2] + 200, 0.3)],
  overlay: (o, face) => <>
    <Asterisk o={o} a={300} b={B3.now} text="$20,000 card" y={500} color="#58EE28" />
    {ringTrevor(o, face, b3.segOut[2] + 200)}
    <MemePop o={o} at={B3.maybe} to={B3.maybe + 1600} src="emoji-ios/1f4b8.png" x={680} y={1000} size={300} />
    <Asterisk o={o} a={B3.dislike} b={b3.segOut[5]} text="the hobby hates redemptions" y={520} color="#F9FC35" />
  </>,
};
export const B7Redeem = () => <Jorho s={REDEEM_B7} />;
export const B7_REDEEM_MS = b3.total;

// 4 · Golf foursome (black): "dream foursome?" → "throw Jesus in there" (strobe, fahhh, 💀 comment) → "Tiger, the goat"
const b4 = timeline([[11250, 13900], [16820, 18500], [32200, 34150], [34750, 35700], [35800, 36800], [45450, 48450], [50400, 54400]]);
const B4 = {dream: b4.out(12380), jesus: b4.out(33460), like: b4.segOut[3], unbel: b4.out(36500), tiger: b4.out(48000), goat: b4.out(53200)};
const GOLF_B7: Spec = {
  tl: b4, src: 'pod/t2_dream_golf_four.mp4', track: golfTrack as unknown as Track, top: "Trevor's golf foursome has Jesus in it", wordY: 1300, wideX: 720,
  words: wordsFrom(golfWords, b4, {for: 'four', '-time': 'time'}, {Jesus: '#F9FC35', Tiger: '#21F5E6', goat: '#58EE28', dream: '#58EE28'}),
  shots: [[0, 'W'], [b4.segOut[2], 'M'], [B4.jesus + STROBE_CUT, 'W'], [b4.segOut[5], 'M']],
  strobes: [B4.jesus], tints: [[B4.dream, GREEN], [B4.like, RED], [B4.tiger, GREEN]], swish: [B4.dream, B4.tiger],
  fah: [b4.out(34000)],
  music: {file: 'Monkeys_Spinning_Monkeys.mp3', from: 0, level: 0},
  overlay: (o, face) => <>
    <Asterisk o={o} a={600} b={b4.segOut[2]} text="dream golf foursome" y={500} color="#58EE28" />
    {callTrevor(o, face, b4.segOut[2] + 100)}
    <Asterisk o={o} a={B4.like + 200} b={b4.segOut[5]} text="nobody can beat that" y={520} />
    <MemePop o={o} at={B4.tiger} to={b4.total} src="img/jorho/tiger.png" x={560} y={1000} size={440} />
  </>,
};
export const B7Golf = () => <Jorho s={GOLF_B7} />;
export const B7_GOLF_MS = b4.total;

// 5 · Liam Coen (light): host quotes "taught me more in a year…" → "Yeah, definitely" (strobe) → why: the system
const b5 = timeline([[4700, 6500], [6500, 7900], [11400, 17950], [18300, 23000], [23400, 27700]]);
const B5 = {liam: b5.segOut[1], taught: b5.out(7280), life: b5.out(14800), why: b5.out(17240), yeah: b5.segOut[3], system: b5.out(25580)};
const COEN_B7: Spec = {
  tl: b5, src: 'pod2/u6_coen_duo.mp4', track: coenTrack as unknown as Track, top: '1 year with this coach beat his whole career', wordY: 1290,
  wideX: 690, light: true,
  words: wordsFrom(coenWords, b5, {Cohen: 'Coen'}, {Liam: '#21F5E6', Coen: '#21F5E6', definitely: '#58EE28', system: '#F9FC35'}),
  shots: [[0, 'L'], [B5.liam, 'L'], [b5.segOut[2], 'W'], [B5.yeah + STROBE_CUT, 'M']],
  strobes: [B5.yeah], tints: [[B5.liam, GREEN], [B5.yeah + STROBE_CUT, GREEN]], swish: [B5.liam],
  music: {file: 'jorho-lullaby.mp3', from: 59977 - B5.yeah, level: 0},
  extraSfx: [sfx('ding-2', B5.yeah + 300, 0.3)],
  overlay: (o, face) => <>
    <MemePop o={o} at={B5.liam} to={B5.life} src="img/jorho/coen.png" x={330} y={1462} size={420} />
    {ringTrevor(o, face, B5.yeah + 300)}
    <Asterisk o={o} a={B5.system} b={b5.total} text="coen effect" y={1500} color="#58EE28" />
  </>,
};
export const B7Coen = () => <Jorho s={COEN_B7} />;
export const B7_COEN_MS = b5.total;

// v2 (user 2026-11-02): arrows → tracked head circles + ding in 3 of 5 (Peyton, Redemptions, Coen)
const ringTrevor = (o: number, face: (w: 'L' | 'M' | 'R') => {x: number; y: number; k: number}, a: number) => {
  const f = face('M');
  return <HeadRing o={o} a={a} b={a + 2100} x={f.x} y={f.y} k={f.k} label="TREVOR LAWRENCE" />;
};
