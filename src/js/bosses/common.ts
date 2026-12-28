// Moves shared by every boss.
import type { Boss, Player } from '../types.ts';
import { game } from '../state.ts';
import { dust, shake } from '../effects.ts';
import { sfx } from '../audio.ts';
const { sign } = Math;
// One state of a boss, run on every step until it goes to another. kind: the boss's own moves.
export type Move = (b: Boss, p: Player, dt: number, kind: Kind) => unknown;
export type Kind = {
  begin(b: Boss): void; leave(b: Boss, p: Player): void;                          // starts his round of moves, and sees him off when he is beaten
  states: Record<string, Move>; always?(b: Boss, p: Player): void;
  gentle?: boolean | number;                                                     // cannot be landed on
};

export const go = (b: Boss, s: string, t = 0) => { b.s = s; b.t = t; };
export const lost = (b: Boss) => b.max - b.hp;           // hits taken so far; bosses get harder with each
export const face = (b: Boss, p: Player) => { b.d = sign(p.x + 11 - b.x - b.w / 2) || b.d; };
export const tire = (b: Boss, time = 2.4) => go(b, 'dizzy', time - lost(b) * .3);
export function slam(b: Boss, waves = true) {          // heavy landing, with a shockwave each way
  b.sq = .3; shake(.22); sfx('slam');
  for (let i = -3; i < 4; i++) dust(b.x + b.w / 2 + i * 10, b.ground, sign(i));
  if (waves) for (const d of [-1, 1]) b.waves.push({ x: b.x + b.w / 2 - 12 + d * (b.w / 2 - 6), y: b.ground - 20, w: 24, h: 20, d });
}
