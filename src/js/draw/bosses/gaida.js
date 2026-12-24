// Gaida, a greater one-horned rhino with armour-like folds. Drawn facing right, feet at 0,0.
import { TAU, clamp } from '../../config.js';
import { game } from '../../state.js';
import { x, ell, line, limb, stride, poly } from '../canvas.js';
const { sin, cos, abs } = Math;
const HIDE = '#8d8791', DARK = '#6a6470', LIGHT = '#aaa4ad', FOLD = '#57515e';

export function gaida(b) {
  const t = game.clock, s = b.s, run = s === 'charge' || s === 'out', dizzy = s === 'dizzy' || s === 'hit', g = b.gait / 118;
  const bob = run ? -abs(sin(g * TAU)) * 4 : sin(t * 2) * .7, rear = s === 'rear' ? clamp(1 - b.t / .5, 0, 1) : 0;
  const scrape = s === 'paw' ? Math.max(0, sin(t * 15)) : 0;
  x.translate(-34, 0); x.rotate(-rear * .42 + (run ? sin(g * TAU) * .04 : 0) + (dizzy ? sin(t * 4) * .025 : 0)); x.translate(34, 0);
  const leg = (c, q, ph, bend, p = 0) => { const f = run ? stride(ph, 17, 10) : [-p * 12, -p * 5]; const e = limb(c, 14, q, -24 + bob, q + f[0], f[1] - 5, 12, 12, bend); ell(FOLD, e[0] + 2, e[1] + 2.4, 8.6, 4); };
  leg(DARK, -26, g + .55, -1); leg(DARK, 26, g + .1, 1);
  line(DARK, 3, -54, -44 + bob, -60, -26 + bob + sin(t * 3) * 3); ell(FOLD, -60, -23 + bob + sin(t * 3) * 3, 2.6, 5);
  ell(HIDE, -6, -40 + bob, 48, 25); ell(HIDE, 24, -44 + bob, 25, 23); ell(LIGHT, -8, -54 + bob, 32, 8);
  leg(HIDE, -36, g, -1); leg(HIDE, 16, g + .65, 1, scrape);
  // folds and rivets
  x.strokeStyle = FOLD; x.lineWidth = 2.6; x.lineCap = 'round';
  for (const [q, h, c] of [[-24, 21, -8], [6, 22, 8]]) { x.beginPath(); x.moveTo(q, -41 - h + bob); x.quadraticCurveTo(q + c, -40 + bob, q - 2, -40 + h * .8 + bob); x.stroke(); }
  for (let i = 0; i < 9; i++) ell(DARK, -46 + (i % 3) * 7, -50 + Math.floor(i / 3) * 9 + bob, 1.5);
  for (let i = 0; i < 9; i++) ell(DARK, 16 + (i % 3) * 7, -56 + Math.floor(i / 3) * 9 + bob, 1.5);
  // head, lowered to charge
  const low = s === 'charge' ? 9 : s === 'paw' ? 7 : dizzy ? 10 + sin(t * 4) * 2 : s === 'wait' ? 16 + sin(t * 2) * 2 : 0;
  x.translate(44, -45 + bob + low); x.rotate(low * .02 - (s === 'roar' ? .22 + sin(t * 30) * .02 : 0));
  ell(DARK, -6, 4, 14, 18); const ear = sin(t * 5) > .7 ? 2 : 0;
  poly(DARK, -4, -10, -8 - ear, -24, 4, -13);
  ell(HIDE, 6, 0, 18, 14); ell(HIDE, 19, 6, 13, 10.5); ell(LIGHT, 8, -6, 10, 4);
  poly('#e9dcc0', 18, -3, 27, -25, 30, 1); poly('#c7b48f', 24, -2, 27, -25, 30, 1);
  poly(HIDE, 2, -11, 1, -26, 11, -12); poly('#b98f97', 4, -13, 3, -22, 8.6, -13);
  ell(FOLD, 27, 5, 1.8, 2.4); if (s === 'roar') ell('#8a2d34', 21, 14, 7, 4.4); else line(FOLD, 2, 16, 13, 27, 12);
  if (dizzy) { line('#fff3dc', 1.8, 7, -5, 12, 0); line('#fff3dc', 1.8, 12, -5, 7, 0); }
  else { ell(s === 'wait' || s === 'out' ? '#fff' : '#ffcf4a', 10, -2.6, 3.2); ell('#1a0d14', 11, -2.4, 1.7); if (s !== 'wait' && s !== 'out') line(FOLD, 2.4, 5, -7.6, 14, -5); }
  if (s === 'dizzy') for (let i = 0; i < 4; i++) ell('#ffb21e', 8 + cos(t * 5 + i * TAU / 4) * 24, -30 + sin(t * 5 + i * TAU / 4) * 6, 3.6);
  if (s === 'paw' || s === 'charge') { const q = (t * 3) % 1; x.globalAlpha = .7 * (1 - q); ell('#fff', 33 + q * 16, 7 - q * 4, 3 + q * 6, 2 + q * 4); x.globalAlpha = 1; }
}
