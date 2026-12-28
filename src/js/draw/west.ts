// What belongs to the third stages of the first four worlds: paragliders and warm air, logs and river mist, the old market, and the dust storm.
import type { Awning, Block, Boat, Platform, Rect, Ring, Rock, See } from '../types.ts';
import { T, TAU, clamp, calm, coarse } from '../config.ts';
import { game } from '../state.ts';
import { strength } from '../wind.ts';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from './canvas.ts';
import { stamp, sway, sprite, shadow, halo } from './stamp.ts';
import { post, stones, tuft } from './timber.ts';
import { yak } from './foes.ts';
const { sin, cos, PI, min, max, floor, round } = Math, NO = { shade: 0, grain: 0, side: 1 };

// ---- Pokhara: the ridge of Sarangkot
const WINGS = [['#e8344c', '#ffd766', '#fff3dc'], ['#2f6fc4', '#fff3dc', '#8fd0f0'], ['#f08a12', '#fff3dc', '#d2303c'], ['#3c9a50', '#ffe06a', '#fff3dc'], ['#8a4a9c', '#ffb7c8', '#fff3dc']];
const canopy = (i: number) => { // a paraglider's wing, seen from the front
  const [a, b, c] = WINGS[i % 5], top = (q: number) => -34 * (1 - (q / 74) ** 2) ** .62, low = (q: number) => 6 - 24 * (1 - (q / 74) ** 2) ** .7;
  for (let k = 0; k < 16; k++) { const l = -74 + k * 9.25, r = l + 9.25, m = k < 8 ? k : 15 - k; x.fillStyle = m === 0 || m === 4 ? c : m < 4 ? a : b; x.beginPath(); x.moveTo(l, low(l)); x.lineTo(l, top(l)); x.quadraticCurveTo(l + 4.6, top((l + r) / 2) - 2, r + .4, top(r)); x.lineTo(r + .4, low(r)); x.fill(); line('#00000022', .9, r, top(r) + 1, r, low(r)); }
  x.strokeStyle = '#ffffff90'; x.lineWidth = 1.8; x.beginPath(); for (let q = -66; q < 67; q += 6) x.lineTo(q, top(q) + 2.4); x.stroke();
  x.fillStyle = '#1c0a3040'; x.beginPath(); for (let q = -74; q <= 74; q += 4) x.lineTo(q, low(q)); for (let q = 74; q >= -74; q -= 4) x.lineTo(q, low(q) - 5 * (1 - (q / 74) ** 2)); x.fill();
};
export function glider(h: Ring, i: number) {                   // a paraglider with the ring on a line below the pilot
  const t = game.clock, held = game.p.hook === h, a = h.x + sin(t * .8 + i) * 4, b = h.y - 52 + (held ? 5 : 0), r = sin(t * .9 + i * 2) * .05 + (held ? .04 : 0);
  line('#4a3a3a', 1.8, a, b + 14, h.x, h.y - 8);
  x.save(); x.translate(a, b); x.rotate(r);
  x.strokeStyle = '#3a304888'; x.lineWidth = .9; x.beginPath(); for (const q of [-70, -46, -20, 20, 46, 70]) { x.moveTo(q < 0 ? -5 : 5, -2); x.lineTo(q, -98 - (1 - (q / 74) ** 2) * 16); } x.stroke();
  x.translate(0, -104); stamp('canopy' + i % 5, 0, 0, 1, [-76, -40, 152, 50], () => canopy(i)); x.translate(0, 104);
  stamp('flyer' + i % 5, 0, 0, 1, [-12, -20, 38, 38], () => { const c = WINGS[i % 5][0]; rr('#2a2438', -9, -8, 11, 18, 5); line('#2c3548', 5, 1, 8, 13, 9, 20, 13); ell('#1a1420', 21, 13, 3, 2); rr(c, -4, -9, 10, 17, 4); line(c, 3.6, 2, -5, 5, -13); ell('#c98a60', 2.6, -12, 4); x.fillStyle = '#fff3dc'; x.beginPath(); x.arc(1.8, -13, 5.2, PI * .9, TAU + .15); x.fill(); rect(c, -3, -14.6, 10, 1.6); }, { side: 1 });
  x.restore();
}
const haze = () => sprite('warmair', [0, 0, 64, 200], () => { rect(grad(0, 0, 0, 200, '#ffe9a000', '#ffe48a90', '#ffd466c0', '#ffc84a60'), 0, 0, 64, 200); x.globalCompositeOperation = 'destination-in'; rect(grad(0, 0, 64, 0, '#00000000', '#000000', '#000000', '#00000000'), 0, 0, 64, 200); }, 1, NO);
export function thermals(see: See) {                  // columns of warm air: a golden shimmer, seeds going up, and a bird of prey that has found it too
  if (!game.level.data.gliders) return;
  const t = game.clock;
  for (const w of game.level.winds) if (w.up && see(w.x, w.w)) {
    const k = strength(w), p = haze(), top = max(w.y, game.cam.y - 60), e = min(w.y + w.h, game.cam.y + view.H + 20); if (e > top) { x.globalAlpha = .25 + k * .6; x.drawImage(p.c, w.x - 14, top, w.w + 28, e - top); }
    x.globalAlpha = k * .9; for (let i = 0; i < 7; i++) { const q = (t * (.22 + rnd(i) * .1) + rnd(i + w.x)) % 1, a = w.x + w.w * (.5 + .4 * sin(q * 11 + i * 2)), b = w.y + w.h * (1 - q); line('#ffffff', 1, a, b, a, b + 5); for (const d of [-3, 0, 3]) line('#ffffff', 1, a, b, a + d, b - 4); } x.globalAlpha = 1;
    const s = sin(t * .9 + w.x), a = w.x + w.w / 2 + s * 46, b = w.y - 34 + cos(t * .9 + w.x) * 9, d = cos(t * .9 + w.x) > 0 ? 1 : -1, f = sin(t * 1.7 + w.x) * 2.4;
    x.save(); x.translate(a, b); x.scale(d, 1); poly('#4a2e22', -3, 1, -11, -8 - f, -27, -10 - f * 2, -31, -5 - f * 2, -14, -1, -2, 5); poly('#6d4630', 3, 1, 9, -9 - f, 24, -12 - f * 2, 29, -7 - f * 2, 13, -1, 4, 5); poly('#7d5236', -14, 4, -4, 0, 10, 0, 13, 3, -4, 6); poly('#4a2e22', -21, 2, -12, 2, -11, 6, -20, 8); ell('#d9b27c', 13, 1, 3.6, 3); poly('#e8a21a', 16, 0, 20.4, 2.4, 15.6, 3.2); x.restore();
  }
}
export const windsock = (a: number, b: number, s = 1) => { stamp('sockpole', a, b, s, [-14, -104, 28, 106], () => { post(0, -100, 0, 4.4); ell('#a8741a', 0, -101, 3.6); for (const [q, r] of [[-6, 6], [6, 6], [0, 5]] as const) { ell('#6d626a', q, -3, r, r * .6); ell('#b0a39f', q - 1, -4, r * .7, r * .3); } });
  const t = game.clock; x.save(); x.translate(a, b - 95 * s); x.scale(s, s); let p = [0, -2, 0, 14]; for (let i = 0; i < 5; i++) { const q = (i + 1) * 11, v = sin(t * 5 - i * .8) * (1 + i * .8) + 1 + i * 1.6, n = 7.4 - i * .9; poly(i % 2 ? '#fff3dc' : '#e8501c', p[0], p[1], q, 6 + v - n, q, 6 + v + n, p[2], p[3]); rect('#ffffff30', p[0], p[1] + 2, 11, 2); p = [q, 6 + v - n, q, 6 + v + n]; } x.restore(); };
