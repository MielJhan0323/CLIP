// FORTNITE × OhnePixel / Caedrel co-stream (Dec 7) — stacked ref style (vault "05 Campaigns/Fortnite OhnePixel Caedrel/Brief.md"):
// facecam crop top (0–700), gameplay crop bottom (700–1920), title on the seam (1 yellow word + emoji), 1–3-word outlined captions on the
// gameplay half, *action* captions, punch-ins every ~2 s, one colour flash per key moment, matched single-hit SFX. Stream footage only, no logos,
// no reveal stamp / progress bar / slanted text.
import {loadFont} from '@remotion/fonts';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import thorW from './thor.words.json';
import lockW from './lock.words.json';
import bossW from './boss.words.json';

loadFont({family: 'Montserrat', url: staticFile('Montserrat-Black.woff2'), weight: '800'});
const FPS = 30;
const SEAM = 700;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type W = {text: string; startMs: number; endMs: number};
type Cfg = {
  src: string; segs: [number, number][]; // source seconds
  title: string; emoji: string; words: W[]; hi: string[]; fix?: Record<string, string>;
  gameX: number; camY?: number; // gameplay crop centre x (source px), facecam crop top y
  punch?: number[]; flash?: [number, string][]; sfx?: [number, string, number][]; // source seconds
  ssj?: [number, number][]; ssjXY?: [number, number]; // user 12-08 "when they grunt add super saiyan sfx and vfx": gold aura + lightning + shake over source ranges; aura centre in frame px
};

const plan = (c: Cfg) => {
  let t = 0;
  const pieces = c.segs.map(([a, b]) => { const p = {a, b, o: t}; t += b - a; return p; });
  const at = (s: number) => { const p = pieces.find((q) => s >= q.a && s < q.b); return p ? p.o + s - p.a : -1; };
  return {pieces, total: t, at};
};

const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9*']/g, '');

