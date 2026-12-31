// 12-31 user voiceover video (Neon Arena dev story, 1080x1920): cleaned voice (demucs vocals + denoise/EQ/compression) over
// the original music, echo on the last "playing", echo rings out before "Yep, that's me", full length, PhraseCaps subtitles (cyan/white/yellow).
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {PhraseCaps, buildPhrases, PW} from './PhraseCaps';
import WORDS from './v1231.words.json';
loadFont({family: 'LemonMilk', url: staticFile('fonts/LEMONMILK-Bold.otf'), weight: '700'});
export const V1231_TOTAL = 54.1;
const PH = buildPhrases(WORDS as PW[], V1231_TOTAL, 3);
const Comp: React.FC = () => {
  const o = useCurrentFrame() / 30;
  return <AbsoluteFill style={{background: '#000'}}>
    <OffthreadVideo src={staticFile('v1231/src.mov')} muted />
    <Audio src={staticFile('v1231/mix.wav')} />
    <PhraseCaps phrases={PH} o={o} top={1180} size={70} keys={{'NEON': 0, 'ARENA': 0, 'ROBLOX': 2, 'PLAYING': 2, 'ME': 2}} />
  </AbsoluteFill>;
};
export const Vid1231 = Comp;
