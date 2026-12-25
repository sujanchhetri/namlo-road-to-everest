// The story, as short panels: [title, text, pictures]. Pictures are named in draw/icons.js; the ones called sketch- are in img/story/.
import { coarse } from './config.js';
export const INTRO = [
  ['Hajurba\'s dream', 'Your grandfather carried loads to Everest Base Camp all his life, but he never stood on the summit.', ['sketch-basecamp']],
  ['The notebook', '"Why did you never go up?" you ask. He hands you an old notebook. Most of its pages are gone. "I left them along the way," he says.', ['notebook']],
  ['A promise', 'He gives you his namlo, a khada and the flag of Nepal. "Leave these two at the top for me."', ['doko', 'khada', 'flag']],
  ['The long way up', 'Everest takes money, gear and strength. So you will carry loads across Nepal, save Rs 65,000 and look for the missing pages.', ['purse']],
];
// Hajurba's notebook: one chapter for each world, found when its job is done.
export const PAGES = {
  pokhara: [
    ['A page in the pagoda', '"My first load. The doko was bigger than I was. A boy named Pasang laughed at me all along the lake, and then he took half of it."', ['sketch-lake']],
    ['Two porters', '"After that, nobody in Pokhara ever hired one of us without the other."'],
  ],
  chitwan: [
    ['A page in the watchtower', '"Medicine for a village past the jungle. Pasang sang all night to keep the tigers away. I think it worked. No tiger could listen to that."', ['sketch-tower']],
    ['The white line', '"At sunrise the mist opened, and far in the north we saw a line of snow. One day, said Pasang, we will stand on top of that. We shook hands on it."'],
  ],
  kathmandu: [
    ['A page behind the masks', '"A climbing team is hiring two porters for Everest. All the way to the top! I bought a khada for the summit this evening. Pasang bought the sweets."', ['sketch-letter']],
    ['The torn page', 'The next page has been torn out. "Ask Pasang," says the dancer. "He went north, to Mustang, a long time ago."', ['notebook']],
  ],
  mustang: [
    ['The man at the gate', '"So you are his grandchild," says the old man with the crutch. "I am Pasang. I tore that page out. He would never have told you himself."', ['sketch-pasang']],
    ['What happened in the Icefall', '"The sky was clear and the summit was open. Then I fell, and my leg broke. The team went on. Your Hajurba emptied his doko, put me in it, and carried me down."', ['sketch-carry']],
    ['The other way', '"It took him two days. He never complained, and he never told anyone. Go to Ilam. The last page was not written by him."'],
  ],
  ilam: [
    ['A page in your grandmother\'s hand', 'Her sister has kept it safe. "He came here to pick tea, as far from the mountain as he could get. He was the only man I ever met who carried his own silence in a basket."', ['sketch-tea']],
    ['The promise', '"I asked him for one thing: whatever you carry, always come home. So he never went back up. He kept that promise for fifty years."', ['sketch-letter']],
    ['Your turn', '"But the promise was his, not yours," her sister says. "Go up. Only, come home too."', ['khada', 'flag']],
  ],
};
export const POWERS = {
  leap: { name: 'Monkey leap', from: 'Thulo Bandar shows you his trick.', how: 'Press Jump again in the air to jump twice.' },
  charge: { name: 'Rhino charge', from: 'Gaida lends you his strength.', how: `Press ${coarse ? 'Charge' : 'C or L'} to dash. It knocks animals aside and smashes rocks.` },
  mask: { name: 'Lakhey\'s mask', from: 'The Lakhey gives you a mask of your own.', how: 'It takes one hit for you, and comes back at every checkpoint.' },
  coat: { name: 'Snow leopard coat', from: 'Hiun Chituwa leaves you a warm winter coat.', how: 'Hold Jump while falling to glide. It will keep out the cold on Everest too.' },
  cling: { name: 'Red panda grip', from: 'Habre shows you how he sleeps in the treetops.', how: 'Hold towards a wall to cling to it without slipping. You can even hold on to wet moss.' },
};
export const SUMMIT = [
  ['The top of the world', 'You raise the flag of Nepal, 8,848.86 metres above the sea. Then you tie the khada with two knots: one for Hajurba, and one for Pasang.', ['khada', 'flag']],
  ['A light on the mountain', 'Far below at Base Camp, an old man with a crutch sees a small light on the summit. He laughs, and sings all night. It is still terrible.', ['sketch-basecamp']],
  ['Home', 'You keep the promise. Hajurba is waiting outside when you come up the path. You put the namlo back in his hands, and he finds a little snow at the bottom of the doko.', ['sketch-home']],
  ['The last page', 'He opens the notebook where the paper is still clean, and holds out the pencil. "This one is yours," he says.', ['notebook']],
];
