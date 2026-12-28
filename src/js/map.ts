// The world map: round stops on a trail that climbs to Everest. A newly opened world lights up when the trail reaches it.
import type { Pick, Stop } from './stages.ts';
import type { Pt } from './types.ts';
import { calm } from './config.ts';
import { num } from './text.ts';
import { goldIn } from './world.ts';
import { sheet } from './stages.ts';
import { sfx } from './audio.ts';
import { picture } from './draw/icons.ts';
const $ = (i: string) => document.getElementById(i)!, NS = 'http://www.w3.org/2000/svg';
const WIDE: Pt[] = [[9.5, 75], [19.6, 41], [29.8, 75], [39.9, 41], [50, 75], [60.1, 41], [70.3, 75], [80.4, 42], [90.5, 9]], STEP = .33, TALL: Pt[] = [[24, 90], [73, 81], [26, 71], [73, 61], [26, 51], [73, 41], [26, 31], [73, 21], [30, 8.5]];   // centres, in percent. STEP: the least height between two neighbours on the wide map, as a part of its own
const LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="4.5" y="11" width="15" height="10" rx="2.5" fill="currentColor"/></svg>';
const MARIGOLD = document.querySelector('#hud .gold svg')!.outerHTML;
export const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string | number) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = typeof text === 'number' ? num(text) : text; return e; };
export const marigolds = (n: number, of?: number) => { const g = el('i'); g.innerHTML = MARIGOLD; g.append(of === undefined ? ` ${num(n)}` : ` ${num(n)}/${num(of)}`); if (of !== undefined) g.title = 'Most marigolds in one run'; return g; };
let watch: ResizeObserver | null = null, run = 0;                       // run: raised to stop an animation when the map is drawn again

function stop(s: Stop, i: number, pick: Pick) {
  const gold = s.stages.reduce((n, q) => n + (q.gold ?? 0), 0), all = s.stages.reduce((n, q) => n + goldIn(q.data), 0);
  const li = el('li'), b = el('button', 'stop'), face = el('span', 'face'), img = new Image(), badge = el('b', 'badge'), text = el('span', 'text');
  img.src = `img/${s.id}.jpg`; img.alt = ''; img.draggable = false; face.append(img);
  if (s.open) badge.textContent = i + 1 as unknown as string; else badge.innerHTML = LOCK;
  text.append(el('span', 'name', s.name));
  const small = el('small');
  if (!s.open) small.append(s.locked);
  else {
    const dots = el('i', 'dots3'); for (const q of s.stages) dots.append(el('b', q.done ? 'on' : q.next ? 'now' : '')); dots.title = `${s.stages.filter(q => q.done).length} of ${s.stages.length} stages finished`;
    small.append(dots); if (gold) small.append(marigolds(gold, all)); else if (s.next) small.append('Tap to play');
  }
  text.append(small); b.append(face, badge, text);
  b.disabled = !s.open; b.title = s.intro; b.onclick = () => sheet(s, k => pick(i, k), b);
  b.style.setProperty('--full', Math.min(1, gold / all) as unknown as string);   // the gold ring shows the marigolds found
  li.className = [s.done && 'done', s.next && 'next', !s.open && 'locked'].filter(Boolean).join(' ');
  li.append(b);
  return li;
}
function bend([a, b]: Pt, [c, d]: Pt, i: number) {               // one winding leg of the trail
  const mx = (a + c) / 2, my = (b + d) / 2, k = i % 2 ? -.16 : .16, dx = c - a, dy = d - b;
  return `M${a} ${b}Q${mx - dy * k - dx * .12} ${my + dx * k} ${mx} ${my}T${c} ${d}`;
}
const path = (d: string, cls: string) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', cls); return p; };

