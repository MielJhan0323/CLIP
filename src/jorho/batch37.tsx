// BATCH 37 (2026-12-04, "edit me 20 more byb clips"): built from the BYB master playbook + the Viral wins pattern (b34 GOAT,
// b35 Jesus: universal question → guess board → kept thinking pause → surprising answer + table reaction → "who's YOUR…?").
// Every clip: QUESTION hook (no answer) → build (??? board / graph / rings / cut-outs / SFX every ~2 s) → WAIT FOR IT →
// reveal ~70–85 % + one colour flash + REVEAL STAMP → short reaction → typed end prompt. Newspaper on both GOATs + 3 others,
// formal opening graph on 3, camera on whoever has the mic (wide where unsure), a different song per clip.
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {sfx} from '../e3/kit';
import {Foursome, Ticket} from './batch20';
import {DT, Rw, B_GOAT, GOAT_C, ANT_C, MILLS_C} from './batch26';
import {JESUS_C, GIFT_C, WHACK_C, CELLY_C} from './batch27';
import {LEFTY_C, PEYTON_C, CLOSET_C, PLAYBOOK_C, COEN_C} from './batch28';
import {RIP_C, TIGER_C, JOSH_C} from './batch31';
import {OverlayBars} from './graphs';
import {HC} from './hi';
import psW from '../plans/data/v_presnap.words.json';
import psT from '../plans/data/v_presnap.seats.json';

type At = (s: number) => number;
type Raw = {text: string; startMs: number; endMs: number}[];
// every override listed explicitly so nothing leaks from the older configs (boards, rings, cut-outs, papers, intros, flashes)
export const RAW37: Record<string, [Cfg, Partial<Cfg>]> = {}; // raw configs, reused by later batches
const re = (c: Cfg, x: Partial<Cfg>) => (RAW37[x.top ?? ''] = [c, x], make({...c, fast: true, boards: [], points: [], cutout: undefined, paper: undefined, intro: undefined, flash: undefined, ...x}));
const rows = (title: string, r: [number, string, boolean | undefined, boolean?][]) => (o: number, at: At) => <><DT t={title} />
  {r.map(([s, label, ok, hl], i) => <Rw key={i} o={o} at={at(s)} i={i} label={label} ok={ok} hl={hl} />)}</>;
const S = sfx;

