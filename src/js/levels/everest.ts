// World 9: Everest, stage 1: from Lukla to the tents on the South Col. Pure data, in tiles.
import type { LevelData } from '../types.ts';
export default {
  id: 'everest', name: 'Everest', needsFund: true, intro: 'Base Camp, the Khumbu Icefall, the South Col, and Hajurba\'s summit.', stage: 'To the South Col', about: 'Lukla, Base Camp, the Icefall and an avalanche.',
  after: [['The South Col', 'Four small tents, and more stars than you have ever seen. Tomorrow night, says the sherpa. Sleep now. Then the wind begins to howl.', ['sketch-basecamp']]],
  brief: ['Job 9: Everest', 'The fund is full and nobody is paying you this time. Take the khada and the flag of Nepal to the top, for Hajurba and for Pasang.', ['khada', 'flag']],
  people: [['sherpa', 4.4, 11], ['pasang', 80.6, 3]],
  look: {
    backdrop: 'everest', campTree: 'cairn',
    ground: ['#565264', '#77717f', '#868090', '#6a6474', '#948d9b'],
    grass: ['#5b7a48', '#9db35a', '#c2b562'],
    water: ['#d5eef0', '#6fb3bd', '#2c6a80', '#4a96a83d', '#1f5a7840', '#ffffff'],
  },
  music: { step: .168, root: 261.63, notes: [0, , , 4, , 7, 9, , , 7, , 4, 7, , 9, 12, , , 9, , , , , , 14, , 12, 9, , 12, 7, , , 9, , 7, 4, , 2, 4, , 7, 2, , , 0, , ,] },
  width: 284, water: 13.2, finish: 270.4,
  chasm: [ // past each x, falling below that depth counts as a fall
    { from: 86, depth: 11 }, { from: 150, depth: 3 }, { from: 182, depth: -3 }, { from: 256, depth: -7 },
  ],

  solids: [ // x, width, top, style: none for the green valley, then 'snow', 'rock', or 'ice', which is too smooth to climb
    [-6, 22, 11], [28, 9, 11], [37, 4, 9.4], [41, 8, 7.8], [51.4, 12, 7], [65.8, 2.4, 5.4], [70.4, 2.4, 4], [75, 11.6, 3, 'snow'],
    [91, 5, 3, 'ice'], [99.6, 8, 1.4, 'ice'], [114.6, 9, 1.4, 'ice'], [125.6, 14, 0, 'ice'], [142, 3, -1.8, 'ice'], [147.6, 3, -4, 'ice'], [153.2, 3, -6.2, 'ice'],
    [158.8, 14, -4, 'snow'], [172.8, 5, -10.4, 'snow'], [177.8, 5, -13, 'ice'], [200.8, 22, -13, 'snow'], [225.4, 9, -14, 'snow'], [237.2, 10, -15.4, 'snow'], [250, 8, -14.4, 'snow'],
    [260.8, 24, -16.8, 'rock'],
  ],
  ledges: [ // x, top, width, leg length, style: the steel bridge over the Dudh Koshi, then ladders across the crevasses
    [16, 11, 12, 0, 'span'], [86.4, 3, 4.8, 0, 'ladder'], [95.8, 3, 2.6, 0, 'ladder'], [123.4, .7, 2.4, 0, 'ladder'],
  ],
  secret: { cave: true, style: 'snow', areas: [[159.8, -6.6, 12, 2.6]] },   // needs the danphe's dive
  blocks: [ // the hollow snow at Camp 2, then x, top, width, height, style: seracs that the rhino charge breaks, and the roof of the ice cave
    [103.4, -7, 1.3, 8.4, 'serac'], [241.4, -24, 1.3, 8.6, 'serac'], [128, -6.6, 11, 2.6, 'roof'],
    [158.8, -8, 6.4, 1.4, 'packed'], [165.2, -8, 1.8, 1.4, 'crust'], [167, -8, 5.8, 1.4, 'packed'], [158.8, -6.6, 1, 2.6, 'packed'], [171.8, -6.6, 1, 2.6, 'packed'],
  ],
  bridge: { x: 107.6, y: 1.4, planks: 7, snow: true },
  rings: [[186.4, -17.4], [192.2, -17.6], [197.4, -17.4]],
  icicles: [[130, -4], [133, -4], [136, -4], [138, -4]],
  avalanche: { from: 207, to: 261, start: 195, speed: 186 },
  camps: [[1.5, 11], [29.4, 11], [52.6, 7], [76.4, 3], [115.8, 1.4], [160.2, -8], [178.8, -13], [202, -13], [264, -16.8]],

  foes: [
    { kind: 'yak', x: 22, a: 17.4, b: 27.4, y: 11 },
    { kind: 'naur', x: 45, a: 42.4, b: 48.4, y: 7.8 },
    { kind: 'yak', x: 59, a: 55.4, b: 63.2, y: 7 },
    { kind: 'giddha', x: 70, a: 64, b: 75, y: -.8 },
    { kind: 'yak', x: 82, a: 79.4, b: 86.4, y: 3 },
  ],
  marigolds: [ // x, y, count, arc height
    [6.4, 10.3, 4], [18, 9, 9, .6], [32, 10.3, 4], [38, 8.7, 3], [49.2, 5.6, 3, .8], [56, 5, 6, .8], [66.2, 4.7, 2], [70.8, 3.3, 2], [79.6, 1.2, 6, .8],
    [87, 2.3, 4], [92, 2.3, 4], [96.4, 1.6, 3, .6], [101, .7, 2], [105.2, .7, 2], [108, .8, 7, -.4], [118, .7, 5], [129, -.7, 9], [142.4, -2.5, 3], [148, -4.7, 3], [153.6, -6.9, 3],
    [164, -8.7, 8], [160.6, -4.7, 12], [161, -5.6, 11], [173.8, -11.1, 4], [184.6, -14.4, 5, -1], [190.4, -14.4, 5, -1], [196, -14.4, 5, -1], [209, -14.6, 7, .6], [218, -13.7, 4], [226.6, -15.4, 7, .6], [244, -16.1, 3], [251.4, -15.1, 7],
    [265.4, -17.5, 5],
  ],
  pickups: [['momo', 35.4, 10.3], ['chiya', 60.6, 4.8], ['momo', 84.8, .8], ['momo', 121.4, .7], ['momo', 139, -.8], ['momo', 170.6, -8.7], ['momo', 170.8, -5.6], ['chiya', 206, -13.7], ['momo', 270.6, -17.5]],

  tips: [ // from, to, text
    [0, 6, 'Lukla, where every climb begins. Everest is waiting behind the ridge.'],
    [12, 17, 'Yaks have the right of way. Jump them.'],
    [75, 82, 'Pasang is waiting at Base Camp: "I will watch your light from here. All the way up."'],
    [86, 91, 'The Khumbu Icefall. Blue ice is too smooth to climb.'],
    [91.6, 96, 'Two stones, one on the other. This is where Hajurba turned back.'],
    [99.6, 103.4, 'A wall of ice. Charge!'],
    [106, 109, 'A snow bridge. It will not hold for long.'],
    [124, 129, 'Icicles shake before they fall.'],
    [160, 165, 'Crusted snow, and it sounds hollow. Dive!'],
    [178, 183, 'Swing across the Lhotse Face on the fixed ropes.'],
    [201, 207, 'The slope above looks loose. Be ready to run, and to charge.'],
    [262, 268, 'The South Col, 7,900 metres. Four tents and a great many stars.'],
  ],
  scenery: [ // kind, x, ground, scale
    ['house', -3.6, 11, 1.05], ['house', 9.6, 11, .9], ['chorten', 14, 11, .7], ['mani', 30.8, 11, .9], ['house', 43.6, 7.8, .85], ['gompa', 57.6, 7, .8], ['darchog', 62.8, 7, .8],
    ['tent', 79.2, 3, 1], ['tent', 81.8, 3, .8], ['tent', 84.4, 3, 1], ['darchog', 78, 3, 1],
    ['cairnTall', 93.6, 3, .55], ['icecave', 128, 0, 1], ['tent', 120, 1.4, .8], ['tent', 164.4, -8, 1], ['tent', 167.2, -8, .85], ['tent', 267, -16.8, 1], ['tent', 269.4, -16.8, .8], ['tent', 274, -16.8, 1], ['tent', 278, -16.8, .9],
  ],
  poles: [[183, -13, 6.6], [200.8, -13, 6.6]],
  prayerFlags: [[16.4, 8.6, 27.6, 8.6, 34], [78, -.2, 86.4, 1.6, 30], [183, -19.6, 200.8, -19.6, 22]], // x1, y1, x2, y2, sag
  summitFlag: { x: 271.4, y: -16.8 },
} satisfies LevelData;
