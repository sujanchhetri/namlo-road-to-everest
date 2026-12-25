// The buttons as pictures. Text names one as {jump}: on a touch screen that shows its picture, on a keyboard its key.
import { coarse } from './config.js';
const line = d => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>`;
const svg = inner => `<svg viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;
export const ICONS = {
  left: svg('<path d="M17 3v18L4 12z" fill="currentColor"/>'),
  right: svg('<path d="M7 3v18l13-9z" fill="currentColor"/>'),
  jump: svg(line('M12 21V4M4.500 11.500 12 4l7.500 7.500')),
  hook: svg('<circle cx="14" cy="4.300" r="2.500" fill="none" stroke="currentColor" stroke-width="2.200"/>' + line('M14 7.500V15a5 5 0 0 1-10 0v-2.500M4 12.500l3.200 2.300')),
  charge: svg('<path d="M9 20c0-8 4-13.500 13-17-.5 8-2 13-5.500 17z" fill="currentColor"/>' + line('M2 9h6M1.800 14h4.600M2 19h3')),
  dive: svg(line('M12 2.500V14M5.500 8.500 12 15l6.500-6.500M4 20.500h16')),
};
const KEYS = { left: '←', right: '→', jump: 'Space', hook: 'X', charge: 'C', dive: 'S' };
const PAD = { bL: 'left', bR: 'right', bJ: 'jump', bH: 'hook', bC: 'charge', bD: 'dive' };
export function drawPad() { for (const [id, k] of Object.entries(PAD)) document.getElementById(id).innerHTML = ICONS[k]; }

// Tips say "hold Hook" or "Charge!" in plain words. This puts the button next to them.
const named = s => s.replace(/\b(hold|press|tap) (Jump|Hook|Charge|Dive)\b/gi, (_, a, b) => `${a} {${b.toLowerCase()}}`)
  .replace(/\b(Charge|Dive)(!| through| straight)/g, (_, a, b) => `${a} {${a.toLowerCase()}}${b === '!' ? '' : b}`);
export function rich(text) {                     // nodes for the page. {X} is drawn as a key
  return named(text).split(/(\{.+?\})/).filter(Boolean).map(s => {
    if (s[0] !== '{') return document.createTextNode(s);
    const k = s.slice(1, -1), b = document.createElement('kbd');
    if (coarse && ICONS[k]) { b.className = 'key ' + k; b.innerHTML = ICONS[k]; b.setAttribute('role', 'img'); b.setAttribute('aria-label', k); } else b.textContent = KEYS[k] ?? k;
    return b;
  });
}
export const buttonsIn = text => { const all = named(text); return Object.entries(PAD).filter(([, k]) => all.includes(`{${k}}`)).map(([id]) => id); };   // the buttons to light up for a tip
