// Moves shared by every boss.
import { game } from '../state.js';
import { dust, shake } from '../effects.js';
import { sfx } from '../audio.js';
const { sign } = Math;

export const go = (b, s, t = 0) => { b.s = s; b.t = t; };
export const lost = b => b.max - b.hp;           // hits taken so far; bosses get harder with each
export const face = (b, p) => { b.d = sign(p.x + 11 - b.x - b.w / 2) || b.d; };
export const tire = (b, time = 2.4) => go(b, 'dizzy', time - lost(b) * .3);
export function slam(b, waves = true) {          // heavy landing, with a shockwave each way
  b.sq = .3; shake(.22); sfx('slam');
  for (let i = -3; i < 4; i++) dust(b.x + b.w / 2 + i * 10, b.ground, sign(i));
  if (waves) for (const d of [-1, 1]) b.waves.push({ x: b.x + b.w / 2 - 12 + d * (b.w / 2 - 6), y: b.ground - 20, w: 24, h: 20, d });
}
