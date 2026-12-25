// Misty dawn over Chitwan: far Himalaya, the Churia hills, sal forest and egrets.
import { clamp } from '../../config.js';
import { game } from '../../state.js';
import { x, view, rect, ell, line } from '../canvas.js';
import { range, woods, tile, sun } from '../nature.js';
const { sin, abs } = Math;

function mist(y, h, a) {
  const { W } = view, g = x.createLinearGradient(0, y - h, 0, y + h);
  g.addColorStop(0, '#f8f2c800'); g.addColorStop(.5, `rgba(248,242,200,${a})`); g.addColorStop(1, '#f8f2c800'); rect(g, 0, y - h, W, h * 2);
}
export function chitwan() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x;
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3d8a94'); g.addColorStop(.32, '#9fcfae'); g.addColorStop(.58, '#f6e7a2'); g.addColorStop(1, '#f3cf86'); rect(g, 0, 0, W, H);
  const hz = H * .66 - clamp((cam.y - 300) * .06, -30, 16);
  sun(x, W * .28, hz - 128, 38, '#fffbe2', '#fff2b0');
  tile(x, range('farnorth', { h: 150, peaks: [[120, 92, 150], [300, 70, 130], [480, 104, 150], [660, 78, 140], [850, 110, 160], [1040, 74, 140], [1200, 90, 130]], snow: .3, seed: 7, rough: 6, haze: .95 }, ['#fbf6e2', '#b4c8c4', '#a9bfb6', '#7fa09e', '#cfdcb4']), o * .02, hz - 6, W);
  tile(x, woods('chi1', { seed: 3, size: 4.5, swell: 24, haze: .75 }, ['#3f6e60', '#6f9a7c', '#c9cf94', '#c3d2a4']), o * .07, hz + 92, W); mist(hz + 6, 30, .6);
  tile(x, woods('chi2', { seed: 6, size: 11, swell: 14, haze: .5 }, ['#234f41', '#4a7d55', '#b7c46c', '#b4c793']), o * .19, hz + 128, W); mist(hz + 36, 30, .5);
  tile(x, woods('chi3', { seed: 8, size: 20, swell: 12, h: 220, haze: .2 }, ['#12352a', '#2f6440', '#93ad4c', '#7fa07a']), o * .34, hz + 200, W); mist(hz + 74, 30, .28);
  for (let i = 0; i < 6; i++) {                  // egrets
    const m = W + 420, px = (((t * 30 + i * 27 - o * .16) % m) + m) % m - 60, py = hz - 96 + abs(i - 2) * 10 + sin(t + i) * 4, w = sin(t * 5 + i * .7) * 6;
    line('#fffdf0', 2.4, px - 10, py - w, px - 3, py - 1, px, py, px + 3, py - 1, px + 10, py - w); line('#fffdf0', 2, px - 5, py + 1, px + 6, py);
  }
}
