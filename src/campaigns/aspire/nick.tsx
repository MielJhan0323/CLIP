// Aspire with Emma Grede × Nick Cannon episode (12-23). Source = episode cold open (public/aspire/nick/teaser.mp4, ep 0–100 s).
// Same template as the Speed batch (aspire.tsx): colour captions, Aspire logo always on.
import TW from './nick_teaser.words.json';
import WM from './nick_mariah.words.json';
import WH from './nick_headache.words.json';
import WG from './nick_goal.words.json';
import WE from './nick_energy.words.json';
import W4 from './nick_fouram.words.json';
import WB from './nick_bedroom.words.json';
import WO from './nick_owned.words.json';
import WD from './nick_daughter.words.json';
import WMI from './nick_million.words.json';
import WH1 from './nick_hundred.words.json';
import WF from './nick_fearless.words.json';
import WBO from './nick_boss.words.json';
import WAG from './nick_agt.words.json';
import WKR from './nick_kris.words.json';
import WHA from './nick_happy.words.json';
import WD2 from './nick_daughter2.words.json';
import WRO from './nick_rolls.words.json';
import WLO from './nick_loyal.words.json';
import {G, PK, RD, Y, BL, makeAsp} from './aspire';

const tw = TW as {text: string; startMs: number; endMs: number}[];
const SRC = 'aspire/nick/teaser.mp4';
// "How amazing would it be for all the mothers of my children to make more money than me?" → class joke → "I want to test it… help my baby mamas become billionaires"
const MAMAS: [number, number][] = [[0.0, 15.4], [84.6, 95.4]];
export const ASP_NICK_MAMAS = makeAsp({src: SRC, title: 'Nick Cannon Wants His Kids\' Moms To Make [More Money] Than {Him}', segs: MAMAS,
  shots: [[0.0, 0.521, 0.265, 0.259], [3.8, 0.492, 0.278, 0.271], [5.42, 0.493, 0.431, 0.411], [7.51, 0.74, 0.27, 0.13], [9.55, 0.496, 0.37, 0.289], [10.76, 0.498, 0.306, 0.263],
    [84.0, 0.514, 0.308, 0.258], [84.67, 0.74, 0.27, 0.13], [87.96, 0.509, 0.357, 0.296], [91.84, 0.8, 0.27, 0.13]],
  keys: {MONEY: G, MOTHERS: PK, CHILDREN: PK, CLASS: Y, TEACH: Y, GRADUATE: Y, BILLIONAIRES: G, TEST: RD, NICK: BL, CANNON: BL, MAMAS: PK},
  // user 12-23: no flashes / light leaks, no *tags* (redundant with captions); hook text only
  punch: [[24200, 26100]],
  sfx: [[24150, 'Correct Ding - Sound effect (HD)(1080P_HD).mp4', 0.25]], music: 'Investigations.mp3'}, tw);

export const AspNickMamas = ASP_NICK_MAMAS.Comp;

type W = {text: string; startMs: number; endMs: number}[];
// user 12-23 style: no flashes / light leaks / *tags*; hook text + captions + logo (outline intro removed 12-23); playful or calm music to fit the moment
export const ASP_NICK_MARIAH = makeAsp({src: 'aspire/nick/mariah.mp4', title: 'Nick Cannon Says He\'s The Breadwinner… Then Remembers [Mariah]', segs: [[0, 23.75]],
  shots: [[0.0, 0.582, 0.357, 0.269], [0.3, 0.461, 0.318, 0.259], [2.3, 0.599, 0.427, 0.431], [8.8, 0.496, 0.367, 0.363], [11.03, 0.557, 0.337, 0.302], [13.27, 0.555, 0.422, 0.477], [20.77, 0.8, 0.27, 0.13]],
  keys: {BREADWINNER: G, ALL: Y, SITUATIONS: BL, MOST: Y, THEM: Y, "WON'T": RD, MARIAH: PK, "MARIAH'S": PK, "RIGHT": PK, FORGOT: RD, "THAT": RD, ONE: RD, AMAZING: G, BALANCE: BL, JOKING: Y, EARLIER: Y, TAUGHT: PK, MUCH: PK, STUFF: PK, HANDLE: G, FINANCIALLY: G, LESSONS: Y, PEOPLE: BL, NEED: BL},
  punch: [[8300, 10000]], music: 'Sneaky_Snitch.mp3'}, WM as W);

