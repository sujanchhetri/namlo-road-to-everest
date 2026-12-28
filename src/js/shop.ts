// The village shop: a page over the world map. The porter tries on whatever is picked.
import type { Ware } from './wares.ts';
import { WARES, owns, purse, wearing, buy, put } from './wares.ts';
import { el, marigolds } from './map.ts';
import { num } from './text.ts';
import { check } from './badges.ts';
import { GIFT, NONE, giftsLeft, watchForGift } from './ads.ts';
import { sfx } from './audio.ts';
import { portrait, counter, gear } from './draw/portrait.ts';
const $ = (i: string) => document.getElementById(i)!, KINDS = [['topi', 'Topis and hats'], ['suit', 'Daura suruwal'], ['feet', 'Shoes made in Nepal'], ['scarf', 'Scarves and capes'], ['trail', 'Trails'], ['doko', 'Dokos'], ['gear', 'Useful things']], WORN = ['topi', 'suit', 'feet', 'doko', 'scarf', 'trail'];
let picked: string | null = null, close: (() => void) | null = null;

export const shopShown = () => !$('shop').hidden;
export function closeShop() { $('shop').hidden = true; picked = null; close?.(); }
const looks = () => { const w = WARES.find(q => q.id === picked); return Object.fromEntries(WORN.map(k => [k, w?.kind === k ? w.id : wearing(k)])); };
function price(w: Ware) {
  if (w.kind !== 'gear' && wearing(w.kind) === w.id) return el('small', 'on', 'Wearing');
  if (owns(w.id)) return el('small', 'have', w.kind === 'gear' ? 'Yours' : 'Yours, tap to wear');
  const s = el('small'); s.append(marigolds(w.price)); return s;
}
function talk() {                                // the line under the counter, with the button
  const w = WARES.find(q => q.id === picked), bar = $('shop').querySelector('.talk')!, b = el('button', 'main'), text = el('p');
  if (!w) { text.textContent = 'Namaste! Have a look round. What you buy here never comes out of your Everest fund.'; bar.replaceChildren(text); return; }
  const lack = w.price - purse(); text.append(el('b', '', w.name), ` ${w.about}`);
  if (owns(w.id)) return bar.replaceChildren(text);
  b.append('Buy for '); b.append(marigolds(w.price)); b.disabled = lack > 0; b.onclick = () => { if (buy(w.id)) { sfx('win'); paint(); check(); $('shop').querySelector<HTMLElement>(`[data-id=${w.id}]`)!.focus({ preventScroll: true }); } };
  bar.replaceChildren(text, b); if (lack > 0) text.append(` You need ${num(lack)} more. Better counts in any stage add to your purse.`);
}
function paint() {
  $('shop').querySelector('.purse')!.replaceChildren(marigolds(purse()));
  const ad = $('shop').querySelector<HTMLElement>('.ad'); if (ad) ad.hidden = !giftsLeft();
  for (const c of $('shop').querySelectorAll<HTMLElement>('.ware')) {
    const w = WARES.find(q => q.id === c.dataset.id)!; c.classList.toggle('picked', picked === w.id); c.querySelector('small')!.replaceWith(price(w));
  }
  talk();
}
function choose(w: Ware) { picked = w.id; if (owns(w.id) && w.kind !== 'gear' && wearing(w.kind) !== w.id) { put(w.id); sfx('camp'); } else sfx('hook'); paint(); }
async function gift(e: MouseEvent) {                         // an ad, only when asked for, pays a few marigolds
  const b = e.currentTarget as HTMLButtonElement, bar = $('shop').querySelector('.talk')!; b.disabled = true;
  const paid = await watchForGift(); b.disabled = false; if ($('shop').hidden) return;
  if (paid) sfx('win'); picked = null; paint();
  bar.replaceChildren(el('p', '', paid ? `Thank you! ${GIFT} marigolds for your purse.${giftsLeft() ? '' : ' That is all for today.'}` : NONE));
}
export function openShop(then: () => void) {
  close = then; const top = el('header'), back = el('button', '', 'Back'), scene = el('canvas', 'scene'), bar = el('div', 'talk'), body = el('div', 'shelves');
  back.onclick = closeShop; top.append(back, el('h1', '', 'Village shop'));
  top.append(el('span', 'purse')); bar.setAttribute('role', 'status');
  for (const [kind, title] of KINDS) {
    const grid = el('div', 'wares');
    for (const w of WARES.filter(q => q.kind === kind)) {
      const b = el('button', 'ware'), c = el('canvas'); b.dataset.id = w.id; b.classList.toggle('dusk', kind === 'trail'); c.width = c.height = 168; if (kind === 'gear') gear(c, w.id); else portrait(c, kind, w.id);
      b.append(c, el('span', '', w.name), el('small')); b.onclick = () => choose(w); grid.append(b);
    }
    body.append(el('h2', '', title), grid);
  }
  const front = el('div', 'front'); front.append(scene, bar);
  if (giftsLeft()) { const ad = el('button', 'ad', 'Watch an ad '); ad.append(marigolds(`+${GIFT}` as unknown as number)); ad.onclick = gift; front.append(ad); } $('shop').replaceChildren(top, front, body); $('shop').hidden = false; paint(); back.focus();
  const tick = () => { if (!scene.isConnected || $('shop').hidden) return; counter(scene, looks()); requestAnimationFrame(tick); }; tick();
}
