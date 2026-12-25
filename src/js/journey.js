// The way to Everest: the climbing fund, and the powers earned along the way. Both are worked out from finished worlds, so nothing extra is saved.
import { worlds } from './levels/index.js';
import { t } from './lang.js';
import { isDone, worldGold, wasSeen } from './save.js';
export const GOAL = 80000, PER_MARIGOLD = 30;    // rupees
export const rupees = n => t('Rs [n]', { n });
export const earned = i => (isDone(i) && worlds[i].job ? worlds[i].job.pay + worldGold(i) * PER_MARIGOLD : 0);
export const fund = () => worlds.reduce((n, w, i) => n + earned(i), 0);
export const has = power => worlds.some((w, i) => w.power === power && isDone(i));
export const short = () => Math.max(0, GOAL - fund());       // still to save
const reached = w => w.needsFund && (wasSeen('lit:' + w.id) || wasSeen('job:' + w.id));   // Everest stays open for anyone who got there before Ilam was added
export const isOpen = i => i === 0 || reached(worlds[i]) || (isDone(i - 1) && (!worlds[i].needsFund || isDone(i) || !short()));
export const powers = () => worlds.filter((w, i) => w.power && isDone(i)).map(w => w.power);
export const level = () => powers().length + 1;
