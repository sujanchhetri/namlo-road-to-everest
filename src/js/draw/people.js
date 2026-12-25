// The people who give out jobs, and Hajurba. Each stands at the start of a level and faces left, towards the player.
import { T } from '../config.js';
import { game } from '../state.js';
import { x, poly, ell, rr, line } from './canvas.js';
const { sin } = Math;

function head(y, skin, blink) {
  ell(skin, 0, y, 8.6); ell('#0000001c', 5.6, y + 1, 2.4, 2.9);
  if (blink) line('#2c1620', 1.5, -6, y - .2, -3, y); else { ell('#fff', -4.6, y - .4, 2.2, 2.6); ell('#2c1620', -5.2, y - .2, 1.3, 1.8); }
  line('#8a3d34', 1.4, -6.6, y + 4, -4.6, y + 4.6, -2.8, y + 4);
}
const topi = (y, c, band) => { poly(c, 8, y, 7, y - 8, -2, y - 11, -9, y - 6.5, -9, y); line(band, 2, 8.6, y, -9, y); };
function standing(t, coat, sash, legs, skin, hat) {
  const b = sin(t * 2) * .6;
  for (const o of [-4, 4]) { line(legs, 6, o, -14, o, -3); rr('#3a201c', o - 6, -4.4, 11, 4.8, 2.2); }
  poly(coat, -9, -32 + b, 9, -32 + b, 12, -10, -12, -10); rr(sash, -10, -21 + b, 20, 4, 1.5);
  line(coat, 5, 7, -30 + b, 10, -18 + b); line(coat, 5, -7, -29 + b, -15, -25 + b * 2); ell(skin, -17, -25 + b * 2, 2.8); ell(skin, 10, -16 + b, 2.6);
  head(-40 + b, skin, t % 3.9 < .12); hat(-44 + b);
}
const looks = {
  hajurba(t) {                                    // sits on a stone, both hands on his walking stick
    const b = sin(t * 1.7) * .5;
    rr('#8d838b', -13, -12, 28, 13, 4); rr('#a9a0a6', -14, -14, 30, 5, 2.5);
    line('#6f4318', 2.8, -16, 0, -15, -31);
    line('#e2d3b4', 7, 4, -14, -8, -15, -9, -3); rr('#3a201c', -15, -4.4, 11, 4.8, 2.2);
    poly('#efe3cb', -6, -34 + b, 9, -34 + b, 12, -13, -8, -13); poly('#6b5a4c', 1, -34 + b, 10, -34 + b, 12.5, -14, 3, -14);
    line('#efe3cb', 5, 0, -30 + b, -8, -23, -14, -27); ell('#c08a62', -14.6, -28, 2.9);
    x.save(); x.translate(-1, -41 + b); head(0, '#c08a62', t % 3.1 < .5);
    ell('#f4f1ec', 6, -1, 3, 4); poly('#f4f1ec', -9, 2.6, -5, 1.4, -1, 2.6, -1.4, 4.6, -5, 3.6, -8.6, 4.8); poly('#f4f1ec', -7.6, 5.6, 1, 5.6, -2.6, 11);
    topi(-4, '#5c4a86', '#ffb21e'); x.restore();
  },
  priest: t => standing(t, '#a8323a', '#ffb21e', '#7d1f2c', '#c98659', () => {}),
  ranger: t => standing(t, '#4f6b3a', '#3a2a1e', '#5d5a3a', '#b97a50', y => { rr('#6e5a34', -14, y - 2, 27, 4, 2); rr('#7d683e', -8, y - 10, 16, 9, 3); }),
  dancer: t => standing(t, '#25232f', '#c8283c', '#25232f', '#d99a6c', y => { ell('#1d1318', 2, y - 1, 9, 6); ell('#1d1318', 9, y, 4.6); ell('#ffb21e', 10, y - 4, 2.6); line('#c8283c', 3, -11, y + 32, 11, y + 32); }),
  sherpa: t => standing(t, '#d2303c', '#2f6fc4', '#2c3548', '#b97a50', y => { rr('#2f6fc4', -10, y - 9, 20, 10, 5); rr('#ffb21e', -10.5, y - 2, 21, 4, 2); ell('#ffb21e', 0, y - 10, 3.4); }),
  trader: t => standing(t, '#5a2f3e', '#e8a21a', '#4a3a35', '#b97a50', y => { rr('#7a4a2a', -11, y - 3, 21, 6, 3); rr('#c8283c', -8, y - 9, 15, 7, 4); }),
};
export function people(see) {
  for (const [kind, a, g] of game.level.data.people ?? []) if (see(a * T)) { x.save(); x.translate(a * T, g * T); ell('#3a103033', 0, 1, 15, 3); looks[kind](game.clock + a); x.restore(); }
}
