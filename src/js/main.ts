// Entry point: game flow and the main loop.
import { rules } from './difficulty.ts';
import { T, STEP, calm, clamp, coarse, ease } from './config.ts';
import { game } from './state.ts';
import { worlds } from './levels/index.ts';
import { LESSONS } from './levels/lessons.ts';
import { INTRO, PAGES, POWERS, SUMMIT } from './story.ts';
import { GOAL, fund, short, has, isOpen, lacks, level, rupees } from './journey.ts';
import { openGallery, closeGallery, galleryShown } from './gallery.ts';
import { LAST, isDone, stageDone, stageOpen, nextStage, bestTime, bestGold, rushTime, keepRush, finish, saveRun, clearRun, runOf, lastRun, once, wasSeen, begun, snapshot, wipe } from './save.ts';
import { loadLevel, reset, spawn, totalGold } from './world.ts';
import { move, act } from './sim.ts';
import { fighting } from './boss.ts';
import { updateEffects, burst, label } from './effects.ts';
import { initInput, key, edge, clearKeys } from './input.ts';
import { startAudio, initAudio, sfx, sound, toggleSound, setVolume } from './audio.ts';
import { hud, panel, art, showMix, showDiff, showMap, mapShown, showAbout, showReset, clearHud, closePanel, updateUi } from './ui.ts';
import { num, fmt } from './text.ts';
import { check } from './badges.ts';
import { badgesShown, closeBadges } from './badge-page.ts';
import { rushOpen, rushJob, arena, settleRush, RIVALS } from './rush.ts';
import { hearts } from './wares.ts';
import { adsOn, watchAd, watching, thank, NONE } from './ads.ts';
import { giftReady, openGift } from './gift.ts';
import { mapOf, settle, left, limit, quick, most, jobsOf, paid, jobOpen, EACH } from './jobs.ts';
import { openPolicy, closePolicy, policyShown } from './policy.ts';
import { tour, touring, endTour } from './tour.ts';
import { openShop, closeShop, shopShown } from './shop.ts';
import type { Act } from './ui.ts';
import type { Panel, Run, RushJob, SideJob, World } from './types.ts';
import { sheetShown, closeSheet } from './stages.ts';
import { view, resize, keepUp } from './draw/canvas.ts';
import { draw } from './draw/scene.ts';
import { animateHero } from './draw/hero.ts';
const $ = (i: string) => document.getElementById(i)!;

function step(dt: number) {
  move(dt); updateEffects(dt);
  if (game.mode === 'win') game.winT += dt;
  if (game.mode === 'story') game.p.g = 1;
  if (game.mode === 'play') {
    if (game.job?.kind === 'delivery' && left(game.job) < 0) return endJob(true);
    act(dt);
    if (game.job?.kind === 'rush') rushStep(dt); else if (game.p.x > game.level.finish && game.p.g) win();
  }
  game.raised.forEach((v, i) => { if (i <= game.camp && v < 1) game.raised[i] = Math.min(1, v + dt * 1.6); });
  animateHero(game.p, dt);
}
let lead = 0;                                    // on a narrow screen the view slides ahead of a running player, and stays there
function moveCamera(dt: number) {
  const { p, cam, level, boss: b } = game, { W, H } = view;
  if (game.mode === 'title') lead = 0; else if (p.g && Math.abs(p.vx) > 120) lead += ((p.vx > 0 ? .2 : -.4) * W - lead) * ease(dt, 2);
  let tx = p.x - W * (game.mode === 'title' ? .5 : .4) + (W < 640 && !calm ? lead : clamp(p.vx * .16, -50, 60));
  if (fighting(b)) tx = clamp((p.x + b.x + b.w / 2 - W) / 2, p.x - W + 90, p.x - 70);   // keep both in view
  const ty = level.data.mirror ? Math.min(p.y - 70, 17 * T - H) : Math.min(p.y - H * (level.data.practice ? .7 : .56), 17 * T - H);   // the mirror lake stays in view, and so do the rings in practice
  cam.x += (clamp(tx, -4 * T, level.width - W) - cam.x) * ease(dt, 5);
  cam.y += (ty - cam.y) * ease(dt, p.g ? 5 : 3.5);
}

