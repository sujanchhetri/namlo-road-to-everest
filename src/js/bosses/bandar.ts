// Thulo Bandar, Pokhara: throws guavas, leaps at the player, then sits dizzy.
import type { Kind } from './common.ts';
import type { Boss, Player } from '../types.ts';
import { clamp } from '../config.ts';
import { game } from '../state.ts';
import { sfx } from '../audio.ts';
import { go, lost, face, tire, slam } from './common.ts';
const GRAVITY = 1900, AIR = .78;                 // leap gravity and time

function startThrow(b: Boss) { b.shots = 2 + lost(b); go(b, 'throw', .75); }
function leapTo(b: Boss, x: number) {
  b.vx = (clamp(x - b.w / 2, b.lo, b.hi - b.w) - b.x) / AIR; b.vy = -GRAVITY * AIR / 2;
  b.d = Math.sign(b.vx) || b.d; go(b, 'leap'); sfx('jump');
}
function throwFruit(b: Boss, p: Player) {
  const x = b.x + b.w / 2 + b.d * 20, y = b.y - 6, s = .95;
  game.fruit.push({ x, y, w: 12, h: 12, vx: clamp((p.x + 5 - x) / s, -560, 560), vy: clamp((p.y + 20 - y) / s - 450 * s, -560, 120) });
  sfx('hook');
}
function land(b: Boss) {
  b.y = b.ground - b.h; b.vx = b.vy = 0;
  slam(b, !b.retreat);
  if (b.retreat) { b.retreat = 0; startThrow(b); }
  else if (--b.leaps > 0) go(b, 'crouch', .45); else tire(b);
}

export default {
  begin: startThrow,                             // after his roar, and after a dizzy spell
  states: {
    throw(b: Boss, p: Player) {
      face(b, p);
      if (b.t > 0) return;
      if (b.shots-- > 0) { throwFruit(b, p); b.t = .72 - lost(b) * .08; }
      else { b.leaps = 1 + lost(b); go(b, 'crouch', .6); }
    },
    crouch(b: Boss, p: Player) { face(b, p); if (b.t < 0) leapTo(b, p.x + 11); },
    leap(b: Boss, p: Player, dt: number) {
      b.x += b.vx * dt; b.vy += GRAVITY * dt; b.y += b.vy * dt;
      if (b.vy > 0 && b.y + b.h >= b.ground) land(b);
    },
    hit(b: Boss, p: Player) { if (b.t < 0) { b.retreat = 1; leapTo(b, p.x > (b.lo + b.hi) / 2 ? b.lo : b.hi); } },
    out(b: Boss, p: Player, dt: number) { b.vy += 1100 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.spin += 7 * dt; if (b.t < 0) b.on = 0; },
  },
  leave(b: Boss, p: Player) { b.vy = -420; b.vx = (p.f || 1) * 70; },
} satisfies Kind;
