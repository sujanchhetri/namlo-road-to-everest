// The topis and dokos from the shop. Hats sit on a head at 0,-8; baskets are drawn over the plain one, from its rim at 0 down to 28.
import type { Fill, Paint, Pt } from '../types.ts';
import { game } from '../state.ts';
import { x, poly, ell, rr, line, grad, rnd } from './canvas.ts';
import { calm } from '../config.ts';
import { topi, type Shoe } from './figure.ts';
const { sin, cos, PI } = Math, FLAGS = ['#2f6fc4', '#fdf6e8', '#d2303c', '#3c9a50', '#f6c433'];

const crown = (paint: Paint) => { x.save(); x.beginPath(); x.moveTo(-8.6, -12); x.quadraticCurveTo(-8, -20, -1, -22.4); x.quadraticCurveTo(6, -22, 7.4, -13.6); x.quadraticCurveTo(0, -11, -8.6, -12); x.clip(); paint(); x.restore(); };
export const HATS: Record<string, () => void> = {
  red: () => topi(0, -8, ['#7d1626', '#c0283a', '#e05560'], true),
  dhaka() { topi(0, -8, ['#7a2050', '#e0407c', '#ff86ac'], false); crown(() => { for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const a = -9 + i * 3.4 + (r % 2) * 1.7, b = -13.4 - r * 3; poly(['#1d1416', '#ffb21e', '#fff3dc'][(i + r) % 3], a, b - 1.7, a + 1.6, b, a, b + 1.7, a - 1.6, b); } }); },
  bhadgaunle() { topi(0, -8, ['#0c0a12', '#23202c', '#4a4658'], false); crown(() => line('#5d586c', .9, -8, -13.6, 0, -12.6, 7.6, -14.6)); },
  wool() {
    x.fillStyle = grad(-9, 0, 8, 0, '#24407c', '#3f6fc4', '#7aa4ea'); x.beginPath(); x.moveTo(-8.8, -2); x.quadraticCurveTo(-10, -21, 0, -21); x.quadraticCurveTo(8, -20.4, 7.4, -12); x.lineTo(-2.6, -11.4); x.lineTo(-3.6, -2.4); x.quadraticCurveTo(-6, .6, -8.8, -2); x.fill();
    for (let i = 0; i < 5; i++) poly(i % 2 ? '#fff3dc' : '#d2303c', -8 + i * 3.1, -14.4, -6.4 + i * 3.1, -17.6, -4.8 + i * 3.1, -14.4); line('#ffb21e', 1.5, -8.6, -12.4, 7, -13); ell('#d2303c', -.6, -22, 3, 2.8); const w = sin(game.clock * 6) * 1.2; line('#fff3dc', 1.2, -6.4, -1, -7 + w, 6); ell('#d2303c', -7 + w, 7, 1.8, 2.4);
  },
  straw() { x.fillStyle = grad(-15, 0, 13, 0, '#b88a3c', '#e8c878', '#fbe6a8'); x.beginPath(); x.ellipse(-.4, -11.6, 15, 3.2, .04, 0, PI * 2); x.fill(); x.beginPath(); x.moveTo(-8, -12); x.quadraticCurveTo(-4, -19, -.6, -22); x.quadraticCurveTo(4, -19, 8, -12.4); x.fill(); for (let i = 0; i < 3; i++) line('#a87a3088', .8, -6.6 + i * 1.8, -14 - i * 2.4, 6.4 - i * 1.6, -14.2 - i * 2.4); line('#c0283a', 1.8, -7.8, -12.8, 7.6, -13); },
  mala() { hair(); for (let i = 0; i < 9; i++) { const u = i / 8, a = -9 + u * 16.6, b = -11.4 - sin(u * PI) * 4.6; ell(i % 2 ? '#e8730c' : '#ffb21e', a, b, 2.9); ell(i % 2 ? '#ffb21e' : '#ffd766', a + .3, b - .6, 1.3); } },
  band() { hair(); line('#8a1424', 3.4, -8.4, -10.6, -1, -13, 6.6, -11.8); line('#e0344a', 2.2, -8.4, -11, -1, -13.5, 6.6, -12.3); const w = sin(game.clock * 7) * 2; line('#c0283a', 2.2, -8.4, -10.8, -13, -9 + w * .4, -18, -11 + w); line('#e0344a', 1.8, -8.4, -10.4, -12, -6 + w * .3, -16.4, -5 - w * .6); },
  ears() { hair(); for (const [a, k] of [[-5.4, -1], [3.6, 1]] as const) { poly('#1d1416', a - 3.8, -14.6, a + k * 1.6, -24, a + 3.6, -15); poly('#f08aa8', a - 1.8, -15.6, a + k * 1.3, -21.4, a + 1.9, -15.8); } line('#e0344a', 1.5, -8.2, -10.4, -7, -15, -1, -17.4, 5, -15.6); ell('#ffb21e', -7.8, -11, 1.7); },
  storm() {
    poly('#1f2470', -7.6, -1.6, -13.4, -3, -9.4, -6.4, -16.4, -10.4, -9.8, -12, -14.4, -20, -6.6, -17.6, -6.4, -26, -.4, -20, 4, -26.6, 4.8, -18.8, 11, -20.4, 7.4, -13.6, 6.4, -9.4, 3.8, -12, 1.6, -8.2, -.6, -11.6, -3.4, -8.4, -4.6, -3.6);
    poly('#4456d8', -8.4, -9.8, -13.6, -10.4, -8.2, -13.4, -12, -18, -5.6, -16.2, -5, -23, -.2, -18, 3.4, -23.4, 4, -17, 8.6, -18.4, 5.8, -13, 3.4, -13.4, 1.4, -10.6, -1, -13.4, -3.8, -10.8);
    line('#a9b8ff', 1, -4.6, -20, -3, -16); line('#a9b8ff', 1, 3.2, -20.8, 2.6, -16.6); line('#a9b8ff', 1, -10.4, -16.6, -7, -14.8);
  },
  fox() {
    hair(); line('#c0283a', 1.2, -8.4, -9.6, 0, -14.6, 6.4, -12.2); x.save(); x.translate(-3.4, -15); x.rotate(-.32);
    poly('#d8cfc4', -6, -2, -6.4, -9.6, -1.6, -5.4); poly('#d8cfc4', 6, -2, 6.4, -9.6, 1.6, -5.4); poly('#c0283a', -5, -4, -5.6, -7.8, -3, -5.2); poly('#c0283a', 5, -4, 5.6, -7.8, 3, -5.2);
    x.fillStyle = grad(-6, 0, 7, 0, '#e4dcd0', '#ffffff'); x.beginPath(); x.moveTo(-6.6, -3); x.quadraticCurveTo(0, -8.4, 6.6, -3); x.quadraticCurveTo(5, 3, 0, 7); x.quadraticCurveTo(-5, 3, -6.6, -3); x.fill();
    line('#1d1416', 1, -4.4, -1.4, -1.8, -.4); line('#1d1416', 1, 4.4, -1.4, 1.8, -.4); ell('#c0283a', 0, -4.2, 1, 1.6); ell('#1d1416', 0, 5, 1, .8); for (const s of [-1, 1]) { line('#c0283a', .8, s * 3, 2, s * 5, 1.2); line('#c0283a', .8, s * 2.4, 3.6, s * 4, 3.4); } x.restore();
  },
  captain() {
    hair(); ell('#d2303c', -9, -21, 2.4, 6, -.7); ell('#f0606a', -9.4, -21.6, 1.1, 4, -.7);
    x.fillStyle = grad(0, -26, 0, -11, '#33407c', '#161c40'); x.beginPath(); x.moveTo(-13, -11.4); x.quadraticCurveTo(-14.6, -18.6, -8, -18.8); x.quadraticCurveTo(-4, -26.6, 1, -24.6); x.quadraticCurveTo(6, -25, 7, -18.6); x.quadraticCurveTo(13.6, -18, 12.6, -12.4); x.quadraticCurveTo(0, -16.6, -13, -11.4); x.fill();
    x.strokeStyle = '#ffb21e'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(-13, -11.4); x.quadraticCurveTo(0, -16.6, 12.6, -12.4); x.stroke(); poly('#fff3dc', -4.4, -15.8, -.6, -21.6, .9, -19.4, 2.4, -21, 5.6, -16); poly('#8fb4e8', -1.8, -19.7, -.6, -21.6, .6, -19.8, -.5, -19);
  },
};
const hair = () => { x.fillStyle = grad(-9, 0, 7, 0, '#0f0a0c', '#2c2226'); x.beginPath(); x.moveTo(-9, -6.6); x.quadraticCurveTo(-10.4, -18, -1, -18.4); x.quadraticCurveTo(6.4, -18, 6.6, -13.4); x.lineTo(4.4, -12.6); x.lineTo(2.6, -13.6); x.lineTo(.6, -11.4); x.lineTo(-1, -13); x.quadraticCurveTo(-5, -11, -5.4, -7.4); x.closePath(); x.fill();
  x.strokeStyle = '#17100f'; x.lineWidth = 1.7; x.lineCap = 'round'; for (let i = 0; i < 6; i++) { const a = -6.4 + i * 2.2, b = -16 - Math.sin((i + .6) / 6 * PI) * 2.1; x.beginPath(); x.moveTo(a - 1, b + 1.4); x.quadraticCurveTo(a - .4, b - 1.4, a + 1.7, b - .3); x.stroke(); }
  x.strokeStyle = '#54454a'; x.lineWidth = .6; for (let i = 0; i < 5; i++) { const a = -5.2 + i * 2.2, b = -14.8 - Math.sin((i + .6) / 5 * PI) * 1.8; x.beginPath(); x.moveTo(a - 1, b + 1); x.quadraticCurveTo(a - .2, b - 1, a + 1.4, b); x.stroke(); }   // short waves
};

