// The boss rush: all six bosses one after another, on one set of hearts. Opens when each has been beaten once.
import { game } from './state.js';
import { worlds } from './levels/index.js';
import { LAST, isDone, extra, keep } from './save.js';
export const EACH = 10, ALL = 40;                // marigolds
export const RIVALS = worlds.map((_, i) => i).filter(i => worlds[i].stages[LAST].boss);
export const rushOpen = () => RIVALS.every(i => isDone(i));
export const rushJob = k => ({ id: 'rush', kind: 'rush', k, all: RIVALS.length, world: RIVALS[k], stage: LAST });
export function arena(k) {                       // the last part of a stage, with nothing in it but the boss
  const d = worlds[RIVALS[k]].stages[LAST];
  return { ...d, id: `rush-${k}`, camps: d.camps.slice(-1), foes: [], marigolds: [], marigoldColumns: [], pickups: [], tips: [], people: [], secret: undefined, carry: undefined };
}
export function settleRush(beaten) {             // pays for each boss once
  const pay = beaten * EACH + (beaten === RIVALS.length ? ALL : 0), more = Math.max(0, pay - (extra.rush ?? 0));
  if (more) { extra.rush = pay; keep(); }
  return more;
}
