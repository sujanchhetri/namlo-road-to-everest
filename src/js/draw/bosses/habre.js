// Habre, a red panda. Drawn facing right, feet at 0,0.
import { TAU } from '../../config.js';
import { game } from '../../state.js';
import { x, ell, line, poly, taper, joint, grad } from '../canvas.js';
const { sin, cos } = Math, RUST = '#b8501e', DEEP = '#7d2e12', LIGHT = '#e8894a', INK = '#1f1214', CREAM = '#fdf1de';

function tail(a, b, t, up) {                     // long and ringed
  for (let i = 0; i < 15; i++) { const u = i / 14, q = a - u * 46, y = b - Math.sin(u * 2.2) * up + sin(t * 2.4 - u * 3) * 5 * u; ell(i % 3 === 2 ? '#e8b080' : i % 3 ? RUST : DEEP, q, y, 9.4 - Math.abs(u - .5) * 5, 8.6 - Math.abs(u - .5) * 5); }
}
function limb(ax, ay, bx, by, w = 6) { const [kx, ky, ex, ey] = joint(ax, ay, bx, by, 12, 12, 1); taper(INK, ax, ay, kx, ky, w, w - 1); taper(INK, kx, ky, ex, ey, w - 1, w - 1.6); ell(INK, ex + 2, ey, 5.4, 3.6); }
function head(a, b, s, t) {
  const off = s === 'dizzy' || s === 'hit' || s === 'out' && 0;
  for (const d of [-1, 1]) { ell(DEEP, a + d * 14, b - 13, 8, 8.4, d * .4); ell(CREAM, a + d * 14.6, b - 13.4, 5.6, 6, d * .4); ell('#5a2a1c', a + d * 14, b - 12, 2.8, 3.4); }
  ell(grad(a - 18, b - 14, a + 12, b + 14, LIGHT, RUST), a, b, 19, 15.6);
  for (const d of [-1, 1]) { ell(CREAM, a + 3 + d * 10, b + 3.6, 7.4, 6.4, d * -.4); ell(CREAM, a + 3 + d * 7, b - 7.4, 3.4, 2.4, d * .4); x.strokeStyle = DEEP; x.lineWidth = 3.4; x.beginPath(); x.moveTo(a + 3 + d * 7, b + 2); x.quadraticCurveTo(a + 3 + d * 10, b + 7, a + 3 + d * 8, b + 13); x.stroke(); }
  ell(CREAM, a + 5, b + 5.4, 7.4, 5.6); ell(INK, a + 6, b + 2, 3.2, 2.4); line(INK, 1.3, a + 6, b + 4, a + 6, b + 7); line(INK, 1.3, a + 2.6, b + 8.4, a + 6, b + 7.4, a + 9.4, b + 8.4);
  if (s === 'roar' || s === 'stand') { ell('#8a2d34', a + 6, b + 9.6, 4, 3.4); poly('#fff', a + 3, b + 7.6, a + 5, b + 7.6, a + 4, b + 10.4); poly('#fff', a + 7, b + 7.6, a + 9, b + 7.6, a + 8, b + 10.4); }
  for (const e of [-3.4, 10]) if (off) { line(CREAM, 1.6, a + e - 2, b - 4, a + e + 2, b); line(CREAM, 1.6, a + e + 2, b - 4, a + e - 2, b); } else { ell(INK, a + e, b - 1.6, 2.8, 3); ell('#fff', a + e + .9, b - 2.6, .9); }
  if (s === 'dizzy') for (let i = 0; i < 4; i++) ell('#ffb21e', a + cos(t * 5 + i * TAU / 4) * 25, b - 25 + sin(t * 5 + i * TAU / 4) * 6, 3.6);
}
export function habre(b) {
  const t = game.clock, s = b.s, body = grad(0, -44, 0, -6, LIGHT, RUST, DEEP);
  if (s === 'roll') {                            // curled up, tail around the outside
    x.save(); x.translate(0, -24); x.rotate(b.gait / 24); ell(RUST, 0, 0, 25); for (let i = 0; i < 12; i++) { const a = i / 12 * 4.6; ell(i % 3 === 2 ? '#e8b080' : i % 3 ? '#c8612c' : DEEP, cos(a) * 19, sin(a) * 19, 7.4); } ell(INK, 4, 4, 11); ell(LIGHT, -4, -5, 10, 8); ell(CREAM, -10, -13, 4); ell(CREAM, 3, -14, 4); x.restore(); return;
  }
  if (s === 'stand' || s === 'roar' || s === 'dizzy') { // up on two legs with both arms in the air, to look as big as possible
    const w = s === 'dizzy' ? sin(t * 4) * 4 : sin(t * 22) * 1.2, y = s === 'dizzy' ? 8 : 0;
    tail(-14, -10, t, 8); limb(-8, -16 + y, -11, -3, 7); limb(8, -16 + y, 11, -3, 7);
    ell(body, w * .3, -30 + y, 16, 21); ell(INK, 3 + w * .3, -26 + y, 11, 15);
    if (s === 'dizzy') { limb(-12, -40 + y, -21, -20 + y, 5.6); limb(12, -40 + y, 21, -20 + y, 5.6); } else { limb(-11, -42, -23, -66 + w, 5.6); limb(12, -42, 24, -66 - w, 5.6); }
    return head(w, -57 + y, s, t);
  }
  const air = s === 'climb' || s === 'drop' || s === 'out' && b.y + b.h < b.ground - 4, g = b.gait / 40, k = s === 'out' ? sin(g * 6) * 8 : 0;
  tail(-22, -24, t, air ? 24 : 10); limb(-17, -18, -20 + k, air ? 0 : -3); limb(15, -18, 20 - k, air ? -12 : -3); ell(body, 0, -23, 26, 14.6); ell(LIGHT, 2, -31, 17, 5); limb(-12, -16, -13 - k, air ? 2 : -3); limb(20, -18, 25 + k, air ? -16 : -3); head(27, -33, s, t);
}
