// Everest's scenery: snow, blue ice and dark rock, tents, ladders, the steel bridge, icicles, the avalanche and the khada.
import { T, TAU, clamp } from '../config.js';
import { game } from '../state.js';
import { x, view, poly, rect, ell, rr, line, rnd } from './canvas.js';
const { sin, cos, floor, PI } = Math;
const at = (a, b, s, f) => { x.save(); x.translate(a, b); x.scale(s, s); f(); x.restore(); };
const FLAGS = ['#2f6fc4', '#fdf6e8', '#d2303c', '#3c9a50', '#f6c433'];

function drift(s) {                              // snow lying along the top, with a soft uneven lower edge
  const { cam } = game, l = Math.max(s.x - 6, cam.x - 30), r = Math.min(s.x + s.w + 6, cam.x + view.W + 30);
  if (r <= l) return;
  const edge = (c, y, a, k) => { x.fillStyle = c; x.beginPath(); x.moveTo(l, s.y); x.lineTo(r, s.y); for (let q = r; q >= l; q -= 8) x.lineTo(q, s.y + y + sin(q / k) * a + sin(q / k * 2.7) * a * .5); x.closePath(); x.fill(); };
  edge('#b9d2e8', 19, 5, 21); edge('#ffffff', 12, 4, 17);
  for (let q = floor(l / 60) * 60; q < r; q += 60) if (q > s.x + 4 && q < s.x + s.w - 24) ell('#e4eff8', q + rnd(q) * 20, s.y + 5, 12, 2.4);
}
const clip = (s, f) => { const b = Math.min(game.cam.y + view.H + 4, s.y + s.h), t = Math.max(s.y, game.cam.y - 40); if (b <= t) return; x.save(); x.beginPath(); x.rect(s.x, t, s.w, b - t); x.clip(); f(t, b); x.restore(); };
export function ice(s) {
  clip(s, (t, b) => {
    const g = x.createLinearGradient(0, s.y, 0, s.y + 420); g.addColorStop(0, '#a9ddf2'); g.addColorStop(.4, '#5fa9d2'); g.addColorStop(1, '#2d5f97'); rect(g, s.x, t, s.w, b - t);
    for (let k = floor((t - s.y) / 74); s.y + k * 74 < b; k++) for (let q = s.x - 40, i = 0; q < s.x + s.w; q += 88, i++) {
      const a = q + rnd(k * 9 + i + s.x) * 50, y = s.y + k * 74 + rnd(i + k * 5) * 30;
      poly('#ffffff2e', a, y, a + 34, y + 10, a + 22, y + 60, a - 8, y + 46); poly('#1d4a8022', a + 34, y + 10, a + 62, y + 34, a + 22, y + 60);
      line('#e2f6ffaa', 1.6, a, y, a + 34, y + 10, a + 22, y + 60);
    }
    rect('#ffffff66', s.x, t, 5, b - t); rect('#1d4a8040', s.x + s.w - 9, t, 9, b - t);
  });
  drift(s);
}
function stone(s, base, tones, crack) {
  clip(s, (t, b) => {
    rect(base, s.x, t, s.w, b - t);
    for (let k = floor((t - s.y) / 46) - 1; s.y + k * 46 < b; k++) for (let q = s.x - 30, i = 0; q < s.x + s.w; q += 66, i++) {
      const a = q + (k % 2) * 30 + rnd(k * 7 + i + s.x) * 14, y = s.y + k * 46 + rnd(i * 3 + k) * 12;
      poly(tones[floor(rnd(k * 3 + i + s.x) * tones.length)], a, y + 6, a + 24, y - 6, a + 60, y + 4, a + 54, y + 34, a + 14, y + 40); line(crack, 1.8, a + 14, y + 40, a + 54, y + 34, a + 60, y + 4);
    }
    rect('#ffffff20', s.x, t, 5, b - t); rect('#0c102040', s.x + s.w - 8, t, 8, b - t);
  });
}
export function rock(s) { stone(s, '#4a4658', ['#5c576c', '#69637a', '#544f63'], '#35314480'); drift(s); }
export function snow(s) { stone(s, '#cfe0ef', ['#dceaf5', '#e6f1f9', '#c2d6e9'], '#a9c3dc80'); drift(s); }
export function serac(s) {                       // cracked blue ice that a charge can break
  const { x: a, y: b, w, h } = s, r = a + w;
  poly('#4f9cca', a - 5, b + h, a - 9, b + h * .6, a - 2, b + h * .25, a + 6, b, r - 4, b + 10, r + 8, b + h * .35, r + 3, b + h * .7, r + 7, b + h);
  poly('#a9ddf2', a - 5, b + h, a - 9, b + h * .6, a - 2, b + h * .25, a + 6, b, a + w * .55, b + 5, a + w * .4, b + h * .5, a + w * .6, b + h);
  x.lineJoin = 'round'; for (let i = 0; i < 4; i++) { const y = b + h * (.14 + i * .23); line('#f2fbff', 2.4, a - 2, y, a + w * .4, y + 16, a + w * .3, y + 34, r, y + 48); line('#1d4a80', 1.4, a + w * .4, y + 16, r + 1, y + 6); }
  ell('#fff', a + w * .5, b + 6, w * .6, 9);
}
export function roof(s) {
  ice({ ...s, slick: 1 });
  for (let q = s.x + 8, i = 0; q < s.x + s.w - 6; q += 19, i++) { const l = 8 + rnd(q) * 15; poly('#8fcbe6', q - 5, s.y + s.h - 1, q + 5, s.y + s.h - 1, q, s.y + s.h + l); }
}
export const icecave = (a, b) => at(a, b, 1, () => { // the dark blue back wall of the ice cave
  const g = x.createLinearGradient(0, -170, 0, 0); g.addColorStop(0, '#1d4a80'); g.addColorStop(1, '#4f94c4'); x.fillStyle = g; x.beginPath(); x.moveTo(10, -164); x.lineTo(430, -164); x.quadraticCurveTo(400, -80, 432, 4); x.lineTo(6, 4); x.quadraticCurveTo(40, -80, 10, -164); x.fill();
  for (let i = 0; i < 9; i++) poly('#8fcbe633', 40 + i * 42, -160, 62 + i * 42, -160, 50 + i * 42 + rnd(i) * 30, 0, 30 + i * 42 + rnd(i) * 20, 0);
});
export function icicles(see) {
  for (const i of game.level.ice) if (i.s !== 'gone' && see(i.x)) {
    const q = i.x + 9 + (i.s === 'shake' ? sin(game.clock * 70) * 2.6 : 0);
    poly('#6fb8de', q - 10, i.y - 2, q + 10, i.y - 2, q + 2, i.y + i.h); poly('#e2f6ff', q - 10, i.y - 2, q - 1, i.y - 2, q + 1, i.y + i.h);
  }
}
export function ladder(l) {                      // aluminium ladder laid flat over a crevasse, with rope handrails
  const y = l.y, r = l.x + l.w;
  for (const [o, c] of [[7, '#7b8794'], [2, '#dfe6ec']]) line(c, 3.4, l.x - 14, y + o, r + 14, y + o);
  for (let q = l.x - 6; q < r + 10; q += 13) line('#aab4bf', 2.6, q, y + 2, q, y + 8);
  for (const q of [l.x - 10, r + 10]) line('#d2303c', 3, q, y + 6, q, y - 30);
  x.strokeStyle = '#e8a21a'; x.lineWidth = 2; x.beginPath(); x.moveTo(l.x - 10, y - 28); x.quadraticCurveTo((l.x + r) / 2, y - 14, r + 10, y - 28); x.stroke();
}
export function span(l) {                        // the long steel bridge
  const y = l.y, r = l.x + l.w, m = (l.x + r) / 2;
  for (const q of [l.x - 6, r + 6]) { rect('#6b7078', q - 5, y - 100, 10, 110); rect('#9aa1a9', q - 5, y - 100, 4, 110); }
  x.strokeStyle = '#565b66'; x.lineWidth = 3; x.beginPath(); x.moveTo(l.x - 6, y - 96); x.quadraticCurveTo(m, y - 16, r + 6, y - 96); x.stroke();
  for (let q = l.x + 10; q < r; q += 22) { const u = (q - l.x + 6) / (l.w + 12), t = y - 96 + 160 * u * (1 - u); line('#7d838d', 1.6, q, t, q, y); }
  rr('#8b929b', l.x, y, l.w, 9, 2); rect('#c3cad1', l.x, y, l.w, 3); for (let q = l.x + 6; q < r - 6; q += 26) poly('#6b7078', q, y + 9, q + 26, y + 9, q + 13, y + 20);
}
export const tent = (a, b, s = 1) => at(a, b, s, () => {
  const w = sin(game.clock * 7 + a) * 1.4;
  x.fillStyle = '#e8a21a'; x.beginPath(); x.moveTo(-42, 0); x.quadraticCurveTo(-34, -52 + w, 0, -54 + w); x.quadraticCurveTo(34, -52 + w, 42, 0); x.fill();
  x.fillStyle = '#f8c94a'; x.beginPath(); x.moveTo(-42, 0); x.quadraticCurveTo(-34, -52 + w, 0, -54 + w); x.quadraticCurveTo(-8, -26, -8, 0); x.fill();
  poly('#d2303c', 6, 0, 13, -36 + w, 27, 0); poly('#7d1f2c', 11, 0, 14, -30 + w, 22, 0); line('#c9801a', 2, 0, -54 + w, -8, 0); ell('#fff', -34, 0, 14, 4); ell('#fff', 36, 0, 13, 4);
});
const pile = (n, w) => { for (let i = 0; i < n; i++) { const k = 1 - i / n * .72; ell(i % 2 ? '#8b8596' : '#6f697b', sin(i * 2.3) * 3, -6 - i * 10, w * k, 7); ell('#ffffffaa', sin(i * 2.3) * 3 - 3, -10 - i * 10, w * k * .55, 2); } };
export const cairn = (a, b, s = 1) => at(a, b, s, () => { // stands behind each checkpoint
  pile(6, 22); line('#5b3a35', 3, 0, -58, 0, -92);
  for (const d of [-1, 1]) for (let i = 0; i < 5; i++) { const q = d * (5 + i * 9), y = -88 + i * 11; poly(FLAGS[i], q - 4, y, q + 4, y + 3, q + 4 + sin(game.clock * 7 + i) * 2, y + 14, q - 4 + sin(game.clock * 7 + i) * 2, y + 11); }
});
export const cairnTall = (a, b, s = 1) => at(a, b, s, () => { pile(9, 26); });

