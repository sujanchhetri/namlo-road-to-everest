// Everything kept between visits: finished worlds, their best time and marigolds, and the checkpoint reached in each world.
import { game } from './state.js';
import { worlds } from './levels/index.js';
const KEY = 'namlo.save';
export const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
export const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const saved = read(KEY), LAYOUT = 7;             // raise LAYOUT when the worlds change so much that old times and checkpoints no longer fit
const same = saved?.layout === LAYOUT;
const best = (same && saved.best) || {}, gold = saved?.gold ?? {}, runs = (same && saved.runs) || {};   // each is keyed by world id
const done = saved?.done ?? Object.keys(saved?.best ?? {});   // ids of finished worlds, kept when times are reset
const seen = saved?.seen ?? [];                  // story panels already shown
let last = saved?.last;                          // id of the world played most recently
const old = read('namlo.best.boss');             // Pokhara's time from before there was a world map
if (!saved && old) done.push('pokhara');
const store = () => write(KEY, { layout: LAYOUT, done, best, gold, runs, seen, last });

export const isDone = i => done.includes(worlds[i].id);
export const bestTime = i => best[worlds[i].id];  // undefined until the world is finished on its present layout
export const bestGold = i => gold[worlds[i].id];  // undefined for worlds finished before marigolds were counted
export const isOpen = i => i === 0 || isDone(i - 1);
export function finish(i, time, picked) {        // says which of the two are new bests
  const id = worlds[i].id, record = { time: !best[id] || time < best[id], gold: picked > (gold[id] ?? -1) };
  if (!isDone(i)) done.push(id);
  if (record.time) best[id] = time;
  if (record.gold) gold[id] = picked;
  clearRun(i);
  return record;
}

// A run is a world in progress. It carries on from its last checkpoint, keeping the time and marigolds so far.
export const snapshot = () => ({ camp: game.camp, time: game.time, falls: game.falls, hearts: game.hearts, beaten: !!game.boss?.beaten, on: game.items.map(i => i.on) });
export const runOf = i => runs[worlds[i].id];
export const lastRun = () => worlds.findIndex((w, i) => w.id === last && runs[w.id] && isOpen(i));   // -1 when there is none
export function saveRun() {
  if (!game.camp || game.world < 0) return;                        // nothing to come back to before the first checkpoint, or in practice
  last = worlds[game.world].id; runs[last] = snapshot(); store();
}
export function clearRun(i) { delete runs[worlds[i].id]; store(); }
export function once(id) {                        // true the first time only
  if (seen.includes(id)) return false;
  seen.push(id); store(); return true;
}
