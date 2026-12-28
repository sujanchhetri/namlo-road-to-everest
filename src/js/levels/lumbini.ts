// World 7: Lumbini, on the southern plain. Stage 1: ponds, fords and fields, as far as the edge of the quiet garden. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  id: 'lumbini', name: 'Lumbini', intro: 'Lamp oil for the quiet garden on the southern plain.', stage: 'The road across the plain', about: 'Lotus leaves, ox-carts and fields as wide as the sky.',
  job: { pay: 15000, text: 'The monks of the quiet garden have run out of lamp oil before the full moon. The road is flat, for once. Go softly.' }, power: 'wings',
  people: [['oilseller', 4.8, 11], ['farmer', 87.6, 11], ['pilgrim', 264.4, 11], ['monk', 277.4, 11], ['pilgrim', 280.2, 11]],
  after: [['A quiet welcome', 'Nobody raises his voice here. A monk pours the oil without spilling a drop. "Good," he says. "But one can went on ahead to the pagoda, by boat. The boatman has not been seen since the fog came."'], ['The marsh', '"Go and look for him in the morning. And if a crane lets you sit on her back, sit still. She has a low opinion of people who wriggle."']],
  look: {
    backdrop: 'lumbini', light: 'gold', campTree: 'mango', hay: true,
    ground: ['#5c4430', '#8a6a48', '#a07c54', '#75583c', '#b48e62'],
    grass: ['#5c7a2c', '#a8b43e', '#e2d060'],
    water: ['#ffe2a0', '#a8b888', '#3f7068', '#ffe9b43d', '#2f5c5440', '#fffbe8'],
  },
  music: { step: .19, root: 261.63, notes: [0, , , 4, , 7, 9, , , 7, , , 4, , , 7, , 4, 2, , , , , , 0, , , 4, , 7, 12, , , 9, , , 7, , 4, 2, , 4, 0, , , , , ,] },
  width: 308, water: 13.2, finish: 291,
  solids: [
    [-6, 24, 11], [22.4, 4, 11], [38.4, 13, 11], [51.4, 7, 6], [58.4, 8, 8.6], [84.4, 12, 11], [99.4, 2.8, 11.2], [104.8, 2.8, 10], [110.2, 2.8, 8.8], [123, 26, 11],
    [162, 18, 8], [180, 22, 11], [202, 6, 8.6], [221, 3.6, 11.4], [235, 14, 11], [249, 6, 5.6], [255, 53, 11],
  ],
  blocks: [ // under the old well: a dry cellar, and a cracked slab that only a dive can break
    [180, 7, 8, 1.4, 'stone'], [188, 7, 1.8, 1.4, 'clay'], [189.8, 7, 12.2, 1.4, 'stone'], [180, 8.4, 1, 3.4, 'wall'], [201, 8.4, 1, 3.4, 'wall'],
  ],
  secret: { cave: true, areas: [[180.05, 7.9, 21.9, 3.8]] },
  rides: [
    ['lotus', 18.9, 12.8, 2.6], ['lotus', 27.4, 12.8, 2.6], ['lotus', 31.2, 12.8, 2.6], ['lotus', 35, 12.8, 2.6], ['cart', 67, 12.2, 80.6, 68],
    ['lotus', 114.4, 12.8, 2.8, 2.4, 5], ['lotus', 120, 12.8, 2.4], ['lotus', 209.2, 12.8, 2.8], ['lotus', 213.6, 12.8, 2.8, 3.4, 5.4], ['lotus', 226, 12.8, 2.8, 2, 5], ['lotus', 231.6, 12.8, 2.4],
  ],
  awnings: [[48, 9.4, 2.6], [245.4, 9.2, 2.6]],                         // haystacks
  ledges: [[128.6, 8.6, 3, 0, 'bough'], [133, 6, 3, 0, 'bough'], [138, 3.8, 3.2, 0, 'bough'], [132, 1.4, 3.2, 0, 'bough'], [137.4, -.8, 3.6, 0, 'bough'], [172, 5.2, 2.8, 2.8]],
  boats: [[150.4, 157.4, 62, '#6d4a34']],
  rings: [[145.6, -5.2], [151.4, -5.4], [157, -5.2]],
  cable: { x1: 141.8, x2: 163, y: -6.4, ground: 11 },
  lamps: [[266.2, 11], [270.2, 11], [274.2, 11], [283, 11], [287, 11]],
  camps: [[1.5, 11], [39.6, 11], [59.6, 8.6], [85.4, 11], [124.2, 11], [163.2, 8], [203.2, 8.6], [236.2, 11], [257.2, 11]],
  foes: [
    { kind: 'nilgai', x: 13, a: 8.4, b: 17.6, y: 11 }, { kind: 'buffalo', x: 45, a: 43.4, b: 47.6, y: 11 }, { kind: 'boar', x: 64, a: 63, b: 66.2, y: 8.6 }, { kind: 'matikore', x: 74, a: 71, b: 80, y: 7.6 },
    { kind: 'nilgai', x: 93, a: 89.6, b: 96.2, y: 11 }, { kind: 'monkey', x: 111, y: 8.8, throws: 1 }, { kind: 'matikore', x: 117, a: 114.6, b: 122, y: 7 }, { kind: 'monkey', x: 139.4, y: 3.8, throws: 1 }, { kind: 'buffalo', x: 145, a: 141, b: 148.6, y: 11 },
    { kind: 'matikore', x: 154, a: 151, b: 159, y: 6.8 }, { kind: 'buffalo', x: 169, a: 167.6, b: 176, y: 8 }, { kind: 'nilgai', x: 196, a: 191.4, b: 201.4, y: 7 }, { kind: 'matikore', x: 214, a: 210.6, b: 219, y: 7.4 },
    { kind: 'matikore', x: 229, a: 225.6, b: 233.6, y: 7 }, { kind: 'boar', x: 241, a: 240, b: 244.8, y: 11 },
  ],
  marigolds: [
    [6.4, 10.3, 3], [11, 8.4, 5, .8], [19.4, 11.8, 2], [23, 10.3, 3], [28, 11.6, 2], [31.8, 11.6, 2], [35.6, 11.6, 2], [41, 10.3, 3], [52.4, 5.3, 6], [60.8, 7.9, 3], [68.4, 9.6, 5, .8], [75.4, 9.6, 5, .8],
    [87.4, 10.3, 3], [92, 7.6, 4, .6], [100, 10.5, 2], [105.4, 9.3, 2], [115.6, 11.4, 4], [120.4, 11.8, 2], [126, 10.3, 3], [129.2, 7.9, 3], [133.6, 5.3, 3], [132.6, .7, 3], [138, -1.5, 3],
    [144, -2.4, 5, -1], [149.6, -2.6, 5, -1], [155.2, -2.4, 5, -1], [151, 10.9, 4], [165, 7.3, 3], [172.6, 4.5, 2], [182.6, 6.3, 4], [182.4, 10.3, 6], [191, 10.3, 10], [183, 9.4, 4], [193.6, 4, 5, .8], [204.8, 7.9, 3], [209.8, 11.6, 2], [214.4, 11.2, 5], [222.6, 9.6, 2], [227, 11.4, 3], [238, 10.3, 3], [250, 4.9, 5], [259.4, 10.3, 3],
  ],
  marigoldColumns: [[49.2, 7.6, 5], [246.6, 7.4, 4]],
  pickups: [['momo', 24.6, 10.3], ['chiya', 57, 5.3], ['momo', 62.6, 7.9], ['momo', 95, 10.3], ['momo', 134.4, .7], ['momo', 140.4, 10.3], ['chiya', 166.6, 7.3], ['momo', 178.4, 7.3], ['momo', 199.6, 10.3], ['momo', 206.6, 7.9], ['momo', 221.7, 10.7], ['momo', 254, 4.9]],
  tips: [
    [0, 6, 'The Terai, the flat south of Nepal. Not one mountain to climb.'], [8, 15, 'A nilgai, the biggest antelope of the plain. When it bolts, run under it.'],
    [16.4, 22, 'Lotus leaves hold you for a moment, and then they sink. Keep moving.'], [43, 49, 'A haystack is soft, and it throws you high.'], [62, 68, 'Hop on the ox-cart. The oxen know the ford.'], [70, 76, 'A kingfisher! When it hangs in the air above you, step aside.'],
    [124, 131, 'A pipal, hundreds of years old. Climb it for the view, or take the boat.'], [182, 187.6, 'The old well is dry. Someone has closed it with a slab, and the slab is cracked...'],
    [235, 240, 'White and gold in the haze. Nearly there.'], [257, 263, 'The quiet garden. Nobody runs here, and nobody is in danger here.'], [264, 276, 'The oil has come. Walk past the lamps to light them.'],
  ],
  scenery: [
    ['hut', -4.4, 11, .95], ['jars', 7.2, 11, .8], ['mustard', 9.6, 11, 1.8], ['palm', 16.4, 11, 1], ['lotuses', 21, 13.3, .9], ['mango', 24.4, 11, .7], ['lotuses', 30.2, 13.4, .8], ['lotuses', 37.8, 13.4, .8],
    ['mustard', 41.4, 11, 1.4], ['scarecrow', 44.6, 11, 1], ['palm', 53.6, 6, 1.1], ['palm', 56, 6, .85], ['mustard', 52.2, 6, 1.3], ['parked', 62.4, 8.6, .8], ['lotuses', 69, 13.5, .8], ['reeds', 77.6, 13.8, 1], ['lotuses', 82.4, 13.4, .8],
    ['rice', 86.6, 11, 2.2], ['scarecrow', 91, 11, 1], ['rice', 99.6, 11.2, .5], ['rice', 105, 10, .5], ['rice', 110.4, 8.8, .5], ['lotuses', 107.8, 13.4, .8], ['lotuses', 118.8, 13.5, .8],
    ['pipal', 135.4, 11, 2], ['votive', 146.4, 11, .7], ['reeds', 152, 13.9, 1], ['lotuses', 160, 13.4, .9], ['hut', 164.8, 8, 1], ['haystack', 170.6, 8, .9], ['parked', 177, 8, .75], ['mustard', 180.4, 7, 1.4], ['wellring', 188.9, 7, 1.15], ['mustard', 191.6, 7, 2], ['palm', 200.4, 7, .9],
    ['lotuses', 211.6, 13.5, .9], ['heron', 223.6, 11.4, 1], ['reeds', 224, 11.4, .8], ['lotuses', 225, 13.5, .8], ['lotuses', 230.6, 13.5, .8], ['mango', 242.4, 11, 1], ['rice', 238, 11, 1.4], ['palm', 251, 5.6, 1], ['oldwall', 252.8, 5.6, .7],
    ['garland', 261.4, 11, 1], ['poles', 262.8, 11, 1], ['pipal', 270, 11, 1.05], ['pond', 276, 11, 1], ['mayadevi', 296.6, 11, 1.1], ['ashoka', 288.2, 11, .95], ['pipal', 305, 11, 1.1],
  ],
  prayerFlags: [[141.8, -6.4, 163, -6.4, 18], [262, 7.6, 270, 6.2, 22], [270, 6.2, 285, 7.4, 30]],
  summitFlag: { x: 292, y: 11 },
} satisfies LevelData;
