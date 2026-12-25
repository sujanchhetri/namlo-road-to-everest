// HUD, tips and the title, pause and win panels.
import { T, coarse } from './config.js';
import { game } from './state.js';
import { goldIn, totalGold } from './world.js';
import { fighting } from './boss.js';
import { GOAL, fund, has, level, powers, rupees } from './journey.js';
import { POWERS } from './story.js';
import { picture } from './draw/icons.js';
let shown = null, tip = '';                       // what the boss bar and the tip show now
const $ = i => document.getElementById(i);
const heart = f => `<svg viewBox="0 0 24 24"><path d="M12 21C3 14 1 10 3 6c2-4 7-3 9 0 2-3 7-4 9 0 2 4 0 8-9 15z" fill="${f ? '#e8344c' : '#3a103099'}" stroke="#fff3dc" stroke-width="1.6"/></svg>`;
const MARIGOLD = document.querySelector('#hud .gold svg').outerHTML;
export const fmt = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');

export function hud() {
  $('hearts').innerHTML = [0, 1, 2].map(i => heart(i < game.hearts)).join('');
  if (has('mask')) { const m = picture('mask'); m.classList.toggle('used', !game.shield); $('hearts').append(m); }
  $('gold').textContent = game.gold + '/' + totalGold();
}
function button(id, [text, act] = []) { const b = $(id); b.hidden = !text; if (text) { b.textContent = text; b.onclick = act; } }
const ACTS = ['go', 'alt', 'third', 'fourth'];
export function panel(title, text, ...acts) {     // up to four buttons, each [text, action]
  const first = game.mode === 'title';
  $('tip').classList.remove('on'); tip = '';
  $('sub').hidden = !first; $('map').hidden = true;
  $('ttl').textContent = title; $('msg').textContent = text; ACTS.forEach((id, i) => button(id, acts[i])); $('mix').hidden = $('art').hidden = $('fund').hidden = true;
  $('over').classList.toggle('low', game.mode === 'win' || game.mode === 'story'); $('over').classList.remove('atlas'); $('over').hidden = false;
}
export function art(names) {                      // pictures above the panel's title
  $('art').hidden = !names; $('art').replaceChildren(...(names ?? []).map(picture));
}
function showFund() {
  const n = fund();
  $('fund').hidden = false; $('saved').textContent = `${rupees(n)} of ${GOAL.toLocaleString('en')}`; $('bar').style.width = Math.min(100, n / GOAL * 100) + '%';
  $('level').textContent = `Level ${level()} porter`;
  $('powers').replaceChildren(...powers().map(p => { const s = picture(p); s.innerHTML += `<title>${POWERS[p].name}</title>`; return s; }));
}
export function clearHud() { $('hud').hidden = true; $('boss').hidden = true; shown = null; }
export const showMix = () => { $('mix').hidden = false; };
export const mapShown = () => !$('over').hidden && !$('map').hidden;
export function showMap(stops, pick, back) {
  panel('World map', '', [], ['Back', back]);
  $('sub').hidden = true; clearHud();
  showFund(); $('over').classList.add('atlas'); $('map').hidden = false;
  $('map').replaceChildren(...stops.map((s, i) => {
    const li = document.createElement('li'), b = document.createElement('button'), img = new Image(), n = document.createElement('b'), t = document.createElement('span'), d = document.createElement('small');
    n.textContent = s.open ? i + 1 : ''; if (!s.open) n.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="4.5" y="11" width="15" height="10" rx="2.5" fill="currentColor"/></svg>';
    t.textContent = s.name; d.textContent = !s.open ? `Finish ${s.before} to unlock` : s.best ? `Best ${fmt(s.best)}` : s.done ? 'Longer now: set a new best time' : s.camp ? '' : s.intro;
    if (s.done) { const g = document.createElement('i'); g.innerHTML = MARIGOLD; g.append(` ${s.gold ?? '–'}/${goldIn(s.data)}`); g.title = 'Most marigolds in one run'; d.append(g); }
    if (s.camp) { const c = document.createElement('i'); c.textContent = `Checkpoint ${s.camp} of ${s.data.camps.length - 1}`; d.append(c); }
    b.disabled = !s.open; b.onclick = () => pick(i); img.src = `img/${s.id}.jpg`; img.alt = ''; img.draggable = false; b.append(img, n, t, d); li.append(b); li.className = s.done ? 'done' : ''; return li;
  }));
}
export function closePanel() {
  $('over').hidden = true; $('hud').hidden = false;
  $('hud').classList.toggle('practice', !!game.level.data.practice); $('ready').hidden = !game.level.data.practice; $('bC').hidden = !has('charge');
}
const rich = s => s.replace(/\{(.+?)\}/g, '<kbd>$1</kbd>');   // {X} in a tip is a key
function bossBar() {
  const b = game.boss, n = fighting(b) ? b.hp : 0;
  if (n === shown) return;
  shown = n; $('boss').hidden = !n;
  if (n) { $('bossName').textContent = game.level.data.boss.name; $('bossHp').innerHTML = Array.from({ length: b.max }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join(''); $('bossHp').setAttribute('aria-label', `${n} of ${b.max} hits left`); }
}
export function updateUi() {
  if (game.mode === 'win' && tip) { tip = ''; $('tip').classList.remove('on'); }
  if (game.mode !== 'play') return;
  bossBar();
  $('time').textContent = fmt(game.time);
  const a = game.p.x / T, q = game.level.data.tips.find(v => a >= v[0] && a < v[1]), b = game.boss, n = fighting(b) ? (b.hp === b.max ? game.level.data.boss.tip : '') : q ? (coarse && q[3]) || q[2] : '';
  if (n === tip) return;
  tip = n; if (n) $('tip').innerHTML = rich(n);
  for (const id of ['bR', 'bJ', 'bH']) $(id).classList.toggle('hint', q?.[4] === id);
  $('tip').classList.toggle('on', !!n);
}
