// Monkeys, buffalo, boar, crocodiles, pigeons, tempos, blue sheep, vultures, chained dogs, yaks, fruit and rocks.
import { TAU, ease } from '../config.js';
import { game } from '../state.js';
import { feather, snowball } from './rara.js';
import { x, poly, ell, rect, line, limb, stride, lit } from './canvas.js';
const { sin, cos } = Math;

function monkey(f) {
  const t = game.clock, moving = !f.throws && f.rest <= 0 && !f.out, g = f.gait / 44;
  x.save(); x.translate(f.x + 14, f.y + 30);
  if (f.out) { x.translate(0, -14); x.rotate(f.spin * f.d); x.translate(0, 14); }
  x.scale(f.d, 1);
  const b = moving ? sin(g * TAU * 2) * 1.8 : sin(t * 3) * .5, sit = !moving && !f.out;
  const wv = sin(t * 4) * 3;
  x.strokeStyle = '#8a5a38'; x.lineWidth = 3.4; x.lineCap = 'round'; x.beginPath(); x.moveTo(-10, -9 + b); x.bezierCurveTo(-22, -6, -24, -20 + wv, -17, -26 + wv); x.quadraticCurveTo(-12, -30 + wv, -11, -25 + wv); x.stroke();
  const leg = (c, ax, ay, ph, bend) => { const s = stride(ph, 7.5, 5); limb(c, 4.6, ax, ay, ax + s[0], s[1] - 1.5, 6, 6.4, bend, c); };
  if (moving) { leg('#74472c', 7, -11 + b, g + .1, -1); leg('#74472c', -6, -11 + b, g + .6, 1); }
  if (sit) { // haunches
    ell('#8a5a38', -3, -6, 9, 6.4); line('#74472c', 4.6, -2, -3, 7, -1.4);
  }
  x.save(); if (sit) { x.translate(-1, -10); x.rotate(-.75); x.translate(1, 10); }
  ell('#9c6a42', 0, -13 + b, 12, 8.6, moving ? sin(g * TAU) * .1 : 0); ell('#d9b083', 2, -10 + b, 7.5, 4.6); x.restore();
  if (moving) { leg('#8a5a38', 6, -11 + b, g + .6, -1); leg('#8a5a38', -7, -11 + b, g + .1, 1); }
  const hx = sit ? 5 : 11, hy = (sit ? -25 : -20) + b;
  ell('#9c6a42', hx - 7.5, hy - 2.5, 3.4); ell('#e8a08a', hx - 7.5, hy - 2.5, 1.8); ell('#9c6a42', hx, hy, 9); ell('#eb9a88', hx + 2.4, hy + 1, 6.4, 6.8);
  const blink = (t + f.a) % 2.7 < .1, eye = e => (f.out ? (line('#2c1620', 1.3, e - 1.4, hy - 2.4, e + 1.4, hy + .4), line('#2c1620', 1.3, e + 1.4, hy - 2.4, e - 1.4, hy + .4)) : blink ? line('#2c1620', 1.3, e - 1.2, hy - 1, e + 1.2, hy - 1) : ell('#2c1620', e, hy - 1, 1.4, 1.8));
  eye(hx + .6); eye(hx + 5.2); line('#6d3f28', 2, hx - 1.6, hy - 4.4, hx + 7, hy - 4); line('#8a3d34', 1.3, hx + 1, hy + 4, hx + 5, hy + 3.7);
  if (f.throws) { // wind up, then follow through
    const w = f.t > 1.75 ? 1 : f.t < .6 ? -1 : 0, hxx = w > 0 ? 17 : w < 0 ? -4 : 9, hyy = w > 0 ? -17 : w < 0 ? -36 : -10;
    f.hx = (f.hx ?? hxx) + (hxx - (f.hx ?? hxx)) * .3; f.hy = (f.hy ?? hyy) + (hyy - (f.hy ?? hyy)) * .3;
    const h = limb('#8a5a38', 4.4, 2, -16, f.hx, f.hy, 10, 10, -1); if (w < 0) { ell('#7da33a', h[0], h[1] - 4, 5.5); ell('#b5d45e', h[0] - 1.5, h[1] - 5.5, 2); }
  } else if (sit) limb('#8a5a38', 4.4, 1, -15, 0 + sin(t * 22) * 2, -21, 7, 7, 1);
  x.restore();
}

