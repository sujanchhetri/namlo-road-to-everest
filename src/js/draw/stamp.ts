// Things that hold still are painted once, at the size of the screen's own pixels, and then used as pictures.
import type { Box4, Ctx, Paint, Picture } from '../types.ts';
import { game } from '../state.ts';
import { x, view, onto, rnd } from './canvas.ts';
const { ceil, floor, round, min, max, sqrt } = Math;
type Sprite = { c: Picture; k: number; ox: number; oy: number };                 // a picture, its scale, and where its corner is
type Shade = { shade?: number; grain?: number; side?: number };
const shelf = new Map<string, Sprite>(), MOST = 9e6, BIG = 1.3e6;      // pixels kept in all, and in one picture
let used = 0, sharp = 0;
const canvas = (w: number, h: number) => Object.assign(document.createElement('canvas'), { width: w, height: h });

const WEST: Record<string, number> = { mustang: 1, rara: 1, everest: 1 };
export const sunny = () => (WEST[game.level?.data.look.backdrop] ? -1 : 1);     // the side the light comes from: -1 left, 1 right

let grit: Picture | undefined;
function grain(c: Ctx) {                              // specks that keep a flat colour from looking like plastic
  if (!grit) { const g = canvas(128, 128), k = g.getContext('2d')!; for (let i = 0; i < 5200; i++) { k.fillStyle = i % 2 ? `rgba(255,244,220,${rnd(i) * .13})` : `rgba(26,10,30,${rnd(i) * .17})`; k.fillRect(floor(rnd(i + .3) * 128), floor(rnd(i + .6) * 128), 1 + i % 3, 1); } grit = g; }
  return c.createPattern(grit!, 'repeat')!;
}
// The picture for a key. box: [left, top, width, height] around the origin, in the sprite's own units. o.shade: how strong the light and dark sides are, o.grain: 0 for none.
export function sprite(key: string, box: Box4, paint: Paint, s = 1, { shade = .3, grain: rough = 1, side = sunny() }: Shade = {}): Sprite {
  const base = view.dpr * view.K; if (base !== sharp) { shelf.clear(); used = 0; sharp = base; }
  const name = `${key}|${s}|${side}|${game.level?.data.look.backdrop}`; let p = shelf.get(name);
  if (p) { shelf.delete(name); shelf.set(name, p); return p; }                   // the ones used last stay longest
  const [l, t, w, h] = box, k = min(base * s, sqrt(BIG / (w * h))), ox = floor(l * k), oy = floor(t * k), c = canvas(max(1, ceil((l + w) * k) - ox), max(1, ceil((t + h) * k) - oy)), g = c.getContext('2d')!;
  g.setTransform(k, 0, 0, k, -ox, -oy); onto(g, paint);
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-atop'; g.setTransform(1, 0, 0, 1, 0, 0);
  if (shade) {
    const a = side < 0 ? c.width : 0, e = g.createLinearGradient(a, c.height, c.width - a, 0);
    e.addColorStop(0, `rgba(34,14,48,${shade * 1.15})`); e.addColorStop(.5, 'rgba(34,14,48,0)'); e.addColorStop(.6, 'rgba(255,240,206,0)'); e.addColorStop(1, `rgba(255,240,206,${shade * .8})`); g.fillStyle = e; g.fillRect(0, 0, c.width, c.height);
  }
  if (rough) { g.globalAlpha = rough; g.fillStyle = grain(g); g.fillRect(0, 0, c.width, c.height); }
  p = { c, k, ox, oy }; shelf.set(name, p); used += c.width * c.height;
  for (const [n, q] of shelf) { if (used <= MOST || q === p) break; shelf.delete(n); used -= q.c.width * q.c.height; }
  return p;
}
export function stamp(key: string, a: number, b: number, s: number, box: Box4, paint: Paint, o?: Shade) {
  const p = sprite(key, box, paint, s, o), z = view.dpr * view.K, q = p.k / s;      // q: picture pixels to one of the world's
  x.drawImage(p.c, round(a * z) / z + p.ox / q, round(b * z) / z + p.oy / q, p.c.width / q, p.c.height / q);
}
export function sway(key: string, a: number, b: number, s: number, box: Box4, paint: Paint, lean: number, o?: Shade) {                           // the same, leaning from its foot
  x.save(); x.translate(a, b); x.transform(1, 0, -lean, 1, 0, 0); stamp(key, 0, 0, s, box, paint, o); x.restore();
}
// A strip that repeats sideways every `w`, laid from l to r with its origin on height y.
export function strip(p: Sprite, w: number, l: number, r: number, y: number) {
  for (let n = floor(l / w); n * w < r; n++) { const a = max(l, n * w), e = min(r, n * w + w + .7), h = p.c.height / p.k; if (e - a > .1) x.drawImage(p.c, (a - n * w) * p.k, 0, (e - a) * p.k, p.c.height, a, y + p.oy / p.k, e - a, h); }
}
// A pattern that repeats both ways, held in place in the world.
const walls = new Map<string, CanvasPattern>(); let fine = 0;
export function wall(name: string, w: number, h: number, paint: Paint, rough = 1) {
  const key = `${name}|${game.level?.data.look.backdrop}`;                       // two worlds may use the same name
  const z = min(view.dpr * view.K, 2); if (z !== fine) { walls.clear(); fine = z; }      // the screen's own pixels, which fill fastest, unless they are very small
  if (!walls.has(key)) {
    const c = canvas(round(w * z), round(h * z)), g = c.getContext('2d')!; g.scale(c.width / w, c.height / h); onto(g, paint); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = rough; if (rough) { g.fillStyle = grain(g); g.fillRect(0, 0, c.width, c.height); }
    const p = g.createPattern(c, 'repeat')!; p.setTransform(new DOMMatrix().scale(1 / z)); if (walls.size > 5) walls.delete(walls.keys().next().value!); walls.set(key, p);
  }
  return walls.get(key)!;
}
export const blot = () => sprite('blot', [-32, -8, 64, 16], () => { const g = x.createRadialGradient(0, 0, 0, 0, 0, 32); g.addColorStop(0, 'rgba(20,8,28,.62)'); g.addColorStop(.5, 'rgba(20,8,28,.4)'); g.addColorStop(1, 'rgba(20,8,28,0)'); x.scale(1, .25); x.fillStyle = g; x.fillRect(-32, -32, 64, 64); }, 1, { shade: 0, grain: 0, side: 1 });
export function shadow(a: number, b: number, w: number, h = 9) { const p = blot(); x.drawImage(p.c, a - w / 2, b - h / 2, w, h); }   // where a thing touches the ground
export const halo = (a: number, b: number, r: number, k = 1) => {          // soft lamp light
  const p = sprite('halo', [-32, -32, 64, 64], () => { const g = x.createRadialGradient(0, 0, 0, 0, 0, 32); g.addColorStop(0, 'rgba(255,212,120,.5)'); g.addColorStop(.4, 'rgba(255,200,100,.22)'); g.addColorStop(1, 'rgba(255,190,90,0)'); x.fillStyle = g; x.fillRect(-32, -32, 64, 64); }, 1, { shade: 0, grain: 0, side: 1 });
  x.globalAlpha = k; x.drawImage(p.c, a - r, b - r, r * 2, r * 2); x.globalAlpha = 1;
};
