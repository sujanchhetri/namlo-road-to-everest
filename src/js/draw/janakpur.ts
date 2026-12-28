// Janakpur's scenery: painted mud houses, bathing ponds with steps, the old railway, the wedding fair, and the flat bright world inside the painting.
import type { Block, Box4, Fair, Fill, Paint, Platform, Pt, Ring, See, Solid } from '../types.ts';
import { T, TAU, clamp } from '../config.ts';
import { game } from '../state.ts';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from './canvas.ts';
import { stamp, sprite, strip, wall, sway, shadow, halo } from './stamp.ts';
import { post, plank, tiles, tuft, rope, stones, lash } from './timber.ts';
import { crown, leaves } from './nature.ts';
import { trunk, facts, feet } from './scenery.ts';
import { warm } from './warm.ts';
import * as P from './mithila.ts';
type Shade = Parameters<typeof stamp>[6];
type Moving = Fair & { dir?: number; face?: number; lag0?: number };        // which way a ride last went, remembered here
const { sin, cos, max, min, floor, round, abs, PI } = Math, { INK, CREAM, RED, YEL, GRN, BLU, PINK, ORG, LEAF, TEAL, HUES, dbl, one } = P;
const FLAT = { shade: 0, grain: 0, side: 1 }, at = (a: number, b: number, s: number, f: Paint) => { x.save(); x.translate(a, b); x.scale(s, s); f(); x.restore(); };
const still = (key: string, box: Box4, paint: Paint, more?: Paint | null, o?: Shade) => (a: number, b: number, s = 1) => { stamp(key, a, b, s, box, paint, o); if (more) at(a, b, s, more); };
const MAR = ['#ffb21e', '#f07a10'];
const beads = (n: number, f: (u: number) => Pt, r = 4) => { for (let i = 0; i <= n; i++) { const [a, b] = f(i / n); ell('#7a2c06', a, b + .8, r + .6); ell(MAR[i % 2], a, b, r); ell('#ffe08a', a - r * .3, b - r * .3, r * .36); } };   // marigolds on a thread

/* ---------- Trees ---------- */
export const mango = (a: number, b: number, s = 1) => {          // a dark round crown, heavy with fruit
  stamp('j-mangowood', a, b, s, [-30, -80, 60, 84], () => { trunk(66, 8, ['#2c211c', '#5f4a3c', '#8a7058']); line('#4a392f', 7, -1, -46, -20, -74); line('#6b5444', 6, 2, -48, 22, -76); });
  x.save(); x.translate(a, b); x.scale(s, s); leaves(x, crown('j-mango', [[-32, -82, 30, 22], [32, -84, 31, 22], [0, -104, 42, 26], [-22, -112, 26, 16], [24, -110, 24, 16], [0, -82, 34, 18]], ['#123726', '#246339', '#7fb04a']), sin(game.clock * .9 + a) * .01);
  stamp('mangoes', 0, 0, 1, [-60, -110, 120, 70], () => { for (const [q, y, z] of [[-44, -74, 0], [-26, -66, 1], [-10, -72, 0], [12, -64, 1], [30, -70, 0], [48, -76, 1], [-34, -94, 1], [20, -92, 0], [-2, -92, 1]] as const) { line('#5a7a30', 1, q, y - 11, q, y - 4); ell('#7a4a10', q, y + 1, 4.8, 6.2, .25); ell(z ? '#f8b428' : '#e8902c', q, y, 4.2, 5.6, .25); ell('#ffe9a0', q - 1.4, y - 1.8, 1.4, 2, .25); ell('#d8502c60', q + 1.6, y + 1.6, 2, 3); } }, FLAT); x.restore();
};
export const palm = (a: number, b: number, s = 1) => {           // a toddy palm, tall and thin, with a round head of fans
  stamp('j-palmwood', a, b, s, [-14, -206, 28, 210], () => { x.fillStyle = grad(-6, 0, 6, 0, '#3a302c', '#80705f', '#a5937c'); x.beginPath(); x.moveTo(-9, 1); x.quadraticCurveTo(-4, -20, -4.4, -200); x.lineTo(4.4, -200); x.quadraticCurveTo(4, -20, 9, 1); x.fill(); for (let y = -8; y > -196; y -= 7) line('#2c241f70', 1.2, -5, y, 0, y + 2, 5, y); });
  sway('palmtop', a, b - 200 * s, s, [-60, -52, 120, 104], () => {
    ell('#17452c', 0, 0, 15, 13); for (let i = 0; i < 17; i++) { const u = i / 16 * TAU + .1, l = 42 + rnd(i) * 9, up = sin(u) < 0; for (let k = -5; k < 6; k++) line(['#17452c', '#2c7040', up ? '#7fae4a' : '#3f8a44'][(k + 5 + i) % 3], 2, cos(u) * 12, sin(u) * 10, cos(u + k * .055) * l * (1 - abs(k) * .025), sin(u + k * .055) * l * .86 + 2); }
    for (let i = 0; i < 6; i++) { ell('#2a1420', -10 + i * 4.4, 10 + (i % 2) * 5, 5); ell('#6a3a48', -11 + i * 4.4, 8.6 + (i % 2) * 5, 2.4); }
  }, sin(game.clock * 1.1 + a) * .03);
};
export const banana = (a: number, b: number, s = 1) => sway('banana', a, b, s, [-54, -96, 108, 100], () => {
  for (const q of [-9, 8]) { rect(grad(q - 5, 0, q + 5, 0, '#4a6a2c', '#a4b85c', '#6a8a3c'), q - 4.6, -44, 9.2, 45); for (let y = -36; y < 0; y += 11) line('#3a5424', 1, q - 4, y, q + 4, y + 3); }
  for (const [q, y, u, l] of [[-9, -42, -2.6, 48], [-9, -44, -2, 50], [8, -42, -.5, 48], [8, -44, -1.1, 52], [0, -44, -1.6, 48], [-8, -40, -3, 40], [8, -40, -.12, 42]] as const) { x.save(); x.translate(q, y); x.rotate(u); x.fillStyle = grad(0, -9, 0, 9, '#2c7a3c', '#8fc84e'); x.beginPath(); x.moveTo(0, -1); x.quadraticCurveTo(l * .4, -13, l, 4); x.quadraticCurveTo(l * .4, 11, 0, 1); x.fill(); line('#d4e890', 1.4, 0, 0, l * .5, -1, l * .96, 3); for (let i = 2; i < 8; i++) line('#1f5a2c60', .8, l * i / 9, -1, l * (i + .8) / 9, -7); x.restore(); }
}, sin(game.clock * 1.3 + a) * .02);
export const haystack = still('haystack', [-40, -66, 80, 70], () => { x.fillStyle = grad(-36, 0, 36, 0, '#a87a2c', '#e8c25c', '#f8dc88'); x.beginPath(); x.moveTo(-32, 1); x.quadraticCurveTo(-40, -34, 0, -60); x.quadraticCurveTo(40, -34, 32, 1); x.fill(); for (let i = 0; i < 90; i++) { const u = rnd(i) * 2 - 1, y = -rnd(i + 9) * 54, w = 34 * (1 + y / 62); line(i % 3 ? '#8a5f1c70' : '#fff0b080', 1.2, u * w, y, u * w * 1.08, y + 8); } line('#6a4a24', 3, 0, -56, 0, -65); line('#8a6a3c', 2, -30, -20, 0, -26, 30, -20); });
export const pump = still('pump', [-26, -48, 52, 52], () => { // the hand pump at the side of every road
  rr('#8d8a90', -22, -5, 44, 7, 2); rect('#d0ccd0', -22, -5, 44, 1.6); rect(grad(-5, 0, 5, 0, '#1f5a44', '#46a880', '#2c7a5c'), -4.6, -40, 9.2, 36); rr('#1f5a44', -7, -43, 14, 5, 2); line('#1f5a44', 5, 3, -26, 13, -26, 13, -20); line('#2c2a30', 3.4, 0, -44, -20, -38, -23, -22); ell('#8ad0e8', 14, -5, 6, 1.6);
}, () => { const k = game.clock * 1.4 % 1; ell('#8ad0e8', 13, -19 + k * 15, 1.8, 3); });

