// Chitwan's scenery: Tharu huts, trees, reeds, the watchtower, the swing canopy and the wading elephant.
import { T } from '../config.js';
import { game } from '../state.js';
import { x, poly, rect, ell, rr, line, rnd } from './canvas.js';
import { crown, leaves } from './nature.js';
import { trunk } from './scenery.js';
const { sin, cos, PI } = Math;
const at = (a, b, s, f) => { x.save(); x.translate(a, b); x.scale(s, s); f(); x.restore(); };

export const hut = (a, b, s = 1) => at(a, b, s, () => { // mud walls with white Tharu wall paintings
  rect('#b98250', 0, -52, 104, 52); rect('#9c6a3e', 0, -9, 104, 9);
  rect('#5a3826', 42, -36, 22, 36); rect('#3b2419', 45, -33, 16, 33);
  const c = '#fbefd2';
  for (const q of [20, 84]) { x.strokeStyle = c; x.lineWidth = 1.6; x.strokeRect(q - 14, -42, 28, 28); }
  ell(c, 18, -30, 6, 3.6); line(c, 1.6, 14, -28, 13, -20); line(c, 1.6, 22, -28, 23, -20); line(c, 1.8, 24, -31, 28, -36); // elephant and
  line(c, 1.6, 84, -34, 84, -26); ell(c, 84, -36.5, 2.2); line(c, 1.6, 77, -34, 84, -31, 91, -34); line(c, 1.6, 79, -20, 84, -26, 89, -20); // dancer
  poly('#a88445', -14, -46, 20, -92, 84, -92, 118, -46); poly('#c9a65c', -14, -46, 20, -92, 32, -92, 4, -46);
  for (let i = 0; i < 12; i++) line('#8b6a34', 1.4, 24 + i * 5, -90, -6 + i * 10.4, -47);
  rr('#8b6a34', 16, -96, 72, 8, 4);
});
export const simal = (a, b, s = 1) => at(a, b, s, () => { // silk cotton tree, bare and in red flower
  const w = sin(game.clock + a) * 1.5;
  poly('#8f8272', -13, 0, -5, -20, -5, -118, 5, -118, 6, -20, 15, 0); poly('#b0a28f', -7, 0, -4, -20, -4, -118, 0, -118, 0, -20);
  const tips = [];
  for (const [y, l] of [[-54, 44], [-80, 40], [-104, 28]]) for (const d of [-1, 1]) { const ex = d * l + w, ey = y - 15; line('#8f8272', 5, 0, y, d * l * .55, y - 4, ex, ey); line('#8f8272', 3, d * l * .55, y - 4, d * l * .7 + w, y - 20); tips.push([ex, ey], [d * l * .7 + w, y - 20], [d * l * .4, y - 6]); }
  tips.push([w, -124], [-9 + w, -118], [10 + w, -117]);
  tips.forEach(([q, r], i) => { for (let k = 0; k < 5; k++) ell(k % 2 ? '#a81f24' : '#d8402f', q + cos(k * 1.26 + i) * 4.6, r + sin(k * 1.26 + i) * 3.4, 3.4, 2.5, k); ell('#ff8a5c', q + 1, r - 1.6, 2.4, 1.6); if (i % 3 === 0) ell('#ffd25a', q, r, 1.3); });
  for (let i = 0; i < 2; i++) { const q = (game.clock * .14 + i / 2 + a * .013) % 1; x.globalAlpha = 1 - q; ell('#ee5a3c', -20 + i * 44 + sin(q * 8 + i) * 8, -66 + q * 64, 3, 2, q * 6); x.globalAlpha = 1; }
});
export const sal = (a, b, s = 1) => at(a, b, s, () => {
  trunk(104, 6); line('#4f372c', 5, 0, -70, -20, -100); line('#6b4c3c', 5, 1, -78, 22, -106);
  leaves(x, crown('sal', [[-26, -100, 28, 18], [28, -106, 30, 19], [0, -128, 37, 26], [-14, -142, 22, 14], [20, -120, 20, 14]], ['#12352a', '#33693f', '#9dbb50']), sin(game.clock * .8 + a) * .016);
});
export const reeds = (a, b, s = 1) => at(a, b, s, () => { // elephant grass
  for (let i = 0; i < 13; i++) {
    const q = -34 + i * 5.6, h = 42 + rnd(a + i) * 34, w = sin(game.clock * 1.4 + q * .06 + a) * 5 + (i - 6) * 1.6;
    x.strokeStyle = i % 3 ? '#7f9a3c' : '#a9b04e'; x.lineWidth = 2.6; x.lineCap = 'round'; x.beginPath(); x.moveTo(q, 0); x.quadraticCurveTo(q, -h * .6, q + w, -h); x.stroke();
    if (i % 2) ell('#ecdcae', q + w, -h - 5, 2.8, 8, w * .04);
  }
});
export const machan = (a, b, s = 1) => at(a, b, s, () => { // watchtower
  for (const q of [-44, 44]) line('#6b4a30', 7, q * 1.15, 0, q, -200);
  line('#7d5a3c', 4, -48, -30, 44, -110); line('#7d5a3c', 4, 48, -30, -44, -110);
  for (let i = 0; i < 9; i++) line('#a57a4c', 3.4, -8, -8 - i * 13, 8, -8 - i * 13); line('#a57a4c', 3.4, -9, 0, -8, -120); line('#a57a4c', 3.4, 9, 0, 8, -120);
  rr('#a57a4c', -62, -128, 124, 10, 3); rect('#4a3324', -46, -184, 92, 56); rect('#8f6640', -46, -150, 92, 22);
  for (let i = 0; i < 7; i++) line('#c79a62', 3, -56 + i * 18.6, -128, -56 + i * 18.6, -148); line('#c79a62', 4, -60, -148, 60, -148);
  poly('#a88445', -70, -180, 0, -232, 70, -180); poly('#c9a65c', -70, -180, 0, -232, 6, -226, -44, -180);
});
export function canopy(c) {                      // two sal trunks joined by a leafy branch that holds the vines
  const l = c.x1 * T, r = c.x2 * T, y = c.y * T, g = c.ground * T;
  for (const q of [l, r]) { poly('#54402f', q - 13, g, q - 8, y - 30, q + 8, y - 30, q + 13, g); }
  x.strokeStyle = '#54402f'; x.lineWidth = 11; x.beginPath(); x.moveTo(l, y); x.quadraticCurveTo((l + r) / 2, y - 26, r, y); x.stroke();
  for (let q = l - 40, i = 0; q < r + 50; q += 34, i++) { const u = (q - l) / (r - l), v = y - 26 * 2 * Math.max(0, u * (1 - u)) - 10, w = sin(game.clock * .8 + i) * 2; ell('#2f5f3a', q + w, v - 10, 34, 20); ell('#3f7a42', q + 10 + w, v - 24, 30, 17); if (i % 2) ell('#6b9e4a', q + w, v - 32, 15, 7); }
  for (const h of game.level.rings) { x.strokeStyle = '#5f8a3a'; x.lineWidth = 4; x.beginPath(); x.moveTo(h.x, y - 14); x.quadraticCurveTo(h.x + 7, (y + h.y) / 2, h.x, h.y - 16); x.stroke(); ell('#7fae4a', h.x + 7, h.y - 34, 6, 3, .6); }
}
export function elephant(b, bob) {               // wild elephant wading; her back is the platform
  const t = game.clock, y = b.y + bob, step = t * 2.2, G = '#8a8590', D = '#6d6875', L = '#a49faa', w0 = game.level.water + 3;
  x.save(); x.beginPath(); x.rect(b.x - 80, y - 60, b.w + 160, w0 - y + 60); x.clip();   // legs end at the waterline
  x.translate(b.x + b.w / 2, y); x.scale(b.dir, 1);
  const leg = (c, q, p) => { const s = sin(step + p) * 7; line(c, 20, q, 40, q + s, w0 + 14 - y); };
  leg(D, -38, 0); leg(D, 40, PI);
  line(D, 3.4, -64, 20, -74, 42 + sin(t * 2) * 5); ell(D, -74, 46 + sin(t * 2) * 5, 3.4, 6);
  rr(G, -66, 0, 132, 66, 30); ell(L, -4, 9, 52, 7);
  leg(G, -46, PI); leg(G, 32, 0);
  ell(G, 74, 20, 27, 25); ell(L, 78, 8, 15, 8);
  const tr = sin(t * 1.6) * 8; x.strokeStyle = G; x.lineCap = 'round'; x.lineWidth = 14; x.beginPath(); x.moveTo(94, 28); x.quadraticCurveTo(114, 46, 104 + tr * .5, 62); x.stroke(); x.lineWidth = 9; x.beginPath(); x.moveTo(105 + tr * .5, 58); x.quadraticCurveTo(104, 76, 116 + tr, 74); x.stroke();
  const ear = sin(t * 2.4) * 4; ell(D, 56 - ear * .4, 24, 17 + ear, 23, .15); ell('#b08f98', 57 - ear * .4, 26, 11 + ear, 16, .15);
  ell('#fff', 86, 15, 3.2); ell('#1a0d14', 87, 15.4, 1.8); line(D, 2, 82, 10.4, 90, 11);
  x.restore();
  const g = game.level.data.look.water;          // wake
  for (let i = 0; i < 4; i++) { const q = (t * .7 + i / 4) % 1; x.globalAlpha = .7 * (1 - q); rect(g[5], (b.dir > 0 ? b.x - 6 - q * 46 : b.x + b.w - 12 + q * 46), w0 + i, 18 - q * 8, 2); x.globalAlpha = 1; }
}
