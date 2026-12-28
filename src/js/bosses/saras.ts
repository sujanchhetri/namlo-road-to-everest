// Saras, Lumbini: a sarus crane, the tallest of all flying birds. Not a fight but a dance: he bows, leaps, fans the air with his wings and turns on one leg.
// After a peck his beak is stuck in the mud, and after a turn he is dizzy: that is the moment to land on his back. Each time the dance gets one step longer.
import type { Kind } from './common.ts';
import type { Boss, Player } from '../types.ts';
import { clamp, hit } from '../config.ts';
import { game } from '../state.ts';
import { burst, dust, shake } from '../effects.ts';
import { sfx } from '../audio.ts';
import { hurt } from '../player.ts';
import { go, lost, face, tire, slam } from './common.ts';
const { sign, sin, abs } = Math, LEAP = .85, REACH = 92;

const DANCES = [['leap', 'peck'], ['leap', 'gust', 'turn'], ['gust', 'leap', 'leap', 'peck'], ['leap', 'gust', 'leap', 'turn']];   // the last step is the one that leaves him open
const tell: Record<string, [state: string, time: number]> = { leap: ['crouch', .6], gust: ['fan', .7], peck: ['draw', .75], turn: ['pose', .7] };
const dance = (b: Boss) => { b.leaps = 0; next(b); };
function next(b: Boss) {
  const row = DANCES[Math.min(lost(b), 3)], step = row[b.leaps++], [s, t] = tell[step];
  if (step === 'gust') b.shots = 2; face(b, game.p); go(b, s, t - lost(b) * .06);
}
const floor = (b: Boss) => b.ground - b.h;
export const beak = (b: Boss) => ({ x: b.x + b.w / 2 + b.d * REACH - 16, y: b.ground - 34, w: 32, h: 34 });

export default {
  begin: dance,
  states: {
    crouch(b: Boss, p: Player) {                               // knees bent, wings half open
      face(b, p); if (b.t > .2) b.mark = clamp(p.x + 11, b.lo + b.w / 2, b.hi - b.w / 2);
      if (b.t < 0) { b.vx = (b.mark - b.w / 2 - b.x) / LEAP; b.vy = -780; b.d = sign(b.vx) || b.d; b.retreat = 0; go(b, 'leap', LEAP); sfx('gust'); }
    },
    leap(b: Boss, p: Player, dt: number) {
      b.vy += 1560 / LEAP * dt; b.x = clamp(b.x + b.vx * dt, b.lo, b.hi - b.w); b.y = Math.min(floor(b), b.y + b.vy * dt);
      if (b.t > 0 && b.y < floor(b) - 1) return;
      b.y = floor(b); b.vx = b.vy = 0; slam(b, true); burst(b.x + b.w / 2, b.ground, '#cfe6ea', 10, 180); go(b, 'land', .75 - lost(b) * .06);
    },
    land(b: Boss) { if (b.t < 0) next(b); },
    fan(b: Boss, p: Player) { face(b, p); if (b.t < 0) { go(b, 'gust', .3); } },
    gust(b: Boss, p: Player, dt: number) {                             // two low gusts along the water, to jump
      const dx = p.x + 11 - b.x - b.w / 2; if (sign(dx) === b.d && abs(dx) < 330 && p.lock <= 0) p.vx += b.d * 520 * dt;
      if (b.t > 0) return;
      if (b.shots-- > 0) { b.waves.push({ x: b.x + b.w / 2 - 12 + b.d * 40, y: b.ground - 20, w: 24, h: 20, d: b.d }); sfx('gust'); b.t = .8 - lost(b) * .05; } else go(b, 'land', .35);
    },
    draw(b: Boss, p: Player) {                                 // the neck goes back like a bow. He steps up to you first
      if (b.t > .32) { face(b, p); const dx = p.x + 11 - b.x - b.w / 2, off = abs(dx) - REACH; if (abs(off) > 6) b.x = clamp(b.x + sign(dx) * sign(off) * Math.min(3.4, abs(off) * .06), b.lo, b.hi - b.w); }
      const w = b.x + b.w / 2 + b.d * REACH; if (w < b.lo + 14 || w > b.hi - 14) b.x = clamp(b.x, b.lo + (b.d < 0 ? REACH + 14 - b.w / 2 : 0), b.hi - b.w - (b.d > 0 ? REACH + 14 - b.w / 2 : 0));
      if (b.t < 0) { go(b, 'peck', .16); sfx('dash'); }
    },
    peck(b: Boss, p: Player) {
      if (hit({ x: p.x + 3, y: p.y, w: p.w - 6, h: p.h }, beak(b))) hurt(0, b.d);
      if (b.t > 0) return;
      const q = beak(b); sfx('slam'); shake(.12); burst(q.x + 16, b.ground - 4, '#6d5238', 12, 190); b.stuck = 1; tire(b, 3.2);
    },
    pose(b: Boss, p: Player) { face(b, p); if (b.t < 0) { b.vx = b.d * (215 + lost(b) * 20); go(b, 'whirl', 1.9); sfx('gust'); } },
    whirl(b: Boss, p: Player, dt: number) {                            // round and round on one leg, across the mud and back
      b.x += b.vx * dt; b.gait += dt; if (b.x < b.lo || b.x > b.hi - b.w) { b.x = clamp(b.x, b.lo, b.hi - b.w); b.vx *= -1; }
      if (Math.random() < dt * 24) dust(b.x + b.w / 2, b.ground, -sign(b.vx));
      if (b.t < 0) { b.vx = 0; b.stuck = 0; tire(b, 3.4); }
    },
    hit(b: Boss, p: Player) { b.y = floor(b); if (b.t < 0) { b.stuck = 0; b.retreat = 1; b.mark = clamp(p.x > (b.lo + b.hi) / 2 ? b.lo + 90 : b.hi - 90, b.lo + b.w / 2, b.hi - b.w / 2); b.vx = (b.mark - b.w / 2 - b.x) / LEAP; b.vy = -780; b.d = sign(b.vx) || 1; go(b, 'back', LEAP); sfx('leap'); } },
    back(b: Boss, p: Player, dt: number) {                             // away over your head, for the next round
      b.vy += 1560 / LEAP * dt; b.x += b.vx * dt; b.y = Math.min(floor(b), b.y + b.vy * dt);
      if (b.t < 0) { b.y = floor(b); b.vx = b.vy = 0; face(b, p); go(b, 'bow', .8); }
    },
    bow(b: Boss, p: Player) { face(b, p); if (b.t < 0) { b.retreat = 0; dance(b); } },
    out(b: Boss, p: Player, dt: number) {                              // a deep bow to a good partner, and then he flies up and leaves the way open
      if (b.t > 1.3) { face(b, p); return; }
      b.d = 1; b.x += 200 * dt; b.y -= 150 * dt; if (b.t < -.4) b.on = 0;
    },
  },
  leave(b: Boss) { b.y = floor(b); b.stuck = 0; },
} satisfies Kind;
