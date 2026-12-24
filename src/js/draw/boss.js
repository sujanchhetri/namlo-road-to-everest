// Thulo Bandar, a big grey langur in a stolen marigold garland, plus his gates and shockwaves.
import { TAU, clamp } from '../config.js';
import { game } from '../state.js';
import { fighting } from '../boss.js';
import { x, ell, line, limb, rr, poly } from './canvas.js';
const { sin, cos, abs } = Math;
const FUR = '#a9a3b4', LIGHT = '#d6d0dc', SHADE = '#7d768c', SKIN = '#2b2230';

let shut = 0;
function gate(px, ground) {                      // bamboo poles that rise from the ground
  const h = 96 * shut;
  if (h < 2) return;
  for (let i = -1; i < 2; i++) { const a = px + i * 11, t = ground - h + abs(i) * 7; line('#7b8f3a', 8, a, ground, a, t); line('#b9c763', 2.5, a - 2, ground, a - 2, t); for (let y = ground - 20; y > t + 6; y -= 24) line('#5f7030', 2, a - 4, y, a + 4, y); }
  for (const k of [.35, .75]) line('#e8d3a0', 4, px - 16, ground - h * k, px + 16, ground - h * k - 3);
}
function wave(w) {
  const y = w.y + w.h, k = 1 + sin(game.clock * 30) * .12;
  x.save(); x.translate(w.x + 12, y); x.scale(w.d, k);
  x.fillStyle = '#c9a57e'; x.beginPath(); x.moveTo(-20, 0); x.quadraticCurveTo(2, -4, 4, -22); x.quadraticCurveTo(17, -14, 14, 0); x.fill();
  x.fillStyle = '#fff3dc'; x.beginPath(); x.moveTo(-6, 0); x.quadraticCurveTo(5, -5, 6, -16); x.quadraticCurveTo(13, -9, 11, 0); x.fill();
  x.restore();
}

function garland(bob) {
  for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI; ell(i % 2 ? '#ffb21e' : '#e8730c', 4 + cos(a) * 15, -40 + bob + sin(a) * 17, 4); }
}
function body(b) {
  const t = game.clock, s = b.s, dizzy = s === 'dizzy', air = s === 'leap' || s === 'out';
  const down = s === 'crouch' ? 8 : dizzy ? 5 : 0, bob = sin(t * (dizzy ? 5 : 2.6)) * 1.2 + down, sway = dizzy ? sin(t * 4) * .09 : 0;
  const tw = sin(t * 2.4) * 6;
  x.lineCap = 'round'; x.strokeStyle = SHADE; x.lineWidth = 5; x.beginPath(); x.moveTo(-16, -10); x.bezierCurveTo(-46, -6, -50, -40 + tw, -36, -62 + tw); x.quadraticCurveTo(-28, -74 + tw, -22, -64 + tw); x.stroke(); ell(LIGHT, -22, -64 + tw, 4);
  const foot = air ? [[-14, 2], [12, -4]] : [[-14, -2], [17, -2]];
  const leg = (c, ax, f) => { const e = limb(c, 10, ax, -16 + bob, f[0], f[1], 11, 11, 1); ell(SKIN, e[0] + 3, e[1], 7, 3.4); };
  leg(SHADE, -8, foot[0]);
  x.rotate(sway);
  // far arm
  const far = air ? [22, -62] : dizzy ? [16, -8] : s === 'roar' ? [30, -66 + sin(t * 30) * 2] : [22, -10];
  let h = limb(SHADE, 8, 8, -38 + bob, far[0], far[1], 17, 17, -1); ell(SKIN, h[0], h[1], 4.6);
  ell(FUR, -2, -24 + bob, 21, 20); ell(FUR, 2, -36 + bob, 17, 14); ell(LIGHT, 6, -24 + bob, 12, 14);
  leg(FUR, 4, foot[1]);
  garland(bob);
  head(b, bob, t);
  // near arm: wind up, throw, beat the chest or hang
  const wind = s === 'throw' && b.shots > 0 && b.t < .38;
  const near = wind ? [-22, -70] : s === 'throw' && b.t > .5 && b.t < .75 ? [32, -46] : air ? [-20, -66] : s === 'roar' ? [8 + sin(t * 26) * 9, -34] : dizzy ? [-18, -4] : [-16, -6];
  h = limb(FUR, 9, -10, -38 + bob, near[0], near[1], 17, 18, -1); ell(SKIN, h[0], h[1], 5);
  if (wind) { ell('#7da33a', h[0], h[1] - 7, 7); ell('#b5d45e', h[0] - 2, h[1] - 9, 2.6); }
}
function head(b, bob, t) {
  const s = b.s, dizzy = s === 'dizzy' || s === 'hit' || s === 'out', y = -56 + bob, roar = s === 'roar';
  ell(LIGHT, 7, y, 18, 16.5); for (let i = 0; i < 7; i++) { const a = -2.6 + i * .36; line(LIGHT, 4, 7 + cos(a) * 14, y + sin(a) * 13, 7 + cos(a) * 21, y + sin(a) * 19); }
  ell(SKIN, -9, y - 1, 4.5); ell(SKIN, 11, y + 2, 12, 11.5);
  if (dizzy) for (const e of [7, 16]) { line('#fff3dc', 1.8, e - 2.4, y - 3, e + 2.4, y + 2); line('#fff3dc', 1.8, e + 2.4, y - 3, e - 2.4, y + 2); }
  else for (const e of [7, 16]) { ell('#ffcf4a', e, y - .5, 3.2); ell('#1a0d14', e + .8, y - .3, 1.6); }
  if (!dizzy) { line(LIGHT, 3, 2.5, y - 6.5, 9, y - 3.6); line(LIGHT, 3, 20, y - 6.5, 14, y - 3.6); }
  if (roar) { ell('#8a2d34', 12, y + 8, 5, 5); poly('#fff', 8, y + 4.6, 11, y + 4.6, 9.5, y + 8); poly('#fff', 13, y + 4.6, 16, y + 4.6, 14.5, y + 8); } else line('#8f7f92', 1.6, 7, y + 7, 12, y + (dizzy ? 5.6 : 8), 17, y + 6.6);
  if (s === 'dizzy') for (let i = 0; i < 4; i++) ell('#ffb21e', 7 + cos(t * 5 + i * TAU / 4) * 24, y - 22 + sin(t * 5 + i * TAU / 4) * 6, 3.6);
}

export function boss(see) {
  const b = game.boss;
  if (!b) return;
  shut += ((fighting(b) ? 1 : 0) - shut) * .15;
  for (const g of [b.lo - 10, b.hi + 10]) if (see(g)) gate(g, b.ground);
  if (!b.on || !see(b.x, b.w)) return;
  for (const w of b.waves) wave(w);
  const cx = b.x + b.w / 2;
  if (!b.beaten) { const k = clamp(1 - (b.ground - b.y - b.h) / 260, .4, 1); ell('#3a103033', cx, b.ground + 1, 34 * k, 4 * k); }
  x.save(); x.translate(cx, b.y + b.h);
  if (b.s === 'out') { x.translate(0, -32); x.rotate(b.spin * b.d); x.translate(0, 32); }
  if (b.s === 'hit') x.globalAlpha = sin(game.clock * 50) > 0 ? 1 : .55;
  x.scale(b.d * (1 + b.sq * .6), 1 - b.sq * .6);
  body(b); x.restore();
}
