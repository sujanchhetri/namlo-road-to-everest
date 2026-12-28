// A clear winter night over Rara: a full field of stars, the moon, and the white mountain standing upside down in the frozen lake.
import type { Fill } from '../../types.ts';
import { clamp } from '../../config.ts';
import { game } from '../../state.ts';
import { x, view, rect, ell, line, rnd, grad } from '../canvas.ts';
import type { Palette, Peak } from '../nature.ts';
import { at, keep, canvas, range, tile } from '../nature.ts';
import { hills, strip } from '../land.ts';
const { sin, PI } = Math;
const MOON: Palette = ['#cfdcff', '#6f86c4', '#6a78a8', '#28356a', '#4a5c98'];
const PEAKS = { h: 200, peaks: [[110, 128, 180], [300, 100, 150], [470, 184, 210], [690, 112, 160], [850, 150, 180], [1010, 104, 150], [1180, 134, 180]] as Peak[], snow: .14, seed: 27, haze: .5, under: 12 };

const stars = (W: number, H: number) => keep(`stars${W | 0}:${H | 0}`, () => {   // painted once: the small ones, and the pale band of the Milky Way
  const c = canvas(W, H), g = c.getContext('2d')!; g.save(); g.translate(W * .55, H * .3); g.rotate(-.42); for (let i = 0; i < 60; i++) { const a = (rnd(i) - .5) * W * 1.2, b = (rnd(i + 60) + rnd(i + 130) - 1) * 54, r = 26 + rnd(i + 9) * 40, e = g.createRadialGradient(a, b, 0, a, b, r); e.addColorStop(0, i % 3 ? '#aebcff14' : '#ffdcc812'); e.addColorStop(1, '#aebcff00'); g.fillStyle = e; g.fillRect(a - r, b - r, r * 2, r * 2); }
  for (let i = 0; i < 260; i++) { g.globalAlpha = .25 + rnd(i) * .5; g.fillStyle = '#e8ecff'; const r = .3 + rnd(i + 5) * .6; g.fillRect((rnd(i + 300) - .5) * W * 1.2, (rnd(i + 600) + rnd(i + 900) - 1) * 62, r * 2, r * 2); } g.restore();
  for (let i = 0; i < 260; i++) { g.globalAlpha = .3 + rnd(i + 20) * .7; g.fillStyle = i % 7 ? '#eef2ff' : i % 2 ? '#ffe2b8' : '#b8d0ff'; const r = .5 + rnd(i + 40) ** 4 * 1.7; g.beginPath(); g.arc(rnd(i + 70) * W, rnd(i + 400) * H, r, 0, PI * 2); g.fill(); } return c;
});
const far = () => hills('ran1', { h: 96, flat: 8, sun: 1, haze: '#3c4c84', rows: [{ y: 40, s: 24, k: 6, size: 5, kind: 'pine', fog: .5, foot: .3, pal: ['#141e46', '#2c3a6c', '#7f90c4'] }, { y: 80, s: 18, n: 5, k: 2, size: 6, kind: 'pine', fog: .32, foot: .3, pal: ['#101a3c', '#243260', '#7486ba'] }] });
const LAKE = 1300, lake = () => {                  // as wide as the range, so that every peak stands over its own picture
  const peaks = range('sisne', PEAKS, MOON), shore = far(); return strip('nightlake', LAKE, 132, 1, g => {
    rect(grad(0, 0, 0, 132, '#4a5e9c', '#22346e', '#142250'), 0, 0, LAKE, 132); g.save(); g.scale(1, -1); g.globalAlpha = .62; g.drawImage(peaks, 0, 0, LAKE, 172, 0, -128, LAKE, 128); g.globalAlpha = .8; g.drawImage(shore, 0, 0, 1200, 80, 0, -30, LAKE, 34); g.restore();
    rect(grad(0, 0, 0, 132, '#8fa8e800', '#8fa8e81c', '#142250b0'), 0, 0, LAKE, 132);
    for (let i = 0; i < 26; i++) { const a = rnd(i) * LAKE, b = 14 + rnd(i + 30) ** 1.4 * 108, w = 20 + b * .9, k = i % 2 ? 1 : -1; g.globalAlpha = .1 + b / 420; line('#dfeaff', .6 + b / 90, a, b, a + w * .4, b + 2 * k, a + w, b - 1); line('#dfeaff', .5 + b / 120, a + w * .4, b + 2 * k, a + w * .55, b + 6 + b * .05); }   // cracks in the ice
    g.globalAlpha = .5; rect('#dfeaff', 0, 0, LAKE, 1.4);
  }, '#142250');
};
const pine = (a: number, b: number, h: number) => { line('#0a1024', h * .05, a, b, a, b - h * .3); for (let k = 0; k < 6; k++) { const t = b - h * (.1 + k * .15), q = h * .27 * (1 - k * .155), u = t - h * .27, d = h * .05, p = (c: Fill, ...v: number[]) => { x.fillStyle = c; x.beginPath(); for (let i = 0; i < v.length; i += 2) x.lineTo(v[i], v[i + 1]); x.fill(); };
  p('#101a38', a - q, t + d, a - q * .5, t + d * .3, a, t + d * 1.2, a + q * .5, t + d * .3, a + q, t + d, a, u); p('#7f92c8', a + q * .85, t + d * .2, a + q * .4, t - d * .5, a, t - d * .2, a, u); p('#c4d2f6', a + q * .7, t - d * .4, a + q * .3, t - d, a + q * .05, t - d * 1.6, a, u); } };
