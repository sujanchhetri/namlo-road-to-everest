// Rain, night, hail and whiteouts, drawn over the world. Darkness is a small picture with soft holes for the lights, so it stays quick on phones.
import type { Fill, Foe, Look, Picture, Platform } from '../types.ts';
import { T, TAU, clamp, calm, coarse } from '../config.ts';
import { game } from '../state.ts';
import { x, view, rect, ell, rnd } from './canvas.ts';
import { disc } from './backdrops/lumbini.ts';
type Weathered = Look & { dark?: { r: number; a: number; tint?: string; sky?: boolean } };
type Light = [x: number, y: number, reach: number, strength?: number];
const { sin, floor, max, min } = Math;
const pic = (w: number, h: number) => Object.assign(document.createElement('canvas'), { width: w, height: h });

const SMALL = 5;                                 // the darkness is drawn this many times smaller
let veil: Picture | undefined, glow: Picture | undefined;
const spot = () => glow ??= (() => { const c = pic(128, 128), g = c.getContext('2d')!, r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, '#fff'); r.addColorStop(.42, '#ffffffd8'); r.addColorStop(.75, '#ffffff50'); r.addColorStop(1, '#fff0'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return c; })();
function cover(colour: Fill, alpha: number, lights: Light[]) {          // lights: [x, y, radius, strength] in the world
  const { W, H } = view, { cam } = game, w = Math.ceil(W / SMALL), h = Math.ceil(H / SMALL);
  veil ??= pic(1, 1); if (veil.width !== w || veil.height !== h) { veil.width = w; veil.height = h; }
  const g = veil.getContext('2d')!; g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, w, h); g.fillStyle = colour; g.globalAlpha = alpha; g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'destination-out';
  for (const [a, b, r, k = 1] of lights) { const q = (a - cam.x) / SMALL, v = (b - cam.y) / SMALL, s = r / SMALL; if (q < -s || q > w + s || v < -s || v > h + s) continue; g.globalAlpha = k; g.drawImage(spot(), q - s, v - s, s * 2, s * 2); }
  x.drawImage(veil, cam.x, cam.y, w * SMALL, h * SMALL);
}
export const LAMPS: Record<string, number[]> = { torch: [0, -58, 150], butter: [0, -26, 120], fireflies: [0, -10, 95], hut: [52, -30, 90] };       // scenery that gives light: offset and reach

