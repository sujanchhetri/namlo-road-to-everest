// The whole climb: a clear morning below, the Lhotse Face at dusk, stars over the South Col and sunrise on the summit.
import { clamp, lerp, T } from '../../config.js';
import { game } from '../../state.js';
import { x, view, poly, rect, ell, rnd } from '../canvas.js';
const { sin, floor } = Math;

// Along the climb, 0 to 1: sky from top to horizon, then the lit side, shaded side and haze of the mountains.
const SKY = [
  [0, ['#2b66b5', '#86bfe6', '#e9f3ee'], ['#ffffff', '#9db4d6', '#c9dcee']],
  [.42, ['#1f57a8', '#6fb0df', '#dcecf4'], ['#ffffff', '#94aed4', '#c4d9ee']],
  [.58, ['#3a3f86', '#c9708e', '#ffc58a'], ['#ffd9b8', '#80699c', '#e2a0a0']],
  [.7, ['#0c1236', '#1f2a5e', '#4a4f8a'], ['#8d9bd0', '#3a4274', '#4d5590']],
  [.84, ['#0f1a48', '#3f4f94', '#c98aa0'], ['#a9a6d6', '#474a80', '#8d84b4']],
  [1, ['#2f5cae', '#f0a48c', '#ffe3a4'], ['#fff0d0', '#a67f9e', '#f3bd9c']],
];
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, k) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], k)))})`; };
function tones(u) {
  const i = Math.max(1, SKY.findIndex(s => s[0] >= u)), [a, A, B] = SKY[i - 1], [b, C, D] = SKY[i], k = clamp((u - a) / (b - a), 0, 1);
  return { sky: A.map((c, n) => mix(c, C[n], k)), rock: B.map((c, n) => mix(c, D[n], k)) };
}
function mountain(c, b, w, h, k, [lit, shade, haze]) {
  const t = b - h, a = c + k;
  poly(shade, c - w, b, c - w * .55, b - h * .4, c - w * .36, b - h * .48, a, t, c + w * .3, b - h * .56, c + w * .48, b - h * .5, c + w, b);
  poly(lit, a, t, c + w * .3, b - h * .56, c + w * .48, b - h * .5, c + w, b, c + w * .34, b, c + w * .18, b - h * .3, c + w * .04, b - h * .52);
  poly(haze, c - w * .36, b - h * .48, a, t, c - w * .06, b - h * .54, c - w * .2, b - h * .26, c - w * .5, b - h * .3);
}
export function everest() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x, u = clamp((cam.x + W * .4) / (364 * T), 0, 1), { sky, rock } = tones(u);
  const high = clamp((u - .3) / .3, 0, 1);       // 0 in the valley, 1 above the clouds
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, sky[0]); g.addColorStop(.45, sky[1]); g.addColorStop(.74, sky[2]); rect(g, 0, 0, W, H);
  const hz = H * lerp(.66, .74, high);
  const night = clamp(1 - Math.abs(u - .74) / .16, 0, 1);
  if (night > 0) {
    for (let i = 0; i < 120; i++) { x.globalAlpha = night * (.35 + .65 * Math.abs(sin(t * .9 + i * 1.7))); ell('#fffbe8', rnd(i) * W, rnd(i + 200) * hz * .95, .7 + rnd(i + 50) * 1.3); }
    x.globalAlpha = night; ell('#fff6d822', W * .2, hz * .3, 46); ell('#fff6d8', W * .2, hz * .3, 19); x.globalAlpha = 1;
  }
  const dawn = clamp((u - .84) / .16, 0, 1), day = clamp(1 - u / .5, 0, 1);
  if (day > 0) { x.globalAlpha = day; for (const [r, c] of [[100, '#ffffff1c'], [60, '#ffffff33'], [26, '#fffbe6']]) ell(c, W * .16, hz - 230, r); x.globalAlpha = 1; }
  if (dawn > 0) for (const [r, c] of [[230, '#fff0c022'], [140, '#fff0c03a'], [78, '#fff0c066'], [36, '#fffbe6']]) ell(c, W * .8, hz + 20 - dawn * 46, r);
  for (let i = -1; i < 10; i++) mountain(i * 200 - o * .02, hz + 14, 176, lerp(96, 62, high) + rnd(i + 3) * 56, rnd(i + 7) * 30 - 15, rock);
  // Everest itself, growing as you come closer, until you are on it
  const near = clamp(1 - (u - .3) / .12, 0, 1);
  if (near > 0) {
    x.globalAlpha = near;
    const m = W * .62 - o * .012, b = hz + 18, k = 1 + u * 1.5, P = (...a) => a.map((v, i) => (i % 2 ? b - v * k : m + v * k));
    poly('#5b6a8e', ...P(-190, 0, -76, 176, -22, 240, 0, 262, 26, 230, 92, 152, 200, 0)); poly('#8494b4', ...P(0, 262, 26, 230, 92, 152, 200, 0, 40, 0, 14, 122));
    poly('#f4f8ff', ...P(0, 262, 26, 230, 46, 206, 22, 198, 30, 170, 8, 202)); poly('#f4f8ff', ...P(0, 262, -22, 240, -46, 208, -16, 216, -6, 192)); poly('#dfe8f6', ...P(-96, 142, -72, 174, -62, 130, -86, 94)); poly('#eef4fd', ...P(68, 160, 76, 170, 108, 120, 88, 110));
    poly('#a9b9d8', ...P(-300, 0, -196, 116, -130, 92, -56, 122, 26, 98, 116, 138, 178, 98, 310, 0)); poly('#f7faff', ...P(-196, 116, -130, 92, -56, 122, 26, 98, 116, 138, 178, 98, 120, 86, 96, 104, 40, 68, -10, 82, -56, 94, -120, 62, -170, 84));
    for (let i = 0; i < 6; i++) { x.globalAlpha = near * (.5 - i * .075); ell('#ffffff', m + (18 + i * 19) * k, b - (264 + i * 3) * k + sin(t * .8 + i) * 2, (15 + i * 4) * k, (4 + i * 1.2) * k); }
    x.globalAlpha = 1;
  }
  if (high < 1) {                                // valley ridges, dark with pine and then bare
    const ridge = (c, s, y, a, l) => { const f = v => y - sin(v / l) * a - sin(v / l * 2.3 + 1) * a * .4; x.fillStyle = c; x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W + 12; i += 12) x.lineTo(i, f(i + o * s)); x.lineTo(W + 12, H); x.fill(); };
    x.globalAlpha = 1 - high; ridge('#7f96b8', .1, hz + 14, 30, 140); ridge('#5d7f86', .18, hz + 44, 26, 104); ridge('#4a7560', .3, hz + 80, 22, 128); x.globalAlpha = 1;
  }
  if (high > 0) {                                // a sea of cloud below, with a few summits standing out of it
    const c = [rock[2], mix2(rock[2], rock[0], .5), rock[0]];
    for (let r = 0; r < 3; r++) {
      const y = hz + 24 + r * 40 + (1 - high) * (H - hz + 30), s = .05 + r * .06, gap = 120;
      if (r === 1) for (let i = floor(o * s / 640) - 1; i < (o * s + W) / 640 + 1; i++) mountain(i * 640 + 300 - o * s, y + 30, 120, 104 * high + 1, 10, rock);
      rect(c[r], 0, y + 14, W, H - y);
      for (let i = floor((o * s - t * 5) / gap) - 1; i < (o * s - t * 5 + W) / gap + 1; i++) { const q = i * gap - o * s + t * 5; ell(c[r], q, y + 18, 86 + rnd(i + r * 9) * 34, 22 + rnd(i + r) * 14); ell(c[r], q + 46, y + 8, 46, 20); }
    }
  }
}
function mix2(a, b, k) { const f = c => c.match(/\d+/g).map(Number), p = f(a), q = f(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], k)))})`; }
