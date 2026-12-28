// Dusk over the Kathmandu valley: a full moon, the last light on Langtang, and rows of lit brick houses.
import type { Colours, Ctx } from '../../types.ts';
import { clamp } from '../../config.ts';
import { game } from '../../state.ts';
import { x, view, poly, rect, ell, line, rnd, grad } from '../canvas.ts';
import type { Palette } from '../nature.ts';
import { at, range, tile, sun } from '../nature.ts';
import type { Top } from '../land.ts';
import { hills, strip } from '../land.ts';
const { sin, abs, floor, PI } = Math;

type Town = { wall: string[]; lit: string; roof: string; tile: string; rim: string; lamp: string; air: string; wood: string };
type Hour = { sky: string[]; range: Palette; far: Colours; air: string; town: Town[]; bird: string };
// A stretch of town, painted once: a paler row of roofs behind and a nearer one before it. Every seventh house is a pagoda temple. The moon stands on the right.
function town(key: string, gap: number, size: number, n: number, { wall, lit, roof, tile: row, rim, lamp, air, wood }: Town, day: unknown) {
  const w = gap * n, h = size * 3.3, y = size * 2.35;
  return strip(key, w, h, 1.5, g => {
    for (const back of [1, 0]) {
      const by = back ? y - size * .42 : y, k = back ? .8 : 1;
      for (let i = -1; i <= n; i++) { const m = ((i % n) + n) % n + back * 50; if (m % 7 === 3) temple(i * gap + gap * (back ? .95 : .5), by, size * k * .95); else house(i * gap + (back ? gap * .45 : 0), by, gap * (.84 + rnd(m) * .16), size * k * (.72 + rnd(m + 9) * .72), m, back); }
      const e = g.createLinearGradient(0, by - size * (back ? .9 : .5), 0, by + size * .3); e.addColorStop(0, air + '00'); e.addColorStop(1, air + (back ? 'cc' : 'b0')); g.fillStyle = e; g.fillRect(0, 0, w, h);   // smoke and mist between the rows
    }
    function eaves(a: number, b: number, q: number, p: number, d: number) {              // one tiled roof: a, b its middle at the eaves, q half its width, p half the ridge, d its height
      poly('#1a1026' + (day ? '44' : '88'), a - q * .86, b, a + q * .86, b, a + q * .78, b + d * .5, a - q * .78, b + d * .5);
      poly(roof, a - q, b + 1, a - p, b - d, a + p, b - d, a + q, b + 1); poly(row, a + p * .2, b - d, a + p, b - d, a + q, b + 1, a + q * .3, b + 1);
      for (let k = 1; k < 4; k++) { const v = k / 4, z = p + (q - p) * v; line(k % 2 ? '#0000001c' : '#ffffff10', .8, a - z, b - d + d * v, a + z, b - d + d * v); }
      line(rim, 1.1, a - p, b - d, a + p, b - d, a + q, b + .6); line(wood, 1.4, a - q, b + 1.6, a + q, b + 1.6);
    }
    function temple(a: number, b: number, z: number) {
      rect(wall[1], a - z * .9, b - z * .2, z * 1.8, z * 2); rect(rim, a - z * .9, b - z * .2, z * 1.8, 1); rect(wood, a - z * .72, b - z * .32, z * 1.44, z * .13);
      for (let k = 0; k < 3; k++) {
        const q = z * (.5 - k * .13), t = b - z * (.62 + k * .5);
        rect(wall[0], a - q, t, q * 2, z * .5); rect(lit, a + q * .4, t, q * .6, z * .5); for (const v of k ? [0] : [-.5, 0, .5]) rect(day ? wood : lamp, a + v * q * 1.1 - z * .035, t + z * .16, z * .07, z * .16);
        for (const v of [-1, 1]) line(wood, 1.4, a + v * q, t + z * .16, a + v * q * 1.6, t + 1);         // carved struts under the eaves
        eaves(a, t, q * 1.85, q * .72, z * .26);
      }
      const t = b - z * 1.86; poly('#c8923a', a - z * .06, t, a - z * .025, t - z * .16, a, t - z * .3, a + z * .025, t - z * .16, a + z * .06, t); line('#f2cf7a', 1, a + .8, t - z * .27, a + z * .05, t - 1);
    }
    function house(a: number, b: number, w: number, h: number, m: number, back: number) {
      const t = b - h, col = wall[m % wall.length], flat = m % 5 === 1; rect(col, a, t, w, h + size); const e = g.createLinearGradient(a, 0, a + w, 0); e.addColorStop(0, '#1008204a'); e.addColorStop(.6, '#10082000'); e.addColorStop(1, lit + '66'); g.fillStyle = e; g.fillRect(a, t, w, h + size);
      const c = Math.max(2, floor(w / (size * .42))), step = size * .46, q = size * .062;
      for (let r = 0; r * step < h + size * .5; r++) for (let k = 0; k < c; k++) {
        const v = rnd(m * 7 + r * 3 + k), u = a + (k + .5) * w / c, o = t + size * .2 + r * step; rect(wood, u - q * 1.6, o - q * .7, q * 3.2, q * 3.9); rect(wood, u - q * 2.1, o - q, q * 4.2, q * .7);
        if (v > .6 && !day) { g.globalAlpha = back ? .6 : .55 + v * .4; const s = g.createRadialGradient(u, o + q, 0, u, o + q, q * 5); s.addColorStop(0, lamp + '55'); s.addColorStop(1, lamp + '00'); g.fillStyle = s; g.fillRect(u - q * 5, o - q * 4, q * 10, q * 10); rect(lamp, u - q, o, q * 2, q * 2.6); g.globalAlpha = 1; line(wood, .7, u, o, u, o + q * 2.6); }
      }
      if (flat) {                                // a flat roof with a water tank, pots and washing
        rect(row, a - 2, t - 3, w + 4, 4); line(rim, 1, a - 2, t - 3, a + w + 2, t - 3); rect(wall[(m + 1) % 4], a + w * .62, t - size * .3, size * .3, size * .28); rect(rim, a + w * .62 + size * .24, t - size * .3, size * .05, size * .28);
        line(wood, 1, a + w * .08, t - 3, a + w * .08, t - size * .28, a + w * .5, t - size * .25, a + w * .5, t - 3); for (let k = 0; k < 4; k++) rect([rim, row, lit, wall[0]][k], a + w * (.13 + k * .09), t - size * .26, w * .06, size * .12);
      } else eaves(a + w / 2, t + 1, w / 2 + size * .13, w / 2 - size * (.1 + (m % 3) * .06), size * (.2 + rnd(m + 4) * .1));
    }
  }, air);
}
function hilltop(g: Ctx, top: Top, w: number) {                    // Swayambhu on its hill, and a few far roofs among the trees
  const night = !game.level.data.look.day, [pale, dim, gold] = night ? ['#b89ab8', '#7c5f8c', '#e0a85c'] : ['#f4efe6', '#c4c4cc', '#d8a63c'], a = [...Array(60).keys()].map(i => 60 + i * 18).reduce((p, q) => top(q, 0) < top(p, 0) ? q : p), b = top(a, 0) + 2;
  rect(dim, a - 19, b - 5, 38, 8); g.fillStyle = grad(a - 15, 0, a + 15, 0, dim, pale); g.beginPath(); g.ellipse(a, b - 4, 15, 13, 0, PI, PI * 2); g.fill();
  rect(gold, a - 4.6, b - 23, 9.2, 7); for (let k = 0; k < 6; k++) rect(gold, a - 3.8 + k * .55, b - 25 - k * 2.1, 7.6 - k * 1.1, 1.6); line(gold, 1.2, a, b - 36, a, b - 42);
  for (const q of [-1, 1]) for (let k = 1; k < 7; k++) ell(['#4a6ab0', '#e8e0ea', '#c04858', '#4a9468', '#e0b050'][k % 5] + (night ? '99' : 'cc'), a + q * k * 5.4, b - 35 + k * 5.2 - sin(k / 7 * PI) * -2, 1.3);
}
function dharahara(px: number, y: number) {                      // the white tower of Kathmandu
  poly('#b9a3c4', px - 9, y, px - 6, y - 118, px + 6, y - 118, px + 9, y); poly('#8f7ba6', px - 9, y, px - 6, y - 118, px - 2, y - 118, px - 3, y);
  rect('#d9c4d4', px - 9, y - 122, 18, 5); rect('#b9a3c4', px - 5, y - 134, 10, 12); ell('#d9c4d4', px, y - 134, 6, 5); line('#e2a21f', 1.8, px, y - 138, px, y - 149);
}
const NIGHT: Hour = { sky: ['#1d1b4b', '#5b3b84', '#c7637c', '#f7a466'], range: ['#ffd9bf', '#8a5f96', '#d98276', '#4d3168', '#9a5078'], far: ['#4a2f60', '#6a4478', '#b87484'], air: '#6a4274', town: [{ wall: ['#54396a', '#4b3566', '#5c3d66', '#48335e'], lit: '#8a6090', roof: '#3b2852', tile: '#4d3563', rim: '#a884b4', lamp: '#f4b868', air: '#573a6c', wood: '#33224a' }, { wall: ['#4a2e52', '#40294e', '#543250', '#3a2648'], lit: '#7c5078', roof: '#2b1b3e', tile: '#3c274f', rim: '#a07cae', lamp: '#f7bd68', air: '#342348', wood: '#22152f' }], bird: '#2a1a3c' };
const DAY: Hour = { sky: ['#2f74c4', '#7db8e6', '#cfe4ee', '#fbe9cc'], range: ['#ffffff', '#a4bcdc', '#a8a4b0', '#5a668c', '#c4d8e8'], far: ['#4a7a70', '#7aa88a', '#c4d49c'], air: '#c8c4c4', town: [{ wall: ['#c49a86', '#cdb09a', '#b98d80', '#c8a48c'], lit: '#e8cdb4', roof: '#93685f', tile: '#a87b6c', rim: '#ecd4bc', lamp: '#6d4a4c', air: '#ccb8ae', wood: '#7a5650' }, { wall: ['#b07a62', '#bd9078', '#a56c5a', '#b88468'], lit: '#dcb494', roof: '#7a4c44', tile: '#935f52', rim: '#e2bfa0', lamp: '#5a3438', air: '#a87c6c', wood: '#5f3c38' }], bird: '#4a4a6a' };
function kites(o: number, hz: number, t: number) {                       // the far ones, too small to hold
  const { W } = view, c = ['#d2303c', '#2f6fc4', '#ffb21e', '#3c9a50', '#8a4a9c'];
  for (let i = 0; i < 12; i++) { const m = W + 200, px = (((rnd(i) * m * 3 - o * (.05 + rnd(i + 2) * .06) + sin(t * .7 + i) * 16) % m) + m) % m - 60, py = 40 + rnd(i + 7) * (hz - 150) + sin(t * 1.1 + i * 2) * 7, r = 5 + rnd(i + 4) * 7; line('#4a4a6a44', .8, px, py + r, px - 30 - r * 3, hz + 40); poly(c[i % 5], px, py - r, px + r, py, px, py + r, px - r, py); }
}
const GOLD: Hour = { ...DAY, sky: ['#5a78b8', '#e0b49c', '#ffd08a', '#ffe8b8'], range: ['#fff0d4', '#c4a4b8', '#c8a08c', '#8a6a86', '#f0c8a4'], far: ['#6a7454', '#a4985c', '#e4c078'], air: '#e8bc90', town: [{ ...DAY.town[0], wall: ['#d09a74', '#dcae88', '#c48a6c', '#d4a078'], lit: '#ffdca4', rim: '#ffe4b0', air: '#e4b088' }, { ...DAY.town[1], wall: ['#b8704c', '#c88860', '#ac6048', '#c07a54'], lit: '#ffc888', rim: '#ffd498', air: '#b87a58' }] };   // late sun
export function kathmandu() {
  const { W, H } = view, { cam, clock: t } = game, o = cam.x, day = game.level.data.look.day, late = game.level.data.look.gold, C = late ? GOLD : day ? DAY : NIGHT; at('kathmandu' + !!day + !!late);
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.sky[0]); g.addColorStop(.3, C.sky[1]); g.addColorStop(.52, C.sky[2]); g.addColorStop(.68, C.sky[3]); g.addColorStop(1, C.sky[3]); rect(g, 0, 0, W, H);
  const hz = H * .66 - clamp((cam.y + 40) * .06, -30, 16);
  if (late) sun(x, W * .8, hz - 96, 34, '#fffbe0', '#ffd488', 6); else if (day) sun(x, W * .8, hz - 220, 25, '#fffbe6', '#fff0c0', 6);
  else {
  for (let i = 0; i < 34; i++) { x.globalAlpha = .35 + .5 * sin(t * 1.4 + i * 2.1) ** 2; ell('#fff3dc', rnd(i) * W, rnd(i + 50) * hz * .5, .8 + rnd(i + 80)); } x.globalAlpha = 1;
  sun(x, W * .76, hz - 196, 30, '#fff4dc', '#e9c6d8', 4.5);
  ell('#f0dcc4', W * .76 - 8, hz - 202, 6, 5); ell('#f0dcc4', W * .76 + 9, hz - 188, 8, 6);
  }
  tile(x, range('langtang', { h: 190, peaks: [[100, 128, 170], [280, 96, 140], [450, 140, 180], [640, 104, 150], [810, 132, 170], [990, 150, 190], [1180, 110, 160]], snow: .28, seed: 5, haze: .8 }, C.range), o * .02, hz + 14, W);   // Ganesh Himal and Langtang, still catching the sun
  tile(x, hills('kat', { h: 108, haze: C.air, rows: [{ y: 70, s: 24, k: 4, size: 4.6, fog: .5, foot: .3, pal: C.far }] }, hilltop), o * .1, hz + 36, W);
  dharahara(W * .62 - o * .05 + 170, hz + 40);
  tile(x, town('town1', 58, 36, 21, C.town[0], day), o * .18, hz + 86, W);
  tile(x, town('town2', 92, 56, 14, C.town[1], day), o * .32, hz + 158, W);
  if (day && !late) kites(o, hz, t);
  for (let i = 0; i < 9; i++) {                  // pigeons wheeling over the roofs
    const a = t * .7 + i * .42, px = W * .34 + sin(a) * 120 + i * 5, py = hz - 78 + sin(a * 2) * 24 + abs(i - 4) * 5, w = sin(t * 9 + i) * 4;
    line(C.bird, 1.8, px - 6, py - w, px, py, px + 6, py - w);
  }
}
