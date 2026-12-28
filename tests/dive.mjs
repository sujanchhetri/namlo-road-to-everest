// The danphe's dive must open the crusted snow, and there must be a way back out of the hollow.
import assert from 'node:assert/strict';
import { kept } from './stubs.mjs';
const { worlds } = await import('../src/js/levels/index.ts'), ids = worlds.map(w => w.id);
kept['namlo.save'] = JSON.stringify({ layout: 7, done: ids, stages: ids });
const { game } = await import('../src/js/state.ts'), { loadLevel, reset } = await import('../src/js/world.ts'), { key, edge } = await import('../src/js/input.ts'), { move, act } = await import('../src/js/sim.ts');
const steps = (n, f) => { for (let i = 0; i < n; i++) { f?.(i); move(1 / 120); act(1 / 120); } };
for (const w of [ids.indexOf('rara'), ids.indexOf('everest')]) {
  game.world = w; game.stage = 0; loadLevel(worlds[w]); reset(); game.mode = 'play'; game.foes = [];
  const p = game.p, c = game.level.blocks.find(b => b.crust), floor = game.level.solids.filter(s => !s.block && s.x <= c.x && s.x + s.w > c.x)[0].y;
  p.x = c.x + c.w / 2 - 11; p.y = c.y - 38; steps(20); assert(p.g, 'stands on the crust');
  edge.j = 1; key.j = 1; steps(30); edge.d = 1; steps(120); key.j = 0;
  assert(c.gone && game.level.secret.seen, 'dives through'); assert.equal(Math.round(p.y + 38), floor);
  p.x = c.x + c.w / 2 - 11; key.j = 1; edge.j = 1; steps(36); edge.j = 1; steps(60, () => { key.r = 1; }); steps(60);
  assert(p.y + 38 <= c.y + 2, `gets out again, world ${w}`); Object.assign(key, { j: 0, r: 0 });
}
console.log('PASS the dive');
