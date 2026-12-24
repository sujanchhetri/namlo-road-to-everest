// Saved progress: the best time for each finished world. A world opens when the one before it is finished.
import { worlds } from './levels/index.js';
const KEY = 'namlo.save';
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };

const best = read(KEY)?.best ?? {};
const old = read('namlo.best.boss');             // Pokhara's time from before there was a world map
if (!best.pokhara && old) best.pokhara = old;

export const bestTime = i => best[worlds[i].id];
export const isOpen = i => i === 0 || !!bestTime(i - 1);
export function finish(i, time) {                // returns true for a new best
  const id = worlds[i].id, record = !best[id] || time < best[id];
  if (record) best[id] = time;
  try { localStorage.setItem(KEY, JSON.stringify({ best })); } catch {}
  return record;
}
