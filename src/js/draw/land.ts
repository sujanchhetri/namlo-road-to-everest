// The middle distance: wooded hills, terraces, tea, pines, moraine and cliffs. Each layer is painted once, pixel by pixel, and repeats sideways.
import type { Colours, Ctx } from '../types.ts';
import { view, onto, poly, line } from './canvas.ts';
import type { Layer } from './nature.ts';
import { keep, canvas, clamp, rgb, TABLE } from './nature.ts';
type Swell = { y: number; s: number; n?: number; k?: number };
export type Row = Swell & { k: number; kind?: string; size?: number; fog?: number; foot?: number; gap?: number; patch?: number; soft?: number; pal: Colours; alt?: Colours };
type FullRow = Row & { kind: string; size: number; fog: number; foot: number; gap: number; patch: number; line: Float32Array };
export type Top = (a: number, row: number) => number;                           // the height of a row's crest at a
export type After = (g: Ctx, top: Top, w: number) => unknown;                   // what is drawn on top of the hills
type Hills = { w?: number; h?: number; sun?: number; haze: string; deep?: boolean; flat?: number; sharp?: boolean; rows: Row[] };
type Cliffs = { w?: number; h?: number; tall?: number; base?: number; seed?: number; sun?: number; fog?: number; cut?: number; haze: string; grain?: number; bands: string[] };
type Grid = { l: Int32Array; r: Int32Array; p: Float32Array };
const fine = () => max(1, min(2, view.dpr * view.K));   // as sharp as the screen when the world is first painted
const dice = (n: number) => TABLE[n & 4095];                // the same number for the same n, without the sum
const { floor, max, min, abs, sin, PI, round } = Math;

// The line of a ridge, from its row: y mean height from the top, s swell, n humps in one repeat, k seed.
export const crest = (a: number, w: number, { y, s, n = 4, k = 1 }: Swell) => { const u = a / w * 2 * PI; return y - s * (.62 * sin(u * n + k) + .34 * sin(u * (n * 2 + 1) + k * 2.3) + .16 * sin(u * (n * 5 + 2) + k * 4.1)); };
const ramp = ([dark, mid, light]: Colours) => {           // 64 tones from the dark side to the lit side
  const t = new Uint8Array(192), [d, m, l] = [dark, mid, light].map(rgb);
  for (let i = 0; i < 64; i++) for (let c = 0; c < 3; c++) { const v = i / 63 * 2; t[i * 3 + c] = v < 1 ? d[c] + (m[c] - d[c]) * v : m[c] + (l[c] - m[c]) * (v - 1); }
  return t;
};
// Noise that repeats sideways after s cells, with the sums for each column done once. fast(g, column, down): 0 to 1.
const grid = (W: number, s: number) => { const l = new Int32Array(W), r = new Int32Array(W), p = new Float32Array(W); for (let i = 0; i < W; i++) { const a = i / W * s, c = floor(a), u = a - c; l[i] = c; r[i] = (c + 1) % s; p[i] = u * u * (3 - 2 * u); } return { l, r, p }; };
const cell = (i: number, j: number) => TABLE[(i * 131 + j * 977 + (i ^ j) * 17) & 4095];
function fast(g: Grid, i: number, b: number) { const j = b | 0, v = b - j, q = v * v * (3 - 2 * v), l = g.l[i], r = g.r[i], p = g.p[i], m = cell(l, j), n = cell(l, j + 1); return (m + (cell(r, j) - m) * p) * (1 - q) + (n + (cell(r, j + 1) - n) * p) * q; }

/* One layer of hills. rows, back to front: { y, s, n, k: see crest, kind, size of a crown or step, fog at the crest, foot: more fog in the valley under it, pal, alt }.
   pal: [dark, middle, light]. alt: the same for fields between the trees, or snow between the rocks; patch: how much of it, 0 to 1. sun: 1 when it stands on the right, -1 on the left.
   deep: the nearest layer, so its colour goes on to the bottom of the screen. The others end where the next layer hides them. sharp: what is drawn on top gets the pixels of the screen. soft: under 1, a row with less contrast. */
