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

const mk = (base: string, beats: number[], musicFrom: number, words: [number, string][], logoAt: number, total: number, flashes: number[], intro?: string,
  opt: {music?: string; beat?: number; hold?: [number, number, number]} = {}) => {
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
    const w = words.find(([t]) => o >= t && o < t + 2 * BT);
    // long white transition (portal jump -> drop): ramp in, hold white over the song's bass gap, snap out on the drop
    const hw = opt.hold ? interpolate(o, [opt.hold[0], opt.hold[1], opt.hold[2], opt.hold[2] + 0.25], [0, 1, 1, 0], clamp) : 0;
    const lg = o >= logoAt;
    return <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${pk * (intro ? interpolate(o, [0, 0.3], [1.15, 1], clamp) : 1)})`, filter: intro && o < 0.3 ? `blur(${interpolate(o, [0, 0.3], [18, 0], clamp)}px)` : 'none'}}>
        <Sequence durationInFrames={Math.round(logoAt * FPS)}><OffthreadVideo src={staticFile(base)} volume={0.55} /></Sequence>
      </AbsoluteFill>
      {intro && o < 1.9 && (() => { const e = o; const rv = interpolate(e, [0.1, 0.45], [0, 1], clamp); const op = interpolate(e, [0.08, 0.2, 1.6, 1.85], [0, 1, 1, 0], clamp);
        const jit = rv < 1 ? Math.sin(e * 90) * 14 * (1 - rv) : 0;
        const mask = rv < 1 ? `repeating-linear-gradient(180deg, #000 0 ${3 + rv * 9}px, transparent ${3 + rv * 9}px 12px)` : 'none';
        return <AbsoluteFill style={{alignItems: 'center', opacity: op}}>
          <div style={{position: 'absolute', top: 640, fontFamily: 'Montserrat', fontWeight: 800, fontSize: 250, color: '#fff', opacity: 0.12, letterSpacing: 10, transform: `translateX(${interpolate(e, [0, 1.9], [40, -40])}px)`}}>NEON</div>
          <div style={{position: 'absolute', top: 700, fontFamily: 'Montserrat', fontWeight: 800, fontSize: 92, color: '#fff', transform: `translateX(${jit}px)`,
            WebkitMaskImage: mask, maskImage: mask, textShadow: '0 4px 10px rgba(0,0,0,.6), 0 0 2px rgba(0,0,0,.8)'}}>{intro}</div></AbsoluteFill>; })()}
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
      {Math.max(fl, hw) > 0 && <AbsoluteFill style={{background: '#fff', opacity: Math.max(fl, hw)}} />}
      <Audio src={staticFile(`music/${opt.music ?? 'eclipser.mp3'}`)} startFrom={Math.round(musicFrom * FPS)} volume={(fr) => 0.9 * interpolate(fr / FPS, [total - 0.8, total], [1, 0], clamp)} />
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
const SHORT = mk('neon/base_short3.mp4', SH3_B, 16.40, [[T3(16), 'ENTER'], [T3(17), 'THE']], T3(18), T3(18) + 4 * BB, [T3(7), T3(18)], 'Best Roblox Game?',
  {music: 'bia-we-on-go.mp3', beat: BB, hold: [11.85, 12.3, 13.77]});
const LG_B = [...Array(10).fill(4), 6, ...Array(10).fill(3), ...Array(6).fill(2), 8, 2, 2];
const LONG = mk('neon/base_long.mp4', LG_B, 0, [[50.4, 'ENTER'], [51.45, 'THE']], 52.5, 58.8, [21.0, 24.15, 52.5]);

export const Neon = {Short: SHORT.Comp, Long: LONG.Comp};
export const NEON_MS = {Short: Math.round(SHORT.total * 1000), Long: Math.round(LONG.total * 1000)};
