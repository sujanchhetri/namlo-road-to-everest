// Side jobs in finished worlds: timed deliveries and rescues, on parts of the stage maps. They pay marigolds for the shop.
import type { SideJob, Stage } from './types.ts';
import { game } from './state.ts';
import { worlds } from './levels/index.ts';
import { isDone, extra, keep } from './save.ts';
import { choice } from './difficulty.ts';
import { JOBS } from './levels/jobs.ts';
export const PAY = 30, BONUS = 15, EACH = 12;    // marigolds
const PACE = [1.35, 1, .9];                      // time on Easy, Normal and Hard
export const jobsOf = (i: number) => JOBS.filter(j => j.world === i);
export const limit = (j: SideJob, rank = choice()) => Math.round(j.time! * PACE[rank]);
export const quick = (j: SideJob, rank = choice()) => Math.round(j.fast! * PACE[rank]);
export const left = (j: SideJob) => limit(j, game.rank) + game.more - game.time;   // seconds, in the run being played
export const most = (j: SideJob) => (j.kind === 'delivery' ? PAY + BONUS : EACH * j.lost!.length);
export const paid = (j: SideJob) => extra['job:' + j.id] ?? 0;
export const jobOpen = (j: SideJob) => isDone(j.world);
export function settle(j: SideJob) {                      // after the run: what it paid, and how much of that is new
  const pay = j.kind === 'delivery' ? PAY + (game.time <= quick(j) ? BONUS : 0) : EACH * game.saved, more = Math.max(0, pay - paid(j));
  if (more) { extra['job:' + j.id] = pay; keep(); }
  return { pay, more };
}
// The level data for a job: a part of a stage without its boss, story or marigolds.
export function mapOf(j: SideJob): Stage {
  const d = worlds[j.world].stages[j.stage], [from, to] = j.legs, end = d.camps[to];
  const s = d.solids.find(q => q[0] <= end[0] + 1 && q[0] + q[1] > end[0] + 1 && q[2] === end[1])!;
  const x = Math.min(end[0] + 1.6, s[0] + s[1] - 1);
  return { ...d, id: 'job:' + j.id, job: j as unknown as Stage['job'], boss: undefined, carry: undefined, secret: d.secret, people: [], tips: [], marigolds: [], marigoldColumns: [], camps: d.camps.slice(from, to), finish: x, lost: j.lost, who: j.who, summitFlag: { x: x + .8, y: end[1] } };
}
