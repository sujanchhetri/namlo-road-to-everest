// Player movement, hook, collisions and pickups.
import type { Chasm, LevelData, Player, Power, Solid } from './types.ts';
import { T, MOVE as M, clamp, hit } from './config.ts';
import { game } from './state.ts';
import { key, edge } from './input.ts';
import { burst, dust, label, shake } from './effects.ts';
import { sfx } from './audio.ts';
import { hud } from './ui.ts';
import { saveRun } from './save.ts';
import { spawn } from './world.ts';
import { shockwave } from './foes.ts';
import { windAt } from './wind.ts';
import { has } from './journey.ts';
import { discover } from './gallery.ts';
import { owns, hearts } from './wares.ts';
import { count, did } from './badges.ts';
import { fighting } from './boss.ts';
const { abs, sign, hypot } = Math;
const can = (k: Power) => has(k) && !(game.p.load && ['leap', 'coat', 'dive', 'paint'].includes(k));   // no tricks with someone in the doko

function rescued(p: Player) {                             // the crane catches the first fall after each checkpoint
  const s = p.last0; if (!has('wings') || !game.crane || !s || s.gone || s.y > game.level.water - 8) return false;
  Object.assign(p, { x: clamp(p.x0, s.x + Math.min(10, s.w / 4), s.x + s.w - p.w - Math.min(10, s.w / 4)), y: s.y - p.h, vx: 0, vy: 0, hook: null, dash: 0, dive: 0, inv: 1.6, leap: 1, paint: 1 });
  game.crane = 0; game.craneT = 1.4; sfx('leap'); burst(p.x + 11, p.y + 10, '#ffffff', 16, 200, 1); label(p.x + 11, p.y - 26, 'The crane caught you!', 1.6); hud(); return true;
}
export function hurt(fell: number | boolean, dir = 0) {
  const p = game.p;
  if (!fell && p.inv > 0) return;
  if (!fell && game.shield && has('mask')) {      // the mask takes this one
    game.shield = 0; p.inv = 1.4; p.vx = dir * 180; p.lock = .15; p.hook = null;
    sfx('hook'); burst(p.x + 11, p.y + 8, '#c8283c', 14, 220); label(p.x + 11, p.y - 14, 'The mask took it!'); return hud();
  }
  if (fell && rescued(game.p)) return;
  game.hearts--; game.hurts++; shake(.25); sfx('hurt');
  if (game.hearts <= 0) { game.lostTo = +fighting(game.boss); game.falls++; game.hearts = hearts(); game.shield = game.crane = 1; fell = 1; }
  if (fell) { spawn(); game.p.inv = 1.6; game.rocks = []; game.fruit = []; if (game.hearts === hearts()) label(game.p.x, game.p.y - 60, 'Rested at the last stop', 1.6); }
  else { p.inv = 1.4; p.vy = -320; p.vx = dir * 240; p.lock = .2; p.hook = null; p.dive = 0; p.a.hurt = .45; }
  hud();
}