export const spread = (a: number, b: number, s = 1) => stamp('spread', a, b, s, [-70, -36, 146, 38], () => { // a wing laid out on the grass, ready to go
  for (let i = 0; i < 12; i++) { const q = -64 + i * 10.6, h = 17 + sin(i / 11 * PI) * 9 + rnd(i) * 3; x.fillStyle = ['#e8344c', '#ffd766', '#fff3dc'][i % 3]; x.beginPath(); x.moveTo(q, 0); x.quadraticCurveTo(q + 1, -h - 3, q + 6, -h); x.quadraticCurveTo(q + 12, -h + 1, q + 11.4, 0); x.fill(); line('#3a102040', 1, q + 11, 0, q + 9, -h + 2); } line('#3a3048aa', 1, -50, -1, 20, -3, 72, -1); line('#3a3048aa', 1, -20, -1, 50, -4, 72, -2); rr('#2a2438', 60, -21, 15, 21, 5); rr('#5a4c78', 62, -19, 8, 7, 2);
});
export const skytower = (a: number, b: number, s = 1) => stamp('skytower', a, b, s, [-62, -262, 124, 264], () => { // the viewing tower on top of the ridge
  stones(-50, -26, 100, 26, ['#8d8088', '#a4979a', '#776a74', '#b0a39f'], 4, 14); poly(grad(-40, 0, 40, 0, '#b9a6a4', '#f3e8e0', '#fffaf0'), -38, -26, -30, -188, 30, -188, 38, -26);
  for (let i = 0; i < 3; i++) { const y = -62 - i * 48; rr('#5a4a5c', -9, y, 18, 27, 3); rr(grad(0, y, 0, y + 27, '#a8dcf4', '#5a90b8'), -7, y + 2, 14, 23, 2); rect('#fff', -11, y + 26, 22, 3); rect('#7a5a7830', -37 + i * 2.4, y - 8, 74 - i * 5, 4); }
  rr('#7a3a2a', -46, -196, 92, 10, 3); rect('#c9705a', -46, -196, 92, 2.6); for (let q = -42; q < 44; q += 10.4) rect('#fff3dc', q, -214, 3, 18); rect('#d2303c', -45, -217, 90, 4); for (const q of [-40, 38]) post(q, -238, -196, 4); poly('#3a2e50', -58, -234, -20, -254, 20, -254, 58, -234); poly('#6d5a88', 4, -254, 20, -254, 58, -234, 12, -234); line('#8a78a8', 2, -20, -254, 20, -254);
});

