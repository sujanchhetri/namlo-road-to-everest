// The porter: a jointed figure posed from the player's movement.
import { MOVE, clamp, ease, lerp } from '../config.js';
import { game } from '../state.js';
import { dust } from '../effects.js';
import { has } from '../journey.js';
import { x, poly, rect, ell, rr, line, limb, stride } from './canvas.js';
const { sin, cos, abs, PI } = Math;
const STRIDE = 58; // pixels run per full leg cycle

export function animateHero(p, dt) {
  const a = p.a, accel = (p.vx - a.speed) / dt; a.speed = p.vx;
  a.face += (p.f - a.face) * ease(dt, 22);
  a.sq *= 1 - 9 * dt;
  a.air += ((p.g ? 0 : 1) - a.air) * ease(dt, 18);
  const skid = p.g && p.mv && p.vx * p.mv < -30 ? 1 : 0;
  a.skid += (skid - a.skid) * ease(dt, 20);
  a.lean += ((p.g ? clamp(p.vx * p.f / MOVE.run, -1, 1.3) * .16 : clamp(p.vy / 900, -.12, .2)) - a.skid * .4 - a.lean) * ease(dt, 12);
  a.hurt = Math.max(0, a.hurt - dt);
  // the doko lags behind the body on a spring
  const want = clamp(-p.vy * .0007 - accel * p.f * .00006, -.32, .32);
  a.swayV += ((want - a.sway) * 260 - a.swayV * 13) * dt; a.sway += a.swayV * dt;
  if (p.g && (skid || (p.tea > 0 && abs(p.vx) > 200)) && (a.dust -= dt) < 0) { a.dust = .05; dust(p.x + 11 + (skid ? p.mv * -8 : p.f * -8), p.y + 38, -p.f); }
}

function pose(p) { // foot and hand targets, relative to feet at 0,0, facing right
  const a = p.a, t = game.clock, sp = abs(p.vx), ph = p.run / STRIDE;
  if (p.hook) { const k = clamp(p.vx / 420, -1, 1) * p.f; return { bob: 0, feet: [[-7 - k * 5, -5, .5], [-2 - k * 8, -2, .5]], hands: [[7, -48], [4, -44]] }; }
  if (p.wall && !p.g) { const c = sin(t * 9) * (p.vy < 0 ? 3 : 0); return { bob: 0, feet: [[8, -5 + c, -1], [7, -15 - c, -1]], hands: [[12, -39 - c], [12, -31 + c]] }; }
  if (p.dash > 0) return { bob: 3, feet: [[-13, -2, .8], [9, -3, -.2]], hands: [[-10, -26], [13, -26]] };
  if (p.glide) { const c = sin(t * 7) * 1.5; return { bob: 0, feet: [[-7, -4, .7], [1, -2, .5]], hands: [[-13, -41 + c], [15, -41 - c]] }; }
  if (!p.g) {
    const k = clamp(p.vy / 420, -1, 1), u = (k + 1) / 2, fl = sin(t * 24) * 2.5 * Math.max(0, k);
    return { bob: 0, feet: [[lerp(-11, 6, u), lerp(-3, -5, u), lerp(.9, -.1, u)], [lerp(8, -5, u), lerp(-10, -1, u), lerp(.1, .4, u)]], hands: [[lerp(-6, -13, u), lerp(-18, -32, u) + fl], [lerp(12, 13, u), lerp(-37, -30, u) - fl]] };
  }
  if (a.skid > .5) return { bob: 2, feet: [[12, 0, -.35], [3, 0, 0]], hands: [[-11, -26], [12, -27]] };
  if (sp > 18) {
    const r = clamp(sp / MOVE.run, .5, 1.25), s = sin(ph * PI * 2), q = 11.5 * r, l = 10 * r;
    return { bob: -abs(cos(ph * PI * 2)) * 2.6 * r, feet: [stride(ph + .5, q, l), stride(ph, q, l)], hands: [[s * 10 * r + 2, -20 - abs(s) * 4], [-s * 10 * r + 3, -20 - abs(s) * 4]] };
  }
  const b = sin(t * 2.4); // idle: breathing, one hand on the strap
  return { bob: b * .7 + .4, feet: [[-4, 0, 0], [5, 0, 0]], hands: [[-3, -14 + b * .5], [9, -35 + b * .7]] };
}
function shoe(q, c) { x.save(); x.translate(q[0], q[1] - 2.6); x.rotate(q[2] || 0); rr(c, -3.4, -2.2, 11, 4.9, 2.2); x.restore(); }

