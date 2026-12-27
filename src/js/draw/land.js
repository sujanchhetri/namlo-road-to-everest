// The middle distance: wooded hills, terraces, tea, pines, moraine and cliffs. Each layer is painted once, pixel by pixel, and repeats sideways.
import { onto } from './canvas.js';
import { keep, canvas, clamp, rgb, TABLE } from './nature.js';
const dice = n => TABLE[n & 4095];                // the same number for the same n, without the sum
const { floor, max, min, abs, sin, PI, round } = Math;

// The line of a ridge, from its row: y mean height from the top, s swell, n humps in one repeat, k seed.
export const crest = (a, w, { y, s, n = 4, k = 1 }) => { const u = a / w * 2 * PI; return y - s * (.62 * sin(u * n + k) + .34 * sin(u * (n * 2 + 1) + k * 2.3) + .16 * sin(u * (n * 5 + 2) + k * 4.1)); };
const ramp = ([dark, mid, light]) => {           // 64 tones from the dark side to the lit side
  const t = new Uint8Array(192), [d, m, l] = [dark, mid, light].map(rgb);
  for (let i = 0; i < 64; i++) for (let c = 0; c < 3; c++) { const v = i / 63 * 2; t[i * 3 + c] = v < 1 ? d[c] + (m[c] - d[c]) * v : m[c] + (l[c] - m[c]) * (v - 1); }
  return t;
};
// Noise that repeats sideways after s cells, with the sums for each column done once. fast(g, column, down): 0 to 1.
const grid = (W, s) => { const l = new Int32Array(W), r = new Int32Array(W), p = new Float32Array(W); for (let i = 0; i < W; i++) { const a = i / W * s, c = floor(a), u = a - c; l[i] = c; r[i] = (c + 1) % s; p[i] = u * u * (3 - 2 * u); } return { l, r, p }; };
const cell = (i, j) => TABLE[(i * 131 + j * 977 + (i ^ j) * 17) & 4095];
function fast(g, i, b) { const j = b | 0, v = b - j, q = v * v * (3 - 2 * v), l = g.l[i], r = g.r[i], p = g.p[i], m = cell(l, j), n = cell(l, j + 1); return (m + (cell(r, j) - m) * p) * (1 - q) + (n + (cell(r, j + 1) - n) * p) * q; }

/* One layer of hills. rows, back to front: { y, s, n, k: see crest, kind, size of a crown or step, fog at the crest, foot: more fog in the valley under it, pal, alt }.
   pal: [dark, middle, light]. alt: the same for fields between the trees, or snow between the rocks; patch: how much of it, 0 to 1. sun: 1 when it stands on the right, -1 on the left.
   deep: the nearest layer, so its colour goes on to the bottom of the screen. The others end where the next layer hides them. */
