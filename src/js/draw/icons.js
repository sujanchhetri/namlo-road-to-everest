// Small pictures for the story panels, the HUD and the world map.
import { paintFlag, FLAG_RATIO } from './flag.js';
const svg = (inner, label) => `<svg viewBox="0 0 48 48" role="img" aria-label="${label}">${inner}</svg>`;
const gold = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffb21e"/><circle cx="${x}" cy="${y}" r="${r * .5}" fill="#e8730c"/>`;
const spot = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="2.3" ry="1.8" fill="none" stroke="#5a5468" stroke-width="1.5"/>`;
const PICTURES = {
  doko: svg(`<path d="M12 20C10 8 20 4 24 4s14 4 12 16" fill="none" stroke="#e8d3a0" stroke-width="3.4" stroke-linecap="round"/><path d="M8 19h32l-7 25H15z" fill="#8f5c22"/><path d="M10 26h28M12 32h24M13.5 38h21M17 20l3 24M24 20v24M31 20l-3 24" stroke="#d9a04c" stroke-width="2"/><path d="M7 19h34" stroke="#e6b566" stroke-width="3.6" stroke-linecap="round"/>`, 'Hajurba\'s namlo and doko'),
  khada: svg('<path d="M10 6c4 9 24 9 28 0l3 4c-5 12-29 12-34 0z" fill="#fffaf0"/><path d="M9 9l7 5-2 25-8-1zM39 9l-7 5 2 25 8-1z" fill="#fffaf0"/><path d="M12 14l-2 24M36 14l2 24M14 12c5 4 15 4 20 0" stroke="#d8d2e4" stroke-width="1.5" fill="none"/><path d="M7 38l-1 6M9.5 38.500l-.5 6M12 39v6M36 39v6M38.5 38.500l.5 6M41 38l1 6" stroke="#fffaf0" stroke-width="1.5"/>', 'A white khada scarf'),
  purse: svg(`<path d="M17 15c-9 6-12 14-11 21 1 6 6 8 18 8s17-2 18-8c1-7-2-15-11-21z" fill="#a8323a"/><path d="M15 5l5 9h8l5-9-5 2-4-3-4 3z" fill="#c8485a"/><rect x="15" y="12.5" width="18" height="4.5" rx="2" fill="#ffb21e"/><circle cx="24" cy="30" r="8" fill="#ffd766" stroke="#e8a21a" stroke-width="2"/><text x="24" y="34" text-anchor="middle" font-family="Mukta,sans-serif" font-weight="700" font-size="11" fill="#8c1a34">Rs</text>`, 'A purse of rupees'),
  leap: svg(`<path d="M24 3l11 12h-7v7h-8v-7h-7z" fill="#ffb21e"/><path d="M24 20l9 10h-6v5h-6v-5h-6z" fill="#e8730c"/><ellipse cx="24" cy="42" rx="14" ry="3.5" fill="#fff3dc" opacity=".55"/>`, 'Monkey leap'),
  charge: svg('<path d="M20 42c-3-9-1-15 5-20C31 17 35 11 35 3c8 11 9 27 1 39z" fill="#d9d2cc"/><path d="M35 3c3 12 1 22-6 27-4 3-5 8-4 12h11C44 30 43 14 35 3z" fill="#a49aa4"/><path d="M3 18h12M6 27h9M2 36h14" stroke="#ffb21e" stroke-width="4" stroke-linecap="round"/>', 'Rhino charge'),
  mask: svg(`<path d="M9 12C14 2 34 2 39 12l1 12c0 12-8 20-16 20S8 36 8 24z" fill="#c8283c"/><path d="M8 13c4-3 8-9 16-9s12 6 16 9l-4-10-5 2-7-4-7 4-5-2z" fill="#2c1620"/><circle cx="24" cy="12" r="2.6" fill="#ffb21e"/><ellipse cx="16" cy="21" rx="5.5" ry="5" fill="#fff"/><ellipse cx="32" cy="21" rx="5.5" ry="5" fill="#fff"/><circle cx="17" cy="21.5" r="2.4" fill="#2c1620"/><circle cx="31" cy="21.5" r="2.4" fill="#2c1620"/><path d="M10 14l11 3M38 14l-11 3" stroke="#ffb21e" stroke-width="2.6"/><path d="M14 32h20c0 5-5 7-10 7s-10-2-10-7z" fill="#2c1620"/><path d="M15 32l2.5 5 2.5-5zM33 32l-2.5 5-2.5-5z" fill="#fff"/>`, 'Lakhey\'s mask'),
  coat: svg(`<path d="M16 6h16l12 14-6 6-4-4 3 22H11l3-22-4 4-6-6z" fill="#e9e6ee"/><path d="M15 6h18l-4 8H19z" fill="#fff"/><path d="M24 14v30" stroke="#b9b3c6" stroke-width="2"/><path d="M12.5 33h23" stroke="#c8283c" stroke-width="3.6"/>${[[10, 18], [18, 21], [30, 21], [38, 18], [18, 28], [30, 28], [17, 39], [31, 39]].map(p => spot(...p)).join('')}`, 'Snow leopard coat'),
  marigold: svg(gold(24, 24, 18), 'Marigold'),
};
export function picture(name) {
  if (name === 'flag') { const c = document.createElement('canvas'); c.width = 240; c.height = Math.ceil(240 * FLAG_RATIO); paintFlag(c.getContext('2d'), 240); c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'The flag of Nepal'); return c; }
  const t = document.createElement('template'); t.innerHTML = PICTURES[name]; return t.content.firstChild;
}
