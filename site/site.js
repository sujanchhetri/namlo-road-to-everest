// Moves the ground under the porter as the page scrolls. Lengths are in game pixels until they are drawn.
const $ = s => document.querySelector(s), root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const stage = $('#stage'), skies = $('#skies'), track = $('#track'), porter = $('#porter'), trail = $('#trail'), stops = [...document.querySelectorAll('.course li')], walk = $('.walk');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---- the road: one strip of ground for each world, each a little over the one before
const LAP = 70, FLAG = 700, strips = stops.map(s => ({ id: s.id, w: 1120 }));
strips.splice(8, 1, { id: 'basecamp', w: 1050 }, { id: 'summit', w: 1400 });
strips.reduce((x, s) => { s.x = x; return x + s.w - LAP; }, 0);
const last = strips.at(-1), end = last.x + FLAG - 44;
const picture = (src, x, into, id) => { const i = new Image(); i.alt = ''; i.decoding = 'async'; if (id) i.id = id; if (x !== null) i.style.left = `calc(${x}*var(--k))`; i.src = src; into.append(i); return i; };
strips[0].sky = skies.firstElementChild; strips[0].ground = track.firstElementChild;
function fetchStrip(i) {
  const s = strips[i];
  if (!s || s.ground) return;
  s.sky = picture(`img/bg-${s.id}.webp`, null, skies); s.ground = picture(`img/fg-${s.id}.webp`, s.x, track); s.ground.style.zIndex = i;
  if (s === last) s.ground.id = 'before', picture('img/fg-won.webp', s.x, track, 'won').style.zIndex = i;
}
const gold = [];
for (const s of strips.slice(0, 9)) for (const [a, up] of [[560, 34], [600, 34], [900, 92], [940, 100], [980, 92]]) {
  const el = picture('img/marigold.webp', s.x + a - 12, track); el.className = 'gold'; el.style.bottom = `calc(${130 + up - 12}*var(--k))`; el.style.zIndex = 20; el.style.animationDelay = -a / 300 + 's'; gold.push({ x: s.x + a, up, el });
}
stops.forEach((s, i) => { const a = document.createElement('a'); a.href = '#' + s.id; a.textContent = s.querySelector('h2').textContent; a.title = a.textContent; trail.append(a); });

// ---- sizes, and where he should be for every scroll position
let K = 1.6, W = 800, keys = [], anchor = 280;
function measure() {
  const w = stage.clientWidth, h = stage.clientHeight; K = Math.min(h / 470, w / 300); W = w / K; anchor = W * (w < 700 ? .3 : w < 1000 ? .4 : .5);
  root.style.setProperty('--k', K + 'px');
  const top = walk.offsetTop, at = e => e.offsetTop + top;
  keys = [[0, anchor], ...stops.map((s, i) => [at(s), i ? strips[i].x + 300 : Math.max(anchor + 200, 520)]), [at($('.finale')) + innerHeight * .1, end], [1e9, end]];
}
function goal(y) { let i = 1; while (keys[i][0] < y) i++; const [a, p] = keys[i - 1], [b, q] = keys[i]; return p + (q - p) * clamp((y - a) / (b - a), 0, 1); }

