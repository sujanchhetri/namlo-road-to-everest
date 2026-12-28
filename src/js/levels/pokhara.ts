// World 1: Pokhara. Pure data, in tiles. Copy this file to start a new world.
import type { LevelData } from '../types.ts';
export default {
  id: 'pokhara', name: 'Pokhara', intro: 'Carry your doko from Phewa Lake to the hilltop pagoda above Pokhara.', stage: 'The lake road', about: 'Boats, terraces and the climb to the pagoda.',
  after: [['Gone!', 'You put the doko down for one minute. A very big monkey is already halfway down the hill, wearing the garland.'], ['The first rain', 'Then the sky opens. His muddy prints lead back to the lake, and the lake is rising.']],
  job: { pay: 8000, text: 'The hilltop pagoda is waiting for its festival garland. Carry it up there from Phewa Lake.' }, power: 'leap', people: [['priest', 4.4, 12]],
  look: {
    backdrop: 'pokhara', campTree: 'tree',
    ground: ['#7a4a3a', '#8f5a44', '#a06a4e', '#865240', '#94614b'],   // mortar, then four stone shades
    grass: ['#3f8a3f', '#7cc04a', '#8fd05a'],                          // dark, light, blades
    water: ['#f3b38e', '#5d9bb0', '#1f4d78', '#4a86a83d', '#1f4d7840', '#ffe6c4'], // surface, middle, deep, two waves, glints
  },
  width: 278, water: 13.2, finish: 263.5,
  chasm: { from: 183.5, depth: 10 },              // past here, falling below depth counts as a fall

  solids: [ // x, width, top
    [-6, 20, 12], [14, 5, 11], [19, 5, 10], [27, 9, 11], [62, 12, 11], [74, 4.5, 10], [78.5, 4.5, 8.8], [83, 8, 7.6],
    [105, 30, 10], [151, 12, 11], [163, 9, 5], [172, 6, 4],
    [178, 6, 3], [202, 14, 3], [226, 5, 3], [231, 4, 2], [235, 43, 1],
  ],
  blocks: [ // x, top, width, height, style. The hill over Gupteshwor Cave, and the boulder in its mouth
    [111.4, 5.2, 14.6, 2.2, 'stone'], [128.4, 5.2, 3.6, 2.2, 'stone'], [130.6, 7.4, 1.4, 2.6, 'wall'], [111.4, 7.4, 1.4, 2.6, 'boulder'],
  ],
  secret: { cave: true, areas: [[111.4, 7.4, 19.2, 2.6], [126, 5.6, 2.4, 1.8]] },   // needs the rhino charge
  ledges: [ // x, top, width, leg length
    [7, 9.6, 2.5], [29.5, 8.6, 2.5], [52.4, 11.4, 2.2], [93.4, 7.4, 2.2, 6], [97.2, 6.2, 2.2, 7.2], [101, 7.4, 2.2, 6], [107.6, 7.6, 2.6, 2.4],
    [126, 7.8, 2.4, 2.2], [126, 5.2, 2.4, .4], [145.4, 11.2, 2.4], [207, .6, 3],
  ],
  boats: [ // left stop, right stop, speed, colour
    [36.8, 40.4, 62, '#2f6fc4'], [44.5, 48.3, 58, '#d2303c'], [55.2, 58, 55, '#e8a21a'], [136.4, 140.6, 60, '#3c9a50'],
  ],
  bridge: { x: 216, y: 3, planks: 10 },
  cable: { x1: 183.4, x2: 202.6, y: -2.6, ground: 3 },
  rings: [[187.6, -1.6], [193.4, -1.8], [199, -1.6]],
  camps: [[1.5, 12], [28.6, 11], [63.6, 11], [79.6, 8.8], [106, 10], [133, 10], [180.6, 3], [204, 3], [227.5, 3], [242, 1]],
  rockfall: { from: 162.5, to: 177.5, below: 6, x: 183, y: 2, stop: 163.2, every: 2.5 },

  foes: [
    { kind: 'monkey', x: 17, a: 14.2, b: 18.8, y: 11 },
    { kind: 'monkey', x: 33, a: 31, b: 35.5, y: 11 },
    { kind: 'monkey', x: 76, a: 74.6, b: 78.2, y: 10 },
    { kind: 'buffalo', x: 87, a: 84, b: 90.8, y: 7.6 },
    { kind: 'monkey', x: 116, a: 113, b: 118, y: 5.2 },
    { kind: 'monkey', x: 121.4, a: 120, b: 123, y: 5.2, throws: true },
    { kind: 'buffalo', x: 159, a: 155, b: 162.6, y: 11 },
    { kind: 'monkey', x: 168, a: 165, b: 171.5, y: 5 },
    { kind: 'monkey', x: 208.4, a: 207, b: 210, y: .6, throws: true },
    { kind: 'monkey', x: 211, a: 209, b: 215, y: 3 },
    { kind: 'monkey', x: 233, a: 231.2, b: 234.8, y: 2 },
    { kind: 'buffalo', x: 238, a: 235.2, b: 239.6, y: 1 },
    { kind: 'monkey', x: 249, a: 246, b: 253, y: 1 }, { kind: 'buffalo', x: 255, a: 252, b: 259.6, y: 1 },
  ],
  marigolds: [ // x, y, count, arc height
    [5, 11.3, 3], [7.3, 9, 3], [15, 10.3, 4], [24.3, 8.7, 4, 1], [29.8, 8, 3], [38, 11, 5], [46, 11, 5],
    [52.7, 10.7, 2], [56, 11, 4], [65, 10.3, 3], [69, 10.3, 4], [80.6, 8.1, 3], [84.6, 6.9, 4], [93.6, 6.7, 2], [97.4, 5.5, 2], [101.2, 6.7, 2],
    [112.4, 4.5, 5], [128.6, 4.5, 3], [114, 9.3, 5], [119, 9.3, 5], [123.8, 9.3, 3], [137.4, 11, 5], [145.6, 10.5, 2], [152.4, 10.3, 3], [165, 4.3, 5], [173, 3.3, 4], [186, 1.4, 5, -1],
    [191.6, 1.4, 5, -1], [197.2, 1.4, 5, -1], [207.3, 0, 3], [216.6, 2.6, 10, -.4], [231.5, 1.3, 4], [235.6, .3, 3],
  ],
  marigoldColumns: [[127.2, 9.3, 3], [162.3, 9.6, 5]],             // x, bottom, count
  pickups: [['momo', 21.5, 9.2], ['chiya', 33.5, 10.3], ['chiya', 90, 6.9], ['momo', 109, 6.8], ['momo', 129.4, 9.2], ['momo', 160.5, 10.3], ['chiya', 205.6, 2.3], ['momo', 212, 2.3], ['momo', 240.6, .3]],

  tips: [ // from, to, text
    [59, 62, 'Hajurba: "Pasang and I raced these boats. He cheated."'],
    [118, 124, 'Hajurba: "We slept in that house once, nine porters and one blanket."'],
    [0, 6, 'Run right. Jump over gaps and onto monkeys.'],
    [30, 35, 'Ride the boats across Phewa Lake.'],
    [73, 79, 'Rice terraces. Climb them like steps.'],
    [84, 88, 'Buffalo charge when you get close. Jump them.'],
    [90, 97, 'Devi\'s Falls. Mind the gaps in the walkway.'],
    [105.4, 111.4, 'This boulder sounds hollow. Something strong could smash it.'],
    [159, 163, 'Jump at the cliff, hold right, and keep jumping to climb.'],
    [164, 170, 'Rocks! Jump over them.'],
    [180, 184, 'Jump, then hold Hook near a ring to swing. Let go to fly.'],
    [212, 216, 'Old bridge. Keep moving.'],
    [241, 247, 'The World Peace Pagoda. Nearly there.'],
  ],
  scenery: [ // kind, x, ground, scale
    ['house', -2.25, 12, 1.1], ['house', 9.6, 12, 1], ['tree', 15.3, 11, .8], ['house', 32.6, 11, .9],
    ['paddy', 74.2, 10, 1], ['paddy', 80.6, 8.8, .6], ['tree', 70.6, 11, .9], ['house', 84.6, 7.6, .8], ['falls', 98.3, 13.4, 1], ['tree', 114.4, 5.2, .8], ['house', 119.4, 5.2, .8], ['tree', 134, 10, .7], ['house', 154, 11, .9],
    ['tree', 166, 5, .85], ['house', 168, 5, .85], ['tree', 175, 4, .8], ['tree', 211, 3, 1],
    ['house', 212.5, 3, .9], ['pagoda', 268.5, 1, 1], ['tree', 274.5, 1, 1.1],
  ],
  poles: [[260.5, 1, 4]],                         // x, ground, height
  prayerFlags: [ // x1, y1, x2, y2, sag
    [5.2, 9.2, 9.7, 9.4, 26], [260.5, -3, 268.5, -4.7, 34], [268.5, -4.7, 276.5, -2, 34], [183.4, -2.6, 202.6, -2.6, 20],
  ],
  summitFlag: { x: 264.4, y: 1 },
} satisfies LevelData;
