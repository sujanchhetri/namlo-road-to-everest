// The topis and dokos from the shop. Hats sit on a head at 0,-8; baskets are drawn over the plain one, from its rim at 0 down to 28.
import { game } from '../state.js';
import { x, poly, ell, rr, line, grad } from './canvas.js';
import { topi } from './figure.js';
const { sin, cos, PI } = Math, FLAGS = ['#2f6fc4', '#fdf6e8', '#d2303c', '#3c9a50', '#f6c433'];

const crown = (paint) => { x.save(); x.beginPath(); x.moveTo(-8.6, -12); x.quadraticCurveTo(-8, -20, -1, -22.4); x.quadraticCurveTo(6, -22, 7.4, -13.6); x.quadraticCurveTo(0, -11, -8.6, -12); x.clip(); paint(); x.restore(); };
export const HATS = {
  red: () => topi(0, -8, ['#7d1626', '#c0283a', '#e05560'], true),
  dhaka() { topi(0, -8, ['#7a2050', '#e0407c', '#ff86ac'], false); crown(() => { for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const a = -9 + i * 3.4 + (r % 2) * 1.7, b = -13.4 - r * 3; poly(['#1d1416', '#ffb21e', '#fff3dc'][(i + r) % 3], a, b - 1.7, a + 1.6, b, a, b + 1.7, a - 1.6, b); } }); },
  bhadgaunle() { topi(0, -8, ['#0c0a12', '#23202c', '#4a4658'], false); crown(() => line('#5d586c', .9, -8, -13.6, 0, -12.6, 7.6, -14.6)); },
  wool() {
    x.fillStyle = grad(-9, 0, 8, 0, '#24407c', '#3f6fc4', '#7aa4ea'); x.beginPath(); x.moveTo(-8.8, -2); x.quadraticCurveTo(-10, -21, 0, -21); x.quadraticCurveTo(8, -20.4, 7.4, -12); x.lineTo(-2.6, -11.4); x.lineTo(-3.6, -2.4); x.quadraticCurveTo(-6, .6, -8.8, -2); x.fill();
    for (let i = 0; i < 5; i++) poly(i % 2 ? '#fff3dc' : '#d2303c', -8 + i * 3.1, -14.4, -6.4 + i * 3.1, -17.6, -4.8 + i * 3.1, -14.4); line('#ffb21e', 1.5, -8.6, -12.4, 7, -13); ell('#d2303c', -.6, -22, 3, 2.8); const w = sin(game.clock * 6) * 1.2; line('#fff3dc', 1.2, -6.4, -1, -7 + w, 6); ell('#d2303c', -7 + w, 7, 1.8, 2.4);
  },
  straw() { x.fillStyle = grad(-15, 0, 13, 0, '#b88a3c', '#e8c878', '#fbe6a8'); x.beginPath(); x.ellipse(-.4, -11.6, 15, 3.2, .04, 0, PI * 2); x.fill(); x.beginPath(); x.moveTo(-8, -12); x.quadraticCurveTo(-4, -19, -.6, -22); x.quadraticCurveTo(4, -19, 8, -12.4); x.fill(); for (let i = 0; i < 3; i++) line('#a87a3088', .8, -6.6 + i * 1.8, -14 - i * 2.4, 6.4 - i * 1.6, -14.2 - i * 2.4); line('#c0283a', 1.8, -7.8, -12.8, 7.6, -13); },
  mala() { ell('#1d1416', -1.4, -12.6, 8, 4.6); for (let i = 0; i < 9; i++) { const u = i / 8, a = -9 + u * 16.6, b = -11.4 - sin(u * PI) * 4.6; ell(i % 2 ? '#e8730c' : '#ffb21e', a, b, 2.9); ell(i % 2 ? '#ffb21e' : '#ffd766', a + .3, b - .6, 1.3); } },
};