// ---- Chitwan: the river
export function log(b: Boat, bob: number) {                    // a tree trunk adrift. It is cut off at the water, so it can sink and come up
  const y = b.y + bob, w0 = game.level.water, c = b.x + b.w / 2, t = game.clock, g = game.level.data.look.water;
  if (y < w0 + 12) {
    x.save(); x.beginPath(); x.rect(b.x - 40, y - 50, b.w + 80, w0 + 5 - y + 50); x.clip();
    stamp('log' + b.w, b.x, y, 1, [-10, -26, b.w + 26, 54], () => {
      const w = b.w; for (const [q, e] of [[22, -9], [w - 30, 7]] as const) { line('#2c1c16', 6, q, 4, q + e, -13); line('#7a5a42', 3, q + .6, 3, q + e + .6, -13); }
      ell('#5f8f3c', 22 - 14, -15, 6, 3.4, .5); ell('#8fb84c', 22 - 6, -18, 5, 2.8, -.4);
      rr('#2c1c16', -5, -1, w + 10, 25, 12); rr(grad(0, 0, 0, 24, '#a88462', '#76543c', '#3a261c'), -4, 0, w + 7, 23, 11); for (let i = 0; i < 16; i++) { const q = 4 + rnd(i) * (w - 24), v = 4 + rnd(i + 5) * 16; line(i % 3 ? '#2a181299' : '#d9b48a70', 1.1, q, v, q + 9 + rnd(i + 2) * 12, v + rnd(i) * 2 - 1); }
      ell('#2c1c16', w + 1, 11.6, 8, 11.6); ell('#d9b48a', w + 1.6, 11.6, 6.4, 10); for (const r of [.7, .4]) { x.strokeStyle = '#9a6b42'; x.lineWidth = 1; x.beginPath(); x.ellipse(w + 1.6, 11.6, 6.4 * r, 10 * r, 0, 0, TAU); x.stroke(); }
      for (let i = 0; i < 5; i++) { const q = 26 + i * (w - 50) / 4 + rnd(i) * 6; ell('#4f7a34', q, .6, 9, 2.6); ell('#8fb84c', q + 1, -.2, 6, 1.4); }
    }, { shade: .1 }); x.restore();
  }
  const near = clamp(1 - Math.abs(y - w0 + 15) / 60, .2, 1); x.globalAlpha = .75 * near;
  for (let i = 0; i < 4; i++) { const q = (t * .7 + i / 4) % 1; rect(g[5], b.s > 0 ? b.x - 8 - q * 36 : b.x + b.w - 8 + q * 36, w0 + 1 + i, 18 - q * 9, 2); } rect(g[5], b.x + 3, w0 + 3, b.w - 8, 1.8); x.globalAlpha = 1;
  if (b.sink! > 34) for (let i = 0; i < 3; i++) { const q = (t * 1.6 + i / 3) % 1; ell('#ffffffa0', c - 24 + i * 24, w0 - q * 7, 3 * (1 - q)); }   // it is about to go
}
export const canoe = (a: number, b: number, s = 1) => stamp('canoe', a, b, s, [-62, -37, 124, 39], () => { // a dugout pulled up on the bank, with its pole
  x.translate(0, -7); line('#5d5a24', 4, -48, -1, 52, -25); line('#e6d790', 1.4, -48, -2, 52, -26); x.fillStyle = '#33201a'; x.beginPath(); x.moveTo(-60, -17); x.quadraticCurveTo(-40, 2, 0, 1); x.quadraticCurveTo(42, 2, 60, -18); x.quadraticCurveTo(30, -10, 0, -10); x.quadraticCurveTo(-30, -10, -60, -17); x.fill(); x.fillStyle = grad(0, -14, 0, 0, '#a87850', '#5f3f2c'); x.beginPath(); x.moveTo(-56, -15); x.quadraticCurveTo(-38, -1, 0, -1); x.quadraticCurveTo(38, -1, 56, -16); x.quadraticCurveTo(28, -7, 0, -7); x.quadraticCurveTo(-28, -7, -56, -15); x.fill(); for (const q of [-30, 4, 30]) line('#d9b48a80', 1.2, q - 12, -5, q + 10, -4); tuft(-40, 1, 6, 9, ['#4d7a4c', '#a3b56f']); tuft(36, 1, 7, 10, ['#4d7a4c', '#a3b56f'], 3);
});
export const snag = (a: number, b: number, s = 1) => { x.save(); x.beginPath(); x.rect(a - 60, b - 150, 120, game.level.water + 4 - b + 150); x.clip(); stamp('snag', a, b, s, [-44, -128, 92, 130], () => { // a drowned tree, with a cormorant drying its wings
  x.fillStyle = grad(-10, 0, 10, 0, '#4a3f42', '#8f8180', '#b9aba4'); x.beginPath(); x.moveTo(-10, 0); x.quadraticCurveTo(-4, -50, -8, -96); x.lineTo(-2, -108); x.quadraticCurveTo(6, -50, 10, 0); x.fill();
  for (const [q, y, e, f, w] of [[0, -58, 32, -84, 6], [-4, -72, -34, -98, 5], [16, -72, 40, -76, 3]] as const) { line('#4a3f42', w, q, y, e, f); line('#b9aba4', w * .4, q + .6, y - 1, e, f - 1); } for (let i = 0; i < 7; i++) line('#3a303680', 1, -4 + i * 1.6, -8 - i * 9, -5 + i * 1.4, -24 - i * 9);
  }); x.restore(); x.save(); x.translate(a + 30 * s, b - 86 * s); const f = sin(game.clock * 2 + a) * 2; poly('#1c2230', -3, -4, -20, -11 - f, -24, 2 - f, -14, 0, -4, 6); poly('#2c3444', 4, -4, 19, -12 - f, 24, 1 - f, 14, 0, 4, 6); rr('#1c2230', -5, -9, 10, 20, 5); line('#1c2230', 4.4, 1, -7, 3, -16); ell('#1c2230', 4, -17, 3.4, 2.8); line('#e8a21a', 1.8, 7, -17, 13, -15.6); x.restore(); };