export const ASP_NICK_HEADACHE = makeAsp({src: 'aspire/nick/headache.mp4', title: 'Nick Cannon Has 12 Kids… And Says He Needs [Parenting] {Too}', segs: [[0, 30.95]],
  shots: [[0.0, 0.441, 0.271, 0.266], [1.67, 0.587, 0.456, 0.231], [2.7, 0.443, 0.308, 0.259], [4.57, 0.595, 0.591, 0.278], [5.47, 0.47, 0.387, 0.344], [6.5, 0.26, 0.263, 0.13],
    [8.87, 0.431, 0.644, 0.469], [12.43, 0.353, 0.327, 0.237], [13.93, 0.568, 0.386, 0.469], [17.43, 0.349, 0.326, 0.233], [18.23, 0.602, 0.528, 0.354], [20.93, 0.596, 0.369, 0.269], [27.93, 0.453, 0.332, 0.25], [29.43, 0.584, 0.352, 0.3]],
  keys: {'12': G, KIDS: Y, SIX: G, MAMAS: PK, HEADACHE: RD, MOTHERS: PK, LEAD: Y, DEFAULT: BL, BOYISH: Y, JOVIAL: Y, PARENTED: RD},
  punch: [[28620, 30900]], music: 'Fluffing_a_Duck.mp3'}, WH as W);

export const ASP_NICK_GOAL = makeAsp({src: 'aspire/nick/goal.mp4', title: 'Nick Cannon Reached His Goal [Years Ago]… So What Drives Him {Now}?', segs: [[0, 29.05]],
  shots: [[0.0, 0.46, 0.327, 0.294], [7.63, 0.474, 0.319, 0.267], [9.17, 0.498, 0.343, 0.268], [10.37, 0.524, 0.405, 0.346], [14.37, 0.452, 0.33, 0.305], [17.27, 0.459, 0.325, 0.267], [18.83, 0.503, 0.457, 0.463]],
  keys: {GOAL: G, YEARS: Y, AMBITION: Y, AMBITIOUS: Y, OTHERS: PK, OPPORTUNITIES: G, BILLIONAIRE: G, HELP: BL, PEOPLE: BL, TOMORROW: BL},
  punch: [[5900, 7300], [24300, 26000]], music: 'interstellar-piano.mp3'}, WG as W);

export const AspNickMariah = ASP_NICK_MARIAH.Comp, AspNickHeadache = ASP_NICK_HEADACHE.Comp, AspNickGoal = ASP_NICK_GOAL.Comp;

// 12-23 batch 2 (minimal style: title + coloured captions + logo + music; no hook pop-up, flashes, tags or outline)
export const ASP_NICK_ENERGY = makeAsp({src: 'aspire/nick/energy.mp4', title: 'Nick Cannon: It\'s Not About [Time] Management, It\'s About {Energy}', segs: [[0, 16.8]],
  shots: [[0.0, 0.605, 0.436, 0.47], [3.83, 0.509, 0.369, 0.361], [5.0, 0.523, 0.35, 0.316]],
  keys: {TIME: Y, MANAGEMENT: BL, ENERGY: G, PASSION: PK, WHEREVER: Y, WORK: G, PROBLEM: RD, CHALLENGE: RD, ARISES: RD, FOCUS: Y, ALWAYS: BL, THINGS: PK},
  punch: [[1900, 3900]], music: 'interstellar-piano.mp3'}, WE as W);

