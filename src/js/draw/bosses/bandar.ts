// Thulo Bandar, a big grey langur in a stolen marigold garland. Drawn facing right, feet at 0,0.
import type { Boss, Fill } from '../../types.ts';
import { TAU } from '../../config.ts';
import { game } from '../../state.ts';
import { x, ell, line, limb, poly } from '../canvas.ts';
import { blob, hairs, eye, stars } from '../figure.ts';
const { sin, cos } = Math;
const FUR = '#a9a3b4', LIGHT = '#d6d0dc', SHADE = '#7d768c', SKIN = '#2b2230';

function garland(bob: number) {
  for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI; ell(i % 2 ? '#ffb21e' : '#e8730c', 4 + cos(a) * 15, -40 + bob + sin(a) * 17, 4); }
}
export function bandar(b: Boss) {
  const t = game.clock, s = b.s, dizzy = s === 'dizzy', air = s === 'leap' || s === 'out';
  const wind = s === 'throw' && b.shots > 0 && b.t < .38;                       // arm back, about to throw
  const down = s === 'crouch' ? 12 + sin(t * 30) * .7 : dizzy ? 5 : 0, bob = sin(t * (dizzy ? 5 : 2.6)) * 1.2 + down, sway = dizzy ? sin(t * 4) * .09 : wind ? -.13 : s === 'crouch' ? .1 : 0;
  const tw = sin(t * 2.4) * 6;
  x.lineCap = 'round'; x.strokeStyle = SHADE; x.lineWidth = 5; x.beginPath(); x.moveTo(-16, -10); x.bezierCurveTo(-46, -6, -50, -40 + tw, -36, -62 + tw); x.quadraticCurveTo(-28, -74 + tw, -22, -64 + tw); x.stroke(); ell(LIGHT, -22, -64 + tw, 4.6);
  const foot = air ? [[-14, 2], [12, -4]] : [[-14, -2], [17, -2]];
  const leg = (c: Fill, ax: number, f: number[]) => { const e = limb(c, 10, ax, -16 + Math.min(bob, 5), f[0], f[1], 11, 11, 1); ell(SKIN, e[0] + 3, e[1], 7, 3.4); };
  leg(SHADE, -8, foot[0]);
  x.rotate(sway);
  // far arm
  const far = air ? [22, -62] : dizzy ? [16, -8] : s === 'roar' ? [30, -66 + sin(t * 30) * 2] : wind ? [31, -44] : s === 'crouch' ? [27, -3] : [22, -10];
  let h = limb(SHADE, 8, 8, -38 + bob, far[0], far[1], 17, 17, -1); ell(SKIN, h[0], h[1], 4.6);
  blob(FUR, -22, -36 + bob, -8, -54 + bob, 14, -54 + bob, 22, -36 + bob, 24, -14 + bob, 8, -2 + bob * .2, -16, -2 + bob * .2, -28, -16 + bob); ell(LIGHT, 7, -23 + bob, 12, 15); blob('#c2bccb', -18, -38 + bob, -6, -50 + bob, 4, -50 + bob, -4, -40 + bob, -14, -28 + bob);
  hairs(SHADE, 1.4, -16, -30 + bob, -20, -24 + bob, -12, -22 + bob, -16, -16 + bob, -18, -16 + bob, -22, -10 + bob, -8, -32 + bob, -12, -26 + bob); hairs('#a9a3b4', 1.3, 4, -24 + bob, 3, -18 + bob, 10, -26 + bob, 9.4, -20 + bob, 8, -15 + bob, 7, -9 + bob, 14, -19 + bob, 13, -13 + bob);
  leg(FUR, 4, foot[1]);
  garland(bob);
  head(b, bob, t);
  // near arm: wind up, throw, beat the chest or hang
  const near = wind ? [-22, -70] : s === 'throw' && b.t > .5 && b.t < .75 ? [32, -46] : air ? [-20, -66] : s === 'roar' ? [8 + sin(t * 26) * 9, -34] : s === 'crouch' ? [-26, -24] : dizzy ? [-18, -4] : [-16, -6];
  h = limb(FUR, 9, -10, -38 + bob, near[0], near[1], 17, 18, -1); ell(SKIN, h[0], h[1], 5);
  if (wind) { ell('#7da33a', h[0], h[1] - 7, 7); ell('#b5d45e', h[0] - 2, h[1] - 9, 2.6); }
}
function head(b: Boss, bob: number, t: number) {
  const s = b.s, dizzy = s === 'dizzy' || s === 'hit' || s === 'out', y = -56 + bob, roar = s === 'roar';
  const p = []; for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, up = sin(a) < .2 ? 1 : .55, r = 17 + (i % 2 ? 6.4 * up : 0) + (sin(a) > .3 ? 1 : 0); p.push(7 + cos(a) * r, y + sin(a) * r * .94); } poly(LIGHT, ...p); ell('#ece8f0', 3, y - 9, 11, 5, -.3);                           // a halo of pale hair
  ell(SKIN, -9, y - 1, 4.5); ell(SKIN, 11, y + 2, 12, 11.5);
  ell('#4a3d50', 12.4, y + 5.4, 6.4, 4.6); ell('#1a0d14', 11, y + 2.6, .9); ell('#1a0d14', 14, y + 2.6, .9);
  for (const e of [6.8, 16]) eye(e, y - 1.2, 3.6, { c: '#ffcf4a', cross: dizzy && '#fff3dc', blink: s === 'wait' && t % 3.1 < .13 });
  if (!dizzy) { line(LIGHT, 3, 2.5, y - 6.5, 9, y - 3.6); line(LIGHT, 3, 20, y - 6.5, 14, y - 3.6); }
  if (roar) { ell('#8a2d34', 12, y + 8, 5, 5); poly('#fff', 8, y + 4.6, 11, y + 4.6, 9.5, y + 8); poly('#fff', 13, y + 4.6, 16, y + 4.6, 14.5, y + 8); } else line('#8f7f92', 1.6, 7, y + 7, 12, y + (dizzy ? 5.6 : 8), 17, y + 6.6);
  if (s === 'dizzy') stars(7, y - 24, 24, 4, 4);
}
