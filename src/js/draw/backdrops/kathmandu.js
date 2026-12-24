// Dusk over the Kathmandu valley: a full moon, the last light on Langtang, and rows of lit brick houses.
import { clamp } from '../../config.js';
import { game } from '../../state.js';
import { x, view, poly, rect, ell, line, rnd } from '../canvas.js';
const { sin, abs, floor } = Math;

function hills(c, o, y, a, l) {
  const { W, H } = view;
  x.fillStyle = c; x.beginPath(); x.moveTo(0, H);
  for (let i = 0; i <= W + 12; i += 12) x.lineTo(i, y - sin((i + o) / l) * a - sin((i + o) / l * 2.3 + 1) * a * .4);
  x.lineTo(W + 12, H); x.fill();
}
// One row of town houses, the same house at the same place every time. Every seventh is a pagoda temple.
function town(o, y, gap, size, wall, roof, lit) {
  const { W, H } = view;
  rect(wall, 0, y, W, H - y);
  for (let i = floor(o / gap) - 1; i < (o + W) / gap + 1; i++) {
    const s = i * gap - o, w = gap * (.86 + rnd(i) * .2), h = size * (.8 + rnd(i + 9) * .75);
    if (((i % 7) + 7) % 7 === 3) {
      for (let k = 0; k < 3; k++) { const q = w * (.62 - k * .17), t = y - size * (.55 + k * .5); rect(wall, s + w / 2 - q * .55, t, q * 1.1, size * .6); poly(roof, s + w / 2 - q * 1.15, t + 3, s + w / 2 - q * .5, t - size * .24, s + w / 2 + q * .5, t - size * .24, s + w / 2 + q * 1.15, t + 3); }
      poly('#e2a21f', s + w / 2 - 2, y - size * 1.78, s + w / 2, y - size * 2.05, s + w / 2 + 2, y - size * 1.78); continue;
    }
    rect(wall, s, y - h, w, h + 2); poly(roof, s - 5, y - h + 2, s + 5, y - h - size * .2, s + w - 5, y - h - size * .2, s + w + 5, y - h + 2);
    const n = Math.max(2, floor(w / 20));
    for (let r = 0; r * 24 < h - 18; r++) for (let k = 0; k < n; k++) { const v = rnd(i * 7 + r * 3 + k); if (v < .62) continue; x.globalAlpha = .6 + v * .4; rect(lit, s + (k + .5) * w / n - 3, y - h + 10 + r * 24, 6, 9); x.globalAlpha = 1; }
  }
}
function dharahara(px, y) {                      // the white tower of Kathmandu
  poly('#b9a3c4', px - 9, y, px - 6, y - 118, px + 6, y - 118, px + 9, y); poly('#8f7ba6', px - 9, y, px - 6, y - 118, px - 2, y - 118, px - 3, y);
  rect('#d9c4d4', px - 9, y - 122, 18, 5); rect('#b9a3c4', px - 5, y - 134, 10, 12); ell('#d9c4d4', px, y - 134, 6, 5); line('#e2a21f', 1.8, px, y - 138, px, y - 149);
}
export function kathmandu() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x;
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d1b4b'); g.addColorStop(.3, '#5b3b84'); g.addColorStop(.52, '#c7637c'); g.addColorStop(.68, '#f7a466'); g.addColorStop(1, '#f7a466'); rect(g, 0, 0, W, H);
  const hz = H * .66 - clamp((cam.y + 40) * .06, -30, 16);
  for (let i = 0; i < 34; i++) { x.globalAlpha = .35 + .5 * sin(t * 1.4 + i * 2.1) ** 2; ell('#fff3dc', rnd(i) * W, rnd(i + 50) * hz * .5, .8 + rnd(i + 80)); } x.globalAlpha = 1;
  for (const [r, c] of [[92, '#fff0d01c'], [58, '#fff0d030'], [31, '#fff4dc']]) ell(c, W * .76, hz - 196, r);
  ell('#f0dcc4', W * .76 - 8, hz - 202, 6, 5); ell('#f0dcc4', W * .76 + 9, hz - 188, 8, 6);
  for (let i = -1; i < 9; i++) {                 // Ganesh Himal and Langtang, still catching the sun
    const px = i * 170 - o * .02, h = 62 + rnd(i + 5) * 58, b = hz - 20;
    poly('#7a4f8a', px - 130, b, px, b - h, px + 130, b); poly('#ffb59a', px, b - h, px + 130, b, px + 40, b, px + 14, b - h * .5); poly('#ffe0c8', px, b - h, px + 34, b - h * .72, px + 16, b - h * .7, px + 8, b - h * .56, px - 4, b - h * .74, px - 20, b - h * .76);
  }
  hills('#6d4480', o * .07, hz + 4, 20, 140); hills('#54376f', o * .12, hz + 22, 15, 90);
  dharahara(W * .62 - o * .05 + 170, hz + 40);
  town(o * .18, hz + 52, 58, 34, '#45305f', '#35244f', '#ffc56b');
  town(o * .32, hz + 104, 92, 54, '#33224a', '#261838', '#ffcf6b');
  for (let i = 0; i < 9; i++) {                  // pigeons wheeling over the roofs
    const a = t * .7 + i * .42, px = W * .34 + sin(a) * 120 + i * 5, py = hz - 78 + sin(a * 2) * 24 + abs(i - 4) * 5, w = sin(t * 9 + i) * 4;
    line('#2a1a3c', 1.8, px - 6, py - w, px, py, px + 6, py - w);
  }
}
