// Animals of the southern plain: the nilgai, the kingfisher and the porcupine.
import type { Foe, Player } from './types.ts';
import { MOVE, clamp } from './config.ts';
import { game } from './state.ts';
import { burst, dust } from './effects.ts';
import { sfx } from './audio.ts';
const { abs, sign, sin } = Math;
const near = (f: Foe, p: Player, w: number, h = 90) => abs(p.x + 11 - f.x - f.w / 2) < w && abs(p.y + p.h - f.y - f.h) < h;
const edge = (f: Foe) => { if (f.x < f.a || f.x + f.w > f.b) { f.x = clamp(f.x, f.a, f.b - f.w); return 1; } };

export const plain = {
  nilgai(f: Foe, p: Player, dt: number) {                              // a big shy antelope: stamps, then bolts to the far end of its patch in high bounds. There is room to run under it
    f.home ??= f.y;
    if (f.s === 'graze') { if (f.t < 0 && near(f, p, 235, 110)) { f.s = 'warn'; f.t = .62; f.d = sign(p.x + 11 - f.x - f.w / 2) || 1; if (f.d < 0 ? f.x - f.a < 90 : f.b - f.x - f.w < 90) f.d *= -1; } }
    else if (f.s === 'warn') { if (f.t < 0) { f.s = 'bound'; f.vy = -590; sfx('jump'); } }
    else if (f.s === 'bound') {
      f.vy += 1500 * dt; f.y += f.vy * dt; f.x += f.d * 265 * dt; const end = edge(f);
      if (f.y < f.home) return;
      f.y = f.home; f.vy = 0; dust(f.x + f.w / 2, f.y + f.h, -f.d);
      if (end || (f.d < 0 ? f.x - f.a < 60 : f.b - f.x - f.w < 60)) { f.s = 'graze'; f.t = 1.4; f.d *= -1; } else f.vy = -590;
    } else if (f.s === 'dizzy') { if (f.y < f.home) { f.vy += 1500 * dt; f.y = Math.min(f.home, f.y + f.vy * dt); } if (f.t < 0) { f.s = 'graze'; f.t = .4; f.vy = 0; } }
  },
  matikore(f: Foe, p: Player, dt: number) {                            // a kingfisher: flies its beat, hangs in the air above you, then drops like a stone and climbs again
    f.home ??= f.y;
    const dx = p.x + 11 - f.x - f.w / 2;
    if (f.s === 'graze') {
      f.x += f.d * 105 * dt; f.y = f.home + sin(game.clock * 3 + f.a) * 5; if (edge(f)) f.d *= -1;
      if (f.t < 0 && abs(dx) < 46 && p.y > f.y + 30 && p.y - f.y < 330) { f.s = 'warn'; f.t = .58; f.d = sign(dx) || f.d; }
    } else if (f.s === 'warn') {
      if (f.t > 0) return;
      const m = f.x + f.w / 2, L = game.level; f.floor = Math.min(L.water + 12, ...L.solids.filter(s => !s.gone && m > s.x && m < s.x + s.w && s.y > f.y).map(s => s.y)) - f.h; f.s = 'drop'; f.vy = 260; sfx('dash');
    } else if (f.s === 'drop') {
      f.vy = Math.min(f.vy + MOVE.gravity * dt, 760); f.y += f.vy * dt; if (f.y < f.floor) return;
      f.y = f.floor; f.s = 'rise'; if (f.y + f.h > game.level.water) { burst(f.x + 14, game.level.water, '#cfeef2', 10, 170); sfx('splash'); f.fish = 1; } else dust(f.x + 14, f.y + f.h);
    } else { f.y = Math.max(f.home, f.y - 165 * dt); if (f.y === f.home) { f.s = 'graze'; f.t = 1.5; f.fish = 0; } }
  },
  dumsi(f: Foe, p: Player, dt: number) {                               // a porcupine: rattles, raises its quills and backs towards you. Wait until they are down, then land on it
    if (f.s === 'graze') {
      f.x += f.d * 30 * dt; f.gait += 30 * dt; if (edge(f)) f.d *= -1;
      if (f.t < 0 && near(f, p, 170)) { f.s = 'warn'; f.t = .5; f.d = -sign(p.x + 11 - f.x - f.w / 2) || 1; sfx('hook'); }
    } else if (f.s === 'warn') { if (f.t < 0) { f.s = 'quills'; f.t = 1.7; } }
    else if (f.s === 'quills') { f.x -= f.d * 74 * dt; f.gait += 74 * dt; edge(f); if (f.t < 0) { f.s = 'tired'; f.t = 1.7; } }
    else if (f.t < 0) { f.s = 'graze'; f.t = .4; }
  },
};
