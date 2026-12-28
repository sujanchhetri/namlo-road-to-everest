// The side jobs. Pure data, in tiles.
// stage: 0 to 3. legs: the checkpoints it runs between. time: seconds on Normal, and fast: the time for the bonus. lost: where they are waiting, on ground level.
import type { SideJob } from '../types.ts';
export const JOBS: SideJob[] = [
  { id: 'sel', world: 0, kind: 'delivery', name: 'Hot sel roti', about: 'Festival bread from the lake to the house above the cave, before it goes cold.', stage: 0, legs: [0, 5], time: 80, fast: 52 },
  { id: 'kids', world: 0, kind: 'rescue', who: 'goat', name: 'Three wet goats', about: 'Three kids climbed up out of the flood, and now they will not come down.', stage: 1, legs: [0, 3], lost: [[34.4, 8], [68.8, 9.4], [80.2, 7.8]] },
  { id: 'books', world: 1, kind: 'delivery', name: 'School books', about: 'The exams start this morning, and the books are on the wrong side of the marsh.', stage: 3, legs: [0, 4], time: 56, fast: 36 },
  { id: 'pups', world: 1, kind: 'rescue', who: 'puppy', name: 'Puppies in the dark', about: 'The ranger\'s puppies followed the fireflies up into the trees.', stage: 1, legs: [3, 5], lost: [[75.2, 8.4], [99.4, 1.4], [109, 6.4]] },
  { id: 'momo', world: 2, kind: 'delivery', name: 'Momos to go', about: 'Forty steamed momos, right across the city. Nobody likes them cold.', stage: 0, legs: [3, 8], time: 58, fast: 38 },
  { id: 'cats', world: 2, kind: 'rescue', who: 'cat', name: 'Cats on hot tiles', about: 'They went up to look at the kites. Going up was the easy part.', stage: 1, legs: [1, 5], lost: [[48.4, 5.6], [57.6, 7.4], [106.2, 6.4]] },
  { id: 'butter', world: 3, kind: 'delivery', name: 'Butter for the lamps', about: 'The monastery is down to its last lamp. Take the ridge.', stage: 3, legs: [0, 4], time: 46, fast: 30 },
  { id: 'lambs', world: 3, kind: 'rescue', who: 'goat', name: 'The windy flock', about: 'Three young mountain goats were blown up the valley.', stage: 0, legs: [2, 8], lost: [[35.2, 8.6], [87, 3], [151, -2.4]] },
  { id: 'flush', world: 4, kind: 'delivery', name: 'The first flush', about: 'The finest leaves of the year must reach the ropeway while they are fresh.', stage: 0, legs: [0, 5], time: 74, fast: 48 },
  { id: 'cubs', world: 4, kind: 'rescue', who: 'panda', name: 'Habre\'s cubs', about: 'Three small red pandas are hiding on the shed roofs. They have not heard about the hail.', stage: 1, legs: [0, 5], lost: [[27, 5], [62.6, .6], [87, -6.4]] },
  { id: 'fever', world: 5, kind: 'delivery', name: 'Medicine over the ridge', about: 'The health post has run out, and the snow is getting deeper.', stage: 3, legs: [0, 4], time: 56, fast: 36 },
  { id: 'calves', world: 5, kind: 'rescue', who: 'calf', name: 'Yaks on ice', about: 'Three yak calves went out on the lake to play. Now they are not sure about it.', stage: 0, legs: [4, 7], lost: [[115.6, 12], [144.8, 9], [157, 10]] },
  { id: 'buds', world: 6, kind: 'delivery', name: 'Forty lotus buds', about: 'They are for the pond in the quiet garden, and they open at sunrise whether you are there or not.', stage: 0, legs: [4, 7], time: 66, fast: 44 },
  { id: 'chicks', world: 6, kind: 'rescue', who: 'chick', name: 'Three long-legged chicks', about: 'Three crane chicks went for a walk without telling anyone, and then the fog came.', stage: 1, legs: [2, 6], lost: [[72.9, 7.2], [97.6, 11], [162.6, 1.2]] },
  { id: 'laddoo', world: 7, kind: 'delivery', name: 'Four hundred laddoos', about: 'The wedding sweets are at the station, and the wedding is not. They must arrive round.', stage: 0, legs: [4, 9], time: 70, fast: 46 },
  { id: 'fairkids', world: 7, kind: 'rescue', who: 'goat', name: 'Kids at the fair', about: 'Three small goats have gone to the fair without a ticket. Look on the tents.', stage: 1, legs: [4, 8], lost: [[152.8, 7.6], [162.6, 4.4], [193.6, -3]] },
  { id: 'oxygen', world: 8, kind: 'delivery', name: 'Oxygen for Camp 2', about: 'Four bottles, up through the Icefall, before the ice starts to move.', stage: 0, legs: [3, 6], time: 66, fast: 42 },
  { id: 'climbers', world: 8, kind: 'rescue', who: 'climber', name: 'Stuck on the Col', about: 'Three climbers cannot find their way down in the storm. Nobody is left behind.', stage: 1, legs: [0, 4], lost: [[44, -20.4], [51, -22.4], [90.6, -29]] },
];
