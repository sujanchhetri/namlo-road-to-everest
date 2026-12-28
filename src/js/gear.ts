// Things that turn and swing by the clock alone: the trays of the tea drums and the ladders that hang on ropes. Also the ladders that give way, the lanterns and the bear that sleeps.
import type { Foe, Gear, LevelData, Player } from './types.ts';
import { T, TAU } from './config.ts';
import { game } from './state.ts';
import { sfx } from './audio.ts';
import { label, burst } from './effects.ts';
const { sin, cos, abs } = Math;

// drums: [x, y, radius, trays, seconds for one turn (minus turns left), lag]. swings: [x, y of the knot, width, rope, how far in radians, seconds, lag]
export const makeGear = (d: LevelData) => [
  ...(d.drums ?? []).flatMap(([x, y, r, n, time, lag = 0], drum) => Array.from({ length: n }, (_, i) => ({ gear: 1, tray: 1, drum, w: 2 * T, h: 10, v: 0, cx: x * T, cy: y * T, r: r * T, time, lag: lag + i / n * TAU }))),
  ...(d.swings ?? []).map(([x, y, w, r, arc, time, lag = 0]) => ({ gear: 1, swing: 1, w: w * T, h: 10, v: 0, cx: x * T, cy: y * T, r: r * T, arc, time, lag })),
].map(g => Object.assign(g, spot(g as Gear, 0))) as Gear[];
export const angle = (g: Gear, t: number) => (g.swing ? g.arc! * sin(t / g.time * TAU + g.lag) : t / g.time * TAU + g.lag);
export function spot(g: Gear, t: number) {                     // where it is at one moment
  const a = angle(g, t); return g.swing ? { x: g.cx + sin(a) * g.r - g.w / 2, y: g.cy + cos(a) * g.r } : { x: g.cx + cos(a) * g.r - g.w / 2, y: g.cy + sin(a) * g.r };
}
export const makeDrops = (d: LevelData) => (d.drops ?? []).map(([x, y, w]) => ({ plank: 1, drop: 1, hold: 1.1, x: x * T, y: y * T, w: w * T, h: 10, t: -1, dy: 0 }));   // a ladder with a broken anchor: [x, y, width]
export function moveGear(dt: number) {
  const L = game.level, p = game.p, t = game.clock;
  for (const g of L.gear) {
    const now = spot(g, t); Object.assign(g, now);
    if (p.ride === g && p.g) { const was = spot(g, t - dt); p.x += now.x - was.x; p.y += now.y - was.y; }      // carries whoever stands on it
  }
  if (game.mode === 'play') for (const l of L.lanterns) if (!l.on && abs(p.x + 11 - l.x) < 34 && abs(p.y + 38 - l.y) < 110) {
    l.on = 1; sfx('gold'); burst(l.x, l.y - 46, '#ffcf6b', 8, 90);
    const n = L.lanterns.filter(q => !q.on).length; label(l.x, l.y - 78, n ? 'Lit!' : 'Every lantern is lit!', n ? .8 : 2.4);
  }
}
// A sleeping bear wakes when he feels steps in the snow close by. Over his head is fine.
export function nap(f: Foe, p: Player) {
  if (!f.nap) return false;
  if (f.s === 'dizzy') { f.nap = 0; return false; }
  const dx = p.x + 11 - f.x - f.w / 2, near = abs(dx) < 3.6 * T && abs(p.y + p.h - f.y - f.h) < 30;
  if (p.g && near) { f.nap = 0; f.s = 'warn'; f.t = .9; f.d = dx < 0 ? -1 : 1; sfx('roar'); label(f.x + 29, f.y - 40, 'You woke him up!', 1.5); return true; }
  f.s = 'nap'; f.t = 1;
  if (!f.past && p.x > f.b + T) { f.past = 1; label(p.x + 11, p.y - 40, 'Still asleep. Good.', 1.6); }
  return true;
}
