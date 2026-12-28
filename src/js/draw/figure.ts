// Parts shared by everyone with two legs: shoes, a face in profile and the Dhaka topi. All face right.
// Below them, the brushes for animals: one smooth outline, many hairs in one stroke, eyes and dizzy stars.
import type { Colours, Fill, Paint } from '../types.ts';
import { game } from '../state.ts';
import { x, view, poly, ell, line, lit, grad } from './canvas.ts';

export type Shoe = { top: string[]; far: string; sole: string; boot?: number; deco?: Paint };
export type Face = { skin: Colours; blink?: unknown; mouth?: string; hair?: string; old?: boolean; brow?: string; beard?: string; glasses?: string };
export type Eye = { c?: Fill; cross?: Fill | false | 0; blink?: boolean; brow?: Fill | false | 0; ink?: string };
const LEATHER: Shoe = { top: ['#6b4030', '#2c1712'], far: '#23130f', sole: '#1a0d0a' };
// kind: see SHOES in wares.js. boot: how far it goes up the leg. deco: painted on the near one.
export function shoe(a: number, b: number, turn: number, far: unknown, { top, far: dark, sole, boot = 0, deco }: Shoe = LEATHER) {
  x.save(); x.translate(a, b); x.rotate(turn);
  x.fillStyle = far ? dark : grad(0, -3 - boot, 0, 3, ...top); x.beginPath(); x.moveTo(-3.2 - boot * .06, -2.6 - boot); x.lineTo(2 + boot * .16, -2.8 - boot); x.lineTo(2.6 + boot * .06, -2.8); x.quadraticCurveTo(8.4, -1.6, 8.8, 1.2); x.lineTo(8.6, 2.2); x.lineTo(-3.6, 2.2); x.closePath(); x.fill();
  if (deco && !far) deco(); line(sole, sole === LEATHER.sole ? 1.3 : 1.7, -3.6, 2.2, 8.6, 2.2); x.restore();
}
// a, b: the middle of the head. skin: shade, tone and light.
export function face(a: number, b: number, { skin: [shade, tone, light], blink, mouth = '', hair = '#1d1416', old = false, brow = hair, beard, glasses }: Face) {
  x.save(); x.translate(a, b);
  ell(hair, -1.5, -.9, 6.7, 7.2, -.1);
  x.fillStyle = grad(-5, 6, 6, -5, shade, tone, light); x.beginPath();               // round brow, small nose, soft cheek and chin
  x.moveTo(-1.8, -7); x.quadraticCurveTo(4.8, -7.8, 6, -3); x.quadraticCurveTo(6, -1.4, 6.3, -.8); x.quadraticCurveTo(8, .6, 7.6, 1.5); x.quadraticCurveTo(7.2, 2.2, 6.3, 2.2);
  x.quadraticCurveTo(6.8, 5.2, 5.4, 6.4); x.quadraticCurveTo(3.4, 7.8, .4, 6.3); x.quadraticCurveTo(-2.2, 4.8, -3, 2.6); x.lineTo(-2.8, -2); x.closePath(); x.fill();
  ell(shade, -2.7, .7, 1.8, 2.4, -.15); ell(tone, -2.4, .6, 1, 1.5, -.15);
  ell('#e8604a40', 2.5, 2.7, 1.9, 1.3);
  if (beard) {                                    // along the jaw, thicker on the chin, with a thin moustache
    x.fillStyle = beard + '48'; x.beginPath(); x.moveTo(-3, .6); x.quadraticCurveTo(-1.6, 3.4, 1.4, 4.2); x.lineTo(6.3, 4.6); x.quadraticCurveTo(6, 6.2, 4.6, 7); x.quadraticCurveTo(0, 8, -3, 2.6); x.fill();
    x.fillStyle = beard; x.beginPath(); x.moveTo(-2, 4); x.quadraticCurveTo(.4, 6.2, 2.6, 6.1); x.quadraticCurveTo(4.6, 5.3, 6, 5.6); x.quadraticCurveTo(5.8, 7.4, 3.6, 7.7); x.quadraticCurveTo(-.2, 7.8, -2, 4); x.fill();
    x.strokeStyle = beard; x.lineWidth = .75; x.lineCap = 'round'; x.beginPath(); x.moveTo(2.6, 3.2); x.quadraticCurveTo(4, 2.2, 6.5, 2.7); x.stroke();
  }
  if (blink) { x.strokeStyle = '#3a1d18'; x.lineWidth = 1; x.beginPath(); x.moveTo(2.2, -.9); x.quadraticCurveTo(3.7, .3, 5.4, -.8); x.stroke(); }
  else { ell('#fffaf2', 4, -1, 1.75, 1.9); ell('#2a1512', 4.6, -.9, 1.15, 1.55); ell('#fff', 5, -1.6, .5); line('#3a1d18', .9, 2.1, -2.2, 3.7, -3, 5.5, -2.5); }
  line(brow, 1.1, 1.9, -4.3, 3.6, -5.2, 5.5, -4.8);
  if (mouth === 'open') { x.fillStyle = '#7a2430'; x.beginPath(); x.moveTo(3, 3.3); x.lineTo(6.5, 3.1); x.quadraticCurveTo(6, 6, 4.4, 5.8); x.quadraticCurveTo(3.2, 5.4, 3, 3.3); x.fill(); line('#fff', .8, 3.7, 3.6, 6, 3.5); }
  else if (mouth === 'oh') ell('#7a2430', 5.3, 4.1, 1, 1.3);
  else { x.strokeStyle = '#8a4038'; x.lineWidth = 1; x.beginPath(); x.moveTo(3, 3.3); x.quadraticCurveTo(4.4, 5.1, 6.3, 3.6); x.stroke(); }
  if (glasses) {                                  // a thin frame, with an arm back to the ear
    x.fillStyle = '#b9a2ff3a'; x.beginPath(); x.roundRect(1.7, -2.9, 4.7, 3.9, .9); x.fill();
    for (const [c, w] of [['#5a4640', .95], [glasses, .6]] as const) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.roundRect(1.7, -2.9, 4.7, 3.9, .9); x.moveTo(1.7, -1.9); x.lineTo(-2.7, -1.1); x.moveTo(6.4, -1.9); x.lineTo(7.4, -1.6); x.stroke(); }
    line('#ffffff90', .5, 2.7, .1, 3.8, -1.9);
  }
  if (old) { x.strokeStyle = '#8a5a3c88'; x.lineWidth = .6; x.beginPath(); x.moveTo(1.4, .8); x.lineTo(3, 1.4); x.moveTo(1.4, -6); x.lineTo(4, -5.9); x.moveTo(2.2, 2.4); x.lineTo(2.6, 4.4); x.stroke(); }
  x.restore();
}
export function topi(a: number, b: number, [shade, tone, light]: Colours, pattern?: boolean) {
  x.save(); x.translate(a, b);
  x.fillStyle = grad(-7, 0, 7, 0, shade, tone, light); x.beginPath(); x.moveTo(-7.6, -4.4); x.quadraticCurveTo(-8, -9.6, -5.4, -11.4); x.quadraticCurveTo(0, -14.4, 4, -12.6); x.quadraticCurveTo(6.8, -10.6, 6.4, -5.2); x.quadraticCurveTo(0, -7, -7.6, -4.4); x.fill();
  if (pattern) for (const [q, r, c] of [[-4.6, -8.4, '#fbeed0'], [-1, -9.6, '#ffb21e'], [2.8, -9.2, '#fbeed0'], [-2.8, -11, '#26406e'], [1.4, -11.6, '#26406e'], [4.8, -8, '#ffb21e']] as const) poly(c, q - 1.3, r, q, r - 1.6, q + 1.3, r, q, r + 1.6);
  line(shade, 1, -7.4, -5, 0, -7.2, 6.2, -5.6); x.restore();
}

