// Every text a player can see must have a Nepali translation, with the same names and keys filled in.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import './stubs.mjs';
const src = f => readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');
const NE = (await import('../src/js/words/index.js')).default, { worlds } = await import('../src/js/levels/index.js'), practice = (await import('../src/js/levels/practice.js')).default;
const { INTRO, PAGES, POWERS, SUMMIT } = await import('../src/js/story.js'), { PLACES } = await import('../src/js/gallery.js'), { WARES } = await import('../src/js/wares.js'), { BADGES } = await import('../src/js/badges.js'), { JOBS } = await import('../src/js/levels/jobs.js'), { LEVELS } = await import('../src/js/difficulty.js');
const need = new Set(), add = (...a) => a.forEach(s => s && need.add(s)), panels = l => (l ?? []).forEach(p => add(p[0], p[1]));
for (const d of [practice, ...worlds.flatMap(w => w.stages)]) {
  add(d.name, d.stage, d.about, d.intro, d.job?.text, d.boss?.name, d.boss?.won, d.boss?.tip, d.carry?.text); panels(d.after); panels(d.brief && [d.brief]);
  for (const q of d.tips) add(q[2], q[3]);
}
panels(INTRO); panels(SUMMIT); Object.values(PAGES).forEach(panels);
for (const p of Object.values(POWERS)) add(p.name, p.from, p.how, p.how.replace('C or L', 'Charge').replace('Down or S', 'Dive'));
for (const q of [...Object.values(PLACES).flat().map(p => ({ name: p.name, about: p.text })), ...WARES, ...BADGES, ...JOBS, ...LEVELS]) add(q.name, q.about);
for (const m of src('index.html').matchAll(/data-[ta]="([^"]+)"/g)) add(m[1]);
// and the text inside the code: whatever starts with a capital letter or has a space in it
const NOT = /^(M\d|M[$\d]|Mukta|Escape|Enter|Shift|Space|Arrow|Key|UTC|GET|English|\d|[a-z]|#|\.|\[data|translate|rotate|Rs$)|[<>=;]|\(\$|px|^ | $|^[A-Z]$|^[A-Z][a-z]+ ?\(/;
for (const f of ['main', 'ui', 'map', 'stages', 'shop', 'gallery', 'badge-page', 'badges', 'rush', 'player', 'boss', 'foes', 'hazards', 'effects', 'journey']) {
  const code = src(`js/${f}.js`).split('\n').filter(l => !l.startsWith('import')).join('\n').replace(/\/\/ .*$/gm, '');
  for (const m of code.matchAll(/\bt\('((?:[^'\\]|\\.)+)'/g)) add(m[1].replace(/\\'/g, '\''));
  for (const m of code.matchAll(/'((?:[^'\\\n]|\\.)+)'/g)) if (/^[A-Z+]/.test(m[1]) && !NOT.test(m[1])) add(m[1].replace(/\\'/g, '\''));
}
const missing = [...need].filter(s => !NE[s]);
for (const s of missing) console.log('missing:', JSON.stringify(s));
const holes = s => [...s.matchAll(/\[\w+\]|\{[^}]+\}/g)].map(m => m[0]).sort().join();
for (const [k, v] of Object.entries(NE)) { assert.equal(holes(k), holes(v), k); assert(!/[A-Za-z]{2,}/.test(v.replace(/\[\w+\]|\{[^}]+\}|Space|Shift/g, '')), `English left in: ${v}`); }
assert(!missing.length, `${missing.length} texts without Nepali`);
console.log(`PASS Nepali: ${need.size} texts`);
