// The plain around Janakpur: a wide sky, the white palace of a temple far off, mango groves, yellow mustard and ponds. look.fair adds the fair, look.dusk the festival evening, look.painted is the inside of a wall painting.
import type { Colours, Fill, Paint } from '../../types.ts';
import { clamp } from '../../config.ts';
import { game } from '../../state.ts';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from '../canvas.ts';
import { at, tile, sun, clouds } from '../nature.ts';
import { hills, strip } from '../land.ts';
import * as P from '../mithila.ts';
const { sin, cos, abs, floor, PI } = Math, TAU = PI * 2;

type Pair = [string, string];
type Scene = { sky: string[]; sun: Pair; cloud: Pair; far: Colours; haze: string; wall: Colours; trim: Colours; arch: string; green: Colours; mustard: Colours; field: Pair; pond: Pair; step: Pair; air: string; foot: string; lit?: boolean };
const DAY: Scene = { sky: ['#1488bc', '#58bfd4', '#bfe8dc', '#fff0c4'], sun: ['#fffbe2', '#fff0b0'], cloud: ['#ffffff', '#b4d8e0'], far: ['#4f8f86', '#7cb49a', '#c4dca8'], haze: '#cfe8d4', wall: ['#a8bcd8', '#e6ecf4', '#ffffff'], trim: ['#e0605c', '#3f8fc0', '#f0b838'], arch: '#7a94b8', green: ['#1f6a48', '#3f9558', '#9acb5c'], mustard: ['#d8a81c', '#f8d43c', '#fff08a'], field: ['#4a9a4c', '#86c454'], pond: ['#5cc0d0', '#c8f0ec'], step: ['#d8a080', '#f0c8a8'], air: '#d8ecc4', foot: '#6fae4c' };
const NOON: Scene = { ...DAY, sky: ['#0f6ec8', '#3fa4e8', '#a8def4', '#fff4d0'], cloud: ['#ffffff', '#a8cdea'], haze: '#c8e4ec', air: '#dcecc8' };
const DUSK: Scene = { sky: ['#b82a72', '#ee5f64', '#ffa24a', '#ffe08c'], sun: ['#fff6d0', '#ffd070'], cloud: ['#ffd0a0', '#c84a78'], far: ['#8a4468', '#b46470', '#f0a878'], haze: '#ffc088', wall: ['#c88aa4', '#fbd8c4', '#fff4dc'], trim: ['#c83a5c', '#7a5ca8', '#f8b030'], arch: '#a05a7c', green: ['#4a3458', '#7a4c60', '#d08a5c'], mustard: ['#c87a28', '#f0a83c', '#ffd86c'], field: ['#7a5a4c', '#b07c50'], pond: ['#f08a70', '#ffe0a8'], step: ['#a85c58', '#e09a78'], air: '#f8b878', foot: '#8a5a50', lit: true };

