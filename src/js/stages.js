// The three stages of a world, on a sheet over the map.
import { goldIn } from './world.js';
import { el, fmt, marigolds } from './map.js';
const $ = i => document.getElementById(i);
let back = null;

export const sheetShown = () => !$('sheet').hidden;
export function closeSheet() { $('sheet').hidden = true; back?.focus({ preventScroll: true }); }
export function sheet(world, pick, from) {       // pick(k): plays stage k
  back = from;
  const box = el('div'), list = el('ol'), close = el('button', 'shut', 'Back'); close.onclick = closeSheet;
  world.stages.forEach((s, k) => {
    const li = el('li'), b = el('button', 'stage'), text = el('span', 'about'), small = el('small');
    if (s.best) small.append(el('i', '', `Best ${fmt(s.best)}`));
    if (s.done) small.append(marigolds(s.gold ?? 0, goldIn(s.data)));
    if (s.camp) small.append(el('i', '', `Checkpoint ${s.camp} of ${s.data.camps.length - 1}`));
    if (!s.open) small.append(`Finish ${world.stages[k - 1].name}`);
    text.append(el('b', '', s.name), el('span', '', s.about), small);
    b.append(el('span', 'num', k + 1), text); b.disabled = !s.open; b.className = ['stage', s.done && 'won', s.next && s.open && 'now'].filter(Boolean).join(' ');
    b.onclick = () => { $('sheet').hidden = true; pick(k); };
    li.append(b); list.append(li);
  });
  box.append(el('h2', '', world.name), list, close); $('sheet').replaceChildren(box); $('sheet').hidden = false;
  $('sheet').onclick = e => { if (e.target === $('sheet')) closeSheet(); };
  (list.querySelector('.now') ?? list.querySelector('.stage')).focus({ preventScroll: true });
}
