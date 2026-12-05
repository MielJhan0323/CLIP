// Aspire × IShowSpeed — batch 1 (2026-12-05). Source times from src/plans/data/aspire_speed.words.json (small.en).
import TW from '../../plans/data/aspire_speed.words.json';
import {BL, G, PK, RD, Y, makeAsp} from './aspire';

const tw = TW as {text: string; startMs: number; endMs: number}[];
const E = 0.42, S = 0.56, C = 0.45; // C = Speed close-up // Emma close-up / Speed shots (x centre of the 9:16 crop)

// 1) "$20 Google AdSense paycheck" — he streamed in secret, mom found out, he moved to his dad's, "my mom is the reason why I'm me"
const MOM: [number, number][] = [[908.3, 911.4], [867.7, 869.2], [870.1, 880.95], [883.8, 895.5], [903.2, 919.4], [928.5, 935.0], [942.1, 944.0]];
let o = 0; const mo = MOM.map(([a, b]) => { const r = o; o += (b - a) * 1000; return r; });
export const ASP_MOM = makeAsp({title: 'Speed Showed His Mom His [$20 AdSense] {Paycheck}', segs: MOM,
  shots: [[859.98, 0.488, 0.318, 0.248], [869.41, 0.443, 0.416, 0.294], [873.58, 0.48, 0.379, 0.241], [876.04, 0.468, 0.355, 0.227], [882.63, 0.443, 0.48, 0.516],
    [893.81, 0.45, 0.33, 0.25], [894.94, 0.484, 0.336, 0.302], [909.78, 0.485, 0.455, 0.5], [921.71, 0.513, 0.295, 0.307], [924.13, 0.473, 0.454, 0.506],
    [928.34, 0.472, 0.336, 0.324], [940.94, 0.431, 0.486, 0.389]],
  keys: {MOM: Y, $20: G, ADSENSE: G, PAYCHECK: G, SECRET: RD, INTERNET: BL, SCARED: RD, DETROIT: Y, DAD: Y, LOVE: PK, CAREER: G, REASON: Y, PARENTS: Y},
  tags: [[300, '$20 PAYCHECK', G], [mo[2] + 3900, 'KEPT IT SECRET', RD], [mo[3] + 400, 'MOM FOUND OUT', Y], [mo[4] + 13700, 'MOVED TO DAD\'S', BL], [mo[5] + 5700, 'SHE MADE MY CAREER', PK]],
  flashes: [[1700, G], [mo[2] + 3900, RD], [mo[3] + 400, Y], [mo[4] + 13700, BL], [mo[5] + 5700, PK]], leaks: [mo[1], mo[3], mo[3] + 10010, mo[4] + 6580, mo[5], mo[6]], punch: [[mo[6], mo[6] + 1900]],
  outline: {dir: 'aspire/fx/mom', n: 66, until: 1900, behind: '$20', color: G},
  // b-roll of past Speed — all from the episode itself (brief: episode footage only)
  cards: [[4700, 3000, 399.3, 'THE EARLY DAYS'], [11200, 2400, 396.3], [16000, 2600, 228.3], [40600, 2700, 232.3]],
  money: [33300, 2400, '$20.00', 'ADSENSE'],
  sfx: [[1650, 'Cha-Ching_ Money SOUND ( HD ) THE LUCKY SOUND(1080P_HD).mp4', 0.3]], music: 'interstellar-piano.mp3'}, tw);

// 2) Lonely with millions watching: "You go back to your hotel room and it's just me… I'm a human"
export const ASP_LONELY = makeAsp({title: 'Speed On Feeling [Lonely] With {Millions} Watching', segs: [[1151.2, 1180.45]],
  xs: [[1150, 0.3], [1153.4, E], [1156.41, S], [1167.88, E], [1169.71, S], [1173.59, C], [1178.22, S]],
  keys: {LONELY: BL, MILLIONS: Y, INDONESIA: G, HOTEL: Y, MIRROR: PK, HUMAN: RD, NATURAL: G, EVERYBODY: Y, EMOTIONS: BL},
  tags: [[6900, 'MILLIONS WATCHING', Y], [15300, 'HOTEL ROOM', BL], [21500, "I'M A HUMAN", RD]],
  flashes: [[16100, BL], [21500, RD]], punch: [[17300, 20300]], music: 'experience-einaudi.mp3', snow: true}, tw);

// 3) A million subs in one week at 16 — "I need to do a backflip" — Emma: "Shut up. Really?"
export const ASP_MILLION = makeAsp({title: 'Speed Hit [1 Million] Subs In {One Week}', segs: [[1998.2, 2024.7]],
  xs: [[1990, E], [2001.12, S], [2003.13, 0.5], [2007.26, S], [2008.76, 0.75], [2012.76, E], [2017.14, S], [2018.56, E], [2021.98, 0.3]],
  keys: {MILLION: G, SUBSCRIBERS: G, WEEK: Y, '16': Y, CRAZY: RD, FAST: BL, BACKFLIP: PK, '300': Y, ',000': Y, SHUT: RD, UP: RD, REALLY: Y},
  tags: [[9000, 'ONE WEEK', Y], [19200, 'NEEDS A BACKFLIP', PK], [24300, 'SHUT UP', RD]],
  flashes: [[9000, G], [24300, RD]], leaks: [4900], punch: [[19200, 20800]],
  sfx: [[10400, 'Sheeeeeesh.MP3', 0.3], [19300, 'WEEEEE - Sound - SR.mp3', 0.3]], music: 'joyful-chess-guide.mp3', snow: true}, tw);

export const AspMom = ASP_MOM.Comp, AspLonely = ASP_LONELY.Comp, AspMillion = ASP_MILLION.Comp;