// 1 · GOAT "rate it" (newspaper always on GOAT; head board; Dellavedova cut-out AFTER the reveal)
const GOATRATE = re(GOAT_C, {fix: {DelaVedova: 'Dellavedova', delavedova: 'Dellavedova'}, top: "Rate His NBA GOAT Answer 1 To 10", topEmoji: '1f480', hookText: 'NAME YOUR [NBA GOAT]. GO.', hookSeat: 'L', music: 'tak-tak.mp3', arrowAt: 7200,
  segs: [[2180, 4300], [4400, 5600], [5660, 7100], [7100, 13200], [13240, 15100], [15500, 18400]],
  shots: [[2180, 'L', 1.06], [4400, 'M'], [5660, 'L'], [7100, 'M', 1.06], [9600, 'M', 1.1], [13240, 'M', 1.14], [15500, 'W'], [17100, 'M', 1.06]],
  paper: {a: 5660, b: 7100, word: 'NBA GOAT'},
  boards: [{a: 9600, b: 13200, render: (o, at) => <><DT t="HIS NBA GOAT IS…" />
    <Rw o={o} at={at(9800)} i={0} label="JORDAN?" img="img/jorho/jordan.png" /><Rw o={o} at={at(10500)} i={1} label="LEBRON?" img="img/jorho/lebron.png" />
    <Rw o={o} at={at(11200)} i={2} label="KOBE?" img="img/jorho/kobe.png" /><Rw o={o} at={at(11900)} i={3} label="??? " hl /></>}],
  cutout: {src: 14300, file: 'img/jorho/dellavedova.png', x: 180, y: 560, size: 720, dur: 1500},
  tension: 14220, revealText: 'DELLAVEDOVA', openLoop: 'Nobody saw this pick coming…', cta: 'Rate his answer 1 to 10',
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(7100), 0.26, 1400), S('g-anime-wow-sound-effect', at(14220), 0.4, 1800), S('g-fahhh-sfx', at(15600), 0.3, 1500)]});
// 2 · GOAT "the 6-second wait" (the kept thinking pause is the star)
const GOATWAIT = re(GOAT_C, {fix: {DelaVedova: 'Dellavedova', delavedova: 'Dellavedova'}, top: "He Took 6 Seconds To Answer. Worth Every One", topEmoji: '1f480', hookText: 'WHO IS YOUR [NBA GOAT]?', hookSeat: 'L', music: 'Investigations.mp3', arrowAt: 8700,
  segs: [[2180, 4300], [4400, 5600], [5660, 7100], [7100, 13200], [13240, 15100], [15500, 17000], [17180, 18400]],
  shots: [[2180, 'W', 1.04], [4400, 'M', 1.06], [5660, 'W'], [7100, 'M'], [8600, 'M', 1.08], [10200, 'M', 1.14], [13240, 'M', 1.2], [15500, 'W'], [17180, 'M', 1.08]],
  paper: {a: 4400, b: 5600, word: 'NBA GOAT?'}, boards: [{a: 10200, b: 13200, render: B_GOAT}],
  cutout: {src: 14300, file: 'img/jorho/dellavedova.png', x: 180, y: 560, size: 720, dur: 1500},
  tension: 14220, revealText: 'DELLAVEDOVA?!', openLoop: 'He thought about it for 6 seconds…', cta: "Who's YOUR NBA GOAT?",
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(8600), 0.26, 1400), S('g-anime-wow-sound-effect', at(14220), 0.4, 1800), S('bass-boosted-vine-boom', at(15600), 0.3, 1200)]});
// 3 · Dream foursome (winner pattern: universal Q → empty foursome → "need a week" → JESUS)
const FOUR = re(JESUS_C, {top: "Any 4 People Ever For A Round Of Golf. His First Pick Is Wild", topEmoji: '1f633', hookText: 'ANY 4 PEOPLE. [ALL TIME].', hookSeat: 'L', music: 'zelda-fairy-spring.mp3', arrowAt: 23900,
  segs: [[11280, 13800], [16860, 19700], [20620, 23300], [23760, 28500], [32240, 34100], [34780, 37400]],
  shots: [[11280, 'L'], [16860, 'L', 1.06], [20620, 'L', 1.1], [23760, 'M'], [26500, 'M', 1.08], [32240, 'M', 1.12], [34780, 'L'], [36200, 'W']],
  boards: [{a: 23760, b: 26500, render: (o) => <Foursome o={o} jesusAt={1e9} tigerAt={1e9} />}], points: [[26600, 'M', 'THINKING…']],
  tension: 33460, revealText: 'JESUS', openLoop: 'His first pick is crazy…', cta: "Who's YOUR first pick?",
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(23760), 0.28, 1400), S('g-anime-wow-sound-effect', at(33460), 0.4, 1800), S('g-ding-sfx', at(35300), 0.26, 1200)]});
// 4 · Tiger is the GOAT… then the gift
const TIGERGOAT = re(TIGER_C, {edit: true, react: {label: 'NO WAY', emoji: '1f633'}, top: "He Called Tiger The GOAT. Then He Got This", topEmoji: '1f633', hookText: "WHO'S THE GOAT OF [GOLF]?", hookSeat: 'M', music: 'midnight-club.mp3', arrowAt: 45600,
  segs: [[45480, 48900], [50460, 52140], [76880, 79320], [82020, 83680], [86120, 89700], [99840, 102500], [103860, 107800]],
  shots: [[45480, 'M'], [47600, 'M', 1.08], [50460, 'M', 1.12], [76880, 'L'], [82020, 'L', 1.08], [86120, 'W', 1.06], [99840, 'L', 1.06], [103860, 'L', 1.1], [105400, 'M', 1.06]],
  cutout: {src: 47700, file: 'img/jorho/tiger.png', x: 820, y: 600, size: 380, dur: 1400},
  boards: [{a: 99840, b: 102500, render: rows("WHAT'S INSIDE", [[100140, 'GAME-WORN SHIRT', true], [100980, 'LAUNDRY TAG', true], [101700, 'GLOVE', true], [102200, 'CAP', true, true]])}],
  tension: 104180, revealText: 'ALL FOR TREVOR', openLoop: 'Wait for the gift…', cta: 'Is Tiger the GOAT of golf?',
  sfx: (at) => [S('g-anime-wow-sound-effect', at(48000), 0.32, 1800), S('cha-ching', at(89300), 0.28, 900), S('g-sudden-suspense-sound-effect', at(99840), 0.26, 1400), S('g-ding-sfx', at(106000), 0.26, 1200)]});