export function hills(key, { w = 1200, h = 180, sun = 1, haze, deep, flat = 34, rows }, after) {
  return keep(key, () => {
    const c = canvas(w, h), g = c.getContext('2d'), img = g.createImageData(w, h), D = img.data, hz = rgb(haze);
    const R = rows.map(r => ({ kind: 'wood', size: 7, fog: .3, foot: .4, gap: 60, patch: .5, ...r, line: ridge(w, r) }));
    R.forEach((r, m) => { const end = new Float32Array(w).fill(h); for (const f of R.slice(m + 1)) for (let i = 0; i < w; i++) end[i] = min(end[i], f.line[i] + 2); slope(D, w, h, r, end, sun, hz); });
    const l = R[R.length - 1], [p0, p1] = l.pal.map(rgb), fl = p0.map((v, q) => { v += (p1[q] - v) * .6; return round(v + (hz[q] - v) * clamp(l.fog + l.foot)); });   // the flat colour below it all
    for (let j = h - flat; j < h; j++) { const k = clamp((j - h + flat) / (flat - 2)); for (let p = j * w * 4, i = 0; i < w; i++, p += 4) for (let q = 0; q < 3; q++) D[p + q] += (fl[q] - D[p + q]) * k; }
    g.putImageData(img, 0, 0); Object.assign(c, { res: 1, deep, foot: deep && `rgb(${fl})` });
    if (after) onto(g, () => after(g, (a, m) => crest(a, w, R[m]), w));
    return c;
  });
}
function ridge(w, r) {                           // the outline of one row: tree tops, spires or bare ground
  const { kind = 'wood', size = 7, k = 1 } = r, q = max(1, round(w / (size * (kind === 'pine' ? .8 : 1.1)))), A = grid(w, q), B = grid(w, max(1, round(w / size / 3.4))), line = new Float32Array(w);
  for (let i = 0; i < w; i++) {
    let v = crest(i, w, r); const u = i / w * q, f = u - floor(u);
    if (kind === 'pine') v -= (1 - abs(f - .5) * 2) * size * (.6 + dice(floor(u) * 7 + k * 90) * 1.5);
    else if (kind === 'wood' || kind === 'sal') v -= fast(A, i, k * 3 + .5) * size * 1.1 + fast(B, i, k + 7.5) * size * 1.3;
    else v -= (fast(A, i, k * 3 + .5) - .5) * size * (kind === 'rock' ? 1.4 : .25);
    line[i] = v;
  }
  return line;
}
const KINDS = { wood: 0, sal: 1, pine: 2, tea: 3, rock: 4, snow: 5 };
function slope(D, w, h, r, ends, sun, hz) {      // fills one row of hills. The broad light is worked out every fourth pixel down and blended between
  const { size, line, patch, gap, k } = r, kind = KINDS[r.kind], hard = kind === 4, alt = !!r.alt, tone = ramp(r.pal), other = ramp(r.alt ?? r.pal), s = v => grid(w, max(1, round(w / v)));
  const wide = s(74), mid = s(size), grit = s(3.4), patches = s(130), trunks = s(5.2), cells = w / max(1, round(w / size)), spires = w / max(1, round(w / size / 1.25)), nc = round(w / cells), step = size * (kind === 3 ? 1 : 1.25), rise = kind === 2 ? size * 1.25 : size * .78, [h0, h1, h2] = hz, shift = round(w * .3 / round(w / 74)), near = round(cells * .4) || 1;
  for (let i = 0; i < w; i++) {
    const top = line[i], end = min(h, ends[i]), face = clamp(.5 + sun * (crest(i + 5, w, r) - crest(i - 5, w, r)) * .055) - .5, under = size * (1.9 + fast(mid, i, 3.5) * 1.5), bar = kind === 1 ? clamp((fast(trunks, i, 11.5) - .66) * 7) : 0, aside = (i + near * sun + w) % w, plot = (i / 34 | 0) * 7;
    let light = 0, next = 0, z0 = 0, z1 = 0, b0 = 0, b1 = 0, n = 4;
    const broad = d => {
      const e = (i + round(d * .55) * sun + w * 4) % w, y = d / 95 + k; light = next; z0 = z1; b0 = b1;
      next = .5 + face * 1.1 * max(.35, 1 - d / 90) + sun * (fast(wide, e, y) - fast(wide, (e + shift) % w, y)) * 1.15;
      if (kind === 3) b1 = fast(wide, e, d / 80 + k + 9) * 46;
      if (alt) { z1 = fast(patches, (i + round(d * 1.5)) % w, d / 46 + k * 5) + (fast(mid, i, d / size) - .5) * (hard ? .5 : .24) - 1 + patch - (hard ? d * .003 : max(0, 1 - d / 9)); b1 = fast(wide, i, d / 60 + k + 4) * 34; }
    };
    const j0 = max(0, floor(top)); broad(max(0, j0 - top));
    for (let j = j0; j < end; j++) {
      const d = max(0, j - top); if (n === 4) { n = 0; broad(d + 4); } const f = n++ / 4;
      let t = light + (next - light) * f, fog = r.fog + r.foot * min(1, d / gap) * min(1, d / gap), field = alt ? clamp((z0 + (z1 - z0) * f) * (hard ? 6 : 16)) : 0; const drift = b0 + (b1 - b0) * f;
      if (hard) t += (fast(mid, i, d / size + 1) - fast(mid, aside, d / size + .6)) * .8 + (fast(grit, i, d / 2.6) - .5) * .3;
      else if (kind === 5) t += .12 + (fast(mid, i, d / size * 2 + 1) - fast(mid, aside, d / size * 2 + .7)) * .5;
      else if (kind === 3) {                     // clipped tea in rows that follow the slope
        const b = (d + drift) / step, v = b - (b | 0); t += (v < .55 ? .2 - v * .3 : -.3 * (1 - abs(v - .78) * 3)) + (fast(grit, i, d / 2.5) - .5) * .2;
      } else if (field < 1) {
        const gr = fast(grit, i, d / 2.4) - .5, wob = kind === 2 ? d : d + fast(mid, i, k + .5) * size + (gr + .5) * size * .7, b = wob / rise, ro = b | 0, u = i / (kind === 2 ? spires * .64 : cells) + dice(ro * 7 + k) + (kind === 2 ? 0 : gr * .55 + .3), ce = u | 0;
        if (kind === 2) { const x = abs(u - ce - .5) * 2, v = b - ro; t += (x < .35 + v * .75 ? (v < .55 ? .22 : 0) * (u - ce < .5 === sun < 0 ? 1 : -.2) + (.5 - v) * .2 : -.2); }                       // rows of small spires, each lit on one side
        else { const x = (u - ce) * 2 - 1, id = ce % nc, v = b - ro - (dice(id * 13 + ro * 57) - .5) * .5, arc = .5 * x * x; t += (v < arc ? -.13 : .15 - (v - arc) * .32 + sun * x * .09) + (dice(id * 31 + ro * 17) - .5) * .2; }   // round crowns in broken rows
        t += gr * .2;
        if (kind === 1) { const q = clamp((d - under) / 6); if (q > 0) { const m = bar * clamp(1.6 - d / gap); t += (.22 - m * .5 - t) * q + q * .3; fog += q * (.34 - m * .22); } }                    // sal: tall trunks in the mist below the crowns
      }
      let T = tone, v = t;
      if (field > 0) {
        if (hard) v = .5 + (t - .5) * .9 + field * .12;
        else { T = other; const b = (d + drift) / step, ro = b | 0, q = b - ro; v = .34 + dice(ro * 31 + plot) * .4 + (light - .5) * .5 - (q > .7 ? .3 : 0) + (q < .22 ? .14 : 0); }
      }
      if (d < 2.6) v += .16 * (1 - d / 2.6) * (face * 2 + .7);               // the crest catches the light
      const o = (clamp(v) * 63 | 0) * 3, p = (j * w + i) * 4, edge = clamp(j - top + .6), over = D[p + 3] ? edge : 1; if (fog > 1) fog = 1;
      let a0 = T[o], a1 = T[o + 1], a2 = T[o + 2]; if (hard && field > 0) { a0 += (other[o] - a0) * field; a1 += (other[o + 1] - a1) * field; a2 += (other[o + 2] - a2) * field; }
      a0 += (h0 - a0) * fog; a1 += (h1 - a1) * fog; a2 += (h2 - a2) * fog;
      if (over < 1) { a0 = D[p] + (a0 - D[p]) * over; a1 = D[p + 1] + (a1 - D[p + 1]) * over; a2 = D[p + 2] + (a2 - D[p + 2]) * over; } else D[p + 3] = 255 * edge;
      D[p] = a0; D[p + 1] = a1; D[p + 2] = a2;
    }
  }
}
// A picture that repeats sideways, drawn once with the usual helpers.
export const strip = (key, w, h, res, paint, foot) => keep(key, () => { const c = canvas(round(w * res), round(h * res)), g = c.getContext('2d'); onto(g, () => { g.scale(res, res); paint(g); }); return Object.assign(c, { res, foot, deep: true }); });

