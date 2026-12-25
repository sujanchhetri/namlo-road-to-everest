// Particles and floating labels.
import { TAU, calm } from './config.js';
import { game } from './state.js';
import { t as say } from './lang.js';

export function burst(x, y, c, n = 10, s = 160, petal = 0) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU, v = s * (.3 + Math.random() * .7);
    game.bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, c, t: .5 + Math.random() * .5, r: 2 + Math.random() * 3, g: petal ? 150 : 500, petal, a });
  }
}
export function dust(x, y, dir = 0) {
  game.bits.push({ x, y: y - 3, vx: dir * (30 + Math.random() * 40), vy: -20 - Math.random() * 25, c: '#efe3c8', t: .45, r: 3 + Math.random() * 3, g: 0, puff: 1 });
}
export const label = (x, y, s, t = 1.4) => game.pops.push({ x, y, s: say(s), t });
export const shake = t => { if (!calm) game.shake = t; };

export function updateEffects(dt) {
  for (const b of game.bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += b.g * dt; b.t -= dt; if (b.petal) { b.vx *= 1 - 2 * dt; b.a += 5 * dt; } if (b.puff) b.r += 9 * dt; }
  game.bits = game.bits.filter(b => b.t > 0);
  for (const o of game.pops) { o.y -= 26 * dt; o.t -= dt; }
  game.pops = game.pops.filter(o => o.t > 0);
  game.shake = Math.max(0, game.shake - dt);
}
