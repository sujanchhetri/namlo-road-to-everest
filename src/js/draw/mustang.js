// Mustang's scenery: layered cliffs, sky caves, chortens, mani walls, Lo houses, the city gate and the wire basket.
import { T, TAU } from '../config.js';
import { game } from '../state.js';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from './canvas.js';
import { stamp, sway, wall, halo } from './stamp.js';
import { post, lash, stones, tuft } from './timber.js';
import { breeze } from '../wind.js';
const { sin, cos } = Math;
const at = (a, b, s, f) => { x.save(); x.translate(a, b); x.scale(s, s); f(); x.restore(); };
const WHITE = '#f8eedc', DIM = '#d9c8b4', RED = '#a83e2c', DEEP = '#7d2c24', OCHRE = '#e0a03c', GREY = '#7d8494', DARK = '#33222a', GOLD = '#f8c94a', WOOD = '#6d4a34';
const FLAGS = ['#2f6fc4', '#fdf6e8', '#d2303c', '#3c9a50', '#f6c433'];

const hole = (a, b, w, h) => { rr('#ffe0b050', a - 3, b - 1, w + 6, h + 5, 6); rr('#3a1c2050', a - 2, b - 3, w + 4, h + 3, 7); x.fillStyle = grad(0, b, 0, b + h, '#1c0e16', '#5a342c'); x.beginPath(); x.roundRect(a, b, w, h, [w / 2.4, w / 2.4, 2, 2]); x.fill(); rect('#f0c88a66', a, b + h, w, 2.4); };
const layers = ([face, ...rock]) => wall('strata' + face, 720, 480, () => {   // twenty layers of rock, each with its own grain and a shadow under its lip
  rect(face, 0, 0, 720, 480); const turn = q => q / 720 * TAU, edge = (i, q) => i * 24 + sin(turn(q) * 2 + i * 1.7) * 5 + sin(turn(q) * 5 + i * 2.3) * 2.4 + sin(turn(q) * 17 + i) * .9;
  for (let i = -1; i < 21; i++) {
    const n = (i + 20) % 20, path = (a, b) => { x.beginPath(); for (let q = 0; q <= 720; q += 8) x.lineTo(q, edge(n, q) + (i - n) * 24 + a); for (let q = 720; q >= 0; q -= 8) x.lineTo(q, edge((n + 1) % 20, q) + (i + 1 - (n + 1) % 20) * 24 + b); x.closePath(); };
    x.fillStyle = n % 5 ? rock[Math.floor(rnd(n + 60) * 4)] : face; path(0, .5); x.fill(); x.save(); x.clip();
    for (let k = 1; k < 4; k++) { x.strokeStyle = k % 2 ? '#5a2a2426' : '#ffe8bc30'; x.lineWidth = k % 2 ? 1.6 : 1.2; x.beginPath(); for (let q = 0; q <= 720; q += 8) x.lineTo(q, edge(n, q) + (i - n) * 24 + k * 5.6 + sin(turn(q) * 7 + k) * 1.2); x.stroke(); }
    for (let k = 0; k < 16; k++) { const q = 10 + rnd(n * 20 + k) * 700, y = i * 24 + 5 + rnd(n * 9 + k) * 15; ell('#4a1f2430', q + .6, y + 1.2, 3 + rnd(k + n) * 4, 1.8); ell('#ffe0b04a', q, y, 2.6 + rnd(k + n) * 4, 1.3); }
    x.restore(); x.lineCap = 'butt'; for (const [c, w, o] of [['#4a1f2450', 3, 1.4], ['#ffe9bc55', 1.4, -.8]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); for (let q = 0; q <= 720; q += 8) x.lineTo(q, edge(n, q) + (i - n) * 24 + o); x.stroke(); }
  }
  for (let i = 0; i < 15; i++) { const q = 14 + i * 47 + rnd(i) * 20; rect(grad(q, 0, q + 12, 0, '#5a262400', '#5a262424', '#5a262400'), q, 0, 12, 480); rect(grad(q + 12, 0, q + 20, 0, '#ffe9bc00', '#ffe9bc26', '#ffe9bc00'), q + 12, 0, 8, 480); }   // rain gullies
});
export function strata(s, l, r, b) {             // rock layers line up from one cliff to the next
  x.fillStyle = layers(game.level.data.look.ground); x.fillRect(l, s.y, r - l, b - s.y);
  for (let q = Math.floor(s.x / 92) * 92; q < r; q += 92) { const a = q + rnd(q + 3) * 44, c = s.y + 78 + rnd(q + 5) * 60; if (a > l - 30 && c < b - 26 && a > s.x + 14 && a + 24 < s.x + s.w - 10 && rnd(q + 7) > .35) stamp('hole', a, c, 1, [-4, -4, 28, 32], () => hole(0, 0, 17, 20), { shade: 0 }); }
}
function pane(a, y, w = 24, h = 26) {            // black-framed Tibetan window under a small red eave
  poly(DARK, a - w / 2 - 2, y, a + w / 2 + 2, y, a + w / 2 + 6, y + h + 5, a - w / 2 - 6, y + h + 5);
  rect('#8fb4c9', a - w / 2 + 2, y + 4, w - 4, h - 4); line(WOOD, 2, a, y + 4, a, y + h); line(WOOD, 2, a - w / 2 + 2, y + h / 2 + 2, a + w / 2 - 2, y + h / 2 + 2);
  rect(RED, a - w / 2 - 6, y - 5, w + 12, 5); for (let i = 0; i < 4; i++) rect(FLAGS[i + 1], a - w / 2 - 4 + i * (w + 8) / 4, y, (w + 8) / 4, 4);
}
function firewood(a, y, w) { for (let q = a + 4, i = 0; q < a + w - 2; q += 7, i++) { ell(i % 3 ? '#9a6b42' : '#7d5232', q, y - 3.4, 3.7); ell('#d9ad74', q, y - 3.4, 1.8); } }
export function house(s) {                       // a Lo house: whitewash, a red band, firewood along the flat roof
  const base = game.level.data.look.street * T, { x: a, y: b, w } = s, h = base - b + 4, n = Math.max(2, Math.floor(w / 84)), gap = w / n;
  rect(WHITE, a, b, w, h); poly(DIM, a + w * .82, b, a + w, b, a + w, b + h, a + w * .9, b + h);
  rect(RED, a, b + 6, w, 9); firewood(a, b + 9, w); rect('#8a5a3c', a - 4, b, w + 8, 6); rect('#c9966a', a - 4, b, w + 8, 2.6);
  for (let i = 0; i < n; i++) { const q = a + gap * (i + .5); if (h > 128) pane(q, b + 32); if (i % 2) pane(q, base - 52); else { rect(DARK, q - 15, base - 46, 30, 48); rect('#8a3a2a', q - 11, base - 42, 22, 44); ell(GOLD, q + 6, base - 20, 2); } }
}
export const loHouse = (a, b, s = 1) => at(a, b, s, () => {
  poly(WHITE, 2, 0, 6, -84, 106, -84, 110, 0); poly(DIM, 92, 0, 92, -84, 106, -84, 110, 0); rect(RED, 5, -80, 102, 8);
  rect('#8a5a3c', 0, -88, 112, 6); firewood(2, -88, 108); pane(32, -62); pane(78, -62); rect(DARK, 40, -34, 30, 34); rect('#8a3a2a', 44, -30, 22, 30);
  for (const q of [4, 108]) { line(WOOD, 2, q, -88, q, -122); FLAGS.forEach((c, i) => rect(c, q, -122 + i * 5, 7 + sin(game.clock * 6 + i) * 1.5, 5)); }
});
export const chorten = (a, b, s = 1) => at(a, b, s, () => { // stepped shrine in the red, white and grey of Lo
  rect(GREY, -42, -12, 84, 12); rect(WHITE, -36, -22, 72, 10); rect(RED, -36, -46, 72, 24); for (let i = 0; i < 4; i++) rect(i % 2 ? WHITE : GREY, -31 + i * 17, -43, 11, 18);
  rect(OCHRE, -40, -51, 80, 6); for (let i = 0; i < 3; i++) rect(i % 2 ? DIM : WHITE, -30 + i * 5, -58 - i * 6, 60 - i * 10, 7);
  x.fillStyle = WHITE; x.beginPath(); x.moveTo(-17, -74); x.quadraticCurveTo(-27, -104, 0, -106); x.quadraticCurveTo(27, -104, 17, -74); x.fill();
  x.fillStyle = DIM; x.beginPath(); x.moveTo(6, -74); x.quadraticCurveTo(14, -100, 0, -106); x.quadraticCurveTo(27, -104, 17, -74); x.fill();
  rr(RED, -7, -94, 14, 17, 5); rect(OCHRE, -9, -112, 18, 7); for (let i = 0; i < 7; i++) rect(i % 2 ? GOLD : RED, -6 + i * .7, -116 - i * 4, 12 - i * 1.4, 4); rect(GOLD, -8, -144, 16, 3); ell(GOLD, 0, -149, 3.6);
});
export const mani = (a, b, s = 1) => at(a, b, s, () => { // carved stones, with a row of turning prayer wheels
  rect(GREY, 0, -36, 150, 36); rect(RED, 0, -40, 150, 7); rect('#8a5a3c', -5, -46, 160, 6); for (let i = 0; i < 3; i++) rect(i % 2 ? WHITE : OCHRE, i * 50, -7, 50, 7);
  for (let i = 0; i < 7; i++) { const q = 14 + i * 20.4, k = (game.clock * .5 + i * .3) % 1; rr('#8c1a34', q - 7, -30, 14, 20, 3); rect(GOLD, q - 7, -30, 14, 3); rect(GOLD, q - 7, -13, 14, 3); x.globalAlpha = sin(k * Math.PI); rect(GOLD, q - 6 + k * 9, -24, 3, 8); x.globalAlpha = 1; }
  for (let i = 0; i < 9; i++) { const q = 6 + i * 16; rr(i % 2 ? '#a3a3a8' : '#8c8a94', q, -53 - (i % 3) * 2, 14, 9, 3); line('#5f5a68', 1.2, q + 3, -49 - (i % 3) * 2, q + 11, -49 - (i % 3) * 2); }
});
export const poplar = (a, b, s = 1) => at(a, b, s, () => {
  const k = breeze(a), w = sin(game.clock * (1.2 + k * 3) + a) * 2 + k * 5;
  poly('#8a7a68', -5, 0, -3, -60, 3, -60, 5, 0);
  for (const [y, r, h, c] of [[-46, 13, 24, '#6f8f3c'], [-78, 16, 32, '#85a344'], [-110, 11, 26, '#9cb850']]) ell(c, w * -y / 110, y, r, h, .03 * w); ell('#c3d470', w * .8 - 5, -92, 5, 18, .03 * w);
});
export const darchog = (a, b, s = 1) => at(a, b, s, () => { // tall flag pole: the wind gauge of every village
  const k = breeze(a), t = game.clock, reach = 8 + k * 26;
  line(WOOD, 4, 0, 0, 0, -132); ell(GOLD, 0, -135, 4); for (let i = 0; i < 3; i++) rr('#9a8b88', -14 + i * 10, -8 - (i % 2) * 5, 12, 9, 3);
  for (let i = 0; i < 15; i++) { const y = -128 + i * 7, f = q => sin(t * (3 + k * 14) + q * .7) * (2 + k * 4), l = reach + f(i), m = reach + f(i + 1), drop = (1 - k) * 5; poly(FLAGS[Math.floor(i / 3)], 2, y, l, y + drop, m, y + 7 + drop, 2, y + 7); }
});
export const caves = (a, b, s = 1) => at(a, b, s, () => { // the sky caves, cut high into a cliff nobody can reach
  poly('#c07a50', -190, 0, -176, -120, -150, -196, -96, -214, -60, -262, 10, -270, 64, -236, 120, -226, 160, -150, 184, 0);
  poly('#d89a64', -176, -120, -150, -196, -96, -214, -60, -262, 10, -270, 64, -236, 120, -226, 140, -190, 40, -196, -60, -176, -140, -150);
  poly('#a85c40', -186, -36, -100, -56, 20, -44, 100, -60, 178, -40, 184, 0, -190, 0); poly('#e3b47a', -184, -54, -100, -76, 20, -64, 100, -80, 175, -58, 178, -42, 100, -62, 20, -46, -100, -58, -186, -38);
  for (let i = 0; i < 11; i++) line('#8a443226', 8, -150 + i * 29, -190 + rnd(i) * 40, -158 + i * 31, 0);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 7 - r; i++) if (rnd(i + r * 9) > .18) hole(-118 + i * 36 + r * 16 + rnd(i + r) * 8, -116 - r * 44 + rnd(i * 3 + r) * 9, 13 + rnd(i + 20) * 6, 18);
  line(WOOD, 2.4, -14, 0, -14, -94); line(WOOD, 2.4, -2, 0, -2, -94); for (let i = 1; i < 10; i++) line(WOOD, 2, -14, -i * 10, -2, -i * 10);
});
export const crag = (a, b, s = 1) => at(a, b, s, () => { // rock tower with a flat top, where the snow leopard waits
  poly('#c99a78', -60, 0, -50, -70, -58, -120, -46, -170, -62, -186, 62, -186, 48, -168, 54, -110, 46, -60, 62, 0);
  poly('#b5806a', 14, 0, 22, -80, 16, -150, 40, -186, 62, -186, 48, -168, 54, -110, 46, -60, 62, 0);
  for (const y of [-46, -92, -138]) poly('#e0b890', -52, y, 0, y + 5, 50, y - 3, 50, y + 7, 0, y + 15, -52, y + 10);
  rr('#e8c8a0', -66, -190, 132, 11, 4); hole(-24, -128, 26, 34);
});
export const gompa = (a, b, s = 1) => at(a, b, s, () => { // red monastery with a gilded roof
  poly(RED, -108, 0, -100, -112, 100, -112, 108, 0); poly(DEEP, 70, 0, 66, -112, 100, -112, 108, 0); rect(DEEP, -104, -112, 208, 16); for (let i = 0; i < 12; i++) ell(GOLD, -92 + i * 16.8, -104, 3); rect(WHITE, -104, -96, 208, 4);
  for (const q of [-70, 70]) { pane(q, -78, 28, 30); pane(q, -36, 24, 22); } rect(DARK, -24, -58, 48, 58); rect('#c9722c', -19, -52, 38, 52); line(DARK, 2, 0, -52, 0, 0); for (const q of [-5, 5]) ell(GOLD, q, -26, 2.6); poly(OCHRE, -34, -58, 34, -58, 28, -68, -28, -68);
  rect(RED, -46, -146, 92, 34); rect(WHITE, -48, -118, 96, 4); pane(0, -142, 26, 18); poly(GOLD, -62, -144, -44, -166, 44, -166, 62, -144); poly('#d9951a', 10, -144, 14, -166, 44, -166, 62, -144); ell(GOLD, 0, -172, 7); poly(GOLD, -3, -176, 0, -190, 3, -176);
  for (const q of [-92, 92]) { rr('#d9951a', q - 6, -132, 12, 20, 3); rr(GOLD, q - 6, -132, 12, 4, 2); }
});
export const gate = (a, b, s = 1) => at(a, b, s, () => { // the wall and gate of Lo Manthang
  rect('#e8d5b8', -150, -118, 560, 118); rect('#d3b794', -150, -14, 560, 14); rect(RED, -150, -118, 560, 10); for (let i = 0; i < 19; i++) rect('#c9966a', -146 + i * 30, -128, 17, 10);
  for (let i = 0; i < 12; i++) line('#b8946c40', 5, -130 + i * 46, -100, -134 + i * 46, -16);
  poly(WHITE, -62, 0, -54, -176, 54, -176, 62, 0); poly(DIM, 36, 0, 34, -176, 54, -176, 62, 0); rect(RED, -57, -176, 114, 16); rect('#8a5a3c', -62, -184, 124, 8); firewood(-60, -184, 120);
  rect(DARK, -32, -84, 64, 84); rect('#5a3428', -26, -78, 52, 78); rect(OCHRE, -38, -92, 76, 8); for (let i = 0; i < 8; i++) rect(FLAGS[i % 5], -36 + i * 9, -84, 9, 5); pane(0, -142, 32, 30);
  for (const q of [-46, 46]) { line(WOOD, 2.6, q, -184, q, -226); FLAGS.forEach((c, i) => rect(c, q, -226 + i * 6, 11 + sin(game.clock * 6 + i) * 2, 6)); }
});
export function tuin(b, bob) {                   // basket on a wire. Its floor is the platform
  const y = b.y + bob, top = b.y - 84, l = b.a - 24, r = b.b + b.w + 24, g = b.y + 24, c = b.x + b.w / 2, sag = q => top + sin((q - l) / (r - l) * Math.PI) * 10;
  for (const q of [l, r]) { line(WOOD, 9, q, g, q, top - 8); line(WOOD, 5, q, top, q + (q === l ? -26 : 26), g); }
  x.strokeStyle = '#4a4450'; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= 20; i++) { const q = l + (r - l) * i / 20; x.lineTo(q, sag(q)); } x.stroke();
  for (const q of [c - 22, c + 22]) { const v = sag(q); ell('#4a4450', q, v - 3, 7); ell('#b9b0a8', q, v - 3, 3); const a = b.x / 7; line('#4a4450', 1.6, q - 3 * cos(a), v - 3 - 3 * sin(a), q + 3 * cos(a), v - 3 + 3 * sin(a)); }
  for (const d of [-1, 1]) line('#c9a878', 2.4, c + d * 22, sag(c) + 4, c + d * (b.w / 2 - 3), y - 18, c + d * (b.w / 2 - 3), y + 2);
  poly('#a8743c', b.x - 2, y + 3, b.x + b.w + 2, y + 3, b.x + b.w - 10, y + 24, b.x + 10, y + 24);
  for (let i = 0; i < 11; i++) line('#7d5228', 1.8, b.x + 6 + i * 12, y + 4, b.x + 13 + i * 10.6, y + 23); line('#d9a866', 2, b.x + 5, y + 13, b.x + b.w - 5, y + 13);
  rr('#d9a866', b.x - 4, y - 1, b.w + 8, 7, 3);
}
