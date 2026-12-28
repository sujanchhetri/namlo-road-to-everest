// Boss gates, shockwaves and the boss himself. Each figure is in bosses/.
import type { Boss, See, Wave } from '../types.ts';
import { clamp, calm } from '../config.ts';
import { game } from '../state.ts';
import { fighting } from '../boss.ts';
import { x, ell, line } from './canvas.ts';
import { shaded } from './figure.ts';
import { bandar } from './bosses/bandar.ts';
import { gaida } from './bosses/gaida.ts';
import { lakhey, loose } from './bosses/lakhey.ts';
import { chituwa, mark } from './bosses/chituwa.ts';
import { habre } from './bosses/habre.ts';
import { danphe, shadow } from './bosses/danphe.ts';
import { saras, spot, mud } from './bosses/saras.ts';
import { hatti, pools } from './bosses/hatti.ts';
const { sin, abs } = Math;
const figures: Record<string, (b: Boss) => void> = { bandar, gaida, lakhey, chituwa, habre, danphe };

const ROOM: Record<string, [side: number, up: number, down: number]> = { bandar: [80, 116, 44], gaida: [112, 124, 26], lakhey: [66, 118, 20], chituwa: [98, 106, 34], habre: [80, 114, 26], danphe: [112, 146, 34] };   // how far each one reaches to the sides, up and down
figures.saras = saras; ROOM.saras = [150, 226, 26];

// A spray of short bright strokes over the head: he is about to strike.
const about = (b: Boss) => ({ bandar: b.s === 'crouch' || (b.s === 'throw' && b.shots > 0 && b.t < .38), gaida: b.s === 'paw' || b.s === 'turn' || b.s === 'rear', lakhey: b.s === 'wind' || (b.s === 'dance' && b.shots > 0 && b.t < .36), chituwa: b.s === 'aim', habre: b.s === 'stand' || (b.s === 'perch' && b.t < .36), danphe: b.s === 'aim' || (b.s === 'hover' && b.t < .36),
  saras: ['crouch', 'fan', 'draw', 'pose'].includes(b.s) } as Record<string, boolean>)[b.kind];
const OVER: Record<string, [ahead: number, up: number]> = { bandar: [6, 84], gaida: [58, 92], lakhey: [4, 94], chituwa: [46, 62], habre: [6, 88], danphe: [26, 112] };
OVER.saras = [36, 196];
figures.hatti = hatti; ROOM.hatti = [128, 156, 20]; OVER.hatti = [44, 112];
function warn(b: Boss) {
  const [q, h] = OVER[b.kind], a = b.x + b.w / 2 + b.d * (b.kind === 'habre' && b.s === 'perch' ? 27 : q), y = b.y + b.h - (b.kind === 'habre' && b.s === 'perch' ? 66 : b.s === 'rear' ? 112 : h), k = calm ? 1 : 1 + sin(game.clock * 20) * .18;
  for (const [c, w] of [['#4a1024', 6.4], ['#ffd23e', 3.4]] as const) { x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); for (const [u, l] of [[-.95, 7], [-.32, 9], [.32, 9], [.95, 7]] as const) { const n = Math.cos(u); x.moveTo(a + sin(u) * 19, y + 12 - n * 19); x.lineTo(a + sin(u) * (19 + l * k), y + 12 - n * (19 + l * k)); } x.stroke(); }
}
let shut = 0;
function gate(px: number, ground: number) {                      // bamboo poles that rise from the ground
  const h = 96 * shut;
  if (h < 2) return;
  for (let i = -1; i < 2; i++) { const a = px + i * 11, t = ground - h + abs(i) * 7; line('#7b8f3a', 8, a, ground, a, t); line('#b9c763', 2.5, a - 2, ground, a - 2, t); for (let y = ground - 20; y > t + 6; y -= 24) line('#5f7030', 2, a - 4, y, a + 4, y); }
  for (const k of [.35, .75]) line('#e8d3a0', 4, px - 16, ground - h * k, px + 16, ground - h * k - 3);
}
function wave(w: Wave) {
  const y = w.y + w.h, k = 1 + sin(game.clock * 30) * .12;
  x.save(); x.translate(w.x + 12, y); x.scale(w.d, k);
  x.fillStyle = '#c9a57e'; x.beginPath(); x.moveTo(-20, 0); x.quadraticCurveTo(2, -4, 4, -22); x.quadraticCurveTo(17, -14, 14, 0); x.fill();
  x.fillStyle = '#fff3dc'; x.beginPath(); x.moveTo(-6, 0); x.quadraticCurveTo(5, -5, 6, -16); x.quadraticCurveTo(13, -9, 11, 0); x.fill();
  x.restore();
}

export function boss(see: See) {
  const b = game.boss;
  if (!b) return;
  shut += ((fighting(b) ? 1 : 0) - shut) * .15;
  for (const g of [b.lo - 10, b.hi + 10]) if (see(g)) gate(g, b.ground);
  if (!b.on || !see(b.x, b.w)) return;
  for (const w of b.waves) wave(w);
  if (b.pools) pools(b);
  if (b.mask) loose(b);
  if (b.kind === 'chituwa') mark(b); else if (b.kind === 'danphe') shadow(b);
  if (b.kind === 'saras') { spot(b); mud(b); }
  const cx = b.x + b.w / 2;
  if (!b.beaten && !b.hidden) { const k = clamp(1 - (b.ground - b.y - b.h) / 260, .4, 1); ell('#3a103033', cx, b.ground + 1, b.w * .53 * k, 4 * k); }
  const [half, up, down] = ROOM[b.kind];
  shaded(cx - half, b.y + b.h - up, half * 2, up + down, () => {
  x.save(); x.translate(cx, b.y + b.h);
  if (b.spin) { x.translate(0, -32); x.rotate(b.spin * b.d); x.translate(0, 32); }
  if (b.s === 'hit' && b.kind !== 'lakhey') x.globalAlpha = sin(game.clock * 50) > 0 ? 1 : .55;
  x.scale(b.d * (1 + b.sq * .6), 1 - b.sq * .6);
  figures[b.kind](b); x.restore();
  });
  if (about(b) && !b.beaten && !b.hidden) warn(b);
  if (b.tell && !b.beaten) warn(b);
}
