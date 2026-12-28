// Rangi Hatti, an elephant in the colours of a wall painting: double lines, a painted saddle cloth and flowers all over. Faces right, feet on 0.
import type { Boss, Fill, Pt } from '../../types.ts';
import { TAU, clamp } from '../../config.ts';
import { game } from '../../state.ts';
import { x, ell, line, rect } from '../canvas.ts';
import { stars } from '../figure.ts';
import { HUES as PAINT, poolK } from '../../bosses/hatti.ts';
import * as P from '../mithila.ts';
const { sin, cos, abs, PI, max } = Math, BODY = '#2a72c0', FAR = '#1c5494';

function trunk(ax: number, ay: number, bx: number, by: number, tip: number[]) {            // from the forehead along two bends to its tip, thick to thin
  const w = [13, 11.4, 10, 8.8, 7.8, 7, 6.4], pts = w.map((r, i) => { const u = i / 6, v = 1 - u; return [v * v * v * 0 + 3 * v * v * u * ax + 3 * v * u * u * bx + u * u * u * tip[0], 3 * v * v * u * ay + 3 * v * u * u * by + u * u * u * tip[1], r]; });
  const path = () => { const n = pts.map(([a, b, r], i) => { const [p, q] = pts[max(0, i - 1)], [s, t] = pts[Math.min(6, i + 1)], l = Math.hypot(s - p, t - q) || 1; return [a, b, -(t - q) / l * r, (s - p) / l * r]; }); x.moveTo(n[0][0] + n[0][2], n[0][1] + n[0][3]); for (const [a, b, c, d] of n.slice(1)) x.lineTo(a + c, b + d); for (const [a, b, c, d] of n.reverse()) x.lineTo(a - c, b - d); x.closePath(); };
  P.dbl(BODY, path, .9); x.strokeStyle = P.CREAM; x.lineWidth = 1.7; x.beginPath(); for (let i = 2; i < 6; i++) { const [a, b, r] = pts[i], [s, t] = pts[i + 1], l = Math.hypot(s - a, t - b) || 1; x.moveTo(a - (t - b) / l * r * .7, b + (s - a) / l * r * .7); x.lineTo(a + (t - b) / l * r * .7, b - (s - a) / l * r * .7); } x.stroke();
}
export function hatti(b: Boss) {
  const t = game.clock, s = b.s, run = s === 'charge' || s === 'out' && !b.bow, dizzy = s === 'dizzy' || s === 'hit', g = b.gait / (s === 'out' ? 78 : 116), bob = run ? -abs(sin(g * TAU)) * 4 : sin(t * 2) * .8;
  const up = s === 'rear' ? clamp(1 - b.t / .55, 0, 1) : 0, paw = s === 'paw' || s === 'turn' ? max(0, sin(t * 14)) : 0, bow = b.bow ?? 0;
  if (b.gone) x.globalAlpha = 1 - b.gone; x.translate(-40, 0); x.rotate(-up * .4 + bow * .1 + (run ? sin(g * TAU) * .03 : 0) + (dizzy ? sin(t * 4) * .02 : 0) + paw * .02); x.translate(40, 0);
  const leg = (c: Fill, q: number, ph: number, p = 0, kneel = 0) => { const v = run ? sin((g + ph) * TAU) : 0, f = v * 13 + p * 13, h = run ? max(0, cos((g + ph) * TAU)) * 9 : p * 5, top = -36 + bob, y = -h + kneel * 4; P.one(c, () => { x.moveTo(q - 12, top); x.quadraticCurveTo(q - 12 + kneel * 9, top * .5, q - 10 + f, y); x.lineTo(q + 11 + f, y); x.quadraticCurveTo(q + 13 + kneel * 9, top * .5, q + 12, top); }, 2.2); for (let i = -1; i < 2; i++) P.one(P.CREAM, () => x.arc(q + .5 + f + i * 6.6, y - 1.4, 3.1, PI, 0), 1.1); rect(P.INK, q - 10 + f * .7, y - 19, 21, 7); rect(P.YEL, q - 10 + f * .7, y - 17.6, 21, 4.2); for (let i = 0; i < 3; i++) ell(P.RED, q - 6 + f * .7 + i * 6.4, y - 15.4, 1.5); };
  leg(FAR, -26, .5); leg(FAR, 34, .12, 0, bow); const tw = sin(t * 3) * 5; line(P.INK, 5, -57, -60 + bob, -66, -44 + bob, -62 + tw, -30 + bob); line(BODY, 2.4, -57, -60 + bob, -66, -44 + bob, -62 + tw, -30 + bob); P.petal(P.RED, -62 + tw, -31 + bob, PI / 2, 13, 4);
  const body = () => { x.moveTo(-58, -46 + bob); x.bezierCurveTo(-62, -88 + bob, -20, -90 + bob, 8, -88 + bob); x.bezierCurveTo(36, -88 + bob, 56, -78 + bob, 52, -48 + bob); x.bezierCurveTo(50, -26 + bob, 24, -26 + bob, 0, -25 + bob); x.bezierCurveTo(-32, -25 + bob, -56, -26 + bob, -58, -46 + bob); };
  P.dbl(BODY, body, 1.1); P.inside(body, () => { for (const [q, y, c] of [[-46, -62, P.PINK], [-42, -38, P.YEL], [36, -36, P.PINK], [40, -62, P.YEL], [14, -32, P.ORG], [-18, -31, P.PINK]] as const) P.rosette(q, y + bob, 7.4, 7, c, P.CREAM); for (let i = 0; i < 12; i++) ell(P.CREAM, -52 + i * 9.4, -27 + bob - abs(i - 5.5) * .7, 1.3); }); P.one(null!, body, 1.8);
  P.dbl(P.RED, () => { x.moveTo(-32, -87 + bob); x.quadraticCurveTo(-6, -93 + bob, 22, -87 + bob); x.lineTo(27, -44 + bob); x.quadraticCurveTo(-4, -38 + bob, -37, -44 + bob); x.closePath(); }, .9); P.rosette(-5, -65 + bob, 15, 10, P.YEL, P.CREAM); for (const d of [-1, 1]) P.petal(P.GRN, -5 + d * 16, -65 + bob, d > 0 ? 0 : PI, 11, 3.6); x.strokeStyle = P.YEL; x.lineWidth = 3; x.beginPath(); x.moveTo(-34, -50 + bob); x.quadraticCurveTo(-4, -44 + bob, 25, -50 + bob); x.stroke(); for (let i = 0; i < 7; i++) { const q = -34 + i * 9.6, w = sin(t * (run ? 14 : 3) + i) * 1.4; line(P.INK, 1.4, q, -43 + bob, q + w, -36 + bob); ell(i % 2 ? P.YEL : '#fff', q + w, -35 + bob, 2.6); }
  leg(BODY, -42, 0); leg(BODY, 18, .62, paw, bow);
  // the head: high when he sprays, low when he charges, down on the floor when he bows
  const low = s === 'charge' ? 14 : s === 'paw' || s === 'turn' ? 10 : dizzy ? 13 + sin(t * 4) * 2 : bow * 22, spray = s === 'load' || s === 'spray'; x.translate(46, -66 + bob + low); x.rotate(s === 'roar' || spray ? -.16 : low * .012);
  const end = s === 'roar' ? [48, -56 + sin(t * 30) * 2] : s === 'load' ? [30 - (b.t < .3 ? 6 : 0), -34] : s === 'spray' ? [66, -34] : s === 'charge' ? [30, 34] : bow ? [58, 36 - bow * 4] : dizzy ? [20, 46] : [38 + sin(t * 2) * 4, 44], mid = end[1] < 0 ? [[34, 26], [58, 6]] : [[40, 16], [24, 44]];
  P.dbl('#1f62ac', () => { x.moveTo(6, -18); x.bezierCurveTo(24, -26, 26, -2, 18, 14); x.bezierCurveTo(8, 12, 2, 0, 6, -18); }, .7);
  P.dbl(BODY, () => { x.moveTo(-16, -8); x.bezierCurveTo(-14, -32, 22, -36, 28, -12); x.bezierCurveTo(32, 6, 24, 22, 8, 22); x.bezierCurveTo(-6, 22, -16, 10, -16, -8); }); x.save(); x.translate(18, -2); trunk(mid[0][0] - 18, mid[0][1] - 4, mid[1][0] - 18, mid[1][1] - 4, [end[0] - 18, end[1]]); x.restore(); ell(BODY, 13, -3, 12.4, 13);
  P.one(P.CREAM, () => { x.moveTo(13, 12); x.quadraticCurveTo(28, 26, 44, 17); x.quadraticCurveTo(30, 16, 22, 5); x.closePath(); }, 1.9); rect(P.YEL, 24, 14, 5, 6);
  const flap = sin(t * (run ? 16 : 3)) * (run ? 5 : 2); P.dbl(P.PINK, () => { x.moveTo(-2, -20); x.bezierCurveTo(-26, -34, -36 - flap, 2, -18 - flap, 18); x.bezierCurveTo(-2, 20, 8, -4, -2, -20); }, .9); P.one(null!, () => { x.moveTo(-6, -14); x.bezierCurveTo(-20, -20, -26 - flap, 0, -15 - flap, 10); }, 1.3); P.rosette(-13 - flap * .6, 0, 6, 7, P.YEL, P.CREAM);
  for (let i = 0; i < 7; i++) { const u = i / 6; ell(P.INK, -2 + u * 28, -27 - sin(u * PI) * 5, 3.6); ell(i % 2 ? P.YEL : P.ORG, -2 + u * 28, -27 - sin(u * PI) * 5, 2.7); } P.petal(P.RED, 13, -26, PI / 2 - .1, 15, 5);
  if (dizzy) { line(P.INK, 2.6, 13, -10, 21, -3); line(P.INK, 2.6, 21, -10, 13, -3); } else if (bow > .5) { x.strokeStyle = P.INK; x.lineWidth = 2.4; x.beginPath(); x.arc(17, -8, 5, .2, PI - .2); x.stroke(); } else { P.eye(17, -7, 5); if (run && s === 'charge' || paw) line(P.INK, 2.6, 9, -16, 25, -11); }
  if (s === 'dizzy') stars(8, -34, 26, 4.4, 4); if (b.gone) x.globalAlpha = 1;
}
export function pools(b: Boss) {                       // the colours on the floor, from the first splash until they dry
  for (const q of b.pools ?? []) {
    const t = game.clock, k = poolK(q, t), c = PAINT[q.kind as keyof typeof PAINT], w = q.w / 2 * (.4 + k * .6);
    if (t < q.from!) { x.globalAlpha = .7; x.strokeStyle = c; x.lineWidth = 3; x.setLineDash([8, 6]); x.beginPath(); x.ellipse(q.x, b.ground, 40, 6, 0, 0, TAU); x.stroke(); x.setLineDash([]); x.globalAlpha = 1; continue; }
    if (k <= 0) continue; x.globalAlpha = Math.min(1, k * 1.4); ell(P.INK, q.x, b.ground + 1, w + 3, 7.6); ell(c, q.x, b.ground, w, 6); ell('#ffffff70', q.x - w * .4, b.ground - 2.4, w * .3, 1.5);
    if (q.kind === 'jump') for (let i = 0; i < 3; i++) { const u = (t * 1.5 + i / 3) % 1; x.globalAlpha = k * (1 - u); const y = b.ground - 8 - u * 24, a = q.x + (i - 1) * w * .55; line(P.INK, 5, a - 6, y + 5, a, y, a + 6, y + 5); line(c, 2.6, a - 6, y + 5, a, y, a + 6, y + 5); }
    else for (let i = 0; i < 3; i++) { const a = q.x + (i - 1) * w * .5; x.strokeStyle = '#d8f0ff'; x.lineWidth = 1.8; x.beginPath(); x.moveTo(a - 9, b.ground); x.quadraticCurveTo(a, b.ground - 4 + sin(t * 3 + i) * 2, a + 9, b.ground); x.stroke(); }
    x.globalAlpha = 1;
  }
}