export function hero() {
  const p = game.p, a = p.a, t = game.clock;
  if (p.inv > 0 && !a.hurt && game.mode === 'play' && Math.floor(t * 14) % 2) return;
  const cx = p.x + 11, by = p.y + 38, q = pose(p), hip = -15.5 + q.bob, win = game.mode === 'win';
  if (win) { const j = abs(sin(t * 6)); q.hands = [[-9, -46 - j * 3], [11, -47 - j * 3]]; }
  if (p.hook) line('#e8d3a0', 3, p.hook.x, p.hook.y + 6, cx + p.f * 4, p.y - 8);
  if (p.tea > 0 || p.dash > 0) for (let i = 1; i < 4; i++) { x.globalAlpha = .15; ell('#ffb21e', cx - p.f * i * 11, by - 20, 11, 17); x.globalAlpha = 1; }
  if (p.g) ell('#3a103033', cx, by + 1, 14, 3);

  x.save(); x.translate(cx, by);
  const face = abs(a.face) < .3 ? .3 * (Math.sign(a.face) || 1) : a.face;
  x.scale(face * (1 + a.sq * .6), 1 - a.sq * .6);
  if (p.hook) { x.translate(0, -34); x.rotate(clamp(p.vx / 800, -.55, .55) * p.f); x.translate(0, 34); }
  if (a.hurt) x.rotate(-.35 * (a.hurt / .45));

  const lean = a.lean, sx = sin(lean) * 14, shoulder = [2 + sx, hip - 9.5];
  // far arm and far leg
  limb('#1b2f54', 4.6, shoulder[0] + 1, shoulder[1], q.hands[0][0] + sx, q.hands[0][1] + q.bob, 7, 8, -1, '#bd8058');
  let f = limb('#c9b795', 6.4, 1, hip, q.feet[0][0], q.feet[0][1] - 4, 8.2, 8.2, 1); shoe([f[0], q.feet[0][1] > -1 ? 0 : f[1] + 4, q.feet[0][2]], '#3a201c');

  x.save(); x.translate(0, hip); x.rotate(lean); x.translate(0, -hip);
  // doko, swinging from the namlo strap
  x.save(); x.translate(-8, -37 + q.bob); x.rotate(a.sway - .04);
  poly('#8f5c22', -17, 0, 2, 1, 0, 25, -10, 25);
  for (let i = 0; i < 4; i++) line('#d9a04c', 1.6, -15.6 + i * 1.7, 4 + i * 6, 1 - i * .3, 5 + i * 6);
  line('#6f4318', 1.4, -12, 1, -7.4, 24); line('#6f4318', 1.4, -5, 1, -3.4, 24); line('#e6b566', 2.6, -17.4, 0, 2.4, 1);
  const lift = clamp(-a.sway * 14, 0, 5);
  if (has('mask')) { rr('#c8283c', -14, 6, 12, 14, 5); for (const e of [-11, -5]) { ell('#fff', e, 11.5, 2.2, 2); ell('#2c1620', e + .5, 11.7, 1); } line('#2c1620', 2, -11, 16.4, -5, 16.4); line('#ffb21e', 1.6, -13, 8, -3, 8); if (!game.shield) { x.globalAlpha = .55; rr('#3a1030', -14, 6, 12, 14, 5); x.globalAlpha = 1; } }
  ell('#d2303c', -12, -2 - lift, 5.2, 4.4); ell('#ffb21e', -4, -2 - lift * .7, 4.8, 4); ell('#e8730c', -8, -4 - lift, 4, 3.4);
  x.restore();
  x.restore();

  // near leg
  f = limb('#efe0c4', 6.8, -1, hip, q.feet[1][0], q.feet[1][1] - 4, 8.2, 8.2, 1); shoe([f[0], q.feet[1][1] > -1 ? 0 : f[1] + 4, q.feet[1][2]], '#4b2a24');

  x.save(); x.translate(0, hip); x.rotate(lean); x.translate(0, -hip);
  // daura, waistcoat and patuka
  const b = q.bob;
  poly('#f5e9d2', -8, -14 + b, 8, -14 + b, 9.5, -10 + b, -9.5 - clamp(p.vx * p.f * .012, 0, 3), -9.5 + b);
  rr('#f5e9d2', -8, -28 + b, 16, 16, 5); rr('#26406e', -8.4, -28 + b, 14, 13.5, 4); line('#f5e9d2', 2, 3, -27 + b, 5, -16 + b); rr('#c8283c', -8.6, -16.5 + b, 17.2, 4, 1.5);
  const tail = clamp(p.vx * p.f * .02, -2, 5) + sin(t * 9) * (abs(p.vx) > 40 ? 1.6 : .3); line('#c8283c', 2.6, -7, -14 + b, -9 - tail, -9 + b + sin(t * 9) * .6);
  if (has('leap')) for (let i = 0; i < 5; i++) ell(i % 2 ? '#e8730c' : '#ffb21e', -5 + i * 2.8, -26.5 + b + sin(i / 4 * PI) * 6, 2.1);      // Pokhara's garland
  if (has('charge')) poly('#d9d2cc', 4, -13 + b, 8.4, -13 + b, 10, -4.5 + b);                                                                    // a horn from Chitwan
  if (has('coat')) { rr('#e9e6ee', -9.6, -30.5 + b, 18, 6.4, 3.2); for (const i of [-6, -1, 4]) ell('#6f6985', i, -27.2 + b, 1.2, 1); }        // fur collar
  // head, slightly counter-rotated so the eyes stay level
  x.translate(1, -30 + b * 1.15); x.rotate(-lean * .7 + (p.g ? 0 : clamp(p.vy / 2600, -.16, .2)));
  ell('#d99a6c', 1, -5.5, 8.6); ell('#c98659', -5.6, -4.6, 2.4, 2.9);
  const blink = (t % 3.4) < .11 || a.hurt;
  if (blink) line('#2c1620', 1.5, 4, -5.6, 7, -5.4); else { ell('#fff', 5.4, -5.8, 2.3, 2.7); ell('#2c1620', 6, -5.6, 1.4, 1.9); }
  line('#5a2c22', 1.4, 3.4, -9.3, 7.4, -9.2);
  if (win || p.hook) { x.fillStyle = '#8a2d34'; x.beginPath(); x.arc(5.5, -2, 2.6, 0, PI); x.fill(); } else if (!p.g && p.vy > 200) ell('#8a2d34', 6, -1, 1.6, 2); else line('#8a3d34', 1.4, 4, -1.2, 6, -.8, 7.6, -1.6);
  // namlo strap and Dhaka topi
  line('#e8d3a0', 2.6, -10, -4, -5, -11, 5, -11);
  poly('#c8283c', -8, -10.5, -7, -18.5, 2, -21.5, 9, -17, 9, -10.5); poly('#fff3dc', -5, -14, -3, -17, -1, -14, -3, -11.6); poly('#ffb21e', 1, -14.6, 3, -17.6, 5, -14.6, 3, -12); line('#26406e', 2, -7, -10.5, 8.6, -10.5);
  x.restore();

  if (p.glide) {                                  // the snow leopard coat, held overhead like a canopy
    const f = sin(t * 11) * 1.5; x.fillStyle = '#e9e6ee';
    x.beginPath(); x.moveTo(-26, -40 + f); x.quadraticCurveTo(-14, -66, 0, -66); x.quadraticCurveTo(14, -66, 26, -40 - f); x.quadraticCurveTo(13, -51, 0, -48); x.quadraticCurveTo(-13, -51, -26, -40 + f); x.fill();
    line('#c8283c', 2, -26, -40 + f, -17, -47, -9, -49.4); line('#c8283c', 2, 26, -40 - f, 17, -47, 9, -49.4);
    for (const [u, v] of [[-17, -52], [-9, -59], [0, -55], [1, -62], [10, -58], [18, -51]]) { ell('#6f6985', u, v, 2.3, 1.8); ell('#e9e6ee', u, v, 1.1, .8); }
  }
  // near arm on top
  const h = limb('#26406e', 5, shoulder[0] - 1, shoulder[1] + .5, q.hands[1][0] + sx, q.hands[1][1] + q.bob, 7.2, 8, -1, '#d99a6c'); ell('#d99a6c', h[0], h[1], 2.6);
  x.restore();
}
