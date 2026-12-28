// Turns level data (tiles) into live objects (pixels), and handles spawn and reset.
import type { Boss, BossKind, Bridge, Foe, FoeKind, Item, Level, LevelData, Run, Stage } from './types.ts';
import { T, clamp } from './config.ts';
import { game } from './state.ts';
import { hud } from './ui.ts';
import { hearts } from './wares.ts';
import { rules, start } from './difficulty.ts';
import { growIcicles, setSlide } from './hazards.ts';
import { logs } from './drift.ts';
import { makeGear, makeDrops } from './gear.ts';
import { growRides, growLamps, restPlain } from './plain.ts';
import { makeRides } from './rides.ts';
const many = <V>(v: V | V[] | undefined): V[] => (v === undefined ? [] : ([] as V[]).concat(v));          // one, several or none

type Size = { w: number; h: number };
const FOE_SIZE = { monkey: { w: 28, h: 30 }, buffalo: { w: 62, h: 40 }, boar: { w: 46, h: 30 }, croc: { w: 34, h: 66 }, pigeon: { w: 28, h: 22 }, tempo: { w: 72, h: 50 },
  naur: { w: 38, h: 34 }, giddha: { w: 46, h: 24 }, kukur: { w: 50, h: 34 }, yak: { w: 68, h: 46 }, juka: { w: 30, h: 14 }, salak: { w: 46, h: 28 }, bagh: { w: 64, h: 36 }, bat: { w: 26, h: 18 },
  kasturi: { w: 34, h: 32 }, bhalu: { w: 58, h: 38 }, haans: { w: 34, h: 24 } } as Record<FoeKind, Size>;
Object.assign(FOE_SIZE, { nilgai: { w: 58, h: 54 }, matikore: { w: 28, h: 20 }, dumsi: { w: 44, h: 26 } });
const SMASH = ['boulder', 'crate', 'serac'];
const CRUST = ['crust'];                          // and the ones that a dive breaks              // blocks the rhino charge breaks
SMASH.push('chest');
const SLICK = ['garden', 'cave', 'ice', 'serac', 'roof', 'moss', 'door', 'gate', 'shutter', 'upper'];                // too smooth to climb
SMASH.push('rubble'); CRUST.push('clay'); SLICK.push('ruin', 'lampdoor');
const BOSS_SIZE = { bandar: { w: 64, h: 62 }, gaida: { w: 108, h: 68 }, lakhey: { w: 58, h: 70 }, chituwa: { w: 88, h: 46 }, habre: { w: 60, h: 46 }, danphe: { w: 88, h: 62 } } as Record<BossKind, Size>;
Object.assign(BOSS_SIZE, { saras: { w: 78, h: 92 } });
Object.assign(FOE_SIZE, { mayur: { w: 38, h: 40 }, hans: { w: 36, h: 32 }, boka: { w: 42, h: 32 }, rohu: { w: 40, h: 52 } }); BOSS_SIZE.hatti = { w: 112, h: 84 }; SMASH.push('matka');   // Janakpur

