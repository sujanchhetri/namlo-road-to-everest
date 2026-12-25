// Solukhumbu on a clear morning: Everest far off behind the Nuptse and Lhotse ridge.
import { clamp } from '../../config.js';
import { game } from '../../state.js';
import { x, view, rect } from '../canvas.js';
import { woods, tile, sun, clouds } from '../nature.js';
import { massif } from './everest.js';
import { village, flyers } from './pokhara.js';

export function solu() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x;
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2f6bb8'); g.addColorStop(.45, '#8fc3e6'); g.addColorStop(.75, '#ffe9c4'); rect(g, 0, 0, W, H);
  const hz = H * .66 - clamp((cam.y - 60) * .06, -30, 16), m = Math.min(W * .56, 470) - o * .03;
  sun(x, W * .16, hz - 200, 24, '#fffbe6', '#e8f4ff', 6); clouds(x, t, o, hz - 60, W, '#ffffff', '#a9c4de', 60);
  massif(m, hz + 34, 1, t);
  tile(x, woods('sol1', { seed: 3, size: 4.5, swell: 34, haze: .72 }, ['#3a567a', '#6b86a4', '#b9c6cc', '#a9c0da']), o * .1, hz + 118, W); tile(x, woods('sol2', { seed: 6, size: 7, swell: 28, haze: .42 }, ['#24504c', '#4c7c68', '#a9b884', '#8fb0b8']), o * .19, hz + 148, W);
  tile(x, woods('sol3', { seed: 9, size: 10, swell: 24, h: 190, haze: .18 }, ['#1c4a34', '#417c46', '#a3b858', '#86a890']), o * .32, hz + 198, W); village(o * .32, hz + 74);
  flyers(o, hz, 0);
}
