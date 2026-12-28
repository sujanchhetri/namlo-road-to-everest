// Solukhumbu on a clear morning: Everest far off behind the Nuptse and Lhotse ridge.
import type { Colours } from '../../types.ts';
import { clamp } from '../../config.ts';
import { game } from '../../state.ts';
import { x, view, rect } from '../canvas.ts';
import { at, tile, sun, clouds } from '../nature.ts';
import { hills } from '../land.ts';
import { massif } from './everest.ts';
import { village, flyers } from './pokhara.ts';

export function solu() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x; at('solu');
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2f6bb8'); g.addColorStop(.45, '#8fc3e6'); g.addColorStop(.75, '#ffe9c4'); rect(g, 0, 0, W, H);
  const hz = H * .66 - clamp((cam.y - 60) * .06, -30, 16), m = Math.min(W * .56, 470) - o * .03;
  sun(x, W * .16, hz - 200, 24, '#fffbe6', '#e8f4ff', 6); clouds(x, t, o, hz - 60, W, '#ffffff', '#a9c4de', 60);
  massif(m, hz + 34, 1, t);
  const P: Colours = ['#1c4a34', '#417c46', '#a3b858'], F: Colours = ['#5c8040', '#a0ac54', '#d8c878'];
  tile(x, hills('sol1', { h: 120, sun: -1, haze: '#b4cade', rows: [{ y: 42, s: 28, k: 3, size: 4.6, kind: 'pine', fog: .6, foot: .3, pal: ['#3a567a', '#6b86a4', '#b9c6cc'] }, { y: 84, s: 24, n: 5, k: 6, size: 5.4, kind: 'pine', fog: .42, foot: .4, pal: ['#33546c', '#5f8492', '#b4c4b4'] }] }), o * .1, hz + 86, W);
  tile(x, hills('sol2', { h: 102, sun: -1, haze: '#98b6bc', rows: [{ y: 52, s: 26, k: 6, size: 6.5, fog: .3, foot: .36, pal: ['#24504c', '#4c7c68', '#a9b884'], alt: F, patch: .45 }] }), o * .19, hz + 96, W);
  tile(x, hills('sol3', { h: 190, sun: -1, haze: '#8cac98', deep: true, rows: [{ y: 52, s: 22, n: 3, k: 9, size: 9.5, fog: .18, foot: .3, gap: 80, pal: P, alt: F, patch: .5 }, { y: 118, s: 15, k: 4, size: 12, fog: .11, foot: .14, pal: ['#18422f', '#37703f', '#94aa50'] }] }, village), o * .32, hz + 198, W);
  flyers(o, hz, 0);
}