export function mists() {                        // banks of mist that drift along the water, behind everything that matters
  if (!game.level.data.look.mist) return;
  const { W, H } = view, { cam, clock: t } = game, y = game.level.water; if (y - 60 > cam.y + H) return;
  const p = sprite('bank', [-100, -26, 200, 52], () => { x.scale(1, .26); const g = x.createRadialGradient(0, 0, 0, 0, 0, 100); g.addColorStop(0, 'rgba(250,236,240,.62)'); g.addColorStop(.6, 'rgba(250,236,240,.26)'); g.addColorStop(1, 'rgba(250,236,240,0)'); x.fillStyle = g; x.fillRect(-100, -100, 200, 200); }, 1, NO), m = W + 640;
  for (let i = 0; i < 6; i++) { const a = (((i * m / 6 + rnd(i) * 80 - cam.x * (1 + i % 3 * .06) + t * (7 + i * 2)) % m) + m) % m - 420 + cam.x, w = 360 + rnd(i) * 160; x.globalAlpha = .55 + .2 * sin(t * .4 + i); x.drawImage(p.c, a, y - 22 + i % 3 * 16 - w * .11, w, w * .24); } x.globalAlpha = 1;
}

// ---- Kathmandu: the old market
const CLOTH = [['#c02430', '#f0686a'], ['#e8a21a', '#ffd76a'], ['#1f7a7a', '#5fc0b4'], ['#8a2450', '#e07aa0'], ['#2f5fae', '#7aa8e4'], ['#d8602c', '#ffa060'], ['#4f7a34', '#a3c45a']];
export function rolled(a: Awning, awning: (l: Platform, tint?: string[]) => void) {              // an awning that goes in and out. It trembles just before it goes
  const o = a.o ?? 1, foot = 11 * T - a.y, shake = a.last! > 0 && a.last! < .6 ? sin(game.clock * 60) * 1.6 : 0;
  if (o > .98) { x.save(); x.translate(0, shake); awning(a, ROLL); x.restore(); }
  else { for (const q of [5, a.w - 5]) stamp('pole' + foot, a.x + q, a.y, 1, [-4, 4, 8, max(10, foot - 4)], () => post(0, 8, max(12, foot), 4.6)); if (o > .05) { x.save(); x.beginPath(); x.rect(a.x - 4, a.y - 6, a.w + 8, 6 + 20 * o); x.clip(); x.globalAlpha = .55 + o * .4; for (let i = 0, n = 8, w = a.w / n; i < n; i++) rect(ROLL[i % 2], a.x + i * w, a.y, w + .4, 18 * o); x.restore(); } }
  const r = 4 + (1 - o) * 5; rr('#4a2422', a.x - 6, a.y - r - 1, a.w + 12, r * 2 + 1, r); for (let i = 0, n = 9, w = (a.w + 8) / n; i < n; i++) rect(ROLL[i % 2], a.x - 4 + i * w, a.y - r, w, r * 1.6); rect('#ffffff50', a.x - 4, a.y - r + .6, a.w + 8, 1.6); for (const q of [a.x - 6, a.x + a.w + 6]) ell('#f8c94a', q, a.y, 3.6);
}
export const ROLL = ['#d2484c', '#ffe6b0'];
export function upper(s: Block) {                       // the floors of a town house that stand over a passage, and the passage itself
  const w = s.w, h = s.h, H = 11 * T - s.y;
  stamp(`upper${w}:${H}`, s.x, s.y, 1, [-10, -4, w + 20, H + 4], () => {
    rect(grad(0, h, 0, H, '#1c0e18', '#3a2028'), 0, h, w, H - h); for (let i = 0; i < w / 44; i++) { rect('#4a2a2c', 10 + i * 44, h + 18, 3, H - h - 18); rect('#2a141c', 13 + i * 44, h + 18, 2, H - h - 18); } rect('#5a3638', 0, H - 10, w, 10); halo(w * .52, h + 38, 70, .9);   // old beams and one lamp
    line('#c98a22', 1.6, w * .52, h, w * .52, h + 24); ell('#ffcf6b', w * .52, h + 30, 5); ell('#fff6d0', w * .52, h + 29, 2.6);
    for (let r = 0; r * 6 < h; r++) for (let i = -1; i < w / 16; i++) { const q = i * 16 + r % 2 * 8, k = rnd(i * 5 + r * 17 + 9), l = max(0, q), e = min(w, q + 15.2); if (e > l) rect(['#b85640', '#c2614a', '#aa4d38', '#cc6e54', '#9c4436'][floor(k * 5)], l, r * 6, e - l, 5.2); }
    x.globalCompositeOperation = 'destination-over'; rect('#843a30', 0, 0, w, h); x.globalCompositeOperation = 'source-over';
    const n = round(w / 92), g = w / n; for (let y = 46; y < h - 70; y += 100) for (let i = 0; i < n; i++) { const c = g * (i + .5); rect('#2a141c60', c - 24, y + 46, 52, 5); poly('#341618', c - 20, y - 2, c - 32, y - 5, c - 26, y + 10, c - 20, y + 18); poly('#341618', c + 20, y - 2, c + 32, y - 5, c + 26, y + 10, c + 20, y + 18); rect('#341618', c - 26, y - 7, 52, 7); rect('#a86a4a', c - 26, y - 7, 52, 1.6); rect('#341618', c - 20, y, 40, 44); rect('#6d3a2c', c - 18, y + 2, 36, 40); rect(grad(0, y, 0, y + 40, '#4a3040', '#8a6468'), c - 15, y + 5, 30, 34); for (let k = -15; k < 16; k += 6) { line('#4a221e', 1.8, c + k, y + 5, c + k, y + 39); } for (let k = 11; k < 38; k += 6) line('#4a221e', 1.8, c - 15, y + k, c + 15, y + k); rect('#a86a4a', c - 27, y + 43, 54, 2); }
    for (let i = 0; i < w / 26; i++) { const q = 8 + i * 26; ell('#a84808', q, h - 21 + sin(i * 1.3) * 3, 4.6); ell(i % 2 ? '#ffb21e' : '#f08a12', q, h - 22 + sin(i * 1.3) * 3, 4); }      // marigolds over the way in
    rect('#341618', -4, h - 13, w + 8, 13); rect('#a86a4a', -4, h - 13, w + 8, 2.4); for (let q = 4; q < w; q += 14) ell('#8a5038', q, h - 5.4, 3.4); for (const q of [0, w - 9]) { rect('#341618', q, h, 9, H - h); rect('#8a5038', q + 2, h, 2, H - h); } for (const d of [0, 1]) poly('#5a2c26', d ? w - 9 : 9, h, d ? w - 34 : 34, h, d ? w - 9 : 9, h + 22);
    rect('#a86a50', 0, 0, w, 10); rect('#e6b48c', 0, 0, w, 6); rect('#ffdcb4', 0, 0, w, 1.6); rect('#2f142060', 0, 10, w, 6);
  }, { shade: .16 });
}
export function shutter(s: Block) {                     // a carved wooden door that slides up into the wall
  const { x: a, w, h, y0, y } = s; x.save(); x.beginPath(); x.rect(a - 8, y0, w + 16, h); x.clip();
  stamp(`shutter${w}:${h}`, a, y, 1, [-1, 0, w + 2, h], () => { rect(grad(0, 0, w, 0, '#4a2422', '#8f5438', '#6d3a2c'), 0, 0, w, h); for (let v = 6; v < h - 8; v += 26) { rect('#341618', 5, v, w - 10, 21); rect('#a8694a', 7, v + 2, w - 14, 17); poly('#f8c94a', w / 2, v + 4, w / 2 + 7, v + 10.5, w / 2, v + 17, w / 2 - 7, v + 10.5); ell('#8a1a2c', w / 2, v + 10.5, 2.4); } rect('#e8b08070', 0, 0, 2.6, h); });
  x.restore(); for (const q of [a - 7, a + w + 1]) rect('#341618', q, y0, 6, h);
}
export const cloths = (a: number, b: number, s = 1) => stamp('cloths', a, b, s, [-44, -96, 92, 98], () => { // shawls and rolls of cloth on a frame
  for (const q of [-40, 42]) post(q, -92, 0, 4.4); line('#4a2422', 5, -42, -88, 44, -88); for (let i = 0; i < 6; i++) { const [c, l] = CLOTH[i], q = -36 + i * 13, h = 50 + rnd(i) * 14; rect(c, q, -88, 12, h); rect(l + '90', q + 2, -88, 3, h); for (let v = 0; v < 3; v++) rect('#fff3dc90', q, -88 + h - 13 + v * 4, 12, 1.4); for (let k = 0; k < 5; k++) line(l, 1, q + 1.4 + k * 2.4, -88 + h, q + 1.4 + k * 2.4, -84 + h); }
  rect(grad(0, -24, 0, 0, '#7d4a34', '#4a2422'), -36, -24, 74, 24); rect('#c98a5c', -38, -26, 78, 3); for (let i = 0; i < 8; i++) { const [c, l] = CLOTH[(i * 3 + 1) % 7], q = -31 + i * 9; ell('#2a1018', q, -31, 5); ell(c, q, -31.4, 4.4); ell(l, q, -31.4, 2.4); ell(c, q, -31.4, 1); }
});
export const brass = (a: number, b: number, s = 1) => stamp('brass', a, b, s, [-34, -62, 70, 64], () => { // water pots of brass and copper, stacked up to the light
  const pot = (q: number, y: number, r: number, c: string[]) => { const [d, m, l] = c; ell('#2a101850', q, y + r * .8, r, 2.4); ell(grad(q - r, 0, q + r, 0, d, l, m, d), q, y, r, r * .84); rect(grad(q - r * .5, 0, q + r * .5, 0, d, l, d), q - r * .5, y - r * 1.2, r, r * .5); rr(l, q - r * .7, y - r * 1.36, r * 1.4, 2.6, 1); line(d, 1, q - r * .9, y + 1, q + r * .9, y + 1); ell('#fffbe0b0', q - r * .3, y - r * .3, r * .16, r * .26); }, B = ['#8a5a10', '#d9a030', '#ffe9a0'], C = ['#7a2f18', '#c96838', '#ffc090'];
  ([[-22, -9, 11, B], [0, -9, 11, C], [22, -9, 11, B], [-11, -28, 9.6, C], [11, -28, 9.6, B], [0, -45, 8, B]] as const).forEach((q: readonly [number, number, number, string[]]) => pot(...q));
});
export const sacks = (a: number, b: number, s = 1) => stamp('sacks', a, b, s, [-44, -46, 90, 48], () => { // open sacks of spice, lentils and rice
  ([['#d8541c', '#ff9a4a'], ['#e0a818', '#ffe06a'], ['#8f2a1c', '#d0583c'], ['#f0e6d0', '#ffffff']] as const).forEach(([c, l], i) => { const q = -31 + i * 21, h = 24 + i % 2 * 6; x.fillStyle = '#5a4630'; x.beginPath(); x.moveTo(q - 11, 0); x.quadraticCurveTo(q - 13, -h * .6, q - 9, -h); x.lineTo(q + 9, -h); x.quadraticCurveTo(q + 13, -h * .6, q + 11, 0); x.fill(); x.fillStyle = grad(q - 11, 0, q + 11, 0, '#94784e', '#d9c08c', '#b89a64'); x.beginPath(); x.moveTo(q - 9.6, -1); x.quadraticCurveTo(q - 11.4, -h * .6, q - 8, -h); x.lineTo(q + 8, -h); x.quadraticCurveTo(q + 11.4, -h * .6, q + 9.6, -1); x.fill(); poly(c, q - 8, -h, q, -h - 12, q + 8, -h); poly(l, q, -h - 12, q + 8, -h, q + 2, -h); rr('#efdcae', q - 11, -h - 1, 22, 5, 2.5); });
});
export function clothline(a: number, b: number, s = 1) {         // long dyed cloths drying over the lane. x, y: the middle of the line
  const t = game.clock, w = 62 * s; line('#3a2430', 1.8, a - w, b - 4, a, b + 3, a + w, b - 4);
  for (let i = 0, n = round(5 * s); i < n; i++) { const [c, l] = CLOTH[(i * 2 + floor(a / 90)) % 7], q = a - w + 12 + i * (w * 2 - 20) / n, h = 46 + rnd(i + a) * 26, v = calm ? 0 : sin(t * 1.6 + i + a) * 5; for (const [k, o, e] of [[c, 0, 17], [l + 'a0', 4, 4]] as const) { x.fillStyle = k; x.beginPath(); x.moveTo(q + o, b); x.lineTo(q + o + e, b); x.quadraticCurveTo(q + o + e + v * .3, b + h * .6, q + o + e + v, b + h); x.lineTo(q + o + v, b + h - 2); x.quadraticCurveTo(q + o + v * .3, b + h * .6, q + o, b); x.fill(); } }
}
export function hiti(a: number, b: number, s = 1) {              // a sunken water spout: steps of stone and brick, and a gilded beast that pours the water
  const w = 100, d = game.level.water - b; stamp('hiti', a, b, 1, [-w, -2, w * 2, d + 3], () => { stones(-w, 0, w * 2, d, ['#7a5a52', '#8f6a5c', '#6b4c48', '#a07a68'], 6, 15); rect('#2a141c50', -w, 0, w * 2, d); rect('#d9c0a8', -w, 0, w * 2, 3); rr('#3a2028', -18, 12, 36, 40, 16); poly('#a8741a', -8, 22, 8, 22, 12, 34, 0, 42, -12, 34); poly('#ffe08a', -5, 24, 5, 24, 7, 32, 0, 37, -7, 32); ell('#5a1a20', 0, 36, 4, 3); });
  const t = game.clock; x.globalAlpha = .8; for (let i = 0; i < 5; i++) { const q = (t * 1.4 + i / 5) % 1; line('#e8f8ff', 3, a - 2 + i, b + 38 + q * (d - 44), a - 2 + i, b + 46 + q * (d - 44)); } x.globalAlpha = 1; for (let i = 0; i < 3; i++) { const q = (t * .8 + i / 3) % 1; x.strokeStyle = '#ffffff70'; x.globalAlpha = 1 - q; x.lineWidth = 1.4; x.beginPath(); x.ellipse(a, b + d + 4, 6 + q * 30, 2 + q * 5, 0, 0, TAU); x.stroke(); } x.globalAlpha = 1;
}
export const pond = (a: number, b: number, s = 1) => { const w = 290 * s, d = game.level.water - b; stamp('pond' + s, a, b, 1, [-w, -34, w * 2, d + 36], () => { // the far side of an old pond: steps down to the water, and a low wall with small shrines
  for (let i = 0; i < 4; i++) { const y = i * d / 4; stones(-w, y, w * 2, d / 4 + 1, ['#8a6a5c', '#9c7a68', '#7a5a52', '#b08c74'], i * 5, 22); rect('#ecd0ac', -w, y, w * 2, 3); rect('#2a141c40', -w, y + 3, w * 2, 5); }
  stones(-w, -14, w * 2, 14, ['#a85a44', '#b86a50', '#984c3c'], 9, 16); rect('#f0c8a0', -w, -16, w * 2, 4); for (let q = -w + 46; q < w - 30; q += 96) { rr('#7a5a58', q - 11, -32, 22, 17, [9, 9, 0, 0]); rr('#4a2a30', q - 6, -27, 12, 12, [6, 6, 0, 0]); ell('#ffcf6b', q, -18, 2.6, 4); }
}); };

