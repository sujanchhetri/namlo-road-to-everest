// Motifs in the manner of Mithila wall painting, the art of the women of Mithila: flat colours, black double lines, and no empty space. All of them are our own drawings.
import type { Fill, Paint, Pt } from '../types.ts';
import { TAU } from '../config.ts';
import { x, ell, line, rect } from './canvas.ts';
const { sin, cos, PI, floor, ceil, max } = Math;
export const INK = '#1f120f', CREAM = '#fbeed2', RED = '#d6322c', YEL = '#f8ba1c', GRN = '#2f8f4c', BLU = '#2268b4', PINK = '#e85c88', ORG = '#ee7622', LEAF = '#7db53c', TEAL = '#1f9a94';
export const HUES = [RED, YEL, GRN, BLU, PINK, ORG];

export function dbl(fill: Fill, path: Paint, w = 1) {         // a shape with a double line around it
  x.lineJoin = x.lineCap = 'round'; x.beginPath(); path(); x.strokeStyle = INK; x.lineWidth = 7 * w; x.stroke(); x.strokeStyle = CREAM; x.lineWidth = 3.8 * w; x.stroke(); x.fillStyle = fill; x.fill(); x.strokeStyle = INK; x.lineWidth = 1.7 * w; x.stroke();
}
export function one(fill: Fill | null, path: Paint, w = 1.7) { x.lineJoin = x.lineCap = 'round'; x.beginPath(); path(); if (fill) { x.fillStyle = fill; x.fill(); } x.strokeStyle = INK; x.lineWidth = w; x.stroke(); }
export const inside = (path: Paint, draw: Paint) => { x.save(); x.beginPath(); path(); x.clip(); draw(); x.restore(); };
export function hatch(c: Fill, l: number, t: number, r: number, b: number, gap = 4, w = 1, lean = .6) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); for (let q = l - (b - t) * lean; q < r; q += gap) { x.moveTo(q, b); x.lineTo(q + (b - t) * lean, t); } x.stroke(); }
const drop = (r: number, l: number, a = 0) => () => { const c = cos(a), s = sin(a), p = (u: number, v: number): Pt => [u * c - v * s, u * s + v * c]; x.moveTo(0, 0); x.bezierCurveTo(...p(l * .3, -r * 1.3), ...p(l * .8, -r), ...p(l, 0)); x.bezierCurveTo(...p(l * .8, r), ...p(l * .3, r * 1.3), 0, 0); };
export const petal = (fill: Fill, a: number, b: number, turn: number, l: number, r: number, w = 1.4) => { x.save(); x.translate(a, b); one(fill, drop(r, l, turn), w); x.restore(); };
export function rosette(a: number, b: number, r: number, n: number, c1: Fill, c2: Fill, turn = 0, w = 1.3) { x.save(); x.translate(a, b); for (let i = 0; i < n; i++) one(c1, drop(r * .34 * 8 / n + r * .06, r, turn + i / n * TAU), w); one(c2, () => x.arc(0, 0, r * .36, 0, TAU), w); ell(INK, 0, 0, r * .1); x.restore(); }

/* Borders, from l to r with the upper edge on y. They repeat every `step`, so they can go on a strip. */
export function teeth(l: number, r: number, y: number, h: number, step: number, a: Fill, b: Fill) {  // a row of triangles
  rect(b, l, y, r - l, h); x.fillStyle = a; x.beginPath(); for (let q = l; q < r - .1; q += step) { x.moveTo(q, y + h); x.lineTo(q + step / 2, y); x.lineTo(q + step, y + h); } x.fill();
  x.strokeStyle = INK; x.lineWidth = 1.4; x.lineJoin = 'round'; x.beginPath(); for (let q = l; q < r - .1; q += step) { x.moveTo(q, y + h); x.lineTo(q + step / 2, y); x.lineTo(q + step, y + h); } x.stroke(); x.fillStyle = INK; x.beginPath(); for (let q = l + step; q < r + .1; q += step) { x.moveTo(q + 1.5, y + h * .36); x.arc(q, y + h * .36, 1.5, 0, TAU); } x.fill();
}
export const rule = (l: number, r: number, y: number, w = 1.6, c = INK) => rect(c, l, y - w / 2, r - l, w);
export function vine(l: number, r: number, y: number, step: number, h: number, leaf: Fill, bud: Fill) { // a stem that winds, with a leaf in every bend
  x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); for (let q = l; q <= r; q += 3) x.lineTo(q, y + sin((q - l) / step * PI) * h); x.stroke();
  for (let q = l + step / 2, i = 0; q < r; q += step, i++) { const d = i % 2 ? -1 : 1; petal(i % 4 < 2 ? leaf : bud, q, y + d * h * .9, -d * PI / 2, h * 1.7, h * .55, 1.3); petal(leaf, q - 5, y + d * h * .7, -d * PI / 2 - .9 * d, h * 1.1, h * .3, 1.1); petal(leaf, q + 5, y + d * h * .7, -d * PI / 2 + .9 * d, h * 1.1, h * .3, 1.1); }
}

