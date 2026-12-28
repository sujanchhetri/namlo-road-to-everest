// Particles and floating labels.
import { TAU, calm } from './config.ts';
import { game } from './state.ts';

export function burst(x: number, y: number, c: string, n = 10, s = 160, petal = 0) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU, v = s * (.3 + Math.random() * .7);
    if (petal && i % 3 === 1) { game.bits.push({ x, y, vx: Math.cos(a) * s * 1.1, vy: Math.sin(a) * s * 1.1, c: '#fff6c4', t: .28 + Math.random() * .2, r: 1.3 + Math.random(), g: -60, slow: 5 }); continue; }   // a spark between the petals
    if (c === '#fff3dc' && !petal && i % 2) { game.bits.push({ x, y, vx: Math.cos(a) * v * .8, vy: Math.sin(a) * v * .5 - 10, c, t: .34 + Math.random() * .14, r: 3 + Math.random() * 3, g: 0, puff: 1, slow: 5 }); continue; }   // a hit is mostly a soft puff
    game.bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, c, t: .5 + Math.random() * .5, r: 2 + Math.random() * 3, g: petal ? 150 : 500, petal, a });
  }
}
export function dust(x: number, y: number, dir = 0) {
  game.bits.push({ x, y: y - 3, vx: dir * (45 + Math.random() * 55), vy: -12 - Math.random() * 26, c: Math.random() < .5 ? '#efe3c8' : '#dccbaa', t: .32 + Math.random() * .2, r: 2 + Math.random() * 2.6, g: -30, puff: 1, slow: 4 });   // shoots out, slows down and lifts
}
export const label = (x: number, y: number, s: string, t = 1.4) => game.pops.push({ x, y, s, t });
export const shake = (t: number) => { if (!calm) game.shake = t; };

export function updateEffects(dt: number) {
  for (const b of game.bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += b.g * dt; b.t -= dt; if (b.petal) { b.vx *= 1 - 2 * dt; b.a! += 5 * dt; } if (b.puff) b.r += 9 * dt; if (b.slow) { const k = Math.max(0, 1 - b.slow * dt); b.vx *= k; b.vy *= k; } }
  game.bits = game.bits.filter(b => b.t > 0);
  for (const o of game.pops) { o.y -= 26 * dt; o.t -= dt; }
  game.pops = game.pops.filter(o => o.t > 0);
  game.shake = Math.max(0, game.shake - dt);
}
