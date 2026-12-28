// Everest's scenery: snow, blue ice and dark rock, tents, ladders, the steel bridge, icicles, the avalanche and the khada.
import type { Box4, Fill, Game, Paint, Platform, Pt, Rect, See, Solid } from '../types.ts';
import { T, TAU, clamp } from '../config.ts';
import { game } from '../state.ts';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from './canvas.ts';
import { stamp, sway, sprite, strip, wall, sunny } from './stamp.ts';
import { post, stones } from './timber.ts';
import { facts, feet } from './scenery.ts';
const { sin, cos, floor, PI } = Math;
const at = (a: number, b: number, s: number, f: Paint) => { x.save(); x.translate(a, b); x.scale(s, s); f(); x.restore(); };
const FLAGS = ['#2f6fc4', '#fdf6e8', '#d2303c', '#3c9a50', '#f6c433'];

type Body = Omit<Solid, 'slick'>;                // slick: 1 marks the ice of a cave roof
type Ends = { l: number; r: number; end?: number };                             // how far down each side is in the open
const still = (key: string, box: Box4, paint: Paint, more?: Paint) => (a: number, b: number, s = 1) => { stamp(key, a, b, s, box, paint); if (more) at(a, b, s, more); };
const LONG = 480, wave = (q: number, k: number, a: number) => { const u = q / LONG * TAU; return sin(u * k) * a + sin(u * (k * 2 + 3) + 1) * a * .55 + sin(u * (k * 5 + 1)) * a * .2; };
const cornice = () => sprite('cornice', [0, -2, LONG + 2, 44], () => { // snow lying along the top, soft and uneven below
  const lay = (c: Fill, y: number, k: number, a: number) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, 0); for (let q = 0; q <= LONG + 2; q += 3) x.lineTo(q, y + wave(q, k, a)); x.lineTo(LONG + 2, 0); x.fill(); };
  lay('#1d3a6038', 25, 4, 4.5); lay('#8fb0d0', 20, 4, 4.5); lay('#c2d8eb', 17, 4, 4.5); lay('#e8f2fa', 11, 6, 3); lay('#ffffff', 6, 5, 1.6);
  for (let i = 0; i < 16; i++) { const q = 14 + i * 29 + rnd(i) * 12; ell('#d3e3f0', q, 8 + rnd(i + 2) * 3, 13, 1.8); ell('#ffffff', q + 2, 6.4 + rnd(i + 2) * 3, 12, 1.4); }
}, 1, { shade: 0, grain: 0, side: 1 });
const lip = (side: number) => sprite('lip' + side, [-10, -2, 32, 52], () => {   // where the snow curls over an open end, with icicles
  x.scale(side, 1); if (side < 0) x.translate(-12, 0); for (const [q, l] of [[-3, 22], [1, 13], [6, 17]] as const) { poly('#7fb4d8', q - 2.4, 18, q + 2.6, 18, q + .6, 20 + l); poly('#e6f6ff', q - 1.6, 18, q + .6, 18, q + .4, 16 + l); }
  const f = (c: Fill, o: number, h: number) => { x.fillStyle = c; x.beginPath(); x.moveTo(18, 0); x.lineTo(0, 0); x.quadraticCurveTo(-o, 0, -o, h * .45); x.quadraticCurveTo(-o, h, 1, h); x.quadraticCurveTo(8, h * .96, 18, h * .62); x.fill(); }; f('#8fb0d0', 6, 27); f('#c2d8eb', 6, 23); f('#f4f9fd', 6, 16); f('#ffffff', 5, 7);
}, 1, { shade: 0, grain: 0, side: 1 });
function drift(s: Body, open?: Ends | null) {
  const { cam } = game, l = Math.max(s.x, cam.x - 10), r = Math.min(s.x + s.w, cam.x + view.W + 10), f: Ends & { feet?: Pt[] } = open ?? facts(s); if (s.y > cam.y + view.H + 20 || s.y < cam.y - 60) return;
  if (r > l) strip(cornice(), LONG, l, r, s.y);
  for (const d of [-1, 1]) { const at = d < 0 ? s.x : s.x + s.w; if ((d < 0 ? f.l : f.r) > s.y + 24 && at > cam.x - 30 && at < cam.x + view.W + 30) { const p = lip(-d); x.drawImage(p.c, (d < 0 ? at : at - 12) + p.ox / p.k, s.y + p.oy / p.k, p.c.width / p.k, p.c.height / p.k); } }
  if (!open && f.feet!.length) feet(s, 2);
}
// The body of a block: a texture, light on the sunny side, shade on the other, darker further down.
function mass(s: Body, paint: Fill, [lit, dim, deep]: string[]) {
  const f: Ends = s.style === 'packed' ? { l: 0, r: 0 } : s.block ? { l: 1e9, r: 1e9 } : facts(s), { cam } = game, b = Math.min(cam.y + view.H + 4, s.y + s.h, f.end ?? 1e9), t = Math.max(s.y, cam.y - 20), l = Math.max(s.x, cam.x - 6), r = Math.min(s.x + s.w, cam.x + view.W + 6), e = sunny(); if (b <= t || r <= l) return;
  x.fillStyle = paint; x.fillRect(l, t, r - l, b - t); const low = Math.max(t, s.y + 110); if (b > low) { x.fillStyle = grad(0, s.y + 110, 0, s.y + 380, deep + '00', deep + 'a0'); x.fillRect(l, low, r - l, b - low); }
  for (const d of [-1, 1]) { const at = d < 0 ? s.x : s.x + s.w, to = Math.min(b, d < 0 ? f.l : f.r), c = d === e ? lit : dim; if (to > t && at > cam.x - 40 && at < cam.x + view.W + 40) { rect(grad(at, 0, at - d * 30, 0, c, c.slice(0, 7) + '00'), d < 0 ? at : at - 30, t, 30, to - t); rect(c, d < 0 ? at : at - 1.6, t, 1.6, to - t); } }
}
const glacier = () => wall('glacier', LONG, LONG, () => {   // deep ice: light trapped inside, slanting cracks, strings of bubbles
  rect(grad(0, 0, 0, LONG, '#79bfe2', '#63aad4', '#79bfe2'), 0, 0, LONG, LONG); const all = (q: number, y: number, w: number, f: Paint) => { for (const a of [-LONG, 0, LONG]) for (const b of [-LONG, 0, LONG]) if (q + a > -w && q + a < LONG + w && y + b > -w && y + b < LONG + w) { x.save(); x.translate(q + a, y + b); f(); x.restore(); } };
  for (let i = 0; i < 16; i++) all(rnd(i) * LONG, rnd(i + 20) * LONG, 120, () => { const g = x.createRadialGradient(0, 0, 0, 0, 0, 96), c = i % 3 ? '#d2f4ff' : '#2c70a8'; g.addColorStop(0, c + (i % 3 ? '66' : '70')); g.addColorStop(1, c + '00'); x.scale(1, .7); rect(g, -100, -100, 200, 200); });
  for (let i = 0; i < 17; i++) all(rnd(i + 40) * LONG, rnd(i + 60) * LONG, 110, () => { const w = 26 + rnd(i) * 44, h = 36 + rnd(i + 4) * 50; poly(grad(0, 0, w, h, '#ffffff66', '#ffffff08'), 0, 0, w, 9, w * .7, h, -9, h * .7); poly('#1d5a9024', w, 9, w * 1.5, h * .4, w * .7, h); line('#f0fbffc0', 1.5, 0, 0, w, 9, w * .7, h); line('#1d5a9048', 1.1, 1.6, 2, w - 1, 11.4, w * .7 - 1.4, h); });
  for (let i = 0; i < 50; i++) all(rnd(i + 80) * LONG, rnd(i + 140) * LONG, 8, () => { ell('#ffffff50', 0, 0, 1 + rnd(i) * 2.6); ell('#ffffffb0', -.6, -.6, .7); });
}, 0);
export function ice(s: Body & { slick?: boolean | number }) {
  mass(s, glacier(), ['#effbffc0', '#1b4a80a0', '#123a72']); const { cam } = game, l = Math.max(s.x, cam.x - 6), r = Math.min(s.x + s.w, cam.x + view.W + 6);
  if (r > l) { rect(grad(0, s.y, 0, s.y + 40, '#e6faff90', '#e6faff00'), l, s.y, r - l, 40); }
  drift(s, s.block || s.slick === 1 ? { l: 0, r: 0 } : null);
}
const crag = (key: string, base: Fill, tones: string[], crack: string, glint: string) => wall(key, LONG, LONG, () => {      // broken rock: slabs lit on top and dark beneath
  rect(base, 0, 0, LONG, LONG);
  for (let k = 0; k < 13; k++) for (let i = 0; i < 9; i++) { const c = tones[floor(rnd(k * 9 + i) * tones.length)], h = 29 + rnd(k + i * 5) * 16, w = 52 + rnd(i + k * 3) * 18, m = rnd(k * 5 + i + 3) * 8;
    for (const a of [0, -LONG]) for (const b of [0, -LONG]) { const q = i * 53.4 + (k % 2) * 26 + rnd(k * 7 + i) * 12 + a, y = k * 37 + rnd(i * 3 + k) * 14 + b; if (q > LONG || y > LONG || q < -80 || y < -60) continue;
      poly(crack, q - 2, y + 7, q + w * .4, y - 6, q + w + 2, y + 5, q + w - 3, y + h + 3, q + w * .3, y + h + 6); poly(grad(0, y - 6, 0, y + h + 4, glint, c, c, crack), q, y + 6, q + w * .4, y - 4, q + w, y + 5, q + w - 5, y + h, q + w * .3, y + h + 3); poly(glint + '55', q, y + 6, q + w * .4, y - 4, q + w, y + 5, q + w * .5, y + 9 + m); line(crack + '80', 1, q + w * .5, y + 9 + m, q + w * .4 + m, y + h); } }
});
const pack = () => wall('pack', LONG, LONG, () => {         // wind-packed snow in old layers, blue in the hollows
  rect('#d6e5f2', 0, 0, LONG, LONG);
  for (let k = 0; k < 14; k++) { const y0 = k * LONG / 14, n = 1 + k % 3; for (const o of [0, LONG]) { const path = (a: number, b: (q: number) => number) => { x.beginPath(); for (let q = 0; q <= LONG; q += 6) x.lineTo(q, y0 + o - 20 + wave(q + k * 60, n, 5) + a); for (let q = LONG; q >= 0; q -= 6) x.lineTo(q, y0 + o - 20 + wave(q + k * 60, n, 5) + b(q)); x.fill(); };
    x.fillStyle = ['#e6f0f8', '#c9dcec', '#dde9f4'][k % 3] + 'c0'; path(0, () => 34); x.fillStyle = '#92b2d090'; path(-1, q => 2.4 + wave(q, 3, 2)); x.fillStyle = '#ffffffc0'; path(3, q => 7 + wave(q + 90, 2, 2)); } }
  for (let i = 0; i < 30; i++) { const q = 20 + rnd(i) * (LONG - 60), y = 14 + rnd(i + 30) * (LONG - 36), r = 9 + rnd(i + 3) * 16; ell('#8fb0d060', q, y + 2.4, r, r * .34); ell(i % 3 ? '#f4f9fd' : '#b9dcef', q, y, r, r * .32); }
}, .25);
export function rock(s: Solid) { mass(s, crag('crag', '#2f2b3e', ['#5c576c', '#69637a', '#544f63', '#4f4a60'], '#2a2638', '#9a94ac'), ['#e6e0f040', '#0c102090', '#0e0a20']); drift(s, s.block ? { l: 0, r: 0 } : null); }
export function snow(s: Solid) { mass(s, pack(), ['#ffffffc0', '#5f86b490', '#4a70a4']); drift(s, s.block || s.x === undefined ? { l: 0, r: 0 } : null); }
export function serac({ x: a, y: b, w, h }: Rect) {    // cracked blue ice that a charge can break
  stamp(`serac${w}:${h}`, a, b, 1, [-14, -9, w + 28, h + 11], () => {
    const body = () => { x.beginPath(); for (const [q, y] of [[-5, h], [-9, h * .6], [-2, h * .25], [6, 0], [w * .6, -2], [w - 4, 8], [w + 8, h * .35], [w + 3, h * .7], [w + 7, h]] as const) x.lineTo(q, y); x.closePath(); };
    body(); x.fillStyle = grad(-9, 0, w + 9, h, '#d6f3fc', '#7cc2e4', '#2c6aa4'); x.fill(); x.save(); x.clip(); const g = x.createRadialGradient(w * .45, h * .5, 4, w * .45, h * .5, h * .5); g.addColorStop(0, '#e6fbffb0'); g.addColorStop(1, '#e6fbff00'); rect(g, -10, 0, w + 20, h);
    poly('#ffffff70', -9, h * .6, -2, h * .25, 6, 0, w * .4, 6, w * .22, h * .5, w * .3, h, -5, h); poly('#1b4a8038', w * .62, 0, w + 10, h * .3, w + 8, h, w * .56, h, w * .74, h * .5);
    x.lineJoin = 'round'; for (let i = 0; i < 4; i++) { const y = h * (.14 + i * .23); line('#17427a', 3.2, -2, y + 1.4, w * .4, y + 17.4, w * .3, y + 35, w + 6, y + 49); line('#f6fdff', 1.8, -2, y, w * .4, y + 16, w * .3, y + 34, w + 6, y + 48); line('#17427a', 1.5, w * .4, y + 16, w + 6, y + 6); } x.restore();
    ell('#8fb0d0', w * .5, 5, w * .6, 8); ell('#ffffff', w * .5, 2, w * .58, 7);
  }, { shade: .1 });
}
export function roof(s: Solid) {
  ice({ ...s, slick: 1 });
  for (const [c, d, k] of [['#5fa4d0', 5.4, 1], ['#dff5ff', 2.6, .8]] as const) { x.fillStyle = c; x.beginPath(); for (let q = s.x + 8; q < s.x + s.w - 6; q += 19) { const l = (8 + rnd(q) * 15) * k; x.moveTo(q - 5, s.y + s.h - 1); x.lineTo(q - 5 + d * 2, s.y + s.h - 1); x.lineTo(q, s.y + s.h + l); } x.fill(); }
}
export const icecave = (a: number, b: number) => stamp('icecave', a, b, 1, [4, -168, 432, 174], () => { // the dark blue back wall of the ice cave
  x.beginPath(); x.moveTo(10, -164); x.lineTo(430, -164); x.quadraticCurveTo(400, -80, 432, 4); x.lineTo(6, 4); x.quadraticCurveTo(40, -80, 10, -164); x.clip(); x.fillStyle = glacier(); x.fillRect(0, -168, 440, 176); rect(grad(0, -170, 0, 4, '#0e2f62e0', '#17427aa0', '#2c6aa450'), 0, -168, 440, 176);
  for (let i = 0; i < 9; i++) poly('#8fcbe62a', 40 + i * 42, -164, 62 + i * 42, -164, 50 + i * 42 + rnd(i) * 30, 4, 30 + i * 42 + rnd(i) * 20, 4); for (const q of [6, 340]) rect(grad(q, 0, q + 92, 0, q < 9 ? '#0a2048b0' : '#0a204800', q < 9 ? '#0a204800' : '#0a2048b0'), q, -168, 92, 176);
}, { shade: 0 });
export function icicles(see: See) {
  for (const i of game.level.ice) if (i.s !== 'gone' && see(i.x)) {
    const q = i.x + 9 + (i.s === 'shake' ? sin(game.clock * 70) * 2.6 : 0);
    stamp('icicle' + i.h, q, i.y, 1, [-13, -3, 26, i.h + 5], () => { const h = i.h; poly('#2c6aa4', -11, -2, 11, -2, 2.6, h + 1); poly(grad(-10, 0, 10, 0, '#f4fdff', '#a4dcf4', '#5fa4d0'), -10, -2, 10, -2, 1.6, h); poly('#ffffffc0', -7, 0, -3, 0, .6, h * .8); for (let k = 1; k < 4; k++) line('#ffffff90', 1, -7 + k * 1.6, h * k / 5, 6 - k * 1.2, h * k / 5 + 2); ell('#ffffff', 0, -1, 11, 2); }, { shade: 0, grain: 0 });
  }
}
export function ladder(l: Platform) {                      // aluminium ladder laid flat over a crevasse, with rope handrails
  const y = l.y, w = l.w, r = l.x + w;
  stamp('ladder' + w, l.x, y, 1, [-18, -34, w + 36, 48], () => {
    for (let q = -6; q < w + 10; q += 13) { line('#5f6a76', 3.4, q, 2, q, 9); line('#e6edf2', 1.2, q - .8, 2, q - .8, 8); } for (const [o, d, c] of [[8, '#4f5a66', '#9aa6b2'], [1.6, '#7b8794', '#f4f8fb']] as const) { line(d, 4, -14, o + .8, w + 14, o + .8); line(c, 2.2, -14, o, w + 14, o); }
    for (const q of [-10, w + 10]) { line('#7d1620', 4, q, 8, q, -30); line('#ee5a5a', 1.4, q - .8, 6, q - .8, -29); ell('#f8c94a', q, -30, 2.6); }
  }, { shade: 0 });
  for (const [c, t] of [['#7a4a10', 3], ['#ffc24a', 1.5]] as const) { x.strokeStyle = c; x.lineWidth = t; x.beginPath(); x.moveTo(l.x - 10, y - 28); x.quadraticCurveTo((l.x + r) / 2, y - 14, r + 10, y - 28); x.stroke(); }
}
export function span(l: Platform) {                        // the long steel bridge
  const y = l.y, r = l.x + l.w, m = (l.x + r) / 2;
  for (const q of [l.x - 6, r + 6]) stamp('pier', q, y, 1, [-9, -106, 18, 118], () => { rect(grad(-5, 0, 5, 0, '#c3cad1', '#7d838d', '#4a4f5a'), -5, -100, 10, 110); rect('#4a4f5a', -8, -104, 16, 5); rect('#d6dce2', -8, -104, 16, 1.6); rect('#4a4f5a', -7, 6, 14, 5); for (let i = 0; i < 6; i++) ell('#3a3f4a', 0, -90 + i * 17, 1.2); });
  for (const [c, w, o] of [['#3f444f', 4, 0], ['#a9b0b9', 1.3, -1]] as const) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(l.x - 6, y - 96 + o); x.quadraticCurveTo(m, y - 16 + o, r + 6, y - 96 + o); x.stroke(); }
  x.strokeStyle = '#6b717c'; x.lineWidth = 1.7; x.beginPath(); for (let q = l.x + 10; q < r; q += 22) { const u = (q - l.x + 6) / (l.w + 12); x.moveTo(q, y - 96 + 160 * u * (1 - u)); x.lineTo(q, y); } x.stroke();
  const a = Math.max(l.x, game.cam.x - 30), e = Math.min(r, game.cam.x + view.W + 30); if (e <= a) return; rect('#5f6570', a, y, e - a, 9); rect('#8b929b', a, y, e - a, 6); rect('#e2e8ed', a, y, e - a, 2.4);
  x.strokeStyle = '#4f5560'; x.lineWidth = 2.6; x.beginPath(); for (let q = l.x + 6; q < r - 6; q += 26) { x.moveTo(q, y + 9); x.lineTo(q + 13, y + 20); x.lineTo(q + 26, y + 9); } x.moveTo(l.x + 19, y + 20); x.lineTo(r - 19, y + 20); x.stroke();
}
export const tent = (a: number, b: number, s = 1) => sway('tent', a, b, s, [-54, -60, 108, 66], () => { // a dome tent, dug in, with its door half open
  const dome = (l: number, r: number, c: Fill) => { x.fillStyle = c; x.beginPath(); x.moveTo(l, 0); x.quadraticCurveTo(l * .8, -52, 0, -54); x.quadraticCurveTo(r * .8, -52, r, 0); x.fill(); };
  for (const d of [-1, 1]) line('#c9b89a', 1.2, d * 30, -34, d * 50, 0); dome(-42, 42, grad(-42, 0, 42, 0, '#8fd0e6', '#3f93c0', '#1d5580')); dome(-20, 42, '#1f608f60'); dome(6, 42, '#143f6a58'); x.strokeStyle = '#123a5e'; x.lineWidth = 1.5; for (const q of [-20, 6]) { x.beginPath(); x.moveTo(q, 0); x.quadraticCurveTo(q * .8, -44, 0, -54); x.stroke(); }
  x.fillStyle = '#4a1218'; x.beginPath(); x.moveTo(8, 0); x.quadraticCurveTo(11, -30, 15, -37); x.quadraticCurveTo(25, -26, 29, 0); x.fill(); poly('#1f0a12', 12, 0, 16, -31, 23, 0); x.fillStyle = '#d2303c'; x.beginPath(); x.moveTo(8, 0); x.quadraticCurveTo(11, -30, 15, -37); x.quadraticCurveTo(13, -16, 17, 0); x.fill(); ell('#ffdc8a80', 18, -4, 3, 3);
  line('#e2f6ff', 1.4, -33, -30, -20, -45, -4, -52); rect('#123a5e60', -40, -5, 80, 5); for (const [q, w] of [[-36, 17], [38, 15], [2, 8]] as const) { ell('#b9d2e8', q, .6, w, 5); ell('#ffffff', q, -.6, w - 1, 4.2); }
}, sin(game.clock * 7 + a) * .012);
const pile = (n: number, w: number) => { for (let i = 0; i < n; i++) { const k = 1 - i / n * .72, q = sin(i * 2.3) * 3, y = -6 - i * 10; ell('#2a2638', q, y + 1, w * k + 1, 7.6); ell(grad(q - w * k, 0, q + w * k, 0, '#c4becd', '#8b8596', '#5a5468'), q, y, w * k, 6.6); ell('#4a445860', q + 2, y + 2.6, w * k * .7, 2); ell('#ffffff', q - 2, y - 5, w * k * .66, 2.2); } };
export const cairn = still('cairn', [-30, -96, 60, 98], () => { pile(6, 22); post(0, -92, -58, 3.4); }, () => { // stands behind each checkpoint
  for (const d of [-1, 1]) for (let i = 0; i < 5; i++) { const q = d * (5 + i * 9), y = -88 + i * 11, w = sin(game.clock * 7 + i) * 2; poly(FLAGS[i], q - 4, y, q + 4, y + 3, q + 4 + w, y + 14, q - 4 + w, y + 11); }
});
export const cairnTall = still('cairnTall', [-32, -100, 64, 102], () => { pile(9, 26); });