const Clip = ({c}: {c: Cfg}) => {
  const f = useCurrentFrame();
  const o = f / FPS;
  const {pieces, total, at} = plan(c);
  // captions: words mapped to output time, chunks of ≤ 2 words (break on gaps > 350 ms)
  const ws = c.words.map((w) => ({t: c.fix?.[w.text] ?? w.text, a: at(w.startMs / 1000)})).filter((w) => w.a >= 0);
  const chunks: {t: string[]; a: number; b: number}[] = [];
  ws.forEach((w, i) => {
    const last = chunks[chunks.length - 1];
    if (last && last.t.length < 2 && w.a - ws[i - 1].a < 0.35 && !w.t.startsWith('*')) last.t.push(w.t);
    else chunks.push({t: [w.t], a: w.a, b: 0});
  });
  chunks.forEach((ch, i) => (ch.b = Math.min(chunks[i + 1]?.a ?? total, ch.a + 1.4)));
  const cur = chunks.find((ch) => o >= ch.a && o < ch.b);
  // punch: base step every ~2.2 s + key punches
  const step = Math.floor(o / 2.2) % 2 === 1 ? 1.05 : 1;
  const keyP = (c.punch ?? []).map(at).filter((x) => x >= 0).reduce((m, p) => Math.max(m, interpolate(o - p, [0, 0.12, 0.9, 1.2], [0, 0.08, 0.08, 0], clamp)), 0);
  const ssjK = (c.ssj ?? []).reduce((m, [a, b]) => { const pa = at(a), pb = at(b - 0.01); return pa < 0 || pb < 0 ? m : Math.max(m, interpolate(o, [pa, pa + 0.3, pb - 0.1, pb + 0.3], [0, 1, 1, 0], clamp)); }, 0);
  const gk = step + keyP + ssjK * 0.04;
  const shake = ssjK > 0 ? [Math.sin(f * 2.3) * 9 * ssjK, Math.cos(f * 3.1) * 7 * ssjK] : [0, 0];
  const [ax, ay] = c.ssjXY ?? [540, 1400];
  const flash = (c.flash ?? []).map(([s, col]) => ({p: at(s), col})).find((x) => x.p >= 0 && o >= x.p && o < x.p + 0.35);
  const gScale = 1080 / 956, cScale = 1080 / 350, camY = c.camY ?? 45;
  const [tA, tHi, tB] = (() => { const m = c.title.match(/^(.*)\[(.*)\](.*)$/); return m ? [m[1], m[2], m[3]] : [c.title, '', '']; })();
  const out = {WebkitTextStroke: '10px black', paintOrder: 'stroke fill'} as const;
  return <AbsoluteFill style={{background: '#000', fontFamily: 'Montserrat', fontWeight: 800}}>
    {pieces.map((p, i) => <Sequence key={i} from={Math.round(p.o * FPS)} durationInFrames={Math.round((p.b - p.a) * FPS)}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: SEAM, overflow: 'hidden'}}>
        <OffthreadVideo src={staticFile(c.src)} startFrom={Math.round(p.a * FPS)} muted
          style={{position: 'absolute', width: 1920 * cScale, height: 1080 * cScale, left: 0, top: -camY * cScale, maxWidth: 'none'}} />
      </div>
      <div style={{position: 'absolute', left: 0, top: SEAM, width: 1080, height: 1920 - SEAM, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, transform: `translate(${shake[0]}px, ${shake[1]}px) scale(${gk})`, transformOrigin: '50% 45%'}}>
          <OffthreadVideo src={staticFile(c.src)} startFrom={Math.round(p.a * FPS)}
            style={{position: 'absolute', width: 1920 * gScale, height: 1080 * gScale, left: -(c.gameX - 478) * gScale, top: 0, maxWidth: 'none'}} />
        </div>
      </div>
    </Sequence>)}
    {ssjK > 0 && <AbsoluteFill style={{opacity: ssjK}}>
      <AbsoluteFill style={{background: 'rgba(255,200,30,0.55)', mixBlendMode: 'overlay', opacity: 0.6 + 0.4 * Math.abs(Math.sin(f * 0.9))}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 300px 420px at ${ax}px ${ay}px, rgba(255,235,90,0.85) 0%, rgba(255,190,20,0.45) 45%, rgba(255,170,0,0) 100%)`, mixBlendMode: 'screen', transform: `scale(${1 + 0.06 * Math.sin(f * 1.7)})`, transformOrigin: `${ax}px ${ay}px`}} />
      <AbsoluteFill style={{top: 0, height: SEAM, boxShadow: 'inset 0 0 120px 30px rgba(255,200,40,0.75)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, filter: 'drop-shadow(0 0 12px #9FF) drop-shadow(0 0 4px #fff)'}}>
        {[0, 1, 2].map((i) => { const seed = Math.floor(f / 3) * 7 + i * 13; const r = (k: number) => random(`ssj${seed}-${k}`);
          if (r(0) < 0.35) return null; const ang = r(1) * Math.PI * 2, len = 160 + r(2) * 140;
          const pts = [0, 1, 2, 3, 4].map((k) => { const d = 90 + (len * k) / 4; return `${ax + Math.cos(ang) * d + (r(3 + k) - 0.5) * 60},${ay + Math.sin(ang) * d * 1.3 + (r(9 + k) - 0.5) * 60}`; }).join(' ');
          return <polyline key={i} points={pts} fill="none" stroke="#E8FFFF" strokeWidth={6} strokeLinejoin="bevel" />; })}
      </svg>
    </AbsoluteFill>}
    {flash && <AbsoluteFill style={{background: flash.col, mixBlendMode: 'color', opacity: interpolate(o - flash.p, [0, 0.1, 0.35], [0.85, 0.85, 0], clamp)}} />}
    <div style={{position: 'absolute', left: 30, right: 30, top: SEAM - 62, textAlign: 'center', fontSize: 62, lineHeight: 1.05, color: '#fff', ...out}}>
      {tA}<span style={{color: '#FFE01A'}}>{tHi}</span>{tB}
      <Img src={staticFile(`emoji-ios/${c.emoji}.png`)} style={{width: 62, height: 62, marginLeft: 10, verticalAlign: '-8px'}} />
    </div>
    {cur && (() => { const k = interpolate(o - cur.a, [0, 0.08, 0.16], [0.7, 1.08, 1], clamp);
      return <div style={{position: 'absolute', left: 40, right: 40, top: 1300, textAlign: 'center', fontSize: cur.t[0].startsWith('*') ? 84 : 96, transform: `scale(${k})`, ...out, WebkitTextStroke: '14px black', textTransform: 'uppercase'}}>
        {cur.t.map((w, i) => <span key={i} style={{color: c.hi.includes(clean(w)) ? '#FFE01A' : w.startsWith('*') ? '#7CFF4F' : '#fff'}}>{i ? ' ' : ''}{w.replace(/[.,!?]+$/, '')}</span>)}
      </div>; })()}
    <Sequence from={0}><Audio src={staticFile('sfx/mg-whoosh.mp3')} volume={0.18} /></Sequence>
    {(c.sfx ?? []).map(([s, file, v], i) => { const p = at(s); return p < 0 ? null : <Sequence key={i} from={Math.round(p * FPS)} durationInFrames={60}><Audio src={staticFile(`sfx/${file}`)} volume={v} /></Sequence>; })}
  </AbsoluteFill>;
};

// 1 · Thor's hammer (OhnePixel tries to lift it): "You're not yet worthy" first frame → grunts → "I can't do it"
const THOR: Cfg = {src: 'fn/thor.mp4', segs: [[10.2, 23.0], [27.5, 30.3], [35.0, 37.6]], gameX: 960,
  title: 'Bro thought he was [worthy]', emoji: '1f480', words: thorW as W[], fix: {'Hush!': '*GRUNT*', 'Push!': '*GRUNT*'},
  hi: ['worthy', 'random', 'cant', 'watch'], punch: [10.3, 28.0], flash: [[27.6, '#FFD400']],
  ssj: [[17.0, 23.0], [35.3, 37.6]], ssjXY: [540, 1420],
  sfx: [[10.3, 'jorho-flash.mp3', 0.25], [17.0, 'ssj-powerup.mp3', 0.32], [19.2, 'ssj-aura.mp3', 0.22], [27.7, 'bass-boosted-vine-boom.mp3', 0.3], [35.3, 'ssj-powerup.mp3', 0.3]]};
// 2 · OG locker: "Is this from season one?" → classics → Skull Trooper, full season 2
const LOCK: Cfg = {src: 'fn/lock.mp4', segs: [[14.6, 25.9], [97.0, 109.9]], gameX: 900,
  title: 'Caedrel thinks he is [OG]', emoji: '1f633', words: lockW as W[],
  hi: ['season', 'one', 'two', 'locker', 'giga', 'og', 'holy', 'aura'], punch: [20.7, 102.1], flash: [[108.2, '#7CFF4F']],
  sfx: [[15.5, 'jorho-ting.mp3', 0.22], [20.7, 'g-anime-wow-sound-effect.mp3', 0.3], [102.1, 'mg-swoosh.mp3', 0.2], [108.2, 'jv2-smash-bros-hit.mp3', 0.25]]};
// 3 · Boss hammer fight: "He's one" → picked up the hammer → threw it → "done, dead … nice KJ"
const BOSS: Cfg = {src: 'fn/boss.mp4', segs: [[10.2, 22.3], [27.7, 32.5], [44.6, 53.6]], gameX: 960,
  title: 'Caedrel & OhnePixel found the [boss hammer]', emoji: '1f525', words: bossW as W[],
  hi: ['hammer', 'massive', 'down', 'dead', 'threw', 'nice'], punch: [14.2, 31.5, 45.4], flash: [[31.5, '#FFD400'], [45.4, '#FF3B3B']],
  sfx: [[14.2, 'jorho-ting.mp3', 0.22], [17.0, 'g-anime-wow-sound-effect.mp3', 0.28], [31.5, 'mg-boom.mp3', 0.28], [45.4, 'bass-boosted-vine-boom.mp3', 0.3], [53.0, 'g-correct-sfx.mp3', 0.2]]};

const C = {Thor: THOR, Lock: LOCK, Boss: BOSS};
export const FN = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, () => <Clip c={v} />])) as Record<keyof typeof C, () => React.ReactElement>;
export const FN_MS = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, plan(v).total * 1000])) as Record<keyof typeof C, number>;
