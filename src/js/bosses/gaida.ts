// Gaida, Chitwan: a one-horned rhino. Charges from gate to gate until a crash leaves him dizzy,
// and stamps up shockwaves once he has been hit.
import type { Kind } from './common.ts';
import type { Boss, Player } from '../types.ts';
import { game } from '../state.ts';
import { dust } from '../effects.ts';
import { sfx } from '../audio.ts';
import { go, lost, face, tire, slam } from './common.ts';

const RUNUP = 180;                               // never charges a gate he is already leaning on
function charge(b: Boss) {
  if ((b.d < 0 ? b.x - b.lo : b.hi - b.x - b.w) < RUNUP) b.d *= -1;
  go(b, 'charge');
}
const paw = (b: Boss) => { b.runs = 1 + lost(b); go(b, 'paw', .85 - lost(b) * .1); };

export default {
  begin(b: Boss) { if (lost(b)) go(b, 'rear', .7); else paw(b); },
  states: {
    rear(b: Boss, p: Player) { face(b, p); if (b.t < 0) { slam(b); go(b, 'rest', .6); } },
    rest(b: Boss) { if (b.t < 0) paw(b); },
    paw(b: Boss, p: Player) { face(b, p); if (b.t < 0) { charge(b); sfx('roar'); } },
    charge(b: Boss, p: Player, dt: number) {
      const v = 330 + lost(b) * 40;
      b.x += b.d * v * dt; b.gait += v * dt;
      if (Math.random() < dt * 30) dust(b.x + b.w / 2 - b.d * 44, b.ground, -b.d);
      if (b.d < 0 ? b.x > b.lo : b.x + b.w < b.hi) return;
      b.x = b.d < 0 ? b.lo : b.hi - b.w;         // crashed into a gate
      slam(b, false);
      if (--b.runs > 0) go(b, 'turn', .5); else tire(b, 3.4);              // long enough to run back across the arena
    },
    turn(b: Boss, p: Player) { face(b, p); if (b.t < 0) charge(b); },
    hit(b: Boss) { if (b.t < 0) { b.retreat = 1; go(b, 'roar', .9); sfx('roar'); } },
    out(b: Boss, p: Player, dt: number) { b.d = 1; b.x += 190 * dt; b.gait += 190 * dt; if (b.x > game.level.width) b.on = 0; },
  },
  leave() {},                                    // trots off into the grass
} satisfies Kind;
