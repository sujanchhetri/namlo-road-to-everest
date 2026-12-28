// The Kali Gandaki wind. An east wind carries a jump further, an updraft lifts the player up a cliff.
import type { Wind } from './types.ts';
import { T } from './config.ts';
import { game } from './state.ts';
import { sfx } from './audio.ts';

export function strength(w: Wind) {                    // 0 to 1. Winds with a lull come and go
  if (!w.lull) return 1;
  const q = game.clock % (w.gust! + w.lull);
  return q > w.gust! ? 0 : Math.min(1, q / .35, (w.gust! - q) / .25);
}
export function windAt(px: number, py: number) {
  let east = 0, up = 0, west = 0;
  for (const w of game.level.winds) if (px > w.x && px < w.x + w.w && py > w.y && py < w.y + w.h) { if (w.up) up = Math.max(up, strength(w)); else if (w.west) west = Math.max(west, strength(w)); else east = Math.max(east, strength(w)); }
  if (game.level.data.whiteout && game.sky > .8) west = Math.max(west, .75);      // a whiteout pushes too
  return { east, up, west };
}
export const breeze = (px: number) => game.level.winds.reduce((m, w) => (px > w.x - 2 * T && px < w.x + w.w + 2 * T ? Math.max(m, strength(w)) : m), 0); // for flags
export function updateWind() {
  for (const w of game.level.winds) {
    const k = strength(w), p = game.p;
    if (k > 0 && !w.was && w.lull && p.x > w.x - 6 * T && p.x < w.x + w.w + 2 * T) sfx('gust');
    w.was = k;
  }
}
