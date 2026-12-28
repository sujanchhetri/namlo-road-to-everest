// The sarus crane, for the great Saras, for the ones that carry you and for those that only stand in the water. Drawn facing right, feet at 0,0, about 130 tall.
import type { Fill } from '../types.ts';
import { TAU } from '../config.ts';
import { x, view, ell, line, poly, grad } from './canvas.ts';
import { hairs, eye } from './figure.ts';
const { sin, cos, PI } = Math;
type Neck = number[];
export type CranePose = { neck?: string | Neck; open?: number; flap?: number; legs?: string; gait?: number; off?: number | boolean; tilt?: number; seat?: number | boolean };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

function feathers(open: number, up: number, far: boolean) {               // one wing, hinged at 0,0. open: 0 to 1. up: -1 pressed down, 1 raised
  const n = 9, base = -PI / 2 - .25 - up * .1;
  for (let i = n; i >= 0; i--) {                 // long fingers with dark tips, spread like a fan
    const u = i / n, a = base - (up > 0 ? .05 : .5) + (u - .25) * -1.25 * open + (1 - up) * -.42 * (1 - u * .6), l = mix(34, 84 - u * 26, open);
    const c = cos(a), s = sin(a), w = 6.4;
    x.fillStyle = far ? '#7f8896' : i < 4 ? '#5c6472' : i % 2 ? '#aab2bf' : '#bcc4cf'; x.beginPath(); x.ellipse(c * l * .56, s * l * .56, l * .5, w, a, 0, TAU); x.fill();
  }
  for (let i = 5; i >= 0; i--) { const u = i / 5, a = base - (up > 0 ? .05 : .4) - u * 1.15 * open + (1 - up) * -.36, l = mix(22, 46 - u * 10, open); x.fillStyle = far ? '#98a1ae' : i % 2 ? '#d3d9e1' : '#e4e8ed'; x.beginPath(); x.ellipse(cos(a) * l * .5, sin(a) * l * .5, l * .52, 7.4, a, 0, TAU); x.fill(); }
}
const wing = (t: number, open: number, up: number, far: boolean) => { x.save(); x.translate(far ? 6 : 2, -76); if (far) x.scale(.92, .94); feathers(open, up, far); x.restore(); };

