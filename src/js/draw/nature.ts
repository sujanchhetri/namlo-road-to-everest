// Mountains, earth, clouds and leaves, painted once from noise and then reused as pictures.
import type { Box4, Colours, Ctx, Picture } from '../types.ts';
import { rnd } from './canvas.ts';
const { floor, max, min, abs, sin, cos, PI, sqrt } = Math, cache: Record<string, any> = {};
export type Layer = Picture & { res: number; foot?: string; under?: number; deep?: boolean };   // a wide picture that repeats, and what goes on below it
export type Crown = Picture & { ox: number; oy: number; w: number; h: number };
export type Peak = [middle: number, height: number, half: number];
export type Palette = [litSnow: string, snow: string, litRock: string, rock: string, haze: string];
type RangeShape = { w?: number; h?: number; res?: number; peaks: Peak[]; snow?: number; seed?: number; rough?: number; haze?: number; sun?: number; under?: number };
const once = <V>(key: string, make: () => V): V => (cache[key] ??= make());
let far: Record<string, any> = {}, place: string;                             // the big pictures of the distance, kept for one world only
export const keep = <V>(key: string, make: () => V): V => (far[key] ??= make());
export function at(name: string) { if (name !== place) { place = name; far = {}; } }
export const canvas = (w: number, h: number) => Object.assign(document.createElement('canvas'), { width: w, height: h });
export const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const rgb = (c: string) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));

export const TABLE = Float32Array.from({ length: 4096 }, (_, i) => rnd(i + .37));
const cell = (i: number, j: number) => TABLE[(i * 131 + j * 977 + (i ^ j) * 17) & 4095];
function noise(a: number, b: number, wrap?: number) {                     // smooth value noise, 0 to 1. wrap: how many cells until it repeats sideways
  const i = floor(a), j = floor(b), u = a - i, v = b - j, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v);
  const l = wrap ? ((i % wrap) + wrap) % wrap : i & 1023, r = wrap ? (l + 1) % wrap : (i + 1) & 1023, t = j & 1023, d = (j + 1) & 1023;
  const m = cell(l, t), n = cell(l, d);
  return (m + (cell(r, t) - m) * p) * (1 - q) + (n + (cell(r, d) - n) * p) * q;
}

// Draws a layer over and over from left to right. o: how far it has scrolled, y: its bottom edge.
export function tile(x: Ctx, layer: Layer, o: number, y: number, W: number, k = 1) {
  const lap = x.globalAlpha < 1 ? 0 : 1, w = layer.width / layer.res * k, h = layer.height / layer.res * k;
  for (let a = -(((o % w) + w) % w); a < W; a += w) {   // only the part that is on screen
    const l = max(0, a), r = min(W, a + w + lap); if (r - l < .05) continue;
    x.drawImage(layer, (l - a) / (w + lap) * layer.width, 0, (r - l) / (w + lap) * layer.width, layer.height, l, y - h, r - l, h);
  }
  if (layer.foot) { x.fillStyle = layer.foot; x.fillRect(0, y - lap, W, layer.deep ? 900 : layer.under ?? 30); }   // nothing shows between a range and the hills before it
}

