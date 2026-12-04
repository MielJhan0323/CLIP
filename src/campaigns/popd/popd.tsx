// Popdarts x ClipHouse — Christmas CTA campaign (brief: vault/05 Campaigns/Popdarts/Brief.md).
// Source: 2026 West Coast Wildcard "Jhay Edit Deliverables" Reel 1 / Reel 2 (approved folder; the two files Drive still serves).
// Rules: required on-screen text GET POPDARTS FOR CHRISTMAS (held, never over the throw/target), hook in 1–3 s, low/no added music,
// no AI voice, no prices/discounts/retailer claims, results never altered (pieces stay in chronological order; replays are labelled by slow-mo).
import {makeKit} from '../kit/kit';

const R1 = 'popd/wcw_reel1.mp4', R2 = 'popd/wcw_reel2.mp4';
const brand = {main: 'GET [POPDARTS] FOR CHRISTMAS', corner: 'GIFT IDEA'};

// 1) $25,000 throw — the reel's own "PLAYING FOR $25,000" title is the hook; slow-mo replay of the T-nobber, then the celebration
export const PD_25K = makeKit({hook: '', brand, noSfx: false,
  segs: [[R1, 0, 6.6], [R1, 4.3, 6.1, 0.45], [R1, 6.6, 27.9]],
  hits: [[R1, 5.2, 'g-anime-wow-sound-effect', 'green'], [R1, 7.3, 'crowd-cheer']],
  cta: 'Who are you playing first this Christmas?'});

// 2) "What would you do for $25,000?" → T-nobber → he ripped his shirt
export const PD_SHIRT = makeKit({hook: '', brand,
  segs: [[R2, 0, 7.6], [R2, 5.9, 7.2, 0.45], [R2, 7.6, 23.9]],
  hits: [[R2, 6.6, 'g-anime-wow-sound-effect', 'green'], [R2, 9.4, 'g-fahhh-sfx', 'yellow']],
  cta: 'Would you rip your shirt for this?'});

// 3) T-nobber montage: every +10 from both reels, in order, crowd going up each time
export const PD_TNOB = makeKit({hook: 'THE CROWD LOST IT [EVERY TIME]', emoji: '1f631', brand,
  segs: [[R1, 3.6, 8.2], [R1, 11.6, 15.2], [R2, 5.8, 11.0], [R2, 17.6, 20.2], [R2, 21.6, 23.9]],
  hits: [[R1, 5.2, 'g-anime-wow-sound-effect', 'green'], [R1, 12.8, 'ding', 'yellow'], [R2, 6.6, 'g-anime-wow-sound-effect', 'green'], [R2, 18.6, 'ding', 'yellow']],
  cta: 'Could you hit a T-nobber?'});

export const PdTk = PD_25K.Comp, PdShirt = PD_SHIRT.Comp, PdTnob = PD_TNOB.Comp;
