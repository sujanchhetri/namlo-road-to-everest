// The nilgai, the kingfisher and the porcupine. Each stands with its feet at 0,0, facing right.
import type { Fill, Foe, Pt } from '../types.ts';
import { game } from '../state.ts';
import { x, view, poly, ell, line, limb, stride } from './canvas.ts';
import { blob, hairs, curve, eye, stars } from './figure.ts';
const { sin, cos, PI, max, min } = Math, TAU = PI * 2;
const seldom = (t: number, every: number, last: number) => { const q = t % every; return q < last ? sin(q / last * PI) : 0; };

function nilgai(f: Foe) {                              // a blue bull: slate grey, sloping back, white bib and stockings, two short horns
  const t = game.clock, air = f.y < (f.home ?? f.y) - 1, up = f.s === 'warn', b = air ? 0 : sin(t * 1.9) * .6, off = f.s === 'dizzy', K = '#4c566a', L = '#74809a', D = '#343c4e';
  x.save(); x.translate(f.x + 29, f.y + 54); if (!air) ell('#1d0a2838', 0, 1, 30, 3.6); x.scale(f.d, 1); if (air) { x.translate(0, -28); x.rotate(max(-.3, min(.3, f.vy / 2000))); x.translate(0, 28); }
  const st = up ? max(0, sin(t * 17)) * 7 : 0, leg = (c: Fill, a: number, front: number, d = 0) => { const e = limb(c, 5, a, -27 + b, a + (air ? (front ? 17 : -18) + d : front ? st * .7 : 0), air ? -9 + d : -2 - (front ? st : 0), 13, 14, front ? 1 : -1, c); line('#f4f0e8', 4, e[0] - (air ? (front ? 5 : -5) : 0), e[1] - 5, e[0], e[1] - 2); ell('#1a141a', e[0] + .8, e[1] + 1, 3, 2); };
  leg(D, -14, 0, 3); leg(D, 15, 1, -3);
  curve(K, 3, -25, -39 + b, -33, -34 + b, -31, -21 + b + sin(t * 3) * 2); ell('#1a141a', -31, -18 + b + sin(t * 3) * 2, 2.4, 4.6);
  blob(K, -28, -40 + b, -12, -45 + b, 6, -47 + b, 20, -57 + b, 28, -50 + b, 27, -32 + b, 12, -21 + b, -10, -23 + b, -27, -26 + b); blob(L, -22, -40 + b, -6, -43 + b, 8, -45 + b, 19, -53 + b, 21, -46 + b, 4, -38 + b, -16, -35 + b); ell(D, 14, -28 + b, 8, 7); hairs('#2c3446', 1.2, -18, -32 + b, -20, -26 + b, -8, -31 + b, -10, -25 + b, 3, -31 + b, 1, -25 + b, 16, -38 + b, 13, -31 + b);
  leg(K, -18, 0, -2); leg(K, 19, 1, 2);
  const h = f.s === 'graze' ? 8 + sin(t * 2.4) * 2 : off ? 6 : 0; line(K, 12, 21, -47 + b, 31, -58 + b + h); line(L, 4, 20, -51 + b, 28, -60 + b + h); ell('#f4f0e8', 29, -50 + b + h * .7, 3.6, 5.4, .5); hairs('#1a141a', 1.8, 18, -56 + b, 14, -61 + b, 22, -58 + b + h * .5, 18, -64 + b + h * .5, 26, -61 + b + h * .8, 22, -67 + b + h * .8);
  x.translate(35, -62 + b + h); x.rotate(f.s === 'graze' ? .35 : air ? -.15 : 0); const ear = seldom(t + f.a, 2.1, .3) * .5;
  for (const q of [-4, 1]) { curve('#1a141a', 3, q, -6, q - 1, -13, q + 3, -17); } for (const [q, r] of [[-7, -.9], [-2, -.35]] as const) { x.save(); x.translate(q, -5); x.rotate(r - ear); ell(D, 0, -5, 3.2, 6.6); ell('#e4c8bc', .4, -4.6, 1.7, 4.2); x.restore(); }
  blob(K, -8, -6, 0, -8, 9, -3, 17, 4, 15, 9, 5, 8, -6, 4); ell('#f4f0e8', 5, 5.4, 2.6, 2); ell('#1a141a', 14.6, 5.4, 3, 2.6); eye(2.6, -1.4, 2.2, { c: off ? '#fff' : '#2a1a12', cross: off && '#fff3dc', blink: !off && (t + f.a) % 3.4 < .12 }); if (!off) ell('#fff', 3.3, -2.2, .7); if (off) stars(0, -22, 16); x.restore();
}
function matikore(f: Foe) {                            // a white-throated kingfisher: blue back, chestnut belly, a beak like a dagger
  const t = game.clock, s = f.s, down = s === 'drop', fl = down ? 0 : sin(t * (s === 'warn' ? 34 : 19) + f.a), w = f.out ? 6 : fl * 13; x.save(); x.translate(f.x + 14, f.y + 11); if (f.out) x.rotate(f.spin * f.d); x.scale(f.d, 1); if (down) x.rotate(1.35); else if (s === 'warn') x.rotate(.35);
  const wing = (far: number, l: number) => { if (down) { poly(far ? '#0f4a78' : '#1f8fc4', 6, -4, -20, -9, -14, 0, 4, 2); return; } x.fillStyle = far ? '#0f4a78' : '#1a78b0'; x.beginPath(); x.moveTo(6, -2); x.quadraticCurveTo(-2, -8 - w * 1.3, -12, -4 - w * l); x.lineTo(-15, -1 - w * l * .8); x.quadraticCurveTo(-9, 0, -7, 3); x.fill(); if (!far) { x.fillStyle = '#4cc4e8'; x.beginPath(); x.moveTo(5, -2); x.quadraticCurveTo(-1, -5 - w, -8, -3 - w * l * .7); x.quadraticCurveTo(-5, 1, -3, 2); x.fill(); } };
  wing(1, 1.5); poly('#1a78b0', -8, -3, -22, -3, -23, 2, -8, 4); blob('#8a4420', -11, -4, 0, -7, 10, -6, 11, 2, 3, 7, -8, 5); ell('#ffffff', 8, 2.4, 5, 4.4); blob('#1f8fc4', -11, -5, 0, -8, 6, -6, -2, -2, -10, -1);
  ell('#7a3a1c', 11, -5, 7, 6.4); poly('#a8231c', 15, -8, 34, -3, 15, -.6); poly('#e8553c', 15, -8, 34, -3, 16, -5); eye(12.6, -6.2, 1.9, { c: '#fff', cross: f.out && '#fff', brow: s === 'warn' && '#1a0d14' }); if (f.fish && s === 'rise') { ell('#cfe4ec', 32, 0, 6, 2.6, 1.2); poly('#9ab8c8', 33, 5, 37, 10, 30, 10); } wing(0, 1.9); if (s === 'warn' && !view.plain) for (const q of [-9, 0, 9]) line('#ffffffc0', 1.6, q, 16, q * 1.2, 24); x.restore();
}
function dumsi(f: Foe) {                               // an Indian crested porcupine
  const t = game.clock, up = f.s === 'quills' ? 1 : f.s === 'warn' ? .55 + sin(t * 40) * .1 : f.s === 'tired' ? .08 : .2, g = f.gait / 16, b = f.s === 'tired' ? 2 + sin(t * 7) : sin(g * PI) * .8; x.save(); x.translate(f.x + 22, f.y + 26); if (f.out) { x.translate(0, -12); x.rotate(f.spin * f.d); x.translate(0, 12); } else ell('#1d0a2850', 0, 1, 25, 3); x.scale(f.d, 1);
  for (const [q, o] of [[-9, 0], [11, .5], [-3, .5], [15, 0]] as const) { const s = stride(g * .5 + o, 4, 2.6); line('#2a2026', 5.4, q, -8, q + s[0], -2 + s[1]); ell('#4a3a3c', q + s[0] + 2, -1 + s[1], 3.4, 1.8); }
  blob('#352a30', -20, -10 + b, -14, -20 + b, 0, -23 + b, 13, -19 + b, 19, -9 + b, 10, -3 + b, -12, -3 + b);
  const n = view.plain ? 17 : 30, dark: Pt[] = [], pale: Pt[] = []; for (let i = 0; i < n; i++) { const u = i / (n - 1), a = PI * (1.06 - up * .06) + u * (.55 + up * .85) + (up > .5 ? sin(t * 30 + i) * .03 : 0), l = 17 + 15 * sin(u * PI * .8 + .5) * (.62 + up * .5), q = -13 + u * 22, y = -13 - sin(u * PI) * 6 + b, c = cos(a), s = sin(a), at = (k: number): Pt => [q + c * l * k, y + s * l * k]; dark.push(at(0), at(1)); pale.push(at(.34), at(.56), at(.76), at(1)); }
  for (const [c, w, p] of [['#241a20', 2.8, dark], ['#f6eedc', 1.9, pale]] as const) { x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); p.forEach((v, i) => (i % 2 ? x.lineTo(...v) : x.moveTo(...v))); x.stroke(); }
  blob('#4a3b40', 9, -17 + b, 18, -18 + b, 26, -9 + b, 25, -5 + b, 14, -4 + b, 8, -9 + b); hairs('#d9cbb8', 1.3, 13, -16 + b, 9, -24 + b - up * 5, 16, -17 + b, 13, -25 + b - up * 5, 11, -14 + b, 6, -21 + b - up * 4); ell('#6d5a5c', 24.6, -8 + b, 3, 2.6); ell('#1a0d14', 26, -9 + b, 1.4); ell('#6d5a5c', 13, -13 + b, 2.6, 3); eye(19, -12 + b, 1.8, { cross: f.out && '#fff', blink: f.s === 'tired' && t % 1 < .5, brow: f.s === 'quills' && '#1a0d14' }); if (f.s === 'tired') { const k = t * 1.4 % 1; x.globalAlpha = 1 - k; ell('#cfeaf4', 22 + k * 6, -20 - k * 8, 2, 2.8); x.globalAlpha = 1; } x.restore();
}
export const plain = { nilgai, matikore, dumsi };
