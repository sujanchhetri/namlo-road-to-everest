// Saves from older versions must still load, with everything that was earned.
import assert from 'node:assert/strict';
import { kept } from './stubs.mjs';
kept['namlo.save'] = JSON.stringify({ layout: 7, done: ['pokhara', 'chitwan'], best: { pokhara: 200, 'pokhara:hard': 300 }, gold: { pokhara: 80, chitwan: 60 }, runs: { kathmandu: { camp: 4, rank: 1, time: 50, falls: 2, hearts: 2, on: [] } }, seen: ['intro', 'power:pokhara'], last: 'kathmandu' });
const save = await import('../src/js/save.ts'), { has, isOpen, fund } = await import('../src/js/journey.ts'), { worlds } = await import('../src/js/levels/index.ts');
assert(save.isDone(0) && save.isDone(1) && !save.isDone(2));
assert(has('leap') && has('charge') && !has('mask'));
assert(isOpen(2) && !isOpen(3));
assert.equal(save.bestTime(0, 0, 1), 200); assert.equal(save.bestTime(0, 0, 2), 300); assert.equal(save.bestGold(1, 0), 60);
assert.equal(save.nextStage(0), 1); assert(save.stageOpen(0, 2)); assert(!save.stageOpen(2, 1));
assert.deepEqual(save.lastRun(), [2, 0]); assert.equal(save.runOf(2, 0).camp, 4);
assert.equal(fund(), 18000 + 140 * 30);
const ids = worlds.flatMap(w => w.stages.map(s => s.id)); assert.equal(new Set(ids).size, ids.length);
for (const w of worlds) assert.deepEqual(w.stages.map(q => q.id), [w.id, w.id + '-2', w.id + '-4', w.id + '-3'], 'a stage added later must not take over the id of an old one');
console.log('PASS old saves');
// The shop: the purse is every best count less what was bought, and buying never touches the fund.
const { buy, purse, owns, wearing, hearts, WARES } = await import('../src/js/wares.ts');
assert.equal(purse(), 140); const before = fund(), full = hearts();
assert(!buy('heart')); assert(buy('dhaka')); assert(owns('dhaka') && wearing('topi') === 'dhaka' && wearing('doko') === 'plain');
assert.equal(purse(), 80); assert(!buy('dhaka')); assert.equal(fund(), before); assert.equal(hearts(), full);
assert.deepEqual(JSON.parse(kept['namlo.save']).owned, ['dhaka']); assert.equal(new Set(WARES.map(w => w.id)).size, WARES.length);
const all = worlds.reduce((n, w) => n + w.stages.reduce((m, s) => m + [...s.marigolds, ...(s.marigoldColumns ?? [])].reduce((k, q) => k + q[2], 0), 0), 0), cost = WARES.reduce((n, w) => n + w.price, 0);
const { most } = await import('../src/js/jobs.ts'), side = (await import('../src/js/levels/jobs.ts')).JOBS.reduce((n, j) => n + most(j), 0), sold = WARES.filter(w => w.price), cheap = sold.map(w => w.price).sort((a, b) => a - b).slice(0, 16).reduce((a, b) => a + b);
assert(cheap < all * .6 && sold.filter(w => w.kind === 'gear').reduce((n, w) => n + w.price, 0) < all * .4, 'the badge and the useful things are well within reach'); assert(cost < all + side + 150 * 10, 'everything can be bought in time');
 console.log(`PASS the shop: ${cost} to buy it all, ${all} marigolds in the game`);
// Side jobs pay once, and a better run pays only the difference.
const { JOBS } = await import('../src/js/levels/jobs.ts'), { settle, limit, quick, jobOpen } = await import('../src/js/jobs.ts'), { game } = await import('../src/js/state.ts');
assert(jobOpen(JOBS[0]) && !jobOpen(JOBS[4])); for (const j of JOBS) if (j.time) assert(quick(j) < limit(j));
let was = purse(); game.saved = 2; assert.deepEqual(settle(JOBS[1]), { pay: 24, more: 24 }); game.saved = 3; assert.deepEqual(settle(JOBS[1]), { pay: 36, more: 12 }); game.saved = 1; assert.equal(settle(JOBS[1]).more, 0); assert.equal(purse(), was + 36);
console.log('PASS side jobs pay');
// Everest stayed open in saves from before Ilam and Rara. Its third stage cannot be finished without the dive, so it waits for Rara.
const { lacks } = await import('../src/js/journey.ts'), top = worlds.length - 1, rara = worlds.findIndex(w => w.id === 'rara');
save.once('lit:everest'); assert(isOpen(top) && !isOpen(rara)); assert.equal(lacks(top, 2), worlds[rara]);
for (const s of [0, 1, 3]) assert(!lacks(top, s)); for (let i = 0; i < top; i++) for (let s = 0; s <= save.LAST; s++) assert(!lacks(i, s));
save.finish(rara, save.LAST, 100, 0); assert(has('dive') && !lacks(top, 2));
console.log('PASS Everest waits for the dive');
// Reset game wipes everything, in memory and in storage.
assert(save.begun()); save.wipe();
assert(!save.begun() && !save.isDone(0) && !save.lastRun() && !save.wasSeen('intro') && !has('leap') && !isOpen(1) && !isOpen(top));
assert.equal(purse(), 0); assert.equal(fund(), 0); assert(!owns('dhaka') && wearing('topi') === 'red'); assert.equal(save.bestTime(0, 0, 1), undefined);
assert.deepEqual(JSON.parse(kept['namlo.save']), { layout: 7, done: [], stages: [], best: {}, gold: {}, runs: {}, seen: [], owned: [], wear: {}, extra: {}, badges: [], tally: {} });
console.log('PASS reset game');