// ---- drawing
let P = 0, enter = calm ? 0 : -1, phase = 0, face = 1, y = 0, vy = 0, air = false, now = 0, lastT = 0, busy = true, shown = -1, frame = -1;
function show(i) {
  if (i === shown) return; shown = i; [i, i + 1, i - 1].forEach(fetchStrip);
  strips.forEach((s, k) => s.sky?.classList.toggle('on', k === i));
  const n = Math.min(i, 8); [...trail.children].forEach((a, k) => { a.classList.toggle('done', k <= n); k === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
}
function cell(n) { if (n === frame) return; frame = n; porter.style.backgroundPosition = `${n % 8 / 7 * 100}% ${(n >> 3) / 3 * 100}%`; }
function draw(t) {
  requestAnimationFrame(draw);
  const dt = Math.min(.05, (t - lastT) / 1000 || 0); lastT = t; now += dt;
  if (!busy) return;
  const want = goal(scrollY), was = P;
  if (calm) { let i = strips.length - 1; while (i && strips[i].x + 40 > want) i--; P = i === strips.length - 1 ? end : i ? strips[i].x + 420 : Math.max(anchor, 420); }     // one still picture for each world
  else P += (want - P) * (1 - Math.exp(-dt * 7));
  if (Math.abs(want - P) < .3) P = want;
  if (enter < 0) enter = Math.min(0, enter + dt / 1.3);
  const cam = Math.max(0, P - anchor), v = dt ? (P - was) / dt + (enter < 0 ? 190 : 0) : 0, moving = !calm && Math.abs(v) > 14;
  if (moving) { face = v < 0 ? -1 : 1; phase += dt * clamp(Math.abs(v) / 82, .9, 2.9); }
  if (air) { vy += 1500 * dt; y += vy * dt; if (y >= 0) { y = 0; air = false; } }
  cell(air ? 28 + (vy < -250 ? 0 : vy < 0 ? 1 : vy < 250 ? 2 : 3) : moving ? 12 + Math.floor(phase % 1 * 16) : calm ? 0 : Math.floor(now / 2.6 % 1 * 12));
  track.style.transform = `translate3d(${-cam * K}px,0,0)`;
  porter.style.transform = `translate3d(${(P - cam - 45 + (enter < 0 ? enter * (anchor + 60) : 0)) * K}px,${y * K}px,0) scaleX(${face})`;
  let i = strips.length - 1; while (i && strips[i].x + 40 > P) i--;
  show(i); const s = strips[i]; if (!calm && s.sky) s.sky.style.transform = `translate3d(${(.5 - clamp((P - s.x) / s.w, 0, 1)) * 6}%,0,0)`;
  for (const g of gold) { if (!g.got && g.x < P + 10 && g.x > P - 14 && Math.abs(-y + 34 - g.up) < 40) { g.got = true; g.el.classList.add('got'); } else if (g.got && g.x > P + 260) { g.got = false; g.el.classList.remove('got'); } }
  root.classList.toggle('summit', P > end - 30);
}
const jump = () => { if (!air && !calm) { air = true; vy = -560; y = -1; } };
stage.addEventListener('click', e => { if (!e.target.closest('a')) jump(); });
const place = () => { root.classList.toggle('away', scrollY > innerHeight * .25); root.classList.toggle('past', scrollY > walk.offsetHeight - 70); };
addEventListener('scroll', place, { passive: true });
new IntersectionObserver(e => { busy = e.at(-1).isIntersecting; }).observe(walk);
new ResizeObserver(measure).observe(stage);
measure(); P = goal(scrollY); if (scrollY > 50) enter = 0; place(); requestAnimationFrame(draw);
document.fonts?.ready.then(measure); addEventListener('load', measure);

// ---- prayer flags over the story: blue, white, red, green, yellow
{ const svg = $('.flags'), sag = x => 10 + 62 * (1 - ((x % 720) / 360 - 1) ** 2); let d = 'M0 10', out = '';
  for (let x = 0; x <= 1440; x += 24) d += `L${x} ${sag(x).toFixed(1)}`;
  for (let i = 0; i < 38; i++) { const x = 10 + i * 38; out += `<g style="animation-delay:${-(i % 7) * .37}s"><path fill="${['#2f6fc4', '#fffaf2', '#d2303c', '#2f9a55', '#f7c21e'][i % 5]}" d="M${x} ${sag(x).toFixed(1)}L${x + 25} ${sag(x + 25).toFixed(1)}l-1 30l-24 1z"/></g>`; }
  svg.innerHTML = `<path d="${d}" fill="none" stroke="#7b5a34" stroke-width="2.5"/>${out}`; }

// ---- the real places drift by, round and round. They wait while somebody points at them, touches them or tabs to them
if (!calm) {
  const rail = $('.rail'), button = $('#drift'), first = [...rail.children]; let at = 0, then = 0, seen = false, stopped = false, over = false, rest = 0;
  for (const li of first) { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); rail.append(c); }
  rail.classList.add('drifting'); button.hidden = false;
  button.addEventListener('click', () => { stopped = !stopped; rest = 0; button.textContent = stopped ? 'Play' : 'Pause'; });
  rail.addEventListener('pointerenter', e => { over = e.pointerType === 'mouse'; }); rail.addEventListener('pointerleave', () => { over = false; });
  for (const k of ['pointerdown', 'touchmove', 'wheel', 'keydown']) rail.addEventListener(k, () => { rest = performance.now() + 2500; }, { passive: true });
  new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; }).observe(rail);
  requestAnimationFrame(function step(t) {
    requestAnimationFrame(step); const dt = Math.min(.05, (t - then) / 1000); then = t;
    if (!seen) return;
    if (stopped || over || t < rest || rail.matches(':focus-visible')) { at = rail.scrollLeft; return; }
    const lap = rail.children[first.length].offsetLeft - first[0].offsetLeft;
    if (Math.abs(rail.scrollLeft - at) > 2) at = rail.scrollLeft;          // somebody moved it
    at = (at + 45 * dt) % lap; rail.scrollLeft = at;
  });
}

