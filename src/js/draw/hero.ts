// The porter: a jointed figure posed from the player's movement. He stands taller than the box that he collides with.
import type { Fill, Paint, Player, Pose, Power, Pt } from '../types.ts';
import { MOVE, clamp, ease, lerp, calm } from '../config.ts';
import { game } from '../state.ts';
import { dust } from '../effects.ts';
import { has } from '../journey.ts';
import { wearing } from '../wares.ts';
import { HATS, DOKOS, SCARVES, TRAILS, SUITS, SHOES, cape, type Suit } from './wares.ts';
import { x, view, poly, ell, line, stride, taper, joint, grad } from './canvas.ts';
import { shoe, face, hairs, type Shoe } from './figure.ts';
import { passenger } from './extras.ts';
import { riders } from './little.ts';
const { sin, cos, abs, PI } = Math;
type Foot = [x: number, y: number, turn: number];
type Stance = { bob: number; twist?: number; feet: Foot[]; hands: Pt[] };
export type Outfit = { [part: string]: string | boolean | undefined; bare?: boolean };
const STRIDE = 58; // pixels run per full leg cycle

export function animateHero(p: Player, dt: number) {
  const a: Pose & { step?: number } = p.a, accel = (p.vx - a.speed) / dt; a.speed = p.vx;
  a.face += (p.f - a.face) * ease(dt, 22);
  a.sq *= 1 - 9 * dt;
  a.air += ((p.g ? 0 : 1) - a.air) * ease(dt, 18);
  const skid = p.g && p.mv && p.vx * p.mv < -30 ? 1 : 0;
  a.skid += (skid - a.skid) * ease(dt, 20);
  a.lean += ((p.g ? clamp(p.vx * p.f / MOVE.run, -1, 1.3) * .16 : clamp(p.vy / 900, -.12, .2)) - a.skid * .4 - a.lean) * ease(dt, 12);
  a.hurt = Math.max(0, a.hurt - dt);
  if (p.g && abs(p.vx) > 120 && !calm && Math.floor(p.run / STRIDE * 2 + .3) !== a.step) { a.step = Math.floor(p.run / STRIDE * 2 + .3); dust(p.x + 11 - p.f * 4, p.y + 38, -p.f * .5); }   // a little puff at every footfall
  // the doko lags behind the body on a spring
  const want = clamp(-p.vy * .0007 - accel * p.f * .00006, -.32, .32);
  a.swayV += ((want - a.sway) * 260 - a.swayV * 13) * dt; a.sway += a.swayV * dt;
  if (p.g && (skid || (p.tea > 0 && abs(p.vx) > 200)) && (a.dust -= dt) < 0) { a.dust = .05; dust(p.x + 11 + (skid ? p.mv! * -8 : p.f * -8), p.y + 38, -p.f); }
}

