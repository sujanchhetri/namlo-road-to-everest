// World 4: Mustang, up the windy Kali Gandaki to the walled city of Lo Manthang. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  id: 'mustang', name: 'Mustang', intro: 'Ride the Kali Gandaki wind past the sky caves to the walled city of Lo Manthang.', stage: 'The windy valley', about: 'Wind that carries your jumps, all the way to the wall.',
  after: [['One more sack', '"The city can eat," says the gatekeeper. "But two old hermits still live in the sky caves, and the path fell down years ago."'], ['Someone who knows the way', '"Pasang used to climb there. Turn the prayer wheels, he always said. The mountain opens for people who greet it."']],
  job: { pay: 14000, text: 'Winter is coming to the walled city of Lo Manthang. Carry rice up the windy Kali Gandaki to feed it.' }, power: 'coat', people: [['trader', 4.4, 11]],
  look: {
    backdrop: 'mustang', campTree: 'poplar', strata: true, street: 5,
    ground: ['#a8603c', '#c98a50', '#b5583a', '#dba667', '#94705c'],   // cliff face, then four rock layers
    grass: ['#a87a42', '#e3c078', '#c9a050'],
    water: ['#d8d2c4', '#a3a5a2', '#5f6a74', '#b9b4a63d', '#5a606a40', '#fbf6ea'],
  },
  music: { step: .17, root: 220, notes: [0, , , 7, , 9, 12, , , 9, , 7, 4, , 7, 9, , , 7, , , , , , 12, , 14, 16, , 14, 12, , 9, 7, , , 4, , 2, 4, , 7, 2, , , 0, , ,] },
  width: 342, water: 13.2, finish: 325.4,
  chasm: { from: 72, depth: 10 },                // past here, falling below depth counts as a fall

  solids: [ // x, width, top, 'lo' for a flat-roofed Lo house you can run along
    [-6, 20, 11], [16.8, 8, 11], [30, 9.4, 11], [52.4, 12, 11], [64.4, 9, 5],
    [77.4, 3, 4], [85.6, 3, 3], [92.8, 14.8, 2], [125.6, 8, 2],
    [140, 4, 2.4], [148.4, 5, -2.4], [155.6, 12, -1], [167.6, 10, 1], [179.6, 3, 0], [185.2, 2.6, -1.6], [190.4, 2.6, -3.2], [195.6, 12, -4],
    [212.8, 3, -1.6], [218.6, 3, .2], [224.4, 3.6, 2], [234, 7.6, 2], [250.6, 6, 2], [262, 3.4, 2.6], [270.8, 4.6, 3.6], [275.4, 66.6, 5],
    [283, 6, 2.4, 'lo'], [291.8, 6, 1.2, 'lo'],
  ],
  blocks: [ // x, top, width, height, style. A rockfall across the trail, and a sky cave
    [167.6, -4.6, 10, 3, 'stone'], [171, -1.6, 1.4, 2.6, 'boulder'],
    [234.6, -6, 9, 1.4, 'cave'], [234.6, -10.2, 9, 1.6, 'cave'], [242.6, -8.6, 1, 2.6, 'wall'],
  ],
  secret: { cave: true, areas: [[235.4, -8.6, 7.2, 2.6]] },   // needs the snow leopard coat, from the top of the updraft
  ledges: [[34, 8.6, 2.6, 2.4]],                                       // x, top, width, leg length
  boats: [[39.8, 48.7, 74, 'tuin', 10.4]],                             // the basket on a wire
  bridge: [{ x: 228, y: 2, planks: 6 }, { x: 241.6, y: 2, planks: 9 }],
  cable: { x1: 107, x2: 126.2, y: -3.6, ground: 2 },
  rings: [[111.2, -2.6], [117, -2.8], [122.6, -2.6]],
  winds: [ // x, y, width, height, 'east' or 'up', then seconds of gust and of lull (steady without them)
    [23.4, 4.6, 6.8, 7, 'east'],
    [61.4, 2.4, 3, 8.6, 'up'],
    [73.8, 1.4, 3.4, 11, 'up'], [80.8, .4, 4.4, 12, 'up'], [89, -.6, 3.4, 13, 'up', 3.2, 1.2],
    [133.8, -3, 6, 7, 'east'], [144.2, -5, 4, 15, 'up'], [193, -7, 2.4, 8, 'up', 3, 1.2], [207.8, -17, 3.6, 26, 'up'],
    [255.4, -3, 6.8, 7, 'east', 3, 1.5], [264.2, -2.6, 6.8, 7.4, 'east', 3, 1.5],
  ],
  camps: [[1.5, 11], [18, 11], [31.2, 11], [53.6, 11], [65.6, 5], [94, 2], [127, 2], [157, -1], [180.4, 0], [197, -4], [235.4, 2], [251.8, 2], [277, 5], [303, 5]],

  foes: [
    { kind: 'naur', x: 10, a: 8, b: 13.6, y: 11 },
    { kind: 'naur', x: 36, a: 33.6, b: 39, y: 11 },
    { kind: 'giddha', x: 48, a: 45, b: 53, y: 6.6 },
    { kind: 'kukur', x: 58.4, a: 55.8, b: 61.2, y: 11 },
    { kind: 'naur', x: 70, a: 67.4, b: 73, y: 5 },
    { kind: 'kukur', x: 99.6, a: 96.8, b: 102.4, y: 2 },
    { kind: 'giddha', x: 104, a: 100, b: 107, y: -2.4 },
    { kind: 'naur', x: 130.4, a: 129, b: 133.4, y: 2 },
    { kind: 'giddha', x: 151, a: 147, b: 155, y: -7 },
    { kind: 'kukur', x: 163, a: 160.4, b: 165.8, y: -1 },
    { kind: 'giddha', x: 187, a: 182, b: 192, y: -7.4 },
    { kind: 'naur', x: 202.6, a: 200, b: 206, y: -4 },
    { kind: 'giddha', x: 247, a: 242.6, b: 250, y: -2.6 },
    { kind: 'kukur', x: 280.4, a: 278.6, b: 282.8, y: 5 },
    { kind: 'kukur', x: 295, a: 292.6, b: 297.4, y: 1.2 },
    { kind: 'naur', x: 312, a: 309, b: 318.6, y: 5 },
  ],
  marigolds: [ // x, y, count, arc height
    [5, 10.3, 3], [14.2, 9.6, 3, 1], [25, 8.9, 5, 1], [34.3, 7.9, 3], [42, 8.8, 7], [55.4, 9, 3], [66.8, 4.3, 3],
    [78, 3.3, 2], [86.2, 2.3, 2], [96.4, .2, 6, .6], [109.6, .4, 5, -1], [115.2, .4, 5, -1], [120.8, .4, 5, -1],
    [135, .6, 5, 1], [148.8, -3.1, 4], [158.8, -1.7, 3], [174, .3, 4], [180, -.7, 2], [185.6, -2.3, 2], [190.8, -3.9, 2], [198.8, -4.7, 5], [213.4, -2.3, 2], [219.2, -.5, 2], [225, 1.3, 3], [236.4, 1.3, 3],
    [214, -16, 4, .5], [222, -12.6, 4], [236.2, -6.8, 7], [236.6, -7.7, 6], [242.2, 1.5, 8, -.4], [257.2, -.2, 5, .8], [265.8, .6, 5, .8], [271.6, 2.9, 3], [284, 1.7, 5], [289.4, .6, 3, .6], [292.6, .5, 5],
  ],
  marigoldColumns: [[62.9, 9.6, 6], [75.4, 5, 4], [82.8, 4.6, 4], [90.6, 3.4, 4], [146.2, 4, 5], [209.6, 0, 6], [209.6, -9, 8]], // x, bottom, count
  pickups: [['momo', 38, 10.3], ['chiya', 54.8, 7.8], ['momo', 72.4, 4.3], ['momo', 106, 1.3], ['chiya', 129, 1.3], ['momo', 166.4, -1.7], ['momo', 176.6, .3], ['momo', 204.6, -4.7], ['chiya', 236, 1.3], ['momo', 242, -7.2], ['momo', 254.6, 1.3], ['momo', 297, .5], ['momo', 301, 4.3]],

  tips: [ // from, to, text
    [128, 133, 'Hajurba never came this far. Someone else left these stones.'],
    [198, 202, 'Two names are carved in the mani wall: Pasang, and Hajurba\'s.'],
    [0, 5, 'Kagbeni, gateway to Upper Mustang. Follow the Kali Gandaki north.'],
    [18, 24.6, 'The wind blows up the valley. Jump with it to fly further.'],
    [36, 40, 'Ride the wire basket. Watch for the vulture\'s dive.'],
    [52.6, 57, 'A Bhote kukur! It can only reach as far as its chain.'],
    [59.5, 64.4, 'Wind climbs the cliff. Step in and let it lift you.'],
    [88, 88.6, 'This one comes and goes. Wait for the gust.'],
    [105, 107.6, 'Jump, then hold Hook to swing on the prayer flag line.'],
    [168, 171, 'Rocks have come down on the trail. Charge!'],
    [192, 195, 'Step in on the gust and jump to the plateau.'],
    [203, 211.4, 'How high does this wind go? The old hermits lived in caves up there...'],
    [251, 256.6, 'Wait for the gust, then jump.'],
    [300, 306, 'The wall of Lo Manthang.'],
  ],
  scenery: [ // kind, x, ground, scale
    ['loHouse', -3.4, 11, 1], ['chorten', 5.6, 11, 1], ['poplar', 9.4, 11, 1], ['loHouse', 10.4, 11, .85], ['darchog', 20.6, 11, 1], ['darchog', 24.2, 11, 1.1],
    ['darchog', 31, 11, 1], ['poplar', 36.8, 11, .9], ['poplar', 38, 11, .75], ['mani', 55.4, 11, 1], ['darchog', 60.8, 11, 1], ['chorten', 69.6, 5, .8],
    ['darchog', 87.8, 3, .8], ['caves', 100.6, 2, 1], ['nook', 167.6, 1, 1], ['hermit', 234.6, 6, 1], ['darchog', 141, 2.4, .8], ['chorten', 152, -2.4, .7], ['darchog', 158.6, -1, 1], ['poplar', 166.6, -1, .7], ['darchog', 181.6, 0, .8], ['mani', 198, -4, 1], ['darchog', 206.8, -4, 1.1], ['darchog', 219.8, .2, .7], ['chorten', 239.2, 2, .8], ['darchog', 254.2, 2, 1], ['darchog', 256.2, 2, 1.1], ['darchog', 264.8, 2.6, .8],
    ['mani', 278.4, 5, .9], ['chorten', 290.4, 5, .9], ['chorten', 300.8, 5, .8],
    ['gompa', 314, 5, .9], ['gate', 331.4, 5, 1], ['darchog', 324, 5, 1],
  ],
  prayerFlags: [[107, -3.6, 126.2, -3.6, 20], [-1, 7.4, 5.6, 8, 26], [5.6, 8, 11.6, 8.8, 26], [69.6, 2.4, 73, 4.6, 14]], // x1, y1, x2, y2, sag
  summitFlag: { x: 326, y: 5 },
} satisfies LevelData;