// ---- the trailer loads from YouTube only when asked for
$('#film').addEventListener('click', e => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); const a = e.currentTarget, box = document.createElement('div'), f = document.createElement('iframe'); box.className = 'film'; f.src = `https://www.youtube-nocookie.com/embed/${a.dataset.video}?autoplay=1&rel=0`; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.title = 'Namlo: Road to Everest trailer'; f.referrerPolicy = 'strict-origin-when-cross-origin'; box.append(f); a.replaceWith(box); f.focus(); });

// each part plays once, when it comes into view
const play = (el, ms, paint) => { if (calm || !el || el.hidden) return; paint(0); new IntersectionObserver((e, me) => { if (!e.at(-1).isIntersecting) return; me.disconnect(); const from = performance.now(); requestAnimationFrame(function step(t) { const k = clamp((t - from) / ms, 0, 1); paint(1 - (1 - k) ** 3, k < 1); if (k < 1) requestAnimationFrame(step); }); }, { threshold: .35 }).observe(el); };
const short = n => new Intl.NumberFormat('en', { notation: n < 1e4 ? 'standard' : 'compact', maximumFractionDigits: 1 }).format(n);

// ---- the channel's numbers, written every hour by tools/channel.mjs. With none, nothing shows
fetch('channel.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).then(d => {
  if (!d) return;
  const made = (tag, text = '') => Object.assign(document.createElement(tag), { textContent: text });
  const counts = [];
  for (const v of d.videos ?? []) { const li = made('li'), a = made('a'), i = new Image(320, 180); i.alt = ''; i.loading = 'lazy'; i.src = `img/videos/${v.id}.jpg`; a.href = `https://www.youtube.com/watch?v=${v.id}`; a.append(i, made('b', v.title)); if (v.views > 0) a.append(made('span', short(v.views) + (v.views === 1 ? ' view' : ' views'))); li.append(a); $('#newest ul').append(li); }
  $('#newest').hidden = !$('#newest li');

  // most watched: one bar for each video, as long as its views
  const bars = (d.top ?? []).map(v => { const li = made('li'), a = made('a'), em = made('em', short(v.views)), i = made('i'), name = made('span', v.title); name.title = v.title; i.style.width = v.views / d.top[0].views * 100 + '%'; a.href = `https://www.youtube.com/watch?v=${v.id}`; a.append(name, em, i); li.append(a); $('#watched ol').append(li); counts.push([em, v.views, ' views']); return i; });
  $('#watched').hidden = bars.length < 2;
  // the climb: how far the subscribers have carried him towards the next round number
  const n = d.subscribers, aim = [10, 25, 50, 100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4, 1e5, 25e4, 5e5, 1e6, 1e7, 1e8, 1e9].find(a => a > n), way = $('.peak .way'), done = $('.peak .done'), he = $('.peak i');
  const road = 'M90 790C260 790 330 700 470 700S790 740 800 640S520 580 500 510S640 430 760 425S880 330 780 290S610 260 655 205S686 160 688 122'; way.setAttribute('d', road); done.setAttribute('d', road);
  const long = way.getTotalLength(), climb = (k, walking) => {
    const p = way.getPointAtLength(long * k), q = way.getPointAtLength(Math.min(long, long * k + 4)), cell = walking ? 12 + Math.floor(k * long / 11) % 16 : 0, face = q.x < p.x - .5 ? -1 : 1;
    done.style.strokeDasharray = `${k * 100} 200`; he.style.left = p.x / 12 + '%'; he.style.top = p.y / 8.6 + '%'; he.style.transform = `translate(-50%,-92%) scaleX(${walking ? face : 1})`; he.style.backgroundPosition = `${cell % 8 / 7 * 100}% ${(cell >> 3) / 3 * 100}%`; };
  if (n > 0) { $('#climb b').textContent = `${short(n)} of ${short(aim)} subscribers`; $('#climb span').textContent = `${short(aim - n)} more and he reaches the top.`; $('#climb').hidden = false; climb(n / aim); }
  const count = (list, k) => list.forEach(([el, v, unit = '']) => { el.textContent = short(Math.round(v * k)) + unit; });
  counts.forEach(([el, v, unit = '']) => { el.textContent = short(v) + unit; });
  play($('#watched'), 1400, k => { count(counts, k); bars.forEach(b => { b.style.transform = `scaleX(${k})`; }); });
  graph($('#views'), d.history, 'views', 'views'); graph($('#subscribers'), d.history, 'subscribers', 'subscribers');
  if (n > 0) play($('#climb'), 2600, (k, walking) => climb(n / aim * k, walking));
}).catch(() => {});

