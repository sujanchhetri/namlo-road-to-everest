// Tigers, bats, leeches, pangolins, monkeys, buffalo, boar, crocodiles, pigeons, tempos, blue sheep, vultures, chained dogs, yaks, thrown fruit and rolling rocks.
import type { Foe, Player } from './types.ts';
import { T, MOVE, clamp, hit } from './config.ts';
import { game } from './state.ts';
import { key } from './input.ts';
import { burst, dust, label } from './effects.ts';
import { sfx } from './audio.ts';
import { count } from './badges.ts';
import { hurt } from './player.ts';
import { plain } from './plain-foes.ts';
import { rules } from './difficulty.ts';
import { nap } from './gear.ts';
import { janakpur, stubborn } from './foes-janakpur.ts';
const { abs, sign, sin } = Math;

type Brain = (f: Foe, p: Player, dt: number) => unknown;
const brains: Record<string, Brain> = {
  monkey(f: Foe, p: Player, dt: number) {
    if (f.throws) {
      f.d = sign(p.x - f.x) || 1;
      if (f.t < 0 && abs(p.x - f.x) < 330) {
        f.t = 2; const s = .8;
        game.fruit.push({ x: f.x + 10, y: f.y, w: 12, h: 12, vx: clamp((p.x - f.x) / s, -260, 260), vy: clamp((p.y - f.y) / s - 450 * s, -420, 120) });
      }
      return;
    }
    if ((f.rest -= dt) > 0) return;               // sits and scratches at each end
    f.x += f.d * 62 * dt; f.gait += 62 * dt;
    if (f.x < f.a || f.x + f.w > f.b) { f.x = clamp(f.x, f.a, f.b - f.w); f.d *= -1; f.rest = .7; }
  },
  buffalo: (f: Foe, p: Player, dt: number) => charger(f, p, dt, 265, .55),
  yak: (f: Foe, p: Player, dt: number) => charger(f, p, dt, 250, .6),
  boar: (f: Foe, p: Player, dt: number) => charger(f, p, dt, 300, .42),
  croc(f: Foe, p: Player, dt: number) {                                // waits under water, bubbles, then lunges straight up
    f.home ??= f.y;
    if (f.s === 'graze' && f.t < 0) { f.s = 'warn'; f.t = .75; }
    else if (f.s === 'warn' && f.t < 0) { f.s = 'lunge'; f.vy = -560; if (abs(p.x - f.x) < 420) sfx('splash'); burst(f.x + 17, game.level.water, '#cfeef2', 10, 200); }
    else if (f.s === 'lunge') {
      f.vy += 900 * dt; f.y += f.vy * dt;
      if (f.y > f.home) { f.y = f.home; f.s = 'graze'; f.t = 1.3; burst(f.x + 17, game.level.water, '#cfeef2', 8, 150); }
    }
  },
  pigeon(f: Foe, p: Player, dt: number) {                              // flutters back and forth in waves
    f.home ??= f.y;
    f.x += f.d * 78 * dt; f.gait += 78 * dt; f.y = f.home + sin(f.gait / 42) * 26;
    if (f.x < f.a || f.x + f.w > f.b) { f.x = clamp(f.x, f.a, f.b - f.w); f.d *= -1; }
  },
  tempo(f: Foe, p: Player, dt: number) {                               // three-wheeler: drives its stretch of road, and honks at you
    if (f.s === 'dizzy') { if (f.t < 0) { f.s = 'graze'; f.rest = .4; } return; }
    if ((f.rest -= dt) > 0) return;
    f.x += f.d * 135 * dt; f.gait += 135 * dt;
    if (f.t < 0 && abs(p.x - f.x) < 260 && abs(p.y - f.y) < 60) { f.t = 2.6; sfx('honk'); }
    if (f.x < f.a || f.x + f.w > f.b) { f.x = clamp(f.x, f.a, f.b - f.w); f.d *= -1; f.rest = .8; }
  },
  naur(f: Foe, p: Player, dt: number) {                                // blue sheep: springs along its patch in high hops
    f.home ??= f.y;
    if (f.y >= f.home && f.vy >= 0) {
      if ((f.rest -= dt) > 0) return;
      if (f.d < 0 ? f.x - f.a < 50 : f.b - f.x - f.w < 50) f.d *= -1;
      f.vy = -520;
    }
    f.vy += 1500 * dt; f.y += f.vy * dt; f.x = clamp(f.x + f.d * 125 * dt, f.a, f.b - f.w);
    if (f.y > f.home) { f.y = f.home; f.vy = 0; f.rest = .55; dust(f.x + 19, f.y + 34, -f.d); }
  },
  giddha(f: Foe, p: Player, dt: number) {                              // vulture: glides, folds its wings, then swoops through where you were
    f.home ??= f.y;
    if (f.s === 'swoop') {
      f.u = Math.min(1, f.u + dt / 1.25); f.y = f.home + sin(f.u * Math.PI) * f.deep; f.x += f.d * 200 * dt;
      if (f.u === 1) { f.s = 'graze'; f.t = 1.5; }
    } else if (f.s === 'warn') { if (f.t < 0) { f.s = 'swoop'; f.u = 0; f.deep = clamp(p.y - f.home, 50, 190); } return; }
    else {
      f.x += f.d * 75 * dt; f.y = f.home + sin(game.clock * 1.6 + f.a) * 7;
      const dx = p.x - f.x - 12;
      if (f.t < 0 && abs(dx) < 170 && p.y > f.y) { f.s = 'warn'; f.t = .5; f.d = sign(dx) || 1; }
    }
    if (f.s === 'graze' && (f.x < f.a || f.x + f.w > f.b)) f.d = f.x < f.a ? 1 : -1;
  },
  kukur(f: Foe, p: Player, dt: number) {                               // Bhote kukur, a mastiff on a chain: lunges to the end of it, then walks back
    const post = (f.a + f.b - f.w) / 2, dx = p.x + 11 - post - f.w / 2;
    if (f.s === 'graze' && f.t < 0 && abs(dx) < 215 && abs(p.y + p.h - f.y - f.h) < 100) { f.s = 'warn'; f.t = .5; f.d = sign(dx) || 1; sfx('bark'); }
    else if (f.s === 'warn' && f.t < 0) f.s = 'lunge';
    else if (f.s === 'lunge') {
      f.x += f.d * 360 * dt; f.gait += 360 * dt;
      if (f.x < f.a || f.x + f.w > f.b) { f.x = clamp(f.x, f.a, f.b - f.w); f.s = 'held'; f.t = .6; }
    } else if (f.s === 'held' && f.t < 0) f.s = 'back';
    else if (f.s === 'back') {
      f.d = sign(post - f.x) || f.d; f.x += f.d * 80 * dt; f.gait += 80 * dt;
      if (abs(f.x - post) < 2) { f.x = post; f.s = 'graze'; f.t = .5; }
    } else if (f.s === 'dizzy' && f.t < 0) f.s = 'back';
  },
};
Object.assign(brains, {
  bat: (f: Foe, p: Player, dt: number) => brains.pigeon(f, p, dt),
  haans: (f: Foe, p: Player, dt: number) => brains.pigeon(f, p, dt),
  kasturi: (f: Foe, p: Player, dt: number) => brains.naur(f, p, dt),
  bhalu: (f: Foe, p: Player, dt: number) => nap(f, p) || charger(f, p, dt, 255, .75),
  bagh(f: Foe, p: Player, dt: number) {                                // tiger: two eyes in the grass, then one long pounce, then a rest
    f.home ??= f.y;
    const dx = p.x + 11 - f.x - f.w / 2;
    if (f.s === 'leap') {
      f.vy += 1500 * dt; f.y += f.vy * dt; f.x = clamp(f.x + f.vx * dt, f.a, f.b - f.w);
      if (f.y >= f.home && f.vy > 0) { f.y = f.home; f.vy = 0; f.s = 'rest'; f.t = 1.5; for (const d of [-1, 1]) dust(f.x + 32, f.y + 36, d); }
    } else if (f.s === 'warn') { f.d = sign(dx) || f.d; if (f.t < 0) { f.s = 'leap'; f.vy = -560; f.vx = clamp(dx / .75, -330, 330); sfx('jump'); } }
    else if (f.s === 'graze') { if (f.t < 0 && abs(dx) < 250 && abs(p.y + p.h - f.y - f.h) < 130) { f.s = 'warn'; f.t = .7; sfx('roar'); } }
    else if (f.t < 0) { f.s = 'graze'; f.t = .3; }
  },
  juka(f: Foe, p: Player, dt: number) {                                // leech: inches along, then springs at your ankles
    f.home ??= f.y;
    if (f.s === 'leap') { f.vy += 1500 * dt; f.y += f.vy * dt; f.x = clamp(f.x + f.vx * dt, f.a, f.b - f.w); if (f.y >= f.home && f.vy > 0) { f.y = f.home; f.vy = 0; f.s = 'graze'; f.t = 1.5; } return; }
    const dx = p.x + 11 - f.x - f.w / 2;
    if (f.s === 'warn') { if (f.t < 0) { f.s = 'leap'; f.vy = -430; f.vx = clamp(dx / .57, -230, 230); sfx('jump'); } return; }
    if (f.t < 0 && abs(dx) < 150 && abs(p.y + p.h - f.y - f.h) < 70) { f.s = 'warn'; f.t = .45; f.d = sign(dx) || 1; return; }
    f.x += f.d * 26 * dt; f.gait += 26 * dt;
    if (f.x < f.a || f.x + f.w > f.b) { f.x = clamp(f.x, f.a, f.b - f.w); f.d *= -1; }
  },
  salak(f: Foe, p: Player, dt: number) {                               // pangolin: curls into a ball and rolls, then opens again, dazed
    const dx = p.x + 11 - f.x - f.w / 2, near = abs(dx) < 240 && abs(p.y + p.h - f.y - f.h) < 90;
    if (f.s === 'graze') {
      f.x += f.d * 34 * dt; f.gait += 34 * dt; if (f.x < f.a || f.x + f.w > f.b) { f.x = clamp(f.x, f.a, f.b - f.w); f.d *= -1; }
      if (near && f.t < 0) { f.s = 'warn'; f.t = .55; f.d = sign(dx) || 1; }
    } else if (f.s === 'warn') { if (f.t < 0) { f.s = 'roll'; f.t = 1.9; } }
    else if (f.s === 'roll') {
      f.x += f.d * 270 * dt; f.gait += 270 * dt; if (Math.random() < dt * 20) dust(f.x + 23 - f.d * 20, f.y + f.h, -f.d);
      if (f.x < f.a || f.x + f.w > f.b) { f.x = clamp(f.x, f.a, f.b - f.w); f.d *= -1; }
      if (f.t < 0) { f.s = 'open'; f.t = 1.5; }
    } else if (f.t < 0) { f.s = 'graze'; f.t = .8; }
  },
});
const TOUGH = ['buffalo', 'tempo', 'kukur', 'yak', 'bagh', 'bhalu'];               // stunned by a stomp, never knocked out
Object.assign(brains, plain); TOUGH.push('nilgai');
Object.assign(brains, janakpur); TOUGH.push(...stubborn);
function charger(f: Foe, p: Player, dt: number, speed: number, warn: number) {          // grazes, warns, then charges along its patch
  const mid = f.w / 2, near = abs(p.x - f.x - mid) < 230 && abs(p.y + p.h - f.y - f.h) < 90;
  if (f.s === 'graze' && near && f.t < 0) { f.s = 'warn'; f.t = warn; f.d = sign(p.x + 11 - f.x - mid) || 1; }
  else if (f.s === 'warn' && f.t < 0) { f.s = 'charge'; f.t = 2; }
  else if (f.s === 'charge') {
    f.x += f.d * speed * dt; f.gait += speed * dt;
    if (Math.random() < dt * 22) dust(f.x + mid - f.d * f.w * .4, f.y + f.h, -f.d);
    if (f.t < 0 || f.x < f.a || f.x + f.w > f.b) { f.x = clamp(f.x, f.a, f.b - f.w); f.s = 'graze'; f.t = 1.1; }
  } else if (f.s === 'dizzy' && f.t < 0) { f.s = 'graze'; f.t = .3; }
}
function ram(f: Foe, p: Player) {                              // knocked aside by the rhino charge
  sfx('slam'); burst(f.x + f.w / 2, f.y + f.h / 2, '#fff3dc', 10, 220);
  knock(f, p.f * 260);
}
export function shockwave(p: Player) {                    // a dive lands: everything close by on the ground is knocked over
  for (const f of game.foes) if (f.on && !f.out && f.s !== 'dizzy' && abs(f.x + f.w / 2 - p.x - 11) < 85 && abs(f.y + f.h - p.y - p.h) < 40) knock(f, sign(f.x - p.x) * 200);
}
function stomp(f: Foe, p: Player) {
  p.leap = 1; p.dive = 0; p.vy = key.j ? -MOVE.jump : -430; p.cut = 0; p.hook = null; p.a.sq = -.2;
  sfx('stomp'); count('stomp'); burst(f.x + f.w / 2, f.y, '#fff3dc', 8);
  if (f.s !== 'roll') knock(f, p.f * 90); else label(f.x + 23, f.y - 12, 'Wait until it opens', .9);
}
function knock(f: Foe, vx: number) {
  if (f.kind === 'croc') f.vy = Math.max(f.vy, 260);                               // knocked back under
  else if (!TOUGH.includes(f.kind)) { f.out = 1; f.vy = -260; f.vx = vx; f.spin = 0; } else { f.s = 'dizzy'; f.t = 2.4; }
}
function updateRocks(p: Player, dt: number) {
  const r0 = game.level.data.rockfall;
  game.rockT -= dt;
  if (r0 && p.x > r0.from * T && p.x < r0.to * T && p.y < r0.below * T && game.rockT < 0) { game.rockT = r0.every; game.rocks.push({ x: r0.x * T, y: r0.y * T, w: 30, h: 30, vx: -150, vy: 0, a: 0 }); }
  for (const r of game.rocks) {
    r.vy += MOVE.gravity * .7 * dt; r.x += r.vx * dt; r.a += (r.vx * dt) / 15; r.y += r.vy * dt;
    for (const s of game.level.solids) if (hit(r, s) && r.y + r.h - s.y < 24) { if (r.vy > 200) { dust(r.x, s.y, -1); dust(r.x + 30, s.y, 1); r.vy *= -.25; } else r.vy = 0; r.y = s.y - r.h; }
    if (hit({ x: p.x + 3, y: p.y + 2, w: 16, h: 34 }, { x: r.x + 4, y: r.y + 4, w: 22, h: 24 })) { if (p.dash > 0) { r.dead = 1; sfx('slam'); burst(r.x + 15, r.y + 15, r0?.snow ? '#ffffff' : '#8d8078', 16); } else hurt(0, -1); }
    if (r.x < r0!.stop * T) { r.dead = 1; burst(r.x + 15, r.y + 15, r0!.snow ? '#ffffff' : '#8d8078', 12); }
  }
  game.rocks = game.rocks.filter(r => !r.dead);
}
export function updateFoes(dt: number) {
  const p = game.p, pace = rules().pace;
  for (const f of game.foes) {
    if (!f.on) continue;
    if (f.out) { f.vy += 1100 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.spin += 9 * dt; if ((f.out += dt) > 2.2) f.on = 0; continue; }
    f.t -= dt * pace;
    brains[f.kind](f, p, dt * pace);
    if (f.s === 'dizzy' || !hit({ x: p.x + 2, y: p.y, w: p.w - 4, h: p.h }, { x: f.x + 4, y: f.y + 4, w: f.w - 8, h: f.h - 4 })) continue;
    if (p.dash > 0) ram(f, p); else if (p.vy > 40 && p.y + p.h - f.y < 22 && f.s !== 'quills') stomp(f, p); else hurt(0, sign(p.x + 11 - f.x - f.w / 2) || -1);
  }
  for (const f of game.fruit) {
    f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 900 * dt;
    if (hit(p, f)) { f.dead = 1; hurt(0, sign(f.vx)); }
    if (game.level.solids.some(s => hit(f, s))) { f.dead = 1; burst(f.x, f.y, f.paint ?? (f.feather ? '#2fb0a0' : '#9cc04a'), 6, 90); }
  }
  game.fruit = game.fruit.filter(f => !f.dead && f.y < game.level.water);
  updateRocks(p, dt);
}
