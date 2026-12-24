// Entry point: game flow and the main loop.
import { T, STEP, clamp, ease } from './config.js';
import { game } from './state.js';
import { worlds } from './levels/index.js';
import { bestTime, isOpen, finish } from './save.js';
import { loadLevel, reset, spawn, totalGold } from './world.js';
import { updatePlayer } from './player.js';
import { updateWind } from './wind.js';
import { updateFoes } from './foes.js';
import { updateBoss, fighting } from './boss.js';
import { updateEffects, burst } from './effects.js';
import { initInput, key, edge, clearKeys } from './input.js';
import { startAudio, sfx, toggleSound } from './audio.js';
import { hud, panel, showMap, mapShown, clearHud, closePanel, updateUi, fmt } from './ui.js';
import { view, resize } from './draw/canvas.js';
import { draw } from './draw/scene.js';
import { animateHero } from './draw/hero.js';
const $ = i => document.getElementById(i);

function movePlatforms(dt) {
  for (const b of game.level.boats) { b.v = b.dir * b.s; b.x += b.v * dt; if (b.x > b.b) b.dir = -1; if (b.x < b.a) b.dir = 1; }
  for (const a of game.level.awnings) a.k *= 1 - 7 * dt;
  for (const q of game.level.planks) if (q.t >= 0) { q.t += dt; if (q.t > .55) q.dy += (q.t - .55) * 900 * dt + 60 * dt; if (q.t > 3.2) { q.t = -1; q.dy = 0; } }
}
function step(dt) {
  game.clock += dt;
  movePlatforms(dt); updateEffects(dt);
  if (game.mode === 'win') game.winT += dt;
  if (game.mode === 'play') {
    game.time += dt;
    updateWind(); updatePlayer(dt); updateFoes(dt); updateBoss(dt);
    if (game.p.x > game.level.finish && game.p.g) win();
  }
  game.raised.forEach((v, i) => { if (i <= game.camp && v < 1) game.raised[i] = Math.min(1, v + dt * 1.6); });
  animateHero(game.p, dt);
}
function moveCamera(dt) {
  const { p, cam, level, boss: b } = game, { W, H } = view;
  let tx = p.x - W * (game.mode === 'title' ? .5 : .4) + clamp(p.vx * .16, -50, 60);
  if (fighting(b)) tx = clamp((p.x + b.x + b.w / 2 - W) / 2, p.x - W + 90, p.x - 70);   // keep both in view
  const ty = Math.min(p.y - H * .56, 17 * T - H);
  cam.x += (clamp(tx, -4 * T, level.width - W) - cam.x) * ease(dt, 5);
  cam.y += (ty - cam.y) * ease(dt, p.g ? 5 : 3.5);
}

function start(i) {                              // begin a world from the start
  if (game.world !== i) { game.world = i; loadLevel(worlds[i]); }
  startAudio(); reset(); closePanel(); game.mode = 'play';
}
function resume() { startAudio(); closePanel(); game.mode = 'play'; }
function openMap() {
  startAudio(); game.mode = 'title';
  showMap(worlds.map((w, i) => ({ id: w.id, name: w.name, intro: w.intro, open: isOpen(i), best: bestTime(i), before: worlds[i - 1]?.name })), start, openTitle);
}
const inApp = window.__TAURI__?.core;            // the desktop and Android apps can close themselves, a web page cannot
function openTitle() {
  const next = worlds.findIndex((w, i) => isOpen(i) && !bestTime(i));               // -1 once every world is finished
  game.mode = 'title'; reset(); clearKeys(); clearHud();
  panel('Namlo', 'Carry your doko across Nepal, from Phewa Lake towards Everest.',
    next === 0 ? ['Start', () => start(0)] : next > 0 ? [`Play ${worlds[next].name}`, () => start(next)] : undefined,
    ['World map', openMap], inApp && ['Quit', () => inApp.invoke('quit')]);
}
function win() {
  const i = game.world, next = worlds[i + 1];
  game.mode = 'win'; game.winT = 0; clearKeys(); game.p.vx = 0; sfx('win');
  ['#ffb21e', '#e8730c', '#d2303c'].forEach((c, k) => burst(game.p.x + k * 40 - 40, game.p.y - 60, c, 16, 280, 1));
  const record = finish(i, game.time), again = ['Play again', () => start(i)];
  setTimeout(() => panel(next ? `${game.level.data.name} done!` : 'You made it!',
    `Time ${fmt(game.time)}${record ? ', your best yet' : `, best ${fmt(bestTime(i))}`}. Marigolds ${game.gold} of ${totalGold()}. Rests taken: ${game.falls}.`,
    ...(next ? [[`Go to ${next.name}`, () => start(i + 1)], again] : [again]), ['World map', openMap]), 2600);
}
const HELP = matchMedia('(pointer:coarse)').matches ? 'Hold Hook near a ring to swing.' : 'Arrow keys or A/D to run, Space to jump, X or Shift to hook.';
function pause() {
  if (mapShown()) return openTitle();
  if (game.mode === 'play') { game.mode = 'pause'; clearKeys(); panel('Paused', `${HELP} Leaving now restarts this world next time.`, ['Resume', resume], ['World map', openMap], ['Quit', openTitle]); }
  else if (game.mode === 'pause') resume();
}

let last = 0, acc = 0;
function frame(t) {
  const dt = Math.min((t - last) / 1000 || 0, .05); last = t;
  if (game.mode !== 'pause') { acc += dt; while (acc >= STEP) { step(STEP); acc -= STEP; } moveCamera(dt); }
  draw(); updateUi();
  requestAnimationFrame(frame);
}
function boot(saved) {
  game.world = worlds[saved?.world] ? saved.world : 0;
  loadLevel(worlds[game.world]); reset();
  if (saved?.camp >= 0) {
    Object.assign(game, { camp: Math.min(saved.camp, game.level.camps.length - 1), gold: saved.gold, time: saved.time, mode: 'pause' });
    game.items.forEach((i, n) => { i.on = saved.on[n] ?? 1; });
    spawn(); game.cam.x = game.p.x - 100; hud(); closePanel();
    panel('Paused', 'The game was updated. Carry on from your last checkpoint.', ['Resume', resume], ['World map', openMap], ['Quit', openTitle]);
  } else openTitle();
  requestAnimationFrame(frame);
}

$('pause').onclick = e => { pause(); e.currentTarget.blur(); };
$('snd').onclick = e => { const on = toggleSound(), b = e.currentTarget; b.classList.toggle('off', !on); b.setAttribute('aria-pressed', on); b.blur(); };
document.addEventListener('visibilitychange', () => { if (document.hidden && game.mode === 'play') pause(); });
initInput(pause);
new ResizeObserver(resize).observe($('stage')); resize();

const hot = window.claude?.hot;                  // keeps progress when the hosted page updates
hot?.snapshot?.(() => (game.mode === 'play' || game.mode === 'pause' ? { world: game.world, camp: game.camp, gold: game.gold, time: game.time, on: game.items.map(i => i.on) } : {}));
if (hot?.ready) hot.ready(boot); else boot(hot?.data);

// Handle for tests and the browser console.
window.namlo = { start, game, key, edge, step, draw, warp(i) { game.camp = i; spawn(); game.p.inv = 0; game.cam.x = game.p.x - view.W * .4; game.cam.y = game.p.y - view.H * .56; } };