// ---- Mustang: the river bed in a storm
export function caravan(b: Boat, bob: number) {                // a yak with a load, wading. The load is the platform
  const w0 = game.level.water + 3, y = b.y + bob, c = b.x + b.w / 2, g = game.level.data.look.water;
  x.save(); x.beginPath(); x.rect(b.x - 60, y - 40, b.w + 130, w0 - y + 40); x.clip(); x.translate(c - b.dir * 3, y + 86); x.scale(1.7, 1.7);
  yak({ x: -34, y: -46, d: b.dir, s: 'graze', a: b.a, gait: 0 }); x.restore();
  stamp('sackload' + b.w, b.x, y, 1, [-6, -4, b.w + 12, 40], () => { const w = b.w; for (const [q, u] of [[8, 0], [w / 2 + 3, 1]] as const) { rr('#4a3020', q, 5, w / 2 - 11, 30, 9); rr(grad(0, 5, 0, 34, '#e0c89a', '#a88452'), q + 1.4, 6, w / 2 - 14, 26, 8); line('#8c1a34', 3, q + 12 + u, 6, q + 12 + u, 32); line('#8c1a34', 3, q + 34 + u, 6, q + 34 + u, 32); rect('#fff3dc50', q + 6, 8, w / 2 - 26, 2.4); } rr('#6d1a28', -3, -1, w + 6, 10, 3.5); rr('#c8303c', -3, -1.4, w + 6, 7.4, 3); for (let q = 4; q < w - 2; q += 12) poly('#ffcf4a', q, 2.2, q + 4, -.4, q + 8, 2.2, q + 4, 4.8); rect('#ffe6b860', -2, -1.4, w + 4, 1.4); });
  const t = game.clock; for (let i = 0; i < 4; i++) { const q = (t * .7 + i / 4) % 1; x.globalAlpha = .7 * (1 - q); rect(g[5], b.dir > 0 ? b.x - q * 46 : b.x + b.w - 16 + q * 46, w0 - 2 + i, 18 - q * 8, 2); } x.globalAlpha = 1;
}
export function drystone({ x: a, y: b, w, h }: Rect) { // a rough wall to hide behind, with sand blown up against its windy side
  shadow(a + w / 2, b + h + 1, w + 30, 10);
  stamp(`drystone${w}:${h}`, a, b, 1, [-8, -10, w + 44, h + 13], () => { stones(0, 0, w, h, ['#a59688', '#8d7f78', '#bcab98', '#b08a6c'], 7, 17); for (let i = 0; i < 4; i++) { rr('#3a2a28', -4 + i * w / 4, -8 + i % 2 * 2, w / 4 + 5, 10, 4); rr(['#c4b29c', '#a59688'][i % 2], -3 + i * w / 4, -7.4 + i % 2 * 2, w / 4 + 3, 8, 3.4); } rect('#fff0d050', -2, -6, w + 4, 1.6); x.fillStyle = grad(0, h - 26, 0, h, '#e6c48c', '#b88c50'); x.beginPath(); x.moveTo(w - 4, h + 2); x.lineTo(w - 3, h - 26); x.quadraticCurveTo(w + 12, h - 6, w + 34, h + 2); x.fill(); });
}
const bush = () => { for (let i = 0; i < 34; i++) { const a = rnd(i) * TAU, r = 9 + rnd(i + 40) * 7, q = rnd(i + 80) * TAU; x.strokeStyle = ['#4a3020', '#8a6038', '#c49a5c'][i % 3]; x.lineWidth = 1.5; x.beginPath(); x.moveTo(cos(a) * 3, sin(a) * 3); x.quadraticCurveTo(cos(a) * r, sin(a) * r, cos(a + 1.2) * r * 1.05, sin(a + 1.2) * r * 1.05); x.stroke(); if (i % 3 === 0) line('#e0c08a', 1, cos(q) * 12, sin(q) * 12, cos(q) * 17, sin(q) * 17); } };
export function tumble(r: Rock) { ell('#3a1a1026', r.x + 15, r.y + 30, 15, 3); x.save(); x.translate(r.x + 15, r.y + 15); x.rotate(r.a); stamp('tumble', 0, 0, 1, [-24, -24, 48, 48], () => { x.scale(1.24, 1.24); for (const [c, w, e] of [['#ffeccb', 4.4, 1], ['#2e1a14', 2.4, 0]] as const) { ell(c, 0, 0, 12.4 + e * 1.4); for (let i = 0; i < 20; i++) { const u = i / 20 * TAU + rnd(i) * .2, r = 14.4 + rnd(i + 7) * 3.4; line(c, w, cos(u) * 8, sin(u) * 8, cos(u + .16) * r, sin(u + .16) * r); } } bush(); }, { shade: 0 }); x.restore(); }
export const thorn = (a: number, b: number, s = 1) => sway('thorn', a, b, s, [-32, -30, 64, 32], () => { for (let i = 0; i < 22; i++) { const q = (i - 11) * 1.1, e = (i - 11) * 2.4, h = 13 + rnd(i) * 14; x.strokeStyle = ['#5a3a24', '#8a6038', '#b08a54'][i % 3]; x.lineWidth = 1.7; x.beginPath(); x.moveTo(q, 1); x.quadraticCurveTo(q + e * .3, -h * .7, e, -h); x.stroke(); for (let k = 0; k < 3; k++) ell(k % 2 ? '#7d8a4a' : '#a5a862', q + (e - q) * (.5 + k * .24), -h * (.5 + k * .24), 2.2, 1.5); } }, -.04 - game.sky * .14 - sin(game.clock * 7 + a) * .05);
export const alcove = (a: number, b: number, s = 1) => rect(grad(a, 0, a + 160 * s, 0, '#5a342c', '#7c4a38', '#5a342c'), a, b - 106, 160 * s, 108);
export const blacktent = (a: number, b: number, s = 1) => stamp('blacktent', a, b, s, [-74, -66, 148, 68], () => { // a herders' tent of black yak hair
  for (const q of [-70, 70]) line('#8a7a60', 1.4, q * .5, -42, q, 0); for (const q of [-32, 32]) post(q, -60, -36, 3.4); poly('#171218', -58, 0, -36, -46, 0, -40, 36, -46, 58, 0); poly('#352a34', -52, 0, -34, -44, 0, -38, -8, 0); poly('#463a46', 14, 0, 6, -39, 35, -44, 52, 0); for (let i = 0; i < 5; i++) line('#00000050', 1.2, -44 + i * 8, -2, -32 + i * 7, -40); poly('#0c080c', -9, 0, 0, -32, 11, 0); poly('#c8963c', -2, 0, 2, -12, 7, 0); line('#d2303c', 2, -52, -8, -12, -8); line('#d2303c', 2, 16, -8, 49, -8);
});
export function storm() {                        // the dust itself: a veil that thickens and thins, clearest around him, and streaks in it
  const d = game.level.data.dust; if (!d) return; const { W, H } = view, { cam, clock: t, p } = game, k = clamp(game.sky, 0, 1); if (k < .02) return;
  const v = sprite('dustveil', [0, 0, 128, 128], () => { const g = x.createRadialGradient(64, 64, 14, 64, 64, 64); g.addColorStop(0, 'rgba(206,158,98,0)'); g.addColorStop(.55, 'rgba(206,158,98,.55)'); g.addColorStop(1, 'rgba(198,148,90,1)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }, 1, NO), r = max(W, H) * 1.15;
  x.globalAlpha = .46 * k; x.drawImage(v.c, clamp(p.x + 11 + 60, cam.x + W * .3, cam.x + W * .7) - r, p.y - r, r * 2, r * 2);
  const c = sprite('dustcloud', [-100, -40, 200, 80], () => { for (let i = 0; i < 16; i++) { const a = -62 + rnd(i) * 124, b = (rnd(i + 5) - .5) * 26, q = 16 + rnd(i + 9) * 22, g = x.createRadialGradient(a, b, 0, a, b, q); g.addColorStop(0, 'rgba(236,200,146,.42)'); g.addColorStop(1, 'rgba(236,200,146,0)'); x.fillStyle = g; x.fillRect(a - q, b - q, q * 2, q * 2); } }, 1, NO), m = W + 520;
  const hard = k > .5 ? 1 : 0; for (let i = 0; i < 5; i++) { const a = ((((i * m / 5 + rnd(i) * 90) - t * (150 + i * 34) - cam.x * 1.05) % m) + m) % m - 440 + cam.x, w = 380 + rnd(i + 3) * 160; x.globalAlpha = .3 * k; x.drawImage(c.c, a, cam.y + H * (.05 + i * .19) + sin(t + i) * 10, w, w * .36); }
  x.strokeStyle = '#ffeccb'; x.lineWidth = 1.6; x.globalAlpha = .5 * k; x.beginPath(); const n = coarse || view.plain ? 22 : 40;
  if (hard) for (let i = 0; i < n; i++) { const q = cam.x + W + 40 - (((rnd(i) * (W + 120) + t * (560 + rnd(i + 4) * 340) + cam.x) % (W + 120)) + W + 120) % (W + 120), y = cam.y + rnd(i + 20) * H + sin(t * 3 + i) * 9; x.moveTo(q, y); x.lineTo(q + 16 + rnd(i) * 22, y - 2); } x.stroke(); x.globalAlpha = 1;
}
