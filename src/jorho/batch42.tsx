// BATCH 42 (2026-12-07, BYB sets 2–6 after set 1 OK): b41 recipe + CapCut directives (flash on reveal, pointer ring, newspaper early, upright stamp).
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {RPA_C, MARINO_C, REDEEM_C, FLIP_C, RIP_C} from './batch31';
import {ANT_C, EXMATE_C} from './batch26';
import {FIELDS_C, EW_C, GIFT_C, CELLY_C, WHACK_C} from './batch27';
import {PLAYBOOK_C, CLOSET_C, LEFTY_C} from './batch28';

const sp = (c: Cfg, x: Partial<Cfg>) => make({...c, fast: true, points: [], boards: [], paper: undefined, intro: undefined, flash: undefined, ...x, edit: true, speed: true, clean: true});

const RPA = sp(RPA_C, {top: 'Everyone chases this [$20K] card', topEmoji: '1f633', hookText: 'GUESS [WHO\'S] ON IT', hookSeat: 'W',
  paper: {a: 88400, b: 89900, word: '$20K CARD'}, tension: 122120, revealText: 'JUSTIN FIELDS', flash: [122120, 'green'], points: [[123300, 'M', 'HIS FACE 😳']], cta: 'Who did you think it was?'});
const ANT = sp(ANT_C, {top: 'Worst autograph in the [hobby]?', topEmoji: '1f480', hookText: 'RATE THIS [AUTOGRAPH]', hookSeat: 'L',
  paper: {a: 6300, b: 7800, word: 'AUTOGRAPH'}, tension: 16060, revealText: 'AN ANT', flash: [16060, 'yellow'], points: [[17560, 'M', 'THE ROAST 💀']], cta: 'Rate it 1 to 10'});
const MARINO = sp(MARINO_C, {top: 'He pulled a [Hall of Famer] mid-break', topEmoji: '1f525', hookText: 'WHO DID HE [PULL]?', hookSeat: 'M',
  paper: {a: 53500, b: 55000, word: 'THE CHASE'}, tension: 62060, revealText: 'DAN MARINO', flash: [62060, 'yellow'], points: [[63560, 'M', 'HIS REACTION']], cta: 'Best QB card you\'ve pulled?'});
const FIELDS = sp(FIELDS_C, {top: 'A [$20K] card, now worth this', topEmoji: '1f480', hookText: 'WHAT\'S IT WORTH [NOW]?', hookSeat: 'W',
  paper: {a: 103100, b: 104600, word: '$20,000'}, tension: 131440, revealText: '$500', flash: [131440, 'green'], points: [[132300, 'M', 'HIS FACE 💀']], cta: 'Would you have sold at $20K?'});
const PLAYBOOK = sp(PLAYBOOK_C, {top: 'An NFL playbook vs [Madden] mode', topEmoji: '1f633', hookText: 'HOW MANY [NEW PLAYS]?', hookSeat: 'L',
  paper: {a: 0, b: 1500, word: 'THE PLAYBOOK'}, tension: 52580, revealText: '8-10 A WEEK', flash: [52580, 'yellow'], points: [[54080, 'M', 'NO WAY 😳']], cta: 'Could you learn 10 plays a week?'});
const EXMATE = sp(EXMATE_C, {top: 'He pulled his [old teammate]', topEmoji: '1f440', hookText: 'WHICH [JOSH ALLEN]?', hookSeat: 'M',
  paper: {a: 5500, b: 7000, word: 'OLD TEAMMATE'}, tension: 22360, revealText: 'JOSH HINES-ALLEN', flash: [22360, 'yellow'], points: [[23860, 'M', 'THE REAL ONE 👀']], cta: 'Which Josh Allen card would you keep?'});
const REDEEM = sp(REDEEM_C, {top: 'Your best pull is an [IOU]', topEmoji: '1f633', hookText: 'WHERE\'S THE [CARD]?', hookSeat: 'W',
  paper: {a: 8100, b: 9600, word: 'REDEMPTION'}, tension: 31280, revealText: 'MOST EXPENSIVE SALE', flash: [31280, 'green'], points: [[32780, 'M', 'HIS FACE 😳']], cta: 'Would you wait for a redemption?'});