Object.assign(LAMPS, { hanglamp: [0, 26, 215], cabin: [54, -40, 130] });
export function behind() {                       // straight after the backdrop: turns day into night, or into a storm
  const { W, H } = view, l = game.level.data.look as Weathered, t = game.clock;
  if (l.rain) rect('#3b4c5ecc', 0, 0, W, H);
  if (l.gloom) rect('#4a566c66', 0, 0, W, H);
  if (l.dark && !l.cave && !l.dark.sky) {   // sky: the backdrop is a night already
    rect(l.dark.tint ?? '#0a1236d4', 0, 0, W, H);
    for (let i = 0; i < 60; i++) { x.globalAlpha = .3 + .6 * sin(t * 1.1 + i * 2) ** 2; ell('#fffbe8', rnd(i) * W, rnd(i + 90) * H * .46, .6 + rnd(i + 9)); }
    x.globalAlpha = .16; ell('#dfe6ff', W * .74, H * .2, 58); x.globalAlpha = 1; ell('#f4f1de', W * .74, H * .2, 23); ell('#dcd8c4', W * .74 - 6, H * .2 - 4, 5); ell('#dcd8c4', W * .74 + 8, H * .2 + 6, 4);
  }
}
function rain() {
  const { W, H } = view, { cam, clock: t } = game, n = coarse || view.plain ? 60 : 110;
  x.strokeStyle = '#d6e6ee'; x.lineWidth = 1.5; x.globalAlpha = .5; x.beginPath();
  for (let i = 0; i < n; i++) { const v = 620 + rnd(i) * 320, q = (((rnd(i + 5) * (W + 200) - t * 150 - cam.x) % (W + 200)) + W + 200) % (W + 200) - 60, y = (((rnd(i + 11) * (H + 60) + t * v - cam.y) % (H + 60)) + H + 60) % (H + 60) - 40; x.moveTo(cam.x + q, cam.y + y); x.lineTo(cam.x + q - 6, cam.y + y + 21); }
  x.stroke(); x.globalAlpha = .55;
  for (const s of game.level.solids) if (s.x < cam.x + W && s.x + s.w > cam.x) for (let i = 0; i < min(14, s.w / 50); i++) { const k = (t * 2.4 + rnd(i + s.x)) % 1, q = s.x + rnd(i + s.x + floor(t * 2.4 + rnd(i + s.x))) * s.w; ell('#e8f2f6', q, s.y - k * 7, 2.4 * (1 - k), 1.5 * (1 - k)); }
  x.globalAlpha = 1;
  if (!calm) { const k = t % 11; if (k < .5) rect(`rgba(230,238,255,${.32 * (1 - k / .5)})`, cam.x, cam.y, W, H); }           // one soft flash, far away
}
function hail(k: number) {
  const { W, H } = view, { cam, clock: t } = game;
  if (k < .02) return;
  rect(`rgba(22,28,58,${.5 * k})`, cam.x, cam.y, W, H);
  if (k < .5) return;
  const L = game.level, roofs = [...L.ledges, ...L.blocks.filter(b => !b.gone)], n = coarse || view.plain ? 70 : 120; x.fillStyle = '#f6fbff'; x.beginPath();
  for (let i = 0; i < n; i++) {
    const q = cam.x + (((rnd(i + 5) * (W + 80) - t * 90 - cam.x) % (W + 80)) + W + 80) % (W + 80) - 40, y = cam.y + (((rnd(i + 11) * (H + 60) + t * (760 + rnd(i) * 240) - cam.y) % (H + 60)) + H + 60) % (H + 60) - 30;
    if (roofs.some(s => q > s.x && q < s.x + s.w && y > s.y && y < s.y + ((s as Platform).legs ?? 120))) continue;                       // dry under a roof
    const r = 2.2 + rnd(i + 3) * 2; x.moveTo(q + r, y); x.arc(q, y, r, 0, TAU);
  }
  x.fill();
}
export function weather() {                      // over everything but the words
  const d = game.level.data, l = d.look as Weathered, p = game.p, t = game.clock, px = p.x + 11, py = p.y + 14;
  if (l.rain) rain();
  if (d.hail) hail(game.sky);
  if (d.whiteout && game.sky > .02) {
    const { W, H } = view, { cam } = game, k = clamp(game.sky, 0, 1), r = 560 - 400 * k;
    rect(`rgba(214,224,238,${.5 * k})`, cam.x, cam.y, W, H);
    cover('#e6eef6', .96 * k, [[px, py, r], [px + p.f * 60, py, r * .8]]);
    x.strokeStyle = '#ffffff'; x.lineWidth = 2.4; x.globalAlpha = .8 * k; x.beginPath();
    for (let i = 0; i < 60; i++) { const q = cam.x + W - (((rnd(i) * (W + 120) + t * (700 + rnd(i + 4) * 400) + cam.x) % (W + 120)) + W + 120) % (W + 120) + 60, y = cam.y + rnd(i + 20) * H + sin(t * 3 + i) * 12; x.moveTo(q, y); x.lineTo(q + 26 + rnd(i) * 26, y - 3); }
    x.stroke(); x.globalAlpha = 1;
  }
  if (l.dark) {
    const f = 1 + sin(t * 11) * .012 + sin(t * 7.3) * .014, lights: Light[] = [[px, py, l.dark.r * f], [px + p.f * 70, py + 6, l.dark.r * .8 * f]];
    for (const [kind, a, g, s = 1] of d.scenery) if (LAMPS[kind]) { const [q, y, r] = LAMPS[kind]; lights.push([a * T + q * s, g * T + y * s, r * s * (1 + sin(t * 9 + a) * .03)]); }
    game.level.camps.forEach((c, i) => { if (i <= game.camp) lights.push([c.x + 10, c.y - 40, 130]); });
    for (const w of game.level.wheels) lights.push([w.x, w.y - 40, w.t > 0 ? 120 : 70]);
    if (l.light === 'moon') { const [a, b] = disc(); lights.push([game.cam.x + a, game.cam.y + b, 105]); }
    for (const l of game.level.lamps) lights.push([l.x, l.y - 34, l.t > 0 ? 170 : 46, l.t > 0 ? 1 : .7]);
    for (const i of game.items) if (i.on) lights.push([i.x, i.y, i.k === 'gold' ? 30 : i.k === 'lost' ? 70 : 48, .8]);
    for (const h of game.level.rings) lights.push([h.x, h.y, 46, .85]);
    for (const q of game.level.lanterns) if (q.on) lights.push([q.x, q.y - 48, 165 + sin(t * 8 + q.x) * 4]);
    if (game.boss?.on) lights.push([game.boss.x + game.boss.w / 2, game.boss.y + 20, 150]);
    for (const q of game.foes) if (q.on && q.kind === 'bagh' && q.s !== 'graze') lights.push([q.x + 32, q.y + 14, 90]);
    cover(l.cave ? '#1a0c1c' : '#050a22', l.dark.a, lights);
    for (const q of game.foes) if (q.on && !q.out) eyes(q);
  }
}
function eyes(f: Foe) {                               // what looks back at you from the dark
  const t = game.clock, blink = (t * .9 + f.a * .1) % 3.2 < .13; if (blink) return;
  if (f.kind === 'bagh') { const a = f.x + 32 + f.d * 25, b = f.y + 7, r = f.s === 'graze' ? 2.6 : 3.6; for (const o of [-4.5, 4.5]) { ell('#ffd24a30', a + o, b, r * 3); ell('#ffe066', a + o, b, r, r * .8); ell('#1a0d14', a + o, b, .9, r * .8); } }
  else if (f.kind === 'croc' && f.s === 'graze') for (const o of [10, 24]) ell('#ffcf4a', f.x + o, game.level.water, 1.9);
  else if (f.kind === 'bat') for (const o of [-2, 2]) ell('#ffb06a', f.x + 13 + o + f.d * 6, f.y + 8, 1.3);
}
