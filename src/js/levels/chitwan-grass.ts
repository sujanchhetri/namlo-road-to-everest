// Chitwan, stage 3: a short hard run through the grassland to Gaida. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Chitwan', stage: 'Gaida\'s grass', about: 'A short, hard run to Gaida the rhino.', intro: 'Through the marsh to the rhino who will not move.',
  brief: ['On the path', 'Gaida will not let anyone through the grassland. The rangers say that he only respects someone who stands up to him.'],
  width: 146, water: 13.2, finish: 132.5,
  solids: [[-6, 16, 11], [13.8, 1.8, 9.8], [18.4, 1.8, 8.4], [23, 1.8, 9.6], [27.4, 15.8, 11], [47.8, 3, 9], [55.6, 3, 7.6], [63.6, 4, 9], [78, 10, 11], [106, 40, 11]],
  ledges: [[36, 8.4, 2.6, 2.6]],
  boats: [[68.8, 73.4, 66, 'elephant']],
  cable: { trees: true, x1: 87.4, x2: 106.6, y: 4.8, ground: 11 },
  rings: [[91.6, 6.4], [97.4, 6.2], [103, 6.4]],
  camps: [[1.5, 11], [28.4, 11], [64.4, 9], [79, 11], [107.4, 11]],
  foes: [
    { kind: 'boar', x: 7, a: 5, b: 9.8, y: 11 }, { kind: 'croc', x: 11.4 }, { kind: 'croc', x: 16.6 }, { kind: 'croc', x: 21.2 }, { kind: 'croc', x: 25.6 },
    { kind: 'boar', x: 34, a: 31, b: 38, y: 11 }, { kind: 'boar', x: 41, a: 38.4, b: 43, y: 11 }, { kind: 'monkey', x: 37, a: 36, b: 38.6, y: 8.4, throws: true },
    { kind: 'croc', x: 45 }, { kind: 'croc', x: 52.6 }, { kind: 'monkey', x: 57, a: 55.8, b: 58.4, y: 7.6 }, { kind: 'croc', x: 60.8 }, { kind: 'croc', x: 68 }, { kind: 'croc', x: 76.4 },
    { kind: 'boar', x: 84, a: 81.4, b: 87.6, y: 11 },
  ],
  boss: { kind: 'gaida', name: 'Gaida', won: 'He trots off home!', from: 111, to: 127, x: 123.5, y: 11, hp: 3, tip: 'Jump over his charge. When he hits the gate he gets dizzy: stomp him.' },
  marigolds: [[4, 10.3, 3], [14, 9.1, 2], [18.6, 7.7, 2], [23.2, 8.9, 2], [30, 10.3, 4], [36.2, 7.7, 3], [44, 8.2, 4, 1], [48, 8.3, 3], [51.8, 6.4, 4, .8], [55.8, 6.9, 3], [59.4, 6.6, 4, .8], [69.4, 9.6, 5], [80.6, 10.3, 4], [89.8, 9.6, 5, -1], [95.4, 9.6, 5, -1], [101, 9.6, 5, -1]],
  pickups: [['momo', 42, 10.3], ['chiya', 49.6, 8.3], ['momo', 66.8, 8.3], ['momo', 86, 10.3], ['momo', 109.4, 10.3]],
  tips: [[0, 6, 'Sunrise. The crocodiles are hungry, so keep moving.'], [44, 48, 'Jump again in the air to reach the far banks.'], [107, 111, 'Something big is standing on the path...']],
  scenery: [
    ['hut', -4.6, 11, .9], ['reeds', 3, 11, 1], ['sal', 30.6, 11, 1], ['reeds', 33, 11, 1.1], ['reeds', 40, 11, 1], ['simal', 82, 11, .9], ['reeds', 85, 11, 1],
    ['reeds', 112, 11, 1.1], ['simal', 118.4, 11, 1.1], ['reeds', 121.6, 11, 1.2], ['reeds', 125, 11, 1], ['reeds', 130, 11, .9], ['hut', 137, 11, 1], ['sal', 143, 11, 1.1],
  ],
  summitFlag: { x: 133.4, y: 11 },
} satisfies LevelData;
