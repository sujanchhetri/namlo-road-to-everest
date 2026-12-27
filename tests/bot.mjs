// Plays one stage from checkpoint to checkpoint, boss included, with only the powers a first visit has.
// It searches the real rules: short moves are tried from every place reached so far, the most promising first.
// Run: node tests/bot.mjs <world> <stage> [easy|normal|hard] [first checkpoint]
import { kept } from './stubs.mjs';
const [wi, si, rank = 'normal', from = 0, only] = process.argv.slice(2), { worlds } = await import('../src/js/levels/index.js'), { JOBS } = await import('../src/js/levels/jobs.js');
const { LESSONS } = await import('../src/js/levels/lessons.js'), lesson = wi === 'practice' ? LESSONS[+si] : null;
const job = wi === 'job' ? JOBS[+si] : null, rush = wi === 'rush', W = lesson ? worlds.findIndex(w => w.power === lesson.power && lesson.power) : rush ? +si : job ? job.world : +wi, S = rush ? 3 : lesson ? 0 : job ? job.stage : +si;      // node tests/bot.mjs practice 0 plays the practice village, job 3 plays a side job, and rush 3 an arena of the boss rush
kept['namlo.difficulty'] = String(['easy', 'normal', 'hard'].indexOf(rank));
const ids = worlds.map(w => w.id);
kept['namlo.save'] = JSON.stringify({ layout: 7, done: ids.slice(0, rush ? ids.length - 1 : W + !!(job || lesson)), stages: ids.slice(0, rush ? ids.length - 1 : W + !!(job || lesson)), seen: [], best: {}, gold: {}, runs: {} });
const { game } = await import('../src/js/state.js');
const { loadLevel, reset, spawn } = await import('../src/js/world.js');
const { key, edge } = await import('../src/js/input.js');
const { move, act } = await import('../src/js/sim.js');
const { STEP: TICK, T } = await import('../src/js/config.js'), { rules } = await import('../src/js/difficulty.js'), HZ = +process.env.HZ || 0, STEP = (HZ ? 1 / HZ : TICK) * rules().speed;   // as the game steps on this level
const { has } = await import('../src/js/journey.js'), { mapOf, limit, quick } = await import('../src/js/jobs.js'), { arena } = await import('../src/js/rush.js');

