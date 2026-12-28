// Kathmandu's scenery: town houses, temples, stupa, awnings, lamps, festival lights and the chariot.
import type { Boat, Box4, Cable, Fill, Paint, Platform, Solid } from '../types.ts';
import { T, TAU } from '../config.ts';
import { game } from '../state.ts';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from './canvas.ts';
import { stamp, sprite, strip, wall, halo } from './stamp.ts';
import { post, stones, tiles, tuft } from './timber.ts';
import { feet } from './scenery.ts';
const { sin, cos, abs } = Math;
const at = (a: number, b: number, s: number, f: Paint) => { x.save(); x.translate(a, b); x.scale(s, s); f(); x.restore(); };
const BRICK = '#a34b38', BRICK2 = '#8c3d31', WOOD = '#4a2422', WOOD2 = '#6d3a2c', GOLD = '#f8c94a', LIT = '#ffcf6b';
const glow = (a: number, b: number, r: number) => halo(a, b, r * 1.25, .85 + sin(game.clock * 9 + a) * .1);
const still = (key: string, box: Box4, paint: Paint, more?: Paint | null, o?: Parameters<typeof stamp>[6]) => (a: number, b: number, s = 1) => { stamp(key, a, b, s, box, paint, o); if (more) at(a, b, s, more); };

