// The lanterns on Rara's ice, floes, the frozen waterfall and the sleeping bear; and Everest's hanging ladders, broken ladders and fixed ropes.
import type { Boat, Fill, Foe, Plank, See, Solid } from '../types.ts';
import { T, TAU, clamp } from '../config.ts';
import { game } from '../state.ts';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from './canvas.ts';
import { stamp, sprite, halo } from './stamp.ts';
import { facts } from './scenery.ts';
import { ice } from './everest.ts';
import { blob, hairs, eye } from './figure.ts';
const { sin, cos, max, min, floor, PI } = Math;

export function lanterns(see: See) {                  // paper lanterns on sticks frozen into the ice, dark until somebody comes by
  for (const l of game.level.lanterns) if (see(l.x)) {
    const { x: a, y: b, on } = l, w = sin(game.clock * 1.5 + a) * 2; if (on) halo(a + 12 + w, b - 48, 78, .85 + sin(game.clock * 8 + a) * .06);
    stamp('lanternpost', a, b, 1, [-16, -78, 40, 82], () => { ell('#ffffff', 0, 0, 14, 4); ell('#b8d0e4', 1, 1.4, 12, 2.4); line('#2f2028', 5, 0, 0, 0, -70); line('#8a6248', 2.4, -.6, -1, -.6, -69); line('#2f2028', 4, -3, -68, 15, -71); line('#8a6248', 1.6, -2, -68.6, 14, -71.6); });
    line('#3a2830', 1.4, a + 12, b - 70, a + 12 + w, b - 60);
    stamp('lantern' + on, a + 12 + w, b - 48, 1, [-14, -15, 28, 38], () => { rr('#3a2028', -7, -13, 14, 4, 1.6); rr(on ? grad(-12, 0, 12, 0, '#f0701c', '#ffd66a', '#fff2b4', '#ffc24a', '#e8601a') : grad(-12, 0, 12, 0, '#5a3a44', '#94606a', '#5a3a44'), -11, -10, 22, 21, 8); for (const q of [-6, 0, 6]) line(on ? '#c84a1440' : '#3a202860', 1, q, -9, q * 1.2, 10); rr('#3a2028', -7, 9, 14, 4, 1.6); for (const q of [-3, 0, 3]) line(on ? '#ff9a3a' : '#7a4a54', 1.2, q, 13, q, 20); }, { shade: 0, grain: .3 });
  }
}
export function floe(b: Boat, bob: number) {                   // a loose plate of ice
  stamp('floe' + b.w, b.x, b.y + bob, 1, [-12, -6, b.w + 24, 56], () => { const w = b.w;
    poly(grad(0, 4, 0, 46, '#a8dcf0', '#3f86b8', '#1f558c70'), -7, 6, w + 7, 6, w - 10, 30, w * .6, 46, w * .3, 40, 8, 28); poly('#ffffff50', 6, 8, w * .4, 8, w * .3, 34, 14, 25); line('#ffffff90', 1.4, w * .62, 8, w * .56, 24, w * .66, 38);
    rr('#8fb8d4', -9, 0, w + 18, 12, 6); rr('#dcecf6', -8, -2, w + 16, 11, 5.5); rr('#ffffff', -6, -3, w + 12, 6.4, 3.2); }, { shade: .1, grain: .3 });
  for (let i = 0; i < 3; i++) { x.globalAlpha = .4; line('#e8f6ff', 1.6, b.x - 14 + i * 50 + sin(game.clock * 1.6 + i) * 6, b.y + 34, b.x + 14 + i * 50 + sin(game.clock * 1.6 + i) * 6, b.y + 34); } x.globalAlpha = 1;
}
const veil = (side: number) => sprite('icefall' + side, [-14, 0, 84, 241], () => {   // one length of a frozen waterfall, folded like a curtain
  x.scale(side, 1); if (side < 0) x.translate(-56, 0);
  for (let i = 0; i < 6; i++) { const q = -7 + i * 12, w = 15 - i; rect(grad(q, 0, q + w, 0, '#5aa0cc', '#e4f8ff', '#ffffff', '#9ad4ee', '#4a8cbc'), q, 0, w, 241); }
  for (let i = 0; i < 20; i++) { const q = -6 + rnd(i) * 62, y = rnd(i + 9) * 200; line('#ffffffc0', 1.6, q, y, q + 1, y + 20 + rnd(i) * 20); line('#2f74a880', 1.2, q + 5, y + 8, q + 5, y + 32); }
  x.globalCompositeOperation = 'destination-in'; rect(grad(-14, 0, 66, 0, '#000', '#000', '#0000'), -14, 0, 84, 241);
}, 1, { shade: 0, grain: .3, side: 1 });
export function icefall(s: Solid) {                     // rough enough to hold on to, unlike blue ice
  ice(s); const f = facts(s), { cam } = game, end = min(cam.y + view.H + 4, s.y + s.h);
  for (const d of [-1, 1]) { const a = d < 0 ? s.x : s.x + s.w, to = min(end, d < 0 ? f.l : f.r); if (to < s.y + 20 || a < cam.x - 80 || a > cam.x + view.W + 80) continue; const p = veil(-d), k = p.k;
    for (let y = s.y + 14; y < to; y += 240) { const h = min(240, to - y); if (y + h > cam.y) x.drawImage(p.c, 0, 0, p.c.width, h * k, (d < 0 ? a : a - 56) + p.ox / k, y, p.c.width / k, h); }
    if (to < end + 1) for (let i = 0; i < 4; i++) ell(i % 2 ? '#ffffff' : '#cfe4f2', a + d * (4 + i * 7), to - 2, 11 - i, 6 - i * .8); }
}
export function dozing(f: Foe) {                      // curled up with his nose under a paw
  const t = game.clock, b = sin(t * 1.3) * 1.6, K = '#2a2836', D = '#4c4a60'; x.save(); x.translate(f.x + 29, f.y + 38); ell('#ffffff', 0, 0, 44, 7); ell('#1d0a2838', 0, 1, 33, 4);
  blob('#9aa8d8', -35, -7, -32.5, -23.5 - b, -14.5, -35.4 - b, 8, -33.4 - b, 27, -22 - b, 34, -7, 20, 0, -22, 0);
  blob(K, -34, -6, -31, -22 - b, -14, -33 - b, 8, -31 - b, 26, -20 - b, 33, -6, 20, 0, -22, 0); blob(D, -26, -18 - b, -12, -28 - b, 6, -27 - b, 18, -18 - b, 4, -16, -16, -14); hairs('#454250', 1.4, -18, -20 - b, -22, -14, -8, -22 - b, -12, -15, 4, -21 - b, 0, -14, -22, -10, -26, -5);
  ell(K, 15, -13, 5); ell(K, 27, -13, 4.6); ell('#7d686a', 15.4, -13, 2.4); blob(K, 10, -8, 18, -14, 28, -12, 35, -4, 28, 0, 13, 0); blob('#b8946a', 25, -7, 34, -6, 39, -2, 33, 1, 25, 0); ell('#120c10', 38, -3.6, 2.6, 2); x.strokeStyle = '#8a8494'; x.lineWidth = 1.7; x.lineCap = 'round'; x.beginPath(); x.arc(22, -7.4, 2.8, .3, PI - .3); x.stroke(); line(K, 9, 12, -1, 26, 1); for (const q of [27, 30, 33]) line('#e8dcc8', 1.2, q, 1, q + 3, 2.4);
  for (const [q, r] of [[-20, -27], [-4, -32], [8, -29]] as const) ell('#ffffff', q, r - b, 7, 2.2);
  x.font = '700 15px Mukta,sans-serif'; x.textAlign = 'center'; for (let i = 0; i < 3; i++) { const u = (t * .33 + i / 3) % 1; x.globalAlpha = sin(u * PI) * .9; x.fillStyle = '#eef4ff'; x.fillText('z', 40 + u * 16 + sin(u * 7) * 4, -16 - u * 40); } x.restore();
}
const alu = (w: number, seed = 0) => () => {             // a ladder on its side, lashed end to end from two
  for (let q = 4; q < w; q += 13) { line('#4f5a66', 3.6, q, 2, q, 9); line('#e6edf2', 1.2, q - .8, 2, q - .8, 8); } for (const [o, d, c] of [[8.4, '#4f5a66', '#9aa6b2'], [1.6, '#6b7784', '#f4f8fb']] as const) { line(d, 4.4, 0, o + .8, w, o + .8); line(c, 2.4, 0, o, w, o); }
  for (const q of [w * .5 - 9, w * .5 + 5]) for (let i = 0; i < 3; i++) line(i % 2 ? '#ffb21e' : '#c8283c', 2, q + i * 2.4, -1, q + i * 2.4, 11); if (seed) { line('#2a3038', 2, w * .3, 0, w * .34, 5, w * .31, 10); ell('#ffffff', w * .72, 0, 15, 2.6); }
};
const cord = (c: Fill, d: Fill, ...p: number[]) => { line(d, 4, ...p); line(c, 2.2, ...p); };
export function caves(see: See) {                     // the blue inside of a glacier
  for (const [a, b, w, h] of game.level.data.icecaves ?? []) if (see(a * T, w * T)) {
    rect(grad(0, b * T, 0, (b + h) * T, '#0f2c60', '#2b63a0', '#5f9fd0'), a * T, b * T, w * T, h * T);
    for (let i = 0; i < w; i++) { const q = min((a + i + rnd(i) * .5) * T, (a + w) * T - 38); poly('#9fd4f030', q, b * T, q + 22, b * T, q + 10 + rnd(i + 3) * 26, (b + h) * T, q - 12, (b + h) * T); } for (let i = 1; i < w; i += 4) halo((a + i) * T, (b + h * .6) * T, 60, .28);
  }
}
export function ropes(see: See) {
  const L = game.level, t = game.clock;
  for (const [a, b, e, f, sag = 0] of L.data.ropes ?? []) if (see(min(a, e) * T, Math.abs(e - a) * T)) {   // fixed ropes along the way up, on snow stakes
    for (const [c, w] of [['#5a2a10', 3.8], ['#ff9a2e', 2.2], ['#ffe08a', .8]] as const) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(a * T, b * T); x.quadraticCurveTo((a + e) / 2 * T, (b + f) / 2 * T + sag, e * T, f * T); x.stroke(); }
    for (const [q, y] of [[a, b], [e, f]] as const) { line('#33404c', 5, q * T, y * T - 5, q * T, y * T + 22); line('#c8d4de', 2, q * T - .8, y * T - 5, q * T - .8, y * T + 21); ell('#ffcf4a', q * T, y * T, 3.4); }
  }
  for (const g of L.gear) if (g.swing && see(g.x - T, g.w + 2 * T)) {   // hangs level from two ropes
    for (const o of [8, g.w - 8]) { const top = g.cx - g.w / 2 + o; cord('#ffb84a', '#6b3a10', top, g.cy, g.x + o, g.y + 2); ell('#33404c', top, g.cy, 5); ell('#c8d4de', top - .6, g.cy - .8, 3); }
    stamp('swing' + g.w, g.x, g.y, 1, [-6, -4, g.w + 12, 20], alu(g.w), { shade: 0, grain: .2 });
  }
  for (const q of L.planks) if (q.drop && see(q.x, q.w)) {   // one anchor is loose: it shakes, then that end drops away
    const on = q.t >= 0 && q.t < q.hold!, w = on ? sin(t * 55) * (1 + q.t * 2) : 0, k = clamp(q.dy / 120, 0, 1), back = q.t < 0 ? 1 : clamp((q.t - 2.7) * 2, 0, 1); if (q.dy > 40 && back <= 0 && q.dy > view.H) continue;
    x.save(); x.globalAlpha = 1 - clamp(q.dy / 700, 0, 1); x.translate(q.x, q.y + q.dy + w); x.rotate(k * .7 + (on ? q.t * .03 : 0)); stamp('drop' + q.w, 0, 0, 1, [-6, -4, q.w + 12, 20], alu(q.w, 1), { shade: 0, grain: .2 }); x.restore(); x.globalAlpha = 1;
    if (q.dy < 6) { cord('#ff9a2e', '#5a2a10', q.x + 3, q.y + w, q.x - 9, q.y - 15); ell('#c8d4de', q.x - 9, q.y - 15, 2.6); line('#c8283c', 2, q.x + q.w - 4, q.y + 3 + w, q.x + q.w + 5 + sin(t * 3) * 2, q.y + 17, q.x + q.w + 2, q.y + 25 + sin(t * 4) * 2); }   // a frayed rope at the bad end
  }
  for (const b of L.bridges) if (b.ice && see(b.x * T, b.planks * T)) for (const q of L.planks) if (!q.drop && q.x >= b.x * T && q.x < (b.x + b.planks) * T) thin(q);
}
function thin(q: Plank) {                               // clear thin ice: white cracks run through it as soon as it carries you
  const k = q.t < 0 ? 0 : clamp(q.t / .5, 0, 1); if (q.dy > 260) return; x.save(); x.globalAlpha = 1 - clamp(q.dy / 200, 0, .9); x.translate(q.x + 20, q.y + q.dy * .22); x.rotate(q.dy * .004 * (floor(q.x / T) % 2 ? 1 : -1));
  stamp('thin', 0, 0, 1, [-21, -1, 42, 14], () => { rect('#2a6a9a', -20, 0, 40, 11); rect(grad(0, 0, 0, 11, '#d8f4ff', '#6fb4dc'), -20, 0, 40, 9); rect('#ffffff', -20, 0, 40, 2); line('#ffffffa0', 1, -9, 3, 2, 7); }, { shade: 0, grain: .2 });
  if (k) { const l = 20 * k; line('#ffffff', 1.8, 0, 0, -l * .5, 4, -l, 3); line('#ffffff', 1.8, 0, 0, l * .4, 6, l, 5); line('#1f4f80', 1.2, 0, 1, l * .2, 9); } x.restore();
}
