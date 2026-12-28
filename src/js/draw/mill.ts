// The night shift in the tea factory: the halls and their floors, withering racks, rolling drums, steam, tea chests, warm lamps and machines.
import type { Paint, Platform, Rect, See, Solid, Wind } from '../types.ts';
import { T, TAU, clamp } from '../config.ts';
import { game } from '../state.ts';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from './canvas.ts';
import { stamp, wall, halo, shadow, sway } from './stamp.ts';
import { post, plank } from './timber.ts';
import { angle } from '../gear.ts';
import { facts, feet } from './scenery.ts';
const { sin, cos, floor: down, max, min, PI } = Math;
const at = (a: number, b: number, f: Paint) => { x.save(); x.translate(a, b); f(); x.restore(); };
const LEAF = ['#2f6a34', '#4f9038', '#7fb044', '#a4cc50'];

const boards = () => wall('millboards', 320, 320, () => {   // limewashed boards behind it all, with a beam now and then
  rect('#8a6a54', 0, 0, 320, 320);
  for (let i = 0; i < 10; i++) { const q = i * 32; rect(['#97765c', '#8c6b54', '#9d7c60', '#906e56'][i % 4], q + .8, 0, 30.6, 320); rect('#a08c7e60', q + 1, 0, 1.6, 320); rect('#3a28305c', q + 30.4, 0, 1.8, 320); for (let k = 0; k < 7; k++) { const y = rnd(i * 9 + k) * 290; line('#4a343860', 1, q + 6 + rnd(k + i) * 18, y, q + 7 + rnd(k + i) * 18, y + 26); } ell('#4a343870', q + 8 + rnd(i) * 14, rnd(i + 5) * 300 + 10, 2.4, 3.6); }
  for (const y of [0, 160]) { rect('#4a3430', 0, y, 320, 15); rect('#6d5046', 0, y + 1, 320, 10); rect('#8a685a', 0, y + 1, 320, 2); rect('#2a182848', 0, y + 15, 320, 7); for (let q = 10; q < 320; q += 64) ell('#2f2226', q, y + 7, 1.6); }
}, .7);
const pane = (a: number, b: number) => stamp('millpane', a, b, 1, [-30, -36, 60, 78], () => { // a tall window with the moonlit hills outside
  rect('#3a2830', -27, -34, 54, 70); rect(grad(0, -31, 0, 30, '#26386e', '#4a6296', '#6f86ac'), -23, -30, 46, 60); poly('#2c4660', -23, 14, -10, 4, 2, 12, 12, 6, 23, 14, 23, 30, -23, 30); poly('#1f3548', -23, 22, -4, 14, 23, 24, 23, 30, -23, 30); for (const [q, y] of [[-14, -20], [4, -24], [14, -10], [-6, -8]] as const) ell('#fff6d8', q, y, .9);
  poly('#ffffff20', -23, -30, -6, -30, -20, 30, -23, 30); for (const q of [-8, 8]) rect('#5a4038', q - 1.4, -30, 2.8, 60); for (const y of [-10, 10]) rect('#5a4038', -23, y - 1.4, 46, 2.8); rect('#6d5046', -30, 34, 60, 6); rect('#94766a', -30, 34, 60, 2);
}, { shade: 0, grain: .4 });
const clear = (m: number, v: number) => !game.level.solids.some(s => !s.block && s.x < m + 34 && s.x + s.w > m - 34 && s.y < v + 46);
export function rooms(see: See) {                     // the inside of a hall, with its tin roof above
  for (const [a, b, w, h] of game.level.data.rooms ?? []) if (see(a * T, w * T)) {
    const { cam } = game, X0 = a * T, X1 = X0 + w * T, y = b * T, l = max(X0, cam.x - 10), r = min(X1, cam.x + view.W + 10), t = max(y, cam.y - 10), e = min(y + h * T, cam.y + view.H + 10); if (r <= l) continue;
    if (e > t) {
      x.fillStyle = boards(); x.fillRect(l, t, r - l, e - t);
      for (let q = down(l / 280) * 280; q < r + 60; q += 280) for (let v = y + 110; v < e + 60; v += 330) if (q + 90 > X0 + 40 && q + 90 < X1 - 40 && v > t - 60 && clear(q + 90, v)) { const m = q + 90; pane(m, v); poly('#a8c0f016', m - 23, v + 30, m + 23, v + 30, m - 50, v + 190, m - 120, v + 190); }
      for (let q = down(l / 360) * 360; q < r + 20; q += 360) if (q > X0 + 30 && q < X1 - 30) { rect('#33232a', q, t, 17, e - t); rect('#5e453e', q + 1, t, 13, e - t); rect('#7d5e52', q + 1, t, 3, e - t); }
      for (const [q, d] of [[X0, 1], [X1, -1]] as const) if (q > l - 60 && q < r + 60) { rect(grad(q, 0, q + d * 60, 0, '#1a0f1c90', '#1a0f1c00'), d > 0 ? q : q - 60, t, 60, e - t); rect('#d9cfc0', d > 0 ? q - 9 : q - 3, t, 12, e - t); rect('#8f8478', d > 0 ? q + 1 : q - 3, t, 2, e - t); }   // the end walls, seen from their edge
    }
    for (const g of game.level.belts) if (g.x > X0 && g.x < X1 && see(g.x, g.w)) for (let q = g.x + 24; q < g.x + g.w - 10; q += 92) for (const d of [-12, 12]) { line('#33333c', 6, q + d, g.y + 94, q + d, max(e, g.y + 94)); line('#55555f', 1.6, q + d - 1, g.y + 94, q + d - 1, max(e, g.y + 94)); }   // long legs, down to the floor below
    if (y > cam.y - 60) { const L = max(X0 - 22, cam.x - 10), R = min(X1 + 22, cam.x + view.W + 10); rect(grad(0, y - 34, 0, y, '#9ab0c8', '#4a5a74'), L, y - 34, R - L, 34); x.strokeStyle = '#33405a90'; x.lineWidth = 2; x.beginPath(); for (let q = down(L / 14) * 14; q < R; q += 14) if (q > L) { x.moveTo(q, y - 33); x.lineTo(q - 2, y - 1); } x.stroke(); rect('#e2ecf8', L, y - 35, R - L, 2.6); rect('#2a3044', L, y - 1, R - L, 5); }
  }
}
const slab = () => wall('millfloor', 240, 240, () => {      // brick piers and mortar under the planks
  rect('#4a3a40', 0, 0, 240, 240); for (let r = 0; r < 16; r++) for (let i = -1; i < 8; i++) { const q = i * 30 + r % 2 * 15; for (const o of i < 0 ? [0, 240] : [0]) { rr(['#7d5548', '#8a5f50', '#74503f', '#866052'][down(rnd(((i + 8) % 8) + r * 17) * 4)], q + o + .7, r * 15 + .7, 28.6, 13.6, 2); rect('#ffd8b030', q + o + 2, r * 15 + 1.4, 26, 1.6); } }
});
export function floor(s: Solid) {                       // worn planks on a brick footing
  const f = facts(s), { cam } = game, l = max(s.x, cam.x - 8), r = min(s.x + s.w, cam.x + view.W + 8), b = min(cam.y + view.H + 6, s.y + s.h, f.end); if (r <= l || b <= s.y) return;
  x.fillStyle = slab(); x.fillRect(l, s.y, r - l, b - s.y); rect(grad(0, s.y + 20, 0, s.y + 330, '#140a1a00', '#140a1ad0'), l, s.y + 20, r - l, max(0, b - s.y - 20));
  for (const d of [-1, 1]) { const e = d < 0 ? s.x : s.x + s.w, to = min(b, d < 0 ? f.l : f.r); if (to > s.y + 18 && e > cam.x - 30 && e < cam.x + view.W + 30) rect(grad(e, 0, e - d * 22, 0, d > 0 ? '#ffe0b060' : '#140a1a90', d > 0 ? '#ffe0b000' : '#140a1a00'), d < 0 ? e : e - 22, s.y + 18, 22, to - s.y - 18); }
  rect('#1a0f1c60', l, s.y + 17, r - l, 8); rect('#33201c', l, s.y, r - l, 18); rect(grad(0, s.y, 0, s.y + 16, '#c4966a', '#8a5f42', '#6b4630'), l, s.y, r - l, 15); rect('#f0cf9c', l, s.y, r - l, 2);
  x.fillStyle = '#33201ca0'; x.beginPath(); for (let q = down(l / 54) * 54; q < r; q += 54) if (q > s.x + 4) { x.rect(q, s.y + 2, 1.8, 14); x.rect(q - 5, s.y + 8, 2, 2); x.rect(q + 5, s.y + 8, 2, 2); } x.fill(); feet(s, 3);
}
export function rack(l: Platform) {                        // a withering rack: wire shelves with leaf spread thin on them
  stamp(`rack${l.w}:${l.legs}`, l.x, l.y, 1, [-8, -13, l.w + 16, l.legs! + 16], () => {
    const w = l.w, g = l.legs!; for (const q of [16, w - 16]) post(q, 4, g, 5, 'old'); rect('#1a0f1c30', 6, 8, w - 12, g - 8);
    for (let y = 44; y < g - 14; y += 40) { rect('#4a3a34', 4, y, w - 8, 5); rect('#9a8070', 4, y, w - 8, 1.6); for (let i = 0; i < w / 6; i++) ell(LEAF[i % 3], 8 + rnd(i + y) * (w - 16), y - 2 - rnd(i) * 3, 5, 2, rnd(i) * 3); }
    for (const q of [6, w - 6]) post(q, 2, g + 1, 7, 'old'); line('#4a3a3490', 2, 6, g - 6, w - 6, 48); rr('#33221e', -5, 0, w + 10, 12, 3); rr(grad(0, 0, 0, 10, '#c9a47c', '#7a5844'), -4, 0, w + 8, 10, 2.6); rect('#ffe6b4b0', -2, .6, w + 4, 1.4);
    for (let i = 0; i < w / 4; i++) ell(LEAF[i % 4], 2 + rnd(i + 3) * (w - 4), -1 - rnd(i + 9) * 3.6, 5, 2, rnd(i) * 3);
  });
}
export const hanglamp = (a: number, b: number) => {              // an enamel shade on a long wire
  const w = sin(game.clock * .9 + a) * .03; line('#241820', 2, a, b - 190, a + w * 12, b - 12);
  sway('hanglamp', a, b, 1, [-26, -20, 52, 36], () => { rr('#241820', -4, -17, 8, 9, 2); poly(grad(-22, 0, 22, 0, '#1c4a42', '#3f8f7c', '#1c4a42'), -7, -10, 7, -10, 23, 5, -23, 5); rect('#e8f4ea', -23, 4, 46, 2.4); ell('#fff6d0', 0, 8, 7, 6); }, w, { shade: 0, grain: .3 });
  halo(a, b + 12, 62 + sin(game.clock * 7 + a) * 1.5, .95); x.globalAlpha = .1; poly('#ffdf9a', a - 20, b + 8, a + 20, b + 8, a + 92, b + 150, a - 92, b + 150); x.globalAlpha = 1;
};
export function drums(see: See) {                     // great wooden rolling drums, with trays that stay level as they go round
  (game.level.data.drums ?? []).forEach(([a, b, r, n, time], k) => {
    const X = a * T, Y = b * T, R = r * T; if (!see(X - R - T, R * 2 + 2 * T)) return; const trays = game.level.gear.filter(g => g.tray && g.drum === k), turn = angle(trays[0], game.clock);
    const foot = R + 330; for (const d of [-1, 1]) { line('#2a2028', 13, X, Y, X + d * R * .7, Y + foot); line('#6d5a5e', 7, X, Y, X + d * R * .7, Y + foot); line('#9a8588', 2, X - 2, Y, X + d * R * .7 - 2, Y + foot); }
    x.save(); x.translate(X, Y); x.rotate(turn); const q = R - 12; stamp('drum' + q, 0, 0, 1, [-q - 4, -q - 4, q * 2 + 8, q * 2 + 8], () => {
      ell('#2f1f1c', 0, 0, q + 2); ell('#a8764c', 0, 0, q); ell('#7a4f34', 0, 0, q - 9); for (let i = 0; i < 24; i++) { const u = i / 24 * TAU; line('#4a2c1e', 1.6, cos(u) * q * .3, sin(u) * q * .3, cos(u) * (q - 9), sin(u) * (q - 9)); }
      for (let i = 0; i < 90; i++) { const u = rnd(i) * TAU, v = q * (.42 + rnd(i + 90) * .42); ell(LEAF[i % 4], cos(u) * v, sin(u) * v, 6, 2.4, u + i); }
      x.strokeStyle = '#d2a878'; x.lineWidth = 2; x.beginPath(); x.arc(0, 0, q - 2, 0, TAU); x.stroke(); x.strokeStyle = '#5a5a66'; x.lineWidth = 5; x.beginPath(); x.arc(0, 0, q * .88, 0, TAU); x.stroke(); for (let i = 0; i < 12; i++) ell('#c8c8d4', cos(i / 12 * TAU) * q * .88, sin(i / 12 * TAU) * q * .88, 2); ell('#3a3a46', 0, 0, q * .24); ell('#8a8a98', 0, 0, q * .19); ell('#c9a04a', 0, 0, q * .1);
    }, { shade: 0, grain: .6 }); x.restore();
    for (const g of trays) { const m = g.x + g.w / 2; line('#2f2830', 7, X + (m - X) * .72, Y + (g.y - Y) * .72, m, g.y + 5); line('#9a94a4', 3, X + (m - X) * .72, Y + (g.y - Y) * .72, m, g.y + 5); }
    for (const g of trays) stamp('tray', g.x, g.y, 1, [-4, -8, g.w + 8, 26], () => { const w = g.w; rr('#2a1a18', -2, 0, w + 4, 14, 4); rr(grad(0, 0, 0, 12, '#e0b27c', '#8a5a38'), -1, 0, w + 2, 11, 3); rect('#fff0c8', 1, .4, w - 2, 1.8); ell('#c9a04a', w / 2, 8, 4); for (let i = 0; i < 9; i++) ell(LEAF[i % 4], 6 + i * 8.4, -1.6 - rnd(i) * 2, 5, 2, i); });
    const d = time < 0 ? -1 : 1, u = -PI / 2, z = R * .56; for (let i = 0; i < 3; i++) { const v = u + d * (i * .34 - .34); at(X + cos(v) * z, Y + sin(v) * z, () => { x.rotate(v + (d > 0 ? PI / 2 : -PI / 2)); line('#ffcf4a', 3, -5, -6, 3, 0, -5, 6); }); }   // which way it turns
  });
}
export function steam(w: Wind, k: number) {                    // from a valve in the floor. It hisses a little before it blows
  const t = game.clock, m = w.x + w.w / 2, b = w.y + w.h, q = w.lull ? t % (w.gust! + w.lull) : 0, soon = w.lull && q > w.gust! + w.lull - .6;
  stamp('valve' + w.w, m, b, 1, [-w.w / 2 - 8, -14, w.w + 16, 30], () => { const h = w.w / 2; rr('#2a2830', -h, -9, h * 2, 20, 5); rr(grad(0, -9, 0, 9, '#c8a060', '#7a4f2c'), -h + 1, -8, h * 2 - 2, 14, 4); rect('#ffe6b0', -h + 5, -7, h * 2 - 10, 1.8); for (let i = -h + 12; i < h - 8; i += 13) rr('#2a1a18', i, -11, 7, 6, 2); });
  if (k <= 0 && !soon) return; const n = view.plain ? 8 : 18, tall = soon && k <= 0 ? 40 : w.h * (.25 + .75 * k);
  for (let i = 0; i < n; i++) { const u = (t * (soon && k <= 0 ? 2 : 1.15) + rnd(i + w.x)) % 1, s = (.55 + u * 1.5) * (soon && k <= 0 ? .4 : 1); x.globalAlpha = (k > 0 ? .3 + .6 * k : .5) * sin(clamp(u * 1.06, 0, 1) * PI) ** .6; const e = PUFF(); x.drawImage(e, m + (rnd(i + 7) - .5) * w.w * .62 + sin(u * 6 + i) * 7 - 32 * s, b - 8 - u * tall - 32 * s, 64 * s, 64 * s); }
  if (k > 0) { x.globalAlpha = .55 * k; x.strokeStyle = '#ffffff'; x.lineWidth = 2.6; x.lineCap = 'round'; x.beginPath(); for (let i = 0; i < 6; i++) { const u = (t * 1.9 + rnd(i + 31)) % 1, a = m + (rnd(i + 3) - .5) * w.w * .74, y = b - u * tall; x.moveTo(a, y); x.lineTo(a + sin(u * 8) * 3, y - 34); } x.stroke(); } x.globalAlpha = 1;
}
let cloudy; const PUFF = () => (cloudy ??= (() => { const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 }), g = c.getContext('2d')!, e = g.createRadialGradient(32, 32, 0, 32, 32, 32); e.addColorStop(0, '#ffffffd0'); e.addColorStop(.5, '#f2f0f260'); e.addColorStop(1, '#f2f0f200'); g.fillStyle = e; g.fillRect(0, 0, 64, 64); return c; })());
export function chest({ x: a, y: b, w, h }: Rect) {    // plywood tea chests with tin edges, stacked to the ceiling
  shadow(a + w / 2, b + h + 1, w + 26, 11);
  stamp(`chest${w}:${h}`, a, b, 1, [-6, -4, w + 12, h + 6], () => {
    const n = max(1, Math.round(h / w)), s = h / n;
    for (let i = 0; i < n; i++) { const o = i % 2 ? 2.5 : -2, y = i * s; rect('#2a1a18', o, y, w, s); rect(grad(o, 0, o + w, 0, '#a87c50', '#dcb482', '#b08658'), o + 1.4, y + 1.4, w - 2.8, s - 2.4); for (let k = 0; k < 6; k++) line('#8a603a70', 1, o + 8, y + 8 + k * 8 + rnd(k + i) * 3, o + w - 8, y + 9 + k * 8);
      for (const [p, q, u, v] of [[0, 0, w, 6], [0, s - 6, w, 6], [0, 0, 6, s], [w - 6, 0, 6, s]] as const) { rect('#5a6270', o + p, y + q, u, v); rect('#c4ccd8', o + p + 1, y + q + 1, u - 2, 1.4); } for (const p of [4, w - 4]) for (const q of [4, s - 4]) ell('#f0f4f8', o + p, y + q, 1.2);
      at(o + w / 2, y + s / 2, () => { ell('#2f6a34', -6, -1, 9, 4, .7); ell('#2f6a34', 6, -1, 9, 4, -.7); ell('#2f6a34', 0, -7, 3.6, 8); line('#2f6a34', 2, 0, 0, 0, 11); }); rect('#1a0f1c40', o + 6, y + 6, w - 12, 3); }   // two leaves and a bud
  });
}
export const sacks = (a: number, b: number, s = 1) => stamp('sacks', a, b, s, [-46, -62, 92, 64], () => { for (const [q, y, r] of [[-22, -14, 0], [20, -14, 1], [-1, -40, 2]] as const) { rr('#4a3420', q - 21, y - 15, 42, 30, 11); rr(grad(q - 20, 0, q + 20, 0, '#94724a', '#d2b080', '#a88458'), q - 20, y - 14, 40, 27, 10); for (let i = 0; i < 5; i++) line('#7a5a3860', 1, q - 14 + i * 7, y - 11, q - 15 + i * 7, y + 10); line('#5a3f28', 2.4, q - 9, y - 14, q + 9, y - 13); ell('#4f9038', q, y, 5, 2.2, .6); ell('#4f9038', q + 5, y + 1, 5, 2.2, -.6); } });
export const dryer = (a: number, b: number, s = 1) => { stamp('dryer', a, b, s, [-84, -132, 168, 134], () => {   // the oven where the leaf is fired: a brick box with a glowing door
  rect('#33202a', -78, -96, 156, 96); for (let r = 0; r < 8; r++) for (let i = 0; i < 7; i++) { const q = -76 + i * 22 + r % 2 * 11, w = min(20.6, 76 - q); if (w > 3) { rr(['#94584a', '#a8685a', '#8a5044'][down(rnd(i + r * 7) * 3)], q, -94 + r * 11.8, w, 10.6, 1.6); rect('#ffd8b03c', q + 1, -93.4 + r * 11.8, w - 2, 1.4); } }
  rr('#241820', -30, -66, 60, 48, 6); rr(grad(0, -62, 0, -22, '#ffe08a', '#f08a22', '#b8401a'), -25, -61, 50, 38, 4); for (const q of [-13, 0, 13]) rect('#241820', q - 1.6, -61, 3.2, 38); rect('#5a5a66', -84, -104, 168, 10); rect('#a0a0ae', -84, -104, 168, 2.4); rect('#4a4a56', 44, -132, 18, 30); rect('#8a8a98', 46, -132, 5, 30); ell('#e8e0d0', -56, -76, 9); ell('#4a3a40', -56, -76, 9, 9); ell('#f6eedc', -56, -76, 7.4); line('#c8283c', 1.6, -56, -76, -51, -80);
}); halo(a, b - 42 * s, 84 * s, .55 + sin(game.clock * 6 + a) * .1); };
export const roller = (a: number, b: number, s = 1) => { const u = game.clock * 1.4; stamp('rollbase', a, b, s, [-60, -44, 120, 46], () => { for (const q of [-44, 44]) post(q, -30, 0, 8, 'old'); ell('#2a2028', 0, -30, 58, 13); ell(grad(-58, 0, 58, 0, '#8a6440', '#d8b078', '#8a6440'), 0, -33, 57, 12); ell('#5a7a34', 0, -34, 44, 8); for (let i = 0; i < 30; i++) ell(LEAF[i % 4], (rnd(i) - .5) * 80, -34 + (rnd(i + 9) - .5) * 11, 5, 2, i); });
  at(a, b, () => { x.scale(s, s); const q = cos(u) * 13, y = sin(u) * 3; line('#5a5a66', 6, q, -56 + y, 0, -92); rr('#241820', q - 25, -62 + y, 50, 25, 5); rr(grad(q - 24, 0, q + 24, 0, '#7a6a3a', '#f0d080', '#8a7440'), q - 24, -61 + y, 48, 22, 4); ell('#fff0c0', q, -61 + y, 22, 4.4); ell('#5a5a66', q, -61 + y, 6, 2); }); };   // a rolling table, always circling
