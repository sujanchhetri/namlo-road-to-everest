// What the village shop sells, and what the porter wears. Marigolds to spend: the best count of every stage, less what was bought.
import { rules } from './difficulty.js';
import { worlds } from './levels/index.js';
import { worldGold, owned, wear, extra, keepWares } from './save.js';
export const WARES = [
  { id: 'red', kind: 'topi', name: 'Red topi', about: 'The one you set out in.', price: 0 },
  { id: 'dhaka', kind: 'topi', name: 'Dhaka topi', about: 'Handwoven in Palpa, in pink, orange and black.', price: 60 },
  { id: 'bhadgaunle', kind: 'topi', name: 'Bhadgaunle topi', about: 'Plain black, the pride of Bhaktapur.', price: 60 },
  { id: 'wool', kind: 'topi', name: 'Knitted hat', about: 'Warm wool with ear flaps and tassels.', price: 90 },
  { id: 'straw', kind: 'topi', name: 'Straw hat', about: 'For long days in the rice and the tea.', price: 90 },
  { id: 'mala', kind: 'topi', name: 'Marigold crown', about: 'Every day is Tihar.', price: 140 },
  { id: 'plain', kind: 'doko', name: 'Bamboo doko', about: 'Hajurba\'s own basket.', price: 0 },
  { id: 'mithila', kind: 'doko', name: 'Mithila doko', about: 'Painted with fish and flowers, as in Janakpur.', price: 80 },
  { id: 'flags', kind: 'doko', name: 'Prayer flag doko', about: 'Five colours that flutter as you run.', price: 100 },
  { id: 'cloth', kind: 'doko', name: 'Dhaka doko', about: 'Wrapped in bright woven cloth.', price: 120 },
  { id: 'peacock', kind: 'doko', name: 'Danphe doko', about: 'All the colours of the national bird.', price: 160 },
  { id: 'brass', kind: 'doko', name: 'Brass doko', about: 'Beaten in Patan. It shines. It is not heavy, honest.', price: 220 },
  { id: 'flask', kind: 'gear', name: 'Tea flask', about: 'Chiya lasts three seconds longer.', price: 90 },
  { id: 'shoes', kind: 'gear', name: 'Grippy shoes', about: 'Half as much sliding on ice and mud.', price: 110 },
  { id: 'net', kind: 'gear', name: 'Flower net', about: 'Picks marigolds from a little further away.', price: 120 },
  { id: 'rope', kind: 'gear', name: 'Longer strap', about: 'Hooks onto rings from a little further away.', price: 130 },
  { id: 'lunch', kind: 'gear', name: 'Lunch box', about: 'Each momo gives two hearts, not one.', price: 160 },
  { id: 'heart', kind: 'gear', name: 'Hajurba\'s amulet', about: 'One more heart, on every level.', price: 280 },
];
const FREE = WARES.filter(w => !w.price).map(w => w.id);
export const owns = id => owned.includes(id) || FREE.includes(id);
export const purse = () => Math.max(0, worlds.reduce((n, _, i) => n + worldGold(i), 0) + Object.values(extra).reduce((n, k) => n + k, 0) - WARES.reduce((n, w) => n + (owned.includes(w.id) ? w.price : 0), 0));
export const wearing = kind => (owns(wear[kind]) ? wear[kind] : WARES.find(w => w.kind === kind).id);
export function buy(id) {                        // says whether there were enough marigolds
  const w = WARES.find(q => q.id === id);
  if (owns(id) || purse() < w.price) return false;
  owned.push(id); if (w.kind !== 'gear') wear[w.kind] = id; keepWares(); return true;
}
export function put(id) { const w = WARES.find(q => q.id === id); if (owns(id)) { wear[w.kind] = id; keepWares(); } }
export const hearts = () => rules().hearts + (owns('heart') ? 1 : 0);     // a full set
