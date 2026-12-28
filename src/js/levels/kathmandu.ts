// World 3: Kathmandu on the night of Indra Jatra. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  id: 'kathmandu', name: 'Kathmandu', intro: 'Down from Swayambhu and over the rooftops to Durbar Square on festival night.', stage: 'Festival night', about: 'Awnings, rooftops, tempos and the chariot.',
  after: [['A cracked mask', 'The dancer lifts the mask out of your doko and her face falls. There is a crack from the brow to the chin.'], ['The mask maker', '"Only one man can mend it before the last night, and he lives right across the city." The streets are packed. But by day, the sky is full of kites.']],
  job: { pay: 12000, text: 'The dancers in Durbar Square need a mask for Indra Jatra tonight. The streets are full, so take the rooftops.' }, power: 'mask', people: [['dancer', 4.4, 3]],
  look: {
    backdrop: 'kathmandu', campTree: 'tree', paved: true,
    ground: ['#4a2630', '#8a4438', '#97503f', '#7c3b34', '#a35c46'],
    grass: ['#6d5a66', '#b9a59b', '#8c7a80'],                          // paving: shadow, stone, joints
    water: ['#e79a7c', '#5a5591', '#231d4a', '#8a76b03d', '#1a163c50', '#ffd9a0'],
  },
  music: { step: .145, root: 246.94, notes: [0, , 3, 5, , 7, 10, , 7, 5, , , 3, , 5, 7, , 5, 3, , 0, , , , 12, , 10, 7, , 10, 12, , 10, 7, , 5, 3, , 5, 7, , 3, 0, , , , , ,] },
  width: 300, water: 13.2, finish: 279,

  solids: [ // x, width, top, 'newar' for a brick town house you can run along
    [-6, 20, 3], [14, 4, 4.5], [18, 4, 6], [22, 4, 7.5], [26, 5, 9], [31, 7, 11],
    [41, 2, 10.4], [45.4, 2.6, 9], [56, 6, 9], [62, 56, 11], [122, 45, 11], [170.2, 35.8, 11], [224, 76, 11],
    [68.6, 6, 6, 'newar'], [77.4, 5, 5, 'newar'], [85.4, 7, 6.4, 'newar'], [111, 6, 5.4, 'newar'], [122.4, 5, 6.6, 'newar'], [129.8, 5, 4.6, 'newar'], [199, 7, 5, 'newar'], [224, 6, 5, 'newar'], [246, 4, 6.2, 'newar'],
  ],
  blocks: [ // x, top, width, height, style. Market crates, then the roof garden on its arches
    [99.6, 8.2, 1.5, 2.8, 'crate'], [104.4, 8.2, 1.5, 2.8, 'crate'], [162.6, 8.2, 1.5, 2.8, 'crate'],
    [170.6, 2.4, 6.4, 1.2, 'garden'],
  ],
  secret: { areas: [[170.6, -2.6, 6.4, 5]] },     // needs the snow leopard coat, from the top of Dharahara
  ledges: [ // x, top, width, leg length, style. The balconies of Dharahara, and a stall roof
    [139.4, 8.4, 2.6, 0, 'balcony'], [143.2, 5.8, 2.6, 0, 'balcony'], [139.4, 3.2, 2.6, 0, 'balcony'], [143.2, .6, 2.6, 0, 'balcony'], [139.4, -2, 2.6, 0, 'balcony'], [140, -4.4, 5.2, 0, 'balcony'],
    [184.8, 8.4, 2.6, 2.6],
  ],
  awnings: [[64.4, 9.6, 2.6], [75, 9.4, 2], [82.9, 9.4, 2], [107.6, 9.6, 2.6], [195.2, 9.6, 2.6]], // x, top, width: market awnings that bounce
  boats: [[232, 241.6, 52, 'rath', 8.6]],                                       // the festival chariot
  bridge: { x: 48, y: 9, planks: 8 },
  cable: { lights: true, x1: 205.4, x2: 224.6, y: -.6, ground: 5 },
  rings: [[209.6, .4], [215.4, .2], [221, .4]],
  camps: [[1.5, 3], [32.6, 11], [57.6, 9], [94, 11], [112, 5.4], [136, 11], [160, 11], [183, 11], [200.6, 5], [225.4, 5], [252, 11]],

  foes: [
    { kind: 'monkey', x: 11, a: 9.4, b: 13.8, y: 3 },
    { kind: 'monkey', x: 24, a: 22, b: 26, y: 7.5, throws: true },
    { kind: 'monkey', x: 29, a: 26.2, b: 30.8, y: 9 },
    { kind: 'pigeon', x: 42, a: 39.4, b: 46.4, y: 7.6 },
    { kind: 'pigeon', x: 79, a: 74.8, b: 82.2, y: 3.6 },
    { kind: 'monkey', x: 89, a: 87, b: 92.2, y: 6.4 },
    { kind: 'monkey', x: 102, a: 101.2, b: 104.2, y: 11 },
    { kind: 'pigeon', x: 119, a: 117.4, b: 122, y: 3.4 },
    { kind: 'monkey', x: 125, a: 122.6, b: 127.2, y: 6.6 },
    { kind: 'monkey', x: 132.6, a: 131.4, b: 134.6, y: 4.6, throws: true },
    { kind: 'tempo', x: 150, a: 146.4, b: 157.6, y: 11 },
    { kind: 'monkey', x: 165.8, a: 164.4, b: 167, y: 11 },
    { kind: 'monkey', x: 186, a: 184.8, b: 187.4, y: 8.4, throws: true },
    { kind: 'tempo', x: 191, a: 188.4, b: 195, y: 11 },
    { kind: 'monkey', x: 228.6, a: 227, b: 230, y: 5, throws: true },
    { kind: 'tempo', x: 242, a: 234, b: 245.6, y: 11 },
    { kind: 'pigeon', x: 243, a: 237, b: 245.6, y: 5.6 },
    { kind: 'tempo', x: 262, a: 257, b: 270, y: 11 },
  ],
  marigolds: [ // x, y, count, arc height
    [5.4, 2.3, 4], [14.4, 3.8, 4], [18.4, 5.3, 4], [34.8, 10.3, 3], [38.4, 9.4, 3, 1], [48.6, 8.5, 8, -.4],
    [58.8, 8.3, 3], [69.4, 5.3, 5], [74.9, 4.2, 3, 1], [78, 4.3, 4], [86, 5.7, 5], [189, 8, 5, 1],
    [101.4, 10.3, 3], [112.4, 4.7, 4], [118, 3.2, 4, .6], [123, 5.9, 4], [130.4, 3.9, 4], [147.4, 8, 5, 1], [164.6, 10.3, 3], [167.6, 9.2, 3, .8], [180.4, 10.3, 3],
    [139.8, 7.7, 2], [143.6, 5.1, 2], [139.8, 2.5, 2], [143.6, -.1, 2], [139.8, -2.7, 2], [171.2, 1.7, 6], [171.6, .8, 5], [172, -.1, 4], [201.8, 4.3, 4],
    [207.8, 3.4, 5, -1], [213.4, 3.4, 5, -1], [219, 3.4, 5, -1], [233.4, 7.4, 8], [246.6, 5.5, 3], [253.6, 10.3, 3],
  ],
  marigoldColumns: [[108.9, 7.6, 4], [65.7, 7.6, 4], [76, 7.8, 3], [196.5, 7.6, 4]],             // x, bottom, count
  pickups: [['chiya', 34, 10.3], ['momo', 46.7, 8.2], ['momo', 83.9, 7.4], ['momo', 133.8, 3.7], ['momo', 176.4, .2], ['momo', 176.4, 10.3], ['chiya', 205, 4.3], ['momo', 231.4, 10.3], ['momo', 254.8, 9]],

  tips: [ // from, to, text
    [161, 166, 'Hajurba: "I bought the khada from a stall on this street."'],
    [184, 189, 'Hajurba: "The whole city was dancing, and I thought it was for us."'],
    [0, 5, 'Swayambhu at dusk. It is Indra Jatra, so head for Durbar Square.'],
    [31, 36, 'Cross the Vishnumati. Pigeons can be bounced on.'],
    [62, 66.5, 'Awnings are bouncy. Land on one to reach the roofs.'],
    [94, 99.6, 'Asan bazaar. Charge straight through the crates!'],
    [116, 122, 'Jump again in the air to cross the lane.'],
    [138, 142, 'Dharahara, the tall white tower. What a view from the top...'],
    [144, 148, 'A tempo! Jump it, or stomp it to stall the engine.'],
    [200, 206, 'Swing over Rani Pokhari on the festival lights.'],
    [231, 237, 'Hop on the chariot to get over the next house.'],
    [251, 256.5, 'Drums! Durbar Square is just ahead.'],
  ],
  scenery: [ // kind, x, ground, scale
    ['swayambhu', 6.6, 3, 1], ['tree', -2.6, 3, 1], ['chaitya', 12.4, 3, .8], ['lamps', 14.6, 4.5, 1], ['lamps', 18.6, 6, 1], ['tree', 28.4, 9, .8], ['chaitya', 36.6, 11, 1],
    ['shikhara', 60.2, 9, .8], ['stall', 63.4, 11, 1], ['stall', 95.6, 11, .9], ['lamps', 109.4, 11, 1], ['dharahara', 142.6, 11, 1], ['chaitya', 153, 11, 1], ['lamps', 176, 11, 1], ['stall', 180.2, 11, 1], ['tree', 185, 11, .9], ['stall', 190.4, 11, 1], ['lamps', 193.4, 11, 1],
    ['pokhari', 215.2, 13.3, 1], ['lamps', 231, 11, 1], ['shikhara', 238, 11, 1.15], ['stall', 243, 11, 1],
    ['temple', 263.4, 11, .82], ['lamps', 256, 11, 1], ['lamps', 275.4, 11, 1], ['temple', 285.6, 11, 1.25], ['shikhara', 295, 11, 1],
  ],
  prayerFlags: [[-3, -.6, 6.6, -3.6, 26], [6.6, -3.6, 16, .8, 30]],   // x1, y1, x2, y2, sag
  summitFlag: { x: 279.6, y: 11 },
} satisfies LevelData;