const TAU = Math.PI * 2, { sin, cos } = Math;
export function blob(c: Fill, ...p: number[]) {                  // a smooth closed shape that is pulled towards each point
  const n = p.length; x.fillStyle = c; x.beginPath(); x.moveTo((p[n - 2] + p[0]) / 2, (p[n - 1] + p[1]) / 2);
  for (let i = 0; i < n; i += 2) x.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[(i + 2) % n]) / 2, (p[i + 1] + p[(i + 3) % n]) / 2);
  x.fill();
}
export function hairs(c: Fill, w: number, ...p: number[]) {              // short separate strokes, four numbers each, drawn all at once
  if (view.plain) return;
  x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); for (let i = 0; i < p.length; i += 4) { x.moveTo(p[i], p[i + 1]); x.lineTo(p[i + 2], p[i + 3]); } x.stroke();
}
export function curve(c: Fill, w: number, a: number, b: number, ...p: number[]) { x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(a, b); if (p.length > 4) x.bezierCurveTo(...(p as [number, number, number, number, number, number])); else x.quadraticCurveTo(...(p as [number, number, number, number])); x.stroke(); }
export function eye(a: number, b: number, r: number, { c = '#fff', cross, blink, brow, ink = '#1a0d14' }: Eye = {}) {   // looks ahead; a brow makes it cross
  if (cross) { x.strokeStyle = cross; x.lineWidth = r * .62; x.lineCap = 'round'; x.beginPath(); x.moveTo(a - r * .8, b - r * .8); x.lineTo(a + r * .8, b + r * .8); x.moveTo(a + r * .8, b - r * .8); x.lineTo(a - r * .8, b + r * .8); return x.stroke(); }
  if (blink) return curve(ink, r * .5, a - r, b, a, b + r * .7, a + r, b);
  ell(c, a, b, r, r * 1.04); ell(ink, a + r * .28, b + r * .06, r * .56, r * .68); ell('#fff', a + r * .5, b - r * .32, r * .22);
  if (brow) line(brow, r * .7, a - r * 1.2, b - r * 1.6, a + r * 1.2, b - r * .9);
}
export function stars(a: number, b: number, w: number, r = 3.4, n = 3) {   // little marigold stars that circle a dizzy head
  const t = game.clock; x.fillStyle = '#ffb21e'; x.beginPath();
  for (let i = 0; i < n; i++) { const u = t * 5 + i * TAU / n, p = a + cos(u) * w, q = b + sin(u) * w * .27, s = r * (1.1 + sin(u) * .25); for (let k = 0; k < 10; k++) { const v = k / 10 * TAU + t, z = k % 2 ? s * .6 : s * 1.25; if (k) x.lineTo(p + cos(v) * z, q + sin(v) * z); else x.moveTo(p + cos(v) * z, q + sin(v) * z); } x.closePath(); }
  x.fill();
}
// lit() for boxes of any size: also wipes a strip past the edge, where a bigger sprite drawn before would show through as a faint line.
export const shaded = (a: number, b: number, w: number, h: number, paint: Paint) => lit(a, b, w, h, () => { if (!view.plain) { x.clearRect(a + w - 1, b, 6, h + 6); x.clearRect(a, b + h - 1, w + 6, 6); } paint(); });
