// Kathmandu's scenery: town houses, temples, stupa, awnings, lamps, festival lights and the chariot.
import { T, TAU } from '../config.js';
import { game } from '../state.js';
import { x, view, poly, rect, ell, rr, line } from './canvas.js';
const { sin, cos, abs } = Math;
const at = (a, b, s, f) => { x.save(); x.translate(a, b); x.scale(s, s); f(); x.restore(); };
const BRICK = '#a34b38', BRICK2 = '#8c3d31', WOOD = '#4a2422', WOOD2 = '#6d3a2c', GOLD = '#f8c94a', LIT = '#ffcf6b';
const glow = (a, b, r) => { const f = 1 + sin(game.clock * 9 + a) * .08; ell('#ffcf6b22', a, b, r * f); ell('#ffcf6b33', a, b, r * .55 * f); };

export function paving(s) {                      // stone slabs along the top of a street
  const [dark, light, joint] = game.level.data.look.grass, l = Math.max(s.x, game.cam.x - 40), r = Math.min(s.x + s.w, game.cam.x + view.W + 40);
  rect(dark, s.x, s.y, s.w, 13); rect(light, s.x, s.y, s.w, 8);
  for (let i = s.x + Math.max(0, Math.floor((l - s.x) / 26)) * 26 + 26; i < r; i += 26) line(joint, 1.6, i, s.y + 1, i, s.y + 7);
}
export function building(s) {                    // a Newar house: brick, carved windows, tiled eave, flat roof
  const base = (game.level.data.look.base ?? 11) * T, { x: a, y: b, w } = s, h = base - b + 4;
  const { cam } = game, l = cam.x - 50, r = cam.x + view.W + 50, up = cam.y - 80, low = Math.min(base, cam.y + view.H + 50);   // only what can be seen is drawn
  const from = (start, each) => start + Math.max(0, Math.floor((l - start) / each)) * each;
  rect(BRICK, a, b, w, h);
  for (const pale of [false, true]) {            // all the bricks of one colour in one go
    x.fillStyle = pale ? '#b55b45' : BRICK2; x.beginPath();
    for (let k = Math.max(0, Math.floor((up - b - 22) / 11)), y = b + 22 + k * 11; y < low; y += 11, k++) if (!(k % 3) === pale) for (let q = from(a + (k % 2) * 13, 26); q < Math.min(a + w - 6, r); q += 26) x.rect(q + 1, y, Math.min(22, a + w - q - 3), 2);
    x.fill();
  }
  const n = Math.max(2, Math.floor(w / 72)), gap = w / n;
  for (let y = b + 40, f = 0; y < base - 50; y += 66, f++) for (let i = 0; i < n; i++) if (y > up && y < low && a + gap * (i + .5) > l && a + gap * (i + .5) < r) window(a + gap * (i + .5), y, (i + f + Math.round(a)) % 3 !== 0, f === 0);
  for (let i = 0; i < n; i++) { const q = a + gap * (i + .5); rect(WOOD, q - 15, base - 42, 30, 44); rect('#2b1418', q - 11, base - 37, 22, 39); }
  for (let q = from(a + 8, 22); q < Math.min(a + w, r); q += 22) line(WOOD2, 3, q, b + 26, q - 3, b + 14);
  poly('#5a2a3a', a - 0, b + 9, a + w, b + 9, a + w + 9, b + 22, a - 9, b + 22);
  for (let q = from(a - 4, 9); q < Math.min(a + w + 6, r); q += 9) line('#7d3f48', 2, q + 3, b + 10, q, b + 20);
  rect('#c98a6a', a, b, w, 10); rect('#e6b48c', a, b, w, 4);
}
function window(a, y, lit, big) {                // tikijhya, the carved lattice window
  const w = big ? 21 : 16, h = big ? 34 : 28;
  if (lit) glow(a, y + h / 2, 34);
  rect(WOOD, a - w - 4, y - 5, w * 2 + 8, 5); rect(WOOD, a - w, y, w * 2, h); rect(WOOD, a - w - 6, y + h, w * 2 + 12, 5); poly(WOOD, a - w, y, a - w - 9, y, a - w, y + 14); poly(WOOD, a + w, y, a + w + 9, y, a + w, y + 14);
  rect(lit ? LIT : '#6a4a5c', a - w + 4, y + 4, w * 2 - 8, h - 8);
  for (let i = 1; i < 5; i++) { const q = a - w + 4 + (w * 2 - 8) * i / 5; line(WOOD2, 1.8, q, y + 4, q, y + h - 4); } for (let i = 1; i < 3; i++) line(WOOD2, 1.8, a - w + 4, y + h * i / 3, a + w - 4, y + h * i / 3);
}
export const temple = (a, b, s = 1) => at(a, b, s, () => { // three-tier pagoda on a stepped plinth, after Taleju
  for (let i = 0; i < 3; i++) { rect(i % 2 ? '#9a5542' : '#8a4438', -106 + i * 15, -16 * (i + 1), 212 - i * 30, 16); rect('#c98a6a', -106 + i * 15, -16 * (i + 1), 212 - i * 30, 3.5); }
  poly('#c4a89a', -17, 0, -13, -48, 13, -48, 17, 0); for (let i = 1; i < 6; i++) line('#8f756e', 1.6, -16, -i * 8, 16, -i * 8);
  let y = -48;
  [[50, 50, 92], [35, 34, 68], [22, 28, 46]].forEach(([w, h, r], k) => {
    rect(BRICK, -w, y - h, w * 2, h);
    if (!k) { rect(WOOD, -15, y - 38, 30, 38); rect(LIT, -10, y - 33, 20, 33); line(WOOD, 2, 0, y - 33, 0, y); for (const q of [-35, 35]) { rect(WOOD, q - 9, y - 34, 18, 20); rect(LIT, q - 6, y - 31, 12, 14); } }
    else for (const q of k > 1 ? [0] : [-16, 16]) { rect(WOOD, q - 8, y - h + 10, 16, 14); rect(LIT, q - 5, y - h + 13, 10, 8); }
    for (let i = -3; i < 4; i++) line(i % 2 ? GOLD : WOOD2, 2.6, i * w / 3.4, y - h + 14, i * w / 2.6, y - h);
    y -= h; const u = r * .42;
    poly('#5a2a3a', -r, y + 7, -u, y - 20, u, y - 20, r, y + 7); poly('#7d3f48', -r, y + 7, -u, y - 20, -u * .2, y - 20, -r * .45, y + 7); line(GOLD, 3.4, -r, y + 7, r, y + 7);
    for (let i = -4; i < 5; i++) ell(GOLD, i * r / 4.4, y + 11 + sin(game.clock * 3 + i) * .8, 1.9);
    y -= 18;
  });
  rect(GOLD, -7, y - 6, 14, 6); ell(GOLD, 0, y - 12, 7, 7); poly(GOLD, -3, y - 16, 0, y - 38, 3, y - 16);
});
export const shikhara = (a, b, s = 1) => at(a, b, s, () => { // stone spire temple
  rect('#8c7a80', -44, -12, 88, 12); rect('#a5939a', -36, -22, 72, 10);
  poly('#b3a1a4', -28, -22, -28, -66, 28, -66, 28, -22); rect('#5a3f4c', -9, -54, 18, 32); rect(LIT, -5, -48, 10, 26); rect('#cbb9b8', -33, -70, 66, 6);
  x.fillStyle = '#b3a1a4'; x.beginPath(); x.moveTo(-26, -70); x.quadraticCurveTo(-22, -128, -5, -148); x.lineTo(5, -148); x.quadraticCurveTo(22, -128, 26, -70); x.fill();
  x.fillStyle = '#8c7a80'; x.beginPath(); x.moveTo(-26, -70); x.quadraticCurveTo(-22, -128, -5, -148); x.quadraticCurveTo(-10, -120, -10, -70); x.fill();
  for (let i = 0; i < 5; i++) line('#8c7a80', 1.6, -24 + i * 2.6, -82 - i * 13, 24 - i * 2.6, -82 - i * 13); ell(GOLD, 0, -151, 6, 4); poly(GOLD, -2, -153, 0, -168, 2, -153);
});
export const swayambhu = (a, b, s = 1) => at(a, b, s, () => { // the stupa, with the eyes on its gilded tower
  rr('#d9cbd0', -100, -14, 200, 14, 3); rr('#efe4dc', -86, -26, 172, 13, 3);
  for (let i = -5; i < 6; i++) { ell('#8c1a34', i * 14.5, -8, 4.6, 5); ell(GOLD, i * 14.5, -8, 2.4, 5); }        // prayer wheels
  x.fillStyle = '#fff6ea'; x.beginPath(); x.moveTo(-76, -26); x.bezierCurveTo(-76, -90, -36, -104, 0, -104); x.bezierCurveTo(36, -104, 76, -90, 76, -26); x.fill();
  x.fillStyle = '#d3bfd0'; x.beginPath(); x.moveTo(-76, -26); x.bezierCurveTo(-76, -90, -36, -104, -8, -104); x.bezierCurveTo(-46, -92, -54, -62, -50, -26); x.fill();
  x.strokeStyle = '#e8a21a88'; x.lineWidth = 4; for (let i = -2; i < 3; i++) { x.beginPath(); x.arc(i * 28, -74 + abs(i) * 7, 14, .3, Math.PI - .3); x.stroke(); }
  rect('#e2a21f', -21, -136, 42, 34); rect(GOLD, -24, -139, 48, 5); rect(GOLD, -24, -105, 48, 4);
  for (const e of [-9.5, 9.5]) { x.fillStyle = '#fffaf0'; x.beginPath(); x.moveTo(e - 7.5, -121); x.quadraticCurveTo(e, -128, e + 7.5, -121); x.quadraticCurveTo(e, -117, e - 7.5, -121); x.fill(); ell('#2f5fae', e, -122, 2.6); ell('#1a0d14', e, -122, 1.3); x.strokeStyle = '#1a0d14'; x.lineWidth = 1.7; x.beginPath(); x.moveTo(e - 8, -122); x.quadraticCurveTo(e, -129.4, e + 8, -122); x.stroke(); x.beginPath(); x.moveTo(e - 8, -127); x.quadraticCurveTo(e, -134, e + 8, -127); x.stroke(); }
  ell('#d2303c', 0, -128, 1.7); x.strokeStyle = '#8c1a34'; x.lineWidth = 1.8; x.beginPath(); x.arc(0, -114, 2.6, -2.4, 1.6); x.quadraticCurveTo(-3, -110, 1, -108); x.stroke();
  for (let i = 0; i < 13; i++) rr(i % 2 ? GOLD : '#d9951a', -17 + i * 1.05, -143 - i * 4, 34 - i * 2.1, 4.4, 2);
  rect(GOLD, -11, -200, 22, 4); poly(GOLD, -8, -200, 0, -214, 8, -200); line(GOLD, 2, 0, -212, 0, -224);
});
export const chaitya = (a, b, s = 1) => at(a, b, s, () => {
  rect('#8c7a80', -20, -10, 40, 10); rect('#a5939a', -15, -20, 30, 10); ell('#cbb9b8', 0, -24, 14, 13); rect('#a5939a', -15, -22, 30, 4); rect('#b3a1a4', -5, -42, 10, 8); poly('#cbb9b8', -5, -42, 0, -60, 5, -42);
  ell('#d2303c', 0, -28, 2); glow(-11, -13, 12); flame(-11, -11);
});
const flame = (a, b) => { const f = sin(game.clock * 13 + a) * .8; poly('#b0603a', a - 5, b, a + 5, b, a + 3, b + 4, a - 3, b + 4); ell('#ff9a2e', a + f * .4, b - 4, 2.4, 4.6 + f); ell('#fff0b0', a + f * .4, b - 3, 1.2, 2.4); };
export const lamps = (a, b) => at(a, b, 1, () => { // a row of butter lamps on a low stand
  rr('#5b3a35', -4, -12, 100, 5, 2); for (const q of [2, 90]) rect('#5b3a35', q, -8, 4, 8);
  for (let i = 0; i < 6; i++) { glow(8 + i * 15, -18, 13); flame(8 + i * 15, -16); }
});
export const stall = (a, b, s = 1) => at(a, b, s, () => { // brass pots, spices and marigolds
  rect('#6d3a2c', -8, -26, 78, 26); rect('#8f5638', -11, -30, 84, 6);
  [['#e8730c', 4], ['#d2303c', 20], ['#f6c433', 36]].forEach(([c, q]) => { poly(c, q - 8, -30, q, -42, q + 8, -30); });
  ell('#e2a21f', 58, -37, 9, 8); rect('#e2a21f', 54, -49, 8, 6); ell('#fff0b0', 55, -39, 2, 3);
  for (let i = 0; i < 8; i++) ell(i % 2 ? '#ffb21e' : '#e8730c', -6 + i * 10.4, -23 + sin(i * 1.2) * 2, 3.6);
});
export const pokhari = (a, b, s = 1) => at(a, b, s, () => { // the white temple in the middle of Rani Pokhari, and its reflection
  const body = () => {
    rect('#d9c4d4', -74, -14, 148, 14); rect('#f4e8e4', -66, -20, 132, 7); rect('#efe0e0', -46, -66, 92, 46); rect('#cdb6cc', -46, -66, 24, 46);
    for (const q of [-28, 0, 28]) { rr('#5a3f6c', q - 8, -54, 16, 34, 8); rr(LIT, q - 5, -50, 10, 30, 5); }
    rect('#f4e8e4', -54, -72, 108, 7); ell('#efe0e0', 0, -74, 32, 26); ell('#cdb6cc', -14, -74, 16, 22); for (const q of [-44, 44]) { ell('#efe0e0', q, -74, 9, 10); line(GOLD, 2, q, -84, q, -92); }
    rect('#f4e8e4', -8, -108, 16, 10); poly(GOLD, -6, -108, 0, -128, 6, -108);
  };
  x.save(); x.scale(1, -.5); x.globalAlpha = .22; body(); x.restore(); body();
});
export function awning(l) {                      // striped market awning; sinks and springs back
  const k = l.k, y = l.y + k * 12, n = Math.round(l.w / 13), q = l.w / n;
  for (const a of [5, l.w - 5]) line('#6b4030', 4, l.x + a, l.y + 8, l.x + a, 11 * T);
  for (let i = 0; i < n; i++) { const c = i % 2 ? '#fff3dc' : '#2f8f8a', a = l.x + i * q, d = u => sin(u / n * Math.PI) * (4 + k * 14); poly(c, a, y + d(i), a + q, y + d(i + 1), a + q, y + d(i + 1) + 11, a, y + d(i) + 11); ell(c, a + q / 2, y + d(i + .5) + 11, q / 2, 4.6); }
}
export function lights(c) {                      // festival lights on two poles, with the swing rings hung below
  const l = c.x1 * T, r = c.x2 * T, y = c.y * T, sag = u => y + sin(u * Math.PI) * 16;
  for (const q of [l, r]) { line('#3a2030', 8, q, c.ground * T, q, y - 8); ell(GOLD, q, y - 12, 6); }
  x.strokeStyle = '#3a2030'; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= 24; i++) x.lineTo(l + (r - l) * i / 24, sag(i / 24)); x.stroke();
  for (let i = 1; i < 36; i++) { const u = i / 36, on = sin(game.clock * 3 + i * 2) > -.5, k = ['#ffcf6b', '#ff7a5c', '#7fd3c8'][i % 3], a = l + (r - l) * u, b = sag(u) + 7; if (on) ell(k + '40', a, b, 9); ell(on ? k : '#6a4a5c', a, b, 3.6); }
  for (const h of game.level.rings) line('#5b3a35', 3, h.x, sag((h.x - l) / (r - l)), h.x, h.y - 18);
}
export function rath(b) {                        // the Indra Jatra chariot; its tiled roof is the platform
  const t = game.clock, a = b.x + b.w / 2, g = 11 * T, y = b.y, turn = b.x / 17;
  x.save(); x.translate(a, 0);
  line('#6d3a2c', 6, b.dir * 60, g - 26, b.dir * 118, g - 15);
  rect(WOOD, -60, g - 40, 120, 14); rect(GOLD, -60, g - 40, 120, 4);
  for (const q of [-46, 46]) line(GOLD, 5, q, g - 40, q, y + 20); rect(DARK, -40, y + 20, 80, g - 60 - y); glow(0, y + 36, 40);
  ell('#ffcf6b', 0, y + 34, 9); ell('#d2303c', 0, y + 45, 15, 9);
  for (let i = 0; i < 9; i++) ell(i % 2 ? '#ffb21e' : '#e8730c', -44 + i * 11, y + 23 + sin(i / 8 * Math.PI) * 6, 4);
  poly('#8c1a34', -b.w / 2 - 6, y + 20, -b.w / 2 + 8, y, b.w / 2 - 8, y, b.w / 2 + 6, y + 20); rect(GOLD, -b.w / 2 + 2, y, b.w - 4, 5);
  for (let i = -5; i < 6; i++) ell(GOLD, i * 12.6, y + 22 + sin(t * 5 + i), 2.4);
  for (const q of [-40, 40]) { x.save(); x.translate(q, g - 20); x.rotate(turn); ell(WOOD, 0, 0, 20); ell('#d2303c', 0, 0, 16); for (let i = 0; i < 4; i++) line(GOLD, 3, cos(i * TAU / 8) * 15, sin(i * TAU / 8) * 15, -cos(i * TAU / 8) * 15, -sin(i * TAU / 8) * 15); ell(GOLD, 0, 0, 5); x.restore(); }
  x.restore();
}
const DARK = '#2b1418';
