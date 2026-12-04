import {makeKit} from './kit';
const M = 'kit/kit_main.mp4', B = 'kit/kit_bts1.mp4';
// 1) "Saint Nic tax": sister's gift reveal -> he takes the Kitsch Curl Cream (brief: recommended moment)
export const KIT_TAX = makeKit({hook: 'HE REALLY STOLE THE [KITSCH] CURL CREAM', emoji: '1f62d',
  segs: [[M, 33.07, 35.58], [M, 15.97, 21.7], [M, 27.28, 33.07], [M, 43.59, 47.6]],
  hits: [[M, 34.8, 'g-studio-audience-awwww-sound-fx', 'green'], [M, 18.12, 'g-akward-sfx'], [M, 21.06, 'ding'], [M, 46.34, 'cha-ching', 'green']],
  pills: [[M, 33.1, 2300, 'KITSCH GIFT SET'], [M, 29.4, 2200, 'KITSCH HOLIDAY SET'], [M, 45.8, 1750, 'KITSCH CURL CREAM']]});
// 2) The big drop for Mom
export const KIT_MOM = makeKit({hook: 'MOM GOT THE [BIG] KITSCH DROP', emoji: '1f381',
  segs: [[B, 4.0, 7.0], [M, 3.29, 12.39], [M, 35.58, 43.59]],
  hits: [[B, 4.3, 'cha-ching'], [M, 36.32, 'g-anime-wow-sound-effect'], [M, 40.65, 'slot-jackpot', 'green'], [M, 42.2, 'crowd-cheer', 'green']],
  pills: [[B, 4.2, 2500, 'KITSCH GIFTS'], [M, 40.7, 2700, 'KITSCH HOLIDAY SETS']]});
// 3) Cliffhanger: who is the last gift for? (never name or guess)
export const KIT_LAST = makeKit({hook: "WHO IS SAINT NIC'S [LAST] GIFT FOR?", emoji: '1f440',
  segs: [[M, 48.84, 50.55], [M, 19.39, 27.28], [M, 61.06, 66.07], [M, 66.19, 68.83]],
  hits: [[M, 49.1, 'g-sudden-suspense-sound-effect'], [M, 21.06, 'g-akward-sfx'], [M, 25.9, 'cha-ching', 'green'], [M, 64.1, 'g-studio-audience-awwww-sound-fx', 'green'], [M, 68.0, 'ding']],
  pills: [[M, 48.9, 1600, 'KITSCH GIFT BAG'], [M, 22.7, 2300, 'KITSCH x SAINT NIC']]});
export const KitTax = KIT_TAX.Comp, KitMom = KIT_MOM.Comp, KitLast = KIT_LAST.Comp;

// ---- batch 2 (2026-11-29, user resent the brief: "edit me clips"): 5 NEW cuts with new hooks, HOOK → STAY → ENGAGE, no pop-up pills
// (product named in the typed text instead; a Kitsch product is on screen in every clip). Nic always sweet / fun; never guess the
// "special someone". Captions: @mykitsch (IG/YT), @kitsch (TikTok).
const K2 = {typeMs: 30, typeLead: 0} as const;
// 4) Kitsch hired him as Santa: costume → "chief gifting officer" → hands out the gifts → "stay nice"
export const KIT_CGO = makeKit({...K2, hook: 'KITSCH HIRED HIM AS [SANTA]', emoji: '1f381',
  segs: [[M, 22.6, 25.6], [M, 16.0, 22.6], [M, 28.2, 34.0], [M, 1.3, 2.9], [M, 66.0, 68.8]],
  hits: [[M, 18.1, 'g-akward-sfx'], [M, 22.7, 'ding', 'green'], [M, 28.6, 'cha-ching']],
  openLoop: 'Wait for his job title…', cta: 'Would you hire Nic as Santa?'});
