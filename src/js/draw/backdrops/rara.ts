// A clear cold morning over Rara: white peaks, dark pine hills under snow and the long blue lake between them.
import type { Fill } from '../../types.ts';
import { clamp } from '../../config.ts';
import { game } from '../../state.ts';
import { x, view, rect, ell, line, poly, rnd, grad } from '../canvas.ts';
import type { Palette } from '../nature.ts';
import { at, range, tile, sun, clouds } from '../nature.ts';
import { hills, strip } from '../land.ts';
const { sin, abs } = Math;
const COLD: Palette = ['#ffffff', '#a4bfe2', '#a8b0c6', '#50628c', '#cfe0ee'], ROSE: Palette = ['#ffe9dc', '#a99ac8', '#d8a8a8', '#5c5a8c', '#ecc8c8'];

function lake(still: boolean) {                            // the far shore upside down in the water, broken by ripples
  const shore = far(still), top = still ? '#f0cfca' : '#b4dcee', low = still ? '#5a78b0' : '#1f6aa8';
  return strip('lake', 1200, 80, 1, g => {
    rect(grad(0, 0, 0, 80, top, still ? '#94a6cc' : '#4a9ecb', low), 0, 0, 1200, 80);
    g.save(); g.globalAlpha = .5; g.scale(1, -1); g.drawImage(shore, 0, 0, 1200, 94, 0, -62, 1200, 62); g.restore();
    for (let i = 0; i < 150; i++) { const b = rnd(i) ** 1.5 * 78 + 1, a = rnd(i + 200) * 1200, w = 12 + b * .5 + rnd(i + 90) * 30; g.globalAlpha = .1 + rnd(i + 9) * .22; for (const q of [0, -1200]) ell(i % 3 ? top : low, a + q, b, w, .7 + b * .014); }
    g.globalAlpha = .55; rect('#ffffff', 0, 0, 1200, 1.6);
  }, low);
}
const far = (still: boolean) => hills('rar1', { h: 96, flat: 8, sun: -1, haze: still ? '#dcc0cc' : '#bcd6e6', rows: [{ y: 40, s: 24, k: 6, size: 5, kind: 'pine', fog: .56, foot: .3, pal: still ? ['#4a5478', '#8088a4', '#e4d4da'] : ['#33587a', '#6f94ae', '#e4f0f6'] }, { y: 80, s: 18, n: 5, k: 2, size: 6, kind: 'pine', fog: .36, foot: .3, pal: still ? ['#3f4a70', '#727c9c', '#e0d2da'] : ['#2a5068', '#5c879c', '#dcebf2'] }] });
const pine = (a: number, b: number, h: number, dark: Fill, lit: Fill, snow: Fill) => {     // one snowy pine, the sun on its left
  line('#3a3038', h * .05, a, b, a, b - h * .3); const w = h * .27;
  for (let k = 0; k < 6; k++) {
    const t = b - h * (.1 + k * .15), q = w * (1 - k * .155), u = t - h * .27, d = h * .05;
    poly(dark, a - q, t + d, a - q * .5, t + d * .3, a, t + d * 1.2, a + q * .5, t + d * .3, a + q, t + d, a, u); poly(lit, a - q, t + d, a - q * .5, t + d * .3, a, t + d * 1.2, a, u);
    poly(snow, a - q * .8, t + d * .1, a - q * .42, t - d * .6, a - q * .1, t, a + q * .2, t - d * 1.2, a + q * .5, t - d * .6, a, u);
  }
};
export function rara() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x, still = !!game.level.data.look.still, pal = still ? ROSE : COLD;
  at('rara' + still); const s = still ? ['#5a74b8', '#c8a8cc', '#ffd8c4', '#ffeedd'] : ['#2468b4', '#6fb4e4', '#cfe8f4', '#f4f8f4'];
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, s[0]); g.addColorStop(.34, s[1]); g.addColorStop(.6, s[2]); g.addColorStop(1, s[3]);
  const hz = H * .62 - clamp((cam.y - 60) * .05, -30, 16);
  rect(g, 0, 0, W, hz + 40);   // the hills cover the rest
  sun(x, W * .18, hz - 160, 27, '#fffbe6', still ? '#ffd8a8' : '#eaf6ff', 6);
  tile(x, range('sisne', { h: 200, peaks: [[110, 138, 180], [300, 104, 150], [480, 156, 190], [670, 118, 160], [840, 146, 180], [1010, 108, 150], [1180, 140, 180]], snow: .16, seed: 27 }, pal), o * .02, hz + 14, W);
  clouds(x, t, o, hz - 30, W, '#ffffff', still ? '#d8b0c4' : '#a9c4de');
  tile(x, far(still), o * .07, hz + 38, W);
  tile(x, lake(still), o * .07, hz + 116, W);
  for (let i = 0; i < 12; i++) { const q = W * .18 + sin(i * 2.4 + t * .3) * (14 + i * 7); x.globalAlpha = .25 + .35 * sin(t * 1.6 + i) ** 2; rect('#ffffff', q - 12, hz + 40 + i * 5.4, 16 + (i * 7) % 22, 1.7); } x.globalAlpha = 1;   // the sun on the water
  const dark = still ? '#2f3f64' : '#1d4654', lit = still ? '#50628c' : '#386a78', snow = still ? '#e2d8e4' : '#dbe9f0';
  tile(x, hills('rar2', { h: 120, sun: -1, haze: still ? '#a8a4c4' : '#9cc0d2', rows: [{ y: 58, s: 12, n: 3, k: 3, size: 7, kind: 'pine', fog: .2, foot: .3, pal: [dark, lit, snow] }] }, (g, top, w) => { for (let i = 0; i < 24; i++) { const a = 22 + i * (w - 44) / 24 + rnd(i) * 22; pine(a, top(a, 0) + 14, 32 + rnd(i + 5) * 24, dark, lit, snow); } }), o * .2, hz + 160, W);
  tile(x, hills('rar3', { h: 150, sun: -1, haze: still ? '#c9cfe2' : '#dceaf2', deep: true, rows: [{ y: 104, s: 7, n: 4, k: 5, size: 26, kind: 'snow', fog: .1, foot: .2, pal: still ? ['#8f9cc4', '#c4c6de', '#f4e6ec'] : ['#9fc0da', '#d2e4f0', '#ffffff'] }] }, (g, top, w) => { for (let i = 0; i < 15; i++) { const a = 34 + i * (w - 68) / 15 + rnd(i + 40) * 36, h = 54 + rnd(i + 5) * 42; ell(still ? '#7f8cb488' : '#8fb2cc88', a + h * .2, top(a, 0) + 6, h * .32, 3); pine(a, top(a, 0) + 6, h, still ? '#24375a' : '#153c46', still ? '#3f537e' : '#2a5a62', still ? '#efe4ec' : '#eef6fa'); } }), o * .33, hz + 190, W);
  for (let i = 0; i < 4; i++) { const m = W + 460, px = (((t * 30 + i * 30 - o * .14) % m) + m) % m - 60, py = hz - 90 + abs(i - 1) * 10 + sin(t + i) * 4, w = sin(t * 6 + i) * 5; line('#3a4664', 1.9, px - 8, py - w, px, py, px + 8, py - w); }
}
