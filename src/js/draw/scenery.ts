// Ground, buildings, checkpoints, boats, bridge and pickups.
import type { Boat, Bridge, Fill, Item, Look, Platform, Pt, Solid } from '../types.ts';
import { T, TAU, calm } from '../config.ts';
import { game } from '../state.ts';
import { bridgeY } from '../world.ts';
import { reach } from '../player.ts';
import { x, view, poly, rect, ell, rr, line, rnd, grad } from './canvas.ts';
import { stamp, sway, sprite, strip, wall, shadow, halo, sunny } from './stamp.ts';
import { post, lash, plank, stones, tuft, rope, tiles } from './timber.ts';
import { flagpole } from './flag.ts';
import { earth, crown, leaves } from './nature.ts';
import { paving } from './city.ts';
import { little } from './little.ts';
import { strata } from './mustang.ts';
import { warm } from './warm.ts';
const { sin, abs } = Math;

type Facts = { l: number; r: number; end: number; feet: [middle: number, width: number][] };
type Ground = Omit<Solid, 'slick'> & { f?: Facts };
const SNOWY = (c: string) => parseInt(c.slice(1, 3), 16) > 0xe8;           // white grass is snow
// Which parts of a block of ground are in the open, and what stands on it. Worked out once.
const FOOT: Record<string, number[]> = { house: [-4, 100], tree: [-15, 15], pagoda: [-122, 122], hut: [-2, 106], simal: [-15, 17], sal: [-14, 14], machan: [-58, 58], reeds: [-38, 38], temple: [-110, 110], shikhara: [-46, 46], swayambhu: [-102, 102], chaitya: [-22, 22], lamps: [-4, 100], stall: [-10, 72], dharahara: [-94, 94],
  loHouse: [0, 112], chorten: [-44, 44], mani: [-2, 152], poplar: [-9, 9], darchog: [-16, 18], gompa: [-108, 108], gate: [-64, 64], crag: [-64, 64], tent: [-46, 46], cairn: [-26, 26], cairnTall: [-28, 28], tea: [-36, 36], rhodo: [-13, 13], bamboo: [-32, 32], stalk: [-9, 9], pylon: [-32, 32], antu: [-34, 132], cabin: [-4, 116], temple2: [-52, 52], pine: [-16, 16], torch: [-7, 7], butter: [-28, 28], caves: [-190, 184] };
Object.assign(FOOT, { windsock: [-10, 10], spread: [-66, 74], skytower: [-52, 52], canoe: [-52, 52], cloths: [-42, 44], brass: [-32, 32], spices: [-42, 42], sacks: [-42, 42], thorn: [-16, 16], blacktent: [-58, 58] });
Object.assign(FOOT, { pipal: [-84, 88], mango: [-15, 16], palm: [-11, 12], haystack: [-36, 36], scarecrow: [-6, 6], parked: [-34, 34], jars: [-40, 44], votive: [-56, 56], oldwall: [-78, 78], pier: [-23, 23], wellring: [-44, 44], digsite: [-72, 70], mayadevi: [-130, 130], ashoka: [-46, 46], shanti: [-132, 132], garland: [-60, 60], reedhut: [-46, 46] });
Object.assign(FOOT, { mango2: [-17, 17], palm2: [-9, 9], banana: [-14, 14], haystack2: [-32, 32], pump: [-22, 22], station: [0, 200], sweets: [-10, 104], bangles: [-10, 90], bigtent: [-78, 78], signal: [-6, 6], arch: [-90, 90], muralwall: [-120, 120] });   // Janakpur
export function facts(s: Ground): Facts {
  if (s.f) return s.f;
  const L = game.level, d = L.data, f: Facts = s.f = { l: 1e9, r: 1e9, end: s.y + s.h, feet: [] };
  for (const o of L.ground) if (o !== s) {
    if (o.x < s.x - 1 && o.x + o.w >= s.x - 1) f.l = Math.min(f.l, o.y); if (o.x <= s.x + s.w + 1 && o.x + o.w > s.x + s.w + 1) f.r = Math.min(f.r, o.y);
    if (!o.style && !s.style && o.y > s.y && o.x <= s.x + 1 && o.x + o.w >= s.x + s.w - 1) f.end = Math.min(f.end, o.y + 3);      // a step that stands on wider ground
  }
  const put = (a: number, y: number, l: number, r: number) => { if (Math.abs(y - s.y) < 5 && a > s.x - 4 && a < s.x + s.w + 4) f.feet.push([a + (l + r) / 2, (r - l) * 1.16 + 6]); };
  for (const [k, a, g, z = 1] of d.scenery) if (FOOT[k]) put(a * T, g * T, FOOT[k][0] * (k === 'pylon' ? 1 : z), FOOT[k][1] * (k === 'pylon' ? 1 : z));
  for (const c of L.camps) put(c.x, c.y, -48, 56); for (const l of L.ledges) if (!l.style || l.style === 'shed') for (const o of [8, l.w - 8]) put(l.x + o, l.y + l.legs!, -8, 8);
  for (const [a, g] of d.poles ?? []) put(a * T, g * T, -8, 8); if (d.cable && !d.cable.trees) for (const a of [d.cable.x1, d.cable.x2]) put(a * T, d.cable.ground * T, -12, 12);
  for (const o of L.ground) if (o !== s && Math.abs(o.y + 0 - s.y) > 5 && o.y < s.y && o.x > s.x + 1 && o.x + o.w < s.x + s.w - 1) f.feet.push([o.x + o.w / 2, o.w + 26]);
  for (const q of f.feet) { const l = Math.max(s.x - 4, q[0] - q[1] / 2), r = Math.min(s.x + s.w + 4, q[0] + q[1] / 2); q[0] = (l + r) / 2; q[1] = r - l; }
  return f;
}
export function feet(s: Ground, dy = 3) { for (const [a, w] of facts(s).feet) if (a + w > game.cam.x && a - w < game.cam.x + view.W) shadow(a, s.y + dy, w, 11); }