/* ---------- Painted houses ---------- */
const MUD = [['#c98a4a', '#e8b872', '#f6d79c'], ['#b0603c', '#d4845a', '#eaa67c'], ['#d2b27a', '#f0dcae', '#fff2d2'], ['#4f8f8c', '#7fb8b0', '#b4dcd2'], ['#c0607a', '#e0909c', '#f4bcc0']];
const ART = [                                    // what the women of the house have painted beside the door. Each about 60 high, on 0,0
  () => { at(6, 0, .72, () => { for (let i = 0; i < 6; i++) { x.save(); x.translate(-14, -26); P.plume(PI + .32 - i * .2, 46, 8, i % 2 ? BLU : RED, .85); x.restore(); } P.bird(BLU, GRN); }); },
  () => { at(0, -46, .62, () => P.fish(40, 17, RED, YEL)); at(0, -18, .62, () => { x.scale(-1, 1); P.fish(40, 17, BLU, ORG); }); },
  () => { at(-2, -2, .56, () => P.elephant(BLU, RED)); },
  () => { at(0, -2, .9, () => { line(INK, 4, 0, 0, 0, -58); for (let i = 0; i < 5; i++) { P.petal(i % 2 ? GRN : LEAF, 0, -14 - i * 10, -.5, 24 - i * 2, 6); P.petal(i % 2 ? LEAF : GRN, 0, -14 - i * 10, PI + .5, 24 - i * 2, 6); } P.rosette(0, -62, 11, 8, PINK, YEL); }); },
  () => { at(0, -34, .62, () => P.sun(44)); },
  () => { at(0, -6, .7, () => P.lotus(1, 52)); at(-20, -56, .5, () => P.rosette(0, 0, 14, 8, YEL, RED)); at(20, -56, .5, () => P.rosette(0, 0, 14, 8, YEL, RED)); },
];
function front(w: number, h: number, k: number, seed: number) {                  // the wall of a mud house, w wide and h high, with its door, windows and paintings; the foot on 0
  const [d, m, l] = MUD[k % MUD.length], dark = k % MUD.length === 2 ? '#a83c28' : '#7a2c20';
  rect(grad(0, 0, w, 0, d, m, l), 0, -h, w, h); for (let i = 0; i < w * h / 700; i++) ell(i % 2 ? '#ffffff18' : '#4a201418', rnd(i + seed) * w, -rnd(i + seed + 50) * h, 5 + rnd(i) * 10, 2.4);
  rect('#3a142050', 0, -h, w, 12); rect(dark, 0, -16, w, 16); P.teeth(0, w, -25, 9, w / round(w / 13), YEL, dark); P.rule(0, w, -25, 1.8, CREAM); P.rule(0, w, -14.6, 1.4, CREAM); for (let q = 6; q < w; q += 11) { ell(CREAM, q, -7.6, 1.9); ell(CREAM, q + 5.5, -4, 1.1); }
  const c = w / 2, dh = min(58, h - 14); rr('#4a1c14', c - 17, -dh - 4, 34, dh + 4, [4, 4, 0, 0]); rect('#2f7f86', c - 13, -dh, 12.4, dh); rect('#3a98a0', c + .6, -dh, 12.4, dh); for (const q of [c - 10.6, c + 3]) { rect('#1f5f68', q, -dh + 5, 7.6, 18); rect('#1f5f68', q, -dh + 29, 7.6, dh - 36); } ell(YEL, c - 2.4, -dh / 2, 1.5); ell(YEL, c + 2.6, -dh / 2, 1.5);
  x.strokeStyle = CREAM; x.lineWidth = 2; for (const o of [21, 25]) { x.beginPath(); x.moveTo(c - o, -27); x.lineTo(c - o, -dh - 4); x.quadraticCurveTo(c, -dh - 14 - o * .5, c + o, -dh - 4); x.lineTo(c + o, -27); x.stroke(); } for (let i = 0; i < 9; i++) { const u = PI + i / 8 * PI; ell(RED, c + cos(u) * 23, -dh - 4 + sin(u) * 12, 2); }
  const room = c - 30, slots = room > 100 ? [room * .27, room * .74] : room > 34 ? [room / 2] : [];
  slots.forEach((q, i) => { for (const e of [0, 1]) { const p = e ? w - q : q, n = (seed + i * 2 + e * 3) % 7, y = -30, z = min(1, (h - 44) / 62, (room / slots.length) / 74); if (n === 6) window(p, y - 34); else at(p, y, z, () => { if (e) x.scale(-1, 1); ART[n](); }); } });
  if (h > 150) {                                 // an upper floor, with a frieze between
    const y = -118; rect(dark, 0, y, w, 7); P.teeth(0, w, y - 9, 9, w / round(w / 13), YEL, dark); P.rule(0, w, y - 9, 1.8, CREAM); P.rule(0, w, y + 7, 1.6, CREAM); const m = max(2, round(w / 70)); for (let i = 0; i < m; i++) { const q = w * (i + .5) / m; if (i % 2 === seed % 2) window(q, y - 46); else at(q, y - 14, min(1, (h - 138) / 66), ART[(seed + i * 3) % 6]); }
  }
}
function window(a: number, y: number) { rr('#4a1c14', a - 14, y - 15, 28, 32, 2); rect('#1f1016', a - 10, y - 11, 20, 24); for (let q = -8; q < 10; q += 4) line('#a8703c', 1.4, a + q, y - 11, a + q, y + 13); one(null, () => x.rect(a - 14, y - 15, 28, 32), 1); for (const v of [-19, 21]) for (let i = 0; i < 5; i++) one(i % 2 ? YEL : RED, () => x.arc(a - 12 + i * 6, y + v, 2.4, 0, TAU), .8); }
export function ghar(l: Platform) {                        // the roof is the ledge, and the house stands under it
  const w = l.w, h = l.legs!, k = floor(l.x / 97) % 5; shadow(l.x + w / 2, l.y + h + 1, w + 30, 12);
  stamp(`ghar${w}:${h}:${k}`, l.x, l.y, 1, [-18, -5, w + 36, h + 8], () => {
    x.save(); x.translate(6, h); front(w - 12, h - 18, k, k * 5 + round(w / 20)); x.restore();
    for (const q of [2, w - 2]) { post(q, 18, h, 6, 'bamboo'); } rect('#3a142060', 6, 24, w - 12, 9);
    tiles(4, w - 4, 1, -15, w + 15, 25, ['#4a1a14', '#b0502e', '#d87848'], 5.4); rect('#2a100c70', -15, 25, w + 30, 3); for (let q = 1; q < w; q += 9) { ell('#5a2016', q + 4, 1.4, 5, 3.6); ell('#d87848', q + 4, .6, 4.4, 3); } rect('#ffd9a8', 2, -2.2, w - 4, 1.6);
    beads(round(w / 9), u => [u * w, 29 + abs(sin(u * PI * max(2, round(w / 60)))) * 9], 3);
  });
}
export const mudhouse = (a: number, b: number, s = 1) => {       // the same kind of house, but only to look at: a thatched roof, too steep to stand on
  shadow(a + 70 * s, b + 1, 160 * s, 12);
  stamp('mudhouse' + s, a, b, 1, [-24, -128 * s - 4, 150 * s + 40, 128 * s + 8], () => { x.scale(s, s); front(132, 72, round(s * 10), round(s * 100));
    x.fillStyle = grad(0, -122, 0, -60, '#e8c878', '#a8783c', '#6a4424'); x.beginPath(); x.moveTo(-18, -58); x.quadraticCurveTo(8, -92, 24, -120); x.quadraticCurveTo(66, -128, 108, -120); x.quadraticCurveTo(124, -92, 150, -58); for (let q = 150; q > -18; q -= 7) x.lineTo(q - 3.5, -52 - rnd(q + 40) * 7); x.fill();
    for (let i = 0; i < 130; i++) { const u = rnd(i), v = rnd(i + 200), y = -118 + v * 58, l = 22 - v * 40 + u * (88 + v * 80); line(i % 3 ? '#6a442450' : '#ffeab060', 1.2, l, y, l + (u - .5) * 9, y + 11); } for (const v of [.3, .62]) line('#7a5430', 2, 24 - 40 * v, -120 + 60 * v, 108 + 40 * v, -120 + 60 * v); line('#8a5c30', 5, 22, -120, 66, -125, 110, -120); });
};
export const pots = still('pots', [-30, -40, 64, 44], () => { for (const [q, y, r, c] of [[-14, 0, 13, '#c06038'], [13, 0, 12, '#d0784a'], [0, -19, 11, '#b85630']] as const) { ell(grad(q - r, 0, q + r, 0, '#7a3018', c, '#f0a878'), q, y - r * .8, r, r * .84); rr('#8a3a1c', q - r * .55, y - r * 1.9, r * 1.1, 4, 2); ell('#3a140c', q, y - r * 1.84, r * .44, 1.4); P.teeth(q - r * .8, q + r * .8, y - r * .95, 5, r * .4, CREAM, '#8a3018'); } });

