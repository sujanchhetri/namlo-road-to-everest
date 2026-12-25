// The village shop: a page over the world map. The porter tries on whatever is picked.
import { WARES, owns, purse, wearing, buy, put } from './wares.js';
import { el, marigolds } from './map.js';
import { t } from './lang.js';
import { check } from './badges.js';
import { sfx } from './audio.js';
import { portrait, counter, gear } from './draw/portrait.js';
const $ = i => document.getElementById(i), KINDS = [['topi', 'Topis'], ['doko', 'Dokos'], ['gear', 'Useful things']];
let picked = null, close = null;

export const shopShown = () => !$('shop').hidden;
export function closeShop() { $('shop').hidden = true; picked = null; close?.(); }
const looks = () => { const w = WARES.find(q => q.id === picked); return { topi: w?.kind === 'topi' ? w.id : wearing('topi'), doko: w?.kind === 'doko' ? w.id : wearing('doko') }; };
function price(w) {
  if (w.kind !== 'gear' && wearing(w.kind) === w.id) return el('small', 'on', 'Wearing');
  if (owns(w.id)) return el('small', 'have', w.kind === 'gear' ? 'Yours' : 'Yours, tap to wear');
  const s = el('small'); s.append(marigolds(w.price)); return s;
}
function talk() {                                // the line under the counter, with the button
  const w = WARES.find(q => q.id === picked), bar = $('shop').querySelector('.talk'), b = el('button', 'main'), text = el('p');
  if (!w) { text.textContent = t('Namaste! Have a look round. What you buy here never comes out of your Everest fund.'); bar.replaceChildren(text); return; }
  const lack = w.price - purse(); text.append(el('b', '', w.name), ` ${t(w.about)}`);
  if (owns(w.id)) return bar.replaceChildren(text);
  b.append(t('Buy for') + ' '); b.append(marigolds(w.price)); b.disabled = lack > 0; b.onclick = () => { if (buy(w.id)) { sfx('win'); paint(); check(); $('shop').querySelector(`[data-id=${w.id}]`).focus({ preventScroll: true }); } };
  bar.replaceChildren(text, b); if (lack > 0) text.append(' ' + t('You need [n] more. Better counts in any stage add to your purse.', { n: lack }));
}
function paint() {
  $('shop').querySelector('.purse').replaceChildren(marigolds(purse()));
  for (const c of $('shop').querySelectorAll('.ware')) {
    const w = WARES.find(q => q.id === c.dataset.id); c.classList.toggle('picked', picked === w.id); c.querySelector('small').replaceWith(price(w));
  }
  talk();
}
function choose(w) { picked = w.id; if (owns(w.id) && w.kind !== 'gear' && wearing(w.kind) !== w.id) { put(w.id); sfx('camp'); } else sfx('hook'); paint(); }
export function openShop(then) {
  close = then; const top = el('header'), back = el('button', '', 'Back'), scene = el('canvas', 'scene'), bar = el('div', 'talk'), body = el('div', 'shelves');
  back.onclick = closeShop; top.append(back, el('h1', '', 'Village shop'), el('span', 'purse')); bar.setAttribute('role', 'status');
  for (const [kind, title] of KINDS) {
    const grid = el('div', 'wares');
    for (const w of WARES.filter(q => q.kind === kind)) {
      const b = el('button', 'ware'), c = el('canvas'); b.dataset.id = w.id; c.width = c.height = 168; if (kind === 'gear') gear(c, w.id); else portrait(c, kind, w.id);
      b.append(c, el('span', '', w.name), el('small')); b.onclick = () => choose(w); grid.append(b);
    }
    body.append(el('h2', '', title), grid);
  }
  const front = el('div', 'front'); front.append(scene, bar); $('shop').replaceChildren(top, front, body); $('shop').hidden = false; paint(); back.focus();
  const tick = () => { if (!scene.isConnected || $('shop').hidden) return; counter(scene, looks()); requestAnimationFrame(tick); }; tick();
}
