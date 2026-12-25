// World 2: Chitwan. Pure data, in tiles.
export default {
  id: 'chitwan', name: 'Chitwan', intro: 'Cross the Rapti and the jungle to the watchtower at the edge of the park.',
  job: { pay: 10000, text: 'The rangers at the far watchtower are short of medicine. Carry a load through the jungle to them.' }, power: 'charge', people: [['ranger', 4.2, 11]],
  look: {
    backdrop: 'chitwan', campTree: 'simal',
    ground: ['#4a3324', '#6b4a30', '#77543a', '#61422b', '#7d5a3c'],
    grass: ['#4d7a2c', '#a3b53f', '#c9c65a'],
    water: ['#cfd9a4', '#5f9484', '#1d4a4a', '#3f7a6a3d', '#16404040', '#f4f0c8'],
  },
  music: { step: .15, root: 261.63, notes: [0, , 4, 7, , 4, 9, , 7, 4, , , 7, , 9, 12, , 9, 7, , , , , , 12, , 9, 7, , 4, 9, , 7, 4, , 2, 0, , 2, 4, , 2, 0, , , , , ,] },
  width: 198, water: 13.2, finish: 178.5,

  solids: [ // x, width, top
    [-6, 22, 11], [18.6, 8, 11], [29.4, 5, 10], [54.6, 4, 12], [61.4, 23, 11], [66.6, 1.8, 9.6],
    [102.4, 10, 11], [114.8, 2, 10.4], [119.4, 2, 9.6], [124, 2, 9], [134, 12, 9], [146, 3, 10], [149, 49, 11],
  ],
  ledges: [[7.4, 8.6, 2.6, 2.4], [74, 8.6, 2.6, 2.4], [77.4, 6.4, 2.6, 4.6], [139, 6.6, 3, 2.4]], // x, top, width, leg length
  boats: [[35.2, 39, 60, '#8a5a38'], [43.8, 48.8, 52, 'elephant']], // left stop, right stop, speed, colour or elephant
  bridge: { x: 126, y: 9, planks: 8 },
  cable: { trees: true, x1: 84, x2: 102.8, y: 4.8, ground: 11 },
  rings: [[88, 6.4], [93.8, 6.2], [99.4, 6.4]],
  camps: [[1.5, 11], [30.2, 10], [62.4, 11], [81, 11], [103.4, 11], [135, 9], [152.6, 11]],

  foes: [
    { kind: 'monkey', x: 13, a: 11, b: 15.6, y: 11 },
    { kind: 'croc', x: 16.9 },
    { kind: 'boar', x: 24, a: 20, b: 26.4, y: 11 },
    { kind: 'croc', x: 27.6 },
    { kind: 'croc', x: 42.6 },
    { kind: 'croc', x: 59.6 },
    { kind: 'boar', x: 72, a: 68.6, b: 79, y: 11 },
    { kind: 'monkey', x: 78, a: 77.4, b: 80, y: 6.4, throws: true },
    { kind: 'boar', x: 109, a: 106, b: 112.2, y: 11 },
    { kind: 'croc', x: 113.2 }, { kind: 'croc', x: 117.7 }, { kind: 'croc', x: 122.3 },
    { kind: 'monkey', x: 140, a: 139, b: 142, y: 6.6, throws: true },
    { kind: 'boar', x: 143, a: 139.4, b: 145.8, y: 9 },
    { kind: 'boar', x: 150.4, a: 149.2, b: 152, y: 11 },
  ],
  marigolds: [ // x, y, count, arc height
    [5, 10.3, 3], [7.7, 8, 3], [16.3, 9, 3, 1], [20, 10.3, 4], [26.9, 8.6, 3, 1], [36, 11, 4], [44.4, 9.6, 5],
    [55.4, 11.3, 3], [59, 9.8, 3, 1], [66.8, 8.9, 2], [69.5, 10.3, 4], [74.3, 7.9, 3], [77.7, 5.6, 3],
    [86.2, 9.6, 5, -1], [92, 9.6, 5, -1], [97.6, 9.6, 5, -1], [105.6, 10.3, 5], [115.2, 9.6, 2], [119.8, 8.8, 2],
    [124.4, 8.2, 2], [126.6, 8.5, 8, -.4], [139.4, 5.8, 3], [146.6, 9.3, 3],
  ],
  pickups: [['momo', 33, 9.3], ['chiya', 64.4, 10.3], ['momo', 79.6, 5.6], ['chiya', 106, 9], ['momo', 137, 8.3], ['momo', 151.4, 10.3]],

  boss: { kind: 'gaida', name: 'Gaida', won: 'He trots off home!', from: 156, to: 172, x: 168.5, y: 11, hp: 3, tip: 'Jump over his charge. When he hits the gate he gets dizzy: stomp him.' },

  tips: [ // from, to, text
    [0, 5, 'Welcome to Chitwan. Follow the river to the watchtower.'],
    [11.5, 16, 'Bubbles mean a crocodile is about to jump. Wait, then go.'],
    [20, 24, 'Wild boar are fast, but one stomp is enough.'],
    [31, 34.4, 'Ride the canoe, then hop onto the elephant.'],
    [81, 84.4, 'Jump, then hold Hook near a vine ring to swing.'],
    [123, 126, 'Old canopy walk. Keep moving.'],
    [151.4, 156, 'Something big is grazing ahead...'],
  ],
  scenery: [ // kind, x, ground, scale
    ['hut', -2.6, 11, 1], ['simal', 5.4, 11, .8], ['hut', 10.6, 11, .9], ['reeds', 14.4, 11, .8], ['reeds', 19.2, 11, 1], ['sal', 24.6, 11, .8],
    ['reeds', 55.4, 12, .8], ['reeds', 57.6, 12, .9], ['reeds', 64.6, 11, 1.1], ['reeds', 69.6, 11, 1], ['sal', 71.6, 11, .9], ['reeds', 73, 11, 1.2],
    ['reeds', 105.4, 11, 1.1], ['sal', 107.6, 11, 1], ['reeds', 110.6, 11, .9], ['sal', 136.6, 9, .85], ['reeds', 138.2, 9, 1], ['sal', 144.4, 9, 1],
    ['reeds', 147.4, 10, .9], ['reeds', 157.6, 11, 1.1], ['simal', 163.6, 11, 1.1], ['reeds', 166.6, 11, 1.2], ['reeds', 170, 11, 1],
    ['machan', 182.4, 11, 1], ['hut', 187, 11, 1], ['sal', 193.4, 11, 1.1], ['reeds', 175, 11, .9],
  ],
  prayerFlags: [[182.4, 5.8, 188.2, 8.2, 20]],   // x1, y1, x2, y2, sag
  summitFlag: { x: 179.4, y: 11 },
};
