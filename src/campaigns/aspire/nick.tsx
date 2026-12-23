// Aspire with Emma Grede × Nick Cannon episode (12-23). Source = episode cold open (public/aspire/nick/teaser.mp4, ep 0–100 s).
// Same template as the Speed batch (aspire.tsx): outline intro, colour captions, *tags*, flashes, light leaks, Aspire logo always on.
import TW from './nick_teaser.words.json';
import WM from './nick_mariah.words.json';
import WH from './nick_headache.words.json';
import WG from './nick_goal.words.json';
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
  // user 12-23: no flashes / light leaks, no *tags* (redundant with captions); hook text only
  punch: [[24200, 26100]],
  sfx: [[24150, 'Correct Ding - Sound effect (HD)(1080P_HD).mp4', 0.25]], music: 'Investigations.mp3'}, tw);

export const AspNickMamas = ASP_NICK_MAMAS.Comp;

type W = {text: string; startMs: number; endMs: number}[];
// user 12-23 style: no flashes / light leaks / *tags*; hook text + captions + outline intro + logo; playful or calm music to fit the moment
export const ASP_NICK_MARIAH = makeAsp({src: 'aspire/nick/mariah.mp4', title: 'Nick Cannon Says He\'s The Breadwinner… Then Remembers [Mariah]', hook: 'The breadwinner in [all] of them?', segs: [[0, 23.75]],
  shots: [[0.0, 0.582, 0.357, 0.269], [0.3, 0.461, 0.318, 0.259], [2.3, 0.599, 0.427, 0.431], [8.8, 0.496, 0.367, 0.363], [11.03, 0.557, 0.337, 0.302], [13.27, 0.555, 0.422, 0.477], [20.77, 0.8, 0.27, 0.13]],
  keys: {BREADWINNER: G, MARIAH: PK, "MARIAH'S": PK, FINANCIALLY: G, LESSONS: Y, BALANCE: BL, FORGOT: RD},
  outline: {dir: 'aspire/fx/nick_mariah', n: 66, until: 1900, behind: 'BREADWINNER', color: G, size: 170},
  punch: [[8300, 10000]], music: 'Sneaky_Snitch.mp3'}, WM as W);

export const ASP_NICK_HEADACHE = makeAsp({src: 'aspire/nick/headache.mp4', title: 'Nick Cannon Has 12 Kids… And Says He Needs [Parenting] {Too}', hook: '12 kids, 6 moms… [how]?', segs: [[0, 30.95]],
  shots: [[0.0, 0.441, 0.271, 0.266], [1.67, 0.587, 0.456, 0.231], [2.7, 0.443, 0.308, 0.259], [4.57, 0.595, 0.591, 0.278], [5.47, 0.47, 0.387, 0.344], [6.5, 0.26, 0.263, 0.13],
    [8.87, 0.431, 0.644, 0.469], [12.43, 0.353, 0.327, 0.237], [13.93, 0.568, 0.386, 0.469], [17.43, 0.349, 0.326, 0.233], [18.23, 0.602, 0.528, 0.354], [20.93, 0.596, 0.369, 0.269], [27.93, 0.453, 0.332, 0.25], [29.43, 0.584, 0.352, 0.3]],
  keys: {'12': G, KIDS: Y, SIX: G, MAMAS: PK, HEADACHE: RD, MOTHERS: PK, LEAD: Y, DEFAULT: BL, BOYISH: Y, JOVIAL: Y, PARENTED: RD},
  outline: {dir: 'aspire/fx/nick_headache', n: 66, until: 1900, behind: '12 KIDS', color: Y, size: 220},
  punch: [[28620, 30900]], music: 'Fluffing_a_Duck.mp3'}, WH as W);

export const ASP_NICK_GOAL = makeAsp({src: 'aspire/nick/goal.mp4', title: 'Nick Cannon Reached His Goal [Years Ago]… So What Drives Him {Now}?', hook: 'What drives him [now]?', segs: [[0, 29.05]],
  shots: [[0.0, 0.46, 0.327, 0.294], [7.63, 0.474, 0.319, 0.267], [9.17, 0.498, 0.343, 0.268], [10.37, 0.524, 0.405, 0.346], [14.37, 0.452, 0.33, 0.305], [17.27, 0.459, 0.325, 0.267], [18.83, 0.503, 0.457, 0.463]],
  keys: {GOAL: G, YEARS: Y, AMBITION: Y, AMBITIOUS: Y, OTHERS: PK, OPPORTUNITIES: G, BILLIONAIRE: G, HELP: BL, PEOPLE: BL, TOMORROW: BL},
  outline: {dir: 'aspire/fx/nick_goal', n: 66, until: 1900, behind: 'GOAL', color: G, size: 320},
  punch: [[5900, 7300], [24300, 26000]], music: 'interstellar-piano.mp3'}, WG as W);

export const AspNickMariah = ASP_NICK_MARIAH.Comp, AspNickHeadache = ASP_NICK_HEADACHE.Comp, AspNickGoal = ASP_NICK_GOAL.Comp;
