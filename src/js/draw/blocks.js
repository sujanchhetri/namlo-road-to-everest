// Free-standing blocks, wild bees, branches and balconies, and the rock that hides a secret cave.
import { T, TAU, hit } from '../config.js';
import { game } from '../state.js';
import { x, poly, rect, ell, rr, line, rnd } from './canvas.js';
import { ground, rock } from './scenery.js';
import { roof, serac, snow } from './everest.js';
import { moss } from './ilam.js';
import { door } from './extras.js';
import { crust } from './rara.js';
const { sin, cos } = Math;

function boulder({ x: a, y: b, w, h }) {         // cracked, to show that it can be broken
  const c = a + w / 2, m = b + h / 2;
  poly('#6f625e', a - 7, b + h, a - 9, b + h * .55, a - 3, b + 6, a + w * .5, b - 5, a + w + 5, b + 8, a + w + 9, b + h * .6, a + w + 5, b + h);
  poly('#93867f', a - 3, b + h * .5, a + 2, b + 11, a + w * .5, b, a + w * .8, b + 12, a + w * .55, b + h * .44);
  line('#3f3438', 2.6, c - 4, b + 8, c + 5, m - 18, c - 7, m, c + 6, m + 20, c - 2, b + h - 6); line('#3f3438', 2, c + 5, m - 18, a + w + 1, m - 27); line('#3f3438', 2, c - 7, m, a - 3, m + 13); line('#3f3438', 2, c + 6, m + 20, a + w + 2, m + 29);
}
function crate({ x: a, y: b, w, h }) {
  const n = Math.max(1, Math.round(h / w)), s = h / n;
  for (let i = 0; i < n; i++) {
    const o = i % 2 ? 3 : -2, y = b + i * s;
    rr('#7a4a28', a + o, y, w, s, 3); rect('#b57a45', a + o + 4, y + 4, w - 8, s - 8); for (const k of [1, 2]) line('#8f5c33', 2, a + o + 5, y + s * k / 3, a + o + w - 5, y + s * k / 3);
    line('#7a4a28', 5, a + o + 6, y + s - 6, a + o + w - 6, y + 6);
  }
  for (let i = 0; i < 6; i++) ell(['#e8730c', '#d2303c', '#ffb21e'][i % 3], a + 9 + i * 9, b - 3, 6, 5);
}
function garden({ x: a, y: b, w, h }) {          // a whitewashed roof garden on arches over the street
  const base = 11 * T, n = Math.round(w / 100), g = w / n;
  for (let i = 0; i <= n; i++) { const q = a + g * i - (i ? i === n ? 18 : 9 : 0); rect('#cdbcc4', q, b + h - 2, 18, base - b - h + 2); rect('#a996a6', q + 12, b + h - 2, 6, base - b - h + 2); rect('#e9dde0', q - 4, base - 10, 26, 10); rect('#e9dde0', q - 4, b + h, 26, 8); }
  for (let i = 0; i < n; i++) { const q = a + g * (i + .5); x.strokeStyle = '#cdbcc4'; x.lineWidth = 10; x.beginPath(); x.arc(q, b + h + g / 2 - 2, g / 2 - 12, Math.PI * 1.08, Math.PI * 1.92); x.stroke(); }
  rect('#f3e8ea', a - 6, b, w + 12, h); rect('#b9a3b0', a - 6, b + h - 7, w + 12, 7); rect('#fffaf5', a - 6, b, w + 12, 7);
  for (let q = a + 14; q < a + w - 8; q += 34) ell('#d6c5cd', q, b + h * .55, 5, 8);
  for (let q = a + 8, i = 0; q < a + w - 4; q += 24, i++) { const u = sin(game.clock * 1.6 + i) * 1.5; ell('#2f6b4a', q, b - 5, 13, 9); ell('#4c9a5c', q + 4, b - 9, 8, 6); ell(i % 2 ? '#e8557c' : '#ffb21e', q + u, b - 14, 4); ell(i % 2 ? '#ffd0dc' : '#fff0b0', q + 8 + u, b - 9, 3); }
}
function stone(s) {
  ground(s);
  const b = s.y + s.h; rect('#2a182455', s.x, b - 7, s.w, 7);
  for (let q = s.x + 12, i = 0; q < s.x + s.w - 8; q += 22 + rnd(q) * 26, i++) poly('#6b5450', q - 6, b - 1, q + 6, b - 1, q + 1, b + 7 + rnd(q + 1) * 11);
}
function gate({ x: a, y: b, w, h, k }) {          // a plank gate between two posts, as on a village path. It swings back when it opens
  const s = w * (1 - k * .82), n = 5;
  for (let i = 0; i < n; i++) { rr('#6d4526', a + i * s / n, b + 12 + i % 2 * 4, s / n, h - 14 - i % 2 * 4, 3); rr('#a86c3c', a + i * s / n + 1, b + 13 + i % 2 * 4, s / n * .72, h - 18 - i % 2 * 4, 3); }
  for (const y of [b + 34, b + h - 26]) rect('#54331d', a, y, s, 8); line('#54331d', 7 * (1 - k * .5), a + 4, b + h - 24, a + s - 4, b + 38); ell('#ffb21e', a + s * .84, b + h * .55, 4 * (1 - k), 4);
  for (const q of [a - 11, a + w - 3]) { rr('#5b3a35', q, b, 14, h, 4); rr('#8a5c44', q + 2, b + 2, 5, h - 4, 2); ell('#ffb21e', q + 7, b - 3, 8, 6.5); ell('#e8730c', q + 7, b - 3, 3.8); }
}
const looks = { stone, cave: stone, wall: s => rock(s), boulder, crate, garden, roof, serac, moss, door, crust, packed: snow, gate };
export function blocks(see, front) {             // front: the breakable ones, which stand before the rock that hides a cave
  for (const b of game.level.blocks) if ((!b.gone || b.style === 'gate') && b.smash === front && see(b.x, b.w)) looks[b.style](b);
}

