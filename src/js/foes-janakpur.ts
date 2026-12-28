// The animals of Janakpur: a peacock that shows off before it runs, a goose that will not let go, a billy goat that jumps when you jump, and the fish that leap out of the painting.
import type { Foe, Player } from './types.ts';
import { clamp } from './config.ts';
import { game } from './state.ts';
import { burst, dust } from './effects.ts';
import { sfx } from './audio.ts';
const { abs, sign, random } = Math;
const bounds = (f: Foe) => { if (f.x < f.a || f.x + f.w > f.b) { f.x = clamp(f.x, f.a, f.b - f.w); return true; } };
const level = (f: Foe, p: Player, d: number) => abs(p.y + p.h - f.y - f.h) < d;

export const stubborn: string[] = [];                      // none of them needs more than one stomp
export const janakpur = {
  mayur(f: Foe, p: Player, dt: number) {                              // struts, opens its fan, runs at you with the fan shut, and flutters over whatever it meets at the end
    f.home ??= f.y; const dx = p.x + 11 - f.x - f.w / 2;
    if (f.s === 'graze') {
      f.x += f.d * 30 * dt; f.gait += 30 * dt; if (bounds(f)) f.d *= -1;
      if (f.t < 0 && abs(dx) < 260 && level(f, p, 100)) { f.s = 'fan'; f.t = .85; f.d = sign(dx) || 1; }
    } else if (f.s === 'fan') { f.d = sign(dx) || f.d; if (f.t < 0) { f.s = 'run'; f.t = 1.05; sfx('dash'); } }
    else if (f.s === 'run') {
      f.x += f.d * 285 * dt; f.gait += 285 * dt; if (random() < dt * 18) dust(f.x + 19 - f.d * 14, f.y + f.h, -f.d);
      if (bounds(f)) { f.d *= -1; f.t = 0; } if (f.t <= 0) { f.s = 'flutter'; f.vy = -330; }
    } else if (f.s === 'flutter') { f.vy += 760 * dt; f.y += f.vy * dt; f.x += f.d * 90 * dt; bounds(f); if (f.y > f.home) { f.y = f.home; f.vy = 0; f.s = 'graze'; f.t = 1.3; } }
  },
  hans(f: Foe, p: Player, dt: number) {                               // hisses, then keeps after you for a while. It turns slowly, so jump over it and it slides past
    const dx = p.x + 11 - f.x - f.w / 2;
    if (f.s === 'graze') {
      f.vx = 0; f.x += f.d * 24 * dt; f.gait += 24 * dt; if (bounds(f)) f.d *= -1;
      if (f.t < 0 && abs(dx) < 240 && level(f, p, 110)) { f.s = 'hiss'; f.t = .6; f.d = sign(dx) || 1; sfx('honk'); }
    } else if (f.s === 'hiss') { if (f.t < 0) { f.s = 'chase'; f.t = 3.6; } }
    else if (f.s === 'chase') {
      const want = sign(dx) || 1; f.vx = clamp((f.vx ?? 0) + want * 420 * dt, -205, 205); f.x += f.vx * dt; f.gait += abs(f.vx) * dt; if (abs(f.vx) > 30) f.d = sign(f.vx);
      if (bounds(f)) f.vx = 0; if (f.t < 0) { f.s = 'puff'; f.t = 1.4; }
    } else if (f.t < 0) { f.s = 'graze'; f.t = .4; }
  },
  boka(f: Foe, p: Player, dt: number) {                               // trots up and down with a stolen garland, and jumps whenever you do
    f.home ??= f.y; const near = abs(p.x + 11 - f.x - f.w / 2) < 230 && level(f, p, 170);
    if (f.y < f.home || f.vy < 0) { f.vy += 1500 * dt; f.y += f.vy * dt; if (f.y >= f.home) { f.y = f.home; f.vy = 0; f.rest = .2; dust(f.x + 21, f.y + f.h, -f.d); } }
    else if (near && !p.g && p.vy < -350 && f.t < 0) { f.vy = -400; f.t = .9; sfx('jump'); }
    if ((f.rest -= dt) > 0) return;
    f.x += f.d * 82 * dt; f.gait += 82 * dt; if (bounds(f)) { f.d *= -1; f.rest = .6; }
  },
  rohu(f: Foe, p: Player, dt: number) {                               // a painted fish: circles under the waves, then leaps over in an arc and dives on the other side
    f.home ??= f.y;
    if (f.s === 'graze') { if (f.t < 0) { f.s = 'warn'; f.t = .7; } }
    else if (f.s === 'warn') { if (f.t < 0) { f.s = 'leap'; f.vy = -610; if (abs(p.x - f.x) < 420) sfx('splash'); burst(f.x + 20, game.level.water, '#1f6fb0', 8, 190); } }
    else if (f.s === 'leap') {
      f.vy += 900 * dt; f.y += f.vy * dt; f.x += f.d * (f.b - f.a - f.w) / 1.36 * dt; f.x = clamp(f.x, f.a, f.b - f.w);
      if (f.y > f.home) { f.y = f.home; f.vy = 0; f.d *= -1; f.s = 'graze'; f.t = 1; burst(f.x + 20, game.level.water, '#1f6fb0', 6, 150); }
    }
  },
};
