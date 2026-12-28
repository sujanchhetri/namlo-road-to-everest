// Canvas, view size and the drawing helpers every sprite uses.
import type { Ctx, Fill, Paint } from '../types.ts';
import { TAU } from '../config.ts';
export const cv = document.getElementById('c') as HTMLCanvasElement;
export let x = cv.getContext('2d')!;               // what every sprite draws on; lit() swaps it for a while
export const view = { W: 0, H: 0, K: 1, dpr: 1, cap: 2, plain: false };
export function resize() {
  const r = document.getElementById('stage')!.getBoundingClientRect();
  view.dpr = Math.min(devicePixelRatio || 1, view.cap);
  cv.width = r.width * view.dpr; cv.height = r.height * view.dpr;
  view.K = Math.max(Math.min(r.height / 440, r.width / 470), .6);
  view.W = r.width / view.K; view.H = r.height / view.K;
}
// Called with the time each frame took. A device that cannot keep up gets fewer pixels, and then no shading on the animals.
let slow = 1 / 60;
export function keepUp(dt: number) {
  if (dt > .1) return;                           // the page was in the background
  slow += (dt - slow) * .02;
  if (slow < .0215 || view.plain) return;        // under about 46 frames a second
  slow = 1 / 60;
  if (view.dpr > 1) { view.cap = Math.max(1, view.dpr - .5); resize(); } else view.plain = true;
}
export const poly = (c: Fill, ...a: number[]) => { x.fillStyle = c; x.beginPath(); for (let i = 0; i < a.length; i += 2) x.lineTo(a[i], a[i + 1]); x.closePath(); x.fill(); };
export const rect = (c: Fill, a: number, b: number, w: number, h: number) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
export const ell = (c: Fill, a: number, b: number, r: number, s = r, t = 0) => { x.fillStyle = c; x.beginPath(); x.ellipse(a, b, r, s, t, 0, TAU); x.fill(); };
export const rr = (c: Fill, a: number, b: number, w: number, h: number, r: number | number[]) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
export const line = (c: Fill, w: number, ...a: number[]) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.beginPath(); for (let i = 0; i < a.length; i += 2) x.lineTo(a[i], a[i + 1]); x.stroke(); };
export const rnd = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5; return v - Math.floor(v); };

// Two-bone limb from joint a to target b. bend 1 puts the knee forward, -1 the elbow back.
export function limb(c: Fill, w: number, ax: number, ay: number, bx: number, by: number, l1: number, l2: number, bend: number, c2: Fill = c) {
  const dx = bx - ax, dy = by - ay, full = Math.hypot(dx, dy) || .01, d = Math.min(full, l1 + l2 - .01), ux = dx / full, uy = dy / full;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)) * bend;
  const kx = ax + ux * a + uy * h, ky = ay + uy * a - ux * h, ex = ax + ux * d, ey = ay + uy * d;
  line(c2, w * .88, kx, ky, ex, ey); line(c, w, ax, ay, kx, ky);
  return [ex, ey];
}
// Foot path for one stride. t runs 0 to 1: planted going back, then lifted forward.
export function stride(t: number, reach: number, lift: number): [x: number, y: number, turn: number] {
  t -= Math.floor(t);
  if (t < .45) return [reach * (1 - t / .45 * 2), 0, 0];
  const s = (t - .45) / .55, e = s * s * (3 - 2 * s);
  return [reach * (e * 2 - 1), -Math.sin(s * Math.PI) * lift, (1 - s) * .9 - s * .25];
}

// Tapered limb between two joints, rounded at both ends.
export function taper(c: Fill, ax: number, ay: number, bx: number, by: number, ra: number, rb: number) {
  const a = Math.atan2(by - ay, bx - ax);
  x.fillStyle = c; x.beginPath(); x.arc(ax, ay, ra, a + Math.PI / 2, a - Math.PI / 2); x.arc(bx, by, rb, a - Math.PI / 2, a + Math.PI / 2); x.closePath(); x.fill();
}
// Where the middle joint of a two-bone limb goes. bend 1 puts the knee forward, -1 the elbow back.
export function joint(ax: number, ay: number, bx: number, by: number, l1: number, l2: number, bend: number): [kx: number, ky: number, ex: number, ey: number] {
  const dx = bx - ax, dy = by - ay, full = Math.hypot(dx, dy) || .01, d = Math.min(full, l1 + l2 - .01), ux = dx / full, uy = dy / full;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)) * bend;
  return [ax + ux * a + uy * h, ay + uy * a - ux * h, ax + ux * d, ay + uy * d];
}
export const grad = (ax: number, ay: number, bx: number, by: number, ...c: string[]) => { const g = x.createLinearGradient(ax, ay, bx, by); c.forEach((v, i) => g.addColorStop(i / (c.length - 1), v)); return g; };

export function onto(c: Ctx, paint: Paint) { const main = x; x = c; c.save(); try { paint(); } finally { c.restore(); x = main; } }          // draws on another canvas for a while

// Draws a sprite on a spare canvas, then lights it from above and shades it below, so flat shapes look round.
const spare = document.createElement('canvas'), sx = spare.getContext('2d')!;
export function lit(a: number, b: number, w: number, h: number, paint: Paint, dark = .34) {
  if (view.plain) return paint();
  const main = x, k = view.dpr * view.K, pw = Math.ceil(w * k), ph = Math.ceil(h * k);
  if (spare.width < pw || spare.height < ph) { spare.width = Math.max(spare.width, pw); spare.height = Math.max(spare.height, ph); }
  sx.setTransform(1, 0, 0, 1, 0, 0); sx.globalAlpha = 1; sx.globalCompositeOperation = 'source-over'; sx.clearRect(0, 0, pw, ph);
  sx.setTransform(k, 0, 0, k, -a * k, -b * k); x = sx;
  try { paint(); } finally { x = main; }
  sx.setTransform(1, 0, 0, 1, 0, 0); sx.globalAlpha = 1; sx.globalCompositeOperation = 'source-atop';
  const g = sx.createLinearGradient(pw * .56, ph * .1, pw * .44, ph);
  g.addColorStop(0, '#fff4d84a'); g.addColorStop(.42, '#fff4d800'); g.addColorStop(.55, '#24102e00'); g.addColorStop(1, `rgba(36,16,46,${dark})`);
  sx.fillStyle = g; sx.fillRect(0, 0, pw, ph);
  main.drawImage(spare, 0, 0, pw, ph, a, b, pw / k, ph / k);
}
