// The one mutable game state. Systems read and write it; draw code only reads it.
import type { Game } from './types.ts';
export const game: Game = {
  mode: 'title',                   // title | story | play | pause | win
  world: 0, stage: 0, level: null!, p: null!,
  items: [], foes: [], rocks: [], fruit: [], bits: [], pops: [],
  boss: null,                      // rebuilt on every respawn until beaten
  camp: 0, raised: [], hearts: 3, shield: 1, crane: 1, gold: 0, time: 0, falls: 0, hurts: 0,      // hurts: hearts lost in this run
  job: null, saved: 0,             // a side job, and how many were found in it, see jobs.js
  more: 0,                         // seconds added to a delivery
  lostTo: 0,                       // 1 after losing to a boss, until the next try starts
  rank: 1,                         // the difficulty this run counts for, see difficulty.js
  slide: null,                     // the avalanche
  sky: 0,                          // 0 to 1: how hard it hails, or how thick the whiteout is
  clock: 0, rockT: 0, shake: 0, winT: 0,
  cam: { x: 0, y: 0 },
};
