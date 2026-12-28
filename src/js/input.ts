// Keyboard and touch. key holds what is down; edge.j, edge.c and edge.d are fresh jump, charge and dive presses.
import { game } from './state.ts';
import { drawPad } from './buttons.ts';
export const key = { l: 0, r: 0, j: 0, h: 0, c: 0, d: 0 }, edge = { j: 0, c: 0, d: 0 };
type Button = keyof typeof key;
const map: Record<string, Button | undefined> = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', Space: 'j', ArrowUp: 'j', KeyW: 'j', KeyZ: 'j', KeyX: 'h', KeyK: 'h', KeyC: 'c', KeyL: 'c', ArrowDown: 'd', KeyS: 'd', ShiftLeft: 'h', ShiftRight: 'h' };
export const clearKeys = () => { key.l = key.r = key.j = key.h = key.c = key.d = edge.c = edge.d = 0; };

export function initInput(pause: () => void) {
  const $ = (i: string) => document.getElementById(i)!; drawPad();
  addEventListener('keydown', e => {
    if (e.code === 'KeyP' || e.code === 'Escape') return pause();
    const k = map[e.code];
    if (!k || game.mode !== 'play') return;
    e.preventDefault();
    if (!e.repeat) { if (k in edge) edge[k as keyof typeof edge] = 1; key[k] = 1; }
  });
  addEventListener('keyup', e => { const k = map[e.code]; if (k) key[k] = 0; });
  addEventListener('blur', clearKeys);
  addEventListener('contextmenu', e => e.preventDefault());
  const grab = (el: HTMLElement, e: PointerEvent) => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch {} };
  for (const [k, id] of [['j', 'bJ'], ['h', 'bH'], ['c', 'bC'], ['d', 'bD']] as [Button, string][]) {
    const b = $(id);
    b.onpointerdown = e => { grab(b, e); key[k] = 1; if (k in edge) edge[k as keyof typeof edge] = 1; b.classList.add('d'); };
    b.onpointerup = b.onpointercancel = () => { key[k] = 0; b.classList.remove('d'); };
  }
  // one thumb can slide between left and right
  const dir = $('dir'); let id: number | null = null;
  const set = (l: boolean, r: boolean) => { key.l = +l; key.r = +r; $('bL').classList.toggle('d', l); $('bR').classList.toggle('d', r); };
  const aim = (e: PointerEvent) => { const r = dir.getBoundingClientRect(), l = e.clientX < r.left + r.width / 2; set(l, !l); };
  dir.onpointerdown = e => { grab(dir, e); id = e.pointerId; aim(e); };
  dir.onpointermove = e => { if (id === e.pointerId) aim(e); };
  dir.onpointerup = dir.onpointercancel = () => { id = null; set(false, false); };
}