// 5 · Pre-snap % (formal opening bars, no newspaper this time)
const PRESNAP2 = make((RAW37['__presnap'] = [{} as Cfg, {edit: true, react: {label: 'BIG BRAIN', emoji: '1f9e0'}, src: 'b3/v_presnap.mp4', track: psT as never, raw: psW as Raw, wideX: 900, fast: true, music: 'Jeopardy_Think.mp3', from: 0, arrowAt: 13200, mark: 'arrow',
  top: "How Often Does An NFL QB Know Before The Snap? Guess", topEmoji: '1f633', hookText: 'HOW OFTEN DOES HE [KNOW]?', hookSeat: 'L',
  segs: [[0, 5600], [5820, 9000], [29160, 32300], [18880, 22950], [9740, 10600], [13160, 18200]],
  shots: [[0, 'L'], [2600, 'L', 1.06], [5820, 'L', 1.1], [29160, 'M'], [18880, 'M', 1.08], [9740, 'M', 1.12], [13160, 'M', 1.16], [16500, 'M', 1.06]],
  intro: {dur: 2400, overlay: true, render: (o) => <OverlayBars o={o} a={150} title="PRE-SNAP READS" bars={[['DEFENSE TRICKS HIM', 15, '15%', '#FF4B4B'], ['KNOWS BEFORE THE SNAP', 65, '???', '#7CFC00']]} max={100} />},
  hi: {open: [HC.green, '1f440'], '50': HC.yellow, '65': HC.yellow, '70': HC.yellow, '15': HC.red, coverage: HC.cyan, tricks: [HC.red, '1f92f'], there: HC.red, here: HC.green},
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(29160), 0.28, 1400), S('g-akward-sfx', at(22700), 0.32, 1500), S('g-anime-wow-sound-effect', at(13820), 0.38, 1800)],
  boards: [], v3: {push: true, musicGain: 1.8, musicFloor: 0.6},
  tension: 13820, revealText: '50-65%', openLoop: 'Guess the % before he says it…', cta: 'What % would YOU have guessed?'}])[1] as Cfg);
