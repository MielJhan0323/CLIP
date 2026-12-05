// Aspire × IShowSpeed — batch 1 (2026-12-05). Source times from src/plans/data/aspire_speed.words.json (small.en).
import TW from '../../plans/data/aspire_speed.words.json';
import {BL, G, PK, RD, Y, makeAsp} from './aspire';

const tw = TW as {text: string; startMs: number; endMs: number}[];
const E = 0.42, S = 0.56, C = 0.45; // C = Speed close-up // Emma close-up / Speed shots (x centre of the 9:16 crop)

// 1) "$20 Google AdSense paycheck" — he streamed in secret, mom found out, he moved to his dad's, "my mom is the reason why I'm me"
const MOM: [number, number][] = [[908.3, 911.4], [867.7, 869.2], [870.1, 880.95], [883.8, 895.5], [903.2, 919.4], [928.5, 935.0], [942.1, 944.0]];
let o = 0; const mo = MOM.map(([a, b]) => { const r = o; o += (b - a) * 1000; return r; });
export const ASP_MOM = makeAsp({title: 'Speed Showed His Mom His [$20 AdSense] {Paycheck}', hook: "His first YouTube paycheck was [how much]?", segs: MOM,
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

// shots with no face (b-roll) get a near-full-width centre crop
const fx = (l: [number, number | null, number | null, number | null][]) => l.map(([t, cx, cy, fh]) => (cx == null ? [t, 0.5, 0.5, 0.5] : [t, cx, cy, fh]) as [number, number, number, number]);

// 2) Lonely with millions watching: "You go back to your hotel room and it's just me… I'm a human"
export const ASP_LONELY = makeAsp({title: 'Speed On Feeling [Lonely] With {Millions} Watching', hook: "Millions watching… and still [alone]?", segs: [[1156.5, 1180.45]],
  shots: fx([[1156.49, 0.481, 0.312, 0.32], [1167.88, 0.424, 0.324, 0.246], [1169.71, 0.443, 0.35, 0.317], [1173.59, 0.435, 0.449, 0.502], [1178.22, 0.487, 0.319, 0.328]]),
  keys: {LONELY: BL, MILLIONS: Y, INDONESIA: G, HOTEL: Y, MIRROR: PK, HUMAN: RD, NATURAL: G, EVERYBODY: Y, EMOTIONS: BL},
  tags: [[5200, 'INDONESIA', G], [9900, 'HOTEL ROOM', BL], [16400, "I'M A HUMAN", RD]],
  outline: {dir: 'aspire/fx/lonely', n: 66, until: 1900, behind: 'ALONE', color: BL, size: 250},
  cards: [[5100, 2600, 681.3, 'INDONESIA'], [7900, 1900, 1865.3]], // episode b-roll: his Indonesia stream crowd, a night street crowd
  flashes: [[9900, BL], [16400, RD]], punch: [[11000, 13600]], music: 'experience-einaudi.mp3'}, tw);

// 3) A million subs in one week at 16 — "I need to do a backflip" — Emma: "Shut up. Really?"
export const ASP_MILLION = makeAsp({title: 'Speed Hit [1 Million] Subs In {One Week}', hook: "1 million subs in [how long]?", segs: [[2001.1, 2024.7]],
  shots: fx([[2001.08, null, null, null], [2001.12, 0.461, 0.421, 0.249], [2003.13, 0.58, 0.441, 0.363], [2007.26, 0.493, 0.331, 0.339], [2008.76, 0.699, 0.376, 0.131], [2012.76, 0.323, 0.344, 0.208], [2017.14, 0.508, 0.364, 0.321], [2018.56, 0.334, 0.366, 0.204], [2021.98, 0.713, 0.372, 0.124]]),
  keys: {MILLION: G, SUBSCRIBERS: G, WEEK: Y, '16': Y, CRAZY: RD, FAST: BL, BACKFLIP: PK, '300': Y, ',000': Y, SHUT: RD, UP: RD, REALLY: Y},
  tags: [[6700, 'ONE WEEK', Y], [17000, 'NEEDS A BACKFLIP', PK], [21300, 'SHUT UP', RD]],
  outline: {dir: 'aspire/fx/million', n: 66, until: 1900, behind: '1M', color: G},
  cards: [[11900, 2500, 228.3]], // episode b-roll: an old stream while he talks about 300,000 subs
  money: [18900, 2600, '1,000,000', 'SUBSCRIBERS', 'IN ONE WEEK'],
  flashes: [[6700, G], [21300, RD]], punch: [[17000, 18600]],
  sfx: [[7400, 'Sheeeeeesh.MP3', 0.3], [17100, 'WEEEEE - Sound - SR.mp3', 0.3]], music: 'joyful-chess-guide.mp3'}, tw);

// 4) Africa tour: planned 3-4 months ahead, a 15-20 person team, 3-4 cameramen; the unexpected is what people love (episode b-roll built in)
const TOUR: [number, number][] = [[648.55, 664.7], [665.3, 666.45], [680.7, 686.9], [690.7, 695.45]];
let ot = 0; const to = TOUR.map(([a, b]) => { const r = ot; ot += (b - a) * 1000; return r; });
export const ASP_TOUR = makeAsp({title: 'Speed Tours With Up To A [20-Man] {Team}', hook: "How big is Speed's [tour crew]?", segs: TOUR,
  shots: fx([[648.56, 0.434, 0.39, 0.35], [650.15, 0.516, 0.38, 0.256], [657.11, 0.53, 0.299, 0.228], [664.04, 0.677, 0.738, 0.15], [665.3, 0.5, 0.5, 0.5],
    [680.7, 0.211, 0.557, 0.15], [685.77, 0.423, 0.483, 0.367], [690.7, 0.499, 0.307, 0.328]]),
  keys: {TOURS: Y, AFRICA: G, MONTHS: Y, SECURITY: RD, CARS: BL, HOTEL: BL, '15': Y, '20': Y, TEAM: Y, PRODUCTION: PK, CAMERAMAN: BL, "CAMERAMAN'S": BL, UNEXPECTED: RD, CAREER: G},
  tags: [[3600, 'AFRICA TOUR', G], [to[1], '3-4 CAMERAMEN', BL], [to[2] + 600, 'THE UNEXPECTED', RD]],
  outline: {dir: 'aspire/fx/tour', n: 66, until: 1500, behind: 'TOUR', color: Y, size: 300},
  money: [5600, 2600, '3-4', 'MONTHS OF PLANNING', 'PER TOUR'],
  flashes: [[3600, G], [13600, Y], [to[2] + 600, RD]], leaks: [to[1], to[2], to[3]], music: 'joyful-chess-guide.mp3'}, tw);


// ---- batch 2026-12-05 (workflow run): src-second → output-ms helper
const atOf = (segs: [number, number][]) => (src: number) => { let acc = 0; for (const [a, b] of segs) { if (src >= a && src <= b) return acc + (src - a) * 1000; acc += (b - a) * 1000; } return acc; };

// 5) $250,000 if a fan finds him
const CASH: [number, number][] = [[296.26, 304.0], [287.82, 295.95], [311.52, 315.2]]; const ca = atOf(CASH);
export const ASP_CASH = makeAsp({title: 'Speed Paid [$250,000] To Whoever {Found Him}', hook: "Find Speed, win [how much]?", segs: CASH,
  shots: fx([[296.25, null, null, null], [296.38, 0.465, 0.383, 0.261], [298.67, 0.443, 0.398, 0.304], [300.17, 0.458, 0.347, 0.257], [303.85, 0.478, 0.319, 0.246],
    [287.83, 0.449, 0.325, 0.243], [288.04, 0.462, 0.37, 0.297], [295.0, 0.388, 0.392, 0.306], [311.52, 0.482, 0.331, 0.296], [315.11, 0.51, 0.393, 0.459]]),
  keys: {'$250': G, ',000': G, FINDS: Y, FIND: Y, CLUES: BL, CHAT: PK, DECIDE: Y, FANS: Y},
  outline: {dir: 'aspire/fx/cash', n: 66, until: 1900, behind: '$250K', color: G, size: 230},
  money: [ca(300.94) - 200, 2600, '$250,000', 'IF A FAN FINDS HIM', 'LIVE STREAM'],
  cards: [[ca(311.7), 3000, 1865.3]],
  tags: [[ca(303.14), 'HE GAVE CLUES', BL], [ca(291.12), 'CHAT DECIDES', PK]],
  flashes: [[ca(300.94), G], [ca(312.56), Y]], leaks: [ca(287.82), ca(311.52)],
  sfx: [[ca(301.0), 'Cha-Ching_ Money SOUND ( HD ) THE LUCKY SOUND(1080P_HD).mp4', 0.3]], music: 'joyful-chess-guide.mp3'}, tw);

// 6) kicked out of school at 16
const SCHOOL: [number, number][] = [[337.4, 355.2]]; const sc = atOf(SCHOOL);
export const ASP_SCHOOL = makeAsp({title: 'Speed Got [Kicked Out] Of School {At 16}', hook: "What happened to Speed at [school]?", segs: SCHOOL,
  shots: fx([[337.42, 0.469, 0.32, 0.244], [339.01, 0.457, 0.362, 0.242], [347.6, 0.462, 0.315, 0.235], [349.47, 0.454, 0.356, 0.234]]),
  keys: {SCHOOL: Y, '16': Y, KICKED: RD, OUT: RD, FAMOUS: G, REGULAR: BL, ISOLATED: BL, NOBODY: RD, FRIENDS: PK},
  outline: {dir: 'aspire/fx/school', n: 66, until: 1500, behind: '16', color: Y},
  money: [sc(343.6), 2400, 'KICKED OUT', 'BACK TO SCHOOL AT 16', 'WHILE STREAMING'],
  cards: [[sc(349.4), 2600, 399.3]],
  tags: [[sc(340.82), 'KICKED OUT', RD], [sc(349.72), 'ISOLATED', BL], [sc(353.56), 'JUST WANTED FRIENDS', PK]],
  flashes: [[sc(340.82), RD], [sc(353.56), PK]], punch: [[sc(349.4), sc(351.5)]], music: 'experience-einaudi.mp3'}, tw);

// 7) longest break in his whole career: one month (since 13)
const BREAK: [number, number][] = [[488.58, 496.1], [399.46, 411.0]]; const br = atOf(BREAK);
export const ASP_BREAK = makeAsp({title: 'Speed\'s Longest Break Ever Was [1 Month] {Since 13}', hook: "When did Speed last take a [break]?", segs: BREAK,
  shots: fx([[488.57, 0.464, 0.388, 0.303], [494.66, 0.47, 0.374, 0.231], [399.44, 0.79, 0.235, 0.269], [404.53, 0.484, 0.335, 0.3], [409.03, 0.485, 0.346, 0.246], [410.66, 0.495, 0.332, 0.304]]),
  keys: {MONTH: Y, '13': Y, CRAZY: RD, DISCIPLINED: G, EVERY: Y, DAY: Y, SETUP: BL, STREAM: PK, LONGEST: RD},
  outline: {dir: 'aspire/fx/break', n: 66, until: 1900, behind: '1 MO', color: Y, size: 300},
  money: [br(493.0), 2600, '1 MONTH', 'LONGEST BREAK EVER', 'STREAMING SINCE 13'],
  cards: [[br(406.3), 2600, 396.3]],
  tags: [[br(495.52), 'THAT IS CRAZY', RD], [br(400.0), 'DISCIPLINE', G], [br(409.64), 'STILL STREAMED', BL]],
  flashes: [[br(495.52), RD], [br(400.0), G]], leaks: [br(399.46)], music: 'joyful-chess-guide.mp3'}, tw);

// 8) Europe at 19: hundreds of thousands outside
const CROWDS: [number, number][] = [[529.38, 546.6]]; const cr = atOf(CROWDS);
export const ASP_CROWDS = makeAsp({title: 'Speed Realized He Was Famous [At 19] In {Europe}', hook: "When did Speed know he was [famous]?", segs: CROWDS,
  shots: fx([[529.36, 0.466, 0.339, 0.307], [534.08, 0.303, 0.454, 0.21], [538.5, 0.403, 0.428, 0.268], [545.34, 0.499, 0.45, 0.51]]),
  keys: {'19': Y, EUROPE: BL, IMPACTING: G, CROWDS: Y, FAN: PK, HUNDREDS: Y, THOUSANDS: Y, OUTSIDE: G, SOMETHING: RD},
  outline: {dir: 'aspire/fx/crowds', n: 66, until: 1900, behind: 'EUROPE', color: BL, size: 200},
  money: [cr(541.7), 2700, '100,000s', 'PEOPLE OUTSIDE', 'WHILE HE STREAMED'],
  cards: [[cr(537.04), 2600, 1865.3], [cr(544.48), 2000, 681.3]],
  tags: [[cr(534.58), 'EUROPE AT 19', BL], [cr(545.66), 'I HAVE SOMETHING HERE', RD]],
  flashes: [[cr(542.1), Y], [cr(545.66), RD]], punch: [[cr(544.48), cr(546.6)]], music: 'joyful-chess-guide.mp3'}, tw);

// 9) close to 200M followers — why fans feel so connected
const FANS: [number, number][] = [[212.2, 217.95], [219.04, 236.6]]; const fa = atOf(FANS);
export const ASP_FANS = makeAsp({title: 'How Speed Built [200 Million] {Followers}', hook: "How do you reach [200 million]?", segs: FANS,
  shots: fx([[212.21, 0.453, 0.257, 0.241], [219.05, 0.455, 0.285, 0.244], [223.93, 0.691, 0.38, 0.131], [225.77, 0.454, 0.314, 0.345], [227.77, 0.222, 0.736, 0.156],
    [230.65, 0.186, 0.739, 0.148], [232.4, 0.587, 0.371, 0.304], [235.4, 0.465, 0.292, 0.283]]),
  keys: {'200': G, MILLION: G, CONNECTED: PK, YOUNG: Y, NATURAL: G, '13': Y, STREAMING: BL, CAMERA: BL},
  outline: {dir: 'aspire/fx/fans', n: 66, until: 1900, behind: '200M', color: G, size: 300},
  money: [fa(219.6), 2600, '~200M', 'FOLLOWERS + SUBSCRIBERS', 'ACROSS ALL PLATFORMS'],
  cards: [[fa(231.0), 2400, 399.3]],
  tags: [[fa(224.28), 'STARTED YOUNG', Y], [fa(231.0), 'STREAMING SINCE 13', BL]],
  flashes: [[fa(213.04), G], [fa(231.0), Y]], leaks: [fa(219.04)], music: 'experience-einaudi.mp3'}, tw);

export const AspMom = ASP_MOM.Comp, AspLonely = ASP_LONELY.Comp, AspMillion = ASP_MILLION.Comp, AspTour = ASP_TOUR.Comp,
  AspCash = ASP_CASH.Comp, AspSchool = ASP_SCHOOL.Comp, AspBreak = ASP_BREAK.Comp, AspCrowds = ASP_CROWDS.Comp, AspFans = ASP_FANS.Comp;
