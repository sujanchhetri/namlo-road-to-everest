// The daily gift: a few marigolds once a day, or more of them for watching an ad where there are ads.
import { read, write } from './store.ts';
import { extra, keep } from './save.ts';
import { adsOn, watchAd, NONE } from './ads.ts';
import { el, marigolds } from './map.ts';
import { sfx } from './audio.ts';
const KEY = 'namlo.gift', FREE = 10, WITH_AD = 30, $ = (i: string) => document.getElementById(i)!, today = () => new Date().toDateString();
export const giftReady = () => read(KEY) !== today();
export function take(n: number) { if (!giftReady()) return false; write(KEY, today()); extra.gift = (extra.gift ?? 0) + n; keep(); return true; }
export function openGift(done: () => void) {                 // on the same sheet as the stages. done: runs once it has been taken
  const box = el('div', 'gift'), text = el('p', '', 'Hajurba has put something in your doko for the road.'), free = el('button', 'job', 'Take '), row = el('div', 'jobs'), close = el('button', 'shut', 'Not now');
  const got = (n: number) => { if (!take(n)) return; sfx('win'); $('sheet').hidden = true; done(); };
  free.append(marigolds(FREE)); free.onclick = () => got(FREE); row.append(free);
  if (adsOn()) { const ad = el('button', 'job', 'Watch an ad '); ad.append(marigolds(WITH_AD)); ad.onclick = async () => { if (await watchAd()) got(WITH_AD); else text.textContent = NONE; }; row.append(ad); }
  close.onclick = () => { $('sheet').hidden = true; $('bGift').focus({ preventScroll: true }); };
  box.append(el('h2', '', 'Daily gift'), text, row, close); $('sheet').replaceChildren(box); $('sheet').hidden = false; $('sheet').onclick = e => { if (e.target === $('sheet')) (close.onclick as () => void)(); }; free.focus();
}