function pose(p: Player): Stance { // foot and hand targets, relative to feet at 0,0, facing right
  const a = p.a, t = game.clock, sp = abs(p.vx), ph = p.run / STRIDE;
  if (p.hook) { const k = clamp(p.vx / 420, -1, 1) * p.f; return { bob: 0, feet: [[-7 - k * 5, -5, .5], [-2 - k * 8, -2, .5]], hands: [[7, -48], [4, -44]] }; }
  if (p.wall && !p.g) { const c = sin(t * 9) * (p.vy < 0 ? 3 : 0); return { bob: 0, feet: [[8, -5 + c, -1], [7, -15 - c, -1]], hands: [[12, -39 - c], [12, -31 + c]] }; }
  if (p.dash > 0) return { bob: 3, feet: [[-13, -2, .8], [9, -3, -.2]], hands: [[-10, -26], [13, -26]] };
  if (p.dive) return { bob: 0, feet: [[-4, -12, .9], [3, -9, .7]], hands: [[-14, -45], [15, -45]] };
  if (p.glide) { const c = sin(t * 7) * 1.5; return { bob: 0, feet: [[-7, -4, .7], [1, -2, .5]], hands: [[-13, -41 + c], [15, -41 - c]] }; }
  if (!p.g) {
    const k = clamp(p.vy / 420, -1, 1), u = (k + 1) / 2, fl = sin(t * 24) * 2.5 * Math.max(0, k);
    return { bob: 0, feet: [[lerp(-11, 6, u), lerp(-3, -5, u), lerp(.9, -.1, u)], [lerp(8, -5, u), lerp(-10, -1, u), lerp(.1, .4, u)]], hands: [[lerp(-6, -13, u), lerp(-18, -32, u) + fl], [lerp(12, 13, u), lerp(-37, -30, u) - fl]] };
  }
  if (a.skid > .5) return { bob: 3.4, feet: [[13, 0, -.4], [2, 0, -.1]], hands: [[-10, -30], [11, -27]] };          // leans back and digs his heels in
  if (sp > 18) {
    const r = clamp(sp / MOVE.run, .5, 1.25), s = sin(ph * PI * 2), q = 11.5 * r, l = 10 * r;
    return { bob: 1.3 - abs(cos(ph * PI * 2 - .45)) * 3.6 * r, twist: s * 1.7 * r, feet: [stride(ph + .5, q, l), stride(ph, q, l)], hands: [[s * 8 * r + 2.6, -18 - s * 4.6], [-s * 8 * r + 2.6, -18 + s * 4.6]] };   // sinks as each foot lands, and the shoulders turn against the hips
  }
  const b = sin(t * 2.4), sink = Math.max(0, a.sq);            // idle: breathing, a thumb in the waistcoat. A landing bends his knees and throws his arms out
  return { bob: b * .7 + .4 + sink * 13, feet: [[-4 - sink * 8, 0, 0], [5 + sink * 8, 0, 0]], hands: [[9 + sink * 14, -20 + b * .5 - sink * 20], [1 - sink * 34, -12.6 + b * .6 - sink * 26]] };
}

let look: Outfit | null = null;
export const dress = (l: Outfit | null) => { look = l; };        // what the shop has him try on
const own = (k: Power) => has(k) && !look?.bare;          // the keepsakes are left off in the small pictures
const worn = (k: string) => (look?.[k] ?? wearing(k)) as string;
let suit: Suit = null!, feet: Shoe | undefined;                           // what he has on, looked up once a frame
const HIP = -26, SHO = -44, FOOT = 1.42, REACH = 1.4;          // hip and shoulder height, and how far the poses above are stretched

