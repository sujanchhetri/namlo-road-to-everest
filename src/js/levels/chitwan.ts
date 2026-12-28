// World 2: Chitwan. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  id: 'chitwan', name: 'Chitwan', intro: 'Cross the Rapti and the jungle to the watchtower at the edge of the park.', stage: 'The river way', about: 'Crocodiles, canoes and an elephant ride.',
  after: [['One parcel left', 'The rangers keep the medicine, all but one box. "That one is for the village past the sal forest. A child has a fever there. It cannot wait for morning."'], ['A lamp for the road', 'They hang a small lamp on your doko. "The tigers will see you anyway. This is so that you see them."']],
  job: { pay: 10000, text: 'The rangers at the far watchtower are short of medicine. Carry a load through the jungle to them.' }, power: 'charge', people: [['ranger', 4.2, 11]],
  look: {
    backdrop: 'chitwan', campTree: 'simal',
    ground: ['#4a3324', '#6b4a30', '#77543a', '#61422b', '#7d5a3c'],
    grass: ['#4d7a2c', '#a3b53f', '#c9c65a'],
    water: ['#cfd9a4', '#5f9484', '#1d4a4a', '#3f7a6a3d', '#16404040', '#f4f0c8'],
  },
  music: { step: .15, root: 261.63, notes: [0, , 4, 7, , 4, 9, , 7, 4, , , 7, , 9, 12, , 9, 7, , , , , , 12, , 9, 7, , 4, 9, , 7, 4, , 2, 0, , 2, 4, , 2, 0, , , , , ,] },
  width: 286, water: 13.2, finish: 266.5,

  solids: [ // x, width, top
    [-6, 22, 11], [18.6, 8, 11], [29.4, 5, 10], [54.6, 4, 12], [61.4, 23, 11], [66.6, 1.8, 9.6],
    [102.4, 9, 11],
    [136, 12, 10], [165.4, 8, 11], [175.6, 2, 9], [180.2, 2, 7.4], [184.6, 2, 9], [190, 10.4, 11], [202.8, 2, 10.4], [207.4, 2, 9.6], [212, 2, 9], [222, 12, 9], [234, 3, 10], [237, 49, 11],
  ],
  ledges: [ // x, top, width, leg length, then 'bough' for a branch
    [7.4, 8.6, 2.6, 2.4], [74, 8.6, 2.6, 2.4], [77.4, 6.4, 2.6, 4.6], [113.4, 8.4, 2.4, 5], [117.8, 6, 2.4, 7.4], [124.6, 6.6, 2.4, 6.8], [131, 5.4, 2.4, 8],
    [135.4, 1, 6, 0, 'bough'], [143.6, .2, 3.8, 0, 'bough'], [149.4, 1, 4, 0, 'bough'], [155, .2, 4.6, 0, 'bough'], [161, 1.4, 3, 0, 'bough'],
    [168.8, 8.2, 2.6, 2.8], [227, 6.6, 3, 2.4],
  ],
  bees: [[138.6, -5.4, 1.8, 8]],                 // x, top, width, height. They sting anyone without the Lakhey's mask
  secret: { areas: [[140.6, -5, 24, 5.6]] },     // the honey hunters' way through the treetops
  boats: [[35.2, 39, 60, '#8a5a38'], [43.8, 48.8, 52, 'elephant'], [148.8, 153, 54, 'elephant'], [158, 161, 46, '#8a5a38']], // left stop, right stop, speed, colour or elephant
  bridge: { x: 214, y: 9, planks: 8 },
  cable: { trees: true, x1: 84, x2: 102.8, y: 4.8, ground: 11 },
  rings: [[88, 6.4], [93.8, 6.2], [99.4, 6.4]],
  camps: [[1.5, 11], [30.2, 10], [62.4, 11], [81, 11], [103.4, 11], [137, 10], [166.4, 11], [223, 9], [240.6, 11]],

  foes: [
    { kind: 'monkey', x: 13, a: 11, b: 15.6, y: 11 },
    { kind: 'croc', x: 16.9 },
    { kind: 'boar', x: 24, a: 20, b: 26.4, y: 11 },
    { kind: 'croc', x: 27.6 },
    { kind: 'croc', x: 42.6 },
    { kind: 'croc', x: 59.6 },
    { kind: 'boar', x: 72, a: 68.6, b: 79, y: 11 },
    { kind: 'monkey', x: 78, a: 77.4, b: 80, y: 6.4, throws: true },
    { kind: 'boar', x: 109, a: 106, b: 111.2, y: 11 },
    { kind: 'croc', x: 116.2 }, { kind: 'croc', x: 122 }, { kind: 'croc', x: 128.6 },
    { kind: 'boar', x: 144, a: 140.4, b: 147.8, y: 10 },
    { kind: 'croc', x: 156.8 },
    { kind: 'monkey', x: 170, a: 168.8, b: 171.4, y: 8.2, throws: true },
    { kind: 'croc', x: 178.6 }, { kind: 'croc', x: 183 },
    { kind: 'boar', x: 197, a: 194, b: 200.2, y: 11 },
    { kind: 'croc', x: 201.2 }, { kind: 'croc', x: 205.7 }, { kind: 'croc', x: 210.3 },
    { kind: 'monkey', x: 228, a: 227, b: 230, y: 6.6, throws: true },
    { kind: 'boar', x: 231, a: 227.4, b: 233.8, y: 9 },
    { kind: 'boar', x: 238.4, a: 237.2, b: 240, y: 11 },
    { kind: 'boar', x: 250, a: 246, b: 254.6, y: 11 }, { kind: 'monkey', x: 260, a: 257, b: 262.6, y: 11 },
  ],
  marigolds: [ // x, y, count, arc height
    [5, 10.3, 3], [7.7, 8, 3], [16.3, 9, 3, 1], [20, 10.3, 4], [26.9, 8.6, 3, 1], [36, 11, 4], [44.4, 9.6, 5],
    [55.4, 11.3, 3], [59, 9.8, 3, 1], [66.8, 8.9, 2], [69.5, 10.3, 4], [74.3, 7.9, 3], [77.7, 5.6, 3],
    [86.2, 9.6, 5, -1], [92, 9.6, 5, -1], [97.6, 9.6, 5, -1], [105.6, 10.3, 5],
    [113.8, 7.7, 2], [118.2, 5.3, 2], [121.2, 4.4, 4, .8], [125, 5.9, 2], [128, 4.6, 3, .8], [139.6, 9.3, 5], [150, 9.6, 5], [158.8, 11, 4], [176, 8.3, 2], [180.6, 6.7, 2], [185, 8.3, 2],
    [141, .3, 1], [144, -.5, 4], [150, .3, 4], [155.4, -.5, 5], [161.4, .7, 3], [203.2, 9.6, 2], [207.8, 8.8, 2],
    [212.4, 8.2, 2], [214.6, 8.5, 8, -.4], [227.4, 5.8, 3], [234.6, 9.3, 3],
  ],
  pickups: [['momo', 33, 9.3], ['chiya', 64.4, 10.3], ['momo', 79.6, 5.6], ['momo', 131.8, 4.5], ['momo', 172.4, 10.3], ['chiya', 194, 9], ['momo', 225, 8.3], ['momo', 239.4, 10.3]],

  tips: [ // from, to, text
    [62, 66, 'Hajurba: "Walk quietly here. Unless you are with Pasang. Then sing."'],
    [223, 227, 'Hajurba: "The mist opens just past those trees. Look north."'],
    [0, 5, 'Welcome to Chitwan. Follow the river to the watchtower.'],
    [11.5, 16, 'Bubbles mean a crocodile is about to jump. Wait, then go.'],
    [20, 24, 'Wild boar are fast, but one stomp is enough.'],
    [31, 34.4, 'Ride the canoe, then hop onto the elephant.'],
    [81, 84.4, 'Jump, then hold Hook near a vine ring to swing.'],
    [111.2, 114, 'Lookouts over the marsh. Jump again in the air to reach the far ones.'],
    [130.8, 134, 'Wild honey, and angry bees. The honey hunters wear masks...'],
    [146, 149, 'Elephant first, then the canoe.'],
    [211, 214, 'Old canopy walk. Keep moving.'],
    [239.4, 244, 'The watchtower. The rangers have seen you coming.'],
  ],
  scenery: [ // kind, x, ground, scale
    ['hut', -2.6, 11, 1], ['simal', 5.4, 11, .8], ['hut', 10.6, 11, .9], ['reeds', 14.4, 11, .8], ['reeds', 19.2, 11, 1], ['sal', 24.6, 11, .8],
    ['reeds', 55.4, 12, .8], ['reeds', 57.6, 12, .9], ['reeds', 64.6, 11, 1.1], ['reeds', 69.6, 11, 1], ['sal', 71.6, 11, .9], ['reeds', 73, 11, 1.2],
    ['reeds', 105.4, 11, 1.1], ['hut', 106.6, 11, .8], ['reeds', 140, 10, 1], ['sal', 142.6, 10, 1.35], ['reeds', 145.6, 10, 1.1], ['reeds', 166.8, 11, .8], ['sal', 171.8, 11, 1], ['reeds', 191, 11, 1],
    ['sal', 195.6, 11, 1], ['reeds', 198.6, 11, .9], ['sal', 224.6, 9, .85], ['reeds', 226.2, 9, 1], ['sal', 232.4, 9, 1],
    ['reeds', 235.4, 10, .9], ['reeds', 245.6, 11, 1.1], ['simal', 251.6, 11, 1.1], ['reeds', 254.6, 11, 1.2], ['reeds', 258, 11, 1],
    ['machan', 270.4, 11, 1], ['hut', 275, 11, 1], ['sal', 281.4, 11, 1.1], ['reeds', 263, 11, .9],
  ],
  prayerFlags: [[270.4, 5.8, 276.2, 8.2, 20]],   // x1, y1, x2, y2, sag
  summitFlag: { x: 267.4, y: 11 },
} satisfies LevelData;