// ---- a line over time that draws itself, with a marigold at its tip. Point at it, or use the arrow keys, for each day
function graph(box, history, key, word) {
  const all = (history ?? []).filter(p => p[key] >= 0).slice(-365).map(p => ({ t: Date.parse(p.day), v: p[key] })); if (all.length < 2) return;
  const NS = 'http://www.w3.org/2000/svg', say = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }), full = n => n.toLocaleString('en'), head = box.querySelector('b'), newest = all.at(-1);
  const plot = Object.assign(document.createElement('div'), { className: 'plot', tabIndex: 0 }), svg = document.createElementNS(NS, 'svg'), tip = Object.assign(document.createElement('p'), { hidden: true }), flower = Object.assign(new Image(26, 26), { src: 'img/marigold.webp', alt: '' });
  plot.setAttribute('role', 'img'); plot.setAttribute('aria-label', `Graph of ${word}. ${all.slice(-14).map(p => `${say(p.t)}: ${full(p.v)}`).join(', ')}.`); plot.append(svg, flower, tip); box.append(plot); box.hidden = false; head.textContent = full(newest.v);
  const raw = newest.v / 3 || 1, ten = 10 ** Math.floor(Math.log10(raw)), step = Math.max(1, [1, 2, 2.5, 5, 10].find(s => s * ten >= raw && (ten > 1 || s !== 2.5)) * ten), most = Math.max(...all.map(p => p.v)), top = Math.ceil(most / step) * step;
  const H = 250, L = 46, R = 18, T = 16, B = 30, t0 = all[0].t, t1 = newest.t; let W = 0, X, Y, k = 1;
  const at = f => { const t = t0 + (t1 - t0) * f, i = Math.max(1, all.findIndex(p => p.t >= t)), a = all[i - 1], b = all[i]; return [X(t), Y(a.v + (b.v - a.v) * (t - a.t) / (b.t - a.t))]; };
  const tipOf = f => { k = f; svg.querySelector('rect')?.setAttribute('width', Math.max(0, X(t0 + (t1 - t0) * f) + (f === 1 ? R : 0))); const [x, y] = at(f); flower.style.transform = `translate(${x - 13}px,${y - 13}px)`; };
  const paint = () => {
    W = plot.clientWidth; if (!W) return; X = t => L + (W - L - R) * (t - t0) / (t1 - t0); Y = v => H - B - (H - T - B) * v / top;
    const line = all.map(p => `${X(p.t).toFixed(1)} ${Y(p.v).toFixed(1)}`).join('L'), id = 'cut-' + key, many = Math.min(all.length, W < 420 ? 3 : 5), gap = Math.max(1, Math.ceil((t1 - t0) / 864e5 / (many - 1))) * 864e5, days = []; for (let t = t1; t >= t0; t -= gap) days.unshift(t);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); let s = `<clipPath id="${id}"><rect height="${H}" width="${W}"/></clipPath>`;
    for (let v = 0; v <= top; v += step) s += `<path class="grid" d="M${L} ${Y(v)}H${W - R}"/><text x="${L - 10}" y="${Y(v) + 5}" text-anchor="end">${short(v)}</text>`;
    days.forEach(t => { s += `<text x="${X(t)}" y="${H - 6}" text-anchor="${t === t1 ? 'end' : t === t0 ? 'start' : 'middle'}">${say(t)}</text>`; });
    svg.innerHTML = s + `<g clip-path="url(#${id})"><path class="area" d="M${line}L${X(t1)} ${Y(0)}L${X(t0)} ${Y(0)}Z"/><path class="line" d="M${line}"/>${all.length < 32 ? all.slice(0, -1).map(p => `<circle cx="${X(p.t)}" cy="${Y(p.v)}" r="4"/>`).join('') : ''}</g><path class="here" d=""/>`; tipOf(k); hide();
  };
  let near = all.length - 1;
  const hide = () => { tip.hidden = true; svg.querySelector('.here')?.setAttribute('d', ''); };
  const point = i => { near = clamp(i, 0, all.length - 1); const p = all[near], was = all[near - 1], x = X(p.t), more = was ? p.v - was.v : 0; tip.hidden = false; tip.replaceChildren(Object.assign(document.createElement('b'), { textContent: full(p.v) }), ` ${p.v === 1 ? word.slice(0, -1) : word}, ${say(p.t)}`, ...(more > 0 ? [document.createElement('br'), `${full(more)} more than on ${say(was.t)}`] : [])); tip.style.left = clamp(x - tip.offsetWidth / 2, 0, W - tip.offsetWidth) + 'px'; tip.style.top = Math.max(-8, Y(p.v) - tip.offsetHeight - 18) + 'px'; svg.querySelector('.here').setAttribute('d', `M${x} ${T}V${H - B}`); };
  plot.addEventListener('pointermove', e => { const x = e.clientX - plot.getBoundingClientRect().left; point(all.reduce((b, p, i) => Math.abs(X(p.t) - x) < Math.abs(X(all[b].t) - x) ? i : b, 0)); });
  plot.addEventListener('pointerdown', e => { const x = e.clientX - plot.getBoundingClientRect().left; point(all.reduce((b, p, i) => Math.abs(X(p.t) - x) < Math.abs(X(all[b].t) - x) ? i : b, 0)); });
  plot.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(); }); plot.addEventListener('blur', hide);
  plot.addEventListener('keydown', e => { const go = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (go) { e.preventDefault(); point(tip.hidden ? near : near + go); } });
  new ResizeObserver(() => { if (plot.clientWidth !== W) paint(); }).observe(plot); paint();
  play(box, 2200, f => { head.textContent = full(Math.round(newest.v * f)); if (W) tipOf(f); });
}

