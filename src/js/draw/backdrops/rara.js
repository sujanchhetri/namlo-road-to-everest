// A clear cold morning over Rara: white peaks, dark pine hills under snow and the long blue lake between them.
import { clamp } from '../../config.js';
import { game } from '../../state.js';
import { x, view, rect, ell, line, poly, rnd, grad } from '../canvas.js';
import { range, woods, tile, sun, clouds } from '../nature.js';
const { sin, abs, floor } = Math;
const COLD = ['#ffffff', '#a4bfe2', '#a8b0c6', '#50628c', '#cfe0ee'], ROSE = ['#ffe9dc', '#a99ac8', '#d8a8a8', '#5c5a8c', '#ecc8c8'];

function pines(o, y, gap, size, dark, snow) {    // one row of snowy pines, the same tree at the same place every time
  const { W } = view;
  for (let i = floor(o / gap) - 1; i < (o + W) / gap + 1; i++) {
    const a = i * gap + rnd(i) * gap * .7 - o, h = size * (.7 + rnd(i + 5) * .6), b = y + sin(i * .7) * 7, w = h * .3;
    for (let k = 0; k < 4; k++) { const t = b - h * (.16 + k * .22), q = w * (1 - k * .21); poly(dark, a - q, t + h * .07, a, t - h * .26, a + q, t + h * .07); poly(snow, a - q * .56, t - h * .035, a, t - h * .26, a + q * .3, t - h * .1, a - q * .06, t - h * .055); }
  }
}
export function rara() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x, still = game.level.data.look.still, pal = still ? ROSE : COLD;
  const s = still ? ['#5a74b8', '#c8a8cc', '#ffd8c4', '#ffeedd'] : ['#2468b4', '#6fb4e4', '#cfe8f4', '#f4f8f4'];
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, s[0]); g.addColorStop(.34, s[1]); g.addColorStop(.6, s[2]); g.addColorStop(1, s[3]); rect(g, 0, 0, W, H);
  const hz = H * .62 - clamp((cam.y - 60) * .05, -30, 16);
  sun(x, W * .18, hz - 160, 27, '#fffbe6', still ? '#ffd8a8' : '#eaf6ff', 6);
  tile(x, range('sisne', { h: 200, peaks: [[110, 138, 180], [300, 104, 150], [480, 156, 190], [670, 118, 160], [840, 146, 180], [1010, 108, 150], [1180, 140, 180]], snow: .16, seed: 27 }, pal), o * .02, hz + 14, W);
  clouds(x, t, o, hz - 30, W, '#ffffff', still ? '#d8b0c4' : '#a9c4de');
  tile(x, woods('rar1' + !!still, { seed: 6, size: 4.5, swell: 30, haze: .62 }, still ? ['#4a5478', '#8088a4', '#d8ccd8', '#dcc0cc'] : ['#33587a', '#6f94ae', '#dceaf2', '#bcd6e6']), o * .07, hz + 112, W);
  const y = hz + 36, d = grad(0, y, 0, y + 74, still ? '#f4d4cc' : '#bfe2f0', still ? '#8fa4cc' : '#3f9ac8', still ? '#5a78b0' : '#1f6aa8'); rect(d, 0, y, W, 80);            // the far lake
  for (let i = 0; i < 16; i++) { const q = (((i * 131 - o * .1) % (W + 90)) + W + 90) % (W + 90) - 45; x.globalAlpha = .3 + .3 * sin(t * 1.6 + i) ** 2; rect('#ffffff', q, y + 6 + (i * 17) % 56, 30 + (i % 4) * 12, 1.6); } x.globalAlpha = 1;
  tile(x, woods('rar2' + !!still, { seed: 3, size: 6, swell: 16, h: 150, haze: .3 }, still ? ['#2f3f64', '#586c90', '#dcd4e0', '#a8a4c4'] : ['#1f4a5c', '#4a7c8a', '#e4f0f6', '#9cc0d2']), o * .2, hz + 186, W);
  pines(o * .2, hz + 104, 46, 46, still ? '#33466a' : '#1f4c58', still ? '#ece2ec' : '#e9f4f8'); pines(o * .33, hz + 150, 74, 78, still ? '#22365a' : '#143a44', '#ffffff');
  rect(still ? '#c9cfe2' : '#e4eff6', 0, hz + 150, W, H - hz);
  for (let i = 0; i < 4; i++) { const m = W + 460, px = (((t * 30 + i * 30 - o * .14) % m) + m) % m - 60, py = hz - 90 + abs(i - 1) * 10 + sin(t + i) * 4, w = sin(t * 6 + i) * 5; line('#3a4664', 1.9, px - 8, py - w, px, py, px + 8, py - w); }
}
