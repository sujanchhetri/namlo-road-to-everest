// The drums and hanging ladders must carry whoever stands on them, a loose ladder must hold long enough to cross, and the bear must sleep until he feels steps.
import assert from 'node:assert/strict';
import { kept } from './stubs.mjs';
const { worlds } = await import('../src/js/levels/index.js'), ids = worlds.map(w => w.id);
kept['namlo.save'] = JSON.stringify({ layout: 7, done: ids, stages: ids });
const { game } = await import('../src/js/state.js'), { loadLevel, reset } = await import('../src/js/world.js'), { move, act } = await import('../src/js/sim.js');
const steps = (n, f) => { for (let i = 0; i < n; i++) { move(1 / 120); act(1 / 120); f?.(i); } };
const enter = id => { game.world = ids.indexOf(id); game.stage = 2; loadLevel(worlds[game.world].stages[2]); reset(); game.mode = 'play'; return game.p; };
for (const id of ['ilam', 'everest']) {          // a full turn, and a full swing, without a step of his own
  const p = enter(id), L = game.level; game.foes = []; L.winds = []; steps(1); const g = L.gear[0]; p.x = g.x + g.w / 2 - 11; p.y = g.y - 38; p.vy = 0; steps(40);
  steps(120 * 9, () => { assert(game.p === p && p.g && p.ride === g, `stays on, ${id}`); assert(Math.abs(p.x + 11 - g.x - g.w / 2) < 3); });
}
{ const p = enter('everest'), q = game.level.planks.find(d => d.drop); p.x = q.x + 20; p.y = q.y - 38; steps(110); assert(p.g, 'the ladder holds for a while'); steps(60); assert(!p.g || game.p !== p, 'and then it falls'); }
{ const p = enter('rara'), f = game.foes.find(b => b.nap); p.x = f.x - 6 * 40; p.y = f.y; steps(60); assert(f.nap && f.s === 'nap', 'sleeps'); p.x = f.x; p.y = f.y - 200; steps(20); assert(f.nap, 'does not mind who is above him'); p.x = f.x - 2.6 * 40; p.y = f.y; steps(30); assert(!f.nap, 'wakes'); }
{ const p = enter('rara'), l = game.level.lanterns[0]; assert(!l.on); p.x = l.x - 11; p.y = l.y - 38; steps(5); assert(l.on, 'lights up'); }
for (const w of worlds) for (const s of w.stages) { loadLevel(s); const L = game.level; assert(!(L.gear.some(g => g.swing) && L.fair.some(q => q.kind === 'jhula')), `rope ladders or swing boats, not both: ${s.stage}`); }
console.log('PASS drums, ladders, lanterns and the bear');
