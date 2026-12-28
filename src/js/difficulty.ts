// The three difficulty levels. speed: how fast the whole game runs, the player, falls and timers included. pace: the animals only. The choice is remembered, and best times are kept for each level.
import type { Run } from './types.ts';
import { game } from './state.ts';
import { read, write } from './store.ts';
export const LEVELS = [
  { id: 'easy', name: 'Easy', about: 'Five hearts, a slower game and shorter boss fights.', hearts: 5, speed: .8, pace: .8, boss: -1, slide: .85 },
  { id: 'normal', name: 'Normal', about: 'Three hearts.', hearts: 3, speed: .9, pace: 1, boss: 0, slide: 1 },
  { id: 'hard', name: 'Hard', about: 'Two hearts, a faster game and longer boss fights.', hearts: 2, speed: 1, pace: 1.2, boss: 1, slide: 1.06 },
];
const KEY = 'namlo.difficulty';
let chosen = LEVELS[read(KEY)] ? read(KEY) : 1;
export const choice = () => chosen;
export const rules = () => LEVELS[chosen];
export function choose(i: number) { chosen = i; write(KEY, i); }
// A run counts for the easiest level it was played on, so nobody can switch to Hard for the last few steps.
export const start = (run: Run | undefined) => { game.rank = Math.min(chosen, run?.rank ?? chosen); };
export const timeKey = (id: string, i: number) => (i === 1 ? id : `${id}:${LEVELS[i].id}`);
