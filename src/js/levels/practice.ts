// Practice: Hajurba's village in Solukhumbu, also the setting for the opening story. Not on the world map.
// One small errand, and each part of it needs one more button. teach: how far to run before a button appears on a touch screen.
import type { LevelData } from '../types.ts';
export default {
  id: 'practice', name: 'Practice', practice: true, teach: { bJ: 7.4, bH: 42 },
  done: ['Well carried!', 'Sani has her salt, and you can run, jump, climb and swing. Time to earn your way to Everest.'],
  look: {
    backdrop: 'solu', campTree: 'tree',
    ground: ['#5d5560', '#7f7680', '#8d838b', '#6f6671', '#979096'],
    grass: ['#3f7f4a', '#86c057', '#a3d06a'],
    water: ['#cfe6ee', '#5f9fc0', '#24587f', '#4a86a83d', '#1f4d7840', '#ffffff'],
  },
  width: 112, water: 13.2, finish: 95.5,
  solids: [[-6, 29, 11], [12, 1.6, 10.2], [17, 3, 8.6], [25.6, 15.4, 11], [41, 7, 6.6], [55.6, 10, 6.6], [68.2, 12.2, 8], [88, 30, 8]],
  blocks: [[37.2, 7.8, 1.7, 3.2, 'gate']],       // opens when the animals before it are gone
  gate: 'You have the salt back!',
  rings: [[51.8, 2], [84.2, 3.4]],
  camps: [[1.5, 11], [26.6, 11], [42.4, 6.6], [57, 6.6], [69.4, 8], [89.4, 8]],
  foes: [{ kind: 'monkey', x: 34, a: 30.6, b: 36, y: 11 }, { kind: 'monkey', x: 75, a: 73, b: 78, y: 8 }],
  marigolds: [[8, 10.3, 3], [17.6, 7.9, 3], [22.8, 9.2, 3, .9], [44.6, 5.9, 3], [50.2, 4.6, 5, -1], [59, 5.9, 4], [65.6, 4.9, 3, .8], [82.6, 6, 5, -1], [91, 7.3, 4]],
  pickups: [],
  tips: [
    [0, 7.4, 'Sani across the valley needs salt. Hold {right} to run'],
    [7.4, 13.8, 'A small step. Tap {jump}'],
    [13.8, 20.4, 'This wall is higher. Hold {jump} for longer'],
    [20.4, 25.6, 'Run, and press {jump} to cross the stream'],
    [25.6, 38.2, 'That monkey took the salt! Press {jump} and land on it'],
    [38.2, 41.2, 'Press {jump} at the wall, hold {right}, and tap {jump} again to climb'],
    [42, 55.6, 'Press {jump}, then hold {hook} near the ring to swing. Let go to fly'],
    [56, 64, 'Now all of it together, with no more help. You can do this!'],
    [88, 95.5, 'There she is. Run to the flag!'],
  ],
  scenery: [['house', -2.4, 11, 1.15], ['tree', 9.4, 11, .9], ['house', 14.8, 11, .7], ['tree', 28.6, 11, .8], ['house', 59.8, 6.6, .9], ['tree', 71, 8, .8], ['tree', 90.4, 8, .8], ['house', 101, 8, 1.1], ['pagoda', 107, 8, .7]],
  prayerFlags: [[2.2, 8.2, 10.6, 8.6, 30], [47.8, 2.2, 55.8, 2.2, 22], [80.2, 3.6, 88.2, 3.6, 22]],
  poles: [[47.8, 6.6, 4.4], [55.8, 6.6, 4.4], [80.2, 8, 4.4], [88.2, 8, 4.4]],
  people: [['hajurba', 4.4, 11], ['sani', 98.2, 8]],
  summitFlag: { x: 96.6, y: 8 },
} satisfies LevelData;