// 5) Her reaction to the Kitsch gift (tension before "This is cute")
export const KIT_CUTE = makeKit({...K2, hook: 'HER REACTION TO THE [KITSCH] GIFT', emoji: '1f381',
  segs: [[M, 33.0, 35.5], [M, 17.9, 21.0], [M, 25.5, 35.5]],
  hits: [[M, 18.1, 'g-akward-sfx'], [M, 34.8, 'g-studio-audience-awwww-sound-fx', 'green']],
  openLoop: 'Wait for her reaction…', tension: [M, 34.7], cta: 'Which Kitsch gift would you want?'});
// 6) Mom sees the whole Jeep full of Kitsch
export const KIT_JEEP = makeKit({...K2, hook: 'HE FILLED A WHOLE [JEEP] WITH KITSCH', emoji: '1f697',
  segs: [[M, 40.3, 43.6], [M, 8.4, 11.6], [M, 36.0, 40.3], [M, 40.3, 44.6]],
  hits: [[M, 9.6, 'cha-ching'], [M, 36.3, 'g-anime-wow-sound-effect'], [M, 42.2, 'crowd-cheer', 'green']],
  openLoop: "Wait for Mom's face…", tension: [M, 40.4], cta: 'Tag someone who deserves this'});
// 7) The Saint Nic tax (new cut: the Jeep → his hand grabs the Curl Cream → "Saint Nic tax" → the wink)
export const KIT_TAX2 = makeKit({...K2, hook: 'THE [SAINT NIC TAX] IS REAL', emoji: '1f602',
  segs: [[M, 45.0, 47.6], [M, 28.2, 31.6], [M, 42.0, 47.6], [M, 49.9, 55.0]],
  hits: [[M, 28.6, 'cha-ching'], [M, 46.3, 'g-akward-sfx', 'yellow'], [M, 52.0, 'ding']],
  openLoop: 'Watch his hand…', tension: [M, 46.3], cta: 'Would you pay the Saint Nic tax?'});
// 8) Why he goes all out (sweet): "a few women in my life who mean everything to me" → the gifts → wink
export const KIT_WHY = makeKit({...K2, hook: 'WHY SAINT NIC GOES [ALL OUT]', emoji: '1f381',
  segs: [[M, 8.4, 11.6], [M, 3.0, 8.4], [M, 1.3, 2.9], [M, 28.2, 34.0], [M, 49.9, 55.0]],
  hits: [[M, 7.4, 'g-studio-audience-awwww-sound-fx', 'green'], [M, 28.6, 'cha-ching'], [M, 52.0, 'ding']],
  openLoop: 'This is actually sweet…', cta: 'Who would you go all out for?'});
export const KitCgo = KIT_CGO.Comp, KitCute = KIT_CUTE.Comp, KitJeep = KIT_JEEP.Comp, KitTax2 = KIT_TAX2.Comp, KitWhy = KIT_WHY.Comp;

// 9) Jeep with the slam-in title-card look (user 2026-12-04 ref image): same cut as KIT_JEEP, no top typed hook, 4 title cards
export const KIT_JEEP_T = makeKit({...K2, hook: '',
  segs: [[M, 40.3, 43.6], [M, 8.4, 11.6], [M, 36.0, 40.3], [M, 40.3, 44.6]],
  hits: [[M, 9.6, 'cha-ching'], [M, 36.3, 'g-anime-wow-sound-effect'], [M, 42.2, 'crowd-cheer', 'green']],
  titles: [[M, 40.35, 2600, 'HE FILLED A WHOLE [JEEP] WITH GIFTS', 'green'], [M, 8.45, 2400, 'SAINT NIC GOES ALL OUT…', 'yellow'],
    [M, 36.05, 2300, "MOM HAS NO IDEA", 'red'], [M, 42.2, 2200, "MOM'S [REACTION]", 'green']],
  openLoop: "Wait for Mom's face…", tension: [M, 40.4], cta: 'Tag someone who deserves this'});
export const KitJeepT = KIT_JEEP_T.Comp;
