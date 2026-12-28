// High desert at midday: Nilgiri and Dhaulagiri in snow above fluted cliffs, sky caves and a village in its fields.
import type { Ctx } from '../../types.ts';
import { clamp } from '../../config.ts';
import { game } from '../../state.ts';
import { x, view, poly, rect, ell, rr, line, rnd } from '../canvas.ts';
import type { Palette } from '../nature.ts';
import { at, range, tile, sun, clouds } from '../nature.ts';
import type { Top } from '../land.ts';
import { hills, cliffs } from '../land.ts';
const { sin, cos } = Math;
const NOON: Palette = ['#ffffff', '#a9c0de', '#a89a92', '#55617f', '#c9d6da'];

const HAZY: Palette = ['#f6dcb0', '#d0a878', '#c09468', '#a07850', '#e8c48c'];         // the same mountains through a dust storm
function caves(tops: Float32Array) {                           // sky caves, cut in rows high on the cliff
  for (let i = 0; i < 16; i++) {
    const a = 30 + i * 76 + rnd(i) * 30, y = Math.max(tops[a | 0], tops[a + 40 | 0]) + 16 + rnd(i + 4) * 12; if (y > 100) continue;
    for (let k = 0; k < 7; k++) if (rnd(i * 5 + k) > .3) { const q = a + (k % 4) * 11 + rnd(k + i) * 4, b = y + (k > 3 ? 13 : 0) + rnd(k * 3 + i) * 3; rr('#7a4238', q, b, 5, 7, 2.4); rr('#5a2f30', q + 1, b + 1.4, 4, 5.6, 2); }
  }
}
function village(g: Ctx, top: Top, w: number) {                    // a white village with poplars, and its fields of buckwheat and barley
  for (let i = 0; i < 5; i++) {
    const p = 20 + i * w / 5 + rnd(i) * 50, f = (a: number) => top(a, 0) + 8;
    ([['#c98a90', 0, 0], ['#92a458', 40, 1], ['#c4b45c', 84, 0], ['#a8ac60', 18, 2], ['#cf9a94', 68, 2]] as const).forEach(([c, d, r]) => { const b = f(p + d + 20) + 8 + r * 7, u = 36 + rnd(d + i) * 10; poly(c, p + d, b + 8, p + d + 6, b, p + d + u, b - 1, p + d + u - 4, b + 7); line('#8a6a4866', 1.2, p + d, b + 8.6, p + d + u - 4, b + 7.6); });
    for (let k = 0; k < 6; k++) { const q = p + 6 + k * 19 + rnd(k + i) * 5, h = 13 + rnd(i * 4 + k) * 12, u = 17 + rnd(k + 8) * 6, b = f(q) + (k % 2) * 4 - 1, red = k === 2;
      rect(red ? '#a85a44' : '#eadcc6', q, b - h, u, h); rect(red ? '#8c4638' : '#c4b2a0', q + u * .7, b - h, u * .3, h); rect('#7d5a44', q - 1, b - h - 2.6, u + 2, 3); rect('#a8845f', q - 1, b - h - 2.6, u + 2, 1); for (const m of [.2, .55]) rect('#5a4040', q + u * m, b - h * .62, 3.4, 4.4); ell('#6d4c3844', q + u * .6, b + .6, u * .6, 1.6); }
    for (let k = 0; k < 5; k++) { const a = p + 124 + k * 7.6, b = f(a), h = 11 + rnd(k + i) * 6; ell('#5f7a40', a, b - h, 3.1, h); ell('#9aac58', a - .9, b - h * 1.1, 1.5, h * .74); }
  }
}
export function mustang() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x, dust = game.level.data.look.dust, air = <V>(c: V, d: V): V => (dust ? d : c); at('mustang' + !!dust);
  const g = x.createLinearGradient(0, 0, 0, H); air(['#1c5aa6', '#5aa3d8', '#cfe4e4', '#f2dcb4'], ['#9a7850', '#cfa468', '#ecc88c', '#f0d09c']).forEach((c, i) => g.addColorStop([0, .36, .62, 1][i], c));
  const hz = H * .66 - clamp((cam.y + 40) * .06, -30, 16);
  rect(g, 0, 0, W, hz + 56);   // the hills cover the rest
  sun(x, W * .2, hz - 212, 25, '#fffbe6', air('#e8f4ff', '#ffe6b0'), 6);
  tile(x, range('nilgiri', { h: 220, peaks: [[90, 150, 190], [280, 118, 150], [450, 172, 200], [640, 130, 160], [800, 158, 190], [980, 124, 160], [1160, 166, 200]], snow: .22, seed: 6 }, air(NOON, HAZY)), o * .02, hz + 26, W);
  x.drawImage(range('dhaulagiri', { w: 640, h: 280, res: 1.5, peaks: [[330, 262, 260], [150, 120, 160], [510, 140, 160]], snow: .18, seed: 13, rough: 8 }, air(NOON, HAZY)), W * .66 - 240 - o * .03, hz + 34 - 280, 640, 280);
  clouds(x, t, o, hz - 60, W, ...air<[string, string]>(['#ffffff', '#a9c4de'], ['#f6d8a8', '#c89a68']));
  tile(x, cliffs('cliff1', { h: 132, tall: 84, base: 46, cut: 40, seed: 3, grain: 17, fog: air(.46, .7), haze: air('#dcd4cc', '#e8c48c'), bands: ['#c8a484', '#c08a78', '#d4b498', '#b48c88', '#cfa078'] }), o * .08, hz + 34, W);
  tile(x, cliffs('cliff2', { h: 218, tall: 128, base: 74, cut: 52, seed: 8, grain: 32, fog: air(.24, .46), haze: air('#e0c4ac', '#dcb47c'), bands: ['#c89a70', '#b8644a', '#c47a58', '#d8a878', '#b8644a', '#a88078', '#e0bc90', '#c06a4e'] }, caves), o * .17, hz + 76, W);
  tile(x, hills('fields', { h: 92, sun: -1, haze: air('#d0ac84', '#cca06c'), deep: true, sharp: true, rows: [{ y: 46, s: 9, n: 5, k: 3, size: 20, kind: 'snow', fog: .12, foot: .14, pal: ['#94704e', '#b98e60', '#d8b480'] }] }, village), o * .32, hz + 104, W);
  for (let i = 0; i < 3; i++) {                  // vultures on a thermal
    const a = t * .35 + i * 2.1, q = W * .45 + cos(a) * 130, y = hz - 150 + sin(a) * 26 + i * 12, w = 3 + sin(t * 1.3 + i) * 2;
    line('#4a3440', 2, q - 12, y - w, q - 4, y - 1, q, y, q + 4, y - 1, q + 12, y - w);
  }
}