// 6 · Mentor: even Peyton struggled (formal bars: rookie-year INTs, real numbers: Trevor 2021 = 17, Peyton 1998 = 28)
const MENTOR = re(PEYTON_C, {edit: true, react: {label: 'OOF', emoji: '1f62c'}, top: "Even Peyton Manning Had A Rookie Year Like This", topEmoji: '1f633', hookText: 'HIS ROOKIE YEAR [WENT BAD]…', hookSeat: 'M', music: 'interstellar-piano.mp3', arrowAt: 26600,
  segs: [[37620, 42960], [20540, 26300], [26480, 29000], [43760, 46400], [47160, 50000], [50960, 53800]],
  shots: [[37620, 'M', 1.04], [39500, 'M', 1.1], [20540, 'L'], [22200, 'L', 1.06], [25580, 'M'], [26480, 'M', 1.08], [43760, 'M', 1.12], [47160, 'W'], [50960, 'M', 1.06]],
  intro: {dur: 2400, overlay: true, render: (o) => <OverlayBars o={o} a={150} title="ROOKIE YEAR INTERCEPTIONS" bars={[['TREVOR (2021)', 17, '17', '#FF9F43'], ['PEYTON (1998)', 28, '???', '#FF4B4B']]} max={30} />},
  cutout: {src: 25700, file: 'img/jorho/peyton.png', x: 820, y: 620, size: 380, dur: 1400},
  boards: [{a: 43760, b: 46400, render: rows('PEYTON EARLY ON', [[44180, 'ROUGH START IN INDY', false], [45300, 'ROOKIE INTs: ???', undefined, true]])}],
  tension: 48740, revealText: 'MOST INTs IN THE NFL', openLoop: "Wait for Peyton's stat…", cta: 'Who would YOU call when it goes bad?',
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(43760), 0.26, 1400), S('g-anime-wow-sound-effect', at(48740), 0.4, 1800), S('g-ding-sfx', at(51000), 0.24, 1200)]});
// 7 · Talent or practice? (newspaper "GOD-GIVEN")
const TALENT = re(LEFTY_C, {edit: true, react: {label: 'RESPECT', emoji: '1f64f'}, top: "Is NFL Accuracy Talent Or Practice? His Answer Is Honest", topEmoji: '1f633', hookText: 'TALENT OR [PRACTICE]?', hookSeat: 'L', music: 'blue-yung-kai.mp3', arrowAt: 11300,
  segs: [[1760, 3800], [4300, 10500], [11260, 13460], [14340, 16220], [16260, 18900], [50840, 52700]],
  shots: [[1760, 'L'], [4300, 'L', 1.06], [7400, 'L', 1.1], [11260, 'M'], [14340, 'M', 1.08], [16260, 'M', 1.12], [19380, 'M'], [50840, 'L', 1.06]],
  paper: {a: 4300, b: 6400, word: 'GOD-GIVEN'},
  boards: [{a: 11260, b: 13460, render: rows('HIS ACCURACY IS…', [[11400, 'GOD-GIVEN? ???', undefined], [12300, 'DRILLS? ???', undefined, true]])}],
  tension: 17120, revealText: 'PRACTICE', openLoop: 'Guess his answer…', cta: 'Talent or practice: which wins?',
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(11260), 0.26, 1400), S('g-anime-wow-sound-effect', at(17120), 0.4, 1800), S('g-ding-sfx', at(50900), 0.26, 1200)]});
// 8 · Superfans verdict
const SUPERFANS = re(WHACK_C, {edit: true, react: {label: 'LOVE IT', emoji: '1f602'}, top: "They Dress Up As Him Every Game. Then He Gave His Verdict", topEmoji: '1f480', hookText: 'WHAT DOES TREVOR THINK OF [THEM]?', hookSeat: 'L', music: 'Monkeys_Spinning_Monkeys.mp3', arrowAt: 64400,
  segs: [[57500, 62800], [64320, 66700], [77860, 83400], [91660, 93700], [98760, 101900], [105400, 106800], [107240, 109100]],
  shots: [[57500, 'L'], [60300, 'L', 1.08], [64320, 'M'], [77860, 'M', 1.06], [80600, 'M', 1.12], [91660, 'M'], [98760, 'M', 1.1], [105400, 'M', 1.04]],
  points: [[64400, 'M', 'HE FOLLOWS THEM']],
  boards: [{a: 77860, b: 81300, render: rows('THEIR VIDEOS ARE…', [[78000, 'WEIRD?', undefined], [79000, 'FUNNY?', undefined], [80000, 'VERDICT: ???', undefined, true]])}],
  tension: 100480, revealText: 'WE NEED MORE', openLoop: "Wait for Trevor's verdict…", cta: 'Would you dress as your QB every game?',
  sfx: (at) => [S('bass-boosted-vine-boom', at(83080), 0.3, 1200), S('g-anime-wow-sound-effect', at(100480), 0.4, 1800), S('g-ding-sfx', at(106000), 0.24, 1200)]});
