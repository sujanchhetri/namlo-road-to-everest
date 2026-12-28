// A short scene for each new power that needs a button, played once, before the next stage. The first is the practice village.
// smooth: no climbing out of a gap, so that only the new power gets across.
import type { LevelData, Panel, Power, Stage } from '../types.ts';
import { worlds } from './index.ts';
import practice from './practice.ts';
const at = (id: string) => worlds.find(w => w.id === id);
const lesson = (id: string, power: Power, done: Panel, d: Partial<LevelData> & Pick<LevelData, 'solids' | 'width' | 'finish' | 'marigolds' | 'tips' | 'summitFlag'>): Lesson => ({ id: 'lesson-' + power, name: 'Practice', practice: true, smooth: true, power, done, look: at(id)!.look, chasm: { from: -10, depth: 15 }, water: 13.2, foes: [], pickups: [], scenery: [], camps: [[1.5, d.solids[0][2]]], ...d } as Lesson);
export type Lesson = Stage & { done: Panel };
export const LESSONS: Lesson[] = [practice,
  lesson('pokhara', 'leap', ['Like a monkey!', 'A second jump in the air. It works anywhere, and it saves you from many a fall.'], {
    width: 58, finish: 39, solids: [[-6, 16, 11], [15.2, 9, 11], [29, 34, 9]], camps: [[1.5, 11], [16.4, 11]],
    marigolds: [[10.4, 8.6, 6, 2.2], [24.6, 8, 5, 2]],
    tips: [[0, 15.2, 'The bridge is gone, and it is too far for one jump. Press {jump}, then {jump} again in the air'], [15.2, 29, 'Again, and up to the other side: {jump} {jump}']],
    scenery: [['tree', 5, 11, .9], ['house', 20, 11, .8], ['tree', 33, 9, .9], ['house', 45, 9, 1]], summitFlag: { x: 40.1, y: 9 },
  }),
  lesson('chitwan', 'charge', ['Nothing stands in your way', 'A charge breaks crates, boulders and ice, and knocks most animals aside. It needs a moment to rest after each one.'], {
    width: 58, finish: 38, solids: [[-6, 66, 11]], blocks: [[11, -8, 3.4, 15.6, 'cave'], [12, 7.6, 1.4, 3.4, 'crate'], [28, 7.6, 1.4, 3.4, 'crate'], [27, -8, 3.4, 15.6, 'cave']],
    foes: [{ kind: 'boar', x: 21, a: 19.4, b: 24.6, y: 11 }],
    marigolds: [[5, 10.3, 4], [15.6, 10.3, 3], [31, 10.3, 4]],
    tips: [[0, 14, 'Crates block the path. Walk up to them and tap {charge}'], [14.4, 26, 'It knocks animals aside too. Face the boar and tap {charge}'], [26, 30, 'And one more time: {charge}']],
    scenery: [['sal', 4, 11, 1], ['sal', 35, 11, 1], ['hut', 44, 11, 1]], summitFlag: { x: 39.1, y: 11 },
  }),
  lesson('mustang', 'coat', ['Light as a kite', 'Hold the button while you fall, and the coat carries you. Let go to drop.'], {
    width: 70, finish: 53, solids: [[-6, 15, 3], [23, 10, 8], [43.6, 30, 11]], camps: [[1.5, 3], [24.2, 8]],
    marigolds: [[10.4, .4, 9, .8], [33.6, 5.4, 10, .8]],
    tips: [[0, 23, 'A wide gorge. Press {jump} at the edge, and keep holding it to glide'], [23, 43.6, 'Once more. Hold {jump} all the way down']],
    scenery: [['chorten', 4, 3, .8], ['poplar', 28, 8, 1], ['loHouse', 60, 11, 1]], summitFlag: { x: 54.1, y: 11 },
  }),
  lesson('rara', 'dive', ['Down like a danphe!', 'Look for crusted snow that sounds hollow. There is often something under it.'], {
    width: 56, finish: 34, solids: [[-6, 14, 5], [8, 54, 11]], blocks: [[8, 5, 6, 1.4, 'packed'], [14, 5, 2.4, 1.4, 'crust'], [16.4, 5, 7, 1.4, 'packed'], [20.4, -10, 3, 15, 'cave']], hollows: [[8, 6.4, 15.4, 4.6]],
    marigolds: [[4, 4.3, 4], [14.6, 9, 2], [24, 10.3, 5]],
    tips: [[0, 13, 'Someone is calling from under the snow. Find the cracked part'], [13, 20.4, 'Press {jump} above the cracks, then {dive} in the air'], [20.4, 30, 'You found him. Lead the way out!']],
    scenery: [['pine', 3, 5, .9], ['pine', 27, 11, 1], ['cabin', 41, 11, 1]], people: [['friend', 19, 11]], summitFlag: { x: 35.1, y: 11 },
  }),
  lesson('janakpur', 'paint', ['Up on a fish!', 'One more step in the air, whenever you need it. It comes back when you land, and when you catch a ring.'], {
    width: 64, finish: 44, solids: [[-6, 18, 11], [16.6, 9, 6.4], [36, 34, 8]], camps: [[1.5, 11], [17.8, 6.4]],
    marigolds: [[13.4, 6, 3, .8], [27, 2.4, 9, 1.6]],
    tips: [[0, 16.6, 'A high wall. Press {jump}, {jump} again, and {jump} a third time'], [16.6, 36, 'And across the pond: {jump} {jump} {jump}']],
    scenery: [['tree', 4, 11, 1], ['tree', 21, 6.4, .8], ['tree', 40, 8, 1], ['tree', 52, 8, .9]], summitFlag: { x: 45.1, y: 8 },
  }),
];
