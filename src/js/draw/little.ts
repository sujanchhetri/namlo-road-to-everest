// The small ones who need rescuing. They call out until they are found, and then look out over the edge of the doko.
import { game } from '../state.ts';
import { x, ell, line, poly } from './canvas.ts';
const { sin } = Math;
const COAT: Record<string, string[]> = { goat: ['#f4ece0', '#cdbfae', '#8a6a4c'], puppy: ['#c98a4c', '#8f5c2c', '#fff3dc'], cat: ['#e8a04a', '#b8702a', '#fff3dc'], panda: ['#c8612c', '#7d2e12', '#fdf1de'], calf: ['#3a3038', '#1f181e', '#8a7a80'], climber: ['#f0820f', '#c9500c', '#d3936a'], chick: ['#d99a52', '#a86a30', '#f3cf96'] };

function head(kind: string, t: number) {                         // facing right, chin at 0,0
  const [c, d, e] = COAT[kind], blink = t % 3.1 < .12;
  if (kind === 'chick') { ell(c, 0, -7, 6.6, 6); ell(e, -1, -9, 4, 2.6); poly('#6a5a48', 5, -8.6, 16, -5.6, 5, -4.4); }
  else if (kind === 'climber') { ell(e, 1, -7, 6.4, 7); x.fillStyle = d; x.beginPath(); x.arc(0, -8, 8.4, Math.PI * .7, Math.PI * 2); x.fill(); ell('#fff6e8', -3, -13, 3.4, 1.6); }
  else {
    if (kind === 'goat') { line(d, 2.4, -3, -13, -6, -19); line(d, 2.4, 1, -13, 0, -20); ell(d, -8, -9, 5, 2.2, .5); }
    else if (kind === 'puppy') ell(d, -6, -8, 3, 6, .3);
    else if (kind === 'calf') { ell(d, -8, -10, 4.6, 2.2, -.3); line(e, 2, -2, -13, -4, -17); line(e, 2, 2, -13, 3, -17); }
    else for (const q of [-5, 4]) poly(d, q - 3.4, -10, q, -18, q + 3.4, -10);
    ell(c, 0, -7, 8, 7); ell(e, 5, -4.4, 4, 3.2); if (kind === 'panda') { ell(e, 2, -10.4, 2.4, 1.5); ell(e, -4, -4, 2.4, 3); } ell('#1d1218', 8, -5.4, 1.5, 1.2);
  }
  if (blink) line('#1d1218', 1.3, 1, -8, 4, -8); else { ell('#1d1218', 2.6, -8, 1.5, 1.9); ell('#fff', 3.1, -8.7, .6); }
}
export function little(kind: string, a: number, b: number) {
  const t = game.clock + a, [c, d, e] = COAT[kind], hop = Math.abs(sin(t * 4)) * 4, face = game.p.x + 11 < a ? -1 : 1;
  ell('#fff6d833', a, b - 16, 26 + sin(t * 3) * 2); ell('#1d0a2838', a, b + .5, 14, 2.6);
  x.save(); x.translate(a, b - hop); x.scale(face, 1);
  if (kind === 'climber') { for (const q of [-3, 4]) line('#2c3548', 5, q, -10, q, -2); ell(c, 0, -17, 8, 10); line(d, 4, 5, -20, 12, -31 - hop); ell('#2c3548', 12, -32 - hop, 2.6); x.translate(1, -24); }
  else if (kind === 'chick') { for (const q of [-3, 3]) line('#b8747a', 2, q, -14, q + 1, -7, q, 0, q + 5, .4); ell(c, -2, -17, 10, 6.6, -.15); ell(d, -5, -18, 6, 3.4, -.3); line(c, 5, 5, -19, 8, -28); x.translate(8, -24); }
  else { for (const q of [-8, -4, 5, 9]) line(q % 2 ? d : c, 3.2, q, -8, q, -1); ell(c, 0, -11, 12, 6.6); ell(d, -4, -14, 6, 2.8); const w = sin(t * 9) * 4; if (kind === 'panda') for (let i = 0; i < 5; i++) ell(i % 2 ? e : c, -11 - i * 3, -12 - i * 1.5 + w * .2 * i, 3.4, 3); else line(kind === 'goat' ? d : c, 3, -11, -12, -16, -17 + w); if (kind === 'calf') for (let i = 0; i < 6; i++) line(d, 2.4, -9 + i * 3.6, -8, -9 + i * 3.6, -3); x.translate(10, -14); }
  head(kind, t); x.restore();
  if (sin(t * 2.4) > .2) { x.globalAlpha = .9; for (let i = 0; i < 3; i++) line('#fff3dc', 2.6, a + (i - 1) * 9, b - 46 - hop, a + (i - 1) * 13, b - 53 - hop); x.globalAlpha = 1; }          // calling out
}
export function riders(kind: string, n: number, lift: number) { for (let i = 0; i < n; i++) { x.save(); x.translate(-15 + i * 8, -2 - lift - Math.abs(sin(game.clock * 5 + i * 2)) * 1.6); x.scale(.72, .72); head(kind, game.clock + i); x.restore(); } }
export function pointer(view: { W: number; H: number }, cam: { x: number; y: number }) {             // an arrow at the edge of the screen towards the nearest one still lost
  const p = game.p; let best = null;
  for (const i of game.items) if (i.on && i.k === 'lost' && (!best || Math.abs(i.x - p.x) < Math.abs(best.x - p.x))) best = i;
  if (!best || (best.x > cam.x + 20 && best.x < cam.x + view.W - 20 && best.y > cam.y + 40)) return;
  const l = best.x < cam.x + view.W / 2, a = best.x < cam.x + 20 ? cam.x + 30 : best.x > cam.x + view.W - 20 ? cam.x + view.W - 30 : best.x, b = Math.max(cam.y + 74, Math.min(cam.y + view.H - 60, best.y - 20)), k = sin(game.clock * 6) * 4, up = best.x > cam.x + 20 && best.x < cam.x + view.W - 20;
  ell('#3a1030cc', a, b, 20); if (up) poly('#ffb21e', a, b - 12 + k * .5, a - 10, b + 6, a + 10, b + 6); else { const d = l ? -1 : 1; poly('#ffb21e', a + d * (12 + k * .5), b, a - d * 6, b - 10, a - d * 6, b + 10); }
}
