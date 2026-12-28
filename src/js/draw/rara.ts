// Rara's scenery: snowy pines, stone cabins, the lakeside temple, the great nest, lake ice, crusted snow and the mirror in the lake.
import type { Box4, Fruit, Paint, Platform, Rock, See, Solid } from '../types.ts';
import { T, clamp } from '../config.ts';
import { game } from '../state.ts';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from './canvas.ts';
import { stamp, sway, wall, sunny } from './stamp.ts';
import { post, stones, plank } from './timber.ts';
import { trunk, ledge, feet, facts } from './scenery.ts';
import { hero } from './hero.ts';
import { floodAt } from '../platforms.ts';
const { sin, cos, max, min, floor, PI, abs } = Math;
const still = (key: string, box: Box4, paint: Paint, more?: Paint) => (a: number, b: number, s = 1) => { stamp(key, a, b, s, box, paint); if (more) at(a, b, s, more); };
const at = (a: number, b: number, s: number, f: Paint) => { x.save(); x.translate(a, b); x.scale(s, s); f(); x.restore(); };

function tiers(h: number, w: number, n: number, sway: number) {                  // boughs from the ground up, each with its own snow
  for (let k = 0; k < n; k++) {
    const u = k / n, y = -h * (.14 + u * .78), q = w * (1 - u * .8), t = h * .27, s = sway * (1 + k);
    x.fillStyle = grad(-q, 0, q, 0, '#12382f', '#2a6650', '#1b4a3c'); x.beginPath(); x.moveTo(s, y - t); x.quadraticCurveTo(q * .4 + s, y - t * .3, q + s, y + t * .16); for (let i = 0; i <= 6; i++) x.lineTo(q - i * q / 3 + s, y + t * (i % 2 ? .02 : .2)); x.quadraticCurveTo(-q * .4 + s, y - t * .3, s, y - t); x.fill();
    x.fillStyle = '#f6fafd'; x.beginPath(); x.moveTo(s, y - t); x.quadraticCurveTo(q * .36 + s, y - t * .36, q * .84 + s, y + t * .05); x.quadraticCurveTo(q * .4 + s, y - t * .06, q * .18 + s, y - t * .2); x.quadraticCurveTo(-q * .1 + s, y - t * .02, -q * .4 + s, y - t * .12); x.quadraticCurveTo(-q * .66 + s, y + t * .06, -q * .9 + s, y + t * .1); x.quadraticCurveTo(-q * .4 + s, y - t * .34, s, y - t); x.fill();
    x.fillStyle = '#b9d0e4'; x.beginPath(); x.moveTo(-q * .9 + s, y + t * .1); x.quadraticCurveTo(-q * .4 + s, y - t * .34, s, y - t); x.quadraticCurveTo(-q * .34 + s, y - t * .12, -q * .9 + s, y + t * .1); x.fill();
  }
}
export const pine = (a: number, b: number, s = 1) => sway('pine', a, b, s, [-54, -176, 108, 182], () => { trunk(40, 6, ['#33241f', '#6b4a3c', '#94705a']); tiers(142, 46, 5, 0); needles(142, 46, 5); ell('#b9d0e4', 0, 1, 24, 4); ell('#f6fafd', 0, 0, 23, 3.4); }, sin(game.clock * .9 + a) * .008);
function needles(h: number, w: number, n: number) { for (let k = 0; k < n; k++) { const u = k / n, y = -h * (.14 + u * .78), q = w * (1 - u * .8), t = h * .27; for (let i = 0; i < 16; i++) { const e = (rnd(i + k * 9) * 2 - 1) * q * .84, v = y + t * (.02 + rnd(i + 4) * .1); line(i % 3 ? '#0f2f28' : '#4f8f6c', 1.3, e, v - 3, e * 1.05, v + 5); } for (let i = 0; i < 4; i++) ell('#ffffff', (rnd(i + k * 5) - .3) * q, y - t * .2 + rnd(i) * t * .2, 4, 1.6); } }
export const pineTall = (a: number, b: number, s = 1) => {       // rises out of the lake shore behind the boughs you climb. s: 1 is about ten tiles
  const h = 420 * s; stamp('tallwood' + h, a, b, 1, [-20, -h + 28, 40, h - 26], () => { x.fillStyle = grad(-11, 0, 11, 0, '#2c1f1b', '#7a5846', '#3f2c25'); x.fillRect(-10, -h + 30, 20, h - 30); for (let i = 0; i < h / 8; i++) { const y = -rnd(i) * (h - 40), q = -8 + rnd(i + 5) * 16; line(i % 3 ? '#1f141199' : '#b0866a80', 1.3, q, y, q + 1, y - 9 - rnd(i) * 12); } for (let i = 0; i < h / 52; i++) { const d = i % 2 ? 1 : -1, y = -30 - i * 50; line('#4a3329', 3, d * 8, y, d * 16, y - 5); ell('#f6fafd', d * 14, y - 7, 4, 1.8); } ell('#f6fafd', 0, 0, 17, 3.4); });
  sway('tallcrown', a, b - h + 118, 1, [-58, -172, 116, 178], () => { tiers(140, 50, 5, 0); needles(140, 50, 5); }, sin(game.clock * .8 + a) * .008);
};
export function bough(l: Platform) {                       // a wide snowy branch
  const w = l.w; stamp('snowbough' + w, l.x, l.y, 1, [-22, -5, w + 44, 48], () => {
    for (let k = 0; k < 2; k++) for (let q = -10 + k * 6, i = 0; q < w + 12; q += 12, i++) { const e = 24 + rnd(i + k * 7) * 12; poly([['#12382f', '#1b4a3c'], ['#2a6650', '#3a7a5e']][k][i % 2], q - 9, 7, q + 9, 7, q + 3, e - k * 5); if (k) line('#7ab08c80', 1, q + 1, 9, q + 3, e - 9); }
    line('#33211a', 10, -4, 8.6, w + 4, 8.6); line('#7a5846', 5, -4, 7, w + 4, 7); x.fillStyle = '#8fabc6'; x.beginPath(); x.moveTo(-8, 5); for (let q = -8; q <= w + 8; q += 8) x.lineTo(q, 11 + sin(q / 9) * 2.4 + rnd(q) * 2); x.lineTo(w + 8, 4); x.fill(); rr('#d3e3f0', -7, 0, w + 14, 10, 6); rr('#ffffff', -5, -2, w + 10, 8.4, 4.5);
  }, { shade: .1, grain: .3 });
}
export const cabin = still('cabin', [-18, -130, 146, 132], () => { // whole logs on a stone footing, with a deep snowy roof and firewood
  stones(-2, -16, 116, 16, ['#7d7480', '#8a828c', '#6d6470', '#9a929c'], 4, 14);
  for (let i = 0; i < 6; i++) { const y = -26 - i * 10; rect('#24140f', 0, y, 112, 10.4); rect(grad(0, y, 0, y + 10, '#b98a60', '#8a5c3c', '#4a2c1c'), -3, y + .6, 118, 9); for (let k = 0; k < 5; k++) line('#4a2c1c80', .8, 4 + rnd(i * 5 + k) * 80, y + 3 + rnd(k) * 4, 20 + rnd(i * 5 + k) * 80, y + 3.6 + rnd(k) * 4); for (const q of [-3, 115]) { ell('#33211a', q, y + 5, 4.6, 5); ell('#d9ac7c', q, y + 5, 3.6, 4); ell('#a87850', q, y + 5, 1.6, 1.9); } }
  rect('#24140f', 41, -44, 32, 44); rect('#6b4430', 44, -41, 26, 41); for (let i = 1; i < 4; i++) line('#33211a', 1.2, 44 + i * 6.5, -41, 44 + i * 6.5, 0); rect('#8a5c3c', 44, -34, 26, 3); rect('#8a5c3c', 44, -12, 26, 3); ell('#f8c94a', 66, -20, 1.4);
  for (const q of [10, 82]) { rect('#24140f', q - 2, -50, 24, 25); rect(grad(0, -47, 0, -29, '#fff3c0', '#ffb94a'), q + 1, -47, 18, 19); line('#4a2c1c', 2, q + 10, -47, q + 10, -28); line('#4a2c1c', 1.6, q + 1, -38, q + 19, -38); rect('#dbe8f2', q - 3, -27, 26, 3.4); rect('#ffffff', q - 3, -28, 26, 2); }
  rect('#1c0a2060', -1, -78, 114, 7); rect('#33211a', -11, -89, 134, 12); rect('#8a5c3c', -11, -89, 134, 4); for (let i = 0; i < 10; i++) { ell('#33211a', -6 + i * 13.6, -84, 4.6); ell('#c9986a', -6 + i * 13.6, -84, 3.4); }
  stones(84, -124, 12, 24, ['#7d7480', '#8a828c', '#6d6470'], 2, 7); rect('#ffffff', 82, -127, 16, 5); x.fillStyle = '#8fabc6'; x.beginPath(); x.moveTo(-14, -98); for (let q = -14; q <= 126; q += 7) x.lineTo(q, -87 + sin(q / 8) * 2 + rnd(q + 20) * 2); x.lineTo(126, -98); x.fill(); rr('#d3e3f0', -15, -104, 142, 15, 7); rr('#ffffff', -13, -107, 138, 13, 6.5); for (let i = 0; i < 7; i++) poly('#cfeaf8', 2 + i * 18, -86, 6 + i * 18, -86, 4 + i * 18, -80 + rnd(i) * 5);
}, () => { for (let i = 0; i < 4; i++) { const q = (game.clock * .22 + i / 4) % 1; x.globalAlpha = .5 * (1 - q); ell('#eef2f6', 90 + sin(q * 5) * 7 + q * 18, -128 - q * 54, 5 + q * 9); } x.globalAlpha = 1; });
export const temple2 = still('temple2', [-56, -140, 112, 142], () => { // a small wooden shrine by the lake, hung with bells
  stones(-48, -14, 96, 14, ['#7d7480', '#8a828c', '#6d6470'], 2, 12); rect('#f6fafd', -50, -17, 100, 5); rect(grad(0, -66, 0, -14, '#4a2c1a', '#8f5f38', '#7a4e2c'), -30, -66, 60, 52); for (let q = -27; q < 30; q += 6) line('#4a2c1a80', 1, q, -64, q, -15); rect('#4a2c1a', -11, -50, 22, 36); for (const q of [-28, 28]) line('#5a361c', 5, q, -14, q, -66); poly('#5a3a28', -52, -62, -22, -92, 22, -92, 52, -62); poly('#fff', -48, -66, -22, -94, 22, -94, 48, -66, 30, -72, 0, -70, -26, -73);
  poly('#5a3a28', -30, -92, 0, -122, 30, -92); poly('#fff', -26, -96, 0, -124, 26, -96, 10, -100, -8, -98); line('#f8c94a', 3, 0, -122, 0, -138);
}, () => { poly('#c8283c', 0, -138, 18 + sin(game.clock * 5) * 3, -133, 0, -127);
  for (const q of [-18, 0, 18]) { const w = sin(game.clock * 2 + q) * 2; line('#5a361c', 1, q, -62, q + w, -55); ell('#e2a21f', q + w, -53, 3.4, 4); }
});
export const nest = still('nest', [-82, -46, 164, 54], () => { // twigs, and two very large eggs
  ell('#4a3329', 0, -10, 74, 17); for (let i = 0; i < 44; i++) { const u = rnd(i) * PI * 2, q = cos(u) * 66, y = -13 + sin(u) * 11; line(['#6b4a30', '#94705a', '#3a2820'][i % 3], 3, q - 13, y + rnd(i + 3) * 7 - 3, q + 15, y - rnd(i + 5) * 9); }
  ell('#f4e6cc', -15, -25, 13, 17, -.14); ell('#f4e6cc', 13, -24, 13, 17, .16); for (let i = 0; i < 9; i++) ell('#c99a6a', -20 + i * 4.8, -29 + (i * 7) % 13, 1.6); for (let i = 0; i < 12; i++) line(i % 2 ? '#94705a' : '#6b4a30', 3.4, -62 + i * 10, -6 - (i % 3) * 3, -42 + i * 10, -13 + (i % 3) * 4); ell('#fff', -44, -2, 24, 4); ell('#fff', 46, -2, 22, 4);
});
const LAKE = 420, clear = () => wall('lakeice', LAKE, 330, () => {   // clear lake ice over deep water: white cracks, frozen bubbles in stacks
  rect(grad(0, 0, 0, 330, '#a9dcf2', '#5aaed8', '#2a72ae', '#17508c'), 0, 0, LAKE, 330);
  for (let i = 0; i < 9; i++) { const q = 50 + rnd(i) * 320, y = 40 + rnd(i + 9) * 190, g = x.createRadialGradient(0, 0, 0, 0, 0, 50); x.save(); x.translate(q, y); x.scale(1, .5); g.addColorStop(0, i % 3 ? '#dcf8ff58' : '#0f3f7850'); g.addColorStop(1, i % 3 ? '#dcf8ff00' : '#0f3f7800'); rect(g, -50, -50, 100, 100); x.restore(); }
  for (const [q, k, z] of [[24, 1, 1.2], [128, -1, .7], [214, 1, .5], [286, -1, 1.35], [382, 1, .8]] as const) { const a = [q, 4, q + 13 * k * z, 24 * z, q + 5 * k, 50 * z, q + 20 * k * z, 78 * z]; line('#ffffff2c', 9 * z, ...a); line('#ffffffc0', 1.5, ...a); line('#ffffff88', 1.1, q + 13 * k * z, 24 * z, q + 40 * k, 31 * z, q + 54 * k, 46 * z); line('#ffffff66', 1, q + 5 * k, 50 * z, q - 16 * k, 60 * z); }
  for (let i = 0; i < 16; i++) { const q = 12 + rnd(i + 50) * 396, y = 50 + rnd(i + 70) * 120, n = 2 + i % 3; for (let m = 0; m < n; m++) { const r = 2 + rnd(i + m) * 3.4; ell('#ffffff60', q + rnd(m + i) * 3, y + m * 9, r, r * .5); ell('#ffffffc0', q - r * .3 + rnd(m + i) * 3, y + m * 9 - .5, r * .5, r * .2); } }
}, 0);
export function frozen(s: Solid) {
  const f = facts(s), { cam } = game, b = min(cam.y + view.H + 4, s.y + s.h), l = max(s.x, cam.x - 6), r = min(s.x + s.w, cam.x + view.W + 6), e = sunny(); if (b <= s.y || r <= l) return;
  x.save(); const k = view.dpr * view.K; x.translate(0, Math.round(s.y * k) / k); x.fillStyle = clear(); x.fillRect(l, 0, r - l, min(b - s.y, 330)); if (b - s.y > 330) rect('#17508c', l, 330, r - l, b - s.y - 330); x.restore();
  for (const d of [-1, 1]) { const at = d < 0 ? s.x : s.x + s.w, to = min(b, d < 0 ? f.l : f.r), c = d === e ? '#effbffb0' : '#0f3f7890'; if (to > s.y && at > cam.x - 30 && at < cam.x + view.W + 30) rect(grad(at, 0, at - d * 20, 0, c, c.slice(0, 7) + '00'), d < 0 ? at : at - 20, s.y, 20, to - s.y); }
  rect('#d9effa', l, s.y + 3, r - l, 6); rect('#ffffff', l, s.y, r - l, 3.4); rect('#ffffff50', l, s.y + 9, r - l, 5); feet(s, 3);
  x.strokeStyle = '#ffffffb0'; x.lineWidth = 2; x.lineCap = 'round'; x.beginPath(); for (let q = floor(l / 130) * 130; q < r; q += 130) if (q > s.x + 6 && q + 66 < s.x + s.w) { x.moveTo(q + rnd(q) * 30, s.y + 13); x.lineTo(q + 34 + rnd(q) * 30, s.y + 13); } x.stroke();
}
export function crust(s: Solid) {                       // snow with a hard cracked skin
  const { x: a, y: b, w, h } = s; stamp(`crust${w}:${h}`, a, b, 1, [-2, -3, w + 4, h + 5], () => {
    rr('#7fa6c8', 0, 0, w, h, 5); rr(grad(0, 0, 0, h, '#f4f9fd', '#c2d8ea'), 1, 0, w - 2, h - 8, 5); rect('#ffffff', 0, -1, w, 7);
    for (const [c, t, o] of [['#3f74a4', 2.8, 0], ['#ffffff', 1.1, 1.8]] as const) { line(c, t, 8 + o, 4, w * .3 + o, 20, w * .22 + o, 38, w * .34 + o, h - 2); line(c, t, w * .3, 20 + o, w * .62, 13 + o, w - 7, 27 + o); line(c, t, w * .62 + o, 13, w * .7 + o, 40, w * .6 + o, h - 2); }
  }, { shade: .1 });
  for (let i = 0; i < 4; i++) { const k = (game.clock * .5 + rnd(i)) % 1; x.globalAlpha = 1 - k; ell('#fff', a + 10 + rnd(i + 4) * (w - 20), b + h + k * 34, 2); } x.globalAlpha = 1;
}
export function snowball(r: Rock) { x.save(); x.translate(r.x + 15, r.y + 15); x.rotate(r.a); ell('#a9c4dc', 0, 0, 17); ell('#fff', -2, -2, 15); x.strokeStyle = '#c4d8ea'; x.lineWidth = 2.4; x.beginPath(); x.arc(0, 0, 10, .3, 2.2); x.stroke(); x.beginPath(); x.arc(-2, 1, 5, 2.6, 5); x.stroke(); x.restore(); }