export const ASP_NICK_FOURAM = makeAsp({src: 'aspire/nick/fouram.mp4', title: 'Nick Cannon\'s Day With 12 Kids Starts At [4 A.M.]', segs: [[0, 26.3]],
  shots: [[0.0, 0.5, 0.35, 0.3], [3.73, 0.36, 0.332, 0.227], [5.63, 0.5, 0.35, 0.3], [14.77, 0.365, 0.34, 0.224], [16.6, 0.51, 0.438, 0.415], [19.83, 0.53, 0.3, 0.3], [26.1, 0.47, 0.285, 0.269]],
  keys: {'4': Y, 'A.M': Y, EARLY: RD, FOUR: Y, SIX: Y, TIME: G, MORNING: BL, JOG: G, WORKOUT: G, MEDITATION: PK, SCHOOL: BL, DROP: BL, CAR: Y, CHILDREN: PK, SAME: RD, THREE: Y,
    DIFFERENT: RD, SCHOOLS: BL, DONUTS: PK, STARBUCKS: G, FRUIT: Y, PLATES: Y},
  punch: [[0, 1400]], music: 'Investigations.mp3'}, W4 as W);

export const ASP_NICK_BEDROOM = makeAsp({src: 'aspire/nick/bedroom.mp4', title: 'Emma Asked Nick Cannon Where He [Sleeps] With {12 Kids}', segs: [[0, 21.7]],
  shots: [[0.0, 0.524, 0.41, 0.359], [2.37, 0.6, 0.35, 0.3], [4.73, 0.446, 0.289, 0.261], [8.53, 0.5, 0.5, 0.5], [10.03, 0.5, 0.374, 0.349], [13.0, 0.62, 0.35, 0.3], [13.9, 0.468, 0.34, 0.259], [17.13, 0.492, 0.325, 0.274]],
  keys: {ROOM: Y, HOMES: BL, MASTER: PK, BEDROOM: PK, MARIAH: PK, UNDERSTAND: Y, CARVE: RD, REMOVE: RD, CONVERSATION: Y, FIVE: G, GIRLFRIENDS: PK, WIVES: RD, FOUR: G, SPACES: BL},
  punch: [[17000, 21600]], music: 'Monkeys_Spinning_Monkeys.mp3'}, WB as W);

export const AspNickEnergy = ASP_NICK_ENERGY.Comp, AspNickFouram = ASP_NICK_FOURAM.Comp, AspNickBedroom = ASP_NICK_BEDROOM.Comp;

// 12-23 batch 3: raw = no colour grade + plain white subtitles (user: remove the filter, bland subtitles, minor editing)
export const ASP_NICK_MILLION = makeAsp({raw: true, src: 'aspire/nick/million.mp4', title: 'Nick Cannon\'s Overhead Was [$1 Million] A {Month}', segs: [[0, 18.5]],
  shots: [[0.0, 0.799, 0.292, 0.131], [2.2, 0.436, 0.288, 0.254], [3.53, 0.5, 0.5, 0.5], [5.77, 0.448, 0.299, 0.248], [8.73, 0.228, 0.261, 0.122], [10.47, 0.593, 0.473, 0.478], [13.87, 0.495, 0.306, 0.265], [14.87, 0.584, 0.43, 0.464], [15.87, 0.457, 0.272, 0.259], [17.37, 0.569, 0.337, 0.296]], music: 'Investigations.mp3'}, WMI as W);

export const ASP_NICK_OWNED = makeAsp({raw: true, src: 'aspire/nick/owned.mp4', title: 'MTV Loved Nick Cannon\'s Show… But [He Owned It]', segs: [[0, 22.45]],
  shots: [[0.0, 0.46, 0.474, 0.426], [0.57, 0.538, 0.459, 0.473], [22.0, 0.474, 0.277, 0.239]], music: 'experience-einaudi.mp3'}, WO as W);

export const ASP_NICK_DAUGHTER = makeAsp({raw: true, src: 'aspire/nick/daughter.mp4', title: 'What If Nick Cannon\'s Daughter Met [A Man Like Him]?', segs: [[0, 29.6]],
  shots: [[0.0, 0.41, 0.347, 0.257], [3.17, 0.546, 0.41, 0.265], [10.05, 0.402, 0.332, 0.263], [11.55, 0.534, 0.423, 0.468], [21.18, 0.465, 0.308, 0.259], [23.92, 0.527, 0.452, 0.478], [29.38, 0.422, 0.319, 0.254]], music: 'interstellar-piano.mp3'}, WD as W);

