// Janakpur, stage 3: inside the painting. Fish carry you, elephants wade, and the lotus and the sun open and close. The paint is smooth, so nobody climbs the walls. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Janakpur', stage: 'Inside the painting', about: 'A flat bright world where everything is alive.', intro: 'Through the wet paint, and out at the other side.',
  brief: ['Inside the painting', 'There is no shade in here and nothing is far away. A fish looks at you with one very big eye. It does not seem surprised.'],
  after: [['A hole in the wall', 'At the end of the painting there is an empty place. It has four legs, two ears and a trunk. Big wet footprints lead away from it, in four colours.'], ['Out again', '"Did you see our elephant?" the painters ask, when you fall out of the wall. "He was here this morning. We may have painted him a little too well."']],
  look: { painted: true, campTree: 'ptree', water: ['#2268b4', '#2268b4', '#1c4c86', '#00000000', '#00000000', '#00000000'] }, smooth: true,
  music: { step: .175, root: 261.63, notes: [0, , , 7, , , 5, , 4, 5, , , 7, , , 12, , , 10, , 9, 7, , , 0, , , 7, , 9, 10, , 9, 7, , 5, 4, , 5, 2, , , 0, , , , , ,] },
  width: 268, water: 13.2, finish: 251, chasm: { from: 119.6, to: 148.6, depth: 8.6 },
  solids: [
    [-6, 23.4, 11, 'mural'], [28.6, 11, 10, 'muralg'], [46.6, 4, 11.4, 'muraly'], [56, 12.6, 10, 'muralb'], [72, 3, 10, 'muraly'], [78.6, 3, 9.4, 'muralg'], [85, 21, 9, 'mural'], [106, 14, -5, 'muralg'],
    [134.8, 5.6, 1, 'muralb'], [149, 11, 6, 'muraly'], [171, 5.6, 10, 'muralg'], [186, 15, 9, 'muralb'], [210.4, 5.4, 10.4, 'muraly'], [222.6, 4.6, 10.2, 'muralg'], [228.6, 47, 9, 'mural'],
  ],
  blocks: [[65.6, 6.6, 1.6, 3.4, 'matka'], [240, 5.6, 1.6, 3.4, 'matka']],
  ledges: [[9, 7.8, 3, 0, 'pata'], [95, 6.2, 3, 0, 'patta'], [100.6, 3.8, 3, 0, 'patta'], [95.4, 1.2, 3, 0, 'patta'], [100.8, -1.4, 3, 0, 'patta'], [96, -4, 3, 0, 'patta'], [111, -8, 3, 0, 'pata'], [153, 2.8, 3, 0, 'pata'], [192.4, 5.6, 3, 0, 'pata']],
  fair: [
    ['machha', 21.6, 10, 4, { dx: 2.8, dy: .4, time: 7 }], ['gaja', 164.4, 10.6, 4, { dx: 2.6, time: 8 }], ['gaja', 179.2, 10.6, 4, { dx: 2.6, time: 8, lag: Math.PI }],
    ['machha', 204.4, 8.8, 4, { dx: 2, dy: .6, time: 6 }], ['machha', 217.2, 8.2, 4, { dx: 1.4, dy: .7, time: 6.4 }],
  ],
  blooms: [ // seconds open, seconds shut, and its place in the round
    ['lotus', 41.8, 10, 3.6, 4.4, 1.2, 0], ['lotus', 46.8, 9.4, 3.6, 4.4, 1.2, 1.9], ['lotus', 51.8, 10, 3.6, 4.4, 1.2, 3.8],
    ['sun', 123.8, -3.6, 3, 4, 1.4, 0], ['sun', 129.6, -1.4, 3, 4, 1.4, 1.4], ['sun', 142.8, 2.8, 3, 4, 1.4, 2.8],
    ['lotus', 211.4, 8.6, 3.6, 4.4, 1.2, 0], ['sun', 223.2, 7.6, 3.6, 4.4, 1.2, 2],
  ],
  camps: [[1.5, 11], [31.8, 10], [58.2, 10], [86.2, 9], [107.2, -5], [136, 1], [150.2, 6], [189.2, 9], [230.8, 9]],
  foes: [
    { kind: 'hans', x: 12, a: 8.6, b: 15.6, y: 11 }, { kind: 'mayur', x: 37.6, a: 36, b: 39.4, y: 10 }, { kind: 'hans', x: 63, a: 62.2, b: 65.4, y: 10 },
    { kind: 'rohu', x: 69.6, a: 68.9, b: 71.8 }, { kind: 'rohu', x: 76, a: 75.2, b: 78.4 }, { kind: 'rohu', x: 82.4, a: 81.8, b: 84.8 },
    { kind: 'mayur', x: 92, a: 90.4, b: 96, y: 9 }, { kind: 'pigeon', x: 98, a: 94, b: 104, y: 0 }, { kind: 'mayur', x: 116, a: 111.6, b: 119.6, y: -5 }, { kind: 'pigeon', x: 144, a: 141.6, b: 148, y: -.8 },
    { kind: 'hans', x: 156, a: 154.4, b: 159.8, y: 6 }, { kind: 'mayur', x: 196, a: 193.4, b: 199.8, y: 9 }, { kind: 'pigeon', x: 214, a: 210, b: 218, y: 4 }, { kind: 'hans', x: 237, a: 235, b: 239.8, y: 9 }, { kind: 'mayur', x: 246, a: 242, b: 250, y: 9 },
  ],
  marigolds: [
    [5, 10.3, 4], [9.4, 7.1, 3], [18, 8.6, 10, .4], [33, 9.3, 3], [42.4, 9, 3], [47.4, 8.4, 3], [52.4, 9, 3], [59.6, 9.3, 3], [69.6, 7.2, 2], [72.4, 9.3, 3], [76.2, 6.8, 2], [79, 8.7, 3], [87.6, 8.3, 4], [95.4, 5.5, 3], [101, 3.1, 3], [95.8, .5, 3], [101.2, -2.1, 3], [96.4, -4.7, 3],
    [108.8, -5.7, 3], [111.4, -8.7, 3], [123.8, -4.4, 3], [129.8, -2.2, 3], [138.2, .3, 2], [143.4, 2, 3], [151.6, 5.3, 3], [153.4, 2.1, 3], [162.4, 9, 9], [174.6, 9, 9], [190.6, 8.3, 3], [192.8, 4.9, 3], [202.6, 7, 6, .4], [212.2, 7.6, 3], [216, 6.2, 6, .4], [224.2, 6.6, 3], [232.4, 8.3, 4], [243, 8.3, 6],
  ],
  pickups: [['momo', 37.6, 9.3], ['chiya', 60.6, 6.8], ['momo', 80, 6.2], ['momo', 104.6, 8.3], ['momo', 118.4, -5.7], ['chiya', 154.4, 5.3], ['momo', 158.4, 5.3], ['momo', 198.4, 8.3], ['momo', 242.4, 8.3]],
  tips: [
    [0, 7, 'This is how the women of Mithila paint: double lines, bright colours, and no empty space.'],
    [14, 22, 'A fish, for good luck. Ride it.'],
    [39, 45, 'The lotus shuts when it is tired. Watch it tremble, and move on.'],
    [68, 74, 'Bubbles mean that a fish is about to leap.'],
    [89, 95, 'The tree has a leaf for every step.'],
    [117, 123, 'The suns go down, one after the other. So do you.'],
    [159, 166, 'Elephants do not mind wet feet.'],
    [199, 206, 'Fish, flower, fish, sun.'],
    [246, 252, 'Something very big was standing here.'],
  ],
  scenery: [
    ['pghar', -3.4, 11, 1], ['pmor', 7, 11, .8], ['pbamboo', 14.4, 11, .9], ['pfishes', 23, 5, 1], ['pkamal', 38, 10, .9], ['psurya', 47, 3.4, .9], ['pghar', 62.6, 10, .95], ['pkamal', 73.5, 10, .8], ['pfishes', 74, 4, .9], ['pkamal', 80, 9.4, .7], ['pbamboo', 90.4, 9, 1], ['lifetree', 99.5, 9, 1],
    ['pmor', 114.6, -5, 1], ['pbamboo', 118, -5, .8], ['pfishes', 128, 6, 1.1], ['pkamal', 139, 1, .7], ['pghar', 157, 6, .9], ['pfishes', 168, 5, 1], ['psurya', 180, 3.6, .8], ['pmor', 193.4, 9, .9], ['pbamboo', 198.6, 9, .8], ['pfishes', 206, 3.4, 1],
    ['pkamal', 234, 9, 1], ['pbamboo', 238.4, 9, 1], ['pghar', 245, 9, 1.05], ['pgap', 255, 9, 1.2], ['ptree', 261, 9, 1.2], ['pmor', 265.6, 9, 1],
  ],
  summitFlag: { x: 252, y: 9 },
} satisfies LevelData;