// Every part of a level below solids and camps is optional.
export function loadLevel(d: LevelData) {
  const L = {
    data: d as Stage, width: d.width * T, water: d.water * T, finish: d.finish * T,
    solids: d.solids.map(([x, w, y, style]) => ({ style, slick: SLICK.includes(style!) || !!d.smooth, x: x * T, y: y * T, w: w * T, h: (24 - y) * T })),
    blocks: (d.blocks ?? []).map(([x, y, w, h, style, id]) => ({ block: 1, style, id, k: 0, y0: y * T, smash: SMASH.includes(style), crust: CRUST.includes(style), slick: SLICK.includes(style!), x: x * T, y: y * T, w: w * T, h: h * T })),
    bees: (d.bees ?? []).map(([x, y, w, h]) => ({ x: x * T, y: y * T, w: w * T, h: h * T })),
    ledges: (d.ledges ?? []).map(([x, y, w, legs, style]) => ({ style, x: x * T, y: y * T, w: w * T, h: 12, legs: legs! * T || (y > 11 ? 80 : 96) })),
    awnings: (d.awnings ?? []).map(([x, y, w, open, shut, lag]) => ({ beat: open && [open, shut, lag], awning: 1, x: x * T, y: y * T, w: w * T, h: 12, k: 0 })),
    boats: (d.boats ?? []).map(([a, b, s, color, y]) => ({ boat: 1, elephant: color === 'elephant', rath: color === 'rath', tuin: color === 'tuin', floe: color === 'floe', x: a * T, y: (y ?? d.water - (color === 'elephant' ? 2.1 : .9)) * T, w: 3.3 * T, h: 14, a: a * T, b: b * T, s, dir: 1, v: 0, color })),
    belts: (d.belts ?? []).map(([x, y, w, v, style]) => ({ belt: 1, style, x: x * T, y: y * T, w: w * T, h: 12, v })),
    bridges: many(d.bridge),
    planks: many(d.bridge).flatMap(q => Array.from({ length: q.planks }, (_, i) => ({ plank: 1, x: (q.x + i) * T, y: bridgeY(q, i + .5), w: T, h: 10, t: -1, dy: 0 }))),
    rings: (d.rings ?? []).map(([x, y, dx = 0, dy = 0, time = 4, lag = 0]) => ({ x: x * T, y: y * T, x0: x * T, y0: y * T, dx: dx * T, dy: dy * T, time, lag, kite: !!(dx || dy) })),   // one that moves hangs from a kite
    wheels: (d.wheels ?? []).map(([x, y, id, time]) => ({ x: x * T, y: y * T, id, time, t: 0, a: 0 })),
    winds: (d.winds ?? []).map(([x, y, w, h, way, gust, lull]) => ({ x: x * T, y: y * T, w: w * T, h: h * T, up: way === 'up' || way === 'steam', steam: way === 'steam', west: way === 'west', gust, lull })),
    camps: d.camps.map(([x, y]) => ({ x: x * T, y: y * T })),
  } as unknown as Level;
  for (const b of L.boats) b.yak = b.color === 'yak';
  L.boats.push(...logs(d));
  L.gear = makeGear(d); L.planks.push(...makeDrops(d));
  L.lanterns = (d.lanterns ?? []).map(([x, y]) => ({ x: x * T, y: y * T, on: 0 }));
  L.ground = L.solids;                           // blocks join the solids on reset, and leave them when smashed
  L.secret = d.secret && { cave: d.secret.cave, style: d.secret.style, seen: 0, areas: d.secret.areas.map(([x, y, w, h]) => ({ x: x * T, y: y * T, w: w * T, h: h * T })) };
  L.rides = growRides(d); L.lamps = growLamps(d);
  L.oneWay = [...L.ledges, ...L.awnings, ...L.boats, ...L.belts, ...L.planks, ...L.rides];
  L.oneWay.push(...L.gear);
  L.fair = makeRides(d); L.oneWay.push(...L.fair);
  game.level = L;
}
export const bridgeY = (b: Bridge, i: number) => b.y * T + Math.sin((i / b.planks) * Math.PI) * (b.flat ? 0 : 22);

function makeItems(d: LevelData) {
  const out: Item[] = [], add = (k: string, x: number, y: number) => out.push({ k, x: x * T, y: y * T, on: 1 });
  for (const [x, y, n, arc = 0] of d.marigolds) for (let i = 0; i < n; i++) add('gold', x + i * .9, y - Math.sin((i / (n - 1 || 1)) * Math.PI) * arc);
  for (const [x, y, n] of d.marigoldColumns ?? []) for (let i = 0; i < n; i++) add('gold', x, y - i);
  for (const [k, x, y] of d.pickups) add(k, x, y);
  for (const [x, y] of d.lost ?? []) add('lost', x, y);
  return out;
}
const makeFoes = (d: LevelData) => d.foes.map(f => ({
  ...f, ...FOE_SIZE[f.kind], x: f.x * T, y: (f.y ?? d.water + 2.2) * T - FOE_SIZE[f.kind].h, a: (f.a ?? f.x) * T, b: (f.b ?? f.x) * T, vy: 0,
  d: -1, s: 'graze', t: 1, rest: 0, gait: 0, look: 0, on: 1,
})) as unknown as Foe[];