export const AspNickMillion = ASP_NICK_MILLION.Comp, AspNickOwned = ASP_NICK_OWNED.Comp, AspNickDaughter = ASP_NICK_DAUGHTER.Comp;

// 12-24 batch 4 (raw style)
export const ASP_NICK_HUNDRED = makeAsp({raw: true, src: 'aspire/nick/hundred.mp4', title: 'Nick Cannon Says He Needs [$100 Million] A Year', segs: [[0, 29.25]],
  shots: [[0.0, 0.468, 0.302, 0.254], [8.63, 0.56, 0.3, 0.25], [12.87, 0.459, 0.306, 0.262], [17.37, 0.55, 0.32, 0.28], [23.77, 0.54, 0.32, 0.28]], music: 'Investigations.mp3'}, WH1 as W);

export const ASP_NICK_FEARLESS = makeAsp({raw: true, src: 'aspire/nick/fearless.mp4', title: 'Nick Cannon Has [Fearless] Tattooed On His Shoulder', segs: [[0, 21.45]],
  shots: [[0.0, 0.405, 0.361, 0.263], [0.13, 0.564, 0.432, 0.437], [1.43, 0.407, 0.368, 0.25], [2.93, 0.543, 0.544, 0.307], [6.9, 0.422, 0.338, 0.258], [8.4, 0.545, 0.476, 0.496], [20.73, 0.406, 0.338, 0.231]], music: 'experience-einaudi.mp3'}, WF as W);

export const ASP_NICK_BOSS = makeAsp({raw: true, src: 'aspire/nick/boss.mp4', title: 'Nick Cannon: An [Alpha Female] Is My Dream', segs: [[0, 27.4]],
  shots: [[0.0, 0.552, 0.444, 0.309], [1.17, 0.421, 0.29, 0.254], [3.07, 0.509, 0.341, 0.297], [12.6, 0.414, 0.319, 0.257], [14.53, 0.538, 0.41, 0.474], [20.27, 0.435, 0.322, 0.257], [22.53, 0.515, 0.346, 0.32]], music: 'interstellar-piano.mp3'}, WBO as W);

export const AspNickHundred = ASP_NICK_HUNDRED.Comp, AspNickFearless = ASP_NICK_FEARLESS.Comp, AspNickBoss = ASP_NICK_BOSS.Comp;

// 12-24 batch 5 (raw style)
export const ASP_NICK_AGT = makeAsp({raw: true, src: 'aspire/nick/agt.mp4', title: 'Nick Cannon Quit Being TV\'s [Highest Paid Host]', segs: [[0, 27.65]],
  shots: [[0.0, 0.558, 0.351, 0.309], [3.22, 0.516, 0.288, 0.289], [10.85, 0.539, 0.385, 0.424], [15.88, 0.482, 0.284, 0.248], [17.82, 0.531, 0.323, 0.312], [18.62, 0.424, 0.352, 0.256], [19.58, 0.532, 0.44, 0.502], [24.68, 0.261, 0.273, 0.12], [26.15, 0.401, 0.331, 0.265]], music: 'Investigations.mp3'}, WAG as W);

export const ASP_NICK_KRIS = makeAsp({raw: true, src: 'aspire/nick/kris.mp4', title: 'Nick Cannon Is The Biggest Fan Of [Kris Jenner]', segs: [[0, 23.75]],
  shots: [[0.0, 0.551, 0.503, 0.351], [1.43, 0.531, 0.446, 0.487], [20.0, 0.471, 0.442, 0.387], [22.73, 0.521, 0.421, 0.471]], music: 'experience-einaudi.mp3'}, WKR as W);

