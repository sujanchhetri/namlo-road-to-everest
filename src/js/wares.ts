// What the village shop sells, and what the porter wears. Marigolds to spend: the best count of every stage, less what was bought.
import { rules } from './difficulty.ts';
import { worlds } from './levels/index.ts';
import { worldGold, owned, wear, extra, keep } from './save.ts';
export type Ware = { id: string; kind: string; name: string; about: string; price: number };
export const WARES: Ware[] = [
  { id: 'red', kind: 'topi', name: 'Red topi', about: 'The one you set out in.', price: 0 },
  { id: 'dhaka', kind: 'topi', name: 'Dhaka topi', about: 'Handwoven in Palpa, in pink, orange and black.', price: 60 },
  { id: 'bhadgaunle', kind: 'topi', name: 'Bhadgaunle topi', about: 'Plain black, the pride of Bhaktapur.', price: 60 },
  { id: 'wool', kind: 'topi', name: 'Knitted hat', about: 'Warm wool with ear flaps and tassels.', price: 90 },
  { id: 'straw', kind: 'topi', name: 'Straw hat', about: 'For long days in the rice and the tea.', price: 90 },
  { id: 'mala', kind: 'topi', name: 'Marigold crown', about: 'Every day is Tihar.', price: 140 },
  { id: 'band', kind: 'topi', name: 'Fighter\'s headband', about: 'Tie it tight. Training starts now.', price: 60 },
  { id: 'ears', kind: 'topi', name: 'Cat ears', about: 'The monkeys will not know what to think.', price: 70 },
  { id: 'storm', kind: 'topi', name: 'Storm hair', about: 'It stands up by itself when you are determined.', price: 100 },
  { id: 'fox', kind: 'topi', name: 'Fox mask', about: 'From a summer festival far away, worn on the side.', price: 110 },
  { id: 'captain', kind: 'topi', name: 'Captain\'s hat', about: 'Nepal has no sea. Every captain needs a dream.', price: 130 },
  { id: 'cotton', kind: 'suit', name: 'Cotton daura suruwal', about: 'Washed soft. Hajurba wore one just like it.', price: 0 },
  { id: 'hill', kind: 'suit', name: 'Green hill set', about: 'A daura suruwal the colour of Ilam after rain.', price: 80 },
  { id: 'velvet', kind: 'suit', name: 'Velvet waistcoat', about: 'Deep red velvet over a clean white daura suruwal.', price: 90 },
  { id: 'formal', kind: 'suit', name: 'Black coat set', about: 'A dark coat over a pressed daura suruwal, for big days.', price: 100 },
  { id: 'dhakaset', kind: 'suit', name: 'Dhaka daura suruwal', about: 'Handwoven cloth from the collar to the ankles.', price: 120 },
  { id: 'brocade', kind: 'suit', name: 'Brocade daura suruwal', about: 'Gold thread on cream, as for a wedding.', price: 140 },
  { id: 'leather', kind: 'feet', name: 'Old leather shoes', about: 'They know the way.', price: 0 },
  { id: 'canvas', kind: 'feet', name: 'White canvas shoes', about: 'For football after the last delivery.', price: 50 },
  { id: 'hemp', kind: 'feet', name: 'Hemp shoes', about: 'Made in Nepal from hemp cloth. Light on the path.', price: 60 },
  { id: 'nettle', kind: 'feet', name: 'Nettle shoes', about: 'Cloth from the Himalayan giant nettle. No, it does not sting.', price: 70 },
  { id: 'dhakashoes', kind: 'feet', name: 'Dhaka shoes', about: 'Made in Nepal from handwoven Dhaka cloth.', price: 80 },
  { id: 'felt', kind: 'feet', name: 'Felt boots', about: 'Wool felted by hand in Nepal, warm to the ankle.', price: 80 },
  { id: 'bare', kind: 'scarf', name: 'No scarf', about: 'Nothing to catch the wind.', price: 0 },
  { id: 'ninja', kind: 'scarf', name: 'Ninja scarf', about: 'Long, crimson, and always blowing in the wind.', price: 70 },
  { id: 'guras', kind: 'scarf', name: 'Laliguras scarf', about: 'Pink, with the national flower along it.', price: 80 },
  { id: 'thunder', kind: 'scarf', name: 'Thunder scarf', about: 'Dark blue, with a bolt down the middle.', price: 90 },
  { id: 'cape', kind: 'scarf', name: 'Captain\'s cape', about: 'For standing on ridges and looking at the horizon.', price: 130 },
  { id: 'quiet', kind: 'trail', name: 'No trail', about: 'Only footprints.', price: 0 },
  { id: 'lines', kind: 'trail', name: 'Speed lines', about: 'As if someone had drawn you in a hurry.', price: 60 },
  { id: 'petals', kind: 'trail', name: 'Petal trail', about: 'Laliguras petals wherever you run.', price: 90 },
  { id: 'bolts', kind: 'trail', name: 'Lightning trail', about: 'Small sparks. Quite safe near the doko.', price: 110 },
  { id: 'spirit', kind: 'trail', name: 'Spirit flame', about: 'A blue glow, for the last stretch of a hard climb.', price: 150 },
  { id: 'plain', kind: 'doko', name: 'Bamboo doko', about: 'Hajurba\'s own basket.', price: 0 },
  { id: 'mithila', kind: 'doko', name: 'Mithila doko', about: 'Painted with fish and flowers, as in Janakpur.', price: 80 },
  { id: 'flags', kind: 'doko', name: 'Prayer flag doko', about: 'Five colours that flutter as you run.', price: 100 },
  { id: 'cloth', kind: 'doko', name: 'Dhaka doko', about: 'Wrapped in bright woven cloth.', price: 120 },
  { id: 'peacock', kind: 'doko', name: 'Danphe doko', about: 'All the colours of the national bird.', price: 160 },
  { id: 'brass', kind: 'doko', name: 'Brass doko', about: 'Beaten in Patan. It shines. It is not heavy, honest.', price: 220 },
  { id: 'noodle', kind: 'doko', name: 'Noodle cup doko', about: 'Ready in three minutes. Please do not eat the load.', price: 90 },
  { id: 'chest', kind: 'doko', name: 'Treasure chest', about: 'The map says X marks the summit.', price: 130 },
  { id: 'night', kind: 'doko', name: 'Moonlit doko', about: 'A full moon and a sky of stars.', price: 140 },
  { id: 'flask', kind: 'gear', name: 'Tea flask', about: 'Chiya lasts three seconds longer.', price: 90 },
  { id: 'shoes', kind: 'gear', name: 'Grippy shoes', about: 'Half as much sliding on ice and mud.', price: 110 },
  { id: 'net', kind: 'gear', name: 'Flower net', about: 'Picks marigolds from a little further away.', price: 120 },
  { id: 'rope', kind: 'gear', name: 'Longer strap', about: 'Hooks onto rings from a little further away.', price: 130 },
  { id: 'lunch', kind: 'gear', name: 'Lunch box', about: 'Each momo gives two hearts, not one.', price: 160 },
  { id: 'heart', kind: 'gear', name: 'Hajurba\'s amulet', about: 'One more heart, on every level.', price: 280 },
];
const FREE = WARES.filter(w => !w.price).map(w => w.id);
export const owns = (id: string) => owned.includes(id) || FREE.includes(id);
export const purse = () => Math.max(0, worlds.reduce((n, _, i) => n + worldGold(i), 0) + Object.values(extra).reduce((n, k) => n + k, 0) - WARES.reduce((n, w) => n + (owned.includes(w.id) ? w.price : 0), 0));
export const wearing = (kind: string) => (owns(wear[kind]) ? wear[kind] : WARES.find(w => w.kind === kind)!.id);
export function buy(id: string) {                        // says whether there were enough marigolds
  const w = WARES.find(q => q.id === id)!;
  if (owns(id) || purse() < w.price) return false;
  owned.push(id); if (w.kind !== 'gear') wear[w.kind] = id; keep(); return true;
}
export function put(id: string) { const w = WARES.find(q => q.id === id)!; if (owns(id)) { wear[w.kind] = id; keep(); } }
export const hearts = () => rules().hearts + (owns('heart') ? 1 : 0);     // a full set
