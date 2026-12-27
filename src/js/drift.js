// Things with a will of their own: logs on the current, awnings that are rolled in and out, and dust that comes in waves.
import { T, clamp, ease } from './config.js';
import { game } from './state.js';

// [from, to, speed, how many]: logs on an endless round. They come up at one end and go under at the other. A log sinks slowly under a weight, and comes up again without it.
export const logs = d => (d.logs ?? []).flatMap(([a, b, s, n = 1]) => Array.from({ length: n }, (_, i) => ({
  boat: 1, log: 1, x: (a + (b - a) * (i + .5) / n) * T, y: 0, w: 2.6 * T, h: 12, a: a * T, b: b * T, s, dir: Math.sign(s), v: s, sink: 0, color: 'log' })));
export function drift(b, dt, water) {
  const lo = Math.min(b.a, b.b), hi = Math.max(b.a, b.b); b.x += b.s * dt;
  if (b.x > hi || b.x < lo) { b.x = b.s > 0 ? lo : hi; b.sink = 0; }
  b.sink = clamp(b.sink + (game.p.g && game.p.ride === b ? 19 : -40) * dt, 0, 90);
  const end = Math.min(b.x - lo, hi - b.x) / T;  // near either end it is under water
  b.y = water - 15 + b.sink + 40 * clamp(1 - end / .9, 0, 1);
}
// An awning with a beat is out for a while, then rolled up. dy moves it out of reach.
export function roll(a) {
  const [open, shut, lag = 0] = a.beat, q = (game.clock + lag) % (open + shut);
  a.o = clamp(Math.min(q / .3, (open + .3 - q) / .3), 0, 1); a.last = q < open ? open - q : 0; a.dy = a.o > .5 ? 0 : 999;
}
// dust: { from, to, gust, lull } keeps time with the winds of the stage, and thickens just before they blow.
export function dusty(p, dt) {
  const d = game.level.data.dust; if (!d) return;
  const here = p.x > d.from * T && p.x < d.to * T, q = game.clock % (d.gust + d.lull), k = q < d.gust || q > d.gust + d.lull - .7 ? 1 : .3;
  game.sky += ((here ? k : 0) - game.sky) * ease(dt, 2.6);
}
