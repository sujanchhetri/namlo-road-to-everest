// Hiun Chituwa, a snow leopard: smoky fur, rosettes and a tail as long as she is. Drawn facing right, feet at 0,0.
import type { Boss, Fill, Pt } from '../../types.ts';
import { TAU, clamp } from '../../config.ts';
import { game } from '../../state.ts';
import { x, view, ell, line, limb, stride, poly } from '../canvas.ts';
import { blob, hairs, eye, stars } from '../figure.ts';
const { sin, cos, abs } = Math;
const FUR = '#ddd6cc', SHADE = '#b5adab', PALE = '#fbf6ec', SPOT = '#5d5560', INK = '#1a0d14';

export function mark(b: Boss) {                        // where the pounce will land, drawn in level coordinates
  const on = b.s === 'pounce' || (b.s === 'aim' && b.t < .26);
  if (!on) return;
  const k = b.s === 'aim' ? .6 : 1 - b.t * .6, w = b.w * .55 * k;
  ell('#3a103040', b.mark, b.ground + 1, w, 5); x.strokeStyle = '#d2303c'; x.lineWidth = 2.4; x.beginPath(); x.ellipse(b.mark, b.ground + 1, w + 5, 7, 0, 0, TAU); x.stroke();
}
export function chituwa(b: Boss) {
  const t = game.clock, s = b.s, air = s === 'climb' || s === 'pounce', run = s === 'out', dizzy = s === 'dizzy' || s === 'hit', skid = s === 'skid', low = s === 'aim' || s === 'stalk' || s === 'land' ? 7 : 0;
  const g = b.gait / 120, bob = low + (run ? -abs(sin(g * TAU)) * 3 : sin(t * 2.4) * .6);
  if (s === 'stalk') x.globalAlpha = clamp(.3 + Math.max(0, .35 - b.t), .3, 1);                                  // melts into the rock
  x.translate(0, -20); x.rotate(air ? clamp(b.vy / 1500, -.5, .5) : s === 'aim' ? .1 + sin(t * 20) * .02 : skid ? -.08 : dizzy ? sin(t * 4) * .04 : 0); x.translate(0, 20);
  // tail
  const w = sin(t * (s === 'aim' ? 11 : 2.6)) * (s === 'aim' ? 9 : 6), ty = -30 + bob, tail: Pt[] = [[-36, ty], [-62, ty + 8 - w * .3], [-78, ty - 4 - w], [-80, ty - 26 - w]];
  const curve = (c: Fill, k: number) => { x.strokeStyle = c; x.lineWidth = k; x.lineCap = 'round'; x.beginPath(); x.moveTo(...tail[0]); x.bezierCurveTo(...tail[1], ...tail[2], ...tail[3]); x.stroke(); };
  curve(SHADE, 11); curve(FUR, 8); x.setLineDash([4, 11]); x.lineCap = 'butt'; x.strokeStyle = SPOT; x.lineWidth = 8; x.stroke(); x.setLineDash([]); ell(SPOT, tail[3][0], tail[3][1], 5.4);
  // legs
  const leg = (c: Fill, q: number, ph: number, bend: number, front?: number) => {
    const f = run ? stride(ph, 19, 11) : air ? [front ? 17 : -17, b.vy < 0 ? -2 : -7] : skid ? [front ? 13 : 5, 0] : [front && s === 'land' ? 8 : 0, 0];
    const e = limb(c, 10, q, -21 + bob, q + f[0], f[1] - 4, 11, 11, bend); ell(c, e[0] + 3, e[1] + 1, 7.6, 4.2);
  };
  leg(SHADE, -22, g + .5, -1); leg(SHADE, 27, g + .1, 1, 1);
  blob(FUR, -45, -36 + bob, -30, -47 + bob, -6, -40 + bob, 14, -47 + bob, 36, -45 + bob, 43, -28 + bob, 32, -14 + bob, 6, -14 + bob, -16, -16 + bob, -34, -11 + bob, -46, -20 + bob); blob('#efeae2', -36, -38 + bob, -24, -43 + bob, -4, -38 + bob, 16, -43 + bob, 32, -40 + bob, 10, -35 + bob, -16, -34 + bob); blob(PALE, -20, -20 + bob, 4, -21 + bob, 26, -22 + bob, 34, -16 + bob, 6, -12 + bob, -16, -14 + bob);
  leg(FUR, -29, g, -1); leg(FUR, 19, g + .6, 1, 1);
  const spots = [[-35, -31, 3.4], [-27, -23, 3], [-24, -37, 3.8], [-14, -29, 3.6], [-7, -37, 3], [-3, -26, 3], [6, -32, 3.8], [15, -39, 3.2], [17, -26, 3.2], [27, -33, 3.6], [-37, -19, 2.2], [27, -22, 2.2]];
  x.fillStyle = '#c4bbb6'; x.beginPath(); for (const [q, r, k] of spots) { x.moveTo(q + k, r + bob); x.arc(q, r + bob, k, 0, TAU); } x.fill();
  if (!view.plain) { x.strokeStyle = SPOT; x.lineWidth = 2; x.setLineDash([3.6, 2.6]); x.lineCap = 'butt'; x.beginPath(); for (const [q, r, k] of spots) { x.moveTo(q + k, r + bob); x.arc(q, r + bob, k, 0, TAU); } x.stroke(); x.setLineDash([]); x.lineCap = 'round'; }                                                  // broken rings, smoky inside
  // head
  x.translate(41, -38 + bob + (low ? 5 : 0) + (dizzy ? 5 + sin(t * 4) * 2 : 0));
  const roar = s === 'roar' || s === 'aim' || s === 'pounce';
  for (const e of [-8, 7]) { ell(SHADE, e, -11, 5, 5.4); ell('#a8857f', e + .6, -10, 2.6, 3); }
  blob(PALE, -17, 0, -12, 11, -16, 13, -4, 15, 8, 14, 0, 0); blob(FUR, -16, -9, -2, -15, 14, -11, 17, 2, 10, 11, -4, 12, -17, 6); ell(PALE, 7, 5, 9.5, 6.6); hairs(SPOT, 1.8, -13, 1, -9, 2, -12, 6, -8.4, 6);
  for (const [q, r] of [[-5, -8], [0, -9.5], [5, -8.4], [-9, -3], [-2.6, -5.6]] as const) ell(SPOT, q, r, 1.5);
  if (roar) { ell('#7d2430', 8, 9, 5.6, 4.6); for (const q of [5, 11]) poly('#fff', q - 1.4, 5.4, q + 1.4, 5.4, q, 9.6); } else line(SPOT, 1.6, 4, 8, 8, 9.4, 12, 8);
  poly('#8a5560', 7, 1.4, 12.4, 1.4, 9.8, 4.6);
  for (const e of [1.4, 10.4]) {
    if (dizzy) eye(e, -2, 2.6, { cross: INK });
    else { eye(e, -2, 3.1, { c: s === 'stalk' || s === 'aim' ? '#c8f7ff' : '#9fdcd6', blink: s === 'wait' && t % 2.8 < .5 }); if (roar) line(INK, 1.9, e - 3, -6 + (e < 5 ? 0 : 1.6), e + 3, -6 + (e < 5 ? 1.6 : 0)); }
  }
  for (const k of [-1, 0, 1]) line('#ffffffc0', 1, 13, 5 + k * 1.6, 22, 4 + k * 4);
  if (s === 'aim') { x.globalAlpha = .5 + .5 * sin(t * 24); ell('#c8f7ff66', 6, -2, 19, 9); x.globalAlpha = 1; }
  if (s === 'dizzy') stars(2, -26, 22, 4, 4);
}
