// HUD, tips and the title, pause and win panels.
import type { Sign } from './buttons.ts';
import type { Pick, Stop } from './stages.ts';
import { T } from './config.ts';
import { game } from './state.ts';
import { totalGold } from './world.ts';
import { drawMap, marigolds } from './map.ts';
import { fighting } from './boss.ts';
import { GOAL, fund, has, level, powers, rupees } from './journey.ts';
import { POWERS } from './story.ts';
import { left as timeLeft } from './jobs.ts';
import { num, fmt } from './text.ts';
import { rich, buttonsIn, sign } from './buttons.ts';
import { BADGES } from './badges.ts';
import { badges } from './save.ts';
import { openBadges } from './badge-page.ts';
import { adsOn } from './ads.ts';
import { hearts, purse } from './wares.ts';
import { picture } from './draw/icons.ts';
import { LEVELS, rules, choice, choose } from './difficulty.ts';
let shown: number | null = null, tip = '';                       // what the boss bar and the tip show now
const $ = (i: string) => document.getElementById(i)!;
const heart = (f: unknown) => `<svg viewBox="0 0 24 24"><path d="M12 21C3 14 1 10 3 6c2-4 7-3 9 0 2-3 7-4 9 0 2 4 0 8-9 15z" fill="${f ? '#e8344c' : '#3a103099'}" stroke="#fff3dc" stroke-width="1.6"/></svg>`;