const body = f => { x.save(); x.beginPath(); x.moveTo(-19.5, 0); x.lineTo(3.4, 1); x.lineTo(.6, 28); x.lineTo(-11.4, 28); x.clip(); f(); x.restore(); };
const rim = c => line(c, 2.4, -20, 0, -8, 1.4, 3.8, 1);
export const DOKOS = {
  plain() {},
  mithila() { body(() => { x.fillStyle = '#f6ead0'; x.fillRect(-20, 0, 26, 30); for (const [a, b, c, d] of [[-13, 9, '#c0283a', 1], [-3, 17, '#1f7a8c', -1], [-9, 24, '#e8730c', 1]]) { ell(c, a, b, 4.4, 2.6); poly(c, a - 4 * d, b, a - 7.4 * d, b - 2.8, a - 7.4 * d, b + 2.8); ell('#fff', a + 2 * d, b - .6, .9); line('#1d1416', .6, a - 2, b - 2, a - 1, b + 2); } for (const [a, b] of [[-3, 7], [-15, 18]]) { for (let k = 0; k < 5; k++) ell('#3c9a50', a + cos(k * 1.26) * 2.3, b + sin(k * 1.26) * 2.3, 1.4); ell('#ffb21e', a, b, 1.2); } }); rim('#c0283a'); },
  flags() { rim('#e8bf78'); for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { const a = -16.6 + i * 4 + r * 1.6, b = 3.6 + r * 11, w = sin(game.clock * 8 + i + r) * 1.2; poly(FLAGS[(i + r * 2) % 5], a - 1.9, b, a + 1.9, b, a + 1.9 - w, b + 7, a - 1.9 - w, b + 7); } line('#5a3a4a', .8, -19, 3.4, 3, 4); line('#5a3a4a', .8, -15, 14.4, 1.6, 15); },
  cloth() { body(() => { x.fillStyle = grad(-20, 0, 4, 0, '#7a1f4c', '#d23a78', '#f07aa4'); x.fillRect(-20, 0, 26, 30); for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) { const a = -19 + i * 4.6 + (r % 2) * 2.3, b = 4 + r * 5.6; poly(['#1d1416', '#ffb21e', '#fff3dc'][(i + r) % 3], a, b - 2.5, a + 2.2, b, a, b + 2.5, a - 2.2, b); } }); rim('#ffb21e'); },
  peacock() { body(() => { x.fillStyle = grad(-20, 0, 4, 28, '#2a2f7c', '#1f8a9c', '#c8682c'); x.fillRect(-20, 0, 26, 30); for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) { const a = -19 + i * 4.6 + (r % 2) * 2.3, b = 3 + r * 5.6; ell(['#3a3f9c', '#1f8a9c', '#5a4ab0', '#2fb07c', '#e08a3c'][r], a, b, 3, 3.6); ell('#ffffff55', a - .4, b - 1.2, 1.4, 1.2); } }); rim('#4cc48a'); },
  brass() { body(() => { x.fillStyle = grad(-20, 0, 4, 0, '#7d5414', '#f0c04a', '#fff3b8', '#c98a22', '#8a5c18'); x.fillRect(-20, 0, 26, 30); for (const b of [7, 14, 21]) line('#7d541488', 1.2, -20, b, 4, b + .6); for (let i = 0; i < 6; i++) { const a = -17 + i * 3.8; ell('#8a5c1888', a, 10.6, 1.2); ell('#8a5c1888', a + 1, 17.8, 1.2); } }); rim('#fff0a8'); const k = (game.clock * .5) % 1; if (k < .3) { const s = sin(k / .3 * PI) * 5; line('#fff', 1.2, -13 - s, 5, -13 + s, 5); line('#fff', 1.2, -13, 5 - s, -13, 5 + s); } },
};

