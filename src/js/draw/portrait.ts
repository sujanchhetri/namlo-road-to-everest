// The porter in the shop: small pictures of him in each hat and basket, and the counter he stands at.
import type { Picture, Player } from '../types.ts';
import { game } from '../state.ts';
import { wearing } from '../wares.ts';
import { onto, rect, x } from './canvas.ts';
import { hero, dress, type Outfit } from './hero.ts';
import { keeper } from './people.ts';
import { house, tree } from './scenery.ts';
import { stall } from './city.ts';
import { GEAR } from './wares.ts';

const POSE = { x: -11, y: -38, w: 22, h: 38, vx: 0, vy: 0, f: 1, g: 1, inv: 0, run: 0, tea: 0, dash: 0, wall: 0, hook: null, glide: 0, dive: 0, load: 0, a: { face: 1, lean: 0, sq: 0, sway: 0, swayV: 0, air: 0, skid: 0, hurt: 0, speed: 0, dust: 0 } };
function porter(look: Outfit | null) {                          // hero() draws whoever is in game.p
  const was = game.p; game.p = { ...POSE, a: { ...POSE.a } } as Player; dress(look);
  try { hero(); } finally { game.p = was; dress(null); }
}
export function portrait(c: Picture, kind: string, id: string) {          // close on the hat, or on the basket
  const [wide, a, b] = ({ topi: [34, 17, 81], feet: [36, 14, 25], suit: [50, 25, 59], doko: [50, 32, 65] } as Record<string, number[]>)[kind] ?? [72, 45, 74], k = c.width / wide;   // how much to show, and where his feet go
  onto(c.getContext('2d')!, () => { x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, 90, 90); x.translate(a, b); porter({ topi: wearing('topi'), suit: wearing('suit'), feet: wearing('feet'), doko: wearing('doko'), scarf: 'bare', trail: 'quiet', [kind]: id, bare: true }); });
}
export const gear = (c: Picture, id: string) => onto(c.getContext('2d')!, () => { const k = c.width / 72; x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, 72, 72); x.translate(6, 8); GEAR[id](); });
export function counter(c: Picture, look: Outfit | null) {
  const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), w = Math.round(r.width * d), h = Math.round(r.height * d); if (!w || !h) return;
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  onto(c.getContext('2d')!, () => {
    const k = h / 128, W = w / k, m = W / 2; x.setTransform(k, 0, 0, k, 0, 0);
    const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#5f86c4'); g.addColorStop(.6, '#f6c49a'); g.addColorStop(1, '#ffe0b0'); rect(g, 0, 0, W, 128);
    x.fillStyle = '#8f8fc0'; x.beginPath(); x.moveTo(0, 86); for (let i = 0; i <= 12; i++) x.lineTo(W * i / 12, 74 - (i % 2 ? 30 : 0) - (i * 37 % 17)); x.lineTo(W, 110); x.lineTo(0, 110); x.fill();
    rect('#5f9a4a', 0, 106, W, 22); rect('#7cc04a', 0, 106, W, 4);
    x.translate(m, 110); house(-128, 0, .82); if (W > 330) tree(-170, 0, .7); if (W > 330) tree(150, 0, .8);
    stall(28, 0, 1); x.save(); x.translate(78, 0); x.scale(-1, 1); keeper(game.clock); x.restore();
    x.save(); x.translate(-10, 1); x.scale(1.42, 1.42); porter(look); x.restore();
  });
}
