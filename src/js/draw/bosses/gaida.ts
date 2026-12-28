// Gaida, a greater one-horned rhino with armour-like folds. Drawn facing right, feet at 0,0.
import type { Boss, Fill } from '../../types.ts';
import { TAU, clamp } from '../../config.ts';
import { game } from '../../state.ts';
import { x, view, ell, line, limb, stride, poly } from '../canvas.ts';
import { blob, curve, eye, stars } from '../figure.ts';
const { sin, cos, abs } = Math;
const HIDE = '#8d8791', DARK = '#6a6470', LIGHT = '#aaa4ad', FOLD = '#57515e';

export function gaida(b: Boss) {
  const t = game.clock, s = b.s, run = s === 'charge' || s === 'out', dizzy = s === 'dizzy' || s === 'hit', g = b.gait / 118;
  const bob = run ? -abs(sin(g * TAU)) * 4 : sin(t * 2) * .7, rear = s === 'rear' ? clamp(1 - b.t / .5, 0, 1) : 0;
  const scrape = s === 'paw' || s === 'turn' ? Math.max(0, sin(t * 15)) : 0, set = s === 'paw' || s === 'turn' ? .05 : 0;
  x.translate(-34, 0); x.rotate(set - rear * .42 + (run ? sin(g * TAU) * .04 : 0) + (dizzy ? sin(t * 4) * .025 : 0)); x.translate(34, 0);
  const leg = (c: Fill, q: number, ph: number, bend: number, p = 0) => { const f = run ? stride(ph, 17, 10) : [-p * 12, -p * 5]; const e = limb(c, 14, q, -24 + bob, q + f[0], f[1] - 5, 12, 12, bend); ell(FOLD, e[0] + 2, e[1] + 2.4, 8.6, 4); };
  leg(DARK, -26, g + .55, -1); leg(DARK, 26, g + .1, 1);
  line(DARK, 3, -54, -44 + bob, -60, -26 + bob + sin(t * 3) * 3); ell(FOLD, -60, -23 + bob + sin(t * 3) * 3, 2.6, 5);
  blob(HIDE, -57, -52 + bob, -40, -68 + bob, -8, -64 + bob, 14, -72 + bob, 40, -68 + bob, 54, -48 + bob, 48, -24 + bob, 22, -13 + bob, -20, -12 + bob, -50, -18 + bob, -60, -34 + bob);
  blob(LIGHT, -48, -54 + bob, -36, -64 + bob, -8, -61 + bob, 14, -68 + bob, 38, -62 + bob, 34, -54 + bob, 0, -52 + bob, -34, -48 + bob); blob('#7c7681', -40, -26 + bob, -10, -22 + bob, 24, -24 + bob, 40, -30 + bob, 30, -14 + bob, -10, -11 + bob, -44, -15 + bob);
  leg(HIDE, -36, g, -1); leg(HIDE, 16, g + .65, 1, scrape);
  // folds and rivets
  x.strokeStyle = FOLD; x.lineWidth = 2.6; x.lineCap = 'round';
  for (const [q, h, c] of [[-24, 21, -8], [6, 22, 8]] as const) { x.beginPath(); x.moveTo(q, -41 - h + bob); x.quadraticCurveTo(q + c, -40 + bob, q - 2, -40 + h * .8 + bob); x.stroke(); curve('#b9b3bc', 1.4, q + 2.6, -40 - h + bob, q + c + 2.8, -40 + bob, q + .8, -40 + h * .7 + bob); x.strokeStyle = FOLD; x.lineWidth = 2.6; }
  curve(FOLD, 2.2, -50, -28 + bob, -38, -24 + bob, -28, -28 + bob); curve(FOLD, 2.2, 10, -27 + bob, 22, -22 + bob, 36, -28 + bob);                                   // the edges of the plates
  if (!view.plain) { x.fillStyle = DARK; x.beginPath(); for (const [a, c] of [[-46, -51], [16, -56], [-12, -50]] as const) for (let i = 0; i < 9; i++) { const q = a + (i % 3) * 7 + (i / 3 & 1) * 3, r = c + Math.floor(i / 3) * 8.4 + bob; x.moveTo(q + 1.4, r); x.arc(q, r, 1.4, 0, TAU); } x.fill(); }
  // head, lowered to charge
  const low = s === 'charge' ? 9 : s === 'paw' || s === 'turn' ? 12 + sin(t * 26) * .8 : dizzy ? 10 + sin(t * 4) * 2 : s === 'wait' ? 16 + sin(t * 2) * 2 : 0;
  x.translate(44, -45 + bob + low); x.rotate(low * .02 - (s === 'roar' ? .22 + sin(t * 30) * .02 : 0));
  ell(DARK, -6, 4, 14, 18); const ear = sin(t * 5) > .7 ? 2 : 0;
  poly(DARK, -4, -10, -8 - ear, -24, 4, -13);
  blob(HIDE, -14, -10, 2, -17, 16, -11, 28, -5, 35, 3, 32, 15, 18, 18, 0, 15, -14, 8); blob(LIGHT, -4, -9, 6, -13, 18, -7, 14, -3, 2, -5); curve(DARK, 1.6, 0, 5, 6, 12, 14, 12);
  x.fillStyle = '#b8a47e'; x.beginPath(); x.moveTo(17, -5); x.quadraticCurveTo(24, -10, 27, -28); x.quadraticCurveTo(32, -12, 31, 0); x.closePath(); x.fill(); x.fillStyle = '#f0e4ca'; x.beginPath(); x.moveTo(18, -5); x.quadraticCurveTo(24.4, -10, 27, -28); x.quadraticCurveTo(28, -12, 25, -2); x.closePath(); x.fill();
  poly(HIDE, 2, -11, 1, -26, 11, -12); poly('#b98f97', 4, -13, 3, -22, 8.6, -13);
  ell(FOLD, 27, 5, 1.8, 2.4); if (s === 'roar') ell('#8a2d34', 21, 14, 7, 4.4); else line(FOLD, 2, 16, 13, 27, 12);
  const kind = s === 'wait' || s === 'out'; eye(10, -2.6, 3.3, { c: kind ? '#fff' : '#ffcf4a', cross: dizzy && '#fff3dc', blink: kind && t % 3.3 < .13, brow: !kind && '#3f3946' });
  if (s === 'dizzy') stars(8, -31, 24, 4, 4);
  if (s === 'turn' || s === 'paw' || s === 'charge') { const q = (t * 3) % 1; x.globalAlpha = .7 * (1 - q); ell('#fff', 33 + q * 16, 7 - q * 4, 3 + q * 6, 2 + q * 4); x.globalAlpha = 1; }
}
