// The badges as round medals. Each picture is drawn on a 48 by 48 square.
const NS = 'http://www.w3.org/2000/svg', C = '#fff3dc', D = '#3a1030', M = '#ffb21e', O = '#e8730c', R = '#c8283c', G = '#5f9a4a', B = '#2a4fa8', W = '#8f5c22';
const flower = (x: number, y: number, r: number) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${O}"/><circle cx="${x}" cy="${y}" r="${r * .62}" fill="${M}"/>`;
const peak = `<path d="M6 38L20 14l6 9 4-6 12 21z" fill="#8fb4d8"/><path d="M20 14l-6 10 5-2 3 4 4-3z" fill="#fff"/>`;
const doko = (x = 0, y = 0) => `<g transform="translate(${x} ${y})"><path d="M14 20C13 10 20 8 24 8s11 2 10 12" fill="none" stroke="${C}" stroke-width="3"/><path d="M12 19h24l-5 20H17z" fill="${W}"/><path d="M13 25h22M15 31h18M20 20l2 19M28 20l-2 19" stroke="#e0ad5e" stroke-width="2"/><path d="M11 19h26" stroke="#e6b566" stroke-width="3.4" stroke-linecap="round"/></g>`;
const heart = (x: number, y: number, k: number, c: string) => `<path transform="translate(${x} ${y}) scale(${k})" d="M12 21C3 14 1 10 3 6c2-4 7-3 9 0 2-3 7-4 9 0 2 4 0 8-9 15z" fill="${c}"/>`;
const foot = (x: number, y: number) => `<g transform="translate(${x} ${y})" fill="${C}"><ellipse cx="6" cy="13" rx="4.6" ry="7.5"/><circle cx="2.500" cy="3.500" r="1.700"/><circle cx="6" cy="2.400" r="1.900"/><circle cx="9.600" cy="3.700" r="1.600"/></g>`;
const PICTURES: Record<string, string> = {
  first: doko(),
  half: `<path d="M8 38h32M24 38V15" stroke="${W}" stroke-width="4" stroke-linecap="round"/><path d="M11 13h22l6 5-6 5H11z" fill="${C}"/><path d="M16 18h14" stroke="${R}" stroke-width="3" stroke-linecap="round"/>`,
  summit: `${peak}<path d="M20 15V4" stroke="${D}" stroke-width="2"/><path d="M21 4l9 4-6 1 7 4H21z" fill="${R}"/>`,
  every: `<path d="M9 39c12-2 2-11 14-12s4-11 16-12" fill="none" stroke="${C}" stroke-width="4" stroke-dasharray="1 7" stroke-linecap="round"/><circle cx="9" cy="39" r="4" fill="${M}"/><path d="M39 17V7l-8 3 8 3" fill="${R}" stroke="${R}" stroke-width="2"/>`,
  hard: `<path d="M9 16c-4-1-6-6-3-10 1 5 5 6 9 6M39 16c4-1 6-6 3-10-1 5-5 6-9 6" fill="${C}"/><path d="M13 12c6-5 16-5 22 0l2 13c-2 10-8 15-13 15S13 35 11 25z" fill="#4a3428"/><path d="M15 12c5 6 13 6 18 0-2-4-16-4-18 0z" fill="#8a6a50"/><circle cx="18" cy="23" r="2" fill="${C}"/><circle cx="30" cy="23" r="2" fill="${C}"/><ellipse cx="24" cy="34" rx="7" ry="4.500" fill="#c9a88a"/>`,
  hardtop: `${peak}<path d="M31 5l-8 13h6l-4 11 13-16h-7l5-8z" fill="${M}" stroke="${D}" stroke-width="1.500"/>`,
  sure: foot(9, 20) + foot(26, 8),
  untouched: `<path d="M24 6l15 5c0 16-5 25-15 31C14 36 9 27 9 11z" fill="${B}" stroke="${C}" stroke-width="2.500"/>${heart(14, 14, .84, '#ff5a6e')}`,
  garland: `<path d="M9 9c0 38 30 38 30 0" fill="none" stroke="${G}" stroke-width="2"/>${([[9, 9], [10.5, 19], [15, 28], [24, 33], [33, 28], [37.5, 19], [39, 9]] as const).map((p: readonly [number, number]) => flower(...p, 5)).join('')}`,
  maker: `<path d="M10 28h28l-5 13H15z" fill="${W}"/>${([[14, 25], [22, 22], [31, 23], [36, 27], [18, 17], [27, 15]] as const).map((p: readonly [number, number]) => flower(...p, 5.4)).join('')}`,
  petal: `${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cx="24" cy="13" rx="5.500" ry="9" fill="${a % 90 ? O : M}" transform="rotate(${a} 24 24)"/>`).join('')}<circle cx="24" cy="24" r="7" fill="${R}"/>`,
  path: `<path d="M8 40V22C8 8 40 8 40 22v18z" fill="#6b5a70"/><path d="M15 40V25c0-10 18-10 18 0v15z" fill="#1d0618"/><path d="M22 40c0-6 6-5 4-11" stroke="${M}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  paths: `<circle cx="24" cy="24" r="17" fill="${C}"/><path d="M24 10l5 14-5 14-5-14z" fill="${R}"/><path d="M19 24l5 14 5-14z" fill="${D}"/><circle cx="24" cy="24" r="2.500" fill="${M}"/>`,
  nepal: `<rect x="7" y="11" width="34" height="27" rx="3" fill="${C}"/><path d="M10 14h28v18H10z" fill="#7fb6dc"/><path d="M10 32l9-12 6 7 4-4 9 9z" fill="${G}"/><circle cx="32" cy="18.500" r="2.500" fill="${M}"/>`,
  buy: `<path d="M9 34c0-10 3-18 15-18s15 8 15 18z" fill="${R}"/><path d="M9 34h30v5H9z" fill="#8c1a34"/><path d="M13 30l4-8 4 8 4-8 4 8 4-8 3 8" fill="none" stroke="${M}" stroke-width="2.400"/>`,
  shelves: `<path d="M8 8v32M40 8v32M8 17h32M8 28h32M8 39h32" stroke="${W}" stroke-width="4" stroke-linecap="round"/><circle cx="17" cy="24" r="1.500" fill="${C}"/><path d="M27 36l8-4M27 32l8 4" stroke="${C}" stroke-width="1.200"/>`,
  ontime: `<circle cx="24" cy="26" r="15" fill="${C}"/><path d="M20 6h8M24 6v5" stroke="${C}" stroke-width="4" stroke-linecap="round"/><path d="M24 26V16M24 26l7 4" stroke="${R}" stroke-width="3.400" stroke-linecap="round"/>`,
  nobody: `${doko(0, 3)}<circle cx="18" cy="17" r="5" fill="#fff"/><circle cx="30" cy="17" r="5" fill="${O}"/><path d="M14 13l-1-5 5 3M34 13l1-5-5 3" fill="${C}"/><circle cx="17" cy="16" r="1.100" fill="${D}"/><circle cx="20" cy="16" r="1.100" fill="${D}"/><circle cx="29" cy="16" r="1.100" fill="${D}"/><circle cx="32" cy="16" r="1.100" fill="${D}"/>`,
  rush: `<path d="M9 13C14 3 34 3 39 13v11c0 11-7 19-15 19S9 35 9 24z" fill="${R}"/><path d="M9 14l7-9 8 5 8-5 7 9-15-4z" fill="${D}"/><circle cx="17" cy="22" r="5" fill="#fff"/><circle cx="31" cy="22" r="5" fill="#fff"/><circle cx="18" cy="22" r="2.200" fill="${D}"/><circle cx="30" cy="22" r="2.200" fill="${D}"/><path d="M15 32h18c-1 5-5 7-9 7s-8-2-9-7z" fill="${D}"/><path d="M16 32l2.500 4 2.500-4zM32 32l-2.500 4-2.500-4z" fill="#fff"/>`,
  champion: `<path d="M13 8h22v10c0 8-5 12-11 12s-11-4-11-12z" fill="${M}"/><path d="M13 11H7c0 8 3 11 8 12M35 11h6c0 8-3 11-8 12" fill="none" stroke="${M}" stroke-width="3"/><path d="M24 30v6M16 39h16" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M24 12l1.800 3.800 4 .5-3 2.800.8 4-3.600-2-3.600 2 .8-4-3-2.800 4-.5z" fill="${C}"/>`,
  swing: `<circle cx="24" cy="10" r="5" fill="none" stroke="${M}" stroke-width="3.500"/><path d="M24 15L14 32" stroke="${C}" stroke-width="2.600"/><circle cx="13" cy="33" r="4" fill="#c98a5a"/><path d="M13 37l-3 6M13 37l5 5" stroke="${R}" stroke-width="4" stroke-linecap="round"/><path d="M31 34c5-3 8-8 8-14" fill="none" stroke="${C}" stroke-width="2.400" stroke-dasharray="3 4" stroke-linecap="round"/>`,
  stomp: `${foot(18, 5)}<path d="M12 40c0-9 24-9 24 0z" fill="#8a6a50"/><circle cx="20" cy="37" r="1.500" fill="${D}"/><circle cx="28" cy="37" r="1.500" fill="${D}"/><path d="M8 28l5 3M40 28l-5 3" stroke="${M}" stroke-width="3" stroke-linecap="round"/>`,
  momo: `<path d="M5 34h38c-3 7-10 9-19 9S8 41 5 34z" fill="${B}"/>${([[14, 29], [34, 29], [24, 24]] as const).map(([x, y]) => `<path d="M${x - 9} ${y + 6}c0-10 4-11 9-14 5 3 9 4 9 14z" fill="${C}"/><path d="M${x} ${y - 7}l-3 8M${x} ${y - 7}l3 8M${x} ${y - 7}v7" stroke="#d8bf94" stroke-width="1.500"/>`).join('')}<path d="M18 11q3-3 0-6M29 11q3-3 0-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
  chiya: `<path d="M14 17h20l-3 24H17z" fill="#c9803e"/><path d="M13 14h22l-1 7H14z" fill="#fff" opacity=".55"/><path d="M14 17h20l-3 24H17z" fill="none" stroke="${C}" stroke-width="2"/><path d="M19 11q3-3 0-6M28 11q3-3 0-6" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>`,
};
const EDGE = Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2; return `<circle cx="${(36 + Math.cos(a) * 29).toFixed(1)}" cy="${(36 + Math.sin(a) * 29).toFixed(1)}" r="6.500"/>`; }).join('');
export function medal(id: string) {
  const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 72 72'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'medal');
  s.innerHTML = `<g class="edge">${EDGE}</g><circle class="face" cx="36" cy="36" r="28"/><g transform="translate(14 14) scale(.917)">${PICTURES[id]}</g>`;
  return s;
}