function buffalo(f) {
  const t = game.clock, ch = f.s === 'charge', g = f.gait / 92;
  const want = f.s === 'graze' ? 11 + sin(t * 2) * 2 : f.s === 'warn' ? 3 + sin(t * 26) * 1.5 : ch ? 7 : 4;
  f.look += (want - f.look) * ease(1 / 60, 9);
  const b = ch ? -Math.abs(sin(g * TAU)) * 3.4 : sin(t * 1.8) * .5, tilt = ch ? sin(g * TAU) * .06 : 0;
  x.save(); x.translate(f.x + 31, f.y + 40); ell('#3a103033', 0, 1, 34, 3.5); x.scale(f.d, 1);
  const paw = f.s === 'warn' ? Math.max(0, sin(t * 16)) : 0;
  const leg = (c, ax, ph, bend, p = 0) => { const s = ch ? stride(ph, 13, 9) : [p ? -p * 9 : 0, p ? -p * 4 : 0]; const e = limb(c, 7, ax, -19 + b, ax + s[0], s[1] - 3, 9, 9, bend); line('#17121f', 6, e[0] - .5, e[1] + 1, e[0] + 1.5, e[1] + 1); };
  leg('#2a2433', -15, g + .55, -1); leg('#2a2433', 19, g + .1, 1);
  x.rotate(tilt);
  const tw = sin(t * 3 + f.a) * 5 + (ch ? -8 : 0); x.strokeStyle = '#2d2736'; x.lineWidth = 3; x.beginPath(); x.moveTo(-30, -28 + b); x.quadraticCurveTo(-38, -24 + b, -36 - (ch ? 9 : 0), -13 + b + tw * .4); x.stroke(); ell('#17121f', -36 - (ch ? 9 : 0), -10 + b + tw * .4, 2.6, 4);
  ell('#4a4152', -1, -24 + b, 31, 14.5); ell('#4a4152', 15, -28 + b, 15, 12.5); ell('#5d5266', -4, -31 + b, 22, 6);
  x.rotate(-tilt);
  leg('#3a3344', -21, g, -1); leg('#3a3344', 12, g + .65, 1, paw);
  x.translate(31, -31 + b + f.look); x.rotate((f.look - 4) * .035);
  line('#4a4152', 13, -12, -1 - f.look * .3, -2, 0); ell('#4a4152', 0, 0, 12, 9.6, .4); ell('#7c6d80', 8, 5, 7, 6); ell('#2d2736', 11.4, 4, 1.4); ell('#2d2736', 8.6, 3.4, 1.1);
  if (f.s === 'graze') { const m = sin(t * 7) * 1.2; line('#3f7a3a', 1.8, 10, 10, 14 + m, 14); line('#5d4f63', 1.6, 5, 9.4 + m * .4, 12, 9.6); }
  x.strokeStyle = '#d8c9b4'; x.lineWidth = 5; x.beginPath(); x.arc(-6, -12, 11, -.3, 2.2); x.stroke(); x.strokeStyle = '#9b8b7c'; x.lineWidth = 1.4; x.beginPath(); x.arc(-6, -12, 11, .3, 1.8); x.stroke();
  const ear = sin(t * 5 + f.a) > .8 ? 3 : 0; line('#3a3344', 5, -7, -3, -15, 1 - ear);
  if (f.s === 'dizzy') { line('#17121f', 1.5, 1.5, -4.5, 5, -1.5); line('#17121f', 1.5, 5, -4.5, 1.5, -1.5); for (let i = 0; i < 3; i++) ell('#ffb21e', cos(t * 5 + i * 2.1) * 17, -24 + sin(t * 5 + i * 2.1) * 5, 3); }
  else { ell(f.s === 'graze' ? '#fff' : '#ffcf4a', 3, -3, 2.6); ell('#1a0d14', 3.6, -3, 1.3); if (f.s !== 'graze') line('#17121f', 2, -.5, -6.5, 6, -4.5); }
  if (ch || f.s === 'warn') { const s = (t * 3) % 1; x.globalAlpha = .7 * (1 - s); ell('#fff', 16 + s * 14, 7 - s * 4, 3 + s * 5, 2 + s * 4); x.globalAlpha = 1; }
  x.restore();
}
function boar(f) {
  const t = game.clock, ch = f.s === 'charge', g = f.gait / 62, b = ch ? -Math.abs(sin(g * TAU)) * 3 : sin(t * 2) * .4, low = f.s === 'graze' ? 6 + sin(t * 6) : 2;
  x.save(); x.translate(f.x + 23, f.y + 30);
  if (f.out) { x.translate(0, -14); x.rotate(f.spin * f.d); x.translate(0, 14); } else ell('#3a103033', 0, 1, 24, 3);
  x.scale(f.d, 1);
  const paw = f.s === 'warn' ? Math.max(0, sin(t * 20)) : 0;
  const leg = (c, ax, ph, bend, p = 0) => { const s = ch ? stride(ph, 9, 6) : [-p * 6, -p * 3]; const e = limb(c, 5, ax, -11 + b, ax + s[0], s[1] - 2, 5.6, 5.6, bend); ell('#1d1512', e[0] + .6, e[1] + .6, 2.8, 2); };
  leg('#33251f', -10, g + .55, -1); leg('#33251f', 12, g + .1, 1);
  line('#4a372d', 2, -21, -19 + b, -26, -14 + b + sin(t * 9) * 3);
  ell('#5a4438', -2, -17 + b, 21, 11.5); ell('#5a4438', 10, -19 + b, 13, 11.5);
  for (let i = 0; i < 9; i++) line('#2b1e19', 2.6, -14 + i * 3.8, -26.5 + b - (i > 3 ? 2 : 0), -17 + i * 3.8, -32 + b - (i > 3 ? 3 : 0));
  leg('#4a372d', -14, g, -1); leg('#4a372d', 7, g + .65, 1, paw);
  x.translate(20, -17 + b + low); x.rotate(low * .03);
  poly('#33251f', -5, -7, -8, -16, 1, -9); ell('#5a4438', 0, 0, 10, 8.4); poly('#6d5446', 2, -5, 15, -1, 15, 5, 2, 7); ell('#b98a80', 15, 2, 2.6, 4);
  line('#fff3dc', 2.4, 8, 5, 11, 4, 12, -1.5);
  if (f.out) { line('#fff3dc', 1.4, 1, -4, 4, -1); line('#fff3dc', 1.4, 4, -4, 1, -1); } else { ell(f.s === 'graze' ? '#fff' : '#ffcf4a', 3, -2.4, 2); ell('#1a0d14', 3.5, -2.3, 1.1); }
  x.restore();
}
function croc(f) {
  const t = game.clock, wy = game.level.water, cx = f.x + 17;
  if (f.s === 'warn') for (let i = 0; i < 6; i++) { const q = (t * 1.9 + i / 6) % 1; x.globalAlpha = 1 - q; ell('#f4fbe8', cx - 14 + i * 5.6 + sin(t * 9 + i) * 2, wy + 4 - q * 15, 2 + q * 3.4); x.globalAlpha = 1; }
  if (f.s === 'graze') { ell('#5a7340', cx - 7, wy + 1, 4, 3); ell('#5a7340', cx + 7, wy + 1, 4, 3); ell('#ffcf4a', cx - 7, wy, 1.6); ell('#ffcf4a', cx + 7, wy, 1.6); return; }
  if (f.s !== 'lunge') return;
  x.save(); x.beginPath(); x.rect(cx - 60, wy - 400, 120, 404); x.clip(); x.translate(cx, f.y);
  if (f.vy > 0) { x.translate(0, 33); x.rotate(Math.min(f.vy / 560, 1) * .5); x.translate(0, -33); }
  const open = f.vy < 120 ? 9 : 2.5;             // jaws point up and snap shut at the top
  poly('#5a7340', -15, 90, -13, 34, 13, 34, 15, 90); poly('#c9cf8f', -4, 90, -3, 36, 9, 36, 11, 90);
  for (let i = 0; i < 5; i++) poly('#435a30', -14, 40 + i * 10, -20, 45 + i * 10, -14, 49 + i * 10);
  line('#4c6436', 6, -11, 50, -21, 60 + sin(t * 20) * 3); line('#4c6436', 6, 11, 50, 21, 60 - sin(t * 20) * 3);
  poly('#a8433c', -10, 34, -open, 8, open, 8, 10, 34);
  poly('#5a7340', -14, 38, -6 - open, 2, -1 - open, 0, -2, 36); poly('#6d8a4c', 14, 38, 6 + open, 2, 1 + open, 0, 2, 36);
  for (let i = 0; i < 4; i++) { const q = 6 + i * 6, k = open * (1 - q / 36); poly('#fff8e4', -1 - k, q, 3 - k, q + 2.4, -1 - k, q + 5); poly('#fff8e4', 1 + k, q, -3 + k, q + 2.4, 1 + k, q + 5); }
  ell('#6d8a4c', -13, 30, 4.6); ell('#ffcf4a', -13.6, 29.6, 2.6); line('#1a0d14', 1.4, -13.6, 27.8, -13.6, 31.4);
  x.restore();
}
function pigeon(f) {
  const t = game.clock, w = f.out ? 9 : sin(t * 17 + f.a) * 11;
  x.save(); x.translate(f.x + 14, f.y + 12); if (f.out) x.rotate(f.spin * f.d); x.scale(f.d, 1);
  poly('#6d7089', -8, -1, -19, -4, -18, 4, -7, 4); poly('#5b5e78', -3, -2, 5, -2, -7, -2 - w);
  ell('#9da1b8', 0, 1, 11, 7); ell('#4f8f86', 8, -3, 5, 5.4); ell('#7d82a0', 11, -6, 5); poly('#f0b06a', 15, -7, 20, -4.6, 15, -4);
  poly('#c3c6d6', -5, -1, 6, -1, -4, -3 - w); line('#5b5e78', 1.8, -4, -2 - w * .5, 3, -1 - w * .4);
  if (f.out) line('#1a0d14', 1.3, 10, -8, 13, -5); else { ell('#ff8a3c', 12, -6.6, 1.9); ell('#1a0d14', 12.2, -6.6, 1); }
  line('#e8735c', 1.6, -1, 7, -4, 10); line('#e8735c', 1.6, 3, 7, 0, 10); x.restore();
}
function tempo(f) {                              // the electric Safa tempo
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
function naur(f) {
  const t = game.clock, air = f.vy !== 0 && !f.out, b = air ? 0 : sin(t * 3 + f.a) * .5;
  x.save(); x.translate(f.x + 19, f.y + 34);
  if (f.out) { x.translate(0, -16); x.rotate(f.spin * f.d); x.translate(0, 16); }
  x.scale(f.d, 1); if (air) { x.translate(0, -14); x.rotate(f.vy / 1500); x.translate(0, 14); }
  const leg = (c, q, k) => { line(c, 4, q, -14 + b, q + (air ? k * 7 : 0), -7, q + (air ? k * 13 : 0), air ? -3 : -1); };
  leg('#5f5a68', -8, -1); leg('#5f5a68', 11, 1);
  ell('#8f95a5', 0, -18 + b, 16, 9); ell('#f3ead9', 1, -12.5 + b, 12, 3.6); line('#33293a', 2.4, -12, -14 + b, 9, -13.4 + b); ell('#33293a', -16, -20 + b, 2.6, 4);
  leg('#f3ead9', -11, -1); leg('#33293a', 8, 1);
  line('#8f95a5', 8, 11, -21 + b, 17, -28 + b); ell('#8f95a5', 19, -30 + b, 7.4, 5.6, .35); ell('#33293a', 24, -27.6 + b, 3.4, 3);
  for (const [c, k] of [['#6d5a48', 0], ['#a88f70', 2]]) { x.strokeStyle = c; x.lineWidth = 4.4 - k; x.lineCap = 'round'; x.beginPath(); x.moveTo(17, -34 + b); x.quadraticCurveTo(12, -45 + b, 2, -40 + b); x.stroke(); }
  if (f.out) { line('#1a0d14', 1.4, 17, -33, 21, -29.6); line('#1a0d14', 1.4, 21, -33, 17, -29.6); } else { ell('#ffcf4a', 19.4, -31.4 + b, 2); ell('#1a0d14', 20, -31.4 + b, 1.1); }
  x.restore();
}
function giddha(f) {
  const t = game.clock, dive = f.s === 'swoop', warn = f.s === 'warn', flap = f.out ? 16 : dive ? 5 + sin(t * 10) * 3 : warn ? 20 + sin(t * 26) * 3 : 4 + sin(t * 2.4 + f.a) * 5;
  x.save(); x.translate(f.x + 23, f.y + 13); if (f.out) x.rotate(f.spin * f.d); x.scale(f.d, 1); if (dive) x.rotate(cos(f.u * Math.PI) * .5);
  poly('#5a4438', -5, -3, 9, -3, -14, -flap - 6, -34, -flap - 2, -26, -flap + 3); poly('#4a342c', -14, 0, -27, -4, -29, 2, -26, 7, -13, 4);
  ell('#a8845c', 0, 1, 17, 8.4); ell('#c9a87c', 3, 4, 11, 4);
  poly('#7d5c40', -8, -3, 8, -3, 2, -flap - 9, -14, -flap - 14, -10, -flap - 4); for (let i = 0; i < 4; i++) line('#3a2822', 3, -11 + i * 4, -flap - 6, -17 + i * 5, -flap - 15);
  ell('#fbf2e0', 14, -3, 6.4, 5); line('#e8cfc0', 5.4, 16, -4, 22, -7); ell('#f0ddd0', 23, -8, 5.2, 4.6); poly('#e0a84a', 26, -10.4, 34, -7, 31, -2.6, 26, -5);
  if (f.out) line('#1a0d14', 1.4, 21, -10, 25, -7); else { ell('#ffcf4a', 24, -9, 2); ell('#1a0d14', 24.4, -9, 1.1); if (warn || dive) line('#4a342c', 1.8, 20.6, -12.4, 26, -10.8); }
  x.restore();
}
function kukur(f) {
  const t = game.clock, run = f.s === 'lunge' || f.s === 'back', off = f.s === 'dizzy', held = f.s === 'held', g = f.gait / (f.s === 'back' ? 44 : 84), b = run ? -Math.abs(sin(g * TAU)) * 2.4 : sin(t * 3) * .5, low = f.s === 'warn' ? 3 : off ? 5 : 0, base = f.y + f.h;
  const post = (f.a + f.b) / 2, cx = f.x + 25, slack = 1 - Math.min(1, Math.abs(cx - post) / ((f.b - f.a - f.w) / 2));
  line('#6d4a34', 7, post, base, post, base - 24); ell('#8f8a92', post, base - 19, 4.6);
  for (let i = 0; i <= 12; i++) { const u = i / 12; ell(i % 2 ? '#8f8a92' : '#5f5a64', post + (cx + f.d * 9 - post) * u, base - 19 + sin(u * Math.PI) * slack * 14, 2.7); }
  x.save(); x.translate(cx, base); ell('#3a103033', 0, 1, 27, 3.4); x.scale(f.d, 1); if (held) x.rotate(-.16 + sin(t * 30) * .02);
  const leg = (c, q, ph, bend) => { const s = run ? stride(ph, 10, 7) : [0, 0], e = limb(c, 7, q, -14 + b + low, q + s[0], s[1] - 3, 7.4, 7.4, bend); ell('#c98a4c', e[0] + 1.6, e[1] + 1, 5, 3); };
  leg('#17121c', -13, g + .5, -1); leg('#17121c', 15, g + .1, 1);
  x.strokeStyle = '#241c28'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.arc(-20, -28 + b + low, 7, 1.4, 5); x.stroke();
  ell('#2c2432', -4, -19 + b + low, 21, 11); ell('#2c2432', 11, -22 + b + low, 14, 13);
  leg('#2c2432', -16, g, -1); leg('#2c2432', 11, g + .6, 1);
  for (let i = 0; i < 9; i++) { const a = 1.2 + i * .52; ell('#3d3345', 17 + cos(a) * 9, -25 + b + low + sin(a) * 10, 5.6); }        // ruff, with the red yak-hair collar
  x.strokeStyle = '#d2303c'; x.lineWidth = 4.6; x.beginPath(); x.arc(13, -23 + b + low, 11, -1.1, 1.7); x.stroke();
  x.translate(22, -28 + b + low); ell('#2c2432', 0, 0, 10, 9); poly('#17121c', -8, -7, -2, -8, -7, 5); ell('#c98a4c', 7, 3.4, 6.4, 4.8); ell('#17121c', 12, 1, 2.4, 2);
  const o = f.s === 'warn' || f.s === 'lunge' || held ? 3.4 + sin(t * 24) : 0; if (o) { ell('#7d2430', 8, 7, 5, o); poly('#fff', 9, 5, 12, 5, 10.6, 8.4); }
  if (off) { line('#fff3dc', 1.5, 0, -4, 4, 0); line('#fff3dc', 1.5, 4, -4, 0, 0); for (let i = 0; i < 3; i++) ell('#ffb21e', cos(t * 5 + i * 2.1) * 16, -18 + sin(t * 5 + i * 2.1) * 5, 3); }
  else { ell('#c98a4c', 2, -6, 2.4, 1.6); ell(o ? '#ffcf4a' : '#fff', 2.4, -1.8, 2.4); ell('#1a0d14', 3, -1.8, 1.2); }
  x.restore();
}
function yak(f) {                                 // a shaggy load carrier with a red blanket and a bell
  const t = game.clock, ch = f.s === 'charge', off = f.s === 'dizzy', g = f.gait / 92, b = ch ? -Math.abs(sin(g * TAU)) * 3 : sin(t * 1.8) * .5, low = f.s === 'graze' ? 8 : f.s === 'warn' ? 4 + sin(t * 26) : 6;
  x.save(); x.translate(f.x + 34, f.y + 46); ell('#3a103033', 0, 1, 37, 3.6); x.scale(f.d, 1);
  const leg = (q, ph) => { const s = ch ? stride(ph, 12, 8) : [0, 0]; line('#1c151c', 8, q, -14 + b, q + s[0], s[1] - 4); };
  leg(-20, g + .5); leg(-12, g); leg(12, g + .1); leg(20, g + .6);
  const tw = sin(t * 3 + f.a) * 4; ell('#2a2028', -36, -18 + b + tw * .4, 6, 12, .3);
  ell('#3a2c34', -4, -27 + b, 31, 14); ell('#3a2c34', 13, -32 + b, 17, 13);
  for (let i = 0; i < 14; i++) { const q = -31 + i * 4.4, l = 9 + (i * 7 % 5); poly('#2a2028', q - 4, -20 + b, q + 4, -20 + b, q + sin(t * 4 + i) * 1.4 - (ch ? 4 : 0), -10 + b + l * .5); }
  poly('#c8283c', -20, -40 + b, 4, -42 + b, 7, -23 + b, -22, -22 + b); line('#ffb21e', 2.4, -22, -25 + b, 7, -26 + b); for (let i = 0; i < 4; i++) ell('#ffb21e', -16 + i * 6.4, -33 + b, 1.8);
  x.translate(31, -30 + b + low); ell('#3a2c34', 0, 0, 12, 10.5, .4); ell('#a08c8a', 8, 5, 6.4, 5.4); ell('#1c151c', 11, 4, 1.3); poly('#2a2028', -6, -8, 5, -9, 2, 1, -3, 2);
  x.strokeStyle = '#e9dcc4'; x.lineWidth = 4.4; x.lineCap = 'round'; for (const d of [-1, 1]) { x.beginPath(); x.moveTo(-1 + d * 4, -8); x.quadraticCurveTo(-1 + d * 15, -10, d * 11, -23); x.stroke(); }
  if (off) { line('#fff3dc', 1.5, 2, -4, 6, 0); line('#fff3dc', 1.5, 6, -4, 2, 0); for (let i = 0; i < 3; i++) ell('#ffb21e', cos(t * 5 + i * 2.1) * 17, -28 + sin(t * 5 + i * 2.1) * 5, 3); }
  else { ell(f.s === 'graze' ? '#fff' : '#ffcf4a', 4, -2, 2.5); ell('#1a0d14', 4.6, -2, 1.2); }
  ell('#f8c94a', -4, 13, 3.6, 4); x.restore();
}
function juka(f) {                               // a tiger leech, stretching and looping
  const t = game.clock, up = f.s === 'warn', air = f.s === 'leap', k = up || air ? 0 : (sin(f.gait * .5) + 1) / 2;
  x.save(); x.translate(f.x + 15, f.y + 14); if (f.out) x.rotate(f.spin); x.scale(f.d, 1);
  const pts = up ? [[-9, -2], [-7, -9], [-2, -17], [4 + sin(t * 30), -25]] : air ? [[-16, 1], [-6, -4], [5, -7], [16, -8]] : [[-15 + k * 6, -2], [-6, -4 - k * 11], [4, -4 - k * 11], [15 - k * 2, -2]];
  for (const [c, w] of [['#2f1a14', 10], ['#6b3a22', 7.4]]) { x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(...pts[0]); x.bezierCurveTo(...pts[1], ...pts[2], ...pts[3]); x.stroke(); }
  x.strokeStyle = '#e0a03c'; x.lineWidth = 1.7; x.beginPath(); x.moveTo(pts[0][0], pts[0][1] - 2); x.bezierCurveTo(pts[1][0], pts[1][1] - 2, pts[2][0], pts[2][1] - 2, pts[3][0], pts[3][1] - 2); x.stroke();
  ell('#2f1a14', ...pts[3], 5.4); if (up || air) ell('#d8606a', pts[3][0] + 2, pts[3][1] - (up ? 2 : 0), 3.4); ell('#2f1a14', ...pts[0], 5.6, 3.4); x.restore();
}
function salak(f) {                               // a Chinese pangolin in its overlapping scales
  const t = game.clock, ball = f.s === 'roll' || f.s === 'warn', scale = (a, b, r, u) => { ell('#4a3020', a, b, r, r * .8, u); ell('#9a6c42', a - .6, b - 1.2, r * .82, r * .6, u); ell('#c89a66', a - 1, b - 2.4, r * .4, r * .26, u); };
  x.save(); x.translate(f.x + 23, f.y + 28); if (f.out) { x.translate(0, -12); x.rotate(f.spin); x.translate(0, 12); } else ell('#1d0a2838', 0, 1, 24, 3); x.scale(f.d, 1);
  if (ball) {
    x.translate(0, -17); x.rotate(f.s === 'roll' ? f.gait / 17 : sin(t * 30) * .06); ell('#4a3020', 0, 0, 18);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 11 - r * 3; i++) { const a = i / (11 - r * 3) * TAU + r * .3; scale(cos(a) * (14 - r * 5), sin(a) * (14 - r * 5), 6.2, a + 1.4); }
    return x.restore();
  }
  const b = sin(f.gait / 5) * .8, off = f.s === 'open';
  for (const [q, p] of [[-10, 0], [11, 2]]) { const s = sin(f.gait / 6 + p) * 4; line('#6d4c34', 6, q, -9, q + s, -2); ell('#d8c0a0', q + s + 2, -1.4, 4, 2); }
  for (let i = 9; i >= 0; i--) scale(-14 - i * 2.8, -11 + i * .95 + b, 7.4 - i * .5, .3);                                // tail
  ell('#5a3c28', 0, -14 + b, 19, 11.4); for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) { const a = -15 + i * 4.4 + (r % 2) * 2; scale(a, -8 - r * 5.4 - Math.sqrt(Math.max(0, 1 - (a / 21) ** 2)) * 5 + b, 5, .35); }
  ell('#8a6040', 19, -13 + b + (off ? 3 : 0), 8.4, 5.6, .35); ell('#d8b894', 25, -10 + b + (off ? 3 : 0), 5.4, 3, .4); ell('#d8a08c', 14, -13 + b, 2.6, 3.4); scale(16, -18 + b + (off ? 3 : 0), 4, .2);
  if (off || f.out) { line('#1a0d14', 1.4, 19, -15, 22, -12); line('#1a0d14', 1.4, 22, -15, 19, -12); if (off) for (let i = 0; i < 3; i++) ell('#ffb21e', 14 + cos(t * 5 + i * 2.1) * 14, -30 + sin(t * 5 + i * 2.1) * 4, 2.8); } else { ell('#1a0d14', 21, -13.6 + b, 1.7); ell('#fff', 21.6, -14.2 + b, .6); }
  x.restore();
}
function bagh(f) {                                // a Bengal tiger
  const t = game.clock, air = f.s === 'leap', low = f.s === 'warn' ? 6 + sin(t * 26) : f.s === 'graze' ? 9 : 0, k = air ? 11 : 0;
  x.save(); x.translate(f.x + 32, f.y + 36); if (!air) ell('#1d0a2838', 0, 1, 34, 3.6); x.scale(f.d, 1);
  const leg = (c, a, b) => { line(c, 7.4, a, -15 + low * .6, a + b * .5, -7, a + b, air ? -3 : -2); ell('#fff0dc', a + b + 2, air ? -2 : -1.4, 4.6, 2.6); };
  leg('#b85a14', -17, air ? -k : 2); leg('#b85a14', 15, air ? k : 2);
  const w = sin(t * 3 + f.a) * 6; x.strokeStyle = '#e8842a'; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(-25, -22 + low); x.quadraticCurveTo(-42, -18 + low, -40, -34 + w + low); x.stroke(); ell('#2c1620', -40, -35 + w + low, 3);
  ell('#e8842a', 0, -21 + low, 28, 11.6, air ? -.16 : 0); ell('#ffb45c', -3, -26 + low, 20, 4.6); ell('#fff0dc', 3, -13 + low, 18, 4.6);
  for (let i = 0; i < 7; i++) { const a = -20 + i * 6.4; line('#2c1620', 2.6, a, -31 + low + Math.abs(i - 3) * .7, a + 2.4, -24 + low, a + .6, -18 + low); }
  leg('#e8842a', -21, air ? -k - 3 : 0); leg('#e8842a', 19, air ? k + 4 : 0);
  x.translate(27, -26 + low * .8); ell('#e8842a', -7, -9, 4); ell('#e8842a', 5, -10, 4); ell('#fff0dc', -7, -9, 2); ell('#fff0dc', 5, -10, 2);
  ell('#e8842a', 0, 0, 12.4, 11); ell('#fff0dc', 5, 4.6, 7.6, 5.6); ell('#fff0dc', -3, 6, 5, 4); for (const q of [-5, 0, 5]) line('#2c1620', 2, q, -10, q * .7, -5.4); line('#2c1620', 2, -11, 0, -6, 1); line('#2c1620', 2, -10, 5, -6, 4.4);
  ell('#d8606a', 8.4, 2, 2.6, 1.8); if (f.s === 'warn' || air) { ell('#5a1420', 6, 8, 4.4, 3); poly('#fff', 3.4, 6, 5.4, 6, 4.4, 9.4); poly('#fff', 7.4, 6, 9.4, 6, 8.4, 9.4); } else line('#2c1620', 1.3, 8, 4, 7, 6.6, 3, 7);
  if (f.s === 'dizzy') { for (const e of [-1, 6]) { line('#2c1620', 1.4, e - 1.6, -3.6, e + 1.6, -.6); line('#2c1620', 1.4, e + 1.6, -3.6, e - 1.6, -.6); } for (let i = 0; i < 3; i++) ell('#ffb21e', cos(t * 5 + i * 2.1) * 16, -20 + sin(t * 5 + i * 2.1) * 4, 3); } else for (const e of [-1, 6]) { ell('#ffe066', e, -2, 2.5); ell('#1a0d14', e + .5, -2, 1.1, 1.9); }
  x.restore();
}
function bat(f) {
  const t = game.clock, w = f.out ? 7 : sin(t * 22 + f.a) * 10; x.save(); x.translate(f.x + 13, f.y + 9); if (f.out) x.rotate(f.spin * f.d); x.scale(f.d, 1);
  for (const [d, c] of [[-1, '#3a2434'], [1, '#54364a']]) { x.fillStyle = c; x.beginPath(); x.moveTo(0, -2); x.quadraticCurveTo(d * 9, -8 - w, d * 20, -3 - w); x.quadraticCurveTo(d * 16, 1 - w * .4, d * 13, 3 - w * .5); x.quadraticCurveTo(d * 9, 0, d * 6, 5); x.quadraticCurveTo(d * 3, 2, 0, 5); x.fill(); }
  ell('#6b4458', 0, 1, 5, 6.4); ell('#7d5468', 2, -5, 4.6); poly('#7d5468', -1, -8, 0, -14, 2.4, -8.6); poly('#7d5468', 3, -8.6, 6, -13, 6, -7); ell('#ffb06a', 3, -5.4, 1.2); ell('#ffb06a', 5.6, -5.4, 1.1); x.restore();
}
function bhalu(f) {                               // a Himalayan black bear, with a pale crescent on its chest
  const t = game.clock, ch = f.s === 'charge', up = f.s === 'warn' ? 1 : 0, g = f.gait / 80, b = ch ? -Math.abs(sin(g * TAU)) * 3 : sin(t * 2) * .5, K = '#1c1a22', D = '#34313c';
  x.save(); x.translate(f.x + 29, f.y + 38); ell('#1d0a2838', 0, 1, 31, 3.6); x.scale(f.d, 1);
  if (up) {                                      // stands and roars
    line(K, 12, -7, -20, -9, -4); line(K, 12, 7, -20, 9, -4); ell(K, 0, -36, 18, 24); ell(D, -5, -42, 9, 15); const w = sin(t * 22) * 2; line(K, 10, -11, -48, -23, -56 + w); line(K, 10, 11, -48, 24, -58 - w); for (const q of [-25, 25]) for (let i = -1; i < 2; i++) line('#e8dcc8', 1.6, q + i * 3, -60, q + i * 3.6, -66);
    x.strokeStyle = '#f0dcb0'; x.lineWidth = 5; x.beginPath(); x.moveTo(-10, -52); x.quadraticCurveTo(1, -40, 12, -52); x.stroke(); x.translate(3, -64);
  } else {
    const leg = (c, a, ph) => { const s = ch ? stride(ph, 12, 8) : [0, 0], e = limb(c, 9, a, -18 + b, a + s[0], s[1] - 3, 8.6, 8.6, 1); ell(c, e[0] + 2, e[1] + 1, 6, 3.4); };
    leg('#111018', -13, g + .55); leg('#111018', 16, g + .1); ell(K, -2, -22 + b, 27, 15); ell(K, 12, -26 + b, 15, 13); ell(D, -5, -30 + b, 17, 5.4); leg(K, -19, g); leg(K, 10, g + .65);
    x.translate(27, -25 + b + (f.s === 'graze' ? 5 + sin(t * 3) * 1.4 : 0)); line('#f0dcb0', 3.4, -9, 10, -3, 13);
  }
  ell(K, -7, -9, 4.4); ell(K, 5, -10, 4.4); ell('#6d5a5c', -7, -9, 2); ell(K, 0, 0, 12, 10.6); ell(D, -3, -4, 6, 3.6); ell('#b08a5c', 9, 3, 6.6, 5); ell('#120c10', 13.4, .6, 2.6, 2);
  if (up || ch) { ell('#7a1f2c', 9, 6, 4, 2.6); poly('#fff', 6.6, 4.6, 8.4, 4.6, 7.6, 7.6); poly('#fff', 10, 4.6, 11.8, 4.6, 11, 7.6); }
  if (f.s === 'dizzy') { line('#fff3dc', 1.6, 1, -5, 5, -1); line('#fff3dc', 1.6, 5, -5, 1, -1); for (let i = 0; i < 3; i++) ell('#ffb21e', cos(t * 5 + i * 2.1) * 16, -18 + sin(t * 5 + i * 2.1) * 4, 3); } else { ell(f.s === 'graze' ? '#fff' : '#ffcf4a', 3, -3, 2.3); ell('#120c10', 3.7, -2.9, 1.2); }
  x.restore();
}
function kasturi(f) {                             // a musk deer: no antlers, big ears and two small tusks
  const t = game.clock, air = !f.out && f.y < (f.home ?? f.y) - 1, k = air ? 1 : 0, br = air ? 0 : sin(t * 3) * .5; x.save(); x.translate(f.x + 17, f.y + 32); if (f.out) { x.translate(0, -14); x.rotate(f.spin * f.d); x.translate(0, 14); } else if (!air) ell('#1d0a2838', 0, 1, 17, 2.6); x.scale(f.d, 1);
  const leg = (c, a, d) => { line(c, 3.2, a, -14, a + d * .4, -7, a + d, -1); ell('#1c1410', a + d + .6, -.8, 2, 1.4); };
  leg('#4a3426', -8, -9 * k); leg('#4a3426', 8, 9 * k); ell('#7d5c40', 0, -18 + br, 14, 7.4, -.1 - k * .12); ell('#94704e', -3, -21 + br, 10, 3.6); for (let i = 0; i < 5; i++) ell('#c9a880', -8 + i * 4, -20 + (i % 2) * 3 + br, 1.3); ell('#e8dcc8', -13.4, -18 + br, 3, 3.6); leg('#6d4e36', -10, -11 * k); leg('#6d4e36', 10, 11 * k);
  line('#7d5c40', 6.4, 9, -20 + br, 14, -28 + br); ell('#94704e', 16, -30 + br, 7, 5, .3); ell('#4a3426', 21.6, -28.4 + br, 2, 1.7); for (const [q, r] of [[10, -.5], [14.6, -.1]]) { x.save(); x.translate(q, -34 + br); x.rotate(r + sin(t * 4 + f.a) * .1); ell('#6d4e36', 0, -5, 2.8, 7); ell('#d8a898', .4, -4.6, 1.4, 4.6); x.restore(); }
  line('#fffaf0', 1.7, 18.6, -26 + br, 18, -21.4 + br); if (f.out) line('#1c1410', 1.4, 14, -32, 18, -30); else { ell('#1c1410', 16.6, -31 + br, 1.7); ell('#fff', 17.1, -31.6 + br, .6); } x.restore();
}
function haans(f) {                               // a bar-headed goose, which crosses the Himalaya twice a year
  const t = game.clock, w = f.out ? 9 : sin(t * 10 + f.a) * 13; x.save(); x.translate(f.x + 17, f.y + 13); if (f.out) x.rotate(f.spin * f.d); x.scale(f.d, 1);
  poly('#8d95a4', -4, -2, 8, -2, -9, -3 - w); poly('#d8dce4', -13, 0, -24, -3, -22, 4, -12, 5); ell('#c4cad4', 0, 1, 15, 7.4); ell('#eef0f4', -5, 4, 9, 4); line('#5a6270', 6, 11, -1, 18, -7, 21, -11); line('#f4f6f8', 2.4, 12, -4, 18, -10); ell('#f4f6f8', 22, -12, 5.4, 4.8); line('#1a1c24', 1.8, 18, -14.6, 22, -17); line('#1a1c24', 1.8, 17.4, -11, 20.6, -14); poly('#f0a02c', 26, -13.4, 33, -10.4, 26, -9.6);
  poly('#a8b0be', -7, 0, 8, 0, -6, -4 - w); poly('#2c303c', -4.4, -2.4 - w * .7, 0, -2 - w * .5, -6, -4 - w); if (f.out) line('#1a1c24', 1.3, 22, -14, 25, -11); else ell('#1a1c24', 23.4, -12.6, 1.2); x.restore();
}
const draws = { bhalu, kasturi, haans, bagh, bat, yak, monkey, buffalo, boar, croc, pigeon, tempo, naur, giddha, kukur, juka, salak };
export function foes(see) {
  for (const f of game.foes) if (f.on && see(f.x)) { if (f.kind === 'croc' || f.kind === 'kukur') draws[f.kind](f); else lit(f.x - 44, f.y - 46, f.w + 88, f.h + 62, () => draws[f.kind](f)); }
  for (const f of game.fruit) { if (f.feather) { feather(f); continue; } ell('#7da33a', f.x + 6, f.y + 6, 7); ell('#b5d45e', f.x + 4, f.y + 4, 3); }
  for (const r of game.rocks) { if (game.level.data.rockfall.snow) { snowball(r); continue; } x.save(); x.translate(r.x + 15, r.y + 15); x.rotate(r.a); poly('#8d8078', -16, -4, -9, -14, 5, -16, 15, -7, 15, 6, 6, 15, -8, 14, -16, 6); poly('#b3a59a', -12, -4, -7, -12, 4, -13, 2, -4); line('#6a5e58', 2, 3, 2, 9, 8); x.restore(); }
}
