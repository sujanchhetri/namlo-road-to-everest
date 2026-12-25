// Side jobs in finished worlds: timed deliveries and rescues, on parts of the stage maps. They pay marigolds for the shop.
import { game } from './state.js';
import { worlds } from './levels/index.js';
import { isDone, extra, keep } from './save.js';
import { choice } from './difficulty.js';
import { JOBS } from './levels/jobs.js';
export const PAY = 30, BONUS = 15, EACH = 12;    // marigolds
const PACE = [1.35, 1, .9];                      // time on Easy, Normal and Hard
export const jobsOf = i => JOBS.filter(j => j.world === i);
export const limit = (j, rank = choice()) => Math.round(j.time * PACE[rank]);
export const quick = (j, rank = choice()) => Math.round(j.fast * PACE[rank]);
export const left = j => limit(j, game.rank) + game.more - game.time;   // seconds, in the run being played
export const most = j => (j.kind === 'delivery' ? PAY + BONUS : EACH * j.lost.length);
export const paid = j => extra['job:' + j.id] ?? 0;
export const jobOpen = j => isDone(j.world);
export function settle(j) {                      // after the run: what it paid, and how much of that is new
  const pay = j.kind === 'delivery' ? PAY + (game.time <= quick(j) ? BONUS : 0) : EACH * game.saved, more = Math.max(0, pay - paid(j));
  if (more) { extra['job:' + j.id] = pay; keep(); }
  return { pay, more };
}
// The level data for a job: a part of a stage without its boss, story or marigolds.
export function mapOf(j) {
  const d = worlds[j.world].stages[j.stage], [from, to] = j.legs, end = d.camps[to];
  const s = d.solids.find(q => q[0] <= end[0] + 1 && q[0] + q[1] > end[0] + 1 && q[2] === end[1]);
  const x = Math.min(end[0] + 1.6, s[0] + s[1] - 1);
  return { ...d, id: 'job:' + j.id, job: j, boss: undefined, carry: undefined, secret: d.secret, people: [], tips: [], marigolds: [], marigoldColumns: [], camps: d.camps.slice(from, to), finish: x, lost: j.lost, who: j.who, summitFlag: { x: x + .8, y: end[1] } };
}
