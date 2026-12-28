// Chitwan, stage 3: over the river at first light. Logs drift by, elephants wade, and bubbles give the crocodiles away. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Chitwan', stage: 'The river crossing', about: 'Logs, canoes and elephants in the morning mist. Mind the bubbles.', intro: 'Back over the wide river before the sun is up.',
  brief: ['First light', 'The night rain has pulled half the forest into the river. The ferryman looks at the logs going by, looks at your full doko, and goes back to bed. You will have to find your own way over.'],
  after: [['Dry feet, nearly', 'The mist lifts, and the grassland lies in front of you. A Tharu fisherman is standing at the edge of it with his net on his shoulder. "He is there again," he whispers. "On the path."']],
  people: [['fisher', 4.6, 11]],
  look: { mist: true, grass: ['#3f6f4a', '#8fb066', '#bccb8a'], water: ['#e6cfd0', '#8f9fb4', '#34506a', '#a9b4c43d', '#2c456040', '#fff0ea'] },
  music: { step: .18, root: 246.94, notes: [0, , , , 7, , 9, , , 7, , , 4, , , 2, , 4, 7, , , , , , 9, , , 12, , , 9, , 7, 4, , , 2, , , 4, , 2, 0, , , , , ,] },
  width: 282, water: 13.2, finish: 267,
  solids: [
    [-6, 20, 11], [26.6, 7, 11], [48.4, 9, 10.6], [78.8, 8, 10.4], [90.6, 2, 11.2], [95.6, 2, 11.2], [100.6, 2, 11], [105.6, 2, 11.2], [110.6, 2, 11.2], [115.2, 1.8, 11.2],
    [119, 10, 10.2], [151, 8, 10.8], [186.2, 13.8, 10], [218.8, 8, 10], [237, 2.8, 10.6], [252.4, 29.6, 10.6],
  ],
  ledges: [
    [88.6, 7.8, 2.8, 0, 'bough'], [93.4, 5.4, 2.8, 0, 'bough'], [98.4, 3.2, 3, 0, 'bough'], [103.8, 2.4, 4, 0, 'bough'], [110, 4.2, 3, 0, 'bough'], [115, 6.8, 2.8, 0, 'bough'],
    [194.4, 7.4, 2.6, 2.6],
  ],
  logs: [ // from, to, speed, how many. A minus sign: against you
    [14.4, 23.6, 55, 2], [45.6, 33.8, -46, 3], [129.4, 148, 78, 4], [215.6, 200.4, -52, 4], [227.2, 233.8, 60, 2], [249.4, 240.2, -58, 2],
  ],
  boats: [[60.2, 66.2, 52, 'elephant'], [70.6, 74.2, 56, '#8a5a38'], [161.4, 165, 48, 'elephant'], [169.8, 173.6, 58, 'elephant'], [178.2, 181.4, 50, 'elephant']],
  cable: { trees: true, x1: 199, x2: 219.6, y: 3.6, ground: 10 },
  rings: [[203, 5.4], [208.8, 5.2], [214.6, 5.4]],
  camps: [[1.5, 11], [27.8, 11], [49.6, 10.6], [80, 10.4], [120.4, 10.2], [152.4, 10.8], [187.6, 10], [221.2, 10], [253.8, 10.6]],
  foes: [
    { kind: 'boar', x: 11, a: 9, b: 13.6, y: 11 }, { kind: 'croc', x: 39.6 }, { kind: 'boar', x: 55, a: 53.4, b: 57, y: 10.6 }, { kind: 'croc', x: 69.4 }, { kind: 'croc', x: 77.6 },
    { kind: 'croc', x: 93.6 }, { kind: 'croc', x: 98.6 }, { kind: 'croc', x: 103.6 }, { kind: 'croc', x: 108.6 }, { kind: 'croc', x: 113.4 }, { kind: 'monkey', x: 105.6, a: 104, b: 107.4, y: 2.4 },
    { kind: 'boar', x: 126, a: 124.4, b: 128.8, y: 10.2 }, { kind: 'croc', x: 137.4 }, { kind: 'croc', x: 145.4 }, { kind: 'boar', x: 157.4, a: 156.4, b: 158.9, y: 10.8 }, { kind: 'croc', x: 168.8 }, { kind: 'croc', x: 177.2 },
    { kind: 'monkey', x: 195.4, a: 194.4, b: 197, y: 7.4, throws: true }, { kind: 'croc', x: 208.4 }, { kind: 'croc', x: 240.6 }, { kind: 'boar', x: 262, a: 259, b: 265.6, y: 10.6 },
  ],
  marigolds: [
    [5.6, 10.3, 4], [16, 11, 7, 1], [29.4, 10.3, 4], [35.4, 11, 4, .6], [42, 11, 5, .6], [51, 9.9, 3], [61.4, 9.8, 6], [71.6, 11.4, 4], [82, 9.7, 4], [90.8, 10.5, 2], [100.8, 10.3, 2], [110.8, 10.5, 2],
    [88.8, 7.1, 3], [93.6, 4.7, 3], [98.6, 2.5, 3], [104, 1.7, 4], [110.2, 3.5, 3], [115.2, 6.1, 3], [122.4, 9.5, 3], [131, 10.8, 5, .6], [139, 10.8, 5, .6], [154.6, 10.1, 2], [162, 9.8, 4], [171, 9.8, 4], [179, 9.8, 4],
    [189.8, 9.3, 4], [194.6, 6.7, 3], [201.2, 8.6, 5, -1], [207, 8.4, 5, -1], [212.6, 8.6, 5, -1], [223.4, 9.3, 3], [229, 10.8, 4, .6], [237.2, 9.9, 3], [243, 10.8, 5, .6], [255.4, 9.9, 3],
  ],
  pickups: [['momo', 32.4, 10.3], ['chiya', 56.6, 9.9], ['momo', 85.4, 9.7], ['momo', 106.6, 1.7], ['chiya', 128, 9.5], ['momo', 155.2, 8.8], ['momo', 198, 9.3], ['momo', 225.4, 9.3], ['momo', 258.6, 9.9]],
  tips: [
    [0, 6, 'The far bank is a long way off. Hop over on whatever floats.'],
    [10.6, 14.6, 'A log carries you, but it sinks under your weight. Keep hopping.'],
    [30, 34, 'These drift the other way. Do not stand and wait.'],
    [36, 40, 'Bubbles mean a crocodile. Let it jump, then go.'],
    [54, 58, 'An elephant does not mind one more load.'],
    [83, 87, 'Low road or high road? The stones are quick, the treetops have no teeth.'],
    [125, 129, 'A log jam. Go from one to the next and never look back.'],
    [153, 158, 'Hajurba: "I thanked every elephant by name. Pasang gave them the names."'],
    [196, 199, 'Swing on the vines, or trust the logs below.'],
    [222, 227, 'Log, island, log. The sun is nearly up.'],
    [255, 260, 'Firm ground. And very large footprints.'],
  ],
  scenery: [
    ['hut', -4.6, 11, .95], ['canoe', 8.2, 11, 1], ['simal', 7, 11, .85], ['reeds', 13, 11, 1], ['reeds', 27, 11, .9], ['simal', 31.6, 11, .7], ['snag', 40.4, 14.4, 1], ['reeds', 52.8, 10.6, 1.1], ['reeds', 55.4, 10.6, 1], ['sal', 54, 10.6, .9],
    ['reeds', 82.6, 10.4, 1], ['sal', 84.6, 10.4, 1.3], ['reeds', 91.6, 11.2, .6], ['reeds', 101.6, 11, .6], ['reeds', 111.6, 11.2, .6], ['reeds', 123, 10.2, 1], ['sal', 126.4, 10.2, 1.2], ['snag', 141, 14.2, 1.1], ['canoe', 156.2, 10.8, .9], ['reeds', 154.6, 10.8, 1], ['reeds', 158, 10.8, .8],
    ['hut', 190.8, 10, .8], ['reeds', 190, 10, .9], ['reeds', 198, 10, 1], ['simal', 224, 10, .8], ['reeds', 226, 10, .9], ['reeds', 238.4, 10.6, .8], ['snag', 246, 14.4, .9],
    ['reeds', 256, 10.6, 1.1], ['simal', 258.6, 10.6, 1], ['reeds', 261, 10.6, 1.2], ['canoe', 270.6, 10.6, 1], ['hut', 273.4, 10.6, 1], ['sal', 278.6, 10.6, 1.1], ['reeds', 265.6, 10.6, 1],
  ],
  summitFlag: { x: 267.8, y: 10.6 },
} satisfies LevelData;
