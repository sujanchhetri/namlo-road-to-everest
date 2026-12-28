// Janakpur, stage 2: the wedding fair at midday. Swing boats, big wheels and rings that hang from balloons. Pure data, in tiles.
const P = Math.PI;
import type { LevelData } from '../types.ts';
export default {
  name: 'Janakpur', stage: 'The wedding fair', about: 'Swing boats, big wheels and balloons.', intro: 'Brushes and gold paper, from the far end of the fair.',
  brief: ['The fair', 'Everybody has come to town for the festival, and they all want one more ride. The man with the brushes is at the far end. There is no path. There is only the fun.'],
  after: [['Wet paint', 'You bring the brushes back at dusk. The great wall behind the pond is nearly finished: fish, lotus, peacocks, a sun. "Touch it," says the oldest painter. "Go on. It is still wet."'], ['Into the wall', 'Your hand goes in up to the elbow. And then the rest of you.']],
  people: [['band', 5.8, 11], ['halwai', 10, 11], ['balloonist', 62.8, 11], ['band', 148.4, 11], ['bride', 246.4, 11], ['band', 249, 11], ['painter', 257.6, 11]],
  look: { fair: true, balloons: true },
  music: { step: .128, root: 329.63, notes: [0, 0, , 7, , 7, 9, 7, , 4, , , 5, 5, , 9, , 9, 7, 5, , 4, , , 0, 0, , 7, , 9, 12, , 11, 9, , 7, 5, , 4, 2, , 4, 0, , , , , ,] },
  width: 274, water: 13.2, finish: 256, wheelfoot: 13.8, swingfoot: 13.8,
  solids: [[-6, 24, 11], [30, 8, 11], [47.4, 3, 12, 'ghat'], [60, 15.4, 11], [89, 13, 5], [124, 13.4, 5], [137.4, 34, 11], [190.4, 10, -3], [213.6, 6, -1], [231, 49, 11]],
  blocks: [[70.6, 7.8, 1.6, 3.2, 'matka'], [133.4, 2.2, 1.6, 2.8, 'crate']],
  ledges: [[15, 5.4, 3, 5.6, 'tent'], [94, 1.6, 4, 3.4, 'tent'], [140, 7.6, 4, 3.4, 'tent'], [146, 6.8, 3, 4.2, 'tent'], [151, 7.6, 4, 3.4, 'tent'], [160.6, 4.4, 4, 6.6, 'tent'], [239, 5.4, 4, 5.6, 'tent']],
  awnings: [[11.8, 9, 2.4], [157, 9, 2.4], [235.4, 9, 2.4]],
  swingboats: [[24, 4.6, 6, .74, 5.4, 3, -1.2], [43.8, 4.6, 6, .6, 6, 4, 0], [54, 4.6, 6, .6, 6, 4, P], [207, -7.6, 6, .74, 5.4, 3, 0]],
  bigwheels: [[82.4, 6.6, 4.2, 6, 15], [180, 1, 8, 10, 27], [225.2, 3, 4.2, 6, 15]],
  rings: [[107, .8, 1.2, .3, 4.6, 0], [113, .6, 1.2, .3, 4.6, 1.4], [119, .8, 1.2, .3, 4.6, 2.8]],
  camps: [[1.5, 11], [31.4, 11], [61, 11], [90.2, 5], [125.2, 5], [145, 11], [167.6, 11], [191.6, -3], [214.6, -1], [232.4, 11]],
  foes: [
    { kind: 'boka', x: 13, a: 9.6, b: 17.6, y: 11 }, { kind: 'hans', x: 67, a: 65.2, b: 70.4, y: 11 }, { kind: 'monkey', x: 95.6, a: 94, b: 97.8, y: 1.6, throws: true }, { kind: 'mayur', x: 98, a: 95, b: 101.6, y: 5 },
    { kind: 'pigeon', x: 113, a: 109, b: 117, y: 5.4 }, { kind: 'boka', x: 131, a: 129.3, b: 133.2, y: 5 }, { kind: 'mayur', x: 152, a: 149, b: 156.6, y: 11 }, { kind: 'monkey', x: 152.6, a: 151, b: 155, y: 7.6 }, { kind: 'hans', x: 160.6, a: 158.6, b: 163.4, y: 11 },
    { kind: 'boka', x: 197, a: 195.8, b: 200, y: -3 }, { kind: 'mayur', x: 240, a: 237, b: 245, y: 11 }, { kind: 'hans', x: 250, a: 246, b: 255, y: 11 },
  ],
  marigolds: [
    [4, 10.3, 4], [15.4, 4.7, 3], [20.6, 9.2, 8, -.8], [32.6, 10.3, 4], [40.6, 9.2, 8, -.8], [50.4, 9.2, 8, -.8], [63.6, 10.3, 3], [73, 10.3, 2], [91.4, 4.3, 3], [94.4, .9, 4], [104, 4, 6, -1], [110, 4, 6, -1], [116, 4, 6, -1], [127, 4.3, 3],
    [140.4, 6.9, 4], [146.4, 6.1, 3], [151.4, 6.9, 4], [161, 3.7, 4], [169, 10.3, 2], [192.8, -3.7, 5], [203.6, -3, 8, -.8], [215.6, -1.7, 4], [234, 10.3, 2], [239.4, 4.7, 4], [246, 10.3, 5],
  ],
  marigoldColumns: [[13, 7.4, 4], [78.6, 7, 3], [82.4, 1, 2], [158.2, 7.4, 4], [173.4, 6, 4], [180, -9, 2], [186.6, -6, 3], [220.2, 2, 2], [236.6, 7.4, 4]],
  pickups: [['momo', 36.4, 10.3], ['chiya', 65, 10.3], ['momo', 73.8, 10.3], ['momo', 100.6, 4.3], ['momo', 135.8, 4.3], ['momo', 156, 10.3], ['chiya', 165.4, 10.3], ['momo', 198.8, -3.7], ['momo', 218, -1.7], ['momo', 243.4, 10.3]],
  tips: [
    [2, 8, 'Three bands, three songs, all at once.'],
    [18, 24, 'A swing boat. Wait until it comes to you, then step on.'],
    [38, 44, 'Two of them. Change over where they meet.'],
    [72, 80, 'The small wheel. Step into a seat and let it lift you over the top.'],
    [100, 106, 'Balloons with rings on them. Hold Hook and swing.'],
    [145, 150, 'Over the tents, or under them.'],
    [168, 176, 'The big wheel. It takes its time. Enjoy the view.'],
    [191, 196, 'You can see the whole city from here, and every pond in it.'],
    [214, 218, 'One more turn, and you are down.'],
    [246, 252, 'The bride has been on the big wheel four times. She says it is good luck.'],
  ],
  scenery: [
    ['arch', 3, 11, 1.05], ['sweets', 7.6, 11, .95], ['balloons', 16.6, 11, .9], ['drums', 34.6, 11, 1], ['bangles', 35.4, 11, .85], ['balloons', 63.6, 11, 1], ['bigtent', 67.6, 11, .8], ['bangles', 92, 5, .8], ['mango2', 99.4, 5, .8], ['sweets', 126.8, 5, .85], ['palm2', 130.8, 5, .8],
    ['drums', 149.4, 11, .9], ['bigtent', 157.6, 11, .75], ['balloons', 169.6, 11, 1], ['balloons', 194.6, -3, 1], ['mango2', 198, -3, .8], ['pots', 216.6, -1, .9], ['bangles', 236, 11, .9], ['sweets', 244.4, 11, .95], ['drums', 250.6, 11, 1], ['arch', 256.6, 11, 1.05], ['bigtent', 264.4, 11, 1.1], ['balloons', 270, 11, 1],
  ],
  garlands: [[-4, 6.4, 1, 6.8, 16, 1], [5, 6.8, 15, 5, 30, 1], [60, 6.6, 70, 7.4, 24, 1], [89.4, 1.6, 94, 1.2, 14, 1], [140, 5.4, 154, 5.4, 34, 1], [191, -6.6, 199, -6, 24, 1], [239, 3.4, 254.6, 6.6, 34, 1], [258.6, 6.6, 264.4, 6, 22, 1]],
  summitFlag: { x: 258.6, y: 11 },
} satisfies LevelData;
