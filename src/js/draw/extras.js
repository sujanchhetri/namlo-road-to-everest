// Things that belong to the second stages: torches, fireflies, butter lamps, mud, kites, prayer wheels, stone doors, caves and tea sheds.
import { T, clamp } from '../config.js';
import { game } from '../state.js';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from './canvas.js';
const { sin, cos, PI, floor, max, min } = Math;
const at = (a, b, s, f) => { x.save(); x.translate(a, b); x.scale(s, s); f(); x.restore(); };

function flame(a, b, s) {
  const t = game.clock, w = sin(t * 11 + a) * 2 * s;
  for (const [c, h, r] of [['#e8590c', 22, 7], ['#ffb21e', 16, 5], ['#fff0b0', 9, 2.8]]) { x.fillStyle = c; x.beginPath(); x.moveTo(a - r * s, b); x.quadraticCurveTo(a - r * s, b - h * .5 * s, a + w, b - h * s); x.quadraticCurveTo(a + r * s, b - h * .5 * s, a + r * s, b); x.quadraticCurveTo(a, b + r * .7 * s, a - r * s, b); x.fill(); }
}
export const torch = (a, b, s = 1) => at(a, b, s, () => {
  line('#3a2418', 6, 0, 0, 0, -48); line('#6b4a30', 3, -1, 0, -1, -48); poly('#4a3020', -7, -56, 7, -56, 4, -42, -4, -42); ell('#ffb21e22', 0, -62, 30); flame(0, -56, 1.15);
  for (let i = 0; i < 3; i++) { const q = (game.clock * .7 + i / 3) % 1; x.globalAlpha = 1 - q; ell('#ffcf4a', sin(q * 8 + i) * 7, -72 - q * 34, 1.5); } x.globalAlpha = 1;
});
export const fireflies = (a, b, s = 1) => at(a, b, s, () => {
  for (let i = 0; i < 15; i++) { const t = game.clock * (.5 + rnd(i) * .5) + i * 2, q = sin(t) * 60 * rnd(i + 3) + sin(t * .4 + i) * 26, y = cos(t * 1.3) * 34 * rnd(i + 6) - 10, k = .35 + .65 * sin(t * 3 + i) ** 2; x.globalAlpha = k; ell('#d8ff6a44', q, y, 7); ell('#f2ffb0', q, y, 1.9); } x.globalAlpha = 1;
});
export const butter = (a, b, s = 1) => at(a, b, s, () => { // three butter lamps on a stone shelf
  rr('#6d4c3c', -26, -10, 52, 10, 2); rect('#8d6a52', -26, -10, 52, 3);
  for (const q of [-15, 0, 15]) { poly(grad(q - 6, 0, q + 6, 0, '#a8762a', '#f0cc6a', '#a8762a'), q - 6, -20, q + 6, -20, q + 3, -10, q - 3, -10); flame(q, -20, .5); }
});
export function mud(s) {                         // wet earth sliding downhill
  const { x: a, y: b, w, v } = s, t = game.clock;
  x.fillStyle = '#5a3a28'; x.beginPath(); x.moveTo(a, b - 1); for (let q = 0; q <= w; q += 12) x.lineTo(a + q, b - 2 + sin((q - t * v) / 17) * 1.8); for (let q = w; q >= 0; q -= 12) x.lineTo(a + q, b + 15 + sin(q / 21 + a) * 5); x.fill();
  x.save(); x.beginPath(); x.rect(a, b - 5, w, 24); x.clip();
  for (let i = 0; i < w / 26; i++) { const q = a + ((((i * 26 + t * v) % w) + w) % w), l = 14 + rnd(i) * 16; line('#a87a56', 2.4, q, b + 2 + (i % 3) * 3.4, q + l, b + 1 + (i % 3) * 3.4); if (i % 4 === 0) ell('#3f281c', q + 6, b + 8, 3.6, 2.4); }
  x.restore(); x.globalAlpha = .5; line('#e8f0f0', 1.4, a + 4, b - 1.5, a + w - 4, b - 1.5); x.globalAlpha = 1;
}
const KITES = [['#d2303c', '#ffb21e'], ['#2f6fc4', '#fff3dc'], ['#3c9a50', '#ffd766'], ['#8a4a9c', '#ffcf6b'], ['#e8730c', '#fff3dc']];
export function kite(h, i) {                     // a Nepali fighter kite, with the ring on its string
  const t = game.clock, [c, d] = KITES[i % 5], held = game.p.hook === h, a = h.x + sin(t * 1.3 + i) * 7, b = h.y - 74 + (held ? 10 : 0) + sin(t * 2 + i) * 3, r = sin(t * 1.7 + i) * .16 + (held ? .12 : 0);
  x.strokeStyle = '#5b3a35'; x.lineWidth = 1.8; x.beginPath(); x.moveTo(a, b + 8); x.quadraticCurveTo(h.x + 5, h.y - 36, h.x, h.y - 8); x.stroke();
  x.save(); x.translate(a, b); x.rotate(r); poly(c, 0, -36, 34, 0, 0, 36, -34, 0); poly(d, 0, -36, 34, 0, 0, 0); poly(d, 0, 36, -34, 0, 0, 0); line('#3a2418', 1.8, 0, -36, 0, 36); x.strokeStyle = '#3a2418'; x.beginPath(); x.moveTo(-34, 0); x.quadraticCurveTo(0, -20, 34, 0); x.stroke();
  poly(c, -7, 34, 7, 34, 0, 46); for (let k = 0; k < 6; k++) { const y = 50 + k * 8; ell(k % 2 ? d : c, sin(t * 6 + k * .9) * (2 + k), y, 3.4, 2.4); } x.restore();
}
export function wheels(see) {                    // mani wheels: they glow while their door is open
  for (const w of game.level.wheels) if (see(w.x)) {
    const a = w.x, b = w.y, on = w.t > 0;
    if (on) ell('#ffcf4a33', a, b - 40, 46);
    rect('#6d3a2c', a - 24, b - 8, 48, 8); for (const q of [-21, 21]) line('#7d4a34', 5, a + q, b - 6, a + q, b - 70); poly('#a83e2c', a - 32, b - 68, a, b - 84, a + 32, b - 68); poly('#d2603c', a - 32, b - 68, a, b - 84, a - 2, b - 80, a - 22, b - 68);
    rr(grad(a - 15, 0, a + 15, 0, '#7d4a14', '#f8c94a', '#fff0b0', '#c98a22', '#7d4a14'), a - 15, b - 62, 30, 48, 5); rect('#a8323a', a - 15, b - 58, 30, 4); rect('#a8323a', a - 15, b - 22, 30, 4);
    for (let i = 0; i < 5; i++) { const u = ((i / 5 + w.a * .16) % 1) * 2 - 1; if (u > -.92 && u < .92) { x.globalAlpha = 1 - u * u * .7; rect('#6d2418', a + u * 13 - 1.6, b - 50, 3.2 * (1 - Math.abs(u) * .5), 22); rect('#6d2418', a + u * 13 - 3, b - 44, 5 * (1 - Math.abs(u) * .5), 2.4); } } x.globalAlpha = 1;
    if (on) { x.strokeStyle = '#fff3dc'; x.lineWidth = 4; x.beginPath(); x.arc(a, b - 100, 9, -PI / 2, -PI / 2 + PI * 2 * w.t / w.time); x.stroke(); }
  }
}
export function door(s) {                        // a carved stone slab that slides up into the ceiling
  const { x: a, w, h, y0, y } = s; x.save(); x.beginPath(); x.rect(a - 8, y0, w + 16, h); x.clip();
  rect(grad(a, 0, a + w, 0, '#8d6a58', '#c09a80', '#7a584a'), a, y, w, h); for (let q = y + 14; q < y + h - 6; q += 38) { rect('#6d4a3e', a + 7, q, w - 14, 28); rect('#a8806a', a + 10, q + 3, w - 20, 22); ell('#e0a03c', a + w / 2, q + 14, 5.4); ell('#8a5a24', a + w / 2, q + 14, 2.4); }
  rect('#f0d0b040', a, y, 4, h); rect('#3a201c55', a + w - 5, y, 5, h); x.restore();
  for (const q of [a - 7, a + w + 1]) rect('#5a3a30', q, y0, 6, h);
}
export function halls(see) {                     // the hollow inside of a cliff, with old paintings on the back wall
  for (const [a, b, w, h] of game.level.data.halls ?? []) if (see(a * T, w * T)) {
    const l = max(a * T, game.cam.x - 10), r = min((a + w) * T, game.cam.x + view.W + 10), y = b * T, e = y + h * T; if (r <= l) continue;
    rect(grad(0, y, 0, e, '#4a2c2c', '#7a4a3c'), l, y, r - l, e - y);
    for (let q = floor(l / 150) * 150; q < r; q += 150) {
      const k = rnd(q), c = q + 40, v = e - 178 - k * 30; if (c < a * T + 30 || c + 70 > (a + w) * T) continue;
      if (k > .55) { rr('#9c5a44', c, v, 66, 74, 4); rr('#c98a5c', c + 5, v + 5, 56, 64, 3); ell('#e8b04a', c + 33, v + 28, 17); ell('#a83e2c', c + 33, v + 27, 10); poly('#a83e2c', c + 15, v + 62, c + 33, v + 38, c + 51, v + 62); ell('#5a8a8a', c + 14, v + 18, 5); ell('#5a8a8a', c + 52, v + 18, 5); }   // a faded mural
      else { rr('#38201f', c, v + 10, 42, 56, 18); rr('#2a1618', c + 6, v + 18, 30, 48, 14); }                               // a niche
    }
    for (let q = floor(l / 44) * 44; q < r; q += 44) poly('#00000018', q, y, q + 16 + rnd(q) * 14, y, q + 10, e);
  }
}
export function drips() {                        // loose stones in place of icicles
  for (const i of game.level.ice) if (i.s !== 'gone') { const q = i.x + 9 + (i.s === 'shake' ? sin(game.clock * 70) * 2.6 : 0); poly('#5a3a30', q - 12, i.y - 2, q + 12, i.y - 2, q + 5, i.y + i.h * .7, q, i.y + i.h, q - 7, i.y + i.h * .6); poly('#a87a5c', q - 10, i.y - 2, q, i.y - 2, q - 2, i.y + i.h * .8, q - 7, i.y + i.h * .5); }
}
export function shed(l) {                        // a tin roof on poles, for pickers and for porters
  const a = l.x, b = l.y, w = l.w, g = b + l.legs, wet = game.sky > .5;
  rect('#2a1c1838', a + 6, b + 8, w - 12, l.legs - 8); for (const q of [a + 9, a + w - 9]) line('#6b4a30', 6, q, b + 8, q, g); rr('#8a6038', a + 16, g - 20, w - 32, 6, 2); for (const q of [a + 24, a + w - 24]) line('#6b4a30', 4, q, g - 16, q, g);
  poly(grad(0, b - 4, 0, b + 14, '#c9d2d8', '#7d8a94'), a - 7, b + 12, a + 4, b - 3, a + w - 4, b - 3, a + w + 7, b + 12); for (let q = a + 2; q < a + w; q += 11) line('#5a667066', 1.6, q, b - 2, q - 2, b + 11); line('#eef4f8', 2, a + 5, b - 2, a + w - 5, b - 2);
  if (wet) for (let i = 0; i < 7; i++) { const k = (game.clock * 3 + rnd(i + a)) % 1; ell('#ffffff', a + rnd(i + a + floor(game.clock * 3 + rnd(i + a))) * w, b - 4 - sin(k * PI) * 13, 2.4); }
}
export function lost(see) {                      // the climber in the snow, until he is in the doko
  const c = game.level.data.carry; if (!c || game.p.load || !see(c.x * T)) return;
  const t = game.clock; at(c.x * T, c.y * T, 1, () => {
    ell('#ffffff', 0, -2, 34, 8); x.save(); x.translate(4, -8); x.rotate(-.12); rr('#c9500c', -20, -10, 34, 16, 8); rr('#f0820f', -18, -11, 28, 9, 5); x.restore(); line('#2c3548', 7, -14, -6, -30, -3); ell('#d3936a', 18, -15, 6.4); x.fillStyle = '#c9500c'; x.beginPath(); x.arc(18, -16, 8.4, PI * .75, PI * 2.05); x.fill(); ell('#ffffffcc', 4, -18, 11, 3);
    const w = sin(t * 5) * 5; line('#f0820f', 5, 8, -16, 14 + w, -34); ell('#2c3548', 14 + w, -36, 3.4); ell('#fff0b066', 14 + w, -40, 17); ell('#fff6d0', 14 + w, -40, 4);
  });
}
export function passenger(b) {                   // looks out over the edge of the doko
  rr('#c9500c', -17, -12 + b, 17, 16, 7); ell('#d3936a', -7, -17 + b, 5.6); x.fillStyle = '#c9500c'; x.beginPath(); x.arc(-8, -18 + b, 7.6, PI * .7, PI * 2); x.fill(); ell('#fff6e8', -11, -21 + b, 3.2, 1.6); line('#1a0d14', 1.2, -5, -17 + b, -3, -17 + b);
}