function doko(p: Player, a: Pose, b: number) {                         // a woven basket hung from the namlo, with its load
  x.save(); x.translate(-7, -46 + b); x.rotate(a.sway - .05);
  const lift = clamp(-a.sway * 15, 0, 5);
  taper('#7d2430', -15, -4 - lift, 0, -5 - lift, 4.6, 4.6); hairs('#e9c06a', 1, -12, -8.6 - lift, -12, -.6 - lift, -7, -8.6 - lift, -7, -.6 - lift, -2, -8.6 - lift, -2, -.6 - lift); line('#b8485a', 1.3, -14.6, -7.4 - lift, -.6, -8.2 - lift);   // a rolled blanket
  for (const [q, r, c] of [[-13, 0, '#c4600c'], [-8.5, -1.4, '#f0960f'], [-4, -.4, '#d9780c'], [.6, -1, '#f5a81c']] as const) { ell(c, q, r - lift * .5, 3.4, 3); }
  hairs('#ffd76a88', 2.2, -12.6, -1 - lift * .5, -11.8, -1 - lift * .5, -8.1, -2.4 - lift * .5, -7.3, -2.4 - lift * .5, -3.6, -1.4 - lift * .5, -2.8, -1.4 - lift * .5, 1, -2 - lift * .5, 1.8, -2 - lift * .5);
  if (p.load) passenger(-lift);
  if (game.saved && !look) riders(game.level.data.who!, Math.min(3, game.saved), lift);
  poly(grad(-20, 0, 5, 0, '#5e3a14', '#a8742f', '#c8934a'), -19.5, 0, 3.4, 1, .6, 28, -11.4, 28);
  x.lineWidth = 1; for (const k of [0, 1]) { x.strokeStyle = k ? '#e2b56acc' : '#6b431899'; x.beginPath(); for (let i = k; i < 9; i += 2) { const u = i / 9, l = -19.2 + u * 8, r = 3.2 - u * 2.8, y = 1.6 + u * 26; x.moveTo(l, y); x.lineTo((l + r) / 2, y + 1.3); x.lineTo(r, y + .3); } x.stroke(); }
  x.strokeStyle = '#4f2f1088'; x.lineWidth = .8; x.beginPath(); for (let i = 0; i < 6; i++) { x.moveTo(-17 + i * 3.8, 1); x.lineTo(-10.2 + i * 2, 27.6); } x.stroke();
  line('#e8bf78', 2.2, -20, 0, -8, 1.4, 3.8, 1);
  DOKOS[(look?.doko ?? wearing('doko')) as string]();
  if (own('cling')) for (let i = 0; i < 6; i++) ell(i % 2 ? '#e0a36a' : '#a8451c', -18.5 - Math.sin(i * .5) * 2, 6 + i * 3.2, 2.9 - i * .16, 2.2);   // a keepsake from the red panda
  if (own('mask')) {
    ell('#a81f30', -8, 14, 6.6, 7.6); ell('#d23a48', -7.4, 12.6, 5.2, 5.6);
    for (const e of [-10.4, -5]) { ell('#fff6e6', e, 12.6, 2.1, 1.8); ell('#1d0f14', e + .5, 12.8, .9); } line('#1d0f14', 1.7, -11, 17.4, -8, 18.4, -4.8, 17.4); line('#ffb21e', 1.3, -12.6, 9, -8, 7.6, -3.2, 9);
    if (!game.shield) { x.globalAlpha = .55; ell('#3a1030', -8, 14, 6.8, 7.8); x.globalAlpha = 1; }
  }
  x.restore();
}
function leg(hx: number, foot: Foot, far: boolean, b: number) {
  const top = HIP + 1 + b * .5, fx = foot[0] * 1.3, fy = foot[1] * FOOT - 3.4, [kx, ky, ex, ey] = joint(hx, top, fx, fy, 12, 12.2, 1);
  const c = far ? grad(kx - 5, ky, kx + 5, ky, ...suit.far) : grad(kx - 6, ky, kx + 6, ky, ...suit.near);
  taper(c, kx, ky, ex, ey, 3.9, 2.5); taper(c, hx, top, kx, ky, 5.4, 4);
  if (!far) { x.globalAlpha = .5; line(suit.fold, .9, hx - 2, top + 5, kx - 2, ky - 1); x.globalAlpha = 1; if (suit.cuff) line(suit.cuff, 1.4, ex - 2.4, ey - 2.4, ex + 2.4, ey - 2.4); }
  shoe(ex, ey + 1.4, foot[2] || 0, far, feet);
}
function arm(sx: number, sy: number, hand: Pt, lean: number, far: boolean) {
  const hx = sx + (hand[0] - 2) * REACH, hy = sy + (hand[1] + 25) * REACH, [ex, ey, wx, wy] = joint(sx, sy, hx, hy, 9.6, 9.8, -1);
  const skin = far ? '#a36a48' : grad(ex, ey - 3, ex, ey + 4, '#dda479', '#bd7f56'), sleeve = far ? suit.sleeveFar : grad(sx - 4, sy, sx + 4, sy, ...suit.sleeve);
  taper(skin, ex, ey, wx, wy, 2.6, 1.8); taper(sleeve, sx, sy, ex, ey, 3.9, 3.1); ell(sleeve, ex, ey, 3.2); ell(far ? '#a36a48' : '#d99a6c', wx, wy, 2.6, 2.3);
  if (far || view.plain) return;
  const a = Math.atan2(wy - ey, wx - ex); line('#d99a6c', 1.5, wx, wy, wx + cos(a - 1.1) * 2.9, wy + sin(a - 1.1) * 2.9);        // a thumb, and the edge of the sleeve
  x.globalAlpha = .55; line(suit.fold, .9, sx - 3.2, sy + 2.6, ex - 2.4, ey + 1.6); x.globalAlpha = 1;
}
// A thin light edge above and behind him and a dark one below, so that he stands out from snow, dusk and forest alike.
function edge(sx: number, sy: number, b: number, lean: number, q: Stance) {
  const legs: number[][] = [], hips = HIP + 1 + b * .5;
  for (const [hx, f] of [[1.4, q.feet[0]], [-1, q.feet[1]]] as const) legs.push([hx, ...joint(hx, hips, f[0] * 1.3, f[1] * FOOT - 3.4, 12, 12.2, 1)]);
  const nx = 1.4 + sin(lean) * 18, ny = SHO - 9 + b;
  x.lineCap = x.lineJoin = 'round';
  x.strokeStyle = '#2a143a'; x.lineWidth = 5.6; x.beginPath(); for (const [hx, kx, ky, ex, ey] of legs) { x.moveTo(hx + 1.6, hips); x.lineTo(kx + 1.5, ky + .5); x.lineTo(ex + .6, ey + .4); } x.stroke();
  x.strokeStyle = '#fff2cf'; x.lineWidth = 8.2; x.beginPath(); for (const [hx, kx, ky] of legs) { x.moveTo(hx - .7, hips - .8); x.lineTo(kx - .7, ky - .8); } x.stroke();
  x.lineWidth = 5.8; x.beginPath(); for (const [, kx, ky, ex, ey] of legs) { x.moveTo(kx - .7, ky - .8); x.lineTo(ex - .7, ey - .8); } x.stroke();
  x.lineWidth = 13; x.beginPath(); x.moveTo(-.7, HIP - .8 + b); x.lineTo(sx - 1.7, sy + 2.2); x.stroke(); ell('#fff2cf', nx - .7, ny - .8, 7.2, 7.8);
}

