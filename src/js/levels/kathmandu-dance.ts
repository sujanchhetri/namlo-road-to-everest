// Kathmandu, stage 3: a short hard run through the last night of the festival to the Lakhey. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Kathmandu', stage: 'The last dance', about: 'A short, hard run to the Lakhey.', intro: 'The drums have started. Get the mask to Durbar Square.',
  brief: ['The last night', 'The drums have started already. The Lakhey is dancing alone in Durbar Square, and he is not in a patient mood.'],
  width: 150, water: 13.2, finish: 136,
  solids: [[-6, 29.6, 11], [30, 5, 9.6], [39, 5, 7, 'newar'], [47.4, 5, 5, 'newar'], [55.8, 5, 3.4, 'newar'], [79, 5, 3.4, 'newar'], [97.8, 52.2, 11]],
  blocks: [[18.4, 5.4, 1.5, 5.6, 'crate']],
  bridge: { x: 23.6, y: 11, planks: 6 },
  cable: { lights: true, x1: 60.2, x2: 79.6, y: -2.2, ground: 3.4 },
  rings: [[64.4, -1.2], [70.2, -1.4], [75.8, -1.2]],
  boats: [[85.4, 92.6, 70, 'rath', 7]],
  awnings: [[35.6, 9.4, 2.2]],
  camps: [[1.5, 11], [39.8, 7], [80, 3.4], [110.6, 11]],
  foes: [
    { kind: 'tempo', x: 12, a: 6, b: 17.4, y: 11 }, { kind: 'monkey', x: 21.6, a: 20.6, b: 23.4, y: 11 }, { kind: 'monkey', x: 32.4, a: 31, b: 34.8, y: 9.6, throws: true }, { kind: 'pigeon', x: 45, a: 43, b: 48.6, y: 3.4 }, { kind: 'monkey', x: 50, a: 47.8, b: 52, y: 5 },
    { kind: 'pigeon', x: 54, a: 51.4, b: 57, y: 1.6 }, { kind: 'monkey', x: 82, a: 81.4, b: 83.8, y: 3.4 }, { kind: 'tempo', x: 102, a: 98.6, b: 109, y: 11 },
  ],
  boss: { kind: 'lakhey', name: 'Lakhey', won: 'He bows and dances on!', from: 114, to: 130, x: 126, y: 11, hp: 3, tip: 'Jump his stamps and his whirl. When he spins himself dizzy, catch his mask and give it back.' },
  marigolds: [[5, 10.3, 4], [12, 8, 5, 1], [24, 10.5, 6, -.4], [31, 8.9, 4], [40, 6.3, 4], [44.4, 4, 4, .8], [48.2, 4.3, 4], [52.8, 2.4, 4, .8], [56.6, 2.7, 4], [62.8, 1.8, 5, -1], [68.4, 1.8, 5, -1], [74, 1.8, 5, -1], [86.4, 5.8, 7], [100, 10.3, 4]],
  pickups: [['momo', 22.6, 10.3], ['chiya', 43, 6.3], ['momo', 59.6, 2.7], ['momo', 108, 10.3], ['momo', 112.4, 10.3]],
  tips: [[0, 5, 'Hurry! Jump the tempos.'], [15, 18.4, 'Charge!'], [80, 86, 'Drop onto the chariot.'], [109, 114, 'The Lakhey is dancing in the square.']],
  scenery: [
    ['stall', -3, 11, 1], ['lamps', 4, 11, 1], ['stall', 9, 11, .9], ['lamps', 20.6, 11, 1], ['lamps', 99.4, 11, 1], ['stall', 104, 11, 1], ['lamps', 113, 11, 1],
    ['temple', 120.4, 11, .82], ['lamps', 132.4, 11, 1], ['temple', 142, 11, 1.2],
  ],
  summitFlag: { x: 136.8, y: 11 },
} satisfies LevelData;
