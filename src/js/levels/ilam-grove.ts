// Ilam, stage 3: a short hard run through the misty bamboo to Habre. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Ilam', stage: 'Habre\'s grove', about: 'A short, hard run to Habre, the red panda.', intro: 'Through the bamboo to the viewpoint, and whoever is waiting there.',
  brief: ['Somebody is awake', 'Red pandas sleep all day. This one was woken by hail, and he has not forgiven anybody yet.'],
  people: [['sani', 121.4, -11.4]],
  width: 138, water: 13.2, finish: 117.5, chasm: [{ from: 8, depth: 10 }, { from: 38, depth: 3 }, { from: 92, depth: 0 }],
  solids: [[-6, 15, 4], [17.4, 6, -2.6], [34.6, 4.4, -1.6], [44.4, 6, -7.6], [68.4, 5, -7.6], [82.4, 3.4, -7.6], [90.4, 47.6, -11.4]],
  blocks: [[48, -14, 1.4, 6.4, 'crate']],
  awnings: [[10, 3.4, 2.4], [14, .4, 2.2], [86.8, -7, 2.4]],
  winds: [[39.8, -13, 3.8, 14, 'up', 2.8, 1.2]],
  cable: { x1: 49.8, x2: 69, y: -13.2, ground: -7.6 },
  rings: [[54, -12.2], [59.8, -12.4], [65.4, -12.2]],
  bridge: { x: 73.4, y: -7.6, planks: 9 },
  mists: [[8, 40, 4], [73, 92, -3]],
  camps: [[1.5, 4], [18.4, -2.6], [45.2, -7.6], [69.2, -7.6], [92, -11.4]],
  foes: [
    { kind: 'juka', x: 6, a: 4.6, b: 8.8, y: 4 }, { kind: 'salak', x: 21, a: 19.6, b: 23.2, y: -2.6 }, { kind: 'pigeon', x: 28, a: 24, b: 33, y: -5.6 }, { kind: 'monkey', x: 37, a: 35, b: 38.8, y: -1.6, throws: true },
    { kind: 'pigeon', x: 78, a: 74, b: 83, y: -11 }, { kind: 'juka', x: 84, a: 82.6, b: 85.6, y: -7.6 },
  ],
  boss: { kind: 'habre', name: 'Habre', won: 'He waves you on!', from: 96, to: 112, x: 108, y: -11.4, hp: 3, tip: 'Dodge the shoots, move when he drops, and jump his roll. Stomp him when he is dizzy.' },
  marigolds: [[4, 3.3, 3], [18, -3.3, 4], [24.6, -5, 9, 1], [35, -2.3, 4], [45, -8.3, 3], [52.4, -9.2, 5, -1], [58, -9.2, 5, -1], [63.6, -9.2, 5, -1], [74, -8, 9, -.4], [82.8, -8.3, 3]],
  marigoldColumns: [[11.2, 1.6, 4], [15.2, -1.4, 3], [41.6, -2, 6], [88, -8.6, 4]],
  pickups: [['momo', 22.6, -3.3], ['chiya', 36.2, -2.3], ['momo', 50, -8.3], ['momo', 72.6, -8.3], ['momo', 94.4, -12.1]],
  tips: [[6, 10, 'Bounce up on the bent bamboo.'], [21, 24, 'Jump far, then hold Jump and glide.'], [45, 48, 'Charge!'], [92, 96, 'Something is rustling in the bamboo...']],
  scenery: [
    ['bamboo', -2, 4, 1], ['bamboo', 5, 4, .9], ['rhodo', 2.6, 4, .8], ['bamboo', 20, -2.6, .9], ['bamboo', 37.6, -1.6, .7], ['bamboo', 46.6, -7.6, .8], ['pylon', 49.8, -7.6, 5.2], ['pylon', 69, -7.6, 5.2], ['rhodo', 71.4, -7.6, .7],
    ['bamboo', 93.6, -11.4, .9], ['stalk', 98.88, -11.4, 1], ['stalk', 104, -11.4, 1], ['stalk', 109.12, -11.4, 1], ['bamboo', 114.6, -11.4, 1], ['antu', 123, -11.4, 1.05], ['tea', 128.6, -11.4, 1], ['rhodo', 133, -11.4, 1],
  ],
  prayerFlags: [[118.4, -15.4, 124, -14, 18]],
  summitFlag: { x: 118.4, y: -11.4 },
} satisfies LevelData;
