// Boss gates, shockwaves and the boss himself. Each figure is in bosses/.
import { clamp } from '../config.js';
import { game } from '../state.js';
import { fighting } from '../boss.js';
import { x, ell, line, lit } from './canvas.js';
import { bandar } from './bosses/bandar.js';
import { gaida } from './bosses/gaida.js';
import { lakhey, loose } from './bosses/lakhey.js';
import { chituwa, mark } from './bosses/chituwa.js';
import { habre } from './bosses/habre.js';
import { danphe, shadow } from './bosses/danphe.js';
const { sin, abs } = Math;
const figures = { bandar, gaida, lakhey, chituwa, habre, danphe };

let shut = 0;
function gate(px, ground) {                      // bamboo poles that rise from the ground
  const h = 96 * shut;
  if (h < 2) return;
  for (let i = -1; i < 2; i++) { const a = px + i * 11, t = ground - h + abs(i) * 7; line('#7b8f3a', 8, a, ground, a, t); line('#b9c763', 2.5, a - 2, ground, a - 2, t); for (let y = ground - 20; y > t + 6; y -= 24) line('#5f7030', 2, a - 4, y, a + 4, y); }
  for (const k of [.35, .75]) line('#e8d3a0', 4, px - 16, ground - h * k, px + 16, ground - h * k - 3);
}
function wave(w) {
  const y = w.y + w.h, k = 1 + sin(game.clock * 30) * .12;
  x.save(); x.translate(w.x + 12, y); x.scale(w.d, k);
  x.fillStyle = '#c9a57e'; x.beginPath(); x.moveTo(-20, 0); x.quadraticCurveTo(2, -4, 4, -22); x.quadraticCurveTo(17, -14, 14, 0); x.fill();
  x.fillStyle = '#fff3dc'; x.beginPath(); x.moveTo(-6, 0); x.quadraticCurveTo(5, -5, 6, -16); x.quadraticCurveTo(13, -9, 11, 0); x.fill();
  x.restore();
}

export function boss(see) {
  const b = game.boss;
  if (!b) return;
  shut += ((fighting(b) ? 1 : 0) - shut) * .15;
  for (const g of [b.lo - 10, b.hi + 10]) if (see(g)) gate(g, b.ground);
  if (!b.on || !see(b.x, b.w)) return;
  for (const w of b.waves) wave(w);
  if (b.mask) loose(b);
  if (b.kind === 'chituwa') mark(b); else if (b.kind === 'danphe') shadow(b);
  const cx = b.x + b.w / 2;
  if (!b.beaten && !b.hidden) { const k = clamp(1 - (b.ground - b.y - b.h) / 260, .4, 1); ell('#3a103033', cx, b.ground + 1, b.w * .53 * k, 4 * k); }
  lit(cx - 150, b.y + b.h - 150, 300, 176, () => {
  x.save(); x.translate(cx, b.y + b.h);
  if (b.spin) { x.translate(0, -32); x.rotate(b.spin * b.d); x.translate(0, 32); }
  if (b.s === 'hit' && b.kind !== 'lakhey') x.globalAlpha = sin(game.clock * 50) > 0 ? 1 : .55;
  x.scale(b.d * (1 + b.sq * .6), 1 - b.sq * .6);
  figures[b.kind](b); x.restore();
  });
}
