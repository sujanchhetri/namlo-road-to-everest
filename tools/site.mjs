// Makes _site/, what GitHub Pages serves: the website from site/, with the game from dist/ in play/. Run: npm run site
// The apps and itch.io use dist/ alone, so nothing here reaches them.
import { cp, readFile, rm, writeFile } from 'node:fs/promises';
const HOME = 'https://sujan.najusdigital.com/namlo-road-to-everest/', out = '_site/';
await rm(out, { recursive: true, force: true });
await cp('site', out, { recursive: true });
await cp('dist', out + 'play', { recursive: true });
let game = await readFile('dist/index.html', 'utf8'); const title = '<title>Namlo: Road to Everest</title>';
if (!game.includes(title)) throw new Error('index.html has changed: check tools/site.mjs');
await writeFile(out + 'play/index.html', game.replace('href="img/favicon.png"', 'sizes="96x96" href="../namlo-96.png"').replace('href="img/apple-touch-icon.png"', 'href="../namlo-180.png"').replace(title, `<title>Play Namlo: Road to Everest free in your browser</title>\n<meta name="description" content="Play Namlo: Road to Everest, a free 2D platformer set across Nepal, in your browser on a phone or computer.">\n<link rel="canonical" href="${HOME}play/">`));
// The privacy policy keeps its old address: Google Play links to it.
for (const f of ['privacy.html', 'css/privacy.css', 'js/privacy.js', 'img/favicon.png', 'img/apple-touch-icon.png', 'fonts']) await cp('dist/' + f, out + f, { recursive: true });
await rm(out + 'play/privacy.html');
await writeFile(out + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', 'play/', 'privacy.html'].map(p => `<url><loc>${HOME}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
