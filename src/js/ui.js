// HUD, tips and the title, pause and win panels.
import { T } from './config.js';
import { game } from './state.js';
import { totalGold } from './world.js';
import { fighting } from './boss.js';
const $ = i => document.getElementById(i);
const heart = f => `<svg viewBox="0 0 24 24"><path d="M12 21C3 14 1 10 3 6c2-4 7-3 9 0 2-3 7-4 9 0 2 4 0 8-9 15z" fill="${f ? '#e8344c' : '#3a103099'}" stroke="#fff3dc" stroke-width="1.6"/></svg>`;
export const fmt = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');

export function hud() {
  $('hearts').innerHTML = [0, 1, 2].map(i => heart(i < game.hearts)).join('');
  $('gold').textContent = game.gold + '/' + totalGold();
}
export function panel(title, text, button) { $('sub').hidden = true; $('ttl').textContent = title; $('msg').textContent = text; $('go').textContent = button; $('over').classList.toggle('low', game.mode === 'win'); $('over').hidden = false; }
export function closePanel() { $('over').hidden = true; $('hud').hidden = false; }
let shown = null;
function bossBar() {
  const b = game.boss, n = fighting(b) ? b.hp : 0;
  if (n === shown) return;
  shown = n; $('boss').hidden = !n;
  if (n) { $('bossName').textContent = game.level.data.boss.name; $('bossHp').innerHTML = Array.from({ length: b.max }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join(''); $('bossHp').setAttribute('aria-label', `${n} of ${b.max} hits left`); }
}
let tip = '';
export function updateUi() {
  if (game.mode === 'win' && tip) { tip = ''; $('tip').classList.remove('on'); }
  if (game.mode !== 'play') return;
  bossBar();
  $('time').textContent = fmt(game.time);
  const a = game.p.x / T, q = game.level.data.tips.find(v => a >= v[0] && a < v[1]), b = game.boss, n = fighting(b) ? (b.hp === b.max ? game.level.data.boss.tip : '') : q ? q[2] : '';
  if (n === tip) return;
  tip = n; if (n) $('tip').textContent = n;
  $('tip').classList.toggle('on', !!n);
}
