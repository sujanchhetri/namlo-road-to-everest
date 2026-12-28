// Sunrise over the tea hills of Ilam: Kanchenjunga catches the first light above a sea of mist.
import type { Ctx } from '../../types.ts';
import { clamp } from '../../config.ts';
import { game } from '../../state.ts';
import { x, view, rect, line, ell, rnd } from '../canvas.ts';
import type { Palette } from '../nature.ts';
import { at, range, tile, sun, clouds, glow } from '../nature.ts';
import type { Top } from '../land.ts';
import { hills } from '../land.ts';
const { sin, abs } = Math;
const GOLD: Palette = ['#ffe2b0', '#9d8ec0', '#e8a070', '#665a8c', '#d9b9c0'];

function mist(y: number, h: number, a: number) {
  const g = x.createLinearGradient(0, y - h, 0, y + h); g.addColorStop(0, '#fbeef000'); g.addColorStop(.5, `rgba(251,238,240,${a})`); g.addColorStop(1, '#fbeef000'); rect(g, 0, y - h, view.W, h * 2);
}
function shade(g: Ctx, top: Top, w: number, deep = true) {                      // the slim shade trees that stand among the tea
  for (let i = 0; i < 15; i++) { const r = deep ? i % 2 : 0, a = 24 + i * (w - 48) / 15 + rnd(i + 3) * 34, b = top(a, r) + 6 + rnd(i) * 22, h = 20 + rnd(i + 7) * 10 + r * 5; line('#5a5648', 1.5, a, b, a + 1, b - h); for (let k = 0; k < 7; k++) { const q = a + (rnd(i * 9 + k) - .5) * 17, y = b - h + (rnd(i * 5 + k) - .5) * 9; ell('#2f6646', q, y, 5.4, 3.4); ell('#86a858', q + 1.4, y - 1.4, 3.4, 1.8); } }
}
export function ilam() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x; at('ilam');
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5a78b8'); g.addColorStop(.34, '#c3aed0'); g.addColorStop(.58, '#ffd2a0'); g.addColorStop(1, '#ffe8c4');
  const hz = H * .66 - clamp((cam.y + 60) * .04, -34, 16);
  rect(g, 0, 0, W, hz + 40);   // the hills cover the rest
  sun(x, W * .88, hz - 74, 27, '#fffbe6', '#ffd890', 8);
  tile(x, range('singalila', { h: 170, peaks: [[120, 96, 170], [330, 74, 150], [540, 112, 180], [760, 84, 160], [960, 106, 170], [1160, 90, 150]], snow: .42, seed: 8, haze: .9 }, GOLD), o * .018, hz + 10, W);
  x.drawImage(range('kanchenjunga', { w: 780, h: 270, res: 1.5, peaks: [[400, 244, 270], [312, 214, 180], [486, 206, 170], [200, 150, 170], [600, 158, 180]], snow: .16, seed: 23, rough: 8, haze: .85 }, GOLD), W * .4 - 390 - o * .03, hz + 22 - 270, 780, 270);
  clouds(x, t, o, hz + 4, W, '#fff4e6', '#d8a8b8', 40); mist(hz + 14, 40, .75);
  tile(x, hills('ila1', { h: 122, haze: '#e8cfc4', rows: [{ y: 44, s: 28, k: 5, size: 4.8, fog: .66, foot: .3, pal: ['#3f6a72', '#6f9a8c', '#d8d09c'] }, { y: 86, s: 24, n: 5, k: 2, size: 5, fog: .5, foot: .45, pal: ['#356468', '#649080', '#d2cc8c'], alt: ['#5c8a6c', '#94b070', '#e2d890'], patch: .5 }] }), o * .08, hz + 86, W); mist(hz + 40, 34, .55);
  glow(x, W * .88, hz + 20, 290, 84, .5);
  tile(x, hills('ila2', { h: 108, haze: '#d6d0b4', rows: [{ y: 54, s: 28, k: 9, size: 5.4, kind: 'tea', soft: .75, fog: .36, foot: .4, gap: 70, pal: ['#2a6446', '#5c9058', '#bccc78'] }] }, (g, top, w) => shade(g, top, w, false)), o * .17, hz + 98, W); mist(hz + 84, 30, .4);
  tile(x, hills('ila3', { h: 200, haze: '#98b884', deep: true, rows: [{ y: 58, s: 24, n: 3, k: 12, size: 8.4, kind: 'tea', soft: .58, fog: .28, foot: .3, gap: 80, pal: ['#184c32', '#40784a', '#98b45c'] }, { y: 126, s: 16, k: 6, size: 10, kind: 'tea', soft: .58, fog: .22, foot: .16, pal: ['#144430', '#386c44', '#8aa854'] }] }, shade), o * .31, hz + 204, W);
  for (let i = 0; i < 5; i++) { const m = W + 460, px = (((t * 24 + i * 26 - o * .13) % m) + m) % m - 60, py = hz - 120 + abs(i - 2) * 9 + sin(t + i) * 4, w = sin(t * 6 + i) * 4; line('#4a3a58', 1.7, px - 7, py - w, px, py, px + 7, py - w); }
}
