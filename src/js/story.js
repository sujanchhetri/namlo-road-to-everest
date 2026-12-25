// The story, as short panels: [title, text, pictures]. Pictures are named in draw/icons.js.
import { coarse } from './config.js';
export const INTRO = [
  ['Hajurba\'s dream', 'Your grandfather carried loads to Everest Base Camp all his life, but he never stood on the summit.'],
  ['A promise', 'He gives you his namlo, a khada and the flag of Nepal. "Leave these two at the top for me," he says.', ['doko', 'khada', 'flag']],
  ['The long way up', 'Everest takes money, gear and strength. So you will carry loads across Nepal, save Rs 50,000 and grow stronger with every job.', ['purse']],
];
export const POWERS = {
  leap: { name: 'Monkey leap', from: 'Thulo Bandar shows you his trick.', how: 'Press Jump again in the air to jump twice.' },
  charge: { name: 'Rhino charge', from: 'Gaida lends you his strength.', how: `Press ${coarse ? 'Charge' : 'C or L'} to dash. It knocks animals aside and smashes rocks.` },
  mask: { name: 'Lakhey\'s mask', from: 'The Lakhey gives you a mask of your own.', how: 'It takes one hit for you, and comes back at every checkpoint.' },
  coat: { name: 'Snow leopard coat', from: 'Hiun Chituwa leaves you a warm winter coat.', how: 'Hold Jump while falling to glide. It will keep out the cold on Everest too.' },
};
export const SUMMIT = [
  ['The top of the world', 'You tie Hajurba\'s khada to the summit and raise the flag of Nepal beside it, 8,848.86 metres above the sea.'],
  ['Hajurba\'s dream', 'Far below, an old porter looks up at the mountain. He carried loads to its foot all his life. Today his khada flies at the top.', ['doko', 'khada']],
];
