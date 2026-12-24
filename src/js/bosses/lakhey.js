// Lakhey, Kathmandu: the masked dancer of Indra Jatra. Stamps to the drums, whirls from gate to gate
// until he is dizzy, and once hit vanishes in smoke to the far side.
import { game } from '../state.js';
import { burst, dust } from '../effects.js';
import { sfx } from '../audio.js';
import { go, lost, face, tire, slam } from './common.js';

const smoke = b => { for (const c of ['#e9d7f0', '#c9a9d8', '#ffb21e']) burst(b.x + b.w / 2, b.y + b.h / 2, c, 9, 190); sfx('splash'); };
const dance = b => { b.shots = 2 + lost(b); go(b, 'dance', .7); };
const floor = b => { b.y = b.ground - b.h; };

export default {
  begin: dance,
  states: {
    dance(b, p) {                                // one stamp per beat, each sending a shockwave at the player
      face(b, p);
      if (b.t > 0) return;
      if (b.shots-- > 0) { slam(b, false); b.waves.push({ x: b.x + b.w / 2 - 12 + b.d * 26, y: b.ground - 20, w: 24, h: 20, d: b.d }); b.t = .85 - lost(b) * .08; }
      else { b.runs = 1 + lost(b); go(b, 'wind', .6); sfx('roar'); }
    },
    wind(b, p) {                                 // a slow turn before the whirl
      face(b, p);
      if (b.t > 0) return;
      if ((b.d < 0 ? b.x - b.lo : b.hi - b.x - b.w) < 160) b.d *= -1;
      go(b, 'whirl');
    },
    whirl(b, p, dt) {
      const v = 290 + lost(b) * 35;
      b.x += b.d * v * dt; b.gait += v * dt;
      b.y = b.ground - b.h - Math.abs(Math.sin(b.gait / 60)) * 12;
      if (Math.random() < dt * 26) dust(b.x + b.w / 2, b.ground, -b.d);
      if (b.d < 0 ? b.x > b.lo : b.x + b.w < b.hi) return;
      b.x = b.d < 0 ? b.lo : b.hi - b.w; floor(b);
      if (--b.runs > 0) go(b, 'wind', .5); else tire(b, 3.2);
    },
    hit(b) { if (b.t < 0) { smoke(b); b.hidden = 1; go(b, 'vanish', .8); } },
    vanish(b, p) {
      if (b.t > 0) return;
      b.x = p.x > (b.lo + b.hi) / 2 ? b.lo + 20 : b.hi - b.w - 20;
      b.hidden = 0; face(b, p); smoke(b); dance(b);
    },
    out(b, p, dt) {                              // a bow, then he dances off through the crowd
      if (b.t > 1.7) return;
      b.d = 1; b.x += 180 * dt; b.gait += 180 * dt; b.y = b.ground - b.h - Math.abs(Math.sin(b.gait / 34)) * 16;
      if (b.x > game.level.width) b.on = 0;
    },
  },
  leave(b) { floor(b); },
};
