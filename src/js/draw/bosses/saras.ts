// Saras, the great sarus crane. Drawn facing right, feet at 0,0.
import type { Boss } from '../../types.ts';
import { game } from '../../state.ts';
import { x, ell, line } from '../canvas.ts';
import { crane, type CranePose } from '../crane.ts';
import { stars } from '../figure.ts';
import { beak } from '../../bosses/saras.ts';
const { sin, min } = Math;
export function saras(b: Boss) {
  const t = game.clock, s = b.s, K = 1.24, pose: CranePose = ({
    crouch: { legs: 'bent', open: .55, flap: 1, neck: 'up', tilt: -.1 }, leap: { legs: 'fly', open: 1, flap: .42, neck: 'long', tilt: -.12 }, back: { legs: 'fly', open: 1, flap: .42, neck: 'long', tilt: -.1 },
    fan: { open: min(1, 1.2 - b.t), flap: 1, neck: 'call' }, gust: { open: 1, flap: .3, neck: 'back' }, draw: { neck: 'back', legs: 'bent', open: .15 }, peck: { neck: 'down', legs: 'bent', open: .3, flap: 1, tilt: .16 },
    pose: { legs: 'one', open: 1, flap: 1, neck: 'call' }, whirl: { legs: 'one', open: 1, flap: .7, neck: 'up' }, bow: { neck: 'bow', open: .7, flap: 1, tilt: .1 }, roar: { neck: 'call', open: 1, flap: .3 }, hit: { neck: 'back', open: .8, flap: .3, off: 1 },
    dizzy: b.stuck ? { neck: 'down', legs: 'bent', tilt: .16, off: 1 } : { neck: [46, -96, 22 + sin(t * 5) * 9, -108, 40 + sin(t * 5) * 8, -116, .3], legs: 'stand', open: .18, flap: .5, off: 1 },
    out: b.t > 1.3 ? { neck: 'bow', open: .6, flap: 1, tilt: .12 } : { legs: 'fly', open: 1, flap: .5, neck: 'long', tilt: -.16 },
  } as Record<string, CranePose>)[s] ?? { neck: sin(t * .7) > .5 ? 'call' : 'up' };
  x.save(); x.scale(K, K); if (s === 'whirl') { const c = Math.cos(t * 11); x.scale(Math.abs(c) < .16 ? .16 * (c < 0 ? -1 : 1) : c, 1); } if (s === 'bow') pose.tilt! += sin(t * 6) * .04; crane(t, pose); x.restore();
  if (s === 'dizzy') stars(b.stuck ? 0 : 46, b.stuck ? -116 : -158, 24, 4.4);
}
export function spot(b: Boss) {                         // where the beak will come down
  if (b.s !== 'draw' && b.s !== 'crouch') return;
  const a = b.s === 'draw' ? beak(b).x + 16 : b.mark ?? b.x, w = b.s === 'draw' ? 30 : 56, k = .6 + .3 * sin(game.clock * 18);
  x.globalAlpha = k * .5; ell('#23323a', a, b.ground - 1, w - 4, 6); x.globalAlpha = k; x.strokeStyle = '#e8344c'; x.lineWidth = 3; x.setLineDash([10, 7]); x.beginPath(); x.ellipse(a, b.ground - 1, w, 8, 0, 0, Math.PI * 2); x.stroke(); x.setLineDash([]); x.globalAlpha = 1;
}
export function mud(b: Boss) { if (b.s === 'dizzy' && b.stuck) { const q = beak(b).x + 16; ell('#4a3826', q, b.ground - 1, 18, 5); ell('#7a5c3e', q, b.ground - 3, 12, 3); } }
