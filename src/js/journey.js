// The way to Everest: the climbing fund, and the powers earned along the way. Both are worked out from finished worlds, so nothing extra is saved.
import { worlds } from './levels/index.js';
import { bestTime, bestGold } from './save.js';
export const GOAL = 50000, PER_MARIGOLD = 30;    // rupees
export const rupees = n => 'Rs ' + n.toLocaleString('en');
export const earned = i => (bestTime(i) ? worlds[i].job.pay + (bestGold(i) ?? 0) * PER_MARIGOLD : 0);
export const fund = () => worlds.reduce((n, w, i) => n + earned(i), 0);
export const has = power => worlds.some((w, i) => w.power === power && bestTime(i));
export const powers = () => worlds.filter((w, i) => bestTime(i)).map(w => w.power);
export const level = () => powers().length + 1;
