// Monkeys, buffalo, boar, crocodiles, pigeons, tempos, blue sheep, vultures, chained dogs, yaks, fruit and rocks.
import type { Fill, Foe, Pt, See } from '../types.ts';
import { TAU, ease } from '../config.ts';
import { game } from '../state.ts';
import { feather, snowball } from './rara.ts';
import { tumble } from './west.ts';
import * as K from './janakpur-foes.ts';
import { x, view, poly, ell, rect, line, limb, stride } from './canvas.ts';
import { plain } from './plain-foes.ts';
import { blob, hairs, curve, eye, stars, shaded } from './figure.ts';
import { dozing } from './night.ts';
const { sin, cos } = Math;
const seldom = (t: number, every: number, last: number) => { const q = t % every; return q < last ? sin(q / last * Math.PI) : 0; };       // 0, and now and then up to 1 and back: a flick of an ear, a look round

function monkey(f: Foe & { hx?: number; hy?: number }) {                              // a rhesus macaque: sandy fur, pink face
  const t = game.clock, moving = !f.throws && f.rest <= 0 && !f.out, g = f.gait / 44;
  x.save(); x.translate(f.x + 14, f.y + 30);
  if (f.out) { x.translate(0, -14); x.rotate(f.spin * f.d); x.translate(0, 14); }
  x.scale(f.d, 1);
  const b = moving ? sin(g * TAU * 2) * 1.8 : sin(t * 3) * .5, sit = !moving && !f.out, wv = sin(t * 4) * 3;
  x.strokeStyle = '#8a5a38'; x.lineWidth = 3.6; x.lineCap = 'round'; x.beginPath(); x.moveTo(-10, -9 + b); x.bezierCurveTo(-22, -6, -24, -20 + wv, -17, -26 + wv); x.quadraticCurveTo(-12, -30 + wv, -11, -25 + wv); x.stroke();
  const leg = (c: string, ax: number, ay: number, ph: number, bend: number) => { const s = stride(ph, 7.5, 5), e = limb(c, 4.8, ax, ay, ax + s[0], s[1] - 1.5, 6, 6.4, bend, c); ell('#5e3a26', e[0] + 1.4, e[1] + .2, 2.9, 1.7); };
  if (moving) { leg('#74472c', 7, -11 + b, g + .1, -1); leg('#74472c', -6, -11 + b, g + .6, 1); }
  if (sit) { ell('#8a5a38', -3, -6, 9, 6.4); line('#74472c', 4.6, -2, -3, 7, -1.4); ell('#5e3a26', 8, -1.4, 3, 1.7); }                     // haunches
  x.save(); if (sit) { x.translate(-1, -10); x.rotate(-.75); x.translate(1, 10); }
  blob('#a87448', -14, -16 + b, -8, -23 + b, 3, -22 + b, 14, -21 + b, 14, -9 + b, 6, -5 + b, -6, -5 + b, -15, -7 + b); ell('#dcb68a', 3, -9.6 + b, 7.5, 4);
  hairs('#956238', 1, -11, -17 + b, -13.6, -14.6 + b, -7, -19.6 + b, -9.8, -17 + b, -2, -20.4 + b, -5, -18 + b, -9, -11 + b, -11.4, -8.6 + b); x.restore();
  if (moving) { leg('#8a5a38', 6, -11 + b, g + .6, -1); leg('#8a5a38', -7, -11 + b, g + .1, 1); }
  const look = sit && !f.throws ? seldom(t + f.a, 3.7, .9) * 1.6 : 0, hx = (sit ? 5 : 11) - look, hy = (sit ? -25 : -20) + b;
  ell('#a87448', hx - 7.5, hy - 1.6, 3.5); ell('#e8a08a', hx - 7.3, hy - 1.6, 1.9);
  blob('#a87448', hx - 9, hy - 8, hx, hy - 12, hx + 9, hy - 8, hx + 9, hy + 5, hx + 3, hy + 10, hx - 6, hy + 9, hx - 11, hy + 3); hairs('#c8966a', 1.1, hx - 4, hy - 8.4, hx - 1, hy - 7, hx, hy - 9.2, hx + 3, hy - 7.4, hx - 7.4, hy + 5, hx - 9.4, hy + 7, hx - 5, hy + 7, hx - 6.4, hy + 9.4);
  blob('#f0a492', hx - 2, hy - 7, hx + 4, hy - 5.4, hx + 9, hy - 7, hx + 9.4, hy, hx + 8.6, hy + 7, hx + 2, hy + 9, hx - 3, hy + 4); ell('#f8bcaa', hx + 5.2, hy + 3.6, 4, 3.1);
  const blink = (t + f.a) % 2.7 < .1; for (const e of [.8, 6]) eye(hx + e, hy - 1.4, 1.9, { c: '#fff6e8', cross: f.out && '#2c1620', blink });
  line('#7a452c', 1.8, hx - 1.8, hy - 5, hx + 2, hy - 4.2); line('#7a452c', 1.8, hx + 4.6, hy - 4.2, hx + 7.6, hy - 4.8); ell('#8a3d34', hx + 5, hy + 1.9, .7, .5); ell('#8a3d34', hx + 7, hy + 1.9, .7, .5);
  if (f.throws && f.t < .6 || f.out) ell('#7a2430', hx + 5, hy + 5, 2.4, 1.8); else curve('#8a3d34', 1.2, hx + 2.4, hy + 4.4, hx + 5, hy + 6.4, hx + 8, hy + 4.2);
  if (f.throws) { // wind up, then follow through
    const w = f.t > 1.75 ? 1 : f.t < .6 ? -1 : 0, hxx = w > 0 ? 17 : w < 0 ? -4 : 9, hyy = w > 0 ? -17 : w < 0 ? -36 : -10;
    f.hx = (f.hx ?? hxx) + (hxx - (f.hx ?? hxx)) * .3; f.hy = (f.hy ?? hyy) + (hyy - (f.hy ?? hyy)) * .3;
    const h = limb('#8a5a38', 4.4, 2, -16, f.hx, f.hy, 10, 10, -1); if (w < 0) { ell('#7da33a', h[0], h[1] - 4, 5.5); ell('#b5d45e', h[0] - 1.5, h[1] - 5.5, 2); }
  } else if (sit) limb('#8a5a38', 4.4, 1, -15, 0 + sin(t * 22) * 2, -21, 7, 7, 1);
  x.restore();
}