function dome(a: number, b: number, r: number, C: Scene, k = 1.15) {            // a white dome with its gilt point. b: its foot
  x.fillStyle = grad(a - r, 0, a + r, 0, ...C.wall); x.beginPath(); x.moveTo(a - r * .86, b); x.bezierCurveTo(a - r * 1.3, b - r * .8, a - r * .6, b - r * k * 1.1, a, b - r * k * 1.36); x.bezierCurveTo(a + r * .6, b - r * k * 1.1, a + r * 1.3, b - r * .8, a + r * .86, b); x.fill(); rect(C.trim[2], a - r * .9, b - 1, r * 1.8, 1.8); line(C.trim[2], 1.3, a, b - r * k * 1.3, a, b - r * k * 1.36 - r * .5); ell(C.trim[2], a, b - r * k * 1.4, 1.4);
}
function kiosk(a: number, b: number, w: number, C: Scene) {                     // a small open tower with a dome
  rect(C.wall[1], a - w, b - 2, w * 2, 2.4); for (const q of [-.8, -.27, .27, .8]) rect(q > 0 ? C.wall[2] : C.wall[1], a + q * w - .9, b - w * 1.5, 1.8, w * 1.5); rect(C.arch, a - w * .2, b - w * 1.4, w * .4, w * 1.3); rect(C.wall[2], a - w * 1.15, b - w * 1.6, w * 2.3, 2); rect(C.trim[0], a - w * 1.1, b - w * 1.6 + 2, w * 2.2, 1); dome(a, b - w * 1.6, w * .9, C);
}
function mandir(C: Scene) {                             // seen across the fields: three storeys, wings, corner towers and a crowd of domes. 460 wide, its foot on 190
  const Y = 190, floors = (l: number, r: number, top: number, n: number, gap: number) => { rect(grad(l, 0, r, 0, C.wall[1], C.wall[2], C.wall[1]), l, top, r - l, Y - top); const h = (Y - top) / n; for (let k = 0; k < n; k++) { const y = top + k * h; rect(C.wall[2], l - 2, y - 1, r - l + 4, 3); rect(C.trim[(k + 1) % 3], l, y + 2.4, r - l, 1.5); const m = floor((r - l - 6) / gap), e = (r - l) / m; for (let i = 0; i < m; i++) { const q = l + (i + .5) * e; rr(C.wall[2], q - gap * .36, y + h * .22, gap * .72, h * .74, [gap * .36, gap * .36, 0, 0]); rr(C.lit ? '#ffd88a' : C.arch, q - gap * .25, y + h * .32, gap * .5, h * .64, [gap * .25, gap * .25, 0, 0]); line(C.wall[1], .8, q, y + h * .34, q, y + h * .94); } } };
  for (const d of [-1, 1]) floors(d < 0 ? 40 : 310, d < 0 ? 150 : 420, 134, 2, 11); floors(150, 310, 112, 3, 12.6);
  for (let i = 0; i < 6; i++) for (const d of [-1, 1]) kiosk(230 + d * (92 + i * 17), 134, i % 2 ? 4.6 : 6.2, C); for (let i = 0; i < 4; i++) for (const d of [-1, 1]) kiosk(230 + d * (24 + i * 16.5), 112, 5.4, C);
  floors(188, 272, 78, 1, 11); for (const d of [-1, 1]) kiosk(230 + d * 38, 78, 7, C); rect(C.wall[1], 208, 60, 44, 20); rect(C.trim[0], 206, 60, 48, 2); for (let i = 0; i < 4; i++) rr(C.lit ? '#ffd88a' : C.arch, 212 + i * 10, 65, 6, 13, [3, 3, 0, 0]); dome(230, 60, 23, C, 1.2); kiosk(204, 62, 5, C); kiosk(256, 62, 5, C);
  for (const q of [34, 426]) { rect(grad(q - 14, 0, q + 14, 0, ...C.wall), q - 13, 104, 26, Y - 104); for (let k = 0; k < 3; k++) { rect(C.wall[2], q - 16, 104 + k * 29, 32, 3); rect(C.trim[k], q - 14, 107 + k * 29, 28, 1.6); rr(C.lit ? '#ffd88a' : C.arch, q - 4.4, 112 + k * 29, 8.8, 17, [4.4, 4.4, 0, 0]); } kiosk(q, 104, 11, C); }
  rr(C.wall[2], 211, 149, 38, 41, [19, 19, 0, 0]); rr(C.trim[2], 215, 153, 30, 37, [15, 15, 0, 0]); rr(C.wall[2], 217, 155, 26, 35, [13, 13, 0, 0]); rr(C.lit ? '#fff0b0' : '#5a7aa4', 219, 157, 22, 33, [11, 11, 0, 0]);
  if (C.lit) for (let i = 0; i < 150; i++) { const l = i % 5, a = 36 + rnd(i) * 390, b = [104, 133, 111, 160, 150][l] + 2; if (l === 0 && a > 60 && a < 400 || l === 2 && (a < 150 || a > 310)) continue; ell(['#fff4b0', '#ff9a5c', '#ffe05c'][i % 3], a, b, 1.3); }
}
const bush = (a: number, b: number, r: number, C: Scene, k: number) => { ell(C.green[0], a, b - r * .74, r * .96, r * .74); for (let i = 0; i < 46; i++) { const u = rnd(i + k) * TAU, v = Math.sqrt(rnd(i + k + 40)), q = cos(u) * v * r, y = sin(u) * v * r * .74, lit = y / r * -.8 + q / r * .4 + rnd(i + k + 9) * .5; ell(lit > .55 ? C.green[2] : lit > -.1 ? C.green[1] : C.green[0], a + q, b - r * .76 + y, r * .2, r * .14, rnd(i)); } };
const tal = (a: number, b: number, h: number, C: Scene, k: number) => { line(C.green[0], h * .035, a, b, a + 1, b - h); for (let i = 0; i < 13; i++) { const u = i / 12 * TAU + k; line(sin(u) < 0 ? C.green[2] : C.green[i % 2], h * .022, a, b - h, a + cos(u) * h * .2, b - h + sin(u) * h * .16); } ell(C.green[1], a, b - h, h * .085, h * .07); };
function hut(a: number, b: number, w: number, C: Scene, k: number) {                    // a mud house with a painted wall
  const h = w * .62, c = C.lit ? ['#c06a5c', '#e09070', '#a85a64'][k % 3] : ['#e8b070', '#d88858', '#f0d8a8'][k % 3]; rect(c, a, b - h, w, h); rect('#ffffff30', a + w * .6, b - h, w * .4, h); rect(C.trim[0], a, b - h * .22, w, h * .22); for (let i = 0; i < 4; i++) ell(['#ffffff', C.trim[1], C.trim[2]][(i + k) % 3], a + w * (.14 + i * .24), b - h * .55, w * .055); rr('#5a2c24', a + w * .4, b - h * .7, w * .2, h * .7, 1); poly(C.lit ? '#7a3c44' : '#a0683c', a - w * .1, b - h * .9, a + w * .16, b - h * 1.7, a + w * .84, b - h * 1.7, a + w * 1.1, b - h * .9); line('#ffffff50', 1, a + w * .16, b - h * 1.7, a + w * .84, b - h * 1.7);
}
const village = (key: string, C: Scene) => strip(key, 1200, 76, 1.5, () => { // far houses among the trees
  for (let i = 0; i < 46; i++) { const a = rnd(i) * 1200, r = 9 + rnd(i + 7) * 11; for (const o of [0, 1200, -1200]) if (a + o > -30 && a + o < 1230) bush(a + o, 58, r, C, i); } for (const [a, h] of [[90, 48], [104, 38], [420, 52], [640, 44], [652, 54], [900, 46], [1090, 50]] as const) tal(a, 58, h, C, a); for (let i = 0; i < 9; i++) hut(40 + i * 131 + rnd(i) * 30, 62, 24 + rnd(i + 3) * 9, C, i);
  const g = grad(0, 30, 0, 64, C.haze + '00', C.haze + '90'); rect(g, 0, 0, 1200, 64); rect(C.mustard[1], 0, 62, 1200, 14); for (let i = 0; i < 260; i++) ell(C.mustard[i % 3], rnd(i) * 1200, 63 + rnd(i + 9) * 12, 6 + rnd(i) * 9, 1.2);
}, C.mustard[1]);
const fields = (key: string, C: Scene) => strip(key, 1500, 270, 1.4, () => { // near fields: mustard in flower, young wheat and a pond with steps
  x.translate(0, 100);                           // room for the tree tops
  rect(C.field[0], 0, 34, 1500, 136); const bed = (y: number, h: number, a: string, b: string) => { for (let i = 0; i < 1500 * h / 60; i++) { const q = rnd(i + y) * 1500, v = y + rnd(i + y + 9) * h; line(i % 3 ? a : b, 1.8, q, v + 5, q + rnd(i) * 3 - 1.5, v - 2); } };
  for (let i = 0; i < 5; i++) { const y = 34 + i * 27, c = i % 2 ? C.field : [C.mustard[0], C.mustard[1]]; rect(c[0], 0, y, 1500, 27); bed(y, 24, c[1], i % 2 ? C.green[2] : C.mustard[2]); rect(C.green[0] + '60', 0, y + 24, 1500, 3); }
  for (const [a, w] of [[210, 270], [960, 330]] as const) { for (let k = 0; k < 3; k++) rect(k % 2 ? C.step[0] : C.step[1], a - 18 + k * 7, 40 + k * 6, w + 36 - k * 14, 6); rect(grad(0, 58, 0, 100, C.pond[1], C.pond[0]), a, 58, w, 44); for (let i = 0; i < 16; i++) line('#ffffff90', 1.4, a + 14 + rnd(i) * (w - 60), 64 + rnd(i + 5) * 34, a + 32 + rnd(i) * (w - 60), 64 + rnd(i + 5) * 34); for (let i = 0; i < 9; i++) { ell(C.green[1], a + 20 + rnd(i + 3) * (w - 40), 78 + rnd(i) * 18, 7, 2); if (i % 2) ell('#f078a4', a + 20 + rnd(i + 3) * (w - 40), 75 + rnd(i) * 18, 3, 2.4); } rect(C.step[0], a - 18, 100, w + 36, 5); }
  for (const [a, r, b] of [[40, 34, 44], [120, 25, 40], [560, 40, 48], [640, 28, 42], [820, 36, 46], [1370, 38, 47], [1440, 27, 42]] as const) { line(C.green[0], r * .2, a, b + 2, a, b - r * .8); bush(a, b - r * .5, r, C, a); } for (const [a, h] of [[170, 104], [505, 88], [720, 112], [738, 86], [1330, 100]] as const) tal(a, 46, h, C, a); for (const [a, k] of [[330, 1], [780, 0], [1110, 2]] as const) hut(a, 42, 48, C, k);
  rect(grad(0, 110, 0, 170, C.air + '00', C.foot), 0, 110, 1500, 60);
}, C.foot);
const fair = (C: Scene) => strip('janfair', 1200, 150, 1.5, () => {   // tents and small wheels on the far side of the field
  const y = 128, W = [['#e2443c', '#fff3dc'], ['#1f9a94', '#ffe08a'], ['#d84a86', '#fff3dc'], ['#f0a818', '#fff3dc'], ['#3a7ac8', '#fff3dc']];
  for (const [a, r] of [[180, 44], [760, 56]] as const) { line('#7a6a8a', 3, a - r * .5, y, a, y - r - 12, a + r * .5, y); x.strokeStyle = '#d85a74'; x.lineWidth = 2.4; x.beginPath(); x.arc(a, y - r - 12, r, 0, TAU); x.stroke(); for (let i = 0; i < 10; i++) { const u = i / 10 * TAU; line('#6ab0b8', 1.2, a, y - r - 12, a + cos(u) * r, y - r - 12 + sin(u) * r); ell(W[i % 5][0], a + cos(u) * r, y - r - 9 + sin(u) * r, 4.6, 3.8); } }
  for (let i = 0; i < 17; i++) { const a = i * 71 + rnd(i) * 20, w = 38 + rnd(i + 5) * 26, h = 26 + rnd(i + 8) * 20, [c, d] = W[i % 5]; for (let k = 0; k < 6; k++) { const u = k / 6, v = (k + 1) / 6; poly(k % 2 ? d : c, a + w * u, y - h * .5, a + w * v, y - h * .5, a + w * v, y + 8, a + w * u, y + 8); poly(k % 2 ? d : c, a + w * (.4 + u * .2), y - h * 1.2, a + w * (.4 + v * .2), y - h * 1.2, a + w * (v * 1.2 - .1), y - h * .5, a + w * (u * 1.2 - .1), y - h * .5); } line('#6a5a6a', 1.4, a + w / 2, y - h * 1.2, a + w / 2, y - h * 1.2 - 9); poly(c, a + w / 2, y - h * 1.2 - 9, a + w / 2 + 9, y - h * 1.2 - 6, a + w / 2, y - h * 1.2 - 3); }
  for (let i = 0; i < 130; i++) { const a = rnd(i) * 1200, b = y + 2 + rnd(i + 60) * 9; ell(['#c83c50', '#e8a020', '#2f8a94', '#8a4a9c', '#e8e0d4', '#3a6ab0'][i % 6], a, b, 2.4, 4); ell('#6a4030', a, b - 5, 1.8); }
  rect(grad(0, 40, 0, 134, C.haze + '00', C.haze + '88'), 0, 0, 1200, 134); rect(C.field[1], 0, y + 10, 1200, 14); for (let i = 0; i < 100; i++) ell(C.green[i % 3] + '90', rnd(i) * 1200, y + 14 + rnd(i + 9) * 8, 9, 1.4);
}, C.field[1]);

