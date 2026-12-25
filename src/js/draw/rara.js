// Rara's scenery: snowy pines, stone cabins, the lakeside temple, the great nest, lake ice, crusted snow and the mirror in the lake.
import { T, clamp } from '../config.js';
import { game } from '../state.js';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from './canvas.js';
import { trunk, ledge } from './scenery.js';
import { hero } from './hero.js';
import { floodAt } from '../platforms.js';
const { sin, cos, max, min, floor, PI, abs } = Math;
const at = (a, b, s, f) => { x.save(); x.translate(a, b); x.scale(s, s); f(); x.restore(); };

function tiers(h, w, n, sway) {                  // boughs from the ground up, each with its own snow
  for (let k = 0; k < n; k++) {
    const u = k / n, y = -h * (.14 + u * .78), q = w * (1 - u * .8), t = h * .27, s = sway * (1 + k);
    x.fillStyle = grad(-q, 0, q, 0, '#12382f', '#2a6650', '#1b4a3c'); x.beginPath(); x.moveTo(s, y - t); x.quadraticCurveTo(q * .4 + s, y - t * .3, q + s, y + t * .16); for (let i = 0; i <= 6; i++) x.lineTo(q - i * q / 3 + s, y + t * (i % 2 ? .02 : .2)); x.quadraticCurveTo(-q * .4 + s, y - t * .3, s, y - t); x.fill();
    x.fillStyle = '#f6fafd'; x.beginPath(); x.moveTo(s, y - t); x.quadraticCurveTo(q * .36 + s, y - t * .36, q * .84 + s, y + t * .05); x.quadraticCurveTo(q * .4 + s, y - t * .06, q * .18 + s, y - t * .2); x.quadraticCurveTo(-q * .1 + s, y - t * .02, -q * .4 + s, y - t * .12); x.quadraticCurveTo(-q * .66 + s, y + t * .06, -q * .9 + s, y + t * .1); x.quadraticCurveTo(-q * .4 + s, y - t * .34, s, y - t); x.fill();
    x.fillStyle = '#b9d0e4'; x.beginPath(); x.moveTo(-q * .9 + s, y + t * .1); x.quadraticCurveTo(-q * .4 + s, y - t * .34, s, y - t); x.quadraticCurveTo(-q * .34 + s, y - t * .12, -q * .9 + s, y + t * .1); x.fill();
  }
}
export const pine = (a, b, s = 1) => at(a, b, s, () => { trunk(40, 6, ['#33241f', '#6b4a3c', '#94705a']); tiers(142, 46, 5, sin(game.clock * .9 + a) * .35); ell('#f6fafd', 0, 0, 24, 4); });
export const pineTall = (a, b, s = 1) => at(a, b, 1, () => { // rises out of the lake shore behind the boughs you climb. s: 1 is about ten tiles
  const h = 420 * s; x.fillStyle = grad(-11, 0, 11, 0, '#2c1f1b', '#6b4a3c', '#3f2c25'); x.fillRect(-10, -h + 30, 20, h - 30); for (let i = 0; i < h / 34; i++) line('#2a191a66', 1.6, -7 + (i % 3) * 5, -i * 34, -5 + (i % 3) * 5, -i * 34 - 20);
  x.translate(0, -h + 118); tiers(140, 50, 5, sin(game.clock * .8 + a) * .3);
});
export function bough(l) {                       // a wide snowy branch
  const r = l.x + l.w, y = l.y, w = sin(game.clock * .9 + l.x) * 1.6;
  line('#4a3329', 9, l.x - 4, y + 8, r + 4, y + 8);
  for (let q = l.x - 8, i = 0; q < r + 10; q += 15, i++) poly(i % 2 ? '#1b4a3c' : '#2a6650', q - 11, y + 7, q + 12, y + 7, q + 3 + w, y + 28 + (i % 3) * 5);
  x.fillStyle = '#b9d0e4'; x.beginPath(); x.roundRect(l.x - 7, y + 1, l.w + 14, 11, 6); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(l.x - 5, y - 2, l.w + 10, 9, 5); x.fill();
}
export const cabin = (a, b, s = 1) => at(a, b, s, () => { // stone and timber, with a flat snowy roof and firewood
  rect('#6d6470', 0, -76, 112, 76); for (let y = 0; y < 5; y++) for (let i = 0; i < 6; i++) rr(['#7d7480', '#8a828c', '#746b78'][(i + y) % 3], 2 + i * 18.4 + (y % 2) * 5, -74 + y * 15, 15, 12, 3);
  for (const y of [-46, -78]) rect('#5a3a28', -2, y, 116, 5);
  rect('#4a2c1c', 44, -40, 26, 40); rect('#2c1a12', 47, -37, 20, 37); for (const q of [12, 82]) { rect('#4a2c1c', q, -36, 20, 20); rect('#ffcf6b', q + 3, -33, 14, 14); line('#4a2c1c', 2, q + 10, -33, q + 10, -19); }
  rect('#5a3a28', -10, -88, 132, 11); for (let i = 0; i < 9; i++) ell(i % 2 ? '#9a6b42' : '#7d5232', -2 + i * 14.6, -92, 6); x.fillStyle = '#b9d0e4'; x.beginPath(); x.roundRect(-13, -103, 138, 12, 6); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.roundRect(-12, -107, 136, 12, 6); x.fill();
  rect('#5a4a52', 84, -124, 12, 20); rect('#fff', 82, -127, 16, 5); for (let i = 0; i < 4; i++) { const q = (game.clock * .22 + i / 4) % 1; x.globalAlpha = .5 * (1 - q); ell('#eef2f6', 90 + sin(q * 5 + a) * 7 + q * 18, -128 - q * 54, 5 + q * 9); x.globalAlpha = 1; }
});
export const temple2 = (a, b, s = 1) => at(a, b, s, () => { // a small wooden shrine by the lake, hung with bells
  rect('#7d7480', -48, -14, 96, 14); rect('#f6fafd', -50, -17, 100, 5); rect('#7a4e2c', -30, -66, 60, 52); rect('#4a2c1a', -11, -50, 22, 36); for (const q of [-28, 28]) line('#5a361c', 5, q, -14, q, -66); poly('#5a3a28', -52, -62, -22, -92, 22, -92, 52, -62); poly('#fff', -48, -66, -22, -94, 22, -94, 48, -66, 30, -72, 0, -70, -26, -73);
  poly('#5a3a28', -30, -92, 0, -122, 30, -92); poly('#fff', -26, -96, 0, -124, 26, -96, 10, -100, -8, -98); line('#f8c94a', 3, 0, -122, 0, -138); poly('#c8283c', 0, -138, 18 + sin(game.clock * 5) * 3, -133, 0, -127);
  for (const q of [-18, 0, 18]) { const w = sin(game.clock * 2 + q) * 2; line('#5a361c', 1, q, -62, q + w, -55); ell('#e2a21f', q + w, -53, 3.4, 4); }
});
export const nest = (a, b, s = 1) => at(a, b, s, () => { // twigs, and two very large eggs
  ell('#4a3329', 0, -10, 74, 17); for (let i = 0; i < 44; i++) { const u = rnd(i) * PI * 2, q = cos(u) * 66, y = -13 + sin(u) * 11; line(['#6b4a30', '#94705a', '#3a2820'][i % 3], 3, q - 13, y + rnd(i + 3) * 7 - 3, q + 15, y - rnd(i + 5) * 9); }
  ell('#f4e6cc', -15, -25, 13, 17, -.14); ell('#f4e6cc', 13, -24, 13, 17, .16); for (let i = 0; i < 9; i++) ell('#c99a6a', -20 + i * 4.8, -29 + (i * 7) % 13, 1.6); for (let i = 0; i < 12; i++) line(i % 2 ? '#94705a' : '#6b4a30', 3.4, -62 + i * 10, -6 - (i % 3) * 3, -42 + i * 10, -13 + (i % 3) * 4); ell('#fff', -44, -2, 24, 4); ell('#fff', 46, -2, 22, 4);
});
const clip = (s, f) => { const b = min(game.cam.y + view.H + 4, s.y + s.h), t = max(s.y, game.cam.y - 40), l = max(s.x, game.cam.x - 10), r = min(s.x + s.w, game.cam.x + view.W + 10); if (b <= t || r <= l) return; x.save(); x.beginPath(); x.rect(l, t, r - l, b - t); x.clip(); f(t, b, l, r); x.restore(); };
export function frozen(s) {                      // clear lake ice with cracks and trapped bubbles, over deep water
  clip(s, (t, b, l, r) => {
    rect(grad(0, s.y, 0, s.y + 220, '#c4e8f6', '#5fb0d8', '#1f5a94'), l, t, r - l, b - t);
    for (let q = floor(l / 70) * 70; q < r; q += 70) { const k = rnd(q); line('#ffffffb0', 1.6, q, s.y + 3, q + 16 + k * 20, s.y + 24, q + 6 + k * 40, s.y + 48); line('#ffffff66', 1.2, q + 16 + k * 20, s.y + 24, q + 52, s.y + 30); for (let i = 0; i < 3; i++) ell('#ffffff55', q + 20 + rnd(q + i) * 44, s.y + 40 + rnd(q + i + 4) * 60, 2 + rnd(i + q) * 3); }
    rect('#ffffff', l, s.y, r - l, 3); rect('#e4f4fb', l, s.y + 3, r - l, 5); rect('#ffffff55', s.x, t, 4, b - t); rect('#0f3f7840', s.x + s.w - 6, t, 6, b - t);
  });
  for (let q = floor(max(s.x, game.cam.x) / 130) * 130; q < min(s.x + s.w, game.cam.x + view.W); q += 130) if (q > s.x + 6 && q + 60 < s.x + s.w) { x.globalAlpha = .7; line('#ffffff', 2, q + rnd(q) * 30, s.y + 11, q + 34 + rnd(q) * 30, s.y + 11); x.globalAlpha = 1; }
}
export function crust(s) {                       // snow with a hard cracked skin
  const { x: a, y: b, w, h } = s; rr('#9fc0da', a, b, w, h, 5); rr('#e4f0f8', a + 1, b, w - 2, h - 12, 5); rect('#fff', a, b - 1, w, 7);
  line('#6f9cc0', 2.2, a + 8, b + 4, a + w * .3, b + 20, a + w * .22, b + 38, a + w * .34, b + h - 2); line('#6f9cc0', 2.2, a + w * .3, b + 20, a + w * .62, b + 13, a + w - 7, b + 27); line('#6f9cc0', 2, a + w * .62, b + 13, a + w * .7, b + 40, a + w * .6, b + h - 2);
  for (let i = 0; i < 4; i++) { const k = (game.clock * .5 + rnd(i)) % 1; x.globalAlpha = 1 - k; ell('#fff', a + 10 + rnd(i + 4) * (w - 20), b + h + k * 34, 2); } x.globalAlpha = 1;
}
export function snowball(r) { x.save(); x.translate(r.x + 15, r.y + 15); x.rotate(r.a); ell('#a9c4dc', 0, 0, 17); ell('#fff', -2, -2, 15); x.strokeStyle = '#c4d8ea'; x.lineWidth = 2.4; x.beginPath(); x.arc(0, 0, 10, .3, 2.2); x.stroke(); x.beginPath(); x.arc(-2, 1, 5, 2.6, 5); x.stroke(); x.restore(); }

