// Lakhey, Kathmandu: the masked dancer of Indra Jatra. Stamps to the drums, whirls from gate to gate
// until he is dizzy and his mask flies off. Nobody jumps on him: the player catches the mask and gives it back,
// and he vanishes in smoke to the far side. Three times, and the dance is done.
import type { Kind } from './common.ts';
import type { Boss, Player } from '../types.ts';
import { T, clamp, hit } from '../config.ts';
import { game } from '../state.ts';
import { burst, dust, label } from '../effects.ts';
import { sfx } from '../audio.ts';
import { score } from '../boss.ts';
import { go, lost, face, tire, slam } from './common.ts';

const smoke = (b: Boss) => { for (const c of ['#e9d7f0', '#c9a9d8', '#ffb21e']) burst(b.x + b.w / 2, b.y + b.h / 2, c, 9, 190); sfx('splash'); };
const dance = (b: Boss) => { b.mask = null; b.shots = 2 + lost(b); go(b, 'dance', .7); };
const floor = (b: Boss) => { b.y = b.ground - b.h; };

export default {
  gentle: true,
  begin: dance,
  states: {
    dance(b: Boss, p: Player) {                                // one stamp per beat, each sending a shockwave at the player
      face(b, p);
      if (b.t > 0) return;
      if (b.shots-- > 0) { slam(b, false); b.waves.push({ x: b.x + b.w / 2 - 12 + b.d * 26, y: b.ground - 20, w: 24, h: 20, d: b.d }); b.t = .85 - lost(b) * .08; }
      else { b.runs = 1 + lost(b); go(b, 'wind', .6); sfx('roar'); }
    },
    wind(b: Boss, p: Player) {                                 // a slow turn before the whirl
      face(b, p);
      if (b.t > 0) return;
      if ((b.d < 0 ? b.x - b.lo : b.hi - b.x - b.w) < 160) b.d *= -1;
      go(b, 'whirl');
    },
    whirl(b: Boss, p: Player, dt: number) {
      const v = 290 + lost(b) * 35;
      b.x += b.d * v * dt; b.gait += v * dt;
      b.y = b.ground - b.h - Math.abs(Math.sin(b.gait / 60)) * 12;
      if (Math.random() < dt * 26) dust(b.x + b.w / 2, b.ground, -b.d);
      if (b.d < 0 ? b.x > b.lo : b.x + b.w < b.hi) return;
      b.x = b.d < 0 ? b.lo : b.hi - b.w; floor(b);
      if (--b.runs > 0) go(b, 'wind', .5); else tire(b, 3.2);
    },
    dizzy(b: Boss, p: Player, dt: number) {                            // the mask flutters down towards the middle of the square
      const m = b.mask ?? { x: b.x + b.w / 2, y: b.y + 8, vx: -b.d * 105, vy: -330 }, y = Math.min(b.ground - 15, m.y + m.vy * dt), down = y >= b.ground - 15;
      b.mask = { x: clamp(m.x + (down ? 0 : m.vx * dt), b.lo + T, b.hi - T), y, vx: m.vx, vy: Math.min(m.vy + 620 * dt, 120) };   // a new one each step, so that it can be saved
      if (hit(p, { x: b.mask.x - 18, y: b.mask.y - 18, w: 36, h: 36 })) { b.mask = null; sfx('camp'); if (b.hp > 1) label(p.x + 11, p.y - 22, 'You give him back his mask', 1.5); score(b, p); }
      else if (b.t < 0) dance(b);                // he picks it up himself
    },
    hit(b: Boss) { if (b.t < 0) { smoke(b); b.hidden = 1; go(b, 'vanish', .8); } },
    vanish(b: Boss, p: Player) {
      if (b.t > 0) return;
      b.x = p.x > (b.lo + b.hi) / 2 ? b.lo + 20 : b.hi - b.w - 20;
      b.hidden = 0; face(b, p); smoke(b); dance(b);
    },
    out(b: Boss, p: Player, dt: number) {                              // a bow, then he dances off through the crowd
      if (b.t > 1.7) return;
      b.d = 1; b.x += 180 * dt; b.gait += 180 * dt; b.y = b.ground - b.h - Math.abs(Math.sin(b.gait / 34)) * 16;
      if (b.x > game.level.width) b.on = 0;
    },
  },
  leave(b: Boss) { floor(b); },
} satisfies Kind;