// Clothes. far: the leg and sleeve on the other side. deco and vestDeco: painted on the tunic and the waistcoat, inside their edges. cuff: a pattern at the ankle.
const weave = (l: number, r: number, t: number, b: number, step = 3.4) => { let n = 0; for (let q = t; q < b; q += step) { n++; for (let i = 0, p = l + (n % 2) * step / 2; p < r; p += step, i++) poly(['#1d1416', '#ffb21e', '#fff3dc'][(i + n) % 3], p, q - 1.2, p + 1.1, q, p, q + 1.2, p - 1.1, q); } };
const flecks = (l: number, r: number, t: number, b: number) => { for (let q = t, n = 0; q < b; q += 3, n++) for (let p = l + (n % 2) * 1.7; p < r; p += 3.4) { ell('#d99a22', p, q, .75); ell('#fff0b0', p - .2, q - .3, .3); } };
const WHITE = { far: ['#8f8a84', '#bcb7ae'], near: ['#c9c4ba', '#f4f1ea', '#ffffff'], sleeve: ['#d6d1c6', '#ffffff'], sleeveFar: '#a8a39a', tunic: ['#c4beb2', '#f1eee6', '#ffffff'], fold: '#9a948a' };
const NAVY = { vest: ['#101d38', '#223a63', '#33538a'], edge: '#0c162c' };
export type Suit = { far: string[]; near: string[]; sleeve: string[]; sleeveFar: string; tunic: string[]; fold: string; vest: string[]; edge: string; cuff?: string; deco?: Paint; vestDeco?: Paint };
export const SUITS: Record<string, Suit> = {
  cotton: { far: ['#8f7d62', '#b5a282'], near: ['#c3ae8a', '#f3e6cc', '#fff6e0'], sleeve: ['#d9c8a8', '#fbf0d8'], sleeveFar: '#a89a80', tunic: ['#bfae8c', '#efe1c4', '#fff7e2'], fold: '#a8946e', ...NAVY },
  hill: { far: ['#2c4a34', '#3f6848'], near: ['#3f6e4a', '#6ba070', '#93c48c'], sleeve: ['#4a7c54', '#8abf86'], sleeveFar: '#35583e', tunic: ['#3f6e4a', '#6ba070', '#93c48c'], fold: '#2c4a34', vest: ['#3a2a1c', '#5e442c', '#80603e'], edge: '#2a1c10' },
  velvet: { ...WHITE, vest: ['#3c0816', '#7a1430', '#a82a4c'], edge: '#ffb21e' },
  formal: { ...WHITE, sleeve: ['#15151c', '#34343f'], sleeveFar: '#0d0d12', vest: ['#0c0c12', '#23232c', '#3a3a46'], edge: '#000000' },
  dhakaset: { far: ['#6a1a44', '#94305e'], near: ['#8a2454', '#cc4a80', '#ee7ca4'], sleeve: ['#a83264', '#ee7ca4'], sleeveFar: '#7a2450', tunic: ['#8a2454', '#cc4a80', '#ee7ca4'], fold: '#5e1638', ...NAVY, deco: () => weave(-13, 10, -22, -14), cuff: '#ffb21e' },
  brocade: { far: ['#9a7a3c', '#c4a460'], near: ['#c8a050', '#f2dca0', '#fff4d0'], sleeve: ['#d4b060', '#fff0c0'], sleeveFar: '#a8874a', tunic: ['#c8a050', '#f2dca0', '#fff4d0'], fold: '#a8803a', vest: ['#8a5c18', '#d8a83c', '#ffe490'], edge: '#7d1626', deco: () => flecks(-12, 10, -23, -15), vestDeco: () => { for (let i = 0; i < 9; i++) ell('#8a1c30', -5 + (i % 3) * 3 + (i / 3 & 1) * 1.5, -42 + (i / 3 | 0) * 5, .9); }, cuff: '#a81f30' },
};
const laces = (c: Fill) => { for (let i = 0; i < 3; i++) line(c, .7, 1.4 + i * 1.5, -2.6 + i * .5, 2.8 + i * 1.5, -1 + i * .4); };
const upper = (f: Paint) => { x.save(); x.beginPath(); x.moveTo(-3.2, -2.6); x.lineTo(2.6, -2.8); x.quadraticCurveTo(8.4, -1.6, 8.8, 1.2); x.lineTo(-3.6, 1.4); x.clip(); f(); x.restore(); };
export const SHOES: Record<string, Shoe | undefined> = {                           // passed to shoe() in figure.js
  leather: undefined,
  canvas: { top: ['#ffffff', '#d4d8e0'], far: '#9aa0ac', sole: '#d2303c', deco: () => { laces('#8a94a8'); line('#3f6fc4', .9, -3, -.6, .6, -.4); } },
  hemp: { top: ['#d8c090', '#a0824c'], far: '#6e5a34', sole: '#f4ecd8', deco: () => { upper(() => { for (let i = -4; i < 10; i += 1.5) line('#7d643688', .5, i, -3, i - 1.4, 2); }); laces('#fff6e0'); } },
  nettle: { top: ['#8fa468', '#5c7440'], far: '#3c4c2a', sole: '#e8dcc0', deco: () => { upper(() => { for (let i = -4; i < 10; i += 1.5) line('#dce8b466', .5, i, 2, i + 1.4, -3); }); laces('#f4ecd0'); } },
  dhakashoes: { top: ['#e8528c', '#a82a60'], far: '#6a1a40', sole: '#fff3dc', deco: () => { upper(() => weave(-4, 10, -2.4, 2, 2.3)); laces('#fff3dc'); } },
  felt: { top: ['#d2404c', '#8f1c30'], far: '#5e1422', sole: '#5a3a24', boot: 6.4, deco: () => { line('#fff3dc', 1.8, -3.4, -8.8, 3, -9); for (const [a, b] of [[-1.6, -5], [1.4, -5.4]] as const) ell('#ffd766', a, b, .9); line('#fff3dc', .7, 1, -1.8, 4, -.8, 7, .4); } },
};