/* ---------- Ponds, road and railway ---------- */
export function ghat(s: Solid) {                        // stone steps down to a pond: each block of ground is one step
  const { cam } = game, l = max(s.x, cam.x - 10), r = min(s.x + s.w, cam.x + view.W + 10), b = min(s.y + s.h, cam.y + view.H + 6); if (r <= l || b <= s.y) return;
  x.fillStyle = wall('ghat', 240, 96, () => { rect('#a8705a', 0, 0, 240, 96); for (let j = 0; j < 4; j++) for (let i = -1; i < 5; i++) { const q = i * 60 + (j % 2) * 30, c = ['#d29a78', '#c88c6c', '#dba684', '#be8264'][floor(rnd((i + 5) % 5 + j * 7) * 4)]; rr(c, q + 1, j * 24 + 1, 58, 22, 2); rect('#fff0d850', q + 3, j * 24 + 1.4, 54, 2); rect('#4a201830', q + 2, j * 24 + 19, 56, 4); } }, .7); x.fillRect(l, s.y, r - l, b - s.y);
  if (b > s.y + 60) { x.fillStyle = grad(0, s.y + 40, 0, s.y + 260, '#2a101800', '#2a1018a0'); x.fillRect(l, s.y + 40, r - l, b - s.y - 40); }
  rect('#5a2a2060', l, s.y + 13, r - l, 6); rect(grad(0, s.y, 0, s.y + 13, '#fff0dc', '#e4bc9c', '#b88068'), l, s.y, r - l, 13); rect('#ffffff', l, s.y, r - l, 1.8); x.fillStyle = RED; for (let q = floor(l / 26) * 26 + 8; q < r - 8; q += 26) if (q > s.x + 4) x.fillRect(q, s.y + 5, 12, 3.4);
  const f = facts(s); for (const d of [-1, 1]) { const e = d < 0 ? s.x : s.x + s.w - 5, to = min(b, d < 0 ? f.l : f.r); if (to > s.y && e > l - 6 && e < r + 6) rect(d < 0 ? '#7a402c80' : '#ffe8cc80', e, s.y + 13, 5, to - s.y - 13); } feet(s, 2);
}
export const lotuses = (a: number, b: number, s = 1) => { const t = game.clock; for (let i = 0; i < 6 * s; i++) { const q = a + i * 24 + rnd(i + a) * 12, y = b + sin(t * 1.4 + i * 2) * 1.4 + (i % 3) * 3; ell('#0f4a3c50', q, y + 2.6, 14, 3.4); ell('#2c7a44', q, y, 13, 3.4); ell('#5aa858', q - 1, y - .6, 10, 2.2); if (i % 2) stamp('padlotus', q + 2, y - 1, .3, [-60, -62, 120, 78], () => { for (const [m, len, c] of [[7, 1, '#d84a86'], [6, .84, '#f484ac'], [5, .66, '#ffc2d4']] as const) for (let k = 0; k < m; k++) { const u = k / (m - 1) * 2 - 1; x.save(); x.rotate(-PI / 2 + u * 1.25); ell(c, 26 * len, 0, 25 * len, 8.4); x.restore(); } ell('#ffd23e', 0, -9, 9, 6); }, FLAT); } };
const BED = 120;
export function track(s: Solid) {                       // the railway bank: rails and sleepers on gravel
  const { cam } = game, l = max(s.x, cam.x - 10), r = min(s.x + s.w, cam.x + view.W + 10), b = min(s.y + s.h, cam.y + view.H + 6); if (r <= l || b <= s.y) return;
  x.fillStyle = wall('gravel', 160, 160, () => { rect('#5a4a48', 0, 0, 160, 160); for (let i = 0; i < 330; i++) { const q = rnd(i) * 160, y = rnd(i + 400) * 160, w = 4 + rnd(i + 9) * 6, c = ['#8a7a74', '#a39088', '#756660', '#b8a498', '#94705c'][i % 5]; for (const o of [0, 160, -160]) { ell('#30242480', q + o, y + 1.6, w, w * .66); ell(c, q + o, y, w * .92, w * .58); } } }); x.fillRect(l, s.y, r - l, b - s.y);
  if (b > s.y + 60) { x.fillStyle = grad(0, s.y + 40, 0, s.y + 240, '#1c101800', '#1c1018b0'); x.fillRect(l, s.y + 40, r - l, b - s.y - 40); }
  strip(sprite('rails', [0, -3, BED + 2, 24], () => { for (let i = 0; i < 5; i++) { rr('#2a1c18', i * 24 + 4, 4, 16, 10, 1.6); rect('#6d4e3a', i * 24 + 5, 4.4, 14, 5); rect('#a88a66', i * 24 + 5, 4.4, 14, 1.4); } rect('#30282e', 0, -1.4, BED + 2, 6.4); rect('#8f8a94', 0, -2, BED + 2, 3.6); rect('#f0eef4', 0, -2, BED + 2, 1.3); }, 1, { shade: 0, grain: .4, side: 1 }), BED, l, r, s.y); feet(s, 2);
}
export function dabba(l: Platform) {                       // a carriage of the old narrow-gauge line. You run along its roof
  const w = l.w, h = l.legs!; shadow(l.x + w / 2, l.y + h + 1, w + 16, 12);
  stamp(`dabba${w}:${h}`, l.x, l.y, 1, [-14, -4, w + 28, h + 7], () => {
    for (const q of [34, 66, w - 66, w - 34]) { ell('#1c1418', q, h - 9, 11); ell('#6a6470', q, h - 9, 8.4); ell('#2a2228', q, h - 9, 6.6); for (let i = 0; i < 4; i++) line('#8f8a94', 1.8, q - cos(i * PI / 4) * 7, h - 9 - sin(i * PI / 4) * 7, q + cos(i * PI / 4) * 7, h - 9 + sin(i * PI / 4) * 7); ell('#b0aab4', q, h - 9, 2); }
    rect('#2a2026', 6, h - 21, w - 12, 8); for (const q of [-12, w]) { rr('#3a3038', q, h - 21, 12, 6, 2); }
    rr(grad(0, 10, 0, h - 18, '#8c2a2c', '#c8443c', '#a8322f', '#6a1c22'), 2, 8, w - 4, h - 26, 4); rect('#f4dca8', 2, h * .56, w - 4, 5); rect('#8a4a1c40', 2, h * .56 + 5, w - 4, 2);
    const n = floor((w - 60) / 36); for (let i = 0; i < n; i++) { const q = 32 + i * (w - 64) / n + 4; rr('#4a1418', q - 2, 19, 27, 27, 3); rect('#2a2438', q, 21, 23, 23); rect('#6a8aa0', q, 21, 23, 8); for (let y = 27; y < 44; y += 5.6) rect('#d8c49a', q, y, 23, 1.7); }
    for (const q of [6, w - 26]) { rr('#4a1418', q, 17, 20, h - 38, 2); rr('#d8a848', q + 2.4, 20, 15, h - 43, 2); rect('#6a4a20', q + 5, 24, 10, 16); line('#fff0c0', 1.4, q + 5, h - 40, q + 5, h - 30); }
    x.fillStyle = '#ffeec4'; for (let i = 0; i < 9; i++) ell('#f4dca8', w * .3 + i * w * .05, h - 25, 1.4);
    rr('#4a4450', -8, 0, w + 16, 12, [7, 7, 2, 2]); rr(grad(0, 0, 0, 10, '#e4e0ea', '#9a94a4'), -7, -1, w + 14, 10, [7, 7, 2, 2]); rect('#ffffff', 0, -1, w, 1.8); for (let q = 22; q < w; q += 44) { rr('#6a6472', q, -3, 11, 4, 2); line('#6a647270', 1, q + 28, 0, q + 28, 9); }
  });
}
export const signal = still('signal', [-20, -152, 44, 156], () => { post(0, -146, 0, 7, 'old'); rr('#c8302c', 0, -142, 34 - 12, 9, 2); rect('#fff4e0', 11, -142, 5, 9); ell('#2c8a4c', -8, -134, 4.6); ell('#a8f0b4', -8, -135, 2); for (let y = -18; y > -120; y -= 12) line('#4a3a30', 1.6, -8, y, 0, y); });
export const station = still('station', [-14, -124, 230, 128], () => { // a small country station
  rect(grad(0, 0, 200, 0, '#d8a040', '#f4c860', '#ffe08c'), 0, -78, 200, 78); rect('#a8342c', 0, -20, 200, 20); rect('#fff4d8', 0, -23, 200, 3); rect('#3a142040', 0, -78, 200, 10);
  for (const q of [22, 84, 146]) { rr('#6a241c', q - 2, -62, 34, q === 84 ? 62 : 36, [16, 16, 0, 0]); rr(q === 84 ? '#2c6a70' : '#24303c', q + 2, -58, 26, q === 84 ? 58 : 28, [13, 13, 0, 0]); if (q !== 84) for (let i = 0; i < 4; i++) line('#d8c49a', 1.4, q + 7 + i * 5.4, -56, q + 7 + i * 5.4, -30); }
  tiles(14, 186, -112, -12, 212, -76, ['#3a1a18', '#9a4430', '#c06a48'], 5.6); line('#d88a60', 4, 14, -112, 186, -112); rr('#1f5a78', 58, -97, 86, 17, 3); rr('#fff4d8', 60, -95, 82, 13, 2); x.fillStyle = '#1f3a5a'; x.font = '700 11px Mukta,sans-serif'; x.textAlign = 'center'; x.fillText('JANAKPUR', 101, -85); x.textAlign = 'start';
});
/* ---------- The bazaar and the fair ---------- */
const cloth = (l: number, r: number, y: number, h: number, c: Fill, d: Fill, n = round((r - l) / 14)) => { for (let i = 0; i < n; i++) { const a = l + (r - l) * i / n, w = (r - l) / n; rr(i % 2 ? c : d, a, y, w + .4, h, [0, 0, w / 2, w / 2]); } rect('#ffffff40', l, y, r - l, 2); rect('#3a101c30', l, y + h * .5, r - l, 2); };
export const sweets = (a: number, b: number, s = 1) => stamp('sweets', a, b, s, [-14, -88, 122, 92], () => { // laddoos, jalebis and barfi
  for (const q of [-6, 100]) post(q, -78, 0, 4, 'bamboo'); rect('#3a101c30', -4, -70, 102, 40); rect(grad(0, -30, 0, 0, '#c83c50', '#8a1c34'), -10, -30, 114, 30); P.teeth(-10, 104, -26, 12, 11.4, YEL, '#a82840'); rect('#f8d8a0', -13, -33, 120, 5); rect('#ffffff80', -13, -33, 120, 1.6);
  for (const [q, n, c, d] of [[14, 4, '#f0981c', '#ffd060'], [84, 4, '#d8682c', '#f8a868']] as const) { ell('#c8ccd4', q, -33, 19, 3.4); for (let r = 0; r < n; r++) for (let i = 0; i < n - r; i++) { ell('#8a4408', q + (i - (n - r - 1) / 2) * 8.6, -37 - r * 7, 4.8); ell(c, q + (i - (n - r - 1) / 2) * 8.6, -38 - r * 7, 4.2); ell(d, q - 1 + (i - (n - r - 1) / 2) * 8.6, -39 - r * 7, 1.8); } }
  ell('#c8ccd4', 49, -33, 17, 3.2); for (let i = 0; i < 6; i++) { x.strokeStyle = i % 2 ? '#f07a10' : '#ffa820'; x.lineWidth = 2.8; for (const r of [6, 2.6]) { x.beginPath(); x.ellipse(40 + (i % 3) * 9, -38 - floor(i / 3) * 6, r, r * .6, 0, 0, TAU); x.stroke(); } }
  cloth(-13, 107, -82, 15, '#fff3dc', '#e8485c'); rect('#a82840', -13, -84, 120, 3.4);
});
export const bangles = (a: number, b: number, s = 1) => stamp('bangles', a, b, s, [-14, -88, 108, 92], () => { // glass bangles on rods, and tikli mirrors
  for (const q of [-6, 86]) post(q, -78, 0, 4, 'bamboo'); rect('#2a103c', -2, -70, 84, 42); for (let j = 0; j < 3; j++) { line('#d8b070', 2.4, 0, -62 + j * 13, 80, -62 + j * 13); for (let i = 0; i < 17; i++) { x.strokeStyle = [RED, YEL, GRN, '#38b8d8', PINK][(floor(i / 3.4) + j * 2) % 5]; x.lineWidth = 2.2; x.beginPath(); x.ellipse(4 + i * 4.6, -58 + j * 13, 1.6, 5.4, 0, 0, TAU); x.stroke(); } }
  rect(grad(0, -28, 0, 0, '#2a8a94', '#17525c'), -10, -28, 100, 28); for (let i = 0; i < 6; i++) P.rosette(2 + i * 15.4, -14, 6.6, 8, YEL, RED); rect('#f8d8a0', -13, -31, 106, 5);
  cloth(-13, 93, -82, 15, '#ffd23e', '#1f9a94'); rect('#17706c', -13, -84, 106, 3.4);
});
const BALL = [RED, YEL, '#38b8d8', PINK, '#58b858', '#9a5cc8', ORG];
export const balloons = (a: number, b: number, s = 1) => at(a, b, s, () => { // a bunch for sale, tied to a stick
  const t = game.clock; for (let i = 0; i < 11; i++) { const u = i * 2.4, r = 7 + sqrt(i) * 8.4, q = cos(u) * r + sin(t * 1.3 + i) * 2.4, y = -92 + sin(u) * r * .8 + cos(t * 1.1 + i) * 2; line('#5a4a4a', .9, 0, -44, q, y + 10); ell(BALL[i % 7], q, y, 9.4, 11); ell('#ffffffa0', q + 3, y - 4.4, 2.4, 3.4, .5); poly(BALL[i % 7], q - 2, y + 13, q + 2, y + 13, q, y + 9); } post(0, -52, 0, 4, 'bamboo');
});
const sqrt = Math.sqrt;
export const bigtent = (a: number, b: number, s = 1) => stamp('bigtent', a, b, s, [-94, -152, 188, 156], () => {
  const n = 10; for (let i = 0; i < n; i++) { const u = i / n * 2 - 1, v = (i + 1) / n * 2 - 1, c = i % 2 ? '#fff3dc' : '#e2443c'; poly(c, u * 74, -62, v * 74, -62, v * 78, 0, u * 78, 0); poly(i % 2 ? '#ffffff' : '#f0584c', u * 14, -128, v * 14, -128, v * 88, -66, u * 88, -66); } rect('#3a101c38', -76, -62, 152, 14);
  poly('#2a1020', -20, 0, 0, -52, 20, 0); poly('#ffd23e', -20, 0, -4, -46, 0, -52, -13, 0); poly('#e8a010', 20, 0, 4, -46, 0, -52, 13, 0); cloth(-88, 88, -67, 12, '#1f9a94', '#ffd23e', 14); line('#5a3a28', 4, 0, -126, 0, -148);
}, { shade: .24 });
export const drums = still('drums', [-34, -44, 74, 48], () => { // dhol and nagara, put down for a minute
  ell('#3a1810', -14, -16, 17, 16); ell(grad(-30, 0, 2, 0, '#7a2c1c', '#c85a34', '#e8905c'), -14, -17, 15.6, 15); ell('#f4e4c4', -14, -29, 14, 4.4); for (let i = 0; i < 6; i++) line('#f4e4c4', 1.3, -26 + i * 5, -27, -22 + i * 4, -5);
  rr(grad(0, -30, 0, 0, '#ffd23e', '#e8730c', '#a83c10'), 6, -27, 28, 26, 9); ell('#f8ecd0', 34, -14, 5, 12); ell('#4a2c1c', 34.6, -14, 2, 5); for (let i = 0; i < 4; i++) line('#fff3dc', 1.4, 9 + i * 6, -26, 12 + i * 6, -2);
});
export const arch = (a: number, b: number, s = 1) => { stamp('arch' + s, a, b, 1, [-98 * s, -176 * s, 196 * s, 180 * s], () => { x.scale(s, s); // a gate for the festival, of bamboo, cloth and flowers
  for (const d of [-1, 1]) { const q = d * 74; rect(grad(q - 14, 0, q + 14, 0, '#b8243c', '#ee5060', '#c8304a'), q - 13, -128, 26, 128); for (let y = -122; y < -6; y += 24) { P.rosette(q, y + 10, 9, 8, YEL, CREAM); rect(CREAM, q - 13, y + 21, 26, 2); } rect(YEL, q - 17, -8, 34, 8); rect(YEL, q - 17, -133, 34, 7); one('#ffd23e', () => { x.moveTo(q - 13, -133); x.quadraticCurveTo(q, -160, q + 13, -133); }); }
  dbl('#1f8a94', () => { x.moveTo(-92, -132); x.quadraticCurveTo(0, -196, 92, -132); x.lineTo(92, -110); x.quadraticCurveTo(0, -166, -92, -110); x.closePath(); }); for (let i = -4; i < 5; i++) P.rosette(i * 18, -147 + i * i * 1.5, 8, 8, i % 2 ? PINK : YEL, CREAM);
}, FLAT); at(a, b, s, () => { for (const d of [-1, 1]) beads(9, u => [d * (62 - u * 60), -112 - sin(u * PI / 2) * 26 + sin(u * PI) * 26 + sin(game.clock * 1.4 + u * 3) * 1], 4.4); for (let i = -3; i < 4; i++) { const l = 16 + (3 - abs(i)) * 5; line('#c86a10', 1.4, i * 16, -134 + i * i * 2.4, i * 16 + sin(game.clock * 2 + i) * 2, -134 + i * i * 2.4 + l); ell(MAR[1], i * 16 + sin(game.clock * 2 + i) * 2, -134 + i * i * 2.4 + l, 4); } }); };
export function tent(l: Platform) {                        // a striped canvas roof for the ledges of the fair, with a stall under it
  const w = l.w, h = l.legs!, k = floor(l.x / 83) % 3, [c, d] = [['#e2443c', '#fff3dc'], ['#1f9a94', '#ffe08a'], ['#d84a86', '#fff3dc']][k]; shadow(l.x + w / 2, l.y + h + 1, w + 10, 11);
  stamp(`tent${w}:${h}:${k}`, l.x, l.y, 1, [-14, -5, w + 28, h + 8], () => {
    for (const q of [6, w - 6]) post(q, 6, h, 6, 'bamboo'); rect('#3a101c26', 8, 12, w - 16, h - 40); const y = h - 30;
    if (h > 190) { const n = round((w - 12) / 14), e = (w - 12) / n; for (let i = 0; i < n; i++) rect(i % 2 ? d : c, 6 + i * e, 12, e + .3, h - 74); rect('#3a101c30', 6, 12, w - 12, 22); P.teeth(6, w - 6, h - 72, 11, (w - 12) / round((w - 12) / 12), YEL, '#6a3474'); P.rosette(w / 2, h * .36, 30, 12, YEL, RED); P.rosette(w / 2, h * .36, 15, 8, CREAM, PINK); for (const q of [.2, .8]) P.rosette(w * q, h * .56, 12, 8, YEL, CREAM); }   // a tall one has a painted back cloth
    rect(grad(0, y, 0, h, '#8a4a8c', '#5a2a64'), 2, y, w - 4, 30); P.teeth(2, w - 2, y + 6, 11, (w - 4) / round((w - 4) / 12), YEL, '#6a3474'); rect('#f8d8a0', -2, y - 4, w + 4, 5);
    for (let q = 14, i = 0; q < w - 10; q += 20, i++) { const e = (i + k) % 4; if (e === 0) { ell('#7a3a0c', q, y - 10, 7, 7); ell(YEL, q, y - 11, 6.4, 6.4); line(GRN, 2, q, y - 17, q + 3, y - 21); } else if (e === 1) { for (let j = 0; j < 3; j++) { x.strokeStyle = HUES[j + 2]; x.lineWidth = 2.6; x.beginPath(); x.ellipse(q, y - 6 - j * 5, 7, 2.6, 0, 0, TAU); x.stroke(); } } else if (e === 2) at(q, y - 4, .22, () => P.elephant(PINK, YEL)); else { rr('#3a7ac8', q - 6, y - 15, 12, 11, 3); ell('#ffd23e', q, y - 17, 6, 3); } }
    const n = round(w / 15), e = w / n; for (let i = 0; i < n; i++) { const a = i * e; poly(i % 2 ? c : d, a, -2, a + e, -2, -8 + (a + e) * (w + 16) / w, 14, -8 + a * (w + 16) / w, 14); rr(i % 2 ? c : d, -8 + a * (w + 16) / w, 14, e * (w + 16) / w + .3, 11, [0, 0, 7, 7]); } rect('#ffffff80', 1, -2, w - 2, 2.2); rect('#3a101c40', -8, 14, w + 16, 2.6);
  });
}
export function garlands(see: See) {                  // marigolds or paper flags on a string
  for (const [a, b, c, d, sag = 26, flags] of game.level.data.garlands ?? []) if (see(a * T, (c - a) * T)) {
    const w = (c - a) * T, f = (u: number): Pt => [a * T + w * u, b * T + (d - b) * T * u + sin(u * PI) * sag + sin(game.clock * 1.6 + u * 7 + a) * 1.6];
    x.strokeStyle = '#5a3420'; x.lineWidth = 1.6; x.beginPath(); for (let i = 0; i <= 16; i++) x.lineTo(...f(i / 16)); x.stroke();
    if (!flags) { const p = sprite('bead', [-6, -6, 12, 12], () => { ell('#7a2c06', 0, .7, 5); ell(MAR[0], 0, 0, 4.4); ell('#ffe08a', -1.4, -1.4, 1.6); }, 1, FLAT), q = sprite('bead2', [-6, -6, 12, 12], () => { ell('#7a2c06', 0, .7, 5); ell(MAR[1], 0, 0, 4.4); ell('#ffc060', -1.4, -1.4, 1.6); }, 1, FLAT), n = round(w / 9); for (let i = 0; i <= n; i++) { const [u, v] = f(i / n), e = i % 2 ? p : q; if (u > game.cam.x - 10 && u < game.cam.x + view.W + 10) x.drawImage(e.c, u - 6, v - 6, 12, 12); } continue; }
    const n = round(w / 17); for (let k = 0; k < 5; k++) { x.fillStyle = [RED, YEL, '#2fa88c', PINK, '#3a8ad8'][k]; x.beginPath(); for (let i = k; i < n; i += 5) { const [u, v] = f((i + .5) / n), z = sin(game.clock * 5 + i) * 2.4; x.moveTo(u - 7, v); x.lineTo(u + 7, v); x.lineTo(u + z, v + 15); } x.fill(); }
  }
}
export function balloon(h: Ring, i: number) {                  // a swing ring that hangs from three big balloons
  const t = game.clock, held = game.p.hook === h ? 6 : 0; for (const [k, q, y] of [[0, -19, -58], [2, 19, -60], [1, 0, -76]] as const) { const a = h.x + q + sin(t * 1.2 + i + k) * 3, b = h.y + y + held + cos(t * 1.4 + k) * 2, c = BALL[(i * 3 + k) % 7]; x.strokeStyle = '#5a4a4a'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(a, b + 18); x.quadraticCurveTo(h.x + 2, h.y - 26, h.x, h.y - 8); x.stroke(); ell('#3a101c40', a, b + 1.4, 17.4, 20.4); ell(c, a, b, 16.4, 19.4); ell('#ffffff50', a - 3, b - 4, 10, 12, .4); ell('#ffffffc0', a + 6, b - 8, 3, 5, .6); poly(c, a - 3.4, b + 23, a + 3.4, b + 23, a, b + 17); }
}
/* ---------- Things that move ---------- */
const wheel = (a: number, b: number, r: number, turn: number) => { x.save(); x.translate(a, b); x.rotate(turn); stamp('cycle' + r, 0, 0, 1, [-r - 2, -r - 2, r * 2 + 4, r * 2 + 4], () => { x.strokeStyle = '#241a22'; x.lineWidth = 3.6; x.beginPath(); x.arc(0, 0, r - 1.8, 0, TAU); x.stroke(); x.strokeStyle = '#c8c4d0'; x.lineWidth = 1; for (let i = 0; i < 7; i++) line('#c8c4d0', .9, -cos(i * PI / 7) * (r - 3), -sin(i * PI / 7) * (r - 3), cos(i * PI / 7) * (r - 3), sin(i * PI / 7) * (r - 3)); ell('#6a6470', 0, 0, 3); }, FLAT); x.restore(); };
function rickshaw(q: Moving) {                           // you stand on its canopy, over the seat; the driver pedals in front
  const d = q.dir ??= 1, a = q.x + q.w / 2, g = q.y + 2.5 * T, turn = q.x / 15, t = turn * .5; if (abs(q.v) > 8) q.dir = Math.sign(q.v);
  x.save(); x.translate(a, g); x.scale(d, 1); wheel(-26, -15, 15, turn * d); wheel(58, -13, 13, turn * d);
  line('#c8302c', 3.6, -26, -15, 22, -18, 50, -44, 58, -13); line('#c8302c', 3, 22, -18, 34, -40, 50, -42); ell('#8f8a94', 24, -17, 5);
  const k = [cos(t) * 5, sin(t) * 5]; line('#7a4c30', 4.6, 31, -46, 34, -31, 24 + k[0], -14 + k[1]); line('#a8683f', 4.6, 32, -46, 38, -32, 24 - k[0], -14 - k[1]); rr('#3a2a30', 26, -46, 13, 4, 2);                                     // the driver
  poly('#e8e4dc', 26, -47, 39, -47, 38, -72, 28, -72); poly('#2f7ab8', 26, -47, 39, -47, 38, -40, 25, -40); line('#a8683f', 3.6, 36, -68, 45, -56, 51, -46); line('#e2443c', 3.4, 29, -71, 38, -66); ell('#b0724c', 34, -79, 6.4); ell('#1d1416', 32.6, -81.6, 6.4, 4.6); line('#e2443c', 3.6, 27.6, -80, 39.6, -82); ell('#1d1416', 37.4, -79, .9);
  stamp('rickshaw', 0, 0, 1, [-66, -104, 90, 96], () => { const w = 3.2 * T / 2;
    rr('#1f6a94', -48, -46, 58, 25, 6); P.teeth(-45, 7, -40, 9, 8.6, YEL, '#1f6a94'); for (const u of [-34, -18, -2]) P.rosette(u, -26, 4.6, 7, PINK, CREAM); rr('#a82840', -46, -56, 50, 11, 5); rr('#e2485c', -46, -57, 50, 6, 4); line('#30282e', 3, -46, -24, 8, -24); for (const u of [-48, 6]) line('#d8b070', 3, u, -48, u * .96, -90);
    one('#e2342c', () => { x.moveTo(-w + 2, -86); x.quadraticCurveTo(-20, -106, w - 38, -96); x.lineTo(w - 40, -86); x.closePath(); }, 1); void w;
  }); x.restore();
  const w = q.w; stamp('j-canopy' + w, q.x, q.y, 1, [-6, -4, w + 12, 30], () => { rr('#7a1430', 0, 0, w, 12, 5); rr(grad(0, 0, 0, 11, '#ff6a5c', '#d8303c'), 0, -1, w, 11, 5); rect('#ffe0c0', 5, -.6, w - 10, 1.8); for (let u = 5, i = 0; u < w - 6; u += 10, i++) { one(HUES[i % 6], () => { x.moveTo(u, 11); x.lineTo(u + 9, 11); x.lineTo(u + 4.6, 20); x.closePath(); }, 1); ell(YEL, u + 4.6, 22, 1.8); } });
}
export function frames(see: See) {                    // what stands behind the rides: the big wheels and the frames of the swing boats
  const t = game.clock, d = game.level.data;
  for (const [a, b, r, n, time] of d.bigwheels ?? []) if (see((a - r - 2) * T, (r * 2 + 4) * T)) {
    const cx = a * T, cy = b * T, R = r * T, u = t / time * TAU, foot = (d.wheelfoot ?? 11) * T - cy;
    stamp(`wheellegs${foot}`, cx, cy, 1, [-foot * .42 - 14, -16, foot * .84 + 28, foot + 20], () => { for (const e of [-1, 1]) { post(0, 0, foot, 13, 'old', e * foot * .4); } plank(-foot * .24, foot * .55, foot * .48, 9, 'old'); stones(-foot * .4 - 14, foot - 9, 30, 11, ['#a89a9c', '#8d8088'], 2); stones(foot * .4 - 16, foot - 9, 30, 11, ['#a89a9c', '#8d8088'], 4); });
    x.save(); x.translate(cx, cy); x.rotate(u % (TAU / n));                          // every nth of a turn looks the same, so one picture will do
    const half = n * 2; x.lineCap = 'round';
    for (const [c, w] of [['#5a1430', 7], ['#f04a5c', 4]] as const) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.arc(0, 0, R, 0, TAU); x.moveTo(R * .62, 0); x.arc(0, 0, R * .62, 0, TAU); x.stroke(); }
    for (const [c, w] of [['#17525c', 5], ['#48c0b8', 2.8]] as const) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); for (let i = 0; i < n; i++) { const e = i / n * TAU - PI / 2, f = (i + .5) / n * TAU - PI / 2; x.moveTo(0, 0); x.lineTo(cos(e) * R, sin(e) * R); x.moveTo(cos(e) * R, sin(e) * R); x.lineTo(cos(f) * R * .62, sin(f) * R * .62); x.lineTo(cos(e + TAU / n) * R, sin(e + TAU / n) * R); } x.stroke(); }
    for (let i = 0; i < half * 2; i++) { const e = i / half / 2 * TAU, on = (i + floor(t * 4)) % 3; ell(['#fff6c8', '#ffd23e', '#ff9a4c'][on], cos(e) * R, sin(e) * R, on ? 3 : 4); }
    x.restore(); P.rosette(cx, cy, 25, 10, YEL, RED, u); ell('#fff3dc', cx, cy, 4);
  }
  for (const [a, b, long, , , w = 3] of d.swingboats ?? []) if (see((a - 4) * T, 8 * T)) { const foot = ((d.swingfoot ?? 11) - b) * T; stamp(`jhulaframe${foot}`, a * T, b * T, 1, [-86, -16, 172, foot + 20], () => { for (const e of [-1, 1]) post(0, 0, foot, 9, 'bamboo', e * 66); for (const e of [-1, 1]) line('#c9a868', 3, e * 34, foot * .52, e * 40, foot * .62); lash(0, -2, 12); P.rosette(0, 0, 13, 8, RED, YEL); }); void long; void w; }
}
const GOND = [['#e2443c', '#ff8a6c'], ['#f0a818', '#ffe08a'], ['#1f9a94', '#6ad8cc'], ['#d84a86', '#ffa0c4'], ['#3a7ac8', '#8cc0f4']];
function gondola(q: Moving) {
  const w = q.w, i = q.i! % 5, [c, l] = GOND[i], s = clamp(-q.v * .0006, -.12, .12); x.save(); x.translate(q.x + w / 2, q.y - 34); x.rotate(s); x.translate(-w / 2, 34);
  stamp(`gondola${w}:${i}`, 0, 0, 1, [-6, -42, w + 12, 78], () => { for (const u of [6, w - 6]) line('#5a3a30', 3.4, w / 2, -34, u, 4); ell('#5a3a30', w / 2, -34, 5.4); ell('#ffd23e', w / 2, -34, 3.4);
    dbl(c, () => { x.moveTo(1, 6); x.lineTo(w - 1, 6); x.quadraticCurveTo(w - 4, 30, w - 20, 30); x.lineTo(20, 30); x.quadraticCurveTo(4, 30, 1, 6); }, .8); P.rosette(w / 2, 18, 8.4, 8, CREAM, YEL); for (const u of [w * .22, w * .78]) P.petal(CREAM, u, 24, -PI / 2, 12, 3); rr('#5a2a20', -3, 0, w + 6, 11, 4); rr(grad(0, 0, 0, 9, '#fff0cc', l), -2, 0, w + 4, 8.6, 4); }); x.restore();
}
function jhula(q: Moving) {                              // a wooden swing boat on four ropes
  const w = q.w, a = q.x + w / 2, u = Math.atan2(q.px! - a, q.y - q.py!); for (const e of [-1, 1]) rope('#d8b878', 2.4, q.px!, q.py!, a + e * (w / 2 - 8), q.y + 4); x.save(); x.translate(a, q.y); x.rotate(u * .5); x.translate(-w / 2, 0);
  stamp('jhula' + w, 0, 0, 1, [-24, -26, w + 48, 58], () => { const h = () => { x.moveTo(-18, -18); x.quadraticCurveTo(-8, 2, 2, 5); x.lineTo(w - 2, 5); x.quadraticCurveTo(w + 8, 2, w + 18, -18); x.quadraticCurveTo(w + 12, 28, w - 24, 28); x.lineTo(24, 28); x.quadraticCurveTo(-12, 28, -18, -18); }; dbl('#2a8ac0', h, .8); P.inside(h, () => { P.teeth(-20, w + 20, 9, 9, 10, YEL, RED); for (let i = 0; i < 5; i++) ell(CREAM, w * (i + .5) / 5, 24, 2.4); }); for (const e of [-18, w + 18]) P.rosette(e, -19, 6, 7, YEL, RED); rr('#5a2a20', 0, 0, w, 9, 3); rr(grad(0, 0, 0, 8, '#ffe8b8', '#c98a4a'), 0, 0, w, 7.4, 3); }); x.restore();
}
function machha(q: Moving) {                             // a painted fish that carries you on its back
  const w = q.w, t = game.clock, d = q.v < -4 ? -1 : q.v > 4 ? 1 : q.face ?? 1, k = floor(q.w * 7 + (q.lag0 ??= round(q.x))) % 3, n = floor(((t * 1.6) % 1) * 6); q.face = d; x.save(); x.translate(q.x + w / 2, q.y + 25); x.scale(d, 1); x.rotate(clamp(q.v * d * .0004, -.1, .1));
  const f = sin(n / 6 * TAU) * 7; stamp(`machha${w}:${k}:${n}`, 0, 0, 1, [-w * .72, -46, w * 1.4, 92], () => P.fish(w * .66, 27, [BLU, RED, GRN][k], [YEL, YEL, PINK][k], f), FLAT);
  x.restore(); stamp('saddle' + w, q.x, q.y, 1, [-4, -4, w + 8, 18], () => { rr(INK, -1, -1.6, w + 2, 11, 5); rr(CREAM, 1, 0, w - 2, 7.6, 3.6); for (let u = 6, i = 0; u < w - 4; u += 10, i++) { ell(INK, u + 2, 3.8, 3.4, 2.9); ell(HUES[i % 6], u + 2, 3.8, 2.4, 1.9); } }, FLAT);
}
function gaja(q: Moving) {                               // a painted elephant with a flat seat
  const w = q.w, d = q.v < -2 ? -1 : q.v > 2 ? 1 : q.face ?? 1, n = floor(((q.x * d / 58) % 1 + 1) % 1 * 8); q.face = d; x.save(); x.translate(q.x + w / 2, q.y + 104); x.scale(d, 1);
  stamp('gaja' + n, 0, 0, 1.08, [-70, -104, 180, 110], () => P.elephant(PINK, YEL, { walk: n / 8, trunk: 0 }), FLAT); x.restore();
  stamp('howdah' + w, q.x, q.y, 1, [-6, -4, w + 12, 34], () => { for (const u of [10, w - 10]) line(INK, 6, u, 8, u + (u < w / 2 ? 6 : -6), 26); dbl(RED, () => x.roundRect(0, 1, w, 13, 5), .7); for (let u = 9, i = 0; u < w - 4; u += 13, i++) one(i % 2 ? YEL : CREAM, () => { x.moveTo(u - 5, 11); x.lineTo(u, 4); x.lineTo(u + 5, 11); x.closePath(); }, 1.2); }, FLAT);
}
function flower(q: Moving) {                             // a lotus or a sun, open or shut
  const w = q.w, k = q.k!, a = q.x + w / 2 + (q.warn ? sin(game.clock * 46) * 1.8 : 0), n = round(k * 6) / 6, solid = q.dy === 0;
  if (q.kind === 'sun') { x.save(); x.translate(a, q.y + w * .3); x.scale(1, .82); stamp(`bloomsun${w}:${n}`, 0, 0, 1, [-w * .75, -w * .75, w * 1.5, w * 1.5], () => { x.globalAlpha = .5 + n * .5; P.sun(w * (.4 + .24 * n), n); }, FLAT); x.restore(); }
  else stamp(`bloom${q.kind}${w}:${n}`, a, q.y + w * .42, 1, [-w * .75, -w * .8, w * 1.5, w], () => { if (n < 1) x.globalAlpha = .75 + n * .25; line(INK, 5, 0, 0, 0, w * .16); P.lotus(n, w * (.46 + .14 * n), q.kind === 'lotus' ? PINK : YEL, q.kind === 'lotus' ? RED : ORG); }, FLAT);
  if (solid) { rr(INK, q.x - 1, q.y - 2, w + 2, 11, 5.4); rr(q.warn ? '#ffd8b0' : '#ffffff', q.x + 1, q.y - .4, w - 2, 7.6, 3.8); for (let u = 9; u < w - 4; u += 12) ell(q.kind === 'sun' ? ORG : PINK, q.x + u, q.y + 3.4, 2.4, 1.9); }
  else { x.globalAlpha = .45; x.setLineDash([5, 6]); line(INK, 1.6, q.x + 4, q.y + 2, q.x + w - 4, q.y + 2); x.setLineDash([]); x.globalAlpha = 1; }                          // where it will be
}
const RIDES: Record<string, (q: Moving) => void> = { rickshaw, gondola, jhula, machha, gaja, lotus: flower, sun: flower };
export function rides(see: See) { for (const q of game.level.fair) if (see(q.x, q.w)) RIDES[q.kind](q); }