// 9 · Does he keep his own stuff?
const CLOSET2 = re(CLOSET_C, {edit: true, react: {label: 'FOUND IT', emoji: '1f440'}, top: "Does An NFL QB Keep His Own Jerseys? Not Where You Think", topEmoji: '1f633', hookText: 'DOES HE KEEP [HIS OWN] JERSEYS?', hookSeat: 'M', music: 'say-goodbye-lodoni.mp3', arrowAt: 45900,
  segs: [[45820, 47480], [48000, 53000], [53840, 55760], [56760, 59000], [59020, 61200], [61540, 64600], [66400, 68740]],
  shots: [[45820, 'M'], [48000, 'W'], [50860, 'L', 1.06], [53840, 'M'], [56760, 'M', 1.08], [59020, 'M', 1.12], [61540, 'M', 1.16], [66400, 'M', 1.04]],
  boards: [{a: 53840, b: 56760, render: rows('WHAT HE KEPT', [[54100, 'COLLEGE JERSEY', true], [55400, 'NFL GAME-WORN: ???', undefined, true]])}],
  tension: 61680, revealText: 'IN HIS CLOSET', openLoop: 'Guess where he keeps them…', cta: 'What would YOU keep from your career?',
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(56760), 0.26, 1400), S('g-anime-wow-sound-effect', at(61680), 0.4, 1800), S('g-ding-sfx', at(66400), 0.24, 1200)]});
// 10 · The coverage tell (newspaper "THE COVERAGE")
const TELL = re(COEN_C, {edit: true, react: {label: 'BIG BRAIN', emoji: '1f9e0'}, top: "He Reads Defenses Faster Than Madden Slow-Mo", topEmoji: '1f633', hookText: 'HOW DOES HE READ [THE DEFENSE]?', hookSeat: 'L', music: 'versatile.mp3', arrowAt: 18400,
  segs: [[5440, 7660], [15980, 17680], [18320, 19140], [64280, 67560], [76500, 80640], [86880, 88640], [103880, 108720], [109000, 114000]],
  shots: [[5440, 'L'], [15980, 'L', 1.06], [18320, 'M'], [64280, 'M', 1.06], [76500, 'M', 1.1], [86880, 'W'], [103880, 'M', 1.08], [106000, 'M', 1.14], [109000, 'M', 1.04]],
  cutout: {src: 5600, file: 'img/jorho/coen.png', x: 820, y: 620, size: 360, dur: 1400},
  paper: {a: 86880, b: 88640, word: 'THE COVERAGE'},
  boards: [{a: 76500, b: 80000, render: rows('THE PRE-SNAP READ', [[76700, 'FORMATION', true], [77800, 'MOTION', true], [78900, 'COVERAGE: ???', undefined, true]])}],
  tension: 107700, revealText: 'COVER 3', openLoop: 'Wait for the tell…', cta: 'Could you read Cover 3 before the snap?',
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(76500), 0.26, 1400), S('g-anime-wow-sound-effect', at(107700), 0.4, 1800), S('g-ding-sfx', at(110000), 0.24, 1200)]});
// 11 · Opening a box the right way (wide only on this source)
const HANDLE = re(RIP_C, {edit: true, react: {label: 'CAREFUL', emoji: '1f62c'}, top: "You've Been Opening Cards Wrong This Whole Time", topEmoji: '1f480', hookText: 'HOW DO YOU OPEN A [$$$] CARD?', hookSeat: 'W', music: 'Sneaky_Snitch.mp3', arrowAt: 29200,
  segs: [[15480, 19080], [20960, 23600], [24860, 28560], [33640, 35920], [36840, 41020], [42020, 45700]],
  shots: [[15480, 'W', 1.04], [17440, 'W', 1.1], [20960, 'W'], [22400, 'W', 1.08], [24860, 'W', 1.04], [27000, 'W', 1.12], [33640, 'W'], [36840, 'W', 1.1], [39200, 'W', 1.18], [42020, 'W', 1.06]],
  boards: [{a: 33640, b: 35920, render: rows('CARD RULES', [[33800, "DON'T LOOK AT THE BACK", true], [34700, 'HOLD IT LIKE THIS', true], [35400, 'RULE #3: ???', undefined, true]])}],
  tension: 40540, revealText: 'NO CORNERS', openLoop: 'Rule #3 is the big one…', cta: 'Did you know this rule?',
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(33640), 0.26, 1400), S('g-anime-wow-sound-effect', at(40540), 0.4, 1800), S('mg-click', at(42200), 0.3, 600)]});
// 12 · Redemption (newspaper "REDEMPTION")
const REDEMP = re(RIP_C, {edit: true, react: {label: 'WAIT WHAT', emoji: '1f633'}, top: "He Pulled A Big Hit. The Card Wasn't Even Inside", topEmoji: '1f480', hookText: 'WHY DO YOU [REDEEM] IT?', hookSeat: 'W', music: 'funk-sigilo.mp3', arrowAt: 136500,
  segs: [[88360, 90380], [91280, 94180], [133640, 136180], [136460, 139620], [140340, 140800]],
  shots: [[88360, 'W', 1.06], [91280, 'W', 1.12], [133640, 'W'], [135500, 'W', 1.08], [136460, 'W', 1.14]],
  // QC b37: paper removed (Trevor arrow landed on the newspaper)
  tension: 137580, revealText: 'PLAYERS SIGN LATE', openLoop: 'The reason is wild…', cta: 'Redemption or nothing: which would you take?',
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(133640), 0.26, 1400), S('g-anime-wow-sound-effect', at(137580), 0.4, 1800), S('g-akward-sfx', at(140340), 0.3, 1400)]});
// 13 · Mills roast
const MILLS3 = re(MILLS_C, {edit: true, react: {label: 'OH NO', emoji: '1f480'}, top: "This Roast Hit Harder Than A Madden Hit Stick", topEmoji: '1f480', hookText: "WHAT'S WRONG WITH [THIS CARD]?", hookSeat: 'L', music: 'Fluffing_a_Duck.mp3', arrowAt: 11300,
  segs: [[2060, 6200], [6940, 7400], [9160, 12000, 800]],
  shots: [[2060, 'L'], [4400, 'L', 1.08], [6940, 'L', 1.14], [9160, 'L'], [11200, 'M', 1.1]],
  cutout: {src: 5900, file: 'img/jorho/mills_head.png', x: 820, y: 620, size: 340, dur: 1200},
  tension: 10380, revealText: 'MIKE GLENNON', openLoop: 'Wait for the roast…', cta: 'Rate this roast 1 to 10',
  sfx: (at) => [S('g-akward-sfx', at(6940), 0.32, 1500), S('bass-boosted-vine-boom', at(10580), 0.32, 1200)]});
