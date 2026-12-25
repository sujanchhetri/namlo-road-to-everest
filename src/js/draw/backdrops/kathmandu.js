// Dusk over the Kathmandu valley: a full moon, the last light on Langtang, and rows of lit brick houses.
import { clamp } from '../../config.js';
import { game } from '../../state.js';
import { x, view, poly, rect, ell, line, rnd } from '../canvas.js';
import { range, woods, tile, sun } from '../nature.js';
const { sin, abs, floor } = Math;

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
const NIGHT = { sky: ['#1d1b4b', '#5b3b84', '#c7637c', '#f7a466'], range: ['#ffd9bf', '#8a5f96', '#d98276', '#4d3168', '#9a5078'], far: ['#3a2450', '#5f3c70', '#a86478', '#8a4a78'], near: ['#26183c', '#442c58', '#7a4a68', '#5c3868'], town: [['#45305f', '#35244f', '#ffc56b'], ['#33224a', '#261838', '#ffcf6b']], bird: '#2a1a3c' };
const DAY = { sky: ['#2f74c4', '#7db8e6', '#cfe4ee', '#fbe9cc'], range: ['#ffffff', '#a4bcdc', '#a8a4b0', '#5a668c', '#c4d8e8'], far: ['#4a7a70', '#7aa88a', '#c4d49c', '#b4d0d8'], near: ['#2f6048', '#5a9060', '#b0c878', '#a0c0b8'], town: [['#c99a84', '#8d5a50', '#6d4a4c'], ['#b06e54', '#74423c', '#5a3438']], bird: '#4a4a6a' };
function kites(o, hz, t) {                       // the far ones, too small to hold
  const { W } = view, c = ['#d2303c', '#2f6fc4', '#ffb21e', '#3c9a50', '#8a4a9c'];
  for (let i = 0; i < 12; i++) { const m = W + 200, px = (((rnd(i) * m * 3 - o * (.05 + rnd(i + 2) * .06) + sin(t * .7 + i) * 16) % m) + m) % m - 60, py = 40 + rnd(i + 7) * (hz - 150) + sin(t * 1.1 + i * 2) * 7, r = 5 + rnd(i + 4) * 7; line('#4a4a6a44', .8, px, py + r, px - 30 - r * 3, hz + 40); poly(c[i % 5], px, py - r, px + r, py, px, py + r, px - r, py); }
}
export function kathmandu() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x, day = game.level.data.look.day, C = day ? DAY : NIGHT;
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.sky[0]); g.addColorStop(.3, C.sky[1]); g.addColorStop(.52, C.sky[2]); g.addColorStop(.68, C.sky[3]); g.addColorStop(1, C.sky[3]); rect(g, 0, 0, W, H);
  const hz = H * .66 - clamp((cam.y + 40) * .06, -30, 16);
  if (day) sun(x, W * .8, hz - 220, 25, '#fffbe6', '#fff0c0', 6);
  else {
  for (let i = 0; i < 34; i++) { x.globalAlpha = .35 + .5 * sin(t * 1.4 + i * 2.1) ** 2; ell('#fff3dc', rnd(i) * W, rnd(i + 50) * hz * .5, .8 + rnd(i + 80)); } x.globalAlpha = 1;
  sun(x, W * .76, hz - 196, 30, '#fff4dc', '#e9c6d8', 4.5);
  ell('#f0dcc4', W * .76 - 8, hz - 202, 6, 5); ell('#f0dcc4', W * .76 + 9, hz - 188, 8, 6);
  }
  tile(x, range('langtang', { h: 190, peaks: [[100, 128, 170], [280, 96, 140], [450, 140, 180], [640, 104, 150], [810, 132, 170], [990, 150, 190], [1180, 110, 160]], snow: .28, seed: 5, haze: .8 }, C.range), o * .02, hz + 14, W);   // Ganesh Himal and Langtang, still catching the sun
  tile(x, woods('kat1' + !!day, { seed: 4, size: 5, swell: 24, haze: .5 }, C.far), o * .07, hz + 122, W); tile(x, woods('kat2' + !!day, { seed: 7, size: 7, swell: 16, haze: .25 }, C.near), o * .12, hz + 138, W);
  dharahara(W * .62 - o * .05 + 170, hz + 40);
  town(o * .18, hz + 52, 58, 34, ...C.town[0]);
  town(o * .32, hz + 104, 92, 54, ...C.town[1]);
  if (day) kites(o, hz, t);
  for (let i = 0; i < 9; i++) {                  // pigeons wheeling over the roofs
    const a = t * .7 + i * .42, px = W * .34 + sin(a) * 120 + i * 5, py = hz - 78 + sin(a * 2) * 24 + abs(i - 4) * 5, w = sin(t * 9 + i) * 4;
    line(C.bird, 1.8, px - 6, py - w, px, py, px + 6, py - w);
  }
}