export function hills(key: string, { w = 1200, h = 180, sun = 1, haze, deep, flat = 34, sharp, rows }: Hills, after?: After): Layer {
  return keep(key, () => {
    const c = canvas(w, h), g = c.getContext('2d')!, img = g.createImageData(w, h), D = img.data, hz = rgb(haze);
    const R: FullRow[] = rows.map(r => ({ kind: 'wood', size: 7, fog: .3, foot: .4, gap: 60, patch: .5, ...r, line: ridge(w, r) }));
    R.forEach((r, m) => { const end = new Float32Array(w).fill(h); for (const f of R.slice(m + 1)) for (let i = 0; i < w; i++) end[i] = min(end[i], f.line[i] + 2); slope(D, w, h, r, end, sun, hz); });
    const l = R[R.length - 1], [p0, p1] = l.pal.map(rgb), fl = p0.map((v, q) => { v += (p1[q] - v) * .6; return round(v + (hz[q] - v) * clamp(l.fog + l.foot)); });   // the flat colour below it all
    for (let j = h - flat; j < h; j++) { const k = clamp((j - h + flat) / (flat - 2)); for (let p = j * w * 4, i = 0; i < w; i++, p += 4) for (let q = 0; q < 3; q++) D[p + q] += (fl[q] - D[p + q]) * k; }
    g.putImageData(img, 0, 0); const res = sharp ? fine() : 1, out = sharp ? canvas(round(w * res), round(h * res)) : c, q = out.getContext('2d')!;
    if (sharp) q.drawImage(c, 0, 0, out.width, out.height);       // soft ground, with crisp houses on it
    Object.assign(out, { res, deep, foot: deep && `rgb(${fl})` });
    if (after) onto(q, () => { q.scale(res, res); after(q, (a, m) => crest(a, w, R[m]), w); });
    return out as Layer;
  });
}
function ridge(w: number, r: Row) {                           // the outline of one row: tree tops, spires or bare ground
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
const KINDS: Record<string, number> = { wood: 0, sal: 1, pine: 2, tea: 3, rock: 4, snow: 5 };
function slope(D: Uint8ClampedArray, w: number, h: number, r: FullRow, ends: Float32Array, sun: number, hz: number[]) {      // fills one row of hills. The broad light is worked out every fourth pixel down and blended between
  const { size, line, patch, gap, k, soft = 1 } = r, kind = KINDS[r.kind], hard = kind === 4, alt = !!r.alt, tone = ramp(r.pal), other = ramp(r.alt ?? r.pal), s = (v: number) => grid(w, max(1, round(w / v)));
  const wide = s(74), mid = s(size), grit = s(3.4), patches = s(130), trunks = s(5.2), cells = w / max(1, round(w / size)), spires = w / max(1, round(w / size / 1.25)), nc = round(w / cells), step = size * (kind === 3 ? 1 : 1.25), rise = kind === 2 ? size * 1.25 : size * .78, [h0, h1, h2] = hz, shift = round(w * .3 / round(w / 74)), near = round(cells * .4) || 1;
  for (let i = 0; i < w; i++) {
    const top = line[i], end = min(h, ends[i]), face = clamp(.5 + sun * (crest(i + 5, w, r) - crest(i - 5, w, r)) * .055) - .5, under = size * (1.9 + fast(mid, i, 3.5) * 1.5), bar = kind === 1 ? clamp((fast(trunks, i, 11.5) - .66) * 7) : 0, aside = (i + near * sun + w) % w, plot = (i / 34 | 0) * 7;
    let light = 0, next = 0, z0 = 0, z1 = 0, b0 = 0, b1 = 0, n = 4;
    const broad = (d: number) => {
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
      let T = tone, v = .48 + (t - .48) * soft;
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
export const strip = (key: string, w: number, h: number, res: number, paint: (g: Ctx) => unknown, foot?: string): Layer => keep(key, () => { const c = canvas(round(w * res), round(h * res)), g = c.getContext('2d')!; onto(g, () => { g.scale(res, res); paint(g); }); return Object.assign(c, { res, foot, deep: true }); });

/* Bare cliffs worn into pillars, with the layers of an old sea bed. bands: colours from the bottom up. tall: how high the mesas stand. grain: how wide a pillar is.
   cut: how much of the foot the next layer hides. The colours are painted soft; the outline, gullies and ledges are then drawn as sharp as the screen. */
export function cliffs(key: string, { w = 1260, h = 200, tall = 120, base = 60, seed = 1, sun = -1, fog = .2, cut = 0, haze, grain = 30, bands }: Cliffs, after?: (tops: Float32Array) => unknown): Layer {
  return keep(key, () => {
    const low = h - cut, c = canvas(w, low), g = c.getContext('2d')!, img = g.createImageData(w, low), D = img.data, hz = rgb(haze), col = bands.map(rgb), s = (v: number) => grid(w, max(1, round(w / v))), big = s(150), part = s(62), rough = s(5), tilt = s(230), up = (v: number, a: number, b: number) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
    const edges = [0]; for (let i = 0; edges.at(-1)! < w; i++) edges.push(edges.at(-1)! + grain * (.45 + dice(i * 37 + seed * 11) ** 1.6 * 1.7)); const fit = w / edges.at(-1)!, own = new Int16Array(w), at = new Float32Array(w);
    edges.forEach((e, i) => { edges[i] = e * fit; }); for (let a = 0, i = 0; a < w; a++) { while (i < edges.length - 2 && edges[i + 1] <= a) i++; own[a] = i; at[a] = (a - edges[i]) / (edges[i + 1] - edges[i]); }
    const tops = Float32Array.from({ length: w }, (_, a) => {                    // stepped mesas, broken into round-headed pillars
      const m = fast(big, a, seed), p = fast(part, a, seed + 5), i = own[a], f = abs(at[a] * 2 - 1), stand = .16 + .5 * up(m, .3, .46) + .22 * up(p, .42, .52) + .12 * up(m, .62, .7);
      return h - base - tall * stand - dice(i * 53 + seed) * tall * .1 + f ** 5 * grain * (.12 + dice(i * 19 + seed) * .42) - fast(rough, a, seed + 2) * 2.4;
    });
    const beds = Array.from({ length: 60 }, (_, b) => col[dice(b * 77 + seed * 31) * col.length | 0]);
    for (let a = 0; a < w; a++) {
      const top = tops[a], fan = base * (.45 + fast(part, a, seed + 21) * .9), dip = fast(tilt, a, seed + 30) * 40 + dice(own[a] * 29) * 5;
      for (let j = max(0, floor(top) - 2); j < low; j++) {
        const d = max(0, j - top), y = h - j, p = (j * w + a) * 4, wob = fast(part, a, y / 26 + seed), bed = (y + dip + wob * 9) / 17, b = bed | 0, q = bed - b, c0 = beds[b], c1 = beds[b + 1], m = q > .6 ? (q - .6) * 2.5 : 0;
        const a1 = min(w - 1, max(0, a + round((wob - .5) * 9))), i = own[a1], f = at[a1], heap = fan + (abs(f * 2 - 1) - .5) * 22, talus = clamp((heap - y) / 10), bare = 1 - talus, worn = .35 + .65 * fast(part, a, y / 50 + seed + 40);
        let l = 1 + bare * ((f - .42) * sun * .3 - max(0, abs(f * 2 - 1) - .72) * .55 + (dice(i * 41 + seed) - .5) * .14) + (fast(rough, a, d / 16 + seed) - .5) * .1 + talus * (fast(part, (a + round(d * .6)) % w, d / 24) - .5) * .16;
        const k0 = clamp(fog + .3 * clamp(1 - y / (base * 1.6)));
        for (let k = 0; k < 3; k++) { let v = c0[k] + (c1[k] - c0[k]) * m; v = col[1][k] + (v - col[1][k]) * worn; v = (v + (col[0][k] - v) * talus * .85) * l; D[p + k] = v + (hz[k] - v) * k0; }
        D[p + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
    const res = fine(), out = canvas(round(w * res), round(low * res)) as Layer, e = out.getContext('2d')!; out.res = res;
    onto(e, () => {
      e.scale(res, res); e.beginPath(); e.moveTo(0, low); for (let a = 0; a < w; a++) e.lineTo(a, tops[a]); e.lineTo(w, tops[0]); e.lineTo(w, low); e.closePath(); e.save(); e.clip(); e.drawImage(c, 0, 0, w, low);
      const dark = `rgba(70,34,40,${.34 - fog * .4})`, pale = `rgba(255,236,208,${.42 - fog * .4})`;
      for (let i = 0; i < edges.length - 1; i++) {                               // a gully beside every pillar, and smaller ones down its face
        const l = edges[i], u = edges[i + 1] - l, t0 = tops[min(w - 1, l | 0)], foot = h - base * (.5 + dice(i * 23 + seed) * .45), run = foot - t0; if (run < 12) continue;
        const bend = (dice(i * 61) - .5) * 7, cutIn = 1.4 + dice(i * 7) * 2.6;
        poly(dark, l - .5, t0 - 6, l + .8, t0 - 6, l + bend + 1.4, t0 + run * .45, l + bend * .4 + cutIn, foot, l + bend * .4 - cutIn * 1.4, foot + 5, l + bend - 1.2, t0 + run * .5);
        line(pale, .8, l + 1.6, t0 + 2, l + bend + 2.6, t0 + run * .45, l + bend * .4 + cutIn + 1.4, foot - run * .12);
        for (let k = 1; k < u / 9; k++) { const q = l + k * 9 + dice(i * 13 + k) * 5, t = tops[min(w - 1, q | 0)], from = t + run * dice(i * 5 + k * 3) * .5, to = from + run * (.16 + dice(i + k * 17) * .4); if (q < l + u - 3) poly(dark, q, from, q + 1.5 + dice(k * 9 + i), to, q - 1.2, to + 2); }
        for (let k = 0; k < 3; k++) { const b = t0 + run * (.12 + dice(i * 3 + k * 47) * .8), z = l + u * dice(i + k * 5) * .4, n = u * (.3 + dice(i * 11 + k) * .4); line(dark, .7, z + 2, b, z + n * .5, b + 1, z + n, b + .3); }
      }
      e.lineWidth = 1.6; e.strokeStyle = pale; e.beginPath(); for (let a = 0; a < w; a++) e.lineTo(a, tops[a] + .8); e.stroke(); e.restore();   // the rim in the sun
      if (after) after(tops);
    });
    return out;
  });
}