/* Figures. Each faces right around 0,0. */
export function eye(a: number, b: number, r: number, look = .2) { one(CREAM, () => { x.moveTo(a - r * 1.5, b); x.quadraticCurveTo(a, b - r * 1.5, a + r * 1.7, b); x.quadraticCurveTo(a, b + r * 1.4, a - r * 1.5, b); }, r * .32); ell(INK, a + r * look, b - r * .06, r * .56); }
export function fish(l: number, h: number, body = RED, band = YEL, flick = 0) {      // l: half its length, h: half its height
  const shape = () => { x.moveTo(l, 0); x.bezierCurveTo(l * .7, -h * 1.05, -l * .2, -h * 1.25, -l * .62, 0); x.bezierCurveTo(-l * .2, h * 1.25, l * .7, h * 1.05, l, 0); };
  for (const d of [-1, 1]) dbl(band, () => { x.moveTo(-l * .52, 0); x.quadraticCurveTo(-l * .74, d * h * .2, -l * 1.02, d * h * .95 + flick); x.quadraticCurveTo(-l * .8, d * h * .34 + flick * .6, -l * .86 + flick * .1, flick * .7); x.closePath(); }, .8);
  dbl(band, () => { x.moveTo(-l * .22, -h * .78); x.quadraticCurveTo(-l * .06, -h * 1.55, l * .3, -h * 1.25); x.lineTo(l * .3, -h * .7); }, .75); dbl(band, () => { x.moveTo(-l * .1, h * .78); x.quadraticCurveTo(-l * .06, h * 1.4, l * .18, h * 1.2); x.lineTo(l * .22, h * .76); }, .75);
  dbl(body, shape);
  inside(shape, () => {
    x.strokeStyle = INK; x.lineWidth = 1.2; x.beginPath(); const s = max(6, h * .4); for (let i = -9; i < 9; i++) for (let k = -4; k < 5; k++) { const a = i * s + (k & 1) * s / 2, b = k * s * .62; if (a > l * .34) continue; x.moveTo(a + s * .5, b - s * .32); x.arc(a, b - s * .32, s * .5, 0, PI); } x.stroke();
    rect(band, l * .3, -h * 1.3, l * .13, h * 2.6); rect(INK, l * .3 - 1, -h * 1.3, 1.8, h * 2.6); rect(INK, l * .43, -h * 1.3, 1.8, h * 2.6); for (let k = -4; k < 5; k++) ell(INK, l * .37, k * h * .26, 1.3);
  });
  one(null, shape, 1.7); eye(l * .63, -h * .14, h * .27); one(null, () => { x.moveTo(l * .96, h * .1); x.quadraticCurveTo(l * .84, h * .28, l * .74, h * .22); }, 1.4);
}
export function plume(a: number, l: number, k = 0, c = BLU, w = 1) { // one long tail feather from 0,0, with an eye at its end
  const ax = cos(a), ay = sin(a), nx = -ay, ny = ax, ex = ax * l + nx * k, ey = ay * l + ny * k;
  x.lineCap = 'round'; for (const [q, v] of [[INK, 5 * w], [GRN, 2.6 * w]] as const) { x.strokeStyle = q; x.lineWidth = v; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(ax * l * .5 - nx * k * .3, ay * l * .5 - ny * k * .3, ex, ey); x.stroke(); }
  x.strokeStyle = INK; x.lineWidth = 1.1 * w; x.beginPath(); for (let i = 2; i < 7; i++) { const u = i / 8, p = ax * l * u - nx * k * .2 * u, q = ay * l * u - ny * k * .2 * u, f = 5 * w; x.moveTo(p, q); x.lineTo(p + ax * f + nx * f, q + ay * f + ny * f); x.moveTo(p, q); x.lineTo(p + ax * f - nx * f, q + ay * f - ny * f); } x.stroke();
  one(YEL, () => x.ellipse(ex, ey, 9 * w, 7 * w, a, 0, TAU), 1.7 * w); one(c, () => x.ellipse(ex + ax * w, ey + ay * w, 5.4 * w, 4.4 * w, a, 0, TAU), 1.3 * w); ell(INK, ex + ax * 2 * w, ey + ay * 2 * w, 2 * w);
}
export function bird(c = BLU, wing = GRN, { crest = 1, beak = ORG } = {}) {    // a peacock or a parrot without its tail, feet on 0
  for (const q of [-4, 6]) { line(INK, 3, q, -14, q + 1, -1, q + 6, -1); line(INK, 2, q + 1, -1, q - 4, -1); }
  dbl(c, () => { x.moveTo(-20, -26); x.bezierCurveTo(-14, -42, 4, -36, 10, -44); x.bezierCurveTo(16, -52, 8, -58, 12, -66); x.bezierCurveTo(16, -74, 28, -72, 28, -63); x.bezierCurveTo(28, -56, 22, -54, 24, -42); x.bezierCurveTo(26, -24, 14, -10, 0, -11); x.bezierCurveTo(-10, -12, -18, -18, -20, -26); });
  one(beak, () => { x.moveTo(27, -67); x.quadraticCurveTo(37, -65, 36, -58); x.quadraticCurveTo(32, -60, 26, -60); }, 1.5); eye(20, -65, 3.6);
  one(wing, () => { x.moveTo(12, -30); x.quadraticCurveTo(-4, -40, -24, -24); x.quadraticCurveTo(-8, -12, 6, -16); x.quadraticCurveTo(12, -20, 12, -30); }, 1.7); x.strokeStyle = INK; x.lineWidth = 1.2; x.beginPath(); for (let i = 0; i < 4; i++) { x.moveTo(8 - i * 7, -31 + i * 1.6); x.quadraticCurveTo(6 - i * 7, -24, 2 - i * 6, -18); } x.stroke();
  x.strokeStyle = CREAM; x.lineWidth = 1.6; x.beginPath(); for (let i = 0; i < 4; i++) { x.moveTo(13 + i * .6, -50 + i * 5); x.lineTo(21 + i * .4, -48 + i * 5); } x.stroke();
  if (crest) for (let i = -1; i < 2; i++) { line(INK, 1.4, 19, -72, 19 + i * 7, -83 + Math.abs(i) * 2); one(YEL, () => x.arc(19 + i * 7, -84 + Math.abs(i) * 2, 2.6, 0, TAU), 1.2); }
}
export function lotus(k = 1, r = 50, c = PINK, d = RED) {    // seen from the side, on its base at 0,0. k: how far open
  const n = 7; for (const [m, len, col] of [[n, 1, c], [n - 1, .86, CREAM], [n - 2, .74, d]] as const) for (let i = 0; i < m; i++) { const u = m > 1 ? i / (m - 1) * 2 - 1 : 0, o = Math.abs(u) > .5 ? 1 : 0; void o; petal(col, 0, 0, -PI / 2 + u * (.16 + k * 1.2), r * len * (.92 + (1 - Math.abs(u)) * .1), r * .17, 1.7); }
  one(GRN, () => { x.moveTo(-r * .3, 1); x.quadraticCurveTo(0, -r * .26, r * .3, 1); x.quadraticCurveTo(0, r * .2, -r * .3, 1); }, 1.7);
}
export function sun(r: number, k = 1, turn = 0) {        // rings and rays. k: how far the rays are out
  x.save(); x.rotate(turn); const n = 16; for (let i = 0; i < n; i++) petal(i % 2 ? RED : YEL, cos(i / n * TAU) * r * .5, sin(i / n * TAU) * r * .5, i / n * TAU, r * (.12 + .42 * k) * (i % 2 ? 1 : .86), r * .1, 1.6); x.restore();
  dbl(YEL, () => x.arc(0, 0, r * .56, 0, TAU)); one(RED, () => x.arc(0, 0, r * .43, 0, TAU)); rosette(0, 0, r * .38, 10, YEL, ORG, turn * -1.5);
}
export function frond(a: number, b: number, turn: number, l: number, c = GRN, d = LEAF, n = 5) { // a branch with pairs of leaves
  x.save(); x.translate(a, b); x.rotate(turn); line(INK, 3, 0, 0, l, 0); for (let i = 0; i < n; i++) { const q = l * (.2 + i / n * .74), s = l * .3 * (1 - i / n * .4); petal(i % 2 ? c : d, q, 0, -.95, s, s * .26); petal(i % 2 ? d : c, q, 0, .95, s, s * .26); } petal(d, l * .9, 0, 0, l * .3, l * .08); x.restore();
}
export function elephant(c = BLU, cloth = RED, { walk = 0, trunk = 0 } = {}) { // standing, feet on 0, about 120 wide and 92 high. walk: 0 to 1 is one stride
  const leg = (q: number, u: number, far?: number) => { const s = sin((walk + u) * TAU) * 6, up = max(0, cos((walk + u) * TAU)) * 4 * (walk ? 1 : 0); one(far ? '#1b5190' : c, () => { x.moveTo(q - 9, -36); x.lineTo(q - 8 + s, -up); x.lineTo(q + 9 + s, -up); x.lineTo(q + 9, -36); }, 2); for (let i = -1; i < 2; i++) one(CREAM, () => x.arc(q + s + i * 5.4, -up - 2, 2.6, PI, 0), 1.1); rect(YEL, q - 8 + s * .6, -15 - up * .5, 17, 4); rule(q - 8 + s * .6, q + 9 + s * .6, -15 - up * .5, 1.2); rule(q - 8 + s * .6, q + 9 + s * .6, -11 - up * .5, 1.2); };
  leg(-20, .5, 1); leg(32, .1, 1); one(null, () => { x.moveTo(-50, -62); x.quadraticCurveTo(-60, -44, -55, -30); }, 3); petal(RED, -55, -31, PI / 2, 12, 3);
  dbl(c, () => { x.moveTo(-50, -48); x.bezierCurveTo(-52, -84, -10, -82, 12, -80); x.bezierCurveTo(32, -78, 48, -70, 46, -46); x.bezierCurveTo(44, -28, 20, -28, 0, -28); x.bezierCurveTo(-30, -28, -48, -28, -50, -48); });
  leg(-34, 0); leg(18, .6);
  one(cloth, () => { x.moveTo(-26, -80); x.quadraticCurveTo(-4, -86, 14, -80); x.lineTo(18, -44); x.quadraticCurveTo(-6, -38, -30, -44); x.closePath(); }, 2); for (let i = 0; i < 5; i++) one(YEL, () => { x.moveTo(-30 + i * 9.6, -43); x.lineTo(-25 + i * 9.6, -35); x.lineTo(-20.4 + i * 9.6, -42); }, 1.2); rosette(-6, -62, 12, 8, YEL, CREAM);
  dbl(c, () => { x.moveTo(30, -76); x.bezierCurveTo(40, -96, 68, -92, 70, -70); x.bezierCurveTo(71, -58, 73, -44, 74 + trunk * 8, -26 - trunk * 20); x.bezierCurveTo(75 + trunk * 8, -12 - trunk * 30, 86 + trunk * 8, -14 - trunk * 40, 84 + trunk * 6, -22 - trunk * 44); x.lineTo(91 + trunk * 6, -24 - trunk * 46); x.bezierCurveTo(96 + trunk * 6, -4 - trunk * 40, 66 + trunk * 6, -2 - trunk * 24, 63, -24); x.bezierCurveTo(61, -40, 52, -44, 42, -48); });
  one(CREAM, () => { x.moveTo(60, -50); x.quadraticCurveTo(70, -38, 82, -42); x.quadraticCurveTo(72, -46, 66, -56); }, 1.6); one(PINK, () => { x.moveTo(36, -80); x.bezierCurveTo(16, -86, 14, -56, 28, -44); x.bezierCurveTo(40, -46, 46, -66, 36, -80); }, 2); eye(57, -72, 4); for (let i = 0; i < 4; i++) ell(YEL, 48 + i * 5, -86 + i * 1.6, 1.9);
}
export const scale = (s: number, f: Paint) => { x.save(); x.scale(s, s); f(); x.restore(); };
