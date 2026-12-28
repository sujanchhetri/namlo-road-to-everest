// The gallery: real places in Nepal, each with a picture and a few facts. They open as the story reaches them.
import type { Panel } from './types.ts';
import { game } from './state.ts';
import { worlds } from './levels/index.ts';
import { isDone, once, wasSeen } from './save.ts';
import { PAGES } from './story.ts';
import { picture } from './draw/icons.ts';
import { el } from './map.ts';
const $ = (i: string) => document.getElementById(i)!;
// id: the picture in img/gallery/. camp: the checkpoint that opens it, or none for the end of the world.
export type Place = { id: string; camp?: number; name: string; text: string };
export const PLACES: Record<string, Place[]> = {
  pokhara: [
    { id: 'phewa', camp: 1, name: 'Phewa Lake', text: 'Pokhara grew up along this lake. On a still morning it holds the whole Annapurna range upside down, and wooden boats cross to a small island temple.' },
    { id: 'machhapuchhre', camp: 3, name: 'Machhapuchhre', text: 'The Fishtail, 6,993 metres. The mountain is sacred, and nobody is allowed to climb to its summit.' },
    { id: 'devis-falls', camp: 4, name: 'Devi\'s Falls', text: 'Known locally as Patale Chhango, the underworld waterfall: the water drops into a hole in the rock and runs on underground.' },
    { id: 'peace-pagoda', name: 'World Peace Pagoda', text: 'A white stupa on the ridge south of the lake, with four golden Buddhas, each looking a different way.' },
  ],
  chitwan: [
    { id: 'rapti', camp: 2, name: 'The Rapti river', text: 'Its floodplain is the edge of Chitwan, Nepal\'s first national park, founded in 1973. People still cross in dugout canoes.' },
    { id: 'simal', camp: 6, name: 'The sal forest', text: 'Tall sal trees cover most of the park. Among them stand the silk cotton trees, or simal, which flower red before their leaves come.' },
    { id: 'rhino', name: 'The one-horned rhinoceros', text: 'Once nearly lost from Nepal, it came back through years of protection. Most of the country\'s rhinos live in Chitwan.' },
  ],
  kathmandu: [
    { id: 'swayambhu', camp: 1, name: 'Swayambhu', text: 'The stupa on the hill west of the city. The story says that it rose by itself from a lotus, when the whole valley was a lake.' },
    { id: 'dharahara', camp: 6, name: 'Dharahara', text: 'The white watchtower first went up in the 1820s. It fell in the 2015 earthquake, and it has been built again beside the old stump.' },
    { id: 'rani-pokhari', camp: 9, name: 'Rani Pokhari', text: 'The Queen\'s Pond, made in 1670 by King Pratap Malla to comfort his queen after they lost their son.' },
    { id: 'durbar', name: 'Durbar Square and Indra Jatra', text: 'Every autumn the old palace square fills for Indra Jatra. Masked Lakhey dancers run through the streets, and the living goddess Kumari rides in her chariot.' },
  ],
  mustang: [
    { id: 'kali-gandaki', camp: 2, name: 'The Kali Gandaki', text: 'The river runs between Dhaulagiri and Annapurna, through one of the deepest valleys on Earth. Each day by late morning a hard wind blows up it.' },
    { id: 'sky-caves', camp: 6, name: 'The sky caves', text: 'Thousands of caves are cut into the cliffs of Upper Mustang, many far out of reach. People were using some of them more than two thousand years ago.' },
    { id: 'lo-manthang', name: 'Lo Manthang', text: 'The walled capital of the old kingdom of Lo, with whitewashed houses, red monasteries and firewood stacked along every roof.' },
  ],
  ilam: [
    { id: 'kanyam', camp: 2, name: 'The tea gardens of Kanyam', text: 'Tea has grown in Ilam since the 1860s. The bushes are clipped flat and picked by hand, two leaves and a bud at a time.' },
    { id: 'bamboo', camp: 6, name: 'The cloud forest', text: 'Bamboo, moss and rhododendron, or laliguras, the national flower. Red pandas sleep through the day in the treetops.' },
    { id: 'red-panda', camp: 13, name: 'The red panda', text: 'Called habre in Nepali. It lives mostly on bamboo, and stands up on two legs with its arms in the air when it is frightened.' },
    { id: 'sandakpur', name: 'Sunrise from Sandakpur', text: 'From this ridge at 3,636 metres you can see Kanchenjunga, Everest, Lhotse and Makalu: four of the five highest mountains in the world.' },
  ],
  rara: [
    { id: 'rara', camp: 3, name: 'Rara Lake', text: 'The biggest lake in Nepal, 2,990 metres up and 167 metres deep. It lies in Rara National Park, the smallest national park in the country.' },
    { id: 'blue-pine', camp: 7, name: 'The blue pine forest', text: 'Blue pine covers most of the hills around the lake, mixed with spruce, juniper and rhododendron.' },
    { id: 'sinja', camp: 9, name: 'The Sinja valley', text: 'South of Rara, in Jumla. It held the capital of the Khasa kingdom between the 12th and 14th centuries, and the Nepali language is said to come from here.' },
    { id: 'danphe', name: 'The danphe', text: 'The Himalayan monal, national bird of Nepal. Only the male shines in all these colours. With its strong curved beak it digs for roots, even through snow.' },
    { id: 'murma', name: 'Murma Top', text: 'A viewpoint about 3,630 metres up. From here the whole lake lies below you, blue in the middle of its forest.' },
  ],
  lumbini: [
    { id: 'ashoka-pillar', camp: 4, name: 'The Ashoka pillar', text: 'Emperor Ashoka came here in the third century BC and had this sandstone pillar put up. The writing on it says that the Buddha was born in this place.' },
    { id: 'lumbini-cranes', camp: 6, name: 'The sarus cranes', text: 'The tallest flying birds in the world. About nine in ten of Nepal\'s sarus cranes live on the plain around Lumbini, where farmers think that they bring luck and good harvests.' },
    { id: 'lumbini', camp: 8, name: 'The Maya Devi Temple', text: 'It protects the spot where the Buddha is believed to have been born. Under its floor lie the bricks of much older temples, and beside it is the pond where his mother is said to have bathed.' },
    { id: 'tilaurakot', name: 'Tilaurakot', text: 'The walls of an old city about 27 kilometres west of Lumbini. Many scholars believe that it was Kapilavastu, where Prince Siddhartha lived until he was 29, before he became the Buddha.' },
  ],
  janakpur: [
    { id: 'janakpur-ponds', camp: 1, name: 'The city of ponds', text: 'Janakpur has more than seventy old ponds, with steps down to the water. Pilgrims come to bathe in the most sacred ones, Ganga Sagar and Dhanush Sagar.' },
    { id: 'janakpur-railway', camp: 5, name: 'The Janakpur railway', text: 'Small narrow-gauge trains ran here from 1937 until 2014. Then the line to Jaynagar in India was rebuilt wider, and passengers have been riding on it again since 2022.' },
    { id: 'mithila', name: 'Mithila painting', text: 'For generations the women of Mithila have painted the mud walls of their homes for weddings and festivals, and mothers teach their daughters. Fish, peacocks and elephants bring good fortune.' },
    { id: 'janaki', name: 'Janaki Mandir', text: 'A queen of Tikamgarh in India had this white temple built, and it was finished in 1910. It has three storeys and sixty rooms. Each year, in November or December, the wedding festival of Vivah Panchami fills the city.' },
  ],
  everest: [
    { id: 'base-camp', camp: 3, name: 'Everest Base Camp', text: 'A village of tents on the Khumbu Glacier, about 5,364 metres up. It is put up every spring and taken away again.' },
    { id: 'icefall', camp: 4, name: 'The Khumbu Icefall', text: 'A frozen river that never stops moving. Sherpa teams known as the Icefall Doctors fix the ladders and ropes through it each season.' },
    { id: 'south-col', camp: 8, name: 'The South Col', text: 'The last camp, at about 7,900 metres. Climbers leave from here in the dark to reach the summit after sunrise.' },
    { id: 'sagarmatha', name: 'Sagarmatha', text: 'The highest place on Earth, 8,848.86 metres. Nepal and China each measured it, then announced one height together in 2020. In Tibetan it is Chomolungma.' },
  ],
};
export const open = (i: number, p: Place) => isDone(i) || wasSeen('view:' + p.id);
export function discover(i: number, camp: number) {              // opens the pictures that belong to a checkpoint, and names the newest
  let name = '';
  for (const p of (game.stage === 0 && !game.job && PLACES[worlds[i]?.id]) || []) if (p.camp! <= camp && once('view:' + p.id) && !isDone(i)) name = p.name;
  return name;
}
const src = (p: Place) => `img/gallery/${p.id}.jpg`;
let back: HTMLElement | null = null;

