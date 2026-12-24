// Draws one frame, back to front.
import { T, clamp } from '../config.js';
import { game } from '../state.js';
import { x, view, ell, line } from './canvas.js';
import { backdrop } from './backdrop.js';
import * as S from './scenery.js';
import { flagpole } from './flag.js';
import { foes } from './foes.js';
import { boss } from './boss.js';
import { hero } from './hero.js';

const props = { house: S.house, tree: S.tree, pagoda: S.pagoda };

export function draw() {
  const { cam, level: L, p } = game, d = L.data, s = view.dpr * view.K;
  x.setTransform(s, 0, 0, s, 0, 0);
  backdrop();
  const jolt = game.shake ? (Math.random() - .5) * 40 * game.shake : 0;
  x.translate(-Math.round((cam.x + jolt) * s) / s, -Math.round(cam.y * s) / s);
  const see = (a, w = 0) => a + w > cam.x - 180 && a < cam.x + view.W + 180;

  S.lake();
  for (const [kind, a, g, k] of d.scenery) if (see(a * T)) props[kind](a * T, g * T, k);
  for (const [a, g, h] of d.poles) line('#5b3a35', 4, a * T, g * T, a * T, (g - h) * T);
  const c = d.cable; for (const a of [c.x1, c.x2]) line('#5b3a35', 7, a * T, c.ground * T, a * T, c.y * T);
  for (const [a, b, e, f, sag] of d.prayerFlags) if (see(a * T, (e - a) * T)) S.prayerFlags(a * T, b * T, e * T, f * T, sag);
  L.camps.forEach((q, i) => see(q.x) && S.campsite(q, i));
  if (see(d.summitFlag.x * T)) { const u = clamp(game.winT / 1.8, 0, 1); flagpole(d.summitFlag.x * T, d.summitFlag.y * T, 178, 62, u * u * (3 - 2 * u), game.clock); }
  S.rings();
  if (see(d.bridge.x * T, d.bridge.planks * T)) S.bridge();
  for (const g of L.solids) if (see(g.x, g.w)) S.ground(g);
  for (const l of L.ledges) if (see(l.x, l.w)) S.ledge(l);
  for (const b of L.boats) if (see(b.x, b.w)) S.boat(b);
  for (const i of game.items) if (i.on && see(i.x)) S.item(i);
  boss(see); foes(see);
  x.save(); if (p.ride) x.translate(0, S.bobAt(p.ride)); hero(); x.restore();

  for (const b of game.bits) { x.globalAlpha = clamp(b.t * 2, 0, b.puff ? .6 : 1); if (b.petal) ell(b.c, b.x, b.y, b.r * 1.3, b.r * .7, b.a); else ell(b.c, b.x, b.y, b.r); }
  x.textAlign = 'center'; x.font = '700 17px Mukta,sans-serif';
  for (const o of game.pops) { x.globalAlpha = clamp(o.t * 2, 0, 1); x.lineWidth = 4; x.strokeStyle = '#3a1030'; x.strokeText(o.s, o.x, o.y); x.fillStyle = '#fff3dc'; x.fillText(o.s, o.x, o.y); }
  x.globalAlpha = 1;
}
