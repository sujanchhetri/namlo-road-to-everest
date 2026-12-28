// Rara, stage 3: lanterns on the ice. A clear winter night: light the trail, ride the floes, climb the frozen waterfall, and let the bear sleep. Pure data, in tiles.
const trail = (...a: number[][]) => a.flatMap(([y, ...x]) => x.map((q): [number, number] => [q, y]));
import type { LevelData } from '../types.ts';
export default {
  name: 'Rara', stage: 'Lanterns on the ice', about: 'Light the lanterns across the frozen lake.', intro: 'Across the lake by night, one small light after another.',
  brief: ['The trail has gone out', 'After dark the cold comes down, and by midnight the lake is ice from shore to shore. The villagers set lanterns on it every winter, so that nobody walks onto the thin part. Tonight the wind blew them out, and two shepherds are still on their way home. You are going that way, says the postman. Take a light.'],
  after: [['Two small shapes', 'Far out on the ice, two shapes and eleven goats are walking home from lantern to lantern. The villagers fill your pockets with walnuts. "The ridge begins behind the last house," they say. "He sleeps up there too. He is not as polite as the bear."']],
  people: [['postman', 4.4, 11], ['keeper', 285.4, 8], ['sherpa', 296, 8]],
  look: { backdrop: 'raranight', still: true, dark: { r: 230, a: .34, sky: true }, ground: ['#3f3a50', '#5c5870', '#6d6880', '#504a62', '#7a748c'], grass: ['#8ea6c8', '#f2f6fd', '#ccd8ec'], water: ['#5f7cb8', '#24407c', '#0c1a44', '#3f62a43d', '#16285840', '#dfe8ff'] },
  music: { step: .2, root: 246.94, notes: [0, , , 7, , , 12, , , 11, , 7, , , , , 5, , , 9, , , 12, , , 9, , 7, , , , , 3, , , 7, , , 10, , , 7, , 5, , , , , 0, , 2, 3, , , 7, , , 5, , 2, 0, , , ,] },
  width: 312, water: 13.2, finish: 291,
  chasm: { from: 148, to: 173.4, depth: 6 },
  solids: [
    [-6, 22, 11], [16, 16, 12, 'frozen'], [39, 8, 12, 'frozen'], [58.6, 3, 12, 'frozen'], [69.4, 11, 11], [106.4, 9.6, 11], [116, 31, 9.6],
    [147, 5, 3.4, 'icefall'], [152, 11, -3.4, 'icefall'], [166.2, 7, -11.6, 'icefall'], [200, 17, 12, 'frozen'], [229, 3, 12, 'frozen'], [240, 9, 12, 'frozen'],
    [260.4, 21, 10], [281.4, 36, 8],
  ],
  bridge: [{ x: 32, y: 12, planks: 7, flat: true, ice: true }, { x: 47, y: 12, planks: 9, flat: true, ice: true }, { x: 61.6, y: 12, planks: 5, flat: true, ice: true }, { x: 217, y: 12, planks: 12, flat: true, ice: true }, { x: 234.4, y: 12, planks: 5, flat: true, ice: true }],
  boats: [[81.6, 84.6, 40, 'floe'], [90, 93.6, 46, 'floe'], [98.8, 101.8, 42, 'floe'], [251, 255.4, 46, 'floe']],
  ledges: [ // the way over the bears
    [122.6, 7, 2.8, 0, 'pine'], [127.2, 4.8, 3, 0, 'pine'], [132.2, 4.6, 2.8, 0, 'pine'], [136.6, 6.8, 2.8, 0, 'pine'],
    [264.4, 7.6, 2.6, 0, 'pine'], [268.8, 5.6, 2.8, 0, 'pine'], [273.4, 5.8, 2.6, 0, 'pine'],
  ],
  lanterns: trail([11, 9, 14], [12, 20.6, 26, 31.2, 41.6, 46], [11, 72.6, 79], [11, 108.4, 114.6], [9.6, 119.4, 143], [3.4, 149], [-3.4, 155.6, 161.6], [-11.6, 171.4], [12, 202, 208.4, 214.6, 230.4, 242, 247.6], [10, 261.8], [8, 283.4, 288]),
  camps: [[1.5, 11], [39.8, 12], [70.4, 11], [107.4, 11], [140.4, 9.6], [153.4, -3.4], [167.4, -11.6], [204, 12], [240.8, 12], [278.8, 10]],
  foes: [
    { kind: 'kasturi', x: 23, a: 19, b: 30, y: 12 }, { kind: 'haans', x: 53, a: 48, b: 57, y: 8.4 }, { kind: 'kasturi', x: 76, a: 74, b: 79.6, y: 11 }, { kind: 'haans', x: 96, a: 88, b: 100, y: 7 },
    { kind: 'bhalu', x: 129, a: 128, b: 134, y: 9.6, nap: 1 }, { kind: 'haans', x: 158, a: 154, b: 164, y: -7 }, { kind: 'kasturi', x: 211, a: 208, b: 216.4, y: 12 }, { kind: 'haans', x: 224, a: 219, b: 229, y: 8.6 },
    { kind: 'bhalu', x: 269.4, a: 268, b: 273, y: 10, nap: 1 },
  ],
  marigolds: [
    [5.6, 10.3, 4], [17.6, 11.3, 3], [27, 11.3, 4], [33, 11.2, 6], [42.4, 11.3, 4], [48, 11.2, 8], [59.2, 11.3, 2], [62.2, 11.2, 5], [73.4, 10.3, 5], [83, 11, 4], [91.4, 10.4, 4], [100, 11, 4], [110.4, 10.3, 4], [117, 8.9, 4],
    [123, 6.3, 3], [127.6, 4.1, 3], [132.6, 3.9, 3], [137, 6.1, 3], [148, 2.7, 3], [156.4, -4.1, 6], [168.8, -12.3, 4], [176, -12, 7, 0], [203.4, 11.3, 3], [206, 11.3, 9], [218, 11.2, 11], [235, 11.2, 5], [243.6, 11.3, 4], [252.4, 10.8, 5],
    [264.8, 6.9, 3], [269.2, 4.9, 3], [273.8, 5.1, 3], [284, 7.3, 5],
  ].concat([[182.4, -8.6], [185, -7.2], [187.6, -5.8], [190.2, -4.4], [192.8, -3], [195.4, -1.6]].map(([x, y]) => [x, y, 1])) as LevelData['marigolds'],
  marigoldColumns: [[146, 8.2, 5], [150.9, 2, 4], [164.4, -6, 5]],
  pickups: [['momo', 45, 11.3], ['chiya', 78, 10.3], ['momo', 112.8, 10.3], ['momo', 144.6, 8.9], ['momo', 162, -4.1], ['chiya', 172, -12.3], ['momo', 213, 11.3], ['momo', 246.4, 11.3], ['momo', 262.8, 9.3], ['momo', 280.4, 9.3]],
  tips: [
    [0, 6, 'No wind now, and more stars than sky. Walk up to a lantern to light it.'],
    [30, 36, 'The ice is thin past this lantern. It cracks behind you, so do not stop.'],
    [79, 83, 'Open water. Step from floe to floe.'],
    [117, 122.6, 'Shh! A black bear, asleep for the winter. He feels every step in the snow, so go over him.'],
    [142, 147, 'A frozen waterfall. It is rough enough to hold: jump from the wall, again and again.'],
    [162, 166, 'Up between the two walls of ice.'],
    [167, 173, 'The last lanterns are far below. Jump, hold Jump, and follow the marigolds down.'],
    [214, 218, 'Thin ice, and a lot of it. Run!'],
    [260.6, 264, 'Another one. Quietly, over the top.'],
    [279, 286, 'Lit windows, and somebody calling the goats by name.'],
  ],
  scenery: [ // kind, x, ground, scale
    ['cabin', -4, 11, 1], ['pine', 7.4, 11, 1], ['pine', 12, 11, 1.2], ['pine', 74.8, 11, .9], ['pine', 77.2, 11, 1.1], ['pine', 111.4, 11, 1], ['pine', 118, 9.6, 1.1], ['pineTall', 124, 13.4, .9], ['pineTall', 128.7, 13.4, 1.15], ['pineTall', 133.6, 13.4, 1.15], ['pineTall', 138, 13.4, .9], ['pine', 145, 9.6, .8],
    ['pine', 158.8, -3.4, .8], ['pine', 169.6, -11.6, .7], ['pine', 262.8, 10, .8], ['pineTall', 265.7, 13.4, .8], ['pineTall', 270.2, 13.4, 1.05], ['pineTall', 274.7, 13.4, 1], ['pine', 277, 10, .9],
    ['cabin', 286.4, 8, .95], ['cabin', 298, 8, 1], ['pine', 293.6, 8, .9], ['pine', 303.6, 8, 1.2], ['pine', 307, 8, 1],
  ],
  prayerFlags: [[-1, 7.6, 7.4, 7.2, 24], [286.8, 4.4, 293, 4, 16]],
  summitFlag: { x: 292, y: 8 },
} satisfies LevelData;