// 14 · Invent his celly
const CELLY2 = re(CELLY_C, {edit: true, react: {label: 'HYPE', emoji: '1f525'}, top: "They Invented His New TD Celebration On The Spot", topEmoji: '1f633', hookText: 'WHAT SHOULD HIS [CELLY] BE?', hookSeat: 'L', music: 'funk-do-balkan.mp3', arrowAt: 13000,
  segs: [[3960, 8000], [12960, 14620], [15060, 15700], [20840, 25280], [25500, 28620], [29800, 31300], [31920, 32300]],
  shots: [[3960, 'L'], [6000, 'L', 1.08], [12960, 'M'], [20840, 'L', 1.06], [23000, 'L', 1.12], [25500, 'W'], [27580, 'L', 1.1], [29800, 'M', 1.06]],
  boards: [{a: 20840, b: 24300, render: rows('CELLY RULES', [[21000, 'NO CHOREO', true], [22200, 'EASY TO DO', true], [23400, 'THE MOVE: ???', undefined, true]])}],
  tension: 27580, revealText: '10! 10! 10!', openLoop: 'Their idea is so simple…', cta: 'Would you do this celly?',
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(20840), 0.26, 1400), S('g-anime-wow-sound-effect', at(27580), 0.4, 1800), S('crowd-cheer', at(31920), 0.2, 1400)]});
// 15 · How many plays? (formal bars)
const PLAYBOOK2 = re(PLAYBOOK_C, {edit: true, react: {label: 'HOW', emoji: '1f92f'}, top: "Guess How Many Plays An NFL QB Has To Learn", topEmoji: '1f633', hookText: 'HOW MANY PLAYS [TOTAL]?', hookSeat: 'L', music: 'joyful-chess-guide.mp3', arrowAt: 8400,
  segs: [[0, 2520], [8300, 10000], [11260, 14000], [14260, 18100], [18420, 19400], [23040, 23760]],
  shots: [[0, 'L'], [8300, 'M'], [11260, 'M', 1.08], [14260, 'M', 1.12], [18420, 'M', 1.06]],
  intro: {dur: 2400, overlay: true, render: (o) => <OverlayBars o={o} a={150} title="AN NFL PLAYBOOK" bars={[['NEW PLAYS / WEEK', 10, '8-10', '#FFB020'], ['TOTAL PLAYS', 300, '???', '#7CFC00']]} max={300} />},
  tension: 17000, revealText: 'HUNDREDS', openLoop: 'Guess the number…', cta: 'How many plays could YOU learn?',
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(11260), 0.26, 1400), S('g-anime-wow-sound-effect', at(17000), 0.4, 1800), S('g-ding-sfx', at(23100), 0.24, 1200)]});
// 16 · Begging the box for a Trevor
const CHASE = re(RIP_C, {edit: true, react: {label: 'HE PULLED IT', emoji: '1f631'}, top: "Begging The Box For A Trevor Card. Then This Came Out", topEmoji: '1f480', hookText: 'WILL HE PULL [TREVOR]?', hookSeat: 'W', music: 'kai-cenat-suspense.mp3', arrowAt: 29200,
  segs: [[29060, 31900], [46400, 48520], [50040, 51340], [53440, 53880], [55540, 58020], [58380, 59760], [62060, 62420], [67020, 70800]],
  shots: [[29060, 'W', 1.06], [46400, 'W'], [50040, 'W', 1.1], [55540, 'W', 1.04], [58380, 'W', 1.12], [62060, 'W', 1.16], [67020, 'W', 1.06]],
  boards: [{a: 50040, b: 53880, render: rows('THE PULLS', [[50640, 'MICAH PARSONS', false], [53440, 'STEVE ATWATER', false], [53600, 'TREVOR: ???', undefined, true]])}],
  tension: 62060, revealText: 'DAN MARINO', openLoop: 'Last cards… come on…', cta: 'Who would YOU want to pull?',
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(55540), 0.26, 1400), S('g-anime-wow-sound-effect', at(62060), 0.4, 1800), S('bass-boosted-vine-boom', at(68660), 0.26, 1200)]});
// 17 · Which Josh Allen?
const JOSH2 = re(JOSH_C, {edit: true, react: {label: 'PLOT TWIST', emoji: '1f440'}, top: "This Josh Allen Card Isn't Who You Think", topEmoji: '1f633', hookText: 'WHICH [JOSH ALLEN] IS IT?', hookSeat: 'W', music: 'du-bist-gut-genug.mp3', arrowAt: 5400,
  segs: [[1660, 4300], [5360, 8000], [12580, 15000], [15120, 17520], [19140, 23300], [23480, 25400, 1000]],
  shots: [[1660, 'W'], [3720, 'W', 1.08], [5360, 'M', 1.06], [12580, 'W', 1.06], [15120, 'W', 1.1], [19140, 'W'], [21240, 'W', 1.12], [23480, 'W', 1.04]],
  boards: [{a: 12580, b: 15000, render: rows('TWO JOSH ALLENS?', [[12800, 'BILLS QB', undefined], [13700, 'THE OTHER ONE: ???', undefined, true]])}],
  cutout: {src: 22700, file: 'img/jorho/hines_allen.png', x: 220, y: 680, size: 640, dur: 1600}, fix: {heinz: 'Hines', Heinz: 'Hines'},
  tension: 22360, revealText: 'HINES-ALLEN', openLoop: 'Look at the name again…', cta: 'Did you know there were two?',
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(5360), 0.26, 1400), S('g-anime-wow-sound-effect', at(22360), 0.4, 1800)]});
// 18 · Worst autograph?
const ANT2 = re(ANT_C, {edit: true, react: {label: 'OH NO', emoji: '1f480'}, top: "Is This The Worst Autograph In The NFL?", topEmoji: '1f480', hookText: 'WHOSE AUTO IS [THE WORST]?', hookSeat: 'L', music: 'wtf-u-tryna-say.mp3', arrowAt: 20600,
  segs: [[20520, 22460], [22460, 25500], [9300, 11420], [12240, 14680], [14980, 16300], [16960, 20000]],
  shots: [[20520, 'L'], [22460, 'L', 1.08], [9300, 'L'], [12240, 'L', 1.1], [14980, 'L', 1.16], [16960, 'W']],
  boards: [{a: 22460, b: 25500, render: rows('RATE THE AUTO', [[22600, 'TREVOR: 10/10', true], [23600, 'RICHARDSON: ???', undefined, true]])}], // QC: not on the cold open
  cutout: {src: 12800, file: 'img/jorho/richardson.png', x: 820, y: 620, size: 360, dur: 1200},
  tension: 15360, revealText: 'AN ANT', openLoop: 'Wait for the roast…', cta: 'Whose autograph is the worst?',
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(12240), 0.26, 1400), S('g-anime-wow-sound-effect', at(15360), 0.4, 1800), S('g-fahhh-sfx', at(17000), 0.3, 1500)]});
// 19 · What do you gift the QB who has everything?
const GIFT2 = re(GIFT_C, {edit: true, react: {label: 'NO WAY', emoji: '1f62d'}, top: "What Do You Gift The NFL QB Who Has Everything?", topEmoji: '1f633', hookText: 'WHAT DO YOU GIFT [AN NFL QB]?', hookSeat: 'L', music: 'acido_1e6rXyW.mp3', arrowAt: 31900,
  hi: {gift: [HC.green, '1f381'], ticket: [HC.yellow, '1f39f'], championship: HC.yellow, national: HC.yellow, mvp: HC.cyan, signature: [HC.cyan, '270d'], thank: HC.green},
  segs: [[9800, 11460], [12300, 13640], [17520, 20420], [21540, 26200], [31860, 33440]],
  shots: [[9800, 'L'], [12300, 'L', 1.06], [17520, 'W'], [21540, 'L', 1.08], [24120, 'W', 1.06], [31860, 'M', 1.1]],
  boards: [{a: 17520, b: 20420, render: rows('THE GIFT', [[17700, 'BOUGHT 2 WEEKS AGO', true], [18800, "HE DOESN'T COLLECT THESE", true], [19700, 'IT IS: ???', undefined, true]])},
    {a: 25200, b: 26200, render: (o, at) => <Ticket o={o} a={at(25200)} signAt={at(25700)} />} /* QC: after the reveal stamp */],
  tension: 24120, revealText: 'HIS OWN NATTY TICKET', openLoop: "You won't guess the gift…", cta: 'What would YOU gift Trevor?',
  sfx: (at) => [S('g-sudden-suspense-sound-effect', at(17520), 0.26, 1400), S('g-anime-wow-sound-effect', at(24120), 0.4, 1800), S('g-ding-sfx', at(32300), 0.24, 1200)]});