// Scarves are tied at the neck, 0,0, and blow back over the load. speed: 0 standing to about 1 running.
function streamer(paint: Fill, a: number, b: number, long: number, wide: number, speed: number, late = 0) {
  const t = game.clock, up: number[] = [], down: number[] = [], mid: Pt[] = [];
  for (let i = 0; i <= 8; i++) { const u = i / 8, p = a - u * long * (.45 + speed * .55), q = b + u * (15 - speed * 22) + sin(t * (5 + speed * 5) - u * 5 - late) * u * (1.5 + speed * 3), r = wide * (.7 + u * .5) / 2; up.push(p, q - r); down.unshift(p, q + r); mid.push([p, q]); }
  poly(paint, ...up, ...down); return mid;
}
const wrap = (shade: Fill, tone: Fill) => { ell(shade, 1, 1.4, 6.4, 3.5); ell(tone, 1.6, .5, 5.6, 2.4); };
export const SCARVES: Record<string, (s: number) => void> = {
  bare() {},
  ninja(s: number) { streamer('#8a1424', -2, 1, 28, 4.6, s, 1.4); streamer('#d8283e', -2, -.4, 36, 5.4, s); wrap('#8a1424', '#d8283e'); },
  guras(s: number) { streamer('#c23a68', -2, 1, 24, 4.6, s, 1.4); streamer('#f58ab0', -2, -.4, 34, 6, s).forEach(([a, b], i) => { if (i % 2 === 0 && i) { for (let k = 0; k < 5; k++) ell('#d2243c', a + cos(k * 1.26) * 1.5, b + sin(k * 1.26) * 1.5, 1.1); ell('#ffd766', a, b, .8); } }); wrap('#c23a68', '#f58ab0'); },
  thunder(s: number) { streamer('#12183c', -2, 1, 26, 4.6, s, 1.4); const m = streamer('#26327c', -2, -.4, 36, 6.4, s); line('#ffd23e', 1.4, ...m.slice(1).flatMap(([a, b], i) => [a, b + (i % 2 ? 1.7 : -1.7)])); wrap('#12183c', '#26327c'); },
  cape() { wrap('#8a1424', '#c0283a'); ell('#ffb21e', 4.4, 2.6, 1.8); ell('#fff0a8', 4.1, 2.2, .7); },
};
export function cape(s: number) {                        // the cloth itself hangs behind the basket
  const t = game.clock, f = (k: number) => sin(t * (4 + s * 5) + k) * (1 + s * 2), e = 25 + s * 13, h = 41 - s * 11;
  x.fillStyle = grad(-34, 0, 2, 0, '#e0384c', '#b01f34', '#6d1020'); x.beginPath(); x.moveTo(2, 0); x.quadraticCurveTo(-20, -4, -24 - s * 5, 8); x.quadraticCurveTo(-e, h * .6, -e - 3, h + f(0)); x.quadraticCurveTo(-e * .7, h + 4 + f(1.4), -e * .45, h + 1 + f(2)); x.quadraticCurveTo(-4, h + 5 - s * 3 + f(3), 0, h - 3); x.closePath(); x.fill();
  line('#ffb21e', 1.5, -e - 2.4, h - .6 + f(0), -e * .72, h + 1.4 + f(1.2), -e * .45, h - .4 + f(2), -1, h - 3.4);
}