/* ---------- Inside the painting ---------- */
const BODY: Record<string, string[]> = { mural: ['#c8342c', '#a82a26', '#e05a44'], muralg: ['#2c8048', '#22663a', '#4fa460'], muralb: ['#2560a4', '#1c4c86', '#4a88cc'], muraly: ['#e8a01c', '#c88414', '#ffc64c'] };
const TOPS: Record<string, string[]> = { mural: [YEL, RED], muralg: [PINK, CREAM], muralb: [YEL, ORG], muraly: [RED, CREAM] };
export function mural(s: Solid) {                       // ground as a painted panel: a bright border above, a quiet pattern below
  const { cam } = game, l = max(s.x, cam.x - 10), r = min(s.x + s.w, cam.x + view.W + 10), b = min(s.y + s.h, cam.y + view.H + 6); if (r <= l || b <= s.y) return; const [c, d, e] = BODY[s.style!], [h, g] = TOPS[s.style!], Q = 200;
  x.fillStyle = wall(s.style!, Q, Q, () => { rect(c, 0, 0, Q, Q); for (const [q, y] of [[50, 50], [150, 150]] as const) { x.save(); x.translate(q, y); for (let i = 0; i < 8; i++) { x.save(); x.rotate(i * PI / 4); x.beginPath(); x.ellipse(24, 0, 15, 6, 0, 0, TAU); x.fillStyle = e; x.fill(); x.strokeStyle = d; x.lineWidth = 2; x.stroke(); x.restore(); } ell(d, 0, 0, 8); ell(e, 0, 0, 4.4); x.strokeStyle = d; x.lineWidth = 2.4; x.beginPath(); x.arc(0, 0, 45, 0, TAU); x.stroke(); x.restore(); } for (const [q, y] of [[150, 50], [50, 150]] as const) { x.save(); x.translate(q, y); x.scale(y > 99 ? -1 : 1, 1); x.beginPath(); x.moveTo(34, 0); x.bezierCurveTo(16, -22, -14, -20, -24, 0); x.bezierCurveTo(-14, 20, 16, 22, 34, 0); x.moveTo(-22, 0); x.lineTo(-40, -13); x.lineTo(-40, 13); x.closePath(); x.fillStyle = e; x.fill(); x.strokeStyle = d; x.lineWidth = 2.4; x.stroke(); ell(d, 20, -3, 3); x.lineWidth = 1.8; x.beginPath(); for (let i = -2; i < 2; i++) { x.moveTo(i * 9, -11); x.quadraticCurveTo(i * 9 + 6, 0, i * 9, 11); } x.stroke(); x.beginPath(); x.arc(0, 0, 47, 0, TAU); x.stroke(); x.restore(); } for (const [q, y] of [[0, 0], [100, 100], [0, 200], [200, 0], [200, 200], [100, 0], [0, 100], [200, 100], [100, 200]] as const) ell(e, q, y, 4); }, 0); x.fillRect(l, s.y, r - l, b - s.y);
  strip(sprite('muraltop' + s.style, [0, -2, 122, 42], () => { rect(INK, 0, -1.4, 122, 41); rect(CREAM, 0, 1.6, 122, 4.4); rect(INK, 0, 6, 122, 2); P.teeth(0, 120, 8, 16, 20, h, g); rect(INK, 0, 24, 122, 2); rect(CREAM, 0, 26, 122, 3); rect(INK, 0, 29, 122, 1.6); rect(c, 0, 30.6, 122, 9); for (let q = 0; q < 122; q += 10) one(h, () => { x.moveTo(q, 30.6); x.arc(q + 5, 30.6, 5, PI, 0, true); }, 1.4); }, 1, FLAT), 120, l, r, s.y);
  const f = facts(s); for (const o of [-1, 1]) { const e2 = o < 0 ? s.x : s.x + s.w, to = min(b, o < 0 ? f.l : f.r); if (to <= s.y || e2 < cam.x - 14 || e2 > cam.x + view.W + 14) continue; const q = o < 0 ? e2 : e2 - 9; rect(INK, q, s.y, 9, to - s.y); rect(CREAM, q + 2.6, s.y + 2, 3.8, to - s.y - 2); }
}
export const pata = (l: Platform) => stamp('pata' + l.w, l.x, l.y, 1, [-10, -4, l.w + 20, 32], () => { const w = l.w; for (let q = 14; q < w - 6; q += (w - 28) / max(1, round((w - 28) / 26))) { line(INK, 1.6, q, 14, q, 21); one(HUES[round(q) % 6], () => x.arc(q, 24, 3.6, 0, TAU), 1.4); } dbl(ORG, () => x.roundRect(1, 1, w - 2, 13, 6), .8); const n = round((w - 16) / 13); for (let i = 0; i < n; i++) one(i % 2 ? YEL : CREAM, () => { const q = 8 + i * (w - 16) / n; x.moveTo(q, 11.6); x.lineTo(q + 6.4, 4); x.lineTo(q + 12.8, 11.6); x.closePath(); }, 1.2); }, FLAT);
export const patta = (l: Platform) => stamp('patta' + l.w, l.x, l.y, 1, [-16, -6, l.w + 32, 36], () => { const w = l.w, p = () => { x.moveTo(-10, 5); x.quadraticCurveTo(w * .2, 0, w * .5, 0); x.quadraticCurveTo(w * .8, 0, w + 12, 7); x.quadraticCurveTo(w * .7, 27, w * .4, 24); x.quadraticCurveTo(w * .1, 22, -10, 5); }; dbl(GRN, p, .9); P.inside(p, () => { line(YEL, 3, -8, 6, w * .5, 11, w + 10, 7); line(INK, 1.4, -8, 6, w * .5, 11, w + 10, 7); for (let q = 8; q < w; q += 11) { line(LEAF, 2.6, q, 9, q + 9, 22); line(LEAF, 2, q, 9, q + 7, 0); } }); one(null, p); rect(CREAM, 2, 1, w - 4, 2); }, FLAT);   // a big leaf of the tree
export const ptree = (a: number, b: number, s = 1) => sway('ptree', a, b, s, [-78, -150, 156, 154], () => { // a painted tree: every leaf in its place
  dbl('#8a4a24', () => { x.moveTo(-14, 0); x.quadraticCurveTo(-5, -20, -6, -66); x.lineTo(6, -66); x.quadraticCurveTo(5, -20, 14, 0); }); for (let y = -10; y > -62; y -= 7) line(INK, 1.2, -6, y, 0, y - 4, 6, y);
  for (const [u, l] of [[-2.9, 60], [-.24, 60], [-2.45, 66], [-.7, 66], [-2, 68], [-1.14, 68], [-1.57, 70]] as const) P.frond(0, -62, u, l, GRN, LEAF, 5); for (const [q, y, c] of [[-52, -76, RED], [52, -76, RED], [-34, -112, YEL], [34, -112, YEL], [0, -136, RED], [-20, -80, ORG], [20, -80, ORG], [0, -98, PINK]] as const) P.rosette(q, y, 9, 8, c, CREAM);
}, sin(game.clock * .8 + a) * .01, FLAT);
export const pbamboo = (a: number, b: number, s = 1) => sway('pbamboo', a, b, s, [-60, -190, 120, 194], () => { for (const [q, h, c] of [[-20, 150, GRN], [2, 180, LEAF], [22, 138, GRN]] as const) { for (let y = 0; y < h; y += 26) one(c, () => x.roundRect(q - 5, -y - 25, 10, 25, 3), 1.7); for (let k = 2; k < h / 26; k++) { const d = k % 2 ? 1 : -1; for (const u of [-.9, -.4, .1]) P.petal(k % 3 ? GRN : LEAF, q + d * 5, -k * 26, d > 0 ? u : PI - u, 26, 4, 1.3); } } }, sin(game.clock * 1 + a) * .014, FLAT);
export const pmor = (a: number, b: number, s = 1) => stamp('pmor', a, b, s, [-104, -112, 160, 116], () => { for (let i = 0; i < 9; i++) { x.save(); x.translate(-12, -30); P.plume(PI + .5 - i * .17, 62 + (i % 2) * 8, 10, [BLU, RED, TEAL][i % 3], 1.1); x.restore(); } x.scale(1.25, 1.25); P.bird(BLU, GRN); }, FLAT);
export const psurya = (a: number, b: number, s = 1) => at(a, b, s, () => { x.rotate(game.clock * .08); stamp('psurya', 0, 0, 1, [-74, -74, 148, 148], () => P.sun(72), FLAT); });
export const pkamal = (a: number, b: number, s = 1) => sway('pkamal', a, b, s, [-60, -96, 120, 100], () => { line(INK, 6, 0, 0, 0, -34); line(GRN, 3, 0, 0, 0, -34); P.petal(GRN, 0, -4, -.4, 40, 9); P.petal(LEAF, 0, -4, PI + .4, 40, 9); x.translate(0, -32); P.lotus(1, 52); }, sin(game.clock * 1.2 + a) * .03, FLAT);
export const pghar = (a: number, b: number, s = 1) => stamp('pghar', a, b, s, [-70, -118, 140, 122], () => { // a painted house
  dbl(YEL, () => x.rect(-48, -64, 96, 64)); P.teeth(-48, 48, -14, 12, 16, RED, CREAM); one(null, () => x.rect(-48, -64, 96, 64)); dbl(RED, () => { x.moveTo(-64, -62); x.lineTo(0, -108); x.lineTo(64, -62); x.closePath(); }); for (let i = 0; i < 4; i++) for (let k = 0; k <= i * 2; k++) one(k % 2 ? ORG : CREAM, () => x.arc((k - i) * 13, -96 + i * 10, 4.4, 0, PI), 1.1); one(GRN, () => { x.moveTo(-13, 0); x.lineTo(-13, -34); x.quadraticCurveTo(0, -50, 13, -34); x.lineTo(13, 0); }, 2); line(INK, 1.6, 0, 0, 0, -41); for (const q of [-31, 31]) P.rosette(q, -38, 11, 8, PINK, CREAM);
}, FLAT);
export const pfishes = (a: number, b: number, s = 1) => at(a, b, s, () => { for (let i = 0; i < 3; i++) { x.save(); x.translate(i * 62 + sin(game.clock * .7 + i) * 10, (i % 2) * 24 + sin(game.clock * 1.3 + i * 2) * 4); stamp('pfishes' + i, 0, 0, 1, [-34, -22, 66, 44], () => P.fish(28, 12, [ORG, TEAL, PINK][i], [CREAM, YEL, CREAM][i]), FLAT); x.restore(); } });
export const lifetree = (a: number, b: number) => stamp('lifetree', a, b, 1, [-150, -650, 300, 654], () => { // the tall tree whose leaves are the steps
  for (const [y, d, l] of [[-112, -1, 96], [-206, 1, 84], [-310, -1, 92], [-414, 1, 92], [-516, -1, 70]] as const) { line(INK, 10, 0, y + 34, d * l * .5, y + 16, d * l, y + 14); line('#8a4a24', 5, 0, y + 34, d * l * .5, y + 16, d * l, y + 14); P.frond(-d * 8, y + 60, d > 0 ? PI + .5 : -.5, 62, GRN, LEAF, 4); P.rosette(-d * 34, y - 12, 12, 8, d > 0 ? PINK : RED, CREAM); }
  dbl('#8a4a24', () => { x.moveTo(-40, 0); x.quadraticCurveTo(-14, -30, -15, -120); x.lineTo(-7, -590); x.lineTo(7, -590); x.lineTo(15, -120); x.quadraticCurveTo(14, -30, 40, 0); }); for (let y = -24; y > -580; y -= 13) line(INK, 1.4, -14 - y * -.012, y, 0, y - 7, 14 + y * .012, y);
  for (let i = 0; i < 9; i++) P.frond(0, -570, -PI + .1 + i * (PI - .2) / 8, 72, i % 2 ? GRN : TEAL, LEAF, 5); P.rosette(0, -580, 20, 10, RED, YEL);
}, FLAT);
export const pgap = (a: number, b: number, s = 1) => stamp('pgap', a, b, s, [-80, -110, 260, 116], () => { // where the elephant used to stand, and the way he went
  x.beginPath(); x.moveTo(-50, -48); x.bezierCurveTo(-52, -84, -10, -82, 30, -78); x.bezierCurveTo(40, -96, 68, -92, 70, -70); x.bezierCurveTo(72, -44, 70, -10, 88, -20); x.bezierCurveTo(90, 0, 62, 2, 62, -30); x.lineTo(42, -40); x.lineTo(40, -2); x.lineTo(10, -2); x.lineTo(8, -28); x.lineTo(-20, -28); x.lineTo(-22, -2); x.lineTo(-48, -2); x.closePath(); x.fillStyle = '#fffaf0'; x.fill(); x.strokeStyle = INK; x.lineWidth = 3; x.setLineDash([9, 7]); x.stroke(); x.setLineDash([]);
  for (let i = 0; i < 4; i++) { ell(HUES[i], 108 + i * 19, -6, 7.4, 4); for (const o of [-5, 0, 5]) ell(HUES[i], 108 + i * 19 + o, -12, 2, 1.7); }
}, FLAT);
export function waves() {                        // the water of the painting: rows of curls that slide past each other
  if (!game.level.data.look.painted) return; warm();
  const { W, H } = view, { cam, clock: t } = game, y0 = game.level.water; if (cam.y + H <= y0 - 4) return; rect(BLU, cam.x, y0 + 2, W, H);
  const p = sprite('curls', [0, -10, 82, 34], () => { for (const o of [-40, 0, 40, 80]) { x.beginPath(); x.moveTo(o - 2, 24); x.lineTo(o - 2, 6); x.quadraticCurveTo(o + 8, -12, o + 24, -6); x.quadraticCurveTo(o + 34, 0, o + 26, 7); x.quadraticCurveTo(o + 20, 8, o + 20, 2); x.quadraticCurveTo(o + 24, 12, o + 40, 6); x.lineTo(o + 40, 24); x.closePath(); x.fillStyle = '#3a86d4'; x.fill(); x.strokeStyle = INK; x.lineWidth = 2; x.stroke(); } x.strokeStyle = CREAM; x.lineWidth = 1.7; for (const o of [0, 40]) { x.beginPath(); x.moveTo(o + 3, 12); x.quadraticCurveTo(o + 12, -4, o + 23, -1); x.stroke(); } }, 1, FLAT);
  for (let i = 0; i < 4; i++) { const o = (i % 2 ? 1 : -1) * t * 13 + i * 20, y = y0 + i * 21; x.save(); x.translate(o, 0); strip(p, 80, cam.x - o - 4, cam.x - o + W + 4, y); x.restore(); if (i < 3) rect(i % 2 ? '#1c5494' : '#2262aa', cam.x, y + 18, W, 5); } rect('#1c4c86', cam.x, y0 + 86, W, H);
}
/* ---------- The great wall that the elephant came from ---------- */
export function bigwall(a: number, b: number) {
  stamp('bigwall', a, b, 1, [-206, -214, 412, 218], () => {
    rr('#8a4a30', -204, -206, 408, 208, 4); rect('#d09468', -200, -202, 400, 202); rect('#fbeccb', -188, -190, 376, 182); for (let i = 0; i < 90; i++) ell(i % 2 ? '#e8cfa040' : '#ffffff50', -186 + rnd(i) * 372, -188 + rnd(i + 90) * 176, 8 + rnd(i) * 14, 3);
    for (const y of [-190, -26]) { P.teeth(-188, 188, y, 18, 376 / 20, y < -99 ? RED : BLU, YEL); P.rule(-188, 188, y, 2.4); P.rule(-188, 188, y + 18, 2.4); } for (const q of [-188, 172]) { rect(GRN, q, -170, 16, 144); P.rule(q, q + 16, -170, 2); for (let y = -160; y < -28; y += 20) P.rosette(q + 8, y + 2, 7, 8, PINK, CREAM); one(null, () => x.rect(q, -170, 16, 142), 2); }
    at(-122, -126, .56, () => P.sun(66)); at(122, -128, .6, () => P.rosette(0, 0, 52, 12, PINK, YEL)); at(-126, -30, .8, () => { for (let i = 0; i < 6; i++) { x.save(); x.translate(-14, -26); P.plume(PI + .4 - i * .2, 44, 8, i % 2 ? BLU : RED, .9); x.restore(); } P.bird(BLU, GRN); }); x.save(); x.translate(130, -30); x.scale(-.8, .8); for (let i = 0; i < 6; i++) { x.save(); x.translate(-14, -26); P.plume(PI + .4 - i * .2, 44, 8, i % 2 ? BLU : RED, .9); x.restore(); } P.bird(TEAL, ORG); x.restore();
    for (const [q, y, c, d] of [[-70, -152, RED, 1], [66, -152, BLU, -1], [0, -160, ORG, 1]] as const) { x.save(); x.translate(q, y); x.scale(d * .74, .74); P.fish(30, 13, c, YEL); x.restore(); } P.vine(-84, 84, -134, 14, 5, GRN, PINK);
  }, FLAT);
  const boss = game.boss, home = !boss || boss.beaten && !boss.on || boss.s === 'wait', k = home ? 1 : boss.gone ?? 0; if (!home || k < 1) stamp('shape', a, b, 1.12, [-90, -110, 180, 116], () => { x.scale(-1, 1); x.setLineDash([7, 6]); x.globalAlpha = .55; x.strokeStyle = '#8a5a3c'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(-50, -48); x.bezierCurveTo(-52, -84, -10, -82, 30, -78); x.bezierCurveTo(40, -96, 68, -92, 70, -70); x.bezierCurveTo(72, -44, 70, -10, 88, -20); x.bezierCurveTo(90, 0, 62, 2, 62, -30); x.lineTo(42, -40); x.lineTo(40, 0); x.lineTo(10, 0); x.lineTo(8, -28); x.lineTo(-20, -28); x.lineTo(-22, 0); x.lineTo(-48, 0); x.closePath(); x.stroke(); }, FLAT);
  if (boss?.beaten && !boss.on) { x.save(); x.translate(a, b); x.scale(-1, 1); stamp('homeagain', 0, 0, 1.12, [-70, -104, 180, 110], () => P.elephant(BLU, RED), FLAT); x.restore(); }
}
export const muralwall = (a: number, b: number, s = 1) => stamp('muralwall', a, b, s, [-124, -122, 248, 126], () => { // a stretch of painted wall: two peacocks, two fish, and a small man with a very big basket before a mountain
  rr('#8a4a30', -122, -116, 244, 118, 3); rect('#fbeccb', -114, -108, 228, 104); P.teeth(-114, 114, -108, 12, 228 / 16, RED, YEL); P.teeth(-114, 114, -16, 12, 228 / 16, GRN, YEL); P.rule(-114, 114, -96, 2); P.rule(-114, 114, -16, 2);
  dbl('#8cb8d8', () => { x.moveTo(-44, -18); x.lineTo(2, -88); x.lineTo(46, -18); x.closePath(); }, .8); one(CREAM, () => { x.moveTo(-13, -65); x.lineTo(2, -88); x.lineTo(16, -65); x.lineTo(8, -70); x.lineTo(2, -62); x.lineTo(-6, -70); x.closePath(); }, 1.5);
  at(4, -18, .8, () => { line(INK, 3, -3, 0, -2, -12); line(INK, 3, 4, 0, 3, -12); one(RED, () => { x.moveTo(-6, -10); x.lineTo(7, -10); x.lineTo(5, -26); x.lineTo(-4, -26); x.closePath(); }, 1.5); one('#c98a60', () => x.arc(1, -31, 5, 0, TAU), 1.5); one('#c08a3c', () => { x.moveTo(-24, -38); x.lineTo(-5, -38); x.lineTo(-7, -12); x.lineTo(-19, -12); x.closePath(); }, 1.6); for (let i = 0; i < 3; i++) line(INK, 1, -23 + i, -32 + i * 7, -6, -32 + i * 7); });
  for (const d of [-1, 1]) { x.save(); x.translate(d * 78, -18); x.scale(-d * .66, .66); for (let i = 0; i < 6; i++) { x.save(); x.translate(-14, -26); P.plume(PI + .5 - i * .2, 40, 8, i % 2 ? BLU : RED, .9); x.restore(); } P.bird(BLU, GRN); x.restore(); x.save(); x.translate(d * 58, -82); x.scale(-d * .52, .52); P.fish(34, 15, d > 0 ? RED : ORG, YEL); x.restore(); }
}, FLAT);
export const paints = still('paints', [-40, -26, 84, 30], () => { for (const [q, c, l] of [[-28, RED, '#ff8a7a'], [-8, YEL, '#ffe89a'], [13, BLU, '#7ab4f0'], [33, GRN, '#8ad89a']] as const) { ell('#5a2414', q, -7, 10.6, 8.4); ell('#c86a40', q + .6, -8, 9.4, 7.4); ell('#5a2414', q, -14, 8.6, 3); ell(c, q, -14, 7.4, 2.3); ell(l, q - 2, -14.6, 2.6, .8); } line('#a8743a', 2.4, 13, -14, 24, -25); });
export function matka(s: Block) {                       // water pots piled across the lane, for a charge to break
  const { x: a, y: b, w, h } = s; shadow(a + w / 2, b + h + 1, w + 22, 11); const wall = game.level.data.look.painted, r = w / 4, n = max(2, round(h / (r * 1.5)));
  stamp(`matka${w}:${h}${!!wall}`, a, b, 1, [-8, -8, w + 16, h + 12], () => { for (let j = 0; j < n; j++) { const m = j === n - 1 ? 1 : 2, y = h - j * (h - r * 1.7) / (n - 1); for (let i = 0; i < m; i++) { const q = m === 1 ? w / 2 : r + i * r * 2, c = wall ? HUES[(i + j * 2) % 6] : ['#c8643c', '#d87c50'][(i + j) % 2]; if (wall) { dbl(c, () => x.ellipse(q, y - r * .8, r, r * .8, 0, 0, TAU), .6); one(CREAM, () => x.roundRect(q - r * .55, y - r * 1.9, r * 1.1, 5, 2), 1.4); } else { ell('#4a1c10', q, y - r * .8, r + .8, r * .82); ell(grad(q - r, 0, q + r, 0, '#8a3a20', c, '#f4b088'), q, y - r * .8, r, r * .78); rr('#8a3a20', q - r * .55, y - r * 1.86, r * 1.1, 4.4, 2); } P.teeth(q - r * .8, q + r * .8, y - r * 1.05, 5, r * .4, CREAM, wall ? INK : '#8a3018'); } } }, wall ? FLAT : undefined);
}

export const props = { mango2: mango, palm2: palm, banana, haystack2: haystack, pump, mudhouse, pots, lotuses2: lotuses, signal, station, sweets, bangles, balloons, bigtent, drums, arch, muralwall, paints, bigwall, ptree, pbamboo, pmor, psurya, pkamal, pghar, pfishes, lifetree, pgap };
export const planks = { ghar, dabba, tent, pata, patta };
export const terrain = { ghat, track, mural, muralg: mural, muralb: mural, muraly: mural };
