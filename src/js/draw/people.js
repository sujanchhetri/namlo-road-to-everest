// The people who give out jobs, and the family. Each is drawn facing right and then turned to face left, towards the player.
import { T } from '../config.js';
import { game } from '../state.js';
import { x, view, poly, ell, rr, line, taper, joint, grad } from './canvas.js';
import { shoe, face, topi } from './figure.js';
const { sin } = Math;
const SKIN = ['#9a5c38', '#c98a60', '#e3ad84'], BROWN = ['#80492c', '#ad7048', '#cb9268'];

function arm(sx, sy, hx, hy, sleeve, skin) {
  const [ex, ey, wx, wy] = joint(sx, sy, hx, hy, 10, 10, -1);
  taper(skin[1], ex, ey, wx, wy, 2.7, 1.9); taper(sleeve[1], sx, sy, ex, ey, 4, 3.2); taper(sleeve[1], ex, ey, ex + (wx - ex) * .6, ey + (wy - ey) * .6, 3.2, 2.8); ell(skin[1], wx, wy, 2.5, 2.2);
}
const HANDS = [[12, -34], [6, -24]];
// coat, legs: [shade, tone, light]. skirt: how far down the coat reaches. extra: hats, sashes and what they carry.
function standing(t, { coat, legs, sash, skin = SKIN, skirt = -19, wide = 0, hands = HANDS, hair, old, under, front, hat }) {
  const b = sin(t * 2) * .5, q = t % 6.4, hi = hands === HANDS && q < 1.6 ? sin(q / 1.6 * Math.PI) : 0, nod = sin(t * .9) * .03 - hi * .06;       // now and then a wave to whoever comes by
  if (hi) hands = [[12 + hi * 3 + sin(t * 14) * hi * 2, -34 - hi * 18], hands[1]];
  for (const [o, far] of [[3, 1], [-3, 0]]) { taper(far ? legs[0] : grad(o - 5, 0, o + 5, 0, ...legs), o, -27, o + (far ? 1 : -1), -4, 5, 3); shoe(o + (far ? 1 : -1), -2, 0, far); }
  arm(3, -45 + b, hands[0][0], hands[0][1] + b, [coat[0], coat[0]], skin);
  under?.(b);
  x.fillStyle = grad(-9, 0, 9, 0, ...coat); x.beginPath(); x.moveTo(-5.4, -48.6 + b); x.quadraticCurveTo(-9, -42, -7.4, -30 + b); x.quadraticCurveTo(-9 - wide, -24, -9.6 - wide, skirt); x.quadraticCurveTo(0, skirt + 2.4, 9.4 + wide, skirt - .4); x.quadraticCurveTo(8.4 + wide, -25, 6.6, -30 + b); x.quadraticCurveTo(8.6, -42, 5, -48.6 + b); x.closePath(); x.fill();
  line('#00000026', 1, 2, -47 + b, 3.6, -31 + b, 3, skirt + 1); line('#00000018', 1, -4, -29 + b, -6 - wide * .6, skirt);
  if (!view.plain) line(coat[2], 1.3, -5.6, -42 + b, -4.2, -47 + b, .4, -48 + b);                 // light on the shoulder
  if (sash) { rr(sash, -7.8, -33 + b, 15, 4.6, 1.8); line('#0000002e', .8, -7, -30.6 + b, 7, -31 + b); }
  front?.(b);
  x.save(); x.translate(1.2, -49.4 + b); x.rotate(nod); taper(skin[0], -.4, 2, .4, -3, 2.8, 2.6); face(0, -8, { skin, blink: t % 3.9 < .12, hair: hair ?? '#1d1416', brow: old ? '#d8d2cc' : undefined, old }); hat?.(b); x.restore();
  arm(-1.6, -45 + b, hands[1][0], hands[1][1] + b, coat, skin);
}
const bun = c => { ell(c, -7.4, -10.4, 3.6); ell(c, -2, -13.4, 6, 3.4); };
const shawl = (c, d) => { x.fillStyle = grad(-9, 0, 5, 0, d, c); x.beginPath(); x.moveTo(3, -17); x.quadraticCurveTo(-9, -18, -9.6, -7); x.quadraticCurveTo(-9.6, 1, -5, 4); x.lineTo(-1.4, 1); x.quadraticCurveTo(-5, -5, -2.4, -11.4); x.quadraticCurveTo(0, -14, 5, -13); x.closePath(); x.fill(); };
const looks = {
  hajurba(t) {                                    // sits on a stone, both hands on his walking stick
    const b = sin(t * 1.7) * .5, legs = ['#b3a58a', '#e2d3b4', '#fbf0d8'];
    ell('#5f5860', -2, -6, 17, 8); ell('#8d838b', -2, -10, 16, 6.4); ell('#aaa1a6', -1, -12.4, 13, 3.4);
    line('#5a3414', 2.6, 17, 0, 15.4, -34); line('#a8743a', 1, 16.6, -2, 15, -33);
    taper(legs[0], -2, -17, 9, -16, 5, 4); taper(legs[0], 9, -16, 8, -4, 4, 2.8); shoe(8, -2, 0, true);
    taper(legs[1], -3, -16, 11, -15, 5.6, 4.4); taper(legs[1], 11, -15, 11, -4, 4.2, 2.8); shoe(11, -2, 0, false);
    x.fillStyle = grad(-10, 0, 7, 0, '#b8a888', '#efe3cb', '#fff8e6'); x.beginPath(); x.moveTo(-6, -40 + b); x.quadraticCurveTo(-12, -28, -10, -14); x.lineTo(5, -14); x.quadraticCurveTo(6, -28, 3, -40 + b); x.closePath(); x.fill();
    x.fillStyle = grad(-10, 0, 4, 0, '#3f332c', '#6f5c4c'); x.beginPath(); x.moveTo(-6, -40 + b); x.quadraticCurveTo(-12, -28, -10, -16); x.lineTo(-1, -16); x.quadraticCurveTo(1, -28, -1, -40 + b); x.closePath(); x.fill();
    x.save(); x.translate(-1, -41 + b); taper(BROWN[0], -.4, 2, .6, -3, 2.8, 2.5); face(0, -8, { skin: ['#935a3a', '#c08a62', '#ddb08a'], blink: t % 3.1 < .4, hair: '#e6e1dc', brow: '#f4f1ec', old: true });
    x.fillStyle = '#efeae4'; x.beginPath(); x.moveTo(6.4, -5.4); x.quadraticCurveTo(2, -4.8, 1.6, -3.4); x.quadraticCurveTo(4, -3.6, 6.6, -3.8); x.fill(); x.beginPath(); x.moveTo(6, -2.2); x.quadraticCurveTo(-1, -2, -2.6, -6); x.quadraticCurveTo(-1.6, 2, 4, 4.4); x.quadraticCurveTo(6.6, 1.4, 6, -2.2); x.fill();
    topi(0, -8, ['#3d2f66', '#5c4a86', '#8a78b8'], true); x.restore();
    arm(-2, -36 + b, 14.6, -31, ['#b8a888', '#efe3cb', '#fff8e6'], SKIN); ell('#c98a60', 15, -33.4, 2.8, 2.2);
  },
  priest: t => standing(t, { coat: ['#6e1a26', '#a8323a', '#cf5a55'], legs: ['#5a1420', '#8a2632', '#a8404a'], skirt: -9, wide: 1, hair: '#7a4a30', front: b => { x.fillStyle = '#e8a21a'; x.beginPath(); x.moveTo(-5, -48 + b); x.quadraticCurveTo(-1, -38, 8, -27); x.lineTo(7, -22); x.quadraticCurveTo(-5, -32, -8, -44 + b); x.fill(); } }),
  ranger: t => standing(t, { coat: ['#33472a', '#56733e', '#7f9a5c'], legs: ['#3f3d28', '#5d5a3a', '#7a7650'], sash: '#2c1f16', skin: BROWN, skirt: -24, front: b => { rr('#48622f', -1, -43 + b, 5.6, 5, 1); line('#d9b25a', 1, 0, -40.6 + b, 3.6, -40.6 + b); }, hat() { x.fillStyle = '#6e5a34'; x.beginPath(); x.ellipse(0, -12.8, 12.4, 2.7, .04, 0, 7); x.fill(); x.fillStyle = grad(-6, 0, 6, 0, '#574626', '#93794a'); x.beginPath(); x.moveTo(-6.6, -13); x.quadraticCurveTo(-6, -20.6, 0, -20.4); x.quadraticCurveTo(6, -20.6, 6.4, -13); x.fill(); } }),
  dancer: t => standing(t, { coat: ['#15131c', '#2b2936', '#4c4a5c'], legs: ['#15131c', '#25232f', '#3a3846'], sash: '#d8cfc4', skirt: -5, wide: 3, front: () => line('#c8283c', 3, -12, -7, 0, -4.6, 12, -7), hat() { bun('#1d1318'); ell('#ffb21e', -8, -13.6, 2.2); ell('#e8730c', -5, -15.4, 1.8); ell('#ffd76a', -2.6, .4, 1.1); } }),
  sherpa: t => standing(t, { coat: ['#8a1626', '#d2303c', '#f0686a'], legs: ['#1a2230', '#2c3548', '#48536a'], skin: BROWN, skirt: -24, wide: 1, front: b => { for (const y of [-43, -38, -33, -28]) line('#7a122066', 1.2, -8, y + b, 8, y + b); line('#1d2a4a', 1.4, 2, -48 + b, 3, -25); }, hat() { x.fillStyle = grad(-8, 0, 7, 0, '#1c477e', '#2f6fc4', '#6aa2e4'); x.beginPath(); x.moveTo(-8.4, -6); x.quadraticCurveTo(-9, -17, 0, -17); x.quadraticCurveTo(7.4, -17, 6.8, -11.6); x.lineTo(-3, -11); x.lineTo(-4.6, -5); x.closePath(); x.fill(); line('#ffb21e', 2, -6.4, -11.6, 6.6, -12.4); ell('#ffb21e', 0, -18.4, 2.8); } }),
  trader: t => standing(t, { coat: ['#331a24', '#5a2f3e', '#80495a'], legs: ['#2e2420', '#4a3a35', '#655049'], sash: '#e8a21a', skin: BROWN, skirt: -10, wide: 2, hat() { ell('#4a2c18', -1, -12, 9.4, 3.8); ell('#7a4a2a', 0, -13, 8.6, 3); x.fillStyle = '#b02a38'; x.beginPath(); x.moveTo(-6, -14); x.quadraticCurveTo(0, -23, 6, -14); x.fill(); } }),
  postman: t => standing(t, { coat: ['#24405c', '#3f6a94', '#6a9ac4'], legs: ['#2c2830', '#484250', '#645c6c'], sash: '#7a4a28', skin: BROWN, skirt: -20, wide: 1, front: b => { line('#6d4526', 2.4, -6, -47 + b, 9, -26 + b); poly('#8a5a34', 4, -28 + b, 17, -27 + b, 17, -15 + b, 4, -15 + b); poly('#6d4526', 4, -28 + b, 17, -27 + b, 10.4, -20 + b); }, hat() { x.fillStyle = grad(-8, 0, 7, 0, '#7a1f2c', '#c8283c', '#e8606a'); x.beginPath(); x.moveTo(-8.4, -4); x.quadraticCurveTo(-9, -17, 0, -17); x.quadraticCurveTo(7.4, -17, 6.8, -11.6); x.lineTo(-3, -11); x.lineTo(-5, -2); x.closePath(); x.fill(); ell('#fff', 0, -17.6, 3); } }),
  keeper: t => standing(t, { coat: ['#5a2440', '#8a3a64', '#b85c8c'], legs: ['#2c3a5c', '#44588a', '#6478ac'], sash: '#f0c040', skirt: -8, wide: 2.4, old: true, hair: '#8a8088', hands: [[14, -33 + sin(t * 1.6) * 1.4], [13, -29]], hat() { bun('#8a8088'); ell('#ffb21e', -8, -13.6, 2.2); ell('#d2303c', -5, -15, 1.7); ell('#ffd76a', -2.6, .4, 1.1); } }),
  picker: t => standing(t, { coat: ['#8a2450', '#c8447a', '#ea7fa6'], legs: ['#4a2a5c', '#6d4a86', '#8a68a2'], sash: '#f0c040', skirt: -8, wide: 2.4, hands: [[16, -30 + sin(t * 3) * 2], [15, -27 - sin(t * 3) * 2]], under(b) { poly(grad(-24, 0, -6, 0, '#6b4318', '#c8934a'), -23, -45 + b, -5, -44 + b, -8, -22 + b, -18, -22 + b); for (let i = 0; i < 5; i++) line('#e2b56a99', 1, -22 + i, -41 + i * 4 + b, -6 - i * .4, -40 + i * 4 + b); for (let i = 0; i < 9; i++) ell(i % 2 ? '#4c8a3a' : '#8fc04e', -22 + i * 2, -46 + b - (i % 3), 2.8, 1.7, i); }, hat() { shawl('#e9f1f4', '#7fa3bd'); line('#ead6a6', 1.6, -8, -3, -6, -14, 5, -13); } }),
  friend: t => standing(t, { coat: ['#5c3418', '#a8622e', '#d08c4c'], legs: ['#6d5c48', '#a89478', '#cdbb9c'], sash: '#26406e', skirt: -20, wide: .6, hands: [[13, -40], [8, -25]], hat() { x.fillStyle = grad(-8, 0, 7, 0, '#4a4a52', '#8a8a92', '#b9b9c0'); x.beginPath(); x.moveTo(-8, -7); x.quadraticCurveTo(-8.4, -16.6, 0, -16.6); x.quadraticCurveTo(7, -16.6, 6.6, -11.8); x.lineTo(-3, -11); x.closePath(); x.fill(); } }),   // Pasang when he was young
  pilot: t => standing(t, { coat: ['#1f4a86', '#2f78c4', '#78b4ec'], legs: ['#2a2438', '#443c58', '#625a7a'], sash: '#ffd766', skirt: -23, wide: .8, under: b => { rr('#d2303c', -19, -47 + b, 14, 25, 6); rr('#ff8a6a', -18, -46 + b, 5, 21, 3); }, front: b => { line('#1a1428', 2, -4, -47 + b, -3, -30 + b); line('#1a1428', 2, 4, -47 + b, 4, -30 + b); }, hat() { x.fillStyle = grad(-9, 0, 8, 0, '#b8b0a8', '#fff3dc', '#ffffff'); x.beginPath(); x.arc(-.6, -8.6, 9, Math.PI * .86, Math.PI * 2.04); x.fill(); line('#e8344c', 2.2, -8.6, -11, 7.4, -11); } }),
  fisher: t => standing(t, { coat: ['#8a8474', '#cfc8b0', '#f6f0dc'], legs: ['#6d5c48', '#a89478', '#cdbb9c'], sash: '#3c7a5c', skirt: -24, skin: BROWN, hands: [[13, -33], [2, -41]], under: b => { x.strokeStyle = '#6b8a8a'; x.lineWidth = 1; x.beginPath(); for (let i = 0; i < 7; i++) { x.moveTo(-6, -46 + b); x.lineTo(-20 + i * 2, -18 + b); x.moveTo(-8 - i, -44 + i * 4 + b); x.lineTo(-7 + i * .3, -42 + i * 4 + b); } x.stroke(); }, hat() { x.fillStyle = grad(-8, 0, 7, 0, '#8a2632', '#c8404a', '#ee7a78'); x.beginPath(); x.moveTo(-8, -8); x.quadraticCurveTo(-4, -17, 5, -13.6); x.lineTo(6.6, -9); x.quadraticCurveTo(0, -10.6, -8, -8); x.fill(); } }),
  seller: t => standing(t, { coat: ['#1c5a58', '#2f8f8a', '#74c8bc'], legs: ['#8a2450', '#c8447a', '#ea7fa6'], sash: '#ffb21e', skirt: -8, wide: 2.6, hands: [[15, -33 + sin(t * 2) * 1.6], [13, -28]], front: b => { x.fillStyle = '#d2303c'; x.beginPath(); x.moveTo(-6, -48 + b); x.quadraticCurveTo(1, -40, 8, -29 + b); x.lineTo(5, -25 + b); x.quadraticCurveTo(-5, -34, -9, -44 + b); x.fill(); }, hat() { bun('#1d1318'); ell('#d2303c', -7.6, -13.4, 2); ell('#ffd76a', -2.6, .4, 1.1); } }),
  potter: t => standing(t, { coat: ['#5a4a3c', '#8a7258', '#b89c78'], legs: ['#8a8474', '#cfc8b0', '#f6f0dc'], sash: '#8a2632', skirt: -18, wide: 1, old: true, hair: '#cfc8c4', hands: [[14, -32], [12, -28]], front: b => { ell('#7a3a20', 13, -36 + b, 7, 6); ell('#c8704a', 14, -37 + b, 5, 4); line('#7a3a20', 3, 8.6, -42 + b, 17.4, -42 + b); }, hat() { topi(0, -8, ['#5a1a24', '#a83244', '#d86a74'], true); } }),
  herder: t => standing(t, { coat: ['#5c2a1c', '#96482c', '#c8744a'], legs: ['#2e2420', '#4a3a35', '#655049'], sash: '#2f8f8a', skin: BROWN, skirt: -10, wide: 2.4, hands: [[14, -38], [9, -26]], under: () => line('#8a6038', 2.6, 15, -56, 16, 0), front: b => { x.fillStyle = '#e8d8b8'; x.beginPath(); x.moveTo(-5, -49 + b); x.quadraticCurveTo(0, -44, 5, -49 + b); x.lineTo(5, -44 + b); x.quadraticCurveTo(0, -40, -6, -44 + b); x.fill(); }, hat() { poly('#c8303c', -3.4, 1, 6.6, 0, 6, 6.6, -2, 6); ell('#5c3420', -1, -12, 9.6, 3.6); ell('#94603c', -.4, -13.6, 7.4, 4.4); } }),
  carried(t) { x.beginPath(); x.rect(-30, -90, 60, 62); x.clip(); looks.friend(t); },                       // for the picture of the Icefall: only what shows above the basket
  sani: t => standing(t, { coat: ['#6a1c2c', '#a23044', '#cc5c68'], legs: ['#26406e', '#345488', '#5274aa'], sash: '#efe3cb', skirt: -6, wide: 2.6, hair: '#cfc8c4', old: true, skin: ['#8f5636', '#bd8058', '#dba67e'], hands: [[13, -32], [14, -30]], front: b => { x.fillStyle = '#7a4a28'; x.fillRect(11, -36 + b, 10, 8); x.fillStyle = '#fff3dc'; x.fillRect(12, -36 + b, 8.4, 7); line('#8a7a6a', .7, 13.4, -34 + b, 19, -34 + b); line('#8a7a6a', .7, 13.4, -32 + b, 18, -32 + b); }, hat() { bun('#cfc8c4'); ell('#ffd76a', -2.6, .4, 1.2); } }),
  pasang(t) {                                     // Hajurba's old friend, one leg stiff, leaning on a crutch
    line('#5a3414', 2.8, 13, 0, 9, -38); line('#5a3414', 3.2, 5, -38.6, 13, -37.4);
    standing(t, { coat: ['#23364c', '#3b5876', '#6485a6'], legs: ['#3a302a', '#5c4c40', '#7a6858'], sash: '#c8283c', skirt: -14, wide: 1.4, skin: BROWN, old: true, hair: '#ded8d2', hands: [[11, -32], [10, -30]], hat() { x.fillStyle = '#e8e3dc'; x.beginPath(); x.moveTo(5.6, -3); x.quadraticCurveTo(1, -2, .6, .6); x.quadraticCurveTo(4, 1.6, 6, -1); x.fill(); x.fillStyle = grad(-8, 0, 7, 0, '#6d3a1c', '#a8622e', '#d08c4c'); x.beginPath(); x.moveTo(-8.6, -5); x.quadraticCurveTo(-9, -17, 0, -17.4); x.quadraticCurveTo(7.4, -17, 6.8, -11.6); x.lineTo(-3, -11); x.lineTo(-4.6, -4); x.closePath(); x.fill(); for (let i = 0; i < 5; i++) ell('#f3ead9', -6 + i * 3.2, -11.8, 2.2, 1.7); } });
  },
};
export const keeper = t => looks.keeper(t);
export function people(see) {
  for (const [kind, a, g] of game.level.data.people ?? []) if (see(a * T)) { x.save(); x.translate(a * T, g * T); if (kind !== 'carried') ell('#1d0a2838', 0, 1, 19, 3.2); x.scale(-1, 1); looks[kind](game.clock + a); x.restore(); }
}
