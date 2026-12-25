// The worlds, in the order they unlock. Each has three stages: the journey, a second map with a twist of its own, and a short hard run to the boss.
import pokhara from './pokhara.js';
import monsoon from './pokhara-monsoon.js';
import bandar from './pokhara-cliff.js';
import chitwan from './chitwan.js';
import night from './chitwan-night.js';
import gaida from './chitwan-grass.js';
import kathmandu from './kathmandu.js';
import kites from './kathmandu-kites.js';
import lakhey from './kathmandu-dance.js';
import mustang from './mustang.js';
import caves from './mustang-caves.js';
import chituwa from './mustang-ridge.js';
import ilam from './ilam.js';
import hail from './ilam-hail.js';
import habre from './ilam-grove.js';
import rara from './rara.js';
import mirror from './rara-mirror.js';
import danphe from './rara-ridge.js';
import everest from './everest.js';
import whiteout from './everest-whiteout.js';
import summit from './everest-summit.js';

const world = (first, ...rest) => Object.assign(first, { stages: [first, ...rest.map((s, i) => ({ ...s, id: `${first.id}-${i + 2}`, look: { ...first.look, ...s.look }, music: s.music ?? first.music }))] });
export const worlds = [
  world(pokhara, monsoon, bandar), world(chitwan, night, gaida), world(kathmandu, kites, lakhey),
  world(mustang, caves, chituwa), world(ilam, hail, habre),
  world(rara, mirror, danphe), world(everest, whiteout, summit),
];
