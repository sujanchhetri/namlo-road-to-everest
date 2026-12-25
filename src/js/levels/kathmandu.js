// World 3: Kathmandu on the night of Indra Jatra. Pure data, in tiles.
export default {
  id: 'kathmandu', name: 'Kathmandu', intro: 'Down from Swayambhu and over the rooftops to Durbar Square on festival night.',
  job: { pay: 12000, text: 'The dancers in Durbar Square need a mask for Indra Jatra tonight. The streets are full, so take the rooftops.' }, power: 'mask', people: [['dancer', 4.4, 3]],
  look: {
    backdrop: 'kathmandu', campTree: 'tree', paved: true,
    ground: ['#4a2630', '#8a4438', '#97503f', '#7c3b34', '#a35c46'],
    grass: ['#6d5a66', '#b9a59b', '#8c7a80'],                          // paving: shadow, stone, joints
    water: ['#e79a7c', '#5a5591', '#231d4a', '#8a76b03d', '#1a163c50', '#ffd9a0'],
  },
  music: { step: .145, root: 246.94, notes: [0, , 3, 5, , 7, 10, , 7, 5, , , 3, , 5, 7, , 5, 3, , 0, , , , 12, , 10, 7, , 10, 12, , 10, 7, , 5, 3, , 5, 7, , 3, 0, , , , , ,] },
  width: 208, water: 13.2, finish: 187,

  solids: [ // x, width, top, 'newar' for a brick town house you can run along
    [-6, 20, 3], [14, 4, 4.5], [18, 4, 6], [22, 4, 7.5], [26, 5, 9], [31, 7, 11],
    [41, 2, 10.4], [45.4, 2.6, 9], [56, 6, 9], [62, 52, 11], [132, 76, 11],
    [68.6, 6, 6, 'newar'], [77.4, 5, 5, 'newar'], [85.4, 7, 6.4, 'newar'], [107, 7, 5, 'newar'], [132, 6, 5, 'newar'], [154, 4, 6.2, 'newar'],
  ],
  awnings: [[64.4, 9.6, 2.6], [75, 9.4, 2], [82.9, 9.4, 2], [103.2, 9.6, 2.6]], // x, top, width: market awnings that bounce
  boats: [[140, 149.6, 52, 'rath', 8.6]],                                       // the festival chariot
  bridge: { x: 48, y: 9, planks: 8 },
  cable: { lights: true, x1: 113.4, x2: 132.6, y: -.6, ground: 5 },
  rings: [[117.6, .4], [123.4, .2], [129, .4]],
  camps: [[1.5, 3], [32.6, 11], [57.6, 9], [94, 11], [108.6, 5], [133.4, 5], [160, 11]],

  foes: [
    { kind: 'monkey', x: 11, a: 9.4, b: 13.8, y: 3 },
    { kind: 'monkey', x: 24, a: 22, b: 26, y: 7.5, throws: true },
    { kind: 'monkey', x: 29, a: 26.2, b: 30.8, y: 9 },
    { kind: 'pigeon', x: 42, a: 39.4, b: 46.4, y: 7.6 },
    { kind: 'pigeon', x: 79, a: 74.8, b: 82.2, y: 3.6 },
    { kind: 'monkey', x: 89, a: 87, b: 92.2, y: 6.4 },
    { kind: 'tempo', x: 99, a: 96.4, b: 103, y: 11 },
    { kind: 'monkey', x: 136.6, a: 135, b: 138, y: 5, throws: true },
    { kind: 'tempo', x: 150, a: 142, b: 153.6, y: 11 },
    { kind: 'pigeon', x: 151, a: 145, b: 153.6, y: 5.6 },
  ],
  marigolds: [ // x, y, count, arc height
    [5.4, 2.3, 4], [14.4, 3.8, 4], [18.4, 5.3, 4], [34.8, 10.3, 3], [38.4, 9.4, 3, 1], [48.6, 8.5, 8, -.4],
    [58.8, 8.3, 3], [69.4, 5.3, 5], [74.9, 4.2, 3, 1], [78, 4.3, 4], [86, 5.7, 5], [97, 8, 5, 1], [109.8, 4.3, 4],
    [115.8, 3.4, 5, -1], [121.4, 3.4, 5, -1], [127, 3.4, 5, -1], [141.4, 7.4, 8], [154.6, 5.5, 3], [161.6, 10.3, 3],
  ],
  marigoldColumns: [[65.7, 7.6, 4], [76, 7.8, 3], [104.5, 7.6, 4]],             // x, bottom, count
  pickups: [['chiya', 34, 10.3], ['momo', 46.7, 8.2], ['momo', 83.9, 7.4], ['chiya', 113, 4.3], ['momo', 139.4, 10.3], ['momo', 162.8, 9]],

  boss: { kind: 'lakhey', name: 'Lakhey', won: 'He bows and dances on!', from: 165, to: 181, x: 177, y: 11, hp: 3, tip: 'Jump his stamps and his whirl. He spins himself dizzy: stomp him then.' },

  tips: [ // from, to, text
    [0, 5, 'Swayambhu at dusk. It is Indra Jatra, so head for Durbar Square.'],
    [31, 36, 'Cross the Vishnumati. Pigeons can be bounced on.'],
    [62, 66.5, 'Awnings are bouncy. Land on one to reach the roofs.'],
    [94, 97, 'A tempo! Jump it, or stomp it to stall the engine.'],
    [108, 114, 'Swing over Rani Pokhari on the festival lights.'],
    [139, 145, 'Hop on the chariot to get over the next house.'],
    [159, 164.5, 'Drums... the Lakhey is dancing in the square.'],
  ],
  scenery: [ // kind, x, ground, scale
    ['swayambhu', 6.6, 3, 1], ['tree', -2.6, 3, 1], ['chaitya', 12.4, 3, .8], ['lamps', 14.6, 4.5, 1], ['lamps', 18.6, 6, 1], ['tree', 28.4, 9, .8], ['chaitya', 36.6, 11, 1],
    ['shikhara', 60.2, 9, .8], ['stall', 63.4, 11, 1], ['stall', 98.4, 11, 1], ['lamps', 101.4, 11, 1],
    ['pokhari', 123.2, 13.3, 1], ['lamps', 139, 11, 1], ['shikhara', 146, 11, 1.15], ['stall', 151, 11, 1],
    ['temple', 171.4, 11, .82], ['lamps', 164, 11, 1], ['lamps', 183.4, 11, 1], ['temple', 193.6, 11, 1.25], ['shikhara', 203, 11, 1],
  ],
  prayerFlags: [[-3, -.6, 6.6, -3.6, 26], [6.6, -3.6, 16, .8, 30]],   // x1, y1, x2, y2, sag
  summitFlag: { x: 187.6, y: 11 },
};
