// English and Nepali. The English text is the key, so anything without a translation simply stays in English.
import { read, write } from './store.js';
import NE from './words/index.js';
const KEY = 'namlo.language';
let lang = read(KEY) ?? (/^ne\b/.test(globalThis.navigator?.language) ? 'ne' : 'en');
export const nepali = () => lang === 'ne';
const digits = s => (nepali() ? String(s).replace(/\d/g, d => '०१२३४५६७८९'[d]) : String(s));
export const num = n => digits(n.toLocaleString('en'));
export const fmt = t => digits(Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'));
export const t = (s, v) => {                     // [name] in the text is filled in from v
  const w = (nepali() && NE[s]) || s;
  return v ? w.replace(/\[(\w+)\]/g, (_, k) => (typeof v[k] === 'number' ? num(v[k]) : v[k])) : w;
};
export function dressPage() {                    // the text that is written in index.html
  document.documentElement.lang = lang; document.title = t('Namlo: Road to Everest');
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = t(e.dataset.t);
  for (const e of document.querySelectorAll('[data-a]')) e.setAttribute('aria-label', t(e.dataset.a));
  if (nepali()) for (const f of ['500 17px Mukta', '700 17px Mukta', '400 30px "Yatra One"']) document.fonts?.load(f, 'नाम्लो');   // the canvas needs them ready
}
export function setLang(k) { lang = k; write(KEY, k); dressPage(); }
