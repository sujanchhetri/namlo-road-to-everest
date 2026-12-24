// Thulo Bandar, a big grey langur in a stolen marigold garland. Drawn facing right, feet at 0,0.
import { TAU } from '../../config.js';
import { game } from '../../state.js';
import { x, ell, line, limb, poly } from '../canvas.js';
const { sin, cos } = Math;
const FUR = '#a9a3b4', LIGHT = '#d6d0dc', SHADE = '#7d768c', SKIN = '#2b2230';

function garland(bob) {
  for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI; ell(i % 2 ? '#ffb21e' : '#e8730c', 4 + cos(a) * 15, -40 + bob + sin(a) * 17, 4); }
}
export function bandar(b) {
  const t = game.clock, s = b.s, dizzy = s === 'dizzy', air = s === 'leap' || s === 'out';
  const down = s === 'crouch' ? 8 : dizzy ? 5 : 0, bob = sin(t * (dizzy ? 5 : 2.6)) * 1.2 + down, sway = dizzy ? sin(t * 4) * .09 : 0;
  const tw = sin(t * 2.4) * 6;
  x.lineCap = 'round'; x.strokeStyle = SHADE; x.lineWidth = 5; x.beginPath(); x.moveTo(-16, -10); x.bezierCurveTo(-46, -6, -50, -40 + tw, -36, -62 + tw); x.quadraticCurveTo(-28, -74 + tw, -22, -64 + tw); x.stroke(); ell(LIGHT, -22, -64 + tw, 4);
  const foot = air ? [[-14, 2], [12, -4]] : [[-14, -2], [17, -2]];
  const leg = (c, ax, f) => { const e = limb(c, 10, ax, -16 + bob, f[0], f[1], 11, 11, 1); ell(SKIN, e[0] + 3, e[1], 7, 3.4); };
  leg(SHADE, -8, foot[0]);
  x.rotate(sway);
  // far arm
  const far = air ? [22, -62] : dizzy ? [16, -8] : s === 'roar' ? [30, -66 + sin(t * 30) * 2] : [22, -10];
  let h = limb(SHADE, 8, 8, -38 + bob, far[0], far[1], 17, 17, -1); ell(SKIN, h[0], h[1], 4.6);
  ell(FUR, -2, -24 + bob, 21, 20); ell(FUR, 2, -36 + bob, 17, 14); ell(LIGHT, 6, -24 + bob, 12, 14);
  leg(FUR, 4, foot[1]);
  garland(bob);
  head(b, bob, t);
  // near arm: wind up, throw, beat the chest or hang
  const wind = s === 'throw' && b.shots > 0 && b.t < .38;
  const near = wind ? [-22, -70] : s === 'throw' && b.t > .5 && b.t < .75 ? [32, -46] : air ? [-20, -66] : s === 'roar' ? [8 + sin(t * 26) * 9, -34] : dizzy ? [-18, -4] : [-16, -6];
  h = limb(FUR, 9, -10, -38 + bob, near[0], near[1], 17, 18, -1); ell(SKIN, h[0], h[1], 5);
  if (wind) { ell('#7da33a', h[0], h[1] - 7, 7); ell('#b5d45e', h[0] - 2, h[1] - 9, 2.6); }
}
function head(b, bob, t) {
  const s = b.s, dizzy = s === 'dizzy' || s === 'hit' || s === 'out', y = -56 + bob, roar = s === 'roar';
  ell(LIGHT, 7, y, 18, 16.5); for (let i = 0; i < 7; i++) { const a = -2.6 + i * .36; line(LIGHT, 4, 7 + cos(a) * 14, y + sin(a) * 13, 7 + cos(a) * 21, y + sin(a) * 19); }
  ell(SKIN, -9, y - 1, 4.5); ell(SKIN, 11, y + 2, 12, 11.5);
  if (dizzy) for (const e of [7, 16]) { line('#fff3dc', 1.8, e - 2.4, y - 3, e + 2.4, y + 2); line('#fff3dc', 1.8, e + 2.4, y - 3, e - 2.4, y + 2); }
  else for (const e of [7, 16]) { ell('#ffcf4a', e, y - .5, 3.2); ell('#1a0d14', e + .8, y - .3, 1.6); }
  if (!dizzy) { line(LIGHT, 3, 2.5, y - 6.5, 9, y - 3.6); line(LIGHT, 3, 20, y - 6.5, 14, y - 3.6); }
  if (roar) { ell('#8a2d34', 12, y + 8, 5, 5); poly('#fff', 8, y + 4.6, 11, y + 4.6, 9.5, y + 8); poly('#fff', 13, y + 4.6, 16, y + 4.6, 14.5, y + 8); } else line('#8f7f92', 1.6, 7, y + 7, 12, y + (dizzy ? 5.6 : 8), 17, y + 6.6);
  if (s === 'dizzy') for (let i = 0; i < 4; i++) ell('#ffb21e', 7 + cos(t * 5 + i * TAU / 4) * 24, y - 22 + sin(t * 5 + i * TAU / 4) * 6, 3.6);
}
