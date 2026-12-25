// Sunrise over the tea hills of Ilam: Kanchenjunga catches the first light above a sea of mist.
import { clamp } from '../../config.js';
import { game } from '../../state.js';
import { x, view, rect, line } from '../canvas.js';
import { range, woods, tile, sun, clouds } from '../nature.js';
const { sin, abs } = Math;
const GOLD = ['#ffe2b0', '#9d8ec0', '#e8a070', '#665a8c', '#d9b9c0'];

function mist(y, h, a) {
  const g = x.createLinearGradient(0, y - h, 0, y + h); g.addColorStop(0, '#fbeef000'); g.addColorStop(.5, `rgba(251,238,240,${a})`); g.addColorStop(1, '#fbeef000'); rect(g, 0, y - h, view.W, h * 2);
}
export function ilam() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x;
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5a78b8'); g.addColorStop(.34, '#c3aed0'); g.addColorStop(.58, '#ffd2a0'); g.addColorStop(1, '#ffe8c4'); rect(g, 0, 0, W, H);
  const hz = H * .66 - clamp((cam.y + 60) * .04, -34, 16);
  sun(x, W * .88, hz - 74, 27, '#fffbe6', '#ffd890', 8);
  tile(x, range('singalila', { h: 170, peaks: [[120, 96, 170], [330, 74, 150], [540, 112, 180], [760, 84, 160], [960, 106, 170], [1160, 90, 150]], snow: .42, seed: 8, haze: .9 }, GOLD), o * .018, hz + 10, W);
  x.drawImage(range('kanchenjunga', { w: 780, h: 270, res: 1.5, peaks: [[400, 244, 270], [312, 214, 180], [486, 206, 170], [200, 150, 170], [600, 158, 180]], snow: .16, seed: 23, rough: 8, haze: .85 }, GOLD), W * .4 - 390 - o * .03, hz + 22 - 270, 780, 270);
  clouds(x, t, o, hz + 4, W, '#fff4e6', '#d8a8b8', 40); mist(hz + 14, 40, .75);
  tile(x, woods('ila1', { seed: 5, size: 4.5, swell: 38, haze: .7 }, ['#3f6a72', '#6f9a8c', '#c0cf9c', '#e0c8c0']), o * .08, hz + 116, W); mist(hz + 40, 34, .7);
  tile(x, woods('ila2', { seed: 9, size: 8, swell: 36, haze: .42, rows: true }, ['#1f5a40', '#4d8f48', '#bcd462', '#c9cfae']), o * .17, hz + 152, W); mist(hz + 78, 30, .5);
  tile(x, woods('ila3', { seed: 12, size: 12, swell: 28, h: 210, haze: .15, rows: true }, ['#123f2c', '#337a38', '#a9cf4c', '#8fb47c']), o * .31, hz + 214, W);
  for (let i = 0; i < 5; i++) { const m = W + 460, px = (((t * 24 + i * 26 - o * .13) % m) + m) % m - 60, py = hz - 120 + abs(i - 2) * 9 + sin(t + i) * 4, w = sin(t * 6 + i) * 4; line('#4a3a58', 1.7, px - 7, py - w, px, py, px + 7, py - w); }
}