export const ASP_NICK_HAPPY = makeAsp({raw: true, src: 'aspire/nick/happy.mp4', title: 'Money Doesn\'t Make You Happy… [Happy Makes You Money]', segs: [[0, 15.75]],
  shots: [[0.0, 0.497, 0.348, 0.285], [0.63, 0.433, 0.332, 0.269], [3.55, 0.501, 0.367, 0.276], [5.95, 0.442, 0.342, 0.259], [8.65, 0.488, 0.517, 0.415], [11.78, 0.454, 0.479, 0.371], [13.92, 0.49, 0.347, 0.28]], music: 'interstellar-piano.mp3'}, WHA as W);

export const AspNickAgt = ASP_NICK_AGT.Comp, AspNickKris = ASP_NICK_KRIS.Comp, AspNickHappy = ASP_NICK_HAPPY.Comp;

// 12-24 daughter part 2: the girls question → credit to Mariah, focused on school, 4 more girls, "you know I can't judge you"
export const ASP_NICK_DAUGHTER2 = makeAsp({raw: true, src: 'aspire/nick/daughter2.mp4', title: 'Nick Cannon On Raising His Daughter: ["You Know I Can\'t Judge You"]', segs: [[0, 26.95]],
  shots: [[0.0, 0.41, 0.346, 0.257], [2.95, 0.509, 0.356, 0.325], [13.98, 0.452, 0.281, 0.265], [16.92, 0.514, 0.316, 0.324], [26.65, 0.439, 0.447, 0.387]], music: 'experience-einaudi.mp3'}, WD2 as W);
export const AspNickDaughter2 = ASP_NICK_DAUGHTER2.Comp;

// 12-24 batch 6: colourful subtitles back (user: "lets try the non bland again")
export const ASP_NICK_ROLLS = makeAsp({src: 'aspire/nick/rolls.mp4', title: 'Nick Cannon: I Don\'t Need [7 Rolls Royces] {Anymore}', segs: [[0, 17.6]],
  shots: [[0.0, 0.536, 0.473, 0.444], [2.8, 0.469, 0.342, 0.257], [4.87, 0.478, 0.462, 0.426], [13.37, 0.421, 0.482, 0.363], [14.07, 0.48, 0.296, 0.252], [15.17, 0.495, 0.429, 0.477]],
  keys: {SEVEN: Y, ROLLS: Y, ROYCES: Y, ANYMORE: RD, FISCALLY: G, RESPONSIBLE: G, SINGLE: PK, MONEY: G, SPENDING: RD, WHATEVER: BL, "CAN'T": RD, PREPARE: Y, OTHERS: BL},
  punch: [[0, 2600]], music: 'Investigations.mp3'}, WRO as W);

export const ASP_NICK_LOYAL = makeAsp({src: 'aspire/nick/loyal.mp4', title: 'If Nick Cannon Lost Everything, Only [2 People] Would {Stay}', segs: [[0, 30.38]],
  shots: [[0.0, 0.511, 0.39, 0.257], [3.27, 0.521, 0.524, 0.415], [4.77, 0.53, 0.546, 0.378], [7.97, 0.586, 0.552, 0.422], [8.1, 0.5, 0.356, 0.265], [10.23, 0.484, 0.471, 0.414], [19.17, 0.527, 0.47, 0.37], [21.87, 0.502, 0.32, 0.258], [23.57, 0.442, 0.456, 0.463], [24.57, 0.511, 0.449, 0.387], [24.67, 0.254, 0.269, 0.124], [25.77, 0.463, 0.477, 0.44], [28.6, 0.516, 0.42, 0.363]],
  keys: {LOST: RD, EVERYTHING: RD, TWO: Y, PEOPLE: Y, MOTHERS: PK, MONEY: G, EMPIRE: Y, STILL: BL, THERE: BL, OTHER: PK, BRITTANY: Y, BELL: Y, RIGHT: G},
  punch: [[24000, 26500]], music: 'interstellar-piano.mp3'}, WLO as W);
export const AspNickRolls = ASP_NICK_ROLLS.Comp, AspNickLoyal = ASP_NICK_LOYAL.Comp;
