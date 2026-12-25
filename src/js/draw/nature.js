// Mountains, wooded hills, earth and leaves, painted once from noise and then reused as pictures.
import { rnd } from './canvas.js';
const { floor, max, min, abs, sin, cos, PI, sqrt } = Math, cache = {};
const once = (key, make) => (cache[key] ??= make());
const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const clamp = v => (v < 0 ? 0 : v > 1 ? 1 : v), rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));

const TABLE = Float32Array.from({ length: 4096 }, (_, i) => rnd(i + .37));
const cell = (i, j) => TABLE[(i * 131 + j * 977 + (i ^ j) * 17) & 4095];
function noise(a, b, wrap) {                     // smooth value noise, 0 to 1. wrap: how many cells until it repeats sideways
  const i = floor(a), j = floor(b), u = a - i, v = b - j, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v);
  const l = wrap ? ((i % wrap) + wrap) % wrap : i & 1023, r = wrap ? (l + 1) % wrap : (i + 1) & 1023, t = j & 1023, d = (j + 1) & 1023;
  const m = cell(l, t), n = cell(l, d);
  return (m + (cell(r, t) - m) * p) * (1 - q) + (n + (cell(r, d) - n) * p) * q;
}

// Draws a layer over and over from left to right. o: how far it has scrolled, y: its bottom edge.
export function tile(x, layer, o, y, W, k = 1) {
  const w = layer.width / layer.res * k, h = layer.height / layer.res * k;
  for (let a = -(((o % w) + w) % w); a < W; a += w) {   // only the part that is on screen
    const l = max(0, a), r = min(W, a + w + 1); if (r - l < 1) continue;
    x.drawImage(layer, (l - a) / (w + 1) * layer.width, 0, (r - l) / (w + 1) * layer.width, layer.height, l, y - h, r - l, h);
  }
  if (layer.foot) { x.fillStyle = layer.foot; x.fillRect(0, y - 1, W, 60); }   // nothing shows between a range and the hills before it
}

// A range of rock and snow. peaks: [middle, height, half width]. pal: [lit snow, shaded snow, lit rock, shaded rock, haze].
export function range(key, { w = 1300, h = 280, res = 1, peaks, snow = .35, seed = 1, rough = 9, haze = .75, sun = 1 }, pal) {
  const form = once('form:' + key, () => {
    const W = w * res, H = h * res, light = new Uint8Array(W * H), white = new Uint8Array(W * H), alpha = new Uint8Array(W * H);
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
        const face = (own, off) => {
          const down = own[1] - up + 14, turn = off / (down * .62 + 10), wob = (noise(up / 24 + own[0], seed + 3) - .5) * .9, r = turn * 3.1 + wob, r2 = turn * 7.3 + wob * 2.2 + own[0];   // spurs run down from the summit
          return [turn + wob * .22, noise(r * 1.7 + own[0], down / 90 + seed) - noise(r * 1.7 + own[0] + .34, down / 90 + seed), noise(r2 * 1.5, down / 34) - noise(r2 * 1.5 + .4, down / 34)];
        };
        let [side, spur, fine] = face(own, off);
        if (share > .01) { const q = face(other, away); side += (q[0] - side) * share; spur += (q[1] - spur) * share; fine += (q[2] - fine) * share; }
        light[n] = 255 * clamp(.5 + sun * (clamp(abs(side) * 3) * (side > 0 ? .3 : -.3) - spur * .85 - fine * .5) + grain * .13);
        white[n] = 255 * clamp((up / max(...peaks.map(p => p[1])) - snow + (noise(a / 13, up / 9 + 40) - .5) * .5 - abs(fine) * .9 + spur * .3) * 5);
        alpha[n] = 255 * clamp(line - up + .5);
      }
    }
    return { W, H, light, white, alpha };
  });
  return once(`${key}:${pal}`, () => {
    const { W, H, light, white, alpha } = form, c = canvas(W, H), g = c.getContext('2d'), d = g.createImageData(W, H), [sl, ss, rl, rs, hz] = pal.map(rgb);
    for (let n = 0, j = 0; j < H; j++) {
      const fog = haze * clamp(j / H * 1.12 - .12) ** 1.5;
      for (let i = 0; i < W; i++, n++) {
        if (!alpha[n]) continue;
        const l = light[n] / 255, s = white[n] / 255;
        for (let k = 0; k < 3; k++) { const snowy = ss[k] + (sl[k] - ss[k]) * l, rocky = rs[k] + (rl[k] - rs[k]) * l, v = rocky + (snowy - rocky) * s; d.data[n * 4 + k] = v + (hz[k] - v) * fog; }
        d.data[n * 4 + 3] = alpha[n];
      }
    }
    g.putImageData(d, 0, 0); c.res = res; c.foot = shade(pal[3], pal[4], haze); return c;
  });
}

