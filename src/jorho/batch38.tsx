// BATCH 38 (2026-12-05, "make me byb clips now use the colored captions like this also add the animation" + TEXT_STYLE_GUIDE.md):
// the 3 strongest moments (both viral winners' patterns) re-cut in the edit look with the speed-edit pack captions (src/speedtext):
// a different pack preset per caption, per-word fade-in on the spoken frame, glow/bevel/shine, organic float, blur exit.
import {Jorho} from './clips';
import {make, type Cfg} from './batch17';
import {RAW37} from './batch37';

const re = (key: string, x: Partial<Cfg>) => { const [c, y] = RAW37[key]; return make({...c, fast: true, boards: [], points: [], cutout: undefined, paper: undefined, intro: undefined, flash: undefined, ...y, edit: true, speed: true, clean: true, ...x}); };

const GOAT = re("He Took 6 Seconds To Answer. Worth Every One", {top: 'He picked his NBA GOAT like a [2K] draft', topEmoji: '1f480', react: {label: 'NO WAY', emoji: '1f62d'}});
const FOUR = re("Any 4 People Ever For A Round Of Golf. His First Pick Is Wild", {top: 'He drafted 4 all-time legends. [Pick #1] is wild', topEmoji: '1f480', react: {label: 'UNREAL', emoji: '1f64f'}});
const TIGER = re("He Called Tiger The GOAT. Then He Got This", {top: 'He called Tiger the GOAT… then this [box] showed up', topEmoji: '1f480'});

const C3 = {Goat: GOAT, Four: FOUR, Tiger: TIGER};
export const B38 = Object.fromEntries(Object.entries(C3).map(([k, v]) => [k, () => <Jorho s={v.spec} />])) as Record<keyof typeof C3, () => React.ReactElement>;
export const B38_MS = Object.fromEntries(Object.entries(C3).map(([k, v]) => [k, v.total])) as Record<keyof typeof C3, number>;