const data = lesson ?? (rush ? arena(W) : job ? mapOf(job) : worlds[W].stages[S]), name = lesson ? `Practice ${lesson.power ?? 'village'}` : rush ? `Boss rush ${W + 1}` : job ? job.name : `${worlds[W].name} ${S + 1}`;
game.world = W; game.stage = S; loadLevel(data); reset(); game.mode = 'play';
game.items = game.items.filter(i => i.k !== 'gold');
const L = game.level, SCALARS = ['camp', 'saved', 'hearts', 'shield', 'crane', 'time', 'falls', 'clock', 'rockT', 'shake', 'sky', 'boss', 'p', 'slide'];
const live = () => [game.p, game.p.a, ...game.foes, ...game.items, ...L.boats, ...L.awnings, ...L.planks, ...L.rings, ...L.blocks, ...L.wheels, ...L.ice, ...L.winds, ...L.rides, ...L.lamps, ...(game.boss ? [game.boss] : []), ...(game.slide ? [game.slide] : [])];
function save() {
  return { g: Object.fromEntries(SCALARS.map(k => [k, game[k]])), o: live().map(r => [r, { ...r }]), rocks: game.rocks.map(r => ({ ...r })), fruit: game.fruit.map(r => ({ ...r })), waves: game.boss?.waves.map(w => ({ ...w })), solids: L.solids, water: L.water, seen: L.secret?.seen };
}
function load(s) {
  Object.assign(game, s.g); for (const [r, c] of s.o) Object.assign(r, c);
  game.rocks = s.rocks.map(r => ({ ...r })); game.fruit = s.fruit.map(r => ({ ...r })); if (game.boss) game.boss.waves = s.waves.map(w => ({ ...w }));
  L.solids = s.solids; L.water = s.water; game.bits = []; game.pops = [];
}
const POWERS = { charge: has('charge') };
const MOVES = [[0, 1, 0, 0, 0], [0, 1, 1, 0, 0], [0, 0, 0, 0, 0], [0, 0, 1, 0, 0], [1, 0, 0, 0, 0], [1, 0, 1, 0, 0], [0, 1, 0, 1, 0], [0, 0, 0, 1, 0], [1, 0, 0, 1, 0], ...(POWERS.charge ? [[0, 1, 0, 0, 1], [1, 0, 0, 0, 1]] : []), ...(has('dive') && !data.secret && L.blocks.some(b => b.crust) ? [[0, 0, 0, 0, 0, 1]] : [])];   // it dives only where the way leads through a cracked slab
const N = Math.round(11 * TICK / STEP);                                    // steps in one move, about a tenth of a second
function run(m, held) {                          // returns 'dead' after a fall
  const [l, r, j, h, c, d = 0] = m, falls = game.falls, p = game.p;
  Object.assign(key, { l, r, j, h, c }); edge.j = j && !held ? 1 : 0; edge.c = c; edge.d = d;
  for (let i = 0; i < N; i++) { move(STEP); act(STEP); if (game.p !== p || game.falls > falls) return 'dead'; }
}
const R = Math.round, full = game.hearts;
function cell() {
  const p = game.p, b = game.boss, hot = b && b.s !== 'wait' && !b.beaten;
  const base = [R(p.x / 20), R(p.y / 20), R(p.vx / 140), R(p.vy / 200), p.g, p.hook ? 1 : 0, p.leap, p.dash > 0 ? 1 : 0, Math.ceil(p.rest * 4), p.load, game.hearts];
  if (hot) base.push(b.s, b.hp, R(b.x / 50), b.shots, b.runs, b.leaps, R(b.t * 4), b.retreat, b.mask ? [R(b.mask.x / 30), R(b.mask.y / 30)] : 0); else base.push(R(game.clock / DUST) % 40);
  return base.join();
}
const DUST = .5;
function search(goal, dist, limit, hurtCost = 4) {
  const heap = [], seen = new Set(), push = n => { heap.push(n); let i = heap.length - 1; while (i) { const q = (i - 1) >> 1; if (heap[q].f <= n.f) break; heap[i] = heap[q]; i = q; } heap[i] = n; };
  const pop = () => { const top = heap[0], n = heap.pop(); if (heap.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1].f < heap[c].f) c++; if (heap[c].f >= n.f) break; heap[i] = heap[c]; i = c; } heap[i] = n; } return top; };
  const dark = () => L.lamps.filter(l => l.id && !(l.t > 0) && Math.abs(l.x - game.p.x) < 640).length * .7;   // an oil lamp still to light is a way still to go
  const t0 = game.time, h0 = game.hearts, cost = () => dark() + game.time - t0 + (h0 - game.hearts) * hurtCost + (game.shield ? 0 : hurtCost / 2) + dist() * 1.6;
  push({ s: save(), f: 0, held: 0, path: null }); let n = 0, far = 0;
  while (heap.length && n < limit) {
    const node = pop(); n++;
    for (const [i, m] of MOVES.entries()) {
      load(node.s); if (m[2] && node.held && !game.p.g && game.p.vy > 0 && !has('coat') && i === 3) continue;
      for (const held of m[2] && node.held ? [1, 0] : [0]) {
        load(node.s); if (run(m, held)) continue;
        far = Math.max(far, game.p.x / T);
        const path = [i, held, node.path];
        if (goal()) return { ok: 1, n, path, time: game.time - t0, lost: h0 - game.hearts };
        const k = cell(); if (seen.has(k)) continue; seen.add(k);
        push({ s: save(), f: cost(), held: m[2], path });
      }
    }
  }
  return { ok: 0, n, far };
}
// A boss sets the pace, so every line of play moves on together, and only the safest few hundred go on.
function duel(width = 220, depth = 260) {
  const b = game.boss, hp = b.hp, t0 = game.time, h0 = game.hearts; let row = [{ s: save(), held: 0 }], n = 0;
  for (let d = 0; d < depth; d++) {
    const next = new Map();
    for (const node of row) for (const [i, m] of MOVES.entries()) {
      if (m[3]) continue;
      load(node.s); if (run(m, node.held && m[2])) continue;
      n++;
      if (b.hp < hp) return { ok: 1, n, time: game.time - t0, lost: h0 - game.hearts };
      const k = cell(), near = Math.abs(b.x + b.w / 2 - game.p.x - 11), score = (h0 - game.hearts) * 9 + (game.shield ? 0 : 4) + (b.mask ? (Math.abs(b.mask.x - game.p.x - 11) + Math.abs(b.mask.y - game.p.y - 19)) / 60 : b.s === 'dizzy' ? near / 60 : Math.abs(near - 170) / 300) + Math.random();
      if (!(next.get(k)?.score <= score)) next.set(k, { s: save(), held: m[2], score });
    }
    row = [...next.values()].sort((q, r) => q.score - r.score).slice(0, width);
    if (!row.length) break;
  }
  return { ok: 0, n, far: game.p.x / T };
}
// How far is left: along the route's checkpoints, across and up.
const camps = L.camps, report = []; let bad = 0, total = 0;
const heading = (x, y) => () => { const p = game.p, dx = Math.abs(x - p.x - 11), dy = p.y + 38 - y; return dx / 225 + Math.max(0, Math.abs(dy) - dx * .9) / 330; };
if (job) {                                       // one run from start to finish, by way of everyone who is lost
  const stops = [...(job.lost ?? []).map(([x, y], i) => [() => !game.items.filter(q => q.k === 'lost')[i].on, heading(x * T, y * T)]), [() => game.p.x > data.finish * T && game.p.g, heading(data.finish * T + 20, data.summitFlag.y * T)]];
  const route = job.lost ? stops : [...camps.slice(1).map((c, i) => [() => game.camp > i, heading(c.x, c.y)]), stops.at(-1)]; let r, k = 0;
  for (const [goal, dist] of route) { r = search(goal, dist, 120000); if (!r.ok) break; total += r.time; k++; }
  const ok = r.ok && (job.lost || (total * 1.9 < limit(job, 1) && total * 1.25 < quick(job, 1)));
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}: ${k} of ${route.length} legs, ${total.toFixed(1)}s at full speed${job.time ? `, limit ${job.time}, bonus ${job.fast}` : ''}${r.ok ? '' : `, stuck at x ${r.far?.toFixed(1)}`}`); process.exit(ok ? 0 : 1);
}
for (let c = +from; c < (only ? +from + 1 : camps.length); c++) {
  game.boss = null; game.camp = c; spawn(); game.hearts = full; game.shield = 1; game.rocks = []; game.fruit = [];
  const next = camps[c + 1], t = Date.now(); let r;
  if (next) r = search(() => game.camp > c, heading(next.x, next.y), 26000);
  else if (data.boss) {
    r = search(() => game.boss.s !== 'wait' && game.p.g, heading(game.boss.lo + 90, game.boss.ground), 26000); let time = r.time;
    while (r.ok && !game.boss.beaten) {          // one hit at a time
      r = duel(); time += r.time; r.hits = game.boss.max - game.boss.hp;
    }
    if (r.ok) { game.hearts = full; const x = data.finish * T; r = search(() => game.p.x > x && game.p.g, () => Math.max(0, x - game.p.x) / 225, 26000); r.time += time; }
  } else { const x = data.finish * T; r = search(() => game.p.x > x && game.p.g, () => Math.max(0, x - game.p.x) / 225, 26000); }
  if (!r.ok) bad++; else total += r.time;
  report.push(`${r.ok ? 'ok  ' : 'FAIL'} ${name} from checkpoint ${c} (x ${data.camps[c][0]}) ${r.ok ? `${r.time.toFixed(1)}s, ${r.lost} hearts lost` : `furthest x ${r.far?.toFixed(1)} hits ${r.hits ?? '-'}`}, ${r.n} places, ${((Date.now() - t) / 1000).toFixed(1)}s`);
  if (process.env.V || !r.ok) console.log(report.at(-1));
}
console.log(`${bad ? 'FAIL' : 'PASS'} ${name} ${rank}: ${camps.length - bad} of ${camps.length} legs, about ${Math.round(total)}s at full speed`);
process.exit(bad ? 1 : 0);
