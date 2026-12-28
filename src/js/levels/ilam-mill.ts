// Ilam, stage 3: the night shift. Through the tea factory by lamplight: withering racks, belts, rolling drums and steam, with a moonlit yard between the halls. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Ilam', stage: 'The night shift', about: 'Belts, drums and steam in the tea factory at night.', intro: 'Forty baskets of tea will not wait until morning.',
  brief: ['Tea does not sleep', 'Forty baskets came in from the hail, and every leaf must be withered, rolled and fired before it spoils. The factory runs all night, and it is one pair of hands short. The path to the viewpoint starts behind the last hall anyway.'],
  after: [['The first cup', 'The night foreman pours the first tea of the season and waits while you taste it. "Your Hajurba worked this shift," he says. "He never spoke. He hummed." Then he opens the back door. "The bamboo starts there. Walk softly. Somebody is awake in it."']],
  people: [['picker', 5.4, 8], ['trader', 57.6, 5], ['picker', 187.4, -9], ['trader', 271.4, -24.6]],
  look: { campTree: 'sacks', dark: { r: 215, a: .36, tint: '#0c1a4cb0' }, grass: ['#24504a', '#5f8f64', '#8fb888'], water: ['#8fa8c0', '#3f6480', '#16304c', '#4a78943d', '#16304c40', '#dfe8ff'] },
  music: { step: .15, root: 220, notes: [0, , 7, , 3, , 7, , 0, , 7, 10, , 7, 3, , 5, , 12, , 8, , 12, , 5, , 3, , 2, , , , 0, , 7, , 3, , 7, 12, , 10, 7, , 3, 2, 0, ,] },
  width: 292, water: 13.2, finish: 274,
  chasm: [{ from: 28, depth: 11.6 }, { from: 88, depth: 4 }, { from: 121, depth: -1 }, { from: 156, depth: 1 }, { from: 199, depth: -4 }, { from: 221, depth: -11 }, { from: 237, depth: -16 }],
  rooms: [[14, -11, 74.6, 40], [88.6, -20, 49.4, 50], [191, -38, 66, 64]],      // the halls: x, top, width, height
  solids: [
    [-6, 22, 8], [16, 14, 8, 'floor'], [50.4, 9.4, 5, 'floor'], [76.6, 11, -.6, 'floor'], [96, 8, -3.4, 'floor'], [121.6, 16.4, -10.4, 'floor'],
    [138, 17.4, -5], [163.4, 3.4, -5.1], [166.8, 4.6, -9], [179.4, 13.6, -9], [193, 7.4, -9, 'floor'], [206, 7.4, -15.4, 'floor'], [233, 6, -21.4, 'floor'], [245, 12, -24.6, 'floor'], [257, 41, -24.6],
  ],
  blocks: [[129.4, -16.8, 1.4, 6.4, 'chest'], [251.4, -31, 1.4, 6.4, 'chest']],
  ledges: [ // 'rack': leaf withering on wire shelves. 'shed': a tin roof
    [19.4, 5.4, 3.4, 2.6, 'rack'], [23.8, 3, 3.4, 5, 'rack'], [54, 2.4, 3.2, 2.6, 'rack'], [80.4, -3.2, 3.4, 2.6, 'rack'], [84, -5.6, 3, 5, 'rack'],
    [142.4, -7.8, 3.4, 2.8, 'shed'], [148.6, -7.8, 3.4, 2.8, 'shed'], [184.4, -11.8, 3.4, 2.8, 'shed'], [235, -24, 3, 2.6, 'rack'],
  ],
  belts: [[30.6, 7.4, 8.6, 95], [41, 6.2, 8, -90], [60.8, 3.2, 6.6, 110], [69, 1.2, 6.4, -90], [214.8, -16.4, 7, -95]],
  drums: [[92, -1.2, 2.6, 4, 9], [108.6, -4.8, 2.9, 5, 10], [116, -7.8, 2.9, 5, -10], [227.2, -18.4, 3, 5, -9]],        // x, y, radius, trays, seconds for a turn: minus turns left
  winds: [[202, -17.6, 3, 11.6, 'steam', 3, 1.1], [240.6, -29, 3.2, 12, 'steam', 2.6, 1.4]],
  boats: [[156, 163, 74, 'tuin', -5.7], [168.4, 176, 80, 'tuin', -9.6]],
  camps: [[1.5, 8], [26.4, 8], [51.6, 5], [77.8, -.6], [97.6, -3.4], [123, -10.4], [139.6, -5], [182.4, -9], [207.4, -15.4], [234, -21.4], [259, -24.6]],
  foes: [
    { kind: 'juka', x: 9.6, a: 8.6, b: 13, y: 8 }, { kind: 'bat', x: 36, a: 32, b: 46, y: 3 }, { kind: 'monkey', x: 56, a: 54.2, b: 57, y: 2.4 },
    { kind: 'bat', x: 70, a: 62, b: 74, y: -2.4 }, { kind: 'monkey', x: 85, a: 84.2, b: 86.8, y: -5.6, throws: true }, { kind: 'juka', x: 101.6, a: 100.4, b: 103.8, y: -3.4 },
    { kind: 'salak', x: 134, a: 131.2, b: 137.6, y: -10.4 }, { kind: 'kukur', x: 148.4, a: 145.4, b: 153.4, y: -5 }, { kind: 'juka', x: 189, a: 187.8, b: 192.4, y: -9 },
    { kind: 'bat', x: 218, a: 214, b: 223, y: -19.6 }, { kind: 'monkey', x: 211, a: 210.4, b: 213.2, y: -15.4 }, { kind: 'monkey', x: 254.4, a: 253.4, b: 256.6, y: -24.6 }, { kind: 'salak', x: 266, a: 262.8, b: 270.6, y: -24.6 },
  ],
  marigolds: [
    [4.4, 7.3, 4], [20, 4.7, 3], [24.4, 2.3, 3], [31.4, 6.4, 7], [42, 5.2, 7], [52.8, 4.3, 3], [54.4, 1.7, 3], [61.4, 2.2, 6], [69.6, .2, 6], [79.6, -1.3, 3], [81, -3.9, 3], [84.4, -6.3, 3], [89.4, -5.2, 6, .6], [98.8, -4.1, 4],
    [105.4, -8.6, 5, .6], [113, -11.6, 6, .6], [124.6, -11.1, 4], [132, -11.1, 5], [142.8, -8.5, 3], [149, -8.5, 3], [145.6, -5.7, 6], [157.6, -7.2, 7], [170.6, -11, 7], [183.8, -9.7, 3], [184.8, -12.5, 3], [194.4, -9.7, 5], [208.4, -16.1, 4],
    [215.6, -17.4, 6], [224.6, -22.4, 6, .6], [235.4, -24.7, 3], [246, -25.3, 5], [260.4, -25.3, 3], [264, -25.3, 7],
  ],
  marigoldColumns: [[203.5, -10.6, 7], [242.2, -19.6, 7]],
  pickups: [['chiya', 13.4, 7.3], ['momo', 28.6, 7.3], ['momo', 58.8, 4.3], ['momo', 86.4, -1.3], ['chiya', 102.8, -4.1], ['momo', 127.6, -11.1], ['momo', 152.8, -5.7], ['momo', 191.4, -9.7], ['momo', 212, -16.1], ['chiya', 238, -22.1], ['momo', 249.4, -25.3]],
  tips: [
    [0, 6, 'Every lamp in the factory is lit. The leaves have to be ready by morning.'],
    [17, 23, 'Withering racks: the leaf lies here for most of a day, until it is soft. Climb over it.'],
    [39, 42, 'This belt runs the other way. Keep running, or it takes you back.'],
    [87, 92, 'A rolling drum. Stand on a tray and let it carry you over the top.'],
    [104, 110, 'Two drums, turning towards each other. Change over at the top.'],
    [126, 129.4, 'Tea chests, stacked to the ceiling. Charge!'],
    [139, 144, 'The yard. The factory dog works the night shift too, on a chain.'],
    [153, 157, 'The ropeway runs all night. Two baskets to the other hall.'],
    [198, 203, 'Steam! When the valve blows, jump in and hold Jump. Then glide off at the top.'],
    [221, 226, 'This one turns the other way. Step across the top quickly, or ride underneath.'],
    [238, 242, 'Wait for the next puff.'],
    [258, 264, 'Fresh air, and the smell of new tea. That is the last hall.'],
  ],
  scenery: [ // kind, x, ground, scale
    ['tea', -3, 8, 1], ['tea', -1.2, 8, 1.05], ['tea', 7.4, 8, 1], ['tea', 10.6, 8, 1], ['tea', 12.2, 8, .95],
    ['hanglamp', 17.6, 1.6], ['hanglamp', 28.4, 2.4], ['hanglamp', 38, .6], ['hanglamp', 48, 0], ['sacks', 52.8, 5, .8], ['hanglamp', 57.6, -1], ['hanglamp', 66.4, -4], ['hanglamp', 78.6, -6.4], ['sacks', 83, -.6, .9],
    ['hanglamp', 92, -8], ['roller', 100.6, -3.4, 1], ['hanglamp', 99.4, -9.4], ['hanglamp', 112.4, -14], ['hanglamp', 126, -16], ['sacks', 125.8, -10.4, .9], ['roller', 134.6, -10.4, 1], ['hanglamp', 135, -16.2],
    ['tea', 140.8, -5, .8], ['torch', 147.2, -5, 1], ['bamboo', 153.6, -5, .8], ['tea', 165.2, -5.1, .9], ['tea', 169.4, -9, .9], ['torch', 183, -9, 1], ['tea', 189.6, -9, .9],
    ['dryer', 197, -9, .8], ['hanglamp', 195, -14.6], ['hanglamp', 209.6, -21.6], ['sacks', 210, -15.4, .8], ['hanglamp', 218.6, -23], ['hanglamp', 236, -28.4], ['dryer', 247.6, -24.6, .7], ['hanglamp', 249, -31], ['hanglamp', 255, -31],
    ['sacks', 260.8, -24.6, .9], ['torch', 263, -24.6, 1], ['bamboo', 268, -24.6, .9], ['tea', 267, -24.6, 1], ['tea', 273.2, -24.6, 1], ['tea', 281, -24.6, 1.05], ['rhodo', 285, -24.6, .9], ['torch', 276.6, -24.6, 1], ['bamboo', 279, -24.6, 1.1], ['bamboo', 283, -24.6, 1], ['bamboo', 287.6, -24.6, 1.1],
  ],
  prayerFlags: [[257.6, -28.4, 268, -28, 26]],
  summitFlag: { x: 275, y: -24.6 },
} satisfies LevelData;
