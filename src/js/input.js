// Keyboard and touch. key holds what is down; edge.j and edge.c are fresh jump and charge presses.
import { game } from './state.js';
export const key = { l: 0, r: 0, j: 0, h: 0, c: 0 }, edge = { j: 0, c: 0 };
const map = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', Space: 'j', ArrowUp: 'j', KeyW: 'j', KeyZ: 'j', KeyX: 'h', KeyK: 'h', KeyC: 'c', KeyL: 'c', ShiftLeft: 'h', ShiftRight: 'h' };
export const clearKeys = () => { key.l = key.r = key.j = key.h = key.c = edge.c = 0; };

export function initInput(pause) {
  const $ = i => document.getElementById(i);
  addEventListener('keydown', e => {
    if (e.code === 'KeyP' || e.code === 'Escape') return pause();
    const k = map[e.code];
    if (!k || game.mode !== 'play') return;
    e.preventDefault();
    if (!e.repeat) { if (k in edge) edge[k] = 1; key[k] = 1; }
  });
  addEventListener('keyup', e => { const k = map[e.code]; if (k) key[k] = 0; });
  addEventListener('blur', clearKeys);
  addEventListener('contextmenu', e => e.preventDefault());
  const grab = (el, e) => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch {} };
  for (const [k, id] of [['j', 'bJ'], ['h', 'bH'], ['c', 'bC']]) {
    const b = $(id);
    b.onpointerdown = e => { grab(b, e); key[k] = 1; if (k in edge) edge[k] = 1; b.classList.add('d'); };
    b.onpointerup = b.onpointercancel = () => { key[k] = 0; b.classList.remove('d'); };
  }
  // one thumb can slide between left and right
  const dir = $('dir'); let id = null;
  const set = (l, r) => { key.l = +l; key.r = +r; $('bL').classList.toggle('d', l); $('bR').classList.toggle('d', r); };
  const aim = e => { const r = dir.getBoundingClientRect(), l = e.clientX < r.left + r.width / 2; set(l, !l); };
  dir.onpointerdown = e => { grab(dir, e); id = e.pointerId; aim(e); };
  dir.onpointermove = e => { if (id === e.pointerId) aim(e); };
  dir.onpointerup = dir.onpointercancel = () => { id = null; set(false, false); };
}
