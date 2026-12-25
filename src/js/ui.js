// HUD, tips and the title, pause and win panels.
import { T, coarse } from './config.js';
import { game } from './state.js';
import { totalGold } from './world.js';
import { drawMap, marigolds } from './map.js';
import { fighting } from './boss.js';
import { GOAL, fund, has, level, powers, rupees } from './journey.js';
import { POWERS } from './story.js';
import { limit } from './jobs.js';
import { t, num, fmt } from './lang.js';
import { BADGES } from './badges.js';
import { badges } from './save.js';
import { openBadges } from './badge-page.js';
import { hearts, purse } from './wares.js';
import { picture } from './draw/icons.js';
import { LEVELS, rules, choice, choose } from './difficulty.js';
let shown = null, tip = '';                       // what the boss bar and the tip show now
const $ = i => document.getElementById(i);
const heart = f => `<svg viewBox="0 0 24 24"><path d="M12 21C3 14 1 10 3 6c2-4 7-3 9 0 2-3 7-4 9 0 2 4 0 8-9 15z" fill="${f ? '#e8344c' : '#3a103099'}" stroke="#fff3dc" stroke-width="1.6"/></svg>`;

export function hud() {
  $('hearts').innerHTML = Array.from({ length: hearts() }, (_, i) => heart(i < game.hearts)).join('');
  if (has('mask')) { const m = picture('mask'); m.classList.toggle('used', !game.shield); $('hearts').append(m); }
  const d = game.level.data; const j = game.job;
  $('gold').textContent = j?.kind === 'rush' ? t('Boss [n] of [all]', { n: j.k + 1, all: j.all }) : d.lost ? t('Found [n] of [all]', { n: game.saved, all: d.lost.length }) : `${num(game.gold)}/${num(totalGold())}`;
  $('hud').classList.toggle('rescue', !!d.lost); $('hud').classList.toggle('dash', j?.kind === 'delivery'); $('hud').classList.toggle('rush', j?.kind === 'rush');
}
function button(id, [text, act] = []) { const b = $(id); b.hidden = !text; if (text) { b.textContent = t(text); b.onclick = act; } }
const ACTS = ['go', 'alt', 'third', 'fourth'];
export function panel(title, text, ...acts) {     // up to four buttons, each [text, action]
  const first = game.mode === 'title';
  $('tip').classList.remove('on'); tip = '';
  $('sub').hidden = $('privacy').hidden = $('lang').hidden = !first; $('map').hidden = $('sheet').hidden = $('shop').hidden = true;
  $('ttl').textContent = t(title); $('msg').textContent = t(text); ACTS.forEach((id, i) => button(id, acts[i])); for (const k of ['mix', 'art', 'fund', 'diff', 'rank', 'more']) $(k).hidden = true;
  $('over').classList.toggle('low', game.mode === 'win' || game.mode === 'story'); $('over').classList.remove('atlas'); $('over').hidden = false;
}
export function art(names) {                      // pictures above the panel's title
  $('art').hidden = !names; $('art').replaceChildren(...(names ?? []).map(picture));
}
function showFund() {
  const n = fund();
  $('fund').hidden = false; $('saved').textContent = t('[money] of [goal]', { money: rupees(n), goal: GOAL }); $('bar').style.width = Math.min(100, n / GOAL * 100) + '%';
  $('level').textContent = t('Level [n] porter', { n: level() });
  $('powers').replaceChildren(...powers().map(p => { const s = picture(p); s.innerHTML += `<title>${t(POWERS[p].name)}</title>`; return s; }));
}
export function clearHud() { $('hud').hidden = true; $('boss').hidden = true; shown = null; }
// Three difficulty levels in one bar. changed runs after a new choice.
export function showDiff(changed) {
  const paint = () => {
    [...$('diff').children].forEach((b, i) => { b.setAttribute('aria-checked', i === choice()); b.tabIndex = i === choice() ? 0 : -1; });
    $('rank').textContent = t(rules().about);
  };
  const pick = i => { if (i === choice()) return; choose(i); paint(); $('diff').children[i].focus(); changed?.(); };
  $('diff').replaceChildren(...LEVELS.map((l, i) => { const b = document.createElement('button'); b.textContent = t(l.name); b.title = t(l.about); b.setAttribute('role', 'radio'); b.onclick = () => pick(i); return b; }));
  $('diff').onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick((choice() + d + LEVELS.length) % LEVELS.length); } };
  $('diff').hidden = $('rank').hidden = false; paint();
}
export const showMix = () => { $('mix').hidden = false; };
export const mapShown = () => !$('over').hidden && !$('map').hidden;
export function showMap(stops, pick, back, redraw, gallery, shop, light, rush) {
  panel('World map', '', [], ['Back', back], ['Gallery', gallery], ['Shop', shop]); $('fourth').append(marigolds(purse()));
  $('sub').hidden = $('privacy').hidden = $('lang').hidden = true; clearHud();
  $('more').hidden = false; $('bBadges').textContent = `${t('Badges')} ${num(badges.length)}/${num(BADGES.length)}`; $('bBadges').onclick = openBadges;
  $('bRush').hidden = !rush; $('bRush').textContent = t('Boss rush'); $('bRush').onclick = rush;
  showFund(); $('over').classList.add('atlas'); $('map').hidden = false;
  showDiff(redraw); drawMap(stops, pick, light);
}
export function closePanel() {
  $('over').hidden = true; $('hud').hidden = false;
  $('hud').classList.toggle('practice', !!game.level.data.practice); $('ready').hidden = !game.level.data.practice; $('bC').hidden = !has('charge'); $('bD').hidden = !has('dive');
}
const rich = s => s.replace(/\{(.+?)\}/g, '<kbd>$1</kbd>');   // {X} in a tip is a key
function bossBar() {
  const b = game.boss, n = fighting(b) ? b.hp : 0;
  if (n === shown) return;
  shown = n; $('boss').hidden = !n;
  if (n) { $('bossName').textContent = t(game.level.data.boss.name); $('bossHp').innerHTML = Array.from({ length: b.max }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join(''); $('bossHp').setAttribute('aria-label', t('[n] of [all] hits left', { n, all: b.max })); }
}
export function updateUi() {
  if (game.mode === 'win' && tip) { tip = ''; $('tip').classList.remove('on'); }
  if (game.mode !== 'play') return;
  bossBar();
  const j = game.job, left = j?.kind === 'delivery' ? Math.max(0, limit(j, game.rank) - game.time) : 0;
  $('time').textContent = fmt(left ? Math.ceil(left) : game.time); $('time').classList.toggle('late', left > 0 && left < 10);
  const a = game.p.x / T, q = game.level.data.tips.find(v => a >= v[0] && a < v[1]), b = game.boss, n = fighting(b) ? (b.hp === b.max ? game.level.data.boss.tip : '') : q ? (coarse && q[3]) || q[2] : '';
  if (n === tip) return;
  tip = n; if (n) $('tip').innerHTML = rich(t(n));
  for (const id of ['bR', 'bJ', 'bH']) $(id).classList.toggle('hint', q?.[4] === id);
  $('tip').classList.toggle('on', !!n);
}
