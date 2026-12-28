// The whole climb: a clear morning below, the Lhotse Face at dusk, stars over the South Col and sunrise on the summit.
import type { Colours, Ctx, Pt } from '../../types.ts';
import { clamp, lerp, T } from '../../config.ts';
import { game } from '../../state.ts';
import { x, view, rect, ell, rnd } from '../canvas.ts';
import type { Layer, Palette } from '../nature.ts';
import { at, keep, canvas, range, tile, sun } from '../nature.ts';
import type { Top } from '../land.ts';
import { hills, strip } from '../land.ts';
const { sin } = Math;
const DAY: Palette = ['#ffffff', '#9fb4d8', '#8e94a8', '#424c70', '#c4d6ea'];

// Along the climb, 0 to 1: sky from top to horizon, then the lit side, shaded side and haze of the mountains.
const SKY: [u: number, sky: Colours, peaks: Colours][] = [
  [0, ['#2b66b5', '#86bfe6', '#e9f3ee'], ['#ffffff', '#9db4d6', '#c9dcee']],
  [.42, ['#1f57a8', '#6fb0df', '#dcecf4'], ['#ffffff', '#94aed4', '#c4d9ee']],
  [.58, ['#3a3f86', '#c9708e', '#ffc58a'], ['#ffd9b8', '#80699c', '#e2a0a0']],
  [.7, ['#0c1236', '#1f2a5e', '#4a4f8a'], ['#8d9bd0', '#3a4274', '#4d5590']],
  [.84, ['#0f1a48', '#3f4f94', '#c98aa0'], ['#a9a6d6', '#474a80', '#8d84b4']],
  [1, ['#2f5cae', '#f0a48c', '#ffe3a4'], ['#fff0d0', '#a67f9e', '#f3bd9c']],
];
const hex = (c: string) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], k)))})`; };
function tones(u: number) {
  const i = Math.max(1, SKY.findIndex(s => s[0] >= u)), [a, A] = SKY[i - 1], [b, C] = SKY[i], k = clamp((u - a) / (b - a), 0, 1);
  return A.map((c, n) => mix(c, C[n], k));
}
// The same range by day, dusk, night and dawn, blended along the climb.
const HOURS: [u: number, pal: Palette][] = [[0, DAY], [.42, DAY], [.58, ['#ffdcbc', '#85709e', '#c98a80', '#4c4370', '#d99a9c']], [.7, ['#9aa8d8', '#4a5590', '#5a6496', '#232b58', '#3f4a84']], [.84, ['#b9b4de', '#565a94', '#7a70a0', '#2c3266', '#9a7fa8']], [1, ['#fff3d8', '#b08aa4', '#d8a088', '#6a5880', '#f3bd9c']]];
// The two pictures are mixed on a spare one, only when the light has moved by a fiftieth, so each frame draws a single layer.
function blend(name: string, u: number, make: (pal: Palette, i: number) => Layer): Layer {
  const i = Math.max(1, HOURS.findIndex(h => h[0] >= u)), [a, A] = HOURS[i - 1], [b, B] = HOURS[i], k = Math.round(clamp((u - a) / (b - a), 0, 1) * 50) / 50;
  if (A === B || k === 0) return make(A, i - 1); if (k === 1) return make(B, i);
  const p = make(A, i - 1), q = make(B, i), m = keep('mix:' + name, () => canvas(p.width, p.height) as Layer & { step?: number }), step = i + k;
  if (m.step === step) return m;
  const g = m.getContext('2d')!, f = (c: string) => c.match(/\d+/g)!.map(Number); g.globalCompositeOperation = 'copy'; g.globalAlpha = 1 - k; g.drawImage(p, 0, 0); g.globalCompositeOperation = 'lighter'; g.globalAlpha = k; g.drawImage(q, 0, 0);
  const n = p.foot && f(q.foot!); return Object.assign(m, { step, res: p.res, deep: p.deep, under: p.under, foot: n && `rgb(${f(p.foot!).map((v, c) => Math.round(lerp(v, n[c], k)))})` });
}
export function massif(m: number, b: number, k: number, t: number) {             // Everest behind the Nuptse and Lhotse ridge, with snow blowing off the top
  const top = range('sagarmatha', { w: 560, h: 290, res: 1.5, peaks: [[280, 268, 235], [130, 120, 130]], snow: .5, seed: 21, rough: 7, haze: .35 }, DAY), wall = range('nuptse', { w: 760, h: 180, res: 1.5, peaks: [[190, 128, 200], [300, 118, 130], [390, 150, 170], [500, 132, 150], [600, 112, 190]], snow: .18, seed: 17, rough: 8, haze: .7 }, DAY);
  x.drawImage(top, m - 280 * k, b - 290 * k, 560 * k, 290 * k); const was = x.globalAlpha;
  for (let i = 0; i < 9; i++) { x.globalAlpha = was * (.34 - i * .034); ell('#ffffff', m + (14 + i * 16) * k, b - (270 + i * 2.4) * k + sin(t * .8 + i) * 2, (15 + i * 5) * k, (3.4 + i * 1.3) * k); } x.globalAlpha = was;
  x.drawImage(wall, m - 390 * k, b - 180 * k, 760 * k, 180 * k);
}
export function everest() {
  at('everest');
  const { W, H } = view, { cam, clock: t } = game, o = cam.x, { finish, look: { hours } } = game.level.data, along = clamp((cam.x + W * .4) / ((hours ? finish : 364) * T), 0, 1), u = hours ? lerp((hours as Pt)[0], (hours as Pt)[1], along) : along, sky = tones(u);
  const high = clamp((u - .3) / .3, 0, 1);       // 0 in the valley, 1 above the clouds
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, sky[0]); g.addColorStop(.45, sky[1]); g.addColorStop(.74, sky[2]);
  const hz = H * lerp(.66, .74, high);
  rect(g, 0, 0, W, high > 0 && high < 1 ? H : hz + 104);   // hills or clouds cover the rest
  const night = clamp(1 - Math.abs(u - .74) / .16, 0, 1);
  if (night > 0) {
    for (let i = 0; i < 120; i++) { x.globalAlpha = night * (.35 + .65 * Math.abs(sin(t * .9 + i * 1.7))); ell('#fffbe8', rnd(i) * W, rnd(i + 200) * hz * .95, .7 + rnd(i + 50) * 1.3); }
    x.globalAlpha = night; ell('#fff6d822', W * .2, hz * .3, 46); ell('#fff6d8', W * .2, hz * .3, 19); x.globalAlpha = 1;
  }
  const dawn = clamp((u - .84) / .16, 0, 1), day = clamp(1 - u / .5, 0, 1);
  if (day > 0) { x.globalAlpha = day; sun(x, W * .16, hz - 230, 24, '#fffbe6', '#e8f4ff', 6); x.globalAlpha = 1; }
  if (dawn > 0) sun(x, W * .8, hz + 20 - dawn * 46, 34, '#fffbe6', '#ffe6a8', 7);
  tile(x, blend('khumbu', u, pal => range('khumbu', { h: 200, peaks: [[100, 140, 180], [290, 104, 150], [470, 156, 190], [660, 118, 150], [830, 144, 180], [1010, 110, 150], [1170, 150, 180]], snow: .2, seed: 9, under: 60 }, pal)), o * .02, hz + 24, W, lerp(1, .72, high));
  // Everest itself, growing as you come closer, until you are on it
  const near = clamp(1 - (u - .3) / .12, 0, 1);
  if (near > 0) {
    x.globalAlpha = near;
    massif(W * .62 - o * .012, hz + 26, 1 + u * 1.5, t);
    x.globalAlpha = 1;
  }
  if (high < 1) {                                // valley ridges, dark with pine and then bare
    x.globalAlpha = 1 - high;
    tile(x, hills('kh1', { h: 126, sun: -1, haze: '#aec6dc', rows: [{ y: 50, s: 30, k: 2, size: 9, kind: 'rock', fog: .54, foot: .3, pal: ['#4c5c80', '#8292ae', '#c8d0da'], alt: ['#9ab2d4', '#d2e0ee', '#ffffff'], patch: .5 }, { y: 92, s: 24, n: 5, k: 7, size: 5, kind: 'pine', fog: .4, foot: .36, pal: ['#3a5670', '#64849a', '#b8c8cc'] }] }), o * .1, hz + 82, W);
    tile(x, hills('kh2', { h: 128, sun: -1, haze: '#96b2c0', rows: [{ y: 48, s: 24, n: 3, k: 5, size: 10, kind: 'rock', fog: .24, foot: .34, pal: ['#4a5264', '#7c8088', '#bcb8a8'], alt: ['#a4b8d2', '#d6e2ec', '#ffffff'], patch: .4 }] }, glacier), o * .18, hz + 116, W);
    if (high < .7) tile(x, hills('kh3', { h: 180, sun: -1, haze: '#8c9ca0', deep: true, rows: [{ y: 56, s: 18, n: 3, k: 8, size: 11, kind: 'rock', fog: .08, foot: .26, gap: 80, pal: ['#444a50', '#74766e', '#b0a888'], alt: ['#3c5c44', '#66804e', '#a0a860'], patch: .42 }, { y: 120, s: 12, k: 3, size: 9, fog: .12, foot: .2, pal: ['#2c4a42', '#527058', '#929c6c'] }] }), o * .3, hz + 208, W); x.globalAlpha = 1;
  }
  if (high > 0) {                                // a sea of cloud below, with a few summits standing out of it
    for (let r = 0; r < 3; r++) {
      const y = hz + 24 + r * 40 + (1 - high) ** 2 * (H - hz + 30), s = .05 + r * .06; if (y - 30 > H) continue;
      if (r === 1) tile(x, blend('islands', u, pal => range('islands', { w: 1280, h: 150, res: 1.5, peaks: [[300, 128, 120], [880, 96, 110]], snow: .1, seed: 31 }, pal)), o * s, y + 48 + (1 - high) * 60, W);
      tile(x, blend('sea' + r, u, (_, i) => billows(r, i)), o * s - t * (3 + r * 2), y + 74, W);
    }
  }
}
function glacier(g: Ctx, top: Top, w: number) {                    // the Khumbu glacier, creeping down between its moraines
  const low = [0, 1, 2].map(k => { let m = 0; for (let a = w * k / 3 + 70; a < w * (k + 1) / 3 - 70; a += 9) if (!m || top(a, 0) > top(m, 0)) m = a; return m; });
  g.globalCompositeOperation = 'source-atop';      // only on the slope, never above it
  for (const m of low) {
    const y0 = top(m, 0) - 8, y1 = 150, half = (v: number) => 13 + v * 46, mid = (v: number) => m + sin(v * 3.4) * 34, side = (k: number) => { for (let i = 0; i <= 14; i++) { const v = k > 0 ? i / 14 : 1 - i / 14; g.lineTo(mid(v) + (half(v) + rnd(i * 3 + k + m) * 6) * k, lerp(y0, y1, v)); } };
    const e = g.createLinearGradient(0, y0, 0, y1); e.addColorStop(0, '#dde9f2'); e.addColorStop(.3, '#d2e1ec'); e.addColorStop(.75, '#a9c4d6'); e.addColorStop(1, '#8fa8b800'); g.fillStyle = e; g.beginPath(); side(1); side(-1); g.fill();
    for (const [k, c] of [[-.45, '#6f7c8a55'], [.2, '#6f7c8a66'], [.6, '#ffffff66']] as const) { g.strokeStyle = c; g.lineWidth = 2.4; g.beginPath(); for (let i = 2; i < 13; i++) g.lineTo(mid(i / 14) + half(i / 14) * k, lerp(y0, y1, i / 14)); g.stroke(); }
    for (let i = 0; i < 26; i++) { const v = .2 + rnd(i + m) * .65, a = mid(v) + (rnd(i + 40) - .5) * 1.7 * half(v), b = lerp(y0, y1, v); g.strokeStyle = i % 2 ? '#5f8cae88' : '#ffffffaa'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(a - 5 - v * 4, b + 1.6); g.lineTo(a, b); g.lineTo(a + 4 + v * 4, b + 1); g.stroke(); }
  }
}
function billows(r: number, i: number) {                         // one bank of the sea of cloud at one hour of the climb
  const [lit, , haze] = SKY[i][2], body = mix(haze, lit, r / 2 * .8), top = mix(haze, lit, .45 + r * .27), W = 1100;
  const c = strip(`sea${r}:${i}`, W, 100, .75, g => {
    const under = mix(haze, SKY[i][2][1], .22 - r * .05);
    for (let k = 0; k < 70; k++) {
      const row = k / 70, b = 34 + row * 36 + sin(k * 2.4) * 5, a = rnd(k + r * 90) * W, q = 26 + rnd(k + 30 + r * 90) * 40;
      for (const s of [-W, 0, W]) { if (a + s < -90 || a + s > W + 90) continue; const e = g.createRadialGradient(a + s - q * .15, b - q * .1, q * .1, a + s, b + q * .25, q); e.addColorStop(0, k % 3 ? body : top); e.addColorStop(.4, body); e.addColorStop(1, (k % 2 ? under : body).replace(')', ',0)').replace('rgb', 'rgba')); g.save(); g.translate(0, b); g.scale(1, .52); g.translate(0, -b); g.fillStyle = e; g.fillRect(a + s - q, b - q, q * 2, q * 2.4); g.restore(); }
    }
    const f = g.createLinearGradient(0, 52, 0, 90); f.addColorStop(0, body.replace(')', ',0)').replace('rgb', 'rgba')); f.addColorStop(1, body); g.fillStyle = f; g.fillRect(0, 52, W, 48);
  }, body);
  if (r < 2) { c.deep = false; c.under = 42; } return c;       // the next bank hides the rest
}
