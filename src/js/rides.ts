// Rides: platforms that keep to a path of their own, and flowers that open and close. Janakpur's rickshaws, big wheels, swing boats, painted fish and lotuses.
// Where each one is depends only on the clock, so nothing has to be saved or reset. The y of a ride is the height you stand on.
import type { Fair, LevelData, Pt, Wind } from './types.ts';
import { T, TAU } from './config.ts';
import { game } from './state.ts';
const { sin, cos } = Math;

/* rides: [kind, x, y, width, { dx, dy, time, lag }]: once around in `time` seconds. A rickshaw or an elephant goes back and forth, a fish or a balloon rises and dips twice on its way.
   bigwheels: [x, y, radius, gondolas, time]. Turns clockwise. A minus sign before the time turns it the other way.
   swingboats: [x, y, length, reach in radians, time, width, lag]: hangs from x, y.
   blooms: [kind, x, y, width, seconds open, seconds shut, lag]: can only be stood on while it is open. */
export function makeRides(d: LevelData) {
  const ride = (kind: string, w: number, more: Partial<Fair>) => ({ belt: 1, ride: 1, kind, w: w * T, h: 12, v: 0, dy: 0, ...more });
  return [
    ...(d.fair ?? []).map(([kind, x, y, w, { dx = 0, dy = 0, time = 8, lag = 0 }]) => ride(kind, w, { at: (t: number) => { const a = t / time * TAU + lag; return [x * T + sin(a) * dx * T, y * T + sin(a * 2) * dy * T]; } })),
    ...(d.bigwheels ?? []).flatMap(([x, y, r, n, time]) => Array.from({ length: n }, (_, i) => ride('gondola', 2.4, { i, at: (t: number) => { const a = (t / time + i / n) * TAU; return [(x - 1.2) * T + sin(a) * r * T, y * T - cos(a) * r * T + 34]; } }))),
    ...(d.swingboats ?? []).map(([x, y, long, reach, time, w = 3, lag = 0]) => ride('jhula', w, { px: x * T, py: y * T, at: (t: number) => { const a = sin(t / time * TAU + lag) * reach; return [(x - w / 2) * T + sin(a) * long * T, y * T + cos(a) * long * T]; } })),
    ...(d.blooms ?? []).map(([kind, x, y, w, open, shut, lag = 0]) => ride(kind, w, { bloom: 1, open, shut, lag, k: 1, at: (): Pt => [x * T, y * T] })),
  ].map(q => { [q.x, q.y] = q.at!(0); return q; }) as Fair[];
}
// How far a flower is open, 0 to 1. It trembles for a while before it shuts.
export function bloomAt(q: Fair, t: number) {
  const u = (t + q.lag!) % (q.open! + q.shut!);
  return { k: Math.min(1, u / .3, Math.max(0, (q.open! - u) / .25)), warn: u < q.open! && u > q.open! - .8 };
}
export function moveRides(dt: number) {
  const p = game.p, t = game.clock;
  for (const q of game.level.fair) {
    if (q.bloom) { const { k, warn } = bloomAt(q, t); q.k = k; q.warn = warn; q.dy = k > .5 ? 0 : 99; continue; }      // a platform that has sunk this far holds nobody
    const [a, b] = q.at(t), [a0, b0] = q.at(t - dt); q.v = (a - a0) / (dt || 1); q.x = a; q.y = b;
    if (p?.g && p.ride === q) p.y += b - b0;
  }
}