const PRACTICE = -1;                             // game.world while practising
function load(i: number, s = 0) {
  $('c').classList.remove('dim');
  if (game.world !== i || game.stage !== s || game.job) { game.job = null; game.world = i; game.stage = s; loadLevel(i < 0 ? LESSONS[s] : worlds[i].stages[s]); }
  game.mode = 'story'; clearKeys(); reset(i < 0 ? undefined : runOf(i, s));
}
function play(i: number, s = 0) {
  startAudio(); load(i, s); closePanel(i < 0 && !onward); game.mode = 'play';
  if (tour('hud', () => { game.mode = 'play'; })) game.mode = 'pause';   // the first time, practice or not, the game waits while the two buttons at the top are shown
}   // from its saved checkpoint if there is one

// An offer to watch an ad, as a button for a panel. Nothing where there are no ads. give: runs when it was watched, and says what to write.
const offer = (text: string, give: () => unknown): Act[] => (adsOn() ? [[text, async (e: MouseEvent) => {
  const b = e.currentTarget as HTMLElement, mode = game.mode, yes = await watchAd(); if (game.mode !== mode) return;
  if (yes) b.hidden = true;
  const words = yes ? give() : NONE; if (words) $('msg').textContent = words as string;
}]] : []);
const doubled = () => { const n = game.gold; return n < 5 ? [] : offer(`Watch an ad: +${n} marigolds`, () => { thank(n); sfx('win'); return `Thank you! ${n} more marigolds for the shop.`; }); };

