// The whole climb: a clear morning below, the Lhotse Face at dusk, stars over the South Col and sunrise on the summit.
import { clamp, lerp, T } from '../../config.js';
import { game } from '../../state.js';
import { x, view, rect, ell, rnd } from '../canvas.js';
import { range, woods, tile, sun } from '../nature.js';
const { sin, floor } = Math;
const DAY = ['#ffffff', '#9fb4d8', '#8e94a8', '#424c70', '#c4d6ea'];

// Along the climb, 0 to 1: sky from top to horizon, then the lit side, shaded side and haze of the mountains.
const SKY = [
  [0, ['#2b66b5', '#86bfe6', '#e9f3ee'], ['#ffffff', '#9db4d6', '#c9dcee']],
  [.42, ['#1f57a8', '#6fb0df', '#dcecf4'], ['#ffffff', '#94aed4', '#c4d9ee']],
  [.58, ['#3a3f86', '#c9708e', '#ffc58a'], ['#ffd9b8', '#80699c', '#e2a0a0']],
  [.7, ['#0c1236', '#1f2a5e', '#4a4f8a'], ['#8d9bd0', '#3a4274', '#4d5590']],
  [.84, ['#0f1a48', '#3f4f94', '#c98aa0'], ['#a9a6d6', '#474a80', '#8d84b4']],
  [1, ['#2f5cae', '#f0a48c', '#ffe3a4'], ['#fff0d0', '#a67f9e', '#f3bd9c']],
];
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, k) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], k)))})`; };
function tones(u) {
  const i = Math.max(1, SKY.findIndex(s => s[0] >= u)), [a, A, B] = SKY[i - 1], [b, C, D] = SKY[i], k = clamp((u - a) / (b - a), 0, 1);
  return { sky: A.map((c, n) => mix(c, C[n], k)), rock: B.map((c, n) => mix(c, D[n], k)) };
}
// The same range by day, dusk, night and dawn, blended along the climb.
const HOURS = [[0, DAY], [.42, DAY], [.58, ['#ffdcbc', '#85709e', '#c98a80', '#4c4370', '#d99a9c']], [.7, ['#9aa8d8', '#4a5590', '#5a6496', '#232b58', '#3f4a84']], [.84, ['#b9b4de', '#565a94', '#7a70a0', '#2c3266', '#9a7fa8']], [1, ['#fff3d8', '#b08aa4', '#d8a088', '#6a5880', '#f3bd9c']]];
function blend(u, paint) {
  const i = Math.max(1, HOURS.findIndex(h => h[0] >= u)), [a, A] = HOURS[i - 1], [b, B] = HOURS[i], k = clamp((u - a) / (b - a), 0, 1), was = x.globalAlpha;
  paint(A); if (B !== A && k > .02) { x.globalAlpha = was * k; paint(B); x.globalAlpha = was; }
}
export function massif(m, b, k, t) {             // Everest behind the Nuptse and Lhotse ridge, with snow blowing off the top
  const top = range('sagarmatha', { w: 560, h: 290, res: 1.5, peaks: [[280, 268, 235], [130, 120, 130]], snow: .5, seed: 21, rough: 7, haze: .35 }, DAY), wall = range('nuptse', { w: 760, h: 180, res: 1.5, peaks: [[190, 128, 200], [300, 118, 130], [390, 150, 170], [500, 132, 150], [600, 112, 190]], snow: .18, seed: 17, rough: 8, haze: .7 }, DAY);
  x.drawImage(top, m - 280 * k, b - 290 * k, 560 * k, 290 * k); const was = x.globalAlpha;
  for (let i = 0; i < 9; i++) { x.globalAlpha = was * (.34 - i * .034); ell('#ffffff', m + (14 + i * 16) * k, b - (270 + i * 2.4) * k + sin(t * .8 + i) * 2, (15 + i * 5) * k, (3.4 + i * 1.3) * k); } x.globalAlpha = was;
  x.drawImage(wall, m - 390 * k, b - 180 * k, 760 * k, 180 * k);
}
export function everest() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x, { finish, look: { hours } } = game.level.data, along = clamp((cam.x + W * .4) / ((hours ? finish : 364) * T), 0, 1), u = hours ? lerp(hours[0], hours[1], along) : along, { sky, rock } = tones(u);
  const high = clamp((u - .3) / .3, 0, 1);       // 0 in the valley, 1 above the clouds
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, sky[0]); g.addColorStop(.45, sky[1]); g.addColorStop(.74, sky[2]); rect(g, 0, 0, W, H);
  const hz = H * lerp(.66, .74, high);
  const night = clamp(1 - Math.abs(u - .74) / .16, 0, 1);
  if (night > 0) {
    for (let i = 0; i < 120; i++) { x.globalAlpha = night * (.35 + .65 * Math.abs(sin(t * .9 + i * 1.7))); ell('#fffbe8', rnd(i) * W, rnd(i + 200) * hz * .95, .7 + rnd(i + 50) * 1.3); }
    x.globalAlpha = night; ell('#fff6d822', W * .2, hz * .3, 46); ell('#fff6d8', W * .2, hz * .3, 19); x.globalAlpha = 1;
  }
  const dawn = clamp((u - .84) / .16, 0, 1), day = clamp(1 - u / .5, 0, 1);
  if (day > 0) { x.globalAlpha = day; sun(x, W * .16, hz - 230, 24, '#fffbe6', '#e8f4ff', 6); x.globalAlpha = 1; }
  if (dawn > 0) sun(x, W * .8, hz + 20 - dawn * 46, 34, '#fffbe6', '#ffe6a8', 7);
  blend(u, pal => tile(x, range('khumbu', { h: 200, peaks: [[100, 140, 180], [290, 104, 150], [470, 156, 190], [660, 118, 150], [830, 144, 180], [1010, 110, 150], [1170, 150, 180]], snow: .2, seed: 9 }, pal), o * .02, hz + 24, W, lerp(1, .72, high)));
  // Everest itself, growing as you come closer, until you are on it
  const near = clamp(1 - (u - .3) / .12, 0, 1);
  if (near > 0) {
    x.globalAlpha = near;
    massif(W * .62 - o * .012, hz + 26, 1 + u * 1.5, t);
    x.globalAlpha = 1;
  }
  if (high < 1) {                                // valley ridges, dark with pine and then bare
    x.globalAlpha = 1 - high;
    tile(x, woods('kh1', { seed: 2, size: 4.5, swell: 32, haze: .7 }, ['#48607e', '#7a90a8', '#bccad2', '#a4bcd6']), o * .1, hz + 122, W); tile(x, woods('kh2', { seed: 5, size: 6, swell: 26, haze: .4 }, ['#2c4e50', '#567a70', '#a4b08c', '#8aa6ac']), o * .18, hz + 152, W);
    tile(x, woods('kh3', { seed: 8, size: 9, swell: 22, h: 190, haze: .16 }, ['#1e4436', '#456f4c', '#96a45c', '#7d9a8a']), o * .3, hz + 204, W); x.globalAlpha = 1;
  }
  if (high > 0) {                                // a sea of cloud below, with a few summits standing out of it
    const c = [rock[2], mix2(rock[2], rock[0], .5), rock[0]];
    for (let r = 0; r < 3; r++) {
      const y = hz + 24 + r * 40 + (1 - high) * (H - hz + 30), s = .05 + r * .06, gap = 120;
      if (r === 1) blend(u, pal => tile(x, range('islands', { w: 1280, h: 150, res: 1.5, peaks: [[300, 128, 120], [880, 96, 110]], snow: .1, seed: 31 }, pal), o * s, y + 48 + (1 - high) * 60, W));
      rect(c[r], 0, y + 14, W, H - y);
      for (let i = floor((o * s - t * 5) / gap) - 1; i < (o * s - t * 5 + W) / gap + 1; i++) { const q = i * gap - o * s + t * 5; ell(c[r], q, y + 18, 86 + rnd(i + r * 9) * 34, 22 + rnd(i + r) * 14); ell(c[r], q + 46, y + 8, 46, 20); }
    }
  }
}
function mix2(a, b, k) { const f = c => c.match(/\d+/g).map(Number), p = f(a), q = f(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], k)))})`; }