// A range of rock and snow. peaks: [middle, height, half width]. pal: [lit snow, shaded snow, lit rock, shaded rock, haze].
export function range(key: string, { w = 1300, h = 280, res = 1, peaks, snow = .35, seed = 1, rough = 9, haze = .75, sun = 1, under }: RangeShape, pal: Palette): Layer {
  const form = keep('form:' + key, () => {
    const W = w * res, H = h * res, light = new Uint8Array(W * H), white = new Uint8Array(W * H), alpha = new Uint8Array(W * H), tall = max(...peaks.map(p => p[1]));
    for (let i = 0; i < W; i++) {
      const a = i / res; let top = 0, own = peaks[0], off = 0, low = -1, other = peaks[0], away = 0;
      for (const p of peaks) for (const s of [-w, 0, w]) {
        const d = a - p[0] - s, v = p[1] * (1 - (abs(d) / p[2]) ** .86);
        if (v > top) { low = top; other = own; away = off; top = v; own = p; off = d; } else if (v > low) { low = v; other = p; away = d; }
      }
      const share = low > 0 ? .5 * (1 - min(1, (top - low) / 34)) : 0;               // neighbours melt into each other in the valley between them
      const jag = (noise(a / 26, seed, floor(w / 26)) - .5) * rough * 2 + (noise(a / 9, seed + 9, floor(w / 9)) - .5) * rough;
      const line = top + jag * min(1, (own[1] - top) / 16 + .15);
      for (let j = 0; j < H; j++) {
        const up = h - j / res; if (up > line + 1) continue;
        const n = j * W + i, grain = noise(a / 3.2, up / 5) - .5;
        const face = (own: Peak, off: number): [side: number, spur: number, fine: number] => {
          const down = own[1] - up + 14, turn = off / (down * .62 + 10), wob = (noise(up / 24 + own[0], seed + 3) - .5) * .9, r = turn * 3.1 + wob, r2 = turn * 7.3 + wob * 2.2 + own[0];   // spurs run down from the summit
          return [turn + wob * .22, noise(r * 1.7 + own[0], down / 90 + seed) - noise(r * 1.7 + own[0] + .34, down / 90 + seed), noise(r2 * 1.5, down / 34) - noise(r2 * 1.5 + .4, down / 34)];
        };
        let [side, spur, fine] = face(own, off);
        if (share > .01) { const q = face(other, away); side += (q[0] - side) * share; spur += (q[1] - spur) * share; fine += (q[2] - fine) * share; }
        light[n] = 255 * clamp(.5 + sun * (clamp(abs(side) * 3) * (side > 0 ? .3 : -.3) - spur * .85 - fine * .5) + grain * .13);
        white[n] = 255 * clamp((up / tall - snow + (noise(a / 13, up / 9 + 40) - .5) * .5 - abs(fine) * .9 + spur * .3) * 5);
        alpha[n] = 255 * clamp(line - up + .5);
      }
    }
    return { W, H, light, white, alpha };
  });
  return keep(`${key}:${pal}`, () => {
    const { W, H, light, white, alpha } = form, c = canvas(W, H) as Layer, g = c.getContext('2d')!, d = g.createImageData(W, H), [sl, ss, rl, rs, hz] = pal.map(rgb);
    const foot = [0, 1, 2].map(k => rs[k] + (hz[k] - rs[k]) * haze);
    for (let n = 0, j = 0; j < H; j++) {
      const low = clamp((j / H - .84) / .14), fog = haze * clamp(j / H * 1.12 - .12) ** 1.5;
      for (let i = 0; i < W; i++, n++) {
        if (!alpha[n]) continue;
        const l = light[n] / 255, s = white[n] / 255;
        for (let k = 0; k < 3; k++) { const snowy = ss[k] + (sl[k] - ss[k]) * l, rocky = rs[k] + (rl[k] - rs[k]) * l, m = rocky + (snowy - rocky) * s, v = m + (hz[k] - m) * fog; d.data[n * 4 + k] = v + (foot[k] - v) * low; }
        d.data[n * 4 + 3] = alpha[n];
      }
    }
    g.putImageData(d, 0, 0); c.res = res; c.under = under; c.foot = shade(pal[3], pal[4], haze); return c;
  });
}

