// Kathmandu, stage 2: kite day. The rings hang from kites, so they drift with the wind. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Kathmandu', stage: 'Kite day', about: 'Swing from drifting kites, high over the lanes.', intro: 'Over the rooftops by kite string to the mask maker.',
  brief: ['Kite day', 'The lanes are packed with people, but the sky is packed with kites. Their strings are strong. Hajurba would say: do not look down. Pasang would say: look!'],
  after: [['As good as new', 'The mask maker works without a word: a little clay, a little red, one line of gold. "Tonight is the last night," he says. "Run. The Lakhey will not dance without it."']],
  look: { day: true, base: 17, water: ['#b8a6a8', '#8d7a8a', '#4d3f58', '#ffffff18', '#3a2f4a40', '#ffe6c833'] },
  music: { step: .135, root: 293.66, notes: [0, , 4, 7, , 9, 12, , 9, 7, , 4, 7, , 9, 7, , 4, 2, , , , , , 14, , 12, 9, , 12, 7, , 9, 4, , 7, 2, , 4, 0, , , , , , , , ,] },
  width: 244, water: 16.4, finish: 229,
  solids: [
    [-6, 20, 8, 'newar'], [17.4, 6, 7, 'newar'], [28, 7, 5.6, 'newar'], [43.4, 6.4, 5.6, 'newar'], [54.4, 4.6, 7.4, 'newar'], [63.6, 6, 3.4, 'newar'], [89.4, 8, 3.4, 'newar'],
    [97.4, 25.6, 9], [128.4, 6, 4.6, 'newar'], [142.6, 5, 2, 'newar'], [151, 4.4, .2, 'newar'], [159.4, 5, -1.6, 'newar'], [186.4, 6, -1.6, 'newar'], [195.8, 4.4, .6, 'newar'], [203.4, 4.4, 2.8, 'newar'], [211, 33, 5],
  ],
  blocks: [[94.4, .6, 1.5, 2.8, 'crate'], [112.4, 6.2, 1.5, 2.8, 'crate']],
  ledges: [[105, 6.4, 2.6, 2.6], [218, 2.4, 2.6, 2.6]],
  awnings: [[60, 8.6, 2.4], [124.2, 8.4, 2.6]],
  rings: [ // x, y, how far it drifts across and up, seconds for one round, and its place in the round
    [39.2, 1, 1.1, .3, 4.4, 0], [73.4, -1, 1.2, .3, 4.4, 0], [79.5, -1.2, 1.2, .3, 4.4, 1.4], [85.4, -1, 1.2, .3, 4.4, 2.8], [138.4, -1.4, .5, 1.2, 5, 0],
    [168.4, -6.2, 1.7, .4, 5, 0], [175.4, -6.6, 1.7, .4, 5, 2.4], [182.2, -6.2, 1.7, .4, 5, 4.6],
  ],
  camps: [[1.5, 8], [28.8, 5.6], [44.4, 5.6], [64.6, 3.4], [90.4, 3.4], [128.8, 4.6], [160.2, -1.6], [187.4, -1.6], [212.2, 5]],
  foes: [
    { kind: 'monkey', x: 9, a: 7, b: 13.6, y: 8 }, { kind: 'monkey', x: 20, a: 18, b: 23, y: 7, throws: true }, { kind: 'pigeon', x: 25, a: 23, b: 28.6, y: 4.4 }, { kind: 'pigeon', x: 52, a: 49, b: 56, y: 3.6 },
    { kind: 'monkey', x: 57, a: 54.8, b: 58.8, y: 7.4 }, { kind: 'tempo', x: 104, a: 101, b: 111.6, y: 9 }, { kind: 'monkey', x: 106, a: 105, b: 107.6, y: 6.4, throws: true }, { kind: 'tempo', x: 117, a: 114.4, b: 122.6, y: 9 },
    { kind: 'pigeon', x: 149, a: 146, b: 152, y: -1.4 }, { kind: 'monkey', x: 153, a: 151.4, b: 155, y: .2 }, { kind: 'pigeon', x: 157.6, a: 155, b: 160, y: -3.4 },
    { kind: 'monkey', x: 197.6, a: 196, b: 200, y: .6, throws: true }, { kind: 'pigeon', x: 202, a: 199, b: 205, y: -1 }, { kind: 'monkey', x: 220, a: 217, b: 225, y: 5 }, { kind: 'monkey', x: 219, a: 218, b: 220.6, y: 2.4, throws: true },
  ],
  marigolds: [
    [5, 7.3, 4], [14.6, 6, 3, .8], [18.4, 6.3, 4], [24.4, 5, 4, 1], [30.6, 4.9, 4], [37, 4, 6, -1], [45.4, 4.9, 4], [50.6, 4.6, 4, .8], [55, 6.7, 3], [64.6, 2.7, 4], [71.4, 2, 6, -1], [77.4, 2, 6, -1], [83.4, 2, 5, -1], [91, 2.7, 3],
    [99.6, 8.3, 4], [105.4, 5.7, 3], [115, 8.3, 6], [129.4, 3.9, 4], [136.4, 1.8, 6, -1], [143.4, 1.3, 4], [147.8, -.4, 4, .8], [151.6, -.5, 4], [156, -2.2, 4, .8], [160.4, -2.3, 4], [166, -3, 6, -1], [173, -3, 6, -1], [180, -3, 6, -1], [187.6, -2.3, 4], [196.4, -.1, 3], [204, 2.1, 3], [214, 4.3, 4], [218.4, 1.7, 3], [223, 4.3, 5],
  ],
  marigoldColumns: [[61, 6.8, 4], [125.4, 6.6, 4]],
  pickups: [['momo', 34, 4.9], ['chiya', 48.8, 4.9], ['momo', 68.6, 2.7], ['momo', 96.6, 2.7], ['momo', 111, 8.3], ['chiya', 121.6, 8.3], ['momo', 146.6, 1.3], ['momo', 163.4, -2.3], ['momo', 191.4, -2.3], ['momo', 216, 4.3]],
  tips: [
    [28, 35, 'Kites! Jump, hold Hook near one, and swing across.'],
    [64, 70, 'They drift with the wind. Wait until one comes your way.'],
    [90, 94.4, 'Charge through the crates.'],
    [98, 101, 'Hajurba: "He bought a kite here. It lasted one hour."'],
    [129, 135, 'This one rises and falls.'],
    [160, 165, 'The high kites, over New Road. Hold on.'],
    [213, 218, 'The mask maker\'s lane.'],
  ],
  scenery: [
    ['tree', -3, 8, .8], ['chaitya', 4, 8, .7], ['stall', 98.8, 9, .9], ['stall', 108, 9, 1], ['lamps', 102, 9, 1], ['chaitya', 119, 9, .8], ['tree', 121.4, 9, .7], ['chaitya', 190.6, -1.6, .6],
    ['tree', 213.6, 5, .8], ['shikhara', 224, 5, .9], ['stall', 230.6, 5, 1], ['temple', 238.4, 5, .8],
  ],
  prayerFlags: [[-4, 4.4, 4, 5.6, 24], [212, 1, 224, .6, 30]],
  summitFlag: { x: 229.8, y: 5 },
} satisfies LevelData;
