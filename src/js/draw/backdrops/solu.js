// Solukhumbu on a clear morning: Everest far off behind the Nuptse and Lhotse ridge.
import { clamp } from '../../config.js';
import { game } from '../../state.js';
import { x, view, poly, rect, ell, rnd } from '../canvas.js';
import { hill, peak, flyers } from './pokhara.js';
const { sin } = Math;

export function solu() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x;
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2f6bb8'); g.addColorStop(.45, '#8fc3e6'); g.addColorStop(.75, '#ffe9c4'); rect(g, 0, 0, W, H);
  const hz = H * .66 - clamp((cam.y - 60) * .06, -30, 16), a = -o * .03, m = a + Math.min(W * .56, 470), b = hz + 24;
  // Everest: a dark rock pyramid with snow in its gullies, and the wind blowing snow off the top
  poly('#5b6a8e', m - 175, b, m - 70, b - 170, m - 22, b - 236, m, b - 258, m + 26, b - 226, m + 90, b - 150, m + 190, b);
  poly('#8494b4', m, b - 258, m + 26, b - 226, m + 90, b - 150, m + 190, b, m + 40, b, m + 14, b - 120);
  poly('#f4f8ff', m, b - 258, m + 26, b - 226, m + 44, b - 204, m + 22, b - 196, m + 30, b - 168, m + 8, b - 200);
  poly('#f4f8ff', m, b - 258, m - 22, b - 236, m - 44, b - 206, m - 16, b - 214, m - 6, b - 190);
  poly('#dfe8f6', m - 92, b - 140, m - 70, b - 170, m - 62, b - 128, m - 84, b - 92); poly('#eef4fd', m + 66, b - 158, m + 74, b - 168, m + 104, b - 118, m + 86, b - 108);
  for (let i = 0; i < 6; i++) { x.globalAlpha = .5 - i * .075; ell('#ffffff', m + 18 + i * 19, b - 260 - i * 3 + sin(t * .8 + i) * 2, 15 + i * 4, 4 + i * 1.2); } x.globalAlpha = 1;
  // the ridge in front of it, then nearer peaks
  poly('#a9b9d8', m - 290, b, m - 190, b - 118, m - 130, b - 96, m - 60, b - 132, m + 20, b - 108, m + 110, b - 146, m + 170, b - 104, m + 300, b);
  poly('#f7faff', m - 190, b - 118, m - 130, b - 96, m - 60, b - 132, m + 20, b - 108, m + 110, b - 146, m + 170, b - 104, m + 120, b - 92, m + 96, b - 112, m + 40, b - 76, m - 10, b - 92, m - 56, b - 104, m - 120, b - 70, m - 170, b - 92);
  for (const i of [0, 1, 4, 5, 6]) peak(a + i * 230 - 100, hz + 20, 180, 110 + rnd(i + 3) * 50, rnd(i) * 30 - 15);
  hill('#6f86ae', o * .12, hz + 6, 30, 150); hill('#4f7c86', o * .2, hz + 36, 28, 105); hill('#4a8a5c', o * .32, hz + 70, 24, 130, 1);
  flyers(o, hz, 0);
}