const shade = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k))})`; };
// Earth with bedded stones, as a repeating pattern. ground: the look.ground colours of a level.
export function earth(x: Ctx, ground: string[]) {
  const c = once('earth:' + ground, () => {
    const S = 640, half = S / 2, pic = canvas(S, S), g = pic.getContext('2d')!, d = g.createImageData(S, S), p = ground.map(rgb), P = 20;
    for (let n = 0, j = 0; j < S; j++) for (let i = 0; i < S; i++, n += 4) {
      const a = i / S * P, wrapY = (b: number) => b % P, u = noise(a, wrapY(j / S * P), P), lit = noise(a * 3, wrapY(j / S * P) * 3, P * 3) - noise(a * 3 + .5, wrapY(j / S * P) * 3 + .5, P * 3), grit = TABLE[(i * 7 + j * 1531) & 4095] - .5;
      const t = clamp(u * 1.15 + sin(j / S * PI * 2 * 5 + u * 5) * .12), q = t * 3, k = min(2, floor(q)), f = q - k;
      for (let m = 0; m < 3; m++) d.data[n + m] = (p[0][m] * .45 + (p[k + 1][m] + (p[k + 2][m] - p[k + 1][m]) * f) * .55) * (1 + lit * .34) + grit * 13;
      d.data[n + 3] = 255;
    }
    g.putImageData(d, 0, 0);
    for (let i = 0; i < 46; i++) {               // stones, lit from above
      const a = 30 + rnd(i) * (S - 60), b = 30 + rnd(i + 90) * (S - 60), r = 7 + rnd(i + 30) ** 2 * 30, s = r * (.5 + rnd(i + 8) * .25), z = (rnd(i + 5) - .5) * .7, e = g.createLinearGradient(a, b - s, a, b + s), col = ground[1 + i % 4];
      e.addColorStop(0, shade(col, '#fff2dc', .3)); e.addColorStop(.5, col); e.addColorStop(1, shade(col, '#1a0f1c', .5));
      g.fillStyle = shade(ground[0], '#120a14', .5); g.beginPath(); g.ellipse(a, b + 3, r * 1.05, s * 1.08, z, 0, PI * 2); g.fill(); g.fillStyle = e; g.beginPath(); g.ellipse(a, b, r, s, z, 0, PI * 2); g.fill();
    }
    return pic;
  });
  return once('pattern:' + ground, () => { const p = x.createPattern(c, 'repeat')!; p.setTransform(new DOMMatrix().scale(.5)); return p; });
}

// A crown of leaves as a picture, light on top. parts: [x, y, width, height] of each clump. pal: [dark, middle, light], flower: a colour or none.
export function crown(key: string, parts: Box4[], pal: Colours, flower?: string): Crown {
  return once('crown:' + key, () => {
    const res = 2, l = min(...parts.map(p => p[0] - p[2])) - 10, r = max(...parts.map(p => p[0] + p[2])) + 10, t = min(...parts.map(p => p[1] - p[3])) - 10, b = max(...parts.map(p => p[1] + p[3])) + 10;
    const c = canvas((r - l) * res, (b - t) * res), g = c.getContext('2d')!; g.scale(res, res); g.translate(-l, -t); let k = 7;
    const leaf = (col: string, a: number, q: number, s: number) => { g.fillStyle = col; g.beginPath(); g.ellipse(a, q, s, s * .6, rnd(k++) * PI, 0, PI * 2); g.fill(); };
    for (const layer of [0, 1, 2]) for (const [a, q, w, h] of parts) for (let i = 0; i < w * h / (layer ? 11 : 7); i++) {
      const u = rnd(k++) * PI * 2, v = sqrt(rnd(k++)), da = cos(u) * v, dq = sin(u) * v, up = clamp(.55 - dq * .5 + da * .16);
      if (layer && rnd(k++) > up + (layer === 1 ? .25 : -.2)) continue;
      leaf(layer ? shade(pal[layer - 1], pal[layer], up * (.55 + rnd(k++) * .5)) : shade(pal[0], '#0d1420', rnd(k++) * .35), a + da * w, q + dq * h, 2.4 + rnd(k++) * 2.6);
    }
    if (flower) for (const [a, q, w, h] of parts) for (let i = 0; i < w * h / 42; i++) { const u = rnd(k++) * PI * 2, v = sqrt(rnd(k++)); leaf(shade(flower, '#3a0a1c', .35), a + cos(u) * v * w, q + sin(u) * v * h + 1, 3.6); leaf(shade(flower, '#fff0e0', rnd(k++) * .4), a + cos(u) * v * w, q + sin(u) * v * h, 3); }
    Object.assign(c, { ox: l, oy: t, w: r - l, h: b - t }); return c as Crown;
  });
}
export function leaves(x: Ctx, c: Crown, sway = 0) { x.save(); x.transform(1, 0, -sway, 1, 0, 0); x.drawImage(c, c.ox, c.oy, c.w, c.h); x.restore(); }

export function sun(x: Ctx, a: number, b: number, r: number, inner: string, outer: string, reach = 5.5) { // a disc in a soft glow. outer: a six-digit colour
  const g = x.createRadialGradient(a, b, r * .5, a, b, r * reach); g.addColorStop(0, outer + 'cc'); g.addColorStop(.2, outer + '66'); g.addColorStop(.5, outer + '22'); g.addColorStop(1, outer + '00');
  x.fillStyle = g; x.fillRect(a - r * reach, b - r * reach, r * reach * 2, r * reach * 2); x.fillStyle = inner; x.beginPath(); x.arc(a, b, r, 0, PI * 2); x.fill();
}
let halo: Picture | undefined;
export function glow(x: Ctx, a: number, b: number, w: number, h: number, k: number) {         // warm light lying over the hills below a low sun
  halo ??= (() => { const c = canvas(64, 64), g = c.getContext('2d')!, e = g.createRadialGradient(32, 32, 0, 32, 32, 32); e.addColorStop(0, '#ffe9b8'); e.addColorStop(.4, '#ffe0a870'); e.addColorStop(1, '#ffd89800'); g.fillStyle = e; g.fillRect(0, 0, 64, 64); return c; })();
  x.globalAlpha = k; x.drawImage(halo, a - w, b - h, w * 2, h * 2); x.globalAlpha = 1;
}
export const cloud = (i: number, light: string, under: string) => once(`cloud:${i}:${light}`, () => {
  const c = canvas(420, 150) as Layer, g = c.getContext('2d')!; c.res = 1;
  for (let k = 0; k < 46; k++) {
    const u = rnd(k + i * 60) * 2 - 1, a = 210 + u * 150, b = 96 - (1 - u * u) * 46 * rnd(k + 9 + i * 60), r = 16 + (1 - abs(u)) * 34 * rnd(k + 30 + i * 60), e = g.createRadialGradient(a + r * .1, b - r * .25, 0, a, b, r);
    const col = shade(under, light, clamp((108 - b) / 52)).slice(4, -1); e.addColorStop(0, `rgba(${col},.5)`); e.addColorStop(1, `rgba(${col},0)`); g.fillStyle = e; g.fillRect(a - r, b - r, r * 2, r * 2);
  }
  return c;
});
export function clouds(x: Ctx, t: number, o: number, y: number, W: number, light: string, under: string, spread = 90) {
  for (let i = 0; i < 6; i++) { const m = W + 700, a = (((i * m / 6 + rnd(i) * 90 - o * .045 + t * 5) % m) + m) % m - 420, k = .45 + rnd(i + 3) * .5; x.drawImage(cloud(i % 3, light, under), a, y - rnd(i + 5) * spread - 100 * k, 420 * k, 150 * k); }
}
