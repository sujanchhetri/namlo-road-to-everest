// Rara, stage 2: the mirror. The stepping logs cannot be seen, only their reflections in the lake. What has no reflection is not there. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Rara', stage: 'The mirror', about: 'The way across can only be seen in the lake.', intro: 'Over the still lake at dawn.',
  brief: ['When the water is still', 'Look down, not ahead. If a log has a reflection, it is there. If it has none, it is only frost and light. And when the wind stirs the lake, wait.'],
  after: [['Pasang\'s letter', '"If you are reading this, then the lake let you across. It let us across too, once. The rest of the page is up on the ridge, under the big nest. I put it there so that nobody lazy would ever read it."', ['sketch-letter']]],
  look: { still: true },
  music: { step: .2, root: 261.63, notes: [0, , , , , 7, , , , 5, , , 9, , , , , 7, , , , , , , 12, , , , , 9, , , , 7, , , 5, , , 2, , , 0, , , , , ,] },
  width: 228, water: 13.2, finish: 213, mirror: { still: 5.5, stir: 2 },
  solids: [[-6, 18, 11], [29.8, 7, 10.8], [55.2, 6, 10.8], [85.6, 8, 9.6], [97, 12, 11.8, 'frozen'], [131.2, 8, 10.4], [172, 8, 10.4], [198, 30, 9.6]],
  ledges: [ // 'mirror': solid, but only seen in the water
    [15.4, 10.4, 2.6, 0, 'mirror'], [20, 9.4, 2.6, 0, 'mirror'], [25, 10.4, 2.6, 0, 'mirror'], [40, 9.6, 2.6, 0, 'mirror'], [45, 8.4, 2.6, 0, 'mirror'], [50.4, 9.6, 2.6, 0, 'mirror'],
    [71.6, 10.2, 2.6, 0, 'mirror'], [76.4, 8.6, 2.6, 0, 'mirror'], [81, 9.8, 2.6, 0, 'mirror'], [112.2, 10.4, 2.6, 0, 'mirror'], [117, 9, 2.6, 0, 'mirror'], [121.8, 10.6, 2.6, 0, 'mirror'], [126.4, 9.2, 2.6, 0, 'mirror'],
    [158.4, 10.2, 2.8, 0, 'mirror'], [163.2, 8.8, 2.6, 0, 'mirror'], [167.6, 10, 2.4, 0, 'mirror'], [183.4, 10, 2.6, 0, 'mirror'], [188, 8.6, 2.6, 0, 'mirror'], [193, 9.8, 2.6, 0, 'mirror'],
  ],
  phantoms: [[45, 11, 2.6], [50.2, 7.4, 2.6], [76.6, 11, 2.6], [81.4, 7.6, 2.6], [117.2, 11.2, 2.6], [121.6, 8.4, 2.6], [163, 11, 2.6], [188.2, 11, 2.6], [193, 7.6, 2.6]],      // seen, but not there
  boats: [[62.6, 67.4, 58, '#8a5a38']],
  rings: [[143, 5.8], [148.8, 5.6], [154.4, 5.8]],
  cable: { x1: 138.6, x2: 159.4, y: 4.8, ground: 10.4 },
  camps: [[1.5, 11], [30.8, 10.8], [56, 10.8], [86.6, 9.6], [98.4, 11.8], [132, 10.4], [173, 10.4], [199.4, 9.6]],
  foes: [
    { kind: 'kasturi', x: 8, a: 5, b: 11.6, y: 11 }, { kind: 'haans', x: 48, a: 44, b: 52, y: 5.6 }, { kind: 'haans', x: 78, a: 73, b: 82, y: 5.4 }, { kind: 'bhalu', x: 105, a: 101, b: 108.6, y: 11.8 },
    { kind: 'haans', x: 124, a: 119, b: 129, y: 5.6 }, { kind: 'kasturi', x: 136.6, a: 134.4, b: 139, y: 10.4 }, { kind: 'haans', x: 190, a: 185, b: 195, y: 5.4 }, { kind: 'bhalu', x: 206, a: 202.6, b: 210.6, y: 9.6 },
  ],
  marigolds: [
    [5, 10.3, 4], [20.4, 8.7, 2], [31.4, 10.1, 5], [45.4, 7.7, 2], [57.6, 10.1, 3], [63.4, 11, 4], [76.8, 7.9, 2], [88, 8.9, 5], [100.6, 11.1, 7], [117.4, 8.3, 2], [126.8, 8.5, 2], [133.6, 9.7, 5],
    [141.4, 8.4, 5, -1], [147, 8.4, 5, -1], [152.6, 8.4, 5, -1], [163.6, 8.1, 2], [174.6, 9.7, 4], [188.4, 7.9, 2], [201, 8.9, 4], [208, 8.9, 5],
  ],
  pickups: [['momo', 35.4, 10.1], ['momo', 60, 10.1], ['chiya', 92.4, 8.9], ['momo', 107.6, 11.1], ['momo', 138, 9.7], ['momo', 178.8, 9.7], ['chiya', 205, 8.9]],
  tips: [
    [8, 13, 'There is nothing here. But look at the lake!'],
    [34, 37, 'Two logs, one reflection. Trust the water.'],
    [55, 58, 'When the wind stirs the lake, wait until it is still again.'],
    [98, 102, 'Slippery ice, and a bear on it.'],
    [173, 180, 'Hajurba\'s boots are scratched on this post, and Pasang\'s crutch.'],
  ],
  scenery: [
    ['cabin', -4, 11, .95], ['pine', 4, 11, 1.1], ['pine', 33.4, 10.8, 1], ['pine', 59, 10.8, .9], ['pine', 90.6, 9.6, 1.1], ['pine', 135, 10.4, 1], ['pine', 177, 10.4, 1],
    ['pine', 203.6, 9.6, 1.1], ['temple2', 219, 9.6, 1], ['pine', 225.6, 9.6, 1.2],
  ],
  prayerFlags: [[138.6, 4.8, 159.4, 4.8, 18]],
  summitFlag: { x: 214, y: 9.6 },
} satisfies LevelData;
