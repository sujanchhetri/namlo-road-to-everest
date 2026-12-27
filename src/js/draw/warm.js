// Paints the pictures of a level in its first moments, a few each frame, so that none has to be painted in the middle of a run.
import { T } from '../config.js';
import { game } from '../state.js';
import { view, onto } from './canvas.js';
import * as S from './scenery.js';
import * as J from './jungle.js';
import * as C from './city.js';
import * as M from './mustang.js';
import * as B from './blocks.js';
import * as E from './everest.js';
import * as I from './ilam.js';
import * as R from './rara.js';
import * as U from './lumbini.js';
import * as K from './janakpur.js';
import { shed } from './extras.js';
import * as W from './west.js';
import * as Mill from './mill.js';
const pad = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d');
let level, sharp, todo = [];
export function warm() {
  const k = view.dpr * view.K, L = game.level;
  if (level !== L || sharp !== k) {
    level = L; sharp = k; const own = { ...W, spices: W.sacks, basin: W.pond, ...U, ...K.props, ...B, ...R, ...I, ...E, ...J, ...C, ...M, house: S.house, tree: S.tree, pagoda: S.pagoda }, seen = new Set(), add = (key, f) => { if (!seen.has(key)) { seen.add(key); todo.push(f); } }; todo = [];
    for (const [kind, a, g, s] of [...L.data.scenery].sort((p, q) => p[1] - q[1])) if (own[kind]) add(kind + s + (kind === 'reeds' || kind === 'bamboo' ? a : ''), () => own[kind](a * T, g * T, s));
    Object.assign(own, { sacks: Mill.sacks, dryer: Mill.dryer });
    for (const l of L.ledges) if (l.style === 'rack') add(`rack${l.w}:${l.legs}`, () => Mill.rack(l)); else { const f = { undefined: S.ledge, shed, bough: B.bough, balcony: B.balcony, pine: R.bough, ...K.planks }[l.style]; if (f) add(`${l.style}${l.w}:${l.legs}`, () => f(l)); }
  }
  for (const end = performance.now() + 4; todo.length && performance.now() < end;) onto(pad, todo.shift());
}
