// Pokhara, stage 2: the monsoon. The lake rises over the low stones and sinks again, and the mud slides under your feet. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Pokhara', stage: 'Monsoon', about: 'The lake floods the low stones, and mud slides under your feet.', intro: 'Follow the muddy prints around the flooded lake.',
  brief: ['Muddy prints', 'Big paws, a long tail, and here and there a marigold petal. Follow them round the lake before the rain washes them away.'],
  after: [['The prints go up', 'They leave the water and climb the ridge above the lake. All the way along there are guava skins, still fresh. Somebody is very pleased with himself.']],
  look: { rain: true, water: ['#a9a89a', '#5f7f86', '#24414f', '#6a86803d', '#24414f50', '#e8f0ee'], grass: ['#2f7a3f', '#6dbb4a', '#9adf62'] },
  music: { step: .16, root: 277.18, notes: [0, , 4, 7, , , 9, , 7, 4, , 2, 0, , 2, 4, , , 7, , , , , , 12, , 11, 9, , 7, 4, , 7, 9, , , 7, , 4, 2, , 4, 0, , , , , ,] },
  width: 232, water: 13.2, finish: 218, flood: { top: 11, time: [3.4, 1.4, 2, 1.4] },   // seconds low, rising, high and sinking
  chasm: [{ from: 115, to: 133, depth: 9 }],

  solids: [
    [-6, 22, 10.4], [18, 2, 12.3], [22, 2, 12.3], [26, 2, 12.3], [29.4, 21.6, 10.6], [72.2, 2, 12.3], [75.6, 11.4, 10.4],
    [87, 5, 8.6], [92, 6, 6.6], [98, 9, 4.6], [107, 8, 2.4], [133, 10, 2.4], [143, 8, 4.4], [154, 8, 6.4], [165, 9, 8.6],
    [176, 2, 12.3], [179.6, 1.8, 11.2], [183.2, 2, 12.3], [186.8, 2, 12.3], [190.4, 1.8, 11.2], [194, 2, 12.3], [197.6, 34.4, 10.4],
  ],
  ledges: [[33, 8, 2.6, 2.6], [67.6, 9.4, 2.6, 4], [79, 7.8, 2.6, 2.6], [210, 7.8, 2.6, 2.6]],
  belts: [[37.6, 10.6, 11.4, -100, 'mud'], [145, 4.4, 6, 95, 'mud'], [155, 6.4, 7, 105, 'mud']],
  boats: [[52.6, 57, 60, '#d2303c'], [61, 64, 52, '#2f6fc4']],
  rings: [[118.6, -2.2], [124.4, -2.4], [130, -2.2]],
  cable: { x1: 114.4, x2: 133.6, y: -3.2, ground: 2.4 },
  camps: [[1.5, 10.4], [30.4, 10.6], [76.6, 10.4], [108.2, 2.4], [134.2, 2.4], [166, 8.6], [198.8, 10.4]],
  rockfall: { from: 83, to: 106, below: 11, x: 106.2, y: 1.6, stop: 86, every: 2.6 },

  foes: [
    { kind: 'juka', x: 9, a: 7, b: 14, y: 10.4 }, { kind: 'juka', x: 43, a: 39, b: 48, y: 10.6 }, { kind: 'monkey', x: 34, a: 33, b: 35.6, y: 8, throws: true },
    { kind: 'juka', x: 82, a: 80, b: 86, y: 10.4 }, { kind: 'monkey', x: 138, a: 137, b: 142, y: 2.4 }, { kind: 'juka', x: 148, a: 145, b: 150.6, y: 4.4 },
    { kind: 'monkey', x: 158, a: 155, b: 161, y: 6.4 }, { kind: 'monkey', x: 170, a: 168.4, b: 173.6, y: 8.6 },
    { kind: 'buffalo', x: 206, a: 202.6, b: 210, y: 10.4 }, { kind: 'juka', x: 212, a: 210, b: 216, y: 10.4 },
  ],
  marigolds: [
    [5, 9.7, 4], [16.8, 9, 3, 1], [22.4, 11.6, 2], [26.4, 11.6, 2], [33.4, 7.3, 3], [40, 9.9, 7], [53.4, 11, 4], [61.4, 11, 3], [68, 8.7, 3], [79.4, 7.1, 3], [77.6, 9.7, 3],
    [88, 7.9, 4], [93, 5.9, 5], [99.4, 3.9, 6], [110, 1.7, 4], [117, .8, 5, -1], [122.6, .8, 5, -1], [128.2, .8, 5, -1], [136, 1.7, 5], [144.6, 3.7, 6], [151.4, 3.6, 3, .8], [155.4, 5.7, 6], [162.4, 5.6, 3, .8], [167.6, 7.9, 5],
    [176.4, 11.6, 2], [180, 10.5, 2], [187.2, 11.6, 2], [190.8, 10.5, 2], [201, 9.7, 5], [210.4, 7.1, 3],
  ],
  pickups: [['momo', 35, 7.3], ['chiya', 49.6, 9.9], ['momo', 85.6, 9.7], ['momo', 114, 1.7], ['chiya', 142, 1.7], ['momo', 173, 7.9], ['momo', 200, 9.7]],

  tips: [
    [12, 18, 'The lake rises and falls. Wait until it sinks, then cross the low stones.'],
    [30, 37, 'Mud! It slides, so keep running.'],
    [51, 53, 'Boats float up with the flood.'],
    [83, 87, 'A landslide. Jump the rocks as you climb.'],
    [135, 143, 'Downhill mud carries you. Jump early.'],
    [166, 175, 'Hajurba: "Pasang counted out loud. One, two, three, now!"'],
    [199, 206, 'Paw prints, all the way to the foot of the cliff.'],
  ],
  scenery: [
    ['house', -4, 10.4, 1], ['tree', 3.4, 10.4, .8], ['tree', 12, 10.4, .9], ['house', 31, 10.6, .85], ['tree', 36.6, 10.6, .8], ['house', 81.6, 10.4, .85], ['paddy', 87.2, 8.6, .6], ['paddy', 92.4, 6.6, .7],
    ['tree', 101, 4.6, .8], ['tree', 111, 2.4, .8], ['tree', 140, 2.4, .9], ['tree', 169, 8.6, .8], ['house', 204, 10.4, .9], ['tree', 214, 10.4, 1], ['house', 222, 10.4, 1], ['tree', 229, 10.4, 1.1],
  ],
  prayerFlags: [[114.4, -3.2, 133.6, -3.2, 20], [-1, 7.6, 4, 8, 22]],
  summitFlag: { x: 219, y: 10.4 },
} satisfies LevelData;
