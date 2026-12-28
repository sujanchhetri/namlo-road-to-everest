// Janakpur, stage 4: a short hard run through the festival evening to the painted elephant. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Janakpur', stage: 'The elephant who walked away', about: 'A short, hard run to Rangi Hatti.', intro: 'After the painted elephant, before he paints the whole city.',
  brief: ['A colourful problem', 'He has painted two cows, a rickshaw and the back of a policeman. He is only playing. But he weighs as much as a house, and the wedding is tonight.'],
  look: { dusk: true, balloons: true, water: ['#ffe0b0', '#d87a78', '#6a3a68', '#ffc8a03d', '#6a3a6850', '#fff4d8'], grass: ['#5a6a34', '#b8b04a', '#f0d868'] },
  people: [['band', 132.4, 7], ['painter', 139.6, 7], ['bride', 141.8, 7]],
  music: { step: .132, root: 277.18, notes: [0, , 7, 7, , 10, 12, , 10, 7, , 5, 3, , 7, 7, , 5, 3, , 0, , , , 12, , 15, 14, , 12, 10, , 12, 7, , 10, 5, , 7, 3, , 5, 0, , , , , ,] },
  width: 152, water: 13.2, finish: 131.4, wheelfoot: 13.8, swingfoot: 13.8,
  solids: [[-6, 18, 11], [23.6, 8, 10], [35.6, 16.4, 11], [66, 6, 6.6], [84.4, 6, 4], [100.4, 58, 7]],
  blocks: [[8.6, 7.8, 1.6, 3.2, 'matka']],
  ledges: [[37, 7.6, 4, 3.4, 'ghar'], [42.8, 6.6, 4, 4.4, 'ghar'], [48.4, 7.6, 3, 3.4, 'ghar']],
  fair: [['rickshaw', 16.2, 11, 3.2, { dx: 3, time: 5.6 }]],
  rings: [[55.8, 2.8, 1, .3, 4.6, 0], [61.6, 2.4, 1, .3, 4.6, 1.6]],
  bigwheels: [[78, 5, 3.8, 6, 13]],
  swingboats: [[95.4, -1, 5.8, .74, 4.6, 3, 0]],
  camps: [[1.5, 11], [24.8, 10], [67, 6.6], [85.4, 4], [101.6, 7]],
  foes: [
    { kind: 'boka', x: 7, a: 5.6, b: 8.6, y: 11 }, { kind: 'mayur', x: 30, a: 28.6, b: 31.6, y: 10 }, { kind: 'hans', x: 44, a: 39, b: 50, y: 11 }, { kind: 'monkey', x: 44.4, a: 42.8, b: 46.8, y: 6.6 }, { kind: 'pigeon', x: 59, a: 56, b: 63, y: 7 },
    { kind: 'pigeon', x: 94, a: 92, b: 99, y: .4 },
  ],
  boss: { kind: 'hatti', name: 'Rangi Hatti', won: 'He bows to you!', from: 105, to: 125, x: 115, y: 7, hp: 3, tip: 'Blue paint is slippery and yellow paint bounces. When his tusks stick in the gate, stomp him.' },
  marigolds: [[3.6, 10.3, 2], [10.8, 10.3, 2], [14.6, 9.6, 6, .5], [26, 9.3, 4], [37.4, 6.9, 4], [43.2, 5.9, 4], [48.8, 6.9, 3], [53, 6, 5, -1], [58.8, 5.6, 5, -1], [68, 5.9, 4], [86.4, 3.3, 3], [92.4, 3.6, 8, -.8]],
  marigoldColumns: [[74.2, 6, 3], [82, 1.6, 3]],
  pickups: [['momo', 30.6, 9.3], ['chiya', 36.4, 10.3], ['momo', 51, 10.3], ['momo', 70.8, 5.9], ['momo', 89.6, 3.3], ['momo', 103.6, 6.3]],
  tips: [[2, 6, 'Blue footprints, yellow footprints. This way!'], [12, 17, 'Same rickshaw. New colour.'], [72, 75, 'Up and over.'], [90, 94, 'Wait for the boat.'], [101, 105, 'There is something large on that wall...']],
  scenery: [
    ['mudhouse', -5, 11, 1], ['drums', 4.4, 11, 1], ['banana', 10.6, 11, .9], ['lotuses2', 21.4, 13.3, .6], ['sweets', 27.4, 10, .85], ['palm2', 31, 10, .9], ['bangles', 46.4, 11, .85], ['balloons', 51.4, 11, .9], ['mango2', 69.6, 6.6, .8], ['balloons', 87.4, 4, .8],
    ['mango2', 104, 7, .8], ['bigwall', 115, 7, 1], ['mango2', 128, 7, .9], ['drums', 133.4, 7, 1], ['muralwall', 137, 7, .95], ['arch', 144.4, 7, 1], ['mango2', 149, 7, 1],
  ],
  garlands: [[37, 5.4, 50, 5.6, 34], [100.6, 3, 109.8, 2, 26], [120.2, 2, 128, 3.4, 26], [128, 3.4, 142, 3, 34, 1]],
  summitFlag: { x: 132, y: 7 },
} satisfies LevelData;
