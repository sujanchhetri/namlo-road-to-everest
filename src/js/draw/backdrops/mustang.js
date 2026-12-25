// High desert at midday: Nilgiri and Dhaulagiri in snow above fluted cliffs, sky caves and a village in its fields.
import { clamp } from '../../config.js';
import { game } from '../../state.js';
import { x, view, poly, rect, ell, rr, line, rnd } from '../canvas.js';
import { range, tile, sun, clouds } from '../nature.js';
const { sin, cos, floor } = Math;
const NOON = ['#ffffff', '#a9c0de', '#a89a92', '#55617f', '#c9d6da'];

// One row of eroded cliffs, the same at the same place every time.
function cliffs(o, y, gap, size, [base, band, shade, lip], caves) {
  const { W, H } = view;
  rect(base, 0, y - 2, W, H - y + 2);
  for (let i = floor(o / gap) - 1; i < (o + W) / gap + 1; i++) {
    const s = i * gap - o, w = gap * 1.08, h = size * (.55 + rnd(i + 3) * .75), l = s + w * .1, r = s + w * (.78 + rnd(i) * .1), t = y - h;
    poly(base, s - w * .06, y, l, t + h * .1, l + w * .1, t, r - w * .06, t + h * .04, r, t + h * .16, s + w * 1.06, y);
    poly(lip, l, t + h * .1, l + w * .1, t, r - w * .06, t + h * .04, r, t + h * .16, r - w * .1, t + h * .15, l + w * .12, t + h * .13);
    poly(band, l - w * .04, t + h * .42, r + w * .06, t + h * .46, r + w * .1, t + h * .6, l - w * .08, t + h * .56);
    for (let k = 0; k < 7; k++) { const q = l + (r - l) * (k + .5) / 7, z = t + h * (.16 + rnd(i * 7 + k) * .14); poly(shade, q - 2, z, q + 2, z, q + 6 + k - 3, y, q - 5 + k - 3, y); }
    if (caves) for (let k = 0; k < 6; k++) if (rnd(i * 5 + k) > .25) rr('#5a2c2c', l + w * .09 + k * (r - l - w * .16) / 6, t + h * (k % 2 ? .24 : .32), 6, 9, 3);
  }
}
function fields(o, y) {                          // buckwheat, barley and a white village
  const { W, H } = view, f = v => y - sin(v / 120) * 9 - sin(v / 47) * 3;
  x.fillStyle = '#b98a58'; x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W + 12; i += 12) x.lineTo(i, f(i + o)); x.lineTo(W + 12, H); x.fill();
  for (let i = floor(o / 260) - 1; i < (o + W) / 260 + 1; i++) {
    const s = i * 260 + rnd(i) * 60, p = s - o, b = f(s + 60);
    [['#d98a94', 0], ['#8fae4c', 46], ['#c9c65a', 92]].forEach(([c, d]) => poly(c, p + d, b + 26, p + d + 10, b + 14, p + d + 52, b + 14, p + d + 44, b + 26));
    for (let k = 0; k < 4; k++) { const q = p + 6 + k * 27, h = 16 + rnd(i * 4 + k) * 12, g = f(q + o) + 6; rect(k === 2 ? '#a84a34' : '#f3e6d0', q, g - h, 23, h); rect('#7d5238', q - 1.5, g - h - 3, 26, 3.4); rect('#4a3034', q + 4, g - h + 6, 5, 6); rect('#4a3034', q + 14, g - h + 6, 5, 6); }
    for (let k = 0; k < 3; k++) ell('#7f9a44', p + 122 + k * 9, f(s + 122) - 9, 4, 14);
  }
}
export function mustang() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x;
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c5aa6'); g.addColorStop(.36, '#5aa3d8'); g.addColorStop(.62, '#cfe4e4'); g.addColorStop(1, '#f2dcb4'); rect(g, 0, 0, W, H);
  const hz = H * .66 - clamp((cam.y + 40) * .06, -30, 16);
  sun(x, W * .2, hz - 212, 25, '#fffbe6', '#e8f4ff', 6);
  tile(x, range('nilgiri', { h: 220, peaks: [[90, 150, 190], [280, 118, 150], [450, 172, 200], [640, 130, 160], [800, 158, 190], [980, 124, 160], [1160, 166, 200]], snow: .22, seed: 6 }, NOON), o * .02, hz + 26, W);
  x.drawImage(range('dhaulagiri', { w: 640, h: 280, res: 1.5, peaks: [[330, 262, 260], [150, 120, 160], [510, 140, 160]], snow: .18, seed: 13, rough: 8 }, NOON), W * .66 - 240 - o * .03, hz + 34 - 280, 640, 280);
  clouds(x, t, o, hz - 60, W, '#ffffff', '#a9c4de');
  cliffs(o * .08, hz + 14, 210, 74, ['#c9a99a', '#dcc0a8', '#b5928c33', '#e6d0b8']);
  cliffs(o * .17, hz + 52, 260, 128, ['#cf8f70', '#e2b48c', '#a0584a2a', '#ecc9a0'], 1);
  fields(o * .32, hz + 66);
  for (let i = 0; i < 3; i++) {                  // vultures on a thermal
    const a = t * .35 + i * 2.1, q = W * .45 + cos(a) * 130, y = hz - 150 + sin(a) * 26 + i * 12, w = 3 + sin(t * 1.3 + i) * 2;
    line('#4a3440', 2, q - 12, y - w, q - 4, y - 1, q, y, q + 4, y - 1, q + 12, y - w);
  }
}
