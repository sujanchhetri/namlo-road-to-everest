// Paints the pictures of a level in its first moments, a few each frame, so that none has to be painted in the middle of a run.
import type { Level, Paint, Platform } from '../types.ts';
import { T } from '../config.ts';
import { game } from '../state.ts';
import { view, onto } from './canvas.ts';
import * as S from './scenery.ts';
import * as J from './jungle.ts';
import * as C from './city.ts';
import * as M from './mustang.ts';
import * as B from './blocks.ts';
import * as E from './everest.ts';
import * as I from './ilam.ts';
import * as R from './rara.ts';
import * as U from './lumbini.ts';
import * as K from './janakpur.ts';
import { shed } from './extras.ts';
import * as W from './west.ts';
import * as Mill from './mill.ts';
const pad = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d')!;
type Prop = (a: number, b: number, s?: number) => unknown;
let level: Level | undefined, sharp: number | undefined, todo: Paint[] = [];
export function warm() {
  const k = view.dpr * view.K, L = game.level;
  if (level !== L || sharp !== k) {
    level = L; sharp = k; const own = { ...W, spices: W.sacks, basin: W.pond, ...U, ...K.props, ...B, ...R, ...I, ...E, ...J, ...C, ...M, house: S.house, tree: S.tree, pagoda: S.pagoda } as unknown as Record<string, Prop>, seen = new Set<string>(), add = (key: string, f: Paint) => { if (!seen.has(key)) { seen.add(key); todo.push(f); } }; todo = [];
    for (const [kind, a, g, s] of [...L.data.scenery].sort((p, q) => p[1] - q[1])) if (own[kind]) add(kind + s + (kind === 'reeds' || kind === 'bamboo' ? a : ''), () => own[kind](a * T, g * T, s));
    Object.assign(own, { sacks: Mill.sacks, dryer: Mill.dryer });
    for (const l of L.ledges) if (l.style === 'rack') add(`rack${l.w}:${l.legs}`, () => Mill.rack(l)); else { const f = ({ undefined: S.ledge, shed, bough: B.bough, balcony: B.balcony, pine: R.bough, ...K.planks } as Record<string, (l: Platform) => unknown>)[l.style!]; if (f) add(`${l.style}${l.w}:${l.legs}`, () => f(l)); }
  }
  for (const end = performance.now() + 4; todo.length && performance.now() < end;) onto(pad, todo.shift()!);
}