/* pose: { neck: 'up', 'long' (in flight), 'back', 'down' (in the mud), 'bow' or 'call', open: how far the wings are spread, flap: seconds for the beat or a fixed height, legs: 'stand', 'walk', 'bent', 'fly' or 'one', gait, off: dizzy } */
const NECKS: Record<string, Neck> = {                                  // [bend x, y, bend x, y, head x, y, turn of the head]
  up: [42, -92, 20, -112, 33, -128, .06], long: [44, -84, 58, -88, 78, -92, .04], back: [44, -98, -8, -112, 8, -130, -.12], down: [56, -94, 74, -62, 74, -36, 1.2], bow: [52, -84, 60, -62, 58, -40, .95], call: [34, -98, 30, -118, 34, -138, -1.05], feed: [50, -80, 60, -44, 62, -16, 1.1],
};
export function crane(t: number, { neck = 'up', open = 0, flap = .5, legs = 'stand', gait = 0, off, tilt = 0, seat }: CranePose = {}) {
  const br = sin(t * 2.2) * .7, q = typeof neck === 'string' ? NECKS[neck] : neck, LEG = ['#8a3f46', '#d0757a'];
  const leg = (c: Fill, a: number, kx: number, ky: number, fx: number, fy: number, w = 3.4) => { line(c, w, a, -52, kx, ky, fx, fy); ell(c, kx, ky, 2.7, 2.7); if (legs !== 'fly') { line(c, 2, fx - 6, fy + 1, fx, fy - 1, fx + 10, fy + 1); line(c, 2, fx, fy - 1, fx + 7, fy - 2); } else line(c, 2, fx, fy, fx - 9, fy + 2, fx - 14, fy); };
  const both = (f: (c: string, far: number) => void) => { f(LEG[0], 1); f(LEG[1], 0); };
  if (legs === 'fly') both((c, far) => leg(c, -8 + far * 4, -36, -50 - far * 3, -66, -44 - far * 3));
  else if (legs === 'walk') both((c, far) => { const u = gait * TAU + far * PI, l = Math.max(0, cos(u)) * 9, s = sin(u) * 13; leg(c, far * 6 - 2, far * 6 - 5 + s * .5, -29 - l * .6, far * 6 - 2 + s, -1 - l); });
  else if (legs === 'one') { leg(LEG[1], 2, 0, -28, 2, -1); leg(LEG[0], 6, 22, -44, 9, -30); }
  else if (legs === 'bent') both((c, far) => leg(c, far * 8 - 3, far * 8 - 18, -24, far * 9 - 3, -1));
  else both((c, far) => leg(c, far * 8 - 3, far * 8 - 6, -27, far * 8 - 3, -1));
  x.save(); const low = legs === 'bent' ? 15 : 0; x.translate(0, low + br * .4); if (tilt) { x.translate(0, -62); x.rotate(tilt); x.translate(0, 62); }
  const up = flap > 0 && flap < .49 ? sin(t / flap * TAU) : flap > .9 ? 1 : 0;
  if (open > .05) wing(t, open, up, true);
  x.fillStyle = grad(0, -86, 0, -42, '#dfe4ea', '#b4bcc8', '#7f8896'); x.beginPath(); x.moveTo(30, -76); x.bezierCurveTo(20, -92, -8, -84, -34, -64); x.quadraticCurveTo(-46, -54, -50, -46); x.quadraticCurveTo(-30, -46, -16, -45); x.bezierCurveTo(6, -40, 30, -50, 30, -76); x.fill();   // the body, high in front
  hairs('#8a93a180', 1.3, -8, -58, -16, -54, 0, -54, -8, -50, 8, -58, 0, -53, 12, -66, 5, -61, -18, -60, -26, -56);
  if (open < .5) {                               // folded wing, and the long plumes that hang over the tail
    x.fillStyle = grad(20, -80, -40, -50, '#eef1f4', '#c0c7d1', '#97a0ae'); x.beginPath(); x.moveTo(20, -76); x.quadraticCurveTo(-4, -86, -32, -64); x.quadraticCurveTo(-52, -52, -54, -34); x.quadraticCurveTo(-34, -48, -12, -50); x.quadraticCurveTo(12, -54, 20, -76); x.fill();
    for (let i = 0; i < 5; i++) { x.strokeStyle = i % 2 ? '#6d7584' : '#4f5766'; x.lineWidth = 2.2; x.lineCap = 'round'; x.beginPath(); x.moveTo(-28 + i * 2, -58 + i * 2); x.quadraticCurveTo(-46 - i * 2, -52 + i * 2, -52 - i, -30 + i * 2.4 + sin(t * 1.4 + i) * 1.4); x.stroke(); }
    for (let i = 0; i < 4; i++) { x.strokeStyle = '#8a93a190'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(12 - i * 9, -72 + i * 2); x.quadraticCurveTo(-6 - i * 9, -68 + i * 3, -20 - i * 7, -58 + i * 2.4); x.stroke(); }
  }
  // the neck: grey, then a pale collar, then bare red skin up to the crown
  const N = 8, [ax, ay, bx, by, hx, hy, turn] = q, pt = (u: number) => { const v = 1 - u; return [v * v * v * 22 + 3 * v * v * u * ax + 3 * v * u * u * bx + u * u * u * hx, v * v * v * -72 + 3 * v * v * u * ay + 3 * v * u * u * by + u * u * u * hy]; };
  const run = (a: number, b: number, c: Fill, w0: number, w1: number) => { let p = pt(a); const n = b - a > .5 ? N : 4; for (let i = 1; i <= n; i++) { const e = pt(a + (b - a) * i / n); line(c, mix(w0, w1, i / n), p[0], p[1], e[0], e[1]); p = e; } };
  run(0, .62, '#8f98a6', 15, 8.4); run(0, .62, '#cfd6de', 12.6, 6.6); run(.56, .68, '#f4f6f8', 7.6, 7); run(.66, 1, '#8c1f2c', 7.8, 7.4); run(.66, 1, '#d2303c', 6, 5.8);
  x.save(); x.translate(hx, hy); x.rotate(turn);
  const open_ = neck === 'call' ? 2.6 : 0;
  poly('#7d8068', 6, -3.4, 33, -.4 - open_, 6, 1.4); poly('#a5a888', 6, -3.4, 33, -.4 - open_, 8, -1); poly('#6a6d58', 6, .6, 32, .6 + open_, 6, 3.6);
  ell('#8c1f2c', 1, 0, 8.6, 6.8, .1); ell('#d8343f', .6, .2, 7.6, 5.8, .1); x.fillStyle = '#c9cdbc'; x.beginPath(); x.moveTo(8, -3); x.quadraticCurveTo(3, -8.4, -5, -4.4); x.quadraticCurveTo(1, -3.6, 8, -3); x.fill(); ell('#d9dde2', -4, 1.4, 2.6, 2);
  if (off) eye(3.4, -.6, 2.3, { cross: '#2a0a12' }); else { ell('#f29a2e', 3.4, -.8, 2.2); ell('#1a0d14', 3.8, -.8, 1.15); ell('#fff', 4.2, -1.3, .5); }
  x.restore();
  if (seat) { x.fillStyle = '#b02a38'; x.beginPath(); x.moveTo(16, -84); x.quadraticCurveTo(-4, -88, -22, -74); x.lineTo(-20, -64); x.quadraticCurveTo(-2, -76, 15, -73); x.fill(); hairs('#ffb21e', 1.8, -19, -70, -19, -66, -13, -73, -13, -69, -6, -77, -6, -73, 2, -80, 2, -75, 10, -80, 10, -75); }   // a red cloth on the ones that carry
  if (open > .05) wing(t, open, up, false);
  x.restore();
}