function makeBoss({ boss: b }: LevelData): Boss | null {
  if (!b) return null;
  const { w, h } = BOSS_SIZE[b.kind];
  return { kind: b.kind, x: b.x * T - w / 2, y: b.y * T - h, w, h, ground: b.y * T, lo: b.from * T, hi: b.to * T,
    hp: b.hp + rules().boss, max: b.hp + rules().boss, s: 'wait', t: 0, d: -1, vx: 0, vy: 0, shots: 0, leaps: 0, runs: 0, gait: 0, retreat: 0, waves: [], sq: 0, spin: 0, on: 1, beaten: 0 } as unknown as Boss;
}

export function spawn() {
  setSlide(game.level.data);
  if (!game.boss?.beaten) game.boss = makeBoss(game.level.data);
  const c = game.level.camps[game.camp];
  game.p = {
    load: +(c.x > game.level.data.carry?.x! * T),    // someone in the doko
    x: c.x + 30, y: c.y - 38, w: 22, h: 38, vx: 0, vy: 0, f: 1, g: 0, ride: null,
    coy: 0, buf: 0, wall: 0, wd: 0, wt: 0, lock: 0, inv: 1, tea: 0, cut: 0, run: 0,
    hook: null, L: 0, last: null, lt: 0, leap: 1, dash: 0, rest: 0, glide: 0, dive: 0, icy: 0, paint: 1, last0: null, x0: 0,
    a: { face: 1, lean: 0, sq: 0, sway: 0, swayV: 0, air: 0, skid: 0, hurt: 0, speed: 0, dust: 0 }, // animation only
  };
}
export function reset(run?: Run) {                     // run: a saved run to carry on with, see save.js
  const d = game.level.data; start(run);
  Object.assign(game, { boss: null, items: makeItems(d), foes: makeFoes(d), camp: 0, raised: d.camps.map(() => 0), time: 0, gold: 0, saved: 0, falls: 0, more: 0, lostTo: 0, hurts: run ? run.hurts ?? 1 : 0, hearts: hearts(), shield: 1, crane: 1, craneT: 0, fish: null, rocks: [], fruit: [], bits: [], pops: [], winT: 0 });
  const L = game.level;
  L.ice = growIcicles(d); L.solids = [...L.ground, ...L.blocks]; for (const b of L.blocks) { b.gone = b.k = 0; b.y = b.y0; } for (const w of L.wheels) w.t = 0;
  L.water = d.water * T; game.sky = 0;
  restPlain();
  if (L.secret) L.secret.seen = 0;
  for (const l of L.lanterns) l.on = +(!!run && l.x < d.camps[clamp(run.camp, 0, d.camps.length - 1)][0] * T);
  for (const q of L.planks) { q.t = -1; q.dy = 0; }
  if (run) {
    const camp = clamp(run.camp, 0, d.camps.length - 1);
    Object.assign(game, { camp, raised: d.camps.map((_, i) => +(i <= camp)), time: run.time || 0, falls: run.falls || 0, hearts: Math.min(run.hearts || 3, hearts()) });
    if (run.on?.length === game.items.length) game.items.forEach((i, n) => { i.on = run.on![n]; });   // the level may have changed since
    game.gold = game.items.filter(i => i.k === 'gold' && !i.on).length;
    if (run.beaten && d.boss) game.boss = { ...makeBoss(d)!, beaten: 1, on: 0 };
  }
  spawn();
  game.cam.x = run ? game.p.x - 100 : -60; game.cam.y = game.p.y - 300;
  hud();
}
export const goldIn = (d: LevelData) => [...d.marigolds, ...(d.marigoldColumns ?? [])].reduce((n, m) => n + m[2], 0);   // marigolds in a level
export const totalGold = () => goldIn(game.level.data);
