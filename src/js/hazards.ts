// The mountain's own dangers: icicles that drop when you pass below, and the avalanche.
import type { LevelData, Player, Rect, Storm } from './types.ts';
import { T, MOVE, clamp, hit } from './config.ts';
import { game } from './state.ts';
import { burst, dust, label, shake } from './effects.ts';
import { sfx } from './audio.ts';
import { hurt } from './player.ts';
import { rules } from './difficulty.ts';
import { left } from './jobs.ts';
import { dusty } from './drift.ts';
const { abs } = Math;

export const growIcicles = (d: LevelData) => (d.icicles ?? []).map(([x, y]) => ({ x: x * T, y: y * T, y0: y * T, w: 18, h: 46, vy: 0, s: 'hang', t: 0 }));
function icicles(p: Player, dt: number) {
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
export const setSlide = (d: LevelData) => { game.slide = d.avalanche ? { x: d.avalanche.start * T, s: 'wait' } : null; };
function avalanche(p: Player, dt: number) {
  const s = game.slide, a = game.level.data.avalanche!;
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

// Hail and whiteouts come and go. game.sky says how hard it blows right now.
export function storm(q: Storm, clock: number) {                // a cycle: calm, warning, then the storm
  const t = clock % (q.calm + q.warn + q.last);
  return t < q.calm ? { s: 'calm', k: 0 } : t < q.calm + q.warn ? { s: 'warn', k: (t - q.calm) / q.warn * .45 } : { s: 'on', k: Math.min(1, .45 + (t - q.calm - q.warn) * 3, (q.calm + q.warn + q.last - t) * 2.5) };
}
export const roofed = (p: Player) => { const a = p.x + p.w / 2, over = (s: Rect & { gone?: number }) => !s.gone && a > s.x && a < s.x + s.w && s.y < p.y && p.y - s.y < 9 * T; return game.level.solids.some(s => s.block && over(s)) || game.level.ledges.some(over); };
function weather(p: Player, dt: number) {
  const d = game.level.data, q = d.hail ?? d.whiteout;
  if (!q) return;
  const here = p.x > q.from * T && p.x < q.to * T, { s, k } = storm(q, game.clock), was = q.was;
  game.sky += ((here ? k : 0) - game.sky) * Math.min(1, dt * 6); q.was = s;
  if (!here) return;
  if (s === 'warn' && was === 'calm') { sfx('rumble'); label(p.x + 11, p.y - 54, d.hail ? 'Hail! Find a roof' : 'Whiteout! Stay low', 1.5); }
  if (d.hail && s === 'on' && k > .9 && !roofed(p)) hurt(0, 0);
}
function countdown() {                           // a delivery against the clock
  const j = game.job; if (j?.kind !== 'delivery') return;
  const s = Math.ceil(left(j));
  if (s !== j.tick && s <= 10 && s > 0) sfx('hook'); j.tick = s;
}
export function updateHazards(dt: number) { countdown(); icicles(game.p, dt); avalanche(game.p, dt); weather(game.p, dt); dusty(game.p, dt); }
