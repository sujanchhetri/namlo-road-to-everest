// The Lakhey: red mask, wild mane, gold crown and a flaring festival dress. Drawn facing right, feet at 0,0.
import type { Boss } from '../../types.ts';
import { TAU } from '../../config.ts';
import { game } from '../../state.ts';
import { x, ell, line, limb, poly, rr } from '../canvas.ts';
import { hairs, curve, stars } from '../figure.ts';
const { sin, cos, abs } = Math;
const RED = '#d2303c', DEEP = '#8c1a34', MANE = '#e2542a', MANE2 = '#a82f22', GOLD = '#f8c94a', BLUE = '#2f5fae', CREAM = '#fff3dc';

function mane(sp: number, y: number, t: number) {                        // loose strands; sp spreads them when he spins
  for (let i = 0; i < 15; i++) {
    const a = -2.95 + i * .2, q = cos(a) * 13, r = y - 3 + sin(a) * 12, f = sin(t * 4 + i * 1.3) * 3;
    x.strokeStyle = i % 2 ? MANE : MANE2; x.lineWidth = 6; x.lineCap = 'round';
    x.beginPath(); x.moveTo(q, r); x.quadraticCurveTo(q * (1.9 + sp), r - 5 + sp * 6, q * (2 + sp * 1.5) + f, r + 24 - sp * 18 + (i % 3) * 4); x.stroke();
  }
}
export function lakhey(b: Boss) {
  if (b.hidden) return;
  const t = game.clock, s = b.s, whirl = s === 'whirl', dizzy = s === 'dizzy', bow = s === 'out' && b.t > 1.7, out = s === 'out' && !bow;
  const stamp = s === 'dance' ? Math.max(0, 1 - b.t / .4) : out ? abs(sin(b.gait / 34)) : 0, beat = abs(sin(t * 5));
  const bob = whirl ? 0 : dizzy ? 4 + sin(t * 5) : -beat * 2 - stamp * 5, wide = whirl ? 12 : stamp * 4 + (s === 'wind' ? 5 : 0);
  if (whirl) { x.globalAlpha = .35; for (let i = 0; i < 3; i++) { x.strokeStyle = i % 2 ? GOLD : CREAM; x.lineWidth = 3; x.beginPath(); x.ellipse(0, -14 - i * 18, 44 - i * 5, 9, 0, t * 20 + i, t * 20 + i + 3.6); x.stroke(); } x.globalAlpha = 1; x.scale(.45 + .55 * abs(cos(t * 15)), 1); }
  if (dizzy) x.rotate(sin(t * 4) * .1);
  const coil = s === 'wind'; if (coil) x.rotate(-.15 + sin(t * 24) * .012);                   // leans away with his arms wound back, then whirls
  // feet with ankle bells
  for (const [q, up] of [[-11, 0], [11, stamp * 16]] as const) { line('#c98659', 7, q, -18 + bob, q + (up ? 3 : 0), -6 - up); ell(DEEP, q + 4 + (up ? 3 : 0), -3 - up, 8, 4); for (let i = -1; i < 2; i++) ell(GOLD, q + i * 4 + (up ? 3 : 0), -9 - up, 2.2); }
  if (bow) { x.translate(4, -22); x.rotate(.5 * sin(Math.min(1, (2.6 - b.t) / .45) * Math.PI / 2)); x.translate(-4, 22); }
  // far arm, dress, sash
  const up = coil ? -52 : s === 'roar' || out ? -64 + sin(t * 22) * 2 : whirl ? -40 : dizzy ? -14 : s === 'dance' ? -50 - stamp * 12 : -24;
  let h = limb(BLUE, 9, 11, -40 + bob, coil ? 36 : whirl ? 34 : 28, up, 15, 15, -1); ell('#c98659', h[0], h[1], 4.6);
  poly(DEEP, -13, -34 + bob, 13, -34 + bob, 25 + wide, -13 + bob, -25 - wide, -13 + bob);
  for (let i = 0; i < 6; i++) { const k = (25 + wide) * (i / 3 - 1), q = (25 + wide) / 3; poly(i % 2 ? RED : BLUE, -13 + i * 4.33, -34 + bob, -8.7 + i * 4.33, -34 + bob, k + q, -13 + bob, k, -13 + bob); }
  hairs('#5a1024', 1.3, -8.7, -33 + bob, -(25 + wide) * .667, -14 + bob, -4.3, -33 + bob, -(25 + wide) / 3, -14 + bob, 0, -33 + bob, 0, -14 + bob, 4.3, -33 + bob, (25 + wide) / 3, -14 + bob, 8.7, -33 + bob, (25 + wide) * .667, -14 + bob);
  line('#a8741a', 3.4, -25 - wide, -11.8 + bob, 25 + wide, -11.8 + bob); line(GOLD, 3, -25 - wide, -13.2 + bob, 25 + wide, -13.2 + bob);
  rr(RED, -14, -48 + bob, 28, 18, 6); rr(GOLD, -14, -35 + bob, 28, 4.6, 2);
  for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI; ell(i % 2 ? CREAM : GOLD, cos(a) * 11, -45 + bob + sin(a) * 8, 2.3); }
  const y = -57 + bob;
  if (b.mask) dancer(y, t); else { mane(whirl ? 1 : s === 'roar' || s === 'wind' ? .55 : .1 + stamp * .3, y, t); face(b, y); }
  const near = coil ? [20, -34] : s === 'roar' || out ? [-28, -62 + sin(t * 22 + 1) * 2] : whirl ? [-34, -44] : dizzy ? [-20, -12] : s === 'dance' ? [-27, -34 - stamp * 22] : [-22, -20];
  h = limb(BLUE, 9, -11, -40 + bob, near[0], near[1], 15, 15, -1); ell('#c98659', h[0], h[1], 4.8);
}
function dancer(y: number, t: number) {                         // the man behind the mask, out of breath
  ell('#1f1416', 0, y - 3, 13, 12.5); ell('#c98659', 3, y, 11, 11.5); ell('#c98659', -7, y + 1, 2.6, 3.4);
  x.fillStyle = '#1f1416'; x.beginPath(); x.ellipse(1.5, y - 6, 12.5, 7.5, 0, Math.PI, TAU); x.fill(); rr(RED, -10, y - 7.4, 24, 4, 2);
  for (const e of [2, 10]) { x.strokeStyle = '#1f1416'; x.lineWidth = 1.8; x.beginPath(); x.arc(e, y + 1, 2.4, Math.PI, TAU); x.stroke(); }
  x.strokeStyle = DEEP; x.lineWidth = 1.8; x.beginPath(); x.arc(6, y + 4.6, 3.4, .2, Math.PI - .2); x.stroke();
  stars(3, y - 24, 24, 3.8, 4);
}
export function loose(b: Boss) {                       // his mask, on its way down
  const { x: q, y } = b.mask!, t = game.clock;
  x.save(); x.translate(q, y); x.fillStyle = `rgba(255,214,120,${.26 + sin(t * 6) * .1})`; x.beginPath(); x.arc(0, 0, 31, 0, TAU); x.fill();
  x.rotate(sin(t * 5) * .3); x.scale(.82, .82); mane(.1, 0, t); face(b, 0); x.restore();
}
function face(b: Boss, y: number) {
  const roar = b.s === 'roar' || b.s === 'wind', gone = b.s === 'out';
  ell(DEEP, 2, y, 16.5, 16); ell(RED, 3, y - .5, 14.5, 14.5); ell('#ec5a60', 1, y - 6.4, 9, 3.6, -.15); ell('#ec5a60', -5, y + 4.4, 3.4, 2.6); ell('#ec5a60', 13, y + 4.4, 2.8, 2.4); curve(GOLD, 1.4, -8.6, y + 3, -9, y + 9, -3.4, y + 12.4);
  poly(DEEP, -11, y - 4, -19, y - 11, -10, y - 10); poly(DEEP, 16, y - 4, 23, y - 11, 14, y - 10);
  // crown with skulls and a peak
  rr(GOLD, -11, y - 18, 28, 6, 3); for (let i = 0; i < 5; i++) { const q = -8 + i * 5.6, k = i === 2 ? 10 : 6; poly(GOLD, q - 3, y - 17, q, y - 19 - k, q + 3, y - 17); ell(i === 2 ? BLUE : CREAM, q, y - 16, 2); }
  ell(GOLD, 4, y - 8.4, 1.8, 2.6);
  for (const e of [-2, 9.6]) {
    ell('#fff', e, y - 2.4, 5, 4.6); ell('#1a0d14', e + 1.2, y - 2.2, 2.4); ell('#fff', e + 2, y - 3.2, .8);
  }
  line('#1a0d14', 2.6, -7.6, y - 9.4, -1, y - 6.6); line('#1a0d14', 2.6, 15, y - 9.4, 8.4, y - 6.6);
  ell(DEEP, 5, y + 3, 4, 2.8);
  const o = roar ? 5 : gone ? 3 : 2.6; ell('#3a0a18', 4, y + 9, 9, o);
  for (const [q, k] of [[-3, 5.4], [1, 3], [4, 3], [7, 3], [11, 5.4]] as const) poly('#fff', q - 1.8, y + 9.4 - o, q + 1.8, y + 9.4 - o, q, y + 9 - o + k);
}