// 20 · Trevor's honest hobby take: buy at 10, now it's 20 → "that's how it works" (short, plain top)
const FLIP2 = re(CLOSET_C, {edit: true, react: {label: 'SHEESH', emoji: '1f4b0'}, top: "Same Player, Same 1-Of-1. One Is Worth Way More", topEmoji: '1f633', hookText: 'HOLD IT OR [SELL IT]?', hookSeat: 'L', music: 'lose-you-adturnup.mp3', arrowAt: 4700,
  segs: [[700, 2480], [2860, 4400], [4660, 6560], [70060, 72260], [72660, 76440], [77120, 81000]],
  shots: [[700, 'W'], [2860, 'W', 1.08], [4660, 'W', 1.04], [70060, 'L'], [72660, 'L', 1.06], [77120, 'L', 1.12], [80000, 'W']],
  boards: [{a: 72660, b: 76440, render: rows('1-OF-1 VALUES', [[73000, 'CLEMSON 1/1: ~$2,000', true], [74600, 'NFL 1/1: ???', undefined, true]])}],
  tension: 78700, revealText: 'UP TO $1 MILLION', openLoop: 'Wait for the NFL number…', cta: 'Hold it or sell it?',
  sfx: (at) => [S('cha-ching', at(4120), 0.28, 900), S('g-sudden-suspense-sound-effect', at(72660), 0.26, 1400), S('g-anime-wow-sound-effect', at(78700), 0.4, 1800)]});

const C20 = {GoatRate: GOATRATE, GoatWait: GOATWAIT, Four: FOUR, TigerGoat: TIGERGOAT, Presnap2: PRESNAP2, Mentor: MENTOR, Talent: TALENT, Superfans: SUPERFANS,
  Closet2: CLOSET2, Tell: TELL, Handle: HANDLE, Redemp: REDEMP, Mills3: MILLS3, Celly2: CELLY2, Playbook2: PLAYBOOK2, Chase: CHASE, Josh2: JOSH2, Ant2: ANT2, Gift2: GIFT2, Flip2: FLIP2};
export const B37 = Object.fromEntries(Object.entries(C20).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C20, () => React.ReactElement>;
export const B37_MS = Object.fromEntries(Object.entries(C20).map(([k, v]) => [k, v.total])) as Record<keyof typeof C20, number>;
export const B37_TR = Object.fromEntries(Object.entries(C20).map(([k, v]) => [k, (v as unknown as {tR?: number}).tR])) as Record<string, number | undefined>;
