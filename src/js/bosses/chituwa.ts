// Hiun Chituwa, Mustang: a snow leopard. Melts into a crag, pounces from it and skids, and after her
// last pounce slides into a gate and is left dizzy. Each hit adds a pounce.
import type { Kind } from './common.ts';
import type { Boss, Player } from '../types.ts';
import { clamp } from '../config.ts';
import { game } from '../state.ts';
import { dust } from '../effects.ts';
import { sfx } from '../audio.ts';
import { go, lost, face, tire, slam } from './common.ts';
const GRAVITY = 1900, HIGH = 186, EDGE = 70;      // crag height, and how far each crag stands from its gate

function leap(b: Boss, tx: number, ty: number, air: number, s: string) {               // tx and ty are where her top left corner lands
  b.vx = (tx - b.x) / air; b.vy = (ty - b.y) / air - GRAVITY * air / 2;
  b.d = Math.sign(b.vx) || b.d; go(b, s, air); sfx('jump');
}
function fly(b: Boss, dt: number) { b.x += b.vx * dt; b.vy += GRAVITY * dt; b.y += b.vy * dt; return b.t < 0; }
function climb(b: Boss) {                              // up to the crag on the far side from the player
  const left = game.p.x > (b.lo + b.hi) / 2;
  b.retreat = 1; leap(b, (left ? b.lo + EDGE : b.hi - EDGE) - b.w / 2, b.ground - HIGH - b.h, .62, 'climb');
}
const hunt = (b: Boss) => { b.leaps = 1 + lost(b); climb(b); };

export default {
  begin: hunt,
  states: {
    climb(b: Boss, p: Player, dt: number) { if (fly(b, dt)) { b.y = b.ground - HIGH - b.h; b.vx = b.vy = 0; b.retreat = 0; go(b, 'stalk', .9 - lost(b) * .15); } },
    stalk(b: Boss, p: Player) { face(b, p); if (b.t < 0) { go(b, 'aim', .62 - lost(b) * .06); sfx('roar'); } },
    aim(b: Boss, p: Player) {
      face(b, p);
      if (b.t > .26) b.mark = clamp(p.x + 11, b.lo + b.w / 2, b.hi - b.w / 2);       // then she commits to that spot
      if (b.t < 0) leap(b, b.mark - b.w / 2, b.ground - b.h, .6, 'pounce');
    },
    pounce(b: Boss, p: Player, dt: number) {
      if (!fly(b, dt)) return;
      b.y = b.ground - b.h; b.vy = 0; b.leaps--; slam(b, false);
      b.x = clamp(b.x, b.lo, b.hi - b.w); go(b, 'land', .3);
    },
    land(b: Boss) { if (b.t < 0) { b.vx = 400; go(b, 'skid'); } },
    skid(b: Boss, p: Player, dt: number) {                             // short slides between pounces; the last one goes all the way
      b.x += b.d * b.vx * dt;
      if (b.leaps > 0) b.vx -= 620 * dt;
      if (Math.random() < dt * 34) dust(b.x + b.w / 2 + b.d * 30, b.ground, -b.d);
      const crash = b.x < b.lo || b.x + b.w > b.hi;
      b.x = clamp(b.x, b.lo, b.hi - b.w);
      if (b.leaps > 0 && (crash || b.vx < 40)) { b.vx = 0; go(b, 'rest', .35); }
      else if (crash) { b.vx = 0; slam(b, false); tire(b, 3.3); }
    },
    rest(b: Boss) { if (b.t < 0) climb(b); },
    hit(b: Boss) { if (b.t < 0) hunt(b); },
    out(b: Boss, p: Player, dt: number) { b.d = 1; b.x += 270 * dt; b.gait += 270 * dt; b.y = b.ground - b.h - Math.abs(Math.sin(b.gait / 62)) * 34; if (b.x > game.level.width) b.on = 0; },
  },
  leave(b: Boss) { b.y = b.ground - b.h; },            // bounds away past the city wall
} satisfies Kind;