const EDGE = 240;                                // the open side of a cliff: light or shade, roots, stones that stick out, moss
const edge = (look: Look, side: number, lit: boolean) => sprite(`edge${look.ground}${look.grass[0]}${side}${lit}`, [-5, 0, 27, EDGE + 1], () => {
  const [, a, b, c, d] = look.ground, [g1, g2] = look.grass, snow = SNOWY(g2); x.scale(side, 1); if (side < 0) x.translate(-17, 0);       // drawn for a left side, turned for a right one
  x.save(); x.beginPath(); x.rect(0, 0, 24, EDGE + 1); x.clip(); rect(lit ? grad(0, 0, 22, 0, '#ffe8c08c', '#ffe8c038', '#ffe8c000') : grad(0, 0, 22, 0, '#140a1ab0', '#140a1a50', '#140a1a00'), 0, 0, 22, EDGE + 1); x.restore();
  const bite = (y: number, h: number, o: number, c: Fill) => { x.fillStyle = c; x.beginPath(); x.moveTo(7, y); x.lineTo(1, y); x.quadraticCurveTo(-o, y + h * .15, -o, y + h * .5); x.quadraticCurveTo(-o * .8, y + h, 1, y + h); x.lineTo(6, y + h * .9); x.fill(); };
  if (!look.paved && !look.strata) for (let i = 0; i < 6; i++) { const y = 6 + i * 40 + rnd(i) * 14, h = 9 + rnd(i + 4) * 15, o = 1 + rnd(i + 2) * 1.4, k = [a, d][i % 2]; bite(y + 1.6, h, o + .4, '#140a1a80'); bite(y, h - 1, o, k); bite(y, h, o + .2, '#140a1a48'); if (lit) bite(y + .6, h * .34, o * .8, '#fff0d048'); }   // rough rock standing out a little
  x.lineCap = 'round'; if (!look.strata && !look.paved) for (let i = 0; i < 4; i++) { const y = 24 + i * 58 + rnd(i + 8) * 20; for (const [c, w] of [['#2a1820', 2.4], ['#7a5640', 1.1]] as const) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(12, y - 3); x.quadraticCurveTo(-1, y, 0, y + 10); x.quadraticCurveTo(0, y + 18, 3, y + 24 + rnd(i) * 8); x.stroke(); } }
  if (!look.strata && !look.paved) for (let i = 0; i < 4; i++) { const y = 8 + i * 62 + rnd(i + 20) * 24; if (snow) { ell('#dfeaf4', 1.4, y, 4.4, 2.2); continue; } for (let k = 0; k < 6; k++) { x.strokeStyle = k % 2 ? g1 : g2; x.lineWidth = 1.5; x.beginPath(); x.moveTo(4 - k * .5, y); x.quadraticCurveTo(-1 - k * .3, y + 2, -1.6 + k * .5, y + 7 + rnd(i * 7 + k) * 6); x.stroke(); } }
}, 1, { shade: 0, side: 1 });
function sides(s: Ground, b: number) {
  const f = facts(s), look = game.level.data.look, sun = sunny(), { cam } = game;
  for (const d of [-1, 1]) {
    const at = d < 0 ? s.x : s.x + s.w, to = Math.min(b, d < 0 ? f.l : f.r), from = s.y + 13; if (to <= from || at < cam.x - 24 || at > cam.x + view.W + 24) continue;
    const p = edge(look, -d, d === sun), q = -d > 0 ? at : at - 17;
    for (let y = from; y < to; y += EDGE) { const h = Math.min(EDGE, to - y); if (y + h > cam.y) x.drawImage(p.c, 0, 0, p.c.width, h * p.k, q + p.ox / p.k, y, p.c.width / p.k, h); }
  }
}
const sink = (s: { x: number; w: number; y: number }, b: number) => { const t = s.y + 60; if (b <= t) return; x.fillStyle = grad(0, t, 0, s.y + 340, '#140a1a00', '#140a1aa8'); x.fillRect(s.x, t, s.w, b - t); };   // darker further down
const brickwork = ([mortar, ...tone]: string[]) => wall('brick' + mortar, 312, 208, () => {     // thin Newar bricks, no two quite alike
  rect(mortar, 0, 0, 312, 208);
  for (let r = 0; r < 16; r++) for (let i = -1; i < 12; i++) for (const o of i < 0 ? [0, 312] : [0]) { const q = i * 26 + r % 2 * 13 + o, n = rnd((i < 0 ? 11 : i) * 7 + r * 13), w = 24.4 - n, y = r * 13; if (q < -13 && !o && !(r % 2)) continue;
    rr(tone[Math.floor(rnd(i + 1 + r * 29) * 4)], q, y, w, 11.2, 1.8); rect('#ffd8a83c', q + 1.5, y + .4, w - 3, 1.5); rect('#1c0a1c44', q + 1, y + 9, w - 2, 2.2); if (n > .8) ell('#2a101c30', q + 7 + n * 6, y + 5.5, 4, 2.4); if (n < .1) rect('#4f6a3a66', q, y + 8, w, 3.2); }
});
export function rock(s: Ground) {                        // earth and stone, rock layers or brick, without the grass
  const { W, H } = view, { cam } = game, L = game.level.data.look, f = s.f ?? { end: 1e9 }, b = Math.min(cam.y + H + 4, s.y + s.h, f.end), l = Math.max(s.x, cam.x - 8), r = Math.min(s.x + s.w, cam.x + W + 8);
  if (b <= s.y || r <= l) return;
  if (L.strata) strata(s, l, r, b); else { x.fillStyle = L.paved ? brickwork(L.ground) : earth(x, L.ground); x.fillRect(l, s.y, r - l, b - s.y); }
  sink({ x: l, w: r - l, y: s.y }, b); if (s.f) sides(s, b);
}
const TURF = 320, wrap = (i: number) => rnd(((i % TURF) + TURF) % TURF);
const turf = (look: Look) => sprite('turf' + look.grass, [0, -3, TURF + 2, 48], () => { // the top of the ground: turf or snow hanging over its own shadow, with small things growing in it
  const [dark, light, blade] = look.grass, snow = SNOWY(light), W = TURF + 2;
  const fringe = (c: Fill, y: number, k: number, each: number) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, 0); for (let i = 0; i <= TURF + each; i += each) x.lineTo(i, y + wrap(i) * k); x.lineTo(TURF + each, 0); x.fill(); };
  const drape = (c: Fill, y: number, k: number) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, 0); for (let i = 0; i <= W; i += 2) { const a = i / TURF * Math.PI * 2; x.lineTo(i, y + sin(a * 5) * k + sin(a * 13 + 1) * k * .5 + sin(a * 29) * k * .2); } x.lineTo(W, 0); x.fill(); };
  if (snow) {
    drape('#140a1a50', 25, 5); drape('#8fabc6', 20, 5); drape('#c6d9e9', 17, 5); drape('#eaf2f9', 12, 4); drape('#ffffff', 6, 2);
    for (let i = 0; i < 16; i++) ell('#ffffffd0', wrap(i) * 300 + 8, 10 + wrap(i + 40) * 5, 8 + wrap(i + 9) * 8, 1.6); for (let i = 0; i < 26; i++) ell('#ffffff', wrap(i + 70) * TURF, 4 + wrap(i + 90) * 11, .8);
    return;
  }
  fringe('#140a1a30', 21, 12, 8); fringe('#140a1a66', 17, 9, 7); fringe(dark, 11, 10, 5);
  x.strokeStyle = dark; x.lineWidth = 2.2; x.lineCap = 'round'; x.beginPath(); for (let i = 3; i < TURF; i += 6) { x.moveTo(i, 12); x.quadraticCurveTo(i + 1, 17, i + wrap(i + 5) * 4 - 2, 18 + wrap(i + 8) * 9); } x.stroke();   // roots and hanging blades
  rect(grad(0, -1, 0, 20, light, dark, dark + '00'), 0, 0, W, 20);
  for (let i = 0; i < 60; i++) { const a = wrap(i * 5) * TURF, y = 5 + wrap(i * 3 + 1) * 10; ell(i % 3 ? light + '66' : blade + '77', a, y, 4 + wrap(i) * 5, 1.5); }
  for (let i = 0; i < 9; i++) { const a = 12 + i * 34 + wrap(i + 11) * 16, r = 2.4 + wrap(i + 3) * 2.6; ell('#140a1a50', a, 9.6, r + 1, r * .6); ell(look.ground[1 + i % 4], a, 8, r, r * .66); ell('#fff2dc80', a - r * .2, 7.4 - r * .2, r * .5, r * .24); }   // pebbles
  if (!look.strata) for (let i = 0; i < 12; i++) { const a = 9 + i * 26 + wrap(i + 31) * 14, y = 4 + wrap(i + 60) * 7; for (let k = 0; k < 4; k++) ell(i % 3 ? '#fbf6ea' : '#d9b6e4', a + Math.cos(k * 1.57) * 1.4, y + sin(k * 1.57) * 1.2, 1.1); ell('#e8c84a', a, y, .8); }   // small white flowers
}, 1, { shade: 0, grain: .6, side: 1 });
const SEG = 40, tussock = (look: Look, n: number) => sprite(`blades${look.grass}${n}`, [-8, -20, SEG + 16, 26], () => {
  const [dark, light, blade] = look.grass, snow = SNOWY(light); x.lineCap = 'round';
  for (const [c, w, gap, tall, k] of snow ? [['#8a94a0', 1.3, 11, 9, 1], [light, 1.7, 9, 6, 3]] as const : [[dark, 2.4, 3.6, 10, 0], [light, 1.8, 3.4, 8, 1], [blade, 1.2, 6, 12, 2]] as const) {
    x.strokeStyle = c; x.lineWidth = w; x.beginPath(); for (let i = 0; i < SEG; i += gap) { const a = i + rnd(i + k * 50 + n * 13) * gap, h = 2 + rnd(i * 1.3 + k + n * 7) * tall, v = (rnd(i + k + n) - .5) * 7; if (snow && rnd(i + n * 5 + k) < .5) continue; x.moveTo(a, 3); x.quadraticCurveTo(a, -h * .5, a + v, -h); } x.stroke();
  }
}, 1, { shade: 0, grain: 0, side: 1 });
const lap = (look: Look, side: number) => sprite(`lap${look.grass}${side}`, [-7, -2, 26, 40], () => { // where the turf or the snow folds over an open end
  const [dark, light] = look.grass, snow = SNOWY(light); x.scale(side, 1); if (side < 0) x.translate(-12, 0);
  const fold = (c: Fill, o: number, h: number) => { x.fillStyle = c; x.beginPath(); x.moveTo(16, 0); x.lineTo(1, 0); x.quadraticCurveTo(-o, 1, -o, h * .5); x.quadraticCurveTo(-o + .5, h, 2, h * .92); x.quadraticCurveTo(7, h * .6, 16, h * .5); x.fill(); };
  if (snow) { fold('#8fabc6', 4.5, 31); fold('#c6d9e9', 4.5, 27); fold('#f4f9fd', 4, 19); return; }
  fold('#140a1a50', 3, 34); fold(dark, 3.5, 28); fold(light + '88', 3, 13); x.strokeStyle = dark; x.lineWidth = 2; x.lineCap = 'round'; x.beginPath(); for (let i = 0; i < 6; i++) { x.moveTo(i * 2.4 - 1, 14); x.quadraticCurveTo(i * 2 - 3, 24, i * 2.6 - 3, 26 + rnd(i) * 11); } x.stroke();
}, 1, { shade: 0, grain: .6, side: 1 });
export function ground(s: Ground) {
  const { W } = view, { cam, clock: t, p } = game, L = game.level.data.look, top = s.y, l = Math.max(s.x, cam.x - 20), r = Math.min(s.x + s.w, cam.x + W + 20), f = s.block ? { l: 1e9, r: 1e9, feet: [] } : facts(s);
  rock(s);
  if (L.paved) return paving(s);
  if (r <= l || top > cam.y + view.H + 24 || top < cam.y - 60) return;
  strip(turf(L), TURF, l, r, top);
  if (f.l > top + 20 && l === s.x) { const q = lap(L, 1); x.drawImage(q.c, s.x + q.ox / q.k, top + q.oy / q.k, q.c.width / q.k, q.c.height / q.k); }
  if (f.r > top + 20 && r === s.x + s.w) { const q = lap(L, -1); x.drawImage(q.c, r - 12 + q.ox / q.k, top + q.oy / q.k, q.c.width / q.k, q.c.height / q.k); }
  if (f.feet.length) feet(s);
  const push = abs(p.y + 38 - top) < 6, me = p.x + 11;                             // blades sway, and part around him
  for (let n = Math.floor(l / SEG); n * SEG < r; n++) {
    const q = tussock(L, ((n % 8) + 8) % 8), k = q.k, a0 = n * SEG, from = Math.max(a0 - 8, s.x), to = Math.min(a0 + SEG + 8, s.x + s.w), near = a0 + SEG / 2 - me, e = push && abs(near) < 34 ? Math.sign(near || 1) * (34 - abs(near)) * .02 : 0; if (to - from < 2) continue;
    x.save(); x.translate(from, top); x.transform(1, 0, -sin(t * 1.8 + n * 1.2) * .13 - e, 1 - abs(e) * .5, 0, 0); x.drawImage(q.c, (from - a0 + 8) * k, 0, (to - from) * k, q.c.height, 0, q.oy / k, to - from, q.c.height / k); x.restore();
  }
}
const puffs = (a: number, b: number, n: number, c: Fill, rate: number, rise: number, r0: number, r1: number, k: number) => { for (let i = 0; i < n; i++) { const q = (game.clock * rate + i / n) % 1; x.globalAlpha = k * (1 - q); ell(c, a + sin(q * 5 + a) * 6 + q * 16, b - q * rise, r0 + q * r1); } x.globalAlpha = 1; };
export function house(a: number, b: number, s = 1) {             // a hill house: red mud below, whitewash above, slate roof, maize drying under the eave
  puffs(a + 74 * s, b - 122 * s, 4, '#fff4e6', .25, 52 * s, 4 * s, 9 * s, .45);
  stamp('house', a, b, s, [-22, -124, 142, 126], () => {
    stones(68, -122, 13, 22, ['#8a4a3a', '#a05a44', '#74392e'], 3, 6); rect('#4a2420', 66, -124, 17, 4);
    rect(grad(0, 0, 96, 0, '#8f3524', '#b9492f', '#c8593a'), 0, -38, 96, 38); rect(grad(0, 0, 96, 0, '#dccbb8', '#fbeed6', '#fff6e2'), 0, -78, 96, 40); stones(-3, -7, 102, 7, ['#8d8288', '#a59a9c', '#74696f'], 5, 10);
    rect('#3a142040', 0, -76, 96, 13); rect('#3a142030', 0, -34, 96, 8);
    rr('#3a1c18', 36, -32, 24, 32, 2); rect('#5a2c22', 38, -30, 20, 30); rect('#7a4030', 40, -28, 7.4, 28); rect('#7a4030', 49, -28, 7.4, 28); ell('#f8c94a', 46, -14, 1.2);
    for (const i of [12, 66]) { rect('#3a1c18', i - 3, -67, 24, 3.4); rect('#5a2c22', i, -64, 18, 18); rect(grad(0, -61, 0, -49, '#fff0b0', '#ffb94a'), i + 3, -61, 12, 12); line('#5a2c22', 2, i + 9, -62, i + 9, -48); line('#5a2c22', 1.4, i + 3, -55, i + 15, -55); rect('#3a1c18', i - 3, -46, 24, 3); rect('#3a1c18', i - 1, -29, 18, 16); rect('#6b3a2c', i + 1, -27, 6.6, 12); rect('#6b3a2c', i + 8.6, -27, 6.6, 12); }
    plank(-6, -43, 108, 6); for (let i = 0; i < 9; i++) line('#5a3424', 2.4, 4 + i * 11, -38, 1 + i * 11, -33);
    for (let i = 0; i < 17; i++) { const q = 4 + i * 5.5; if (q > 34 && q < 62) continue; ell(i % 3 ? '#f0b030' : '#d98a1c', q, -72 + (i % 2) * 2, 1.9, 4.4); }
    tiles(14, 82, -112, -14, 110, -75, ['#1f1626', '#4d3a5a', '#6d5878'], 5.2); line('#7d6888', 3.4, 13, -112, 83, -112); line('#2a1a30', 2.4, -14, -74, 110, -74);
  });
}
export function trunk(h: number, w: number, c = ['#33211f', '#6b4a3c', '#94705a']) {
  const g = x.createLinearGradient(-w, 0, w, 0); c.forEach((v, i) => g.addColorStop(i / 2, v)); x.fillStyle = g; x.beginPath(); x.moveTo(-w * 2, 1); x.quadraticCurveTo(-w * .8, -h * .1, -w * .6, -h); x.lineTo(w * .6, -h); x.quadraticCurveTo(w * .8, -h * .1, w * 2.1, 1); x.quadraticCurveTo(w, -3, w * .5, 1); x.quadraticCurveTo(0, -4, -w * .6, 1); x.fill();
  for (let i = 0; i < 5; i++) line('#2a191a55', 1, (i - 2) * w * .34, -4 - i * 3, (i - 2) * w * .24 + 1, -h * .8); for (let i = 0; i < 6; i++) line('#ffe0b040', 1, w * .3, -8 - i * h / 7, w * .42, -13 - i * h / 7);
}
export function tree(a: number, b: number, s = 1) {
  stamp('treewood', a, b, s, [-30, -88, 60, 90], () => { trunk(76, 7); line('#5a3d34', 6, 0, -46, -22, -78); line('#7a5746', 5, 2, -50, 24, -82); line('#a07a62', 1.2, 4, -53, 24, -84); ell('#241414', 1, -34, 2.6, 4); }, { shade: .15 });
  x.save(); x.translate(a, b); x.scale(s, s);
  leaves(x, crown('pipal', [[-28, -86, 30, 24], [28, -88, 31, 24], [0, -108, 38, 28], [-14, -120, 24, 16], [20, -112, 22, 18], [0, -84, 30, 18]], ['#173a30', '#3a7248', '#a5c45a']), sin(game.clock + a) * .014);
  for (let i = 0; i < 3; i++) { const q = (game.clock * .16 + i / 3 + a * .01) % 1; x.globalAlpha = 1 - q; ell('#a5c45a', -24 + i * 24 + sin(q * 9 + i) * 9, -70 + q * 68, 2.4, 1.3, q * 8); } x.globalAlpha = 1; x.restore();
}
const FL = ['#2f6fc4', '#fdf6e8', '#d2303c', '#3c9a50', '#f6c433'];
export function prayerFlags(a: number, b: number, c: number, d: number, sag = 26) { // one path for each colour, then one for all the folds
  const n = Math.max(5, Math.round((c - a) / 17)), l = game.cam.x - 30, r = game.cam.x + view.W + 30, f = (t: number): Pt => [a + (c - a) * t, b + (d - b) * t + sin(t * Math.PI) * sag];
  for (const [col, w] of [['#3a2430', 2.4], ['#c9a890', .9]] as const) { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); for (let i = 0; i <= n; i++) x.lineTo(...f(i / n)); x.stroke(); }
  const each = (k: number, draw: (q: number, w: number, v: number) => void) => { x.beginPath(); for (let i = k; i < n; i += k === undefined ? 1 : 5) { const [q, w] = f((i + .5) / n); if (q > l && q < r) draw(q, w, calm ? 0 : sin(game.clock * 4 + i * .8) * 3); } x.fill(); };
  for (let k = 0; k < 5; k++) { x.fillStyle = FL[k]; each(k, (q, w, v) => { x.moveTo(q - 6.4, w); x.lineTo(q + 6.4, w); x.quadraticCurveTo(q + 6.4 + v * .2, w + 7, q + 6 + v, w + 13); x.quadraticCurveTo(q + v, w + 13 + v * .5, q - 6 + v, w + 13); x.quadraticCurveTo(q - 6.4 + v * .2, w + 7, q - 6.4, w); }); }
  x.fillStyle = '#1c0c2838'; for (let k = 0; k < 5; k++) each(k, (q, w, v) => { x.moveTo(q - 6.4, w); x.lineTo(q - 3 + v * .3, w); x.lineTo(q - 2.4 + v, w + 13); x.lineTo(q - 6 + v, w + 13); });
}
export function pagoda(a: number, b: number) {                   // the peace pagoda above the lake
  stamp('pagoda', a, b, 1, [-124, -236, 248, 238], () => {
    for (const [w, y, h] of [[120, 20, 20], [104, 36, 17], [86, 52, 17]] as const) { rr(grad(-w, 0, w, 0, '#b9a6b4', '#f3e8e0', '#fffaf0'), -w, -y, w * 2, h, 3); rect('#fff', -w + 2, -y, w * 2 - 4, 2.4); rect('#7a5a7855', -w + 2, -y + h - 4, w * 2 - 4, 4); for (let q = -w + 9; q < w - 6; q += 13) rect('#8a6a8430', q, -y + 5, 6, h - 10); }
    const e = x.createRadialGradient(24, -112, 6, 0, -86, 92); e.addColorStop(0, '#ffffff'); e.addColorStop(.5, '#fbf0e6'); e.addColorStop(1, '#a893ac'); x.fillStyle = e; x.beginPath(); x.moveTo(-66, -52); x.bezierCurveTo(-74, -128, -34, -142, 0, -142); x.bezierCurveTo(34, -142, 74, -128, 66, -52); x.fill(); rect('#7a5a7840', -66, -58, 132, 6);
    rr('#a8741a', -19, -114, 38, 62, 18); rr('#f3bf3c', -17, -112, 34, 60, 17); rr('#5c0f24', -13, -106, 26, 54, 13); ell('#ffe08a', 0, -92, 6, 7); ell('#f8c94a', 0, -98, 3, 3); rr('#f8c94a', -8, -86, 16, 14, 5); rr('#e2a21f', -11, -72, 22, 6, 2);
    rect(grad(-14, 0, 14, 0, '#a8741a', '#ffdc78', '#e2a21f'), -14, -156, 28, 15); for (let i = 0; i < 7; i++) rr(grad(-13, 0, 13, 0, '#a8741a', '#ffe08a', '#d9951a'), -13 + i * 1.5, -163 - i * 7, 26 - i * 3, 6, 2); poly('#f8c94a', -3, -210, 3, -210, 0, -232);
  });
}
const cup = (a: number, y: number, t: number) => { for (let k = -1; k < 2; k += 2) line('#ffffffa0', 1.8, a + k * 3, y - 14, a + k * 3 + sin(t * 4 + k) * 2, y - 19, a + k * 3, y - 25); };
export function item(i: Item) {
  const t = game.clock, y = i.y + sin(t * 3 + i.x * .02) * 3;
  if (i.k === 'lost') return little(game.level.data.who!, i.x, i.y);
  if (i.k === 'gold') {                          // a marigold, ruffled, with a dark rim so that it shows against anything
    const p = sprite('gold', [-13, -13, 26, 26], () => {
      for (const [c, r, m, n, o] of [['#7a3006', 7.4, 5, 7, 0], ['#ffb01c', 7.2, 4, 7, 0], ['#f28a10', 4.6, 3.4, 7, .45], ['#ffc83c', 4, 2.6, 7, .45]] as const) for (let k = 0; k < n; k++) { const a = k / n * TAU + o; ell(c, Math.cos(a) * r, sin(a) * r, m, m * .92, a); }
      ell('#e06c08', 0, 0, 3.6); ell('#ffd766', -.8, -1, 2); for (let k = 0; k < 7; k++) { const a = k / 7 * TAU; line('#fff0b088', .9, Math.cos(a) * 7, sin(a) * 7, Math.cos(a) * 9.4, sin(a) * 9.4); }
    }, 1, { shade: .18, grain: 0, side: 1 }), a = sin(t * 1.2 + i.x * .05) * .5, w = p.c.width / p.k, h = p.c.height / p.k;
    x.save(); x.translate(i.x, y); x.rotate(a); x.drawImage(p.c, p.ox / p.k, p.oy / p.k, w, h); return x.restore();
  }
  ell('#fff6d866', i.x, y, 21); halo(i.x, y, 28, .85 + sin(t * 3) * .15);
  if (i.k === 'momo') return stamp('momo', i.x, y, 1, [-18, -17, 36, 32], () => {
    const fold = (c: Fill, k: number) => { x.fillStyle = c; x.beginPath(); x.moveTo(-15 * k, 7 * k); x.quadraticCurveTo(-13 * k, -9 * k, 0, -13 * k); x.quadraticCurveTo(13 * k, -9 * k, 15 * k, 7 * k); x.quadraticCurveTo(0, 14 * k, -15 * k, 7 * k); x.fill(); };
    fold('#8a5a3c', 1.1); const g = x.createRadialGradient(4, -5, 1, 0, 0, 17); g.addColorStop(0, '#ffffff'); g.addColorStop(.6, '#fdeed4'); g.addColorStop(1, '#d9b48c'); fold(g, 1);
    for (let k = -3; k < 4; k++) { x.strokeStyle = '#c49a70'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(k * .6, -11); x.quadraticCurveTo(k * 3.4, -7, k * 4.2, 1 - abs(k)); x.stroke(); x.strokeStyle = '#ffffffb0'; x.lineWidth = .9; x.beginPath(); x.moveTo(k * .6 + 1, -11); x.quadraticCurveTo(k * 3.4 + 1.3, -7, k * 4.2 + 1.3, 0 - abs(k)); x.stroke(); } ell('#fff8ea', 0, -11.6, 3, 2); ell('#c49a70', 0, -11.4, 1.1, .8);
  }, { shade: .12, grain: .4, side: 1 });
  stamp('chiya', i.x, y, 1, [-13, -15, 26, 30], () => {   // milk tea in a glass
    poly('#5a2c14', -10, -12.4, 10, -12.4, 7.6, 12.6, -7.6, 12.6); poly('#e9f4f6', -8.8, -11.2, 8.8, -11.2, 6.6, 11.4, -6.6, 11.4); poly(grad(-8, 0, 8, 0, '#9a5422', '#d98c48', '#c0702e'), -8, -7, 8, -7, 6.2, 9, -6.2, 9); ell('#f3cfa0', 0, -7, 8, 2); ell('#e0a868', 0, -6.8, 6, 1.2); line('#ffffffd0', 1.7, -5.4, -4, -4.4, 6); line('#ffffff70', 1, 5.4, -4, 4.6, 6);
  }, { shade: .12, grain: 0, side: 1 }); cup(i.x, y, t);
}

