// The worlds, in the order they unlock. Each has four stages: the journey, two more maps with a twist of their own, and a short hard run to the boss.
import pokhara from './pokhara.js';
import monsoon from './pokhara-monsoon.js';
import ridge from './pokhara-ridge.js';
import bandar from './pokhara-cliff.js';
import chitwan from './chitwan.js';
import night from './chitwan-night.js';
import river from './chitwan-river.js';
import gaida from './chitwan-grass.js';
import kathmandu from './kathmandu.js';
import kites from './kathmandu-kites.js';
import market from './kathmandu-market.js';
import lakhey from './kathmandu-dance.js';
import mustang from './mustang.js';
import caves from './mustang-caves.js';
import dust from './mustang-dust.js';
import chituwa from './mustang-ridge.js';
import ilam from './ilam.js';
import hail from './ilam-hail.js';
import mill from './ilam-mill.js';
import habre from './ilam-grove.js';
import rara from './rara.js';
import mirror from './rara-mirror.js';
import lights from './rara-lights.js';
import danphe from './rara-ridge.js';
import lumbini from './lumbini.js';
import lumbini2 from './lumbini-2.js';
import lumbini3 from './lumbini-3.js';
import saras from './lumbini-boss.js';
import janakpur from './janakpur.js';
import janakpur2 from './janakpur-2.js';
import janakpur3 from './janakpur-3.js';
import hatti from './janakpur-boss.js';
import everest from './everest.js';
import whiteout from './everest-whiteout.js';
import ladders from './everest-ladders.js';
import summit from './everest-summit.js';

// The number at the end of an id is the order in which the stages were added, not the order they are played in: saves keep their place by it.
const IDS = [2, 4, 3];
const world = (first, ...rest) => Object.assign(first, { stages: [first, ...rest.map((s, i) => ({ ...s, id: `${first.id}-${IDS[i]}`, look: { ...first.look, ...s.look }, music: s.music ?? first.music }))] });
export const worlds = [
  world(pokhara, monsoon, ridge, bandar), world(chitwan, night, river, gaida), world(kathmandu, kites, market, lakhey),
  world(mustang, caves, dust, chituwa), world(ilam, hail, mill, habre), world(rara, mirror, lights, danphe),
  world(lumbini, lumbini2, lumbini3, saras), world(janakpur, janakpur2, janakpur3, hatti), world(everest, whiteout, ladders, summit),
];
