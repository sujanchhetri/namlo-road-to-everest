// Danphe Raja, a Himalayan monal cock. Drawn facing right, feet at 0,0.
import type { Boss } from '../../types.ts';
import { TAU, T } from '../../config.ts';
import { game } from '../../state.ts';
import { x, ell, line, poly, grad } from '../canvas.ts';
import { hairs, stars } from '../figure.ts';
const { sin, cos, PI } = Math, INK = '#14162c';

function wing(t: number, open: number, far: boolean) {                    // open: 0 folded, 1 spread. Blue and purple with a coppery shoulder
  const f = sin(t * 11) * open; x.save(); x.translate(-4, -44); x.rotate(far ? -.2 : 0);
  if (open < .2) { x.fillStyle = grad(-34, -10, 14, 12, '#2a2f7c', '#5a4ab0', '#1f8a9c'); x.beginPath(); x.moveTo(14, -6); x.quadraticCurveTo(-4, -20, -44, 6); x.quadraticCurveTo(-14, 22, 12, 12); x.closePath(); x.fill(); for (let i = 0; i < 4; i++) line('#14205888', 1.6, 6 - i * 6, 8 + i, -30 + i * 2, 4 + i * 3); ell('#c8682c', 6, 0, 9, 7); ell('#f0a04a', 7, -2, 5, 3.6); x.restore(); return; }
  for (let i = 6; i >= 0; i--) { const a = -PI / 2 - .5 + i * .2 - f * .55, l = 66 - i * 5; x.save(); x.rotate(a - .5); ell(far ? '#23286a' : ['#2a2f7c', '#3a3f9c', '#5a4ab0'][i % 3], l * .55, 0, l * .55, 8); x.restore(); }
  x.save(); x.rotate(-f * .5); ell(far ? '#1a6a7c' : '#1f8a9c', -7, -13, 20, 12, -.9); ell(far ? '#9a4c20' : '#e08a3c', -1, -6, 12, 8, -.7); x.restore(); x.restore();
}
function head(t: number, s: string) {
  const off = s === 'dizzy' || s === 'hit';
  ell('#1f8a5c', 0, 0, 11, 10); ell('#4cc48a', -2, -4, 6, 4); ell('#2f7ac0', 3, 1, 7, 6);
  for (let i = 0; i < 5; i++) { const a = -2.3 + i * .22 + sin(t * 4 + i) * .05, l = 17 + (i % 2) * 5; line('#1f8a5c', 1.6, -3, -7, -3 + cos(a) * l, -7 + sin(a) * l); ell('#4cc48a', -3 + cos(a) * (l + 3), -7 + sin(a) * (l + 3), 4.4, 2.8, a); }          // the crest
  ell('#8a4ab0', -5, 7, 5, 3.4, .5); x.fillStyle = '#d8b878'; x.beginPath(); x.moveTo(8, -4.6); x.quadraticCurveTo(18, -5, 18.6, 7); x.quadraticCurveTo(14.6, 3.6, 8, 4.6); x.fill(); line('#8a6a3c', 1.1, 9, 1, 15, 1.4);
  if (off) { line(INK, 2, 1, -4, 6, 1); line(INK, 2, 6, -4, 1, 1); } else { ell('#8fd8f0', 4, -1.4, 4.6, 3.8); ell('#fff', 4.4, -1.6, 2.8); ell(INK, 5.2, -1.4, 1.6); if (s === 'aim' || s === 'dive') line(INK, 2, 0, -6, 9, -4.4); }
}
export function danphe(b: Boss) {
  const t = game.clock, s = b.s, air = ['rise', 'hover', 'aim', 'dive', 'out'].includes(s), stuck = s === 'dizzy', open = air ? (s === 'dive' ? .35 : 1) : s === 'roar' ? .9 : 0, back = s === 'aim' ? -.26 + sin(t * 22) * .012 : s === 'hover' && b.shots > 0 && b.t < .36 ? -.18 : 0, br = sin(t * 3) * .8;
  x.save(); if (back) { x.translate(0, -30); x.rotate(back); x.translate(0, 30); }                     // rears back before he strikes
  if (s === 'dive') { x.translate(0, -30); x.rotate(.75); x.translate(0, 30); } if (stuck) { x.translate(0, -30); x.rotate(.42); x.translate(0, 30); }
  if (open) wing(t, open, true);
  for (let i = 0; i < 7; i++) { const a = PI - .5 + i * .16 + (s === 'roar' ? sin(t * 20) * .03 : 0); x.save(); x.translate(-24, -34); x.rotate(a); ell(i % 2 ? '#d87a34' : '#b85a20', 24, 0, 25, 7); ell('#f0a860', 38, 0, 8, 4); x.restore(); }                    // the fan of a chestnut tail
  ell('#f8f4ee', -20, -40, 13, 11);                                                                                                                                                                       // white rump
  if (!air) for (const [q, c] of [[-7, '#6d5a48'], [9, '#8a7660']] as const) { line(c, 5, q, -16, q + 2, -3); line(c, 3, q + 2, -3, q + 11, -1); line(c, 3, q + 2, -3, q + 8, -4); line(c, 3, q + 2, -3, q - 5, -1); } else for (const q of [-4, 6]) line('#6d5a48', 4, q, -18, q - 10, -8);
  x.fillStyle = grad(0, -62, 0, -10, '#c8682c', '#3a3f9c', '#161a3c'); x.beginPath(); x.ellipse(0, -33 + br, 30, 21, -.16, 0, TAU); x.fill(); ell('#1f8a9c', 6, -46 + br, 19, 9, -.2); ell('#8a4ab0', -12, -44 + br, 12, 6, .2); ell('#101430', 8, -23 + br, 20, 10); hairs('#4a56b8', 1.8, -14, -30 + br, -18, -26 + br, -4, -29 + br, -8, -25 + br, 6, -31 + br, 2, -27 + br, 16, -33 + br, 12, -28 + br, 0, -20 + br, -4, -17 + br, 11, -22 + br, 7, -18 + br);
  x.fillStyle = grad(14, -70, 26, -40, '#2fb07c', '#e08a3c', '#7a2f8a'); x.beginPath(); x.moveTo(12, -50); x.quadraticCurveTo(16, -66, 24, -70); x.lineTo(36, -64); x.quadraticCurveTo(34, -46, 28, -34); x.closePath(); x.fill();
  if (open) wing(t, open, false); else wing(t, 0, false);
  x.save(); x.translate(30, -70 + br + (stuck ? 4 : 0)); if (stuck) x.rotate(.5); head(t, s); x.restore(); x.restore();
  if (stuck) { ell('#cfe0f0', 52, 0, 22, 7); ell('#fff', 51, -2, 19, 6); stars(20, -94, 26, 4.4); }
}
export function shadow(b: Boss) {                      // where he will land
  if (b.s !== 'aim' && b.s !== 'dive') return;
  const k = b.s === 'dive' ? 1 : .55 + .25 * sin(game.clock * 18); x.globalAlpha = k * .6; ell('#1a2448', b.mark ?? b.x, b.ground - 1, 54, 7); x.globalAlpha = k; x.strokeStyle = '#e8344c'; x.lineWidth = 3; x.setLineDash([10, 7]); x.beginPath(); x.ellipse(b.mark ?? b.x, b.ground - 1, 58, 9, 0, 0, TAU); x.stroke(); x.setLineDash([]); x.globalAlpha = 1;
}
