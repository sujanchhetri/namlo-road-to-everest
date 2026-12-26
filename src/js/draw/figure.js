// Parts shared by everyone with two legs: shoes, a face in profile and the Dhaka topi. All face right.
import { x, poly, ell, line, grad } from './canvas.js';

const LEATHER = { top: ['#6b4030', '#2c1712'], far: '#23130f', sole: '#1a0d0a' };
// kind: see SHOES in wares.js. boot: how far it goes up the leg. deco: painted on the near one.
export function shoe(a, b, turn, far, { top, far: dark, sole, boot = 0, deco } = LEATHER) {
  x.save(); x.translate(a, b); x.rotate(turn);
  x.fillStyle = far ? dark : grad(0, -3 - boot, 0, 3, ...top); x.beginPath(); x.moveTo(-3.2 - boot * .06, -2.6 - boot); x.lineTo(2 + boot * .16, -2.8 - boot); x.lineTo(2.6 + boot * .06, -2.8); x.quadraticCurveTo(8.4, -1.6, 8.8, 1.2); x.lineTo(8.6, 2.2); x.lineTo(-3.6, 2.2); x.closePath(); x.fill();
  if (deco && !far) deco(); line(sole, sole === LEATHER.sole ? 1.3 : 1.7, -3.6, 2.2, 8.6, 2.2); x.restore();
}
// a, b: the middle of the head. skin: shade, tone and light.
export function face(a, b, { skin: [shade, tone, light], blink, mouth = '', hair = '#1d1416', old = false, brow = hair }) {
  x.save(); x.translate(a, b);
  x.fillStyle = hair; x.beginPath(); x.ellipse(-1.4, -1, 6.6, 7.2, -.1, 0, Math.PI * 2); x.fill();
  x.fillStyle = grad(-6, 2, 7, -2, shade, tone, light); x.beginPath();               // brow, nose, lips, chin and jaw
  x.moveTo(-1.6, -7); x.quadraticCurveTo(4.6, -7.6, 5.7, -3.4); x.lineTo(5.8, -1.8); x.quadraticCurveTo(7.4, .4, 7.7, 1.2); x.quadraticCurveTo(7.4, 2.1, 6.2, 2.1);
  x.lineTo(6.6, 3.2); x.lineTo(6.1, 4); x.lineTo(6.4, 4.9); x.quadraticCurveTo(6.2, 7.2, 3.8, 7.4); x.quadraticCurveTo(-.6, 7, -3, 3.4); x.lineTo(-2.8, -2); x.closePath(); x.fill();
  ell(shade, -2.6, .8, 1.7, 2.4, -.15); ell(tone, -2.3, .7, .9, 1.5, -.15);
  ell('#e0705a2e', 3, 2.2, 2.2, 1.5);
  if (blink) line('#3a1d18', 1, 3, -1.2, 5.2, -1); else { ell('#fffaf2', 4.1, -1.3, 1.5, 1.15); ell('#2a1512', 4.6, -1.2, .95, 1.1); ell('#fff', 4.9, -1.6, .3); line('#3a1d18', .8, 2.7, -2.1, 4.2, -2.6, 5.5, -2); }
  line(brow, 1.1, 2.1, -3.9, 3.7, -5, 5.6, -5);
  if (mouth === 'open') { ell('#7a2430', 5, 4.1, 1.7, 1.5); line('#fff', .8, 4.2, 3.4, 6, 3.4); } else if (mouth === 'oh') ell('#7a2430', 5.5, 4.2, .9, 1.2); else line('#8a4438', 1, 3.5, 3.1, 4.4, 4.3, 6.3, 4.1);
  if (old) { line('#8a5a3c88', .6, 2, .4, 3.6, .9); line('#8a5a3c88', .6, 1.4, -6, 4, -5.8); line('#8a5a3c88', .6, 2.6, 2.4, 3.4, 4.6); }
  x.restore();
}
export function topi(a, b, [shade, tone, light], pattern) {
  x.save(); x.translate(a, b);
  x.fillStyle = grad(-7, 0, 7, 0, shade, tone, light); x.beginPath(); x.moveTo(-7.6, -4.4); x.quadraticCurveTo(-8, -9.6, -5.4, -11.4); x.quadraticCurveTo(0, -14.4, 4, -12.6); x.quadraticCurveTo(6.8, -10.6, 6.4, -5.2); x.quadraticCurveTo(0, -7, -7.6, -4.4); x.fill();
  if (pattern) for (const [q, r, c] of [[-4.6, -8.4, '#fbeed0'], [-1, -9.6, '#ffb21e'], [2.8, -9.2, '#fbeed0'], [-2.8, -11, '#26406e'], [1.4, -11.6, '#26406e'], [4.8, -8, '#ffb21e']]) poly(c, q - 1.3, r, q, r - 1.6, q + 1.3, r, q, r + 1.6);
  line(shade, 1, -7.4, -5, 0, -7.2, 6.2, -5.6); x.restore();
}
