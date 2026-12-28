// Misty dawn over Chitwan: far Himalaya, the Churia hills, sal forest and egrets.
import type { Ctx } from '../../types.ts';
import { clamp } from '../../config.ts';
import { game } from '../../state.ts';
import { x, view, rect, line, poly, rnd, grad } from '../canvas.ts';
import { at, range, tile, sun } from '../nature.ts';
import type { Top } from '../land.ts';
import { hills } from '../land.ts';
const { sin, abs } = Math;

function mist(y: number, h: number, a: number) {
  const { W } = view, g = x.createLinearGradient(0, y - h, 0, y + h);
  g.addColorStop(0, '#f8f2c800'); g.addColorStop(.5, `rgba(248,242,200,${a})`); g.addColorStop(1, '#f8f2c800'); rect(g, 0, y - h, W, h * 2);
}
function shafts(g: Ctx, top: Top, w: number) {                      // morning light falling between the trees
  g.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < 12; i++) { const a = i * w / 12 + rnd(i) * 40, q = 12 + rnd(i + 4) * 20; poly(grad(0, 0, 0, 92, '#fff6c800', '#fff6c84a', '#fff6c820'), a, 0, a + q, 0, a + q * 1.6 + 34, 92, a + 28, 92); }
}
export function chitwan() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x, early = game.level.data.look.mist, air = <V>(c: V, d: V): V => (early ? d : c); at('chitwan' + !!early);
  const g = x.createLinearGradient(0, 0, 0, H); air(['#3d8a94', '#9fcfae', '#f6e7a2', '#f3cf86'], ['#5a6ca4', '#b49cc4', '#f4bcb4', '#ffe0c4']).forEach((c, i) => g.addColorStop([0, .32, .58, 1][i], c));
  const hz = H * .66 - clamp((cam.y - 300) * .06, -30, 16);
  rect(g, 0, 0, W, hz + 24);   // the hills cover the rest
  if (early) sun(x, W * .28, hz - 14, 30, '#ffe8d4', '#ffb8a0'); else sun(x, W * .28, hz - 128, 38, '#fffbe2', '#fff2b0');
  tile(x, range('farnorth', { h: 150, peaks: [[120, 92, 150], [300, 70, 130], [480, 104, 150], [660, 78, 140], [850, 110, 160], [1040, 74, 140], [1200, 90, 130]], snow: .3, seed: 7, rough: 6, haze: .95 }, air(['#fbf6e2', '#b4c8c4', '#a9bfb6', '#7fa09e', '#cfdcb4'], ['#ffd8cc', '#a89cc4', '#b0a0bc', '#8c84ac', '#e4c4cc'])), o * .02, hz - 6, W);
  tile(x, hills('chi1', { h: 80, sun: -1, haze: air('#d6dcaa', '#dcc0cc'), rows: [{ y: 40, s: 20, k: 3, size: 4.5, fog: .72, foot: .24, pal: air(['#4a7a6c', '#7aa486', '#d6d89c'], ['#6a7494', '#9490ac', '#dcb8bc']) }] }), o * .07, hz + 38, W); mist(hz + 10, 30, .5);
  tile(x, hills('chi2', { h: 92, sun: -1, haze: air('#cdd8a2', '#ccb8cc'), rows: [{ y: 36, s: 9, k: 6, n: 3, size: 11, kind: 'sal', fog: .42, foot: .3, gap: 80, pal: air(['#2c5a48', '#558860', '#c2cc78'], ['#3c5670', '#667c8c', '#bcaca8']) }] }, shafts), o * .19, hz + 64, W); mist(hz + 52, 34, .5);
  tile(x, hills('chi3', { h: 200, sun: -1, haze: air('#9cb888', '#a8a8bc'), deep: true, rows: [{ y: 46, s: 10, k: 8, n: 3, size: 17, kind: 'sal', fog: .2, foot: .3, gap: 90, pal: air(['#1a4634', '#3c7248', '#a4b85a'], ['#24485a', '#46706c', '#a0a88c']) }, { y: 122, s: 8, k: 2, n: 5, size: 13, fog: .13, foot: .2, pal: air(['#123a2c', '#2c6040', '#86a04a'], ['#1c3e4c', '#365f5c', '#8a9c7c']) }] }), o * .34, hz + 192, W); mist(hz + 96, 26, .2);
  for (let i = 0; i < 6; i++) {                  // egrets
    const m = W + 420, px = (((t * 30 + i * 27 - o * .16) % m) + m) % m - 60, py = hz - 96 + abs(i - 2) * 10 + sin(t + i) * 4, w = sin(t * 5 + i * .7) * 6;
    line('#fffdf0', 2.4, px - 10, py - w, px - 3, py - 1, px, py, px + 3, py - 1, px + 10, py - w); line('#fffdf0', 2, px - 5, py + 1, px + 6, py);
  }
}