// ---- the 14 days that Google Play asks an app to be tested. Day 1 was 27 December 2026 in Darwin
{
  const START = Date.parse('2026-12-27T00:00+09:30'), DAY = 864e5, DAYS = 14, box = $('#timer'), row = box.querySelector('div'), left = box.querySelector('.left'); let shown = 0;
  const tick = () => {
    const now = Date.now(), day = Math.floor((now - START) / DAY) + 1, s = Math.max(0, Math.floor((START + DAYS * DAY - now) / 1000)), two = n => String(Math.floor(n)).padStart(2, '0'), d = Math.floor(s / 86400);
    left.textContent = s ? `${d ? `${d} ${d === 1 ? 'day' : 'days'} ` : ''}${two(s / 3600 % 24)}:${two(s / 60 % 60)}:${two(s % 60)} of testing left` : 'Next, Google checks the app before it opens to everyone.';
    if (day === shown || day < 1) return; shown = day; box.hidden = false;
    box.querySelector('b').textContent = s ? `Day ${day} of ${DAYS}` : `${DAYS} days done`; box.querySelector('span').textContent = 'of the Google Play test';
    row.replaceChildren(...Array.from({ length: DAYS }, (_, i) => Object.assign(document.createElement('i'), { className: i + 1 === day ? 'today' : i + 1 > day ? 'ahead' : '' })));
    if (!s) clearInterval(clock);
  };
  const clock = setInterval(tick, 1000); tick();
}

// ---- the phone goes from world to world while it is on the screen
if (!calm) { const shots = [...document.querySelectorAll('#handset img')]; let i = 0, t; new IntersectionObserver(([e]) => { clearInterval(t); if (e.isIntersecting) { shots.forEach(s => s.loading = 'eager'); t = setInterval(() => { const n = (i + 1) % shots.length; if (!shots[n].complete) return; shots[i].classList.remove('on'); shots[i = n].classList.add('on'); }, 3200); } }, { threshold: .2 }).observe($('#handset')); }

// ---- somebody who has already started: the game keeps its save in this same browser
try { const s = JSON.parse(localStorage.getItem('namlo.save')); if (s?.last || s?.stages?.length) document.querySelectorAll('[data-play]').forEach(a => { a.textContent = a.classList.contains('small') ? 'Continue' : 'Continue your climb'; }); } catch {}

// ---- downloads: straight to the file in the newest release, and the visitor's own system marked
const ua = navigator.userAgent, os = /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? '' : /Windows/.test(ua) ? 'Windows' : /Mac/.test(ua) && navigator.maxTouchPoints < 2 ? 'Mac' : /Linux/.test(ua) ? 'Linux' : '';
if (os) $(`[data-os="${os}"]`).classList.add('yours');
new IntersectionObserver(async (e, me) => { if (!e[0].isIntersecting) return; me.disconnect();
  try { const { assets } = await (await fetch('https://api.github.com/repos/sujanchhetri/namlo-road-to-everest/releases/latest')).json(); for (const a of document.querySelectorAll('[data-ends]')) { const f = assets.find(f => f.name.endsWith(a.dataset.ends)); if (f) a.href = f.browser_download_url; } } catch {}   // the links go to the release page until then
}, { rootMargin: '600px' }).observe($('#download'));
