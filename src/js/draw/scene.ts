// Draws one frame, back to front.
import type { LevelData, Platform, Solid } from '../types.ts';
import { T, clamp } from '../config.ts';
import { game } from '../state.ts';
import { x, view, ell, line } from './canvas.ts';
import { pokhara } from './backdrops/pokhara.ts';
import { chitwan } from './backdrops/chitwan.ts';
import { kathmandu } from './backdrops/kathmandu.ts';
import { mustang } from './backdrops/mustang.ts';
import { solu } from './backdrops/solu.ts';
import { everest } from './backdrops/everest.ts';
import * as S from './scenery.ts';
import * as J from './jungle.ts';
import * as C from './city.ts';
import * as M from './mustang.ts';
import * as B from './blocks.ts';
import * as E from './everest.ts';
import * as I from './ilam.ts';
import { ilam } from './backdrops/ilam.ts';
import * as R from './rara.ts';
import { rara } from './backdrops/rara.ts';
import * as U from './lumbini.ts';
import { lumbini } from './backdrops/lumbini.ts';
import * as K from './janakpur.ts';
import { janakpur } from './backdrops/janakpur.ts';
import * as X from './extras.ts';
import * as W from './west.ts';
import { behind, weather } from './weather.ts';
import { pointer } from './little.ts';
import { winds } from './wind.ts';
import { flagpole } from './flag.ts';
import { foes } from './foes.ts';
import { boss } from './boss.ts';
import { people } from './people.ts';
import { hero } from './hero.ts';
import * as Mill from './mill.ts';
import * as N from './night.ts';
import { raranight } from './backdrops/raranight.ts';

type Prop = (a: number, b: number, s?: number) => unknown;
const backdrops: Record<string, () => unknown> = { pokhara, chitwan, kathmandu, mustang, ilam, rara, solu, everest };
const props: Record<string, Prop> = { house: S.house, tree: S.tree, pagoda: S.pagoda, hut: J.hut, simal: J.simal, sal: J.sal, reeds: J.reeds, machan: J.machan,
  temple: C.temple, shikhara: C.shikhara, swayambhu: C.swayambhu, chaitya: C.chaitya, lamps: C.lamps, stall: C.stall, pokhari: C.pokhari,
  loHouse: M.loHouse, chorten: M.chorten, mani: M.mani, poplar: M.poplar, darchog: M.darchog, caves: M.caves, crag: M.crag, gompa: M.gompa, gate: M.gate,
  paddy: B.paddy, falls: B.falls, dharahara: B.dharahara, hermit: B.hermit, nook: B.nook,
  tent: E.tent, icecave: E.icecave, cairn: E.cairn, cairnTall: E.cairnTall,
  tea: I.tea, rhodo: I.rhodo, bamboo: I.bamboo, stalk: I.stalk, pylon: I.pylon, antu: I.antu,
  torch: X.torch, fireflies: X.fireflies, butter: X.butter,
  pine: R.pine, pineTall: R.pineTall, cabin: R.cabin, temple2: R.temple2, nest: R.nest };
Object.assign(props, { windsock: W.windsock, spread: W.spread, skytower: W.skytower, canoe: W.canoe, snag: W.snag, cloths: W.cloths, clothline: W.clothline, brass: W.brass, spices: W.sacks, hiti: W.hiti, basin: W.pond, thorn: W.thorn, blacktent: W.blacktent, alcove: W.alcove });
const planks: Record<string, (l: Platform) => unknown> = { bough: B.bough, balcony: B.balcony, ladder: E.ladder, span: E.span, shed: X.shed, pine: R.bough, mirror: R.mirrored };
const terrain: Record<string, (s: Solid) => unknown> = { snow: E.snow, ice: E.ice, rock: E.rock, frozen: R.frozen };   // ledges with a look of their own
backdrops.lumbini = lumbini; terrain.ruin = U.ruin; terrain.marsh = U.marsh; planks.corbel = U.corbel;
for (const k of ['pipal', 'mango', 'palm', 'mustard', 'rice', 'haystack', 'scarecrow', 'lotuses', 'parked', 'jars', 'cranes', 'heron', 'votive', 'oldwall', 'pier', 'wellring', 'digsite', 'mayadevi', 'ashoka', 'pond', 'shanti', 'garland', 'poles', 'reedhut'] as const) props[k] = U[k];

Object.assign(backdrops, { raranight });
Object.assign(props, { hanglamp: Mill.hanglamp, sacks: Mill.sacks, dryer: Mill.dryer, roller: Mill.roller });
Object.assign(planks, { rack: Mill.rack });
Object.assign(terrain, { floor: Mill.floor, icefall: N.icefall });
backdrops.janakpur = janakpur; Object.assign(props, K.props); Object.assign(planks, K.planks); Object.assign(terrain, K.terrain);

