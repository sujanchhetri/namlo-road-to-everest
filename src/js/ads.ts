// Rewarded ads. Only the app from Google Play has them (see src-tauri/ads): everywhere else adsOn() stays false and nothing is offered.
import { read, write } from './store.ts';
import { extra, keep } from './save.ts';
import { hush } from './audio.ts';
export const GIFT = 25, DAILY = 5;               // marigolds for one ad in the shop, and how many ads a day pay them
type Core = { invoke(what: string): Promise<unknown> };
const KEY = 'namlo.ads', core = (globalThis as any).__TAURI__?.core as Core | undefined, today = () => new Date().toDateString();
let on = false, busy = false;
core?.invoke('has_ads').then(v => { on = v === true; }, () => {});
export const adsOn = () => on;
const count = () => { const s = read(KEY); return s?.day === today() ? s.n : 0; };
export const giftsLeft = () => (on ? Math.max(0, DAILY - count()) : 0);
export async function watchAd() {                // true when it was watched to the end
  if (!on || busy) return false;
  const veil = document.createElement('div'); veil.className = 'veil'; veil.textContent = 'Looking for an ad...'; veil.setAttribute('role', 'status');
  document.getElementById('stage')!.parentNode!.append(veil);   // nothing else can be tapped until the ad is over
  busy = true; hush(true);
  try { return (await core!.invoke('watch_ad')) === true; } catch { return false; } finally { busy = false; hush(false); veil.remove(); }
}
export const watching = () => busy;
export const thank = (n: number) => { extra.ads = (extra.ads ?? 0) + n; keep(); };   // marigolds for the shop
export const NONE = 'No reward this time. The ad was closed early, or there was none to show.';
export async function watchForGift() {
  if (!giftsLeft() || !(await watchAd())) return false;
  write(KEY, { day: today(), n: count() + 1 }); thank(GIFT); return true;
}
