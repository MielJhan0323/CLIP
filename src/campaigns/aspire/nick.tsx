// Aspire with Emma Grede × Nick Cannon episode (12-23). Source = episode cold open (public/aspire/nick/teaser.mp4, ep 0–100 s).
// Same template as the Speed batch (aspire.tsx): outline intro, colour captions, *tags*, flashes, light leaks, Aspire logo always on.
import TW from './nick_teaser.words.json';
import {G, PK, RD, Y, BL, makeAsp} from './aspire';

const tw = TW as {text: string; startMs: number; endMs: number}[];
const SRC = 'aspire/nick/teaser.mp4';
// "How amazing would it be for all the mothers of my children to make more money than me?" → class joke → "I want to test it… help my baby mamas become billionaires"
const MAMAS: [number, number][] = [[0.0, 15.4], [84.6, 95.4]];
export const ASP_NICK_MAMAS = makeAsp({src: SRC, title: 'Nick Cannon Wants His Kids\' Moms To Make [More Money] Than {Him}', hook: 'Should they out-earn [him]?', segs: MAMAS,
  shots: [[0.0, 0.521, 0.265, 0.259], [3.8, 0.492, 0.278, 0.271], [5.42, 0.493, 0.431, 0.411], [7.51, 0.74, 0.27, 0.13], [9.55, 0.496, 0.37, 0.289], [10.76, 0.498, 0.306, 0.263],
    [84.0, 0.514, 0.308, 0.258], [84.67, 0.74, 0.27, 0.13], [87.96, 0.509, 0.357, 0.296], [91.84, 0.8, 0.27, 0.13]],
  keys: {MONEY: G, MOTHERS: PK, CHILDREN: PK, CLASS: Y, TEACH: Y, GRADUATE: Y, BILLIONAIRES: G, TEST: RD, NICK: BL, CANNON: BL, MAMAS: PK},
  outline: {dir: 'aspire/fx/nick', n: 66, until: 1900, behind: 'MORE $', color: G, size: 260},
  tags: [[4300, 'MORE MONEY THAN ME?', G], [9600, 'DO YOU HAVE A CLASS?', Y], [15480, 'I WANT TO TEST IT', RD], [24200, 'BILLIONAIRES', G]],
  flashes: [[4300, G], [15480, RD], [24200, G]], leaks: [15400], punch: [[24200, 26100]],
  sfx: [[24150, 'Cha-Ching_ Money SOUND ( HD ) THE LUCKY SOUND(1080P_HD).mp4', 0.3]], music: 'experience-einaudi.mp3'}, tw);

export const AspNickMamas = ASP_NICK_MAMAS.Comp;
