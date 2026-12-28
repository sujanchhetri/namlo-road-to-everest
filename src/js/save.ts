// Everything kept between visits: finished worlds and stages, best times and marigolds, and the checkpoint reached in each stage.
import { game } from './state.ts';
import { worlds } from './levels/index.ts';
import { read, write } from './store.ts';
import { choice, timeKey } from './difficulty.ts';
const KEY = 'namlo.save';

const saved = read(KEY), LAYOUT = 7;             // raise LAYOUT when the worlds change so much that old times and checkpoints no longer fit
const same = saved?.layout === LAYOUT;
const best = (same && saved.best) || {}, gold = saved?.gold ?? {}, runs = (same && saved.runs) || {};   // by stage id; best times also by difficulty
const done = saved?.done ?? Object.keys(saved?.best ?? {});   // ids of finished worlds, kept when times are reset
const old = read('namlo.best.boss');             // Pokhara's time from before there was a world map
if (!saved && old) done.push('pokhara');
const stages = saved?.stages ?? [...done];       // ids of finished stages. Up to 0.9 a world was one map, which is now its first stage
const seen = saved?.seen ?? [];                  // story panels already shown
export const owned = saved?.owned ?? [], wear = saved?.wear ?? {}, extra = saved?.extra ?? {};   // bought in the village shop, and worn. extra: marigolds earned outside the stages, by name
export const badges = saved?.badges ?? [], tally = saved?.tally ?? {};   // see badges.js
let last = saved?.last;                          // id of the stage played most recently
const store = () => write(KEY, { layout: LAYOUT, done, stages, best, gold, runs, seen, last, owned, wear, extra, badges, tally });
export const keep = store;

export const LAST = 3;                           // the stage with the boss, or the summit
export const idOf = (i, s) => worlds[i].stages[s].id;      // the first stage has the id of its world
export const isDone = i => done.includes(worlds[i].id);
export const stageDone = (i, s) => stages.includes(idOf(i, s));
export const stageOpen = (i, s) => s === 0 || isDone(i) || stageDone(i, s) || stageDone(i, s - 1) || !!runOf(i, s);   // a run begun before a stage was added in front of it can go on
export const nextStage = i => worlds[i].stages.findIndex((_, s) => !stageDone(i, s));   // -1 when all are finished
export const bestTime = (i, s, rank = choice()) => best[timeKey(idOf(i, s), rank)];   // undefined until the stage is finished on its present layout
export const rushTime = (rank = choice()) => best[timeKey('rush', rank)];
export function keepRush(time) { const k = timeKey('rush', game.rank), record = !best[k] || time < best[k]; if (record) best[k] = time; store(); return record; }
export const bestGold = (i, s) => gold[idOf(i, s)];      // undefined for worlds finished before marigolds were counted
export const worldGold = i => worlds[i].stages.reduce((n, _, s) => n + (bestGold(i, s) ?? 0), 0);
export function finish(i, s, time, picked) {     // says which of the two are new bests
  const id = idOf(i, s), slot = timeKey(id, game.rank), record = { time: !best[slot] || time < best[slot], gold: picked > (gold[id] ?? -1) };
  if (!stageDone(i, s)) stages.push(id);
  if (s === LAST && !isDone(i)) done.push(worlds[i].id);
  if (record.time) best[slot] = time;
  if (record.gold) gold[id] = picked;
  clearRun(i, s);
  return record;
}

// A run is a stage in progress. It carries on from its last checkpoint, keeping the time and marigolds so far.
export const snapshot = () => ({ camp: game.camp, rank: game.rank, time: game.time, falls: game.falls, hurts: game.hurts, hearts: game.hearts, beaten: !!game.boss?.beaten, on: game.items.map(i => i.on) });
export const runOf = (i, s) => runs[idOf(i, s)];
export function lastRun() {                      // [world, stage], or nothing
  for (let i = 0; i < worlds.length; i++) for (let s = 0; s <= LAST; s++) if (idOf(i, s) === last && runs[last]) return [i, s];
}
export function saveRun() {
  if (!game.camp || game.world < 0 || game.job) return;                        // nothing to come back to before the first checkpoint, or in practice
  last = idOf(game.world, game.stage); runs[last] = snapshot(); store();
}
export function clearRun(i, s) { delete runs[idOf(i, s)]; store(); }
export function wipe() {                         // a new game. The sound, the difficulty and the day's ads are kept elsewhere, and stay
  for (const a of [done, stages, seen, owned, badges]) a.length = 0;
  for (const o of [best, gold, runs, wear, extra, tally]) for (const k in o) delete o[k];
  last = undefined; store();
}
export const begun = () => stages.length > 0 || !!lastRun();   // has played before
export const wasSeen = id => seen.includes(id);
export function once(id) {                        // true the first time only
  if (seen.includes(id)) return false;
  seen.push(id); store(); return true;
}
