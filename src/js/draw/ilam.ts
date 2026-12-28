// Ilam's scenery: tea bushes, bamboo, rhododendrons, the tea factory with its belts, mossy rock, mist and the sunrise viewpoint.
import type { Awning, Fill, Paint, Platform, See, Solid } from '../types.ts';
import { T } from '../config.ts';
import { game } from '../state.ts';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from './canvas.ts';
import { stamp, sway } from './stamp.ts';
import { post, stones, tiles, plank } from './timber.ts';
import { crown, leaves } from './nature.ts';
import { rock, trunk } from './scenery.ts';
const { sin, cos, abs, floor, min, max, PI } = Math;
const at = (a: number, b: number, s: number, f: Paint) => { x.save(); x.translate(a, b); x.scale(s, s); f(); x.restore(); };

export const tea = (a: number, b: number, s = 1) => at(a, b + 3, s, () => { // clipped bushes, flat on top
  const c = crown('tea', [[-18, -14, 17, 10], [0, -16, 18, 11], [18, -14, 17, 10], [-9, -7, 20, 8], [10, -7, 20, 8]], ['#14402a', '#347a34', '#a8d650']);
  leaves(x, c, sin(game.clock * 1.3 + a) * .012); x.strokeStyle = '#c4e86a'; x.lineWidth = 1.6; x.lineCap = 'round'; x.beginPath(); for (let i = 0; i < 7; i++) { x.moveTo(-28 + i * 9, -22 - rnd(i) * 3); x.lineTo(-27 + i * 9 + sin(game.clock * 2 + i), -27 - rnd(i) * 4); } x.stroke();
});
export const rhodo = (a: number, b: number, s = 1) => at(a, b, s, () => { // laliguras, the national flower
  stamp('rhodowood', 0, 0, 1, [-26, -84, 54, 86], () => { trunk(72, 6, ['#3a2622', '#7a5040', '#a87a60']); line('#5f4034', 5, 0, -44, -22, -76); line('#8a6250', 4.4, 2, -50, 24, -80); }, { shade: .12 });
  leaves(x, crown('rhodo', [[-26, -84, 27, 20], [27, -86, 28, 20], [0, -106, 34, 23], [0, -84, 28, 16]], ['#16382c', '#33683f', '#8fae52'], '#d8284a'), sin(game.clock + a) * .014);
});
function cane(a: number, h: number, w: number, lean: number) {                   // one stem of bamboo, jointed
  const top = a + lean, m = (u: number) => a + (top - a) * u * u; x.lineCap = 'butt';
  for (const [c, k, o] of [['#3f571c', 1, 0], ['#7d9f38', .8, .1], ['#c3d470', .34, .34]] as const) { x.strokeStyle = c; x.lineWidth = w * 2 * k; x.beginPath(); x.moveTo(a + o * w, 1); x.quadraticCurveTo(a + o * w, -h * .6, top + o * w, -h); x.stroke(); }
  for (let y = 18; y < h; y += 24) { const q = m(y / h); line('#33481a', 1.7, q - w - .5, -y, q + w + .5, -y); line('#e6eda0', 1, q - w * .6, -y + 1.4, q + w * .7, -y + 1.4); }
  return top;
}
const leaf = (c: Fill, a: number, y: number, l: number, w: number, r: number) => { x.save(); x.translate(a, y); x.rotate(r); x.fillStyle = c; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(l * .4, -w, l, 0); x.quadraticCurveTo(l * .4, w, 0, 0); x.fill(); x.restore(); };
export const bamboo = (a: number, b: number, s = 1) => {         // two halves of a clump, leaning in turn
  const n = floor(rnd(a) * 3); for (const half of [0, 1]) sway(`bamboo${n}${half}`, a, b, s, [-74, -212, 148, 214], () => {
    for (let i = half; i < 7; i += 2) { const q = -27 + i * 9, h = 128 + rnd(n * 30 + i) * 62, t = cane(q, h, 2.6 + rnd(i + n) * .9, (i - 3) * 8); for (let k = 0; k < 15; k++) { const z = rnd(i * 9 + k + n * 50), e = q + (t - q) * (1 - z * .62) ** 2, y = -h * (1 - z * .62), d = k % 2 ? 1 : -1; leaf(['#3f6a24', '#5f8f34', '#8fbc48', '#b8d868'][k % 4], e, y, 17 + rnd(k) * 9, 3.2, d > 0 ? .1 + rnd(k + i) * .8 : PI - .1 - rnd(k + i) * .8); } }
  }, sin(game.clock * .9 + a + half * 1.4) * .018, { shade: .16, grain: .4 });
};
export const stalk = (a: number, b: number, s = 1) => sway('stalk', a, b, s, [-46, -262, 92, 264], () => { // a single great bamboo in the red panda's grove
  const h = 236; cane(0, h, 6, 4); for (let k = 0; k < 24; k++) { const d = k % 2 ? 1 : -1; leaf(['#3f6a24', '#5f8f34', '#8fbc48', '#b8d868'][k % 4], 4, -h + (k % 9) * 9, 28 + rnd(k) * 10, 4.4, d > 0 ? -.3 + (k % 5) * .24 : PI + .3 - (k % 5) * .24); }
}, sin(game.clock * .8 + a) * .012, { shade: .16, grain: .4 });
export function spring(s: Awning) {                      // a bent bamboo that throws you up
  const d = s.k * 14 * cos(game.clock * 26), a = s.x, w = s.w, y = s.y;
  for (const q of [a + 6, a + w - 6]) { const e = q + (q < a + w / 2 ? -5 : 5); line('#3f4a1c', 6.4, q, y + 6, e, y + 74); line('#8f9f42', 3.6, q + .6, y + 6, e + .6, y + 74); line('#d6dc88', 1.1, q + 1.4, y + 8, e + 1.4, y + 73); for (const u of [.35, .7]) line('#33401a', 1.6, q + (e - q) * u - 3, y + 6 + 68 * u, q + (e - q) * u + 3, y + 6 + 68 * u); }
  for (const [c, l, o] of [['#4d6a24', 13, 4], ['#8fae42', 9, 2], ['#dbe58e', 3, -1]] as const) { x.strokeStyle = c; x.lineWidth = l; x.lineCap = 'round'; x.beginPath(); x.moveTo(a - 2, y + 5 + o); x.quadraticCurveTo(a + w / 2, y + 5 + o + d * 2 - 8, a + w + 2, y + 5 + o); x.stroke(); }
  for (let q = a + 14; q < a + w - 6; q += 20) line('#3f571c', 1.6, q, y - 1 + d * .6, q, y + 11 + d * .6);
  for (const q of [a - 4, a + w + 4]) for (let i = 0; i < 4; i++) ell(i % 2 ? '#5f8f34' : '#a8cc58', q + (i - 1.5) * 7, y - 6 - (i % 2) * 6, 8, 2.2, (i - 1.5) * .5);
}
export function mill(s: Solid) {                        // the tea factory: whitewashed walls, long windows and a tin roof to run on
  const { x: a, y: b, w } = s, h = min(s.h, game.cam.y + view.H - b + 4), n = max(2, floor(w / 74)), g = w / n; if (h <= 0) return;
  const l = max(a, game.cam.x - 10), r = min(a + w, game.cam.x + view.W + 10); if (r <= l) return;
  rect(grad(0, b, 0, b + 420, '#efe6d2', '#8d8a90'), l, b, r - l, h); x.fillStyle = grad(a, 0, a + w, 0, '#4a304840', '#4a304800', '#fff6dc40'); x.fillRect(l, b, r - l, h); x.fillStyle = '#8a7a7028'; x.beginPath(); for (let y = b + 38; y < b + h; y += 9) x.rect(l, y, r - l, 1.2); x.fill();   // clapboard
  for (let y = b + 44; y < b + h; y += 92) for (let i = 0; i < n; i++) if (a + g * (i + .5) > l - 40 && a + g * (i + .5) < r + 40) stamp('millwindow', a + g * (i + .5), y, 1, [-30, -8, 60, 72], () => {
    rect('#3a203040', -25, 52, 52, 8); rect('#5a4438', -26, -6, 52, 5); rect('#a8907a', -26, -6, 52, 1.4); rect('#4a3428', -24, -1, 48, 50); rect(grad(-20, 0, 20, 46, '#2f485e', '#a8c8d0', '#5a7a88'), -20, 2, 40, 43); poly('#ffffff38', -12, 2, 2, 2, -10, 45, -20, 45, -20, 28); rect('#14081c50', -20, 2, 40, 5); for (const k of [-7, 7]) rect('#f0e6d0', k - 1.2, 2, 2.4, 43); for (const v of [15, 30]) rect('#f0e6d0', -20, v, 40, 2.2); rect('#8a7a68', -28, 49, 56, 6); rect('#f6eedc', -28, 49, 56, 2);
  }, { shade: .1, grain: .5 });
  rect('#1c0a2050', l, b + 22, r - l, 14); rect('#234f3d', l, b + 24, r - l, 8); rect('#4f8f72', l, b + 24, r - l, 2);
  poly(grad(0, b, 0, b + 24, '#d87a5a', '#7a3228'), a - 8, b, a + w + 8, b, a + w + 14, b + 22, a - 14, b + 22);
  for (const [c, o] of [['#4a1c1888', 0], ['#ffc8a868', 2.4]] as const) { x.strokeStyle = c; x.lineWidth = 1.5; x.beginPath(); for (let q = a - 6 + max(0, floor((l - a) / 11)) * 11; q < min(a + w + 8, r + 12); q += 11) { x.moveTo(q + o, b + 2); x.lineTo(q - 3 + o, b + 21); } x.stroke(); }
  rect('#5c241e', a - 14, b + 21, w + 28, 2.4); rect('#eea07e', a - 8, b - 1, w + 16, 4); rect('#ffd0b4', a - 8, b - 1, w + 16, 1.4);
}
export function belt(s: Platform) {                        // carries fresh leaves, and you
  const { x: a, y: b, w, v } = s as Platform & { v: number }, t = game.clock * v;
  for (let q = a + 24; q < a + w - 10; q += 92) { line('#4a4a52', 6, q, b + 14, q - 12, b + 96); line('#6a6a74', 6, q, b + 14, q + 12, b + 96); }
  rr('#3a3a42', a, b, w, 15, 7); rr('#6a6258', a + 3, b, w - 6, 5, 2.5); for (let q = a + 9; q < a + w - 4; q += 26) { ell('#85858f', q, b + 8, 5); line('#2a2a30', 1.6, q, b + 8, q + cos(t / 6) * 4, b + 8 + sin(t / 6) * 4); }
  for (let i = 0; i < w / 9; i++) { const q = (((i * 9 + t) % (w - 12)) + w - 12) % (w - 12); ell(i % 3 ? '#4f9038' : '#a4cc50', a + 6 + q, b - 1.4 - rnd(i) * 3, 4.4, 2, rnd(i) * 3); }
  for (let q = a + 30; q < a + w - 14; q += 60) { const d = v < 0 ? -1 : 1; line('#ffcf4a', 2.4, q - 5 * d, b + 21, q + 3 * d, b + 25, q - 5 * d, b + 29); }
}
export function moss(s: Solid) {                        // too slippery for anyone without a red panda's grip
  rock(s); stamp(`moss${s.w}:${s.h}`, s.x, s.y, 1, [-9, -7, s.w + 18, s.h + 18], () => {
    const { w, h } = s, C = ['#234f28', '#3a7030', '#5f9a3c', '#8fbf4c']; rect(grad(0, 0, w, 0, '#1f4a26e0', '#4f8a38c0', '#2f6430e0'), 0, 0, w, h);
    for (let i = 0; i < w * h / 70; i++) { const q = rnd(i) * w, y = rnd(i + 7) * h, r = 3 + rnd(i + 3) * 6; ell('#163a1c50', q, y + 2, r, r * .6); ell(C[1 + i % 3] + 'b0', q, y, r, r * .6); }
    for (const d of [0, 1]) for (let i = 0; i < h / 5; i++) ell(C[floor(rnd(i + d * 9) * 4)], d ? w - 1 : 1, i * 5 + rnd(i) * 4, 3 + rnd(i + 2) * 3.4, 3.4 + rnd(i + 5) * 2);       // soft edges
    x.lineCap = 'round'; for (let i = 0; i < w / 5; i++) { x.strokeStyle = C[i % 4]; x.lineWidth = 2.4; x.beginPath(); x.moveTo(3 + i * 5, h - 4); x.lineTo(3 + i * 5, h + 2 + rnd(i) * 7); x.stroke(); ell(C[2 + i % 2], 3 + i * 5, 0, 5, 3.4); }
  }, { shade: .2, grain: .6 });
  for (let i = 0; i < 4; i++) { const k = (game.clock * .5 + rnd(i)) % 1; x.globalAlpha = .8 * (1 - k); ell('#e8f8ff', s.x + (i % 2 ? s.w + 2 : -2), s.y + k * s.h, 1.8, 3.4); x.globalAlpha = 1; }
}
export const pylon = (a: number, b: number, s = 1) => stamp('pylon' + s, a, b, 1, [-34, -s * T - 18, 68, s * T + 20], () => { // holds the ropeway. s: height in tiles
  const h = s * T; for (const d of [-1, 1]) { line('#3a3a44', 6, d * 26, 0, d * 6, -h); line('#9a9aa8', 1.6, d * 26 - 1.4, 0, d * 6 - 1.4, -h); } for (let y = 0; y < h - 10; y += 34) { const w = 26 - 20 * y / h, v = 26 - 20 * (y + 34) / h; line('#7a7a88', 2.6, -w, -y, v, -y - 34); line('#7a7a88', 2.6, w, -y, -v, -y - 34); } stones(-32, -7, 14, 8, ['#8d8288', '#a59a9c'], 1, 9); stones(18, -7, 14, 8, ['#8d8288', '#a59a9c'], 2, 9); rr('#44444e', -24, -h - 6, 48, 9, 3); rect('#9a9aa8', -22, -h - 6, 44, 1.8); for (const d of [-18, 18]) ell('#8a8a96', d, -h - 8, 6);
});
export const antu = (a: number, b: number, s = 1) => { stamp('antu', a, b, s, [-34, -128, 182, 130], () => { // the tea house at the viewpoint
  rect(grad(0, -78, 0, 0, '#c9955c', '#7a4e2c'), 0, -78, 128, 78); for (let i = 0; i < 9; i++) line('#5a361c66', 1.4, i * 16, -78, i * 16, 0); rect('#4a2c1a', 50, -46, 28, 46); rect('#2a1810', 53, -43, 22, 43); for (const q of [10, 88]) { rect('#4a2c1a', q, -58, 30, 28); rect('#ffd88a', q + 3, -55, 24, 22); line('#4a2c1a', 2, q + 15, -55, q + 15, -33); }
  rect('#1c0a2050', 0, -74, 128, 10); stones(-2, -8, 132, 8, ['#8d8288', '#a59a9c', '#74696f'], 5, 11); tiles(14, 114, -122, -16, 144, -74, ['#2a3320', '#5f6f42', '#8a9a62'], 5.4); line('#a8b87c', 3.4, 13, -122, 115, -122); line('#2a3320', 2.4, -16, -73, 144, -73);
  rect('#8a5a34', -30, -30, 26, 4); line('#6b4326', 3, -27, -28, -27, 0); line('#6b4326', 3, -8, -28, -8, 0); });
  at(a, b, s, () => { for (let i = 0; i < 3; i++) { const q = (game.clock * .3 + i / 3) % 1; x.globalAlpha = .4 * (1 - q); ell('#fff', 104 + sin(q * 6) * 5, -126 - q * 44, 4 + q * 8); } x.globalAlpha = 1; }); };
export function mists(see: See) {                     // drifts in front of everything, thin enough to see through
  for (const [l, r, y] of game.level.data.mists ?? []) if (see(l * T, (r - l) * T)) for (let i = 0; i < (r - l) / 2.4; i++) {
    const a = l * T + ((i * 97 + game.clock * (10 + rnd(i) * 12)) % ((r - l) * T)), b = y * T + (rnd(i + 4) - .5) * 190, w = 130 + rnd(i + 8) * 120, k = min(1, (a - l * T) / 200, (r * T - a) / 200);
    if (k <= 0 || !see(a, w)) continue; const g = x.createRadialGradient(0, 0, 0, 0, 0, w); g.addColorStop(0, `rgba(250,240,242,${.26 * k})`); g.addColorStop(1, 'rgba(250,240,242,0)'); x.save(); x.translate(a, b); x.scale(1, .34); x.fillStyle = g; x.fillRect(-w, -w, w * 2, w * 2); x.restore();
  }
}
