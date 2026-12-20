// CapCut-style / anti-AI editing constants (user rules 12-20, vault/02 Style Guide/CapCut anti-AI Remotion rules.md)
import {spring} from 'remotion';

export const SPRING = {
  POP: {damping: 12, stiffness: 220, mass: 0.7}, // captions, stickers, callouts
  PUNCH: {damping: 16, stiffness: 260, mass: 0.8}, // camera punch-ins, B-roll slams
  SLIDE: {damping: 14, stiffness: 180, mass: 0.9}, // lower thirds, side reveals
} as const;

// spring value 0→1 starting `delay` frames after 0; frame-driven only
export const pop = (frame: number, fps: number, cfg: keyof typeof SPRING = 'POP', delay = 0) =>
  spring({frame: frame - delay, fps, config: SPRING[cfg]});

// never repeat the same punch scale twice in a row
export const PUNCH_SCALES = [1.06, 1.11, 1.15, 1.08];

export const SAFE = {top: 180, bottom: 380, right: 140, left: 60, captionCenterY: 1230 /* ≈ 64 % of 1920 */};

export const COLORS = {white: '#FFFFFF', yellow: '#FFD600', green: '#00FF66', stroke: '#000000'};

export const CAPTION = {
  fontFamily: 'Montserrat',
  fontWeight: 900,
  fontSize: 84,
  WebkitTextStroke: '6px #000000',
  paintOrder: 'stroke fill',
  textShadow: '0 6px 0 rgba(0,0,0,0.85)',
  textTransform: 'uppercase',
} as const;

// SFX levels: dialogue 1.0, SFX 0.18–0.30, music 0.08–0.12
export const LEVELS = {sfxMin: 0.18, sfxMax: 0.3, musicMin: 0.08, musicMax: 0.12};

// frames to lead a visual before the emphasised word lands
export const ANTICIPATE = 2;