// Story panels play over the level's opening scene, or over the finish after a win.
let skip: (() => void) | null = null;                                 // ends the panels being shown
function story(panels: Panel[], then: () => void) {
  if (game.mode !== 'win') { game.mode = 'story'; clearHud(); }
  const done = () => { skip = null; then(); };
  const show = (k: number): void => {
    if (k === panels.length) return done();
    const [title, text, pictures] = panels[k];
    panel(title, text, ['Next', () => show(k + 1)], ['Skip', done]); art(pictures);
    if (game.mode === 'story') $('go').focus();
  };
  skip = done; show(0);
}
const powerPanel = (i: number): Panel => { const p = POWERS[worlds[i].power!]; return [p.name, `${p.from} ${p.how}`, [worlds[i].power!]]; };
const pages = (w: World) => (PAGES[w.id] && once('page:' + w.id) ? PAGES[w.id] : []);
// Practice. The village comes first for a new player, and each new power has a short lesson. onward: what to do after one that has to be finished.
let onward: (() => void) | null = null;
const trained = () => begun() || wasSeen('trained');
const due = () => LESSONS.findIndex(l => l.power && has(l.power) && !wasSeen('try:' + l.power) && !worlds.some((w, i) => i > worlds.findIndex(v => v.power === l.power) && stageDone(i, 0)));   // not for a power already used in a later world
const next = (s: number) => LESSONS.findIndex((l, i) => i > s && has(l.power!));   // the lessons can all be played again from the title
function teach(then: () => void) {                           // true when there is something to learn first
  const k = trained() ? due() : 0; if (k < 0) return false;
  onward = then; play(PRACTICE, k); return true;
}
function practise(s = 0) { onward = trained() ? null : setOff; play(PRACTICE, s); }
function learnt() {
  const s = game.stage, { done, power } = LESSONS[s], then = onward, more = next(s);
  once(power ? 'try:' + power : 'trained'); onward = null;
  setTimeout(() => { if (game.mode === 'win' && game.world < 0) panel(...done as [string, string], [then && s ? 'Carry on' : 'Set off', then ?? setOff], ['Practise again', () => { onward = then; play(PRACTICE, s); }], ...(!then && more > 0 ? [[POWERS[LESSONS[more].power!].name, () => practise(more)]] as Act[] : [])); }, 1800);
}
function start(i: number, s = 0): unknown {                       // tells any part of the story not seen yet, then plays stage s of world i
  startAudio();
  if (once('intro')) return intro(i);
  if (teach(() => start(i, s))) return;
  load(i, s);
  const { id, name, job, brief } = worlds[i].stages[s], panels = worlds.flatMap((w, k) => (isDone(k) ? [...(w.power && once('power:' + w.id) ? [powerPanel(k)] : []), ...pages(w)] : []));
  if (!runOf(i, s) && (s || !isDone(i)) && once('job:' + id)) panels.push(brief ?? [`Job ${i + 1}: ${name}`, `${job!.text} Pay: ${rupees(job!.pay)}.`]);
  if (panels.length) story(panels, () => play(i, s)); else play(i, s);
}
function intro(i: number) {
  load(PRACTICE);
  story(INTRO, () => {
    if (wasSeen('trained')) return start(i);
    panel('One small load first', 'Sani across the valley is out of salt. Carry it over to her, and Hajurba will know that you are ready.', ['Go', () => start(i)]);
    showDiff();
  });
}
function setOff() { const next = upNext(); if (next) start(...next); else openMap(); }   // leave practice for the real thing
function playJob(j: SideJob) {                            // a side job, from its start
  startAudio(); game.job = j; game.world = j.world; game.stage = j.stage; loadLevel(mapOf(j)); clearKeys(); reset(); closePanel(); game.mode = 'play';
}
function startJob(j: SideJob) {
  if (teach(() => startJob(j))) return;
  startAudio(); game.job = j; game.world = j.world; game.stage = j.stage; loadLevel(mapOf(j)); game.mode = 'story'; clearKeys(); reset(); clearHud();
  panel(j.name, `${j.about} ${j.kind === 'delivery' ? `You have ${limit(j)} seconds. Under ${quick(j)} pays a bonus.` : `Each one that you bring home pays ${EACH} marigolds.`}`, ['Go', () => playJob(j)], ['World map', openMap]);
}
function moreTime() { game.more = Math.max(0, game.time - limit(game.job as SideJob, game.rank)) + 15; clearKeys(); game.winT = 0; game.p.inv = 1.5; resume(); }   // from where the clock ran out
function endJob(late?: boolean) {
  const j = game.job as SideJob, again: Act = ['Try again', () => playJob(j)], map: Act = ['World map', openMap];
  clearKeys(); game.p.vx = 0; game.mode = 'win'; game.winT = late ? -99 : 0;
  if (late) { sfx('hurt'); return panel('Too late!', 'So close. The next one will be faster.', again, ...(game.more ? [] : offer('Watch an ad: 15 more seconds', moreTime)), map); }
  sfx('win'); ['#ffb21e', '#e8730c', '#d2303c'].forEach((c, k) => burst(game.p.x + k * 40 - 40, game.p.y - 60, c, 16, 280, 1));
  const { pay, more } = settle(j), all = most(j), none = !pay, spare = Math.max(0, Math.ceil(left(j))); check();
  const what = j.kind === 'delivery' ? `Delivered with ${spare} seconds left.` : none ? 'You came back alone. They are still out there.' : `${game.saved} of ${j.lost!.length} home and safe.`;
  const money = more ? `+${more} marigolds for the shop.` : none ? '' : 'You have already been paid for this.', hint = pay === all || none ? '' : j.kind === 'delivery' ? `Under ${quick(j)} seconds pays a bonus.` : 'Somebody is still waiting.';
  setTimeout(() => { if (game.job === j && game.mode === 'win') panel(none ? 'Nobody found' : j.kind === 'delivery' ? 'Delivered!' : 'Rescued!', [what, money, hint].filter(Boolean).join(' '), ...(pay === all ? [map, again] : [again, map])); }, 1500);
}
// The boss rush: one arena after another, keeping the hearts and the clock.
function openRush() {
  startAudio(); enter(rushJob(0)); game.mode = 'story'; clearHud(); const best = rushTime();
  panel('Boss rush', `All of them are back, and they want a rematch. One set of hearts, and one heart back after each win.${best ? ` Best ${fmt(best)}.` : ''}`, ['Go', playRush], ['World map', openMap]);
}
function enter(j: RushJob, time = 0, left = hearts()) { game.job = j; game.world = j.world; game.stage = j.stage; loadLevel(arena(j.k)); clearKeys(); reset(); game.time = time; game.hearts = Math.min(hearts(), left); hud(); }
function playRush() { startAudio(); helped = false; enter(rushJob(0)); closePanel(); game.mode = 'play'; $('c').classList.remove('dim'); }
let rest = 0, helped = false;                    // the breath after a win, and whether an ad gave a second chance
async function secondChance(k: number, time: number) {           // once in a rush: the same boss again, with full hearts
  if (!(await watchAd())) { if (game.mode === 'win') $('msg').textContent = 'No second chance this time. The ad was closed early, or there was none to show.'; return; }
  startAudio(); helped = true; enter(rushJob(k), time); closePanel(); game.mode = 'play';
}
function rushStep(dt: number) {
  const b = game.boss!, j = game.job as RushJob;
  if (game.falls) return endRush(j.k);
  if (!b.beaten) { rest = 0; return; }
  if (!rest) check();
  rest += dt; if (rest > 1.9) $('c').classList.add('dim');
  if (rest < 2.4) return;
  rest = 0; if (j.k + 1 === j.all) return endRush(j.all);
  enter(rushJob(j.k + 1), game.time, game.hearts + 1); $('c').classList.remove('dim');
}
function endRush(beaten: number) {
  const all = beaten === RIVALS.length, time = game.time, best = all && !helped && keepRush(time), kept = rushTime(game.rank), more = settleRush(beaten), again: Act = ['Try again', playRush], map: Act = ['World map', openMap];
  clearKeys(); game.pops = []; game.p.vx = 0; game.mode = 'win'; game.winT = all ? 0 : -99; $('c').classList.remove('dim'); $('boss').hidden = true; check(); sfx(all ? 'win' : 'hurt');
  const what = all ? `Time ${fmt(time)}${best ? ', your best yet' : helped ? '. With a second chance it does not count as a best time' : `, best ${fmt(kept)}`}. They shake your hand, the ones that have hands.` : `You beat ${beaten} of ${RIVALS.length}. They will be here when you are ready.`;
  panel(all ? 'All of them!' : 'So close!', `${what} ${more ? `+${more} marigolds for the shop.` : ''}`, ...(all ? [map, again] : [again, ...(adsOn() && !helped ? [['Watch an ad to carry on', () => secondChance(beaten, time)]] as Act[] : []), map]));
}
function restart() { if (game.job) return game.job.kind === 'rush' ? playRush() : playJob(game.job); clearRun(game.world, game.stage); play(game.world, game.stage); }
function resume() { startAudio(); closePanel(game.world < 0 && !onward); game.mode = 'play'; }
function openMap() {
  startAudio(); if (game.job) load(game.world); game.mode = 'title';
  const next = worlds.findIndex((w, i) => isOpen(i) && !isDone(i)), light = worlds.reduce((n, w, i) => (i && isOpen(i) && once('lit:' + w.id) ? i : n), -1);
  showMap(worlds.map((w, i) => ({ id: w.id, name: w.name, intro: w.intro, data: w, open: isOpen(i), done: isDone(i), next: i === next,
    stages: w.stages.map((d, s) => ({ data: d, name: d.stage, about: d.about, boss: d.boss?.name, open: stageOpen(i, s) && !lacks(i, s), needs: lacks(i, s) && `Needs the ${POWERS[d.needs!].name}. Finish ${lacks(i, s)!.name} first`, done: stageDone(i, s), next: s === nextStage(i), best: bestTime(i, s), gold: bestGold(i, s), camp: runOf(i, s)?.camp })),
    jobs: jobsOf(i).map(j => ({ name: j.name, about: j.about, kind: j.kind, open: jobOpen(j), paid: paid(j), most: most(j), go: () => startJob(j) })),
    locked: i && isDone(i - 1) ? `${rupees(short())} more to save` : `Finish ${worlds[i - 1]?.name ?? ''}` })), start, openTitle, openMap, () => openGallery((again: Panel[]) => story(again, () => { openMap(); openGallery((p: Panel[]) => story(p, openMap)); })), shop, light >= 0 && isDone(light) ? -1 : light, rushOpen() && openRush, giftReady() && (() => openGift(openMap)));
  setTimeout(() => { if (mapShown() && !sheetShown() && !shopShown() && !galleryShown() && !badgesShown()) tour('map'); }, light > 0 ? 3000 : 0);   // after the trail has lit up
}
function shop() { openShop(openMap); }
function upNext() {                              // [world, stage]: the run to carry on with, or the first unfinished one. Nothing once all are finished
  const run = lastRun(), on = run && !lacks(...run) ? run : undefined, i = worlds.findIndex((w, k) => isOpen(k) && !isDone(k)), k = i < 0 ? worlds.findIndex((w, n) => isOpen(n) && nextStage(n) >= 0) : i;
  return on ?? (k < 0 ? undefined : [k, nextStage(k)]);
}
const titleOf = (i: number, s: number) => (s ? `${worlds[i].name}: ${worlds[i].stages[s].stage}` : worlds[i].name);
const inApp = window.__TAURI__?.core;            // the desktop and Android apps can close themselves, a web page cannot
if (inApp && /Android/.test(navigator.userAgent)) document.documentElement.style.setProperty('--st', 'max(env(safe-area-inset-top, 0px), 28px)');   // clear of the status bar, which older phones do not report
function openTitle() {
  const next = upNext();
  if (game.job) load(game.world); game.mode = 'title'; reset(); clearKeys(); clearHud();
  panel('Namlo', 'Carry your doko across Nepal, from Phewa Lake towards Everest.',
    next && [runOf(...next) ? `Continue ${titleOf(...next)}` : next[0] || next[1] ? `Play ${titleOf(...next)}` : 'Start', () => start(...next)],
    ['World map', openMap, 'map'], ['How to play', () => practise(), 'help'], inApp && ['Quit', () => inApp.invoke('quit'), 'quit']);
  showDiff(); $('about').onclick = () => showAbout(openTitle); $('privacy').onclick = openPolicy; $('reset').hidden = false; $('reset').onclick = () => showReset(startOver, openTitle);
  tour('title');
}
function startOver() { wipe(); onward = null; load(0); openTitle(); }
function win() {
  if (game.job) return endJob();
  const i = game.world, s = game.stage, next = worlds[i + 1], before = fund();
  game.mode = 'win'; game.winT = 0; clearKeys(); game.p.vx = 0; sfx('win');
  ['#ffb21e', '#e8730c', '#d2303c'].forEach((c, k) => burst(game.p.x + k * 40 - 40, game.p.y - 60, c, 16, 280, 1));
  if (i < 0) return learnt();
  const first = !isDone(i), clean = !game.hurts, record = finish(i, s, game.time, game.gold), again: Act = ['Play again', () => play(i, s)], w = worlds[i], map: Act = ['World map', openMap];
  if (clean) once('did:sure'); check();
  const result = `Time ${fmt(game.time)}${record.time ? ', your best yet' : `, best ${fmt(bestTime(i, s, game.rank))}`}. Marigolds ${game.gold} of ${totalGold()}${record.gold ? '' : `, best ${bestGold(i, s)}`}.`;
  if (s < LAST) {
    const d = w.stages[s], n = w.stages[s + 1], lack = lacks(i, s + 1);
    return void setTimeout(() => story(d.after && once('after:' + d.id) ? d.after : [], () => panel(`${d.stage} done!`, `${result} ${lack ? `The next stage needs the ${POWERS[n.needs!].name}. Finish ${lack.name} first.` : `Next: ${n.about}`}`, ...(lack ? [map] : [[`Go to ${n.stage}`, () => start(i, s + 1)]] as Act[]), ...doubled(), again, ...(lack ? [] : [map]))), 2600);
  }
  const panels: Panel[] = w.power && once('power:' + w.id) ? [powerPanel(i), [`Level ${level()} porter!`, `This job and its marigolds earned you ${rupees(fund() - before)}. Your Everest fund is now ${rupees(fund())}.`, ['purse']]] : [];
  panels.push(...pages(w)); if (!next) panels.push(...SUMMIT);
  const saved = !next ? 'Thank you for walking with Hajurba and Pasang.' : next.needsFund && short() ? `Save ${rupees(short())} more for Everest: every new best in marigolds pays into the fund, and hidden paths hold plenty.` : `Everest fund: ${rupees(fund())} of ${num(GOAL)}.`;
  const onward: Act[] = next && isOpen(i + 1) ? [[`Go to ${next.name}`, first ? openMap : () => start(i + 1)], again] : [again];   // the first time, the map lights the next stop up
  setTimeout(() => story(panels, () => panel(next ? `${w.name} done!` : 'You climbed Everest!',
    `${result} ${saved}`, ...onward.slice(0, 1), ...doubled(), ...onward.slice(1), map)), next ? 2600 : 5200);
}
function help() {
  const more = [has('leap') && '{jump} again in the air.', has('charge') && '{charge} to dash.', has('coat') && 'Hold Jump to glide.', has('cling') && 'Hold towards a wall to cling.', has('dive') && '{dive} in the air to plunge.', has('paint') && 'And {jump} a third time for a painted step.'];
  return [coarse ? '{left} {right} to run, {jump} to jump, and hold {hook} near a ring to swing.' : 'Arrow keys or A/D to run, Space to jump, X or Shift to hook.', ...more].filter(Boolean).join(' ');
}
function pausePanel(text = `${help()} ${game.world < 0 || game.job ? '' : game.camp ? 'Your checkpoint is saved, so you can leave and carry on later.' : 'Reach a checkpoint to save your place.'}`) {
  panel('Paused', text, ['Resume', resume], ...((game.world < 0 ? [onward ? ['Start again', () => play(PRACTICE, game.stage)] : ['Set off', setOff]] : game.job ? [['Start again', restart], ['World map', openMap]] : [['Restart stage', game.camp ? askRestart : restart], ['World map', openMap]]) as Act[]), ['Quit', openTitle]);
  showMix();
}
function askRestart() {
  panel(`Restart ${game.level.data.stage}?`, 'You will go back to the start and lose this run\'s checkpoint, time and marigolds. Your bests stay.', ['Restart', restart], ['Back', () => pausePanel()]);
}
function pause() {
  if (watching()) return;
  if (touring()) return endTour();
  if (policyShown()) return closePolicy();
  if (galleryShown()) return closeGallery();
  if (shopShown()) return closeShop();
  if (badgesShown()) return closeBadges();
  if (sheetShown()) return closeSheet();
  if (mapShown()) return openTitle();
  if (game.mode === 'play') { game.mode = 'pause'; clearKeys(); saveRun(); pausePanel(); }
  else if (game.mode === 'pause') resume();
  else if (game.mode === 'story') skip?.();
}

