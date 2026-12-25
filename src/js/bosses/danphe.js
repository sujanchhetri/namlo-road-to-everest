// Danphe Raja, Rara: a giant Himalayan monal. Flies up, throws a fan of feathers, marks you with his shadow and dives.
// After his last dive his beak is stuck in the snow. Each hit adds a dive.
import { clamp } from '../config.js';
import { game } from '../state.js';
import { dust } from '../effects.js';
import { sfx } from '../audio.js';
import { go, lost, face, tire, slam } from './common.js';
const HIGH = 168, DIVE = .5;

function rise(b) {                               // to the far side from the player
  const left = game.p.x > (b.lo + b.hi) / 2; b.retreat = 1;
  b.tx = left ? b.lo + 30 : b.hi - b.w - 30; b.ty = b.ground - HIGH - b.h; b.sx = b.x; b.sy = b.y; b.d = left ? 1 : -1; go(b, 'rise', .8); sfx('gust');
}
const hunt = b => { b.leaps = 1 + lost(b); rise(b); };
function fan(b, p) {                             // three feathers, the middle one straight at you
  const x = b.x + b.w / 2 + b.d * 26, y = b.y + 34, s = .75;
  for (const k of [-1, 0, 1]) game.fruit.push({ feather: 1, x, y, w: 12, h: 12, vx: clamp((p.x + 5 - x) / s, -420, 420) + k * 95, vy: clamp((p.y + 20 - y) / s - 450 * s, -420, 160) });
  sfx('hook');
}
export default {
  begin: hunt,
  states: {
    rise(b, p) { const u = clamp(1 - b.t / .8, 0, 1), e = u * u * (3 - 2 * u); b.x = b.sx + (b.tx - b.sx) * e; b.y = b.sy + (b.ty - b.sy) * e; if (b.t < 0) { b.retreat = 0; b.shots = 1 + lost(b); go(b, 'hover', .5); } },
    hover(b, p) {
      face(b, p); b.y = b.ty + Math.sin(game.clock * 5) * 6;
      if (b.t > 0) return;
      if (b.shots-- > 0) { fan(b, p); b.t = 1 - lost(b) * .1; } else { go(b, 'aim', .8 - lost(b) * .08); sfx('roar'); }
    },
    aim(b, p) {
      face(b, p); b.y = b.ty - 10;
      if (b.t > .3) b.mark = clamp(p.x + 11, b.lo + b.w / 2, b.hi - b.w / 2);        // then he commits to that spot
      if (b.t < 0) { b.vx = (b.mark - b.w / 2 - b.x) / DIVE; b.vy = (b.ground - b.h - b.y) / DIVE; b.d = Math.sign(b.vx) || b.d; go(b, 'dive', DIVE); sfx('dash'); }
    },
    dive(b, p, dt) {
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.t > 0) return;
      b.y = b.ground - b.h; b.vx = b.vy = 0; b.x = clamp(b.x, b.lo, b.hi - b.w); slam(b, true);
      for (let i = -4; i < 5; i++) dust(b.x + b.w / 2 + i * 12, b.ground, Math.sign(i));
      if (--b.leaps > 0) go(b, 'shake', .6); else tire(b, 3.3);
    },
    shake(b) { if (b.t < 0) rise(b); },
    hit(b) { if (b.t < 0) hunt(b); },
    out(b, p, dt) { b.d = 1; b.x += 230 * dt; b.y -= 120 * dt; if (b.t < 0) b.on = 0; },
  },
  leave() {},                                    // flies off over the lake
};
