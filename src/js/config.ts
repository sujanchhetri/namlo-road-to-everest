// Shared constants. Change the movement values to alter how the game feels.
import type { Rect } from './types.ts';
export const T = 40;               // one tile in pixels
export const TAU = Math.PI * 2;
export const STEP = 1 / 120;       // simulation step in seconds, about: a frame is cut into equal steps near this

export const MOVE = {
  iceAccel: 420, iceStop: 150,
  run: 225, groundAccel: 1700, airAccel: 1200, gravity: 1900,
  jump: 660, bounce: 930, wallJump: 590, wallSlide: 95, maxFall: 820,
  coyote: 0.09, jumpBuffer: 0.13,
  windPush: 1000, windFly: 440, windLift: 250, headwind: 150, hookReach: 250, rope: 160, teaBoost: 1.35, teaTime: 7,
  leap: 600, dash: 560, dashTime: 0.32, dashRest: 0.75, glide: 120, dive: 800, paint: 560,   // powers
};

export const coarse = matchMedia('(pointer:coarse)').matches;   // a touch device
export const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (dt: number, rate: number) => 1 - Math.exp(-dt * rate);
export const hit = (a: Rect, b: Rect) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
