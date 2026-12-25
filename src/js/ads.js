// Rewarded ads. Only the app from Google Play has them (see src-tauri/ads): everywhere else adsOn() stays false and nothing is offered.
import { read, write } from './store.js';
import { extra, keep } from './save.js';
import { hush } from './audio.js';
export const GIFT = 25, DAILY = 5;               // marigolds for one ad in the shop, and how many ads a day pay them
const KEY = 'namlo.ads', core = window.__TAURI__?.core, today = () => new Date().toDateString();
let on = false, busy = false;
core?.invoke('has_ads').then(v => { on = v === true; }, () => {});
export const adsOn = () => on;
const count = () => { const s = read(KEY); return s?.day === today() ? s.n : 0; };
export const giftsLeft = () => (on ? Math.max(0, DAILY - count()) : 0);
export async function watchAd() {                // true when it was watched to the end
  if (!on || busy) return false;
  busy = true; hush(true);
  try { return (await core.invoke('watch_ad')) === true; } catch { return false; } finally { busy = false; hush(false); }
}
export async function watchForGift() {
  if (!giftsLeft() || !(await watchAd())) return false;
  write(KEY, { day: today(), n: count() + 1 }); extra.ads = (extra.ads ?? 0) + GIFT; keep(); return true;
}
