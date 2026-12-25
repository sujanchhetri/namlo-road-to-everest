// The three difficulty levels. The choice is remembered, and best times are kept for each level.
import { game } from './state.js';
import { read, write } from './store.js';
export const LEVELS = [
  { id: 'easy', name: 'Easy', about: 'Five hearts, slower animals and shorter boss fights.', hearts: 5, pace: .8, boss: -1, slide: .85 },
  { id: 'normal', name: 'Normal', about: 'Three hearts.', hearts: 3, pace: 1, boss: 0, slide: 1 },
  { id: 'hard', name: 'Hard', about: 'Two hearts, faster animals and longer boss fights.', hearts: 2, pace: 1.2, boss: 1, slide: 1.06 },
];
const KEY = 'namlo.difficulty';
let chosen = LEVELS[read(KEY)] ? read(KEY) : 1;
export const choice = () => chosen;
export const rules = () => LEVELS[chosen];
export function choose(i) { chosen = i; write(KEY, i); }
// A run counts for the easiest level it was played on, so nobody can switch to Hard for the last few steps.
export const start = run => { game.rank = Math.min(chosen, run?.rank ?? chosen); };
export const timeKey = (id, i) => (i === 1 ? id : `${id}:${LEVELS[i].id}`);