// Chautari: the stone rest seat under a tree that serves as a checkpoint.
export function campsite(c: { x: number; y: number }, i: number, plant: (a: number, b: number, s?: number) => unknown) {
  const snow = SNOWY(game.level.data.look.grass[1]) || game.level.data.look.backdrop === 'everest';
  plant(c.x + 4, c.y - 8, .9);
  stamp('chautari' + snow, c.x, c.y, 1, [-54, -26, 116, 28], () => {
    stones(-42, -13, 92, 13, ['#8d8088', '#a4979a', '#776a74', '#b0a39f'], 4, 14); rect('#1c102450', -42, -11, 92, 3); rr('#6d626a', -46, -17, 100, 6.6, 2.4); rr(grad(0, -17, 0, -11, '#e4d6c6', '#a89a98'), -45.4, -17, 98.8, 5.2, 2.2); for (const q of [-20, 6, 30]) line('#6d626a90', 1.2, q, -16.6, q + 1, -11.4);
    if (snow) { x.fillStyle = '#f6fafd'; x.beginPath(); x.moveTo(-46, -14); x.quadraticCurveTo(-46, -19, -38, -19); x.lineTo(44, -19); x.quadraticCurveTo(54, -19, 54, -14); for (let q = 54; q > -47; q -= 9) x.quadraticCurveTo(q - 4, -10.5 - rnd(q + 60) * 3, q - 9, -14); x.fill(); }
    else { for (const q of [-40, -14, 38]) { ell('#5f8f3c', q, -12, 6, 2); ell('#8fb84c', q + 1, -12.6, 3.6, 1); } tuft(-44, 0, 7, 9); tuft(50, 0, 6, 8, undefined, 5); }
  });
  const u = game.raised[i]; flagpole(c.x + 60, c.y, 104, 34, u * u * (3 - 2 * u), game.clock + i);
}
export function boat(b: Boat) {                        // a wooden doonga with its boatman
  const t = game.clock, y = b.y + bobAt(b), st = sin(t * 2.6 + b.a), wx = b.x + 12;
  line('#6b4326', 3.4, wx + 5 + st * 7, y - 24, wx - 9 - st * 9, y + 20); line('#b98452', 1.2, wx + 4.4 + st * 7, y - 24, wx - 9.6 - st * 9, y + 20); poly('#a8702c', wx - 13 - st * 9, y + 14, wx - 6 - st * 9, y + 13, wx - 9 - st * 11, y + 27, wx - 15 - st * 11, y + 26);
  rr('#28553f', wx - 6, y - 24, 13, 20, 5); rr('#3c7a5c', wx - 2, y - 24, 9, 19, 4); ell('#c98659', wx + 1 + st, y - 30, 6); poly('#b8944c', wx - 10 + st, y - 32, wx + 1 + st, y - 40, wx + 12 + st, y - 32); poly('#f0d8a0', wx - 1 + st, y - 33, wx + 1 + st, y - 40, wx + 12 + st, y - 32); line('#3c7a5c', 4, wx + 2, y - 19, wx + 5 + st * 7, y - 18);
  stamp(`boat${b.color}${b.w}`, b.x, y, 1, [-18, -5, b.w + 36, 34], () => {
    const w = b.w, hull = (k: number) => { x.beginPath(); x.moveTo(-15, -3); x.lineTo(w + 15, -3); x.quadraticCurveTo(w + 8, 18 * k, w - 8, 24 * k); x.lineTo(8, 24 * k); x.quadraticCurveTo(-8, 18 * k, -15, -3); x.closePath(); };
    hull(1); x.fillStyle = b.color; x.fill(); x.save(); x.clip(); rect(grad(0, -3, 0, 25, '#fff0d030', '#fff0d000', '#1c0a1c90'), -18, -5, w + 36, 32);
    for (const q of [8, 14, 20]) { line('#2a121855', 1.4, -16, q - 2, 0, q, w, q, w + 16, q - 2); line('#fff0d030', 1, -16, q - .6, 0, q + 1.4, w, q + 1.4, w + 16, q - .6); } for (let q = 14; q < w; q += 24) line('#2a121840', 2.4, q, 5, q + 1, 25); x.restore();
    rect('#fff3dc', -11, 1.6, w + 22, 3.4); rect('#1c0a1c40', -10, 5, w + 20, 2.4); plank(-15, -4, w + 30, 6.6); for (const q of [-9, w + 9]) ell('#4a2c1c', q, -.6, 1.6);
  });
  for (let i = 0; i < 4; i++) { const q = (t * .8 + i / 4) % 1, side = b.dir > 0 ? -1 : 1; x.globalAlpha = .7 * (1 - q); rect('#fff0d8', (side < 0 ? b.x - 10 : b.x + b.w - 6) + side * q * 46, game.level.water - 1 + i, 18 - q * 8, 2); x.globalAlpha = 1; }
}
export const bobAt = (b: Platform) => (b as Boat).rath ? 0 : sin(game.clock * 1.9 + (b as Boat).a) * 2;
const BEAM: Record<string, string> = { chitwan: 'bamboo', ilam: 'bamboo', rara: 'old', everest: 'old' };
export function ledge(l: Pick<Platform, 'x' | 'y' | 'w' | 'legs'>) {                       // a deck of planks on lashed poles
  const wood = BEAM[game.level.data.look.backdrop] ?? 'sal', g = l.legs!, w = l.w, snow = SNOWY(game.level.data.look.grass[1]);
  stamp(`ledge${wood}${w}:${g}${snow}`, l.x, l.y, 1, [-9, -4, w + 18, Math.max(24, g + 6)], () => {
    if (g) {
      for (const o of [17, w - 17]) post(o, 10, g, 4, wood);                                                               // the far pair of legs, in shade
      rect('#1c0a2066', 14, 10, 6.4, g - 10); rect('#1c0a2066', w - 20, 10, 6.4, g - 10);
      if (g > 70) for (let y = 22, k = 0; y + 40 < g; y += 74, k++) { const e = Math.min(g - 6, y + 62); rope(wood === 'bamboo' ? '#b8a858' : '#94683f', 2.4, k % 2 ? 9 : w - 9, y, k % 2 ? w - 9 : 9, e); }
      for (const o of [8, w - 8]) { post(o, 8, g + 2, 7, wood); lash(o, 13, 7); if (!snow) tuft(o + 1, g + 2, 5, 7); }
    } else for (const o of [16, w - 16]) poly('#5a3826', o - 4, 10, o + 4, 10, o, 18);
    for (let q = 24; q < w - 20; q += 23) { ell('#2a1610', q + 3, 12, 4, 3); ell(wood === 'bamboo' ? '#cdbd70' : '#b07c4c', q + 3, 11.6, 2.8, 2); }                 // ends of the cross poles
    plank(0, 0, w, 11, wood === 'bamboo' ? 'sal' : wood, w); rect('#ffe9bc', 2, 0, w - 4, 2); for (let q = w / 4; q < w - 6; q += w / 4) line('#2a121890', 1.2, q, 1, q, 10); for (const q of [5, w - 5]) ell('#2a1610', q, 5.6, 1.3);
    if (snow) { rr('#c6d9e9', -1, -1, w + 2, 5, 2.5); rr('#ffffff', 0, -1.6, w, 3.8, 1.9); }
  });
}
function mast(a: number, foot: number, top: number, thick: number, tall?: number) {       // the poles that hold cables, flags and rings, with a heap of stones around the foot
  if (a < game.cam.x - 40 || a > game.cam.x + view.W + 40) return;
  const h = foot - top; stamp(`mast${h}:${thick}`, a, foot, 1, [-20, -h - 9, 40, h + 11], () => {
    post(0, -h, 0, thick); for (let y = 40; y < h - 20; y += 86) lash(0, -y - 14, thick); lash(0, -h + 5, thick); ell('#a8741a', 0, -h - 2, thick * .62, 3.4); ell('#f8c94a', .6, -h - 3, thick * .44, 2.2);
    if (tall) for (const [q, y, r, c] of [[-10, -3, 7, '#776a74'], [9, -3, 7.4, '#8d8088'], [0, -4, 7, '#a4979a'], [-5, -9, 5.4, '#8d8088'], [6, -9, 5, '#b0a39f']] as const) { ell('#241c26', q, y + 1, r + .8, r * .7 + .6); ell(c, q, y, r, r * .66); ell('#fff4dc60', q - 1, y - r * .24, r * .56, r * .2); }
  });
}
export function lake(){
  warm();
  const {W,H}=view,{cam,clock:t}=game,y0=game.level.water;if(cam.y+H<=y0)return;
  const g=x.createLinearGradient(0,y0,0,y0+150);const [c0,c1,c2,w1,w2,glint]=game.level.data.look.water;g.addColorStop(0,c0);g.addColorStop(.25,c1);g.addColorStop(1,c2);
  const wave=(c: Fill,dy: number,a: number,k: number,s: number)=>{x.fillStyle=c;x.beginPath();x.moveTo(cam.x,cam.y+H);for(let i=0;i<=W+10;i+=10){const w=cam.x+i;x.lineTo(w,y0+dy+sin(w/k+t*s)*a)}x.lineTo(cam.x+W+10,cam.y+H);x.fill()};
  wave(g,0,1.6,26,1.6);wave(w1,16,2.4,38,-1.1);wave(w2,38,3,52,.8);
  for(let i=0;i<26;i++){const q=cam.x+((i*97-cam.x*.4+sin(t+i)*14)%(W+80)+W+80)%(W+80)-40;x.globalAlpha=.25+.3*sin(t*2+i*1.7)**2;rect(glint,q,y0+7+(i*13)%90,26-(i%5)*4,2);x.globalAlpha=1}
}
const hoop = (near: boolean) => sprite('hoop' + near, [-13, -13, 26, 26], () => { for (const [c, w, o] of near ? [['#8a3a08', 7, 0], ['#fff3dc', 4.6, 0]] as const : [['#7a3406', 7, 0], ['#ffb21e', 4.8, 0], ['#ffe08a', 1.4, -1.1]] as const) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.arc(0, 0, 8.5 + o, 0, TAU); x.stroke(); } }, 1, { shade: 0, grain: 0, side: 1 });
export function rings() {
  const p = game.p, d = game.level.data, { cam } = game, c = d.cable;
  if (c && !c.trees && !c.lights) for (const a of [c.x1, c.x2]) mast(a * T, c.ground * T, c.y * T - 3, 8.4, 1);
  for (const [a, g, h] of d.poles ?? []) mast(a * T, g * T, (g - h) * T - 2, 6, 1);
  for (const h of game.level.rings) {
    if (h.x < cam.x - 60 || h.x > cam.x + view.W + 60) continue;
    const near = !p.g && Math.hypot(h.x - p.x, h.y - p.y) < reach(), sw = p.hook === h ? p.vx * .012 : sin(game.clock * 1.7 + h.x) * 1.2, q = hoop(near);
    if (!h.kite) rope('#c9a868', 1.8, h.x, h.y - 20, h.x + sw, h.y - 6); if (near) halo(h.x + sw, h.y, 27 + sin(game.clock * 8) * 2, 1);
    x.drawImage(q.c, h.x + sw + q.ox / q.k, h.y + q.oy / q.k, q.c.width / q.k, q.c.height / q.k);
  }
}
export function bridge(b: Bridge) {                      // planks on rope, or on packed snow
  const y = (i: number) => bridgeY(b, i), n = b.planks;
  if (!b.snow) {
    for (const [c, w] of [['#3a2420', 4], ['#c9a878', 1.7]] as const) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); for (const o of [-34, -17, 0]) for (let i = 0; i <= n * 2; i++) x[i ? 'lineTo' : 'moveTo']((b.x + i / 2) * T, y(i / 2) + o); for (let i = 0; i <= n; i++) { x.moveTo((b.x + i) * T, y(i) - 34); x.lineTo((b.x + i) * T, y(i)); } x.stroke(); }
    for (const i of [0, n]) mast((b.x + i) * T, y(i) + 6, y(i) - 42, 7);
  }
  for (const q of game.level.planks) {
    if (q.x < b.x * T || q.x >= (b.x + n) * T) continue; const w = q.t >= 0 && q.t < .55 ? sin(game.clock * 60) * 1.5 : 0;
    x.save(); x.translate(q.x + 20 + w, q.y + q.dy + 4); x.rotate(q.dy * .006);
    if (b.snow) stamp('snowplank', 0, 0, 1, [-24, -9, 48, 32], () => { for (const [a, l] of [[-12, 9], [2, 13], [13, 7]] as const) poly('#a9d8ee', a - 3, 13, a + 3, 13, a, 13 + l); rr(grad(0, 2, 0, 17, '#b9dcef', '#6fa9cc'), -20, 2, 40, 15, 5); rr(grad(0, -6, 0, 9, '#ffffff', '#d6e6f2'), -21, -6, 42, 15, 6); ell('#ffffff', -6, -3, 11, 1.6); }, { shade: .1 });
    else stamp('plank', 0, 0, 1, [-20, -6, 40, 14], () => { plank(-18, -4, 36, 9.4); for (const a of [-13, 13]) { line('#5c4426', 3, a, -4, a, 5); line('#e0c288', 1.4, a, -4.4, a, 4.6); } });
    x.restore();
  }
}
