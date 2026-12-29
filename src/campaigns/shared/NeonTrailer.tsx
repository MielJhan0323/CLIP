// 12-28 Neon Arena trailer, cloned from the user's RIVALS trailer ref: music-driven fast cuts on the beat (eclipser, 114 bpm,
// beat 0.525 s), kill-streak moments, scope shots, big white words ("ENTER" "THE") then a logo end card "PLAY NOW!".
// Footage = the user's Roblox Studio recordings: the game viewport is cropped out (sides cut), no bars, no deaths or misses.
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {loadFont} from '@remotion/fonts';
loadFont({family: 'LemonMilk', url: staticFile('fonts/LEMONMILK-Bold.otf'), weight: '700'});
loadFont({family: 'Playfair', url: staticFile('fonts/playfair-display-800-normal.woff2'), weight: '800'});
loadFont({family: 'Montserrat', url: staticFile('Montserrat-Black.woff2'), weight: '800'});
const FPS = 30; const B = 0.525;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
// game viewport inside each recording (1280x720)
const VP = {1: {x: 64, y: 74, w: 1152, h: 530, f: 'neon/foot.mp4'}, 2: {x: 62, y: 0, w: 1156, h: 720, f: 'neon/foot2.mp4'}} as const;
type Shot = [1 | 2, number, number]; // [recording, src start s, beats]

const Clip: React.FC<{s: Shot; W: number; H: number}> = ({s, W, H}) => {
  const v = VP[s[0]];
  const ch = W / H > v.w / v.h ? v.w * H / W : v.h; // crop height that fills the frame
  const cw = ch * W / H; const k = H / ch;
  const cx = v.x + v.w / 2, cy = v.y + v.h / 2;
  return <div style={{position: 'absolute', left: -(cx - cw / 2) * k, top: -(cy - ch / 2) * k, width: 1280 * k, height: 720 * k}}>
    <OffthreadVideo src={staticFile(v.f)} startFrom={Math.round(s[1] * FPS)} volume={0.55} style={{width: '100%', height: '100%'}} /></div>;
};

