// Achievements. Most are read from the save, the rest from counts and from things that happen once.
import type { LevelData, Stage } from './types.ts';
import { worlds } from './levels/index.ts';
import { JOBS } from './levels/jobs.ts';
import { LAST, badges, tally, isDone, stageDone, bestGold, bestTime, worldGold, rushTime, wasSeen, once, keep } from './save.ts';
import { goldIn } from './world.ts';
import { PLACES, open } from './gallery.ts';
import { WARES, owns } from './wares.ts';
import { most, paid } from './jobs.ts';
import { sfx } from './audio.ts';
const stages = (f: (world: number, stage: number, data: Stage) => unknown) => worlds.reduce((n, w, i) => n + w.stages.filter((d, s) => f(i, s, d)).length, 0), jobs = (kind: string) => JOBS.filter(j => j.kind === kind), sold = () => WARES.filter(w => w.price);
const full = (i: number, s: number, d: LevelData) => bestGold(i, s) >= goldIn(d), flag = (id: string) => () => +wasSeen('did:' + id), counted = (k: string) => () => tally[k] ?? 0;
// now: how far it is. of: how much it takes, 1 when left out.
export type Badge = { id: string; name: string; about: string; now: () => number; of?: () => number };
export const BADGES: Badge[] = [
  { id: 'first', name: 'First load', about: 'Finish a stage.', now: () => stages(stageDone) },
  { id: 'half', name: 'Halfway there', about: 'Finish four worlds.', now: () => worlds.filter((_, i) => isDone(i)).length, of: () => 4 },
  { id: 'summit', name: 'The flag on top', about: 'Reach the summit of Everest.', now: () => +isDone(worlds.length - 1) },
  { id: 'every', name: 'Every step of the way', about: 'Finish every stage.', now: () => stages(stageDone), of: () => stages(() => true) },
  { id: 'hard', name: 'Tough as a yak', about: 'Finish a stage on Hard.', now: () => stages((i, s) => bestTime(i, s, 2)) },
  { id: 'hardtop', name: 'The hard way up', about: 'Finish the Summit push on Hard.', now: () => +!!bestTime(worlds.length - 1, LAST, 2) },
  { id: 'sure', name: 'Sure feet', about: 'Finish a stage without losing a heart.', now: flag('sure') },
  { id: 'untouched', name: 'Not a scratch', about: 'Beat a boss without losing a heart.', now: flag('untouched') },
  { id: 'garland', name: 'A full garland', about: 'Pick every marigold in a stage.', now: () => stages(full) },
  { id: 'maker', name: 'Garland maker', about: 'Pick 1,000 marigolds, counting your best run of each stage.', now: () => worlds.reduce((n, _, i) => n + worldGold(i), 0), of: () => 1000 },
  { id: 'petal', name: 'Not a petal left', about: 'Pick every marigold in every stage.', now: () => stages(full), of: () => stages(() => true) },
  { id: 'path', name: 'Off the map', about: 'Find a hidden path.', now: () => stages((i, s, d) => wasSeen('did:path:' + d.id)) },
  { id: 'paths', name: 'Hajurba\'s short cuts', about: 'Find the hidden path in every world.', now: () => stages((i, s, d) => wasSeen('did:path:' + d.id)), of: () => stages((i, s, d) => d.secret) },
  { id: 'nepal', name: 'Beautiful Nepal', about: 'Open every picture in the gallery.', now: () => worlds.reduce((n, w, i) => n + PLACES[w.id].filter(p => open(i, p)).length, 0), of: () => worlds.reduce((n, w) => n + PLACES[w.id].length, 0) },
  { id: 'buy', name: 'First customer', about: 'Buy something in the village shop.', now: () => sold().filter(w => owns(w.id)).length },
  { id: 'shelves', name: 'Empty shelves', about: 'Buy 16 things in the village shop.', now: () => Math.min(16, sold().filter(w => owns(w.id)).length), of: () => 16 },
  { id: 'ontime', name: 'Always on time', about: 'Earn the bonus on every timed delivery.', now: () => jobs('delivery').filter(j => paid(j) >= most(j)).length, of: () => jobs('delivery').length },
  { id: 'nobody', name: 'Nobody left behind', about: 'Bring everyone home in every rescue.', now: () => jobs('rescue').filter(j => paid(j) >= most(j)).length, of: () => jobs('rescue').length },
  { id: 'rush', name: 'Old friends', about: 'Win the boss rush.', now: () => +[0, 1, 2].some(r => rushTime(r)) },
  { id: 'champion', name: 'Champion of the hills', about: 'Win the boss rush on Hard.', now: () => +!!rushTime(2) },
  { id: 'swing', name: 'Strong neck', about: 'Swing on 200 rings.', now: counted('hook'), of: () => 200 },
  { id: 'stomp', name: 'Light on your feet', about: 'Land on 100 animals.', now: counted('stomp'), of: () => 100 },
  { id: 'momo', name: 'One more plate', about: 'Eat 25 momos.', now: counted('momo'), of: () => 25 },
  { id: 'chiya', name: 'Tea break', about: 'Drink 10 cups of chiya.', now: counted('chiya'), of: () => 10 },
];
export const need = (b: Badge) => b.of?.() ?? 1;
let wait: Badge[] = [], busy = false;
function toast() {                               // one at a time, over whatever is on screen
  const b = wait.shift(), box = document.getElementById('toast')!; busy = !!b; if (!b) return;
  box.textContent = `New badge: ${b.name}`; box.classList.add('on'); sfx('camp');
  setTimeout(() => { box.classList.remove('on'); setTimeout(toast, 350); }, 2800);
}
export function check(quiet?: boolean) {                   // gives out whatever has been earned
  const fresh = BADGES.filter(b => !badges.includes(b.id) && b.now() >= need(b));
  if (!fresh.length) return;
  badges.push(...fresh.map(b => b.id)); keep();
  if (!quiet) { wait.push(...fresh); if (!busy) toast(); }
}
export function count(k: string) { tally[k] = (tally[k] ?? 0) + 1; if (BADGES.some(b => b.of?.() === tally[k])) check(); }
export function did(id: string) { if (once('did:' + id)) check(); }
