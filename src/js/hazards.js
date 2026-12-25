// The mountain's own dangers: icicles that drop when you pass below, and the avalanche.
import { T, MOVE, clamp, hit } from './config.js';
import { game } from './state.js';
import { burst, dust, label, shake } from './effects.js';
import { sfx } from './audio.js';
import { hurt } from './player.js';
import { rules } from './difficulty.js';
const { abs } = Math;

export const growIcicles = d => (d.icicles ?? []).map(([x, y]) => ({ x: x * T, y: y * T, y0: y * T, w: 18, h: 46, vy: 0, s: 'hang', t: 0 }));
function icicles(p, dt) {
  for (const i of game.level.ice) {
    i.t -= dt;
    if (i.s === 'hang') { if (abs(p.x + 11 - i.x - 9) < 62 && p.y > i.y && p.y - i.y < 8 * T) { i.s = 'shake'; i.t = .38; sfx('crack'); } }
    else if (i.s === 'shake') { if (i.t < 0) i.s = 'fall'; }
    else if (i.s === 'fall') {
      i.vy += MOVE.gravity * .8 * dt; i.y += i.vy * dt;
      const struck = hit({ x: p.x + 2, y: p.y, w: p.w - 4, h: p.h }, i);
      if (struck) hurt(0, Math.sign(p.x + 11 - i.x - 9) || 1);
      if (struck || i.y > i.y0 + 20 * T || game.level.solids.some(s => s.y > i.y0 && hit(i, s))) { burst(i.x + 9, i.y + 40, '#d8f0fb', 10, 170); i.s = 'gone'; i.t = 2.4; }
    } else if (i.t < 0) Object.assign(i, { s: 'hang', y: i.y0, vy: 0 });
  }
}

// It starts behind you and only ever gains when you are far ahead, so the chase always stays close.
export const setSlide = d => { game.slide = d.avalanche ? { x: d.avalanche.start * T, s: 'wait' } : null; };
function avalanche(p, dt) {
  const s = game.slide, a = game.level.data.avalanche;
  if (!s) return;
  if (s.s === 'wait') { if (p.x > a.from * T && p.x < a.to * T) { s.s = 'run'; sfx('rumble'); shake(.5); label(p.x + 11, p.y - 60, 'Avalanche! Run!', 1.8); } return; }
  if (s.s !== 'run') return;
  const lead = p.x - s.x;
  s.x += clamp(lead - 5 * T, 0, 5 * T) * .9 * dt + a.speed * rules().slide * dt;
  if (Math.random() < dt * 5) { shake(.09); sfx('rumble'); }
  if (Math.random() < dt * 30) dust(s.x + Math.random() * 60, p.y + 38 - Math.random() * 120, 1);
  if (p.x > a.to * T || s.x > a.to * T) { s.s = 'done'; if (p.x > a.to * T) label(p.x + 11, p.y - 60, 'Safe on the ridge', 1.8); return; }
  if (s.x > p.x + 6) hurt(1);
}
export function updateHazards(dt) { icicles(game.p, dt); avalanche(game.p, dt); }
