// Makes dist/, the game as it is sent to players: src/ with its scripts joined into one file, and its styles into another, so that it opens fast.
// The scripts are TypeScript, so a browser cannot run src/ by itself. Run: npm run bundle
import { build } from 'esbuild';
import { cp, readFile, rm, writeFile } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await cp('src', 'dist', { recursive: true, filter: f => !/^src[\\/](js|css)([\\/]|$)/.test(f) });
const common = { bundle: true, minify: true, legalComments: 'none', external: ['../img/*', '../fonts/*'], logLevel: 'warning' };
await build({ ...common, entryPoints: ['src/js/main.ts', 'src/js/privacy.ts'], outdir: 'dist/js', format: 'esm', target: 'es2022' });
let page = (await readFile('src/index.html', 'utf8')).replaceAll('\r\n', '\n');        // git gives Windows other line ends
const sheets = [...page.matchAll(/<link rel="stylesheet" href="(css\/[^"]+)">\n/g)];
await build({ ...common, stdin: { contents: sheets.map(s => `@import "./${s[1]}";`).join('\n'), resolveDir: 'src', loader: 'css' }, outfile: 'dist/css/style.css' });
await build({ ...common, entryPoints: ['src/css/privacy.css'], outdir: 'dist/css' });
sheets.slice(1).forEach(s => { page = page.replace(s[0], ''); });
// The privacy policy is written once, in privacy.html, and the game carries a copy of its words to show on the title screen.
const policy = (await readFile('src/privacy.html', 'utf8')).match(/<h1>[\s\S]*(?=<\/main>)/)?.[0], empty = '<article></article>';
if (!policy || !page.includes(empty)) throw new Error('No place for the privacy policy: check tools/bundle.mjs');
page = page.replace(empty, () => `<article>${policy}</article>`);
if (sheets[0][1] !== 'css/style.css' || !page.includes('src="js/main.js"')) throw new Error('index.html has changed: check tools/bundle.mjs');
await writeFile('dist/index.html', page);
