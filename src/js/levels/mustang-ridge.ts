// Mustang, stage 3: a short hard run along the windy ridge to the snow leopard. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Mustang', stage: 'The leopard\'s ridge', about: 'A short, hard run to Hiun Chituwa, the snow leopard.', intro: 'Over the ridge, back to the gate of Lo Manthang.',
  brief: ['The ridge', 'The short way to the city runs along the ridge, and here the air is clear. There are paw prints in the dust, very large and very fresh.'],
  people: [['pasang', 121.6, -1.4]],
  width: 138, water: 13.2, finish: 119, chasm: [{ from: 9, depth: 10 }, { from: 38, depth: 7 }],
  look: { street: -1.4 },
  solids: [[-6, 16, 5], [16.8, 5, 4], [25.8, 3, 2.6], [32, 7, 1.4], [43.8, 3, -1], [54, 6, -1.4], [78, 6, -1.4], [92, 46, -1.4]],
  blocks: [[55.4, -9.4, 4.6, 3, 'stone'], [57.4, -6.4, 1.4, 5, 'boulder']],
  winds: [[9.6, -2, 7.6, 7, 'east', 3, 1.2], [39.2, -5, 4.2, 14, 'up', 3, 1.2], [46.8, -7, 7.4, 8, 'east', 3, 1.4]],
  cable: { x1: 59.4, x2: 78.6, y: -7, ground: -1.4 },
  rings: [[63.6, -6], [69.4, -6.2], [75, -6]],
  bridge: { x: 84, y: -1.4, planks: 8 },
  camps: [[1.5, 5], [32.8, 1.4], [54.8, -1.4], [79, -1.4], [94, -1.4]],
  foes: [
    { kind: 'naur', x: 6, a: 4.6, b: 9.6, y: 5 }, { kind: 'giddha', x: 14, a: 10, b: 20, y: -1 }, { kind: 'naur', x: 19, a: 17.2, b: 21.6, y: 4 }, { kind: 'kukur', x: 36, a: 33.6, b: 38.8, y: 1.4 },
    { kind: 'giddha', x: 50, a: 46, b: 55, y: -6.4 }, { kind: 'kukur', x: 81.4, a: 80.4, b: 84, y: -1.4 }, { kind: 'giddha', x: 88, a: 84, b: 92, y: -6 },
  ],
  boss: { kind: 'chituwa', name: 'Hiun Chituwa', won: 'She slips back to the snow!', from: 98, to: 114, x: 108, y: -1.4, hp: 3, tip: 'She pounces from the crags. Keep moving, jump her skid, and stomp her when she hits the gate.' },
  marigolds: [[3.6, 4.3, 3], [11, 2, 5, 1], [17.6, 3.3, 4], [26.2, 1.9, 2], [33, .7, 5], [44, -1.7, 3], [48.4, -3.4, 5, .8], [54.6, -2.1, 3], [62, -3, 5, -1], [67.6, -3, 5, -1], [73.2, -3, 5, -1], [84.6, -1.8, 8, -.4]],
  marigoldColumns: [[41.2, 3.4, 4]],
  pickups: [['momo', 27.6, 1.9], ['chiya', 38, .7], ['momo', 56.4, -2.1], ['momo', 83, -2.1], ['momo', 96.4, -2.1]],
  tips: [[6, 10, 'Wait for the gust, then jump.'], [38, 40, 'Step in when the wind rises.'], [55, 57.4, 'Charge!'], [94, 98, 'Two pale eyes on the crag...']],
  scenery: [
    ['darchog', 3, 5, 1], ['darchog', 8, 5, 1.1], ['chorten', 18.6, 4, .7], ['darchog', 37.6, 1.4, 1], ['darchog', 45, -1, .8], ['mani', 95, -1.4, .7], ['crag', 99.75, -1.4, 1], ['crag', 112.25, -1.4, 1], ['gompa', 106, -1.4, .9], ['darchog', 116, -1.4, 1], ['gate', 126.4, -1.4, 1],
  ],
  prayerFlags: [[59.4, -7, 78.6, -7, 20]],
  summitFlag: { x: 119.8, y: -1.4 },
} satisfies LevelData;
