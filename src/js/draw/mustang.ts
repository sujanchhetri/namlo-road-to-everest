// Mustang's scenery: layered cliffs, sky caves, chortens, mani walls, Lo houses, the city gate and the wire basket.
import type { Boat, Box4, Paint, Solid } from '../types.ts';
import { T, TAU } from '../config.ts';
import { game } from '../state.ts';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from './canvas.ts';
import { stamp, sway, wall, halo, sunny } from './stamp.ts';
import { post, lash, stones, tuft } from './timber.ts';
import { breeze } from '../wind.ts';
import { crown } from './nature.ts';
import { trunk } from './scenery.ts';
const { sin, cos } = Math;
const at = (a: number, b: number, s: number, f: Paint) => { x.save(); x.translate(a, b); x.scale(s, s); f(); x.restore(); };
const still = (key: string, box: Box4, paint: Paint, more?: Paint) => (a: number, b: number, s = 1) => { stamp(key, a, b, s, box, paint); if (more) at(a, b, s, more); };
const WHITE = '#f8eedc', DIM = '#d9c8b4', RED = '#a83e2c', DEEP = '#7d2c24', OCHRE = '#e0a03c', GREY = '#7d8494', DARK = '#33222a', GOLD = '#f8c94a', WOOD = '#6d4a34';
const FLAGS = ['#2f6fc4', '#fdf6e8', '#d2303c', '#3c9a50', '#f6c433'];

