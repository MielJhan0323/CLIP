// FORTNITE × OhnePixel / Caedrel co-stream (Dec 7) — stacked ref style (vault "05 Campaigns/Fortnite OhnePixel Caedrel/Brief.md"):
// facecam crop top (0–700), gameplay crop bottom (700–1920), title on the seam (1 yellow word + emoji), 1–3-word outlined captions on the
// gameplay half, *action* captions, punch-ins every ~2 s, one colour flash per key moment, matched single-hit SFX. Stream footage only, no logos,
// no reveal stamp / progress bar / slanted text.
import {loadFont} from '@remotion/fonts';
loadFont({family: 'Anton', url: staticFile('fonts/anton-400-normal.woff2'), weight: '400'});
import {pop, SAFE, COLORS, CAPTION} from '../../styles/capcutTheme';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, Easing, random, staticFile, useCurrentFrame} from 'remotion';
import thorW from './thor.words.json';
import lockW from './lock.words.json';
import bossW from './boss.words.json';
import oCarW from './o_car.words.json';
import oSkullW from './o_skull.words.json';
import oTapW from './o_tap.words.json';
import oNastyW from './o_nasty.words.json';
import oHamW from './o_ham.words.json';
import oAlmostW from './o_almost.words.json';
import oKickW from './o_kick.words.json';
import jxPostyW from './jx_posty.words.json';
import jxClutchW from './jx_clutch.words.json';
import jxJumpW from './jx_jump.words.json';
import jxDadW from './jx_dad.words.json';
import jxYtW from './jx_yt.words.json';
import jxJonesyW from './jx_jonesy.words.json';
import timWinW from './tim_win.words.json';
import timLiveW from './tim_live.words.json';
import timAdW from './tim_ad.words.json';
import timBrocW from './tim_broc.words.json';
import timXmasW from './tim_xmas.words.json';
import timRankedW from './tim_ranked.words.json';
import timSprintW from './tim_sprint.words.json';
import timUnoW from './tim_uno.words.json';
import timUno2W from './tim_uno2.words.json';
import timClutchW from './tim_clutch.words.json';
import timWarnW from './tim_warn.words.json';
import timInvisW from './tim_invis.words.json';
import timAfkW from './tim_afk.words.json';
import timAfkCW from './tim_afkc.words.json';
import timToyW from './tim_toy.words.json';
import timToyCW from './tim_toyc.words.json';
import timStance2W from './tim_stance2.words.json';
import qjStealW from './qj_steal.words.json';
import qjMoneyW from './qj_money.words.json';
import qjRobbedW from './qj_robbed.words.json';
import qjColorW from './qj_color.words.json';
import qjTeamW from './qj_team.words.json';
import syDoomW from './sy_doom.words.json';
import syBuildW from './sy_build.words.json';
import timFppW from './tim_fpp.words.json';
import timMeetW from './tim_meet.words.json';
import timSpellW from './tim_spell.words.json';
import timMealW from './tim_meal.words.json';
import timKidsW from './tim_kids.words.json';
import timMeal2W from './tim_meal2.words.json';
import timFkW from './tim_fk.words.json';
import timStanceW from './tim_stance.words.json';
import timChatW from './tim_chat.words.json';
import timStageW from './tim_stage.words.json';
import timRunW from './tim_run.words.json';
import timNinetiesW from './tim_nineties.words.json';
import timPoeW from './tim_poe.words.json';
import timBpW from './tim_bp.words.json';
import timPickW from './tim_pick.words.json';
import timOgW from './tim_og.words.json';
import timCowboysW from './tim_cowboys.words.json';
import timPostW from './tim_post.words.json';
import timDoomW from './tim_doom.words.json';
import timPumpW from './tim_pump.words.json';
import timDoom2W from './tim_doom2.words.json';
import timTwistW from './tim_twist.words.json';
import jxChestW from './jx_chest.words.json';
import jxMutedW from './jx_muted.words.json';
import jxNickW from './jx_nick.words.json';
import jxSubsW from './jx_subs.words.json';
import jxBalleW from './jx_balle.words.json';
import jxInfW from './jx_inf.words.json';
import jxSiegeW from './jx_siege.words.json';
import {DEAG, CAPTION_ROT, DeagText} from './deag';

loadFont({family: 'Montserrat', url: staticFile('Montserrat-Black.woff2'), weight: '800'});
loadFont({family: 'LemonMilk', url: staticFile('fonts/LEMONMILK-Bold.otf'), weight: '700'});
loadFont({family: 'LemonMilkIt', url: staticFile('fonts/LEMONMILK-BoldItalic.otf'), weight: '700'});
const FPS = 30;
const SEAM = 700;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type W = {text: string; startMs: number; endMs: number};
type Cfg = {
  src: string; segs: ([number, number] | [number, number, number])[]; // source seconds [a, b, rate?] — rate < 1 = slow-mo + pitch-down audio (public/fn/<src>_slow_<a>.wav)
  title: string; emoji: string; words: W[]; hi: string[]; fix?: Record<string, string>;
  gameX: number; gameXs?: number[]; gameH?: number; camY?: number; camX?: number; camW?: number; srcW?: number; srcH?: number; // gameplay crop centre x (source px), facecam crop box; source size (Caedrel 1920×1080, OhnePixel 2560×1440)
  punch?: number[]; flash?: [number, string][]; sfx?: [number, string, number][]; // source seconds
  camB?: {src: string; off: number; srcW: number; srcH: number; camX: number; camY: number; camW: number; on: [number, number][]}; // 2nd streamer's webcam (synced: their src t = our src t + off), shown over `on` source ranges (user 12-08: cam switches to whoever talks)
  anims?: [number, 'sauceBroc' | 'butterMicro' | 'giftXbox', number][]; // animated sticker scenes under the subtitles (user 12-19)
  cc?: boolean; // CapCut anti-AI rules (user 12-20): spring pops, white captions w/ active word yellow/green, safe zones
  monoSlow?: boolean; tense?: [number, number]; noStep?: boolean; camOv?: ([number, number, number] | null)[]; gameOff?: number[]; blurAt?: [number, number]; faceFull?: {pieces: number[]; x: number; y: number; h: number}; ominous?: [number, number]; vo?: [number, string, number][]; // camOv = per-piece facecam crop [x,y,w]; gameOff = per-piece gameplay time offset (audio stays on piece time); vo = [piece index, sfx file, vol] voice callback played from that piece's start // slow-mo pieces in B&W (callback replay); src range that slowly desaturates + vignettes + ducks music (foreshadowing, user 12-20)
  uefn?: Record<string, string>; // 12-27 Sydeon ref style: Anton caps seam title (word → colour), one small yellow word caption under it
  props?: [number, string, number][]; // [source s, staticFile path, dur] cut-out visual aid under the subtitles (user 12-19)
  ssj?: [number, number][]; endTag?: {from: number; text: string; emoji: string; cx: number; cy: number; b?: boolean; hype?: boolean; z?: number}; acts?: [number, string, number][]; camZoom?: [number, number][]; music?: [string, number, number?]; nameTag?: {at: number; name: string; x: number; y: number}; ssjXY?: [number, number]; ssjCut?: {dir: string; from: number; n: number; crop?: [number, number, number, number]}; seam?: string; titleSeam?: boolean; txt?: 'gm3' | 'capcut'; // person cut-out (scripts/person_cutout.py on the facecam crop) drawn OVER the aura so the face stays clear // user 12-08 "when they grunt add super saiyan sfx and vfx": gold aura + lightning + shake over source ranges; aura centre in frame px
};

const plan = (c: Cfg) => {
  let t = 0;
  const pieces = c.segs.map(([a, b, r = 1]) => { const p = {a, b, r, d: (b - a) / r, o: t}; t += p.d; return p; });
  const at = (s: number) => { const p = pieces.find((q) => s >= q.a && s < q.b); return p ? p.o + (s - p.a) / p.r : -1; };
  return {pieces, total: t, at};
};

const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9*']/g, '');


// ===== animated sticker scenes (user 12-19): ONLY real PNG cut-outs + Apple emoji moved around — nothing drawn/generated =====
const STK = 'drop-shadow(4px 0 0 #fff) drop-shadow(-4px 0 0 #fff) drop-shadow(0 4px 0 #fff) drop-shadow(0 -4px 0 #fff) drop-shadow(0 10px 14px rgba(0,0,0,.55))';
const Scene: React.FC<{kind: 'sauceBroc' | 'butterMicro' | 'giftXbox'; t: number; d: number}> = ({kind, t, d}) => {
  const inK = interpolate(t, [0, 0.12, 0.2], [0.3, 1.1, 1], clamp); const op = interpolate(t, [0, 0.05, d - 0.15, d], [0, 1, 1, 0], clamp);
  if (kind === 'sauceBroc') {
    // real bottle PNG slides in from the right and tips; 🩸 drops fall from the neck and stick on the real broccoli
    const slide = interpolate(t, [0, 0.35], [520, 0], {...clamp, easing: Easing.out(Easing.cubic)});
    const tip = interpolate(t, [0.2, 0.45], [28, 0], clamp) + (t > 0.45 ? Math.sin(t * 30) * 2.5 : 0);
    const wob = t > 0.5 ? Math.sin(t * 9) * 3 : 0;
    const neckX = 545, neckY = 95; // where drops leave the bottle (container px)
    const drops = Array.from({length: 7}).map((_, i) => ({s: 0.5 + i * 0.2, x: neckX + ((i * 37) % 50) - 25}));
    const land = [[-70, 40], [10, 10], [60, 55], [-30, 85], [45, 105], [-80, 110], [5, 60]];
    return <div style={{position: 'absolute', left: 0, right: 0, top: 1450, height: 470, opacity: op}}>
      <div style={{position: 'absolute', left: 540 - 150, top: 170, width: 300, height: 300, transform: `scale(${inK}) rotate(${wob}deg)`, filter: STK}}>
        <Img src={staticFile('img/tim/broccoli.png')} style={{width: 300, height: 300, objectFit: 'contain'}} />
      </div>
      {drops.map((dr, i) => { const dt = t - dr.s; if (dt < 0) return null; const fall = Math.min(1, dt / 0.28);
        const [lx, ly] = land[i]; const x = interpolate(fall, [0, 1], [dr.x, 540 + lx]); const y = interpolate(fall, [0, 1], [neckY, 215 + ly], {easing: Easing.in(Easing.quad)});
        const sq = fall >= 1 ? interpolate(dt, [0.28, 0.36], [1.35, 1], clamp) : 1;
        return <Img key={i} src={staticFile('img/tim/blood.png')} style={{position: 'absolute', left: x - 18, top: y - 30, width: 36, height: 60, objectFit: 'contain', transform: `scale(${fall >= 1 ? 0.8 * sq : 1}, ${fall >= 1 ? 0.8 / sq : 1})`}} />; })}
      <div style={{position: 'absolute', left: 479 + slide, top: -22, width: 330, height: 134, transformOrigin: '20% 87%', transform: `rotate(${tip}deg)`, filter: STK}}>
        <Img src={staticFile('img/tim/hotsauce_bottle.png')} style={{width: 330, height: 134, objectFit: 'contain'}} />
      </div>
    </div>;
  }
  if (kind === 'giftXbox') {
    // 🎁 pops in and shakes harder → white flash → swaps to the real Xbox PNG bouncing in
    const OPEN = 0.9; const shake = t < OPEN ? Math.sin(t * 50) * interpolate(t, [0.2, OPEN], [2, 14], clamp) : 0;
    const gK = t < OPEN ? inK * interpolate(t, [0.6, OPEN], [1, 1.15], clamp) : 0;
    const xK = interpolate(t, [OPEN, OPEN + 0.12, OPEN + 0.22], [0.3, 1.12, 1], clamp);
    const flash = interpolate(t, [OPEN, OPEN + 0.04, OPEN + 0.22], [0, 0.8, 0], clamp);
    return <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1420, height: 470, opacity: op}}>
        {t < OPEN && <Img src={staticFile('emoji-ios/1f381.png')} style={{position: 'absolute', left: 540 - 150, top: 90, width: 300, height: 300, transform: `scale(${gK}) rotate(${shake}deg)`, filter: STK}} />}
        {t >= OPEN && <Img src={staticFile('img/tim/xbox.png')} style={{position: 'absolute', left: 540 - 190, top: 80, width: 380, height: 354, objectFit: 'contain', transform: `scale(${xK}) rotate(${Math.sin(t * 6) * 2}deg)`, filter: STK}} />}
        {t >= OPEN && [[-230, 40], [230, 70], [-180, 300], [200, 290]].map(([dx, dy], i) => <Img key={i} src={staticFile('emoji-ios/1f384.png')} style={{position: 'absolute', left: 540 + dx - 40, top: dy, width: 80, height: 80, transform: `scale(${interpolate(t, [OPEN + 0.05 * i, OPEN + 0.15 + 0.05 * i], [0, 1], clamp)})`}} />)}
      </div>
      {flash > 0 && <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, background: '#fff', opacity: flash}} />}
    </>;
  }
  // butterMicro: real butter PNG arcs into a real open-microwave PNG → it hums (warm tint + shake) → ding + white flash → butter squashes into a melted puddle
  const fly = interpolate(t, [0.1, 0.6], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const DING = 1.4; const cook = t > 0.65 && t < DING; const melt = interpolate(t, [DING, DING + 0.35], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))});
  const shake = cook ? Math.sin(t * 70) * 2.5 : 0;
  const MW = 600, mh = MW * 547 / 900, ml = 540 - MW / 2 + 30, mt = 60; const sc = MW / 900;
  const px = ml + 530 * sc, py = mt + 318 * sc; // plate centre
  const bx = interpolate(fly, [0, 1], [-120, px]), by = interpolate(fly, [0, 1], [mt + 60, py]) - Math.sin(fly * Math.PI) * 170;
  const flash = interpolate(t, [DING, DING + 0.04, DING + 0.25], [0, 0.85, 0], clamp);
  return <>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1400, height: 480, opacity: op}}>
      <div style={{position: 'absolute', left: ml, top: mt, width: MW, height: mh, transform: `scale(${inK}) translateX(${shake}px)`, filter: STK}}>
        <Img src={staticFile('img/tim/microwave_open.png')} style={{width: MW, height: mh}} />
        <div style={{position: 'absolute', left: 305 * sc, top: 95 * sc, width: 465 * sc, height: 250 * sc, background: '#ff9a1f', mixBlendMode: 'multiply', opacity: cook ? 0.55 + Math.sin(t * 18) * 0.15 : 0}} />
      </div>
      {t > 0.1 && <Img src={staticFile('img/tim/butter_block.png')} style={{position: 'absolute', left: bx - 75 + shake, top: by - 95 + melt * 40, width: 150, height: 121, objectFit: 'contain',
        transformOrigin: '50% 100%', transform: `rotate(${(1 - fly) * -200}deg) scale(${1 + melt * 0.4}, ${1 - melt * 0.5})`, filter: melt > 0 ? `saturate(${1 + melt * 0.8}) brightness(${1 + melt * 0.08})` : undefined}} />}
    </div>
    {flash > 0 && <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, background: '#fff', opacity: flash}} />}
  </>;
};