function summit(f: LevelData['summitFlag'], up: number) {                         // the flag at the end of every world; on Everest the khada goes up with it
  const a = f.x * T, b = f.y * T, t = game.clock;
  if (!f.khada) return flagpole(a, b, 178, 62, up, t);
  E.glow(a, b - 120, up); flagpole(a, b, 204, 84, up, t); E.khada(a, b - 92, clamp((game.winT - 1.7) / 1.4, 0, 1), t);
}
export function draw() {
  const { cam, level: L, p } = game, d = L.data, s = view.dpr * view.K;
  x.setTransform(s, 0, 0, s, 0, 0);
  backdrops[d.look.backdrop](); behind();
  const jolt = game.shake ? (Math.random() - .5) * 40 * game.shake : 0;
  x.translate(-Math.round((cam.x + jolt) * s) / s, -Math.round(cam.y * s) / s);
  const see = (a: number, w = 0) => a + w > cam.x - 180 && a < cam.x + view.W + 180;

  S.lake(); W.mists(); R.mirror(see); X.halls(see);
  Mill.rooms(see); N.caves(see);
  U.chambers(see);
  K.waves();
  for (const [kind, a, g, k] of d.scenery) if (see(a * T)) props[kind](a * T, g * T, k);
  for (const [a, g, h] of d.poles ?? []) line('#5b3a35', 4, a * T, g * T, a * T, (g - h) * T);
  const c = d.cable;
  if (c?.trees) { if (see(c.x1 * T, (c.x2 - c.x1) * T)) J.canopy(c); }
  else if (c?.lights) { if (see(c.x1 * T, (c.x2 - c.x1) * T)) C.lights(c); }
  else if (c) for (const a of [c.x1, c.x2]) line('#5b3a35', 7, a * T, c.ground * T, a * T, c.y * T);
  for (const [a, b, e, f, sag] of d.prayerFlags ?? []) if (see(a * T, (e - a) * T)) S.prayerFlags(a * T, b * T, e * T, f * T, sag);
  L.camps.forEach((q, i) => see(q.x) && S.campsite(q, i, props[d.look.campTree]));
  if (see(d.summitFlag.x * T)) { const u = clamp(game.winT / 1.8, 0, 1); summit(d.summitFlag, u * u * (3 - 2 * u)); }
  W.thermals(see);
  L.rings.forEach((h, i) => { if (h.kite && see(h.x)) (d.gliders ? W.glider : d.look.balloons ? K.balloon : X.kite)(h, i); }); S.rings(); X.wheels(see);
  K.frames(see); K.garlands(see);
  for (const b of L.bridges) if (!b.ice && see(b.x * T, b.planks * T)) (b.brick ? U.tilefloor : S.bridge)(b);
  B.hollow();
  for (const g of L.solids) if (g.style === 'newar' && see(g.x, g.w)) C.building(g); else if (g.style === 'lo' && see(g.x, g.w)) M.house(g); else if (g.style === 'mill' && see(g.x, g.w)) I.mill(g);
  for (const g of L.solids) if ((!g.style || terrain[g.style]) && !g.block && see(g.x, g.w)) (terrain[g.style!] ?? S.ground)(g);
  B.blocks(see, false);
  for (const a of L.awnings) if (see(a.x, a.w)) a.beat ? W.rolled(a, C.awning) : (d.look.hay ? U.hay : d.look.spring ? I.spring : C.awning)(a);
  for (const b of L.belts) if (see(b.x, b.w)) (b.style === 'mud' ? X.mud : I.belt)(b);
  for (const l of L.ledges) if (see(l.x, l.w)) (planks[l.style!] ?? S.ledge)(l);
  R.phantoms(see);
  U.lamps(see); U.rides(see); U.fog();
  Mill.drums(see); N.ropes(see); N.lanterns(see);
  for (const b of L.boats) if (see(b.x, b.w)) b.floe ? N.floe(b, S.bobAt(b)) : b.log ? W.log(b, S.bobAt(b)) : b.yak ? W.caravan(b, S.bobAt(b)) : b.tuin ? M.tuin(b, S.bobAt(b)) : b.rath ? C.rath(b) : b.elephant ? J.elephant(b, S.bobAt(b)) : S.boat(b);
  K.rides(see);
  for (const i of game.items) if (i.on && see(i.x)) S.item(i);
  B.cover(); B.blocks(see, true); B.bees(see);
  people(see); X.lost(see); boss(see); foes(see); if (d.look.cave) X.drips(); else E.icicles(see); winds(see);
  x.save(); if (p.ride?.boat) x.translate(0, S.bobAt(p.ride)); hero(); x.restore();
  E.avalanche(); I.mists(see); if (d.look.backdrop === 'everest' || d.look.snow && !d.look.still) E.flakes();
  X.painted(); X.catcher();
  W.storm();
  weather();
  if (d.lost) pointer(view, cam);

  for (const b of game.bits) { x.globalAlpha = clamp(b.t * 2, 0, b.puff ? .6 : 1); if (b.petal) ell(b.c, b.x, b.y, b.r * 1.3, b.r * .7, b.a); else ell(b.c, b.x, b.y, b.r); }
  x.textAlign = 'center'; x.font = '700 17px Mukta,sans-serif';
  for (const o of game.pops) { x.globalAlpha = clamp(o.t * 2, 0, 1); x.lineWidth = 4; x.strokeStyle = '#3a1030'; x.strokeText(o.s, o.x, o.y); x.fillStyle = '#fff3dc'; x.fillText(o.s, o.x, o.y); }
  x.globalAlpha = 1;
}
