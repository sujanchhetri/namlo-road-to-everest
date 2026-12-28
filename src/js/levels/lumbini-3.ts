// Lumbini, stage 3: the old city by full moon. Light the oil lamps and the stone doors open; the brick floors are two thousand years old and behave like it. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Lumbini', stage: 'The old bricks', about: 'Light the lamps by full moon, and mind the floor.', intro: 'By full moon, to the oldest walls of the plain.',
  brief: ['The city under the grass', 'Two and a half thousand years ago this was a city, with streets, wells and gates. Then everybody forgot it. The people with the brushes want to see it once by lamp light, the way it was.'],
  after: [['Lights in the old streets', 'For one night there are lamps in the windows again. Nobody says anything for a while. Then someone passes the tea around.'], ['Somebody very tall', '"You came by the marsh?" they ask you. "Then you will meet Saras. He is taller than you, and he dances every morning. He does not let anyone through who will not dance with him."']],
  people: [['digger', 5, 11], ['digger', 244.6, 5]],
  look: {
    light: 'moon', cave: true, campTree: 'pier', hay: false, dark: { r: 250, a: .46 },
    ground: ['#33283c', '#54424c', '#634e54', '#443440', '#75605e'], grass: ['#3a4a44', '#66745a', '#94986c'], water: ['#b88c9c', '#4a4678', '#1c2450', '#9a8cc43d', '#1c245050', '#f4e8f0'],
  },
  music: { step: .2, root: 220, notes: [0, , , , , 3, , , , 7, , , 5, , , 3, , , 0, , , , , , 7, , , 10, , , 12, , , 10, , , 7, , , 5, , , 3, , , 0, , ,] },
  width: 262, water: 20, finish: 248, chasm: { from: -10, depth: 15.8 },
  solids: [
    [-6, 20, 11], [14, 20, 11, 'ruin'], [42, 5.4, 9.6, 'ruin'], [52.4, 26, 9.6, 'ruin'], [78.4, 28.2, 15, 'ruin'], [106.6, 12, 3, 'ruin'], [123.6, 2.6, 2.4, 'ruin'], [131.2, 2.6, 1.8, 'ruin'], [139.8, 8, 1.8, 'ruin'],
    [151.8, 20, 1.8, 'ruin'], [171.8, 31, 11, 'ruin'], [202.8, 7, 11, 'ruin'], [209.8, 6, 9, 'ruin'], [215.8, 6, 7, 'ruin'], [227.8, 40, 5, 'ruin'],
  ],
  blocks: [
    [18, -1, 9, 7.8, 'ruin'], [25.8, 6.8, 1.2, 4.2, 'lampdoor', 'a'],
    [56, -5, 17.4, 5.4, 'ruin'], [72.2, .4, 1.2, 5, 'ruin'], [72.2, 5.4, 1.2, 4.2, 'lampdoor', 'b'],
    [78.4, 9.6, 5, 2.6, 'ruin'], [83.4, 9.6, 2, 1.2, 'clay'], [85.4, 9.6, 14.4, 2.6, 'ruin'], [91.6, 12.2, 1.4, 2.8, 'rubble'], [99.8, -4, 1.6, 16.2, 'ruin'], [101.4, -4, 1.4, 16.2, 'moss'], [101.4, 12.2, 1.2, 2.8, 'lampdoor', 'c'], [105.4, 3, 1.2, 12, 'moss'],
    [150.6, -9, 15, 6.2, 'ruin'], [164.4, -2.8, 1.2, 4.6, 'lampdoor', 'd'],
    [178.4, 8.4, 2.6, 2.6, 'ruin'], [184.6, 5.8, 2.6, 5.2, 'ruin'], [191, 8, 2.6, 3, 'ruin'], [199, -9, 3.8, 15.8, 'ruin'], [200.4, 6.8, 1.2, 4.2, 'lampdoor', 'e'],
  ],
  chambers: [[18, 6.8, 9, 4.2], [56, .4, 17.4, 9.2], [78.4, 10.6, 27, 4.4], [102.8, 3, 2.6, 12], [150.6, -2.8, 15, 4.6], [199, 6.8, 3.8, 4.2]],
  lamps: [ // x, foot, door, and seconds for the ones that are nearly dry
    [21.6, 11, 'a'], [60, 9.6, 'b'], [64.8, 6.2, 'b'], [69, 3.4, 'b'], [88.6, 15, 'c'], [97.6, 15, 'c'], [145.4, 1.8, 'd', 9], [157.4, 1.8, 'd', 9], [175.6, 11, 'e'], [185.9, 5.8, 'e'], [192.3, 8, 'e'], [196.4, 11, 'e'],
    [207, 11], [212.6, 9], [218.6, 7], [231.6, 5], [234, 5], [236.4, 5], [238.8, 5], [241.2, 5],
  ],
  ledges: [[63.4, 6.2, 2.8, 0, 'corbel'], [67.6, 3.4, 2.8, 0, 'corbel']],
  bridge: [{ x: 34, y: 11, planks: 8, flat: true, brick: true }, { x: 47.4, y: 9.6, planks: 5, flat: true, brick: true }, { x: 118.6, y: 3, planks: 5, flat: true, brick: true }, { x: 126.2, y: 2.4, planks: 5, flat: true, brick: true }, { x: 133.8, y: 1.8, planks: 6, flat: true, brick: true }, { x: 221.8, y: 6, planks: 6, flat: true, brick: true }],
  camps: [[1.5, 11], [28.6, 11], [53.6, 9.6], [74.6, 9.6], [85.6, 15], [108, 3], [140.8, 1.8], [167, 1.8], [173, 11], [203.8, 11]],
  foes: [
    { kind: 'bat', x: 38, a: 36, b: 42, y: 7.4 }, { kind: 'bat', x: 50, a: 46, b: 53, y: 5.6 }, { kind: 'dumsi', x: 67, a: 62.4, b: 71, y: 9.6 }, { kind: 'dumsi', x: 98, a: 93.6, b: 100.8, y: 15 },
    { kind: 'dumsi', x: 115, a: 112.4, b: 118, y: 3 }, { kind: 'bat', x: 128, a: 125, b: 132, y: -.8 }, { kind: 'bat', x: 136, a: 133, b: 139.4, y: -2 }, { kind: 'dumsi', x: 161, a: 158.6, b: 164, y: 1.8 },
    { kind: 'dumsi', x: 183, a: 181.2, b: 184.4, y: 11 }, { kind: 'bat', x: 189, a: 186.6, b: 194, y: 3.6 }, { kind: 'dumsi', x: 189.6, a: 187.4, b: 190.8, y: 11 }, { kind: 'bat', x: 224, a: 221, b: 228, y: 2.4 },
  ],
  marigolds: [
    [7, 10.3, 5], [15, 10.3, 3], [22.8, 10.3, 2], [30.4, 10.3, 3], [35, 10.3, 7], [43, 8.9, 4], [48, 8.9, 5], [57.4, 8.9, 2], [61.4, 8.9, 2], [63.8, 5.5, 1], [66, 5.5, 1], [67.8, 2.7, 1], [70, 2.7, 1], [76.4, 8.9, 3], [80, 8.9, 3], [87, 14.3, 1], [90, 14.3, 2], [94, 14.3, 4], [90, 8.9, 7],
    [109.6, 2.3, 3], [119.2, 2.3, 5], [124.2, 1.7, 2], [126.8, 1.7, 5], [131.8, 1.1, 2], [134.4, 1.1, 6], [142, 1.1, 3], [147.8, 0, 4, .8], [153, 1.1, 4], [159, -.6, 4], [168.6, 1.1, 3], [172.6, 6, 3], [179, 7.7, 2], [182, 5.6, 3, .6], [187.4, 5, 4, .6], [194, 10.3, 2], [205, 10.3, 2], [210.4, 8.3, 2], [216.4, 6.3, 2], [222.2, 5.3, 6], [229, 4.3, 3], [232.4, 3.6, 2], [235, 3.6, 2], [237.4, 3.6, 2],
  ],
  marigoldColumns: [[104.1, 13.4, 10]],
  pickups: [['momo', 32.6, 10.3], ['chiya', 45.8, 8.9], ['momo', 58.8, 8.9], ['momo', 77.8, 8.9], ['momo', 96, 14.3], ['momo', 111, 2.3], ['chiya', 116.8, 2.3], ['momo', 143.8, 1.1], ['momo', 170, 1.1], ['momo', 195.2, 10.3], ['momo', 206, 10.3]],
  tips: [
    [14, 21, 'A lamp without a flame. Walk past it, and you light it with your oil.'], [27, 34, 'Old brick floors. They crumble, so keep moving.'], [54, 60, 'Three lamps, three lights on the door.'], [60, 66, 'A porcupine! Its quills go down again when it is tired.'],
    [76, 83, 'The way ends here. But the slab over the well is cracked. Jump, and {dive}.'], [86, 91.4, 'Loose bricks. {charge} goes through them.'], [102.6, 105.4, 'Moss in the well. Hold on to it, and jump from side to side.'], [139.8, 147, 'These two lamps are nearly dry. Light both, and hurry to the door.'],
    [173, 177, 'The great court. Four lamps, high and low.'], [203.8, 209, 'The last street. Light it all.'], [240, 246, 'It was like this once, every evening.'],
  ],
  scenery: [
    ['digsite', 9.4, 11, 1], ['votive', 15.4, 11, .7], ['votive', 31.4, 11, .7], ['oldwall', 44.6, 9.6, .8], ['oldwall', 77, 9.6, .6], ['wellring', 84.4, 9.6, 1.2], ['oldwall', 95, 9.6, .9], ['pier', 88.6, 9.6, .8], ['votive', 111.6, 3, .8], ['pier', 117, 3, .8], ['pier', 146.6, 1.8, .7],
    ['oldwall', 169, 1.8, .7], ['oldwall', 188.6, 11, .9], ['votive', 194.6, 11, .8], ['votive', 212, 9, .8], ['oldwall', 219, 7, .8], ['pipal', 233, 5, 1], ['oldwall', 240.6, 5, 1], ['digsite', 251.8, 5, 1], ['votive', 257, 5, 1],
  ],
  summitFlag: { x: 249, y: 5 },
} satisfies LevelData;
