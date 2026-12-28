// Free-standing blocks, wild bees, branches and balconies, and the rock that hides a secret cave.
import type { Block, Fill, Level, Paint, Platform, Rect, See } from '../types.ts';
import { T, TAU, hit } from '../config.ts';
import { game } from '../state.ts';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from './canvas.ts';
import { stamp, shadow, halo, sway } from './stamp.ts';
import { crown } from './nature.ts';
import { post, plank, stones, tuft, rope } from './timber.ts';
import { ground, rock } from './scenery.ts';
import { roof, serac, snow } from './everest.ts';
import { moss } from './ilam.ts';
import { door } from './extras.ts';
import { crust } from './rara.ts';
import { upper, shutter, drystone } from './west.ts';
import { chest } from './mill.ts';
import { ruin, rubble, clay, lampdoor } from './lumbini.ts';
import { matka } from './janakpur.ts';
const { sin, cos } = Math;

function boulder({ x: a, y: b, w, h }: Rect) {         // cracked, to show that it can be broken
  shadow(a + w / 2, b + h + 1, w + 34, 12);
  stamp(`boulder${w}:${h}`, a, b, 1, [-14, -8, w + 28, h + 12], () => {
    const c = w / 2, m = h / 2, body = () => { x.beginPath(); x.moveTo(-8, h); x.quadraticCurveTo(-12, h * .55, -3, 7); x.quadraticCurveTo(w * .3, -7, w * .6, -5); x.quadraticCurveTo(w + 4, 0, w + 8, h * .4); x.quadraticCurveTo(w + 12, h * .7, w + 6, h); x.closePath(); };
    body(); x.fillStyle = '#3a3034'; x.fill(); x.save(); x.translate(1, 1); x.scale((w - 2) / w, (h - 2) / h); body(); x.restore(); x.fillStyle = grad(0, 0, w * .4, h, '#a89a90', '#7d706a', '#544a4c'); x.fill(); x.save(); x.clip();
    poly('#c4b6a850', 0, 9, w * .5, -4, w * .82, 10, w * .5, h * .4, 2, h * .44); poly('#2a1f2640', w * .5, h * .4, w * .82, 10, w + 12, h * .3, w + 12, h, w * .6, h); for (let i = 0; i < 14; i++) { const q = rnd(i) * w, v = rnd(i + 5) * h; ell('#2a1f2638', q, v, 3 + rnd(i + 2) * 5, 2); ell('#e6d8c838', q - 1, v - 1.6, 3 + rnd(i + 2) * 5, 1.2); }
    x.restore(); for (const [k, o, t] of [['#2a1c24', 0, 1], ['#e6d6c480', 1.5, .4]] as const) { line(k, 2.8 * t, c - 4 + o, 8, c + 5 + o, m - 18, c - 7 + o, m, c + 6 + o, m + 20, c - 2 + o, h - 6); line(k, 2.2 * t, c + 5 + o, m - 18, w + 1, m - 27 + o); line(k, 2.2 * t, c - 7, m + o, -3, m + 13 + o); line(k, 2.2 * t, c + 6, m + 20 + o, w + 2, m + 29 + o); }
    for (let i = 0; i < 5; i++) ell(i % 2 ? '#6b9440' : '#8fb84c', w * .1 + i * 7, 3 - i * 1.3, 6, 2.2); tuft(-6, h, 6, 9); tuft(w + 6, h, 5, 8, undefined, 4);
  });
}
function crate({ x: a, y: b, w, h }: Rect) {           // boxes of oranges for the market
  shadow(a + w / 2, b + h + 1, w + 26, 11);
  stamp(`crate${w}:${h}`, a, b, 1, [-5, -11, w + 12, h + 13], () => {
    for (let i = 0; i < 6; i++) { const q = 9 + i * (w - 18) / 5; ell('#8a3208', q, -2.4, 6.4, 5.6); ell(i % 3 ? '#f08a12' : '#e2601c', q, -3, 5.6, 5); ell('#ffd08080', q + 1.6, -5, 2, 1.4); ell('#4a6a24', q, -7.4, 1.4, .8); }
    const n = Math.max(1, Math.round(h / w)), s = h / n;
    for (let i = 0; i < n; i++) {
      const o = i % 2 ? 3 : -2, y = i * s, e = (s - 4) / 4; rect('#241018', o + 2, y + 1, w - 4, s - 2);
      for (let k = 0; k < 4; k++) plank(o + 1, y + 1 + k * e, w - 2, e - .8, 'sal', i * 9 + k * 5);
      x.save(); x.beginPath(); x.rect(o + 6, y + 5, w - 12, s - 10); x.clip(); line('#2a121890', 9, o + 6, y + s - 4, o + w - 6, y + 8); line('#b98452', 6.4, o + 6, y + s - 7, o + w - 6, y + 5); line('#e8c08a', 1.2, o + 6, y + s - 10, o + w - 6, y + 2); x.restore();
      for (const q of [o, o + w - 8]) { rect('#3a2118', q, y, 8, s); rect(grad(q, 0, q + 8, 0, '#8a5a38', '#c9945e'), q + .8, y + .6, 6.4, s - 1.4); for (const v of [5, s - 5]) ell('#2a1618', q + 4, y + v, 1.1); }
      rect('#1c0a2050', o + 8, y + 1, w - 16, 3);
    }
  });
}
const bush = (i: number) => crown('potted' + i, [[-7, -4, 12, 7], [7, -5, 12, 7], [0, -9, 11, 6]], ['#1c4a34', '#3a7a4a', '#9cc458'], ['#e8557c', '#f6a21e', '#e4e0f4'][i]);
function garden({ x: a, y: b, w, h }: Rect) {          // a whitewashed roof garden on arches over the street
  const base = 11 * T, n = Math.round(w / 100), g = w / n, H = base - b;
  for (let i = 0; i < n; i++) { if (a + g * i > game.cam.x + view.W + 40 || a + g * (i + 1) < game.cam.x - 40) continue;
    stamp(`arch${g}:${H}:${h}`, a + g * i, b, 1, [-14, 0, g + 28, H + 2], () => {
      rect(grad(0, 0, g, 0, '#a08fa4', '#d9c9d0'), 0, h - 2, g, 24); for (const q of [0, g - 14]) { rect(grad(q, 0, q + 14, 0, '#9a869c', '#e6d8dc', '#f6eeee'), q, h - 2, 14, H - h + 2); rect('#e9dde0', q - 4, H - 10, 22, 10); rect('#fff', q - 4, H - 10, 22, 1.6); rect('#e9dde0', q - 4, h + 14, 22, 6); rect('#8a748c70', q - 3, h + 20, 20, 2.4); }
      x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.ellipse(g / 2, h + 26, g / 2 - 14, 22, 0, Math.PI, TAU); x.fill(); x.globalCompositeOperation = 'source-over'; x.strokeStyle = '#fff6f2'; x.lineWidth = 2; x.beginPath(); x.ellipse(g / 2, h + 26, g / 2 - 14, 22, 0, Math.PI, TAU); x.stroke();
      rect(grad(0, 0, 0, h, '#fffaf5', '#d6c5cd'), -.5, 0, g + 1, h); rect('#a08fa4', -.5, h - 6, g + 1, 6); rect('#ffffff', -.5, 0, g + 1, 5); rect('#a08fa460', -.5, 5, g + 1, 2.4);
      for (let q = 14; q < g - 8; q += 24) { ell('#8a748c', q, h * .55 + 1, 5.6, 8.4); ell('#c9b6c2', q + .6, h * .55 + 1, 4.6, 7.4); }
    }, { shade: 0, grain: .4 });
  }
  for (const d of [0, 1]) { const q = d ? a + w : a - 6; rect('#f3e8ea', q, b, 6, h); rect('#ffffff', q, b, 6, 5); rect('#a08fa4', q, b + h - 6, 6, 6); }
  for (let q = a + 14, i = 0; q < a + w - 4; q += 28, i++) { const c = bush(i % 3), u = sin(game.clock * 1.6 + i); if (q > game.cam.x - 30 && q < game.cam.x + view.W + 30) x.drawImage(c, q + c.ox + u, b + c.oy + 3, c.w, c.h); }
}
function stone(s: Block) {
  ground(s);
  const b = s.y + s.h; rect(grad(0, b - 14, 0, b, '#2a182400', '#2a182490'), s.x, b - 14, s.w, 14);
  for (let k = 0; k < 2; k++) { x.fillStyle = k ? '#8a7068' : '#5a4442'; x.beginPath(); for (let q = s.x + 12; q < s.x + s.w - 8; q += 22 + rnd(q) * 26) { const l = 7 + rnd(q + 1) * 11; x.moveTo(q - (k ? -1 : 6), b - 1); x.lineTo(q + (k ? 4 : 6), b - 1); x.lineTo(q + 1, b + l); } x.fill(); }
}
function gate({ x: a, y: b, w, h, k }: Block) {          // a plank gate between two posts, as on a village path. It swings back when it opens
  const s = w * (1 - k * .82), p = 14 * 1;
  x.save(); x.translate(a, b); x.scale(s / w, 1);
  stamp(`leaf${w}:${h}`, 0, 0, 1, [-2, 6, w + 4, h - 4], () => { const n = 5, e = w / n; for (let i = 0; i < n; i++) { const y = 12 + i % 2 * 4; rr('#3a2118', i * e, y, e, h - y - 2, 3); rect(grad(i * e, 0, i * e + e, 0, '#7a4c30', '#b98452', '#94683f'), i * e + 1, y + 1, e - 2, h - y - 4); for (let q = 0; q < 6; q++) line('#3a211866', .8, i * e + 2 + rnd(q + i) * (e - 4), y + 4 + q * h / 8, i * e + 2 + rnd(q + i) * (e - 4), y + 14 + q * h / 8); } line('#3a2118', 8, 4, h - 24, w - 4, 38); line('#8a5a38', 5, 4, h - 25, w - 4, 37); for (const y of [34, h - 26]) { plank(0, y, w, 8, 'sal', y); for (const q of [6, w / 2, w - 6]) ell('#1c1016', q, y + 4, 1.3); } }); x.restore();
  ell('#7a3a08', a + s * .84, b + h * .55 + .6, 4.6 * (1 - k), 4.6); ell('#ffb21e', a + s * .84, b + h * .55, 3.6 * (1 - k), 3.6);
  for (const q of [a - 11, a + w - 3]) stamp('gatepost' + h, q + p / 2, b, 1, [-14, -12, 28, h + 14], () => { post(0, 0, h, 13); ell('#8a5a38', 0, .6, 6.4, 2.6); for (let i = 0; i < 6; i++) ell(i % 2 ? '#ffb21e' : '#f08a12', cos(i) * 6, -3 + sin(i) * 3, 3.6); ell('#e8730c', 0, -3, 3.8); tuft(-5, h, 6, 9); });
}
const looks: Record<string, (s: Block) => unknown> = { stone, cave: stone, wall: (s: Block) => rock(s), boulder, crate, garden, roof, serac, moss, door, crust, packed: snow, gate };
Object.assign(looks, { upper, shutter, drystone });
looks.chest = chest;
Object.assign(looks, { ruin, rubble, clay, lampdoor });
looks.matka = matka;
export function blocks(see: See, front: boolean) {             // front: the breakable ones, which stand before the rock that hides a cave
  for (const b of game.level.blocks) if ((!b.gone || b.style === 'gate') && b.smash === front && see(b.x, b.w)) looks[b.style](b);
}