const EW = sp(EW_C, {top: 'Trevor\'s [one-word] card review', topEmoji: '1f480', hookText: 'WATCH HIS [FACE]', hookSeat: 'W',
  paper: {a: 62100, b: 63600, word: 'THIS CARD'}, tension: 78180, revealText: 'EW', flash: [78180, 'yellow'], points: [[79680, 'M', 'THE FACE 💀']], cta: 'What card makes YOU say ew?'});
const GIFT = sp(GIFT_C, {top: 'He brought Trevor a [gift]', topEmoji: '1f440', hookText: 'WHAT\'S IN THE [GIFT]?', hookSeat: 'W',
  paper: {a: 9900, b: 11400, word: 'A GIFT'}, tension: 24540, revealText: 'HIS OWN NATTY TICKET', flash: [24540, 'yellow'], points: [[26040, 'M', 'HIS REACTION']], cta: 'Would you gift a player their own ticket?'});
const CLOSET = sp(CLOSET_C, {top: 'Where he keeps a [$1M] card', topEmoji: '1f633', hookText: 'WHERE DOES HE [KEEP IT]?', hookSeat: 'M',
  paper: {a: 50900, b: 52400, word: '1-OF-1'}, tension: 61680, revealText: 'IN HIS CLOSET', flash: [61680, 'green'], points: [[63180, 'M', 'NO WAY 😳']], cta: 'Where would YOU keep it?'});
const LEFTY = sp(LEFTY_C, {top: 'Why he throws better going [left]', topEmoji: '1f525', hookText: 'LEFT OR [RIGHT]?', hookSeat: 'L',
  paper: {a: 6400, b: 7900, word: 'GOD-GIVEN'}, tension: 50840, revealText: 'BEST QB EVER?', flash: [50840, 'yellow'], points: [[52340, 'M', 'HIS REACTION']], cta: 'Lefty roll-out or righty?'});
const CELLY = sp(CELLY_C, {top: 'A [PSA 10] touchdown celly', topEmoji: '1f525', hookText: 'RATE THIS [CELLY]', hookSeat: 'M',
  paper: {a: 4500, b: 6000, word: 'TD CELLY'}, tension: 27580, revealText: '10! 10! 10!', flash: [27580, 'yellow'], points: [[28700, 'M', 'THE PITCH 🔥']], cta: 'Should Trevor do this celly?'});
const FLIP = sp(FLIP_C, {top: 'Are cards the new [stocks]?', topEmoji: '1f633', hookText: 'CARDS = [STOCKS]?', hookSeat: 'W',
  paper: {a: 800, b: 2300, word: 'STOCKS?'}, tension: 78700, revealText: 'UP TO $1 MILLION', flash: [78700, 'green'], points: [[80200, 'M', 'HIS FACE 😳']], cta: 'Would you invest in cards?'});
const RIP = sp(RIP_C, {top: 'Opening a box with [zero] mistakes', topEmoji: '1f440', hookText: 'HOW DO YOU OPEN [PERFECTLY]?', hookSeat: 'M',
  paper: {a: 16100, b: 17600, word: 'NO MISTAKES'}, tension: 40540, revealText: 'NO CORNERS', flash: [40540, 'yellow'], cta: 'Would you trust him with your box?'});
const WHACK = sp(WHACK_C, {top: 'Trevor called them [whacked] at first', topEmoji: '1f480', hookText: 'WHAT DID HE [THINK]?', hookSeat: 'W', segs: [[81800, 83400], [79640, 98200]],
  paper: {a: 59600, b: 61100, word: 'TRAVELING TREVORS'}, tension: 97580, revealText: 'PRETTY FUNNY', flash: [97580, 'yellow'], cta: 'Would you join the Traveling Trevors?'});

const C15 = {Rpa: RPA, Ant: ANT, Marino: MARINO, Fields: FIELDS, Playbook: PLAYBOOK, Exmate: EXMATE, Redeem: REDEEM, Ew: EW, Gift: GIFT, Closet: CLOSET, Lefty: LEFTY, Celly: CELLY, Flip: FLIP, Rip: RIP, Whack: WHACK};
export const B42 = Object.fromEntries(Object.entries(C15).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C15, () => React.ReactElement>;
export const B42_MS = Object.fromEntries(Object.entries(C15).map(([k, v]) => [k, v.total])) as Record<keyof typeof C15, number>;
