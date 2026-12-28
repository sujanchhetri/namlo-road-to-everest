// Habre, Ilam: a red panda in his bamboo grove. Stands up to look big, climbs a bamboo and pelts you with shoots,
// drops on you with a shockwave, and rolls from gate to gate until he is dizzy. Each hit adds a climb.
import type { Kind } from './common.ts';
import type { Boss, Player } from '../types.ts';
import { clamp } from '../config.ts';
import { game } from '../state.ts';
import { dust } from '../effects.ts';
import { sfx } from '../audio.ts';
import { go, lost, face, tire, slam } from './common.ts';
const GRAVITY = 1900, HIGH = 176;                // how far up a bamboo he sits
const stalks = (b: Boss) => [.18, .5, .82].map(u => b.lo + (b.hi - b.lo) * u);

function leap(b: Boss, tx: number, ty: number, air: number, s: string) { b.vx = (tx - b.x) / air; b.vy = (ty - b.y) / air - GRAVITY * air / 2; b.d = Math.sign(b.vx) || b.d; go(b, s, air); sfx('jump'); }
function fly(b: Boss, dt: number) { b.x += b.vx * dt; b.vy += GRAVITY * dt; b.y += b.vy * dt; return b.t < 0; }
function climb(b: Boss) {                              // to the bamboo furthest from the player
  const spot = stalks(b).reduce((m, a) => (Math.abs(a - game.p.x) > Math.abs(m - game.p.x) ? a : m));
  b.retreat = 1; leap(b, spot - b.w / 2, b.ground - HIGH - b.h, .6, 'climb');
}
const hunt = (b: Boss) => { b.leaps = 1 + lost(b); go(b, 'stand', .8); sfx('roar'); };
function pelt(b: Boss, p: Player) {
  const a = b.x + b.w / 2, y = b.y + 10, s = .8;
  game.fruit.push({ x: a, y, w: 12, h: 12, vx: clamp((p.x + 5 - a) / s, -420, 420), vy: clamp((p.y + 20 - y) / s - 450 * s, -420, 160) }); sfx('hook');
}

export default {
  begin: hunt,
  states: {
    stand(b: Boss, p: Player) { face(b, p); if (b.t < 0) climb(b); },
    climb(b: Boss, p: Player, dt: number) { if (fly(b, dt)) { b.y = b.ground - HIGH - b.h; b.vx = b.vy = 0; b.retreat = 0; b.shots = 2 + lost(b); go(b, 'perch', .55); } },
    perch(b: Boss, p: Player) {
      face(b, p);
      if (b.t > 0) return;
      if (b.shots-- > 0) { pelt(b, p); b.t = .66 - lost(b) * .07; if (!b.shots) b.t = .8; }
      else leap(b, clamp(p.x + 11, b.lo + b.w / 2, b.hi - b.w / 2) - b.w / 2, b.ground - b.h, .62, 'drop');
    },
    drop(b: Boss, p: Player, dt: number) {
      if (!fly(b, dt)) return;
      b.y = b.ground - b.h; b.vx = b.vy = 0; slam(b); go(b, 'rest', .55);
    },
    rest(b: Boss, p: Player) { face(b, p); if (b.t < 0) { if (--b.leaps > 0) climb(b); else { b.runs = 2; if ((b.d < 0 ? b.x - b.lo : b.hi - b.x - b.w) < 160) b.d *= -1; go(b, 'roll'); sfx('dash'); } } },
    roll(b: Boss, p: Player, dt: number) {
      const v = 310 + lost(b) * 35;
      b.x += b.d * v * dt; b.gait += v * dt * 1;
      if (Math.random() < dt * 28) dust(b.x + b.w / 2 - b.d * 24, b.ground, -b.d);
      if (b.d < 0 ? b.x > b.lo : b.x + b.w < b.hi) return;
      b.x = b.d < 0 ? b.lo : b.hi - b.w; slam(b, false);
      if (--b.runs > 0) b.d *= -1; else tire(b, 3.2);
    },
    hit(b: Boss) { if (b.t < 0) hunt(b); },
    out(b: Boss, p: Player, dt: number) { if (b.t > 1.9) return; b.d = 1; b.x += 210 * dt; b.gait += 210 * dt; b.y = b.ground - b.h - Math.abs(Math.sin(b.gait / 40)) * 18; if (b.x > game.level.width) b.on = 0; },
  },
  leave(b: Boss) { b.y = b.ground - b.h; },            // waves, then bounds away through the tea
} satisfies Kind;