const mk = (base: string, beats: number[], musicFrom: number, words: [number, string][], logoAt: number, total: number, flashes: number[], intro?: string,
  opt: {vox?: [number, string, number][]; laugh?: number; music?: string; beat?: number; hold?: [number, number, number]; introAt?: number; brrr?: number[]; serif?: [number, string, number][]; musicVolA?: [number, number]; introSong?: [number, number]; tilt?: boolean; dark?: [number, string]; whoosh?: number; riser?: number; zoomIn?: boolean; hits?: number[]} = {}) => {
  const IA = opt.introAt ?? 0;
  const BT = opt.beat ?? B; // beat length for this cut
  const shots = beats.map((b) => [1, 0, b] as Shot); // 12-28: shots are pre-cropped + lanczos/sharpened by ffmpeg into base_*.mp4 (quality); only beat lengths here
  const starts: number[] = []; let acc = 0; for (const s of shots) { starts.push(acc); acc += s[2] * BT; }
  const Comp: React.FC = () => {
    const {width: W, height: H} = useVideoConfig(); void W; void H;
    const o = useCurrentFrame() / FPS; const v = W < H;
    const fl = flashes.reduce((m, t) => { const e = o - t; return e >= 0 && e < 0.25 ? Math.max(m, 0.85 * (1 - e / 0.25)) : m; }, 0);
    // each cut lands with a small punch (1.06 -> 1)
    const si = starts.findIndex((st, i) => o >= st && o < st + shots[i][2] * BT);
    const pk = si >= 0 ? interpolate(o - starts[si], [0, 0.18], [1.06, 1], clamp) : 1;
    const hk = (opt.hits ?? []).reduce((m, t) => { const e = o - t; return e >= 0 && e < 0.22 ? Math.max(m, 0.09 * (1 - e / 0.22)) : m; }, 0); // 12-29 kill montage: punch-zoom on every kill
    const w = words.find(([t]) => o >= t && o < t + 2 * BT);
    // long white transition (portal jump -> drop): ramp in, hold white over the song's bass gap, snap out on the drop
    const hw = opt.hold ? interpolate(o, [opt.hold[0], opt.hold[1], opt.hold[2], opt.hold[2] + 0.25], [0, 1, 1, 0], clamp) : 0;
    const lg = o >= logoAt;
    return <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {/* dark intro wrapper */}
      <AbsoluteFill style={{transform: `scale(${(pk + hk) * ((intro || opt.zoomIn) && o >= IA ? interpolate(o - IA, [0, 0.3], [opt.tilt ? 0.9 : 1.15, 1], clamp) : 1)}) rotate(${opt.tilt && intro ? interpolate(o - IA, [0, 0.35, 0.7, 1.0], [-14, 6, -2, 0], clamp) : 0}deg)`, filter: (intro || opt.zoomIn) && o >= IA && o < IA + 0.3 ? `blur(${interpolate(o - IA, [0, 0.3], [18, 0], clamp)}px)` : 'none'}}>
        <Sequence durationInFrames={Math.round(logoAt * FPS)}><AbsoluteFill style={{filter: opt.dark && o < opt.dark[0] ? `brightness(${interpolate(o, [0, 0.5], [1, 0.45], clamp)}) blur(${interpolate(o, [0, 0.5], [0, 7], clamp)}px)` : 'none'}}><OffthreadVideo src={staticFile(base)} volume={(fr) => (opt.introSong && fr / FPS < opt.introSong[1] ? 0 : 0.45)} /* 12-28 user: no game gunshots in the slowed brrr part */ /></AbsoluteFill></Sequence>
      </AbsoluteFill>
      {opt.dark && o < opt.dark[0] && (() => { const D = opt.dark; const fr = Math.round(o * FPS);
        // 12-28 user: elastic keyframe pop for the line, then black closes in from the edges right before the drop
        const el = spring({frame: fr - 6, fps: FPS, config: {damping: 7, stiffness: 160, mass: 0.9}});
        const out = interpolate(o, [D[0] - 0.75, D[0] - 0.05], [0, 1], {...clamp, easing: (x) => x * x});
        const r = interpolate(out, [0, 1], [130, 0]);
        return <>
          <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontFamily: 'Montserrat', fontWeight: 800, fontSize: 96, lineHeight: 1.05, color: '#fff', textAlign: 'center', padding: '0 80px',
              transform: `scale(${el}) rotate(${(1 - el) * -6}deg)`, textShadow: '0 6px 0 rgba(0,0,0,.6), 0 0 30px rgba(0,0,0,.7)'}}>{D[1]}</div></AbsoluteFill>
          {out > 0 && <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, transparent ${r * 0.55}%, #000 ${r * 0.55 + 0.5}%)`}} />}
        </>; })()}
      {opt.riser !== undefined && <Sequence from={Math.round(opt.riser * FPS)}><Audio src={staticFile('sfx/g-riser-sound-effect-free.mp3')} volume={0.8} /></Sequence>}
      {opt.whoosh !== undefined && <Sequence from={Math.round(opt.whoosh * FPS)}><Audio src={staticFile('sfx/whoosh-wind.mp3')} volume={0.9} /></Sequence>}
      {intro && o >= IA && o < IA + 1.9 && (() => { const e = o - IA; const rv = interpolate(e, [0.1, 0.45], [0, 1], clamp); const op = interpolate(e, [0.08, 0.2, 1.6, 1.85], [0, 1, 1, 0], clamp);
        const jit = rv < 1 ? Math.sin(e * 90) * 14 * (1 - rv) : 0;
        const mask = rv < 1 ? `repeating-linear-gradient(180deg, #000 0 ${3 + rv * 9}px, transparent ${3 + rv * 9}px 12px)` : 'none';
        return <AbsoluteFill style={{alignItems: 'center', opacity: op}}>
          <div style={{position: 'absolute', top: 640, fontFamily: 'Montserrat', fontWeight: 800, fontSize: 250, color: '#fff', opacity: 0.12, letterSpacing: 10, transform: `translateX(${interpolate(e, [0, 1.9], [40, -40])}px)`}}>NEON</div>
          <div style={{position: 'absolute', top: 700, fontFamily: 'Montserrat', fontWeight: 800, fontSize: 92, color: '#fff', transform: `translateX(${jit}px)`,
            WebkitMaskImage: mask, maskImage: mask, textShadow: '0 4px 10px rgba(0,0,0,.6), 0 0 2px rgba(0,0,0,.8)'}}>{intro}</div></AbsoluteFill>; })()}
      {(() => { const sw = (opt.serif ?? []).find(([t, , d]) => o >= t && o < t + d); if (!sw) return null; const e = o - sw[0];
        return <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}><div style={{fontFamily: 'Playfair', fontWeight: 800, fontSize: Math.min(215, 1250 / Math.max(...sw[1].split(' ').map((x) => x.length))), lineHeight: 1, textAlign: 'center', padding: '0 60px',
          backgroundImage: 'linear-gradient(180deg, #ffd27a 0%, #ff9a1a 55%, #e0650a 100%)', WebkitBackgroundClip: 'text', color: 'transparent',
          filter: 'drop-shadow(0 6px 0 rgba(60,20,0,.85)) drop-shadow(0 0 18px rgba(0,0,0,.6))', transform: `scale(${interpolate(e, [0, 0.08], [1.12, 1], clamp)})`}}>{sw[1]}</div></AbsoluteFill>; })()}
      {w && <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: 'Montserrat', fontWeight: 800, fontSize: v ? 190 : 230, color: '#fff', letterSpacing: 4,
          transform: `scale(${interpolate(o - w[0], [0, 0.12, 0.2], [1.5, 0.95, 1], clamp)})`, opacity: interpolate(o - w[0], [0, 0.06], [0, 1], clamp),
          textShadow: '0 10px 0 rgba(0,0,0,.35), 0 0 40px rgba(0,0,0,.55)'}}>{w[1]}</div></AbsoluteFill>}
      {lg && <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, #1a0b2e 0%, #000 70%)', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
        {(() => { const e = o - logoAt; const sc = interpolate(e, [0, total - logoAt], [1, 1.06], clamp); // letters assemble themselves (no pop)
          return <div style={{transform: `scale(${sc})`, opacity: interpolate(e, [0, 0.08], [0, 1], clamp), textAlign: 'center', fontFamily: 'LemonMilk', fontWeight: 700, lineHeight: 0.95,
            fontSize: v ? 215 : 200}}>
            {/* 12-28 user: each letter coloured like the in-game sign, neon-tube glow, letters fly in and come together, one light flickers out */}
            {[['N', '#3ff2ff'], ['E', '#35e2ff'], ['O', '#3ad2ff'], ['N', '#33bdff']].length && [[['N', '#3ff2ff'], ['E', '#35e2ff'], ['O', '#3ad2ff'], ['N', '#33bdff']], [['A', '#ffe81a'], ['R', '#ffd21a'], ['E', '#ff8a1a'], ['N', '#ff3fd8'], ['A', '#ff6ae6']]].map((row, ri) =>
              <div key={ri} style={{display: 'flex', justifyContent: 'center', gap: v ? 6 : 10}}>{row.map(([ch, col], li) => {
                const k = ri * 4 + li; const seed = Math.sin(k * 12.9898) * 43758.5453; const r1 = seed - Math.floor(seed), r2 = (seed * 7.13) - Math.floor(seed * 7.13);
                const st = k * 0.035; const p = interpolate(e - st, [0, 0.42], [0, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
                const dx = (r1 - 0.5) * (v ? 900 : 1400) * (1 - p), dy = (r2 - 0.5) * (v ? 1100 : 700) * (1 - p), rot = (r1 - 0.5) * 80 * (1 - p);
                // the O (k=2) flickers then goes out
                const fk = k === 2 ? (e > 0.9 && e < 1.5 ? (Math.floor(e * 22) % 3 === 0 ? 0.2 : 1) : e >= 1.5 ? (e < 1.7 ? 0.5 : 0.18) : 1) : 1;
                const on = p * fk;
                return <span key={li} style={{display: 'inline-block', transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg)`, color: on > 0.5 ? '#fff' : col,
                  opacity: 0.25 + 0.75 * Math.min(1, p * 1.4), WebkitTextStroke: `${v ? 10 : 12}px ${col}`, paintOrder: 'stroke fill',
                  textShadow: on > 0.3 ? `0 0 10px ${col}, 0 0 28px ${col}, 0 0 60px ${col}, 0 0 100px ${col}` : 'none', filter: `brightness(${0.4 + 0.6 * on})`}}>{ch}</span>; })}</div>)}
            <div style={{marginTop: 50, fontFamily: 'Montserrat', fontWeight: 800, fontSize: v ? 62 : 56, color: '#fff', letterSpacing: 8, opacity: interpolate(e, [0.5, 0.7], [0, 1], clamp)}}>PLAY NOW!</div>
          </div>; })()}
      </AbsoluteFill>}
      {Math.max(fl, hw) > 0 && <AbsoluteFill style={{background: '#fff', opacity: Math.max(fl, hw)}} />}
      {opt.introSong ? <>
        {/* 12-28 user: no song before the drop — only the alphorn 'brrr' like the Christoph ref; WE ON GO starts with the gameplay */}
        <Sequence from={Math.round(opt.introSong[1] * FPS)}><Audio src={staticFile(`music/${opt.music}`)} startFrom={Math.round(musicFrom * FPS)} volume={(fr) => ((opt.vox ?? []).some(([t, , d]) => (fr / FPS + opt.introSong![1]) >= t && (fr / FPS + opt.introSong![1]) < t + d) ? 0.25 : 0.6) * interpolate((fr / FPS + opt.introSong![1]), [total - 0.8, total], [1, 0], clamp)} /></Sequence>
      </> : <Audio src={staticFile(`music/${opt.music ?? 'eclipser.mp3'}`)} startFrom={Math.round(musicFrom * FPS)} volume={(fr) => ((opt.vox ?? []).some(([t, , d]) => fr / FPS >= t && fr / FPS < t + d) ? 0.25 : 0.6) * interpolate(fr / FPS, [total - 0.8, total], [1, 0], clamp)} />}
      {(opt.vox ?? []).map(([t, f, d], i) => <Sequence key={'vx' + i} from={Math.round(t * FPS)} durationInFrames={Math.ceil(d * FPS)}><Audio src={staticFile(`sfx/${f}`)} volume={1} /></Sequence>)}
      {opt.laugh !== undefined && <Sequence from={Math.round(opt.laugh * FPS)} durationInFrames={Math.ceil(1.9 * FPS)}><Audio src={staticFile('sfx/user-laugh-neon.mp3')} volume={1} /></Sequence>}
      {(opt.brrr ?? []).map((t, i) => <Sequence key={'b' + i} from={Math.round(t * FPS)} durationInFrames={Math.ceil(1.15 * FPS)}><Audio src={staticFile('sfx/user-brrr.mp3')} volume={0.9} /></Sequence>)}
      {words.map(([t], i) => <Sequence key={'w' + i} from={Math.round(t * FPS)} durationInFrames={Math.round(1.31 * FPS)}><Audio src={staticFile('sfx/user-vine-boom.mp3')} volume={0.35} /></Sequence>)}
    </AbsoluteFill>;
  };
  return {Comp, total};
};

// beat lengths match scratchpad build.py shot lists (pre-drop = game features: lobby, shop, skins, powers, practice range, portal jump -> flash -> drop)
const SH_B = [4, 4, 4, 4, 4, 4, 6, ...Array(10).fill(2), 4, 2, 2];
// v3 (user 12-28): BIA 'WE ON GO', drop at song 30.17 -> music from 16.40 so the drop lands at 13.77 (20 beats); walk up to portal (cut off) -> 4 features -> portal jump + long white hold over the bass gap -> drop
const BB = 0.6885;
const SH3_B = [3, 3, 3, 3, 3, 5, 4, ...Array(8).fill(2), 4, 2, 2];
const T3 = (n: number) => SH3_B.slice(0, n).reduce((a, b) => a + b, 0) * BB;
// v4 (user 12-28, ref 'Video 6'): pre-drop = features slowed 0.5x with echo trails + repeating alphorn 'brrrr' + one big orange serif word at a time;
// the drop opens with the Rivals knife-edit intro (blur zoom-in + 'Best Roblox Game?' glitch text)
const SER: [number, string, number][] = [[0.15, 'WELCOME', 0.95], [1.1, 'TO', 0.95], [2.15, 'NEW', 0.9], [3.05, 'GUNS', 1.05], [4.2, 'NEW', 0.9], [5.1, 'SKINS', 1.05],
  [6.25, 'SUPER', 0.9], [7.15, 'POWERS', 1.05], [8.3, 'TRAIN', 0.9], [9.2, 'YOUR AIM', 1.1], [T3(5) + 0.02, 'HONORABLE', 0.85], [11.2, 'JUMP IN', 0.7]];
// v7 (user 12-28): shorter brrr start = 3 slowed gameplay shots (3 brrrs) + portal, blur zoom-in animation back on the drop (no text), no riser
const SH7_B = [3, 3, 3, 5, 4, ...Array(8).fill(2), 4, 2, 2];
const T7 = (n: number) => SH7_B.slice(0, n).reduce((a, b) => a + b, 0) * BB;
const D7 = T7(4); // drop
const SER7: [number, string, number][] = [[0.15, 'WELCOME', 0.95], [1.1, 'TO', 0.95], [2.15, 'NEON', 0.9], [3.05, 'ARENA', 1.05], [4.2, 'ARE', 0.9], [5.1, 'YOU', 0.95], [6.1, 'READY?', 1.1]];
const SHORT = mk('neon/base_short7.mp4', SH7_B, 0.55, [[T7(14), 'ENTER'], [T7(15), 'THE']], T7(16), T7(16) + 4 * BB, [D7, T7(16)], undefined,
  {music: 'bia-we-on-go.mp3', beat: BB, hold: [D7 - 1.92, D7 - 1.47, D7], introAt: D7, zoomIn: true, brrr: [0, T7(1), T7(2)], serif: SER7, introSong: [0, D7],
  vox: [[T7(7) + 0.25, 'user-neon-laughA.mp3', 1.6], [T7(10) + 0.25, 'user-neon-laughB.mp3', 1.55], [T7(13) + 0.3, 'user-neon-easybro.mp3', 2.1]]});
const LG_B = [...Array(10).fill(4), 6, ...Array(10).fill(3), ...Array(6).fill(2), 8, 2, 2];
const LONG = mk('neon/base_long.mp4', LG_B, 0, [[50.4, 'ENTER'], [51.45, 'THE']], 52.5, 58.8, [21.0, 24.15, 52.5]);

// 12-29 new trailer (user: "you choose"): PICK YOUR ARENA -> in-game 3 2 1 GO on the beat -> Overcharge / Legendary drop / Mega Cannon / ON FIRE / Stunned -> neon logo
const ARB = [3, 2, 1, 1, 1, 2, 2, 2, 3, 2, 3, 2, 2, 2, 2, 2, 2, 2];
const TA = (n: number) => ARB.slice(0, n).reduce((a, b) => a + b, 0) * BB;
const ARENA = mk('neon/base_arena.mp4', ARB, 0.55, [[0.1, 'PICK'], [1.48, 'YOUR'], [2.13, 'ARENA'], [TA(16), 'ENTER'], [TA(17), 'THE']], TA(18), TA(18) + 4 * BB, [TA(5), TA(10), TA(18)], undefined,
  {music: 'bia-we-on-go.mp3', beat: BB});
// 12-29 kill montage / glazing edit (user: "less trailer, just clip my gameplay"): slowed ON FIRE replay intro -> Montagem Uranium drop -> 16 kills, each KO on the 2nd beat of its slot
const KB = 0.5805; const KD = 4.71;
const MB = [KD / KB - 6, 3, 3, ...Array(7).fill(2), 6, ...Array(8).fill(2)]; // 12-29: sniper triple kill in the middle
const KH = [...Array.from({length: 7}, (_, i) => KD + i * 2 * KB + 0.78), KD + 14 * KB + 1.1, KD + 14 * KB + 1.9, KD + 14 * KB + 2.0, ...Array.from({length: 8}, (_, i) => KD + (20 + i * 2) * KB + 0.78)];
const MONT_T = KD + 36 * KB + 0.4;
const MONTAGE = mk('neon/base_montage.mp4', MB, 4.6, [], MONT_T, MONT_T + 6 * KB, [KD, KH[0], KH[8], KH[17]], undefined,
  {music: 'montagem-uranium.mp3', beat: KB, hits: KH}); // 12-29: no text
export const Neon = {Short: SHORT.Comp, Long: LONG.Comp, Arena: ARENA.Comp, Montage: MONTAGE.Comp};
export const NEON_MS = {Short: Math.round(SHORT.total * 1000), Long: Math.round(LONG.total * 1000), Arena: Math.round(ARENA.total * 1000), Montage: Math.round(MONTAGE.total * 1000)};
