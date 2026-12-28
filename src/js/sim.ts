// One step of play, without any drawing. The game and the tests both run this.
import { game } from './state.ts';
import { movePlatforms } from './platforms.ts';
import { movePlain } from './plain.ts';
import { moveRides } from './rides.ts';
import { updateWind } from './wind.ts';
import { updatePlayer } from './player.ts';
import { updateFoes } from './foes.ts';
import { updateBoss } from './boss.ts';
import { updateHazards } from './hazards.ts';
export const move = (dt: number) => { game.clock += dt; if (game.craneT! > 0) game.craneT! -= dt; if (game.fish) game.fish.t -= dt; movePlatforms(dt); movePlain(dt); moveRides(dt); };
export const act = (dt: number) => { game.time += dt; updateWind(); updatePlayer(dt); updateFoes(dt); updateBoss(dt); updateHazards(dt); };
