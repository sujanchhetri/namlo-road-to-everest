// Practice: Hajurba's village in Solukhumbu, also the setting for the opening story. Not on the world map.
// Tips here are [from, to, keyboard text, touch text, touch button to light up]. {X} is drawn as a key.
export default {
  id: 'practice', name: 'Practice', practice: true,
  look: {
    backdrop: 'solu', campTree: 'tree',
    ground: ['#5d5560', '#7f7680', '#8d838b', '#6f6671', '#979096'],
    grass: ['#3f7f4a', '#86c057', '#a3d06a'],
    water: ['#cfe6ee', '#5f9fc0', '#24587f', '#4a86a83d', '#1f4d7840', '#ffffff'],
  },
  width: 72, water: 13.2, finish: 58,
  solids: [[-6, 27, 11], [15, 3, 9.4], [23.6, 12, 11], [35.4, 6, 6.6], [49, 26, 6.6]],
  rings: [[45.2, 2]],
  camps: [[1.5, 11], [24.6, 11], [37, 6.6], [51, 6.6]],
  foes: [{ kind: 'monkey', x: 31, a: 28.6, b: 33, y: 11 }],
  marigolds: [[8, 10.3, 4], [15.4, 8.7, 3], [21.2, 9, 3, 1], [38.6, 5.9, 3], [43.6, 4.6, 5, -1], [53.4, 5.9, 4]],
  pickups: [],
  tips: [
    [0, 9, '{←} {→} or {A} {D} to run', 'Hold the arrows to run', 'bR'],
    [9, 18, '{Space} to jump. Hold it to jump higher', 'Tap Jump. Hold it to jump higher', 'bJ'],
    [18, 24, 'Run and jump over the gap', 'Run and jump over the gap', 'bJ'],
    [24, 33, 'Land on animals to knock them out', 'Land on animals to knock them out', 'bJ'],
    [33, 35.4, 'Jump at the wall, hold {→}, and press {Space} again to climb', 'Jump at the wall, hold right, and tap Jump again to climb', 'bJ'],
    [36, 49, 'Jump, then hold {X} or {Shift} near the ring to swing. Let go to fly', 'Jump, then hold Hook near the ring to swing. Let go to fly', 'bH'],
    [49, 58, 'That is everything. Run to the flag!', 'That is everything. Run to the flag!'],
  ],
  scenery: [['house', -2.4, 11, 1.15], ['tree', 8, 11, .9], ['house', 10.4, 11, .85], ['tree', 26.8, 11, .8], ['house', 53, 6.6, 1], ['tree', 63, 6.6, 1.1], ['pagoda', 67.6, 6.6, .7]],
  prayerFlags: [[2.2, 8.2, 10.6, 8.6, 30], [41.2, 2.2, 49.2, 2.2, 22]],
  poles: [[41.2, 6.6, 4.4], [49.2, 6.6, 4.4]],
  people: [['hajurba', 4.4, 11]],
  summitFlag: { x: 59.6, y: 6.6 },
};