// Trails are drawn behind the porter. a, b: between his feet. f: the way he faces. s: how fast, 0 to 1.
export const TRAILS: Record<string, (a: number, b: number, f: number, s: number) => void> = {
  quiet() {},
  lines(a: number, b: number, f: number, s: number) { for (let i = 0; i < 7; i++) { const k = (game.clock * 2.6 + rnd(i)) % 1, p = a - f * (14 + k * 34), q = b - 6 - i * 8.6; x.globalAlpha = (1 - k) * s; line(i % 3 ? '#ffffff' : '#ffe08a', 1.3 + rnd(i + 9), p, q, p - f * (12 + rnd(i + 3) * 14), q); } x.globalAlpha = 1; },
  petals(a: number, b: number, f: number, s: number) { for (let i = 0; i < 15; i++) { const k = (game.clock * .9 + i / 15) % 1, p = a - f * (6 + k * 54), q = b - 8 - rnd(i) * 50 + sin(game.clock * 4 + i) * 4 + k * 8; x.globalAlpha = Math.min(1, (1 - k) * 2) * s; ell(i % 3 ? '#e8385c' : '#ff9ab8', p, q, 3.2, 1.8, game.clock * 3 + i); } x.globalAlpha = 1; },
  bolts(a: number, b: number, f: number, s: number) { const n = calm ? 0 : Math.floor(game.clock * 7); for (let i = 0; i < 4; i++) { const r = (k: number) => rnd(n * 7 + i * 13 + k) - .5, p = a - f * (12 + i * 9), q = b - 8 - i * 13, z = [p, q, p - f * 7 + r(1) * 5, q - 6 + r(2) * 5, p - f * 9 + r(3) * 5, q + 2 + r(4) * 6, p - f * 18 + r(5) * 5, q - 4 + r(6) * 8]; x.globalAlpha = s * .5; line('#ffc21e', 3.6, ...z); x.globalAlpha = s; line('#fff8d0', 1.3, ...z); } x.globalAlpha = 1; },
  spirit(a: number, b: number, f: number, s: number) {                           // a flame round the whole of him, blown back as he runs
    for (const [c, size, alpha] of [['#2f6cf0', 1.16, .34], ['#58c4ff', 1, .42], ['#e4faff', .84, .4]] as const) {
      const pts: number[] = []; for (let i = 0; i <= 18; i++) { const u = PI + i / 18 * PI, tip = i % 2, r = size * (tip ? 1.12 + sin(game.clock * 11 + i * 2.3) * .1 : .92), q = sin(u) * 48 * r - (tip ? 6 : 0); pts.push(a - f * 6 + cos(u) * 27 * r + f * q * s * .22, b - 14 + q); }
      x.globalAlpha = alpha * (.6 + s * .4); poly(c, a + 22 * size, b, ...[...Array(19)].flatMap((_, i) => pts.slice(36 - i * 2, 38 - i * 2)), a - 26 * size, b);
    }
    x.globalAlpha = 1;
  },
};

