// Badges from an old save, and the boss rush: every arena loads, pays once and can be won.
import assert from 'node:assert/strict';
import { kept } from './stubs.mjs';
const { worlds } = await import('../src/js/levels/index.ts'), ids = worlds.map(w => w.id);
kept['namlo.save'] = JSON.stringify({ layout: 7, done: ids.slice(0, 6), best: { pokhara: 200, 'pokhara:hard': 300 }, gold: { pokhara: 9999 }, runs: {}, seen: [], owned: ['dhaka'] });
const { check, count, did, BADGES, need } = await import('../src/js/badges.ts'), { badges, idOf, finish, stageDone, extra } = await import('../src/js/save.ts'), { game } = await import('../src/js/state.ts');
globalThis.setTimeout = () => 0;
check(true); for (const id of ['first', 'half', 'hard', 'garland', 'maker', 'buy']) assert(badges.includes(id), id);
for (const id of ['summit', 'every', 'petal', 'rush', 'sure']) assert(!badges.includes(id), id);
for (const b of BADGES) assert(need(b) > 0, b.id); assert.equal(new Set(BADGES.map(b => b.id)).size, BADGES.length);
did('sure'); assert(badges.includes('sure')); for (let i = 0; i < 25; i++) count('momo'); assert(badges.includes('momo') && !badges.includes('chiya'));
worlds.forEach((w, i) => w.stages.forEach((_, s) => finish(i, s, 100, 9999))); check(true); for (const id of ['summit', 'every', 'petal']) assert(badges.includes(id), id);
assert.deepEqual(JSON.parse(kept['namlo.save']).badges, badges); console.log(`PASS ${BADGES.length} badges`);
const { RIVALS, arena, settleRush, rushOpen } = await import('../src/js/rush.ts'), { loadLevel, reset } = await import('../src/js/world.ts'), { fund } = await import('../src/js/journey.ts');
assert(rushOpen()); assert.equal(RIVALS.length, 8); const before = fund();
RIVALS.forEach((_, k) => { loadLevel(arena(k)); reset(); assert(game.boss && game.p.x < game.boss.lo + 50 && game.level.camps.length === 1, `arena ${k}`); });
assert.equal(settleRush(2), 20); assert.equal(settleRush(8), 100); assert.equal(settleRush(8), 0); assert.equal(fund(), before); console.log('PASS the boss rush pays');
// The daily gift comes once a day, and an extra heart from an ad is never taken away by a momo or a checkpoint.
const { take, giftReady } = await import('../src/js/gift.ts'), { purse } = await import('../src/js/wares.ts'), { adsOn, giftsLeft } = await import('../src/js/ads.ts');
let had = purse(); assert(giftReady() && take(10) && !giftReady() && !take(30)); assert.equal(purse(), had + 10); assert(!adsOn() && giftsLeft() === 0); console.log('PASS the daily gift, and no ads outside the Play app');
