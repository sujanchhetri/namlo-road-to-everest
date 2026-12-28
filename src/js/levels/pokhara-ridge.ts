// Pokhara, stage 3: the ridge of Sarangkot. Columns of warm air carry you up, and rings hang from the paragliders. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Pokhara', stage: 'Riding the warm air', about: 'Warm air lifts you up the ridge, and paragliders give you a swing.', intro: 'Up the ridge of Sarangkot on the warm morning air.',
  brief: ['Clear morning', 'The rain has washed the sky clean, and all the mountains are out. The prints go up the ridge of Sarangkot, where people run off the edge with a big wing and call it fun.'],
  after: [['From up here', 'From the air you see the whole lake, every boat on it, and on the cliff behind the old lookout one very big monkey. He is trying the garland on in different ways.']],
  people: [['pilot', 4.6, 11], ['pilot', 156.6, -13]], gliders: true,
  look: { clear: true, water: ['#a8d4ea', '#4a93bd', '#1b4f80', '#6ab0d03d', '#1f4d7840', '#ffffff'], grass: ['#3c8f3c', '#86cc4a', '#b0e060'] },
  music: { step: .175, root: 329.63, notes: [0, , , 4, , 7, 9, , , 12, , , 9, , 7, 4, , , 7, , , , , , 12, , 14, 16, , 14, 12, , 9, 7, , , 9, , 7, 4, , 2, 0, , , , , ,] },
  width: 270, water: 24, finish: 255,
  chasm: [{ from: 38, depth: 10 }, { from: 74, depth: 7 }, { from: 128, depth: -3.4 }, { from: 166, depth: -2.4 }, { from: 219, depth: 3 }],

  solids: [
    [-6, 20, 11], [14, 6, 9.4], [20, 8, 7.8], [28, 10, 3], [44, 8, 2.2], [60, 14, -1.6], [85.6, 9, -2],
    [94.6, 6, -4], [100.6, 6, -6], [106.6, 14.4, -8], [121, 9, -14], [134.4, 2.8, -13], [141.4, 2.8, -14.6], [148, 18, -13],
    [184, 12, -14], [196, 6, -11.8], [202, 6, -9.6], [208, 12, -7.4], [226.8, 3.4, -8.4], [241, 29, -8],
  ],
  ledges: [[88.8, -4.6, 2.6, 2.6], [103, -8.6, 2.6, 2.6], [199.2, -16.6, 2.6, 4.8], [203.6, -15.4, 2.6, 5.8], [213, -12.6, 2.6, 5.2]],
  winds: [ // columns of warm air
    [24.4, .4, 3.4, 7.4, 'up'], [39, -1.4, 4.6, 11.4, 'up'], [53, -5, 6.2, 15, 'up'], [77.4, -.6, 6.4, 7.6, 'up'],
    [117.4, -17, 3.4, 9, 'up', 3.4, 1.4],
    [130.4, -17, 3.6, 13.6, 'up'], [137.4, -18.4, 3.6, 15, 'up'], [144.4, -18.4, 3.2, 15, 'up'],
    [171.4, -12.4, 8.6, 10, 'up'], [196.4, -19, 2.4, 7.2, 'up'], [221, -12, 4.8, 15, 'up'], [235.6, -13, 4.8, 16, 'up'],
  ],
  rings: [ // x, y, how far it drifts across and up, seconds for one round, and its place in the round
    [77.6, -6.4, .8, .3, 5, 0], [82.6, -6.6, .8, .3, 5, 1.6],
    [169.8, -17.6, .3, 1, 5.4, 0], [175.2, -18.2, 1, .3, 5.4, 1.4], [180.6, -18.4, .8, .3, 5.4, 2.8], [232.8, -13, .8, .4, 5, 0],
  ],
  camps: [[1.5, 11], [29.6, 3], [45.4, 2.2], [61.4, -1.6], [86.8, -2], [108, -8], [122.4, -14], [149.4, -13], [185.4, -14], [209.4, -7.4], [242.4, -8]],
  foes: [
    { kind: 'monkey', x: 16.6, a: 14.4, b: 19.6, y: 9.4 }, { kind: 'monkey', x: 35, a: 33.8, b: 37.6, y: 3 }, { kind: 'monkey', x: 70, a: 67, b: 72.4, y: -1.6 },
    { kind: 'monkey', x: 97.4, a: 95.6, b: 100, y: -4 }, { kind: 'monkey', x: 104, a: 103, b: 105.6, y: -8.6, throws: true }, { kind: 'buffalo', x: 114, a: 112, b: 116.8, y: -8 },
    { kind: 'monkey', x: 127, a: 126, b: 129.4, y: -14 }, { kind: 'monkey', x: 193, a: 191, b: 195.6, y: -14 }, { kind: 'monkey', x: 204.6, a: 202.4, b: 207.6, y: -9.6 }, { kind: 'buffalo', x: 217, a: 214, b: 219.4, y: -7.4 },
    { kind: 'monkey', x: 249, a: 247, b: 252, y: -8 },
  ],
  marigolds: [
    [5.6, 10.3, 4], [15, 8.7, 4], [21, 7.1, 3], [31.6, 2.3, 4], [40, 0, 4, .6], [47, 1.5, 4], [54, -3, 5, .6], [63.4, -2.3, 4], [76, -4, 3, -.6], [81, -4.2, 3, -.6], [89, -5.3, 3], [95.4, -4.7, 4], [103.2, -9.3, 3], [109.8, -8.7, 3],
    [124, -14.7, 3], [130.8, -15.6, 4, .6], [134.8, -13.7, 3], [137.8, -17, 4, .6], [141.8, -15.3, 3], [144.6, -16.6, 3, .6], [151, -13.7, 5], [168, -14.8, 4, -.8], [173.4, -15.6, 4, -.8], [178.8, -15.8, 4, -.8],
    [187.4, -14.7, 4], [199.4, -17.3, 3], [203.8, -16.1, 3], [212.4, -13.3, 1], [211, -8.1, 3], [227.2, -9.1, 3], [231, -10.6, 4, -.8], [243.8, -8.7, 4],
  ],
  marigoldColumns: [[26.1, 6.6, 6], [56.1, 3, 5], [119.1, -10, 6], [197.6, -13, 5], [223.4, -5, 5], [238, -6, 5]],
  pickups: [['momo', 36.4, 2.3], ['chiya', 50.6, 1.5], ['momo', 72.6, -2.3], ['momo', 92.6, -2.7], ['chiya', 110.4, -10.4], ['momo', 129, -14.7], ['momo', 162.6, -13.7], ['momo', 194.8, -14.7], ['momo', 215, -13.4], ['momo', 253.4, -8.7]],
  tips: [
    [0, 6, 'Sarangkot. The paw prints go up, and so does the warm morning air.'],
    [20, 27.6, 'Warm air! Step in, let it lift you, then steer to the ledge.'],
    [34, 40, 'It carries you across gaps too. Jump in and hold right.'],
    [49, 54, 'This one goes higher. Wait inside it until you can see the next ledge.'],
    [66, 74, 'Paragliders! Jump, then hold Hook to swing from one.'],
    [111, 118, 'This one breathes. Wait for it to blow again.'],
    [124, 130, 'Birds of prey look for warm air too. Go where they circle.'],
    [150, 160, 'Hajurba: "Pasang asked how much the wings cost. Then he asked how much the hospital costs."'],
    [162, 166, 'Three gliders in a row. Let go as you swing up.'],
    [196, 198, 'There is warm air here as well. What is up there?'],
    [243, 249, 'Fresh guava skins on the path. You are getting close.'],
  ],
  scenery: [
    ['house', -4, 11, 1], ['windsock', 7.4, 11, 1], ['tree', 11, 11, .9], ['house', 22, 7.8, .7], ['windsock', 32.6, 3, .9], ['tree', 36, 3, .8], ['tree', 49, 2.2, .8], ['windsock', 65, -1.6, .9], ['house', 67, -1.6, .8], ['tree', 72, -1.6, .75],
    ['tree', 92.6, -2, .8], ['paddy', 94.8, -4, .8], ['paddy', 100.8, -6, .8], ['house', 110.4, -8, .85], ['tree', 115.4, -8, .9], ['tree', 126, -14, .85], ['windsock', 128.8, -14, .8],
    ['windsock', 153, -13, 1.1], ['spread', 159.6, -13, 1], ['tree', 163.6, -13, .8], ['windsock', 189.4, -14, .9], ['tree', 192.6, -14, .8], ['paddy', 196.2, -11.8, .7], ['paddy', 202.2, -9.6, .8], ['house', 210.6, -7.4, .8], ['tree', 218, -7.4, .8],
    ['tree', 250.4, -8, 1], ['skytower', 260, -8, 1], ['house', 263.6, -8, .9], ['tree', 268.6, -8, 1.1],
  ],
  prayerFlags: [[-2, 7.6, 7.4, 8, 24], [153, -16.6, 163, -15.6, 24], [250.4, -10.6, 258.6, -14.4, 24]],
  summitFlag: { x: 255.8, y: -8 },
} satisfies LevelData;
