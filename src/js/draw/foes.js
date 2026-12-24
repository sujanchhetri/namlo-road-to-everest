// Monkeys, buffalo, fruit and rocks.
import { TAU, ease } from '../config.js';
import { game } from '../state.js';
import { x, poly, ell, line, limb, stride } from './canvas.js';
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
export function foes(see) {
  for (const f of game.foes) if (f.on && see(f.x)) (f.kind === 'monkey' ? monkey : buffalo)(f);
  for (const f of game.fruit) { ell('#7da33a', f.x + 6, f.y + 6, 7); ell('#b5d45e', f.x + 4, f.y + 4, 3); }
  for (const r of game.rocks) { x.save(); x.translate(r.x + 15, r.y + 15); x.rotate(r.a); poly('#8d8078', -16, -4, -9, -14, 5, -16, 15, -7, 15, 6, 6, 15, -8, 14, -16, 6); poly('#b3a59a', -12, -4, -7, -12, 4, -13, 2, -4); line('#6a5e58', 2, 3, 2, 9, 8); x.restore(); }
}