export const reach = () => M.hookReach + (owns('rope') ? 32 : 0);
function release(p: Player) {
  p.vy = Math.min(p.vy, 60) - 230; p.vx *= 1.12;
  p.last = p.hook; p.lt = .7; p.hook = null; p.f = sign(p.vx) || p.f; sfx('jump');
}
function tryHook(p: Player) {
  let best = null, score = 1e9;
  for (const h of game.level.rings) {
    const dx = h.x - p.x - 11, dy = h.y - p.y, d = hypot(dx, dy);
    if (d > reach() || dy > -20 || (h === p.last && p.lt > 0)) continue;
    const s = d - dx * p.f * .6;
    if (s < score) { score = s; best = h; }
  }
  if (best) { p.hook = best; p.leap = p.paint = 1; p.dash = p.dive = 0; p.L = hypot(best.x - p.x - 11, best.y - p.y); sfx('hook'); count('hook'); }
}
function swing(p: Player, mv: number, dt: number) {
  p.vy += M.gravity * .75 * dt; p.vx += mv * 620 * dt;
  p.L += clamp(M.rope - p.L, -260 * dt, 260 * dt);
  const nx = p.x + 11 + p.vx * dt - p.hook!.x, ny = p.y + p.vy * dt - p.hook!.y, d = hypot(nx, ny) || 1;
  if (d > p.L) {
    const ux = nx / d, uy = ny / d, vr = p.vx * ux + p.vy * uy;
    if (vr > 0) { p.vx -= vr * ux; p.vy -= vr * uy; }
    p.x -= ux * (d - p.L); p.y -= uy * (d - p.L);
  }
  const sp = hypot(p.vx, p.vy);
  if (sp > 560) { p.vx *= 560 / sp; p.vy *= 560 / sp; }
  if (p.buf > 0) { p.buf = 0; release(p); }
}
function dash(p: Player) {                                // rhino charge
  if (!edge.c) return;
  edge.c = 0;
  if (!has('charge') || p.rest > 0 || p.hook || p.lock > 0) return;
  p.dash = M.dashTime; p.rest = M.dashTime + M.dashRest; sfx('dash');
}
function dive(p: Player) {                                // the danphe's dive: straight down, hard enough to break crusted snow
  if (!edge.d) return;
  edge.d = 0;
  if (!can('dive') || p.g || p.hook || p.dive || p.lock > 0) return;
  p.dive = 1; p.dash = 0; p.vx *= .3; p.vy = M.dive; p.cut = 0; sfx('dash');
}
function crash(s: Solid) { s.gone = 1; game.level.solids = game.level.solids.filter(q => q !== s); sfx('slam'); shake(.2); for (let i = 0; i < 3; i++) burst(s.x + s.w * (i + .5) / 3, s.y + 10, s.style === 'clay' ? '#b0583a' : '#ffffff', 10, 240); }
const grip = () => (owns('shoes') ? 2 : 1);
const smooth = (s: Solid) => s.slick && !(s.style === 'moss' && has('cling'));   // the red panda's grip holds on moss, but not on ice
function run(p: Player, mv: number, dt: number) {
  const slide = has('cling') ? 0 : M.wallSlide;
  p.glide = 0;
  if (p.dive) { p.vy = M.dive; p.vx += clamp(mv * 90 - p.vx, -500 * dt, 500 * dt); return; }
  if (p.dash > 0) { p.vx = p.f * M.dash; p.vy = Math.min(p.vy + M.gravity * dt, M.maxFall); if (Math.random() < dt * 40) dust(p.x + 11 - p.f * 12, p.y + 36, -p.f); return; }
  const wind = windAt(p.x + 11, p.y + 19), max = M.run * (p.tea > 0 ? M.teaBoost : p.load ? .93 : 1) - wind.west * mv * M.headwind;
  if (mv) {
    if (sign(p.vx) === mv && abs(p.vx) > max) p.vx -= sign(p.vx) * (p.icy ? 260 : p.g || wind.west ? 900 : 120) * dt; // keep swing speed in the air
    else p.vx = clamp(p.vx + mv * (p.icy ? M.iceAccel * grip() : p.g ? M.groundAccel : M.airAccel) * dt, -max, max);
  } else if (p.lock <= 0) {
    const f = (p.icy ? M.iceStop * grip() : p.g ? M.groundAccel : 350) * dt;
    p.vx = abs(p.vx) < f ? 0 : p.vx - sign(p.vx) * f;
    if (wind.west && p.vx > -90) p.vx -= (p.g ? 1900 : 900) * wind.west * dt;
  }
  p.vy = Math.min(p.vy + M.gravity * dt, M.maxFall);
  if (wind.east && !p.g && p.vx < M.windFly) p.vx = Math.min(p.vx + M.windPush * wind.east * dt, M.windFly);
  if (wind.up && p.vy > -M.windLift) { p.vy = Math.max(p.vy - M.gravity * 1.9 * wind.up * dt, -M.windLift); p.cut = 0; }
  if (!key.j && p.vy < -230 && p.cut) { p.vy = -230; p.cut = 0; }     // short tap, short jump
  if (key.j && !p.g && !p.wall && p.vy > M.glide && can('coat')) { p.vy = M.glide; p.glide = 1; }
  if (p.wall && !p.g && mv === p.wall && p.vy > slide) p.vy = slide;
}
function jump(p: Player) {
  if (p.buf <= 0) return;
  if (p.g || p.coy > 0) {
    p.vy = -M.jump; p.buf = p.coy = p.g = 0; p.cut = 1; p.a.sq = -.28;
    dust(p.x + 4, p.y + 38, -1); dust(p.x + 18, p.y + 38, 1); sfx('jump');
  } else if (p.wt > 0) {
    p.vy = -M.wallJump; p.vx = -p.wd * 190; p.lock = .09; p.buf = p.wt = 0; p.cut = 1; p.a.sq = -.2;
    for (let i = 0; i < 3; i++) dust(p.x + (p.wd > 0 ? 22 : 0), p.y + 30 + i * 3, -p.wd);
    sfx('jump');
  } else if (p.leap && can('leap')) {
    p.vy = -M.leap; p.leap = p.buf = p.dash = p.dive = 0; p.cut = 1; p.a.sq = -.24;
    burst(p.x + 11, p.y + 38, '#ffb21e', 8, 130, 1); sfx('leap');
  } else if (p.paint && can('leap') && can('paint')) {
    p.vy = -M.paint; p.paint = p.buf = p.dash = p.dive = 0; p.cut = 1; p.a.sq = -.24;
    game.fish = { x: p.x + 11, y: p.y + 40, d: p.f, t: .7 };
    ['#d2303c', '#ffb21e', '#1f8a9c'].forEach(c => burst(p.x + 11, p.y + 38, c, 4, 150, 1)); sfx('leap');
  }
}
function smash(s: Solid) {                               // a block broken by the rhino charge
  s.gone = 1; game.level.solids = game.level.solids.filter(q => q !== s);
  sfx('slam'); shake(.15);
  for (let i = 0; i < 4; i++) burst(s.x + s.w / 2, s.y + s.h * (i + .5) / 4, { rubble: '#b0583a', crate: '#b57a45', serac: '#cfeefa' }[s.style!] ?? '#8d8078', 9, 260);
}
function collide(p: Player, mv: number, dt: number) {
  const { solids, oneWay } = game.level;
  if (p.g && p.ride) p.x += p.ride.v! * (p.ride.style === 'mud' ? 1 / grip() : 1) * dt;
  p.x += p.vx * dt; p.wall = 0;
  const touch = (d: number) => { p.dive = 0; p.wall = p.wd = d; p.wt = .1; p.leap = 1; p.dash = 0; };
  for (const s of solids) if (hit(p, s)) {
    if (s.smash && p.dash > 0) { smash(s); continue; }
    const right = p.x + 11 < s.x + s.w / 2;
    p.x = right ? s.x - p.w : s.x + s.w;
    if (p.hook) p.vx *= -.4; else { p.vx = 0; if (smooth(s)) p.dash = 0; else touch(right ? 1 : -1); }
  }
  if (!p.wall && !p.g) for (const s of solids) if (!smooth(s) && !s.gone && p.y + 30 > s.y && p.y < s.y + s.h) {
    if (abs(p.x + p.w - s.x) < 1.5 && mv > 0) touch(1);
    if (abs(s.x + s.w - p.x) < 1.5 && mv < 0) touch(-1);
  }
  const was = p.y + p.h, vy = p.vy, wasG = p.g;
  p.y += p.vy * dt; p.g = 0; p.icy = 0; p.ride = null;
  const land = (y: number) => {
    p.y = y - p.h;
    if (!wasG && vy > 250) { p.a.sq = clamp(vy / 2400, .12, .3); for (const d of [-1, 1, -1, 1]) dust(p.x + 11 + d * 6, y, d); }
    if (p.dive) { p.dive = 0; p.a.sq = .34; sfx('slam'); shake(.16); shockwave(p); for (const d of [-1, 1, -1, 1]) dust(p.x + 11 + d * 16, y, d); }
    p.vy = 0; p.g = p.leap = p.paint = 1; p.coy = M.coyote; p.hook = p.last = null;
  };
  for (const s of solids) if (!s.gone && hit(p, s)) { if (vy >= 0 && s.crust && p.dive) { crash(s); continue; } if (vy >= 0) { land(s.y); p.icy = +(s.style === 'frozen'); if (!s.smash) { p.last0 = s; p.x0 = p.x; } } else { p.y = s.y + s.h; p.vy = 0; } }
  if (vy >= 0) for (const s of oneWay) {
    const y = s.y + (s.dy || 0);
    if (s.dy! > 4 || p.x + p.w <= s.x + 2 || p.x >= s.x + s.w - 2 || was > y + 4 || p.y + p.h < y) continue;
    if (s.awning) { p.y = y - p.h; p.vy = -M.bounce; p.leap = 1; p.dive = 0; p.cut = p.coy = 0; p.hook = p.last = null; p.a.sq = -.3; s.k = 1; sfx('bounce'); continue; }
    land(y);
    if (s.boat || s.belt) p.ride = s;
    if (s.gear) p.ride = s;
    if (s.plank && s.t! < 0) s.t = 0;
  }
  p.x = clamp(p.x, -4 * T, game.level.width - p.w);
}
function zones(p: Player) {                               // wild bees, and the hidden path
  for (const b of game.level.bees) if (hit(p, b) && !has('mask')) {
    const d = p.x + 11 < b.x + b.w / 2 ? -1 : 1;
    p.x = d < 0 ? b.x - p.w : b.x + b.w; p.vx = d * 240; p.lock = .2; p.dash = 0;
    if (p.inv <= 0) label(b.x + b.w / 2, p.y - 20, 'Bees! They sting your face');
    hurt(0, d);
  }
  const c = game.level.data.carry;
  if (c && !p.load && abs(p.x + 11 - c.x * T) < 26 && abs(p.y + 38 - c.y * T) < 50) { p.load = 1; sfx('win'); label(c.x * T, p.y - 26, c.text, 3); }
  const s = game.level.secret;
  if (s && !s.seen && s.areas.some(a => hit(p, a))) { s.seen = 1; sfx('win'); if (!game.job) did('path:' + game.level.data.id); label(p.x + 11, p.y - 30, 'You found the hidden path!', 2.4); }
}
const more = (n: number) => Math.max(game.hearts, Math.min(hearts(), game.hearts + n));   // never takes away an extra heart
function pickups(p: Player) {
  game.level.camps.forEach((c, i) => {
    if (i > game.camp && abs(p.x - c.x) < 40 && abs(p.y + 38 - c.y) < 60) { game.camp = i; game.shield = game.crane = 1; game.hearts = more(1); hud(); sfx('camp'); label(c.x, c.y - 110, 'Checkpoint'); const seen = discover(game.world, i); if (seen) label(c.x, c.y - 136, `New picture: ${seen}`, 2.2); saveRun(); }
  });
  const net = owns('net') ? 16 : 0;
  for (const i of game.items) {
    const far = i.k === 'gold' ? net : i.k === 'lost' ? 6 : 0; if (!i.on || abs(i.x - p.x - 11) > 24 + far || abs(i.y - p.y - 19) > 30 + far) continue;
    i.on = 0;
    if (i.k === 'gold') { game.gold++; sfx('gold'); burst(i.x, i.y, '#ffb21e', 7, 130, 1); }
    else if (i.k === 'lost') { game.saved++; sfx('win'); label(i.x, i.y - 50, game.saved === game.level.data.lost!.length ? 'That is everyone!' : 'Hop in!', 1.8); }
    else if (i.k === 'momo') { game.hearts = more(owns('lunch') ? 2 : 1); sfx('camp'); count('momo'); label(i.x, i.y - 14, owns('lunch') ? 'Momo! +2 hearts' : 'Momo! +1 heart'); }
    else { p.tea = M.teaTime + (owns('flask') ? 3 : 0); sfx('camp'); count('chiya'); label(i.x, i.y - 14, 'Chiya! Speed up'); }
    hud();
  }
}

export function updatePlayer(dt: number) {
  const p = game.p, L = game.level;
  for (const k of ['inv', 'coy', 'buf', 'wt', 'lock', 'tea', 'lt', 'dash', 'rest'] as const) p[k] = Math.max(0, p[k] - dt);
  if (edge.j) { p.buf = M.jumpBuffer; edge.j = 0; }
  const mv = p.lock > 0 ? 0 : key.r - key.l;
  if (mv) p.f = mv;
  p.mv = mv;
  if (!key.h && p.hook) release(p);
  if (key.h && !p.hook && !p.g) tryHook(p);
  dash(p); dive(p);
  if (p.hook) swing(p, mv, dt); else run(p, mv, dt);
  jump(p);
  collide(p, mv, dt);
  if (p.g) p.run += p.vx * p.f * dt;
  const chasm = ([] as Chasm[]).concat(L.data.chasm ?? []).findLast(c => p.x > c.from * T && !(p.x > c.to! * T));   // a dry drop instead of water
  if (p.y > (chasm ? chasm.depth * T : L.water + 6)) { burst(p.x, Math.min(p.y, L.water), '#cfeef2', 16, 240); sfx('splash'); return hurt(1); }
  zones(p); if (game.p === p) pickups(p);         // a sting can end the run
}
