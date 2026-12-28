// Ilam, stage 2: hail over the tea. When the sky turns dark, get under a tea shed roof. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Ilam', stage: 'Hailstorm', about: 'Hail falls in bursts. Get from roof to roof.', intro: 'Bring in the pickers\' baskets before the hail does its worst.',
  brief: ['Hail on the hill', 'The pickers are running for the sheds. One bad storm can strip a whole hillside of tea, so every basket that you bring in counts.'],
  after: [['Forty baskets', 'Forty out, forty in. The pickers count them twice and then fill your doko with oranges. "Now down to the factory with it," they say. "Wet leaf does not wait until morning. After that, go up. She is waiting."']],
  people: [['picker', 4.4, 11], ['picker', 83, -3.6], ['picker', 211.6, -5]],
  look: { gloom: true },
  music: { step: .15, root: 277.18, notes: [0, , 3, 7, , 5, 3, , , 0, , , 3, , 5, 7, , , 10, , , , , , 12, , 10, 7, , 5, 7, , 3, 5, , 3, 0, , -2, 0, , , , , , , , ,] },
  width: 224, water: 13.2, finish: 208, hail: { from: 8, to: 206, calm: 3.6, warn: 1.8, last: 2.2 },     // seconds of each
  chasm: [{ from: 46, depth: 9 }, { from: 76, depth: 3 }, { from: 162, depth: 4 }],
  solids: [
    [-6, 20, 11], [14, 8, 9.4], [22, 9.4, 7.8], [36, 10, 4.8], [58.8, 7.8, 3.4], [77.2, 12, -3.6], [99.6, 6, -3], [109, 12, -4.4, 'mill'], [131, 14, -4.4, 'mill'],
    [152.8, 10, -4.4], [170, 5, -11], [190, 34, -5],
  ],
  blocks: [[138, -10.8, 1.4, 6.4, 'crate']],
  ledges: [ // the last word 'shed' gives a tin roof
    [10, 8.2, 3.2, 2.8, 'shed'], [25.4, 5, 3.4, 2.8, 'shed'], [40.6, 2, 3.4, 2.8, 'shed'], [61, .6, 3.4, 2.8, 'shed'], [79, -6.4, 3.4, 2.8, 'shed'], [85.4, -6.4, 3.2, 2.8, 'shed'], [101, -5.8, 3.4, 2.8, 'shed'],
    [112.4, -7.2, 3.4, 2.8, 'shed'], [132.4, -7.2, 3.4, 2.8, 'shed'], [140.8, -7.2, 3.4, 2.8, 'shed'], [155, -7.2, 3.4, 2.8, 'shed'], [171, -13.8, 3.2, 2.8, 'shed'], [192.4, -7.8, 3.4, 2.8, 'shed'], [200.4, -7.8, 3.4, 2.8, 'shed'],
  ],
  awnings: [[32.4, 7.4, 2.4], [67.8, 2.8, 2.4], [72.6, -.4, 2.4]],
  boats: [[47.4, 54.6, 84, 'tuin', 3.4]],
  belts: [[122, -5, 8, -95]],
  winds: [[89.4, -9.6, 9.8, 9, 'east', 3, 1.4], [163.8, -17, 4, 15, 'up']],
  bridge: { x: 145, y: -4.4, planks: 8 },
  camps: [[1.5, 11], [23, 7.8], [37, 4.8], [59.4, 3.4], [78.2, -3.6], [100.4, -3], [131.8, -4.4], [153.6, -4.4], [170.6, -11], [191.2, -5]],
  foes: [
    { kind: 'juka', x: 17, a: 15.6, b: 21.4, y: 9.4 }, { kind: 'salak', x: 28, a: 25, b: 31, y: 7.8 }, { kind: 'monkey', x: 43.6, a: 42, b: 45.8, y: 4.8 }, { kind: 'juka', x: 64, a: 61.4, b: 66.4, y: 3.4 },
    { kind: 'salak', x: 85, a: 81.6, b: 89, y: -3.6 }, { kind: 'pigeon', x: 107, a: 104, b: 110, y: -7 }, { kind: 'monkey', x: 117, a: 113, b: 120.8, y: -4.4 }, { kind: 'monkey', x: 142.4, a: 140.4, b: 144.6, y: -4.4 },
    { kind: 'juka', x: 159, a: 156.4, b: 162.4, y: -4.4 }, { kind: 'giddha', x: 182, a: 177, b: 188, y: -13 }, { kind: 'salak', x: 199, a: 194.6, b: 204, y: -5 },
  ],
  marigolds: [
    [5.4, 10.3, 4], [10.4, 7.5, 3], [15.4, 8.7, 4], [24, 7.1, 3], [25.8, 4.3, 3], [37.6, 4.1, 3], [41, 1.3, 3], [48.4, 1.6, 7], [59.6, 2.7, 3], [61.4, -.1, 3], [79.4, -7.1, 3], [81.6, -4.3, 4], [85.8, -7.1, 3], [91, -6, 7, 1], [101.4, -6.5, 3], [106, -5.4, 3, .8],
    [110.4, -5.1, 6], [123, -6.2, 7], [132.8, -7.9, 3], [141.2, -7.9, 3], [145.6, -4.9, 8, -.4], [155.4, -7.9, 3], [157, -5.1, 5], [171, -11.7, 4], [176.4, -13.4, 5, .8], [183.6, -10, 5], [192.8, -8.5, 3], [196.6, -5.7, 4], [203, -5.7, 4],
  ],
  marigoldColumns: [[33.6, 5.6, 4], [69, 1, 4], [73.8, -2, 4], [165.8, -5, 8]],
  pickups: [['chiya', 12.4, 10.3], ['momo', 30.4, 7.1], ['momo', 45, 4.1], ['momo', 65.8, 2.7], ['chiya', 88, -4.3], ['momo', 104.6, -3.7], ['momo', 119.6, -5.1], ['momo', 136.4, -5.1], ['momo', 161.6, -5.1], ['momo', 173.8, -11.7], ['chiya', 205, -5.7]],
  tips: [
    [5, 10, 'The sky goes dark before the hail. Get under a tin roof and wait it out.'],
    [22, 25, 'When it stops, run for the next shed.'],
    [44, 48, 'The basket has no roof. Go straight after a storm.'],
    [78, 82, 'Hajurba: "She laughed at me. I was hiding under my own doko."'],
    [87, 90, 'Jump with the wind, then hold Jump and glide.'],
    [122, 125, 'Run against the belt.'],
    [135, 138, 'Tea chests. Charge!'],
    [173, 176, 'A long way down. Glide!'],
  ],
  scenery: [
    ['tea', 7, 11, 1], ['tea', 8.8, 11, 1.05], ['tea', 16.6, 9.4, 1], ['tea', 19, 9.4, 1.05], ['tea', 24, 7.8, .95], ['tea', 30, 7.8, 1], ['tea', 39.4, 4.8, 1], ['tea', 45, 4.8, .9], ['pylon', 46.2, 4.8, 3.6], ['pylon', 58.6, 3.4, 3.6], ['tea', 65.4, 3.4, .9],
    ['rhodo', 84, -3.6, .8], ['tea', 88, -3.6, .9], ['tea', 104.6, -3, .8], ['bamboo', 160, -4.4, .8], ['tea', 159, -4.4, .9], ['tea', 196.6, -5, 1], ['tea', 198.4, -5, 1.05], ['tea', 205.4, -5, 1], ['antu', 215, -5, 1], ['tea', 220, -5, 1.05],
  ],
  summitFlag: { x: 208.8, y: -5 },
} satisfies LevelData;
