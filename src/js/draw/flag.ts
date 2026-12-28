// The national flag of Nepal, built from the geometric construction in Schedule 1 of
// Nepal's constitution. Unit = width of the crimson field (AB). y points up here.
import type { Ctx, Picture, Pt } from '../types.ts';
import { TAU, calm } from '../config.ts';
import { x, line, ell } from './canvas.ts';

const CRIMSON = '#dc143c', BLUE = '#003893', WHITE = '#ffffff';
const G = (() => {
  const C = [0, 4 / 3];                       // steps 1-3: hoist points on AC
  const e = 1 / Math.SQRT2, E = [1 - e, e], Gp = [1, e];  // BE = AB on BD, then FG parallel to AB
  const slope = C[1] - Gp[1], hx = 1 / 4;                 // HI, a quarter of the way along
  const J = (C[1] + e) / 2, L = J;                        // J halves CF; L is on HI
  const M = J + (Gp[1] - J) * hx;                         // JG crosses HI
  const MN = (hx + M - 1) / Math.SQRT2, N = M - MN;       // shortest distance from M to BD
  const LN = L - N, MQ = Math.sqrt(LN ** 2 - (L - M) ** 2);
  const a = (2 * LN ** 2 - MN ** 2) / (2 * LN), TT = L - a, TS = Math.sqrt(LN ** 2 - a ** 2);
  return { outline: [[0, 0], [1, 0], E, Gp, C], hx, L, M, N, MN, LN, MQ, T: TT, TS, TM: M - TT, sun: e / 2, border: TT - N, slope };
})();
// Total size with border, in field widths.
const b = G.border, k = Math.hypot(1, G.slope);
const RIGHT = 1 + (b + b * k) / G.slope, TOP = 4 / 3 + b * (G.slope + k);
export const FLAG_RATIO = (TOP + b) / (RIGHT + b);        // 1.219, height over width

const star = (c: Ctx, cx: number, cy: number, n: number, r1: number, r2: number, from: number, to: number) => {        // n triangles between two radii
  c.beginPath();
  for (let i = 0; i <= n * 2; i++) { const a = from + (to - from) * i / (n * 2), r = i % 2 ? r2 : r1; c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); }
  c.closePath(); c.fill();
};
export function paintFlag(c: Ctx, width: number) {
  const s = width / (RIGHT + b);
  c.save(); c.scale(s, -s); c.translate(b, -TOP);
  c.beginPath(); for (const q of G.outline) c.lineTo(...(q as Pt)); c.closePath();
  c.lineJoin = 'miter'; c.miterLimit = 10; c.lineWidth = b * 2; c.strokeStyle = BLUE; c.stroke();
  c.fillStyle = CRIMSON; c.fill();
  c.fillStyle = WHITE;
  // moon: crescent, then eight rays rising from it
  const q = Math.asin((G.L - G.M) / G.LN);
  c.beginPath(); c.arc(G.hx, G.M, G.MQ, Math.PI, TAU); c.arc(G.hx, G.L, G.LN, -q, Math.PI + q, true); c.closePath(); c.fill();
  const w = Math.asin((G.L - G.T) / G.LN);                // the space between crescent and rays is white
  c.beginPath(); c.arc(G.hx, G.L, G.LN, Math.PI + w, TAU - w); c.closePath(); c.fill();
  c.lineWidth = .008; c.lineJoin = 'round'; c.strokeStyle = WHITE; c.stroke();     // hides hairline seams
  star(c, G.hx, G.T, 8, G.TM, G.TS, 0, Math.PI);
  // sun: twelve rays, two of them on the vertical HI
  star(c, G.hx, G.sun, 12, G.MN, G.LN, Math.PI / 2 - TAU / 24, Math.PI / 2 - TAU / 24 + TAU);
  c.restore();
}
const cache = new Map<number, Picture>();
function sprite(w: number) {
  if (!cache.has(w)) { const c = document.createElement('canvas'), z = 4; c.width = Math.ceil(w * z); c.height = Math.ceil(w * FLAG_RATIO * z); paintFlag(c.getContext('2d')!, c.width); cache.set(w, c); }
  return cache.get(w)!;
}
let veil: Picture | undefined;                                         // the flag's outline in plain shade, laid thinly over the folds that turn from the light
function shade() { if (!veil) { const f = sprite(34); veil = document.createElement('canvas'); veil.width = f.width; veil.height = f.height; const g = veil.getContext('2d')!; g.drawImage(f, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#1a0620'; g.fillRect(0, 0, veil.width, veil.height); } return veil; }
// Flag on a pole. up 0 to 1 raises it; the cloth ripples from the hoist outwards.
export function flagpole(px: number, ground: number, poleH: number, w: number, up: number, t: number) {
  const h = w * FLAG_RATIO, img = sprite(w), dim = shade(), top = ground - poleH + 5 + (1 - up) * (poleH - h - 24), n = w > 50 ? 24 : 17, sw = img.width / n, dw = dim.width / n;
  line('#3a1f1e', 4.4, px, ground, px, ground - poleH); line('#8a5a42', 2, px - .4, ground - 2, px - .4, ground - poleH + 1); line('#d9a878', .8, px - .9, ground - 2, px - .9, ground - poleH + 1); ell('#a8741a', px, ground - poleH - 2, 3.8); ell('#ffd968', px - .5, ground - poleH - 2.6, 2.7);
  for (let i = 0; i < n; i++) {
    const f = i / n, a = f * 5.5 - t * 5, y = calm ? 0 : Math.sin(a) * f * w * .055, k = calm ? 0 : Math.cos(a) * (.25 + f * .75) * .3;
    x.drawImage(img, i * sw, 0, sw, img.height, px + 2 + f * w, top + y, w / n + .35, h);
    if (k > .06) { x.globalAlpha = k; x.drawImage(dim, i * dw, 0, dw, dim.height, px + 2 + f * w, top + y, w / n, h); x.globalAlpha = 1; }
  }
}