// stops: what main.js knows about each world. light: the index of a world that has just opened, or -1.
export function drawMap(stops: Stop[], pick: Pick, light = -1) {
  const map = $('map'), svg = document.createElementNS(NS, 'svg'), list = el('ol'), token = el('span', 'token'), at = Math.max(0, stops.findLastIndex(s => s.open)), mine = ++run;
  token.append(picture('doko')); svg.setAttribute('aria-hidden', 'true');
  list.append(...stops.map((s, i) => stop(s, i, pick)));
  map.replaceChildren(svg, list, token);
  let points: Pt[] = [], gold: SVGPathElement[] = [], moving = light > 0 && !calm;
  let found = 0;
  const put = ([a, b]: Pt) => { token.style.transform = `translate(${a}px,${b}px)`; };
  const layout = () => {
    const w = map.clientWidth, tall = w < 760, r = Math.max(30, tall ? Math.min(w * .14, 59) : Math.min(w * .05, innerHeight * .08));
    map.classList.toggle('tall', tall); map.style.setProperty('--r', `${Math.round(r)}px`);
    const label = Math.max(...([...list.children] as HTMLElement[]).map(li => li.querySelector<HTMLElement>('.text')!.offsetHeight));
    map.style.minHeight = `${Math.ceil(tall ? 980 + Math.max(0, r - 50) * 16 : (2 * r + 22 + label) / STEP)}px`;   // room for each label above the next stop. The map scrolls where the screen is lower
    const h = map.clientHeight;
    points = (tall ? TALL : WIDE).map(([a, b]): Pt => [a * w / 100, Math.min(b * h / 100, h - r - 76)]);   // keeps the lowest label on screen
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    ([...list.children] as HTMLElement[]).forEach((li, i) => { li.style.left = `${points[i][0]}px`; li.style.top = `${points[i][1]}px`; });
    const legs = points.slice(1).map((p, i) => bend(points[i], p, i));
    gold = legs.map((d, i) => path(d, stops[i + 1].open && !(moving && i + 1 === light) ? 'gold' : 'gold off'));
    svg.replaceChildren(...legs.map(d => path(d, 'bed')), ...legs.map(d => path(d, 'dots')), ...gold);
    if (!moving) put(points[at]);
    if (w && !found) { found = 1; if (!moving) list.children[at].scrollIntoView({ block: 'center' }); }      // the map may still have been hidden when it was drawn
  };
  layout(); watch?.disconnect(); watch = new ResizeObserver(layout); watch.observe(map);
  if (moving) travel();

  async function travel() {
    const li = list.children[light], wait = (ms: number) => new Promise(r => setTimeout(r, ms));
    li.classList.add('asleep'); put(points[light - 1]);
    li.scrollIntoView?.({ block: 'center', behavior: 'smooth' });
    await wait(550);
    const t0 = performance.now(), D = 1300;
    await new Promise<void>(done => {
      const tick = () => {
        if (mine !== run || $('map').hidden) return done();
        const k = Math.min(1, (performance.now() - t0) / D), e = k * k * (3 - 2 * k), p = gold[light - 1], l = p.getTotalLength(), q = p.getPointAtLength(l * e);
        p.setAttribute('class', 'gold'); p.style.strokeDasharray = `${l * e} ${l}`; put([q.x, q.y - Math.abs(Math.sin(k * 16)) * 7]);
        if (k < 1) requestAnimationFrame(tick); else done();
      };
      tick();
    });
    if (mine !== run) return;
    moving = false; gold[light - 1].style.strokeDasharray = ''; put(points[at]);
    li.classList.remove('asleep'); li.classList.add('lit'); sfx('win');
    for (let i = 0; i < 16; i++) { const s = el('span', 'petal'); s.style.setProperty('--a', `${i * 22.5}deg`); s.style.setProperty('--d', `${1.5 + (i % 3) * .35}`); s.style.background = ['#ffb21e', '#e8730c', '#d2303c'][i % 3]; li.append(s); }
    (li.firstChild as HTMLElement).focus({ preventScroll: true });
  }
}
