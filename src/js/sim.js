// One step of play, without any drawing. The game and the tests both run this.
import { game } from './state.js';
import { movePlatforms } from './platforms.js';
import { movePlain } from './plain.js';
import { moveRides } from './rides.js';
import { updateWind } from './wind.js';
import { updatePlayer } from './player.js';
import { updateFoes } from './foes.js';
import { updateBoss } from './boss.js';
import { updateHazards } from './hazards.js';
export const move = dt => { game.clock += dt; if (game.craneT > 0) game.craneT -= dt; if (game.fish) game.fish.t -= dt; movePlatforms(dt); movePlain(dt); moveRides(dt); };
export const act = dt => { game.time += dt; updateWind(); updatePlayer(dt); updateFoes(dt); updateBoss(dt); updateHazards(dt); };
