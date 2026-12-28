// The story, as short panels: [title, text, pictures]. Pictures are named in draw/icons.js; the ones called sketch- are in img/story/.
import type { Panel, Power } from './types.ts';
export const INTRO: Panel[] = [
  ['Hajurba\'s dream', 'Your grandfather carried loads to Everest Base Camp all his life, but he never stood on the summit.', ['sketch-basecamp']],
  ['The notebook', '"Why did you never go up?" you ask. He hands you an old notebook. Most of its pages are gone. "I left them along the way," he says.', ['notebook']],
  ['A promise', 'He gives you his namlo, a khada and the flag of Nepal. "Leave these two at the top for me."', ['doko', 'khada', 'flag']],
  ['The long way up', 'Everest takes money, gear and strength. So you will carry loads across Nepal, save Rs 110,000 and look for the missing pages.', ['purse']],
];
// Hajurba's notebook: one chapter for each world, found when its job is done.
export const PAGES: Record<string, Panel[]> = {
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
    ['Your turn', '"But the promise was his, not yours," her sister says. "Go up. Only, come home too. And go by Rara first. He left something out of his notebook, and Pasang never could keep a secret."', ['khada', 'flag']],
  ],
  rara: [
    ['A page in Pasang\'s hand', '"The winter after the Icefall we carried letters around this lake. I was slow on my new crutch. He never once told me to hurry."', ['sketch-rara']],
    ['The mountain in the water', '"One morning the lake was so still that a whole white mountain stood in it, upside down. He walked into the shallows until his boots were on the summit. There, he said. Now we have been to the top."'],
    ['What he did not say', '"He laughed, and I pretended to believe him. He looked at that mountain in the water for a long time. So take him the real one. Your friend, Pasang."', ['khada', 'flag']],
  ],
  lumbini: [
    ['A page that smells of lamp oil', '"After the Icefall I could not sleep. I heard the ice every night. So I walked south until there were no mountains left, and I came to a garden where nobody raises his voice."', ['sketch-garden']],
    ['The question', '"I sat by the pond and asked myself if I was sorry. I had carried the wrong load down, people said: a friend, and not a flag. A crane walked past me through the water. It did not look sorry about anything."'],
    ['The answer', '"No. I would carry him again. That night I slept. In the morning somebody had put a marigold on my doko."', ['doko']],
  ],
  janakpur: [
    ['A page with coloured edges', '"We were married here, at the festival, with half of the plains looking on. She came all the way from the tea hills. I came with one clean shirt, and Pasang."', ['sketch-wedding']],
    ['The painted wall', '"The women painted us on a wall: two peacocks, two fish, and a small man with a very big basket. Behind him she had them paint a mountain. She said: so that he does not have to go and look for it."'],
    ['The last load', '"I walked past that mountain every day for a week and never said a word. She knew. If somebody ever goes up in my place, let them come this way first, and touch the wall for luck."', ['khada', 'flag']],
  ],
};
export const POWERS: Record<Power, { name: string; from: string; how: string }> = {
  leap: { name: 'Monkey leap', from: 'Thulo Bandar shows you his trick.', how: 'Press Jump again in the air to jump twice.' },
  charge: { name: 'Rhino charge', from: 'Gaida lends you his strength.', how: 'Press Charge to dash. It knocks animals aside and smashes rocks.' },
  mask: { name: 'Lakhey\'s mask', from: 'The Lakhey gives you a mask of your own.', how: 'It takes one hit for you, and comes back at every checkpoint.' },
  coat: { name: 'Snow leopard coat', from: 'Hiun Chituwa leaves you a warm winter coat.', how: 'Hold Jump while falling to glide. It will keep out the cold on Everest too.' },
  cling: { name: 'Red panda grip', from: 'Habre shows you how he sleeps in the treetops.', how: 'Hold towards a wall to cling to it without slipping. You can even hold on to wet moss.' },
  dive: { name: 'Danphe dive', from: 'Danphe Raja drops one shining feather for you.', how: 'Press Dive in the air to plunge. It breaks crusted snow and knocks over animals close by.' },
  wings: { name: 'Crane\'s wings', from: 'The great crane bows to you, and one of the flock will follow you from now on.', how: 'If you fall, the crane catches you and sets you down where you last stood. She rests until the next checkpoint.' },
  paint: { name: 'Painted step', from: 'The painted elephant dips her trunk in the colours and marks your feet.', how: 'After a double jump, press Jump once more: a painted fish appears under your feet for one more step.' },
};
export const SUMMIT: Panel[] = [
  ['The top of the world', 'You raise the flag of Nepal, 8,848.86 metres above the sea. Then you tie the khada with two knots: one for Hajurba, and one for Pasang.', ['khada', 'flag']],
  ['A light on the mountain', 'Far below at Base Camp, an old man with a crutch sees a small light on the summit. He laughs, and sings all night. It is still terrible.', ['sketch-basecamp']],
  ['Home', 'You keep the promise. Hajurba is waiting outside when you come up the path. You put the namlo back in his hands, and he finds a little snow at the bottom of the doko.', ['sketch-home']],
  ['The last page', 'He opens the notebook where the paper is still clean, and holds out the pencil. "This one is yours," he says.', ['notebook']],
];
