// The buttons as pictures. Text names one as {jump}: on a touch screen that shows its picture, on a keyboard its key.
import { coarse } from './config.ts';
const line = (d: string) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>`;
const svg = (inner: string) => `<svg viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;
type Move = keyof typeof ICONS;
export const ICONS = {
  left: svg('<path d="M17 3v18L4 12z" fill="currentColor"/>'),
  right: svg('<path d="M7 3v18l13-9z" fill="currentColor"/>'),
  jump: svg(line('M12 21V4M4.500 11.500 12 4l7.500 7.500')),
  hook: svg('<circle cx="14" cy="4.300" r="2.500" fill="none" stroke="currentColor" stroke-width="2.200"/>' + line('M14 7.500V15a5 5 0 0 1-10 0v-2.500M4 12.500l3.200 2.300')),
  charge: svg('<path d="M9 20c0-8 4-13.500 13-17-.5 8-2 13-5.500 17z" fill="currentColor"/>' + line('M2 9h6M1.800 14h4.600M2 19h3')),
  dive: svg(line('M12 2.500V14M5.500 8.500 12 15l6.500-6.500M4 20.500h16')),
};
// Buttons on the title and the map that are a picture and not a word.
const pin = 'M12 21.500s-7-6.300-7-12a7 7 0 0 1 14 0c0 5.700-7 12-7 12z';
export type Sign = keyof typeof SIGNS;
export const SIGNS = {
  back: svg(line('M20 12H5M11 5.500 4.500 12l6.500 6.500')),
  map: svg(line(pin) + '<circle cx="12" cy="9.500" r="2.600" fill="currentColor"/>'),
  help: svg(line('M7.500 8.500a4.500 4.500 0 1 1 6.700 4c-1.500.900-2.200 1.700-2.200 3.300') + '<circle cx="12" cy="20.300" r="1.900" fill="currentColor"/>'),
  quit: svg(line('M12 3v9M6.600 6.500a8 8 0 1 0 10.800 0')),
  gallery: svg(line('M3 5h18v14H3zM4 17.500l5-6 4 4.500 2.500-2.500 5 4.500') + '<circle cx="16" cy="9" r="1.700" fill="currentColor"/>'),
  shop: svg(line('M5 8.500h14l1 12H4zM8.500 11V7a3.500 3.500 0 0 1 7 0v4')),
  badges: svg(line('M8.500 14 7 21.500l5-2.700 5 2.700-1.500-7.500') + '<circle cx="12" cy="8.700" r="6" fill="none" stroke="currentColor" stroke-width="2.900"/>'),
  rush: svg(line('M4 4l13 13M20 4 7 17M13.500 19.500l5.500-5.500M10.500 19.500 5 14M17.500 17.500l3 3M6.500 17.500l-3 3')),
  gift: svg(line('M4 11.500h16V21H4zM3 7.500h18v4H3zM12 7.500V21M12 7.500C9 7.500 6.800 6 7.300 4.200 8 2 11.500 3 12 7.500c.500-4.500 4-5.500 4.700-3.300.500 1.800-1.700 3.300-4.700 3.300')),
};
export function sign(b: HTMLElement, name: Sign, text: string) { b.classList.add('ic'); b.innerHTML = SIGNS[name]; b.title = text; b.setAttribute('aria-label', text); }
const KEYS: Record<string, string | undefined> = { left: '←', right: '→', jump: 'Space', hook: 'X', charge: 'C', dive: 'S' };
const PAD: Record<string, Move> = { bL: 'left', bR: 'right', bJ: 'jump', bH: 'hook', bC: 'charge', bD: 'dive' };
export function drawPad() { for (const [id, k] of Object.entries(PAD)) document.getElementById(id)!.innerHTML = ICONS[k]; }

// Tips say "hold Hook" or "Charge!" in plain words. This puts the button next to them.
const named = (s: string) => s.replace(/\b(hold|press|tap) (Jump|Hook|Charge|Dive)\b/gi, (_, a, b) => `${a} {${b.toLowerCase()}}`)
  .replace(/\b(Charge|Dive)(!| through| straight)/g, (_, a, b) => `${a} {${a.toLowerCase()}}${b === '!' ? '' : b}`);
export function rich(text: string) {                     // nodes for the page. {X} is drawn as a key
  return named(text).split(/(\{.+?\})/).filter(Boolean).map((s): Node => {
    if (s[0] !== '{') return document.createTextNode(s);
    const k = s.slice(1, -1) as Move, b = document.createElement('kbd');
    if (coarse && ICONS[k]) { b.className = 'key ' + k; b.innerHTML = ICONS[k]; b.setAttribute('role', 'img'); b.setAttribute('aria-label', k); } else b.textContent = KEYS[k] ?? k;
    return b;
  });
}
export const buttonsIn = (text: string) => { const all = named(text); return Object.entries(PAD).filter(([, k]) => all.includes(`{${k}}`)).map(([id]) => id); };   // the buttons to light up for a tip