function buffalo(f: Foe) {                             // a water buffalo: slate hide, and flat horns that sweep back
  const t = game.clock, ch = f.s === 'charge', g = f.gait / 92, up = f.s === 'warn';
  const want = f.s === 'graze' ? 11 + sin(t * 2) * 2 : up ? 3 + sin(t * 26) * 1.5 : ch ? 7 : 4;
  f.look += (want - f.look) * ease(1 / 60, 9);
  const b = ch ? -Math.abs(sin(g * TAU)) * 3.4 : sin(t * 1.8) * .5, tilt = ch ? sin(g * TAU) * .06 : 0;
  x.save(); x.translate(f.x + 31, f.y + 40); ell('#3a103033', 0, 1, 34, 3.5); x.scale(f.d, 1);
  const paw = up ? Math.max(0, sin(t * 16)) : 0;
  const leg = (c: Fill, ax: number, ph: number, bend: number, p = 0) => { const s = ch ? stride(ph, 13, 9) : [p ? -p * 9 : 0, p ? -p * 4 : 0]; const e = limb(c, 7.4, ax, -19 + b, ax + s[0], s[1] - 3, 9, 9, bend); line('#17121f', 6, e[0] - .5, e[1] + 1, e[0] + 1.5, e[1] + 1); };
  leg('#2a2433', -15, g + .55, -1); leg('#2a2433', 19, g + .1, 1);
  x.rotate(tilt);
  const tw = sin(t * 3 + f.a) * 5 + (ch ? -8 : 0), tx = -36 - (ch ? 9 : 0); curve('#2d2736', 3, -30, -29 + b, -39, -26 + b, tx, -13 + b + tw * .4); ell('#17121f', tx, -10 + b + tw * .4, 2.6, 4.4);
  blob('#4a4152', -34, -38 + b, -22, -41 + b, -4, -37 + b, 14, -45 + b, 30, -40 + b, 35, -26 + b, 24, -12 + b, 2, -8 + b, -20, -10 + b, -36, -17 + b);
  blob('#665a70', -30, -36 + b, -14, -38 + b, 4, -36 + b, 18, -40 + b, 22, -35 + b, 0, -31 + b, -22, -30 + b); ell('#3d3546', 20, -22 + b, 8, 9, .2); ell('#544a5d', -23, -24 + b, 8, 9, -.2);          // light on the back, shoulder and hip
  hairs('#3f374a', 1.1, 2, -20 + b, 5, -14 + b, -4, -20 + b, -2, -14 + b, 8, -20 + b, 11, -15 + b);
  x.rotate(-tilt);
  leg('#3a3344', -21, g, -1); leg('#3a3344', 12, g + .65, 1, paw);
  x.translate(31, -31 + b + f.look); x.rotate((f.look - 4) * .035);
  line('#4a4152', 14, -12, -1 - f.look * .3, -2, 0); blob('#4a4152', -12, -9, 2, -13, 12, -7, 18, 2, 15, 11, 4, 11, -8, 9, -14, 2); ell('#83748a', 9.4, 5, 6.6, 5.6); ell('#2d2736', 13, 3.6, 1.4); ell('#2d2736', 9.6, 3, 1.1); line('#5d4f63', 1.4, 7, 9, 13, 8.4);
  if (f.s === 'graze') { const m = sin(t * 7) * 1.2; line('#3f7a3a', 1.8, 10, 10, 14 + m, 14); line('#5fa04a', 1.4, 10, 10, 8 + m, 14.6); }
  const ear = seldom(t + f.a, 2.3, .4) * 5; blob('#3a3344', -4, -4, -12, -6 - ear, -19, 0 - ear, -14, 4 - ear * .4, -6, 1);
  for (const [c, k] of [['#8d7d6c', 0], ['#d8c9b4', 1]] as const) { x.fillStyle = c; x.beginPath(); x.moveTo(2, -11 + k); x.bezierCurveTo(-8, -16 + k * 1.6, -23, -12 + k, -25, -25); x.bezierCurveTo(-29, -9 + k, -14, -3 - k * 2.4, -2, -5 - k * 1.6); x.closePath(); x.fill(); }     // the horn, lit along the top
  hairs('#8d7d6c', 1, -8, -12, -8.6, -7.4, -13, -11.6, -14.6, -7.6, -18, -12, -20, -9);
  if (f.s === 'dizzy') { eye(4, -3, 2.6, { cross: '#17121f' }); stars(0, -24, 17); }
  else eye(4, -3, 2.7, { c: f.s === 'graze' ? '#fff' : '#ffcf4a', blink: f.s === 'graze' && (t + f.a) % 3.3 < .13, brow: f.s !== 'graze' && '#17121f' });
  if (ch || up) { const s = (t * 3) % 1; x.globalAlpha = .7 * (1 - s); ell('#fff', 18 + s * 14, 6 - s * 4, 3 + s * 5, 2 + s * 4); x.globalAlpha = 1; }
  x.restore();
}
function boar(f: Foe) {
  const t = game.clock, ch = f.s === 'charge', up = f.s === 'warn', g = f.gait / 62, b = ch ? -Math.abs(sin(g * TAU)) * 3 : sin(t * 2) * .4, low = f.s === 'graze' ? 6 + sin(t * 6) : up ? 4 : 2;
  x.save(); x.translate(f.x + 23, f.y + 30);
  if (f.out) { x.translate(0, -14); x.rotate(f.spin * f.d); x.translate(0, 14); } else ell('#3a103033', 0, 1, 24, 3);
  x.scale(f.d, 1);
  const paw = up ? Math.max(0, sin(t * 20)) : 0;
  const leg = (c: Fill, ax: number, ph: number, bend: number, p = 0) => { const s = ch ? stride(ph, 9, 6) : [-p * 6, -p * 3]; const e = limb(c, 5, ax, -11 + b, ax + s[0], s[1] - 2, 5.6, 5.6, bend); ell('#1d1512', e[0] + .6, e[1] + .6, 2.8, 2); };
  leg('#33251f', -10, g + .55, -1); leg('#33251f', 12, g + .1, 1);
  curve('#4a372d', 2, -21, -19 + b, -27, -20 + b, -26, -13 + b + sin(t * 9) * 3);
  const st = up || ch ? 5 : 0, m = [-19, -21 + b]; for (let i = 0; i < 9; i++) m.push(-18 + i * 3.7, -30 + b - st * .7 - (i > 3 ? 3 : 0) - (i % 2) * 2, -14.6 + i * 3.7, -26 + b - (i > 3 ? 2.4 : 0)); poly('#2b1e19', ...m, 16, -18 + b);     // the mane stands up when he is cross
  blob('#5f483b', -24, -22 + b, -14, -29 + b, 4, -29 + b, 18, -32 + b, 25, -19 + b, 17, -7 + b, 0, -5 + b, -18, -6 + b, -26, -13 + b);
  blob('#7a6050', -17, -25 + b, 0, -27 + b, 14, -28 + b, 14, -23 + b, -4, -21 + b); hairs('#4c392e', 1.1, -14, -18 + b, -17, -13 + b, -7, -18 + b, -10, -13 + b, 0, -17 + b, -3, -12 + b, 7, -18 + b, 4, -13 + b, 13, -17 + b, 11, -12 + b, -18, -19 + b, -20, -15 + b);
  leg('#4a372d', -14, g, -1); leg('#4a372d', 7, g + .65, 1, paw);
  x.translate(20, -17 + b + low); x.rotate(low * .03);
  poly('#33251f', -5, -6, -9, -15 - seldom(t + f.a, 2.6, .4) * 2, 1, -9); blob('#5f483b', -11, -9, 1, -11, 10, -5, 18, -2, 18, 6, 8, 8, -4, 11, -12, 4); blob('#765c4c', 0, -7, 8, -4, 13, -1, 6, 1, -2, -2); hairs('#d8c4ac', 1.1, 3, 5, 0, 7.6, 0, 3.6, -3.4, 6); ell('#c29a8e', 15.6, 2, 2.5, 4); ell('#4a2a26', 16, .8, .7, .9); ell('#4a2a26', 16, 3.6, .7, .9);
  curve('#fff3dc', 2.4, 8, 5.4, 13, 4.4, 12.4, -1.8);
  eye(3, -2.6, 2.1, { c: f.s === 'graze' ? '#fff' : '#ffcf4a', cross: f.out && '#fff3dc', brow: (up || ch) && '#2b1e19' });
  if (up) { const q = (t * 3) % 1; x.globalAlpha = .7 * (1 - q); ell('#fff', 20 + q * 9, 4 - q * 3, 2 + q * 4, 1.6 + q * 3); x.globalAlpha = 1; }
  x.restore();
}
function croc(f: Foe) {                                // a mugger: broad snout, knobbly back
  const t = game.clock, wy = game.level.water, cx = f.x + 17;
  if (f.s === 'warn') for (let i = 0; i < 6; i++) { const q = (t * 1.9 + i / 6) % 1; x.globalAlpha = 1 - q; ell('#f4fbe8', cx - 14 + i * 5.6 + sin(t * 9 + i) * 2, wy + 4 - q * 15, 2 + q * 3.4); x.globalAlpha = 1; }
  if (f.s === 'graze') { const bl = (t + f.a) % 3 < .14; for (const d of [-7, 7]) { ell('#4c6436', cx + d, wy + 1, 4.8, 3.6); eye(cx + d, wy - .2, 1.9, { c: '#ffcf4a', blink: bl }); } return; }
  if (f.s !== 'lunge') return;
  x.save(); x.beginPath(); x.rect(cx - 60, wy - 400, 120, 404); x.clip(); x.translate(cx, f.y);
  if (f.vy > 0) { x.translate(0, 33); x.rotate(Math.min(f.vy / 560, 1) * .5); x.translate(0, -33); }
  const open = f.vy < 120 ? 9 : 2.5;             // jaws point up and snap shut at the top
  const w = sin(t * 20) * 3; line('#435a30', 6, -11, 50, -21, 60 + w); line('#435a30', 6, 11, 50, 21, 60 - w); hairs('#e8e0b0', 1.6, -21, 60 + w, -25, 60 + w, -21, 60 + w, -23, 64 + w, 21, 60 - w, 25, 60 - w, 21, 60 - w, 23, 64 - w);
  poly('#3d522b', -13, 36, -19, 43, -14, 46, -20, 54, -14, 57, -20, 65, -14, 68, -20, 76, -13, 90); blob('#5f7a44', -14, 28, 0, 32, 14, 28, 15, 50, 17, 96, 0, 100, -17, 96, -15, 50); blob('#d0d598', -3, 36, 10, 36, 11, 60, 12, 96, -5, 96, -4, 60);
  hairs('#a9b070', 1.3, -2, 46, 9, 46, -2, 53, 10, 53, -3, 60, 10, 60, -3, 67, 11, 67); hairs('#87a35e', 2, -10, 42, -9, 47, -10, 53, -10, 58, -11, 64, -11, 69);
  poly('#a8433c', -10, 34, -open, 8, open, 8, 10, 34); ell('#d8706a', 0, 28, 4.6, 7);
  blob('#5f7a44', -17, 38, -16, 20, -9 - open, 2, -5 - open, -3, -open, 0, -1 - open * .6, 16, -1, 38); blob('#76935a', 17, 38, 16, 20, 9 + open, 2, 5 + open, -3, open, 0, 1 + open * .6, 16, 1, 38);
  for (let i = 0; i < 4; i++) { const q = 6 + i * 6, k = open * (1 - q / 36); poly('#fff8e4', -1 - k, q, 3 - k, q + 2.4, -1 - k, q + 5); poly('#fff8e4', 1 + k, q, -3 + k, q + 2.4, 1 + k, q + 5); }
  ell('#6d8a4c', -13, 29, 5); ell('#ffcf4a', -13.8, 28.6, 2.9); line('#1a0d14', 1.5, -13.8, 26.6, -13.8, 30.6); ell('#fff', -13, 27.4, .7); ell('#33462a', -4.6 - open, 1, 1.1);
  x.restore();
}
// One wing, hinged at a, b: long feathers that spread, with a lighter row over them. up: how far the tip is raised.
function wing(a: number, b: number, up: number, long: number, dark: Fill, tone: Fill, light: Fill, n = 5) {
  for (const k of [0, 1]) { x.fillStyle = k ? tone : dark; x.beginPath(); x.moveTo(a + long * .34, b); const l = long * (k ? .72 : 1); for (let i = 0; i <= n; i++) { const u = i / n, p = a - l * (.2 + u * .62), q = b - up * (1 - u * .78) * (k ? .72 : 1) + u * 3; x.lineTo(p, q); if (i < n) x.lineTo(p - long * .015, q + up * .17 + 1.4); } x.lineTo(a - long * .3, b + 2); x.closePath(); x.fill(); }
  line(light, 1.8, a + long * .26, b - 1, a - long * .12, b - up * .74);
}
function pigeon(f: Foe) {                              // a rock pigeon, green and purple at the neck
  const t = game.clock, w = f.out ? 9 : 4 + sin(t * 17 + f.a) * 13, b = f.out ? 0 : -sin(t * 17 + f.a - .6) * 1.2;
  x.save(); x.translate(f.x + 14, f.y + 12 + b); if (f.out) x.rotate(f.spin * f.d); x.scale(f.d, 1);
  wing(-1, -2, w * .9, 17, '#4a4d66', '#5b5e78', '#6d7089', 4);
  poly('#6d7089', -8, -2, -20, -4, -21, 0, -19, 4, -7, 4); line('#3f4258', 1.8, -19, -3, -18.4, 3.4); hairs('#e8735c', 1.6, -1, 6, -5, 9.6, 3, 6, -1, 9.6);
  blob('#a6aac0', -13, -3, -2, -6, 9, -7, 15, -1, 8, 7, -4, 9, -13, 4); ell('#c9ccda', 1, 4.4, 7, 2.6); blob('#4f8f86', 4, -7, 11, -9, 14, -2, 9, 4, 4, 1); ell('#9a6aa4', 9, 1, 3.6, 2.2, -.5); ell('#7d82a0', 11.4, -6.4, 4.8, 4.5); poly('#5a4a58', 15, -7.4, 20, -4.6, 15, -4.4); ell('#fff', 15.4, -6.8, 1.3, 1);
  wing(-2, -2, w, 19, '#5b5e78', '#a6aac0', '#d8dbe6', 4); line('#3f4258', 1.6, -4, -2 - w * .42, 2, -1 - w * .3);
  eye(12, -7, 1.9, { c: '#ff8a3c', cross: f.out && '#1a0d14' }); x.restore();
}
function tempo(f: Foe) {                              // the electric Safa tempo
  const t = game.clock, off = f.s === 'dizzy', j = off ? 3 : f.rest > 0 ? 0 : sin(t * 34) * .7;
  x.save(); x.translate(f.x + 36, f.y + 50); ell('#3a103033', 0, 1, 40, 3.5); x.scale(f.d, 1);
  if (!off) poly('#ffe9a02e', 34, -18, 96, -34, 96, 0, 34, -12);
  x.translate(0, j);
  poly('#2f9a5c', -36, -8, -36, -44, -30, -49, 18, -49, 28, -28, 36, -22, 36, -8); poly('#fff3dc', -36, -49, 20, -49, 23, -43, -36, -43);
  rect('#fff3dc', -36, -21, 70, 4); poly('#ffe2a0', 8, -40, 17, -40, 24, -26, 8, -26);
  for (const q of [-31, -12]) { rect('#ffe2a0', q, -40, 16, 14); ell('#4a2a44', q + 8, -30, 5, 5.4); ell('#4a2a44', q + 8, -36, 3.8); }
  ell('#4a2a44', 14, -32, 4); ell(off ? '#8f7f92' : '#fff6c8', 34, -15, 3.4); rect('#3a2030', -38, -10, 76, 4);
  x.translate(0, -j);
  for (const q of [-24, 25]) { ell('#1d1420', q, -7, 8); ell('#b9a59b', q, -7, 3.6); const a = f.gait / 8; line('#1d1420', 1.6, q - 3 * cos(a), -7 - 3 * sin(a), q + 3 * cos(a), -7 + 3 * sin(a)); }
  if (off) for (let i = 0; i < 4; i++) { const q = (t * .9 + i / 4) % 1; x.globalAlpha = .7 * (1 - q); ell('#e9d7f0', 24 + sin(q * 6 + i) * 5, -30 - q * 34, 4 + q * 8); x.globalAlpha = 1; }
  x.restore();
}
const clampv = (v: number) => Math.max(-1, Math.min(1, v));
function naur(f: Foe) {                                // a blue sheep: slate coat, dark points, horns that curl out and back
  const t = game.clock, air = f.vy !== 0 && !f.out, k = air ? clampv(f.vy / 520) : 0, b = air ? 0 : sin(t * 3 + f.a) * .5 + (f.rest > .4 ? 3 : 0);
  x.save(); x.translate(f.x + 19, f.y + 34);
  if (f.out) { x.translate(0, -16); x.rotate(f.spin * f.d); x.translate(0, 16); } else if (!air) ell('#3a103033', 0, 1, 18, 2.6);
  x.scale(f.d, 1); if (air) { x.translate(0, -14); x.rotate(f.vy / 1500); x.translate(0, 14); }
  const leg = (c: Fill, q: number, front?: number) => { const e = limb(c, 4, q, -14 + b, q + (air ? (front ? 9 - k * 3 : -11 - k * 2) : 0), air ? (front ? -4 + k * 3 : -3) : -1.6, 7, 7, front ? 1 : -1); ell('#1d1620', e[0] + .6, e[1] + .6, 2.4, 1.6); };
  leg('#5f5a68', -8); leg('#5f5a68', 11, 1);
  blob('#33293a', -14, -22 + b, -19, -24 + b, -20, -15 + b, -15, -16 + b);
  blob('#959cad', -18, -24 + b, -8, -29 + b, 6, -26 + b, 16, -28 + b, 19, -17 + b, 9, -9 + b, -8, -10 + b, -19, -13 + b); blob('#b9bfcc', -13, -25 + b, 0, -27 + b, 12, -26 + b, 8, -22 + b, -8, -21 + b); ell('#f3ead9', 0, -11.6 + b, 11, 2.8); curve('#33293a', 2.2, -12, -13.4 + b, -1, -11.6 + b, 11, -14.4 + b); hairs('#6d7488', 1, -10, -20 + b, -12, -17 + b, -4, -20 + b, -6, -17 + b, 3, -20 + b, 1, -17 + b);
  leg('#f3ead9', -11); leg('#33293a', 8, 1);
  line('#959cad', 8.6, 11, -21 + b, 17, -28 + b); line('#33293a', 3, 14.6, -18 + b, 19, -24 + b); blob('#959cad', 12, -36 + b, 20, -37 + b, 28, -28 + b, 25, -23 + b, 17, -25 + b, 12, -28 + b); ell('#33293a', 24.4, -27 + b, 2.9, 2.6); const ear = seldom(t + f.a, 2.1, .3) * 3; blob('#7a8092', 15, -31 + b, 9, -33 + b - ear, 5, -29 + b - ear, 11, -28 + b);
  for (const [c, w] of [['#5a4838', 5], ['#b89c78', 2.4]] as const) curve(c, w, 17, -34 + b, 12, -46 + b, 1.6, -39 + b);
  hairs('#5a4838', 1, 13.6, -41 + b, 11.6, -38 + b, 10, -43 + b, 9, -39.6 + b, 6, -43 + b, 6, -39.6 + b);
  eye(20, -31 + b, 1.9, { c: '#ffcf4a', cross: f.out && '#1a0d14', blink: (t + f.a) % 3.1 < .12 });
  x.restore();
}
function giddha(f: Foe) {                              // a Himalayan griffon: sandy body, dark flight feathers, pale ruff
  const t = game.clock, dive = f.s === 'swoop', warn = f.s === 'warn', flap = f.out ? 16 : dive ? 5 + sin(t * 10) * 3 : warn ? 21 + sin(t * 26) * 3 : 5 + sin(t * 2.4 + f.a) * 6;
  x.save(); x.translate(f.x + 23, f.y + 13); if (f.out) x.rotate(f.spin * f.d); x.scale(f.d, 1); if (dive) x.rotate(cos(f.u * Math.PI) * .5);
  wing(1, -2, flap + 5, 38, '#33241f', '#5a4438', '#6d5442', 6); poly('#3a2822', -14, -1, -27, -5, -30, -1, -28, 3, -30, 6, -13, 5);
  if (warn || dive) hairs('#d8b070', 2, -3, 7, 1, 13, 4, 7, 9, 12.6);
  blob('#b08c62', -19, -4, -4, -9, 12, -9, 19, -1, 11, 9, -4, 12, -19, 6); blob('#d0b088', -8, 4, 6, 2, 13, 4, 6, 9, -6, 9); hairs('#8a6844', 1.1, -11, -2, -14, 1, -5, -3, -8, 0, 1, -3, -2, 0, 7, -3, 4, 0);
  wing(0, -2, flap + 8, 36, '#4a342c', '#94704e', '#c9a87c', 6);
  ell('#fbf2e0', 14, -3, 6.6, 5.4); hairs('#d8c4a4', 1.1, 11, -5, 9, -1.6, 14, -5, 12.4, -.6, 17, -4, 15.8, .2); line('#ecd6c6', 5.4, 16, -4, 22, -7); ell('#f4e4d8', 23, -8, 5.2, 4.6); blob('#c9b48c', 25, -11.4, 31, -11.4, 35, -8, 33, -3.4, 29, -5.8, 25, -5); line('#6d5c40', 1, 26, -6, 31, -6);
  eye(24, -9, 2.1, { c: '#ffcf4a', cross: f.out && '#1a0d14', brow: (warn || dive) && '#4a342c' });
  x.restore();
}
function kukur(f: Foe) {
  const t = game.clock, run = f.s === 'lunge' || f.s === 'back', off = f.s === 'dizzy', held = f.s === 'held', g = f.gait / (f.s === 'back' ? 44 : 84), b = run ? -Math.abs(sin(g * TAU)) * 2.4 : sin(t * 3) * .5, low = f.s === 'warn' ? 3 : off ? 5 : 0, base = f.y + f.h;
  const post = (f.a + f.b) / 2, cx = f.x + 25, slack = 1 - Math.min(1, Math.abs(cx - post) / ((f.b - f.a - f.w) / 2));
  line('#6d4a34', 7, post, base, post, base - 24); ell('#8f8a92', post, base - 19, 4.6);
  for (let i = 0; i <= 12; i++) { const u = i / 12; ell(i % 2 ? '#8f8a92' : '#5f5a64', post + (cx + f.d * 9 - post) * u, base - 19 + sin(u * Math.PI) * slack * 14, 2.7); }
  x.save(); x.translate(cx, base); ell('#3a103033', 0, 1, 27, 3.4); x.scale(f.d, 1); if (held) x.rotate(-.16 + sin(t * 30) * .02);
  const leg = (c: Fill, q: number, ph: number, bend: number) => { const s = run ? stride(ph, 10, 7) : [0, 0], e = limb(c, 7, q, -14 + b + low, q + s[0], s[1] - 3, 7.4, 7.4, bend); ell('#c98a4c', e[0] + 1.6, e[1] + 1, 5, 3); };
  leg('#17121c', -13, g + .5, -1); leg('#17121c', 15, g + .1, 1);
  x.strokeStyle = '#241c28'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.arc(-20, -28 + b + low, 7, 1.4, 5 + (f.s === 'graze' ? sin(t * 9) * .16 : 0)); x.stroke(); hairs('#4a3f54', 1.4, -27, -30 + b + low, -29.6, -32 + b + low, -24, -34 + b + low, -25.6, -37 + b + low, -27, -25 + b + low, -30, -25 + b + low);
  blob('#2f2736', -27, -30 + b + low, -8, -31 + b + low, 12, -38 + b + low, 26, -30 + b + low, 25, -13 + b + low, 8, -7 + b + low, -12, -9 + b + low, -27, -10 + b + low); blob('#4a3f54', -22, -28 + b + low, -6, -29 + b + low, 8, -32 + b + low, 4, -26 + b + low, -14, -24 + b + low);
  hairs('#221b29', 1.4, -18, -20 + b + low, -21, -14 + b + low, -11, -20 + b + low, -14, -13 + b + low, -4, -19 + b + low, -7, -12 + b + low, -22, -23 + b + low, -25, -18 + b + low);
  leg('#2c2432', -16, g, -1); leg('#2c2432', 11, g + .6, 1);
  const rf: number[] = []; for (let i = 0; i < 26; i++) { const a = i / 26 * TAU + .1, r = i % 2 ? 12.6 : held || f.s === 'warn' ? 18 : 16.4; rf.push(16 + cos(a) * r, -25 + b + low + sin(a) * r); } poly('#3d3345', ...rf); hairs('#5d4f66', 1.3, 8, -34 + b + low, 5, -36 + b + low, 5, -28 + b + low, 1.6, -28 + b + low, 7, -20 + b + low, 3.6, -17 + b + low, 12, -37 + b + low, 11, -40 + b + low);      // a shaggy ruff that rises with his temper, and a red yak-hair collar
  curve('#d2303c', 4.6, 18, -34 + b + low, 30, -20 + b + low, 12, -12.6 + b + low); hairs('#f0606a', 1.4, 21, -18 + b + low, 22, -14 + b + low, 17, -14.6 + b + low, 17.6, -10.6 + b + low);
  x.translate(22, -28 + b + low); blob('#2c2432', -10, -9, 1, -12, 11, -8, 11, 6, 2, 11, -9, 8); blob('#17121c', -5, -9, -10, -9 - seldom(t + f.a, 2.7, .35) * 3, -12, 4, -6, 8, -3, -2); blob('#c98a4c', 1, 1, 8, -2, 15, 1, 14, 8, 6, 10, 0, 7); ell('#17121c', 12, .8, 2.5, 2.1); ell('#fff', 12.6, 0, .6);
  const o = f.s === 'warn' || f.s === 'lunge' || held ? 3.6 + sin(t * 24) : 0; if (o) { ell('#7d2430', 8, 7, 5, o); poly('#fff', 9.4, 5, 12.4, 5, 11, 8.6); poly('#fff', 4.4, 5, 7, 5, 5.8, 8.2); } else { line('#17121c', 1.1, 5, 6, 9, 6.8, 12.6, 4.6); if (f.s === 'graze') ell('#e8707a', 9, 8.6 + Math.abs(sin(t * 7)), 1.9, 2.4); }
  ell('#c98a4c', 2.4, -6.4, 2.4, 1.5); eye(2.6, -2.2, 2.5, { c: o ? '#ffcf4a' : '#fff', cross: off && '#fff3dc', blink: !o && (t + f.a) % 3.4 < .13, brow: o && '#17121c' }); if (off) stars(0, -18, 16);
  x.restore();
}
export function yak(f: Pick<Foe, 'x' | 'y' | 'd' | 's' | 'a' | 'gait'>) {                                 // a shaggy load carrier with a red blanket and a bell
  const t = game.clock, ch = f.s === 'charge', off = f.s === 'dizzy', up = f.s === 'warn', g = f.gait / 92, b = ch ? -Math.abs(sin(g * TAU)) * 3 : sin(t * 1.8) * .5, low = f.s === 'graze' ? 8 + sin(t * 1.6) : up ? 9 + sin(t * 26) : 6, paw = up ? Math.max(0, sin(t * 16)) : 0;
  x.save(); x.translate(f.x + 34, f.y + 46); ell('#3a103033', 0, 1, 37, 3.6); x.scale(f.d, 1);
  const leg = (q: number, ph: number, p = 0) => { const s = ch ? stride(ph, 12, 8) : [-p * 8, -p * 5]; line('#1c151c', 8, q, -14 + b, q + s[0], s[1] - 4); };
  leg(-20, g + .5); leg(-12, g); leg(12, g + .1); leg(20, g + .6, paw);
  const tw = sin(t * 3 + f.a) * 4; blob('#2a2028', -30, -32 + b, -40, -28 + b, -46, -8 + b + tw * .5, -38, -4 + b + tw * .5, -34, -12 + b, -29, -22 + b);
  for (const [c, dy, n, o] of [['#1f171e', 0, 11, 0], ['#33262e', -5, 10, 3]] as const) { const p = [-34 + o, -26 + b]; for (let i = 0; i <= n; i++) { const q = -34 + o + i * (62 / n), sw = sin(t * 4 + i) * 1.3 - (ch ? 4 : 0); p.push(q + sw, -4 + b + dy - (i * 7 % 5)); if (i < n) p.push(q + 31 / n, -13 + b + dy); } poly(c, ...p, 29, -26 + b); }                 // two layers of long skirt
  blob('#43333c', -37, -36 + b, -22, -43 + b, -4, -39 + b, 10, -50 + b, 28, -45 + b, 34, -28 + b, 26, -17 + b, 0, -17 + b, -24, -16 + b, -38, -20 + b); hairs('#53414c', 1.4, 13, -44 + b, 10, -38 + b, 18, -44 + b, 16, -37 + b, 23, -41 + b, 22, -34 + b, 12, -33 + b, 9, -26 + b, 19, -31 + b, 17, -24 + b, -27, -35 + b, -30, -29 + b, -26, -27 + b, -29, -21 + b);
  poly('#8f1a2c', -21, -39 + b, 5, -41 + b, 8, -20 + b, -23, -19 + b); poly('#d2303c', -20, -40 + b, 4, -42 + b, 7, -23 + b, -22, -22 + b); line('#ffb21e', 2.4, -22, -25 + b, 7, -26 + b); line('#fff3dc', 1.2, -20.6, -37 + b, 4.6, -39 + b); for (let i = 0; i < 4; i++) { const q = -16 + i * 6.4; poly('#ffb21e', q, -34.8 + b, q + 2.2, -32 + b, q, -29.2 + b, q - 2.2, -32 + b); }
  x.translate(31, -30 + b + low); if (up) x.rotate(.14);
  const horn = (d: number) => { for (const [c, w] of [['#a8967c', 5], ['#f0e4cc', 2.8]] as const) curve(c, w, -1 + d * 4, -8, -1 + d * 16, -9, d * 11, -24); };
  horn(-1); blob('#43333c', -12, -9, 0, -14, 11, -8, 17, 4, 12, 12, 0, 11, -12, 7); ell('#b09c98', 9, 5.4, 6, 5.2); ell('#1c151c', 12.4, 4, 1.3); ell('#1c151c', 9, 3.6, 1); line('#6d5a5a', 1.2, 7, 9, 12.6, 8.4); horn(1); blob('#2a2028', -8, -7, -3, -14, 7, -11, 5, -5, 2, -2, 0, -6, -3, -1);
  if (f.s === 'graze') line('#6a9a4a', 1.6, 11, 9.6, 14 + sin(t * 7), 13);
  eye(5, -1.6, 2.5, { c: f.s === 'graze' ? '#fff' : '#ffcf4a', cross: off && '#fff3dc', blink: f.s === 'graze' && (t + f.a) % 3.6 < .13, brow: (up || ch) && '#1c151c' }); if (off) stars(0, -28, 17);
  if (up || ch) { const q = (t * 3) % 1; x.globalAlpha = .75 * (1 - q); ell('#fff', 17 + q * 13, 6 - q * 4, 3 + q * 5, 2 + q * 4); x.globalAlpha = 1; }
  const bell = sin(t * (ch ? 16 : 3)) * 1.4; ell('#a87420', -4 + bell, 13.6, 3.8, 4.2); ell('#f8c94a', -4.6 + bell, 13, 3, 3.4); ell('#6d4a10', -4 + bell, 17, 1.2); x.restore();
}
function juka(f: Foe) {                               // a tiger leech, stretching and looping
  const t = game.clock, up = f.s === 'warn', air = f.s === 'leap', k = up || air ? 0 : (sin(f.gait * .5) + 1) / 2;
  x.save(); x.translate(f.x + 15, f.y + 14); if (f.out) x.rotate(f.spin); x.scale(f.d, 1);
  const pts: Pt[] = up ? [[-9, -2], [-7, -9], [-2, -17], [4 + sin(t * 30), -25]] : air ? [[-16, 1], [-6, -4], [5, -7], [16, -8]] : [[-15 + k * 6, -2], [-6, -4 - k * 11], [4, -4 - k * 11], [15 - k * 2, -2]];
  for (const [c, w] of [['#2f1a14', 10], ['#6b3a22', 7.4]] as const) { x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(...pts[0]); x.bezierCurveTo(...pts[1], ...pts[2], ...pts[3]); x.stroke(); }
  x.strokeStyle = '#e0a03c'; x.lineWidth = 1.7; x.beginPath(); x.moveTo(pts[0][0], pts[0][1] - 2); x.bezierCurveTo(pts[1][0], pts[1][1] - 2, pts[2][0], pts[2][1] - 2, pts[3][0], pts[3][1] - 2); x.stroke();
  ell('#2f1a14', ...pts[3], 5.4); if (up || air) ell('#d8606a', pts[3][0] + 2, pts[3][1] - (up ? 2 : 0), 3.4); ell('#2f1a14', ...pts[0], 5.6, 3.4);
  for (const u of [.2, .36, .52, .68, .84]) { const v = 1 - u, q = (k: number) => v * v * v * pts[0][k] + 3 * v * v * u * pts[1][k] + 3 * v * u * u * pts[2][k] + u * u * u * pts[3][k]; ell('#2f1a1466', q(0), q(1) + .6, 1.1, 3.4, up ? 1.2 : 0); }                        // rings
  x.restore();
}
function salak(f: Foe) {                               // a Chinese pangolin in its overlapping scales
  const t = game.clock, ball = f.s === 'roll' || f.s === 'warn', scale = (a: number, b: number, r: number, u: number) => { ell('#4a3020', a, b, r, r * .8, u); ell('#9a6c42', a - .6, b - 1.2, r * .82, r * .6, u); ell('#c89a66', a - 1, b - 2.4, r * .4, r * .26, u); };
  x.save(); x.translate(f.x + 23, f.y + 28); if (f.out) { x.translate(0, -12); x.rotate(f.spin); x.translate(0, 12); } else ell('#1d0a2838', 0, 1, 24, 3); x.scale(f.d, 1);
  if (ball) {
    x.translate(0, -17); x.rotate(f.s === 'roll' ? f.gait / 17 : sin(t * 30) * .06); ell('#4a3020', 0, 0, 18);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 11 - r * 3; i++) { const a = i / (11 - r * 3) * TAU + r * .3; scale(cos(a) * (14 - r * 5), sin(a) * (14 - r * 5), 6.2, a + 1.4); }
    return x.restore();
  }
  const b = sin(f.gait / 5) * .8, off = f.s === 'open';
  for (const [q, p] of [[-10, 0], [11, 2]] as const) { const s = sin(f.gait / 6 + p) * 4; line('#6d4c34', 6, q, -9, q + s, -2); ell('#d8c0a0', q + s + 2, -1.4, 4, 2); }
  for (let i = 9; i >= 0; i--) scale(-14 - i * 2.8, -11 + i * .95 + b, 7.4 - i * .5, .3);                                // tail
  ell('#5a3c28', 0, -14 + b, 19, 11.4); for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) { const a = -15 + i * 4.4 + (r % 2) * 2; scale(a, -8 - r * 5.4 - Math.sqrt(Math.max(0, 1 - (a / 21) ** 2)) * 5 + b, 5, .35); }
  ell('#8a6040', 19, -13 + b + (off ? 3 : 0), 8.4, 5.6, .35); ell('#d8b894', 25, -10 + b + (off ? 3 : 0), 5.4, 3, .4); ell('#d8a08c', 14, -13 + b, 2.6, 3.4); scale(16, -18 + b + (off ? 3 : 0), 4, .2);
  if (off || f.out) { line('#1a0d14', 1.4, 19, -15, 22, -12); line('#1a0d14', 1.4, 22, -15, 19, -12); if (off) stars(16, -32, 14, 3); } else { ell('#1a0d14', 21, -13.6 + b, 1.7); ell('#fff', 21.6, -14.2 + b, .6); }
  x.restore();
}
function bagh(f: Foe) {                                // a Bengal tiger
  const t = game.clock, air = f.s === 'leap', up = f.s === 'warn', low = up ? 7 + sin(t * 26) * .8 : f.s === 'graze' ? 9 : f.s === 'rest' ? 2 + sin(t * 5) : 0, k = air ? 11 : 0, wag = up ? sin(t * 18) * 2 : 0, hip = up ? -5 : 0, O = '#e8842a', K = '#2c1620', W = '#fff0dc';
  x.save(); x.translate(f.x + 32, f.y + 36); if (!air) ell('#1d0a2838', 0, 1, 34, 3.6); x.scale(f.d, 1);
  const leg = (c: Fill, a: number, d: number, front?: number) => { const e = limb(c, 7.6, a, -15 + low * .7, a + d, air ? -4 : -2.8, 7.4, 7.4, front ? 1 : -1); ell(front ? W : '#f6dcb8', e[0] + 2.4, e[1] + 1.2, 4.8, 2.7); };
  leg('#b85a14', -17, air ? -k : 2); leg('#b85a14', 15, air ? k : up ? 7 : 2, 1);
  const w = sin(t * (up ? 12 : 3) + f.a) * 6, y = -22 + low + hip; curve(O, 5, -25, y, -44, y + 6, -40, y - 12 + w); hairs(K, 5, -36.4, y - 1 + w * .3, -37.6, y - 2.6 + w * .4, -30, y + 1.6, -31.4, y + 1.8); ell(K, -40, y - 13 + w, 3);
  x.save(); if (air) x.rotate(-.12);
  blob(O, -31 + wag, -30 + low + hip, -20 + wag, -36 + low + hip, -2, -31 + low, 14, -37 + low, 27, -31 + low, 28, -15 + low, 12, -9 + low, -8, -11 + low, -28, -9 + low * .8); blob('#ffb45c', -24 + wag, -31 + low + hip, -6, -30 + low, 12, -33 + low, 18, -30 + low, 0, -26 + low, -20, -26 + low + hip); ell(W, 2, -13 + low, 15, 3.4);
  x.fillStyle = K; x.beginPath(); for (let i = 0; i < 8; i++) { const a = -23 + i * 6, q = -33.6 + low + Math.abs(i - 3) * .3 + (i < 3 ? hip * .9 : 0), l = 13 - (i % 2) * 4; x.moveTo(a, q); x.quadraticCurveTo(a + 4.6, q + l * .5, a + .6, q + l); x.quadraticCurveTo(a + 1, q + l * .5, a - 2.6, q + .8); } x.fill(); x.restore();                       // tapering stripes in one go
  leg(O, -21, air ? -k - 3 : 0); leg(O, 19, air ? k + 4 : up ? 5 : 0, 1); hairs(K, 1.8, -24, -14 + low, -19, -13 + low, 16, -14 + low, 21, -13 + low);
  x.translate(27, -26 + low * .8); for (const e of [-7, 5]) { ell(O, e, -9.6, 4.2); ell(W, e + .4, -9, 2.1); }
  blob(W, -15, 1, -10, 9, -13, 12, -3, 13, 8, 12, 0, 0); blob(O, -13, -9, 0, -13, 13, -9, 14, 3, 6, 10, -6, 10, -14, 4); ell(W, 6, 5, 7.6, 5.4); ell(W, .2, -5.4, 2.6, 1.6); ell(W, 7.4, -5.4, 2.4, 1.6);
  hairs(K, 2, 3, -10.4, 3.4, -6, -1.4, -10, -.6, -7, 7.2, -10, 6.8, -7, -12, -1, -7, .6, -11, 4, -7, 4.2);
  blob('#d8606a', 5.4, .8, 11.4, .8, 8.6, 4.6); if (up || air) { ell('#5a1420', 6.4, 8.4, 4.8, 3.6); poly('#fff', 3, 5.8, 5.4, 5.8, 4.2, 9.8); poly('#fff', 7.8, 5.8, 10.2, 5.8, 9, 9.8); } else { curve(K, 1.2, 3.4, 6.6, 6.4, 8.8, 8.4, 5); curve(K, 1.2, 8.4, 5, 10, 8, 12.4, 6); }
  hairs('#ffffffb0', .8, 11, 5, 19, 3.4, 11, 6.4, 19, 7);
  for (const e of [-.6, 6.8]) eye(e, -2, 2.6, { c: '#ffe066', cross: f.s === 'dizzy' && K, blink: f.s === 'rest' && (t + f.a) % 1.6 < .16 }); if (up || air) { line(K, 1.8, -4, -6.4, 2, -4.4); line(K, 1.8, 10.6, -6.2, 5.2, -4.4); } if (f.s === 'dizzy') stars(0, -20, 16);
  x.restore();
}
function bat(f: Foe) {
  const t = game.clock, w = f.out ? 7 : sin(t * 22 + f.a) * 10; x.save(); x.translate(f.x + 13, f.y + 9); if (f.out) x.rotate(f.spin * f.d); x.scale(f.d, 1);
  for (const [d, c] of [[-1, '#3a2434'], [1, '#54364a']] as const) { x.fillStyle = c; x.beginPath(); x.moveTo(0, -2); x.quadraticCurveTo(d * 9, -8 - w, d * 20, -3 - w); x.quadraticCurveTo(d * 16, 1 - w * .4, d * 13, 3 - w * .5); x.quadraticCurveTo(d * 9, 0, d * 6, 5); x.quadraticCurveTo(d * 3, 2, 0, 5); x.fill(); }
  hairs('#7a5468', 1, 0, -1, 13, 3 - w * .5, 0, -1, 17, -3 - w * .9, 0, -1, -13, 3 - w * .5, 0, -1, -17, -3 - w * .9);
  ell('#7d5468', 0, 1, 5, 6.4); ell('#a07a8c', 1, 2.4, 2.8, 3.6); ell('#8d6276', 2, -5, 4.8); poly('#7d5468', -1, -8, 0, -14, 2.4, -8.6); poly('#7d5468', 3, -8.6, 6, -13, 6, -7); for (const e of [1.4, 5]) eye(e, -5.4, 1.5, { c: '#ffd07a', cross: f.out && '#1a0d14' }); poly('#fff', 2.4, -2.4, 4, -2.4, 3.2, -.6); x.restore();
}
function bhalu(f: Foe) {                               // a Himalayan black bear, with a pale crescent on its chest
  if (f.s === 'nap') return dozing(f);
  const t = game.clock, ch = f.s === 'charge', up = f.s === 'warn' ? 1 : 0, g = f.gait / 80, b = ch ? -Math.abs(sin(g * TAU)) * 3 : sin(t * 2) * .5, K = '#1c1a22', D = '#34313c';
  x.save(); x.translate(f.x + 29, f.y + 38); ell('#1d0a2838', 0, 1, 31, 3.6); x.scale(f.d, 1);
  if (up) {                                      // stands and roars
    line(K, 12, -7, -20, -9, -4); line(K, 12, 7, -20, 9, -4); blob(K, -14, -62, 0, -66, 15, -62, 20, -38, 17, -14, 0, -9, -17, -14, -21, -38); ell(D, -6, -42, 8, 15); hairs('#302d39', 1.4, -12, -34, -14, -28, -6, -30, -8, -24, 2, -32, 0, -26, 9, -34, 8, -28, 5, -22, 4, -17, -3, -21, -4, -16); const w = sin(t * 22) * 2; line(K, 10, -11, -48, -23, -56 + w); line(K, 10, 11, -48, 24, -58 - w); for (const q of [-25, 25]) for (let i = -1; i < 2; i++) line('#e8dcc8', 1.6, q + i * 3, -60, q + i * 3.6, -66);
    x.strokeStyle = '#f0dcb0'; x.lineWidth = 5; x.beginPath(); x.moveTo(-10, -52); x.quadraticCurveTo(1, -40, 12, -52); x.stroke(); x.translate(3, -64);
  } else {
    const leg = (c: Fill, a: number, ph: number) => { const s = ch ? stride(ph, 12, 8) : [0, 0], e = limb(c, 9, a, -18 + b, a + s[0], s[1] - 3, 8.6, 8.6, 1); ell(c, e[0] + 2, e[1] + 1, 6, 3.4); };
    leg('#111018', -13, g + .55); leg('#111018', 16, g + .1); blob(K, -31, -30 + b, -16, -39 + b, 2, -36 + b, 16, -42 + b, 31, -32 + b, 29, -13 + b, 8, -6 + b, -16, -6 + b, -31, -12 + b); blob(D, -24, -32 + b, -10, -35 + b, 6, -34 + b, 18, -37 + b, 14, -31 + b, -6, -28 + b); hairs('#302d39', 1.4, -20, -26 + b, -23, -20 + b, -12, -25 + b, -15, -19 + b, -4, -25 + b, -7, -19 + b, 4, -26 + b, 1, -20 + b, 12, -29 + b, 9, -23 + b); leg(K, -19, g); leg(K, 10, g + .65);
    x.translate(27, -25 + b + (f.s === 'graze' ? 5 + sin(t * 3) * 1.4 : 0)); line('#f0dcb0', 3.4, -9, 10, -3, 13);
  }
  ell(K, -7.4, -9.6, 4.8); ell(K, 5, -10.4, 4.8); ell('#7d686a', -7, -9.4, 2.4); ell('#7d686a', 5.2, -10, 2.2); blob(K, -14, -9, 0, -13, 13, -9, 14, 4, 4, 13, -9, 11, -15, 3); ell(D, -3, -5, 6, 3.6); hairs(K, 2, -11, 5, -14, 9, -8, 8, -10, 12); blob('#b8946a', 3, 0, 10, -2, 17, 1, 16, 8, 8, 10, 2, 6); ell('#120c10', 13.6, .6, 2.7, 2.1); ell('#fff', 14, -.2, .7);
  if (up || ch) { ell('#7a1f2c', 9, 6.4, 4.4, 3.2); poly('#fff', 6.2, 4.4, 8.4, 4.4, 7.4, 8); poly('#fff', 10, 4.4, 12.2, 4.4, 11.2, 8); } else line('#5e4630', 1.1, 9, 6.6, 12.4, 6.2, 14.4, 4.4);
  eye(3, -3, 2.4, { c: f.s === 'graze' ? '#fff' : '#ffcf4a', cross: f.s === 'dizzy' && '#fff3dc', blink: f.s === 'graze' && (t + f.a) % 3.2 < .13, brow: (up || ch) && '#4a4656', ink: '#120c10' }); if (f.s === 'dizzy') stars(0, -18, 16);
  x.restore();
}
function kasturi(f: Foe) {                             // a musk deer: high haunches, no antlers, round ears and two small tusks
  const t = game.clock, air = !f.out && f.y < (f.home ?? f.y) - 1, br = air ? 0 : sin(t * 3) * .5 + (f.rest > .4 ? 2.4 : 0); x.save(); x.translate(f.x + 17, f.y + 32); if (f.out) { x.translate(0, -14); x.rotate(f.spin * f.d); x.translate(0, 14); } else if (!air) ell('#1d0a2838', 0, 1, 17, 2.6); x.scale(f.d, 1); if (air) { x.translate(0, -14); x.rotate(clampv(f.vy / 1300)); x.translate(0, 14); }
  const leg = (c: Fill, a: number, front?: number, d = 0) => { const e = limb(c, 3.2, a, -13 + br, a + (air ? (front ? 9 : -10) + d : 0), air ? -4 : -1.4, 6.6, 6.6, front ? 1 : -1); ell('#1c1410', e[0] + .6, e[1] + .5, 2.1, 1.4); };
  leg('#4a3426', -8); leg('#4a3426', 8, 1);
  blob('#80603f', -16, -23 + br, -8, -29 + br, 3, -24 + br, 12, -24 + br, 15, -15 + br, 6, -10 + br, -6, -10 + br, -16, -13 + br); blob('#9c7852', -12, -24 + br, -5, -26 + br, 6, -22 + br, 2, -19 + br, -9, -20 + br); ell('#e8dcc8', -13.6, -18 + br, 2.2, 3); if (!view.plain) { x.fillStyle = '#d0b088'; x.beginPath(); for (const [q, r] of [[-9, -19], [-5, -22], [-2, -17], [1, -20.6], [5, -18], [-7, -15]] as const) { x.moveTo(q + 1.2, r + br); x.arc(q, r + br, 1.2, 0, TAU); } x.fill(); }
  leg('#6d4e36', -10, 0, -2); leg('#6d4e36', 10, 1, 2);
  line('#80603f', 6.4, 9, -19 + br, 14, -27 + br); line('#e8dcc8', 1.8, 12.6, -16 + br, 16.4, -23.4 + br);                                      // two pale stripes down the throat
  const ear = seldom(t + f.a, 1.9, .3) * .35; for (const [q, r] of [[11, -.75], [15, -.3]] as const) { x.save(); x.translate(q, -33 + br); x.rotate(r - ear); ell('#6d4e36', 0, -3.6, 3, 5.2); ell('#e0b4a4', .4, -3.2, 1.6, 3.2); x.restore(); }
  blob('#94704e', 9, -34 + br, 16, -36 + br, 22, -32 + br, 26, -27 + br, 19, -23.6 + br, 11, -25 + br); ell('#3a281e', 22.4, -27.8 + br, 2, 1.7);
  curve('#fffaf0', 1.6, 19.4, -25.6 + br, 19.6, -22 + br, 17.6, -20.4 + br); eye(16.8, -30.4 + br, 2.1, { c: '#2a1a12', cross: f.out && '#1c1410', blink: (t + f.a) % 2.9 < .12 }); if (!f.out) ell('#fff', 17.5, -31.2 + br, .7); x.restore();
}
function haans(f: Foe) {                               // a bar-headed goose, which crosses the Himalaya twice a year
  const t = game.clock, u = t * 10 + f.a, w = f.out ? 9 : 5 + sin(u) * 15, b = f.out ? 0 : -sin(u - .6) * 1.4; x.save(); x.translate(f.x + 17, f.y + 13 + b); if (f.out) x.rotate(f.spin * f.d); x.scale(f.d, 1);
  wing(1, -2, w * .9, 27, '#23262f', '#7d8594', '#9aa2b0'); poly('#f0f2f5', -13, 0, -24, -3, -23, 4, -12, 5); line('#7d8594', 2, -23, -2.4, -22.4, 3); hairs('#f0a02c', 2, -8, 5, -15, 6.4);
  blob('#ccd2dc', -17, -3, -2, -8, 12, -7, 18, -1, 9, 7, -6, 10, -18, 5); ell('#f4f6f8', -3, 4.4, 10, 3.2); hairs('#9aa2b0', 1.1, -8, -1, -11, 1.4, -2, -1, -5, 1.6, 4, -1, 1, 1.6);
  curve('#5a6270', 5.8, 11, -1, 17, -2, 20.4, -11); curve('#f4f6f8', 2.2, 11, -3.6, 15.4, -5, 18, -11); blob('#f4f6f8', 16, -16, 23, -18, 28, -13, 24, -8, 17, -8); hairs('#1a1c24', 1.8, 17.6, -13.6, 21, -16.6, 17.4, -10.4, 20, -13.4); poly('#f0a02c', 25.6, -13.6, 33, -10.4, 25.4, -9.4);
  wing(0, -1, w, 29, '#2c303c', '#a8b0be', '#e4e8ee'); if (f.out) eye(23.4, -12.6, 1.8, { cross: '#1a1c24' }); else { ell('#1a1c24', 23.4, -12.8, 1.4); ell('#fff', 23.9, -13.3, .5); } x.restore();
}
const ROOM: Record<string, number> = { pigeon: 24, bat: 24, juka: 24, haans: 32, naur: 30, kasturi: 26, monkey: 32, salak: 26, boar: 30, bagh: 30, giddha: 40, bhalu: 34, yak: 36 };   // how far each one reaches past its box
const draws: Record<string, (f: Foe) => void> = { bhalu, kasturi, haans, bagh, bat, yak, monkey, buffalo, boar, croc, pigeon, tempo, naur, giddha, kukur, juka, salak };
Object.assign(draws, K.janakpur); Object.assign(ROOM, K.room); draws.pigeon = (f: Foe) => (game.level.data.look.painted ? K.suga : pigeon)(f);
Object.assign(draws, plain); Object.assign(ROOM, { nilgai: 44, matikore: 34, dumsi: 34 });
export function foes(see: See) {
  for (const f of game.foes) if (f.on && see(f.x)) { if (f.kind === 'croc' || f.kind === 'kukur') draws[f.kind](f); else { const m = ROOM[f.kind] ?? 44, up = f.kind === 'bhalu' && f.s === 'warn' ? 56 : Math.min(46, m + 8); shaded(f.x - m, f.y - up, f.w + m * 2, f.h + up + 16, () => draws[f.kind](f)); } }
  for (const f of game.fruit) { if (f.feather) { feather(f); continue; } if (f.paint) { K.paintball(f); continue; } ell('#7da33a', f.x + 6, f.y + 6, 7); ell('#b5d45e', f.x + 4, f.y + 4, 3); }
  if (game.level.data.rockfall?.thorn) return game.rocks.forEach(tumble);
  for (const r of game.rocks) { if (game.level.data.rockfall!.snow) { snowball(r); continue; } x.save(); x.translate(r.x + 15, r.y + 15); x.rotate(r.a); poly('#8d8078', -16, -4, -9, -14, 5, -16, 15, -7, 15, 6, 6, 15, -8, 14, -16, 6); poly('#b3a59a', -12, -4, -7, -12, 4, -13, 2, -4); line('#6a5e58', 2, 3, 2, 9, 8); x.restore(); }
}