function view(i: number, list: Place[], k: number) {                      // one picture, large
  const p = list[k], box = $('photo'), img = new Image(), text = el('div', 'about'), bar = el('div', 'turn');
  img.src = src(p); img.alt = p.name; text.append(el('h2', '', p.name), el('p', '', p.text));
  const step = (label: string, d: number) => { const b = el('button', '', label); b.onclick = () => view(i, list, (k + d + list.length) % list.length); return b; };
  const close = el('button', 'main', 'Close'); close.onclick = shut;
  bar.append(...(list.length > 1 ? [step('Previous', -1), close, step('Next', 1)] : [close])); text.append(bar);
  box.replaceChildren(img, text); box.hidden = false; close.focus();
}
function shut() { $('photo').hidden = true; back?.focus(); }
export const galleryShown = () => !$('gallery').hidden;
export function closeGallery() { if (!$('photo').hidden) shut(); else { $('gallery').hidden = true; $('third').focus(); } }
export function openGallery(read: (panels: Panel[]) => void) {              // read(panels): shows a chapter of the notebook again
  const all = worlds.flatMap((w, i) => PLACES[w.id].map((p): [number, Place] => [i, p])), found = all.filter(a => open(...a)).map(a => a[1]), body = el('div', 'chapters');
  worlds.forEach((w, i) => {
    const part = el('section'), head = el('div', 'head'), grid = el('div', 'grid');
    head.append(el('h2', '', w.name));
    if (PAGES[w.id] && isDone(i)) { const b = el('button', 'page'); b.append(picture('notebook'), 'Read the page'); b.onclick = () => { $('gallery').hidden = true; read(PAGES[w.id]); }; head.append(b); }
    for (const p of PLACES[w.id]) {
      const b = el('button', 'shot'), yes = open(i, p);
      if (yes) { const img = new Image(); img.src = src(p); img.alt = ''; img.loading = 'lazy'; b.append(img, el('span', '', p.name)); b.onclick = () => { back = b; view(i, found, found.indexOf(p)); }; }
      else { b.disabled = true; b.append(el('i', '', '?'), el('span', '', p.camp ? `Checkpoint ${p.camp} in ${w.name}` : `Finish ${w.name}`)); }
      grid.append(b);
    }
    part.append(head, grid); body.append(part);
  });
  const top = el('header'), b = el('button', '', 'Back'); b.onclick = closeGallery; top.append(b, el('h1', '', 'Beautiful Nepal'), el('span', 'count', `${found.length} of ${all.length}`));
  $('gallery').querySelector('div')?.remove(); $('gallery').querySelector('header')?.remove(); $('gallery').prepend(top, body); $('photo').hidden = true; $('gallery').hidden = false; $('gallery').scrollTop = 0; b.focus();
}
