// Runs the current world's boss: gates, contact, stomps and shockwaves. Each boss's moves are in bosses/.
import type { Kind, Move } from './bosses/common.ts';
import type { Boss, BossKind, Player } from './types.ts';
import { MOVE, clamp, hit } from './config.ts';
import { game } from './state.ts';
import { key } from './input.ts';
import { burst, dust, label, shake } from './effects.ts';
import { sfx } from './audio.ts';
import { hurt } from './player.ts';
import { saveRun } from './save.ts';
import { did } from './badges.ts';
import { go, face } from './bosses/common.ts';
import bandar from './bosses/bandar.ts';
import gaida from './bosses/gaida.ts';
import lakhey from './bosses/lakhey.ts';
import chituwa from './bosses/chituwa.ts';
import habre from './bosses/habre.ts';
import danphe from './bosses/danphe.ts';
import saras from './bosses/saras.ts';
import hatti from './bosses/hatti.ts';
const { sign } = Math;

const kinds = { bandar, gaida, lakhey, chituwa, habre, danphe } as Partial<Record<BossKind, Kind>> as Record<BossKind, Kind>;
kinds.saras = saras;
kinds.hatti = hatti;
const WAVE = 215;                                // shockwave speed
export const fighting = (b: Boss | null | undefined): b is Boss => !!b && b.s !== 'wait' && !b.beaten;

const shared: Record<string, Move> = {
  wait(b: Boss, p: Player) { if (p.x > b.lo + 50) { go(b, 'roar', 1.2); b.hurts = game.hurts; game.lostTo = 0; sfx('roar'); shake(.2); label(b.x + b.w / 2, b.y - 26, game.level.data.boss!.name + '!', 1.6); } },
  roar(b: Boss, p: Player, dt: number, kind: Kind) { face(b, p); if (b.t < 0) { b.retreat = 0; kind.begin(b); } },
  dizzy(b: Boss, p: Player, dt: number, kind: Kind) { if (b.t < 0) kind.begin(b); },
};

function stomped(b: Boss, p: Player, kind: Kind) {
  p.leap = 1; p.dive = 0; p.vy = key.j ? -MOVE.jump : -430; p.cut = 0; p.a.sq = -.2;
  if (b.s !== 'dizzy') { sfx('hook'); if (b.s !== 'hit' && !b.retreat) label(p.x + 11, p.y - 16, 'Wait until he is dizzy', .9); return; }
  b.sq = .4; sfx('stomp'); shake(.15); score(b, p, kind);
}
export function score(b: Boss, p: Player, kind: Kind = kinds[b.kind]) {   // one point won, by a stomp or in the boss's own way
  b.hp--;
  burst(b.x + b.w / 2, b.y + 10, '#ffb21e', 16, 220, 1);
  if (b.hp > 0) return go(b, 'hit', .55);
  b.beaten = 1; b.waves = []; game.fruit = [];
  go(b, 'out', 2.6); kind.leave(b, p);
  for (const c of ['#ffb21e', '#e8730c', '#fff3dc']) burst(b.x + b.w / 2, b.y + 20, c, 16, 320, 1);
  sfx('win'); label(p.x + 11, p.y - 70, game.level.data.boss!.won, 2.4);
  if (b.hurts === game.hurts) did('untouched');
  saveRun();
}
function updateWaves(b: Boss, p: Player, dt: number) {
  for (const w of b.waves) {
    w.x += w.d * WAVE * dt;
    if (Math.random() < dt * 40) dust(w.x + 12, b.ground, -w.d);
    if (w.x < b.lo - 12 || w.x + 12 > b.hi) w.dead = 1;
    if (hit({ x: p.x + 4, y: p.y, w: p.w - 8, h: p.h }, { x: w.x + 5, y: w.y + 6, w: 14, h: 14 })) hurt(0, w.d);
  }
  b.waves = b.waves.filter(w => !w.dead);
}

export function updateBoss(dt: number) {
  const b = game.boss, p = game.p;
  if (!b?.on) return;
  const kind = kinds[b.kind];
  b.t -= dt; b.sq *= 1 - 8 * dt;
  (kind.states[b.s] ?? shared[b.s])(b, p, dt, kind);
  kind.always?.(b, p);
  if (b.beaten) return;
  if (fighting(b)) { const x = clamp(p.x, b.lo, b.hi - p.w); if (x !== p.x) { p.x = x; p.vx = 0; } }  // gates are shut
  if (!b.hidden && hit({ x: p.x + 3, y: p.y, w: p.w - 6, h: p.h }, { x: b.x + 8, y: b.y + 4, w: b.w - 16, h: b.h - 4 })) {
    if (kind.gentle) { if (b.s !== 'dizzy' && b.s !== 'hit') hurt(0, sign(p.x + 11 - b.x - b.w / 2) || -1); }   // nobody lands on the Lakhey
    else if (p.vy > 40 && p.vy > b.vy && p.y + p.h - b.y < 26) stomped(b, p, kind);
    else if (b.s !== 'dizzy' && b.s !== 'hit' && !b.retreat) hurt(0, sign(p.x + 11 - b.x - b.w / 2) || -1);
  }
  if (game.boss === b) updateWaves(b, p, dt);    // losing the last heart replaces the boss
}
