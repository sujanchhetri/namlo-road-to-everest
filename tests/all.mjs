// Runs the bot over every stage, on Normal or on the levels named: node tests/all.mjs [easy] [normal] [hard]
import { execFile } from 'node:child_process';
import { availableParallelism } from 'node:os';
import './stubs.mjs';
const { worlds } = await import('../src/js/levels/index.js'), { JOBS } = await import('../src/js/levels/jobs.js');
const ranks = process.argv.slice(2).length ? process.argv.slice(2) : ['normal'], jobs = ranks.flatMap(r => worlds.flatMap((w, i) => w.stages.map((_, s) => [i, s, r])));
jobs.push(...[0, 1, 2, 3, 4, 5].map(k => ['practice', k]), ...JOBS.map((_, i) => ['job', i]), ...ranks.flatMap(r => [0, 1, 2, 3, 4, 5, 6, 7].map(k => ['rush', k, r])));
let bad = 0;
const work = async () => { for (let j; (j = jobs.shift());) await new Promise(done => execFile('node', [new URL('./bot.mjs', import.meta.url).pathname, ...j.map(String)], (e, out) => { if (e) bad++; process.stdout.write(out); done(); })); };
await Promise.all(Array.from({ length: availableParallelism() }, work));
process.exit(bad ? 1 : 0);
