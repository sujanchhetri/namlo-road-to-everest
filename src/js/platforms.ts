// Everything in the ground that moves: boats, awnings, old planks, kites, prayer wheel doors and the monsoon flood.
import type { Block, LevelData, Wheel } from './types.ts';
import { T, clamp, ease, hit } from './config.ts';
import { game } from './state.ts';
import { sfx } from './audio.ts';
import { label } from './effects.ts';
import { drift, roll } from './drift.ts';
import { moveGear } from './gear.ts';
const { sin, cos, PI, abs } = Math;

// The lake rises and sinks again. Four parts of a cycle: low, rising, high, sinking.
export function floodAt(f: NonNullable<LevelData['flood']>, t: number) {                  // 0 is low, 1 is high
  const [low, rise, high, sink] = f.time; let q = t % (low + rise + high + sink);
  if (q < low) return 0;
  if ((q -= low) < rise) return .5 - .5 * cos(q / rise * PI);
  if ((q -= rise) < high) return 1;
  return .5 + .5 * cos((q - high) / sink * PI);
}
export function movePlatforms(dt: number) {
  const L = game.level, d = L.data;
  if (d.flood) L.water = (d.water - (d.water - d.flood.top) * floodAt(d.flood, game.clock)) * T;
  for (const b of L.boats) if (b.log) drift(b, dt, L.water); else { b.v = b.dir * b.s; b.x += b.v * dt; if (b.x > b.b) b.dir = -1; if (b.x < b.a) b.dir = 1; if (d.flood && !b.tuin) b.y = L.water - .9 * T; }
  for (const a of L.awnings) a.k *= 1 - 7 * dt;
  for (const a of L.awnings) if (a.beat) roll(a);
  for (const q of L.planks) if (q.t >= 0) { q.t += dt; const h = q.hold ?? .55; if (q.t > h) q.dy += (q.t - h) * 900 * dt + 60 * dt; if (q.t > 3.2) { q.t = -1; q.dy = 0; } }
  for (const r of L.rings) if (r.kite) { const a = game.clock / r.time * PI * 2 + r.lag; r.x = r.x0 + sin(a) * r.dx; r.y = r.y0 + sin(a * 2) * r.dy; }
  for (const w of L.wheels) turn(w, dt);
  moveGear(dt);
  for (const b of L.blocks) if (b.style === 'gate') gate(b, dt);
}
function gate(b: Block, dt: number) {                           // shut until every animal before it is gone
  if (b.gone) { b.k = Math.min(1, b.k + dt * 1.6); return; }
  if (game.foes.some(f => f.on && !f.out && f.a < b.x)) return;
  b.gone = 1; game.level.solids = game.level.solids.filter(s => s !== b); sfx('camp'); label(b.x + b.w / 2, b.y - 20, game.level.data.gate!, 2.4);
}
function turn(w: Wheel, dt: number) {                           // a prayer wheel, spun by walking past, holds its doors open for a while
  const p = game.p, near = abs(p.x + 11 - w.x) < 30 && p.y + 38 > w.y - 70 && p.y < w.y;
  if (near && w.t < w.time - .5 && abs(p.vx) + abs(p.vy) > 20) { if (w.t <= 0) sfx('camp'); w.t = w.time; }
  w.t = Math.max(0, w.t - dt); w.a += dt * (w.t > 0 ? 5 : .4);
  for (const b of game.level.blocks) if (b.id === w.id) {
    const k = b.k + ((w.t > 0 ? 1 : 0) - b.k) * ease(dt, 7), y = b.y0 - k * (b.h - 8);
    if (k < b.k && hit(p, { x: b.x, y, w: b.w, h: b.h })) continue;        // never shuts on anyone
    b.k = clamp(k, 0, 1); b.y = y;
  }
}