const inside = s => s.seen || s.areas.some(a => hit(game.p, a));
export function hollow() {                       // the dark inside of a cave
  const s = game.level.secret;
  for (const a of [...(s?.cave ? s.areas : []), ...(game.level.data.hollows ?? []).map(([q, y, w, h]) => ({ x: q * T, y: y * T, w: w * T, h: h * T }))]) { rect('#2a1a26', a.x, a.y, a.w, a.h); for (let q = a.x + 14; q < a.x + a.w - 10; q += 46) { ell('#ffcf6b12', q, a.y + a.h * .6, 40, 34); poly('#3d2935', q - 9, a.y + a.h, q, a.y + a.h - 14 - rnd(q) * 20, q + 9, a.y + a.h); } }
}
export function cover() {                        // plain rock over the cave until someone gets in
  const s = game.level.secret;
  if (!s?.cave) return;
  s.fade = (s.fade ?? 1) + ((inside(s) ? 0 : 1) - (s.fade ?? 1)) * .12;
  if (s.fade < .02) return;
  x.globalAlpha = s.fade; for (const a of s.areas) (s.style === 'snow' ? snow : rock)(a); x.globalAlpha = 1;
}

export function bees(see) {
  const t = game.clock;
  for (const b of game.level.bees) if (see(b.x, b.w)) {
    const c = b.x + b.w / 2;
    for (const [q, y, r] of [[-12, .56, 24], [16, .7, 19]]) {       // wild combs hanging among the leaves
      const v = b.y + b.h * y; line('#54402f', 5, c + q, v - r - 26, c + q, v - r); x.fillStyle = '#b8741c'; x.beginPath(); x.arc(c + q, v, r, 0, Math.PI); x.lineTo(c + q - r, v - r * .5); x.quadraticCurveTo(c + q, v - r * 1.4, c + q + r, v - r * .5); x.fill();
      ell('#ffcf4a', c + q - r * .25, v - 1, r * .45, r * .5); for (let i = 0; i < 9; i++) ell('#4a2a14', c + q + cos(i * 2.4) * r * .66, v + sin(i * 2.4) * r * .45, 1.8);
    }
    for (let i = 0; i < 54; i++) { const a = t * (1.6 + rnd(i) * 2.2) + i * 1.9, q = c + sin(a) * b.w * (.35 + rnd(i + 3) * .35), v = b.y + b.h * (.2 + rnd(i + 7) * .8) + cos(a * 1.4) * 16; ell('#ffffff88', q, v - 2.6, 3, 1.8); ell(i % 2 ? '#ffb21e' : '#3a1f14', q, v, 3, 2.2); }
  }
}
export function bough(l) {                       // a great branch among the leaves
  const t = game.clock, r = l.x + l.w, y = l.y;
  for (let q = l.x - 6, i = 0; q < r + 16; q += 30, i++) { const w = sin(t * .8 + i + l.x) * 2; ell('#2f5f3a', q + w, y + 25, 27, 16); ell('#3f7a42', q + 9 + w, y + 18, 20, 11); }
  poly('#54402f', l.x - 14, y + 5, l.x, y, r, y, r + 20, y + 7, r, y + 14, l.x, y + 17); line('#8a6a4a', 3, l.x, y + 1.5, r, y + 1.5);
  for (let q = l.x + 16; q < r; q += 44) { x.strokeStyle = '#5f8a3a'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(q, y + 14); x.quadraticCurveTo(q + sin(t + q) * 4, y + 44, q + sin(t + q) * 7, y + 58 + rnd(q) * 26); x.stroke(); }
}
export function balcony(l) {
  rect('#b9a3b0', l.x + 4, l.y + 8, l.w - 8, 8); rr('#f3e8ea', l.x, l.y, l.w, 11, 3); rect('#fffaf5', l.x + 2, l.y + 1, l.w - 4, 3);
  for (const q of [l.x + 14, l.x + l.w - 14]) poly('#cdbcc4', q - 5, l.y + 11, q + 5, l.y + 11, q, l.y + 28);
}