/* Inside the painting: the washed wall, and the pale figures that other hands have painted on it. */
const TINT = ['#f0d2a4', '#efc4a0', '#d6d8a8', '#c0d4cc', '#f0c4b4'];
const washed = () => strip('mithilawall', 1200, 460, 1, g => {
  rect('#fbecc9', 0, 0, 1200, 460); for (let i = 0; i < 240; i++) { const a = rnd(i) * 1200; for (const o of [0, -1200, 1200]) ell(i % 2 ? '#f4dfb230' : '#fff8e440', a + o, rnd(i + 300) * 460, 20 + rnd(i) * 50, 3 + rnd(i + 5) * 6); }
  g.save(); const L = '#d9b487', o = (c: Fill, path: Paint) => { x.beginPath(); path(); if (c) { x.fillStyle = c; x.fill(); } x.strokeStyle = L; x.lineWidth = 2.4; x.stroke(); };
  const flower = (a: number, b: number, r: number, n: number, c: number) => { for (let i = 0; i < n; i++) { const u = i / n * TAU; o(TINT[(c + i % 2) % 5], () => x.ellipse(a + cos(u) * r * .64, b + sin(u) * r * .64, r * .34, r * .17, u, 0, TAU)); } o(TINT[(c + 2) % 5], () => x.arc(a, b, r * .3, 0, TAU)); x.beginPath(); x.arc(a, b, r * 1.08, 0, TAU); x.stroke(); x.beginPath(); x.arc(a, b, r * 1.18, 0, TAU); x.stroke(); };
  const machh = (a: number, b: number, l: number, d: number, c: number) => { g.save(); g.translate(a, b); g.scale(d, 1); o(TINT[c % 5], () => { x.moveTo(l, 0); x.bezierCurveTo(l * .5, -l * .5, -l * .3, -l * .46, -l * .6, 0); x.bezierCurveTo(-l * .3, l * .46, l * .5, l * .5, l, 0); }); o(TINT[(c + 1) % 5], () => { x.moveTo(-l * .56, 0); x.lineTo(-l, -l * .34); x.lineTo(-l * .84, 0); x.lineTo(-l, l * .34); x.closePath(); }); for (let i = -3; i < 3; i++) { x.beginPath(); x.arc(i * l * .14, 0, l * .16, -1, 1); x.stroke(); } o('#fbecc9', () => x.arc(l * .62, -l * .06, l * .08, 0, TAU)); g.restore(); };
  const stem = (a: number, b: number, h: number, c: number) => { x.beginPath(); x.moveTo(a, b); x.lineTo(a, b - h); x.stroke(); for (let i = 1; i < h / 20; i++) for (const d of [-1, 1]) o(TINT[(c + i) % 5], () => x.ellipse(a + d * 17, b - i * 20 - 6, 15, 6, d * -.5, 0, TAU)); };
  const mor = (a: number, b: number, d: number, c: number) => { g.save(); g.translate(a, b); g.scale(d, 1); for (let i = 0; i < 7; i++) { const u = PI + .6 - i * .2; x.beginPath(); x.moveTo(-14, -30); x.lineTo(-14 + cos(u) * 76, -30 + sin(u) * 76); x.stroke(); o(TINT[(c + i) % 5], () => x.ellipse(-14 + cos(u) * 80, -30 + sin(u) * 80, 12, 9, u, 0, TAU)); } o(TINT[c % 5], () => { x.moveTo(-24, -32); x.bezierCurveTo(-10, -54, 6, -46, 12, -58); x.bezierCurveTo(16, -72, 14, -84, 26, -86); x.bezierCurveTo(38, -84, 34, -70, 30, -58); x.bezierCurveTo(32, -26, 12, -12, -4, -14); x.closePath(); }); o('#fbecc9', () => x.arc(27, -77, 3.4, 0, TAU)); g.restore(); };
  x.strokeStyle = L; x.lineWidth = 2.4; flower(140, 120, 62, 14, 0); flower(760, 96, 48, 12, 3); flower(1050, 150, 56, 14, 1); machh(330, 90, 54, 1, 2); machh(450, 150, 46, -1, 4); machh(900, 70, 50, -1, 0); machh(610, 190, 44, 1, 1);
  stem(300, 330, 150, 0); stem(560, 340, 100, 2); stem(880, 330, 170, 3); stem(1138, 340, 120, 1); mor(190, 340, 1, 3); mor(440, 335, -1, 1); mor(740, 340, 1, 0); mor(1030, 338, -1, 2);
  for (let i = 0; i < 90; i++) { const a = 10 + rnd(i + 3) * 1180, b = 14 + rnd(i + 60) * 330; o(TINT[i % 5], () => x.arc(a, b, 3 + rnd(i) * 3, 0, TAU)); } g.restore();
  for (const y of [350]) { rect('#e8b98a', 0, y, 1200, 110); for (let q = 0; q < 1200; q += 30) { o(TINT[floor(q / 30) % 5], () => { x.moveTo(q, y + 34); x.lineTo(q + 15, y + 6); x.lineTo(q + 30, y + 34); }); o('#fbecc9', () => x.arc(q + 15, y + 52, 9, 0, TAU)); } rect(L, 0, y, 1200, 3); rect(L, 0, y + 36, 1200, 3); rect(L, 0, y + 66, 1200, 3); }
}, '#e8b98a');
function painting() {
  const { W, H } = view, { cam } = game, o = cam.x; at('janakpaint'); const lift = clamp((cam.y + 60) * .12, -46, 46), y = H * .5 + 236 - lift; rect('#fbecc9', 0, 0, W, H);
  tile(x, washed(), o * .22, y, W); const top = strip('mithilaedge', 240, 40, 1.5, () => { rect('#8a2c22', 0, 0, 240, 38); P.teeth(0, 240, 6, 18, 24, P.YEL, P.RED); P.rule(0, 240, 5, 2.4); P.rule(0, 240, 25, 2.4); for (let q = 0; q < 240; q += 12) { x.beginPath(); x.arc(q + 6, 27, 5.4, 0, PI); x.fillStyle = P.CREAM; x.fill(); x.strokeStyle = P.INK; x.lineWidth = 1.4; x.stroke(); } }); top.foot = null as unknown as undefined; tile(x, top, o * .22, 38, W);
}
export function janakpur() {
  const look = game.level.data.look; if (look.painted) return painting();
  const { W, H } = view, { cam, clock: t } = game, o = cam.x, mode = look.dusk ? 'dusk' : look.fair ? 'noon' : 'day', C = { dusk: DUSK, noon: NOON, day: DAY }[mode]; at('janakpur' + mode);
  const hz = H * .64 - clamp((cam.y - 60) * .06, -34, 20); rect(grad(0, 0, 0, hz + 30, ...C.sky), 0, 0, W, hz + 40);
  if (look.dusk) sun(x, W * .26, hz - 78, 40, ...C.sun, 5.5); else sun(x, W * .8, hz - (look.fair ? 226 : 176), 26, ...C.sun, 6);
  clouds(x, t, o, hz - (look.dusk ? 60 : 84), W, ...C.cloud, 70);
  tile(x, hills('jan0', { h: 60, sun: 1, haze: C.haze, rows: [{ y: 34, s: 3, n: 3, k: 2, size: 5, fog: .55, foot: .2, pal: C.far }] }), o * .05, hz + 30, W);
  const m = strip('mandir', 460, 196, 2, () => mandir(C)), px = W * .7 - 230 - o * .024; if (px > -470 && px < W) x.drawImage(m, px, hz - 178, 460, 196);
  if (look.fair) tile(x, fair(C), o * .15, hz + 44, W); else tile(x, village('janvil', C), o * .12, hz + 38, W);
  tile(x, fields('janfields', C), o * .28, hz + 172, W);
  if (look.dusk) for (let i = 0; i < 12; i++) { const m2 = W + 120, a = (((i * 97 - o * .05) % m2) + m2) % m2 - 60, u = (t * .02 + rnd(i)) % 1, b = hz - 10 - u * hz; x.globalAlpha = Math.min(1, u * 6, (1 - u) * 4); ell('#fff0a060', a, b, 9, 11); rr('#ffb83c', a - 4, b - 6, 8, 11, 3); x.globalAlpha = 1; }   // paper lanterns
  else for (let i = 0; i < 7; i++) { const m2 = W + 300, a = W - ((((t * 24 + i * 24 + o * .12) % m2) + m2) % m2) + 60, b = 60 + abs(i - 3) * 9 + sin(t + i) * 4, w = sin(t * 6 + i) * 4.4; line('#ffffff', 2, a - 8, b - w, a, b, a + 8, b - w); }                       // egrets over the ponds
}
