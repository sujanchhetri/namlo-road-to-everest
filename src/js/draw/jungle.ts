// Chitwan's scenery: Tharu huts, trees, reeds, the watchtower, the swing canopy and the wading elephant.
import type { Boat, Cable, Fill, Paint } from '../types.ts';
import { T } from '../config.ts';
import { game } from '../state.ts';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from './canvas.ts';
import { stamp, sway, halo } from './stamp.ts';
import { post, lash, plank, stones, tuft, rope, WOODS } from './timber.ts';
import { crown, leaves } from './nature.ts';
import { trunk } from './scenery.ts';
const { sin, cos, PI } = Math;
const at = (a: number, b: number, s: number, f: Paint) => { x.save(); x.translate(a, b); x.scale(s, s); f(); x.restore(); };

export const hut = (a: number, b: number, s = 1) => stamp('hut', a, b, s, [-18, -100, 140, 102], () => { // mud walls with white Tharu wall paintings
  rect(grad(0, -52, 0, 0, '#a06a3a', '#c89058', '#b47c48'), 0, -52, 104, 52); rect('#8f5c34', 0, -9, 104, 9); rect('#d9a66a', 0, -10, 104, 1.6); rect('#2a141a55', 0, -48, 104, 9); for (let i = 0; i < 26; i++) line('#7a4c2a40', 1.2, rnd(i) * 98, -40 + rnd(i + 4) * 34, rnd(i) * 98 + 5, -39 + rnd(i + 4) * 34);
  rect('#4a2c1c', 40, -38, 26, 38); rect('#241410', 44, -34, 18, 34); for (let i = 0; i < 6; i++) line('#8f6a3c', 1.6, 45 + i * 3.4, -33, 45 + i * 3.4, -14); line('#5a3826', 2, 44, -14, 62, -14);
  const c = '#fbefd2';
  for (const q of [20, 84]) { x.strokeStyle = c; x.lineWidth = 1.6; x.strokeRect(q - 14, -42, 28, 28); for (let i = 0; i < 7; i++) { ell(c, q - 12 + i * 4, -11, .9); ell('#d2603c', q - 12 + i * 4, -39.4, .9); } }
  ell(c, 18, -30, 6, 3.6); line(c, 1.6, 14, -28, 13, -20); line(c, 1.6, 22, -28, 23, -20); line(c, 1.8, 24, -31, 28, -36); // elephant and
  line(c, 1.6, 84, -34, 84, -26); ell(c, 84, -36.5, 2.2); line(c, 1.6, 77, -34, 84, -31, 91, -34); line(c, 1.6, 79, -20, 84, -26, 89, -20); // dancer
  thatch(16, 88, -94, -14, 118, -45, 9); rr('#6b4e24', 14, -97, 76, 8, 4); for (let i = 0; i < 9; i++) line('#d9ba74', 2, 18 + i * 8, -96, 21 + i * 8, -90);
  for (const q of [-6, 110]) post(q, -47, 0, 4, 'bamboo'); tuft(3, 1, 7, 10, ['#6b8a34', '#b5c25a']); tuft(98, 1, 7, 9, ['#6b8a34', '#b5c25a'], 4);
});
function thatch(l: number, r: number, y: number, L: number, R: number, Y: number, seed = 0) {    // straw laid in three courses
  for (let k = 2; k >= 0; k--) { const v = (k + 1) / 3, a = l + (L - l) * v, b = r + (R - r) * v, e = y + (Y - y) * v; x.fillStyle = ['#c9a65c', '#b8944c', '#a47f3c'][k]; x.beginPath(); x.moveTo(l, y); x.lineTo(r, y); x.lineTo(b, e); for (let q = b; q > a; q -= 4) x.lineTo(q - 2, e + rnd(q + k + seed) * 5); x.lineTo(a, e); x.fill(); rect('#3a201430', a + 3, e + 3, b - a - 6, 2.6); }
  x.lineWidth = 1; x.lineCap = 'round'; for (const [c, o] of [['#6b4e24a0', 0], ['#f0d890a0', .5]] as const) { x.strokeStyle = c; x.beginPath(); for (let i = 0; i < 74; i++) { const u = (i + o) / 74, v = rnd(i + seed + o) * .8, w = v + .2, m = (q: number) => l + (r - l) * u + ((L + (R - L) * u) - (l + (r - l) * u)) * q; x.moveTo(m(v), y + (Y - y) * v); x.lineTo(m(w), y + (Y - y) * w); } x.stroke(); }
}
export const simal = (a: number, b: number, s = 1) => {          // silk cotton tree, bare and in red flower
  sway('simal', a, b, s, [-60, -136, 120, 138], () => {
    x.fillStyle = grad(-9, 0, 9, 0, '#5f5448', '#a09280', '#cabda8'); x.beginPath(); x.moveTo(-15, 1); x.quadraticCurveTo(-5, -8, -5, -118); x.lineTo(4, -118); x.quadraticCurveTo(6, -8, 17, 1); x.quadraticCurveTo(8, -5, 4, 1); x.quadraticCurveTo(-1, -6, -6, 1); x.fill();
    const tips = [];
    for (const [y, l] of [[-54, 44], [-80, 40], [-104, 28]] as const) for (const d of [-1, 1]) { const ex = d * l, ey = y - 15; for (const [c, w, o] of [['#6d6154', 5.4, 0], ['#b8aa96', 1.8, -1.2]] as const) { line(c, w, 0, y + o, d * l * .55, y - 4 + o, ex, ey + o); line(c, w * .6, d * l * .55, y - 4 + o, d * l * .7, y - 20); } tips.push([ex, ey], [d * l * .7, y - 20], [d * l * .4, y - 6]); }
    tips.push([0, -124], [-9, -118], [10, -117]);
    for (let i = 0; i < 9; i++) poly('#5f5448', 5, -14 - i * 10, 8.4, -15.4 - i * 10, 5, -17 - i * 10);                                 // thorns on the bark
    tips.forEach(([q, r], i) => { ell('#4a0f1870', q, r + 3, 9, 5); for (let k = 0; k < 6; k++) ell(['#8f1820', '#c4302a', '#e2503a'][k % 3], q + cos(k * 1.05 + i) * 5, r + sin(k * 1.05 + i) * 3.8, 3.8, 2.7, k); ell('#ff9a6c', q + 1, r - 2, 2.6, 1.6); ell('#ffd25a', q, r, 1.3); });
  }, sin(game.clock + a) * .012);
  for (let i = 0; i < 2; i++) { const q = (game.clock * .14 + i / 2 + a * .013) % 1; x.globalAlpha = 1 - q; ell('#ee5a3c', a + (-20 + i * 44 + sin(q * 8 + i) * 8) * s, b + (-66 + q * 64) * s, 3 * s, 2 * s, q * 6); x.globalAlpha = 1; }
};
export const sal = (a: number, b: number, s = 1) => at(a, b, s, () => {
  stamp('salwood', 0, 0, 1, [-24, -112, 50, 114], () => { trunk(104, 6); line('#4f372c', 5, 0, -70, -20, -100); line('#6b4c3c', 5, 1, -78, 22, -106); line('#a07a62', 1.2, 3, -81, 22, -108); }, { shade: .12 });
  leaves(x, crown('sal', [[-26, -100, 28, 18], [28, -106, 30, 19], [0, -128, 37, 26], [-14, -142, 22, 14], [20, -120, 20, 14]], ['#12352a', '#33693f', '#9dbb50']), sin(game.clock * .8 + a) * .016);
});
export const reeds = (a: number, b: number, s = 1) => {           // elephant grass, in two clumps that lean one after another
  const n = Math.floor(rnd(a) * 3); for (let k = 0; k < 2; k++) sway(`reeds${n}${k}`, a, b, s, [-50, -88, 102, 90], () => {
    for (let i = k; i < 16; i += 2) { const q = -36 + i * 4.8, h = 42 + rnd(n * 40 + i) * 34, w = (i - 7.5) * 1.5; x.lineCap = 'round'; x.strokeStyle = ['#5f7a2c', '#7f9a3c', '#b0b856'][(i + k) % 3]; x.lineWidth = 2.6; x.beginPath(); x.moveTo(q, 1); x.quadraticCurveTo(q, -h * .6, q + w, -h); x.moveTo(q, -h * .2); x.quadraticCurveTo(q + 7, -h * .6, q + 14, -h * .5); x.stroke(); if (i % 4 < 2) { ell('#a8925c', q + w + .8, -h - 4, 3, 8.4, w * .04); ell('#f3e6bc', q + w, -h - 5, 2.2, 8, w * .04); } }
  }, sin(game.clock * 1.4 + a + k * .7) * .06, { shade: .14, grain: 0 });
};
export const machan = (a: number, b: number, s = 1) => stamp('machan', a, b, s, [-76, -238, 152, 240], () => { // the forest watchtower, lashed together out of sal poles and bamboo
  for (const q of [-30, 30]) post(q, -126, 0, 4.4, 'sal', q * .1); rect('#1c0a2050', -36, -126, 12, 126); rect('#1c0a2050', 24, -126, 14, 126);
  for (const [p, q, r, t] of [[-48, -34, 46, -112], [48, -34, -46, -112]] as const) rope('#a89a48', 3, p, q, r, t);
  for (const q of [-44, 44]) { post(q, -200, 1, 8, 'sal', q * .15); for (const y of [-112, -42]) lash(q * (1 - y / 1400), y, 8); tuft(q * 1.15, 1, 7, 10, ['#6b8a34', '#b5c25a'], q); }
  for (let i = 0; i < 9; i++) { line('#4a3018', 4.4, -9, -8 - i * 13, 9, -8 - i * 13); line('#d9b870', 2, -9, -9 - i * 13, 9, -9 - i * 13); } for (const q of [-9, 9]) post(q, -126, 1, 3.8, 'bamboo');
  rect(grad(0, -184, 0, -128, '#1f1418', '#4a3024'), -44, -184, 88, 56); for (let i = 0; i < 9; i++) line('#00000030', 1.4, -40 + i * 10, -182, -40 + i * 10, -130);
  for (let i = 0; i < 12; i++) post(-53 + i * 9.6, -150, -127, 4.6, 'bamboo'); post(-44, -182, -128, 5); post(44, -182, -128, 5); rope('#cdbd70', 3.4, -60, -149, 60, -149); rope('#cdbd70', 2.6, -58, -138, 58, -138); plank(-62, -128, 124, 11); for (const q of [-56, -20, 20, 56]) lash(q, -127, 3);
  thatch(-5, 5, -234, -72, 72, -180, 3); lash(0, -236, 9);
});
const clump = (n: number) => crown('sal' + n, [[-22, -4, 24, 15], [20, -5, 25, 16], [0, -14, 27, 16], [2, 4, 26, 12]], ['#173d2a', '#37703c', '#94b84a']);
export function canopy(c: Cable) {                      // two sal trunks joined by a leafy branch that holds the vines
  const l = c.x1 * T, r = c.x2 * T, y = c.y * T, g = c.ground * T, h = g - y, see = (q: number) => q > game.cam.x - 70 && q < game.cam.x + view.W + 70;
  for (const q of [l, r]) if (see(q)) stamp('bole' + h, q, g, 1, [-30, -h - 32, 60, h + 34], () => {
    x.fillStyle = grad(-12, 0, 12, 0, '#2c1f1a', '#5f4634', '#8f7050'); x.beginPath(); x.moveTo(-26, 1); x.quadraticCurveTo(-11, -14, -8, -h - 30); x.lineTo(8, -h - 30); x.quadraticCurveTo(11, -14, 27, 1); x.quadraticCurveTo(12, -6, 6, 1); x.quadraticCurveTo(-2, -8, -9, 1); x.fill();
    for (let i = 0; i < h / 9; i++) { const v = -rnd(i) * h, u = (rnd(i + 5) - .5) * 14; line(i % 3 ? '#20141299' : '#b0906a70', 1.2, u, v, u + 1.4, v - 12 - rnd(i) * 12); } for (let i = 0; i < 16; i++) ell(['#4f7a34', '#6b9440', '#87ad48'][i % 3], -9 + rnd(i) * 5, -8 - rnd(i + 8) ** 2 * h * .7, 2 + rnd(i + 3) * 2, 3 + rnd(i + 5) * 5);
  });
  for (const [k, w, o] of [['#33231a', 12, 1.4], ['#6b5038', 8, -1], ['#9a7a54', 1.8, -4]] as const) { x.strokeStyle = k; x.lineWidth = w; x.beginPath(); x.moveTo(l, y + o); x.quadraticCurveTo((l + r) / 2, y - 26 + o, r, y + o); x.stroke(); }
  for (const h of game.level.rings) if (see(h.x)) for (const [k, w] of [['#33501f', 5], ['#86b04a', 2.2]] as const) { x.strokeStyle = k; x.lineWidth = w; x.beginPath(); x.moveTo(h.x, y - 14); x.quadraticCurveTo(h.x + 7, (y + h.y) / 2, h.x, h.y - 16); x.stroke(); ell(k, h.x + 7, h.y - 34, w + 2, w * .7, .6); ell(k, h.x - 2, (y + h.y) / 2, w + 2, w * .7, -.6); }
  for (let q = l - 40, i = 0; q < r + 50; q += 34, i++) { if (!see(q)) continue; const u = (q - l) / (r - l), v = y - 26 * 2 * Math.max(0, u * (1 - u)) - 16 + (i % 2) * 9 - (i % 3) * 5, k = clump(i % 3), z = 1 + rnd(i) * .25; x.drawImage(k, q + sin(game.clock * .8 + i) * 2 + k.ox * z, v + k.oy * z, k.w * z, k.h * z); }
}
export function elephant(b: Boat, bob: number) {               // wild elephant wading; her back is the platform
  const t = game.clock, y = b.y + bob, step = t * 2.2, G = '#8a8590', D = '#6d6875', L = '#a49faa', w0 = game.level.water + 3;
  x.save(); x.beginPath(); x.rect(b.x - 80, y - 60, b.w + 160, w0 - y + 60); x.clip();   // legs end at the waterline
  x.translate(b.x + b.w / 2, y); x.scale(b.dir, 1);
  const leg = (c: Fill, q: number, p: number) => { const s = sin(step + p) * 7; line(c, 20, q, 40, q + s, w0 + 14 - y); };
  leg(D, -38, 0); leg(D, 40, PI);
  line(D, 3.4, -64, 20, -74, 42 + sin(t * 2) * 5); ell(D, -74, 46 + sin(t * 2) * 5, 3.4, 6);
  rr(grad(0, 0, 0, 66, '#c4bec8', '#8a8590', '#544f60'), -66, 0, 132, 66, 30); for (let i = 0; i < 9; i++) line('#544f6055', 1, -44 + i * 11, 16 + i % 3 * 9, -40 + i * 11, 26 + i % 3 * 9);
  leg(G, -46, PI); leg(G, 32, 0);
  ell(grad(0, -5, 0, 45, '#b8b2bd', '#8a8590', '#6d6875'), 74, 20, 27, 25); ell(L, 78, 8, 15, 8);
  const tr = sin(t * 1.6) * 8; x.strokeStyle = G; x.lineCap = 'round'; x.lineWidth = 14; x.beginPath(); x.moveTo(94, 28); x.quadraticCurveTo(114, 46, 104 + tr * .5, 62); x.stroke(); x.lineWidth = 9; x.beginPath(); x.moveTo(105 + tr * .5, 58); x.quadraticCurveTo(104, 76, 116 + tr, 74); x.stroke();
  const ear = sin(t * 2.4) * 4; ell(D, 56 - ear * .4, 24, 17 + ear, 23, .15); ell('#b08f98', 57 - ear * .4, 26, 11 + ear, 16, .15);
  ell('#fff', 86, 15, 3.2); ell('#1a0d14', 87, 15.4, 1.8); line(D, 2, 82, 10.4, 90, 11);
  x.restore();
  const g = game.level.data.look.water;          // wake
  for (let i = 0; i < 4; i++) { const q = (t * .7 + i / 4) % 1; x.globalAlpha = .7 * (1 - q); rect(g[5], (b.dir > 0 ? b.x - 6 - q * 46 : b.x + b.w - 12 + q * 46), w0 + i, 18 - q * 8, 2); x.globalAlpha = 1; }
}
