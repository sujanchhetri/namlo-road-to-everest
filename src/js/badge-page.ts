// The badges: a page over the world map.
import { BADGES, need } from './badges.ts';
import { badges } from './save.ts';
import { el } from './map.ts';
import { num } from './text.ts';
import { medal } from './draw/medals.ts';
const $ = (i: string) => document.getElementById(i)!;
export const badgesShown = () => !$('badges').hidden;
export function closeBadges() { $('badges').hidden = true; $('bBadges').focus({ preventScroll: true }); }
export function openBadges() {
  const top = el('header'), back = el('button', '', 'Back'), list = el('ul'); back.onclick = closeBadges;
  top.append(back, el('h1', '', 'Badges'), el('span', 'count', `${badges.length} of ${BADGES.length}`));
  for (const b of BADGES) {
    const yes = badges.includes(b.id), li = el('li', yes ? 'won' : ''), all = need(b), text = el('div'), now = Math.min(all, b.now());
    text.append(el('b', '', b.name), el('span', '', b.about));
    if (!yes && all > 1) { const track = el('i', 'track'), bar = el('i'); bar.style.width = `${now / all * 100}%`; track.append(bar); const row = el('small'); row.append(track, `${num(now)}/${num(all)}`); text.append(row); }
    li.append(medal(b.id), text); list.append(li);
  }
  $('badges').replaceChildren(top, list); $('badges').hidden = false; $('badges').scrollTop = 0; back.focus();
}
