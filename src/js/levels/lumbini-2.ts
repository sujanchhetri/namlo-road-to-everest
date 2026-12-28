// Lumbini, stage 2: the crane marsh on a foggy morning. Cranes carry you, leaves drift, and the fog comes and goes. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Lumbini', stage: 'The crane marsh', about: 'Fog that comes and goes, and cranes that let you ride.', intro: 'To the white pagoda, through the morning fog.',
  brief: ['Before sunrise', 'North of the garden lies a marsh that belongs to the cranes. When the fog closes, follow the marigolds. When it opens, look where you are.'],
  after: [['The lost boatman', 'He was not lost at all. He was asleep in the reeds, with his hat over his face and his feet on your oil can. "Fog," he says, as if that explains it.'], ['Older than the garden', '"There is another place that has been dark for longer," says the monk. "The old city in the west. People dig there now, very slowly, with small brushes. Take them a light."']],
  people: [['reedcutter', 5, 11], ['reedcutter', 93, 11], ['monk', 254, 10.4]],
  look: {
    light: 'mist', campTree: 'mango', hay: false,
    ground: ['#46463e', '#6d6c58', '#7f7c64', '#59594a', '#918c72'], grass: ['#4f7458', '#8fae78', '#cdd6a0'], water: ['#f2ece0', '#a9c0bc', '#4f7c80', '#ffffff3d', '#3f6a7040', '#ffffff'],
  },
  music: { step: .21, root: 246.94, notes: [0, , , , , 7, , , , 9, , , 7, , , , , 4, , , , , , , 2, , , , , 4, , , , 7, , , 4, , , 2, , , 0, , , , , ,] },
  width: 280, water: 13.2, finish: 262, fog: { from: 28, to: 236, clear: 5, thick: 4 },
  solids: [[-6, 22, 11], [31, 9, 11], [58.6, 6, 11], [89, 10, 11], [121.4, 9.6, 10.4], [136.4, 7.6, 1.4], [177, 12, 10.4], [201, 3.4, 11], [213.6, 11, 11], [245, 35, 10.4]],
  rides: [
    ['crane', 13.6, 9.1, 31.4, 8.2, 3.6], ['lotus', 20, 12.8, 2.6], ['lotus', 24, 12.8, 2.6],
    ['lotus', 41, 12.8, 2.6], ['lotus', 55, 12.8, 2.6], ['lotus', 83, 12.8, 2.6], ['lotus', 100.4, 12.8, 2.8, 2.4, 5], ['lotus', 106.6, 12.8, 2.8, 2.6, 6, 2], ['lotus', 112.8, 12.8, 2.8, 2.4, 5, 1], ['lotus', 118.4, 12.8, 2.4],
    ['crane', 127, 8.5, 134, .2, 3], ['lotus', 205.6, 12.8, 2.6], ['lotus', 209.2, 12.8, 2.6, 1.4, 5], ['crane', 221.4, 9.1, 245.4, 7.8, 5],
  ],
  boats: [[45, 50.4, 60, '#5c5648'], [189.6, 196.4, 66, '#6d4a34']],
  ledges: [[66.4, 9.4, 3, 4.2], [71.4, 7.2, 3, 6.4], [76, 5, 3.4, 8.6], [161.2, 1.2, 4, 12.4]],
  rings: [[147, -3.2], [152.8, -3.4], [158.4, -3.2]],
  cable: { x1: 142.6, x2: 163.4, y: -4.6, ground: 13.8 },
  winds: [[166, -6, 7.6, 12, 'east']],
  camps: [[1.5, 11], [33.4, 11], [59.6, 11], [90.2, 11], [122.6, 10.4], [137.8, 1.4], [178.2, 10.4], [214.8, 11], [247.6, 10.4]],
  foes: [
    { kind: 'haans', x: 48, a: 43.6, b: 54, y: 8.6 }, { kind: 'matikore', x: 73, a: 69, b: 79, y: 1.2 }, { kind: 'buffalo', x: 97, a: 95, b: 98.8, y: 11 }, { kind: 'matikore', x: 108, a: 103.4, b: 112, y: 7.4 }, { kind: 'matikore', x: 116, a: 113, b: 121, y: 6.6 },
    { kind: 'haans', x: 152, a: 146, b: 159, y: 5.6 }, { kind: 'haans', x: 171, a: 167.4, b: 176, y: 4.6 }, { kind: 'nilgai', x: 186, a: 182, b: 188.8, y: 10.4 }, { kind: 'matikore', x: 195, a: 191, b: 199.6, y: 7 }, { kind: 'haans', x: 208, a: 204.4, b: 213, y: 8 },
  ],
  marigolds: [
    [6.6, 10.3, 4], [17, 7, 5, .6], [23, 6.4, 6, .4], [34.4, 10.3, 5], [41.6, 11.6, 2], [46, 10.6, 4], [55.6, 11.6, 2], [61, 10.3, 3], [66.8, 8.7, 3], [71.8, 6.5, 3], [76.6, 4.3, 3], [81, 4.6, 5, .8], [85.6, 7.6, 3], [91.4, 10.3, 4],
    [101.4, 11.4, 4], [107.6, 11.4, 4], [113.8, 11.4, 3], [118.8, 11.6, 2], [124, 9.7, 3], [139.4, .7, 4], [145.4, -.6, 5, -1], [151, -.8, 5, -1], [156.6, -.6, 5, -1], [161.8, .5, 3], [167, -.4, 7, .6], [180, 9.7, 4], [184, 7, 4, .6],
    [190.4, 10.8, 4], [196.4, 10.4, 4, .8], [202.7, 10.3, 2], [206.2, 11.6, 2], [216, 10.3, 5], [226, 7.4, 8, .4], [235, 7, 7, .4], [249, 9.7, 5],
  ],
  marigoldColumns: [[130, 6.6, 4], [134, 1, 3]],
  pickups: [['momo', 38, 10.3], ['chiya', 63, 10.3], ['momo', 78, 4.3], ['momo', 92.4, 10.3], ['momo', 128.4, 9.7], ['momo', 164.4, .5], ['chiya', 180.6, 8.6], ['momo', 201.8, 10.3], ['momo', 219.6, 10.3]],
  tips: [
    [8, 16, 'She lets you sit on her back. Jump up, and stay still.'], [31, 36, 'Here comes the fog. It opens again if you wait, and the marigolds show the way.'], [64, 72, 'The reed cutters\' platforms. Up, and then glide.'], [99, 104, 'These leaves drift. Look where each one turns back.'],
    [121, 128, 'Another crane. This one goes high.'], [139, 144, 'Above the fog. {hook} from ring to ring.'], [189, 192, 'A boat without a boatman. He must be somewhere.'], [214, 222, 'The last ride. Enjoy it.'], [247, 253, 'The World Peace Pagoda.'],
  ],
  scenery: [
    ['reedhut', -2.6, 11, 1], ['reeds', 9.4, 11, .9], ['lotuses', 18.4, 13.4, .9], ['lotuses', 28.4, 13.5, .9], ['reeds', 26, 13.9, 1], ['reeds', 36, 11, 1.1], ['cranes', 49, 13.5, .62], ['reeds', 44, 13.9, 1.1], ['lotuses', 53.4, 13.5, .8], ['mango', 62.6, 11, .9],
    ['reeds', 69.8, 13.9, 1.1], ['lotuses', 74.6, 13.5, .9], ['reeds', 81.4, 13.9, 1], ['cranes', 86.4, 13.6, .55], ['reedhut', 95.4, 11, .95], ['reeds', 91.6, 11, .7], ['lotuses', 105.2, 13.6, .7], ['reeds', 111.4, 13.9, 1], ['heron', 117, 13.4, 1],
    ['mango', 125.4, 10.4, .8], ['reeds', 130, 10.4, .8], ['cranes', 149, 13.6, .6], ['lotuses', 153, 13.5, .9], ['reeds', 158.6, 13.9, 1.1], ['lotuses', 166, 13.5, .9], ['cranes', 171.4, 13.6, .6], ['reeds', 174.6, 13.9, 1],
    ['pipal', 183.6, 10.4, 1], ['reeds', 192, 13.9, 1], ['lotuses', 199, 13.5, .8], ['heron', 203.4, 11, 1], ['reeds', 208, 13.9, 1], ['reeds', 216.6, 11, .9], ['mango', 220, 11, .8], ['lotuses', 228, 13.5, 1], ['cranes', 233.4, 13.6, .62], ['reeds', 239, 13.9, 1.1], ['lotuses', 242.6, 13.5, .8],
    ['poles', 251.4, 10.4, 1], ['shanti', 268, 10.4, 1.15], ['mango', 277.6, 10.4, 1],
  ],
  prayerFlags: [[142.6, -4.6, 163.4, -4.6, 18]],
  summitFlag: { x: 263, y: 10.4 },
} satisfies LevelData;