// Bare cliffs worn into flutes, with the layers of an old sea bed. bands: colours from the bottom up. tall: how high the mesas stand. cut: how much of the foot the next layer hides.
export function cliffs(key, { w = 1260, h = 200, tall = 120, base = 60, seed = 1, sun = -1, fog = .2, cut = 0, haze, grain = 11, bands }, after) {
  return keep(key, () => {
    const low = h - cut, c = canvas(w, low), g = c.getContext('2d'), img = g.createImageData(w, low), D = img.data, hz = rgb(haze), col = bands.map(rgb), s = v => grid(w, max(1, round(w / v))), big = s(150), part = s(62), pipe = s(grain), thin = s(grain * .36), tilt = s(230), up = (v, a, b) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
    const tops = Float32Array.from({ length: w }, (_, a) => { const m = fast(big, a, seed), p = fast(part, a, seed + 5); return h - base - tall * (.16 + .5 * up(m, .3, .46) + .22 * up(p, .42, .52) + .12 * up(m, .62, .7)) - fast(pipe, a, seed + 9) * 7 - fast(thin, a, seed + 2) * 2.4; });
    const beds = Array.from({ length: 60 }, (_, b) => [col[dice(b * 77 + seed * 31) * col.length | 0], dice(b + 60) > .6]), o1 = round(grain * .36), o2 = max(1, round(grain * .18));
    for (let a = 0; a < w; a++) {
      const top = tops[a], face = (tops[(a + 7) % w] - tops[(a - 7 + w) % w]) / 14, fan = base * (.55 + fast(part, a, seed + 21) * .8), dip = fast(tilt, a, seed + 30) * 26, side = 1 + sun * (clamp(.5 + face * .16) - .5) * .32, a1 = (a + o1) % w, a2 = (a + o2) % w;
      for (let j = max(0, floor(top)); j < low; j++) {
        const d = max(0, j - top), y = h - j, p = (j * w + a) * 4, bed = (y + dip + fast(part, a, y / 30 + seed) * 5) / 11, b = bed | 0, q = bed - b, [c0, dark] = beds[b], c1 = beds[b + 1][0], m = q > .8 ? (q - .8) * 5 : 0, talus = clamp((fan - y) / 14), bare = 1 - talus;
        const rib = fast(pipe, a, d / 170 + seed) - fast(pipe, a1, d / 170 + seed), fine = fast(thin, a, d / 60 + seed) - fast(thin, a2, d / 60 + seed);
        let l = side + bare * (sun * (rib * .5 + fine * .2) - (dark && q < .25 ? .1 : 0)) + talus * (fast(part, (a + round(d * .6)) % w, d / 24) - .5) * .16;
        if (d < 4) l += .16 * (1 - d / 4); else if (d < 14) l -= .07 * (1 - (d - 4) / 10);
        const f = clamp(fog + .3 * clamp(1 - y / (base * 1.6)));
        for (let k = 0; k < 3; k++) { let v = c0[k] + (c1[k] - c0[k]) * m; v = (v + (col[0][k] - v) * talus * .8) * l; D[p + k] = v + (hz[k] - v) * f; }
        D[p + 3] = 255 * clamp(j - top + .6);
      }
    }
    g.putImageData(img, 0, 0); c.res = 1; if (after) onto(g, () => after(tops)); return c;
  });
}
