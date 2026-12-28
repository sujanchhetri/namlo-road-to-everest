// Lumbini, stage 4: a short hard run over the ponds at sunrise to Saras, the great crane, out in the wet fields. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Lumbini', stage: 'The crane\'s dance', about: 'A short, hard run, and a dance with Saras.', intro: 'Over the ponds at sunrise, to the tallest bird that flies.',
  brief: ['An invitation', 'Out in the wet fields, far from the garden, a great crane bows to the sunrise. Cranes dance when they are young, when they are in love, and when somebody wants to get past.'],
  look: {
    light: 'rose', campTree: 'mango', hay: false,
    ground: ['#4c3a38', '#7a5c50', '#8c6a58', '#634a44', '#a07c66'], grass: ['#48704a', '#8aa656', '#e0d080'], water: ['#ffd0b4', '#a8a4bc', '#4a6c94', '#ffe2cc3d', '#3f5c8440', '#ffffff'],
  },
  music: { step: .17, root: 261.63, notes: [0, , 4, 7, , 9, 12, , , 9, , 7, 9, , 7, 4, , 2, 4, , , , , , 7, , 9, 12, , 14, 16, , , 14, , 12, 9, , 12, 7, , 4, 2, , 4, 0, , ,] },
  width: 158, water: 13.2, finish: 143,
  solids: [[-6, 16, 11], [23, 7, 10.4], [41, 7, 6.4], [62, 14, 3], [89, 7.4, 11], [110, 48, 11, 'marsh']],
  rides: [
    ['lotus', 11.4, 12.8, 2.2], ['lotus', 15.2, 12.8, 2.2], ['lotus', 19, 12.8, 2.2], ['crane', 27.6, 8.5, 38.6, 5, 2.2], ['crane', 45.6, 4.5, 58.6, 1, 2.2], ['lotus', 80, 12.8, 2.6, 2.4, 4.6],
    ['lotus', 97.4, 12.8, 2.4, 1.8, 4], ['lotus', 102.4, 12.8, 2.2], ['lotus', 106.4, 12.8, 2.2],
  ],
  winds: [[76.6, -5, 7, 11, 'east', 3, 1.4]],
  camps: [[1.5, 11], [42.2, 6.4], [63.2, 3], [90.2, 11], [111.2, 11]],
  foes: [{ kind: 'matikore', x: 16, a: 12, b: 21, y: 7.2 }, { kind: 'nilgai', x: 72, a: 67.4, b: 75.6, y: 3 }, { kind: 'haans', x: 83, a: 80, b: 88, y: 5.4 }, { kind: 'matikore', x: 102, a: 98, b: 108, y: 7 }],
  boss: { kind: 'saras', name: 'Saras', won: 'He bows to you!', from: 116, to: 136, x: 130, y: 11, hp: 3, tip: 'Watch what he does before each step. When his beak is stuck, or he is dizzy, land on his back.' },
  marigolds: [[4, 10.3, 4], [11.8, 11.6, 2], [15.6, 11.6, 2], [19.4, 11.6, 2], [25.4, 9.7, 2], [30, 5.4, 6, .6], [39, 3, 3, .8], [43.4, 5.7, 2], [49, 1.4, 5, .4], [54.6, -.6, 5, .4], [65, 2.3, 4], [69, -.4, 4, .8], [78, 1.4, 6, .8], [91.6, 10.3, 4], [98.4, 11.4, 3], [102.8, 11.6, 2], [106.8, 11.6, 2], [113, 10.3, 3]],
  pickups: [['momo', 28.8, 9.7], ['momo', 47.4, 5.7], ['chiya', 66.2, 2.3], ['momo', 94.6, 10.3], ['momo', 113.6, 10.3]],
  tips: [[4, 11, 'Quick feet. The leaves are small here.'], [24, 28, 'From one crane to the next. Let each one carry you to the end.'], [72, 76.6, 'Wait for the gust, then glide.'], [111, 116, 'Something very tall stands in the shallows, and it has seen you.']],
  scenery: [
    ['reedhut', -3, 11, 1], ['reeds', 7.6, 11, .9], ['lotuses', 14, 13.5, .8], ['lotuses', 21.8, 13.5, .7], ['reeds', 33, 13.9, 1.1], ['cranes', 37.4, 13.6, .6], ['lotuses', 51, 13.5, .9], ['reeds', 54, 13.9, 1.1], ['lotuses', 59.6, 13.5, .8], ['palm', 65.6, 3, 1], ['heron', 24.6, 10.4, 1], ['mustard', 67.4, 3, 1.8],
    ['reeds', 79, 13.9, 1], ['lotuses', 86, 13.5, .8], ['rice', 91.6, 11, .9], ['lotuses', 100.4, 13.6, .7], ['reeds', 105, 13.9, 1], ['heron', 109, 13.4, 1], ['cranes', 112.6, 11.1, .5], ['reeds', 121.6, 11, .8], ['reeds', 128.8, 11, .9], ['cranes', 139, 11.1, .6], ['reeds', 137.6, 11, 1], ['mango', 140.6, 11, .9], ['rice', 145.6, 11, 1.6], ['reedhut', 151, 11, 1], ['palm', 155, 11, 1],
  ],
  summitFlag: { x: 144, y: 11 },
} satisfies LevelData;
