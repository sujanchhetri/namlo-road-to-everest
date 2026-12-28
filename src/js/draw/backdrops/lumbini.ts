// The southern plain: a huge sky, mustard and rice to the end of the world, and white and golden shapes far off in the haze.
// look.light: 'gold' late afternoon, 'mist' early morning, 'moon' the night of the full moon, 'rose' after sunrise.
import type { Colours, Fill } from '../../types.ts';
import { clamp } from '../../config.ts';
import { game } from '../../state.ts';
import { x, view, rect, ell, line, poly, rnd, grad } from '../canvas.ts';
import { at, tile, sun, clouds, range } from '../nature.ts';
import { hills, strip } from '../land.ts';
const { sin, abs, PI } = Math;
type Light = { sky: string[]; sun: [across: number, up: number, r: number, inner: string, outer: string]; haze: string; cloud: [string, string]; far: Colours; shapes: Colours; wood: Colours; crop: Colours; near: Colours; water: Colours; bird: string; north: number };
const LIGHT: Record<string, Light> = {
  gold: { sky: ['#7a9cc0', '#d8c49a', '#ffd98a', '#ffe9b4'], sun: [.7, 118, 40, '#fffbe0', '#ffdc80'], haze: '#f6d99a', cloud: ['#fff6da', '#e8b878'], far: ['#8a9468', '#b8ac6c', '#ecd08a'], shapes: ['#fffaf0', '#e8d4b8', '#f0b838'], wood: ['#4a6a3c', '#7f9446', '#d8c868'], crop: ['#c08a1c', '#f0c42c', '#ffe868'], near: ['#4a6a30', '#86983c', '#d8c458'], water: ['#ffe6a8', '#c8b478', '#7a9a80'], bird: '#6b5a4a', north: .5 },
  mist: { sky: ['#a8bccc', '#d3d8d4', '#f2e6d4', '#f8eedd'], sun: [.32, 104, 36, '#ffffff', '#fff0cc'], haze: '#eee6da', cloud: ['#ffffff', '#d3d0cc'], far: ['#a0b0a8', '#bcc6b4', '#e4e0cc'], shapes: ['#ffffff', '#dcdcd8', '#e8cc8c'], wood: ['#6d8a7a', '#94aa8c', '#d3d6b4'], crop: ['#a8ac84', '#c8c894', '#e8e4b4'], near: ['#55766a', '#86a084', '#c4cca0'], water: ['#f8f0e0', '#c8d3cc', '#8cada8'], bird: '#76828a', north: 0 },
  moon: { sky: ['#141a44', '#38346c', '#80588a', '#c8848c'], sun: [.74, 236, 34, '#fdf6dc', '#c8c4f0'], haze: '#7c5c88', cloud: ['#a88cb4', '#5a4878'], far: ['#3a3864', '#54487a', '#8a6890'], shapes: ['#d0c4e0', '#8a80b4', '#e8b868'], wood: ['#282c54', '#40406c', '#7a6690'], crop: ['#40405c', '#645c78', '#988498'], near: ['#1c2244', '#30345a', '#605c80'], water: ['#c890a0', '#5a5488', '#2c3468'], bird: '#1c1a3c', north: 0 },
  rose: { sky: ['#6a8cc8', '#c8b0d0', '#ffc8a4', '#ffe4c0'], sun: [.24, 84, 42, '#fffaea', '#ffc890'], haze: '#f4cdb4', cloud: ['#ffeee0', '#dc9ca4'], far: ['#7c8ca0', '#a8a4a4', '#e8c4ac'], shapes: ['#fff6f0', '#dcc8d0', '#eeb84c'], wood: ['#4c6c6c', '#7c8c70', '#dcbc8c'], crop: ['#a0884c', '#ccb060', '#f4dc94'], near: ['#36605a', '#648870', '#c4b880'], water: ['#ffd8bc', '#b0a8bc', '#6488a4'], bird: '#5a5070', north: .8 },
};
export const disc = () => { const { W, H } = view, { cam } = game, [u, up] = LIGHT[(game.level.data.look.light ?? 'gold') as string].sun; return [W * u, Math.max(H * .66 - clamp((cam.y - 60) * .05, -30, 18) - up, 46)]; };   // where the sun or the moon stands on the screen
function shapes(g: (a: number) => number, w: number, [lit, dim, gold]: Colours) {         // the roofs of many countries, far away: domes, steps and spires, with trees between them
  const dome = (a: number, b: number, r: number) => { rect(dim, a - r * 1.5, b - r * .3, r * 3, r * .3); rect(lit, a - r * 1.2, b - r * .55, r * 2.4, r * .28); x.fillStyle = grad(a - r, 0, a + r, 0, dim, lit); x.beginPath(); x.ellipse(a, b - r * .55, r, r * 1.02, 0, PI, PI * 2); x.fill(); rect(gold, a - r * .2, b - r * 1.72, r * .4, r * .2); poly(gold, a - r * .17, b - r * 1.7, a + r * .17, b - r * 1.7, a, b - r * 2.7); };
  const steps = (a: number, b: number, s: number) => { for (let i = 0; i < 4; i++) { const q = s * (1 - i * .22), y = b - i * s * .42; rect(i % 2 ? lit : dim, a - q * .8, y - s * .3, q * 1.6, s * .3); poly(gold, a - q * 1.1, y - s * .28, a - q * .6, y - s * .46, a + q * .6, y - s * .46, a + q * 1.1, y - s * .28); } line(gold, 1.6, a, b - s * 1.7, a, b - s * 2.2); };
  const spire = (a: number, b: number, s: number) => { rect(dim, a - s, b - s * .5, s * 2, s * .5); x.fillStyle = grad(a - s, 0, a + s, 0, gold, '#fff0b0', gold); x.beginPath(); x.moveTo(a - s * .9, b - s * .5); x.quadraticCurveTo(a - s * .7, b - s * 1.6, a - s * .12, b - s * 2); x.lineTo(a, b - s * 3.2); x.lineTo(a + s * .12, b - s * 2); x.quadraticCurveTo(a + s * .7, b - s * 1.6, a + s * .9, b - s * .5); x.fill(); };
  for (const [k, a, s] of [[0, 210, 17], [1, 352, 15], [2, 520, 9], [0, 806, 11], [1, 934, 11], [2, 1066, 12]] as const) [dome, steps, spire][k](a, g(a), s);
}
const palm = (a: number, b: number, h: number, c: Fill, d: Fill) => { line(c, h * .05, a, b, a + h * .03, b - h); for (let i = 0; i < 9; i++) { const r = -PI * 1.15 + i * PI * 1.3 / 8; for (let k = -1; k < 2; k++) line(i > 5 ? d : c, h * .026, a + h * .03, b - h, a + h * .03 + Math.cos(r + k * .16) * h * .2, b - h + sin(r + k * .16) * h * .17); } };
const round = (a: number, b: number, r: number, c: Fill, d: Fill) => { line(c, r * .2, a, b, a, b - r); ell(c, a, b - r * 1.5, r * 1.15, r * .8); ell(c, a - r * .5, b - r * 1.2, r * .7, r * .5); ell(d, a + r * .3, b - r * 1.74, r * .7, r * .42); };
function pools(L: Light) {                               // flooded fields that hold the sky, between low green banks
  return strip('pools', 1240, 96, 1, () => {
    const [w0, w1, w2] = L.water, [c, d, e] = L.near; rect(grad(0, 0, 0, 96, w0, w1, w2), 0, 0, 1240, 96);
    for (let i = 0; i < 130; i++) { const b = rnd(i) ** 1.4 * 92 + 2, a = rnd(i + 200) * 1240, w = 14 + b * .5; x.globalAlpha = .12 + rnd(i + 9) * .2; for (const q of [0, -1240]) ell(i % 3 ? w0 : w2, a + q, b, w, .7 + b * .013); } x.globalAlpha = 1;
    for (const [y, h, k] of [[16, 5, 1], [40, 8, 2], [70, 12, 3]] as const) for (let i = 0; i < 5; i++) { const a = i * 248 + rnd(i + k * 7) * 110, w = 90 + rnd(i + k * 3) * 80; for (const o of [0, -1240, 1240]) { ell(c, a + o, y + 2, w, h * .5); ell(d, a + o, y, w * .97, h * .42); ell(e, a + o + w * .1, y - h * .12, w * .8, h * .2); for (let q = 0; q < 26; q++) { const u = a + o - w * .85 + q * w * 1.7 / 26, z = h * (.7 + rnd(q + i) * .9) * (1 - abs(q / 13 - 1) * .5); line(q % 3 ? d : e, .8 + h * .06, u, y, u + rnd(q) * 3 - 1.5, y - z); } } }
    for (let i = 0; i < 16; i++) { const a = rnd(i + 40) * 1200 + 20, y = 26 + rnd(i + 60) * 62, r = 4 + y * .09; ell(c, a, y + 1, r, r * .24); ell(d, a, y, r * .9, r * .17); if (i % 3 === 0) { ell('#d8648c', a, y - r * .5, r * .3, r * .3); ell('#ffd0dc', a, y - r * .6, r * .16, r * .22); } }
    x.globalAlpha = .6; rect(w0, 0, 0, 1240, 1.6); x.globalAlpha = 1;
  }, L.water[2]);
}
export function lumbini() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x, name = (game.level.data.look.light ?? 'gold') as string, L = LIGHT[name], s = L.sky, moon = name === 'moon'; at('lumbini' + name);
  const g = x.createLinearGradient(0, 0, 0, H); s.forEach((c, i) => g.addColorStop([0, .3, .58, 1][i], c)); const hz = H * .66 - clamp((cam.y - 60) * .05, -30, 18);
  rect(g, 0, 0, W, hz + 40);
  if (moon) for (let i = 0; i < 60; i++) { x.globalAlpha = .25 + .55 * sin(t * 1.1 + i * 2) ** 2; ell('#fffbe8', rnd(i) * W, rnd(i + 90) * hz * .6, .6 + rnd(i + 9)); } x.globalAlpha = 1;
  const [u, , r, c0, c1] = L.sun, [dx, dy] = disc(); sun(x, dx, dy, r, c0, c1, moon ? 5 : 7); if (moon) { const a = dx, b = dy; ell('#e4dcc0', a - 9, b - 6, 7, 5); ell('#e4dcc0', a + 10, b + 8, 6, 5); ell('#e8e0c6', a + 5, b - 12, 4, 3); }
  if (L.north) { x.globalAlpha = L.north; tile(x, range('farsnow', { w: 1500, h: 74, peaks: [[120, 38, 160], [330, 52, 190], [560, 36, 150], [760, 56, 200], [980, 40, 170], [1200, 50, 190], [1400, 34, 150]], snow: .1, seed: 19, rough: 4, haze: .8 }, ['#fffaf0', '#e4dcdc', '#d8ccc8', '#b8b0b8', L.haze]), o * .01, hz - 4, W); x.globalAlpha = 1; }   // on a clear day the snow shows, very small
  clouds(x, t * .6, o, hz - 70, W, ...L.cloud, 120);
  tile(x, hills('plain1', { h: 84, flat: 26, haze: L.haze, rows: [{ y: 46, s: 3, n: 2, k: 3, size: 6, fog: .62, foot: .2, pal: L.far }] }, (g, top, w) => shapes(a => top(a, 0) + 8, w, L.shapes)), o * .045, hz + 38, W);
  tile(x, hills('plain2', { h: 96, flat: 14, haze: L.haze, rows: [{ y: 26, s: 4, n: 3, k: 1, size: 10, fog: .4, foot: .2, gap: 30, pal: L.wood }, { y: 48, s: 2, n: 2, k: 5, kind: 'tea', size: 4.5, fog: .22, foot: .1, pal: L.crop }, { y: 70, s: 2, n: 3, k: 2, kind: 'tea', size: 7, fog: .14, foot: .1, pal: L.near }] }, (g, top, w) => { for (let i = 0; i < 9; i++) { const a = 40 + i * w / 9 + rnd(i + 5) * 60, b = 50 + rnd(i) * 22; if (i % 3 === 1) palm(a, b, 40 + rnd(i) * 14, L.wood[0], L.wood[1]); else round(a, b, 9 + rnd(i + 3) * 5, L.wood[0], L.wood[1]); } }), o * .14, hz + 92, W);
  tile(x, pools(L), o * .3, hz + 186, W);
  for (let i = 0; i < 9; i++) { const q = W * u + sin(i * 2.4 + t * .3) * (12 + i * 6); x.globalAlpha = .2 + .3 * sin(t * 1.5 + i) ** 2; rect(c0, q - 14, hz + 96 + i * 8, 18 + (i * 7) % 24, 1.8); } x.globalAlpha = 1;
  for (let k = 0; k < 2; k++) for (let i = 0; i < 5; i++) {   // cranes on their way, necks out, in a slanting line
    const m = W + 700, e = (((t * (17 + k * 5) + k * 460 + i * 32 - o * .1) % m) + m) % m - 160, y = hz - 150 + k * 50 + i * 9 + sin(t * .8 + i) * 3, w = sin(t * 3.4 + i * .7) * 7; line(L.bird, 1.9, e - 11, y - w, e - 3, y - 1, e, y, e + 3, y - 1, e + 9, y - w); line(L.bird, 1.5, e - 9, y + 1, e + 14, y - .6);
  }
}
