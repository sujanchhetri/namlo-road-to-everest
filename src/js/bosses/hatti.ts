// Rangi Hatti, Janakpur: a painted elephant who has walked off the wall. He sprays colours that stay on the floor for a while: blue is slippery, yellow throws you up.
// Then he stamps, and then he charges until his tusks stick fast in the gate. Beaten, he bows, colours your feet and walks back into the wall.
import type { Kind } from './common.ts';
import type { Boss, Player, Pool } from '../types.ts';
import { MOVE, clamp } from '../config.ts';
import { game } from '../state.ts';
import { burst, dust, label } from '../effects.ts';
import { sfx } from '../audio.ts';
import { go, lost, face, tire, slam } from './common.ts';
export const HUES = { slip: '#2f86cc', jump: '#ffc021', plain: '#e2363a' };
const LASTS = 7, RUNUP = 190;

const load = (b: Boss) => { b.shots = 2 + lost(b); go(b, 'load', .75); };
const paw = (b: Boss) => { b.runs = 1 + ((lost(b) > 1) as unknown as number); go(b, 'paw', .9 - lost(b) * .1); };
function spray(b: Boss, p: Player) {                           // one ball of colour, aimed near the player. What lands leaves a puddle, unless it hits someone first
  const x = b.x + b.w / 2 + b.d * 66, y = b.y + 6, s = .95, to = clamp(p.x + 11 + (b.shots % 2 ? 0 : p.vx * .5), b.lo + 40, b.hi - 40), kind = b.shots % 2 ? 'slip' : 'jump';
  const vx = clamp((to - x) / s, -520, 520), vy = (b.ground - 12 - y) / s - 450 * s;
  game.fruit.push({ paint: HUES[kind], x: x - 7, y, w: 14, h: 14, vx, vy });
  b.pools = [...(b.pools ?? []).slice(-3), { x: clamp(x + vx * s, b.lo + 40, b.hi - 40), w: 104, kind, from: game.clock + s, to: game.clock + s + LASTS }];
  sfx('bounce'); burst(x, y, HUES[kind], 6, 140);
}
export const poolK = (q: Pool, t: number) => clamp(Math.min((t - q.from!) / .25, (q.to! - t) / .5), 0, 1);       // how full a puddle is
export default {
  begin(b: Boss) { load(b); },
  always(b: Boss, p: Player) {                                 // the puddles work whatever he is doing
    b.tell = b.s === 'paw' || b.s === 'turn' || b.s === 'rear' || b.s === 'load' && b.t < .4;
    if (b.beaten) { b.pools = []; return; }
    for (const q of b.pools ?? []) if (p.g && Math.abs(p.x + 11 - q.x) < q.w / 2 && Math.abs(p.y + p.h - b.ground) < 4 && poolK(q, game.clock) > .6) {
      if (q.kind === 'slip') p.icy = 1; else { p.vy = -MOVE.bounce * .84; p.g = p.coy = p.cut = 0; p.leap = 1; p.a.sq = -.3; sfx('bounce'); burst(q.x, b.ground, HUES.jump, 8, 170); }
    }
  },
  states: {
    load(b: Boss, p: Player) { face(b, p); if (b.t < 0) { spray(b, p); b.shots--; go(b, 'spray', .34); } },
    spray(b: Boss, p: Player) { face(b, p); if (b.t > 0) return; if (b.shots > 0) { spray(b, p); b.shots--; b.t = .62; } else go(b, 'rear', .85 - lost(b) * .08); },
    rear(b: Boss, p: Player) { face(b, p); if (b.t < 0) { slam(b); go(b, 'rest', .75); } },
    rest(b: Boss) { if (b.t < 0) paw(b); },
    paw(b: Boss, p: Player) { face(b, p); if (b.t < 0) { if ((b.d < 0 ? b.x - b.lo : b.hi - b.x - b.w) < RUNUP) b.d *= -1; go(b, 'charge'); sfx('roar'); } },
    charge(b: Boss, p: Player, dt: number) {
      const v = 335 + lost(b) * 35; b.x += b.d * v * dt; b.gait += v * dt;
      if (Math.random() < dt * 30) dust(b.x + b.w / 2 - b.d * 44, b.ground, -b.d);
      if (b.d < 0 ? b.x > b.lo : b.x + b.w < b.hi) return;
      b.x = b.d < 0 ? b.lo : b.hi - b.w; slam(b, false);
      if (--b.runs > 0) go(b, 'turn', .6); else tire(b, 3.5);                          // his tusks are stuck in the bamboo
    },
    turn(b: Boss, p: Player) { face(b, p); if (b.t < 0) go(b, 'charge'); },
    hit(b: Boss) { if (b.t < 0) { b.retreat = 1; b.d *= -1; go(b, 'roar', .9); sfx('roar'); } },
    out(b: Boss, p: Player, dt: number) {                              // walks to his place, turns, bows, and is a picture again
      const home = game.level.data.boss!.x * 40 - b.w / 2, far = home - b.x;
      if (Math.abs(far) > 5) { b.d = Math.sign(far); b.x += b.d * 210 * dt; b.gait += 210 * dt; b.t = 2.6; return; }
      b.x = home; b.d = -1; b.bow = clamp((2.6 - b.t) / .6, 0, 1) * clamp((b.t - .5) / .5, 0, 1); b.gone = clamp(1 - b.t / .5, 0, 1);
      if (b.t < 1.5 && !b.marked) { b.marked = 1; sfx('leap'); for (const c of Object.values(HUES)) burst(p.x + 11, p.y + 36, c, 8, 170, 1); label(p.x + 11, p.y - 30, 'He colours your feet', 1.8); }
      if (b.t < 0) b.on = 0;
    },
  },
  leave() {},
} satisfies Kind;
