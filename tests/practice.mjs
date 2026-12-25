// The practice village and the lessons: the gate waits for the monkey, the crusted snow for a dive, and the right buttons light up.
import assert from 'node:assert/strict';
import { kept } from './stubs.mjs';
const { worlds } = await import('../src/js/levels/index.js'), ids = worlds.map(w => w.id);
kept['namlo.save'] = JSON.stringify({ layout: 7, done: ids.slice(0, 6), stages: ids.slice(0, 6) });
const { LESSONS } = await import('../src/js/levels/lessons.js'), { game } = await import('../src/js/state.js'), { loadLevel, reset } = await import('../src/js/world.js');
const { key, edge } = await import('../src/js/input.js'), { move, act } = await import('../src/js/sim.js'), { buttonsIn } = await import('../src/js/buttons.js');
const steps = (n, f) => { for (let i = 0; i < n; i++) { f?.(i); move(1 / 120); act(1 / 120); } };
const enter = k => { game.world = -1; game.stage = k; loadLevel(LESSONS[k]); reset(); game.mode = 'play'; Object.assign(key, { l: 0, r: 0, j: 0, h: 0, c: 0, d: 0 }); return game.p; };
const powers = worlds.map(w => w.power).filter(Boolean);
for (const l of LESSONS.slice(1)) assert(powers.includes(l.power));
let p = enter(0); const gate = game.level.blocks.find(b => b.style === 'gate');
p.x = gate.x - 60; p.y = 11 * 40 - 38; p.inv = 99; key.r = 1; steps(240); assert(!gate.gone && p.x < gate.x, 'the gate is shut');
game.foes[0].out = 1; steps(120); assert(gate.gone && p.x > gate.x, 'and opens'); assert(game.foes[1].on);
p = enter(4); const c = game.level.blocks.find(b => b.crust); p.x = c.x + c.w / 2 - 11; p.y = c.y - 38; steps(20);
edge.j = key.j = 1; steps(30); edge.d = 1; steps(90); key.j = 0; assert(c.gone, 'through the crust'); key.r = 1; steps(600, () => { if (p.x > game.level.finish) key.r = 0; }); assert(p.x > game.level.finish && p.g, 'and out along the tunnel');
assert.deepEqual(buttonsIn('Jump, then hold Hook near a ring.'), ['bH']); assert.deepEqual(buttonsIn('Tea chests. Charge!'), ['bC']); assert.deepEqual(buttonsIn('Buffalo charge when you get close. Jump them.'), []); assert.deepEqual(buttonsIn('{jump} at the wall, hold {right}'), ['bR', 'bJ']);
console.log('PASS the practice village and the lessons');
