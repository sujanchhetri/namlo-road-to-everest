// Everything kept between visits: finished worlds and stages, best times and marigolds, and the checkpoint reached in each stage.
import type { Rank, Run } from './types.ts';
import { game } from './state.ts';
import { worlds } from './levels/index.ts';
import { read, write } from './store.ts';
import { choice, timeKey } from './difficulty.ts';
const KEY = 'namlo.save';

const saved = read(KEY), LAYOUT = 7;             // raise LAYOUT when the worlds change so much that old times and checkpoints no longer fit
const same = saved?.layout === LAYOUT;
const best: Record<string, number> = (same && saved.best) || {}, gold: Record<string, number> = saved?.gold ?? {}, runs: Record<string, Run> = (same && saved.runs) || {};   // by stage id; best times also by difficulty
const done: string[] = saved?.done ?? Object.keys(saved?.best ?? {});   // ids of finished worlds, kept when times are reset
const old = read('namlo.best.boss');             // Pokhara's time from before there was a world map
if (!saved && old) done.push('pokhara');
const stages: string[] = saved?.stages ?? [...done];       // ids of finished stages. Up to 0.9 a world was one map, which is now its first stage
const seen: string[] = saved?.seen ?? [];                  // story panels already shown
export const owned: string[] = saved?.owned ?? [], wear: Record<string, string> = saved?.wear ?? {}, extra: Record<string, number> = saved?.extra ?? {};   // bought in the village shop, and worn. extra: marigolds earned outside the stages, by name
export const badges: string[] = saved?.badges ?? [], tally: Record<string, number> = saved?.tally ?? {};   // see badges.js
let last: string | undefined = saved?.last;                          // id of the stage played most recently
const store = () => write(KEY, { layout: LAYOUT, done, stages, best, gold, runs, seen, last, owned, wear, extra, badges, tally });
export const keep = store;

export const LAST = 3;                           // the stage with the boss, or the summit
export const idOf = (i: number, s: number) => worlds[i].stages[s].id;      // the first stage has the id of its world
export const isDone = (i: number) => done.includes(worlds[i].id);
export const stageDone = (i: number, s: number) => stages.includes(idOf(i, s));
export const stageOpen = (i: number, s: number) => s === 0 || isDone(i) || stageDone(i, s) || stageDone(i, s - 1) || !!runOf(i, s);   // a run begun before a stage was added in front of it can go on
export const nextStage = (i: number) => worlds[i].stages.findIndex((_, s) => !stageDone(i, s));   // -1 when all are finished
export const bestTime = (i: number, s: number, rank: Rank = choice()) => best[timeKey(idOf(i, s), rank)];   // undefined until the stage is finished on its present layout
export const rushTime = (rank: Rank = choice()) => best[timeKey('rush', rank)];
export function keepRush(time: number) { const k = timeKey('rush', game.rank), record = !best[k] || time < best[k]; if (record) best[k] = time; store(); return record; }
export const bestGold = (i: number, s: number) => gold[idOf(i, s)];      // undefined for worlds finished before marigolds were counted
export const worldGold = (i: number) => worlds[i].stages.reduce((n, _, s) => n + (bestGold(i, s) ?? 0), 0);
export function finish(i: number, s: number, time: number, picked: number) {     // says which of the two are new bests
  const id = idOf(i, s), slot = timeKey(id, game.rank), record = { time: !best[slot] || time < best[slot], gold: picked > (gold[id] ?? -1) };
  if (!stageDone(i, s)) stages.push(id);
  if (s === LAST && !isDone(i)) done.push(worlds[i].id);
  if (record.time) best[slot] = time;
  if (record.gold) gold[id] = picked;
  clearRun(i, s);
  return record;
}

// A run is a stage in progress. It carries on from its last checkpoint, keeping the time and marigolds so far.
export const snapshot = (): Run => ({ camp: game.camp, rank: game.rank, time: game.time, falls: game.falls, hurts: game.hurts, hearts: game.hearts, beaten: !!game.boss?.beaten, on: game.items.map(i => i.on) });
export const runOf = (i: number, s: number): Run | undefined => runs[idOf(i, s)];
export function lastRun(): [world: number, stage: number] | undefined {                      // [world, stage], or nothing
  for (let i = 0; i < worlds.length; i++) for (let s = 0; s <= LAST; s++) if (idOf(i, s) === last && runs[last]) return [i, s];
}
export function saveRun() {
  if (!game.camp || game.world < 0 || game.job) return;                        // nothing to come back to before the first checkpoint, or in practice
  last = idOf(game.world, game.stage); runs[last] = snapshot(); store();
}
export function clearRun(i: number, s: number) { delete runs[idOf(i, s)]; store(); }
export function wipe() {                         // a new game. The sound, the difficulty and the day's ads are kept elsewhere, and stay
  for (const a of [done, stages, seen, owned, badges]) a.length = 0;
  for (const o of [best, gold, runs, wear, extra, tally]) for (const k in o) delete o[k];
  last = undefined; store();
}
export const begun = () => stages.length > 0 || !!lastRun();   // has played before
export const wasSeen = (id: string) => seen.includes(id);
export function once(id: string) {                        // true the first time only
  if (seen.includes(id)) return false;
  seen.push(id); store(); return true;
}
