// Hiun Chituwa, a snow leopard: smoky fur, rosettes and a tail as long as she is. Drawn facing right, feet at 0,0.
import { TAU, clamp } from '../../config.js';
import { game } from '../../state.js';
import { x, ell, line, limb, stride, poly } from '../canvas.js';
const { sin, cos, abs } = Math;
const FUR = '#ddd6cc', SHADE = '#b5adab', PALE = '#fbf6ec', SPOT = '#5d5560', INK = '#1a0d14';

export function mark(b) {                        // where the pounce will land, drawn in level coordinates
  const on = b.s === 'pounce' || (b.s === 'aim' && b.t < .26);
  if (!on) return;
  const k = b.s === 'aim' ? .6 : 1 - b.t * .6, w = b.w * .55 * k;
  ell('#3a103040', b.mark, b.ground + 1, w, 5); x.strokeStyle = '#d2303c'; x.lineWidth = 2.4; x.beginPath(); x.ellipse(b.mark, b.ground + 1, w + 5, 7, 0, 0, TAU); x.stroke();
}
export function chituwa(b) {
  const t = game.clock, s = b.s, air = s === 'climb' || s === 'pounce', run = s === 'out', dizzy = s === 'dizzy' || s === 'hit', skid = s === 'skid', low = s === 'aim' || s === 'stalk' || s === 'land' ? 7 : 0;
  const g = b.gait / 120, bob = low + (run ? -abs(sin(g * TAU)) * 3 : sin(t * 2.4) * .6);
  if (s === 'stalk') x.globalAlpha = clamp(.3 + Math.max(0, .35 - b.t), .3, 1);                                  // melts into the rock
  x.translate(0, -20); x.rotate(air ? clamp(b.vy / 1500, -.5, .5) : skid ? -.08 : dizzy ? sin(t * 4) * .04 : 0); x.translate(0, 20);
  // tail
  const w = sin(t * (s === 'aim' ? 11 : 2.6)) * (s === 'aim' ? 9 : 6), ty = -30 + bob, tail = [[-36, ty], [-62, ty + 8 - w * .3], [-78, ty - 4 - w], [-80, ty - 26 - w]];
  const curve = (c, k) => { x.strokeStyle = c; x.lineWidth = k; x.lineCap = 'round'; x.beginPath(); x.moveTo(...tail[0]); x.bezierCurveTo(...tail[1], ...tail[2], ...tail[3]); x.stroke(); };
  curve(SHADE, 11); curve(FUR, 8); x.setLineDash([4, 11]); x.lineCap = 'butt'; x.strokeStyle = SPOT; x.lineWidth = 8; x.stroke(); x.setLineDash([]); ell(SPOT, tail[3][0], tail[3][1], 5.4);
  // legs
  const leg = (c, q, ph, bend, front) => {
    const f = run ? stride(ph, 19, 11) : air ? [front ? 17 : -17, b.vy < 0 ? -2 : -7] : skid ? [front ? 13 : 5, 0] : [front && s === 'land' ? 8 : 0, 0];
    const e = limb(c, 10, q, -21 + bob, q + f[0], f[1] - 4, 11, 11, bend); ell(c, e[0] + 3, e[1] + 1, 7.6, 4.2);
  };
  leg(SHADE, -22, g + .5, -1); leg(SHADE, 27, g + .1, 1, 1);
  ell(FUR, -20, -28 + bob, 23, 15); ell(FUR, 2, -29 + bob, 32, 14); ell(FUR, 23, -30 + bob, 17, 15); ell(PALE, 2, -19 + bob, 27, 5);
  leg(FUR, -29, g, -1); leg(FUR, 19, g + .6, 1, 1);
  for (const [q, r] of [[-34, -32], [-26, -24], [-22, -37], [-13, -30], [-5, -38], [-2, -26], [7, -33], [16, -39], [17, -25], [26, -33]]) { x.strokeStyle = SPOT; x.lineWidth = 2.2; x.beginPath(); x.arc(q, r + bob, 3.5, q, q + 4.7); x.stroke(); ell(SHADE, q, r + bob, 1.6); }
  // head
  x.translate(41, -38 + bob + (low ? 5 : 0) + (dizzy ? 5 + sin(t * 4) * 2 : 0));
  const roar = s === 'roar' || s === 'aim' || s === 'pounce';
  for (const e of [-8, 7]) { ell(SHADE, e, -11, 5, 5.4); ell('#a8857f', e + .6, -10, 2.6, 3); }
  ell(FUR, 0, 0, 14.5, 12.5); ell(PALE, 6, 5, 9.5, 6.6); ell(PALE, -8, 6, 5, 5);
  for (const [q, r] of [[-5, -8], [0, -9.5], [5, -8.4], [-9, -3], [-2.6, -5.6]]) ell(SPOT, q, r, 1.5);
  if (roar) { ell('#7d2430', 8, 9, 5.6, 4.6); for (const q of [5, 11]) poly('#fff', q - 1.4, 5.4, q + 1.4, 5.4, q, 9.6); } else line(SPOT, 1.6, 4, 8, 8, 9.4, 12, 8);
  poly('#8a5560', 7, 1.4, 12.4, 1.4, 9.8, 4.6);
  for (const e of [1.4, 10.4]) {
    if (dizzy) { line(INK, 1.7, e - 2, -4, e + 2, 0); line(INK, 1.7, e + 2, -4, e - 2, 0); }
    else { ell(s === 'stalk' || s === 'aim' ? '#c8f7ff' : '#9fdcd6', e, -2, 3, s === 'wait' ? 1.4 : 2.8); ell(INK, e + .6, -2, 1.2, 1.8); if (roar) line(INK, 1.9, e - 3, -6 + (e < 5 ? 0 : 1.6), e + 3, -6 + (e < 5 ? 1.6 : 0)); }
  }
  for (const k of [-1, 0, 1]) line('#ffffffc0', 1, 13, 5 + k * 1.6, 22, 4 + k * 4);
  if (s === 'aim') { x.globalAlpha = .5 + .5 * sin(t * 24); ell('#c8f7ff66', 6, -2, 19, 9); x.globalAlpha = 1; }
  if (s === 'dizzy') for (let i = 0; i < 4; i++) ell('#ffb21e', 2 + cos(t * 5 + i * TAU / 4) * 22, -24 + sin(t * 5 + i * TAU / 4) * 6, 3.6);
}