const body = (f: Paint) => { x.save(); x.beginPath(); x.moveTo(-19.5, 0); x.lineTo(3.4, 1); x.lineTo(.6, 28); x.lineTo(-11.4, 28); x.clip(); f(); x.restore(); };
const rim = (c: Fill) => line(c, 2.4, -20, 0, -8, 1.4, 3.8, 1);
export const DOKOS: Record<string, () => void> = {
  plain() {},
  mithila() { body(() => { x.fillStyle = '#f6ead0'; x.fillRect(-20, 0, 26, 30); for (const [a, b, c, d] of [[-13, 9, '#c0283a', 1], [-3, 17, '#1f7a8c', -1], [-9, 24, '#e8730c', 1]] as const) { ell(c, a, b, 4.4, 2.6); poly(c, a - 4 * d, b, a - 7.4 * d, b - 2.8, a - 7.4 * d, b + 2.8); ell('#fff', a + 2 * d, b - .6, .9); line('#1d1416', .6, a - 2, b - 2, a - 1, b + 2); } for (const [a, b] of [[-3, 7], [-15, 18]] as const) { for (let k = 0; k < 5; k++) ell('#3c9a50', a + cos(k * 1.26) * 2.3, b + sin(k * 1.26) * 2.3, 1.4); ell('#ffb21e', a, b, 1.2); } }); rim('#c0283a'); },
  flags() { rim('#e8bf78'); for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { const a = -16.6 + i * 4 + r * 1.6, b = 3.6 + r * 11, w = sin(game.clock * 8 + i + r) * 1.2; poly(FLAGS[(i + r * 2) % 5], a - 1.9, b, a + 1.9, b, a + 1.9 - w, b + 7, a - 1.9 - w, b + 7); } line('#5a3a4a', .8, -19, 3.4, 3, 4); line('#5a3a4a', .8, -15, 14.4, 1.6, 15); },
  cloth() { body(() => { x.fillStyle = grad(-20, 0, 4, 0, '#7a1f4c', '#d23a78', '#f07aa4'); x.fillRect(-20, 0, 26, 30); for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) { const a = -19 + i * 4.6 + (r % 2) * 2.3, b = 4 + r * 5.6; poly(['#1d1416', '#ffb21e', '#fff3dc'][(i + r) % 3], a, b - 2.5, a + 2.2, b, a, b + 2.5, a - 2.2, b); } }); rim('#ffb21e'); },
  peacock() { body(() => { x.fillStyle = grad(-20, 0, 4, 28, '#2a2f7c', '#1f8a9c', '#c8682c'); x.fillRect(-20, 0, 26, 30); for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) { const a = -19 + i * 4.6 + (r % 2) * 2.3, b = 3 + r * 5.6; ell(['#3a3f9c', '#1f8a9c', '#5a4ab0', '#2fb07c', '#e08a3c'][r], a, b, 3, 3.6); ell('#ffffff55', a - .4, b - 1.2, 1.4, 1.2); } }); rim('#4cc48a'); },
  brass() { body(() => { x.fillStyle = grad(-20, 0, 4, 0, '#7d5414', '#f0c04a', '#fff3b8', '#c98a22', '#8a5c18'); x.fillRect(-20, 0, 26, 30); for (const b of [7, 14, 21]) line('#7d541488', 1.2, -20, b, 4, b + .6); for (let i = 0; i < 6; i++) { const a = -17 + i * 3.8; ell('#8a5c1888', a, 10.6, 1.2); ell('#8a5c1888', a + 1, 17.8, 1.2); } }); rim('#fff0a8'); const k = (game.clock * .5) % 1; if (k < .3) { const s = sin(k / .3 * PI) * 5; line('#fff', 1.2, -13 - s, 5, -13 + s, 5); line('#fff', 1.2, -13, 5 - s, -13, 5 + s); } },
  noodle() { body(() => { x.fillStyle = grad(-20, 0, 4, 0, '#d8cfc0', '#ffffff', '#e8e0d4'); x.fillRect(-20, 0, 26, 30); x.fillStyle = grad(-20, 0, 4, 0, '#a81f30', '#e8384c', '#c0283a'); x.fillRect(-20, 7, 26, 12); for (let i = 0; i < 3; i++) { x.strokeStyle = '#ffd76a'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(-18, 10 + i * 3); for (let a = -18; a <= 4; a += 2) x.quadraticCurveTo(a + 1, 10 + i * 3 + (a % 4 ? 1.6 : -1.6), a + 2, 10 + i * 3); x.stroke(); } ell('#3c9a50', -8, 23, 2.2, 1.2, .5); ell('#e8730c', -11.6, 23.4, 1.5); }); rim('#fff3dc'); for (const q of [-13, -7, -1]) { const w = sin(game.clock * 3 + q) * 1.6; line('#ffffff88', 1.4, q, -11, q + w, -15, q - w, -19); } },
  chest() { body(() => { x.fillStyle = grad(-20, 0, 4, 0, '#4a2410', '#8a4a20', '#b06a30'); x.fillRect(-20, 0, 26, 30); for (const b of [5.6, 11.4, 17, 22.6]) line('#3a1a0a99', .9, -20, b, 4, b + .5); for (const a of [-14.6, -2.2]) line('#f0b83a', 2.8, a, 0, a * .6 - 3, 28); line('#f0b83a', 2.4, -20, 26.6, 4, 26.6); }); rim('#ffd05a'); rr('#8a5c18', -11.8, 6, 7.6, 8.6, 1.8); rr('#ffd76a', -11, 6.6, 6, 7, 1.4); ell('#3a1a0a', -8, 9.4, 1.2); line('#3a1a0a', 1.2, -8, 9.6, -8, 12); },
  night() { body(() => { x.fillStyle = grad(0, 0, 0, 28, '#0f1440', '#2c2f7a', '#6a4a9c'); x.fillRect(-20, 0, 26, 30); ell('#fff3c422', -11, 9, 7.4); ell('#fff3c4', -11, 9, 4.6); ell('#e8d69a', -12.4, 8, 1); ell('#e8d69a', -10, 10.6, .8); for (let i = 0; i < 11; i++) { x.globalAlpha = .5 + sin(game.clock * 3 + i * 2) * .4; ell('#fff', -16 + rnd(i + 2) * 18, 3 + rnd(i + 30) * 18, .7); } x.globalAlpha = 1; poly('#171238', -20, 28, -14, 20, -10, 24, -5, 18, 4, 28); }); rim('#a9b8ff'); },
};

