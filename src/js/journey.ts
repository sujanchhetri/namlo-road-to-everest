// The way to Everest: the climbing fund, and the powers earned along the way. Both are worked out from finished worlds, so nothing extra is saved.
import type { Power, World } from './types.ts';
import { worlds } from './levels/index.ts';
import { num } from './text.ts';
import { isDone, worldGold, wasSeen } from './save.ts';
export const GOAL = 110000, PER_MARIGOLD = 30;    // rupees
export const rupees = (n: number) => `Rs ${num(n)}`;
export const earned = (i: number) => (isDone(i) && worlds[i].job ? worlds[i].job.pay + worldGold(i) * PER_MARIGOLD : 0);
export const fund = () => worlds.reduce((n, w, i) => n + earned(i), 0);
export const has = (power: Power) => worlds.some((w, i) => w.power === power && isDone(i));
export const short = () => Math.max(0, GOAL - fund());       // still to save
const reached = (w: World) => w.needsFund && (wasSeen('lit:' + w.id) || wasSeen('job:' + w.id));   // Everest stays open for anyone who got there before Ilam was added
export const isOpen = (i: number) => i === 0 || reached(worlds[i]) || (isDone(i - 1) && (!worlds[i].needsFund || isDone(i) || !short()));
export const lacks = (i: number, s: number) => { const need = worlds[i].stages[s].needs; return need && !has(need) ? worlds.find(w => w.power === need) : undefined; };   // the world to finish first. Saves from before Rara have Everest open without the dive
export const powers = () => worlds.filter((w, i) => w.power && isDone(i)).map(w => w.power!);
export const level = () => powers().length + 1;