export function hero() {
  const p = game.p, a = p.a, t = game.clock;
  if (p.inv > 0 && !a.hurt && game.mode === 'play' && Math.floor(t * 14) % 2) return;
  const cx = p.x + 11, by = p.y + 38, q = pose(p), win = game.mode === 'win', b = q.bob * 1.2;
  if (win) { const j = abs(sin(t * 6)); q.hands = [[-9, -46 - j * 3], [11, -47 - j * 3]]; }
  if (p.hook) line('#e8d3a0', 2.6, p.hook.x, p.hook.y + 6, cx + p.f * 4, p.y - 20);
  if (p.dive) for (let i = 1; i < 5; i++) { x.globalAlpha = .34 - i * .06; ell(i % 2 ? '#2fb0a0' : '#5a78e0', cx, by - 34 - i * 17, 11 - i, 17); x.globalAlpha = 1; }
  if (p.tea > 0 || p.dash > 0) for (let i = 1; i < 4; i++) { x.globalAlpha = .15; ell('#ffb21e', cx - p.f * i * 11, by - 28, 10, 24); x.globalAlpha = 1; }
  suit = SUITS[worn('suit')]; feet = SHOES[worn('feet')];
  const pace = look ? .8 : Math.min(1, Math.max(abs(p.vx), p.g ? 0 : abs(p.vy) * .5) / MOVE.run), tie = (f: (s: number) => void) => { x.save(); x.translate(0, SHO + b); f(pace); x.restore(); };
  if (pace > .2 || worn('trail') === 'spirit') TRAILS[worn('trail')](cx, by, p.f, pace);
  if (p.g) { ell('#1d0a2830', cx - 2, by + 1, 19, 3.4); ell('#1d0a2840', cx, by + .6, 11, 2.2); }

  x.save(); x.translate(cx, by);
  const turn = abs(a.face) < .3 ? .3 * (Math.sign(a.face) || 1) : a.face;
  x.scale(turn * (1 + a.sq * .42), 1 - a.sq * .5);
  if (p.hook) { x.translate(0, -44); x.rotate(clamp(p.vx / 800, -.55, .55) * p.f); x.translate(0, 44); }
  if (a.hurt) x.rotate(-.35 * (a.hurt / .45));
  const lean = a.lean * .85, top = sin(lean) * 18, sx = 1.6 + top, sy = SHO + 2.6 + b;

  if (!view.plain) edge(sx, sy, b, lean, q);
  const tw = q.twist ?? 0;
  arm(sx + 1.6 + tw, sy, q.hands[0], lean, true);
  leg(1.4 - tw * .8, q.feet[0], true, b);
  const torso = (f: Paint) => { x.save(); x.translate(0, HIP); x.rotate(lean); x.translate(0, -HIP); f(); x.restore(); };
  if (worn('scarf') === 'cape') torso(() => tie(cape));
  torso(() => doko(p, a, b));
  leg(-1 + tw * .8, q.feet[1], false, b);
  torso(() => {
    const flare = clamp(p.vx * p.f * .014, -1, 3.6), flap = sin(t * 9) * (abs(p.vx) > 40 ? .9 : .2);
    x.fillStyle = grad(-8, 0, 9, 0, ...suit.tunic); x.beginPath();                                 // daura: a long cotton tunic
    x.moveTo(-5.6, HIP - 5 + b); x.lineTo(6, HIP - 5 + b); x.quadraticCurveTo(8, HIP + 2, 8.4, HIP + 7.4 + b); x.quadraticCurveTo(1, HIP + 9.6 + b, -8 - flare, HIP + 7.6 + b + flap); x.quadraticCurveTo(-7, HIP, -5.6, HIP - 5 + b); x.fill();
    if (suit.deco) { x.save(); x.clip(); x.translate(0, b); suit.deco(); x.restore(); }
    line(suit.fold + '88', .9, 1.4, HIP - 2 + b, 2.6, HIP + 7.6 + b); line(suit.fold + '66', .9, -4, HIP - 1 + b, -5.6 - flare * .5, HIP + 7 + b);
    x.fillStyle = grad(-8, 0, 8, 0, ...suit.vest); x.beginPath();                                   // waistcoat
    x.moveTo(-5.2, SHO + b); x.quadraticCurveTo(-8.4, SHO + 5 + b, -6.6, HIP - 3 + b); x.lineTo(5.8, HIP - 3 + b); x.quadraticCurveTo(8.2, SHO + 8 + b, 5, SHO + b); x.closePath(); x.fill();
    if (suit.vestDeco) { x.save(); x.clip(); x.translate(0, b); suit.vestDeco(); x.restore(); }
    poly('#f6ead0', 1.8, SHO - .4 + b, 5.2, SHO + .4 + b, 6.4, SHO + 7 + b, 4.4, HIP - 4 + b, 3.4, SHO + 8 + b); line(suit.edge, .8, 1.8, SHO + b, 3.4, SHO + 8 + b, 4.2, HIP - 4 + b);
    x.fillStyle = grad(-7, 0, 7, 0, '#7d1626', '#c0283a', '#dc4a55'); x.beginPath(); x.roundRect(-6.9, HIP - 5 + b, 13.4, 4.6, 1.8); x.fill(); line('#7d162699', .7, -6, HIP - 2.8 + b, 6, HIP - 3.4 + b);    // patuka
    const tail = clamp(p.vx * p.f * .024, -2, 6) + flap; line('#a81f30', 2.4, -5.6, HIP - 2 + b, -7.6 - tail, HIP + 5 + b + flap); line('#c0283a', 1.8, -5, HIP - 2 + b, -9 - tail * 1.2, HIP + 2.4 + b);
    if (own('charge')) { x.fillStyle = '#cfc6bd'; x.beginPath(); x.moveTo(3.4, HIP - 1 + b); x.quadraticCurveTo(8, HIP + 1 + b, 8.4, HIP + 8 + b); x.quadraticCurveTo(4.4, HIP + 5 + b, 3.4, HIP - 1 + b); x.fill(); }          // a horn from Chitwan
    if (own('leap')) for (let i = 0; i < 7; i++) { const u = i / 6; ell(i % 2 ? '#d9690c' : '#ffb21e', -4.4 + u * 10, SHO + 1 + b + sin(u * PI) * 9, 1.7); }                                                    // Pokhara's garland
    tie(SCARVES[worn('scarf')]);
    if (!view.plain) { x.globalAlpha = .3; line('#fff', 1.3, -6.4, SHO + 6 + b, -4.4, SHO + 1.2 + b, .6, SHO + .6 + b); x.globalAlpha = 1; }                // light on his shoulder
    x.save(); x.translate(1.4, SHO - 1 + b * 1.05); x.rotate(-lean * .7 + a.sway * .16 + (p.g ? 0 : clamp(p.vy / 2600, -.16, .2)));
    const loose = -a.sway * 9, sw = sin(t * 8) * pace * 1.2; line('#c9b078', 1.3, -6.4, -3.4, -8.6 - pace * 3, .4 - loose * .5, -9.6 - pace * 6, 4.4 - loose - pace * 3 + sw);     // the loose end of the strap follows late
    taper('#b0724c', -.4, 1.6, .4, -3, 2.7, 2.5);
    if (own('coat')) { ell('#cfcad8', -1, 1.4, 6.6, 3.2); ell('#efecf4', .4, .6, 5.4, 2.3); for (const i of [-4, 0, 3.4]) ell('#6f6985', i, .8, .9, .7); }        // fur collar
    face(0, -8, { skin: ['#9c5c36', '#cc8b60', '#e8b186'], beard: '#24161a', glasses: '#cfd6de', blink: t % 3.4 < .11 || a.hurt, mouth: win || p.hook || (!p.g && p.vy < -250) ? 'open' : !p.g && p.vy > 200 ? 'oh' : '', hair: '#17100f' });   // the porter has the face of the game's maker
    line('#8a6a3c', 3, -6.8, -2.6, -5.6, -9.6, -.6, -13, 5, -12.4); line('#ead6a6', 2, -6.8, -2.8, -5.6, -9.6, -.6, -13, 5, -12.4);                              // namlo strap
    HATS[(look?.topi ?? wearing('topi')) as string]();
    if (own('dive')) { ell('#1f5fa8', -5, -21, 2.6, 7, -.5); ell('#2fb0a0', -5.2, -21, 1.3, 5, -.5); ell('#ffb21e', -7.6, -26, 1.8); }                              // a feather from Rara
    x.restore();
  });

  if (p.glide) {                                  // the snow leopard coat, held overhead like a canopy
    const f = sin(t * 11) * 1.5; x.save(); x.translate(0, -17); x.fillStyle = grad(0, -68, 0, -38, '#ffffff', '#b9b3c9');
    x.beginPath(); x.moveTo(-29, -38 + f); x.quadraticCurveTo(-16, -68, 0, -68); x.quadraticCurveTo(16, -68, 29, -38 - f); x.quadraticCurveTo(14, -51, 0, -48); x.quadraticCurveTo(-14, -51, -29, -38 + f); x.fill();
    line('#c0283a', 1.6, -29, -38 + f, -17, -47, -9, -49.4); line('#c0283a', 1.6, 29, -38 - f, 17, -47, 9, -49.4);
    for (const [u, v] of [[-19, -51], [-10, -59], [0, -55], [1, -63], [11, -58], [20, -50]] as const) { ell('#6f6985', u, v, 2.3, 1.8); ell('#e9e6ee', u, v, 1.1, .8); } x.restore();
  }
  arm(sx - .6 - tw, sy + .4, q.hands[1], lean, false);
  x.restore();
}