export function raranight() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x, hz = H * .56 - clamp((cam.y - 60) * .05, -30, 16); at('raranight');
  const g = x.createLinearGradient(0, 0, 0, hz + 40); g.addColorStop(0, '#0a1030'); g.addColorStop(.55, '#1c2a60'); g.addColorStop(1, '#4a5a98'); rect(g, 0, 0, W, hz + 40); x.drawImage(stars(W, H * .62), 0, 0);
  for (let i = 0; i < 12; i++) { const a = rnd(i + 11) * W, b = rnd(i + 50) * hz * .7, k = .5 + .5 * sin(t * (1.2 + rnd(i)) + i * 2); x.globalAlpha = k; ell('#ffffff', a, b, 1.5); x.globalAlpha = k * .5; line('#cfe0ff', .8, a - 5, b, a + 5, b); line('#cfe0ff', .8, a, b - 5, a, b + 5); } x.globalAlpha = 1;
  const mx = W * .82, my = hz - 178, e = x.createRadialGradient(mx, my, 16, mx, my, 120); e.addColorStop(0, '#dfe8ff70'); e.addColorStop(.4, '#aebff020'); e.addColorStop(1, '#aebff000'); rect(e, mx - 120, my - 120, 240, 240); ell('#f6f3e4', mx, my, 21); ell('#dcd8c8', mx - 6, my - 4, 5); ell('#dcd8c8', mx + 7, my + 6, 4); ell('#dcd8c8', mx + 3, my - 9, 2.6);
  tile(x, range('sisne', PEAKS, MOON), o * .05, hz + 14, W); tile(x, far(), o * .054, hz + 38, W); tile(x, lake(), o * .05, hz + 166, W);
  for (let i = 0; i < 9; i++) { x.globalAlpha = .16 + .3 * sin(t * 1.1 + i * 1.9) ** 2; rect('#fff6dc', mx - 8 - i * 2 + sin(i * 2.4 + t * .3) * (6 + i * 3), hz + 42 + i * 11, 18 + i * 4, 1.8); } x.globalAlpha = 1;   // the moon on the ice
  tile(x, hills('ran3', { h: 150, sun: 1, haze: '#5a6aa4', deep: true, rows: [{ y: 104, s: 7, n: 4, k: 5, size: 26, kind: 'snow', fog: .1, foot: .2, pal: ['#2c3c74', '#5468a4', '#a8baea'] }] }, (q, top, w) => { for (let i = 0; i < 13; i++) { const a = 34 + i * (w - 68) / 13 + rnd(i + 40) * 40; pine(a, top(a, 0) + 6, 50 + rnd(i + 5) * 42); } }), o * .3, hz + 232, W);
}