export function avalanche() {
  const s = game.slide as (NonNullable<Game['slide']> & { fade?: number }) | null;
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
export function khada(px: number, y: number, k: number, t: number) {             // Hajurba's white scarf, tied to the pole and streaming in the wind. k 0 to 1 lets it out
  if (k <= 0) return;
  const n = 18, l = 118 * k;
  for (const [o, c, ph] of [[9, '#d9d6ea', .8], [0, '#fffdf6', 0]] as const) {
    const f = (u: number): Pt => [px + u * l, y + o + sin(u * 6 - t * 6 + ph) * u * 11 + u * u * 16];
    x.fillStyle = c; x.beginPath(); for (let i = 0; i <= n; i++) x.lineTo(...f(i / n)); for (let i = n; i >= 0; i--) { const [q, r] = f(i / n); x.lineTo(q, r + 13 - 4 * (1 - i / n)); } x.fill();
    const [q, r] = f(1); for (let i = 0; i < 5; i++) line(c, 1.4, q, r + 1 + i * 2.8, q + 8, r + 2 + i * 3 + sin(t * 9 + i) * 2);
  }
  rr('#fffdf6', px - 5, y - 2, 10, 17, 4);
}
export function glow(px: number, y: number, k: number) {                 // the summit in the first sunlight
  for (const [r, a] of [[230, '14'], [150, '20'], [84, '30']] as const) ell('#ffd98a' + a, px, y, r * k, r * k);
}
