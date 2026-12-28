// Mustang, stage 2: inside the sky caves. Prayer wheels hold the stone doors open for a while, and the old shelves crumble. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Mustang', stage: 'The sky caves', about: 'Spin the prayer wheels, then run before the doors close.', intro: 'Up inside the cliff, to the hermits of the sky caves.',
  brief: ['Inside the mountain', 'The caves are cut deep into the cliff, one above another. Nobody has swept the floors for a hundred years. Some of them are not really floors any more.'],
  after: [['Tea with the hermits', 'They cook your rice, pour you butter tea and laugh at your face when you taste it. "Pasang pulled that same face," says one. "He lives by the city gate now. But look at that sky. The wind is bringing the whole valley with it."']],
  look: { cave: true, campTree: 'cairn', dark: { r: 235, a: .5 } },
  music: { step: .19, root: 196, notes: [0, , , , , 7, , , , 5, , , 7, , , 10, , , 7, , , , , , 12, , , 10, , , 7, , , 5, , , 3, , , 5, , , 0, , , , , ,] },
  width: 190, water: 13.2, finish: 175,
  chasm: [{ from: 34, depth: 9 }, { from: 88, depth: -3 }, { from: 128, depth: -2 }],
  halls: [[17.6, -1.4, 52.8, 26], [70.2, -14, 5.8, 38], [76, -16.6, 52.6, 41]],     // the hollow parts of the cliff: x, top, width, height
  solids: [[-6, 20, 11], [17.6, 18, 3.6], [41.6, 5, 3.6], [60, 16, 2.4], [76, 12, -9.6], [107, 21.6, -11.4], [137.6, 5, -11], [147.4, 4, -13.2], [156, 34, -14.8]],
  blocks: [ // walls and ceilings, a boulder, and doors with the name of their wheel
    [22, -4, 48.2, 2.6, 'cave'], [60, -14, 10.2, 10, 'cave'], [33, -1.4, 1.2, 5, 'door', 'a'], [65.4, -1.4, 1.4, 3.8, 'boulder'], [68.8, -1.4, 1.2, 3.8, 'door', 'b'],
    [80, -19, 48.6, 2.4, 'cave'], [126, -16.6, 1.2, 5.2, 'door', 'c'],
  ],
  wheels: [[25, 3.6, 'a', 4], [61.6, 2.4, 'b', 3.6], [112.4, -11.4, 'c', 4.4]],         // x, ground, door, seconds
  bridge: [{ x: 35.6, y: 3.6, planks: 6, flat: true }, { x: 48.8, y: 2.6, planks: 3, flat: true }, { x: 54.6, y: 1.6, planks: 3, flat: true }, { x: 90.6, y: -10, planks: 3, flat: true }, { x: 96.2, y: -11, planks: 3, flat: true }, { x: 101.8, y: -12, planks: 3, flat: true }],
  icicles: [[116, -16.6], [119, -16.6], [122, -16.6]],
  winds: [[14, .6, 3.6, 14, 'up'], [72.6, -13, 3.3, 15.4, 'up'], [128.8, -18, 8.6, 9, 'east', 3, 1.4], [142.8, -20, 4.4, 8, 'east', 3, 1.4]],
  camps: [[1.5, 11], [19, 3.6], [42.6, 3.6], [77.4, -9.6], [108.2, -11.4], [138.6, -11], [157.4, -14.8]],
  foes: [
    { kind: 'kukur', x: 9.6, a: 7, b: 12.6, y: 11 }, { kind: 'bat', x: 29, a: 27, b: 32.6, y: 1.6 }, { kind: 'bat', x: 45, a: 42.6, b: 48, y: 1 }, { kind: 'bat', x: 58, a: 53, b: 60, y: -.4 },
    { kind: 'naur', x: 84, a: 81.4, b: 87.6, y: -9.6 }, { kind: 'bat', x: 94, a: 89, b: 97, y: -13.4 }, { kind: 'bat', x: 104, a: 99, b: 107, y: -14.6 },
    { kind: 'giddha', x: 145, a: 140, b: 150, y: -17.4 }, { kind: 'naur', x: 163, a: 160.4, b: 168, y: -14.8 },
  ],
  marigolds: [
    [5, 10.3, 4], [20.6, 2.9, 4], [28, 2.9, 5], [36, 3, 6], [42.6, 2.9, 4], [49, 1.9, 3], [54.8, .9, 3], [61.4, 1.7, 4], [70.4, 1.7, 2], [78.6, -10.3, 4], [84, -12.4, 4, .8], [90.8, -10.7, 3], [96.4, -11.7, 3], [102, -12.7, 3],
    [109.6, -12.1, 3], [114, -12.1, 9], [130, -13.6, 7, 1], [138.4, -11.7, 4], [143, -13.8, 5, .8], [148, -13.9, 3], [152, -15.8, 4, .8], [159, -15.5, 4], [168, -15.5, 5],
  ],
  marigoldColumns: [[15.8, 9, 5], [74.2, .6, 11]],
  pickups: [['momo', 31, 2.9], ['chiya', 45.8, 2.9], ['momo', 63.6, 1.7], ['momo', 87, -10.3], ['momo', 111, -12.1], ['momo', 141.6, -11.7], ['chiya', 150.4, -13.9], ['momo', 159.4, -15.5]],
  tips: [
    [9, 14.6, 'Warm air rises out of the caves. Step in and let it lift you.'],
    [19, 25, 'Walk past the prayer wheel to spin it. The door stays open only while it turns.'],
    [34, 36, 'Old shelves. They crumble, so keep moving.'],
    [60, 65.4, 'Spin the wheel, charge the rock, and run!'],
    [77, 81, 'Hajurba never came up here. But someone scratched a small doko on this wall.'],
    [108, 113, 'Loose stones hang over this one. Do not stop.'],
    [129, 131, 'Out in the wind again. Jump with it.'],
    [158, 163, 'Butter lamps. The hermits are home.'],
  ],
  scenery: [
    ['darchog', 4, 11, 1], ['mani', 6.6, 11, .7], ['butter', 21.4, 3.6, 1], ['butter', 29.6, 3.6, 1], ['butter', 44, 3.6, 1], ['butter', 63.4, 2.4, 1], ['butter', 82, -9.6, 1], ['butter', 109.4, -11.4, 1], ['butter', 124, -11.4, 1],
    ['darchog', 139.6, -11, 1], ['darchog', 150, -13.2, .8], ['butter', 160, -14.8, 1], ['chorten', 165, -14.8, .9], ['butter', 170, -14.8, 1], ['darchog', 173.4, -14.8, 1.1], ['gompa', 182, -14.8, .9],
  ],
  summitFlag: { x: 175.8, y: -14.8 },
} satisfies LevelData;