export function avalanche() {
  const s = game.slide;
  if (s?.s !== 'run' && s?.s !== 'done') return;
  s.fade = s.s === 'done' ? (s.fade ?? 1) - .012 : 1;
  if (s.fade <= 0) return;
  const t = game.clock, { cam } = game, { H } = view, a = s.x, top = cam.y - 20, bottom = cam.y + H + 20, l = cam.x - 40;
  if (a < l - 60) return;
  x.globalAlpha = s.fade;
  const g = x.createLinearGradient(a - 380, 0, a, 0); g.addColorStop(0, '#dbe9f5'); g.addColorStop(1, '#f7fbff'); poly(g, Math.min(l, a - 200), top, a - 140, top, a - 44, bottom, Math.min(l, a - 200), bottom);
  for (let i = 0; i < 44; i++) {                 // rolling front, leaning forward at the foot
    const u = (rnd(i) + t * .32 * (1 + rnd(i + 3))) % 1, y = bottom - u * (bottom - top), q = a - 46 - u * 90 + sin(t * 6 + i) * 9, r = 34 + rnd(i + 7) * 34;
    ell(i % 3 ? '#ffffff' : '#c5d9ea', q, y, r, r * .86);
  }
  for (let i = 0; i < 12; i++) { const u = (t * 1.3 + rnd(i)) % 1, q = a - 30 + u * 46, y = game.p.y + 30 - sin(u * PI) * (30 + rnd(i + 4) * 90); poly('#9cc7e0', q - 7, y, q, y - 9, q + 9, y - 2, q + 3, y + 8); }
  x.globalAlpha = 1;
}
export function flakes() {                       // falling snow, thicker the higher you are
  const k = game.level.data.look.snow ? .4 : clamp((-game.cam.y / T - 9) / 34, 0, 1), { W, H } = view, { cam, clock: t } = game, n = Math.round(90 * k), blow = 60 + 260 * k;
  for (let i = 0; i < n; i++) { const q = (((rnd(i) * (W + 60) + t * blow * (.6 + rnd(i + 5) * .6) - cam.x * .9) % (W + 60)) + W + 60) % (W + 60) - 30, y = (((rnd(i + 11) * (H + 40) + t * (40 + rnd(i) * 50) - cam.y * .9) % (H + 40)) + H + 40) % (H + 40) - 20; x.globalAlpha = .75; ell('#ffffff', cam.x + q, cam.y + y, 1.4 + rnd(i + 2) * 1.8); }
  x.globalAlpha = 1;
}
export function khada(px, y, k, t) {             // Hajurba's white scarf, tied to the pole and streaming in the wind. k 0 to 1 lets it out
  if (k <= 0) return;
  const n = 18, l = 118 * k;
  for (const [o, c, ph] of [[9, '#d9d6ea', .8], [0, '#fffdf6', 0]]) {
    const f = u => [px + u * l, y + o + sin(u * 6 - t * 6 + ph) * u * 11 + u * u * 16];
    x.fillStyle = c; x.beginPath(); for (let i = 0; i <= n; i++) x.lineTo(...f(i / n)); for (let i = n; i >= 0; i--) { const [q, r] = f(i / n); x.lineTo(q, r + 13 - 4 * (1 - i / n)); } x.fill();
    const [q, r] = f(1); for (let i = 0; i < 5; i++) line(c, 1.4, q, r + 1 + i * 2.8, q + 8, r + 2 + i * 3 + sin(t * 9 + i) * 2);
  }
  rr('#fffdf6', px - 5, y - 2, 10, 17, 4);
}
export function glow(px, y, k) {                 // the summit in the first sunlight
  for (const [r, a] of [[230, '14'], [150, '20'], [84, '30']]) ell('#ffd98a' + a, px, y, r * k, r * k);
}