export function hud() {
  $('hearts').innerHTML = Array.from({ length: Math.max(hearts(), game.hearts) }, (_, i) => heart(i < game.hearts)).join('');
  if (has('mask')) { const m = picture('mask'); m.classList.toggle('used', !game.shield); $('hearts').append(m); }
  if (has('wings')) { const m = picture('wings'); m.classList.toggle('used', !game.crane); $('hearts').append(m); }
  const d = game.level.data, j = game.job;
  $('gold').textContent = j?.kind === 'rush' ? `Boss ${j.k + 1} of ${j.all}` : d.lost ? `Found ${game.saved} of ${d.lost.length}` : `${num(game.gold)}/${num(totalGold())}`;
  $('hud').classList.toggle('rescue', !!d.lost); $('hud').classList.toggle('dash', j?.kind === 'delivery'); $('hud').classList.toggle('rush', j?.kind === 'rush');
}
export type Act = [text: string, act: (e: MouseEvent) => unknown, icon?: Sign];
export type MaybeAct = Act | [] | false | undefined;                              // a button that may not be there
function button(id: string, [text, act, icon]: Act | [] = []) {   // icon: a picture from SIGNS in place of the words
  const b = $(id); b.hidden = !text; b.classList.remove('ic'); b.removeAttribute('aria-label'); b.removeAttribute('title');
  if (text) { b.textContent = text; b.onclick = act!; } if (text && icon) sign(b, icon, text);
}
const ACTS = ['go', 'alt', 'third', 'fourth'];
export function panel(title: string, text: string, ...acts: MaybeAct[]) {     // up to four buttons, each [text, action, icon]
  const first = game.mode === 'title';
  $('tip').classList.remove('on'); tip = '';
  $('sub').hidden = $('privacy').hidden = $('about').hidden = !first; $('reset').hidden = true; $('map').hidden = $('sheet').hidden = $('shop').hidden = true;
  $('ttl').textContent = title; $('msg').replaceChildren(...rich(text)); ACTS.forEach((id, i) => button(id, acts[i] as Act | undefined)); for (const k of ['mix', 'art', 'fund', 'diff', 'rank', 'more']) $(k).hidden = true;
  $('over').classList.toggle('low', game.mode === 'win' || game.mode === 'story'); $('over').classList.remove('atlas', 'words'); $('over').hidden = false;
}
export function showAbout(back: () => void) {                // from the title screen
  panel('About Namlo', 'Namlo is a work of fiction, made with love for Nepal by a Nepali developer. The people and the story are invented, and places, animals and festivals are simplified for play. No disrespect is meant to any person, community, culture or religion. Spotted something wrong? Please tell me: ', ['Back', back]);
  $('over').classList.add('words'); $('sub').hidden = $('about').hidden = true; const at = 'github.com/sujanchhetri/namlo-road-to-everest/issues', a = document.createElement('a'); a.href = 'https://' + at; a.textContent = at;
  $('msg').append(window.__TAURI__ ? at : a); $('go').focus();   // the apps have no browser bar to come back with
}
export function showReset(yes: () => void, back: () => void) {           // from the title screen
  panel('Start all over?', 'This wipes your worlds, checkpoints, best times, marigolds, badges and everything from the shop on this device. It cannot be undone.', ['Keep my game', back], ['Wipe it all', yes]);
  $('over').classList.add('words'); $('sub').hidden = $('privacy').hidden = $('about').hidden = true; $('go').focus();
}
export function art(names?: string[]) {                      // pictures above the panel's title
  $('art').hidden = !names; $('art').replaceChildren(...(names ?? []).map(picture));
}
function showFund() {
  const n = fund();
  $('fund').hidden = false; $('saved').textContent = `${rupees(n)} of ${num(GOAL)}`; $('bar').style.width = Math.min(100, n / GOAL * 100) + '%';
  $('level').textContent = `Level ${level()} porter`;
  $('powers').replaceChildren(...powers().map(p => { const s = picture(p); s.innerHTML += `<title>${POWERS[p!].name}</title>`; return s; }));
}
export function clearHud() { $('hud').hidden = true; $('boss').hidden = true; shown = null; }
// Three difficulty levels in one bar. changed runs after a new choice.
export function showDiff(changed?: () => void) {
  const paint = () => {
    ([...$('diff').children] as HTMLElement[]).forEach((b, i) => { b.setAttribute('aria-checked', (i === choice()) as unknown as string); b.tabIndex = i === choice() ? 0 : -1; });
    $('rank').textContent = rules().about;
  };
  const pick = (i: number) => { if (i === choice()) return; choose(i); paint(); ($('diff').children[i] as HTMLElement).focus(); changed?.(); };
  $('diff').replaceChildren(...LEVELS.map((l, i) => { const b = document.createElement('button'); b.textContent = l.name; b.title = l.about; b.setAttribute('role', 'radio'); b.onclick = () => pick(i); return b; }));
  $('diff').onkeydown = e => { const d = ({ ArrowRight: 1, ArrowLeft: -1 } as Record<string, number | undefined>)[e.key]; if (d) { e.preventDefault(); pick((choice() + d + LEVELS.length) % LEVELS.length); } };
  $('diff').hidden = $('rank').hidden = false; paint();
}
export const showMix = () => { $('mix').hidden = false; };
export const mapShown = () => !$('over').hidden && !$('map').hidden;
export function showMap(stops: Stop[], pick: Pick, back: () => void, redraw: () => void, gallery: () => void, shop: () => void, light: number, rush: false | (() => void), gift: false | (() => void)) {
  panel('World map', '', [], ['Back', back, 'back'], ['Gallery', gallery, 'gallery'], [`Shop Marigolds ${num(purse())}`, shop, 'shop']); $('fourth').append(marigolds(purse()));
  $('sub').hidden = $('privacy').hidden = $('about').hidden = true; clearHud();
  $('more').hidden = false; sign($('bBadges'), 'badges', `Badges ${badges.length} of ${BADGES.length}`); $('bBadges').onclick = openBadges;
  $('bRush').hidden = !rush; sign($('bRush'), 'rush', 'Boss rush'); $('bRush').onclick = rush as () => void; $('bGift').hidden = !gift; sign($('bGift'), 'gift', 'Daily gift'); $('bGift').onclick = gift as () => void;
  showFund(); $('over').classList.add('atlas'); $('map').hidden = false;
  showDiff(redraw); drawMap(stops, pick, light);
}
export function closePanel(free?: boolean) {                // free: may leave practice at any time
  $('over').hidden = true; $('hud').hidden = false;
  $('hud').classList.toggle('practice', !!game.level.data.practice); $('ready').hidden = !free; far = 0; $('bC').hidden = !has('charge'); $('bD').hidden = !has('dive');
}
let far = 0;                                     // how far the player got in practice
function bossBar() {
  const b = game.boss!, n = fighting(b) ? b.hp : 0;
  if (n === shown) return;
  shown = n; $('boss').hidden = !n;
  if (n) { $('bossName').textContent = game.level.data.boss!.name; $('bossHp').innerHTML = Array.from({ length: b.max }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join(''); $('bossHp').setAttribute('aria-label', `${n} of ${b.max} hits left`); }
}
export function updateUi() {
  $('boost').hidden = !(game.mode === 'play' && game.lostTo && !game.job && game.boss?.s === 'wait' && adsOn());
  if (game.mode === 'win' && tip) { tip = ''; $('tip').classList.remove('on'); }
  if (game.mode !== 'play') return;
  bossBar();
  const j = game.job, left = j?.kind === 'delivery' ? Math.max(0, timeLeft(j)) : 0;
  $('time').textContent = fmt(left ? Math.ceil(left) : game.time); $('time').classList.toggle('late', left > 0 && left < 10);
  const a = game.p.x / T, q = game.level.data.tips.find(v => a >= v[0] && a < v[1]), b = game.boss, n = fighting(b) ? (b.hp === b.max ? game.level.data.boss!.tip : '') : q ? q[2] : '', { teach } = game.level.data;
  far = Math.max(far, a); for (const id of ['bJ', 'bH']) $(id).classList.toggle('later', far < (teach?.[id as 'bJ'] ?? -99));   // practice brings in one button at a time
  if (n === tip) return;
  tip = n; if (n) $('tip').replaceChildren(...rich(n));
  const lit = buttonsIn(n); for (const id of ['bR', 'bJ', 'bH', 'bC', 'bD']) $(id).classList.toggle('hint', lit.includes(id));
  $('tip').classList.toggle('on', !!n);
}