const Clip = ({c}: {c: Cfg}) => {
  const f = useCurrentFrame();
  const o = f / FPS;
  const {pieces, total, at} = plan(c);
  // captions: words mapped to output time, chunks of ≤ 2 words (break on gaps > 350 ms)
  const ws = c.words.map((w) => ({t: c.fix?.[w.text] ?? w.text, a: at(w.startMs / 1000)})).filter((w) => w.a >= 0);
  const chunks: {t: string[]; a: number; b: number; ts: number[]}[] = [];
  ws.forEach((w, i) => {
    const last = chunks[chunks.length - 1];
    if (last && last.t.length < (c.cc ? 3 : 2) && w.a - ws[i - 1].a < 0.35 && !w.t.startsWith('*')) { last.t.push(w.t); last.ts.push(w.a); }
    else chunks.push({t: [w.t], a: w.a, b: 0, ts: [w.a]});
  });
  chunks.forEach((ch, i) => (ch.b = Math.min(chunks[i + 1]?.a ?? total, ch.a + 1.4)));
  const inFF = !!c.faceFull && pieces.some((q, qi) => c.faceFull!.pieces.includes(qi) && o >= q.o && o < q.o + q.d); // full-face replay: no title/seam/captions
  const cur = inFF ? undefined : chunks.find((ch) => o >= ch.a && o < ch.b);
  // punch: base step every ~2.2 s + key punches
  // user 12-20 CapCut rules: no uniform zoom pattern in cc mode
  const step = c.cc || c.noStep ? 1 : Math.floor(o / 2.2) % 2 === 1 ? 1.05 : 1;
  // tension (12-20 doc §7C): tight punch-in 1→1.14 from tense[0] to the payoff tense[1], music dips, release on payoff
  const tz = c.tense ? [at(c.tense[0]), at(c.tense[1])] : null;
  const tenseK = tz && tz[0] >= 0 && tz[1] > tz[0] ? interpolate(o, [tz[0], tz[1] - 0.05, tz[1] + 0.12], [0, 0.14, 0], {...clamp, easing: Easing.inOut(Easing.cubic)}) : 0;
  const keyP = (c.punch ?? []).map(at).filter((x) => x >= 0).reduce((m, p) => Math.max(m, interpolate(o - p, [0, 0.12, 0.9, 1.2], [0, 0.08, 0.08, 0], clamp)), 0);
  const ssjK = (c.ssj ?? []).reduce((m, [a, b]) => { const pa = at(a), pb = at(b - 0.01); return pa < 0 || pb < 0 ? m : Math.max(m, interpolate(o, [pa, pa + 0.3, pb - 0.1, pb + 0.3], [0, 1, 1, 0], clamp)); }, 0);
  // user 12-08: white cut/SSJ flashes = plain, don't fit → cuts get a smooth zoom-settle (1.07→1 over 0.3 s), no white
  const cutK = pieces.slice(1).filter((p, i) => Math.abs(p.a - pieces[i].b) > 0.3).reduce((m, p) => Math.max(m, interpolate(o - p.o, [-0.01, 0, 0.3], [0, 0.07, 0], {...clamp, easing: Easing.out(Easing.cubic)})), 0);
  // facecam zoom-in on a line (user 12-08: Almost "ahh almost"): eases 1→1.15, holds, eases back
  const camZ = 1 + (c.camZoom ?? []).reduce((m, [a, b]) => { const pa = at(a), pb = at(b - 0.01); return pa < 0 || pb < 0 ? m : Math.max(m, interpolate(o, [pa - 0.01, pa, pa + 0.25, pb, pb + 0.3], [0, 0, 0.15, 0.15, 0], {...clamp, easing: Easing.out(Easing.cubic)})); }, 0);
  const gk = step + keyP + ssjK * 0.04 + cutK + tenseK;
  // refs (refs/fn f1–f6): impact shake on each key punch (decays 0.35 s) + white flash frame on every cut
  const hit = (c.punch ?? []).map(at).filter((x) => x >= 0).reduce((m, p) => Math.max(m, interpolate(o - p, [-0.01, 0, 0.35], [0, 1, 0], clamp)), 0); // [-0.01→0] guard: before the hit = 0 (clamp-left bug sent white/shaking clips 12-08)
  const shake = [Math.sin(f * 2.3) * (5 * ssjK + 6 * hit), Math.cos(f * 3.1) * (4 * ssjK + 4 * hit)];
  const [ax, ay] = c.ssjXY ?? [540, 1400];
  // user 12-13 (jx): every flash = a sound — cash → green, ding → white, awkward → red
  const sfxFlash: [number, string][] = c.src.startsWith('jx/') && !c.uefn ? /* uefn: flashes only where listed */ (c.sfx ?? []).flatMap(([t, f]) => /cha-ching|cash|coin|money|correct/.test(f) ? [[t, '#3DFF5A']] : /ding|ting/.test(f) ? [[t, '#FFFFFF']] : /boowomp|aww|cricket|bruh|akward|awk|fahhh/.test(f) ? [[t, '#FF2A2A']] : []) as [number, string][] : [];
  const flash = [...(c.flash ?? []), ...sfxFlash].map(([s, col]) => ({p: at(s), col})).find((x) => x.p >= 0 && o >= x.p && o < x.p + 0.35);
  const SW = c.srcW ?? 1920, SH = c.srcH ?? 1080, gScale = (1920 - SEAM) / (c.gameH ?? SH), cropW = 1080 / gScale, cScale = 1080 / (c.camW ?? 350), camY = c.camY ?? 45, camX = c.camX ?? 0;
  const [tA, tHi, tB] = (() => { const m = c.title.match(/^(.*)\[(.*)\](.*)$/); return m ? [m[1], m[2], m[3]] : [c.title, '', '']; })();
  const out = {WebkitTextStroke: '10px black', paintOrder: 'stroke fill'} as const;
  const om = c.ominous ? [at(c.ominous[0]), at(c.ominous[1])] : null;
  const tzA = c.tense ? [at(c.tense[0]), at(c.tense[1])] : null;
  const bz = c.blurAt ? [at(c.blurAt[0]), at(c.blurAt[1])] : null; // user 12-21: blur the screen on the opening scream
  const blurK = bz && bz[0] >= 0 ? interpolate(o, [bz[0], bz[1] - 0.25, bz[1]], [1, 1, 0], clamp) : 0;
  const omK = om && om[0] >= 0 ? interpolate(o, [om[0], om[1] - 0.3, om[1]], [0, 1, 0], clamp) : 0;
  const vf = (p: {r: number}) => (c.monoSlow && p.r !== 1 ? 'grayscale(1) contrast(1.25) brightness(0.9)' : omK > 0 ? `saturate(${1 - 0.55 * omK}) brightness(${1 - 0.12 * omK})` : 'none');
  const vfG = (p: {r: number}) => blurK > 0 ? `${vf(p) === 'none' ? '' : vf(p) + ' '}blur(${14 * blurK}px)` : vf(p); // blur = gameplay only
  return <AbsoluteFill style={{background: '#000', fontFamily: 'Montserrat', fontWeight: 800}}>
    {pieces.map((p, i) => c.faceFull?.pieces.includes(i) ? <Sequence key={i} from={Math.round(p.o * FPS)} durationInFrames={Math.round(p.d * FPS)}>
      {/* user 12-20: callback replay = his face filling the whole frame, centred */}
      {(() => { const F = c.faceFull!, k = 1920 / F.h; return <div style={{position: 'absolute', inset: 0, overflow: 'hidden', filter: vf(p)}}>
        <OffthreadVideo src={staticFile(c.src)} startFrom={Math.round(p.a * FPS)} muted playbackRate={p.r}
          style={{position: 'absolute', width: SW * k, height: SH * k, left: 540 - F.x * k, top: 960 - F.y * k, maxWidth: 'none'}} /></div>; })()}
      {p.r !== 1 && <Audio src={staticFile(`${c.src.replace('.mp4', '')}_slow_${p.a}.wav`)} />}
    </Sequence> : <Sequence key={i} from={Math.round(p.o * FPS)} durationInFrames={Math.round(p.d * FPS)}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: SEAM, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${camZ})`, transformOrigin: '50% 40%', filter: vf(p)}}>
        {(() => { const ov = c.camOv?.[i]; const cx = ov ? ov[0] : camX, cy = ov ? ov[1] : camY, ck = ov ? 1080 / ov[2] : cScale;
          return <OffthreadVideo src={staticFile(c.src)} startFrom={Math.round(p.a * FPS)} muted playbackRate={p.r}
          style={{position: 'absolute', width: SW * ck, height: SH * ck, left: -cx * ck + shake[0], top: -cy * ck + shake[1], maxWidth: 'none'}} />; })()}
        </div>
      </div>
      {c.camB && (() => { const B = c.camB; const st = p.a + (o - p.o) * p.r; if (!B.on.some(([x, y]) => st >= x && st < y)) return null; const k = 1080 / B.camW;
        return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: SEAM, overflow: 'hidden'}}>
          <OffthreadVideo src={staticFile(B.src)} startFrom={Math.round((p.a + B.off) * FPS)} muted playbackRate={p.r}
            style={{position: 'absolute', width: B.srcW * k, height: B.srcH * k, left: -B.camX * k + shake[0], top: -B.camY * k + shake[1], maxWidth: 'none'}} /></div>; })()}
      <div style={{position: 'absolute', left: 0, top: SEAM, width: 1080, height: 1920 - SEAM, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, transform: `translate(${shake[0]}px, ${shake[1]}px) scale(${gk})`, transformOrigin: '50% 45%', filter: vfG(p)}}>
          <OffthreadVideo src={staticFile(c.src)} startFrom={Math.round((p.a + (c.gameOff?.[i] ?? 0)) * FPS)} playbackRate={p.r} muted={p.r !== 1 || !!c.gameOff?.[i]}
            style={{position: 'absolute', width: SW * gScale, height: SH * gScale, left: -((c.gameXs?.[i] ?? c.gameX) - cropW / 2) * gScale, top: 0, maxWidth: 'none'}} />
          {p.r === 1 && !!c.gameOff?.[i] && <Audio src={staticFile(c.src)} startFrom={Math.round(p.a * FPS)} />}
        </div>
      </div>
      {p.r !== 1 && <Audio src={staticFile(`${c.src.replace('.mp4', '')}_slow_${p.a}.wav`)} />}
    </Sequence>)}
    {omK > 0 && <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: omK, background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.65) 100%)'}} />}
    {ssjK > 0 && (() => { const fl = random(`fl${Math.floor(f / 2)}`); const w = 1550 * (0.94 + 0.12 * fl); // user 12-08: aura on the FACECAM (bigger per user), not gameplay
      return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: SEAM, overflow: 'hidden'}}>
        <Img src={staticFile('img/fn_ssj_green.png')} style={{position: 'absolute', left: ax - w / 2 + shake[0], top: ay - w * 0.6 + shake[1], width: w, height: w * 132 / 223,
          mixBlendMode: 'screen', opacity: ssjK * (0.8 + 0.2 * fl), filter: 'blur(1.5px)', transform: `scaleY(${1 + 0.08 * Math.sin(f * 1.3)})`, transformOrigin: '50% 100%'}} />
        {c.ssjCut && (() => { const pc = pieces.find((q) => o >= q.o && o < q.o + q.d); if (!pc) return null; const i = Math.round((pc.a + (o - pc.o) * pc.r - c.ssjCut.from) * 30);
          if (i < 0 || i >= c.ssjCut.n) return null; const n3 = String(i).padStart(3, '0'), [bx, by, bw, bh] = c.ssjCut.crop ?? [camX, 0, 350, 400], box = {position: 'absolute' as const, left: (bx - camX) * cScale + shake[0], top: (by - camY) * cScale + shake[1], width: bw * cScale, height: bh * cScale};
          return <>
            <Img src={staticFile(`${c.ssjCut.dir}/line_${n3}.png`)} style={{...box, opacity: ssjK, filter: 'drop-shadow(0 0 18px #39FF14) drop-shadow(0 0 36px #39FF14) drop-shadow(0 0 60px #2BD10F)'}} />
            <Img src={staticFile(`${c.ssjCut.dir}/cut_${n3}.png`)} style={box} />
          </>; })()}
        {Array.from({length: 26}).map((_, k) => { const r = (q: number) => random(`sp${k}-${q}`); const life = 0.9 + r(1) * 0.6; const t = ((o + r(2) * 3) % life) / life;
          return <div key={k} style={{position: 'absolute', left: ax + (r(3) - 0.5) * 900, top: SEAM - t * (SEAM + 80), width: 8 + r(4) * 10, height: 28 + r(5) * 40, borderRadius: 10,
            background: '#B6FF8F', boxShadow: '0 0 16px 6px #39FF14', opacity: ssjK * (1 - t) * 0.9}} />; })}
      </div>; })()}
    {/* Jynxzi 12-13: editor *action* callouts (deagzzz money_lime / checking_orange) above the seam, independent of speech captions */}
    {(c.acts ?? []).map(([s0, txt, d], i) => { const a = at(s0); if (a < 0 || o < a || o >= a + d) return null;
      return <div key={`act${i}`} style={{position: 'absolute', left: 0, right: 0, top: c.titleSeam ? SEAM + 118 : SEAM - 175}}> {/* user 12-20: typed *lines* sit BELOW the title, never on the facecam */}{c.txt === 'capcut' ? <div style={{textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 800, fontSize: 50, color: '#fff', WebkitTextStroke: '8px #000', paintOrder: 'stroke fill', textTransform: 'uppercase', opacity: interpolate(o - a, [d - 0.15, d], [1, 0], clamp)}}>{txt.slice(0, Math.max(1, Math.floor((o - a) / 0.045) + 1))}</div> : <DeagText st={{...DEAG[['checking_orange', 'cyan_italic', 'money_lime', 'pink_italic'][i % 4]], anim: 'type', stag: 0.045, fade: 0.06, exit: 0.15}} words={txt.split(' ')} t={o - a} life={d} sizeMul={0.95} />}</div>; })}
    {c.nameTag && (() => { const a = at(c.nameTag.at); return a >= 0 && o >= a && o < a + 1.3 ? <ArrowName o={o - a} x={c.nameTag.x} y={c.nameTag.y} name={c.nameTag.name} /> : null; })()}
    {flash && <AbsoluteFill style={{background: flash.col, mixBlendMode: flash.col === '#FFFFFF' ? 'screen' : 'color', opacity: interpolate(o - flash.p, [0, 0.1, 0.35], flash.col === '#FFFFFF' ? [0.45, 0.45, 0] : [0.85, 0.85, 0], clamp)}} />}
    {/* user ref 12-08 (gm3_thor_v4): thin white seam, yellow glowing title at the very top, 1–2-word LEMON MILK captions ON the seam, a new bright colour per chunk, white outline */}
    {inFF ? null : c.seam ? <div style={{position: 'absolute', left: 0, right: 0, top: SEAM - 6, height: 12, background: '#fff', boxShadow: `0 0 14px 4px ${c.seam}, 0 0 34px 8px ${c.seam}`, opacity: 0.85 + 0.15 * Math.sin(f * 0.35)}} />
      : <div style={{position: 'absolute', left: 0, right: 0, top: SEAM - 3, height: 6, background: '#fff'}} />}
    {/* user 12-13 ref (DbknXY-Mp5Y): seam title = wide white rounded box, black bold sentence-case, 2 lines, emoji at end, no highlight */}
    {c.uefn && !inFF && <div style={{position: 'absolute', left: 30, right: 30, top: SEAM - 70, textAlign: 'center', fontFamily: 'Anton', fontSize: 66, lineHeight: 1.08, color: '#fff', textTransform: 'uppercase',
      WebkitTextStroke: '9px #000', paintOrder: 'stroke fill', letterSpacing: 0.5}}>
      {c.title.replace(/[[\]]/g, '').split(' ').map((w, i) => <span key={i} style={{color: c.uefn![clean(w)] ?? '#fff'}}>{w} </span>)}
      {c.emoji ? <Img src={staticFile(`emoji-ios/${c.emoji}.png`)} style={{width: 60, height: 60, verticalAlign: '-8px'}} /> : null}
    </div>}
    {c.uefn && cur && (() => { const k = o - cur.a; let wi = 0; cur.ts.forEach((x, i) => { if (k >= x - cur.a - 0.02) wi = i; });
      const w = cur.t[wi].replace(/[.,!?]+$/, '').replace(/fuck/gi, 'f*ck').replace(/shit/gi, 'sh*t'); const wk = interpolate(k - (cur.ts[wi] - cur.a), [0, 0.06, 0.12], [0.75, 1.08, 1], clamp);
      return <div style={{position: 'absolute', left: 0, right: 0, top: 1270 /* 12-28 user: middle of the bottom half */, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 800, fontSize: 64, color: ['#FFE14D', '#4FE6FF', '#FFFFFF'][wi % 3] /* yellow, cyan, white */,
        WebkitTextStroke: '8px #000', paintOrder: 'stroke fill', textTransform: 'lowercase', transform: `scale(${wk})`}}>{w}</div>; })()}
    {c.titleSeam && !c.uefn && !inFF && <div style={{position: 'absolute', left: 40, right: 40, top: SEAM - 82, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 700, fontSize: 54, lineHeight: 1.42, color: '#000', transform: `scale(${c.cc ? 0.85 + 0.15 * pop(f, FPS, 'POP') : interpolate(o, [0, 0.1, 0.18], [0.85, 1.03, 1], clamp)})`}}>
      {/* user 12-13: less AI → native TikTok/CapCut "text background" look: per-line white bg hugging the words, no shadow */}
      <span style={{display: 'inline-block', background: '#fff', borderRadius: 18, padding: '12px 26px 14px', maxWidth: '100%'}}> {/* user 12-14: ONE whole white bg behind the full text hook */}
        {(() => { const t = `${tA}${tHi}${tB}`.trim(); const i = t.lastIndexOf(' '); return <>{t.slice(0, i + 1)}<span style={{whiteSpace: 'nowrap'}}>{t.slice(i + 1)} <Img src={staticFile(`emoji-ios/${c.emoji}.png`)} style={{width: 52, height: 52, verticalAlign: '-10px'}} /></span></>; })()}
      </span>
    </div>}
    {!c.titleSeam && <div style={{position: 'absolute', left: 30, right: 30, top: 34, textAlign: 'center', fontFamily: 'LemonMilk', fontWeight: 700, fontSize: 40, letterSpacing: 1.5, color: '#F8F25A', textTransform: 'uppercase',
      textShadow: '0 0 14px rgba(248,242,90,0.75), 0 3px 0 #000, 0 0 4px #000'}}>
      {tA}{tHi}{tB}
      <Img src={staticFile(`emoji-ios/${c.emoji}.png`)} style={{width: 50, height: 50, marginLeft: 12, verticalAlign: '-10px'}} />
    </div>}
    {/* user 12-08: deagzzz text styles — captions rotate yellow_shine/pink_italic/cyan_italic/white_yellow_accent; *actions* = money_lime / checking_orange */}
    {cur && c.txt === 'gm3' && (() => { const k = interpolate(o - cur.a, [0, 0.08, 0.16], [0.7, 1.08, 1], clamp); const PAL = ['#FF4D5E', '#40E0FF', '#FFFFFF', '#FF3FD0', '#7CFF4F', '#FFE14D'];
      const col = PAL[chunks.indexOf(cur) % PAL.length];
      return <div style={{position: 'absolute', left: 30, right: 30, top: SEAM - 58, textAlign: 'center', fontFamily: 'LemonMilk', fontWeight: 700, fontSize: 88, lineHeight: 1, letterSpacing: 2, color: col,
        transform: `scale(${k})`, WebkitTextStroke: '6px #fff', paintOrder: 'stroke fill', textTransform: 'uppercase', textShadow: '0 8px 16px rgba(0,0,0,0.55)'}}>
        {cur.t.map((w) => w.replace(/[.,]+$/, '').replace(/fuck/gi, 'f*ck').replace(/shit/gi, 'sh*t')).join(' ')}
      </div>; })()}
    {/* user 12-13 "look like CapCut, less AI": plain bold white captions, black outline, one yellow key word, quick pop — no glow/bevel/float */}
    {cur && c.txt === 'capcut' && (() => { const k = interpolate(o - cur.a, [0, 0.07, 0.14], [0.8, 1.06, 1], clamp);
      return <div style={{position: 'absolute', left: 30, right: 30, top: (c.titleSeam ? 1340 : SEAM) - 40, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 800, fontSize: 76, lineHeight: 1, color: '#fff',
        transform: `scale(${k})`, WebkitTextStroke: '10px #000', paintOrder: 'stroke fill', textTransform: 'uppercase'}}>
        {cur.t.map((w, i) => { const x = w.replace(/[.,]+$/, '').replace(/fuck/gi, 'f*ck').replace(/shit/gi, 'sh*t'); return <span key={i} style={{color: c.hi.includes(clean(w)) ? '#FFE14D' : '#fff'}}>{x}{i < cur.t.length - 1 ? ' ' : ''}</span>; })}
      </div>; })()}
    {cur && c.cc && (() => { const idx = chunks.indexOf(cur); const acc = idx % 2 ? COLORS.green : COLORS.yellow; let tilt = 0;
      return <div style={{position: 'absolute', left: SAFE.right, right: SAFE.right, top: SAFE.captionCenterY - 48, textAlign: 'center', lineHeight: 1.1, color: COLORS.white, ...CAPTION}}>
        {cur.t.map((w, i) => { const x = w.replace(/[.,]+$/, '').replace(/fuck/gi, 'f*ck').replace(/shit/gi, 'sh*t'); const wf = Math.round((cur.ts[i] - cur.a) * FPS);
          const on = Math.round((o - cur.a) * FPS) >= wf; const active = on && (i === cur.t.length - 1 || Math.round((o - cur.a) * FPS) < Math.round((cur.ts[i + 1] - cur.a) * FPS));
          const k = on ? pop(Math.round((o - cur.a) * FPS), FPS, 'POP', wf) : 0; const power = c.hi.includes(clean(w)); if (power) tilt = tilt > 0 ? -3 : 3;
          return <span key={i} style={{display: 'inline-block', margin: '0 10px', opacity: on ? 1 : 0, color: active ? acc : COLORS.white,
            transform: `scale(${(0.7 + 0.3 * k) * (active ? 1.12 : 1)}) rotate(${power ? tilt : 0}deg)`}}>{x}</span>; })}
      </div>; })()}
    {cur && !c.uefn && !c.cc && c.txt !== 'gm3' && c.txt !== 'capcut' && (() => { const idx = chunks.indexOf(cur); const act = cur.t[0].startsWith('*');
      const st = act ? DEAG[idx % 2 ? 'checking_orange' : 'money_lime'] : DEAG[CAPTION_ROT[idx % CAPTION_ROT.length]];
      const words = cur.t.map((w) => w.replace(/[.,]+$/, '').replace(/fuck/gi, 'f*ck').replace(/shit/gi, 'sh*t'));
      const hiI = words.findIndex((w) => c.hi.includes(clean(w)));
      return <div style={{position: 'absolute', left: 0, right: 0, top: (act ? (c.titleSeam ? SEAM + 150 : SEAM - 140) : c.titleSeam ? 1340 : SEAM) - 36}}>
        <DeagText st={st} words={words} t={o - cur.a} life={cur.b - cur.a} sizeMul={1.3} acc={(i) => i === (hiI >= 0 ? hiI : words.length - 1)} />
      </div>; })()}
    {(c.anims ?? []).map(([s0, kind, d], i) => { const a = at(s0); if (a < 0 || o < a || o > a + d) return null; return <Scene key={`anim${i}`} kind={kind} t={o - a} d={d} />; })}
    {(c.props ?? []).map(([s0, img, d], i) => { const a = at(s0); if (a < 0 || o < a || o > a + d) return null; const t = o - a;
      const k = c.cc ? pop(Math.round(t * FPS), FPS, 'POP') * interpolate(t, [d - 0.12, d], [1, 0.6], clamp) : interpolate(t, [0, 0.1, 0.18, d - 0.12, d], [0.3, 1.12, 1, 1, 0.6], clamp); const op = interpolate(t, [0, 0.05, d - 0.1, d], [0, 1, 1, 0], clamp);
      return <Img key={`prop${i}`} src={staticFile(img)} style={{position: 'absolute', left: 540 - (c.cc ? 130 : 160), top: c.cc ? 1920 - SAFE.bottom - 260 : 1440, width: c.cc ? 260 : 320, height: c.cc ? 260 : 320, objectFit: 'contain', opacity: op,
        transform: `scale(${k}) rotate(${Math.sin(t * 6) * 4}deg) translateY(${Math.sin(t * 5) * 6}px)`,
        filter: 'drop-shadow(0 0 0 #fff) drop-shadow(4px 0 0 #fff) drop-shadow(-4px 0 0 #fff) drop-shadow(0 4px 0 #fff) drop-shadow(0 -4px 0 #fff) drop-shadow(0 10px 14px rgba(0,0,0,.55))'}} />; })}
    {c.endTag && (() => { const E = c.endTag; const a = at(E.from); if (a < 0 || o < a) return null; const t = o - a; const EB = E.b && c.camB ? c.camB : undefined; const eSrc = EB ? EB.src : c.src, eOff = EB ? EB.off : 0, eW = EB ? EB.srcW : SW, eH = EB ? EB.srcH : SH;
      const sh = SEAM * (EB ? EB.camW : c.camW ?? 350) / 1080, s2 = (1920 / sh) * (E.z ?? 1);
      const k = interpolate(t, [0, 0.3], [0, 1], clamp);
      return <AbsoluteFill style={{background: '#000', opacity: k}}>
        <Sequence from={Math.round(a * FPS)} durationInFrames={9999}>
          <OffthreadVideo src={staticFile(eSrc)} startFrom={Math.round((E.from + eOff) * FPS)} muted
            style={{position: 'absolute', width: eW * s2 * (1 + 0.05 * t), height: eH * s2 * (1 + 0.05 * t), left: 540 - E.cx * s2 * (1 + 0.05 * t), top: 960 - E.cy * s2 * (1 + 0.05 * t), maxWidth: 'none',
              filter: E.hype ? 'saturate(1.25) contrast(1.08)' : 'grayscale(0.55) sepia(0.35) contrast(1.1) brightness(0.85) blur(0.6px)'}} />
        </Sequence>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,0.6) 100%)'}} />
        {Array.from({length: 40}).map((_, i) => { const r = (q: number) => random(`d${i}-${q}`); return <div key={i} style={{position: 'absolute', left: r(1) * 1080, top: ((r(2) * 1920 + t * (20 + r(3) * 40)) % 1920), width: 3 + r(4) * 4, height: 3 + r(4) * 4, borderRadius: 9, background: '#fff', opacity: 0.25 + r(5) * 0.4}} />; })}
        <Img src={staticFile(`emoji-ios/${E.emoji}.png`)} style={{position: 'absolute', left: 540 - 85, top: 1040, width: 170, height: 170, transform: `scale(${interpolate(t, [0.2, 0.4, 0.5], [0, 1.15, 1], clamp)})`}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 1230}}>{t >= 0.35 && c.txt === 'capcut' ? <div style={{textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 800, fontSize: 70, lineHeight: 1.1, color: '#FFE14D', padding: '0 30px', WebkitTextStroke: '10px #000', paintOrder: 'stroke fill', transform: `scale(${interpolate(t, [0.35, 0.45, 0.55], [0.8, 1.06, 1], clamp)})`}}>{E.text.replace(/\*/g, '')}</div> : t >= 0.35 && (c.txt === 'gm3' ? <div style={{textAlign: 'center', fontFamily: 'LemonMilk', fontWeight: 700, fontSize: 74, letterSpacing: 2, color: '#FFD34D', padding: '0 20px',
          textShadow: '0 0 14px #FF2A00, 0 0 34px #FF2A00, 0 0 60px rgba(255,42,0,0.7)', opacity: interpolate(t, [0.35, 0.55], [0, 1], clamp)}}>{E.text}</div>
          : <DeagText st={DEAG[E.text.includes('*') ? 'aura_crimson' : 'ending_gold']} words={E.text.split(' ')} t={t - 0.35} life={99} />)}</div>
      </AbsoluteFill>; })()}
    {/* user 12-08: bg music bed like ref gm3_thor_v4 (low under speech, swell over the last 2.5 s); Thor stays stream-only */}
    {c.music && <Audio loop src={staticFile(`music/${c.music[0]}`)} startFrom={Math.round((c.music[2] ?? 0) * FPS)} volume={(fr) => { const x = fr / FPS; const tdip = tzA && tzA[1] > 0 ? interpolate(x, [tzA[1] - 0.5, tzA[1] - 0.42, tzA[1], tzA[1] + 0.1], [1, 0.3, 0.3, 1], clamp) : 1; const d = tdip * (om && om[0] >= 0 ? interpolate(x, [om[0], om[0] + 0.6, om[1] - 0.2, om[1] + 0.3], [1, 0.25, 0.25, 1], clamp) : 1); return d * c.music![1] * interpolate(x, [0, 1.6, 2.4, total - 2.5, total - 0.6, total], [1.8, 1.8, 1, 1, 2.2, 0], clamp); }} />}
    <Sequence from={0}><Audio src={staticFile('sfx/mg-whoosh.mp3')} volume={0.18} /></Sequence>
    {c.src.startsWith('jx/') && pieces.slice(1).map((p, i) => i % 2 ? null : <Sequence key={`cw${i}`} from={Math.max(0, Math.round(p.o * FPS) - 3)} durationInFrames={30}><Audio src={staticFile('sfx/whoosh-wind.mp3')} volume={0.16} /></Sequence>)}
    {(c.vo ?? []).map(([pi, file, v], i) => pieces[pi] ? <Sequence key={`vo${i}`} from={Math.round(pieces[pi].o * FPS)} durationInFrames={Math.round(pieces[pi].d * FPS)}><Audio src={staticFile(`sfx/${file}`)} volume={v} /></Sequence> : null)}
    {(c.acts ?? []).map(([s0, txt], i) => { const a = at(s0); return a < 0 ? null : <Sequence key={`as${i}`} from={Math.round(a * FPS)} durationInFrames={Math.round(Math.max(0.5, txt.length * 0.045) * FPS)}><Audio src={staticFile('sfx/g-typing-sfx.mp3')} volume={0.65} /></Sequence>; })}
    {(c.sfx ?? []).map(([s, file, v], i) => { const p = at(s); return p < 0 ? null : <Sequence key={i} from={Math.round(p * FPS)} durationInFrames={150}><Audio src={staticFile(`sfx/${file}`)} volume={v} /* never cut SFX: full file length (user 12-21) */ /></Sequence>; })}
  </AbsoluteFill>;
};

// red curved arrow + red italic *Name* (white stroke) once at the start — BYB arrowStart / Speed name-tag look (user 12-08 "cool text thing"), tip stops BESIDE the face
const ArrowName = ({o, x, y, name}: {o: number; x: number; y: number; name: string}) => {
  const p = interpolate(o, [0, 0.22], [0, 1], clamp), fade = interpolate(o, [1.1, 1.3], [1, 0], clamp);
  const tx = x - 200, ty = y + 60, sx = 170, sy = 545;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: SEAM, opacity: fade}}>
    <svg width={1080} height={SEAM} style={{position: 'absolute', inset: 0}}>
      <path d={`M ${sx} ${sy} C ${sx - 60} ${sy - 110}, ${tx - 120} ${ty + 40}, ${tx} ${ty}`} fill="none" stroke="#E8261F" strokeWidth={14}
        strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} style={{filter: 'drop-shadow(0 0 2px white)'}} />
      {p > 0.95 && <path d={`M ${tx - 44} ${ty - 14} L ${tx} ${ty} L ${tx - 30} ${ty + 36}`} fill="none" stroke="#E8261F" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
    <div style={{position: 'absolute', left: 40, top: sy + 4, fontFamily: 'Montserrat', fontWeight: 800, fontStyle: 'italic', fontSize: 58, color: '#E8261F',
      WebkitTextStroke: '6px white', paintOrder: 'stroke fill', opacity: p, whiteSpace: 'nowrap'}}>*{name}*</div>
  </div>;
};

// 1 · Thor's hammer (OhnePixel tries to lift it): "You're not yet worthy" first frame → grunts → "I can't do it"
const THOR: Cfg = {src: 'fn/thor.mp4', gameX: 960, // user 12-08: tighter silences (auto from word gaps) + cam switches OhnePixel ⇄ Caedrel by who talks (mic-energy per word)
  segs: [[10.2, 17.49], [18.2, 23.0], [27.5, 30.3], [35.0, 40.2]], // user 12-08: micro-cuts read glitchy → ≥2.8 s pieces
  camB: {src: 'fn/o_thor.mp4', off: 26.0, srcW: 2560, srcH: 1440, camX: 0, camY: 420, camW: 600, on: [[11.3, 28.7], [37.9, 40.3]]},
  title: 'Bro thought he was [worthy]', emoji: '1f480', words: thorW as W[], fix: {'Hush!': '*GRUNT*', 'Push!': '*GRUNT*'},
  hi: ['worthy', 'random', 'cant', 'watch'], punch: [10.3, 28.0],
  endTag: {from: 38.6, text: '*NOT YET WORTHY*', emoji: '1f62d', cx: 217, cy: 642, b: true} /* full-screen = OhnePixel (the one who tried), like the user ref */, ssj: [[35.3, 37.6]], ssjXY: [540, 640], ssjCut: {dir: 'fn/cut_thor', from: 35.2, n: 78}, // user 12-08: SSJ only on the LAST grunt, green flame aura (their image), slight shake, NO tint, keep the grunt audible
  sfx: [[10.3, 'jorho-flash.mp3', 0.25], [15.76, 'g-riser-thor.mp3', 0.3] /* user 12-08: riser in the gap "do it" → 1st grunt */, [17.1, 'g-anime-ahh.mp3', 0.22], [27.7, 'bass-boosted-vine-boom.mp3', 0.3], [18.4, 'spongebob-disappointed.mp3', 0.3], [35.3, 'ssj-powerup.mp3', 0.3], [35.4, 'g-anime-ahh.mp3', 0.22], [35.6, 'ssj-aura.mp3', 0.2]] /* augh moan SFX on grunts: user 12-08 keep it */};
// 2 · OG locker: "Is this from season one?" → classics → Skull Trooper, full season 2
const LOCK: Cfg = {music: ['interstellar-piano.mp3', 0.1], src: 'fn/lock.mp4', segs: [[14.6, 25.9], [97.0, 109.9]], gameX: 900,
  title: 'Caedrel thinks he is [OG]', emoji: '1f633', words: lockW as W[],
  hi: ['season', 'one', 'two', 'locker', 'giga', 'og', 'holy', 'aura'], punch: [20.7, 102.1], flash: [[108.2, '#7CFF4F']],
  sfx: [[15.5, 'jorho-ting.mp3', 0.22], [20.7, 'g-anime-wow-sound-effect.mp3', 0.3], [102.1, 'mg-swoosh.mp3', 0.2], [108.2, 'jv2-smash-bros-hit.mp3', 0.25]]};
// 3 · Boss hammer fight: "He's one" → picked up the hammer → threw it → "done, dead … nice KJ"
const BOSS: Cfg = {music: ['montagem-pegadora.mp3', 0.07], src: 'fn/boss.mp4', segs: [[10.2, 22.3], [27.7, 32.5], [44.6, 53.6]], gameX: 960,
  title: 'Caedrel & OhnePixel found the [boss hammer]', emoji: '1f525', words: bossW as W[],
  hi: ['hammer', 'massive', 'down', 'dead', 'threw', 'nice'], punch: [14.2, 31.5, 45.4], flash: [[31.5, '#FFD400'], [45.4, '#FF3B3B']],
  sfx: [[14.2, 'jorho-ting.mp3', 0.22], [17.0, 'g-anime-wow-sound-effect.mp3', 0.28], [31.5, 'mg-boom.mp3', 0.28], [45.4, 'bass-boosted-vine-boom.mp3', 0.3], [53.0, 'g-correct-sfx.mp3', 0.2]]};

// ── SET 2: OhnePixel POV (his VOD v2952001871, 1440p; facecam x0–600 y414–820) — user 12-08 "prioritize OhnePixel" ──
const OHNE = {srcW: 2560, srcH: 1440, camX: 0, camW: 600, camY: 420, gameX: 1600};
// 4 · Hammer throw: "Massive, I picked up the hammer" → 3-2-1 threw it → it came back → "oh my god" clear
const OHAM: Cfg = {music: ['montagem-uranium.mp3', 0.07], ...OHNE, src: 'fn/o_ham.mp4', segs: [[13.0, 22.0], [24.9, 34.0], [40.8, 42.2]], gameX: 1500,
  title: 'OhnePixel got the [boss hammer]', emoji: '1f525', words: oHamW as W[],
  hi: ['hammer', 'massive', 'threw', 'back', 'god', 'clear', 'dead'], punch: [13.2, 27.3, 29.0], flash: [[29.0, '#FFD400']],
  sfx: [[13.2, 'g-anime-wow-sound-effect.mp3', 0.28], [27.3, 'fast-whoosh.mp3', 0.25], [29.0, 'mg-boom.mp3', 0.28], [41.1, 'bass-boosted-vine-boom.mp3', 0.3]]};
// 5 · Ground slam: "That's me" → slam the ground, BANG → "twitch, clip that" → infinity tower, purple he's never seen
const OSLAM: Cfg = {music: ['funk-do-balkan.mp3', 0.07], ...OHNE, src: 'fn/o_ham.mp4', segs: [[74.7, 88.0], [88.5, 96.0]], gameX: 1450,
  title: 'OhnePixel discovered a [new move]', emoji: '1f633', words: oHamW as W[],
  hi: ['slam', 'ground', 'bang', 'clip', 'feature', 'gold', 'purple', 'never'], punch: [77.7, 84.6, 95.0], flash: [[77.7, '#FFFFFF']],
  sfx: [[76.3, 'jorho-ting.mp3', 0.2], [77.7, '808-boom.mp3', 0.3], [84.6, 'camera-shutter.mp3', 0.25], [93.0, 'mg-shimmer.mp3', 0.22], [95.0, 'g-anime-wow-sound-effect.mp3', 0.26]]};
// 6 · Mustang GT → rollercoaster to the city: "Look at this car" → Mustang GT → rollercoaster 3-2-1 → "they're also doing it"
const OCAR: Cfg = {music: ['montagem-alquimia.mp3', 0.07], ...OHNE, src: 'fn/o_car.mp4', segs: [[10.4, 22.0], [32.3, 43.0], [59.8, 62.9]], gameX: 1600,
  title: 'OhnePixel found a [rollercoaster]', emoji: '1f602', words: oCarW as W[],
  hi: ['mustang', 'gt', 'car', 'roller', 'coaster', 'city', 'lets', 'go'], punch: [19.0, 35.7, 38.7], flash: [[38.7, '#00E5FF']],
  sfx: [[11.1, 'jorho-ting.mp3', 0.2], [19.0, 'g-anime-wow-sound-effect.mp3', 0.26], [35.7, 'mg-swoosh.mp3', 0.22], [38.7, 'crowd-cheer.mp3', 0.16], [61.2, 'bruh.mp3', 0.25]]};

// ── SET 3 (user 12-08: funny / relatable / viral first, OhnePixel POV) ──
// 7 · "Skull" pronunciation: Caedrel's accent → "please get that pronunciation right, it triggers me" → skull ×5 → "Kajro, please"
const OSKULL: Cfg = {music: ['Fluffing_a_Duck.mp3', 0.09], ...OHNE, src: 'fn/o_skull.mp4', segs: [[22.1, 34.4], [35.0, 39.8], [41.4, 42.4]], gameX: 1300,
  title: 'Caedrel can’t say [skull]', emoji: '1f480', words: oSkullW as W[],
  hi: ['skull', 'skull?', 'pronunciation', 'triggers', 'right', 'please'], punch: [30.3, 34.0, 38.2],
  sfx: [[26.9, 'g-ceeday-huh-sound-effect-1.mp3', 0.25], [32.8, 'bruh.mp3', 0.25], [34.0, 'bass-boosted-vine-boom.mp3', 0.28], [41.5, 'g-akward-sfx.mp3', 0.25]]};
// 8 · One tap: "open that chest… 3-2-1 boom" → "you got one tap, Jesus" → "sit down buddy, holy macaroni" → emote
const OTAP: Cfg = {music: ['Monkeys_Spinning_Monkeys.mp3', 0.09], ...OHNE, src: 'fn/o_tap.mp4', segs: [[24.4, 42.2]], gameX: 1300,
  title: 'Bro hit a one tap and [emoted]', emoji: '1f62d', words: oTapW as W[],
  hi: ['tap', 'jesus', 'buddy', 'macaroni', 'boom', 'emoji', 'holy'], punch: [29.1, 35.6, 39.6],
  sfx: [[29.1, 'mg-boom.mp3', 0.25], [35.6, 'g-anime-wow-sound-effect.mp3', 0.28], [39.6, 'bass-boosted-vine-boom.mp3', 0.28]]};
// 9 · "Who does this guy think he is?": tree fight → "in the back" → "you're actually insane… Caedrel you're actually nasty"
const ONASTY: Cfg = {music: ['spooky-phonk-fennecxx.mp3', 0.07], ...OHNE, src: 'fn/o_nasty.mp4', segs: [[14.3, 18.8], [21.0, 27.4], [29.3, 34.0]], gameX: 1300,
  title: 'OhnePixel can’t believe [Caedrel]', emoji: '1f633', words: oNastyW as W[],
  hi: ['insane', 'nasty', 'back', 'tree', 'gun'], punch: [21.5, 30.4, 33.7],
  sfx: [[21.5, 'mg-swoosh.mp3', 0.2], [30.1, 'g-anime-wow-sound-effect.mp3', 0.28], [33.7, 'g-rizz-sfx.mp3', 0.25]]};

// ── SET 4 (user 12-08: hype + funny Ohne×Caedrel, clone ⭐ Thor recipe: riser in the setup pause, comedy SFX per beat, no white flashes) ──
// 10 · "One more one more" endgame fight → riser → double knock → Ohne dies, Caedrel dies (#11) → "almost almost… I swear we almost had it"
const OALMOST: Cfg = {music: ['say-goodbye-lodoni.mp3', 0.1], ...OHNE, src: 'fn/o_almost.mp4', segs: [[61.75, 63.6, 0.75], [44.8, 53.2], [66.3, 70.9]] /* user 12-08: slowed "almost almost" moved to the OPEN (flash-forward), then the fight, then "good game… almost had it" */, gameX: 1280,
  title: 'OhnePixel [almost] had it', emoji: '1f62d', words: oAlmostW as W[], fix: {that: 'more'},
  hi: ['almost', 'one', 'more', 'top', 'good', 'game'], punch: [46.7, 49.9, 61.8], camZoom: [[61.7, 63.6]], nameTag: {at: 44.8, name: 'OhnePixel', x: 470, y: 320},
  sfx: [[44.8, 'jorho-flash.mp3', 0.22], [45.3, 'g-riser-thor.mp3', 0.28], [46.7, 'jv2-smash-bros-hit.mp3', 0.3], [49.9, 'spongebob-boowomp.mp3', 0.3], [61.8, 'vine-boom.mp3', 0.16], [70.4, 'g-studio-audience-awwww-sound-fx.mp3', 0.2]]};
// 11 · "You have 120k V-Bucks?" → "We are the pirate token" → stream together closes → "The host has removed you as a guest" → "You kicked me"
const OKICK: Cfg = {music: ['Sneaky_Snitch.mp3', 0.09], ...OHNE, src: 'fn/o_kick.mp4', segs: [[0.0, 2.8], [5.4, 9.4], [15.3, 18.3], [19.6, 21.9], [22.9, 32.4]], gameX: 1450, // 18.3–19.6 cut: swear word (brand-safe)
  title: 'Caedrel [kicked] OhnePixel', emoji: '1f62d', words: oKickW as W[],
  hi: ['120k', 'v', 'bucks', 'pirate', 'token', 'removed', 'guest', 'kicked', 'cooked'], punch: [0.3, 8.5, 23.1, 28.9], nameTag: {at: 0.0, name: 'OhnePixel', x: 580, y: 350},
  sfx: [[0.3, 'cha-ching.mp3', 0.25], [8.5, 'g-anime-wow-sound-effect.mp3', 0.26], [15.4, 'record-scratch.mp3', 0.22], [20.7, 'g-riser-thor.mp3', 0.28], [23.1, 'error.mp3', 0.3], [28.9, 'bass-boosted-vine-boom.mp3', 0.28]]};
// JYNXZI campaign (Reach, Dec 11 stream) · Post Malone skin customizing: "this is really customizable" → "there's a lot of these" → "change the number on the tee" → "it says Posty" → "come on Post Malone, you cutie pie"
const JXPOSTY: Cfg = {titleSeam: true, ssjXY: [540, 640], ssj: [[69.4, 70.4]], ssjCut: {dir: 'jx/cut_posty', from: 69.3, n: 57, crop: [0, 600, 560, 480]},music: ['rat-dance.mp3', 0.108], src: 'jx/jx_posty.mp4', srcW: 1920, srcH: 1080, camX: 20, camY: 625, camW: 480, gameH: 640,
  segs: [[28.7, 31.5], [7.7, 14.6], [38.9, 45.6], [69.4, 74.0], [83.0, 86.6]], gameX: 520, gameXs: [1200, 1150, 1200, 540, 940],
  acts: [[7.8, '*OPENS THE POSTY SKIN*', 2.0], [28.9, '*CUSTOMIZES EVERYTHING*', 2.0], [39.0, '*CHANGES THE NUMBER*', 2.0], [83.0, '*EQUIPS POSTY*', 1.4]],
  title: 'Jynxzi said the Post Malone skin goes [crazy]', emoji: '1f525', words: jxPostyW as W[], fix: {your: 'you'},
  hi: ['customizable', 'lot', 'many', 'number', 'posty', 'malone', 'cutie', 'pie'], punch: [28.8, 30.4, 7.8, 10.7, 13.3, 39.5, 43.3, 70.2, 73.3, 83.2], camZoom: [[69.4, 71.0]],
 
  endTag: {from: 84.6, text: '*POSTY MODE ON*', emoji: '1f525', cx: 275, cy: 830, hype: true, z: 0.85},
  sfx: [[28.8, 'jorho-flash.mp3', 0.22], [7.8, 'record-scratch.mp3', 0.2], [38.9, 'whoosh-wind.mp3', 0.2], [43.3, 'jorho-ting.mp3', 0.25], [68.8, 'g-riser-thor.mp3', 0.25], [70.2, 'g-anime-wow-sound-effect.mp3', 0.26], [69.5, 'ssj-aura.mp3', 0.2], [83.2, 'g-rizz-sfx.mp3', 0.25], [84.6, 'bass-boosted-vine-boom.mp3', 0.22], [10.7, 'cha-ching.mp3', 0.18]]};
const JX = {titleSeam: true, srcW: 1920, srcH: 1080, camX: 20, camY: 625, camW: 480, gameH: 900, gameX: 960, ssjXY: [540, 640] as [number, number]};
// HYPE (user 12-13 "prioritize hype"): final-circle 1v4 → screams → placed #2 → "would you have clutched that?"
const JXCLUTCH: Cfg = {...JX, music: ['rat-dance.mp3', 0.108], src: 'jx/jx_clutch.mp4', segs: [[37.4, 39.6], [28.0, 38.9], [38.9, 40.3, 0.75], [40.3, 46.9]], // 47+ = stream scene changes (post-game overlay) → end on the #2 screen
  acts: [[28.2, '*FINAL CIRCLE*', 1.8], [31.6, '*1V4 FOR THE DUB*', 2.0], [35.1, '*BUILD FIGHT*', 1.6], [40.5, '*GETS ELIMINATED*', 1.8], [43.4, '*PLACED #2*', 1.5]],
  title: 'Jynxzi in a [1v4] final circle as Posty', emoji: '1f631', words: jxClutchW as W[], hi: ['1v4', 'clutch', 'done', 'placed'],
  punch: [37.5, 28.1, 31.5, 35.0, 39.6, 43.0], camZoom: [[39.6, 41.2]], flash: [[39.65, '#FF3B3B']],
  endTag: {from: 45.0, text: '*WOULD YOU CLUTCH THAT?*', emoji: '1f62d', cx: 275, cy: 830, z: 0.85},
  sfx: [[37.5, 'jorho-flash.mp3', 0.2], [28.0, 'record-scratch.mp3', 0.25], [36.4, 'g-riser-thor.mp3', 0.25], [39.65, 'bass-boosted-vine-boom.mp3', 0.22], [43.6, 'spongebob-boowomp.mp3', 0.22], [45.0, 'g-studio-audience-awwww-sound-fx.mp3', 0.2]]};
// HYPE: new double-jump mobility → "insane movement… you can break stuff" → "pros are gonna use this"
const JXJUMP: Cfg = {...JX, music: ['rat-dance.mp3', 0.108], src: 'jx/jx_jump.mp4', segs: [[15.2, 17.4], [1.6, 7.6], [19.8, 25.8], [30.0, 35.0], [42.6, 45.0]],
  acts: [[1.7, '*TRIES THE DOUBLE JUMP*', 2.0], [20.0, '*TESTS THE MOVEMENT*', 2.0], [30.2, '*THINKS LIKE A PRO*', 2.0], [42.7, '*TOP 14 ALREADY*', 1.4]],
  title: 'Jynxzi found the craziest [double jump]', emoji: '1f525', words: jxJumpW as W[], hi: ['double', 'jump', 'insane', 'movement', 'break', 'comp', 'pros', 'win'],
  punch: [15.3, 1.8, 7.1, 22.8, 25.0, 33.3, 42.8], camZoom: [[15.2, 17.2]],
  ssj: [[15.3, 16.3]], ssjCut: {dir: 'jx/cut_jump', from: 15.1, n: 69, crop: [0, 600, 560, 480]},
  endTag: {from: 43.4, text: '*PROS WILL USE THIS*', emoji: '1f525', cx: 275, cy: 830, hype: true, z: 0.85},
  sfx: [[15.5, 'ssj-aura.mp3', 0.2], [1.8, 'record-scratch.mp3', 0.22], [5.7, 'g-riser-thor.mp3', 0.25], [7.1, 'g-anime-wow-sound-effect.mp3', 0.26], [22.8, 'whoosh-wind.mp3', 0.2], [34.4, 'spongebob-boowomp.mp3', 0.22], [30.3, 'ding.mp3', 0.2], [43.4, 'bass-boosted-vine-boom.mp3', 0.2]]};
// HYPE: infinite chest → "Brian check this out" → Chili Chug Splash super speed → "to infinity and beyond"
const JXCHEST: Cfg = {...JX, music: ['rat-dance.mp3', 0.108], src: 'jx/jx_chest.mp4', segs: [[7.0, 8.7], [2.0, 13.5], [16.4, 18.3], [20.5, 26.6]],
  acts: [[2.1, '*FINDS A NEW CHEST*', 1.9], [9.9, '*CALLS BRIAN OVER*', 1.8], [16.5, '*GRABS CHUG SPLASH*', 1.8], [20.6, '*TESTS SUPER SPEED*', 1.8]],
  title: 'Fortnite really added [infinite] chests', emoji: '1f631', words: jxChestW as W[], fix: {chili: 'Chili', chug: 'Chug', splash: 'Splash.'}, hi: ['infinite', 'chest', 'new', 'speed', 'infinity', 'beyond'],
  punch: [7.1, 2.1, 4.4, 11.8, 16.5, 21.5, 24.1], camZoom: [[7.0, 8.6]], flash: [],
  ssj: [[7.0, 8.0]], ssjCut: {dir: 'jx/cut_chest', from: 6.9, n: 57, crop: [0, 600, 560, 480]},
  endTag: {from: 24.1, text: '*TO INFINITY AND BEYOND*', emoji: '1f680', cx: 275, cy: 830, hype: true, z: 0.85},
  sfx: [[7.3, 'ssj-aura.mp3', 0.2], [2.1, 'record-scratch.mp3', 0.22], [4.4, 'g-anime-wow-sound-effect.mp3', 0.25], [11.8, 'cha-ching.mp3', 0.22], [16.5, 'whoosh-wind.mp3', 0.2], [17.2, 'ding.mp3', 0.2], [21.5, 'whoosh-wind.mp3', 0.22], [22.8, 'g-riser-thor.mp3', 0.25], [24.1, 'bass-boosted-vine-boom.mp3', 0.2]]};

// FUNNY (12-13): 13-yo teammate says his dad FOUNDED Fortnite → "what's his name?" → "Ryan"
const JXDAD: Cfg = {...JX, music: ['whop-joyful---chess.mp3', 0.072], src: 'jx/jx_dad.mp4', segs: [[62.7, 70.7], [75.7, 79.3], [84.0, 92.6], [95.8, 104.05]],
  acts: [[62.8, '*DAD FOUNDED FORTNITE?*', 2.0], [75.8, '*ASKS FOR THE NAME*', 1.8], [84.4, '*FRACTAL HUNTER*', 1.6], [90.4, '*IT\'S RYAN*', 1.4]],
  title: 'this kid swears his dad [founded] Fortnite… then says his name', emoji: '1f62d', words: jxDadW as W[], hi: ['founder', 'founded', 'ryan', 'fortnite', 'royale', 'name', 'fractal', 'hunter'],
  punch: [96.7, 97.9, 62.8, 64.4, 66.5, 68.2, 75.8, 77.4, 84.4, 86.4, 88.4, 90.4], camZoom: [[96.6, 99.9]],
  endTag: {from: 100.4, text: '*RYAN FOUNDED FORTNITE*', emoji: '1f480', cx: 275, cy: 830, z: 0.85},
  sfx: [[62.7, 'g-ding-sfx.mp3', 0.22], [65.9, 'g-correct-sfx.mp3', 0.2], [67.8, 'g-money-sfx.mp3', 0.2], [79.0, 'whoosh-wind.mp3', 0.2], [84.4, 'g-akward-sfx.mp3', 0.22], [91.0, 'g-riser-sfx.mp3', 0.2], [98.1, 'g-fahhh-sfx.mp3', 0.22], [100.4, 'g-studio-audience-awwww-sound-fx.mp3', 0.18]]};
// FUNNY: fan tells THE Darth Vader joke → "that joke needs to stay in 2026" → people ask him in real life
const JXDARTH: Cfg = {...JX, music: ['rat-dance-full.mp3', 0.07, 107.5] /* meme loop starts at 1:47.5 of the full song → plays from frame 1 */, src: 'jx/jx_dad.mp4', segs: [[3.6, 6.6], [15.8, 28.25]], // cold open must NOT contain endTag.from (at() = first occurrence → end screen fired at 2 s = 'stuck zooming' bug)
  acts: [[3.7, '*ASKS THE DARTH VADER JOKE*', 2.0], [16.2, '*BEGS FOR 2027*', 1.8], [23.2, '*IT FOLLOWS HIM IRL*', 1.8]],
  title: 'Jynxzi can\'t escape the [Darth Vader] joke', emoji: '1f480', words: jxDadW as W[], hi: ['darth', 'vader', 'joke', '2026', '2027', 'real', 'world'],
  punch: [18.1, 19.8, 1.1, 2.8, 4.9, 6.2, 16.2, 17.4, 21.6, 23.2, 24.7, 25.6], camZoom: [[24.7, 26.4]],
  endTag: {from: 26.5, text: '*NOT THE VADER JOKE*', emoji: '1f62d', cx: 275, cy: 830, z: 0.85},
  sfx: [[3.6, 'g-akward-sfx.mp3', 0.22], [5.5, 'g-ceeday-huh-sound-effect-1.mp3', 0.2], [17.4, 'g-ding-sfx.mp3', 0.2], [19.8, 'g-shock-sfx.mp3', 0.2], [21.6, 'g-correct-sfx.mp3', 0.2], [24.0, 'whoosh-wind.mp3', 0.2], [26.5, 'g-fahhh-sfx.mp3', 0.22]]};
// FUNNY: random says he's a full-time Fortnite YouTuber "built for these streets" → "I'm a bot" → sub count
const JXYT: Cfg = {...JX, music: ['rat-dance.mp3', 0.108], src: 'jx/jx_yt.mp4', segs: [[1.2, 5.5], [43.3, 46.3], [47.6, 50.2], [54.0, 57.2], [95.2, 98.7], [132.9, 142.4], [143.9, 146.8], [149.5, 150.6]],
  acts: [[1.3, '*FULL-TIME YOUTUBER*', 2.0], [43.4, '*ASKS FOR THE CHANNEL*', 1.8], [95.3, '*ADMITS HE\'S A BOT*', 1.6], [133.0, '*THE SUB COUNT*', 1.6]],
  title: 'random swears he\'s a [YouTuber]… wait for his subs', emoji: '1f602', words: jxYtW as W[], hi: ['youtuber', 'full-time', 'streets', 'channel', 'promo', 'bot', '50k', '500k', '450,000', 'little'],
  punch: [1.3, 2.8, 4.3, 43.4, 44.9, 47.7, 49.0, 54.1, 55.6, 95.3, 96.8, 133.0, 134.8, 136.9, 138.6, 140.3, 144.0], camZoom: [[143.9, 147.5]],
  endTag: {from: 146.2, text: '*JUST A LITTLE*', emoji: '1f602', cx: 275, cy: 830, hype: true, z: 0.85},
  sfx: [[1.2, 'g-akward-sfx.mp3', 0.22], [4.3, 'g-anime-wow-sound-effect.mp3', 0.22], [49.6, 'g-ceeday-huh-sound-effect-1.mp3', 0.2], [55.1, 'g-ding-sfx.mp3', 0.2], [96.8, 'g-akward-sfx.mp3', 0.22], [138.6, 'g-money-sfx.mp3', 0.2], [142.0, 'g-riser-sfx.mp3', 0.2], [144.6, 'g-money-sfx.mp3', 0.2], [146.3, 'g-shock-sfx.mp3', 0.2]]};
// FIRST PERSON (user Drive refs 1sm1Udzi…): "Yo, is that Jonesy?" → statue of Jonesy → dies → "long live Jonesy"
const JXJONESY: Cfg = {...JX, music: ['whop-joyful---chess.mp3', 0.072], src: 'jx/jx_jonesy.mp4', segs: [[3.8, 8.95], [10.3, 16.2], [38.9, 42.8], [47.5, 48.9]] /* 49+ = lobby layout; 43–47 = first-person warning menu → skipped */,
  acts: [[4.0, '*SEES THE STATUE*', 1.8], [12.0, '*IS THAT JONESY?*', 1.6], [38.9, '*GETS JUMPED*', 1.2], [40.3, '*PLACED #17*', 1.4]],
  title: 'Jynxzi found a [Jonesy] statue in first person…', emoji: '1f62d', words: jxJonesyW as W[], hi: ['jonesy', 'statue', 'long', 'live', 'god'],
  punch: [3.9, 5.9, 7.3, 10.4, 12.0, 13.3, 14.6, 38.9, 40.3, 41.9, 47.6, 49.3],
  endTag: {from: 47.5, text: '*LONG LIVE JONESY*', emoji: '1f62d', cx: 205, cy: 880, z: 0.85} /* cam drops lower after the match */,
  sfx: [[3.8, 'g-ding-sfx.mp3', 0.22], [7.4, 'g-anime-wow-sound-effect.mp3', 0.22], [12.1, 'g-akward-sfx.mp3', 0.22], [13.8, 'g-correct-sfx.mp3', 0.2], [38.9, 'g-shock-sfx.mp3', 0.2], [41.9, 'g-fahhh-sfx.mp3', 0.22], [47.6, 'g-studio-audience-awwww-sound-fx.mp3', 0.18]]};
// FUNNY: "Wait, who muted me?" → begs to get unmuted → "I'm a good dog" (no swears: 0–2.8 + "piss" lines skipped)
const JXMUTED: Cfg = {...JX, music: ['rat-dance-full.mp3', 0.07, 107.5], src: 'jx/jx_muted.mp4', segs: [[4.5, 5.7], [7.0, 8.0], [9.8, 11.6], [16.3, 18.4], [20.8, 22.0], [24.0, 26.3], [34.68, 35.6], [36.1, 39.2], [41.3, 42.7], [43.3, 44.7], [45.7, 46.8]],
  acts: [[4.6, '*GETS MUTED*', 1.2], [16.4, '*BEGS TO GET UNMUTED*', 1.8], [36.2, '*GOOD DOG MODE*', 1.6]],
  title: 'a random muted Jynxzi… watch him [beg] to get unmuted', emoji: '1f62d', words: jxMutedW as W[], hi: ['muted', 'unmute', 'sorry', 'dog', 'good'],
  punch: [4.6, 7.1, 9.9, 11.0, 16.4, 17.6, 20.9, 24.1, 25.3, 34.7, 36.2, 37.8, 41.4, 43.4, 45.8],
  endTag: {from: 45.7, text: '*STILL MUTED*', emoji: '1f62d', cx: 275, cy: 830, z: 0.85},
  sfx: [[4.5, 'g-akward-sfx.mp3', 0.22], [10.0, 'g-ceeday-huh-sound-effect-1.mp3', 0.2], [17.9, 'g-ding-sfx.mp3', 0.2], [25.8, 'g-correct-sfx.mp3', 0.2], [34.7, 'g-riser-sfx.mp3', 0.2], [36.7, 'g-studio-audience-awwww-sound-fx.mp3', 0.18], [38.9, 'g-akward-sfx.mp3', 0.22], [42.3, 'g-fahhh-sfx.mp3', 0.22], [45.8, 'g-shock-sfx.mp3', 0.2]]};
// FUNNY: "Who even are you?" → "Nicholas… Stuart" → Jynxzi roasts the name → kid: "I'm probably better than you"
const JXNICK: Cfg = {...JX, music: ['whop-joyful---chess.mp3', 0.072], src: 'jx/jx_nick.mp4', segs: [[2.1, 3.4], [4.8, 6.4], [8.6, 9.6], [10.2, 10.9], [12.5, 15.3], [17.2, 20.2], [22.0, 25.8], [27.8, 31.5], [33.8, 34.9], [39.6, 40.9], [42.1, 45.0]],
  acts: [[2.2, '*ASKS WHO HE IS*', 1.2], [12.6, '*CALLS HIM A NERD*', 1.6], [22.1, '*THREATENS STUART*', 1.8], [39.7, '*THE NOOB CHECK*', 1.2]],
  title: 'Jynxzi asked a random his [name]… it did not go well', emoji: '1f480', words: jxNickW as W[], hi: ['nicholas', 'stuart', 'nerd', 'bricks', 'noob', 'better'],
  punch: [2.2, 4.9, 6.0, 8.7, 10.3, 12.6, 14.1, 17.3, 18.8, 22.1, 23.9, 27.9, 29.6, 33.9, 39.7, 42.2],
  endTag: {from: 43.3, text: '*STUART COOKED HIM*', emoji: '1f480', cx: 275, cy: 830, z: 0.85},
  sfx: [[2.1, 'g-ding-sfx.mp3', 0.22], [6.0, 'g-ceeday-huh-sound-effect-1.mp3', 0.2], [10.3, 'g-akward-sfx.mp3', 0.22], [14.4, 'g-shock-sfx.mp3', 0.2], [24.0, 'g-fahhh-sfx.mp3', 0.22], [31.0, 'g-anime-wow-sound-effect.mp3', 0.2], [34.0, 'g-akward-sfx.mp3', 0.22], [41.9, 'g-riser-sfx.mp3', 0.2], [44.3, 'g-studio-audience-awwww-sound-fx.mp3', 0.18]]};
// HYPE: "I'm gonna check out this guy's channel" → scrolls → "450,000 subscribers" (pause kept as tension)
const JXSUBS: Cfg = {...JX, camX: 0, camY: 650, camW: 560, gameX: 1000 /* lobby layout: big cam bottom-left */, music: ['rat-dance-full.mp3', 0.07, 107.5], src: 'jx/jx_subs.mp4', segs: [[3.1, 4.5], [5.7, 8.4], [16.3, 17.8], [19.6, 30.7]],
  acts: [[3.2, '*CHECKS HIS CHANNEL*', 1.4], [16.4, '*SCROLLS THE CHANNEL*', 1.4], [22.7, '*SEES THE SUBS*', 1.6]],
  title: 'Jynxzi checked a random\'s [channel]… he was not ready', emoji: '1f480', words: jxSubsW as W[], hi: ['channel', 'cool', '450', ',000', 'subscribers', 'god'],
  punch: [3.2, 5.8, 7.2, 16.4, 19.7, 21.0, 22.7, 24.2, 25.6, 26.6, 28.0, 29.4],
  endTag: {from: 26.5, text: '*450K SUBSCRIBERS*', emoji: '1f480', cx: 275, cy: 830, hype: true, z: 0.85},
  sfx: [[3.1, 'g-ding-sfx.mp3', 0.22], [6.9, 'g-correct-sfx.mp3', 0.2], [16.4, 'g-ceeday-huh-sound-effect-1.mp3', 0.2], [20.9, 'g-shock-sfx.mp3', 0.2], [24.6, 'g-riser-sfx.mp3', 0.2], [26.6, 'g-money-sfx.mp3', 0.2], [29.4, 'g-anime-wow-sound-effect.mp3', 0.2]]};
// REF-STYLE (Drive refs: in-game discovery reaction, ~15 s): "Wait chat, is that Ballerina Cappuccina?" → slowed replay of the statue reveal
const JXBALLE: Cfg = {...JX, ssjXY: [540, 640], ssj: [[16.2, 17.2]], ssjCut: {dir: 'jx/cut_balle', from: 16.1, n: 57, crop: [0, 600, 560, 480]}, camZoom: [[20.1, 22.3], [23.0, 25.5]], flash: [[16.2, '#FFFFFF'], [20.2, '#FF2A2A']], music: ['rat-dance-full.mp3', 0.07, 107.5], src: 'jx/jx_balle.mp4', segs: [[15.3, 22.3], [16.0, 18.2, 0.5], [22.3, 27.8]],
  acts: [[15.4, '*SPOTS THE STATUE*', 1.4], [20.2, '*ASKS AGAIN*', 1.2], [22.4, '*LANDS NEXT TO IT*', 1.6]],
  title: 'Jynxzi found [Ballerina Cappuccina] in Fortnite…', emoji: '1f62d', words: jxBalleW as W[], hi: ['ballerina', 'cappuccina?', 'chat'],
  punch: [15.4, 16.6, 17.8, 19.0, 20.2, 21.4, 22.4, 23.8, 25.2, 26.4],
  endTag: {from: 25.6, text: '*BRAINROT HAS LANDED*', emoji: '1f62d', cx: 275, cy: 830, hype: true, z: 0.85},
  sfx: [[15.3, 'g-ding-sfx.mp3', 0.22], [16.2, 'g-riser-thor.mp3', 0.16], [16.8, 'g-anime-wow-sound-effect.mp3', 0.2], [18.1, 'g-ceeday-huh-sound-effect-1.mp3', 0.2], [20.2, 'g-shock-sfx.mp3', 0.2], [22.4, 'g-riser-sfx.mp3', 0.2], [24.2, 'g-correct-sfx.mp3', 0.2], [25.7, 'g-fahhh-sfx.mp3', 0.22]]};
// REF-STYLE: "Chat, what is that?" → Infinite Invasion lands → "are they coming on me?"
const JXINF: Cfg = {...JX, ssjXY: [540, 640], ssj: [[11.4, 12.4]], ssjCut: {dir: 'jx/cut_inf', from: 11.3, n: 57, crop: [0, 600, 560, 480]}, camZoom: [[7.5, 10.0], [13.3, 16.0], [18.4, 20.8]], flash: [[5.9, '#FFFFFF'], [13.4, '#FF2A2A']], music: ['whop-joyful---chess.mp3', 0.072], src: 'jx/jx_inf.mp4', segs: [[4.8, 21.0]],
  acts: [[4.9, '*SEES IT IN THE SKY*', 1.6], [10.2, '*ARE THOSE ENEMIES?*', 1.4], [13.4, '*INVASION LEVEL 2*', 1.6]],
  title: 'Jynxzi saw [this] in the sky… and panicked', emoji: '1f62d', words: jxInfW as W[], hi: ['what', 'enemies', 'shoot', 'coming', 'me'],
  punch: [4.9, 6.4, 7.6, 8.8, 10.2, 11.5, 12.7, 13.9, 15.4, 16.6, 18.0, 19.2],
  endTag: {from: 18.8, text: '*THEY\'RE COMING*', emoji: '1f62d', cx: 275, cy: 830, z: 0.85},
  sfx: [[4.8, 'g-akward-sfx.mp3', 0.22], [6.4, 'g-shock-sfx.mp3', 0.2], [8.6, 'g-ceeday-huh-sound-effect-1.mp3', 0.2], [10.3, 'g-riser-thor.mp3', 0.16], [11.4, 'g-ding-sfx.mp3', 0.2], [13.5, 'g-riser-sfx.mp3', 0.2], [16.0, 'g-anime-wow-sound-effect.mp3', 0.2], [18.9, 'g-fahhh-sfx.mp3', 0.22]]};
// FIRST PERSON + irony: "first person is good if you're a Siege pro" → random: "I'm a pro in Siege" (to JYNXZI) → "you're probably cheating"
const JXSIEGE: Cfg = {...JX, ssjXY: [540, 640], ssj: [[56.8, 57.7]], ssjCut: {dir: 'jx/cut_siege', from: 56.7, n: 57, crop: [0, 600, 560, 480]}, camZoom: [[5.7, 7.0], [37.0, 41.8], [42.7, 46.0]], flash: [[5.8, '#FFFFFF'], [37.3, '#3DFF5A'], [42.8, '#FF2A2A']], music: ['rat-dance-full.mp3', 0.07, 107.5], src: 'jx/jx_siege.mp4', segs: [[1.8, 4.9], [5.7, 7.0], [7.8, 9.0], [10.4, 11.0], [11.2, 13.3], [18.2, 19.3], [21.2, 22.5], [24.2, 25.3], [34.2, 35.3], [37.0, 41.8], [42.7, 46.0], [50.5, 52.4], [54.8, 57.7], [58.2, 59.7]],
  acts: [[5.8, '*CLAIMS HE\'S A SIEGE PRO*', 1.8], [11.3, '*TESTS HIM*', 1.2], [37.1, '*1.9 KD CHAMP*', 1.6], [54.9, '*CALLS IT*', 1.2]],
  title: 'a random told [Jynxzi] he\'s a Siege pro… to his face', emoji: '1f480', words: jxSiegeW as W[], hi: ['siege', 'pro', 'champ', 'kd', 'cheating', 'smoke', 'operator'],
  punch: [1.9, 3.3, 5.8, 7.9, 10.5, 11.3, 12.5, 18.3, 21.3, 24.3, 34.3, 37.1, 38.6, 40.2, 42.8, 44.4, 50.6, 54.9, 56.3, 58.3],
  endTag: {from: 58.2, text: '*PROBABLY CHEATING*', emoji: '1f480', cx: 275, cy: 830, z: 0.85},
  sfx: [[1.8, 'g-ding-sfx.mp3', 0.22], [6.4, 'g-akward-sfx.mp3', 0.22], [8.0, 'g-ceeday-huh-sound-effect-1.mp3', 0.2], [21.8, 'g-correct-sfx.mp3', 0.2], [34.3, 'g-shock-sfx.mp3', 0.2], [38.3, 'g-anime-wow-sound-effect.mp3', 0.2], [44.0, 'g-fahhh-sfx.mp3', 0.22], [51.4, 'g-riser-sfx.mp3', 0.2], [55.6, 'g-riser-thor.mp3', 0.16], [57.2, 'g-money-sfx.mp3', 0.2], [58.3, 'g-studio-audience-awwww-sound-fx.mp3', 0.18]]};
// TIM (TimTheTatman FP campaign, viral editing): first-person squad wipe → #1 → "34 win streak… about to do the ad, so that win streak is gone"
const TIMWIN: Cfg = {...JX, camX: 150, camY: 405, camW: 320, music: ['rat-dance-full.mp3', 0.04, 107.5], src: 'jx/tim_win.mp4', segs: [[79.2, 82.7], [84.7, 87.6], [19.3, 25.6], [30.0, 32.9], [43.8, 44.9], [47.0, 51.5]] /* user 12-19: open on the win-streak hook, then the run that built it */,
  acts: [[22.0, '*CRACKS ALL THREE*', 1.7], [44.75, '*34 WINS IN A ROW*', 1.8]] /* typed lines only in speech gaps (user 12-19: SFX covered his words) */,
  title: 'Tim was on a [34 win] streak in first person… then threw it away for this', emoji: '1f480', words: timWinW as W[], hi: ['cracked', 'dead', 'sick', 'nice', 'talking', 'dope', '34', 'gone', 'ad'],
  punch: [79.25, 80.1, 81.2, 85.2, 86.6, 19.4, 20.8, 23.8, 25.1, 30.1, 31.2, 32.0, 43.9, 47.1, 48.7],
  flash: [[79.22, '#ffffff'], [19.35, '#ffffff'], [25.45, '#3DFF5A'], [44.75, '#ffffff'], [86.55, '#FF3B3B']],
  endTag: {from: 49.9, text: '*RIP THE WIN STREAK*', emoji: '1f480', cx: 260, cy: 500, z: 0.85},
  sfx: [[79.2, 'g-ding-sfx.mp3', 0.12], [19.3, 'g-swoosh-sound-effects-1.mp3', 0.14], [25.45, 'g-money-sfx.mp3', 0.16], [86.55, 'g-akward-sfx.mp3', 0.18]] /* every SFX sits after the last word of a line, never on speech */};
// ===== TIM BATCH (user 12-19): strong first line + FP gameplay; SFX only between lines; swears cut out of segs =====
const TIMB = {...JX, noStep: true, camX: 150, camY: 405, camW: 320, music: ['rat-dance-full.mp3', 0.04, 107.5] as [string, number, number]};
// 250 DAMAGE: "120… 143… 178… 35. How does he have health?… How did he live that? Was that not more than 250?"
const TIMLIVE: Cfg = {...TIMB, src: 'jx/tim_live.mp4', segs: [[28.0, 49.9]],
  acts: [[33.75, '*HOW IS HE ALIVE?*', 1.4]],
  title: 'Tim hit him for [250] damage… and he just kept living', emoji: '1f633', words: timLiveW as W[], hi: ['250', '35', 'live', 'help', '178', '143'],
  punch: [28.1, 29.2, 30.6, 31.5, 32.3, 35.3, 37.7, 40.3, 42.7, 44.8, 46.8, 49.0],
  flash: [[28.02, '#ffffff'], [33.75, '#ffffff'], [38.75, '#FF3B3B']],
  endTag: {from: 48.3, text: '*HE KEPT LIVING*', emoji: '1f633', cx: 260, cy: 500, z: 0.85},
  sfx: [[28.0, 'g-ding-sfx.mp3', 0.12], [33.75, 'g-shock-sfx.mp3', 0.16], [38.75, 'g-ceeday-huh-sound-effect-1.mp3', 0.18]]};
// 32-WIN STREAK + THE RANDOM: "I'm really on a 32 win streak… go do this ad and immediately die" → "we weren't bots… I got killed by you three"
const TIMAD: Cfg = {...TIMB, src: 'jx/tim_ad.mp4', segs: [[25.5, 26.85], [27.2, 30.2], [37.4, 41.8], [47.6, 50.3], [51.1, 52.1], [54.7, 58.8]],
  acts: [[41.65, '*IT WAS A REAL PLAYER*', 1.6]],
  title: 'Tim was on a [32 win] streak… then the guy he killed spoke up', emoji: '1f480', words: timAdW as W[], hi: ['32', 'streak', 'die', 'bots', 'randoms', 'three', 'christmas', 'bot'],
  punch: [25.6, 27.3, 29.3, 37.5, 39.5, 41.0, 47.7, 49.4, 51.2, 54.8, 56.0, 57.3],
  flash: [[25.52, '#ffffff'], [41.65, '#FF3B3B']],
  endTag: {from: 57.2, text: '*MERRY CHRISTMAS*', emoji: '1f480', cx: 260, cy: 500, z: 0.85},
  sfx: [[25.5, 'g-ding-sfx.mp3', 0.12], [41.65, 'g-akward-sfx.mp3', 0.18]]};
// HOT SAUCE ON BROCCOLI: "he got a head of broccoli and he's putting hot sauce on it" → "butter makes everything better"
const TIMBROC: Cfg = {...TIMB, src: 'jx/tim_broc.mp4',
  anims: [[25.35, 'sauceBroc', 2.55], [31.6, 'sauceBroc', 1.95], [43.5, 'butterMicro', 3.0]],
  props: [[29.15, 'emoji-ios/1f922.png', 1.0], [37.4, 'img/tim/broccoli.png', 0.9]], segs: [[21.4, 28.95], [29.25, 30.7], [31.3, 33.6], [35.1, 38.3], [43.5, 48.0]],
  acts: [[38.25, '*THE BROCCOLI DEBATE*', 1.4]],
  title: 'His teammate put hot sauce on [broccoli]… Tim was NOT okay', emoji: '1f480', words: timBrocW as W[], hi: ['broccoli', 'hot', 'sauce', 'disgusting', 'butter', 'better'],
  punch: [21.5, 23.0, 25.0, 26.5, 28.4, 29.3, 31.4, 32.9, 35.2, 37.3, 43.6, 45.0, 46.6],
  flash: [[21.42, '#ffffff'], [30.65, '#FF3B3B'], [47.85, '#3DFF5A']],
  endTag: {from: 46.4, text: '*BUTTER > HOT SAUCE*', emoji: '1f480', cx: 260, cy: 500, z: 0.85},
  sfx: [[21.4, 'g-ding-sfx.mp3', 0.12], [30.65, 'g-akward-sfx.mp3', 0.18], [44.9, 'g-ding-sfx.mp3', 0.1], [47.85, 'g-correct-sfx.mp3', 0.16]]};
// XMAS (user 12-20 substance): "So we're getting him his own Xbox set up for Christmas" → his first console memory → "smell that box"
const TIMXMAS: Cfg = {...TIMB, src: 'jx/tim_xmas.mp4', music: ['whop-joyful---chess.mp3', 0.05], segs: [[13.8, 17.6], [22.3, 30.9], [35.6, 39.2], [43.85, 46.2]],
  anims: [[14.3, 'giftXbox', 2.3]],
  props: [[29.6, 'emoji-ios/1f3ae.png', 1.1], [45.1, 'emoji-ios/1f381.png', 0.9]],
  acts: [[22.4, '*FLASHBACK*', 1.2], [35.7, '*ALL DIGITAL NOW*', 1.4]],
  title: 'Tim is getting his son his own [Xbox] for Christmas', emoji: '1f384', words: timXmasW as W[], hi: ['xbox', 'christmas', 'fortnite', 'console', 'n64', 'digital', 'unwrap', 'smell', 'box', 'sick'],
  punch: [], // user 12-20: shake ONLY on the narrative peak, never while just talking
  flash: [[13.82, '#ffffff'], [15.2, '#ffffff'], [45.95, '#3DFF5A']],
  endTag: {from: 44.9, text: '*THE BOX SMELL*', emoji: '1f62d', cx: 260, cy: 500, z: 0.85},
  sfx: [[13.8, 'g-ding-sfx.mp3', 0.12], [15.2, 'g-correct-sfx.mp3', 0.1], [45.95, 'g-ding-sfx.mp3', 0.1]]};
// RANKED (user 12-20 substance): "Ranked in this mode would go crazy" → keep the loot, add rank → community likes it
const TIMRANKED: Cfg = {...TIMB, src: 'jx/tim_ranked.mp4', music: ['whop-joyful---chess.mp3', 0.05], segs: [[8.8, 10.25], [92.4, 95.75], [99.75, 102.8], [112.2, 121.8]],
  props: [[9.2, 'emoji-ios/1f3c6.png', 1.0], [94.0, 'emoji-ios/1f3c6.png', 0.9], [114.1, 'emoji-ios/1f44d.png', 1.2]],
  acts: [[99.8, '*TWO WEEKS OLD*', 1.4], [118.2, '*COMMUNITY LIKES IT*', 1.4]],
  title: 'Tim says [ranked] first person would go crazy', emoji: '1f3c6', words: timRankedW as W[], hi: ['ranked', 'crazy', 'loot', 'rank', 'fun', 'update', 'positive', 'community', 'focus'],
  punch: [], // user 12-20: shake ONLY on the narrative peak, never while just talking
  flash: [[8.82, '#ffffff'], [114.1, '#3DFF5A']],
  endTag: {from: 119.9, text: '*ADD RANKED*', emoji: '1f3c6', cx: 260, cy: 500, z: 0.85},
  sfx: [[8.8, 'g-ding-sfx.mp3', 0.12], [114.05, 'g-correct-sfx.mp3', 0.14]]};
// SPRINT (user 12-20 substance): "You sprint and jump and you get a little boost" → "changed the game for me" → "I'm getting emotional"
const TIMSPRINT: Cfg = {...TIMB, src: 'jx/tim_sprint.mp4', music: ['whop-joyful---chess.mp3', 0.05], segs: [[6.1, 13.0], [16.1, 23.2], [30.2, 32.0]],
  props: [[7.1, 'emoji-ios/1f3c3.png', 1.0], [17.5, 'emoji-ios/1f4a8.png', 0.9], [22.4, 'emoji-ios/1f62d.png', 1.0]],
  acts: [[10.3, '*GAME CHANGER*', 1.3]],
  title: 'Tim found the [sprint] jump… and got emotional', emoji: '1f62d', words: timSprintW as W[], hi: ['sprint', 'jump', 'boost', 'game', 'big', 'emotional', 'love'],
  punch: [], // user 12-20: shake ONLY on the narrative peak, never while just talking
  flash: [[6.12, '#ffffff'], [10.25, '#ffffff'], [22.4, '#FF3B3B']],
  endTag: {from: 30.3, text: '*SPRINT DIFF*', emoji: '1f62d', cx: 260, cy: 500, z: 0.85},
  sfx: [[6.1, 'g-ding-sfx.mp3', 0.12], [9.75, 'g-correct-sfx.mp3', 0.12], [22.95, 'g-akward-sfx.mp3', 0.16]]};
const TIMUNO: Cfg = {...TIMB, camX: 20, camY: 50, camW: 440, src: 'jx/tim_uno2.mp4', music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number],
  // 12-21 clone of the user's uno ref (tim-uno-outline-mix) on the TIMSTANCE2 recipe: 1st death → "oh nice movement T" … uno reverse → 2nd death, faded 💀 ending
  // SFX found in the ref by cross-correlation: awkward 0.0, vine boom on the NOOO, dings on 158 + let's go, vine boom on the ending
  segs: [[7.0, 10.05], [56.0, 71.1]], blurAt: [7.0, 9.8],
  acts: [[61.4, '*RECHALLENGES*', 1.4]],
  title: 'bro got [uno reversed] two times', emoji: '1f62d', words: timUno2W as W[], hi: ['nooo', 'uno', 'reverse', 'no', '158', 'nice', 'movement'],
  punch: [7.75, 69.6], flash: [[7.0, '#3DFF5A'], [59.2, '#3DFF5A'], [64.4, '#3DFF5A'], [69.6, '#FF2A2A']],
  endTag: {from: 69.6, text: '*REVERSED AGAIN*', emoji: '1f480', cx: 240, cy: 170, z: 0.85},
  sfx: [[7.0, 'g-akward-sfx.mp3', 0.5], [7.75, 'user-vine-boom.mp3', 0.2], [59.2, 'g-ding-sfx.mp3', 0.35], [64.4, 'g-ding-sfx.mp3', 0.35], [69.6, 'user-vine-boom.mp3', 0.22]]};
const TIMCLUTCH: Cfg = {...TIMB, camX: 1450, camY: 410, camW: 440, src: 'jx/tim_clutch.mp4', music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number],
  // 12-21 rebuilt on the TIMSTANCE2 recipe: viewer-judge question (clutch or choke?) → win → ends on "Post skin", loops into the opening "with the Post Malone skin"
  segs: [[18.95, 29.4], [36.1, 37.4], [42.0, 43.7], [45.3, 46.2], [49.36, 51.25]],
  title: 'can tim [clutch] the 1v1… or choke?', emoji: '1f633', words: timClutchW as W[], hi: ['1v1', 'clutch', 'choke', 'row', 'post', 'champion', 'skin'],
  punch: [24.3], flash: [[18.95, '#FFFFFF'], [24.3, '#3DFF5A'], [45.3, '#3DFF5A']],
  sfx: [[18.95, 'g-ding-sfx.mp3', 0.35], [24.25, 'user-vine-boom.mp3', 0.2], [45.3, 'g-ding-sfx.mp3', 0.3]]};
const TIMWARN: Cfg = {...TIMB, camX: 20, camY: 50, camW: 440, src: 'jx/tim_warn.mp4', music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number],
  // 12-21 rebuilt on the TIMSTANCE2 recipe: cocky line → dies → his own line replayed (B&W face, user 12-20) → "I have a life… hooray"
  segs: [[10.0, 14.2], [39.5, 43.8], [12.5, 14.2, 0.75], [43.8, 50.7]], monoSlow: true, faceFull: {pieces: [2], x: 212, y: 200, h: 250}, ominous: [10.6, 14.15],
  title: 'he warned us it wasn\'t going to be [pretty]', emoji: '1f480', words: timWarnW as W[], hi: ['warn', 'pretty', 'cracked', 'no', 'life', 'epic', 'hooray'],
  punch: [43.3, 50.6], flash: [[10.0, '#3DFF5A'], [43.3, '#FF2A2A'], [50.6, '#FF2A2A']],
  sfx: [[10.0, 'g-akward-sfx.mp3', 0.5], [14.15, 'g-fahhh-sfx.mp3', 0.45], [43.3, 'user-vine-boom.mp3', 0.2], [50.6, 'g-tuco-get-out.mp3', 0.6]]};
const TIMINVIS: Cfg = {...TIMB, camX: 20, camY: 410, camW: 440, src: 'jx/tim_invis.mp4', music: ['whop-joyful---chess.mp3', 0.05], segs: [[15.8, 18.8], [21.6, 23.3], [25.1, 26.8], [29.6, 37.0], [38.1, 39.2], [42.0, 43.9]],
  props: [[31.2, 'emoji-ios/1f633.png', 1.0], [35.8, 'emoji-ios/1f3c6.png', 1.0]],
  acts: [[21.7, '*SOMEONE GOT KILLED*', 1.3], [29.7, '*SCOPES IN*', 1.1], [35.7, '*WIN #35*', 1.2]],
  title: 'There\'s no way he\'s over here… he was [invisible]', emoji: '1f633', words: timInvisW as W[], hi: ['no', 'way', 'invisible', 'wow', '35', 'row', 'post'],
  punch: [15.9, 18.0, 21.7, 25.2, 29.7, 30.7, 31.6, 34.8, 38.2, 42.1],
  flash: [[15.82, '#ffffff'], [31.2, '#ffffff'], [35.6, '#3DFF5A']],
  endTag: {from: 42.0, text: '*35 IN A ROW*', emoji: '1f3c6', cx: 300, cy: 560, z: 0.85},
  sfx: [[15.8, 'g-ding-sfx.mp3', 0.12], [31.2, 'user-vine-boom.mp3', 0.2], [35.6, 'g-correct-sfx.mp3', 0.12]]};
// AFK (user 12-20, ref tim-chair): "That's on me going AFK to get my food" in the final circle → empty chair → #1 Infinite Royale
const TIMAFK: Cfg = {...TIMB, camX: 10, camY: 410, camW: 460, src: 'jx/tim_afkc.mp4', music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number],
  // 12-21 clone of ref3 "Tim left to get his food and his squad WON without him" on the TIMSTANCE2 winner recipe; Tim's return (VOD ~7066) appended at 70 s
  segs: [[18.56, 22.2], [23.8, 26.4], [30.94, 33.1], [34.34, 37.1], [42.12, 45.7], [46.9, 51.3], [72.25, 77.9]],
  props: [[44.2, 'emoji-ios/1f62c.png', 1.0]],
  title: 'tim left mid-game to get his [food]', emoji: '1f62d', words: timAfkCW as W[], hi: ['afk', 'food', 'die', 'zone', 'watch', 'luck', 'fighting', 'ball'],
  punch: [49.3, 76.75], flash: [[18.56, '#3DFF5A'], [49.3, '#FF2A2A'], [76.75, '#FF2A2A']],
  sfx: [[18.56, 'g-akward-sfx.mp3', 0.5], [26.35, 'g-fahhh-sfx.mp3', 0.45], [44.2, 'g-akward-sfx.mp3', 0.45], [49.3, 'user-vine-boom.mp3', 0.2], [76.75, 'g-tuco-get-out.mp3', 0.6]]};
// 12-20 batch: crazy gameplay first + B-roll/tension doc (§7C tense = punch-in 1→1.14 + music dip, release on payoff)
const TIMPOST: Cfg = {...TIMB, camX: 1450, camY: 410, camW: 440, music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number], src: 'jx/tim_post.mp4',
  // 12-22 rebuilt on the TIMSTANCE2 recipe + more SFX/VFX: calls the Victory Royale as Post Malone → fight (riser) → WIN (gunshot, white flash, trophy) → "never in doubt" → "Epic didn't see that coming… no way"
  segs: [[33.4, 37.5], [49.6, 57.3], [63.0, 66.3], [67.6, 71.8]],
  acts: [[50.0, '*LOCKED IN*', 0.9], [53.25, '*CALLED IT*', 1.0]],
  props: [[53.1, 'emoji-ios/1f3c6.png', 1.0], [63.3, 'emoji-ios/1f60e.png', 0.9]],
  title: 'tim said he\'d win as [post malone]… then this', emoji: '1f633', words: timPostW as W[], hi: ['win', 'victory', 'royale', 'post', 'malone', 'doubt', 'epic', 'way'],
  punch: [53.0, 66.05, 71.6], flash: [[33.4, '#3DFF5A'], [37.3, '#FF2A2A'], [53.0, '#FFFFFF'], [66.05, '#FF2A2A'], [71.6, '#FF2A2A']],
  sfx: [[33.4, 'g-akward-sfx.mp3', 0.5], [37.3, 'g-fahhh-sfx.mp3', 0.3], [51.0, 'g-riser-sfx.mp3', 0.3], [52.95, 'user-gunshot.mp3', 0.6], [57.1, 'g-money-sfx.mp3', 0.3],
    [66.05, 'user-vine-boom.mp3', 0.25], [69.75, 'g-ding-sfx.mp3', 0.3], [71.6, 'user-tuco-get-out.mp3', 0.7]]};
const TIMDOOM: Cfg = {...TIMB, camX: 1450, camY: 410, camW: 440, music: ['rat-dance-full.mp3', 0.09, 41.3] as [string, number, number], src: 'jx/tim_doom.mp4', segs: [[28.6, 30.1], [32.9, 37.4], [38.7, 45.8], [59.4, 62.9]],
  props: [[34.0, 'emoji-ios/1f480.png', 1.0], [60.2, 'emoji-ios/1f631.png', 0.9]],
  acts: [[29.0, '*SAYS BYE TO DOOM*', 1.2], [39.0, '*SUPER DOOM*', 1.1]],
  title: 'Tim told Doom [see you later]… big mistake', emoji: '1f480', words: timDoomW as W[], hi: ['doom', 'later', 'god', 'happening', 'cauldron', 'idea', 'terrified', 'scared'],
  punch: [33.2], tense: [29.2, 33.1],
  flash: [[28.62, '#ffffff'], [33.15, '#ff2a2a']],
  endTag: {from: 60.0, text: '*DOOM WON*', emoji: '1f480', cx: 1670, cy: 560, z: 0.85},
  sfx: [[28.6, 'g-akward-sfx.mp3', 0.12], [32.95, 'user-vine-boom.mp3', 0.16], [38.2, 'g-fahhh-sfx.mp3', 0.10]]};
const TIMPUMP: Cfg = {...TIMB, camX: 1450, camY: 410, camW: 440, music: ['rat-dance-full.mp3', 0.09, 41.3] as [string, number, number], src: 'jx/tim_pump.mp4', segs: [[11.3, 18.3], [26.3, 32.3], [35.2, 39.1]],
  props: [[12.4, 'emoji-ios/1f92f.png', 0.9], [36.6, 'emoji-ios/1f525.png', 0.9]],
  acts: [[15.6, '*GOLD PUMP*', 1.1], [28.5, '*DOOM SPOTTED*', 1.2]],
  title: 'Tim\'s pump turned [legendary]… then Doom showed up', emoji: '1f631', words: timPumpW as W[], hi: ['legendary', 'upgrading', 'kills', 'sick', 'bye', 'doom', 'run', 'gold', 'pump'],
  punch: [28.4], tense: [26.4, 28.4],
  flash: [[11.32, '#ffffff'], [36.8, '#ffd400']],
  endTag: {from: 37.4, text: '*RUN POST RUN*', emoji: '1f62d', cx: 1670, cy: 540, z: 0.85},
  sfx: [[11.3, 'g-ding-sfx.mp3', 0.12], [18.2, 'g-anime-wow-sound-effect.mp3', 0.10], [32.25, 'g-swoosh-sound-effects-1.mp3', 0.12]]};
const TIMDOOM2: Cfg = {...TIMB, camX: 1450, camY: 410, camW: 440, music: ['rat-dance-full.mp3', 0.09, 41.3] as [string, number, number], src: 'jx/tim_doom2.mp4', segs: [[14.6, 19.4], [28.1, 31.0], [38.9, 43.1], [59.8, 61.7], [62.6, 64.2], [68.4, 69.9]],
  props: [[17.2, 'emoji-ios/1f631.png', 0.9], [68.6, 'emoji-ios/1f3c6.png', 0.9]],
  acts: [[29.0, '*KILL DOOM OR DIE*', 1.3], [39.2, '*HE KEEPS JUMPING*', 1.2]],
  title: 'Tim was [terrified] of this Doom player', emoji: '1f631', words: timDoom2W as W[], hi: ['aura', 'scared', 'terrified', 'doom', 'dead', 'over', 'cooked', 'goodness', 'got'],
  punch: [68.45], tense: [62.7, 68.45],
  flash: [[14.62, '#ffffff'], [68.45, '#3DFF5A']],
  endTag: {from: 68.6, text: '*THEY GOT DOOM*', emoji: '1f62d', cx: 1670, cy: 540, z: 0.85},
  sfx: [[14.6, 'g-akward-sfx.mp3', 0.12], [31.0, 'g-sudden-suspense-sound-effect.mp3', 0.07], [68.3, 'g-correct-sfx.mp3', 0.14]]};
const TIMTWIST: Cfg = {...TIMB, camX: 1450, camY: 410, camW: 440, music: ['rat-dance-full.mp3', 0.09, 41.3] as [string, number, number], src: 'jx/tim_twist.mp4', segs: [[15.6, 18.8], [23.5, 27.6], [35.8, 37.9], [40.4, 41.8], [45.6, 47.2], [62.3, 68.0]],
  props: [[24.6, 'emoji-ios/1f480.png', 0.9], [65.6, 'emoji-ios/1f633.png', 0.9]],
  acts: [[16.0, '*DEFENDS HIS HOUSE*', 1.2], [45.8, '*RIPPING*', 1.0]],
  title: '"Stay back, this is [my house]"… then this guy showed up', emoji: '1f480', words: timTwistW as W[], hi: ['house', 'twisted', 'winning', 'sponsor', 'damage', 'ripping', 'insane', 'kill', 'whoa'],
  punch: [65.4], tense: [63.0, 65.4],
  flash: [[15.62, '#ffffff'], [23.55, '#ff2a2a']],
  endTag: {from: 65.6, text: '*TWISTED LOBBY*', emoji: '1f480', cx: 1670, cy: 540, z: 0.85},
  sfx: [[15.6, 'g-ding-sfx.mp3', 0.12], [23.5, 'g-akward-sfx.mp3', 0.12], [65.35, 'user-vine-boom.mp3', 0.15]]};
// 12-21 batch of 10 (crazy/funny first)
const TIMSTANCE: Cfg = {...TIMB, camX: 1450, camY: 10, camW: 460, music: ['rat-dance-full.mp3', 0.09, 41.3] as [string, number, number], src: 'jx/tim_stance.mp4', segs: [[14.0, 21.6], [23.5, 27.8], [29.3, 32.8]],
  props: [[18.0, 'emoji-ios/1f60e.png', 0.9], [31.0, 'emoji-ios/1f480.png', 1.0]],
  acts: [[16.0, '*COPIES THE POSE*', 1.2], [25.6, '*CHAT RESPONDS*', 1.1]],
  title: 'Tim swears he looks just like [Post Malone]', emoji: '1f480', words: timStanceW as W[], hi: ['stance', 'post', 'buckle', 'one-for-one', 'shirt', 'malone', 'large'],
  punch: [31.2], tense: [29.4, 31.2], flash: [[14.02, '#ffffff'], [31.2, '#ff2a2a']],
  endTag: {from: 31.3, text: '*LARGE MALONE*', emoji: '1f480', cx: 1680, cy: 170, z: 0.85},
  sfx: [[14.0, 'g-ding-sfx.mp3', 0.12], [27.75, 'g-akward-sfx.mp3', 0.12], [31.15, 'user-vine-boom.mp3', 0.15]]};
const TIMCHAT: Cfg = {...TIMB, camX: 1450, camY: 10, camW: 460, music: ['rat-dance-full.mp3', 0.09, 41.3] as [string, number, number], src: 'jx/tim_chat.mp4', segs: [[6.0, 11.3], [13.6, 15.0], [17.3, 28.7]],
  props: [[13.8, 'emoji-ios/1f62d.png', 0.9], [27.4, 'emoji-ios/1f480.png', 1.0]],
  acts: [[6.2, '*CHAT IS COOKING HIM*', 1.3], [20.4, '*SPONSORED STREAM*', 1.2]],
  title: 'Chat started roasting Tim… during the [Epic sponsor]', emoji: '1f480', words: timChatW as W[], hi: ['baloney', 'fired', 'serious', 'buffet', 'control', 'sponsored', 'epic', 'cooked'],
  punch: [27.3], tense: [25.4, 27.3], flash: [[6.02, '#ffffff'], [13.62, '#ff2a2a']],
  endTag: {from: 27.3, text: '*COOKED*', emoji: '1f62d', cx: 1680, cy: 170, z: 0.85},
  sfx: [[6.0, 'g-akward-sfx.mp3', 0.12], [13.55, 'user-vine-boom.mp3', 0.14], [28.6, 'g-fahhh-sfx.mp3', 0.10]]};
const TIMSTAGE: Cfg = {...TIMB, camX: 1440, camY: 410, camW: 460, music: ['rat-dance-full.mp3', 0.09, 41.3] as [string, number, number], src: 'jx/tim_stage.mp4', segs: [[15.9, 20.0], [6.2, 12.0], [19.8, 26.6]],
  props: [[16.6, 'emoji-ios/1f480.png', 1.0], [22.2, 'emoji-ios/1f62d.png', 0.9]],
  acts: [[10.4, '*GAME CRASHES*', 1.2], [25.3, '*STONEY TIME*', 1.0]],
  title: 'Tim broke the game during the [Epic sponsor]', emoji: '1f480', words: timStageW as W[], hi: ['broken', 'main', 'stage', 'epic', 'sponsor', 'working', 'tried', 'insane', 'stony'],
  punch: [10.4], tense: [8.4, 10.4], flash: [[15.92, '#ffffff'], [10.4, '#ff2a2a']],
  endTag: {from: 25.0, text: '*WE TRIED*', emoji: '1f480', cx: 1660, cy: 540, z: 0.85},
  sfx: [[15.9, 'g-akward-sfx.mp3', 0.12], [10.35, 'user-vine-boom.mp3', 0.15], [21.6, 'g-studio-audience-awwww-sound-fx.mp3', 0.09]]};
const TIMRUN: Cfg = {...TIMB, camX: 10, camY: 10, camW: 460, music: ['rat-dance-full.mp3', 0.09, 41.3] as [string, number, number], src: 'jx/tim_run.mp4', segs: [[17.5, 26.0], [33.0, 36.2], [44.3, 45.5], [49.2, 53.5]],
  props: [[22.4, 'emoji-ios/1f3c3.png', 0.9], [34.8, 'emoji-ios/1f631.png', 0.9]],
  acts: [[19.6, '*RUNS FOR HIS LIFE*', 1.3], [49.4, '*NEW MOVEMENT*', 1.1]],
  title: 'Run, [Post Malone], run', emoji: '1f62d', words: timRunW as W[], hi: ['run', 'post', 'malone', 'scared', 'push', 'gosh', 'movement'],
  punch: [21.8], tense: [19.5, 21.8], flash: [[17.52, '#ffffff'], [21.8, '#ffd400']],
  endTag: {from: 51.0, text: '*RUN POST RUN*', emoji: '1f62d', cx: 230, cy: 170, z: 0.85},
  sfx: [[17.5, 'g-ding-sfx.mp3', 0.12], [26.0, 'g-swoosh-sound-effects-1.mp3', 0.12], [36.1, 'g-akward-sfx.mp3', 0.11]]};
const TIMNINETIES: Cfg = {...TIMB, camX: 10, camY: 395, camW: 460, music: ['rat-dance-full.mp3', 0.09, 41.3] as [string, number, number], src: 'jx/tim_nineties.mp4', segs: [[2.3, 8.8], [23.6, 27.4], [32.2, 33.6], [56.9, 62.8]],
  props: [[7.2, 'emoji-ios/1f3c6.png', 0.9], [32.6, 'emoji-ios/1f480.png', 1.0]],
  acts: [[7.0, '*WAS THREE YEARS OLD*', 1.3], [57.0, '*CHAT DID THE MATH*', 1.2]],
  title: 'Tim says he saw the Cowboys win… in [1993]', emoji: '1f480', words: timNinetiesW as W[], hi: ['super', 'bowl', '1993', 'three', 'dad', '90s', 'unc', '40', 'fun'],
  punch: [32.3], tense: [26.0, 32.3], flash: [[2.32, '#ffffff'], [32.3, '#ff2a2a']],
  endTag: {from: 60.0, text: '*UNC CONFIRMED*', emoji: '1f480', cx: 230, cy: 545, z: 0.85},
  sfx: [[2.3, 'g-ding-sfx.mp3', 0.12], [32.25, 'user-vine-boom.mp3', 0.15], [59.6, 'g-akward-sfx.mp3', 0.12]]};
const TIMPOE: Cfg = {...TIMB, camX: 1440, camY: 350, camW: 460, music: ['rat-dance-full.mp3', 0.09, 41.3] as [string, number, number], src: 'jx/tim_poe.mp4', segs: [[19.3, 23.1], [25.3, 26.1], [29.0, 41.9]],
  props: [[25.4, 'emoji-ios/1f633.png', 0.9], [40.2, 'emoji-ios/1f480.png', 1.1]],
  acts: [[25.5, '*IT\'S HIS FRIEND*', 1.2], [36.4, '*POE VANISHED*', 1.1]],
  title: 'Tim found his friend Poe… then did [this]', emoji: '1f480', words: timPoeW as W[], hi: ['fella', 'underneath', 'poe', 'vibing', 'earlier', 'gotta', 'pumped', 'face'],
  punch: [39.6], tense: [36.3, 39.6], flash: [[19.32, '#ffffff'], [39.6, '#ff2a2a']],
  endTag: {from: 40.6, text: '*SORRY POE*', emoji: '1f480', cx: 1660, cy: 480, z: 0.85},
  sfx: [[19.3, 'g-ding-sfx.mp3', 0.12], [32.8, 'g-sudden-suspense-sound-effect.mp3', 0.07], [39.5, 'user-vine-boom.mp3', 0.15]]};
const TIMBP: Cfg = {...TIMB, camX: 10, camY: 10, camW: 460, music: ['rat-dance-full.mp3', 0.09, 41.3] as [string, number, number], src: 'jx/tim_bp.mp4', segs: [[7.8, 22.0], [28.8, 30.1]],
  props: [[13.2, 'emoji-ios/1f92f.png', 0.9], [19.6, 'emoji-ios/1f525.png', 0.9]],
  acts: [[8.6, '*BLACK PANTHER CLAWS*', 1.3], [13.4, '*BECOMES BP*', 1.1]],
  title: 'Tim found [Black Panther\'s claws] in first person', emoji: '1f633', words: timBpW as W[], hi: ['panther\'s', 'claws', 'work', 'gosh', 'bp', 'sick', 'dude'],
  punch: [18.1], tense: [15.6, 18.1], flash: [[7.82, '#ffffff'], [18.1, '#ffd400']],
  endTag: {from: 28.8, text: '*KIND OF SICK*', emoji: '1f525', cx: 230, cy: 170, z: 0.85},
  sfx: [[7.8, 'g-ding-sfx.mp3', 0.12], [16.5, 'g-anime-wow-sound-effect.mp3', 0.10], [22.0, 'g-swoosh-sound-effects-1.mp3', 0.12]]};
const TIMPICK: Cfg = {...TIMB, camX: 1440, camY: 350, camW: 460, music: ['rat-dance-full.mp3', 0.09, 41.3] as [string, number, number], src: 'jx/tim_pick.mp4', segs: [[15.3, 19.0], [7.6, 12.7], [19.0, 25.4]],
  props: [[16.6, 'emoji-ios/1f480.png', 1.0], [22.6, 'emoji-ios/1f60e.png', 0.9]],
  acts: [[7.8, '*MOMENTS EARLIER*', 1.2], [21.4, '*POSTY JERSEY*', 1.1]],
  title: 'Tim picked the [wrong skin] during the Post Malone ad', emoji: '1f480', words: timPickW as W[], hi: ['thor', 'picked', 'reload', 'streak', 'posty', 'jersey'],
  punch: [16.4], tense: [15.4, 16.4], flash: [[15.32, '#ffffff'], [16.4, '#ff2a2a']],
  endTag: {from: 24.2, text: '*CRISIS AVERTED*', emoji: '1f60e', cx: 1660, cy: 480, z: 0.85},
  sfx: [[15.3, 'g-akward-sfx.mp3', 0.12], [12.6, 'g-swoosh-sound-effects-1.mp3', 0.12], [24.25, 'g-correct-sfx.mp3', 0.13]]};
const TIMOG: Cfg = {...TIMB, camX: 10, camY: 395, camW: 460, music: ['rat-dance-full.mp3', 0.09, 41.3] as [string, number, number], src: 'jx/tim_og.mp4', segs: [[5.9, 12.0], [16.0, 24.0], [30.1, 33.8]],
  props: [[11.0, 'emoji-ios/1f633.png', 0.9], [32.6, 'emoji-ios/1f3ae.png', 0.9]],
  acts: [[10.6, '*12 YEARS AGO*', 1.2], [30.3, '*FULL CIRCLE*', 1.1]],
  title: 'Tim did a Fortnite sponsor [12 years ago]… and he\'s back', emoji: '1f633', words: timOgW as W[], hi: ['sponsored', 'epic', '12', 'years', 'surreal', 'later', 'sponsorship', 'first', 'person'],
  punch: [30.2], tense: [22.7, 24.0], flash: [[5.92, '#ffffff'], [30.2, '#ffd400']],
  endTag: {from: 31.8, text: '*FULL CIRCLE*', emoji: '1f3ae', cx: 230, cy: 545, z: 0.85},
  sfx: [[5.9, 'g-ding-sfx.mp3', 0.12], [24.0, 'g-swoosh-sound-effects-1.mp3', 0.12], [33.75, 'g-correct-sfx.mp3', 0.12]]};
const TIMCOWBOYS: Cfg = {...TIMB, camX: 1450, camY: 10, camW: 460, music: ['rat-dance-full.mp3', 0.09, 41.3] as [string, number, number], src: 'jx/tim_cowboys.mp4', segs: [[7.7, 11.5], [14.9, 25.3], [26.0, 29.8]],
  props: [[10.0, 'emoji-ios/1f60e.png', 0.9], [23.4, 'emoji-ios/1f525.png', 0.9]],
  acts: [[8.0, '*GOES SHIRTLESS*', 1.1], [26.2, '*COWBOYS FIT*', 1.1]],
  title: 'Tim turned Post Malone into a [Cowboys fan]', emoji: '1f60e', words: timCowboysW as W[], hi: ['shirtless', 'similar', 'cowboys', 'fan', 'variant', 'post', 'hundred', 'backwards', 'hat'],
  punch: [23.0], tense: [21.9, 23.0], flash: [[7.72, '#ffffff'], [23.0, '#3DFF5A']],
  endTag: {from: 28.0, text: '*COWBOYS POSTY*', emoji: '1f60e', cx: 1680, cy: 170, z: 0.85},
  sfx: [[7.7, 'g-ding-sfx.mp3', 0.12], [11.5, 'g-akward-sfx.mp3', 0.11], [22.4, 'g-correct-sfx.mp3', 0.12]]};
// 12-21 ref batch (user refs: toy car, look-alike, first-person Post, meet Post)
const TIMTOY: Cfg = {...TIMB, camX: 10, camY: 350, camW: 460, music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number], src: 'jx/tim_toyc.mp4',
  // 12-21 clone of ref2 "Tim finds an INFINITE toy car" on the TIMSTANCE2 winner recipe: same lines in the same order (rotating line is VOD ~2890, appended at 52 s)
  segs: [[13.42, 21.85], [34.6, 39.9], [52.0, 57.8]],
  camOv: [null, null, [10, 405, 460]],
  title: "there's an infinite [toy car]?!", emoji: '1f62d', words: timToyCW as W[], hi: ['bot', 'infinite', 'toy', 'car', 'real', 'nico', 'red', 'rotating', 'rc'],
  punch: [39.2, 56.4], flash: [[13.42, '#3DFF5A'], [39.2, '#FF2A2A'], [56.4, '#FF2A2A']],
  sfx: [[13.42, 'g-akward-sfx.mp3', 0.5], [21.0, 'g-fahhh-sfx.mp3', 0.45], [39.2, 'user-vine-boom.mp3', 0.2], [56.4, 'g-tuco-get-out.mp3', 0.6]]};
const TIMTOY2: Cfg = {...TIMB, camX: 10, camY: 350, camW: 460, music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number], src: 'jx/tim_toyc.mp4',
  // 12-23 new toy-car edit (max virality): cold open on the disbelief line "how is there an infinite toy car bro? is this real?",
  // then red one → toy car → infinite eliminated (vine boom), "infinite showdown", ends on the rotating rc (tuco)
  segs: [[13.4, 14.48], [15.3, 21.16], [37.55, 41.95], [42.75, 44.05], [53.1, 56.6]], // 12-23 user: show him going down to the toy car (swear at 15.0 skipped); middle + end trimmed to keep length
  camOv: [null, null, null, null, [10, 405, 460]],
  title: 'how is there an [infinite] toy car?!', emoji: '1f62d', words: timToyCW as W[], hi: ['infinite', 'toy', 'car', 'real', 'red', 'eliminated', 'showdown', 'rotating', 'rc'],
  punch: [40.92, 56.1], flash: [[13.4, '#3DFF5A'], [21.0, '#FF2A2A'], [40.92, '#FF2A2A'], [56.4, '#FF2A2A']],
  sfx: [[13.4, 'g-akward-sfx.mp3', 0.5], [21.0, 'g-fahhh-sfx.mp3', 0.45], [40.92, 'user-vine-boom.mp3', 0.2], [56.4, 'g-tuco-get-out.mp3', 0.6]]};
const TIMSTANCE2: Cfg = {...TIMB, camX: 1450, camY: 10, camW: 460, gameH: 1080, gameX: 480, music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number], src: 'jx/tim_stance2.mp4',
  // 12-21 clone of ref1 "bro really showed it at the end" (user: COPY THE REFERENCES): same lines in same order, cuts only after words end,
  // awkward flash-in, fahhh on "bro?", vine boom + red flash on "difference", Tim + skin do the pose, tuco GET OUT + red flash on the last "bro"
  segs: [[4.06, 6.85], [15.54, 17.75], [17.94, 21.95], [30.44, 32.66], [36.3, 37.3], [39.8, 44.85]],
  camOv: [null, null, null, [300, 0, 1320], null, null], gameOff: [0, 0, 0, 7.1, 0, 0],
  title: 'bro really [showed] it at the end', emoji: '1f480', words: timStance2W as W[], hi: ['post', 'alike', 'malone', '200', 'pound', 'difference', 'skinny', 'mimic', 'stance'],
  punch: [20.3, 43.75], flash: [[4.06, '#3DFF5A'], [20.36, '#FF2A2A'], [43.82, '#FF2A2A']],
  sfx: [[4.06, 'g-akward-sfx.mp3', 0.5], [6.7, 'g-fahhh-sfx.mp3', 0.45], [20.36, 'user-vine-boom.mp3', 0.2], [43.82, 'g-tuco-get-out.mp3', 0.6]]};
// 12-27 UEFN campaign (Sydeon/QuarterJade/Masayoshi) demo: TIMSTANCE2 recipe on Steal the Brainrot, flashes/SFX from user ref (green/purple/white flash, vine boom, ding)
// 12-27 UEFN: clone of user ref "Sydeon built a house and can't get out" — white flash + camera-flash SFX on every cut, red/purple tints on reactions,
// awkward open, fahhh on the payoff line, anime wow at the end; no added music (ref has none from the kit, just the stream)
// 12-28 UEFN: same moment as the user's Sydeon ref ("built a house and can't get out"), own cut (not 1:1) — see vault UEFN manual
const SYBUILD: Cfg = {...TIMB, camX: 0, camY: 765, camW: 430, gameX: 900, music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number], src: 'jx/sy_build.mp4',
  // 12-28 user "copy the fucking reference": same cuts as the ref (timed against its audio), ref SFX loudness vs voice
  // (flash −3…−5 dB, awkward −10 dB, deadpan hit −7 dB, ending −8.5 dB); ref's pop/bell/wow swapped for the user's vine boom / gunshot / tuco
  // 12-28 fixes: every seg ends inside a real gap (word-end checked), flashes >= 1 s apart, fahhh on "I don't know how to build", tuco in the silence after "get out of my building", gunshot on "I shot"
  segs: [[70.85, 72.85], [28.9, 33.1], [75.2, 78.17], [81.6, 85.6], [88.4, 93.3], [94.4, 96.95]],
  uefn: {tried: '#FFE14D', building: '#FFE14D', trapped: '#FF2A2A', herself: '#FF2A2A'},
  title: 'Sydeon tried building once and trapped herself', emoji: '', words: syBuildW as W[], hi: ['stuck', 'stairs', 'never', 'build', 'out', 'shot', 'storm', 'fun'],
  // 12-28 "SFX/VFX everywhere, high dopamine, no double flash": a sound on EVERY cut + every funny line, punch on every hit, emoji pops; flashes >= 1.6 s apart
  punch: [70.9, 31.72, 32.8, 76.09, 81.6, 83.65, 90.81, 93.1, 95.62],
  flash: [[70.85, '#FFFFFF'], [28.9, '#FFFFFF'], [32.8, '#FF2A2A'], [81.6, '#FFFFFF'], [88.4, '#FFFFFF'], [92.25, '#FF2A2A']],
  sfx: [[70.85, 'g-akward-sfx.mp3', 0.9], [28.9, 'jorho-flash.mp3', 0.6], [31.72, 'user-vine-boom.mp3', 0.12], [32.8, 'g-akward-sfx.mp3', 0.9],
    [81.6, 'jorho-flash.mp3', 0.6], [83.65, 'user-gunshot.mp3', 0.33],
    [88.4, 'g-camera-flash-sfx.mp3', 0.5], [92.25, 'user-tuco-get-out.mp3', 0.25], [93.1, 'g-fahhh-sfx.mp3', 1.0], [95.62, 'user-vine-boom.mp3', 0.15]]};
const SYDOOM: Cfg = {...TIMB, camX: 0, camY: 765, camW: 430, gameX: 840, music: undefined, src: 'jx/sy_doom.mp4',
  segs: [[24.4, 34.95], [43.0, 46.25], [55.8, 60.0]],
  uefn: {raided: '#FFE14D', dr: '#FFE14D', doom: '#FFE14D', stuck: '#FF2A2A'},
  title: 'Sydeon got raided and Dr Doom is stuck in her base', emoji: '1f62d', words: syDoomW as W[], hi: ['help', 'backup', 'whoa', 'everybody', 'doom', 'stuck', 'base', 'bad'],
  punch: [28.85, 45.5], flash: [[24.4, '#FFFFFF'], [28.85, '#FF2A2A'], [30.4, '#B44DFF'], [43.0, '#FFFFFF'], [46.0, '#FF2A2A'], [55.8, '#FFFFFF']],
  sfx: [[24.4, 'g-akward-sfx.mp3', 0.5], [43.0, 'g-camera-flash-sfx.mp3', 0.35], [46.0, 'g-fahhh-sfx.mp3', 0.45], [55.8, 'g-anime-wow-sound-effect.mp3', 0.35]]};
const QJSTEAL: Cfg = {...TIMB, camX: 0, camY: 465, camW: 420, gameX: 1000, music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number], src: 'jx/qj_steal.mp4',
  segs: [[35.5, 40.0], [41.6, 50.6], [60.7, 63.0]],
  uefn: {stole: '#FFE14D', only: '#FFE14D', brainrot: '#FFE14D', left: '#FF2A2A'},
  title: 'QuarterJade stole his only brainrot and he left', emoji: '', words: qjStealW as W[], hi: ['stole', 'dude', 'left', 'server', 'only', 'one', 'sorry', 'ruined', 'christmas'],
  // 12-28 UEFN manual: no emoji, flash sound + white flash on each cut, every sound paired with one flash, flashes >= 1.6 s apart, ref-measured volumes
  punch: [35.5, 39.8, 48.45, 62.75], flash: [[35.5, '#FFFFFF'], [39.8, '#B44DFF'], [44.0, '#FF2A2A'], [48.45, '#FFFFFF'], [60.7, '#FFFFFF'], [62.75, '#FF2A2A']],
  sfx: [[35.5, 'g-akward-sfx.mp3', 0.9], [39.8, 'user-vine-boom.mp3', 0.15], [44.0, 'user-gunshot.mp3', 0.33], [48.45, 'jorho-ting.mp3', 0.35],
    [60.7, 'g-camera-flash-sfx.mp3', 0.5], [62.75, 'user-tuco-get-out.mp3', 0.25]]};
// 12-29 QJ batch (UEFN manual): hook = first sentence, cuts end in measured dips, awkward+white open, sound on each cut, money hit = green flash, flashes >= 1.6 s apart
const QJMONEY: Cfg = {...TIMB, camX: 0, camY: 140, camW: 418, gameX: 1000, music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number], src: 'jx/qj_money.mp4',
  segs: [[18.32, 24.98], [27.06, 39.24]],
  uefn: {almost: '#FFE14D', swiped: '#FFE14D', $100: '#5DFF3A', 'v-bucks': '#2EE8FF'},
  title: 'QuarterJade almost swiped $100 on V-Bucks…', emoji: '', words: qjMoneyW as W[], hi: ['believe', 'no', 'gamer', 'adult', 'resist', 'money', 'kid', 'could'],
  acts: [[27.2, '*REAL TALK*', 1.2]],
  punch: [18.4, 20.62, 27.06, 33.62, 37.72],
  flash: [[18.32, '#FFFFFF'], [27.06, '#FFFFFF'], [33.62, '#3DFF5A']],
  sfx: [[18.32, 'g-akward-sfx.mp3', 0.9], [20.62, 'user-vine-boom.mp3', 0.15], [27.06, 'g-camera-flash-sfx.mp3', 0.5],
    [33.62, 'g-money-sfx.mp3', 0.35], [37.72, 'user-vine-boom.mp3', 0.13]]};
const QJROBBED: Cfg = {...TIMB, camX: 0, camY: 465, camW: 420, gameX: 1000, music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number], src: 'jx/qj_robbed.mp4',
  segs: [[14.27, 26.3], [28.12, 35.05]],
  uefn: {robbed: '#FF2A2A', quarterjade: '#FFE14D', took: '#FFE14D'},
  title: 'Someone robbed QuarterJade… wait for what they took', emoji: '', words: qjRobbedW as W[], hi: ['stole', 'good', 'no', 'umbrella', 'guy', 'really', 'bill', 'gone'],
  acts: [[14.4, '*HER BEST BRAINROT*', 1.6]],
  punch: [14.3, 17.86, 19.6, 28.12, 30.7, 33.1],
  flash: [[14.27, '#FFFFFF'], [17.86, '#FF2A2A'], [28.12, '#FFFFFF'], [30.7, '#3DFF5A'], [33.1, '#FF2A2A']],
  sfx: [[14.27, 'g-akward-sfx.mp3', 0.9], [17.86, 'g-fahhh-sfx.mp3', 1.0], [19.6, 'user-vine-boom.mp3', 0.12], [22.4, 'g-ceeday-huh-sound-effect-1.mp3', 0.6],
    [28.12, 'g-camera-flash-sfx.mp3', 0.5], [30.7, 'g-money-sfx.mp3', 0.35], [33.1, 'user-tuco-get-out.mp3', 0.25]]};
const TIMFPP: Cfg = {...TIMB, camX: 10, camY: 405, camW: 460, music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number], src: 'jx/tim_fpp.mp4',
  // 12-22 clone of ref "Shows Off His Post Malone Skin Then Eliminates Post Malone" on the TIMSTANCE2 recipe: same lines in the same order,
  // green flash on "why I'm sponsored", typed *BLASTING*, red flash on "also Post Malone", vine boom on "killed myself"
  segs: [[6.0, 8.3], [12.3, 14.96], [46.4, 50.6], [53.2, 59.9]],
  acts: [[53.3, '*BLASTING*', 0.9]],
  title: 'tim showed off his post malone skin… then [this] happened', emoji: '1f480', words: timFppW as W[], hi: ['first', 'person', 'post', 'malone', 'boots', 'cowboys', 'tattoos', 'sponsored', 'killed', 'myself'],
  punch: [55.65, 59.25], flash: [[6.0, '#3DFF5A'], [49.7, '#3DFF5A'], [55.65, '#FF2A2A'], [59.25, '#FF2A2A']],
  sfx: [[6.0, 'g-akward-sfx.mp3', 0.5], [50.1, 'g-riser-sfx.mp3', 0.25], [55.65, 'user-vine-boom.mp3', 0.25], [59.25, 'user-tuco-get-out.mp3', 0.7]]};
const TIMMEET: Cfg = {...TIMB, camX: 10, camY: 405, camW: 460, music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number], src: 'jx/tim_meet.mp4',
  // 12-21 clone of ref4 "TimTheTatMan meets Post Malone in Fortnite First Person" on the TIMSTANCE2 recipe: one continuous take like the ref,
  // Post pop on "it's the Post Malone", green flash + vine boom on "Hey Post!", ding + green flash on the last "Post"
  segs: [[9.68, 25.48]],
  props: [[10.35, 'img/tim/post_skin.png', 1.0]],
  title: 'tim met [post malone] in first person', emoji: '1f62d', words: timMeetW as W[], hi: ['post', 'malone', 'show', 'infinite', 'showdown', 'me', 'cool', 'meet'],
  punch: [17.25, 25.1], flash: [[9.68, '#3DFF5A'], [17.25, '#3DFF5A'], [25.1, '#3DFF5A']],
  sfx: [[9.68, 'g-akward-sfx.mp3', 0.5], [17.25, 'user-vine-boom.mp3', 0.2], [25.1, 'g-ding-sfx.mp3', 0.35]]};
// 12-21 look-alike-formula batch (user: 4 new, hype + relatable)
const TIMFK: Cfg = {...TIMB, camX: 1440, camY: 370, camW: 460, gameX: 960, src: 'jx/tim_fk.mp4', music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number],
  // calls his shot → kill → "imagine if I fell to my death" → "I told you guys I'm good" → jumps off the edge, saved by a shockwave
  segs: [[15.0, 17.05], [18.5, 24.1], [37.7, 42.4], [59.35, 65.0]],
  title: 'tim called his [first kill]… then this happened', emoji: '1f480', words: timFkW as W[], hi: ['first', 'kill', 'post', 'malone', 'bang', 'death', 'embarrassing', 'good', 'shockwave'],
  punch: [18.66, 42.2], flash: [[15.0, '#3DFF5A'], [18.66, '#FFFFFF'], [42.2, '#FF2A2A'], [64.15, '#FF2A2A']],
  sfx: [[15.0, 'g-akward-sfx.mp3', 0.5], [18.66, 'g-ding-sfx.mp3', 0.35], [22.25, 'g-fahhh-sfx.mp3', 0.4], [42.22, 'user-vine-boom.mp3', 0.25], [64.15, 'user-tuco-get-out.mp3', 0.7]]};
const TIMSPELL: Cfg = {...TIMB, camX: 1460, camY: 10, camW: 460, gameH: 1080, gameX: 980, src: 'jx/tim_spell.mp4', music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number],
  // opens on the question ("am I spelling that wrong?"), then the search fails, ends on "am I not intelligent?"
  segs: [[26.1, 27.75], [9.6, 12.75], [18.85, 22.05], [30.7, 36.5], [39.95, 42.6]],
  title: 'tim can\'t spell [congratulations]', emoji: '1f480', words: timSpellW as W[], hi: ['spelling', 'wrong', 'post', 'congratulations', 'rockstar', 'conga', 'intelligent'],
  punch: [36.4, 42.45], flash: [[26.1, '#3DFF5A'], [27.6, '#FF2A2A'], [36.4, '#FF2A2A'], [42.45, '#FF2A2A']],
  sfx: [[26.1, 'g-akward-sfx.mp3', 0.5], [27.6, 'g-fahhh-sfx.mp3', 0.3], [36.4, 'user-vine-boom.mp3', 0.25], [42.45, 'user-tuco-get-out.mp3', 0.7]]};
const TIMMEAL: Cfg = {...TIMB, camX: 1450, camY: 10, camW: 460, gameH: 1080, gameX: 480, music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number], src: 'jx/tim_meal2.mp4',
  // 12-22 look-alike part 2 (same moment, 1 min later): "almost a one for one" → chat roasts him with names → spells P-O-S-T-M-E-A-L-O-N-E, "I will find you"
  segs: [[0, 2.82], [9.42, 11.57], [50.57, 55.37], [66.97, 68.47], [73.87, 75.77], [88.07, 89.37], [107.32, 113.52]],
  acts: [[50.67, '*CHAT TURNS ON HIM*', 1.4], [107.42, '*SPELLS IT OUT*', 1.3]],
  props: [[88.82, 'emoji-ios/1f480.png', 0.9]],
  title: 'chat started calling him [post meal-one]', emoji: '1f62d', words: timMeal2W as W[], hi: ['one', 'burger', 'malone', 'eat', 'stop', 'baloney', 'buffet', 'cooked', 'find'],
  punch: [88.82, 113.22], flash: [[0.02, '#3DFF5A'], [2.7, '#FF2A2A'], [51.22, '#FF2A2A'], [88.82, '#FF2A2A'], [113.22, '#FF2A2A']],
  sfx: [[0.02, 'g-akward-sfx.mp3', 0.5], [2.7, 'g-fahhh-sfx.mp3', 0.3], [51.95, 'g-shock-sfx.mp3', 0.35], [53.9, 'g-ceeday-huh-sound-effect-1.mp3', 0.4], [55.17, 'g-minecraft-hit-soundmp3converter.mp3', 0.4], [68.3, 'g-anime-wow-sound-effect.mp3', 0.3], [75.66, 'g-ding-sfx.mp3', 0.35], [88.82, 'user-vine-boom.mp3', 0.25], [108.0, 'g-riser-sfx.mp3', 0.25], [113.22, 'user-tuco-get-out.mp3', 0.7]]};
const TIMKIDS: Cfg = {...TIMB, camX: 10, camY: 400, camW: 460, music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number], src: 'jx/tim_kids.mp4',
  // 12-22 FP gameplay (user: FP required): Twitch kids stream-snipe the squad → first-person fight → revenge → "styled on by a 40-year-old" (VOD ~5090–5178)
  segs: [[10.62, 14.1], [14.65, 16.65], [19.45, 21.35], [55.8, 60.0], [60.35, 62.25], [62.7, 64.55], [67.15, 72.3]],
  acts: [[14.7, '*STREAM SNIPERS*', 1.2], [55.9, '*REVENGE TIME*', 1.2]],
  props: [[64.0, 'emoji-ios/1f525.png', 0.8], [71.5, 'emoji-ios/1f480.png', 0.9]],
  title: 'twitch kids stream sniped tim… [big mistake]', emoji: '1f480', words: timKidsW as W[], hi: ['kids', 'twitch', 'kill', 'redemption', 'them', 'yes', 'christmas', 'styled', '40-year-old'],
  punch: [60.0, 72.15], flash: [[10.62, '#3DFF5A'], [14.05, '#FF2A2A'], [60.0, '#FF2A2A'], [64.5, '#FFFFFF'], [72.15, '#FF2A2A']],
  sfx: [[10.62, 'g-akward-sfx.mp3', 0.5], [14.05, 'g-fahhh-sfx.mp3', 0.3], [55.85, 'g-riser-sfx.mp3', 0.3], [60.0, 'user-gunshot.mp3', 0.5], [64.5, 'g-ding-sfx.mp3', 0.3],
    [70.75, 'user-vine-boom.mp3', 0.25], [72.15, 'user-tuco-get-out.mp3', 0.7]]};
// 12-31 QJ pair (UEFN manual): hook = first sentence, cuts in measured dips, every sound paired with one flash, flashes >= 1.6 s apart
const QJCOLOR: Cfg = {...TIMB, camX: 0, camY: 465, camW: 420, gameX: 1000, music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number], src: 'jx/qj_color.mp4',
  segs: [[13.2, 20.2], [30.3, 34.2], [37.0, 40.2], [47.75, 54.45]],
  uefn: {guns: '#FF2A2A', quarterjade: '#FFE14D'},
  title: "QuarterJade didn't know they had guns", emoji: '', words: qjColorW as W[], hi: ['gun', 'killed', 'prepared', 'shoot', 'fighting', 'scared'],
  acts: [[13.3, '*SAFE COLOR: PINK*', 1.6]],
  punch: [17.0, 38.9, 51.6],
  flash: [[13.2, '#FFFFFF'], [17.0, '#FF2A2A'], [30.3, '#FFFFFF'], [37.0, '#FFFFFF'], [38.9, '#FF2A2A'], [47.75, '#FFFFFF'], [51.6, '#FF2A2A'], [53.3, '#FF2A2A']],
  sfx: [[13.2, 'g-akward-sfx.mp3', 0.9], [17.0, 'g-fahhh-sfx.mp3', 1.0], [30.3, 'g-camera-flash-sfx.mp3', 0.5], [37.0, 'g-camera-flash-sfx.mp3', 0.5],
    [38.9, 'user-gunshot.mp3', 0.33], [47.75, 'g-camera-flash-sfx.mp3', 0.5], [51.6, 'user-vine-boom.mp3', 0.15], [53.3, 'user-tuco-get-out.mp3', 0.25]]};
const QJTEAM: Cfg = {...TIMB, camX: 0, camY: 465, camW: 420, gameX: 1000, music: ['rat-dance-full.mp3', 0.05, 41.3] as [string, number, number], src: 'jx/qj_team.mp4',
  segs: [[14.55, 23.75], [33.4, 45.8]],
  uefn: {team: '#3DFF5A', enemy: '#FF2A2A', quarterjade: '#FFE14D'},
  title: 'QuarterJade tried to team up with her enemy', emoji: '', words: qjTeamW as W[], hi: ['two', 'team', 'chair', 'together', 'cancel', 'grab', 'god'],
  acts: [[14.6, '*ONLY 2 LEFT*', 1.6]],
  punch: [22.3, 37.5, 44.0],
  flash: [[14.55, '#FFFFFF'], [17.6, '#3DFF5A'], [22.3, '#FF2A2A'], [33.4, '#FFFFFF'], [37.5, '#FF2A2A'], [44.0, '#FF2A2A']],
  sfx: [[14.55, 'g-akward-sfx.mp3', 0.9], [17.6, 'g-ding-sfx.mp3', 0.35], [22.3, 'user-vine-boom.mp3', 0.15], [33.4, 'g-camera-flash-sfx.mp3', 0.5],
    [37.5, 'g-fahhh-sfx.mp3', 1.0], [44.0, 'user-tuco-get-out.mp3', 0.25]]};
const C = {SyBuild: SYBUILD, SyDoom: SYDOOM, QjSteal: QJSTEAL, QjMoney: QJMONEY, QjRobbed: QJROBBED, QjColor: QJCOLOR, QjTeam: QJTEAM, TimKids: TIMKIDS, TimMeal: TIMMEAL, TimFk: TIMFK, TimSpell: TIMSPELL, TimToy: TIMTOY, TimToy2: TIMTOY2, TimStance2: TIMSTANCE2, TimFpp: TIMFPP, TimMeet: TIMMEET, TimStance: TIMSTANCE, TimChat: TIMCHAT, TimStage: TIMSTAGE, TimRun: TIMRUN, TimNineties: TIMNINETIES, TimPoe: TIMPOE, TimBp: TIMBP, TimPick: TIMPICK, TimOg: TIMOG, TimCowboys: TIMCOWBOYS, TimPost: TIMPOST, TimDoom: TIMDOOM, TimPump: TIMPUMP, TimDoom2: TIMDOOM2, TimTwist: TIMTWIST, TimAfk: TIMAFK, TimClutch: TIMCLUTCH, TimWarn: TIMWARN, TimInvis: TIMINVIS, TimUno: TIMUNO, TimXmas: TIMXMAS, TimRanked: TIMRANKED, TimSprint: TIMSPRINT, TimLive: TIMLIVE, TimAd: TIMAD, TimBroc: TIMBROC, TimWin: TIMWIN, JxBalle: JXBALLE, JxInf: JXINF, JxSiege: JXSIEGE, JxMuted: JXMUTED, JxNick: JXNICK, JxSubs: JXSUBS, JxJonesy: JXJONESY, JxDad: JXDAD, JxDarth: JXDARTH, JxYt: JXYT, JxClutch: JXCLUTCH, JxJump: JXJUMP, JxChest: JXCHEST, JxPosty: JXPOSTY, Thor: THOR, Lock: LOCK, Boss: BOSS, OHam: OHAM, OSlam: OSLAM, OCar: OCAR, OSkull: OSKULL, OTap: OTAP, ONasty: ONASTY, OAlmost: OALMOST, OKick: OKICK};
export const FN = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, () => <Clip c={v} />])) as Record<keyof typeof C, () => React.ReactElement>;
export const FN_MS = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, plan(v).total * 1000])) as Record<keyof typeof C, number>;
