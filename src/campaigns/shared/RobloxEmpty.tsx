// 12-31 Roblox "feels so empty" trailer (16:9). Refs: "Why do I feel so empty" (black screen, stacked words pop in, white + orange)
// and tiktok_hd "SOON..." (one big word in the middle, colour-inverted over glowing gameplay cut on the beat).
// Intro = ElevenLabs voice with echo; the last word "PLAY" becomes the centre word for the whole gameplay edit.
// Song: ROCK THAT BODY anime mix, 142 bpm, cuts every 2 beats (baked into public/rt/base.mp4 with the glow).
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {loadFont} from '@remotion/fonts';
loadFont({family: 'AntonRT', url: staticFile('fonts/anton-400-normal.woff2'), weight: '400'});
loadFont({family: 'LuckiestRT', url: staticFile('fonts/luckiestguy/LuckiestGuy-Regular.ttf'), weight: '400'});

export const RT_FPS = 60;
const PLAY_AT = 4.62; // "play" spoken in the voice line
const BASE = 20.0; // gameplay length (song 12.30 -> 32.30)
const SONG_FROM = 12.30; // 12-31 user: the drop = the first high-pitched "Rock ya body, come on, rock ya body" (12.44 s)
const FADE = 1.4; // 12-31 user: fade slowly into the gameplay and the song (no sudden cut) // gameplay length
export const RT_TOTAL = PLAY_AT + BASE;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const OR = '#e8541e';

// [spoken s, text, size px, colour, card]
const WORDS: [number, string, number, string, number][] = [
  [0.68, 'WHY', 300, '#f3eee4', 0], [1.36, 'does', 120, '#f3eee4', 0], [1.54, 'ROBLOX', 250, OR, 0],
  [2.12, 'feel', 120, '#f3eee4', 0], [2.34, 'SO', 210, OR, 0], [2.62, 'EMPTY', 330, OR, 0], [3.04, 'now?', 130, '#f3eee4', 0],
  [3.96, "there's", 150, '#f3eee4', 1], [4.18, 'NOTHING', 300, OR, 1], [4.34, 'to', 130, '#f3eee4', 1],
];

const Word: React.FC<{t: number; text: string; size: number; col: string; now: number}> = ({t, text, size, col, now}) => {
  const e = now - t;
  if (e < 0) return null;
  const sc = interpolate(e, [0, 0.12], [1.35, 1], {...clamp, easing: Easing.out(Easing.back(2))});
  const op = interpolate(e, [0, 0.05], [0, 1], clamp);
  return <div style={{fontFamily: 'AntonRT', fontSize: size, lineHeight: 0.92, color: col, opacity: op, transform: `scale(${sc})`,
    textTransform: 'none', letterSpacing: 2, textShadow: '0 6px 30px rgba(0,0,0,.6)'}}>{text}</div>;
};

const Comp: React.FC = () => {
  const f = useCurrentFrame(); const now = f / RT_FPS;
  const card = now < 3.7 ? 0 : 1;
  const g = now - PLAY_AT;
  // PLAY: slams in on the word, then sits in the middle the whole edit (difference blend = inverted colours)
  const pSc = interpolate(g, [0, 0.14], [1.5, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return <AbsoluteFill style={{background: '#000'}}>
    <Audio src={staticFile('rt/voice_echo.wav')} volume={1} />
    <Sequence from={Math.round(PLAY_AT * RT_FPS)}>
      <Audio src={staticFile('rt/song.mp3')} startFrom={Math.round(SONG_FROM * RT_FPS)} volume={(fr) => interpolate(fr / RT_FPS, [0, 0.35, BASE - 0.8, BASE], [0.25, 0.85, 0.85, 0], {...clamp, easing: Easing.inOut(Easing.quad)})} />
      <AbsoluteFill style={{opacity: interpolate(g, [0, FADE], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)})}}><OffthreadVideo src={staticFile('rt/base.mp4')} muted /></AbsoluteFill>
    </Sequence>
    {/* 12-31 user: the turn-your-phone animation sits at the side while the intro words pop up (not its own segment) */}
    {g < 0.4 && <div style={{position: 'absolute', left: 150, top: 220, height: 1000, width: 562, opacity: interpolate(g, [0, 0.4], [1, 0], clamp)}}>
      <OffthreadVideo src={staticFile('rt/rotate.mp4')} muted style={{width: '100%', height: '100%'}} />
    </div>}
    {g < 0 && <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: 6}}>
      {WORDS.filter((w) => w[4] === card).map((w) => <Word key={w[1]} t={w[0]} text={w[1]} size={w[2]} col={w[3]} now={now} />)}
    </AbsoluteFill>}
    {g >= 0 && <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', mixBlendMode: 'difference'}}>
      <div style={{fontFamily: 'LuckiestRT', fontSize: 560, color: '#fff', letterSpacing: 10, transform: `scale(${pSc})`, lineHeight: 1}}>PLAY</div>
    </AbsoluteFill>}
  </AbsoluteFill>;
};
export const RobloxEmpty = Comp;
