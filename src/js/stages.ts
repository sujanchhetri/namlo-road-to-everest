// The four stages of a world, on a sheet over the map.
import type { Stage, World } from './types.ts';
import { goldIn } from './world.ts';
import { el, marigolds } from './map.ts';
import { fmt } from './text.ts';
const $ = (i: string) => document.getElementById(i)!;
let back: HTMLElement | null = null;

export const sheetShown = () => !$('sheet').hidden;
export function closeSheet() { $('sheet').hidden = true; back?.focus({ preventScroll: true }); }
// What the map and the sheet show of each world. main.ts makes them.
export type StageCard = { data: Stage; name?: string; about?: string; boss?: string; open: boolean; needs?: string; done: boolean; next: boolean; best?: number; gold?: number; camp?: number };
export type JobCard = { name: string; about: string; kind: string; open: boolean; paid: number; most: number; go: () => void };
export type Stop = { id: string; name: string; intro: string; data: World; open: boolean; done: boolean; next: boolean; stages: StageCard[]; jobs: JobCard[]; locked: string };
export type Pick = (world: number, stage: number) => void;
export function sheet(world: Stop, pick: (stage: number) => void, from: HTMLElement) {       // pick(k): plays stage k
  back = from;
  const box = el('div'), list = el('ol'), close = el('button', 'shut', 'Back'); close.onclick = closeSheet;
  world.stages.forEach((s, k) => {
    const li = el('li'), b = el('button', 'stage'), text = el('span', 'about'), small = el('small');
    if (s.best) small.append(el('i', '', `Best ${fmt(s.best)}`));
    if (s.done) small.append(marigolds(s.gold ?? 0, goldIn(s.data)));
    if (s.camp) small.append(el('i', '', `Checkpoint ${s.camp} of ${s.data.camps.length - 1}`));
    if (!s.open) small.append(s.needs ?? `Finish ${world.stages[k - 1].name}`);
    text.append(el('b', '', s.name), el('span', '', s.about), small);
    b.append(el('span', 'num', k + 1), text); b.disabled = !s.open; b.className = ['stage', s.done && 'won', s.next && s.open && 'now'].filter(Boolean).join(' ');
    b.onclick = () => { $('sheet').hidden = true; pick(k); };
    li.append(b); list.append(li);
  });
  box.append(el('h2', '', world.name), list);
  if (world.jobs[0]?.open) {
    const row = el('div', 'jobs');
    for (const j of world.jobs) {
      const b = el('button', j.paid ? 'job won' : 'job'), small = el('small'); small.append(j.kind === 'delivery' ? 'Timed delivery' : 'Rescue', marigolds(j.paid, j.most)); b.append(el('b', '', j.name), small); b.title = j.about; b.onclick = () => { $('sheet').hidden = true; j.go(); }; row.append(b);
    }
    box.append(el('h3', '', 'Side jobs'), row);
  } else box.append(el('p', 'soon', 'Finish all four to open two side jobs.'));
  box.append(close); $('sheet').replaceChildren(box); $('sheet').hidden = false;
  $('sheet').onclick = e => { if (e.target === $('sheet')) closeSheet(); };
  (list.querySelector<HTMLElement>('.now') ?? list.querySelector<HTMLElement>('.stage'))!.focus({ preventScroll: true });
}
