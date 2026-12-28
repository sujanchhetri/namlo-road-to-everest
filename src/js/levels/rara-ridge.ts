// Rara, stage 3: a short hard run up the ridge to the giant danphe. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  name: 'Rara', stage: 'The danphe\'s ridge', about: 'A short, hard climb to Danphe Raja.', intro: 'Up to Murma Top, and the biggest nest in Nepal.',
  brief: ['Under the big nest', 'The danphe is the national bird of Nepal, and the size of a hen. This one is the size of a house. He does not like anyone near his nest, and Pasang hid his page right under it.'],
  width: 136, water: 13.2, finish: 116.5, chasm: { from: 24, depth: 11 },
  solids: [[-6, 16, 8], [13, 6, 6], [19, 6, 3.6], [25, 8, 1], [33, 5, -5.6], [46.4, 6, -6], [72.4, 5.6, -6.4], [86, 50, -6.4]],
  ledges: [[55.4, -8.6, 2.8, 0, 'pine'], [60.4, -11, 2.8, 0, 'pine']],
  winds: [[38.2, -12, 8, 8, 'east', 3, 1.3], [63.6, -20, 8, 14, 'east', 3, 1.3]],
  bridge: { x: 78, y: -6.4, planks: 8, snow: true },
  rockfall: { from: 8, to: 33, below: 9, x: 36, y: -9, stop: 9, every: 2, snow: true },
  camps: [[1.5, 8], [26, 1], [47.4, -6], [73.4, -6.4], [88, -6.4]],
  foes: [
    { kind: 'kasturi', x: 6, a: 4.6, b: 9.6, y: 8 }, { kind: 'haans', x: 42, a: 39, b: 46, y: -9.4 }, { kind: 'bhalu', x: 50, a: 48.6, b: 52.2, y: -6 }, { kind: 'haans', x: 66, a: 62, b: 71, y: -13 }, { kind: 'haans', x: 82, a: 78.4, b: 86, y: -9.6 },
  ],
  boss: { kind: 'danphe', name: 'Danphe Raja', won: 'He lets you pass!', from: 92, to: 110, x: 105, y: -6.4, hp: 3, tip: 'Dodge his feathers and run from his shadow. When his beak sticks in the snow, stomp him.' },
  marigolds: [[4, 7.3, 3], [13.6, 5.3, 4], [19.8, 2.9, 4], [27, .3, 4], [34, -6.3, 4], [39.4, -8, 6, 1], [47.4, -6.7, 4], [55.8, -9.3, 3], [60.8, -11.7, 3], [65, -11, 6, .8], [73.4, -7.1, 4], [78.4, -6.8, 8, -.4]],
  marigoldColumns: [[32.2, -1.4, 3]],
  pickups: [['momo', 30.4, .3], ['chiya', 36.8, -6.3], ['momo', 51.4, -6.7], ['momo', 77, -7.1], ['momo', 90.2, -7.1]],
  tips: [[4, 10, 'Snowballs! Jump them, or charge right through.'], [27, 33, 'Climb. Hold towards the wall to rest.'], [38, 39, 'Wait for the gust.'], [60, 64, 'Glide down the far side.'], [88, 92, 'A shadow passes over the snow...']],
  scenery: [
    ['pine', 3, 8, 1], ['pine', 16.6, 6, .8], ['pine', 31, 1, .9], ['pine', 49, -6, .9], ['pineTall', 56.8, 0, 1], ['pineTall', 61.8, 0, 1.2], ['pine', 75.6, -6.4, .9], ['pine', 89.6, -6.4, .9], ['nest', 101, -6.4, 1], ['pine', 113.6, -6.4, 1.1],
    ['darchog', 119, -6.4, 1], ['chorten', 123, -6.4, .8], ['pine', 128, -6.4, 1.1],
  ],
  summitFlag: { x: 117.4, y: -6.4 },
} satisfies LevelData;