const shade = (a, b, k) => { const p = rgb(a), q = rgb(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k))})`; };
// Hills under trees, or under rows of tea. pal: [dark, middle, light, haze]. size: how big one crown is.
export function woods(key, { w = 1200, h = 170, swell = 34, size = 9, seed = 1, haze = .5, rows = false, palms = 0 }, pal) {
  return once(`wood:${key}`, () => {
    const res = 1.5, c = canvas(w * res, h * res), g = c.getContext('2d'), [dark, mid, light, hz] = pal; c.res = res; g.scale(res, res);
    const n1 = Math.round(w / 260), top = a => h - 40 - swell - size * 2 + sin(a / w * 2 * PI * n1 + seed) * swell * .7 + sin(a / w * 2 * PI * (n1 * 2 + 1) + seed * 2) * swell * .35;
    g.fillStyle = shade(dark, hz, haze * .4); g.beginPath(); g.moveTo(0, h); for (let a = 0; a <= w; a += 4) g.lineTo(a, top(a) + size * .5); g.lineTo(w, h); g.fill();
    const blob = (col, a, b, r, s) => { g.fillStyle = col; for (const o of [0, -w, w]) if (a + o > -r * 2 && a + o < w + r * 2) { g.beginPath(); g.ellipse(a + o, b, r, s, 0, 0, PI * 2); g.fill(); } };
    let k = seed * 991;
    for (let dy = 0; dy < h; dy += size * (rows ? 1.05 : .8)) {
      const far = clamp(dy / (h * .8)), fog = haze * (1 - far * .75) * (rows ? .8 : 1), step = size * (rows ? .62 : .95);
      for (let a = 0; a < w; a += step) {
        const q = a + (rows ? 0 : (rnd(k++) - .5) * size), b = top(q) + dy + (rows ? sin(q / 60 + dy) * 1.6 : (rnd(k++) - .5) * size * .7), r = size * (rows ? .52 : .6 + rnd(k++) * .5), v = rnd(k++) * .35;
        if (b > h + size) continue;
        blob(shade(shade(dark, mid, v), hz, fog), q, b + r * .35, r, r * (rows ? .75 : .95));
        blob(shade(shade(mid, light, v), hz, fog), q + r * .22, b - r * .1, r * .72, r * (rows ? .4 : .62));
        blob(shade(shade(mid, light, .6 + v), hz, fog), q + r * .34, b - r * .34, r * .36, r * .26);
      }
    }
    return c;
  });
}

// Earth with bedded stones, as a repeating pattern. ground: the look.ground colours of a level.
export function earth(x, ground) {
  const c = once('earth:' + ground, () => {
    const S = 640, half = S / 2, pic = canvas(S, S), g = pic.getContext('2d'), d = g.createImageData(S, S), p = ground.map(rgb), P = 20;
    for (let n = 0, j = 0; j < S; j++) for (let i = 0; i < S; i++, n += 4) {
      const a = i / S * P, wrapY = b => b % P, u = noise(a, wrapY(j / S * P), P), lit = noise(a * 3, wrapY(j / S * P) * 3, P * 3) - noise(a * 3 + .5, wrapY(j / S * P) * 3 + .5, P * 3), grit = TABLE[(i * 7 + j * 1531) & 4095] - .5;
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
  return once('pattern:' + ground, () => { const p = x.createPattern(c, 'repeat'); p.setTransform(new DOMMatrix().scale(.5)); return p; });
}

// A crown of leaves as a picture, light on top. parts: [x, y, width, height] of each clump. pal: [dark, middle, light], flower: a colour or none.
export function crown(key, parts, pal, flower) {
  return once('crown:' + key, () => {
    const res = 2, l = min(...parts.map(p => p[0] - p[2])) - 10, r = max(...parts.map(p => p[0] + p[2])) + 10, t = min(...parts.map(p => p[1] - p[3])) - 10, b = max(...parts.map(p => p[1] + p[3])) + 10;
    const c = canvas((r - l) * res, (b - t) * res), g = c.getContext('2d'); g.scale(res, res); g.translate(-l, -t); let k = 7;
    const leaf = (col, a, q, s) => { g.fillStyle = col; g.beginPath(); g.ellipse(a, q, s, s * .6, rnd(k++) * PI, 0, PI * 2); g.fill(); };
    for (const layer of [0, 1, 2]) for (const [a, q, w, h] of parts) for (let i = 0; i < w * h / (layer ? 11 : 7); i++) {
      const u = rnd(k++) * PI * 2, v = sqrt(rnd(k++)), da = cos(u) * v, dq = sin(u) * v, up = clamp(.55 - dq * .5 + da * .16);
      if (layer && rnd(k++) > up + (layer === 1 ? .25 : -.2)) continue;
      leaf(layer ? shade(pal[layer - 1], pal[layer], up * (.55 + rnd(k++) * .5)) : shade(pal[0], '#0d1420', rnd(k++) * .35), a + da * w, q + dq * h, 2.4 + rnd(k++) * 2.6);
    }
    if (flower) for (const [a, q, w, h] of parts) for (let i = 0; i < w * h / 42; i++) { const u = rnd(k++) * PI * 2, v = sqrt(rnd(k++)); leaf(shade(flower, '#3a0a1c', .35), a + cos(u) * v * w, q + sin(u) * v * h + 1, 3.6); leaf(shade(flower, '#fff0e0', rnd(k++) * .4), a + cos(u) * v * w, q + sin(u) * v * h, 3); }
    Object.assign(c, { ox: l, oy: t, w: r - l, h: b - t }); return c;
  });
}
export function leaves(x, c, sway = 0) { x.save(); x.transform(1, 0, -sway, 1, 0, 0); x.drawImage(c, c.ox, c.oy, c.w, c.h); x.restore(); }

export function sun(x, a, b, r, inner, outer, reach = 5.5) { // a disc in a soft glow. outer: a six-digit colour
  const g = x.createRadialGradient(a, b, r * .5, a, b, r * reach); g.addColorStop(0, outer + 'cc'); g.addColorStop(.2, outer + '66'); g.addColorStop(.5, outer + '22'); g.addColorStop(1, outer + '00');
  x.fillStyle = g; x.fillRect(a - r * reach, b - r * reach, r * reach * 2, r * reach * 2); x.fillStyle = inner; x.beginPath(); x.arc(a, b, r, 0, PI * 2); x.fill();
}
export const cloud = (i, light, under) => once(`cloud:${i}:${light}`, () => {
  const c = canvas(420, 150), g = c.getContext('2d'); c.res = 1;
  for (let k = 0; k < 46; k++) {
    const u = rnd(k + i * 60) * 2 - 1, a = 210 + u * 150, b = 96 - (1 - u * u) * 46 * rnd(k + 9 + i * 60), r = 16 + (1 - abs(u)) * 34 * rnd(k + 30 + i * 60), e = g.createRadialGradient(a + r * .1, b - r * .25, 0, a, b, r);
    const col = shade(under, light, clamp((108 - b) / 52)).slice(4, -1); e.addColorStop(0, `rgba(${col},.5)`); e.addColorStop(1, `rgba(${col},0)`); g.fillStyle = e; g.fillRect(a - r, b - r, r * 2, r * 2);
  }
  return c;
});
export function clouds(x, t, o, y, W, light, under, spread = 90) {
  for (let i = 0; i < 6; i++) { const m = W + 700, a = (((i * m / 6 + rnd(i) * 90 - o * .045 + t * 5) % m) + m) % m - 420, k = .45 + rnd(i + 3) * .5; x.drawImage(cloud(i % 3, light, under), a, y - rnd(i + 5) * spread - 100 * k, 420 * k, 150 * k); }
}