type Cave = NonNullable<Level['secret']> & { fade?: number };
const inside = (s: Cave) => s.seen || s.areas.some(a => hit(game.p, a));
export function hollow() {                       // the dark inside of a cave
  const s = game.level.secret;
  for (const a of [...(s?.cave ? s.areas : []), ...(game.level.data.hollows ?? []).map(([q, y, w, h]) => ({ x: q * T, y: y * T, w: w * T, h: h * T }))]) { rect('#2a1a26', a.x, a.y, a.w, a.h); for (let q = a.x + 14; q < a.x + a.w - 10; q += 46) { halo(q, a.y + a.h * .6, 44, .3); poly('#3d2935', q - 9, a.y + a.h, q, a.y + a.h - 14 - rnd(q) * 20, q + 9, a.y + a.h); } }
}
export function cover() {                        // plain rock over the cave until someone gets in
  const s = game.level.secret as Cave | undefined;
  if (!s?.cave) return;
  s.fade = (s.fade ?? 1) + ((inside(s) ? 0 : 1) - (s.fade ?? 1)) * .12;
  if (s.fade < .02) return;
  x.globalAlpha = s.fade; for (const a of s.areas) (s.style === 'snow' ? snow : rock)(a); x.globalAlpha = 1;
}

export function bees(see: See) {
  const t = game.clock;
  for (const b of game.level.bees) if (see(b.x, b.w)) {
    const c = b.x + b.w / 2;
    for (const [q, y, r] of [[-12, .56, 24], [16, .7, 19]] as const) {       // wild combs hanging among the leaves
      const v = b.y + b.h * y; line('#54402f', 5, c + q, v - r - 26, c + q, v - r); x.fillStyle = '#b8741c'; x.beginPath(); x.arc(c + q, v, r, 0, Math.PI); x.lineTo(c + q - r, v - r * .5); x.quadraticCurveTo(c + q, v - r * 1.4, c + q + r, v - r * .5); x.fill();
      ell('#ffcf4a', c + q - r * .25, v - 1, r * .45, r * .5); for (let i = 0; i < 9; i++) ell('#4a2a14', c + q + cos(i * 2.4) * r * .66, v + sin(i * 2.4) * r * .45, 1.8);
    }
    for (let i = 0; i < 54; i++) { const a = t * (1.6 + rnd(i) * 2.2) + i * 1.9, q = c + sin(a) * b.w * (.35 + rnd(i + 3) * .35), v = b.y + b.h * (.2 + rnd(i + 7) * .8) + cos(a * 1.4) * 16; ell('#ffffff88', q, v - 2.6, 3, 1.8); ell(i % 2 ? '#ffb21e' : '#3a1f14', q, v, 3, 2.2); }
  }
}
const spray = (i: number) => crown('bough' + i, [[-14, 0, 16, 9], [4, 2, 18, 10], [16, -2, 13, 8]], ['#173d2a', '#37703c', '#94b84a']);
export function bough(l: Platform) {                       // a great branch among the leaves
  const t = game.clock, r = l.x + l.w, y = l.y;
  for (let q = l.x - 2, i = 0; q < r + 16; q += 30, i++) { const c = spray(i % 3), w = sin(t * .8 + i + l.x) * 2; x.drawImage(c, q + c.ox + w, y + 21 + c.oy + (i % 2) * 5, c.w, c.h); }
  stamp('bough' + l.w, l.x, y, 1, [-18, -2, l.w + 42, 100], () => {
    for (let q = 16, i = 0; q < l.w; q += 44, i++) { const e = 58 + rnd(q) * 26; for (const [c, w] of [['#33501f', 3.4], ['#86b04a', 1.4]] as const) { x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(q, 13); x.quadraticCurveTo(q + 5, 40, q + 1, e); x.stroke(); for (let k = 0; k < 3; k++) ell(c, q + (k % 2 ? -3 : 6), 26 + k * 13, w + 1.4, w * .5 + .5, k % 2 ? -.6 : .6); } }
    const w = l.w; x.fillStyle = grad(0, 0, 0, 17, '#a8865c', '#6b5038', '#33231a'); x.beginPath(); x.moveTo(-14, 5); x.quadraticCurveTo(-8, 0, 0, 0); x.lineTo(w, 0); x.quadraticCurveTo(w + 12, 1, w + 20, 7); x.quadraticCurveTo(w + 10, 13, w, 14); x.lineTo(0, 17); x.quadraticCurveTo(-10, 14, -14, 5); x.fill();
    for (let i = 0; i < w / 11; i++) { const q = rnd(i) * w, v = 4 + rnd(i + 4) * 9; line(i % 2 ? '#2a1a1299' : '#c9a87860', 1, q, v, q + 9, v + rnd(i) * 2 - 1); } rect('#d9bc8c', 0, 0, w, 1.8); for (let i = 0; i < w / 40; i++) { const q = 10 + i * 40 + rnd(i) * 16; ell('#6b9440', q, 1.6, 8, 1.8); ell('#a8cc58', q + 2, 1.2, 4, 1); }
  }, { shade: 0 });
}
export function balcony(l: Platform) { const w = l.w; stamp('balcony' + w, l.x, l.y, 1, [-2, -2, w + 4, 34], () => {
  for (const q of [14, w - 14]) { poly('#8a748c', q - 7, 11, q + 7, 11, q + 2, 30, q - 2, 30); poly('#e6d8dc', q, 11, q + 5, 11, q + 1, 28); } rect('#8a748c', 4, 8, w - 8, 8); for (let q = 10; q < w - 8; q += 9) rect('#d6c5cd', q, 11, 4.6, 4); rr('#a08fa4', 0, 0, w, 11.4, 3); rr(grad(0, 0, 0, 11, '#ffffff', '#dccbd2'), 0, 0, w, 9.6, 3); rect('#ffffff', 2, 0, w - 4, 2); }); }

