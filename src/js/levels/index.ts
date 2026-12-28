// The worlds, in the order they unlock. Each has four stages: the journey, two more maps with a twist of their own, and a short hard run to the boss.
import type { LevelData, World } from '../types.ts';
import pokhara from './pokhara.ts';
import monsoon from './pokhara-monsoon.ts';
import ridge from './pokhara-ridge.ts';
import bandar from './pokhara-cliff.ts';
import chitwan from './chitwan.ts';
import night from './chitwan-night.ts';
import river from './chitwan-river.ts';
import gaida from './chitwan-grass.ts';
import kathmandu from './kathmandu.ts';
import kites from './kathmandu-kites.ts';
import market from './kathmandu-market.ts';
import lakhey from './kathmandu-dance.ts';
import mustang from './mustang.ts';
import caves from './mustang-caves.ts';
import dust from './mustang-dust.ts';
import chituwa from './mustang-ridge.ts';
import ilam from './ilam.ts';
import hail from './ilam-hail.ts';
import mill from './ilam-mill.ts';
import habre from './ilam-grove.ts';
import rara from './rara.ts';
import mirror from './rara-mirror.ts';
import lights from './rara-lights.ts';
import danphe from './rara-ridge.ts';
import lumbini from './lumbini.ts';
import lumbini2 from './lumbini-2.ts';
import lumbini3 from './lumbini-3.ts';
import saras from './lumbini-boss.ts';
import janakpur from './janakpur.ts';
import janakpur2 from './janakpur-2.ts';
import janakpur3 from './janakpur-3.ts';
import hatti from './janakpur-boss.ts';
import everest from './everest.ts';
import whiteout from './everest-whiteout.ts';
import ladders from './everest-ladders.ts';
import summit from './everest-summit.ts';

// The number at the end of an id is the order in which the stages were added, not the order they are played in: saves keep their place by it.
const IDS = [2, 4, 3];
const world = (first: LevelData, ...rest: LevelData[]): World => Object.assign(first, { stages: [first, ...rest.map((s, i) => ({ ...s, id: `${first.id}-${IDS[i]}`, look: { ...first.look, ...s.look }, music: s.music ?? first.music }))] }) as World;
export const worlds = [
  world(pokhara, monsoon, ridge, bandar), world(chitwan, night, river, gaida), world(kathmandu, kites, market, lakhey),
  world(mustang, caves, dust, chituwa), world(ilam, hail, mill, habre), world(rara, mirror, lights, danphe),
  world(lumbini, lumbini2, lumbini3, saras), world(janakpur, janakpur2, janakpur3, hatti), world(everest, whiteout, ladders, summit),
];