let last = 0;
function frame(t: number) {
  const took = (t - last) / 1000 || 0, dt = Math.min(took, .05); last = t;
  if (game.mode === 'play') keepUp(took);
  if (game.mode !== 'pause') { const n = Math.max(1, Math.round(dt / STEP)); if (dt) for (let i = 0; i < n; i++) step(dt / n * rules().speed); moveCamera(dt); }   // whole steps fill each frame exactly, so that motion is even at 60, 90, 120 or 144 frames a second
  draw(); updateUi();
  requestAnimationFrame(frame);
}
function boot(saved?: Partial<Run> & { world?: number; stage?: number }) {
  game.world = worlds[saved?.world!] ? saved!.world! : 0;
  game.stage = saved?.stage! <= LAST ? saved!.stage! : 0; loadLevel(worlds[game.world].stages[game.stage]);
  if (saved?.camp! >= 0) { reset(saved as Run); game.mode = 'pause'; closePanel(); pausePanel('The game was updated. Carry on from your last checkpoint.'); }
  else openTitle();
  requestAnimationFrame(frame);
}

$('pause').onclick = e => { pause(); (e.currentTarget as HTMLElement).blur(); };
function showSound() {
  $('snd').classList.toggle('off', !sound.on); $('snd').setAttribute('aria-pressed', sound.on as unknown as string);
  for (const k of ['music', 'effects'] as const) ($(k) as HTMLInputElement).value = sound[k] * 100 as unknown as string;
}
$('boost').onclick = async () => {               // after losing to a boss: one more heart for the next try
  game.mode = 'pause'; clearKeys(); const yes = await watchAd();
  if (yes) { game.lostTo = 0; game.hearts++; hud(); sfx('camp'); label(game.p.x + 11, game.p.y - 40, 'One extra heart!', 1.8); } else label(game.p.x + 11, game.p.y - 40, 'No ad this time', 1.8);
  resume();
};
$('ready').onclick = e => { (e.currentTarget as HTMLElement).blur(); setOff(); };
$('snd').onclick = e => { toggleSound(); showSound(); (e.currentTarget as HTMLElement).blur(); };
for (const k of ['music', 'effects'] as const) $(k).oninput = e => { setVolume(k, (e.target as HTMLInputElement).value as unknown as number / 100); showSound(); };
$('effects').onchange = () => sfx('gold');       // a sample at the new volume
showSound();
check(true);                                     // older saves have earned some badges already
document.addEventListener('visibilitychange', () => { if (document.hidden && game.mode === 'play') pause(); });
initInput(pause); initAudio(!!inApp);
new ResizeObserver(resize).observe($('stage')); resize();

const hot = window.claude?.hot;                  // keeps progress when the hosted page updates
hot?.snapshot?.(() => (game.world >= 0 && !game.job && (game.mode === 'play' || game.mode === 'pause') ? { world: game.world, stage: game.stage, ...snapshot() } : {}));
if (hot?.ready) hot.ready(boot); else boot(hot?.data);

// Handle for tests and the browser console.
window.namlo = { start: play, game, key, edge, step, draw, warp(i: number) { game.camp = i; spawn(); game.p.inv = 0; game.cam.x = game.p.x - view.W * .4; game.cam.y = game.p.y - view.H * .56; } };
