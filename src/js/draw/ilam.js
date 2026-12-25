// Ilam's scenery: tea bushes, bamboo, rhododendrons, the tea factory with its belts, mossy rock, mist and the sunrise viewpoint.
import { T } from '../config.js';
import { game } from '../state.js';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from './canvas.js';
import { crown, leaves } from './nature.js';
import { rock, trunk } from './scenery.js';
const { sin, cos, abs, floor, min, max } = Math;
const at = (a, b, s, f) => { x.save(); x.translate(a, b); x.scale(s, s); f(); x.restore(); };

export const tea = (a, b, s = 1) => at(a, b + 3, s, () => { // clipped bushes, flat on top
  const c = crown('tea', [[-18, -14, 17, 10], [0, -16, 18, 11], [18, -14, 17, 10], [-9, -7, 20, 8], [10, -7, 20, 8]], ['#14402a', '#347a34', '#a8d650']);
  leaves(x, c, sin(game.clock * 1.3 + a) * .012); for (let i = 0; i < 7; i++) line('#c4e86a', 1.6, -28 + i * 9, -22 - rnd(i) * 3, -27 + i * 9 + sin(game.clock * 2 + i), -27 - rnd(i) * 4);
});
export const rhodo = (a, b, s = 1) => at(a, b, s, () => { // laliguras, the national flower
  trunk(72, 6, ['#3a2622', '#7a5040', '#a87a60']); line('#5f4034', 5, 0, -44, -22, -76); line('#8a6250', 4.4, 2, -50, 24, -80);
  leaves(x, crown('rhodo', [[-26, -84, 27, 20], [27, -86, 28, 20], [0, -106, 34, 23], [0, -84, 28, 16]], ['#16382c', '#33683f', '#8fae52'], '#d8284a'), sin(game.clock + a) * .014);
});
function cane(a, h, w, lean, t) {                // one stem of bamboo, jointed
  const top = a + lean + sin(t) * 3; x.strokeStyle = grad(a - w, 0, a + w, 0, '#4d6a24', '#8fae42', '#d3dd84'); x.lineWidth = w * 2; x.lineCap = 'butt'; x.beginPath(); x.moveTo(a, 0); x.quadraticCurveTo(a, -h * .6, top, -h); x.stroke();
  for (let y = 18; y < h; y += 24) { const u = y / h; line('#3f571c', 1.6, a + (top - a) * u * u - w - .6, -y, a + (top - a) * u * u + w + .6, -y); }
  return top;
}
export const bamboo = (a, b, s = 1) => at(a, b, s, () => {
  for (let i = 0; i < 6; i++) { const q = -26 + i * 10, h = 128 + rnd(a + i) * 62, t = cane(q, h, 2.6 + rnd(i) * .8, (i - 2.5) * 9, game.clock * .9 + i + a); for (let k = 0; k < 9; k++) { const z = rnd(i * 9 + k), e = q + (t - q) * (1 - z * .4), y = -h * (1 - z * .42), d = k % 2 ? 1 : -1; x.save(); x.translate(e, y); x.rotate(d * .5 + .5 + sin(game.clock * 1.5 + k) * .06); ell(k % 3 ? '#5f8f34' : '#9cc452', d * 9, 0, 10, 2.3); x.restore(); } }
});
export const stalk = (a, b, s = 1) => at(a, b, s, () => { // a single great bamboo in the red panda's grove
  const t = game.clock * .8 + a, h = 236; cane(0, h, 6, 4, t); for (let k = 0; k < 16; k++) { const d = k % 2 ? 1 : -1, y = -h + (k % 8) * 9; x.save(); x.translate(4, y); x.rotate(d * (.3 + (k % 4) * .16) + sin(t + k) * .04); ell(k % 3 ? '#4f8030' : '#97bf4c', d * 18, 0, 18, 3.6); x.restore(); }
});
export function spring(s) {                      // a bent bamboo that throws you up
  const d = s.k * 14 * cos(game.clock * 26), a = s.x, w = s.w, y = s.y;
  for (const q of [a + 6, a + w - 6]) line('#5c6e2a', 5, q, y + 6, q + (q < a + w / 2 ? -5 : 5), y + 74);
  for (const [c, l, o] of [['#4d6a24', 13, 4], ['#8fae42', 9, 2], ['#dbe58e', 3, -1]]) { x.strokeStyle = c; x.lineWidth = l; x.lineCap = 'round'; x.beginPath(); x.moveTo(a - 2, y + 5 + o); x.quadraticCurveTo(a + w / 2, y + 5 + o + d * 2 - 8, a + w + 2, y + 5 + o); x.stroke(); }
  for (let q = a + 14; q < a + w - 6; q += 20) line('#3f571c', 1.6, q, y - 1 + d * .6, q, y + 11 + d * .6);
  for (const q of [a - 4, a + w + 4]) for (let i = 0; i < 4; i++) ell(i % 2 ? '#5f8f34' : '#a8cc58', q + (i - 1.5) * 7, y - 6 - (i % 2) * 6, 8, 2.2, (i - 1.5) * .5);
}
export function mill(s) {                        // the tea factory: whitewashed walls, long windows and a tin roof to run on
  const { x: a, y: b, w } = s, h = min(s.h, game.cam.y + view.H - b + 4), n = max(2, floor(w / 74)), g = w / n; if (h <= 0) return;
  rect(grad(0, b, 0, b + 420, '#efe6d2', '#8d8a90'), a, b, w, h);
  for (let y = b + 44, r = 0; y < b + h; y += 92, r++) for (let i = 0; i < n; i++) {
    const q = a + g * (i + .5); rect('#5a4438', q - 24, y - 3, 48, 52); rect(grad(q - 20, y, q + 20, y + 46, '#3a5468', '#a8c8d0'), q - 20, y + 1, 40, 44); for (const k of [-7, 7]) rect('#e8dcc4', q + k - 1, y + 1, 2.4, 44); rect('#e8dcc4', q - 20, y + 21, 40, 2.4); rect('#cbbfa8', q - 27, y + 48, 54, 5);
  }
  rect('#2f6a52', a, b + 24, w, 8);
  poly(grad(0, b, 0, b + 24, '#d06a4c', '#7a3228'), a - 8, b, a + w + 8, b, a + w + 14, b + 22, a - 14, b + 22); for (let q = a - 6; q < a + w + 8; q += 11) line('#5c241e66', 1.4, q, b + 2, q - 3, b + 21); rect('#eea07e', a - 8, b - 1, w + 16, 4);
}
export function belt(s) {                        // carries fresh leaves, and you
  const { x: a, y: b, w, v } = s, t = game.clock * v;
  for (let q = a + 24; q < a + w - 10; q += 92) { line('#4a4a52', 6, q, b + 14, q - 12, b + 96); line('#6a6a74', 6, q, b + 14, q + 12, b + 96); }
  rr('#3a3a42', a, b, w, 15, 7); rr('#6a6258', a + 3, b, w - 6, 5, 2.5); for (let q = a + 9; q < a + w - 4; q += 26) { ell('#85858f', q, b + 8, 5); line('#2a2a30', 1.6, q, b + 8, q + cos(t / 6) * 4, b + 8 + sin(t / 6) * 4); }
  for (let i = 0; i < w / 9; i++) { const q = (((i * 9 + t) % (w - 12)) + w - 12) % (w - 12); ell(i % 3 ? '#4f9038' : '#a4cc50', a + 6 + q, b - 1.4 - rnd(i) * 3, 4.4, 2, rnd(i) * 3); }
  for (let q = a + 30; q < a + w - 14; q += 60) { const d = v < 0 ? -1 : 1; line('#ffcf4a', 2.4, q - 5 * d, b + 21, q + 3 * d, b + 25, q - 5 * d, b + 29); }
}
export function moss(s) {                        // too slippery for anyone without a red panda's grip
  rock(s); const g = grad(s.x, 0, s.x + s.w, 0, '#2c5a2e', '#5f9a3c', '#3a6e32'); x.globalAlpha = .8; rect(g, s.x, s.y, s.w, s.h); x.globalAlpha = 1;
  for (let i = 0; i < s.h / 7; i++) { const l = i % 2, q = l ? s.x + s.w : s.x, y = s.y + i * 7; ell(['#2f6a30', '#6fae40', '#a8d458'][i % 3], q, y, 6 + rnd(i) * 4, 5); } for (let i = 0; i < 9; i++) ell(['#4f8f38', '#9ccc50'][i % 2], s.x + i * s.w / 8, s.y, 8, 5.4);
  for (let i = 0; i < 4; i++) { const k = (game.clock * .5 + rnd(i)) % 1; x.globalAlpha = .8 * (1 - k); ell('#e8f8ff', s.x + (i % 2 ? s.w + 2 : -2), s.y + k * s.h, 1.8, 3.4); x.globalAlpha = 1; }
}
export const pylon = (a, b, s = 1) => at(a, b, 1, () => { // holds the ropeway. s: height in tiles
  const h = s * T; for (const d of [-1, 1]) line('#5a5a66', 5, d * 26, 0, d * 6, -h); for (let y = 0; y < h - 10; y += 34) { const w = 26 - 20 * y / h, v = 26 - 20 * (y + 34) / h; line('#7a7a88', 2.6, -w, -y, v, -y - 34); line('#7a7a88', 2.6, w, -y, -v, -y - 34); } rr('#44444e', -24, -h - 6, 48, 9, 3); for (const d of [-18, 18]) ell('#8a8a96', d, -h - 8, 6);
});
export const antu = (a, b, s = 1) => at(a, b, s, () => { // the tea house at the viewpoint
  rect(grad(0, -78, 0, 0, '#c9955c', '#7a4e2c'), 0, -78, 128, 78); for (let i = 0; i < 9; i++) line('#5a361c66', 1.4, i * 16, -78, i * 16, 0); rect('#4a2c1a', 50, -46, 28, 46); rect('#2a1810', 53, -43, 22, 43); for (const q of [10, 88]) { rect('#4a2c1a', q, -58, 30, 28); rect('#ffd88a', q + 3, -55, 24, 22); line('#4a2c1a', 2, q + 15, -55, q + 15, -33); }
  poly(grad(0, -124, 0, -74, '#7d8a5c', '#4a5636'), -16, -74, 14, -122, 114, -122, 144, -74); for (let i = 0; i < 10; i++) line('#39442a88', 1.6, 20 + i * 10, -121, -6 + i * 15.4, -75);
  rect('#8a5a34', -30, -30, 26, 4); line('#6b4326', 3, -27, -28, -27, 0); line('#6b4326', 3, -8, -28, -8, 0); for (let i = 0; i < 3; i++) { const q = (game.clock * .3 + i / 3) % 1; x.globalAlpha = .4 * (1 - q); ell('#fff', 104 + sin(q * 6) * 5, -126 - q * 44, 4 + q * 8); x.globalAlpha = 1; }
});
export function mists(see) {                     // drifts in front of everything, thin enough to see through
  for (const [l, r, y] of game.level.data.mists ?? []) if (see(l * T, (r - l) * T)) for (let i = 0; i < (r - l) / 2.4; i++) {
    const a = l * T + ((i * 97 + game.clock * (10 + rnd(i) * 12)) % ((r - l) * T)), b = y * T + (rnd(i + 4) - .5) * 190, w = 130 + rnd(i + 8) * 120, k = min(1, (a - l * T) / 200, (r * T - a) / 200);
    if (k <= 0 || !see(a, w)) continue; const g = x.createRadialGradient(0, 0, 0, 0, 0, w); g.addColorStop(0, `rgba(250,240,242,${.26 * k})`); g.addColorStop(1, 'rgba(250,240,242,0)'); x.save(); x.translate(a, b); x.scale(1, .34); x.fillStyle = g; x.fillRect(-w, -w, w * 2, w * 2); x.restore();
  }
}