// Pokhara: rice terraces and Devi's Falls.
const at = (a: number, b: number, s: number, f: Paint) => { x.save(); x.translate(a, b); x.scale(s, s); f(); x.restore(); };
export const paddy = (a: number, b: number, s = 1) => at(a, b, 1, () => {
  rect('#8fd2dc', 0, -3, 170 * s, 4);
  for (let q = 5; q < 168 * s; q += 11) { const w = sin(game.clock * 1.8 + q * .06 + a) * 3; for (const k of [-3, 0, 3]) line(k ? '#7cc04a' : '#b4dc5a', 2, q, 0, q + k + w, -13 - rnd(q + k) * 5); }
});
const mist = (a: number, b: number, r: number) => stamp('spray', a, b, r / 32, [-32, -32, 64, 64], () => { const g = x.createRadialGradient(0, 0, 4, 0, 0, 32); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#ffffff00'); rect(g, -32, -32, 64, 64); }, { shade: 0, grain: 0 });
export const falls = (a: number, b: number) => at(a, b, 1, () => { // white water pouring into a slot in the rock
  const t = game.clock, h = 330; stamp('falls', 0, 0, 1, [-156, -h - 74, 312, h + 76], () => {
  const face = (c: Fill, ...p: number[]) => { poly(c, ...p); }; face(grad(-150, 0, 152, 0, '#4a3a46', '#7a626a', '#94787a'), -150, 0, -140, -90, -128, -h + 40, -100, -h + 6, -70, -h - 10, 66, -h - 16, 100, -h, 122, -h + 34, 138, -120, 152, 0);
  for (let i = 0; i < 26; i++) { const d = i % 2 ? 1 : -1, y = -14 - i * 12, w = 24 + rnd(i) * 26, q = d * (66 + rnd(i + 3) * 40); poly(['#8f747a', '#6d565f', '#a88c88'][i % 3], q - w / 2, y, q - w * .3, y - 14, q + w * .34, y - 17, q + w / 2, y - 3, q + w * .2, y + 7); line('#2a1c2888', 1.8, q - w / 2, y, q + w * .2, y + 7, q + w / 2, y - 3); line('#f0d8cc50', 1.2, q - w * .3, y - 14, q + w * .34, y - 17); }
  for (const q of [-58, 48]) rect(grad(q, 0, q + 12, 0, '#1c0f1c00', '#1c0f1c90', '#1c0f1c00'), q, -h, 12, h);
  for (let i = 0; i < 10; i++) { const q = -122 + i * 27, y = -h + 28 - sin((i + .6) / 10 * Math.PI) * 46, c = crown('fall' + i % 3, [[-10, 0, 20, 12], [10, -2, 20, 12], [0, -8, 18, 10]], ['#1c4a3c', '#3a7a4a', '#9cc458']); x.drawImage(c, q + c.ox, y + c.oy, c.w, c.h); }
  x.fillStyle = grad(-56, 0, 58, 0, '#8fc6d6', '#e6f8fa', '#b4e0e8'); x.beginPath(); x.moveTo(-56, 0); x.lineTo(-44, -h); x.lineTo(42, -h); x.lineTo(58, 0); x.fill(); }, { grain: .3 }); x.globalAlpha = .75;
  for (let i = 0; i < 26; i++) { const q = -44 + rnd(i) * 88, u = (t * (1.1 + rnd(i + 5) * .5) + rnd(i + 9)) % 1, y = -h + u * h; line(i % 3 ? '#ffffff' : '#8fc6d6', 3 + rnd(i) * 3, q, y, q * 1.1, Math.min(-2, y + 46)); }
  for (let i = 0; i < 9; i++) { x.globalAlpha = .5; mist(-70 + i * 18, -4 + sin(t * 5 + i) * 4, 30); } x.globalAlpha = 1;
});
// Mustang: the far cliff that holds the sky cave, and the back wall of the rockfall trail. Paler than the rock you stand on.
export const hermit = (a: number, b: number) => stamp('hermit', a, b, 1, [-36, -730, 440, 932], () => {
  poly('#d3a283', 0, -652, 40, -700, 130, -724, 250, -716, 344, -690, 378, -640, 360, -300, 396, 200, -30, 200, 14, -260);
  poly('#e6bd97', 40, -700, 130, -724, 250, -716, 344, -690, 330, -672, 200, -696, 60, -680);
  for (const y of [-420, -330, -200, -90]) poly('#c08a6c', 8, y, 190, y + 12, 366, y - 4, 368, y + 20, 190, y + 36, 6, y + 26);
  for (let i = 0; i < 9; i++) line('#a8705622', 8, 30 + i * 38, -390 + rnd(i) * 60, 24 + i * 39, 180); for (let i = 0; i < 60; i++) { const q = 20 + rnd(i) * 340, y = -640 + rnd(i + 9) * 800; line(i % 2 ? '#8a5a4840' : '#ffe8c850', 1.6, q, y, q + 14 + rnd(i) * 26, y + 2); }
});
export const nook = (a: number, b: number) => rect('#7c4a38', a, b - 112, 400, 116);
// Kathmandu: Dharahara, climbed by its balconies.
export const dharahara = (a: number, b: number) => stamp('dharahara', a, b, 1, [-94, -778, 188, 780], () => {
  const h = 616, wall = (l: number, t?: number) => grad(-l, 0, l, 0, '#a994b0', '#e9dde2', '#fffaf6', '#e6d8dc');
  stones(-92, -16, 184, 16, ['#cdbcc4', '#bba8b6', '#dccdd2'], 3, 18); rect(wall(80), -80, -28, 160, 13); rect('#fff', -80, -28, 160, 2); rect('#fff', -92, -16, 184, 2);
  poly(wall(62), -62, -28, -40, -h - 60, 40, -h - 60, 62, -28); for (let i = 1; i < 60; i++) line('#8a748c1c', 1, -60 + i * .36, -28 - i * 11, 60 - i * .36, -28 - i * 11);
  for (let i = 1; i < 7; i++) { const y = -28 - i * 92, w = 62 - i * 3.1; rect('#7a5a7850', -w, y + 9, w * 2, 5); rr('#b86a78', -w - 4, y, w * 2 + 8, 9, 2); rect('#f0c0c4', -w - 4, y, w * 2 + 8, 2.4); }
  for (let i = 0; i < 6; i++) { const y = -74 - i * 92; rr('#c9b2c0', -11, y - 30, 22, 40, 11); rr('#4a2436', -8, y - 26, 16, 34, 8); rr(grad(0, y - 22, 0, y + 6, '#fff0b8', '#ffb950'), -5, y - 22, 10, 28, 5); line('#4a2436', 1.4, 0, y - 22, 0, y + 6); line('#4a2436', 1.2, -5, y - 8, 5, y - 8); rect('#f6eeee', -11, y + 8, 22, 3); }
  rr('#c9b2c0', -19, -79, 38, 51, 17); rr('#4a2436', -15, -74, 30, 46, 13); rr('#7a4038', -11, -69, 10.4, 41, [9, 0, 0, 0]); rr('#7a4038', .6, -69, 10.4, 41, [0, 9, 0, 0]);
  rect('#8a748c', -46, -h - 60, 92, 4); rect(wall(48), -48, -h - 72, 96, 14); for (let q = -44; q < 44; q += 8) rect('#8a748c80', q, -h - 69, 3, 9); x.fillStyle = grad(-38, 0, 38, 0, '#a994b0', '#f3e8ea', '#ffffff'); x.beginPath(); x.arc(0, -h - 72, 38, Math.PI, TAU); x.fill(); poly('#e2a21f', -7, -h - 106, 7, -h - 106, 0, -h - 158); poly('#ffe08a', 0, -h - 106, 5, -h - 106, 0, -h - 156);
}, { shade: 0, grain: .4 });
