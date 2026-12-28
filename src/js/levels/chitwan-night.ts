// Chitwan, stage 2: the jungle at night. Only the lamp, the fires and the fireflies show the way. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Chitwan', stage: 'Night walk', about: 'Carry a lamp through the dark. Eyes in the grass are tigers.', intro: 'One box of medicine, one small lamp and a very dark jungle.',
  brief: ['Night walk', 'Your lamp lights only a few steps ahead. Watch for eyes in the grass. If you see two together, do not stand still.'],
  after: [['The fever breaks', 'By the time the sky turns grey the child is asleep, and cool. Her mother fills your doko with rice and pumpkins for the rangers. You do not say how heavy it is. She knows.']],
  look: { dark: { r: 185, a: .8 }, grass: ['#3f6a34', '#7f9a44', '#a8b45c'], water: ['#5f7f8a', '#2a5560', '#0f2a38', '#3f7a6a3d', '#16404040', '#c8e0d8'] },
  music: { step: .175, root: 220, notes: [0, , , 3, , , 7, , , 5, , 3, 0, , , -2, , , 0, , , , , , 7, , , 10, , , 7, , 5, 3, , , 5, , 3, 0, , , -2, , 0, , , ,] },
  width: 224, water: 13.2, finish: 211,
  solids: [
    [-6, 24, 11], [21, 16, 11], [40.4, 6, 10], [66, 15.4, 11], [112.8, 11.4, 10], [128, 14, 10], [145.8, 5, 9], [168.8, 4, 9],
    [176, 1.8, 8], [180.6, 1.8, 6.8], [185.2, 1.8, 8.2], [189.6, 34.4, 10],
  ],
  ledges: [
    [82.8, 8.4, 2.8, 0, 'bough'], [87.8, 5.8, 2.8, 0, 'bough'], [92.8, 3.4, 2.8, 0, 'bough'], [98, 1.4, 3, 0, 'bough'], [103, 3.8, 2.8, 0, 'bough'], [107.8, 6.4, 2.8, 0, 'bough'],
    [133.6, 7.4, 2.6, 2.6], [74, 8.4, 2.6, 2.6],
  ],
  boats: [[48, 52.2, 56, '#8a5a38'], [56.8, 61.6, 50, 'elephant']],
  cable: { trees: true, x1: 150, x2: 169.4, y: 2.8, ground: 9 },
  rings: [[154.4, 4.4], [160.2, 4.2], [165.8, 4.4]],
  camps: [[1.5, 11], [22, 11], [41.4, 10], [67, 11], [113.8, 10], [146.8, 9], [169.8, 9], [190.8, 10]],
  foes: [
    { kind: 'boar', x: 11, a: 8, b: 17.4, y: 11 }, { kind: 'croc', x: 19 }, { kind: 'bagh', x: 31, a: 25.6, b: 36, y: 11 }, { kind: 'croc', x: 38.3 },
    { kind: 'croc', x: 46.8 }, { kind: 'croc', x: 55 }, { kind: 'juka', x: 72, a: 70, b: 76, y: 11 }, { kind: 'monkey', x: 75, a: 74, b: 76.6, y: 8.4, throws: true }, { kind: 'boar', x: 78, a: 73, b: 81, y: 11 },
    { kind: 'croc', x: 86 }, { kind: 'croc', x: 91 }, { kind: 'croc', x: 101.6 }, { kind: 'bat', x: 94, a: 88, b: 98, y: 1 }, { kind: 'bat', x: 104, a: 99, b: 108, y: 1.4 },
    { kind: 'bagh', x: 120, a: 117, b: 124, y: 10 }, { kind: 'croc', x: 125.6 }, { kind: 'bagh', x: 137, a: 130.6, b: 141.8, y: 10 }, { kind: 'croc', x: 143.4 },
    { kind: 'croc', x: 174 }, { kind: 'croc', x: 178.6 }, { kind: 'croc', x: 183.2 }, { kind: 'bat', x: 180, a: 175, b: 186, y: 3.4 },
    { kind: 'boar', x: 196, a: 193.6, b: 200, y: 10 }, { kind: 'bagh', x: 204, a: 200.4, b: 208.4, y: 10 },
  ],
  marigolds: [
    [5, 10.3, 4], [18, 8.8, 3, 1], [24, 10.3, 3], [30, 8, 4, 1], [37.4, 8.6, 3, 1], [41.8, 9.3, 4], [48.6, 11, 4], [57.4, 9.6, 5], [68.6, 10.3, 4], [74.4, 7.7, 3],
    [83, 7.7, 3], [88, 5.1, 3], [93, 2.7, 3], [98.2, .7, 3], [103.2, 3.1, 3], [108, 5.7, 3], [115.6, 9.3, 3], [119, 7, 4, 1], [124.6, 8, 4, 1], [133.8, 6.7, 3], [146.4, 8.3, 4],
    [152.8, 7.6, 5, -1], [158.4, 7.6, 5, -1], [164, 7.6, 5, -1], [176, 7.3, 2], [180.6, 6.1, 2], [185.2, 7.5, 2], [192.6, 9.3, 4], [208.6, 9.3, 3],
  ],
  pickups: [['momo', 35, 10.3], ['chiya', 45.4, 9.3], ['momo', 80, 10.3], ['momo', 99.4, .3], ['momo', 123, 9.3], ['momo', 141, 9.3], ['chiya', 172, 8.3], ['momo', 199, 9.3]],
  tips: [
    [0, 6, 'The rangers\' lamp shows only a few steps. Fires mark the checkpoints.'],
    [21, 25, 'Two eyes in the grass! A tiger pounces once, then rests. Run while it does.'],
    [46, 48, 'Listen for bubbles. The canoe comes back.'],
    [67, 71, 'Hajurba: "Pasang sang all night. I have never been so frightened, or laughed so much."'],
    [80, 83, 'Fireflies in the branches. Jump again in the air to follow them.'],
    [150, 151, 'Hold Hook near a vine to swing.'],
    [190, 194, 'Smoke, and a cooking fire. The village is close.'],
  ],
  scenery: [
    ['machan', -1, 11, .9], ['torch', 7, 11, 1], ['reeds', 14, 11, 1], ['reeds', 26.4, 11, 1.1], ['reeds', 30, 11, 1.2], ['reeds', 33.4, 11, 1.1], ['sal', 24, 11, .9], ['torch', 44.8, 10, 1], ['reeds', 69.6, 11, 1], ['sal', 72, 11, 1.1], ['reeds', 79, 11, .9],
    ['fireflies', 84.2, 8, 1.2], ['fireflies', 89.2, 5.4, 1.2], ['fireflies', 94.2, 3, 1.2], ['fireflies', 99.5, 1, 1.3], ['fireflies', 104.4, 3.4, 1.2], ['fireflies', 109.2, 6, 1.2], ['fireflies', 176.9, 7, 1], ['fireflies', 181.5, 5.8, 1], ['fireflies', 186, 7.2, 1], ['reeds', 118, 10, 1.1], ['reeds', 121.4, 10, 1.2], ['torch', 129.2, 10, 1], ['reeds', 132, 10, 1], ['reeds', 135.4, 10, 1.2], ['reeds', 139.6, 10, 1.1],
    ['sal', 171.6, 9, .8], ['torch', 149.6, 9, 1], ['reeds', 195, 10, 1], ['reeds', 202, 10, 1.2], ['reeds', 206, 10, 1.1], ['torch', 209.6, 10, 1], ['hut', 213, 10, 1], ['hut', 217.6, 10, .9], ['torch', 217, 10, 1], ['sal', 222.6, 10, 1],
  ],
  summitFlag: { x: 212, y: 10 },
} satisfies LevelData;