const hole = (a: number, b: number, w: number, h: number) => { rr('#ffe0b050', a - 3, b - 1, w + 6, h + 5, 6); rr('#3a1c2050', a - 2, b - 3, w + 4, h + 3, 7); x.fillStyle = grad(0, b, 0, b + h, '#1c0e16', '#5a342c'); x.beginPath(); x.roundRect(a, b, w, h, [w / 2.4, w / 2.4, 2, 2]); x.fill(); rect('#f0c88a66', a, b + h, w, 2.4); };
const BANDS = [1, 1, 0, 3, 1, 1, 2, -1, 1, 1, 0, 1, 1, 3, 2, 1, 1, 0, -1, 3];       // which colour each layer has: red (1) is the strongest
const layers = ([face, ...rock]: string[]) => wall('strata' + face, 720, 480, () => {   // twenty layers of rock, each with its own grain and a shadow under its lip
  rect(face, 0, 0, 720, 480); const turn = (q: number) => q / 720 * TAU, edge = (i: number, q: number) => i * 24 + sin(turn(q) * 2 + i * 1.7) * 5 + sin(turn(q) * 5 + i * 2.3) * 2.4 + sin(turn(q) * 17 + i) * .9;
  for (let i = -1; i < 21; i++) {
    const n = (i + 20) % 20, path = (a: number, b: number) => { x.beginPath(); for (let q = 0; q <= 720; q += 8) x.lineTo(q, edge(n, q) + (i - n) * 24 + a); for (let q = 720; q >= 0; q -= 8) x.lineTo(q, edge((n + 1) % 20, q) + (i + 1 - (n + 1) % 20) * 24 + b); x.closePath(); };
    x.fillStyle = BANDS[n] < 0 ? face : rock[BANDS[n]]; path(0, .5); x.fill(); x.save(); x.clip();
    for (let k = 1; k < 4; k++) { x.strokeStyle = k % 2 ? '#5a2a2426' : '#ffe8bc30'; x.lineWidth = k % 2 ? 1.6 : 1.2; x.beginPath(); for (let q = 0; q <= 720; q += 8) x.lineTo(q, edge(n, q) + (i - n) * 24 + k * 5.6 + sin(turn(q) * 7 + k) * 1.2); x.stroke(); }
    for (let k = 0; k < 16; k++) { const q = 10 + rnd(n * 20 + k) * 700, y = i * 24 + 5 + rnd(n * 9 + k) * 15; ell('#4a1f2430', q + .6, y + 1.2, 3 + rnd(k + n) * 4, 1.8); ell('#ffe0b04a', q, y, 2.6 + rnd(k + n) * 4, 1.3); }
    x.restore(); x.lineCap = 'butt'; for (const [c, w, o] of [['#4a1f2450', 3, 1.4], ['#ffe9bc55', 1.4, -.8]] as const) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); for (let q = 0; q <= 720; q += 8) x.lineTo(q, edge(n, q) + (i - n) * 24 + o); x.stroke(); }
  }
  for (let i = 0; i < 15; i++) { const q = 14 + i * 47 + rnd(i) * 20; rect(grad(q, 0, q + 12, 0, '#5a262400', '#5a262424', '#5a262400'), q, 0, 12, 480); rect(grad(q + 12, 0, q + 20, 0, '#ffe9bc00', '#ffe9bc26', '#ffe9bc00'), q + 12, 0, 8, 480); }   // rain gullies
});
export function strata(s: Solid, l: number, r: number, b: number) {             // rock layers line up from one cliff to the next
  x.fillStyle = layers(game.level.data.look.ground); x.fillRect(l, s.y, r - l, b - s.y);
  for (let q = Math.floor(s.x / 92) * 92; q < r; q += 92) { const a = q + rnd(q + 3) * 44, c = s.y + 78 + rnd(q + 5) * 60; if (a > l - 30 && c < b - 26 && a > s.x + 14 && a + 24 < s.x + s.w - 10 && rnd(q + 7) > .35) stamp('hole', a, c, 1, [-4, -4, 28, 32], () => hole(0, 0, 17, 20), { shade: 0 }); }
}
function pane(a: number, y: number, w = 24, h = 26) {            // black-framed Tibetan window under a small red eave
  poly(DARK, a - w / 2 - 2, y, a + w / 2 + 2, y, a + w / 2 + 6, y + h + 5, a - w / 2 - 6, y + h + 5);
  rect(grad(a - w / 2, y, a + w / 2, y + h, '#3f5a70', '#a8ccdc', '#5f8298'), a - w / 2 + 2, y + 4, w - 4, h - 4); rect('#14081455', a - w / 2 + 2, y + 4, w - 4, 4); for (const [c, t, o] of [['#4a3024', 2.6, 0], ['#a87a54', .9, -.7]] as const) { line(c, t, a + o, y + 4, a + o, y + h); line(c, t, a - w / 2 + 2, y + h / 2 + 2 + o, a + w / 2 - 2, y + h / 2 + 2 + o); }
  rect('#4a1814', a - w / 2 - 7, y - 6, w + 14, 6); rect('#c9553e', a - w / 2 - 7, y - 6, w + 14, 2); for (let i = 0; i < 4; i++) rect(FLAGS[i + 1], a - w / 2 - 4 + i * (w + 8) / 4, y, (w + 8) / 4 - .5, 4); rect('#14081440', a - w / 2 - 4, y + 4, w + 8, 1.6); rect('#e8d8c0', a - w / 2 - 6, y + h + 5, w + 12, 2);
}
function firewood(a: number, y: number, w: number) { rect('#2a1820', a, y - 8, w, 8); for (let r = 0; r < 2; r++) for (let q = a + 4 + r * 3, i = 0; q < a + w - 2; q += 6.6, i++) { ell('#4a3020', q, y - 3 - r * 5, 3.6); ell(i % 3 ? '#b98a58' : '#9a6b42', q, y - 3.4 - r * 5, 2.9); ell('#e8c890', q + .4, y - 3.6 - r * 5, 1.4); } }
const plaster = (x0: number, y0: number, w: number, h: number, seed = 0) => { for (let i = 0; i < w * h / 260; i++) { const q = x0 + rnd(i + seed) * w, y = y0 + rnd(i + seed + 7) * h; line(i % 2 ? '#b89a7c38' : '#ffffff60', 2.4, q, y, q + 5 + rnd(i) * 9, y + 1); } for (let i = 0; i < w / 16; i++) { const q = x0 + rnd(i + seed + 3) * w; rect(grad(0, y0, 0, y0 + h * .6, '#a8705030', '#a8705000'), q, y0, 2 + rnd(i) * 3, h * .6); } };     // whitewash, poured from the roof
export function house(s: Solid) {                       // a Lo house: whitewash, a red band, firewood along the flat roof
  const { w } = s, base = (game.level.data.look.street as number) * T, h = base - s.y + 4, n = Math.max(2, Math.floor(w / 84)), gap = w / n;
  stamp(`lo${w}:${h}`, s.x, s.y, 1, [-6, -1, w + 12, h + 1], () => {
    const e = sunny() < 0; rect(grad(0, 0, w, 0, ...(e ? ['#fffaf0', WHITE, '#c9b49e'] : ['#c9b49e', WHITE, '#fffaf0'])), 0, 0, w, h); plaster(0, 18, w, h - 18, 2); stones(0, h - 14, w, 14, ['#a59688', '#8d7f78', '#bcab98'], 3, 14);
    rect('#7d2c24', 0, 6, w, 11); rect(RED, 0, 14, w, 8); rect('#4a1f2440', 0, 22, w, 4); firewood(0, 14, w);
    for (let i = 0; i < n; i++) { const q = gap * (i + .5), g = h - 4; if (h > 128) pane(q, 38); if (i % 2) pane(q, g - 52); else { rect('#e8d8c0', q - 20, g - 51, 40, 55); rect(DARK, q - 17, g - 48, 34, 52); rect('#c9553e', q - 17, g - 48, 34, 3); for (const d of [-12, .6]) { rect('#6d2a20', q + d, g - 42, 11.4, 44); rect('#a04a34', q + d + 2, g - 39, 7.4, 16); rect('#a04a34', q + d + 2, g - 20, 7.4, 16); } for (const d of [-3, 3]) { ell('#8a5a10', q + d, g - 20.4, 2); ell(GOLD, q + d, g - 21, 1.5); } } }
    rect('#5a3828', -4, 0, w + 8, 7); rect('#c9966a', -4, 0, w + 8, 3.4); rect('#f0cda0', -4, 0, w + 8, 1.3); for (let q = 4; q < w; q += 15) ell('#3a2118', q, 5, 1.8);
  }, { shade: 0 });
}
export const loHouse = still('loHouse', [-6, -100, 124, 102], () => {
  poly(grad(2, 0, 108, 0, '#fffaf0', WHITE, '#c9b49e'), 1, 0, 6, -84, 106, -84, 111, 0); plaster(8, -70, 96, 66, 5); stones(1, -7, 110, 8, ['#a59688', '#8d7f78', '#bcab98'], 3, 11); rect(RED, 5, -82, 102, 10); rect('#4a1f2440', 5, -72, 102, 3);
  firewood(2, -88, 108); rect('#5a3828', 0, -88, 112, 6.4); rect('#d9a87a', 0, -88, 112, 2.2); for (let q = 6; q < 110; q += 12) ell('#3a2118', q, -83.4, 1.6); pane(32, -62); pane(78, -62); rect('#e8d8c0', 37, -37, 36, 37); rect(DARK, 40, -34, 30, 34); for (const q of [44, 55.6]) { rect('#6d2a20', q, -30, 10.4, 30); rect('#a04a34', q + 2, -27, 6.4, 10); rect('#a04a34', q + 2, -14, 6.4, 10); } for (const q of [52.6, 57.6]) ell(GOLD, q, -14, 1.3);
}, () => { for (const q of [4, 108]) { line(WOOD, 2, q, -88, q, -122); FLAGS.forEach((c, i) => rect(c, q, -122 + i * 5, 7 + sin(game.clock * 6 + i) * 1.5, 5)); } });
export const chorten = still('chorten', [-46, -156, 92, 158], () => { // stepped shrine in the red, white and grey of Lo
  stones(-42, -12, 84, 12, [GREY, '#8f95a4', '#6b7082'], 2, 12); rect('#fffaf0', -37, -22, 74, 10); rect('#4a1f2440', -37, -14, 74, 2); rect(grad(-36, 0, 36, 0, '#c9553e', RED, DEEP), -36, -46, 72, 24); for (let i = 0; i < 4; i++) { rr('#4a1814', -32 + i * 17, -44, 13, 20, 2); rr(i % 2 ? WHITE : '#9aa1b0', -31 + i * 17, -43, 11, 18, 1.6); ell('#4a181480', -25.5 + i * 17, -34, 2.6); }
  rect('#8a5a1c', -40, -47, 80, 3); rect(OCHRE, -41, -51, 82, 5); rect('#ffe0a0', -41, -51, 82, 1.4); for (let i = 0; i < 3; i++) { rect(i % 2 ? DIM : WHITE, -30 + i * 5, -58 - i * 6, 60 - i * 10, 7); rect('#4a1f2430', -30 + i * 5, -52.6 - i * 6, 60 - i * 10, 1.6); }
  const g = x.createRadialGradient(-8, -96, 2, 0, -88, 28); g.addColorStop(0, '#ffffff'); g.addColorStop(.55, WHITE); g.addColorStop(1, '#b89c88'); x.fillStyle = g; x.beginPath(); x.moveTo(-17, -74); x.quadraticCurveTo(-27, -104, 0, -106); x.quadraticCurveTo(27, -104, 17, -74); x.fill();
  rr('#4a1814', -8.4, -95, 16.8, 19, 6); rr(RED, -7, -93, 14, 16, 5); ell(GOLD, 0, -85, 3, 4.4); rect('#8a5a1c', -9, -107, 18, 2); rect(OCHRE, -9, -112, 18, 6); for (let i = 0; i < 7; i++) { rect(i % 2 ? GOLD : RED, -6 + i * .7, -116 - i * 4, 12 - i * 1.4, 4); rect('#2a101840', -6 + i * .7, -113 - i * 4, 12 - i * 1.4, 1); } rect(GOLD, -8, -144, 16, 3); ell(GOLD, 0, -149, 3.6); ell('#fff0b0', -1, -150, 1.4);
});
export const mani = still('mani', [-8, -64, 166, 66], () => { // carved stones, with a row of turning prayer wheels
  stones(0, -36, 150, 36, [GREY, '#8f95a4', '#6b7082', '#9a94a0'], 4, 14); rect('#3a1a22', 5, -33, 140, 25); rect(DEEP, 0, -38, 150, 5); rect(RED, 0, -40, 150, 4); rect('#5a3828', -5, -44, 160, 4); rect('#c9966a', -5, -46, 160, 3); for (let i = 0; i < 6; i++) rect(i % 2 ? WHITE : OCHRE, i * 25, -7, 25, 7); rect('#2a101840', 0, -8, 150, 2);
  for (let i = 0; i < 7; i++) { const q = 14 + i * 20.4; line('#1c0a12', 1.6, q, -34, q, -7); rr(grad(q - 7, 0, q + 7, 0, '#8a5a10', '#ffe08a', '#c98a22'), q - 7, -31, 14, 21, 3); rect('#8c1a34', q - 7, -27, 14, 13); rect('#d2485a', q - 4, -27, 4, 13); }
  for (let i = 0; i < 10; i++) { const q = 3 + i * 14.6, y = -54 - (i % 3) * 2; rr('#4a4652', q - .6, y - .4, 15, 10.4, 3); rr(i % 2 ? '#b3b0b6' : '#97949f', q, y, 14, 8.6, 3); rect('#ffffff50', q + 2, y + .6, 10, 1.4); for (const v of [3.4, 5.6]) line('#5f5a68', 1, q + 3, y + v, q + 11, y + v); }
}, () => { x.fillStyle = GOLD; for (let i = 0; i < 7; i++) { const q = 14 + i * 20.4, k = (game.clock * .5 + i * .3) % 1; x.globalAlpha = sin(k * Math.PI); x.fillRect(q - 6 + k * 9, -24, 3, 8); } x.globalAlpha = 1; });
export const poplar = (a: number, b: number, s = 1) => {
  const k = breeze(a), w = sin(game.clock * (1.2 + k * 3) + a) * 2 + k * 5;
  sway('poplar', a, b, s, [-24, -148, 48, 150], () => { trunk(66, 4, ['#5f5448', '#8a7a68', '#b8a890']); const c = crown('poplar', [[0, -40, 12, 18], [0, -62, 15, 24], [0, -88, 14, 26], [0, -114, 9, 22], [0, -130, 5, 12]], ['#5a7a34', '#86a544', '#c3d470']); x.drawImage(c, c.ox, c.oy, c.w, c.h); }, w / 110, { shade: .2 });
};
export const darchog = (a: number, b: number, s = 1) => at(a, b, s, () => { // tall flag pole: the wind gauge of every village
  const k = breeze(a), t = game.clock, reach = 8 + k * 26;
  stamp('darchog', 0, 0, 1, [-18, -142, 38, 144], () => { post(0, -132, 0, 4.4); for (const [q, y, r] of [[-10, -3, 6.6], [9, -3, 7], [0, -4, 6.4], [-4, -9, 5], [5, -9, 4.6]] as const) { ell('#3a3038', q, y + 1, r + .6, r * .7 + .6); ell('#a89a94', q, y, r, r * .66); ell('#e6dccc80', q - 1, y - 1.6, r * .6, r * .22); } ell('#a8741a', 0, -135, 4.4); ell(GOLD, -.6, -135.8, 3.4); });
  const f = (q: number) => sin(t * (3 + k * 14) + q * .7) * (2 + k * 4), drop = (1 - k) * 5;
  for (let i = 0; i < 5; i++) { x.fillStyle = FLAGS[i]; x.beginPath(); x.moveTo(2, -128 + i * 21); for (let j = 0; j < 4; j++) x.lineTo(reach + f(i * 3 + j), -128 + i * 21 + j * 7 + drop); x.lineTo(2, -107 + i * 21); x.fill(); }
  x.fillStyle = '#2a103030'; for (const [u, v] of [[.3, .12], [.68, .1]] as const) { x.beginPath(); for (let i = 0; i < 16; i++) x.lineTo(2 + (reach + f(i) - 2) * u + f(i + 1) * .3, -128 + i * 7 + drop * u); for (let i = 15; i >= 0; i--) x.lineTo(2 + (reach + f(i) - 2) * (u + v) + f(i + 1) * .3, -128 + i * 7 + drop * u); x.fill(); }
});
const cracks = (x0: number, y0: number, w: number, h: number, n: number, seed = 0) => { for (let i = 0; i < n; i++) { const q = x0 + rnd(i + seed) * w, y = y0 + rnd(i + seed + 9) * h, l = 8 + rnd(i + 3) * 24; line('#5a242440', 1.6, q, y, q + l * .5, y + 1.6, q + l, y); line('#ffe8c050', 1.2, q, y + 1.8, q + l * .5, y + 3.4, q + l, y + 1.8); } };   // ledges in the rock
export const caves = still('caves', [-194, -274, 382, 276], () => { // the sky caves, cut high into a cliff nobody can reach
  poly('#c07a50', -190, 0, -176, -120, -150, -196, -96, -214, -60, -262, 10, -270, 64, -236, 120, -226, 160, -150, 184, 0);
  poly('#d89a64', -176, -120, -150, -196, -96, -214, -60, -262, 10, -270, 64, -236, 120, -226, 140, -190, 40, -196, -60, -176, -140, -150);
  poly('#a85c40', -186, -36, -100, -56, 20, -44, 100, -60, 178, -40, 184, 0, -190, 0); poly('#e3b47a', -184, -54, -100, -76, 20, -64, 100, -80, 175, -58, 178, -42, 100, -62, 20, -46, -100, -58, -186, -38);
  for (let i = 0; i < 11; i++) line('#8a443226', 8, -150 + i * 29, -190 + rnd(i) * 40, -158 + i * 31, 0); cracks(-150, -190, 270, 180, 70); cracks(-60, -240, 120, 50, 12, 5);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 7 - r; i++) if (rnd(i + r * 9) > .18) hole(-118 + i * 36 + r * 16 + rnd(i + r) * 8, -116 - r * 44 + rnd(i * 3 + r) * 9, 13 + rnd(i + 20) * 6, 18);
  line(WOOD, 2.4, -14, 0, -14, -94); line(WOOD, 2.4, -2, 0, -2, -94); for (let i = 1; i < 10; i++) line(WOOD, 2, -14, -i * 10, -2, -i * 10);
});
export const crag = still('crag', [-70, -194, 140, 196], () => { // rock tower with a flat top, where the snow leopard waits
  poly('#c99a78', -60, 0, -50, -70, -58, -120, -46, -170, -62, -186, 62, -186, 48, -168, 54, -110, 46, -60, 62, 0);
  poly('#b5806a', 14, 0, 22, -80, 16, -150, 40, -186, 62, -186, 48, -168, 54, -110, 46, -60, 62, 0);
  for (const y of [-46, -92, -138]) poly('#e0b890', -52, y, 0, y + 5, 50, y - 3, 50, y + 7, 0, y + 15, -52, y + 10);
  cracks(-44, -170, 62, 160, 34, 3); rr('#a87a5c', -66, -188, 132, 10.6, 4); rr('#e8c8a0', -66, -190, 132, 9, 4); rect('#fff0d0', -63, -190, 126, 1.8); hole(-24, -128, 26, 34);
});
export const gompa = still('gompa', [-112, -194, 224, 196], () => { // red monastery with a gilded roof
  poly(RED, -108, 0, -100, -112, 100, -112, 108, 0); poly(DEEP, 70, 0, 66, -112, 100, -112, 108, 0); plaster(-100, -90, 160, 86, 9); rect('#3a101850', -104, -96, 208, 10); rect(DEEP, -104, -112, 208, 16); for (let i = 0; i < 12; i++) ell(GOLD, -92 + i * 16.8, -104, 3); rect(WHITE, -104, -96, 208, 4);
  for (const q of [-70, 70]) { pane(q, -78, 28, 30); pane(q, -36, 24, 22); } rect(DARK, -24, -58, 48, 58); rect('#c9722c', -19, -52, 38, 52); line(DARK, 2, 0, -52, 0, 0); for (const q of [-5, 5]) ell(GOLD, q, -26, 2.6); poly(OCHRE, -34, -58, 34, -58, 28, -68, -28, -68);
  rect(RED, -46, -146, 92, 34); rect(WHITE, -48, -118, 96, 4); pane(0, -142, 26, 18); poly(GOLD, -62, -144, -44, -166, 44, -166, 62, -144); poly('#d9951a', 10, -144, 14, -166, 44, -166, 62, -144); ell(GOLD, 0, -172, 7); poly(GOLD, -3, -176, 0, -190, 3, -176);
  for (const q of [-92, 92]) { rr('#d9951a', q - 6, -132, 12, 20, 3); rr(GOLD, q - 6, -132, 12, 4, 2); }
});
export const gate = still('gate', [-154, -196, 566, 198], () => { // the wall and gate of Lo Manthang
  rect('#e8d5b8', -150, -118, 560, 118); rect('#d3b794', -150, -14, 560, 14); rect(RED, -150, -118, 560, 10); for (let i = 0; i < 19; i++) rect('#c9966a', -146 + i * 30, -128, 17, 10);
  plaster(-150, -106, 556, 88, 4); for (let i = 0; i < 19; i++) { rect('#f0cda0', -146 + i * 30, -128, 17, 2); rect('#4a1f2430', -146 + i * 30, -120, 17, 2); } stones(-150, -12, 560, 12, ['#a59688', '#8d7f78', '#bcab98'], 3, 15);
  poly(WHITE, -62, 0, -54, -176, 54, -176, 62, 0); poly(DIM, 36, 0, 34, -176, 54, -176, 62, 0); rect(RED, -57, -176, 114, 16); rect('#8a5a3c', -62, -184, 124, 8); firewood(-60, -184, 120);
  plaster(-56, -158, 90, 70, 11); rect(DARK, -32, -84, 64, 84); rect('#5a3428', -26, -78, 52, 78); rect(OCHRE, -38, -92, 76, 8); for (let i = 0; i < 8; i++) rect(FLAGS[i % 5], -36 + i * 9, -84, 9, 5); pane(0, -142, 32, 30);
}, () => { for (const q of [-46, 46]) { line(WOOD, 2.6, q, -184, q, -226); FLAGS.forEach((c, i) => rect(c, q, -226 + i * 6, 11 + sin(game.clock * 6 + i) * 2, 6)); }
});
export function tuin(b: Boat, bob: number) {                   // basket on a wire. Its floor is the platform
  const y = b.y + bob, top = b.y - 84, l = b.a - 24, r = b.b + b.w + 24, g = b.y + 24, c = b.x + b.w / 2, sag = (q: number) => top + sin((q - l) / (r - l) * Math.PI) * 10;
  const H = g - top + 8; for (const q of [l, r]) { const d = q === l ? -26 : 26; stamp(`tuin${H}:${d}`, q, g, 1, [-34, -H - 6, 68, H + 8], () => { post(0, -H + 14, 0, 6, 'sal', d); post(0, -H, 0, 10); lash(0, -H + 6, 10); lash(d * .06, -H + 17, 11); ell('#a87a54', 0, -H, 5, 2.4); }); }
  x.strokeStyle = '#4a4450'; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= 20; i++) { const q = l + (r - l) * i / 20; x.lineTo(q, sag(q)); } x.stroke();
  for (const q of [c - 22, c + 22]) { const v = sag(q); ell('#4a4450', q, v - 3, 7); ell('#b9b0a8', q, v - 3, 3); const a = b.x / 7; line('#4a4450', 1.6, q - 3 * cos(a), v - 3 - 3 * sin(a), q + 3 * cos(a), v - 3 + 3 * sin(a)); }
  for (const d of [-1, 1]) line('#c9a878', 2.4, c + d * 22, sag(c) + 4, c + d * (b.w / 2 - 3), y - 18, c + d * (b.w / 2 - 3), y + 2);
  stamp('basket' + b.w, b.x, y, 1, [-6, -3, b.w + 12, 30], () => {
    const w = b.w; poly('#4a2c18', -2, 3, w + 2, 3, w - 9, 25, 9, 25); for (let r = 0; r < 4; r++) for (let q = 0; q < w; q += 8) { const u = 5 + r * 5, k = r * 2.8, a = Math.max(k, q + (r % 2) * 4), e = Math.min(w - k, q + 7 + (r % 2) * 4); if (e > a) { rr(r % 2 ? '#c9945a' : '#b07c44', a, u, e - a, 4.2, 1.6); rect('#f0cc9060', a + 1, u, e - a - 2, 1.2); } }
    rr('#6b4422', -4, -1, w + 8, 7.6, 3); rr('#e2b478', -4, -1, w + 8, 5.4, 2.6); for (let q = 0; q < w; q += 9) line('#8a5a30', 1.4, q, 0, q + 3, 4); rect('#ffe6b8', -2, -1, w + 4, 1.4);
  });
}
