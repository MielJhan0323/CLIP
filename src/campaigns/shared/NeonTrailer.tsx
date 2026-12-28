// 12-28 Neon Arena trailer, cloned from the user's RIVALS trailer ref: music-driven fast cuts on the beat (eclipser, 114 bpm,
// beat 0.525 s), kill-streak moments, scope shots, big white words ("ENTER" "THE") then a logo end card "PLAY NOW!".
// Footage = the user's Roblox Studio recordings: the game viewport is cropped out (sides cut), no bars, no deaths or misses.
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {loadFont} from '@remotion/fonts';
loadFont({family: 'LemonMilk', url: staticFile('fonts/LEMONMILK-Bold.otf'), weight: '700'});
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

const mk = (shots: Shot[], musicFrom: number, words: [number, string][], logoAt: number, total: number, flashes: number[]) => {
  const starts: number[] = []; let acc = 0; for (const s of shots) { starts.push(acc); acc += s[2] * B; }
  const Comp: React.FC = () => {
    const {width: W, height: H} = useVideoConfig();
    const o = useCurrentFrame() / FPS; const v = W < H;
    const fl = flashes.reduce((m, t) => { const e = o - t; return e >= 0 && e < 0.25 ? Math.max(m, 0.85 * (1 - e / 0.25)) : m; }, 0);
    // each cut lands with a small punch (1.06 -> 1)
    const si = starts.findIndex((st, i) => o >= st && o < st + shots[i][2] * B);
    const pk = si >= 0 ? interpolate(o - starts[si], [0, 0.18], [1.06, 1], clamp) : 1;
    const w = words.find(([t]) => o >= t && o < t + 2 * B);
    const lg = o >= logoAt;
    return <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${pk})`}}>
        {shots.map((s, i) => starts[i] < logoAt && <Sequence key={i} from={Math.round(starts[i] * FPS)} durationInFrames={Math.round(s[2] * B * FPS)}><Clip s={s} W={W} H={H} /></Sequence>)}
      </AbsoluteFill>
      {w && <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: 'Montserrat', fontWeight: 800, fontSize: v ? 190 : 230, color: '#fff', letterSpacing: 4,
          transform: `scale(${interpolate(o - w[0], [0, 0.12, 0.2], [1.5, 0.95, 1], clamp)})`, opacity: interpolate(o - w[0], [0, 0.06], [0, 1], clamp),
          textShadow: '0 10px 0 rgba(0,0,0,.35), 0 0 40px rgba(0,0,0,.55)'}}>{w[1]}</div></AbsoluteFill>}
      {lg && <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, #1a0b2e 0%, #000 70%)', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
        {(() => { const e = o - logoAt; const sc = interpolate(e, [0, 0.14, 0.24], [1.6, 0.94, 1], clamp) * interpolate(e, [0.24, total - logoAt], [1, 1.06], clamp);
          return <div style={{transform: `scale(${sc})`, opacity: interpolate(e, [0, 0.08], [0, 1], clamp), textAlign: 'center', fontFamily: 'LemonMilk', fontWeight: 700, lineHeight: 0.95,
            fontSize: v ? 215 : 200}}>
            <div style={{backgroundImage: 'linear-gradient(180deg, #ffb3f2 0%, #ff3fd1 50%, #b026ff 100%)', WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 18px rgba(255,63,209,.75)) drop-shadow(0 8px 0 #2a0040)'}}>NEON</div>
            <div style={{backgroundImage: 'linear-gradient(180deg, #d6ffff 0%, #35e6ff 50%, #2b6bff 100%)', WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 18px rgba(53,230,255,.75)) drop-shadow(0 8px 0 #001a40)'}}>ARENA</div>
            <div style={{marginTop: 50, fontFamily: 'Montserrat', fontWeight: 800, fontSize: v ? 62 : 56, color: '#fff', letterSpacing: 8, opacity: interpolate(e, [0.5, 0.7], [0, 1], clamp)}}>PLAY NOW!</div>
          </div>; })()}
      </AbsoluteFill>}
      {fl > 0 && <AbsoluteFill style={{background: '#fff', opacity: fl}} />}
      <Audio src={staticFile('music/eclipser.mp3')} startFrom={Math.round(musicFrom * FPS)} volume={(fr) => 0.9 * interpolate(fr / FPS, [total - 0.8, total], [1, 0], clamp)} />
      {words.map(([t], i) => <Sequence key={'w' + i} from={Math.round(t * FPS)} durationInFrames={Math.round(1.31 * FPS)}><Audio src={staticFile('sfx/user-vine-boom.mp3')} volume={0.35} /></Sequence>)}
    </AbsoluteFill>;
  };
  return {Comp, total};
};

const KILLS: Shot[] = [[1, 60.0, 2], [1, 74.8, 2], [1, 89.0, 2], [1, 99.8, 2], [1, 148.4, 2], [1, 151.7, 2], [1, 167.8, 2], [1, 181.2, 2], [1, 263.5, 2], [1, 270.0, 2]];
const TRIPLE: Shot = [1, 213.0, 6]; // fast triple: KO, DOUBLE KO, then sniper kill on the flying player (user ask)
// SHORT 9:16 — music from the 12.6 s hit, drop at 8.4
const SH: Shot[] = [[2, 12.0, 2], [1, 52.0, 2], [2, 24.0, 2], [1, 130.5, 2], [2, 39.2, 2], [1, 57.5, 2], [2, 45.0, 2], [1, 112.0, 2],
  TRIPLE, ...KILLS, [1, 295.6, 4], [2, 26.0, 2], [1, 132.0, 2]];
const SHORT = mk(SH, 12.6, [[24.15, 'ENTER'], [25.2, 'THE']], 26.25, 29.4, [8.4, 11.55, 26.25]);
// LONG 16:9 — full intro from 0, drop at 21.0, break 52.5 = logo
const LG: Shot[] = [[2, 12.0, 4], [2, 42.0, 4], [1, 380.0, 4], [2, 39.0, 4], [2, 54.0, 4], [1, 438.0, 4],
  [1, 52.0, 2], [2, 24.0, 2], [1, 130.5, 2], [2, 45.0, 2], [1, 57.5, 2], [1, 112.0, 2], [2, 30.0, 2], [1, 301.8, 2],
  TRIPLE, ...KILLS.map((s) => [s[0], s[1] - 0.5, 3] as Shot), [1, 40.0, 2], [1, 84.0, 2], [1, 118.0, 2], [1, 190.0, 2], [1, 222.0, 2], [1, 245.0, 2], [1, 295.6, 8],
  [2, 26.0, 2], [1, 132.0, 2]];
const LONG = mk(LG, 0, [[50.4, 'ENTER'], [51.45, 'THE']], 52.5, 58.8, [12.6, 21.0, 24.15, 52.5]);

export const Neon = {Short: SHORT.Comp, Long: LONG.Comp};
export const NEON_MS = {Short: Math.round(SHORT.total * 1000), Long: Math.round(LONG.total * 1000)};
