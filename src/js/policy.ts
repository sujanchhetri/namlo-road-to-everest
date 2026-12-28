// The privacy policy, over the title screen. Its words come from privacy.html, see tools/bundle.mjs.
import { plainLinks } from './links.ts';
const $ = (i: string) => document.getElementById(i)!;
export const policyShown = () => !$('policy').hidden;
export function closePolicy() { $('policy').hidden = true; $('privacy').focus({ preventScroll: true }); }
export function openPolicy() {
  plainLinks($('policy')); $('policyBack').onclick = closePolicy;
  $('policy').hidden = false; $('policy').scrollTop = 0; $('policyBack').focus({ preventScroll: true });
}
