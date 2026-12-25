// Danphe Raja, a Himalayan monal cock. Drawn facing right, feet at 0,0.
import { TAU, T } from '../../config.js';
import { game } from '../../state.js';
import { x, ell, line, poly, grad } from '../canvas.js';
const { sin, cos, PI } = Math, INK = '#14162c';

function wing(t, open, far) {                    // open: 0 folded, 1 spread. Blue and purple with a coppery shoulder
  const f = sin(t * 11) * open; x.save(); x.translate(-4, -44); x.rotate(far ? -.2 : 0);
  if (open < .2) { x.fillStyle = grad(-34, -10, 14, 12, '#2a2f7c', '#5a4ab0', '#1f8a9c'); x.beginPath(); x.moveTo(14, -6); x.quadraticCurveTo(-4, -20, -44, 6); x.quadraticCurveTo(-14, 22, 12, 12); x.closePath(); x.fill(); for (let i = 0; i < 4; i++) line('#14205888', 1.6, 6 - i * 6, 8 + i, -30 + i * 2, 4 + i * 3); ell('#c8682c', 6, 0, 9, 7); ell('#f0a04a', 7, -2, 5, 3.6); x.restore(); return; }
  for (let i = 6; i >= 0; i--) { const a = -PI / 2 - .5 + i * .2 - f * .55, l = 66 - i * 5; x.save(); x.rotate(a - .5); ell(far ? '#23286a' : ['#2a2f7c', '#3a3f9c', '#5a4ab0'][i % 3], l * .55, 0, l * .55, 8); x.restore(); }
  x.save(); x.rotate(-f * .5); ell(far ? '#1a6a7c' : '#1f8a9c', -7, -13, 20, 12, -.9); ell(far ? '#9a4c20' : '#e08a3c', -1, -6, 12, 8, -.7); x.restore(); x.restore();
}
function head(t, s) {
  const off = s === 'dizzy' || s === 'hit';
  ell('#1f8a5c', 0, 0, 11, 10); ell('#4cc48a', -2, -4, 6, 4); ell('#2f7ac0', 3, 1, 7, 6);
  for (let i = 0; i < 5; i++) { const a = -2.3 + i * .22 + sin(t * 4 + i) * .05, l = 17 + (i % 2) * 5; line('#1f8a5c', 1.6, -3, -7, -3 + cos(a) * l, -7 + sin(a) * l); ell('#4cc48a', -3 + cos(a) * (l + 3), -7 + sin(a) * (l + 3), 4.4, 2.8, a); }          // the crest
  x.fillStyle = '#d8b878'; x.beginPath(); x.moveTo(8, -4); x.quadraticCurveTo(23, -4, 24, 9); x.quadraticCurveTo(17, 4, 8, 5); x.fill(); line('#7a5a30', 1.2, 9, 1, 19, 2);
  if (off) { line(INK, 2, 1, -4, 6, 1); line(INK, 2, 6, -4, 1, 1); } else { ell('#8fd8f0', 4, -1.4, 4.6, 3.8); ell('#fff', 4.4, -1.6, 2.8); ell(INK, 5.2, -1.4, 1.6); if (s === 'aim' || s === 'dive') line(INK, 2, 0, -6, 9, -4.4); }
}
export function danphe(b) {
  const t = game.clock, s = b.s, air = ['rise', 'hover', 'aim', 'dive', 'out'].includes(s), stuck = s === 'dizzy', open = air ? (s === 'dive' ? .35 : 1) : s === 'roar' ? .9 : 0, br = sin(t * 3) * .8;
  x.save(); if (s === 'dive') { x.translate(0, -30); x.rotate(.75); x.translate(0, 30); } if (stuck) { x.translate(0, -30); x.rotate(.42); x.translate(0, 30); }
  if (open) wing(t, open, true);
  for (let i = 0; i < 7; i++) { const a = PI - .5 + i * .16 + (s === 'roar' ? sin(t * 20) * .03 : 0); x.save(); x.translate(-24, -34); x.rotate(a); ell(i % 2 ? '#d87a34' : '#b85a20', 24, 0, 25, 7); ell('#f0a860', 38, 0, 8, 4); x.restore(); }                    // the fan of a chestnut tail
  ell('#f8f4ee', -20, -40, 13, 11);                                                                                                                                                                       // white rump
  if (!air) for (const [q, c] of [[-7, '#6d5a48'], [9, '#8a7660']]) { line(c, 5, q, -16, q + 2, -3); line(c, 3, q + 2, -3, q + 11, -1); line(c, 3, q + 2, -3, q + 8, -4); line(c, 3, q + 2, -3, q - 5, -1); } else for (const q of [-4, 6]) line('#6d5a48', 4, q, -18, q - 10, -8);
  x.fillStyle = grad(0, -62, 0, -10, '#c8682c', '#3a3f9c', '#161a3c'); x.beginPath(); x.ellipse(0, -33 + br, 30, 21, -.16, 0, TAU); x.fill(); ell('#1f8a9c', 6, -46 + br, 19, 9, -.2); ell('#8a4ab0', -12, -44 + br, 12, 6, .2); ell('#101430', 8, -23 + br, 20, 10);
  x.fillStyle = grad(14, -70, 26, -40, '#2fb07c', '#e08a3c', '#7a2f8a'); x.beginPath(); x.moveTo(12, -50); x.quadraticCurveTo(16, -66, 24, -70); x.lineTo(36, -64); x.quadraticCurveTo(34, -46, 28, -34); x.closePath(); x.fill();
  if (open) wing(t, open, false); else wing(t, 0, false);
  x.save(); x.translate(30, -70 + br + (stuck ? 4 : 0)); if (stuck) x.rotate(.5); head(t, s); x.restore(); x.restore();
  if (stuck) { ell('#fff', 52, -1, 22, 7); for (let i = 0; i < 3; i++) ell('#ffb21e', 20 + cos(t * 5 + i * 2.1) * 26, -92 + sin(t * 5 + i * 2.1) * 6, 4); }
}
export function shadow(b) {                      // where he will land
  if (b.s !== 'aim' && b.s !== 'dive') return;
  const k = b.s === 'dive' ? 1 : .55 + .25 * sin(game.clock * 18); x.globalAlpha = k * .6; ell('#1a2448', b.mark ?? b.x, b.ground - 1, 54, 7); x.globalAlpha = k; x.strokeStyle = '#e8344c'; x.lineWidth = 3; x.setLineDash([10, 7]); x.beginPath(); x.ellipse(b.mark ?? b.x, b.ground - 1, 58, 9, 0, 0, TAU); x.stroke(); x.setLineDash([]); x.globalAlpha = 1;
}
