// Posts, planks, rope and dry stone: the parts that ledges, towers, poles and seats are built from. All of it is painted into pictures by stamp.js.
import type { Fill } from '../types.ts';
import { x, rect, ell, rr, line, rnd, grad } from './canvas.ts';
const { floor, sin, abs } = Math;
export const WOODS: Record<string, string[]> = { sal: ['#3a2118', '#7a4c30', '#b98452'], bamboo: ['#5d5a24', '#a89a48', '#e6d790'], old: ['#33241f', '#6d5243', '#a88a70'] };

export function post(a: number, top: number, foot: number, w: number, kind = 'sal', lean = 0) {   // a round pole. lean: how far its foot stands from its head
  const [d, m, l] = WOODS[kind]; x.save(); x.transform(1, 0, lean / (foot - top), 1, a - top * lean / (foot - top), 0);
  rect(grad(-w / 2, 0, w / 2, 0, d, m, l, m), -w / 2, top, w, foot - top);
  if (kind === 'bamboo') for (let y = top + 16, i = 0; y < foot - 4; y += 24 + rnd(i++ + a) * 6) { rect('#4a441c', -w / 2 - .8, y, w + 1.6, 1.6); rect('#f4ebb0aa', -w / 2 - .4, y + 1.6, w + .8, 1.2); }
  else { x.strokeStyle = d + '99'; x.lineWidth = .8; x.beginPath(); for (let i = 0; i < (foot - top) / 13; i++) { const q = (rnd(i + a) - .5) * w * .7, y = top + rnd(i + 9) * (foot - top - 14); x.moveTo(q, y); x.quadraticCurveTo(q + 1, y + 7, q, y + 14); } x.stroke(); }
  x.restore();
}
export function lash(a: number, y: number, w: number) {                  // rope wound around a joint
  for (let i = 0; i < 4; i++) { line('#5c4426', 2.6, a - w / 2 - 1, y + i * 2.5, a + w / 2 + 1, y + 1.2 + i * 2.5); line('#e0c288', 1.3, a - w / 2 - .6, y - .3 + i * 2.5, a + w / 2 + .6, y + .8 + i * 2.5); }
  line('#c9a868', 1.5, a + w / 2, y + 8, a + w / 2 + 3, y + 14);
}
export function plank(a: number, y: number, w: number, h: number, kind = 'sal', seed = 0) {   // seen from the side, with light on its upper edge
  const [d, m, l] = WOODS[kind]; rr(d, a, y, w, h, 2.5); rr(grad(0, y, 0, y + h, l, m), a + .6, y, w - 1.2, h - 1.6, 2); rect('#ffe6b4b0', a + 2, y + .6, w - 4, 1.5);
  x.strokeStyle = d + '88'; x.lineWidth = .8; x.beginPath(); for (let i = 0; i < w / 15; i++) { const q = a + 5 + rnd(i + seed) * (w - 24), v = y + h * (.35 + rnd(i + seed + 4) * .5); x.moveTo(q, v); x.quadraticCurveTo(q + 8, v + rnd(i) * 2 - 1, q + 17, v); } x.stroke();
  for (let i = 0; i < w / 60; i++) ell(d + 'aa', a + 12 + rnd(i + seed + 7) * (w - 24), y + h * .55, 2, 1.1);
}
export function stones(a: number, y: number, w: number, h: number, tones: string[], seed = 0, size = 13) {   // dry stone walling
  rect('#241c26', a, y, w, h); const rows = Math.max(1, Math.round(h / (size * .6))), t = h / rows;
  for (let r = 0; r < rows; r++) for (let q = a, i = 0; q < a + w - 1;) { let s = size * (.65 + rnd(r * 31 + i + seed) * .9); if (a + w - q - s < size * .5) s = a + w - q; const c = tones[floor(rnd(r * 17 + i * 3 + seed) * tones.length)]; rr(c, q + .5, y + r * t + .5, s - 1, t - 1, 2.4); rect('#fff4dc50', q + 2, y + r * t + 1, s - 4, 1.1); rect('#1c102440', q + 1.5, y + r * t + t - 2.4, s - 3, 1.6); q += s; i++; }
}
export function tuft(a: number, y: number, n = 6, h = 8, c = ['#3f7a34', '#8fbf4a'], seed = 0) {   // a few blades at the foot of something
  for (let i = 0; i < n; i++) { const q = a + (i - n / 2) * 2.2, e = (i - n / 2) * 1.5 + rnd(i + seed) * 3 - 1.5; x.strokeStyle = c[i % c.length]; x.lineWidth = 1.6; x.lineCap = 'round'; x.beginPath(); x.moveTo(q, y); x.quadraticCurveTo(q, y - h * .6, q + e, y - h * (.6 + rnd(i + seed + 2) * .5)); x.stroke(); }
}
export const rope = (c: Fill, w: number, ...p: number[]) => { line('#3a2a20', w + 1.4, ...p); line(c, w, ...p); };
// A roof of small clay tiles (jhingati) between an upper edge and a lower one. tones: [gap, tile, lit tile]
export function tiles(l: number, r: number, y: number, L: number, R: number, Y: number, tones = ['#3a1a24', '#8a4238', '#b8644c'], row = 5) {
  const n = Math.max(2, Math.round((Y - y) / row)), [gap, c, lit] = tones;
  x.fillStyle = gap; x.beginPath(); x.moveTo(l, y); x.lineTo(r, y); x.lineTo(R, Y); x.lineTo(L, Y); x.fill();
  for (let k = 0; k < n; k++) {
    const u = k / n, v = (k + 1) / n, a = l + (L - l) * v, b = r + (R - r) * v, top = y + (Y - y) * u, h = (Y - y) / n, m = Math.max(3, Math.round((b - a) / 6.4)), w = (b - a) / m;
    for (let i = 0; i < m; i++) { rr(rnd(i * 3 + k * 11) > .72 ? lit : c, a + i * w + .4 + (k % 2 ? 0 : .3), top, w - .9, h + .5, [0, 0, 2.4, 2.4]); }
    x.fillStyle = '#ffd8b022'; x.fillRect(a, top, b - a, h * .4);
  }
}
