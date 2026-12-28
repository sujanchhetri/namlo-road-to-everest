// A short tour of the buttons that are pictures: a light on each one in turn, and what it does. Each part is shown once, the first time its screen opens.
import { begun, once, wasSeen } from './save.ts';
type Stop = [target: string, text: string | (() => string)];
const $ = (i: string) => document.getElementById(i)!;
const PARTS: Record<'title' | 'map' | 'hud', Stop[]> = {
  title: [
    ['#diff', 'How hard should it be? You can change this at any time.'],
    ['#alt', 'World map. Every place on the road, with the shop, your badges and the gallery.'],
    ['#third', 'How to play. Come back here to practise the moves.'],
    ['#go', () => (begun() ? 'Carry on with your climb from here.' : 'Ready? Tap here to start the game.')],
  ],
  map: [
    ['#map .next .stop', 'The next place on your road. Tap it to see its stages.'],
    ['#fund', 'Your Everest fund. Jobs and marigolds fill it up.'],
    ['#fourth', 'Village shop. Spend your marigolds here.'],
    ['#third', 'Gallery. Real places in Nepal, which open up as you go.'],
    ['#bBadges', 'Badges. See what you have earned, and what is left.'],
    ['#bRush', 'Boss rush. Every boss again, one after another.'],
    ['#bGift', 'Daily gift. Free marigolds, once a day.'],
    ['#alt', 'Back to the title.'],
  ],
  hud: [
    ['#snd', 'Sound on or off.'],
    ['#pause', 'Pause. Take a rest, or set the music and effects volume.'],
  ],
};
let stops: Stop[] = [], id = '', at = 0, timer = 0, after: (() => void) | undefined;
const target = () => document.querySelector<HTMLElement>(stops[at][0]);
export const touring = () => stops.length > 0;
function place() {                               // follows its button when the screen turns or the page moves
  const el = target(); if (!el) return;
  const r = el.getBoundingClientRect(), pad = 7, note = $('note'), W = innerWidth, H = innerHeight, w = note.offsetWidth, h = note.offsetHeight, below = r.bottom + pad + 14;
  Object.assign($('spot').style, { left: `${r.left - pad}px`, top: `${r.top - pad}px`, width: `${r.width + pad * 2}px`, height: `${r.height + pad * 2}px` });
  const above = r.top - pad - 14 - h, beside = below + h > H - 8 && above < 8;          // no room over or under it on a very low screen
  const y = beside ? r.top + r.height / 2 - h / 2 : below + h < H - 8 ? below : above, x = !beside ? r.left + r.width / 2 - w / 2 : r.right + pad + 14 + w < W ? r.right + pad + 14 : r.left - pad - 14 - w;
  Object.assign(note.style, { left: `${Math.max(10, Math.min(W - w - 10, x))}px`, top: `${Math.max(8, Math.min(H - h - 8, y))}px` });
}
const look = (el: Element | null) => el?.scrollIntoView({ block: 'center', behavior: 'instant' });
function show() {
  const text = stops[at][1], end = at === stops.length - 1;
  if (!target()?.closest('#acts')) look(target());      // those stay on screen by themselves
  $('noteText').textContent = typeof text === 'string' ? text : text(); $('noteNext').textContent = end ? 'Got it' : `Next ${at + 1}/${stops.length}`; $('noteSkip').hidden = end;
  place(); $('noteNext').focus({ preventScroll: true });
}
export function endTour() {
  if (!touring()) return;
  const done = after; once(id); stops = []; after = undefined; clearInterval(timer);             // seen only now, so that a tour cut short by closing the game comes back
  $('tour').hidden = true; $('app').inert = false; look(document.querySelector('.atlas #map .next .stop')); done?.();
}
function next() { if (++at < stops.length) show(); else endTour(); }
export function tour(part: keyof typeof PARTS, done?: () => void) {       // false when it has been shown before
  if (touring()) return false;
  const seen = PARTS[part].filter(([q]) => document.querySelector(q)?.getClientRects().length);
  if (!seen.length || wasSeen('tour:' + part)) return false;
  stops = seen; id = 'tour:' + part; at = 0; after = done; $('app').inert = true; $('tour').hidden = false;
  $('noteNext').onclick = next; $('noteSkip').onclick = endTour;
  $('spot').onclick = () => { const b = target(); if (part === 'title' && b?.id === 'go') { endTour(); b.click(); } else next(); };   // the light on Start is Start
  timer = window.setInterval(place, 150); show(); return true;
}