export const GEAR: Record<string, () => void> = {                            // pictures for the counter, in a box 60 wide and 60 high
  flask() { rr(grad(18, 0, 42, 0, '#8a1f2c', '#d2404c', '#f08088'), 18, 18, 24, 36, 6); rr('#c9ced6', 21, 8, 18, 12, 4); rr('#8a939f', 21, 16, 18, 4, 2); rr('#fff3dc', 22, 28, 16, 12, 3); for (const q of [25, 35]) line('#fff3dc88', 2, q, 5, q + sin(game.clock * 4 + q) * 2, -2); },
  shoes() { for (const [a, b] of [[4, -6], [12, 6]] as const) { x.fillStyle = grad(0, 24 + b, 0, 44 + b, '#4a78c8', '#23407c'); x.beginPath(); x.moveTo(a + 6, 24 + b); x.lineTo(a + 19, 24 + b); x.quadraticCurveTo(a + 24, 34 + b, a + 38, 36 + b); x.quadraticCurveTo(a + 43, 39 + b, a + 41, 43 + b); x.lineTo(a + 4, 43 + b); x.closePath(); x.fill(); rr('#fff3dc', a + 2, 42 + b, 41, 6, 2); for (let i = 0; i < 6; i++) poly('#c9a86a', a + 4 + i * 6.6, 48 + b, a + 9 + i * 6.6, 48 + b, a + 6.5 + i * 6.6, 51 + b); for (let i = 0; i < 3; i++) line('#fff3dc', 1.6, a + 17 + i * 4, 28 + i * 3 + b, a + 22 + i * 4, 26 + i * 3 + b); } },
  net() { line('#8a5a34', 4, 12, 54, 32, 26); x.strokeStyle = '#fff3dc'; x.lineWidth = 3; x.beginPath(); x.ellipse(38, 18, 15, 11, -.6, 0, PI * 2); x.stroke(); for (let i = -2; i < 3; i++) { line('#fff3dc99', 1, 28 + i * 3, 12 + i * 5, 48 + i * 2, 12 + i * 5); line('#fff3dc99', 1, 38 + i * 5, 8, 36 + i * 5, 29); } for (const [a, b] of [[34, 18], [43, 14], [40, 23]] as const) { ell('#ffb21e', a, b, 5); ell('#e8730c', a, b, 2.3); } },
  rope() { for (let i = 0; i < 4; i++) { x.strokeStyle = i % 2 ? '#e8d3a0' : '#c9a868'; x.lineWidth = 4.4; x.beginPath(); x.ellipse(28, 34 - i * 3, 19 - i * 1.4, 11, 0, 0, PI * 2); x.stroke(); } line('#e8d3a0', 4, 44, 26, 52, 12); x.strokeStyle = '#ffb21e'; x.lineWidth = 4; x.beginPath(); x.arc(50, 8, 6, 0, PI * 2); x.stroke(); },
  lunch() { rr('#8a939f', 8, 30, 44, 22, 6); rr('#c9ced6', 8, 30, 44, 8, 4); line('#5a626e', 2, 8, 42, 52, 42); for (const [a, b] of [[20, 26], [38, 26], [29, 20]] as const) { x.fillStyle = '#fff6e6'; x.beginPath(); x.moveTo(a - 10, b + 5); x.quadraticCurveTo(a - 8, b - 6, a, b - 9); x.quadraticCurveTo(a + 8, b - 6, a + 10, b + 5); x.quadraticCurveTo(a, b + 10, a - 10, b + 5); x.fill(); for (let k = -1; k < 2; k++) line('#d8bf9f', 1.2, a, b - 8, a + k * 4, b); } },
  heart() { x.strokeStyle = '#c0283a'; x.lineWidth = 2.6; x.beginPath(); x.moveTo(12, 2); x.quadraticCurveTo(30, 34, 48, 2); x.stroke(); rr(grad(16, 0, 44, 0, '#7d5414', '#f8c94a', '#fff0b0', '#c98a22'), 15, 20, 30, 34, 5); x.fillStyle = '#e8344c'; x.beginPath(); x.moveTo(30, 47); x.bezierCurveTo(16, 37, 19, 27, 25, 28); x.quadraticCurveTo(29, 28, 30, 33); x.quadraticCurveTo(31, 28, 35, 28); x.bezierCurveTo(41, 27, 44, 37, 30, 47); x.fill(); },
};
