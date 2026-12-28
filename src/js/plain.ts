// The southern plain: lotus leaves that sink slowly under you, ox-carts through the fords, cranes that carry you, and oil lamps that open old doors.
import type { Block, Lamp, LevelData, Player, Ride } from './types.ts';
import { T, clamp, ease, hit } from './config.ts';
import { game } from './state.ts';
import { sfx } from './audio.ts';
import { burst, label } from './effects.ts';
const { abs, cos, PI } = Math;
const DEEP = 36, REST = 1.1;                      // how far a leaf goes down before it lets go, and how long carts and cranes wait

/* rides: ['lotus', x, y, width, drift, seconds, lag], ['cart', x, y, to x, speed], ['crane', x, y of her back, to x, to y, seconds].
   Each is a belt to the player, so it carries him along; what it moves up or down is added here. */
const HOME = (r: Ride) => ({ x: r.x0, y: r.y0, deep: 0, dy: 0, v: 0, s: 'home', t: REST, u: 0, dir: 1, turn: 1, on: 0 });
const make = {
  lotus: ([w, drift = 0, time = 6, lag = 0]: number[]) => ({ w: w * T, drift: drift * T, time, lag }),
  cart: ([to, speed]: number[]) => ({ w: 3.2 * T, x1: to * T, speed }),
  crane: ([to, high, time]: number[]) => ({ w: 1.7 * T, x1: to * T, y1: high * T, time }),
};
export const growRides = (d: LevelData) => (d.rides ?? []).map(([kind, x, y, ...more]) => { const r = { belt: 1, kind, x0: x * T, y0: y * T, h: 12, ...make[kind](more) }; return Object.assign(r, HOME(r as unknown as Ride)); }) as unknown as Ride[];
export const growLamps = (d: LevelData) => (d.lamps ?? []).map(([x, y, id, time]) => ({ x: x * T, y: y * T, id, time, t: 0, k: 0 }));   // time: seconds it burns, or none for good
export function restPlain() { for (const r of game.level.rides) Object.assign(r, HOME(r)); for (const l of game.level.lamps) l.t = l.k = 0; }

const moves = {
  lotus(r: Ride, dt: number, on: boolean) {
    if (r.drift) r.x = r.x0 + r.drift * (.5 - .5 * cos(game.clock / r.time * PI * 2 + r.lag));
    const was = r.deep; r.deep = clamp(r.deep + (on ? (r.deep < 14 ? 20 : 27) : -40) * dt, 0, DEEP + 6);
    if (was < DEEP && r.deep >= DEEP) { r.dy = 9; sfx('splash'); burst(r.x + r.w / 2, r.y + 6, '#cfeef2', 8, 130); }   // now it carries nobody until it is up again
    if (r.deep < 6) r.dy = 0;
    r.y = r.y0 + r.deep;
  },
  cart(r: Ride, dt: number) {                                   // the oxen turn round at each end
    if ((r.t -= dt) > 0) { r.turn = clamp(r.turn + dt * 4, -1, 1); return; }
    r.x = clamp(r.x + r.dir * r.speed * dt, r.x0, r.x1);
    if (r.x === (r.dir > 0 ? r.x1 : r.x0)) { r.dir *= -1; r.t = REST; r.turn = -1; }
  },
  crane(r: Ride, dt: number, on: boolean) {                              // flies when someone sits on her back, and comes home for the next one
    r.t -= dt;
    if (r.s === 'home') { if (!on) r.t = .35; else if (r.t < 0) { r.s = 'fly'; sfx('leap'); } }
    else if (r.s === 'fly') { r.u = Math.min(1, r.u + dt / r.time); if (r.u === 1) { r.s = 'wait'; r.t = REST; } }
    else if (r.s === 'wait') { if (on) r.t = REST; else if (r.t < 0) r.s = 'back'; }
    else { r.u = Math.max(0, r.u - dt / r.time * 1.4); if (!r.u) { r.s = 'home'; r.t = .35; } }
    const e = r.u * r.u * (3 - 2 * r.u), x = r.x0 + (r.x1 - r.x0) * e; r.dir = r.s === 'back' ? -1 : 1; r.x = x; r.y = r.y0 + (r.y1 - r.y0) * Math.min(1, e * 1.25);     // up first, then on
  },
};
export function movePlain(dt: number) {
  const p = game.p, L = game.level; if (!dt || !p) return;
  for (const r of L.rides) {
    const on = p.ride === r && p.g > 0, { x, y } = r; r.on = +on;
    moves[r.kind](r, dt, on); r.v = (r.x - x) / dt; if (on) p.y += r.y - y;
  }
  for (const l of L.lamps) light(l, p, dt);
  for (const b of L.blocks) if (b.style === 'lampdoor') open(b, p, dt);
}
function light(l: Lamp, p: Player, dt: number) {                        // lit by a touch, and only from a run or a jump past it: no button to find
  const near = game.mode === 'play' && abs(p.x + 11 - l.x) < 24 && p.y + 38 > l.y - 46 && p.y < l.y;
  l.k += ((l.t > 0 ? 1 : 0) - l.k) * ease(dt, 7);
  if (l.t > 0 && l.time) { l.t -= dt; if (l.t <= 0) { l.t = 0; sfx('hook'); } }
  if (!near || l.t > (l.time ? l.time - .5 : 0)) return;
  if (!l.t) { sfx('gold'); burst(l.x, l.y - 26, '#ffcf4a', 8, 110); }
  l.t = l.time || 1;
}
function open(b: Block, p: Player, dt: number) {                         // a stone door that slides up when all of its lamps burn
  b.lamps ??= game.level.lamps.filter(l => l.id === b.id);
  const all = b.lamps.every(l => l.t > 0), k = b.k + ((all ? 1 : 0) - b.k) * ease(dt, 5), y = b.y0 - k * (b.h - 8);
  if (all && !b.was) { sfx('camp'); label(b.x + b.w / 2, b.y0 - 14, 'It opens', 1.4); } b.was = all;
  if (k < b.k && hit(p, { x: b.x, y, w: b.w, h: b.h })) return;                   // never shuts on anyone
  b.k = clamp(k, 0, 1); b.y = y;
}
// Morning fog: clear, closing, thick, opening. 0 to 1.
export function fogAt(d: LevelData) {
  const f = d.fog; if (!f) return 0;
  const c = f.clear + f.thick + 5, t = game.clock % c, s = (v: number) => v * v * (3 - 2 * v);
  return t < f.clear ? 0 : t < f.clear + 2.5 ? s((t - f.clear) / 2.5) : t < c - 2.5 ? 1 : s((c - t) / 2.5);
}