// The mirror lake. calmness: 1 when it shows everything, 0 while the wind stirs it.
export const calmness = () => { const m = game.level.data.mirror; return m ? 1 - floodAt({ time: [m.still, .5, m.stir, .7] } as Parameters<typeof floodAt>[0], game.clock) : 0; };
export function mirror(see: See, plant?: unknown) {             // straight after the lake, behind everything else
  const d = game.level.data; if (!d.mirror) return;
  const w0 = game.level.water, k = calmness(), t = game.clock, { cam } = game;
  x.save(); x.beginPath(); x.rect(cam.x, w0 + 2, view.W, view.H); x.clip(); x.globalAlpha = .12 + .74 * k;
  x.translate((1 - k) * sin(t * 9) * 7, w0); x.transform(1, 0, (1 - k) * sin(t * 5) * .3, -.62, 0, 0); x.translate(0, -w0);
  for (const l of game.level.ledges) if (l.style === 'mirror' && see(l.x, l.w)) log(l);
  hero(); x.restore(); x.globalAlpha = 1;
  if (k < .9) { x.globalAlpha = 1 - k; for (let i = 0; i < 30; i++) { const q = cam.x + rnd(i) * view.W, y = w0 + 8 + rnd(i + 30) * 130, l = 18 + rnd(i + 9) * 34; line('#e4f4fb', 2.2, q + sin(t * 6 + i) * 12, y, q + l + sin(t * 6 + i) * 12, y); } x.globalAlpha = 1; }
}
function log(l: Platform) {                                // a stepping log on two posts
  for (const q of [l.x + 12, l.x + l.w - 12]) { line('#4a3329', 8, q, l.y + 8, q, game.level.water + 6); line('#7a5a44', 3, q - 1.6, l.y + 8, q - 1.6, game.level.water + 6); }
  rr('#5f4232', l.x - 3, l.y, l.w + 6, 15, 7); rr('#8f6a4e', l.x - 1, l.y + 1, l.w + 2, 6, 3); ell('#c9a27c', l.x + l.w + 1, l.y + 7.4, 4, 6.6); rr('#fff', l.x + 4, l.y - 3, l.w - 18, 6, 3);
}
export function mirrored(l: Platform & { lit?: number }) {                    // above the water: nothing, until you are standing on it
  const p = game.p, on = p.g && abs(p.y + p.h - l.y) < 2 && p.x + p.w > l.x && p.x < l.x + l.w; l.lit = clamp((l.lit ?? 0) + (on ? .09 : -.025), 0, 1);
  if (l.lit > 0) { x.globalAlpha = l.lit * .85; log(l); x.globalAlpha = 1; }
}
export function phantoms(see: See) {                  // seen, but not there: a little too pale, and it does not touch the water
  for (const [a, b, w] of game.level.data.phantoms ?? []) if (see(a * T, w * T)) { x.globalAlpha = .62 + sin(game.clock * 2 + a) * .1; ledge({ x: a * T, y: b * T, w: w * T, legs: 0 }); rr('#ffffff', a * T + 3, b * T - 3, w * T - 6, 6, 3); x.globalAlpha = 1; }
}
export function feather(f: Fruit) { x.save(); x.translate(f.x + 6, f.y + 6); x.rotate(Math.atan2(f.vy, f.vx)); ell('#1f5fa8', 0, 0, 13, 4.4); ell('#2fb0a0', 2, -.6, 9, 2.4); ell('#ffb21e', 9, 0, 3.4, 2.6); line('#0f2a58', 1.2, -15, 0, 12, 0); x.restore(); }
