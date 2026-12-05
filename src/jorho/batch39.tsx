// BATCH 39 (2026-12-05, "edit 15 more"): the rest of the b37 moments in the clean speed look (batch38 recipe):
// intro (bar slide-in + push-in), speed-edit pack captions, only elements with a job. Diagrams: the newspapers + opening graphs
// stay; every numbered rows board is dropped (user: "don't reproduce the thing where people are numbered").
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {RAW37} from './batch37';
import {FIELDS_C, RIP_C} from './batch31';
import {keep, MILLS_C} from './batch26';
import {OverlayDrop} from './graphs';
const CLEAN: Partial<Cfg> = {fast: true, edit: true, speed: true, clean: true, points: [], boards: [], flash: undefined};

const re = (key: string, top: string, x: Partial<Cfg> = {}) => { const [c, y] = RAW37[key]; return make({...c, fast: true, points: [], paper: undefined, intro: undefined, flash: undefined, ...y,
  boards: [], edit: true, speed: true, clean: true, top, ...x}); };

const C15 = {
  Presnap: re('__presnap', 'He reads the defense like [All-Madden] mode'),
  Mentor: re('Even Peyton Manning Had A Rookie Year Like This', "Peyton's rookie year looked like a [Madden] fail"),
  Talent: re('Is NFL Accuracy Talent Or Practice? His Answer Is Honest', 'Talent or grind? An NFL QB settles it [for real]'),
  Superfans: re('They Dress Up As Him Every Game. Then He Gave His Verdict', 'These fans cosplay him harder than [Fortnite] skins'),
  Closet: re('Does An NFL QB Keep His Own Jerseys? Not Where You Think', "His game-worn jerseys live [somewhere] you won't guess"),
  Tell: re('He Reads Defenses Faster Than Madden Slow-Mo', 'He reads Cover 3 faster than a [PS5] loads'),
  // ≥ 15 s (user rule): more of the redemption setup + hold the reaction after "I see."
  Redemp: re("He Pulled A Big Hit. The Card Wasn't Even Inside", 'The hit was real. The card was [missing]', {raw: keep(RIP_C.raw, [[140340, 142400]]),
    segs: [[86420, 90380], [91280, 94180], [95580, 98300], [133640, 136180], [136460, 139620], [140340, 142400]]}),
  // ≥ 15 s: the whole bit, incl. the silent "Ew" beat and the table's laugh after the roast
  Mills: re('This Roast Hit Harder Than A Madden Hit Stick', 'One name made the whole table [lose it]', {raw: MILLS_C.raw, segs: [[0, 9160], [9160, 16860]]}),
  Celly: re('They Invented His New TD Celebration On The Spot', 'They built his TD celly like a [2K] create-a-move'),
  Playbook: re('Guess How Many Plays An NFL QB Has To Learn', 'Learning an NFL playbook is harder than any [Madden] tutorial',
    {segs: [[0, 2520], [8300, 10000], [11260, 14000], [14260, 18100], [18420, 19400], [23040, 24350]]}), // finish "installing just everything." (>=15 s)
  Chase: re('Begging The Box For A Trevor Card. Then This Came Out', 'Chasing a Trevor card like a [FIFA] pack opening'),
  Josh: re("This Josh Allen Card Isn't Who You Think", 'Not THAT Josh Allen. The [other] one'),
  Ant: re('Is This The Worst Autograph In The NFL?', 'His autograph looks like a [Sims] glitch',
    {segs: [[20520, 22460], [22460, 27200], [9300, 11420], [12240, 14680], [14980, 16300], [16960, 20000]]}),
  Gift: re('What Do You Gift The NFL QB Who Has Everything?', "They found a gift money [can't] buy him",
    {segs: [[9800, 11460], [12300, 13640], [17520, 20420], [21540, 29800], [31860, 33440]]}),
  Handle: re("You've Been Opening Cards Wrong This Whole Time", 'One card rule every collector [needs] to know'),
  // Justin Fields value drop: opening value graph = the diagram in the first second (b36 cut, re-built clean)
  Fields: make({...FIELDS_C, ...CLEAN, top: 'From $20K to [this]. The hobby is brutal', hookText: 'IT WAS WORTH [$20,000]', hookSeat: 'W',
    raw: keep(FIELDS_C.raw, [[129300, 131400]]),
    segs: [[124480, 128460], [103080, 105400], [112020, 114100], [119440, 123700], [128660, 132700, 1500]],
    shots: [[124480, 'W', 1.06], [103080, 'W'], [112020, 'W', 1.06], [119440, 'W'], [122120, 'W', 1.1], [128660, 'W', 1.12]],
    intro: {dur: 2400, overlay: true, render: (o) => <OverlayDrop o={o} a={150} title="JUSTIN FIELDS TRUE RPA" from={['2021', '$20,000']} to={['NOW', '???']} />},
    tension: 131440, revealText: '$500', cta: 'Would you have sold at $20K?'}),
  Flip: re('Same Player, Same 1-Of-1. One Is Worth Way More', 'Hold or sell? This 1-of-1 [decision] is brutal'),
};
export const B39 = Object.fromEntries(Object.entries(C15).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C15, () => React.ReactElement>;
export const B39_MS = Object.fromEntries(Object.entries(C15).map(([k, v]) => [k, v.total])) as Record<keyof typeof C15, number>;