// The mirror lake. calmness: 1 when it shows everything, 0 while the wind stirs it.
export const calmness = () => { const m = game.level.data.mirror; return m ? 1 - floodAt({ time: [m.still, .5, m.stir, .7] }, game.clock) : 0; };
export function mirror(see, plant) {             // straight after the lake, behind everything else
  const d = game.level.data; if (!d.mirror) return;
  const w0 = game.level.water, k = calmness(), t = game.clock, { cam } = game;
  x.save(); x.beginPath(); x.rect(cam.x, w0 + 2, view.W, view.H); x.clip(); x.globalAlpha = .12 + .74 * k;
  x.translate((1 - k) * sin(t * 9) * 7, w0); x.transform(1, 0, (1 - k) * sin(t * 5) * .3, -.62, 0, 0); x.translate(0, -w0);
  for (const l of game.level.ledges) if (l.style === 'mirror' && see(l.x, l.w)) log(l);
  hero(); x.restore(); x.globalAlpha = 1;
  if (k < .9) { x.globalAlpha = 1 - k; for (let i = 0; i < 30; i++) { const q = cam.x + rnd(i) * view.W, y = w0 + 8 + rnd(i + 30) * 130, l = 18 + rnd(i + 9) * 34; line('#e4f4fb', 2.2, q + sin(t * 6 + i) * 12, y, q + l + sin(t * 6 + i) * 12, y); } x.globalAlpha = 1; }
}
function log(l) {                                // a stepping log on two posts
  for (const q of [l.x + 12, l.x + l.w - 12]) { line('#4a3329', 8, q, l.y + 8, q, game.level.water + 6); line('#7a5a44', 3, q - 1.6, l.y + 8, q - 1.6, game.level.water + 6); }
  rr('#5f4232', l.x - 3, l.y, l.w + 6, 15, 7); rr('#8f6a4e', l.x - 1, l.y + 1, l.w + 2, 6, 3); ell('#c9a27c', l.x + l.w + 1, l.y + 7.4, 4, 6.6); rr('#fff', l.x + 4, l.y - 3, l.w - 18, 6, 3);
}
export function mirrored(l) {                    // above the water: nothing, until you are standing on it
  const p = game.p, on = p.g && abs(p.y + p.h - l.y) < 2 && p.x + p.w > l.x && p.x < l.x + l.w; l.lit = clamp((l.lit ?? 0) + (on ? .09 : -.025), 0, 1);
  if (l.lit > 0) { x.globalAlpha = l.lit * .85; log(l); x.globalAlpha = 1; }
}
export function phantoms(see) {                  // seen, but not there: a little too pale, and it does not touch the water
  for (const [a, b, w] of game.level.data.phantoms ?? []) if (see(a * T, w * T)) { x.globalAlpha = .62 + sin(game.clock * 2 + a) * .1; ledge({ x: a * T, y: b * T, w: w * T, legs: 0 }); rr('#ffffff', a * T + 3, b * T - 3, w * T - 6, 6, 3); x.globalAlpha = 1; }
}
export function feather(f) { x.save(); x.translate(f.x + 6, f.y + 6); x.rotate(Math.atan2(f.vy, f.vx)); ell('#1f5fa8', 0, 0, 13, 4.4); ell('#2fb0a0', 2, -.6, 9, 2.4); ell('#ffb21e', 9, 0, 3.4, 2.6); line('#0f2a58', 1.2, -15, 0, 12, 0); x.restore(); }