export const GEAR = {                            // pictures for the counter, in a box 60 wide and 60 high
  flask() { rr(grad(18, 0, 42, 0, '#8a1f2c', '#d2404c', '#f08088'), 18, 18, 24, 36, 6); rr('#c9ced6', 21, 8, 18, 12, 4); rr('#8a939f', 21, 16, 18, 4, 2); rr('#fff3dc', 22, 28, 16, 12, 3); for (const q of [25, 35]) line('#fff3dc88', 2, q, 5, q + sin(game.clock * 4 + q) * 2, -2); },
  shoes() { for (const [a, b] of [[4, -6], [12, 6]]) { x.fillStyle = grad(0, 24 + b, 0, 44 + b, '#4a78c8', '#23407c'); x.beginPath(); x.moveTo(a + 6, 24 + b); x.lineTo(a + 19, 24 + b); x.quadraticCurveTo(a + 24, 34 + b, a + 38, 36 + b); x.quadraticCurveTo(a + 43, 39 + b, a + 41, 43 + b); x.lineTo(a + 4, 43 + b); x.closePath(); x.fill(); rr('#fff3dc', a + 2, 42 + b, 41, 6, 2); for (let i = 0; i < 6; i++) poly('#c9a86a', a + 4 + i * 6.6, 48 + b, a + 9 + i * 6.6, 48 + b, a + 6.5 + i * 6.6, 51 + b); for (let i = 0; i < 3; i++) line('#fff3dc', 1.6, a + 17 + i * 4, 28 + i * 3 + b, a + 22 + i * 4, 26 + i * 3 + b); } },
  net() { line('#8a5a34', 4, 12, 54, 32, 26); x.strokeStyle = '#fff3dc'; x.lineWidth = 3; x.beginPath(); x.ellipse(38, 18, 15, 11, -.6, 0, PI * 2); x.stroke(); for (let i = -2; i < 3; i++) { line('#fff3dc99', 1, 28 + i * 3, 12 + i * 5, 48 + i * 2, 12 + i * 5); line('#fff3dc99', 1, 38 + i * 5, 8, 36 + i * 5, 29); } for (const [a, b] of [[34, 18], [43, 14], [40, 23]]) { ell('#ffb21e', a, b, 5); ell('#e8730c', a, b, 2.3); } },
  rope() { for (let i = 0; i < 4; i++) { x.strokeStyle = i % 2 ? '#e8d3a0' : '#c9a868'; x.lineWidth = 4.4; x.beginPath(); x.ellipse(28, 34 - i * 3, 19 - i * 1.4, 11, 0, 0, PI * 2); x.stroke(); } line('#e8d3a0', 4, 44, 26, 52, 12); x.strokeStyle = '#ffb21e'; x.lineWidth = 4; x.beginPath(); x.arc(50, 8, 6, 0, PI * 2); x.stroke(); },
  lunch() { rr('#8a939f', 8, 30, 44, 22, 6); rr('#c9ced6', 8, 30, 44, 8, 4); line('#5a626e', 2, 8, 42, 52, 42); for (const [a, b] of [[20, 26], [38, 26], [29, 20]]) { x.fillStyle = '#fff6e6'; x.beginPath(); x.moveTo(a - 10, b + 5); x.quadraticCurveTo(a - 8, b - 6, a, b - 9); x.quadraticCurveTo(a + 8, b - 6, a + 10, b + 5); x.quadraticCurveTo(a, b + 10, a - 10, b + 5); x.fill(); for (let k = -1; k < 2; k++) line('#d8bf9f', 1.2, a, b - 8, a + k * 4, b); } },
  heart() { x.strokeStyle = '#c0283a'; x.lineWidth = 2.6; x.beginPath(); x.moveTo(12, 2); x.quadraticCurveTo(30, 34, 48, 2); x.stroke(); rr(grad(16, 0, 44, 0, '#7d5414', '#f8c94a', '#fff0b0', '#c98a22'), 15, 20, 30, 34, 5); x.fillStyle = '#e8344c'; x.beginPath(); x.moveTo(30, 47); x.bezierCurveTo(16, 37, 19, 27, 25, 28); x.quadraticCurveTo(29, 28, 30, 33); x.quadraticCurveTo(31, 28, 35, 28); x.bezierCurveTo(41, 27, 44, 37, 30, 47); x.fill(); },
};