// Pokhara: rice terraces and Devi's Falls.
const at = (a, b, s, f) => { x.save(); x.translate(a, b); x.scale(s, s); f(); x.restore(); };
export const paddy = (a, b, s = 1) => at(a, b, 1, () => {
  rect('#8fd2dc', 0, -3, 170 * s, 4);
  for (let q = 5; q < 168 * s; q += 11) { const w = sin(game.clock * 1.8 + q * .06 + a) * 3; for (const k of [-3, 0, 3]) line(k ? '#7cc04a' : '#b4dc5a', 2, q, 0, q + k + w, -13 - rnd(q + k) * 5); }
});
export const falls = (a, b) => at(a, b, 1, () => { // white water pouring into a slot in the rock
  const t = game.clock, h = 330;
  poly('#5f4a52', -150, 0, -128, -h + 40, -70, -h - 10, 66, -h - 16, 122, -h + 34, 152, 0); poly('#7a6068', -128, -h + 40, -70, -h - 10, -58, 0, -112, 0); poly('#4a3a44', 60, -h - 14, 122, -h + 34, 134, 0, 74, 0);
  for (let i = 0; i < 9; i++) { const q = -126 + i * 31, y = -h + 34 - sin((i + .6) / 9 * Math.PI) * 48; ell('#2c6650', q, y, 25, 16); ell('#58a35c', q + 5, y - 7, 15, 8); }
  poly('#cfeef2', -56, 0, -44, -h, 42, -h, 58, 0); x.globalAlpha = .75;
  for (let i = 0; i < 26; i++) { const q = -44 + rnd(i) * 88, u = (t * (1.1 + rnd(i + 5) * .5) + rnd(i + 9)) % 1, y = -h + u * h; line(i % 3 ? '#ffffff' : '#8fc6d6', 3 + rnd(i) * 3, q, y, q * 1.1, Math.min(-2, y + 46)); }
  for (let i = 0; i < 9; i++) { x.globalAlpha = .5; ell('#ffffff', -70 + i * 18, -4 + sin(t * 5 + i) * 4, 22, 13); } x.globalAlpha = 1;
});
// Mustang: the far cliff that holds the sky cave, and the back wall of the rockfall trail. Paler than the rock you stand on.
export const hermit = (a, b) => at(a, b, 1, () => {
  poly('#d3a283', 0, -652, 40, -700, 130, -724, 250, -716, 344, -690, 378, -640, 360, -300, 396, 200, -30, 200, 14, -260);
  poly('#e6bd97', 40, -700, 130, -724, 250, -716, 344, -690, 330, -672, 200, -696, 60, -680);
  for (const y of [-420, -330, -200, -90]) poly('#c08a6c', 8, y, 190, y + 12, 366, y - 4, 368, y + 20, 190, y + 36, 6, y + 26);
  for (let i = 0; i < 9; i++) line('#a8705622', 8, 30 + i * 38, -390 + rnd(i) * 60, 24 + i * 39, 180);
});
export const nook = (a, b) => rect('#7c4a38', a, b - 112, 400, 116);
// Kathmandu: Dharahara, climbed by its balconies.
export const dharahara = (a, b) => at(a, b, 1, () => {
  const h = 616;
  rect('#cdbcc4', -92, -16, 184, 16); rect('#e9dde0', -80, -28, 160, 13);
  poly('#f7eef0', -62, -28, -40, -h - 60, 40, -h - 60, 62, -28); poly('#d3c2cc', 20, -28, 14, -h - 60, 40, -h - 60, 62, -28);
  for (let i = 1; i < 7; i++) { const y = -28 - i * 92, w = 62 - i * 3.1; rect('#d9a0a8', -w - 2, y, w * 2 + 4, 7); }
  for (let i = 0; i < 6; i++) { const y = -74 - i * 92; rr('#4a2436', -8, y - 26, 16, 34, 8); rr('#ffcf6b', -5, y - 22, 10, 28, 5); }
  rr('#4a2436', -15, -74, 30, 46, 13);
  rect('#e9dde0', -48, -h - 72, 96, 14); x.fillStyle = '#f7eef0'; x.beginPath(); x.arc(0, -h - 72, 38, Math.PI, TAU); x.fill(); poly('#f8c94a', -7, -h - 106, 7, -h - 106, 0, -h - 158);
});
