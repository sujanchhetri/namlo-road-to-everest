// World 5: Ilam, from the tea gardens of Kanyam up to sunrise on the Sandakpur ridge. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  id: 'ilam', name: 'Ilam', intro: 'Tea gardens, ropeways and misty bamboo, up to the sunrise ridge at Sandakpur.', stage: 'The tea road', about: 'Tea terraces, ropeways, the factory and the ridge.',
  after: [['Nobody here yet', 'A note is pinned to the viewpoint. "Hail is coming, and forty baskets of first tea are still out on the hill. Help the pickers. I will wait."']],
  job: { pay: 16000, text: 'The first tea of the season must reach the factory before the mist does. Then take a parcel up to the viewpoint, where someone is expecting you.' }, power: 'cling',
  people: [['picker', 4.4, 11], ['picker', 27.4, 8.2], ['picker', 46.6, 8]],
  look: {
    backdrop: 'ilam', campTree: 'rhodo', spring: true,
    ground: ['#3f2a20', '#7a4c34', '#8f5c3e', '#6a4634', '#a87650'],
    grass: ['#2f6a32', '#8cc24a', '#c8e070'],
    water: ['#e8d8d0', '#7fb0a4', '#2a5f5c', '#5a94883d', '#1f4f4c40', '#fff6e8'],
  },
  music: { step: .158, root: 293.66, notes: [0, , 2, 4, , 7, 9, , , 7, , 4, 2, , 4, 7, , , 4, , , , , , 12, , 9, 7, , 9, 4, , , 7, , 4, 2, , 0, 2, , 4, 0, , , , , ,] },
  width: 410, water: 13.2, finish: 391.5,
  chasm: [ // past each x, falling below that depth counts as a fall
    { from: 136, depth: 6 }, { from: 158, depth: 2 }, { from: 187, depth: -1 }, { from: 272, depth: -4 }, { from: 299, depth: -8 }, { from: 320, depth: -13 }, { from: 344, depth: -10 },
  ],

  solids: [ // x, width, top, 'mill' for the tea factory, whose roofs you run along
    [-6, 24, 11], [18, 6, 9.6], [24, 6, 8.2], [30, 9, 6.8], [42.6, 8, 8], [50.6, 13, 10],
    [78, 2.4, 7.4], [95, 5, 4.6], [118, 14, 4.6],
    [140.4, 12, -3.4], [155, 3, -4.8], [164, 3, -7], [173.4, 13, -9], [189.4, 4, -8],
    [196, 14, -9.6, 'mill'], [220.4, 16, -8.6, 'mill'], [259.4, 12, -13, 'mill'],
    [274.6, 10, -12], [288, 3, -13.6], [294.4, 5, -15.2], [304.6, 13.6, -22], [336.2, 6, -22],
    [345, 4, -19.6], [351.4, 4, -17], [363.4, 46.6, -17],
  ],
  blocks: [ // x, top, width, height, style: tea chests to charge through, and a mossy rock that only a red panda could climb
    [226, -15, 1.4, 6.4, 'crate'], [265, -18.6, 1.4, 5.6, 'crate'], [178, -19, 1.8, 7.2, 'moss'],
  ],
  secret: { areas: [[181, -23, 26, 4.6]] },      // the red pandas' way through the treetops
  ledges: [ // x, top, width, leg length, then 'bough' for a branch
    [45, 5.6, 2.6, 2.4], [55, 7.4, 2.8, 2.6], [122, 1.8, 2.6, 2.8], [144.4, -6.2, 2.6, 2.8], [277.6, -14.8, 2.6, 2.8], [309, -24.6, 2.8, 2.6],
    [181.4, -19.4, 4.4, 0, 'bough'], [188.4, -20.6, 4, 0, 'bough'], [194.6, -19.6, 4.2, 0, 'bough'], [201.4, -20.4, 4.6, 0, 'bough'],
  ],
  awnings: [[133.2, 4.4, 2.6], [137, .8, 2.4], [160, -3.4, 2.6], [169, -5.8, 2.8], [285.4, -11.2, 2], [342.6, -18.4, 2]],   // bent bamboo that throws you up: x, top, width
  boats: [[64.6, 72, 70, 'tuin', 8.8], [81.2, 89.6, 84, 'tuin', 6]],                                                     // the ropeway: left stop, right stop, speed, 'tuin', height
  belts: [[211, -9.2, 8.2, -95], [238, -12.6, 9, 125], [248.8, -15, 9, -105]],                                              // x, top, width, speed: minus runs left
  bridge: { x: 355.4, y: -17, planks: 8 },
  cable: { x1: 99.4, x2: 118.6, y: -1, ground: 4.6 },
  rings: [[103.6, 0], [109.4, -.2], [115, 0]],
  winds: [ // x, y, width, height, 'east' or 'up', then seconds of gust and of lull
    [232, -17, 3.4, 8.4, 'up', 2.6, 1.4], [290.6, -20, 5, 7, 'east', 3, 1.4], [299.6, -27, 4.6, 19, 'up'],
  ],
  mists: [[128, 186, -3], [318, 346, -22]],      // from, to, height
  camps: [[1.5, 11], [31.4, 6.8], [51.8, 10], [96, 4.6], [119.4, 4.6], [141.8, -3.4], [174.6, -9], [197, -9.6], [221.2, -8.6], [260.2, -13], [275.4, -12], [305.6, -22], [336.8, -22], [364.6, -17]],

  foes: [
    { kind: 'juka', x: 13, a: 10, b: 17.4, y: 11 }, { kind: 'monkey', x: 34, a: 32.6, b: 38.6, y: 6.8 },
    { kind: 'salak', x: 58, a: 53.4, b: 63.2, y: 10 }, { kind: 'monkey', x: 55.4, a: 55, b: 57.8, y: 7.4, throws: true },
    { kind: 'pigeon', x: 76, a: 73, b: 82, y: 3.6 }, { kind: 'pigeon', x: 92, a: 88, b: 95, y: 1.6 },
    { kind: 'salak', x: 127, a: 121.4, b: 131.6, y: 4.6 }, { kind: 'juka', x: 124, a: 121.4, b: 131, y: 4.6 },
    { kind: 'juka', x: 146, a: 143.6, b: 151.8, y: -3.4 }, { kind: 'salak', x: 149, a: 143.8, b: 152.2, y: -3.4 },
    { kind: 'monkey', x: 144.6, a: 144.4, b: 147, y: -6.2, throws: true },
    { kind: 'salak', x: 182, a: 177, b: 186.2, y: -9 }, { kind: 'juka', x: 180, a: 177, b: 186, y: -9 },
    { kind: 'pigeon', x: 204, a: 200, b: 210, y: -12 }, { kind: 'monkey', x: 208, a: 205, b: 209.8, y: -9.6 }, { kind: 'monkey', x: 230, a: 228, b: 236, y: -8.6 },
    { kind: 'pigeon', x: 243, a: 238, b: 249, y: -16.4 },
    { kind: 'kukur', x: 281.4, a: 278.8, b: 284.4, y: -12 }, { kind: 'giddha', x: 292, a: 287, b: 299, y: -20 },
    { kind: 'yak', x: 313, a: 308.6, b: 317.8, y: -22 }, { kind: 'giddha', x: 348, a: 344, b: 355, y: -23.6 }, { kind: 'juka', x: 353, a: 351.6, b: 355.2, y: -17 },
    { kind: 'salak', x: 376, a: 371, b: 384, y: -17 },
  ],
  marigolds: [ // x, y, count, arc height
    [6.4, 10.3, 4], [19, 8.9, 3], [25, 7.5, 3], [34, 6.1, 4], [39.2, 5, 4, 1], [45.4, 4.9, 3], [55.4, 6.7, 3], [59, 9.3, 4], [66, 7, 7], [78.2, 6.7, 2], [82.4, 4.2, 8],
    [96.4, 3.9, 3], [101.8, 3, 5, -1], [107.4, 3, 5, -1], [113, 3, 5, -1], [122.4, 1.1, 3], [126, 3.9, 5], [143.6, -4.1, 8], [155.2, -5.5, 3], [164.2, -7.7, 3], [176, -9.7, 4], [184, -9.7, 3], [190, -8.7, 3],
    [181.8, -20.1, 4], [188.8, -21.3, 4], [195, -20.3, 4], [201.8, -21.1, 5], [199, -10.3, 6], [212, -10.4, 7], [222, -9.3, 4], [229.6, -9.3, 4], [239, -13.8, 8], [250, -16.2, 8], [261, -13.7, 4], [267.4, -13.7, 4],
    [271.6, -14.6, 3, .8], [278, -15.5, 3], [288.2, -14.3, 3], [291.4, -16.4, 4, .8], [295, -15.9, 4], [309.4, -25.3, 3], [308, -22.7, 5], [322, -25, 5, .6], [330, -25, 5, .6], [336.6, -22.7, 5], [345.4, -20.3, 3], [351.8, -17.7, 3], [356, -17.6, 8, -.4],
  ],
  marigoldColumns: [[134.5, 2.6, 4], [138.2, -1, 4], [161.3, -5.2, 4], [170.4, -7.6, 4], [233.7, -11, 5], [301.9, -14, 9]], // x, bottom, count
  pickups: [['chiya', 24.6, 7.5], ['momo', 48.8, 7.3], ['momo', 99, 3.9], ['chiya', 129.6, 3.9], ['momo', 150.6, -4.1], ['momo', 185.4, -9.7], ['momo', 204.6, -21.2], ['chiya', 206, -10.3], ['momo', 234.6, -9.3], ['momo', 270, -13.7], ['momo', 284, -12.7], ['chiya', 298, -15.9], ['momo', 316.6, -22.7], ['momo', 341, -22.7], ['momo', 367, -17.7]],

  tips: [ // from, to, text
    [0, 6, 'Kanyam, where the hills are striped with tea. The factory is waiting for your leaves.'],
    [9, 14, 'A juka! Leeches leap when you come close. Stomp it as it lands.'],
    [36, 39, 'Hajurba: "I came here to forget a mountain."'],
    [51.6, 56, 'A salak curls up and rolls. Wait until it opens, then stomp.'],
    [62, 64.6, 'Ride the tea baskets across the Mai Khola.'],
    [96, 100, 'Jump, then hold Hook to swing along the ropeway.'],
    [129, 133, 'Bent bamboo throws you high. Bounce up the cliff.'],
    [142, 146, 'Hajurba: "She was picking tea in this mist. I heard her singing first."'],
    [175.6, 180, 'Wet moss. No one can hold on to that, except perhaps a red panda...'],
    [208, 211.4, 'The belts never stop. Run against this one.'],
    [230, 233, 'Wait for the steam, then ride it up.'],
    [262, 265, 'Tea chests. Charge!'],
    [275, 278, 'Sandakpur ridge, 3,636 metres. On a clear day you can see Everest.'],
    [306, 311, 'Hajurba: "From here it is only a small white tooth. That was close enough for me."'],
    [317, 320, 'Ride the wind, hold Jump and glide through the mist.'],
    [355, 357, 'Old planks. Keep moving.'],
    [365, 370, 'The viewpoint. Someone should be waiting here.'],
  ],
  scenery: [ // kind, x, ground, scale
    ['antu', -4.4, 11, .9], ['tea', 7.4, 11, 1], ['tea', 9, 11, 1.05], ['tea', 10.6, 11, .95], ['tea', 13.4, 11, 1], ['tea', 15, 11, 1.1], ['tea', 20, 9.6, 1], ['tea', 21.6, 9.6, 1.05], ['tea', 25.4, 8.2, 1], ['tea', 29, 8.2, .9], ['tea', 34.6, 6.8, 1.05], ['tea', 36.2, 6.8, 1], ['tea', 37.8, 6.8, .95],
    ['tea', 44, 8, 1], ['tea', 48.6, 8, 1], ['rhodo', 60.6, 10, .9], ['tea', 53.6, 10, .9], ['pylon', 62.8, 10, 3.6], ['pylon', 79.2, 7.4, 3.6], ['pylon', 96.4, 4.6, 5.2],
    ['bamboo', 124, 4.6, 1], ['bamboo', 131, 4.6, .8], ['rhodo', 127.6, 4.6, 1], ['bamboo', 146.4, -3.4, 1.05], ['bamboo', 150, -3.4, .85], ['rhodo', 156.6, -4.8, .7], ['bamboo', 165.6, -7, .7], ['bamboo', 176.2, -9, 1], ['rhodo', 184, -9, .9], ['bamboo', 191, -8, .8],
    ['tea', 279.8, -12, .9], ['rhodo', 276.6, -12, .8], ['darchog', 283.8, -12, 1], ['darchog', 295.4, -15.2, 1], ['rhodo', 311.6, -22, 1.05], ['chorten', 315.4, -22, .8], ['darchog', 307.4, -22, 1], ['darchog', 341, -22, 1], ['rhodo', 346.8, -19.6, .7],
    ['bamboo', 367.4, -17, .9], ['bamboo', 388.4, -17, 1], ['antu', 397, -17, 1.05], ['tea', 402.6, -17, 1], ['tea', 404.4, -17, 1.05], ['rhodo', 407, -17, 1],
  ],
  prayerFlags: [[99.4, -1, 118.6, -1, 14], [307.4, -25, 315.4, -24.4, 26], [392.4, -21, 398, -19.6, 18]], // x1, y1, x2, y2, sag
  summitFlag: { x: 392.4, y: -17 },
} satisfies LevelData;
