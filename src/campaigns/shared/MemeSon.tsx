import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
// 12-28 user: chat screenshot + white caption block on top + lullaby bg + "son" meme with a red arrow at the pfp
export const MEME_SON_S = 8;
const TOP = 330, CW = 1080, CH = Math.round(370 * 1080 / 356); // chat scaled to full width
const PFP = {x: 31 * 1080 / 356, y: TOP + 345 * 1080 / 356}; // grey avatar centre
export const MemeSon: React.FC = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const t = f / fps;
  const SON = 2.4;
  const pop = spring({frame: f - SON * fps, fps, config: {damping: 12, stiffness: 220, mass: 0.7}});
  const ar = spring({frame: f - (SON + 0.35) * fps, fps, config: {damping: 14, stiffness: 180, mass: 0.9}});
  const zoom = interpolate(t, [0, MEME_SON_S], [1, 1.05], clamp);
  const flash = interpolate(t, [SON, SON + 0.12], [0.9, 0], clamp);
  return <AbsoluteFill style={{background: '#0d1a17'}}>
    <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: `${PFP.x}px ${PFP.y}px`}}>
      <Img src={staticFile('meme/chat.png')} style={{position: 'absolute', left: 0, top: TOP, width: CW, height: CH}} />
      {t >= SON && <Img src={staticFile('meme/son.png')} style={{position: 'absolute', left: 300, top: TOP + CH + 40, width: 700,
        transform: `scale(${pop}) rotate(${(1 - pop) * -8}deg)`, borderRadius: 18, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}} />}
      {t >= SON + 0.35 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {(() => { const x0 = 330, y0 = TOP + CH + 160, x1 = PFP.x + 60, y1 = PFP.y + 40;
          const xe = x0 + (x1 - x0) * ar, ye = y0 + (y1 - y0) * ar; const a = Math.atan2(ye - y0, xe - x0);
          return <g stroke="#ff1f1f" strokeWidth={18} strokeLinecap="round" fill="#ff1f1f" style={{filter: 'drop-shadow(0 4px 0 rgba(0,0,0,.6))'}}>
            <line x1={x0} y1={y0} x2={xe} y2={ye} />
            <polygon stroke="none" points={`${xe},${ye} ${xe - 70 * Math.cos(a - 0.45)},${ye - 70 * Math.sin(a - 0.45)} ${xe - 70 * Math.cos(a + 0.45)},${ye - 70 * Math.sin(a + 0.45)}`} />
          </g>; })()}
      </svg>}
    </AbsoluteFill>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: TOP, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 70px 0'}}>
      <div style={{fontFamily: 'Montserrat', fontWeight: 800, fontSize: 64, lineHeight: 1.15, color: '#000', textAlign: 'center'}}>when bro asks what game to play and he says Steal A Crate</div>
    </div>
    <AbsoluteFill style={{background: '#fff', opacity: flash}} />
    <Audio src={staticFile('music/jorho-lullaby.mp3')} volume={(fr) => 0.6 * interpolate(fr / fps, [MEME_SON_S - 0.6, MEME_SON_S], [1, 0], clamp)} />
    <Sequence from={Math.round(SON * fps)}><Audio src={staticFile('sfx/user-vine-boom.mp3')} volume={0.8} /></Sequence>
  </AbsoluteFill>;
};
