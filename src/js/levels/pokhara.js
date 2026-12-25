// World 1: Pokhara. Pure data, in tiles. Copy this file to start a new world.
export default {
  id: 'pokhara', name: 'Pokhara', intro: 'Carry your doko from Phewa Lake to the hilltop pagoda above Pokhara.',
  job: { pay: 8000, text: 'The hilltop pagoda needs its festival garland, but Thulo Bandar has run off with it. Get it back.' }, power: 'leap', people: [['priest', 4.4, 12]],
  look: {
    backdrop: 'pokhara', campTree: 'tree',
    ground: ['#7a4a3a', '#8f5a44', '#a06a4e', '#865240', '#94614b'],   // mortar, then four stone shades
    grass: ['#3f8a3f', '#7cc04a', '#8fd05a'],                          // dark, light, blades
    water: ['#f3b38e', '#5d9bb0', '#1f4d78', '#4a86a83d', '#1f4d7840', '#ffe6c4'], // surface, middle, deep, two waves, glints
  },
  width: 190, water: 13.2, finish: 175.5,
  chasm: { from: 95.5, depth: 10 },              // past here, falling below depth counts as a fall

  solids: [ // x, width, top
    [-6, 20, 12], [14, 5, 11], [19, 5, 10], [27, 9, 11], [62, 13, 11], [75, 9, 5], [84, 6, 4],
    [90, 6, 3], [114, 14, 3], [138, 5, 3], [143, 4, 2], [147, 43, 1],
  ],
  ledges: [[7, 9.6, 2.5], [29.5, 8.6, 2.5], [52.4, 11.4, 2.2], [119, .6, 3]], // x, top, width
  boats: [ // left stop, right stop, speed, colour
    [36.8, 40.4, 62, '#2f6fc4'], [44.5, 48.3, 58, '#d2303c'], [55.2, 58, 55, '#e8a21a'],
  ],
  bridge: { x: 128, y: 3, planks: 10 },
  cable: { x1: 95.4, x2: 114.6, y: -2.6, ground: 3 },
  rings: [[99.6, -1.6], [105.4, -1.8], [111, -1.6]],
  camps: [[1.5, 12], [28.6, 11], [63.6, 11], [92.6, 3], [116, 3], [139.5, 3], [154, 1]],
  rockfall: { from: 74.5, to: 89.5, below: 6, x: 95, y: 2, stop: 75.2, every: 2.5 },

  foes: [
    { kind: 'monkey', x: 17, a: 14.2, b: 18.8, y: 11 },
    { kind: 'monkey', x: 33, a: 31, b: 35.5, y: 11 },
    { kind: 'buffalo', x: 71, a: 67, b: 74.6, y: 11 },
    { kind: 'monkey', x: 80, a: 77, b: 83.5, y: 5 },
    { kind: 'monkey', x: 120.4, a: 119, b: 122, y: .6, throws: true },
    { kind: 'monkey', x: 123, a: 121, b: 127, y: 3 },
    { kind: 'monkey', x: 145, a: 143.2, b: 146.8, y: 2 },
    { kind: 'buffalo', x: 150, a: 147.2, b: 151.6, y: 1 },
  ],
  boss: { kind: 'bandar', name: 'Thulo Bandar', won: 'The garland is yours!', from: 157, to: 171, x: 167, y: 1, hp: 3, tip: 'Dodge fruit, jump shockwaves, stomp him when dizzy.' },
  marigolds: [ // x, y, count, arc height
    [5, 11.3, 3], [7.3, 9, 3], [15, 10.3, 4], [24.3, 8.7, 4, 1], [29.8, 8, 3], [38, 11, 5], [46, 11, 5],
    [52.7, 10.7, 2], [56, 11, 4], [65, 10.3, 3], [77, 4.3, 5], [85, 3.3, 4], [98, 1.4, 5, -1],
    [103.6, 1.4, 5, -1], [109.2, 1.4, 5, -1], [119.3, 0, 3], [128.6, 2.6, 10, -.4], [143.5, 1.3, 4], [147.6, .3, 3],
  ],
  marigoldColumns: [[74.3, 9.6, 5]],             // x, bottom, count
  pickups: [['momo', 21.5, 9.2], ['chiya', 33.5, 10.3], ['momo', 72.5, 10.3], ['chiya', 117.6, 2.3], ['momo', 124, 2.3], ['momo', 152.6, .3]],

  tips: [ // from, to, text
    [0, 6, 'Run right. Jump over gaps and onto monkeys.'],
    [30, 35, 'Ride the boats across Phewa Lake.'],
    [64, 68, 'Buffalo charge when you get close. Jump them.'],
    [71, 75, 'Jump at the cliff, hold right, and keep jumping to climb.'],
    [76, 82, 'Rocks! Jump over them.'],
    [92, 96, 'Jump, then hold Hook near a ring to swing. Let go to fly.'],
    [124, 128, 'Old bridge. Keep moving.'],
    [153, 157, 'Thulo Bandar stole the pagoda\'s garland. Get it back!'],
  ],
  scenery: [ // kind, x, ground, scale
    ['house', -2.25, 12, 1.1], ['house', 9.6, 12, 1], ['tree', 15.3, 11, .8], ['house', 32.6, 11, .9],
    ['tree', 78, 5, .85], ['house', 80, 5, .85], ['tree', 87, 4, .8], ['tree', 123, 3, 1],
    ['house', 124.5, 3, .9], ['pagoda', 180.5, 1, 1], ['tree', 186.5, 1, 1.1],
  ],
  poles: [[172.5, 1, 4]],                         // x, ground, height
  prayerFlags: [ // x1, y1, x2, y2, sag
    [5.2, 9.2, 9.7, 9.4, 26], [172.5, -3, 180.5, -4.7, 34], [180.5, -4.7, 188.5, -2, 34], [95.4, -2.6, 114.6, -2.6, 20],
  ],
  summitFlag: { x: 176.4, y: 1 },
};
