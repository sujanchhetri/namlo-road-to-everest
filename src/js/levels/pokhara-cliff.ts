// Pokhara, stage 3: a short hard climb to Thulo Bandar. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Pokhara', stage: 'Bandar\'s cliff', about: 'A short, hard climb to Thulo Bandar.', intro: 'Up the cliff to win back the garland.',
  brief: ['Up there', 'He is sitting on the top of the cliff with the garland round his neck, throwing guava skins at the paragliders. No warm air will carry you up here. Climb, and get it back.'],
  width: 136, water: 13.2, finish: 123.5, chasm: { from: 25, depth: 11 },
  solids: [
    [-6, 16, 12], [13.2, 3, 10.8], [19.6, 4, 9.4], [26.8, 5, 7.6], [31.8, 9, 2], [58.8, 6, 2], [73.8, 5, 2],
    [78.8, 6, -.4], [84.8, 6, -2.6], [90.8, 9, -4.8], [99.8, 36.2, -6.8],
  ],
  ledges: [[62, -.6, 2.6, 2.6]],
  rings: [[44.4, -2.6], [50.2, -2.8], [55.8, -2.6]],
  cable: { x1: 40.2, x2: 59.4, y: -3.6, ground: 2 },
  bridge: { x: 64.8, y: 2, planks: 9 },
  camps: [[1.5, 12], [33, 2], [75, 2], [101.4, -6.8]],
  rockfall: { from: 77, to: 99, below: 2.4, x: 99, y: -10, stop: 77.6, every: 2.1 },
  foes: [
    { kind: 'monkey', x: 6, a: 4.6, b: 9.6, y: 12 }, { kind: 'monkey', x: 21, a: 20, b: 23.4, y: 9.4, throws: true }, { kind: 'monkey', x: 28.6, a: 27, b: 31, y: 7.6 },
    { kind: 'monkey', x: 37, a: 35.6, b: 40, y: 2 }, { kind: 'monkey', x: 63, a: 62, b: 64.6, y: -.6, throws: true }, { kind: 'monkey', x: 76.8, a: 76, b: 78.6, y: 2 },
  ],
  boss: { kind: 'bandar', name: 'Thulo Bandar', won: 'The garland is yours!', from: 105, to: 119, x: 115, y: -6.8, hp: 3, tip: 'Dodge fruit, jump shockwaves, stomp him when dizzy.' },
  marigolds: [[5, 11.3, 4], [13.4, 10.1, 3], [20, 8.7, 4], [27.4, 6.9, 4], [34.6, 1.3, 5], [42.8, .4, 5, -1], [48.4, .4, 5, -1], [54, .4, 5, -1], [62.2, -1.3, 3], [65.4, 1.6, 9, -.4], [80, -1.1, 4], [86, -3.3, 4], [92, -5.5, 6]],
  marigoldColumns: [[31, 6, 4]],
  pickups: [['momo', 30.4, 6.9], ['chiya', 38.6, 1.3], ['momo', 78, 1.3], ['momo', 97.6, -5.5], ['momo', 103.4, -7.5]],
  tips: [
    [0, 6, 'No more easy steps. Jump the gaps and keep climbing.'],
    [27, 31.8, 'Jump at the cliff, hold right, and keep jumping to climb.'],
    [75, 79, 'He is kicking rocks down at you!'],
    [100, 105, 'Thulo Bandar has the pagoda\'s garland. Get it back!'],
  ],
  scenery: [['house', -4, 12, 1], ['tree', 8, 12, .8], ['tree', 34.6, 2, .85], ['tree', 60, 2, .7], ['tree', 94, -4.8, .8], ['tree', 103, -6.8, 1], ['tree', 112, -6.8, 1.15], ['tree', 121, -6.8, .9], ['pagoda', 129.6, -6.8, .8]],
  poles: [[120.4, -6.8, 4]],
  prayerFlags: [[40.2, -3.6, 59.4, -3.6, 20], [120.4, -10.8, 129.6, -11.4, 30]],
  summitFlag: { x: 124.4, y: -6.8 },
} satisfies LevelData;
