// Canvas, view size and the drawing helpers every sprite uses.
import { TAU } from '../config.js';
export const cv = document.getElementById('c'), x = cv.getContext('2d');
export const view = { W: 0, H: 0, K: 1, dpr: 1 };
export function resize() {
  const r = document.getElementById('stage').getBoundingClientRect();
  view.dpr = Math.min(devicePixelRatio || 1, 2);
  cv.width = r.width * view.dpr; cv.height = r.height * view.dpr;
  view.K = Math.max(Math.min(r.height / 440, r.width / 470), .6);
  view.W = r.width / view.K; view.H = r.height / view.K;
}
export const poly = (c, ...a) => { x.fillStyle = c; x.beginPath(); for (let i = 0; i < a.length; i += 2) x.lineTo(a[i], a[i + 1]); x.closePath(); x.fill(); };
export const rect = (c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
export const ell = (c, a, b, r, s = r, t = 0) => { x.fillStyle = c; x.beginPath(); x.ellipse(a, b, r, s, t, 0, TAU); x.fill(); };
export const rr = (c, a, b, w, h, r) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
export const line = (c, w, ...a) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.beginPath(); for (let i = 0; i < a.length; i += 2) x.lineTo(a[i], a[i + 1]); x.stroke(); };
export const rnd = n => { const v = Math.sin(n * 127.1) * 43758.5; return v - Math.floor(v); };

// Two-bone limb from joint a to target b. bend 1 puts the knee forward, -1 the elbow back.
export function limb(c, w, ax, ay, bx, by, l1, l2, bend, c2 = c) {
  const dx = bx - ax, dy = by - ay, full = Math.hypot(dx, dy) || .01, d = Math.min(full, l1 + l2 - .01), ux = dx / full, uy = dy / full;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)) * bend;
  const kx = ax + ux * a + uy * h, ky = ay + uy * a - ux * h, ex = ax + ux * d, ey = ay + uy * d;
  line(c2, w * .88, kx, ky, ex, ey); line(c, w, ax, ay, kx, ky);
  return [ex, ey];
}
// Foot path for one stride. t runs 0 to 1: planted going back, then lifted forward.
export function stride(t, reach, lift) {
  t -= Math.floor(t);
  if (t < .45) return [reach * (1 - t / .45 * 2), 0, 0];
  const s = (t - .45) / .55, e = s * s * (3 - 2 * s);
  return [reach * (e * 2 - 1), -Math.sin(s * Math.PI) * lift, (1 - s) * .9 - s * .25];
}
