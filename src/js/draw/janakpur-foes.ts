// The animals of Janakpur. On a wall they are flat, with double lines, and everywhere else they have feathers and fur.
import type { Fill, Foe, Fruit } from '../types.ts';
import { TAU } from '../config.ts';
import { game } from '../state.ts';
import { x, ell, line, poly, limb, stride, grad } from './canvas.ts';
import { blob, hairs, curve, eye, stars } from './figure.ts';
import * as P from './mithila.ts';
const { sin, cos, abs, PI, min, max } = Math;
const wall = () => game.level.data.look.painted;
const start = (f: Foe, h: number) => { x.translate(f.x + f.w / 2, f.y + f.h); if (f.out) { x.translate(0, -h); x.rotate(f.spin * f.d); x.translate(0, h); } else if (f.kind !== 'rohu') ell('#1d0a2830', 0, 1, f.w * .5, 3); x.scale(f.d, 1); };

function mayur(f: Foe) {                              // a peacock: blue neck, green back, and a train that opens into a fan
  const t = game.clock, want = f.s === 'fan' ? 1 : 0; f.look += (want - f.look) * .16; const k = f.look, run = f.s === 'run', fly = f.s === 'flutter', g = f.gait / (run ? 62 : 34), b = run ? -abs(sin(g * TAU)) * 3 : sin(t * 2.4) * .6;
  x.save(); start(f, 18);
  if (wall()) {
    x.translate(-2, 0); for (let i = 0; i < 7; i++) { const u = i / 6 * 2 - 1, a = PI + .1 + u * .22 + k * (.95 + u * 1.15) + (run ? -.12 : 0); x.save(); x.translate(-12, -24); P.plume(a, 38 + k * 10 - abs(u) * 5, 0, i % 2 ? P.BLU : P.RED, .8); x.restore(); }
    x.save(); x.scale(.72, .72); if (run) { x.translate(6, -14); x.rotate(.25); x.translate(-6, 14); } P.bird(P.BLU, P.GRN); x.restore(); x.restore(); return;
  }
  const n = 13; for (let i = 0; i < n; i++) {    // the train
    const u = i / (n - 1) * 2 - 1, a = PI + .12 + u * .12 + k * (.92 + u * 1.3) + (run ? -.16 : 0) + sin(t * (k > .5 ? 26 : 3) + i) * (k > .5 ? .018 : .01), l = 40 + k * 9 - abs(u) * (6 + 4 * k), ex = -9 + cos(a) * l, ey = -20 + b + sin(a) * l;
    line('#1c6a48', 3.4, -9, -20 + b, ex, ey); line('#58b060', 1.4, -9, -20 + b, ex, ey); ell('#c8a030', ex, ey, 6.4, 5, a); ell('#1f9aa4', ex + cos(a), ey + sin(a), 4.4, 3.6, a); ell('#1c2a80', ex + cos(a) * 1.8, ey + sin(a) * 1.8, 2.4, 2, a);
  }
  if (k > .3) { x.globalAlpha = k; for (let i = 0; i < 7; i++) { const u = i / 6 * 2 - 1, a = PI + 1.04 + u * 1.2; ell('#2f8a58', -9 + cos(a) * 20, -20 + sin(a) * 20, 7, 4, a); } x.globalAlpha = 1; }
  const leg = (c: Fill, q: number, ph: number) => { const s = run ? stride(ph, 11, 8) : fly ? [-5, -4] : stride(ph, 5, 3), e = limb(c, 2.4, q, -11 + b, q + s[0], s[1] - 1, 6, 6, -1); line(c, 1.6, e[0] - 3, e[1] + .6, e[0] + 5, e[1] + .6); }; leg('#6a5a48', 3, g + .5);
  x.fillStyle = grad(0, -34, 0, -8, '#2f9a8c', '#1f5a9c', '#173a70'); x.beginPath(); x.ellipse(0, -19 + b, 15, 10, -.18, 0, TAU); x.fill(); blob('#8a6a4a', -12, -22 + b, 2, -26 + b, 8, -20 + b, -4, -13 + b); hairs('#e8d8b0', 1.1, -8, -21 + b, -10, -17 + b, -3, -22 + b, -5, -16 + b, 2, -22 + b, 0, -17 + b); leg('#8a7860', -2, g);
  const nx = run ? 20 : 12, ny = (run ? -34 : -42) + b; curve('#173a90', 8.4, 9, -21 + b, 17, -30 + b, nx, ny + 3); curve('#2f6fe0', 5, 9.6, -22 + b, 16, -30 + b, nx, ny + 2); curve('#6ab4ff', 1.6, 8, -26 + b, 13, -31 + b, nx - 1, ny + 3);
  for (let i = -1; i < 2; i++) { line('#2f6fe0', 1.1, nx - 1, ny - 4, nx - 2 + i * 4 - (run ? 5 : 0), ny - 12); ell('#36b0c0', nx - 2 + i * 4 - (run ? 5 : 0), ny - 13, 1.8); }
  ell('#1f4fb8', nx, ny, 5.4, 5); ell('#fff', nx + 2, ny - 1.4, 2.8, 1.7); ell('#fff', nx + 1.6, ny + 1.8, 2.4, 1.1); if (f.out) eye(nx + 2, ny - .6, 2, { cross: '#101430' }); else { ell('#101430', nx + 2.4, ny - .6, 1.5); ell('#fff', nx + 2.9, ny - 1, .5); } poly('#d8c8a0', nx + 4.4, ny - 1, nx + 11, ny + 1.6, nx + 4.4, ny + 2.6);
  x.restore();
}
function hans(f: Foe) {                               // a farm goose, white with an orange beak
  const t = game.clock, up = f.s === 'hiss', go = f.s === 'chase', g = f.gait / 40, b = go ? -abs(sin(g * TAU)) * 2.6 : sin(t * 2.6) * .5, w = up || go ? sin(t * (go ? 20 : 30)) * 5 : 0;
  x.save(); start(f, 16);
  if (wall()) { x.save(); x.scale(.66, .66); x.translate(-2, b); if (go) { x.translate(0, -10); x.rotate(.2); x.translate(0, 10); } for (let i = 0; i < 3; i++) P.petal(P.HUES[i + 1], -16, -26, PI - .5 + i * .32, 22, 5, 1.7); P.bird(P.CREAM, up || go ? P.RED : P.ORG, { crest: 0 }); x.restore(); x.restore(); return; }
  const leg = (c: Fill, q: number, ph: number) => { const s = stride(ph, go ? 8 : 4, go ? 6 : 2.4), e = limb(c, 3, q, -8 + b, q + s[0], s[1] - 1.4, 4.6, 4.6, -1); poly(c, e[0] - 3, e[1] + 1.4, e[0] + 7, e[1] + 1.4, e[0], e[1] - 2); }; leg('#c8701c', 4, g + .5);
  if (up || go) { x.fillStyle = '#c4ccd8'; x.beginPath(); x.moveTo(0, -18); x.quadraticCurveTo(-8, -36 - w, -24, -34 - w); x.quadraticCurveTo(-18, -20, -6, -13); x.fill(); }
  blob('#f4f6fa', -21, -22 + b, -8, -25 + b, 8, -23 + b, 16, -16 + b, 8, -6 + b, -8, -5 + b, -19, -12 + b); blob('#cdd6e4', -14, -9 + b, 0, -6 + b, 11, -10 + b, 2, -4 + b, -10, -5 + b); poly('#e4e9f2', -18, -20 + b, -29, -24 + b, -19, -12 + b); hairs('#b4c0d2', 1.2, -14, -17 + b, -20, -14 + b, -7, -18 + b, -13, -13 + b, 0, -18 + b, -5, -13 + b);
  if (up || go) { x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(4, -19 + b); x.quadraticCurveTo(-2, -40 - w, -18, -42 - w); x.quadraticCurveTo(-14, -24, -5, -14 + b); x.fill(); hairs('#b4c0d2', 1.2, 0, -22, -10, -36 - w, -3, -19, -14, -31 - w); }
  leg('#f0922c', -3, g); const hx = go ? 27 : up ? 24 : 15, hy = (go ? -22 : up ? -27 : -38) + b; curve('#d4dce8', 7.4, 10, -16 + b, 18, -20 + b, hx - 2, hy + 1); curve('#ffffff', 5, 9.6, -17 + b, 16.6, -21 + b, hx - 2, hy);
  ell('#ffffff', hx, hy, 5.2, 4.4); if (up || go) { poly('#e8821c', hx + 4, hy - 3, hx + 14, hy - 3, hx + 4, hy); poly('#d8481c', hx + 4, hy + .6, hx + 12, hy + 4.6, hx + 3, hy + 3); line('#8a2020', 1.6, hx + 5, hy + .6, hx + 11, hy + 1); } else poly('#f0922c', hx + 4, hy - 2.6, hx + 13, hy + 1, hx + 4, hy + 3); ell('#e8821c', hx + 4, hy - 2.6, 2.2);
  if (f.out) eye(hx + 1, hy - 1, 1.8, { cross: '#1a1c24' }); else { ell('#1a1c24', hx + 1.4, hy - 1.2, 1.4); if (up || go) line('#1a1c24', 1.4, hx - 1.6, hy - 4, hx + 3, hy - 2.4); } x.restore();
}
function boka(f: Foe) {                               // a billy goat with somebody's marigold garland around his neck
  const t = game.clock, air = !f.out && f.y < (f.home ?? f.y) - 1, go = f.rest <= 0 && !air && !f.out, g = f.gait / 46, b = go ? -abs(sin(g * TAU)) * 2 : sin(t * 3) * .5;
  x.save(); start(f, 14); if (air) { x.translate(0, -14); x.rotate(max(-.35, min(.35, f.vy / 1100))); x.translate(0, 14); }
  const leg = (c: Fill, q: number, ph: number, front?: number) => { const s = air ? [front ? 9 : -9, -3] : go ? stride(ph, 8, 6) : [0, 0, 0], e = limb(c, 4, q, -13 + b, q + s[0], s[1] - 1.6, 6.6, 6.6, front ? 1 : -1); line('#2a1a16', 4, e[0], e[1] - .6, e[0] + 1, e[1] + .6); };
  leg('#5a3a28', -9, g + .5); leg('#5a3a28', 11, g, 1); curve('#3a241a', 4, -17, -22 + b, -22, -28 + b, -20 - sin(t * 9) * 2, -31 + b);
  blob('#8a5a3a', -19, -23 + b, -6, -28 + b, 8, -26 + b, 17, -22 + b, 15, -11 + b, 2, -8 + b, -14, -9 + b, -20, -15 + b); blob('#fbf0dc', -10, -26 + b, 0, -28 + b, 5, -20 + b, 2, -9 + b, -8, -10 + b, -12, -18 + b); hairs('#6a4028', 1.1, -16, -20 + b, -18, -15 + b, -13, -18 + b, -15, -13 + b, 10, -20 + b, 8, -15 + b);
  leg('#7a4e32', -13, g); leg('#7a4e32', 8, g + .5, 1); line('#8a5a3a', 9, 12, -20 + b, 18, -30 + b);
  for (let i = 0; i < 7; i++) { const a = -.5 + i / 6 * 3.6; ell(i % 2 ? '#ffb21e' : '#e8730c', 15 + cos(a) * 8, -22 + b + sin(a) * 7, 2.8); }
  for (const [c, w] of [['#4a3a30', 5], ['#cdbb9c', 2.6]] as const) { curve(c, w, 17, -37 + b, 10, -48 + b, 3, -42 + b); }                      // swept-back horns
  blob('#8a5a3a', 13, -38 + b, 21, -40 + b, 27, -34 + b, 31, -28 + b, 26, -24 + b, 16, -27 + b); poly('#fbf0dc', 20, -39 + b, 24, -38 + b, 30, -29 + b, 27, -27 + b); poly('#5a3a28', 14, -35 + b, 4, -32 + b, 13, -30 + b); poly('#e8dcc4', 22, -25 + b, 27, -25 + b, 23, -16 + b); ell('#2a1a16', 30, -28.6 + b, 1.6, 1.2);
  eye(21.6, -33.4 + b, 2.4, { c: '#ffd860', cross: f.out && '#2a1a16', blink: !go && (t + f.a) % 2.7 < .12 }); x.restore();
}
function rohu(f: Foe) {                               // the fish that leaps from wave to wave
  const t = game.clock, y0 = game.level.water; if (f.s === 'warn' || f.s === 'graze') { if (f.s === 'warn') for (let i = 0; i < 3; i++) { const k = (t * 1.6 + i / 3) % 1; x.globalAlpha = 1 - k; P.one(P.CREAM, () => x.arc(f.x + 20 + (i - 1) * 9, y0 - 2 - k * 14, 3 + k * 2, 0, TAU), 1.4); } x.globalAlpha = 1; return; }
  x.save(); x.translate(f.x + 20, f.y + 26); x.scale(f.d, 1); x.rotate(f.out ? f.spin : Math.atan2(f.vy, 200) * .9); P.fish(34, 15, f.a % 2 > 1 ? P.PINK : P.RED, P.YEL, sin(t * 16) * 4); x.restore();
}
export function suga(f: Foe) {                        // a painted parrot, flying
  const t = game.clock, w = f.out ? 6 : sin(t * 11 + f.a) * 13; x.save(); x.translate(f.x + 14, f.y + 11); if (f.out) x.rotate(f.spin * f.d); x.scale(f.d, 1);
  for (const [o, c] of [[-3, P.RED], [2, P.YEL], [6, P.GRN]] as const) P.petal(c, -9, o * .4, PI + o * .05, 26, 4, 1.5); P.one(P.BLU, () => { x.moveTo(5, -2); x.quadraticCurveTo(-3, -14 - w, -16, -16 - w); x.quadraticCurveTo(-13, -2, -4, 3); x.closePath(); }, 1.7);
  P.dbl(P.GRN, () => { x.moveTo(-12, 0); x.bezierCurveTo(-4, -11, 6, -9, 9, -11); x.bezierCurveTo(20, -13, 21, -1, 13, 1); x.bezierCurveTo(6, 11, -6, 9, -12, 0); }, .7); P.one(P.RED, () => { x.moveTo(17, -8); x.quadraticCurveTo(26, -6, 22, 2); x.quadraticCurveTo(19, -1, 16, -1); }, 1.4); P.eye(13, -6, 2.6); P.one(P.LEAF, () => { x.moveTo(7, 0); x.quadraticCurveTo(2, -12 - w * .9, -10, -19 - w * 1.2); x.quadraticCurveTo(-10, 0, -2, 4); x.closePath(); }, 1.7); x.restore();
}
export const janakpur = { mayur, hans, boka, rohu }, room = { mayur: 34, hans: 26, boka: 22, rohu: 30 };
export function paintball(f: Fruit) { ell('#3a101c55', f.x + 7, f.y + 8, 9); ell(f.paint!, f.x + 7, f.y + 7, 8.4); ell('#ffffff90', f.x + 4.4, f.y + 4, 2.6, 1.8); for (let i = 1; i < 3; i++) ell(f.paint!, f.x + 7 - f.vx * .02 * i, f.y + 7 - f.vy * .02 * i, 6 - i * 1.8); }
