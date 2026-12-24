// Boss fight: throws guavas, leaps at the player, then sits dizzy and can be stomped.
import { MOVE, clamp, hit } from './config.js';
import { game } from './state.js';
import { key } from './input.js';
import { burst, dust, label, shake } from './effects.js';
import { sfx } from './audio.js';
import { hurt } from './player.js';
const { abs, sign } = Math;

const GRAVITY = 1900, AIR = .78, WAVE = 215;     // leap gravity, leap time, shockwave speed
export const fighting = b => !!b && b.s !== 'wait' && !b.beaten;

const go = (b, s, t) => { b.s = s; b.t = t; };
const lost = b => b.max - b.hp;                  // hits taken so far; he speeds up with each
const face = (b, p) => { b.d = sign(p.x + 11 - b.x - b.w / 2) || b.d; };

function startThrow(b) { b.shots = 2 + lost(b); go(b, 'throw', .75); }
function leapTo(b, x) {
  b.vx = (clamp(x - b.w / 2, b.lo, b.hi - b.w) - b.x) / AIR; b.vy = -GRAVITY * AIR / 2;
  b.d = sign(b.vx) || b.d; go(b, 'leap', 0); sfx('jump');
}
function throwFruit(b, p) {
  const x = b.x + b.w / 2 + b.d * 20, y = b.y - 6, s = .95;
  game.fruit.push({ x, y, w: 12, h: 12, vx: clamp((p.x + 5 - x) / s, -560, 560), vy: clamp((p.y + 20 - y) / s - 450 * s, -560, 120) });
  sfx('hook');
}
function land(b) {
  b.y = b.ground - b.h; b.vx = b.vy = 0; b.sq = .3;
  shake(.22); sfx('slam');
  for (let i = -3; i < 4; i++) dust(b.x + b.w / 2 + i * 10, b.ground, sign(i));
  if (b.retreat) { b.retreat = 0; return startThrow(b); }
  for (const d of [-1, 1]) b.waves.push({ x: b.x + b.w / 2 - 12 + d * 26, y: b.ground - 20, w: 24, h: 20, d });
  if (--b.leaps > 0) go(b, 'crouch', .45); else go(b, 'dizzy', 2.4 - lost(b) * .3);
}

const states = {
  wait(b, p) { if (p.x > b.lo + 50) { go(b, 'roar', 1.2); sfx('roar'); shake(.2); label(b.x + b.w / 2, b.y - 26, game.level.data.boss.name + '!', 1.6); } },
  roar(b, p) { face(b, p); if (b.t < 0) startThrow(b); },
  throw(b, p) {
    face(b, p);
    if (b.t > 0) return;
    if (b.shots-- > 0) { throwFruit(b, p); b.t = .72 - lost(b) * .08; }
    else { b.leaps = 1 + lost(b); go(b, 'crouch', .6); }
  },
  crouch(b, p) { face(b, p); if (b.t < 0) leapTo(b, p.x + 11); },
  leap(b, p, dt) {
    b.x += b.vx * dt; b.vy += GRAVITY * dt; b.y += b.vy * dt;
    if (b.vy > 0 && b.y + b.h >= b.ground) land(b);
  },
  dizzy(b) { if (b.t < 0) startThrow(b); },
  hit(b, p) { if (b.t < 0) { b.retreat = 1; leapTo(b, p.x > (b.lo + b.hi) / 2 ? b.lo : b.hi); } },
  out(b, p, dt) { b.vy += 1100 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.spin += 7 * dt; if (b.t < 0) b.on = 0; },
};

function stomped(b, p) {
  p.vy = key.j ? -MOVE.jump : -430; p.cut = 0; p.a.sq = -.2;
  if (b.s !== 'dizzy') { sfx('hook'); if (b.s !== 'hit' && !b.retreat) label(p.x + 11, p.y - 16, 'Wait until he is dizzy', .9); return; }
  b.hp--; b.sq = .4; sfx('stomp'); shake(.15);
  burst(b.x + b.w / 2, b.y + 10, '#ffb21e', 16, 220, 1);
  if (b.hp > 0) return go(b, 'hit', .55);
  b.beaten = 1; b.waves = []; game.fruit = [];
  go(b, 'out', 2.6); b.vy = -420; b.vx = (p.f || 1) * 70;
  for (const c of ['#ffb21e', '#e8730c', '#fff3dc']) burst(b.x + b.w / 2, b.y + 20, c, 16, 320, 1);
  sfx('win'); label(p.x + 11, p.y - 70, 'The garland is yours!', 2.4);
}
function updateWaves(b, p, dt) {
  for (const w of b.waves) {
    w.x += w.d * WAVE * dt;
    if (Math.random() < dt * 40) dust(w.x + 12, b.ground, -w.d);
    if (w.x < b.lo - 12 || w.x + 12 > b.hi) w.dead = 1;
    if (hit({ x: p.x + 4, y: p.y, w: p.w - 8, h: p.h }, { x: w.x + 5, y: w.y + 6, w: 14, h: 14 })) hurt(0, w.d);
  }
  b.waves = b.waves.filter(w => !w.dead);
}

export function updateBoss(dt) {
  const b = game.boss, p = game.p;
  if (!b?.on) return;
  b.t -= dt; b.sq *= 1 - 8 * dt;
  states[b.s](b, p, dt);
  if (b.beaten) return;
  if (fighting(b)) { const x = clamp(p.x, b.lo, b.hi - p.w); if (x !== p.x) { p.x = x; p.vx = 0; } }  // gates are shut
  if (hit({ x: p.x + 3, y: p.y, w: p.w - 6, h: p.h }, { x: b.x + 8, y: b.y + 4, w: b.w - 16, h: b.h - 4 })) {
    if (p.vy > 40 && p.vy > b.vy && p.y + p.h - b.y < 26) stomped(b, p);
    else if (b.s !== 'dizzy' && b.s !== 'hit' && !b.retreat) hurt(0, sign(p.x + 11 - b.x - b.w / 2) || -1);
  }
  if (game.boss === b) updateWaves(b, p, dt);    // losing the last heart replaces the boss
}
