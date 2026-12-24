// Misty dawn over Chitwan: far Himalaya, the Churia hills, sal forest and egrets.
import { clamp } from '../../config.js';
import { game } from '../../state.js';
import { x, view, poly, rect, ell, line, rnd } from '../canvas.js';
const { sin, abs, floor } = Math;

function hills(c, o, y, a, l) {
  const { W, H } = view;
  x.fillStyle = c; x.beginPath(); x.moveTo(0, H);
  for (let i = 0; i <= W + 12; i += 12) x.lineTo(i, y - sin((i + o) / l) * a - sin((i + o) / l * 2.7 + 2) * a * .45);
  x.lineTo(W + 12, H); x.fill();
}
function forest(c, o, y, gap, size, trunk) {     // a row of tree crowns, the same tree at the same place every time
  const { W, H } = view;
  rect(c, 0, y, W, H - y);
  for (let i = floor(o / gap) - 1; i < (o + W) / gap + 1; i++) {
    const s = i * gap + rnd(i) * gap * .5 - o, r = size * (.75 + rnd(i + 40) * .5), h = r * (1.1 + rnd(i + 7) * .9);
    if (trunk) line(trunk, r * .16, s, y + 20, s, y - h);
    ell(c, s, y - h, r, r * .62); ell(c, s - r * .6, y - h * .72, r * .7, r * .45); ell(c, s + r * .6, y - h * .66, r * .75, r * .45);
  }
}
function mist(y, h, a) {
  const { W } = view, g = x.createLinearGradient(0, y - h, 0, y + h);
  g.addColorStop(0, '#f8f2c800'); g.addColorStop(.5, `rgba(248,242,200,${a})`); g.addColorStop(1, '#f8f2c800'); rect(g, 0, y - h, W, h * 2);
}
export function chitwan() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x;
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3d8a94'); g.addColorStop(.32, '#9fcfae'); g.addColorStop(.58, '#f6e7a2'); g.addColorStop(1, '#f3cf86'); rect(g, 0, 0, W, H);
  const hz = H * .66 - clamp((cam.y - 300) * .06, -30, 16);
  for (const [r, c] of [[120, '#fff9d033'], [78, '#fff9d055'], [42, '#fffbe2']]) ell(c, W * .28, hz - 128, r);
  for (let i = -1; i < 9; i++) {                 // the Himalaya, a pale line far to the north
    const px = i * 150 - o * .02, h = 46 + rnd(i + 3) * 44;
    poly('#a9c3c4', px - 110, hz - 40, px, hz - 40 - h, px + 110, hz - 40); poly('#f4f3e4', px, hz - 40 - h, px - 24, hz - 40 - h * .74, px - 6, hz - 40 - h * .8, px + 8, hz - 40 - h * .7, px + 30, hz - 40 - h * .72);
  }
  hills('#86ab94', o * .07, hz - 18, 20, 120); hills('#6a9780', o * .12, hz + 2, 18, 86); mist(hz + 6, 26, .55);
  forest('#4f8268', o * .2, hz + 22, 64, 34); mist(hz + 34, 24, .4);
  forest('#33684f', o * .34, hz + 58, 96, 52, '#2c5546'); mist(hz + 66, 26, .22);
  for (let i = 0; i < 6; i++) {                  // egrets
    const m = W + 420, px = (((t * 30 + i * 27 - o * .16) % m) + m) % m - 60, py = hz - 96 + abs(i - 2) * 10 + sin(t + i) * 4, w = sin(t * 5 + i * .7) * 6;
    line('#fffdf0', 2.4, px - 10, py - w, px - 3, py - 1, px, py, px + 3, py - 1, px + 10, py - w); line('#fffdf0', 2, px - 5, py + 1, px + 6, py);
  }
}
