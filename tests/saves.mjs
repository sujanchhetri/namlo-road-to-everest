// Saves from older versions must still load, with everything that was earned.
import assert from 'node:assert/strict';
import { kept } from './stubs.mjs';
kept['namlo.save'] = JSON.stringify({ layout: 7, done: ['pokhara', 'chitwan'], best: { pokhara: 200, 'pokhara:hard': 300 }, gold: { pokhara: 80, chitwan: 60 }, runs: { kathmandu: { camp: 4, rank: 1, time: 50, falls: 2, hearts: 2, on: [] } }, seen: ['intro', 'power:pokhara'], last: 'kathmandu' });
const save = await import('../src/js/save.js'), { has, isOpen, fund } = await import('../src/js/journey.js'), { worlds } = await import('../src/js/levels/index.js');
assert(save.isDone(0) && save.isDone(1) && !save.isDone(2));
assert(has('leap') && has('charge') && !has('mask'));
assert(isOpen(2) && !isOpen(3));
assert.equal(save.bestTime(0, 0, 1), 200); assert.equal(save.bestTime(0, 0, 2), 300); assert.equal(save.bestGold(1, 0), 60);
assert.equal(save.nextStage(0), 1); assert(save.stageOpen(0, 2)); assert(!save.stageOpen(2, 1));
assert.deepEqual(save.lastRun(), [2, 0]); assert.equal(save.runOf(2, 0).camp, 4);
assert.equal(fund(), 18000 + 140 * 30);
const ids = worlds.flatMap(w => w.stages.map(s => s.id)); assert.equal(new Set(ids).size, ids.length);
console.log('PASS old saves');