const PAVE = 312;
export function paving(s: Solid) {                      // worn stone slabs along the top of a street
  const look = game.level.data.look, l = Math.max(s.x, game.cam.x - 10), r = Math.min(s.x + s.w, game.cam.x + view.W + 10); if (r <= l) return;
  strip(sprite('paving' + look.grass, [0, 0, PAVE + 2, 24], () => {
    const [dark, light, joint] = look.grass; rect(grad(0, 12, 0, 24, '#140a1a80', '#140a1a00'), 0, 12, PAVE + 2, 12); rect(dark, 0, 0, PAVE + 2, 13);
    for (let i = 0; i < 13; i++) { const q = i * 26, v = rnd(i + 4); rect(joint, q, 0, 26, 9.4); rr(grad(0, 0, 0, 9, '#e6d6c8', light), q + .6, 0, 24.8, 8.8, 1.4); rect(v > .5 ? '#5a405018' : '#fff4e020', q + 1, 0, 24, 8.8); if (v > .6) line('#5a405060', .9, q + 6 + v * 8, 1, q + 10 + v * 6, 5, q + 8 + v * 8, 8.6); rect('#00000030', q, 9, 1.4, 4); if (i % 4 === 1) tuft(q, 2, 3, 4, ['#5f7f3c', '#87a850'], i); }
    rect('#fff6e8', 0, 0, PAVE + 2, 1.2);
  }, 1, { shade: 0, side: 1 }), PAVE, l, r, s.y);
  feet(s, 2);
}
const brick = () => wall('town', 144, 96, () => {       // fine brick with pale courses, and a few that are worn or burnt darker
  rect('#843a30', 0, 0, 144, 96);
  for (let r = 0; r < 16; r++) for (let i = -1; i < 9; i++) { const q = i * 16 + r % 2 * 8, k = rnd((i + 9) % 9 * 5 + r * 17); if (q < 0 && r % 2 === 0) continue; rect(['#b85640', '#c2614a', '#aa4d38', '#cc6e54', '#9c4436'][Math.floor(k * 5)], q, r * 6, 15.2, 5.2); rect('#ffc09a2c', q, r * 6, 15.2, 1); }
  for (const y of [42, 90]) rect('#d9836030', 0, y, 144, 6);
});
const eave = () => sprite('eave', [0, 0, 130, 34], () => {   // tiles, and the struts below them
  rect(grad(0, 20, 0, 34, '#1c0a20a0', '#1c0a2000'), 0, 20, 130, 14);
  for (let q = 0; q < 132; q += 22) { poly(WOOD, q + 5, 34, q + 9, 34, q + 5, 20, q - 1, 20); line('#a8694a', 1.2, q + 6, 32, q + 2, 21); }
  tiles(0, 130, 9, 0, 130, 21.4, ['#2f1420', '#83403c', '#b06250'], 4.2); rect('#3a1820', 0, 20.6, 130, 2.6); rect('#f8c94a90', 0, 21, 130, .9);
}, 1, { shade: 0, side: 1 });
export function building(s: Solid) {                    // a Newar house: brick, carved windows, tiled eave, flat roof
  const base = ((game.level.data.look.base ?? 11) as number) * T, { x: a, y: b, w } = s, h = base - b + 4, { cam } = game;
  const l = Math.max(a, cam.x - 10), r = Math.min(a + w, cam.x + view.W + 10), up = cam.y - 60, low = Math.min(b + h, cam.y + view.H + 10); if (r <= l || low <= b) return;
  x.fillStyle = brick(); x.fillRect(l, b, r - l, low - b);
  const side = Math.min(70, w / 3); if (l < a + side) { x.fillStyle = grad(a, 0, a + side, 0, '#1c0a2a68', '#1c0a2a00'); x.fillRect(l, b, a + side - l, low - b); }   // moonlight comes from the right
  if (r > a + w - 30) { x.fillStyle = grad(a + w - 30, 0, a + w, 0, '#ffd8a800', '#ffd8a830'); x.fillRect(a + w - 30, b, r - a - w + 30, low - b); }
  for (const q of [a, a + w - 7]) if (q > l - 8 && q < r) { x.fillStyle = q === a ? '#5a2424' : '#c4745a'; x.fillRect(q, b, 7, low - b); x.fillStyle = '#2a101c60'; x.beginPath(); for (let y = b + 34; y < low; y += 12) x.rect(q, y, 7, 1.4); x.fill(); }
  const n = Math.max(2, Math.floor(w / 72)), gap = w / n;
  for (let y = b + 40, f = 0; y < base - 50; y += 66, f++) if (y > up && y < low) { if (f) { rect('#4a2422', l, y - 17, r - l, 3.4); rect('#d98a6440', l, y - 18, r - l, 1.2); } for (let i = 0; i < n; i++) { const q = a + gap * (i + .5); if (q > l - 40 && q < r + 40) window(q, y, (i + f + Math.round(a)) % 3 !== 0, f === 0); } }
  if (base - 60 < low) for (let i = 0; i < n; i++) stamp('towndoor', a + gap * (i + .5), base, 1, [-24, -50, 48, 52], () => {      // double doors in a carved frame, with a step
    rect(WOOD, -23, -47, 46, 5); rect('#a8694a80', -23, -47, 46, 1.4); rect(WOOD, -17, -43, 34, 43); rect('#7d4a36', -15.6, -42, 1.6, 42); rect('#1c0c12', -12, -38, 24, 38); for (const q of [-11, .6]) { rect('#5a2c26', q, -37, 10.4, 37); rect('#7a4030', q + 2, -34, 6.4, 13); rect('#7a4030', q + 2, -18, 6.4, 13); } for (const q of [-2.4, 2.4]) ell(GOLD, q, -19, 1.2); rect('#a5939a', -20, -3, 40, 5); rect('#d9c9c4', -20, -3, 40, 1.4);
  });
  strip(eave(), 132 - 2, Math.max(a, l), Math.min(a + w, r), b);
  for (const d of [-1, 1]) { const q = d < 0 ? a : a + w; if (q > l - 14 && q < r + 14) { poly('#83403c', q, b + 9, q + d * 9, b + 22, q, b + 22); line('#c0705a', 1.6, q, b + 9, q + d * 9, b + 22); poly(GOLD, q + d * 7, b + 22, q + d * 12, b + 17, q + d * 9, b + 23); } }
  rect('#a86a50', l, b, r - l, 10); rect('#e6b48c', l, b, r - l, 6); rect('#ffdcb4', l, b, r - l, 1.6);
}
function window(a: number, y: number, lit: boolean, big: boolean) {                // tikijhya, the carved lattice window
  const w = big ? 21 : 16, h = big ? 34 : 28;
  stamp(`tiki${lit}${big}`, a, y, 1, [-w - 18, -13, w * 2 + 36, h + 32], () => {
    if (lit) { x.save(); x.translate(0, h / 2); x.scale(1, .8); const g = x.createRadialGradient(0, 0, 8, 0, 0, w + 17); g.addColorStop(0, '#ffd070d0'); g.addColorStop(.55, '#ffc45a66'); g.addColorStop(1, '#ffcf6b00'); rect(g, -w - 18, -w - 18, w * 2 + 36, w * 2 + 36); x.restore(); }
    rect('#1c0a2050', -w - 3, h + 5, w * 2 + 10, 5); const D = '#341618', M = '#6d3a2c', E = '#a86a4a';
    poly(D, -w, -1, -w - 10, -3, -w - 5, 9, -w, 16); poly(D, w, -1, w + 10, -3, w + 5, 9, w, 16); for (const d of [-1, 1]) { line(E, 1.1, d * (w + 8), -1, d * (w + 4), 8, d * w, 14); ell(E, d * (w + 4.4), 2, 1.4); }
    rect(D, -w - 5, -6, w * 2 + 10, 6); rect(E, -w - 5, -6, w * 2 + 10, 1.4); for (let q = -w - 2; q < w + 3; q += 4) ell(E, q, -1.8, 1);
    rect(D, -w, 0, w * 2, h); rect(M, -w + 1.4, 1, w * 2 - 2.8, h - 2); rect(D, -w + 3.4, 3, w * 2 - 6.8, h - 6);
    rect(lit ? grad(0, 4, 0, h - 4, '#fff0a8', '#ffcb52') : grad(0, 4, 0, h - 4, '#3a2a4a', '#7a5a78'), -w + 4.4, 4, w * 2 - 8.8, h - 8);
    x.save(); x.beginPath(); x.rect(-w + 4.4, 4, w * 2 - 8.8, h - 8); x.clip(); for (const [c, t, o] of lit ? [['#8a4a1c', 1.1, 0]] as const : [['#4a221e', 1.9, 0], ['#b0704a', .6, -.6]] as const) { x.strokeStyle = c; x.lineWidth = t; x.beginPath(); for (let q = -h - w; q < w + h; q += lit ? 7.5 : 6) { x.moveTo(q + o, 0); x.lineTo(q + h + o, h); x.moveTo(q + o, h); x.lineTo(q + h + o, 0); } x.stroke(); } x.restore();
    line(D, 2.4, 0, 3, 0, h - 3); rect(D, -w - 8, h, w * 2 + 16, 5); rect(E, -w - 8, h, w * 2 + 16, 1.4); for (const q of [-w, w]) poly(D, q - 3, h + 5, q + 3, h + 5, q, h + 10);
  }, { shade: lit ? 0 : .12, grain: lit ? 0 : .7 });
}
export const temple = still('temple', [-112, -262, 224, 264], () => { // three-tier pagoda on a stepped plinth, after Taleju
  for (let i = 0; i < 3; i++) { const l = -106 + i * 15, w = 212 - i * 30, y = -16 * (i + 1); stones(l, y, w, 16, ['#8a4438', '#9a5542', '#7a3a32', '#a86048'], i, 11); rect('#c98a6a', l - 1, y, w + 2, 3.5); rect('#f0c09a', l - 1, y, w + 2, 1.2); rect('#1c0a2050', l, y + 3.5, w, 3); }
  poly('#8f756e', -19, 0, -15, -48, 15, -48, 19, 0); for (let i = 0; i < 6; i++) { rect('#d9c0b0', -18 + i * .6, -8 - i * 8, 36 - i * 1.2, 3); rect('#6b504e', -18 + i * .6, -5 - i * 8, 36 - i * 1.2, 1.6); }
  for (const q of [-26, 26]) { poly('#8c7a80', q - 6, -48, q + 6, -48, q + 5, -58, q - 5, -58); ell('#b3a1a4', q, -62, 6, 5.4); ell('#cbb9b8', q + 1.4, -67, 4, 3.8); }                         // guardian lions
  let y = -48;
  ([[50, 50, 92], [35, 34, 68], [22, 28, 46]] as const).forEach(([w, h, r], k) => {
    x.fillStyle = brick(); x.fillRect(-w, y - h, w * 2, h); rect(grad(-w, 0, w, 0, '#1c0a2a80', '#1c0a2a00', '#ffd8a820'), -w, y - h, w * 2, h); rect(grad(0, y - h, 0, y - h + 22, '#14061cb0', '#14061c00'), -w, y - h, w * 2, 22);
    if (!k) { for (const q of [-46, -21, 21, 46]) { rect(WOOD, q - 3, y - 44, 6, 44); rect('#a86a4a', q + 1, y - 44, 1.2, 44); } rect(WOOD, -17, y - 40, 34, 40); rect(GOLD, -14, y - 37, 28, 37); rect('#8a4a14', -12, y - 35, 24, 35); rect(grad(0, y - 34, 0, y, '#fff0b0', '#ffb94a'), -10, y - 33, 20, 33); line(WOOD, 2, 0, y - 33, 0, y); for (const d of [-5, 5]) for (let v = 8; v < 30; v += 7) line('#a8601c', 1, d - 3, y - v, d + 3, y - v); for (const q of [-34, 34]) { rect(WOOD, q - 10, y - 35, 20, 22); rect(LIT, q - 6, y - 31, 12, 14); for (const d of [-3, 0, 3]) line(WOOD, 1.2, q + d, y - 31, q + d, y - 17); rect('#a86a4a', q - 11, y - 36, 22, 1.6); } }
    else for (const q of k > 1 ? [0] : [-16, 16]) { rect(WOOD, q - 9, y - h + 9, 18, 16); rect(LIT, q - 5, y - h + 13, 10, 8); line(WOOD, 1.2, q, y - h + 13, q, y - h + 21); }
    y -= h; const u = r * .42;
    rect('#e2a21f', -w - 2, y + 15, w * 2 + 4, 2.4);
    for (let i = -4; i < 5; i++) { const p = i * w / 4.2, q = i * r / 5; line('#2a1018', 4.4, p, y + 16, q, y + 2); line(i % 2 ? GOLD : '#c0503a', 2, p, y + 16, q, y + 2); }                 // carved struts hold the roof
    tiles(-u, u, y - 20, -r, r, y + 6, ['#2a121e', '#7d3a3c', '#b5614e'], 4.6); poly('#1c0a2038', -r, y + 7, -u, y - 20, -u * .3, y - 20, -r * .4, y + 7);
    line('#7a4a10', 4.6, -r - 1, y + 7, r + 1, y + 7); line(GOLD, 2.6, -r - 1, y + 6.4, r + 1, y + 6.4); line('#8a4a40', 2.6, -u, y - 20, -r, y + 5); line('#e09070', 2.2, u, y - 20, r, y + 5);
    for (const d of [-1, 1]) poly(GOLD, d * (r - 3), y + 5, d * (r + 6), y - 4, d * (r + 1), y + 9);
    y -= 18;
  });
  rect('#a8741a', -8, y - 6, 16, 6); rect(GOLD, -8, y - 6, 16, 2); ell(grad(-7, 0, 7, 0, '#a8741a', '#ffe08a', '#e2a21f'), 0, y - 12, 7, 7); poly(GOLD, -3, y - 16, 0, y - 38, 3, y - 16); poly('#fff0b0', 0, y - 16, 0, y - 36, 2, y - 16);
}, () => { let y = -98; for (const [h, r] of [[52, 92], [46, 68], [0, 46]] as const) { x.fillStyle = GOLD; x.beginPath(); for (let i = -4; i < 5; i++) { const q = i * r / 4.4, v = y + 11 + sin(game.clock * 3 + i) * .8; x.moveTo(q - 1.8, v + 2); x.lineTo(q, v - 2.4); x.lineTo(q + 1.8, v + 2); } x.fill(); y -= h; } });
export const shikhara = still('shikhara', [-46, -170, 92, 172], () => { // stone spire temple
  stones(-44, -12, 88, 12, ['#8c7a80', '#9c8a8e', '#7a6a72'], 1, 12); stones(-36, -22, 72, 10, ['#a5939a', '#94838a', '#b3a1a4'], 2, 12); rect('#e0d0cc', -44, -12, 88, 1.6); rect('#e0d0cc', -36, -22, 72, 1.6);
  rect(grad(-28, 0, 28, 0, '#76656e', '#b3a1a4', '#d6c6c4'), -28, -66, 56, 44); for (const q of [-25, -14, 14, 25]) { rect('#6b5862', q - 2.6, -64, 5.2, 42); rect('#dccccA', q - 1, -64, 2, 42); }
  rr('#4a303c', -10, -56, 20, 34, [10, 10, 0, 0]); rr(grad(0, -50, 0, -22, '#fff0b0', '#ffb94a'), -6, -50, 12, 28, [6, 6, 0, 0]); ell('#d2303c', 0, -30, 3, 5); rect('#8c7a80', -34, -70, 68, 7); rect('#ece0da', -34, -70, 68, 2);
  const spire = (c: Fill, k: number) => { x.fillStyle = c; x.beginPath(); x.moveTo(-26 * k, -70); x.quadraticCurveTo(-22 * k, -128, -5 * k, -148); x.lineTo(5 * k, -148); x.quadraticCurveTo(22 * k, -128, 26 * k, -70); x.fill(); };
  spire(grad(-26, 0, 26, 0, '#76656e', '#ac9a9e', '#d6c6c4'), 1); spire('#8c7a8090', .62); spire('#bfaeb0', .5); spire('#8c7a8070', .16);
  for (let i = 0; i < 9; i++) { const y = -78 - i * 7.4, w = 25 - i * i * .16 - i * 1; line('#5a485499', 1.3, -w, y, w, y); line('#f0e4de70', .9, -w, y + 1.4, w, y + 1.4); }
  for (const q of [-28, 28]) { poly('#a5939a', q - 6, -70, q - 4, -86, q, -92, q + 4, -86, q + 6, -70); line('#e0d0cc', 1, q + 2, -72, q + 1, -88); ell(GOLD, q, -93, 1.8); }
  ell('#a8741a', 0, -150, 7, 4); ell(GOLD, 1, -151, 6, 3.6); poly(GOLD, -2, -153, 0, -168, 2, -153);
});
export const swayambhu = still('swayambhu', [-104, -226, 208, 228], () => { // the stupa, with the eyes on its gilded tower
  stones(-100, -14, 200, 14, ['#cfc0c6', '#e0d2d2', '#bcaab6'], 3, 14); rr(grad(-86, 0, 86, 0, '#b9a6b6', '#efe4dc', '#fffaf0'), -86, -26, 172, 13, 3); rect('#fff', -86, -26, 172, 1.6);
  for (let i = -5; i < 6; i++) { rr('#4a1420', i * 14.5 - 6, -13.6, 12, 12.6, 2); rr(grad(i * 14.5 - 4.6, 0, i * 14.5 + 4.6, 0, '#8a5a10', '#ffe08a', '#c98a22'), i * 14.5 - 4.4, -12.4, 8.8, 10.6, 2); rect('#a8323a', i * 14.5 - 4.4, -8, 8.8, 2); }        // prayer wheels
  const dome = (c: Fill) => { x.fillStyle = c; x.beginPath(); x.moveTo(-76, -26); x.bezierCurveTo(-76, -90, -36, -104, 0, -104); x.bezierCurveTo(36, -104, 76, -90, 76, -26); x.fill(); };
  const g = x.createRadialGradient(30, -78, 6, 6, -52, 92); g.addColorStop(0, '#ffffff'); g.addColorStop(.5, '#f6eae2'); g.addColorStop(1, '#a18bae'); dome(g); rect('#8a6a9040', -76, -30, 152, 4);
  for (const [c, w] of [['#b8741a80', 5], ['#f0b83ccc', 2.6]] as const) { x.strokeStyle = c; x.lineWidth = w; for (let i = -2; i < 3; i++) { x.beginPath(); x.arc(i * 28, -74 + abs(i) * 7, 14, .3, Math.PI - .3); x.stroke(); } }
  rect(grad(-21, 0, 21, 0, '#a8701a', '#f6c23e', '#ffd968'), -21, -136, 42, 34); rect('#a8701a', -24, -135, 48, 2.4); rect(GOLD, -25, -139, 50, 5); rect('#fff0b0', -25, -139, 50, 1.4); rect(GOLD, -24, -105, 48, 4); rect('#8a5a10', -21, -101, 42, 2);
  for (const e of [-9.5, 9.5]) { x.fillStyle = '#fffaf0'; x.beginPath(); x.moveTo(e - 7.5, -121); x.quadraticCurveTo(e, -128, e + 7.5, -121); x.quadraticCurveTo(e, -117, e - 7.5, -121); x.fill(); ell('#2f5fae', e, -122, 2.6); ell('#1a0d14', e, -122, 1.3); x.strokeStyle = '#1a0d14'; x.lineWidth = 1.7; x.beginPath(); x.moveTo(e - 8, -122); x.quadraticCurveTo(e, -129.4, e + 8, -122); x.stroke(); x.beginPath(); x.moveTo(e - 8, -127); x.quadraticCurveTo(e, -134, e + 8, -127); x.stroke(); }
  ell('#d2303c', 0, -128, 1.7); x.strokeStyle = '#8c1a34'; x.lineWidth = 1.8; x.beginPath(); x.arc(0, -114, 2.6, -2.4, 1.6); x.quadraticCurveTo(-3, -110, 1, -108); x.stroke();
  for (let i = 0; i < 13; i++) { rr('#8a5a10', -17 + i * 1.05, -143 - i * 4, 34 - i * 2.1, 4.6, 2); rr(grad(-17, 0, 17, 0, '#b8801c', '#ffe08a', '#e2a21f'), -17 + i * 1.05, -143 - i * 4, 34 - i * 2.1, 3.2, 1.6); }
  rect('#a8701a', -12, -200, 24, 4); rect(GOLD, -12, -200, 24, 2); poly(GOLD, -8, -200, 0, -214, 8, -200); line(GOLD, 2, 0, -212, 0, -224);
}, null, { grain: .35 });
export const chaitya = still('chaitya', [-24, -62, 48, 64], () => {
  stones(-20, -10, 40, 10, ['#8c7a80', '#9c8a8e', '#7a6a72'], 5, 10); rect('#d0c0be', -20, -10, 40, 1.6); rect(grad(-15, 0, 15, 0, '#7d6c74', '#b3a1a4', '#cbb9b8'), -15, -20, 30, 10); const g = x.createRadialGradient(5, -30, 1, 0, -24, 17); g.addColorStop(0, '#f6eae4'); g.addColorStop(1, '#94838e'); ell(g, 0, -24, 14, 13); rect('#8c7a80', -15, -22, 30, 4); rect('#d6c6c4', -15, -22, 30, 1.2);
  rect('#b3a1a4', -5, -42, 10, 8); poly(GOLD, -5, -42, 0, -60, 5, -42); line('#8a5a10', 1, -3.6, -46, 3.6, -46); line('#8a5a10', 1, -2.4, -50, 2.4, -50); rr('#5a4850', -4, -31, 8, 9, 4); ell('#d2303c', 0, -27, 2.2); tuft(-19, 0, 4, 5); tuft(20, 0, 4, 5, undefined, 3);
}, () => { glow(-11, -13, 12); flame(-11, -11); });
const flame = (a: number, b: number) => { const f = sin(game.clock * 13 + a) * .8; poly('#b0603a', a - 5, b, a + 5, b, a + 3, b + 4, a - 3, b + 4); ell('#ff9a2e', a + f * .4, b - 4, 2.4, 4.6 + f); ell('#fff0b0', a + f * .4, b - 3, 1.2, 2.4); };
export const lamps = (a: number, b: number) => at(a, b, 1, () => { // a row of butter lamps on a low stand
  stamp('lampstand', 0, 0, 1, [-6, -16, 106, 18], () => { rr('#3a2020', -4, -12, 100, 6, 2); rr('#8a5a44', -3.4, -12, 98.8, 2.4, 1); for (const q of [2, 45, 90]) { rect('#3a2020', q, -7, 5, 8); rect('#7a4c3a', q + 1, -7, 1.6, 8); } });
  for (let i = 0; i < 6; i++) { glow(8 + i * 15, -18, 13); flame(8 + i * 15, -16); }
});
export const stall = (a: number, b: number, s = 1) => stamp('stall', a, b, s, [-14, -72, 90, 74], () => { // brass pots, spices and marigolds under a cloth
  for (const q of [-7, 69]) post(q, -62, 0, 3.6); rect('#1c0a2030', -6, -58, 74, 32);
  rect(grad(0, -26, 0, 0, '#6d3a2c', '#4a2422'), -8, -26, 78, 26); for (let q = -8; q < 70; q += 13) rect('#2a101840', q, -24, 1.6, 24); rect('#5a3020', -11, -30, 84, 6); rect('#c98a5c', -11, -30, 84, 2);
  ([['#e8730c', '#ffab4a', 4], ['#c02430', '#ee5a50', 20], ['#e0a818', '#ffe06a', 36]] as const).forEach(([c, d, q]) => { ell('#3a1c18', q, -30, 9, 2.6); poly(c, q - 8, -30, q, -43, q + 8, -30); poly(d, q, -43, q + 8, -30, q + 2, -30); });
  ell(grad(49, 0, 67, 0, '#8a5a10', '#ffe08a', '#c98a22'), 58, -37, 9, 8); rect(grad(54, 0, 62, 0, '#8a5a10', '#ffe08a', '#c98a22'), 54, -49, 8, 6); rect('#ffe08a', 52.6, -50, 10.8, 1.8); ell('#fffbe0', 61, -40, 1.6, 2.6);
  for (let i = 0; i < 9; i++) { ell('#a84808', -7 + i * 9.4, -21.6 + sin(i * 1.2) * 2, 4); ell(i % 2 ? '#ffb21e' : '#f08a12', -7 + i * 9.4, -22.6 + sin(i * 1.2) * 2, 3.4); }
  for (let i = 0; i < 7; i++) { const q = -13 + i * 12.6, c = i % 2 ? '#f6ead4' : '#b8323e'; poly(c, q + 1.6, -70, q + 12, -70, q + 12.6, -56, q, -56); ell(c, q + 6.3, -56, 6.3, 3.6); } rect('#1c0a2030', -13, -60, 88, 4); line('#fff6e0', 1.4, -11, -70, 73, -70);
});
export const pokhari = still('pokhari', [-78, -132, 156, 200], () => { // the white temple in the middle of Rani Pokhari, and its reflection
  const body = () => {
    rect('#d9c4d4', -74, -14, 148, 14); rect('#f4e8e4', -66, -20, 132, 7); rect(grad(-46, 0, 46, 0, '#b79fba', '#efe0e0', '#fffaf4'), -46, -66, 92, 46); rect('#5a3f6c44', -46, -65, 92, 6);
    for (const q of [-28, 0, 28]) { rr('#5a3f6c', q - 8, -54, 16, 34, 8); rr(LIT, q - 5, -50, 10, 30, 5); }
    rect('#f4e8e4', -54, -72, 108, 7); ell(grad(-32, 0, 32, 0, '#b79fba', '#f3e6e4', '#ffffff'), 0, -74, 32, 26); for (const q of [-44, 44]) { ell('#efe0e0', q, -74, 9, 10); line(GOLD, 2, q, -84, q, -92); }
    rect('#f4e8e4', -8, -108, 16, 10); poly(GOLD, -6, -108, 0, -128, 6, -108);
  };
  x.save(); x.scale(1, -.5); x.globalAlpha = .22; body(); x.restore(); body();
});
export function awning(l: Platform, tint = ['#2f8f8a', '#fff3dc']) {                      // striped market awning; sinks and springs back
  const k = l.k!, y = l.y + k * 12, n = Math.round(l.w / 13), q = l.w / n, foot = 11 * T - l.y;
  for (const a of [5, l.w - 5]) stamp('pole' + foot, l.x + a, l.y, 1, [-4, 4, 8, Math.max(10, foot - 4)], () => post(0, 8, Math.max(12, foot), 4.6));
  const d = (u: number) => sin(u / n * Math.PI) * (4 + k * 14), band = (c: Fill, from: number, to: number, odd: number) => { x.fillStyle = c; x.beginPath(); for (let i = odd; i < n; i += 2) { const a = l.x + i * q; x.moveTo(a, y + d(i) + from); x.lineTo(a + q, y + d(i + 1) + from); x.lineTo(a + q, y + d(i + 1) + to); if (to === 11) x.quadraticCurveTo(a + q / 2, y + d(i + .5) + 20, a, y + d(i) + to); else x.lineTo(a, y + d(i) + to); } x.fill(); };
  band(tint[1], 0, 11, 1); band(tint[0], 0, 11, 0); for (const o of [0, 1]) { band('#ffffff50', 0, 2.4, o); band('#1c0a2030', 7, 10, o); }
}
export function lights(c: Cable) {                      // festival lights on two poles, with the swing rings hung below
  const l = c.x1 * T, r = c.x2 * T, y = c.y * T, sag = (u: number) => y + sin(u * Math.PI) * 16;
  const h = c.ground * T - y; for (const q of [l, r]) stamp('lightpole' + h, q, c.ground * T, 1, [-12, -h - 22, 24, h + 24], () => { post(0, -h - 8, 0, 8.4, 'old'); rect('#2a1622', -9, -8, 18, 8); rect('#a88a70', -9, -8, 18, 1.6); ell('#a8741a', 0, -h - 12, 6.4); ell(GOLD, 1, -h - 13, 5); });
  x.strokeStyle = '#3a2030'; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= 24; i++) x.lineTo(l + (r - l) * i / 24, sag(i / 24)); x.stroke();
  for (let i = 1; i < 36; i++) { const u = i / 36, on = sin(game.clock * 3 + i * 2) > -.5, k = ['#ffcf6b', '#ff7a5c', '#7fd3c8'][i % 3], a = l + (r - l) * u, b = sag(u) + 7; if (a < game.cam.x - 12 || a > game.cam.x + view.W + 12) continue; if (on) ell(k + '40', a, b, 9); ell(on ? k : '#6a4a5c', a, b, 3.6); if (on) ell('#fffbe8', a, b, 1.5); }
  for (const h of game.level.rings) line('#5b3a35', 3, h.x, sag((h.x - l) / (r - l)), h.x, h.y - 18);
}
export function rath(b: Boat) {                        // the Indra Jatra chariot; its tiled roof is the platform
  const t = game.clock, a = b.x + b.w / 2, g = 11 * T, y = b.y, turn = b.x / 17, w = b.w / 2, h = g - y;
  x.save(); x.translate(a, 0);
  line('#3a1c18', 7, b.dir * 60, g - 26, b.dir * 118, g - 15); line('#a86a4a', 2, b.dir * 60, g - 28, b.dir * 118, g - 17);
  stamp('rath' + h, 0, g, 1, [-w - 14, -h - 3, b.w + 28, h + 5], () => {
    x.translate(0, -h); rect(DARK, -40, 20, 80, h - 60); rect(grad(0, 20, 0, h - 40, '#1c0a12', '#5a2a24'), -38, 20, 76, h - 60);
    ell('#f8c94a55', 0, 36, 24); ell('#ffcf6b', 0, 34, 9); ell('#e2a21f', 0, 34, 9.4, 3); ell('#d2303c', 0, 45, 15, 9); ell('#f8c94a', 0, 41, 8, 2);
    for (const q of [-46, 46]) { rect(grad(q - 3, 0, q + 3, 0, '#8a5a10', '#ffe08a', '#c98a22'), q - 3, 20, 6, h - 58); for (let v = 30; v < h - 44; v += 14) rect('#a8323a', q - 3.6, v, 7.2, 3); }
    rect(WOOD, -60, h - 40, 120, 14); for (let i = 0; i < 9; i++) { ell('#a86a4a', -52 + i * 13, h - 31, 4.4, 3.4); ell(GOLD, -52 + i * 13, h - 31, 1.6); } rect(GOLD, -60, h - 40, 120, 3.4); rect('#fff0b0', -60, h - 40, 120, 1); rect('#a8741a', -60, h - 27, 120, 1.6);
    for (let i = 0; i < 9; i++) { const q = -44 + i * 11, v = 23 + sin(i / 8 * Math.PI) * 6; ell('#8a3a08', q, v + .8, 4.6); ell(i % 2 ? '#ffb21e' : '#f08a12', q, v, 4); }
    tiles(-w + 8, w - 8, 1, -w - 6, w + 6, 20, ['#4a0c20', '#8c1a34', '#b8384c'], 4.8); rect('#a8741a', -w - 6, 19, b.w + 12, 2); rect(GOLD, -w + 2, 0, b.w - 4, 5); rect('#fff0b0', -w + 2, 0, b.w - 4, 1.4); for (const d of [-1, 1]) poly(GOLD, d * (w + 4), 20, d * (w + 13), 12, d * (w + 7), 21);
  });
  glow(0, y + 36, 40); for (let i = -5; i < 6; i++) ell(GOLD, i * 12.6, y + 22 + sin(t * 5 + i), 2.4);
  for (const q of [-40, 40]) { x.save(); x.translate(q, g - 20); x.rotate(turn); stamp('rathwheel', 0, 0, 1, [-21, -21, 42, 42], () => { ell('#2a1014', 0, 0, 20); ell('#6d3a2c', 0, 0, 18.6); ell('#7d1626', 0, 0, 15.6); ell('#d2303c', 0, 0, 14); for (let i = 0; i < 4; i++) line(GOLD, 3, cos(i * TAU / 8) * 15, sin(i * TAU / 8) * 15, -cos(i * TAU / 8) * 15, -sin(i * TAU / 8) * 15); ell('#8a5a10', 0, 0, 6); ell(GOLD, 0, 0, 4.6); }, { shade: 0 }); x.restore(); }
  x.restore();
}
const DARK = '#2b1418';
