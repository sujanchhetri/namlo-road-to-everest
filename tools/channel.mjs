// Writes _site/channel.json: the YouTube channel's public numbers and its newest videos, for the website. Runs after npm run site, in pages.yml.
// Needs the secret YOUTUBE_API_KEY, a key for the YouTube Data API. Without it, or when YouTube does not answer, the site is still sent, with the last numbers or none.
import { mkdir, writeFile } from 'node:fs/promises';
const { YOUTUBE_API_KEY: key, YOUTUBE_API = 'https://www.googleapis.com/youtube/v3/', THUMBS = 'https://i.ytimg.com/vi/', LAST = 'https://sujan.najusdigital.com/namlo-road-to-everest/channel.json' } = process.env;
const ID = 'UCo9RZ1Npk1LwGA8y7c5pElA', get = (url, headers) => fetch(url, { headers, signal: AbortSignal.timeout(15e3) });
async function ask(what, query) {
  const r = await get(`${YOUTUBE_API}${what}?${new URLSearchParams(query)}`, { 'x-goog-api-key': key });
  if (!r.ok) throw new Error(`YouTube said ${r.status} to ${what}`);
  return (await r.json()).items ?? [];
}
async function fresh() {
  const [channel] = await ask('channels', { part: 'statistics', id: ID });
  if (!channel) throw new Error('YouTube did not find the channel');
  const s = channel.statistics, uploads = await ask('playlistItems', { part: 'contentDetails', playlistId: 'UU' + ID.slice(2), maxResults: 50 }).catch(() => []);
  const ids = uploads.map(u => u.contentDetails.videoId), found = ids.length ? await ask('videos', { part: 'snippet,statistics,status', id: ids.join() }) : [];
  const open = found.filter(v => v.status.privacyStatus === 'public' && v.snippet.liveBroadcastContent !== 'upcoming').sort((a, b) => b.snippet.publishedAt.localeCompare(a.snippet.publishedAt))
    .map(v => ({ id: v.id, title: v.snippet.title.replace(/\s*#[^\s#]+/g, '').trim() || v.snippet.title, views: +(v.statistics.viewCount ?? 0) }));
  const videos = open.slice(0, 3), top = open.filter(v => v.views).sort((a, b) => b.views - a.views).slice(0, 5);      // the newest, and the most watched of the last 50
  return { at: new Date().toISOString(), subscribers: s.hiddenSubscriberCount ? null : +s.subscriberCount, views: +s.viewCount, videoCount: +s.videoCount, videos, top };
}
async function last() {
  try { const r = await get(LAST), d = r.ok ? await r.json() : null; return d && Date.now() - Date.parse(d.at) < 3 * 864e5 ? d : null; } catch { return null; }      // older than three days is no longer news
}
let data = null;
if (!key) console.log('::notice::No YOUTUBE_API_KEY secret, so the website shows no channel numbers.');
else try { data = await fresh(); } catch (e) { console.log(`::warning::${e.message}. Using the last numbers.`); data = await last(); }
if (data) {
  await mkdir('_site/img/videos', { recursive: true });
  const kept = [];
  for (const v of data.videos) try { const r = await get(`${THUMBS}${v.id}/mqdefault.jpg`); if (!r.ok || !/^[\w-]{11}$/.test(v.id)) continue; await writeFile(`_site/img/videos/${v.id}.jpg`, Buffer.from(await r.arrayBuffer())); kept.push(v); } catch {}
  data.videos = kept; await writeFile('_site/channel.json', JSON.stringify(data)); console.log(JSON.stringify(data));
}
