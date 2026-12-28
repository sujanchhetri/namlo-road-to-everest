// Streaks and blown dust that show where the wind is and how hard it blows.
import type { See } from '../types.ts';
import { game } from '../state.ts';
import { x, line, ell, rnd } from './canvas.ts';
import { strength } from '../wind.ts';
import { steam } from './mill.ts';
const { sin } = Math;

export function winds(see: See) {
  const t = game.clock;
  for (const w of game.level.winds) {
    const k = strength(w);
    if (w.steam) { if (see(w.x, w.w)) steam(w, k); continue; }
    if (k <= 0 || !see(w.x, w.w)) continue;
    const n = Math.round(w.w * w.h / (w.up ? 2600 : 3400)), len = w.up ? w.h : w.w;
    for (let i = 0; i < n; i++) {
      const q = (t * (w.up ? 300 : 520) / len * (.75 + rnd(i) * .5) + rnd(i + 40)) % 1, side = rnd(i + 80), l = 26 + rnd(i + 9) * 34;
      x.globalAlpha = k * .95 * sin(q * Math.PI);
      if (w.up) { const a = w.x + 6 + side * (w.w - 12) + sin(q * 9 + i) * 5, b = w.y + w.h * (1 - q); line('#fffdf4', 3, a, b, a + sin(q * 9 + i + .5) * 3, b + l); if (i % 3 === 0) ell('#e8c58a', a + 8, b + 12, 2.6); }
      else { const e = w.west ? -1 : 1, a = w.x + (w.west ? 1 - q : q) * w.w, b = w.y + side * w.h + sin(q * 7 + i) * 6; line('#fffdf4', 3, a - l * e, b, a - l * .5 * e, b - 2, a, b); if (i % 3 === 0) ell('#e8c58a', a - 14, b + 8, 2.6); }
    }
    x.globalAlpha = 1;
  }
}
