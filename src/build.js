// Builds the static site into /dist. No dependencies.
//   node src/build.js
// Every link is relative and points at a real file (…/index.html), so the
// output works on any static host, opened from the file system, or as an Artifact.

import { readdir, rm, mkdir, writeFile, readFile, cp } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist');
const stamp = `?v=${Date.now()}`;

const load = async (file) => (await import(pathToFileURL(file).href + stamp)).default;

// ---------- text helpers ----------

let draft = true;
const open = new Set();

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Escapes text and marks [[placeholders]].
// Outside draft mode a project with placeholders left gets no page yet: it shows in
// the lists without a link, marked "Soon".
const live = (p) => draft || p.ready;

function t(s) {
  return esc(s).replace(/\[\[(.+?)\]\]/g, (_, inner) => {
    open.add(inner);
    return draft ? `<span class="ph">${inner}</span>` : inner;
  });
}
// Plain text for attributes (placeholders dropped).
const plain = (s) => esc(String(s ?? '').replace(/\s*\[\[.+?\]\]/g, '').trim());

const pad = (n) => String(n).padStart(2, '0');

// ---------- components ----------

function nav(rel, current, page = '') {
  const link = (href, label, key, cls = '') => {
    const c = [cls, page === key && 'is-current'].filter(Boolean).join(' ');
    return `<a href="${href}"${c ? ` class="${c}"` : ''}${page === key ? ' aria-current="page"' : ''}>${label}</a>`;
  };
  const first = current.name.split(' ')[0].toUpperCase();
  return `<header class="nav">
  <p class="nav__clock">${esc(first)}_BCN <time data-clock>&nbsp;</time></p>
  <a class="nav__mark" href="${rel}index.html" aria-label="Home">${esc(current.initials)}</a>
  <nav class="nav__side nav__side--end" aria-label="Main">${link(`${rel}about/index.html`, 'About', 'about')}${link(`${rel}projects/index.html`, 'Projects', 'projects')}${link(`${rel}contact/index.html`, 'Contact', 'contact', 'nav__talk')}</nav>
</header>`;
}

function figure(img, rel, { caption, cls = '' } = {}) {
  const ratio = img.ratio || '4/3';
  const media = img.src
    ? `<img src="${rel}${esc(img.src)}" alt="${plain(img.alt)}" loading="lazy">`
    : `<div class="figure__ph">${draft ? `<span>${esc(img.note || 'Image')}</span>` : ''}</div>`;
  const sample = img.sample ? `<span class="figure__sample">Sample image</span>` : '';
  return `<figure class="figure ${cls}${img.cutout ? ' figure--cutout' : ''}${img.bare ? ' figure--bare' : ''}"><div class="figure__frame" style="aspect-ratio:${ratio}">${media}${sample}</div>${
    caption ? `<figcaption>${t(caption)}</figcaption>` : ''
  }</figure>`;
}

const tags = (site, p) => p.categories.map((tag) => site.categories.find((c) => c.tag === tag).label).join(', ');

function footer(site, rel) {
  return `<footer class="foot">
  <div class="foot__meta"><span>© ${new Date().getFullYear()}</span></div>
</footer>`;
}

function layout({ site, rel, title, description, body, page }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${plain(description)}">
<link rel="preload" href="${rel}fonts/archivo-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${rel}assets/site.css">
<link rel="icon" href="${rel}favicon.ico" sizes="32x32">
<link rel="icon" href="${rel}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${rel}apple-touch-icon.png">
</head>
<body${draft ? ' class="is-draft"' : ''}>
${`<script>${LOADER_JS.replace('%NAME%', esc(site.name.toUpperCase())).replace('%ROLE%', esc(site.role.toUpperCase()))}</script>`}
<div class="page">
${nav(rel, site, page)}
<main>
${body}
</main>
${footer(site, rel)}
</div>
${body.includes('data-slider') ? `<script>${SLIDER_JS}</script>` : ''}
${body.includes('data-tl') ? `<script>${LINE_JS}</script>` : ''}
${body.includes('data-ruler') ? `<script>${RULER_JS}</script>` : ''}
${body.includes('data-show') ? `<script>${SHOW_JS}</script>` : ''}
${body.includes('data-drawing') ? `<script>${DRAW_JS}</script>` : ''}
${body.includes('data-preview') ? `<script>${PREVIEW_JS}</script>` : ''}
<script>${VIEW_JS}</script>
<script>${CLOCK_JS}</script>
${body.includes('data-name') ? `<script>${NAME_JS}</script>` : ''}
<script>${SCRAMBLE_JS}</script>
<script>${TOP_JS}</script>
</body>
</html>
`;
}

// The "how I got here" line, drawn by hand as one winding stroke.
// Two drawings: a wide one for desktop (stops zigzag left and right) and a
// narrow one for phones (the line runs down the left). Both are built from the
// number of stops, so adding a stop to content/site.js redraws the line.
// x/y are drawing units; the page turns them into percentages.

function wideLine(path) {
  const count = path.length;
  const STEP = 300;
  const L = 330;
  const R = 700;
  const top = 330;
  const stops = Array.from({ length: count }, (_, i) => ({ at: [i % 2 ? R : L, top + i * STEP], side: i % 2 ? 'right' : 'left' }));
  // Opening flourish: a dot, a drop and a small loop, arriving at the first stop.
  let d = `M600,30 C585,100 560,150 548,190 C536,240 600,260 610,215 C620,170 560,155 540,200 C520,245 470,300 ${L},${top}`;
  // Between stops the line stays in the middle of the drawing, clear of the text
  // and pictures that hang under each stop.
  stops.slice(1).forEach(({ at: [x, y] }, i) => {
    const y0 = y - STEP;
    if (x === R) {
      d += ` C${L + 60},${y0 + 70} ${L + 40},${y0 + 170} ${L + 150},${y0 + 210} C${L + 260},${y0 + 250} ${R - 120},${y} ${R},${y}`;
    } else if (i % 4 === 1) {
      // With a small loop in the middle.
      d += ` C${R - 10},${y0 + 110} ${R - 60},${y0 + 200} ${R - 170},${y0 + 215} C${R - 260},${y0 + 228} ${R - 250},${y0 + 150} ${R - 200},${y0 + 165} C${R - 150},${y0 + 180} ${L + 120},${y - 10} ${L},${y}`;
    } else {
      d += ` C${R - 10},${y0 + 110} ${R - 100},${y0 + 190} ${R - 180},${y0 + 220} C${R - 260},${y0 + 250} ${L + 80},${y - 5} ${L},${y}`;
    }
  });
  const [lx, ly] = stops[count - 1].at;
  const end = lx === R ? [R - 240, ly + 170] : [L + 260, ly + 170];
  d += lx === R
    ? ` C${R - 10},${ly + 90} ${R - 110},${ly + 165} ${end[0]},${end[1]}`
    : ` C${L + 40},${ly + 90} ${L + 140},${ly + 165} ${end[0]},${end[1]}`;
  // Leave room for the text and picture hanging under the last stop.
  const bottom = Math.max(end[1] + 40, ly + 160 + mediaHeight(path[count - 1], 290) + listHeight(path[count - 1]));
  return { box: [1000, bottom], d, start: [600, 30], end, stops };
}

function narrowLine(path) {
  const X = 60;
  const top = 250;
  // A stop with a picture needs more room below it on phones.
  let y = top;
  const stops = path.map((s) => {
    const at = [X, y];
    y += 230 + (mediaHeight(s, 240) + listHeight(s)) / 0.875 + (s.tag ? 60 : 0) + (!s.projects && s.learned.length > 120 ? 30 : 0);
    return { at };
  });
  const count = stops.length;
  let d = `M60,15 C55,60 40,90 50,120 C60,150 100,142 95,120 C90,98 50,105 45,135 C40,180 70,210 ${X},${top}`;
  stops.slice(1).forEach(({ at: [, y] }, i) => {
    const y0 = stops[i].at[1];
    const k = (y - y0) / 300;
    d += i % 2
      ? ` C${X + 15},${y0 + 70 * k} ${X + 10},${y0 + 140 * k} ${X - 5},${y0 + 170 * k} C${X - 25},${y0 + 200 * k} ${X - 35},${y0 + 150 * k} ${X - 10},${y0 + 155 * k} C${X + 15},${y0 + 160 * k} ${X - 15},${y0 + 250 * k} ${X},${y}`
      : ` C${X - 10},${y0 + 80 * k} ${X - 40},${y0 + 140 * k} ${X - 10},${y0 + 200 * k} C${X + 10},${y0 + 240 * k} ${X - 20},${y0 + 270 * k} ${X},${y}`;
  });
  const ly = stops[count - 1].at[1];
  // The line ends below the last stop's text and picture.
  const end = [X + 10, ly + 170 + (mediaHeight(path[count - 1], 240) + listHeight(path[count - 1])) / 0.875];
  const span = end[1] - ly;
  d += ` C${X + 10},${ly + span * 0.4} ${X - 20},${ly + span * 0.75} ${end[0]},${end[1]}`;
  const bottom = end[1] + 40;
  return { box: [400, bottom], d, start: [60, 15], end, stops };
}

// Pictures under a stop. One picture floats on its own; several get arrows.
const SLIDER_HEIGHT = 180;
// Room taken by a stop's list of projects.
const listHeight = (s) => (s.projects ? 30 + s.projects.length * 24 : s.link ? 30 : 0);

function mediaHeight(s, width) {
  if (!s.images) return 0;
  if (s.images.length > 1) return SLIDER_HEIGHT + 60;
  const [img] = s.images;
  const w = img.kind === 'logo' ? width * 0.7 : width;
  return Math.min((w * img.height) / img.width, SLIDER_HEIGHT) + 40;
}

function stopMedia(s, rel) {
  if (!s.images) return '';
  const many = s.images.length > 1;
  const slides = s.images
    .map(
      (img, i) => `<figure class="tl__slide${i === 0 ? ' is-active' : ''}${img.kind === 'logo' ? ' tl__slide--logo' : ''}"${i ? ' aria-hidden="true"' : ''}>
              <img src="${rel}${esc(img.src)}" alt="${plain(img.alt)}" width="${img.width}" height="${img.height}" loading="lazy">
              ${img.caption ? `<figcaption class="small">${t(img.caption)}</figcaption>` : ''}
            </figure>`,
    )
    .join('\n            ');
  if (!many) return `<div class="tl__media">${slides}</div>`;
  return `<div class="tl__media tl__slider" data-slider>
            <div class="tl__slides">${slides}</div>
            <div class="tl__nav small">
              <button type="button" data-prev aria-label="Previous picture">←</button>
              <span data-count>1 / ${s.images.length}</span>
              <button type="button" data-next aria-label="Next picture">→</button>
            </div>
          </div>`;
}

const pct = ([x, y], [w, h]) => `${((x / w) * 100).toFixed(2)}%,${((y / h) * 100).toFixed(2)}%`;

function timeline(path, endNote, projects, rel, label = '') {
  const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
  const wide = wideLine(path);
  const narrow = narrowLine(path);
  const pos = (name, at, box) => {
    const [x, y] = pct(at, box).split(',');
    return `--${name}x:${x};--${name}y:${y};`;
  };
  const svg = (v, cls) =>
    `<svg class="tl__line ${cls}" viewBox="0 0 ${v.box.join(' ')}" aria-hidden="true" focusable="false"><path d="${v.d}"/></svg>`;
  const dot = (cls, a, b) => `<span class="tl__dot ${cls}" style="${pos('w', a, wide.box)}${pos('n', b, narrow.box)}" aria-hidden="true"></span>`;
  // A hand-written aside with a small drawn arrow pointing at the stop.
  const note = (text) =>
    `<p class="tl__note">${t(text)}<svg class="tl__arrow" viewBox="0 0 60 40" aria-hidden="true" focusable="false"><path d="M4,4 C20,6 40,14 50,32 M50,32 L41,28 M50,32 L51,22"/></svg></p>`;
  return `<div class="tl" id="path" data-tl style="--w-ratio:${wide.box.join(' / ')};--n-ratio:${narrow.box.join(' / ')}">
    ${label ? `<p class="small tl__label">${label}</p>` : ''}
    <div class="tl__canvas">
      ${svg(wide, 'tl__line--wide')}
      ${svg(narrow, 'tl__line--narrow')}
      ${dot('tl__dot--start', wide.start, narrow.start)}
      ${dot('tl__dot--end', wide.end, narrow.end)}
      ${endNote ? `<p class="tl__endnote" style="${pos('w', wide.end, wide.box)}${pos('n', narrow.end, narrow.box)}">${t(endNote)}</p>` : ''}
      <ol class="tl__stops">
        ${path
          .map((s, i) => {
            const w = wide.stops[i];
            const n = narrow.stops[i];
            const place = t(s.place);
            const work = (s.projects || []).map((slug) => bySlug[slug]);
            const media = stopMedia(s, rel);
            return `<li class="tl__stop tl__stop--${w.side}${s.images ? ' tl__stop--media' : ''}${/now$/.test(s.when) ? ' tl__stop--now' : ''}" style="${pos('w', w.at, wide.box)}${pos('n', n.at, narrow.box)}">
          <span class="tl__num small">${pad(i + 1)}</span>
          ${s.note ? note(s.note) : ''}
          <div class="tl__text">
            <p class="small tl__when">${t(s.when)}</p>
            <h3 class="tl__place">${place}</h3>
            <p class="small tl__meta">${t(s.role)}</p>
            ${work.length ? '' : `<p class="small tl__learned">${t(s.learned)}</p>`}
            ${s.tag ? `<span class="tl__tag">${t(s.tag)}</span>` : ''}
            ${work.length ? `<ul class="tl__projects">${work.map((p) => live(p) ? `<li><a href="${rel}work/${p.slug}/index.html">${esc(p.title)} <span aria-hidden="true">→</span></a></li>` : `<li><span class="is-soon">${esc(p.title)} <span class="soon">Soon</span></span></li>`).join('')}</ul>` : ''}
            ${media}
            ${s.link ? `<a class="small tl__more" href="${rel}${esc(s.link)}">View project <span aria-hidden="true">→</span></a>` : ''}
          </div>
        </li>`;
          })
          .join('\n        ')}
      </ol>
    </div>
  </div>`;
}

// Opening screen: whenever someone enters the site, a counter runs [0%] to [100%]
// on the blue, with the name typed underneath, then the screen lifts (fades with
// reduced motion). Injected right after <body> so nothing flashes.
const LOADER_JS = `(function () {
  // Plays every time the site is opened or reloaded. Clicking a link inside the
  // site leaves a one-time mark, so moving between pages does not replay it.
  try { if (sessionStorage.getItem('jb-inside')) { sessionStorage.removeItem('jb-inside'); return; } } catch (e) {}
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (a && a.host === location.host && !a.hasAttribute('download') && a.target !== '_blank' && a.pathname !== location.pathname) {
      try { sessionStorage.setItem('jb-inside', '1'); } catch (err) {}
    }
  });
  var root = document.documentElement;
  root.classList.add('is-loading');
  var el = document.createElement('div');
  el.className = 'loader';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<p class="loader__count"><span>[</span><b style="font-weight:inherit">0</b><span>%]</span></p><p class="loader__meta" data-scramble>%NAME%<br>%ROLE%_PORTFOLIO</p>';
  document.body.appendChild(el);
  var num = el.querySelector('b');
  var n = 0, loaded = document.readyState === 'complete', start = Date.now();
  addEventListener('load', function () { loaded = true; });
  (function tick() {
    // Jumps of uneven size, like a real progress counter; waits at 90 until the page has loaded.
    var cap = loaded ? 100 : 90;
    if (n < cap) n = Math.min(cap, n + 1 + Math.floor(Math.random() * 9));
    num.textContent = n;
    if (n >= 100 || Date.now() - start > 6000) {
      num.textContent = 100;
      setTimeout(function () {
        el.classList.add('is-done');
        root.classList.remove('is-loading');
        setTimeout(function () { el.remove(); }, 900);
      }, 250);
      return;
    }
    setTimeout(tick, 70 + Math.random() * 90);
  })();
})();`;

// The big name reacts to the pointer: letters near it swell in weight and width
// (Archivo is a variable font), then ease back. Mouse only, off with reduced motion.
const NAME_JS = `(function () {
  var name = document.querySelector('[data-name]');
  if (!name || !matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var chars = [].slice.call(name.querySelectorAll('.hero__ch')).map(function (el) { return { el: el, v: 0, t: 0 }; });
  var px = -9999, py = -9999, raf = 0;
  function measure() { chars.forEach(function (c) { var r = c.el.getBoundingClientRect(); c.x = r.left + r.width / 2; c.y = r.top + r.height / 2; }); }
  function loop() {
    var moving = false, R = name.getBoundingClientRect().height * 0.42;
    chars.forEach(function (c) {
      var d = Math.hypot(px - c.x, py - c.y);
      c.t = Math.max(0, 1 - d / R);
      c.v += (c.t - c.v) * 0.12;
      if (Math.abs(c.t - c.v) > 0.002) moving = true;
      c.el.style.fontWeight = Math.round(400 + c.v * 420);
      c.el.style.fontStretch = (100 + c.v * 18) + '%';
    });
    raf = moving ? requestAnimationFrame(loop) : 0;
  }
  name.addEventListener('pointerenter', measure);
  addEventListener('scroll', function () { px = py = -9999; if (!raf) raf = requestAnimationFrame(loop); }, { passive: true });
  name.addEventListener('pointermove', function (e) { px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(loop); });
  name.addEventListener('pointerleave', function () { px = py = -9999; if (!raf) raf = requestAnimationFrame(loop); });
})();`;

// Barcelona time next to the name in the top bar, updated every 20 seconds.
const CLOCK_JS = `(function () {
  var els = document.querySelectorAll('[data-clock]');
  if (!els.length) return;
  var fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', hour12: true });
  function set() { var t = fmt.format(new Date()).toUpperCase(); els.forEach(function (e) { e.textContent = t; }); }
  set(); setInterval(set, 20000);
})();`;

// Typewriter text: characters arrive one by one through a few random glyphs.
// Runs on [data-scramble] when it comes into view, and again on hover.
const SCRAMBLE_JS = `(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var glyphs = '#%&*+=/<>_?!@$';
  function run(el) {
    if (el._busy) return; el._busy = true;
    if (!el._html) el._html = el.innerHTML;
    if (el._text == null) { el._text = ''; el.childNodes.forEach(function (n) { el._text += n.nodeName === 'BR' ? '\\n' : n.textContent; }); }
    var text = el._text;
    var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\\n/g, '<br>'); };
    var i = 0;
    (function step() {
      var rest = '';
      if (i < text.length && text[i] !== '\\n' && text[i] !== ' ')
        rest = '<span class="scramble-glyph">' + glyphs[Math.floor(Math.random() * glyphs.length)] + '</span>';
      el.innerHTML = esc(text.slice(0, i)) + rest;
      if (i++ < text.length) setTimeout(step, 28 + Math.random() * 30);
      else { el.innerHTML = el._html; el._busy = false; }
    })();
  }
  window.jbScramble = run;
  document.querySelectorAll('.hcard').forEach(function (c) {
    var n = c.querySelector('[data-scramble-hover]');
    if (n) c.addEventListener('mouseenter', function () { run(n); });
  });
  var els = document.querySelectorAll('[data-scramble]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); setTimeout(function () { run(e.target); }, e.target.closest('.loader') ? 150 : document.documentElement.classList.contains('is-loading') ? 1900 : 200); } }); });
    els.forEach(function (el) { io.observe(el); });
  }
  els.forEach(function (el) { el.addEventListener('mouseenter', function () { run(el); }); });
})();`;

// "See more" label: over a project the pointer carries a small blue tag.
// Mouse and trackpad only.
const VIEW_JS = `(function () {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var targets = '.table__row:not(.table__row--head), .tl__more, .tl__projects a, .tl__projects .is-soon, a.next, .pcard, .hcard';
  var dot = document.createElement('div');
  dot.className = 'view-cursor';
  dot.textContent = 'See more';
  dot.setAttribute('aria-hidden', 'true');
  document.body.appendChild(dot);
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var x = 0, y = 0, cx = 0, cy = 0, raf = 0;
  function loop() {
    cx += (x - cx) * (calm ? 1 : 0.25); cy += (y - cy) * (calm ? 1 : 0.25);
    dot.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(loop) : 0;
  }
  addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    var hit = e.target.closest && e.target.closest(targets);
    var on = !!hit;
    if (on) dot.textContent = hit.classList.contains('is-soon') ? 'Coming soon' : 'See more';
    if (on && !dot.classList.contains('is-on')) { cx = x; cy = y; }
    dot.classList.toggle('is-on', on);
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: true });
  document.addEventListener('mouseleave', function () { dot.classList.remove('is-on'); });
})();`;

// Arrows for stops with several pictures. Tiny, no library.
const SLIDER_JS = `document.querySelectorAll('[data-slider]').forEach(function (el) {
  var slides = el.querySelectorAll('.tl__slide'), count = el.querySelector('[data-count]'), i = 0;
  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle('is-active', k === i); s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
    count.textContent = (i + 1) + ' / ' + slides.length;
  }
  el.querySelector('[data-prev]').addEventListener('click', function () { show(i - 1); });
  el.querySelector('[data-next]').addEventListener('click', function () { show(i + 1); });
});`;

// Draws the timeline as the visitor scrolls: the line grows down the page and
// each dot fills in when the line reaches it. Without JavaScript, or with
// reduced motion, the whole line is simply shown.
const LINE_JS = `(function () {
  var tl = document.querySelector('[data-tl]');
  if (!tl) return;
  var marks = tl.querySelectorAll('.tl__stop, .tl__dot--end');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    marks.forEach(function (m) { m.classList.add('is-reached'); });
    return;
  }
  var canvas = tl.querySelector('.tl__canvas'), st = null, ticking = false;
  function setup() {
    tl.querySelectorAll('.tl__line path').forEach(function (p) { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; });
    var svg = Array.prototype.find.call(tl.querySelectorAll('.tl__line'), function (s) { return getComputedStyle(s).display !== 'none'; });
    if (!svg) return;
    var path = svg.querySelector('path'), total = path.getTotalLength(), vb = svg.viewBox.baseVal;
    // How far down the drawing the line has got after each step along it.
    var samples = [], low = 0;
    for (var i = 0; i <= 600; i++) {
      var l = (total * i) / 600;
      low = Math.max(low, path.getPointAtLength(l).y);
      samples.push([l, low]);
    }
    function lengthAt(y) {
      for (var k = 0; k < samples.length; k++) if (samples[k][1] >= y) return samples[k][0];
      return total;
    }
    var h = canvas.offsetHeight;
    var stops = Array.prototype.map.call(marks, function (m) { return [m, lengthAt((m.offsetTop / h) * vb.height - 2)]; });
    path.style.strokeDasharray = total + ' ' + total;
    st = { path: path, total: total, vb: vb, stops: stops, lengthAt: lengthAt };
    draw();
  }
  function draw() {
    ticking = false;
    if (!st) return;
    var r = canvas.getBoundingClientRect();
    var y = ((window.innerHeight * 0.7 - r.top) / r.height) * st.vb.height;
    var len = y <= 0 ? 0 : st.lengthAt(y);
    st.path.style.strokeDashoffset = st.total - len;
    st.stops.forEach(function (s) { s[0].classList.toggle('is-reached', len >= s[1]); });
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }, { passive: true });
  window.addEventListener('resize', setup);
  setup();
})();`;


// "How I got here" as a ruler: the years are a scale in months and each stage
// is a bar of its real length, on three rows (study, internships, work).
// The bars are placed by RULER_JS so "today" is always the visitor's today;
// without JavaScript the stages show as a plain list of cards.
const LANES = [['study', 'Study'], ['intern', 'Internships'], ['work', 'Work']];
function ruler(path, projects, rel) {
  const stops = path.map((s, i) => ({ ...s, i }));
  const card = (s) => {
    const [role, ...where] = String(s.role).split(' · ');
    const links = (s.projects || []).map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean)
      .map((p) => live(p) ? `<a href="${rel}work/${p.slug}/index.html">${esc(p.title)} ↗</a>` : `<span class="mute">${esc(p.title)} · Soon</span>`);
    const linked = s.link && projects.find((p) => s.link.includes(`/${p.slug}/`));
    if (s.link && (!linked || live(linked))) links.push(`<a href="${rel}${esc(s.link)}">View project ↗</a>`);
    else if (linked) links.push(`<span class="mute">${esc(linked.title)} · Soon</span>`);
    const img = (s.images || [])[0];
    return `<article class="rl__card${s.i === stops.length - 1 ? ' is-on' : ''}" data-i="${s.i}" id="stage-${s.i + 1}">
      <p class="rl__num">${pad(s.i + 1)}</p>
      <div class="rl__meta">
        <p class="mono mute">${t(s.when).replace(/–/g, '/')}</p>
        <h3 class="rl__place">${t(s.place)}</h3>
        <p class="mono rl__role">${t(role)}${where.length ? `<br><span class="mute">${t(where.join(' · '))}</span>` : ''}</p>
      </div>
      <div class="rl__text">
        <p>${t(s.learned)}</p>
        ${links.length ? `<p class="mono rl__links">${links.join('')}</p>` : ''}
      </div>
      ${img ? `<figure class="rl__img"><img src="${rel}${esc(img.src)}" alt="${plain(img.alt)}" loading="lazy"></figure>` : '<div class="rl__img"></div>'}
    </article>`;
  };
  const bar = (s) => `<button type="button" class="rl__bar${s.at ? ' rl__bar--point' : ''}${s.to === null ? ' rl__bar--now' : ''}${s.i === stops.length - 1 ? ' is-on' : ''}" data-i="${s.i}" ${s.at ? `data-at="${s.at}"` : `data-from="${s.from}" data-to="${s.to ?? ''}"`} aria-controls="stage-${s.i + 1}" aria-label="${plain(s.place)}, ${plain(s.when)}"><span class="rl__n">${pad(s.i + 1)}</span><span class="rl__name">${t(s.place)}</span></button>`;
  return `<section class="rl" id="path" data-ruler>
  <div class="row rl__head">
    <p class="section__label">How I got here</p>
    <p class="rl__hint">[Hover or tap a stage]</p>
  </div>
  <div class="rl__scroll">
    <div class="rl__inner">
      <div class="rl__axis" aria-hidden="true"></div>
      <div class="rl__overlay" aria-hidden="true"></div>
      ${LANES.map(([key, label], n) => `<p class="rl__lane-label" style="grid-row:${n + 2}">${label}</p>
      <div class="rl__lane" data-lane="${key}" style="grid-row:${n + 2}">${stops.filter((s) => s.lane === key).map(bar).join('')}</div>`).join('\n      ')}
    </div>
  </div>
  <div class="rl__cards">
    ${stops.map(card).join('\n    ')}
  </div>
</section>`;
}

const RULER_JS = `(function () {
  var root = document.querySelector('[data-ruler]');
  if (!root) return;
  root.classList.add('is-js');
  var inner = root.querySelector('.rl__inner'), axis = root.querySelector('.rl__axis');
  var bars = [].slice.call(root.querySelectorAll('.rl__bar')), cards = [].slice.call(root.querySelectorAll('.rl__card'));
  var now = new Date(), nowM = now.getFullYear() * 12 + now.getMonth();
  var ym = function (s) { var p = s.split('-'); return +p[0] * 12 + (+p[1] - 1); };
  var first = Math.min.apply(null, bars.map(function (b) { return ym(b.dataset.from || b.dataset.at); }));
  var start = Math.floor(first / 12) * 12, end = nowM + 7;
  var x = function (m) { return (m - start) / (end - start) * 100; };
  // the scale: a tick per month, taller at each half year and year, numbered at each year
  var html = '';
  for (var m = start; m <= end; m++) {
    var mo = m % 12, cls = mo === 0 ? 'y' : mo === 6 ? 'h' : 'm';
    html += '<span class="rl__tick rl__tick--' + cls + (m > nowM ? ' is-future' : '') + '" style="left:' + x(m) + '%"></span>';
    if (mo === 0 && Math.abs(m - nowM) > 2) html += '<span class="rl__year' + (m === start ? ' rl__year--first' : '') + '" style="left:' + x(m) + '%">' + (m / 12) + '</span>';
  }
  axis.innerHTML = html;
  root.querySelector('.rl__overlay').innerHTML = '<span class="rl__today" style="left:' + x(nowM + 0.5) + '%"><span>Today</span></span>';
  axis.style.setProperty('--now', x(nowM + 0.5) + '%');
  bars.forEach(function (b, k) {
    b.style.setProperty('--k', k);
    if (b.dataset.at) { b.style.left = x(ym(b.dataset.at) + 0.5) + '%'; return; }
    var a = ym(b.dataset.from), e = b.dataset.to ? ym(b.dataset.to) + 1 : nowM + 0.5;
    b.style.left = x(a) + '%'; b.style.width = (x(e) - x(a)) + '%';
  });
  function fit() {
    bars.forEach(function (b) {
      if (b.classList.contains('rl__bar--point')) return;
      var name = b.querySelector('.rl__name');
      b.classList.remove('is-narrow');
      if (name.scrollWidth + 52 > b.clientWidth) b.classList.add('is-narrow');
    });
  }
  function pick(i) {
    bars.forEach(function (b) { var on = +b.dataset.i === i; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
    cards.forEach(function (c) { c.classList.toggle('is-on', +c.dataset.i === i); });
  }
  bars.forEach(function (b) {
    b.addEventListener('mouseenter', function () { pick(+b.dataset.i); });
    b.addEventListener('focus', function () { pick(+b.dataset.i); });
    b.addEventListener('click', function () { pick(+b.dataset.i); });
    b.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
      e.preventDefault(); var n = bars.filter(function (o) { return +o.dataset.i === Math.max(0, Math.min(bars.length - 1, +b.dataset.i + d)); })[0]; if (n) n.focus();
    });
  });
  addEventListener('resize', fit); fit();
  var sc = root.querySelector('.rl__scroll'); sc.scrollLeft = sc.scrollWidth;
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { root.classList.add('is-in'); return; }
  var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { root.classList.add('is-in'); io.disconnect(); } }, { threshold: 0.35 });
  io.observe(inner);
})();`;

// ---------- pages ----------

function home(site, projects) {
  const rel = '';
  const [l1, l2] = site.hero.lines;
  const { contact } = site;
  // Only projects with a real picture (no samples) go on the home page.
  const shown = projects.filter((p) => homePic(p));

  return `
<section class="hero" aria-label="Intro">
  <div class="row hero__main">
    <div class="hero__block">
      <h1 class="hero__name" data-name aria-label="${esc(l1)} ${esc(l2)}"><span class="hero__word" aria-hidden="true">${[...l1].map((c) => `<span class="hero__ch">${esc(c)}</span>`).join('')}</span><span class="hero__word" aria-hidden="true">${[...l2].map((c) => `<span class="hero__ch">${esc(c)}</span>`).join('')}</span></h1>
      <p class="hero__role">${t(site.role)}<br>Based in ${t(site.location)}</p>
      <p class="hero__year">Portfolio_${new Date().getFullYear()}</p>
    </div>
  </div>
  <div class="row hero__foot">
    <p class="scroll-cue"><a href="#about" data-scramble>[Scroll to explore]</a></p>
    <ul class="hero__links">
      ${contact.linkedin ? `<li><a href="${esc(contact.linkedin)}" target="_blank" rel="noopener" data-scramble>LinkedIn</a> <span aria-hidden="true">↗</span></li>` : ''}
      ${contact.cv ? `<li><a href="${esc(contact.cv)}" download data-scramble>CV</a> <span aria-hidden="true">↓</span></li>` : ''}
      ${contact.email ? `<li><a href="mailto:${esc(contact.email)}" data-scramble>Email</a> <span aria-hidden="true">↗</span></li>` : ''}
    </ul>
  </div>
</section>

<section class="section work" id="work">
  <div class="row work__head">
    <p class="section__label">Selected work</p>
    <p class="work__count">(${pad(shown.length)})</p>
  </div>
  <div class="hgrid">
    ${shown.map((p, i) => homeCard(site, p, i)).join('\n    ')}
  </div>
  <div class="row work__foot">
    <p class="scroll-cue work__all"><a href="projects/index.html" data-scramble>[All projects]</a></p>
  </div>
</section>`;
}

const homePic = (p) => p.card || (p.cover && p.cover.src && !p.cover.sample ? p.cover : null);
// Home thumbnails: one size, two columns wide, scattered over the six column
// pairs with gaps between them, a typed [001] above each.
const HOME_SLOTS = [[1, 4], [3, 6], [2, 5]]; // column pair (1–6) per row, repeating
function homeSlot(i) {
  const per = HOME_SLOTS.map((r) => r.length);
  let row = 0, k = i;
  while (k >= per[row % per.length]) { k -= per[row % per.length]; row++; }
  return { row: row + 1, col: (HOME_SLOTS[row % HOME_SLOTS.length][k] - 1) * 2 + 1 };
}
function homeCard(site, p, i) {
  const pic = homePic(p);
  const tag = live(p) ? 'a' : 'div';
  const { row, col } = homeSlot(i);
  return `<${tag} class="hcard${live(p) ? '' : ' is-soon'}" style="--col:${col};--row:${row}"${live(p) ? ` href="work/${p.slug}/index.html"` : ''}>
      <span class="hcard__num">[${String(i + 1).padStart(3, '0')}]</span>
      <span class="hcard__media${pic.cutout ? ' hcard__media--cutout' : ''}"><img src="${esc(pic.src)}" alt="${plain(p.cover && p.cover.alt)}" loading="lazy"></span>
      <span class="hcard__name" data-scramble-hover>${esc(p.title)}_${live(p) ? esc(/\[\[/.test(p.year || '') || !p.year ? tags(site, p).split(', ')[0] : p.year) : 'Soon'}</span>
    </${tag}>`;
}

function lenses(site, projects, rel) {
  return `<section class="section" id="services">
  <div class="row services__head">
    <h2 class="display">${esc(site.servicesTitle[0])} <span class="mute">${esc(site.servicesTitle[1])}</span> ${esc(site.servicesTitle[2])}</h2>
    ${site.servicesNote ? `<p class="small services__note">${t(site.servicesNote)}</p>` : ''}
  </div>
  <ol class="row services">
    ${site.services
      .map((s, i) => {
        const count = projects.filter((p) => p.categories.includes(s.tag)).length;
        const inner = `
      <span class="service__num">${pad(i + 1)}</span>
      <h3 class="service__title">${t(s.title)}</h3>
      <p class="small service__text">${t(s.text)}</p>
      <span class="small service__link"${count ? '' : ' aria-hidden="true"'}>${count ? 'See projects <span aria-hidden="true">→</span>' : '&nbsp;'}</span>`;
        return `<li class="service">${count ? `<a class="service__in" href="${rel}projects/${s.tag}/index.html">${inner}</a>` : `<div class="service__in">${inner}</div>`}</li>`;
      })
      .join('\n    ')}
  </ol>
</section>`;
}

function story(item, rel) {
  if (item.scatter) return `<div class="row scatter">
    ${item.scatter.map((pc, i) => `<img class="scatter__piece" src="${rel}${esc(pc.src)}" alt="${plain(pc.alt)}" loading="lazy" style="--x:${pc.x}%;--y:${pc.y}%;--w:${pc.w}%;--r:${pc.r}deg;--d:${i * -2.3}s">`).join('\n    ')}
    ${item.caption ? `<p class="small mute scatter__caption">${t(item.caption)}</p>` : ''}
  </div>`;
  if (item.drawing) {
    const svg = readFileSync(join(root, 'content', 'drawings', `${item.drawing}.svg`), 'utf8');
    return `<div class="row story__drawing"><figure class="drawing-figure" data-drawing>${svg}${item.caption ? `<figcaption>${t(item.caption)}</figcaption>` : ''}</figure></div>`;
  }
  if (item.views) return `<div class="row story__views"><div class="views">${item.views.map((v) =>
    `<figure class="views__item" style="--w:${v.w || 1}"><img src="${rel}${esc(v.src)}" alt="${plain(v.alt)}" loading="lazy"><figcaption><span class="views__k">${esc(v.key)}</span> ${esc(v.label)}</figcaption></figure>`).join('')}</div>${item.caption ? `<p class="small mute views__caption">${t(item.caption)}</p>` : ''}</div>`;
  if (item.spec) return `<div class="row story__spec"><figure class="spec__img"><img src="${rel}${esc(item.spec.image.src)}" alt="${plain(item.spec.image.alt)}" loading="lazy"></figure><div class="spec__list">
    ${item.spec.title ? `<p class="spec__title">${esc(item.spec.title)}</p>` : ''}
    <ol>${item.spec.items.map(([k, v], i) => `<li><span class="spec__n">[${String(i + 1).padStart(2, '0')}]</span><span class="spec__k">${esc(k)}</span><span class="spec__v">${t(v)}</span></li>`).join('')}</ol>
    ${item.spec.swatches ? `<ul class="spec__sw">${item.spec.swatches.map((c) => `<li><span style="background:${esc(c.hex)}"></span>${esc(c.name)}<br>${esc(c.hex)}</li>`).join('')}</ul>` : ''}
    ${item.caption ? `<p class="small mute">${t(item.caption)}</p>` : ''}</div></div>`;
  if (item.collage) return `<div class="row story__collage"><div class="collage">${item.collage.map((c) =>
    `<div class="collage__item${c.half ? ' collage__item--half' : ''}" style="--col:${c.col};${c.row ? `--row:${c.row};` : ''}${c.drop ? `--drop:${c.drop};` : ''}">${figure(c.image, rel, { caption: c.caption })}</div>`).join('')}</div></div>`;
  if (item.text) return `<div class="row story__text"><p>${t(item.text)}</p></div>`;
  if (item.pair) return `<div class="row story__pair">${item.pair.map((img) => figure(img, rel, { caption: img.caption })).join('')}</div>`;
  return `<div class="row story__img story__img--${item.size || 'wide'}">${figure(item.image, rel, { caption: item.caption })}</div>`;
}

// A product line-up: every variant in a row over a big pale word, specs underneath.
// Arrows scroll the row when it does not fit (phones).
function showcase(sc, rel) {
  return `<section class="row show" aria-label="Colourways" data-show>
    <p class="show__word" aria-hidden="true">${esc(sc.word)}</p>
    <div class="show__stage">
    <button class="show__arrow show__arrow--prev" type="button" aria-label="Previous">←</button>
    <ul class="show__items">
      ${sc.items.map((it) => `<li class="show__item"><img src="${rel}${esc(it.src)}" alt="${plain(`${it.name} ${sc.sub.toLowerCase()}`)}" loading="lazy"><p class="show__name">${esc(it.name)}</p></li>`).join('\n      ')}
    </ul>
    <button class="show__arrow show__arrow--next" type="button" aria-label="Next">→</button>
    </div>
    <dl class="show__specs">
      ${sc.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${t(v)}</dd></div>`).join('')}
    </dl>
  </section>`;
}

// The same cup cycling through every colourway, next to the project title. CSS only.
function cycle(sc, rel) {
  return `<div class="cycle" style="--n:${sc.items.length}" role="img" aria-label="${plain(`The cup in ${sc.items.length} colourways`)}">
      ${sc.items.map((it, i) => `<figure class="cycle__item" style="--i:${i}" aria-hidden="true"><img src="${rel}${esc(it.src)}" alt=""></figure>`).join('')}
    </div>`;
}

// A new page always opens at the top, unless the link points at a section (#...).
const TOP_JS = `(function () {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) { scrollTo(0, 0); addEventListener('load', function () { scrollTo(0, 0); }); }
})();`;

// Line drawings trace themselves the first time they come into view.
const DRAW_JS = `(function () {
  var figs = document.querySelectorAll('[data-drawing]');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    figs.forEach(function (f) { f.classList.add('is-drawn'); }); return;
  }
  document.documentElement.classList.add('can-draw');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-drawn'); io.unobserve(e.target); } });
  }, { threshold: 0.35 });
  figs.forEach(function (f) { io.observe(f); });
})();`;

// Project list: hovering a row floats that project's picture next to the pointer.
const PREVIEW_JS = `(function () {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var img = document.querySelector('.work-preview');
  var list = document.querySelector('.work-list');
  if (!img || !list) return;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var x = 0, y = 0, cx = 0, cy = 0, raf = 0;
  function loop() {
    cx += (x - cx) * (calm ? 1 : 0.14); cy += (y - cy) * (calm ? 1 : 0.14);
    img.style.transform = 'translate(' + cx + 'px,' + cy + 'px) translate(60px,-50%)';
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(loop) : 0;
  }
  list.addEventListener('pointermove', function (e) {
    x = e.clientX; y = e.clientY;
    var row = e.target.closest('a.table__row');
    var src = row && row.getAttribute('data-preview');
    if (src) {
      if (img.getAttribute('src') !== src) img.setAttribute('src', src);
      if (!img.classList.contains('is-on')) { cx = x; cy = y; }
    }
    img.classList.toggle('is-on', !!src);
    if (!raf) raf = requestAnimationFrame(loop);
  });
  list.addEventListener('pointerleave', function () { img.classList.remove('is-on'); });
})();`;

const SHOW_JS = `(function () {
  document.querySelectorAll('[data-show]').forEach(function (el) {
    var list = el.querySelector('.show__items');
    function step(dir) { list.scrollBy({ left: dir * list.clientWidth * 0.8, behavior: 'smooth' }); }
    el.querySelector('.show__arrow--prev').addEventListener('click', function () { step(-1); });
    el.querySelector('.show__arrow--next').addEventListener('click', function () { step(1); });
    function sync() { el.classList.toggle('is-scrollable', list.scrollWidth > list.clientWidth + 4); }
    addEventListener('resize', sync); sync();
  });
})();`;

function project(site, p, index, next) {
  const rel = '../../';
  const facts = [
    ['Context', p.context],
    ['Type', p.kind],
    ['Year', p.year],
    ['Area', tags(site, p)],
    ...p.facts,
  ];
  return `
<article class="project">
  <div class="row project__head">
    <p class="small mute project__num">${pad(index + 1)}</p>
    <h1 class="display project__title">${p.titleLines ? p.titleLines.map(esc).join('<br>') : esc(p.title)}</h1>
    ${p.showcase ? `<div class="project__side">${cycle(p.showcase, rel)}<p class="small project__what">${plain(p.what)}</p></div>`
      : p.headImage ? `<div class="project__side"><picture class="project__hero">${p.headImage.still ? `<source media="(prefers-reduced-motion: reduce)" srcset="${rel}${esc(p.headImage.still)}">` : ''}<img src="${rel}${esc(p.headImage.src)}" alt="${plain(p.headImage.alt)}"></picture><p class="small project__what">${plain(p.what)}</p></div>`
      : `<p class="small project__what">${plain(p.what)}</p>`}
  </div>
  <div class="row project__intro">
    <p class="project__line">${t(p.line)}</p>
    <dl class="facts small">
      ${facts.filter(([, v]) => v).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${t(v)}</dd></div>`).join('')}
    </dl>
  </div>
  ${p.notice ? `<p class="row small notice">${t(p.notice)}</p>` : ''}
  ${draft && p.approval ? `<p class="row small draft-note">Draft note · ${esc(p.approval)}</p>` : ''}
  ${p.showcase ? showcase(p.showcase, rel) : p.top ? story(p.top, rel) : `<div class="row story__img story__img--${p.coverSize || 'full'}">${figure(p.cover, rel)}</div>`}
  ${p.process ? process(p.process) : ''}
  ${p.story.map((item) => story(item, rel)).join('\n  ')}
  ${next && next !== p ? `<a class="row next" href="${rel}work/${next.slug}/index.html">
    <span class="small mute">Next project</span>
    <span class="display next__title">${esc(next.title)}</span>
  </a>` : ''}
</article>`;
}

// How the idea came together: four numbered steps (insight, research, concept, development).
function process(steps) {
  return `<section class="row process" aria-label="How it came together">
    <p class="small mute process__label">How it came together</p>
    <ol class="process__steps">
      ${steps.map(([k, v], i) => `<li class="process__step"><span class="small mute">${pad(i + 1)}</span><h2 class="process__title">${esc(k)}</h2><p class="small process__text">${t(v)}</p></li>`).join('\n      ')}
    </ol>
  </section>`;
}

// The CV page: white cards on a soft background, section titles in the accent colour.
function cvPage(site, projects) {
  const { cv, contact } = site;
  const job = (e) => `<li class="card cv__job">
        <div class="cv__top"><h3 class="cv__place">${t(e.place)}</h3><span class="cv__when">${t(e.when)}</span></div>
        <p class="cv__role">${t(e.role)}</p>
        ${e.points ? `<ul class="cv__lines">${e.points.map((x) => `<li>${t(x)}</li>`).join('')}</ul>` : ''}
      </li>`;
  const section = (title, inner, cls = '') => `<section class="cv__section">
    <h2 class="cv__heading">${title}</h2>
    ${inner}
  </section>`;
  const ab = site.about;
  const mono = (x) => t(x).replace(/–/g, '/');
  // One line per role, set like a typed list: PLACE_DATES / ROLE / CITY, the details beside it.
  const entry = (e) => {
    const [role, ...where] = String(e.role).split(' · ');
    return `<li class="cvx__item">
        <p class="cvx__mono"><span class="cvx__mute">${t(e.place)}_${mono(e.when)}</span><br><span class="cvx__ink">${t(role)}</span>${where.length ? `<br><span class="cvx__mute">${t(where.join(' · '))}</span>` : ''}</p>
        ${e.points ? `<ul class="cvx__points">${e.points.map((x) => `<li>${t(x)}</li>`).join('')}</ul>` : ''}
      </li>`;
  };
  const block = (n, title, id, inner) => `<section class="row cvx__block" id="${id}">
    <p class="cvx__num">${String(n).padStart(3, '0')}</p>
    <h2 class="cvx__title">${title}</h2>
    <div class="cvx__body">${inner}</div>
  </section>`;
  // Tools and languages side by side, one short column each.
  const toolsBand = `<div class="tband">${cv.skills.map((g) => `<div class="tband__col"><p class="mono mute">${t(g.title)}</p><ul>${String(g.text).replace(/\.$/, '').replace(/ for research.*$/, '').replace(/\(([^)]*)\)/, (m, inner) => ', ' + inner).split(/,\s*/).filter((x) => x && !/Creative Suite/.test(x)).map((x) => `<li>${t(x.trim())}</li>`).join('')}</ul></div>`).join('')}
    <div class="tband__col"><p class="mono mute">Languages</p><ul>${cv.languages.map(([k, v]) => `<li>${t(k)} <span class="mute">${t(v)}</span></li>`).join('')}</ul></div></div>`;
  const lensList = `<ul class="cvx__list">${site.services.map((sv) => {
    const count = projects.filter((p) => p.categories.includes(sv.tag)).length;
    return `<li class="cvx__item"><p class="cvx__mono"><span class="cvx__ink">${t(sv.title)}</span>${count ? `<br><a class="cvx__mute cvx__link" href="../projects/${sv.tag}/index.html">See projects ↗</a>` : ''}</p><p class="cvx__text">${t(sv.text)}</p></li>`;
  }).join('')}</ul>`;
  return `
<section class="row ab">
  ${ab.photo ? `<img class="ab__photo" src="../${esc(ab.photo.src)}" alt="${plain(ab.photo.alt)}" width="800" height="800">` : ''}
  <div class="ab__block">
    <h1 class="ab__title">About me</h1>
    <p class="ab__hello">${t(ab.hello)}<br>${t(ab.tagline)}</p>
    ${ab.paragraphs.length > 1 ? ab.paragraphs.slice(0, -1).map((p) => `<p class="ab__text">${t(p)}</p>`).join('') : ''}
    <p class="ab__aside">${t(ab.paragraphs.at(-1))}</p>
    <p class="ab__next"><a href="#path" data-scramble>[How I got here ↓]</a></p>
  </div>
</section>
${ruler(site.path, projects, '../')}
<div class="cvx">
  ${block(1, 'Experience', 'experience', `<ol class="cvx__list">${cv.experience.map(entry).join('')}</ol>`)}
  ${block(2, 'Tools & languages', 'tools', toolsBand)}
  ${block(3, 'Education', 'education', `<ol class="cvx__list">${cv.education.map(entry).join('')}</ol>`)}
  ${block(4, 'What I do', 'lenses', lensList)}
</div>`;
}

// The experience page: the hand-drawn line, each stop leading to its projects.
// The project list: big titles, a picture follows the pointer on hover.
function workList(site, projects, rel) {
  return `  <div class="table work-list" role="list">
    ${projects
      .map((p, i) => {
        const img = p.preview || (p.cover && p.cover.src && !p.cover.sample ? p.cover.src : '');
        const inner = `
      <span class="small mute">${pad(i + 1)}</span>
      <span class="table__title">${esc(p.title)}</span>
      <span class="small mute">${live(p) ? '' : '<span class="soon">Soon</span> · '}${esc(tags(site, p))}</span>
    `;
        return live(p)
          ? `<a class="table__row" role="listitem" href="${rel}work/${p.slug}/index.html"${img ? ` data-preview="${rel}${esc(img)}"` : ''}>${inner}</a>`
          : `<div class="table__row is-soon" role="listitem">${inner}</div>`;
      })
      .join('\n    ')}
  </div>
  <img class="work-preview" alt="" aria-hidden="true">
`;
}

// The Projects page: area filters over an editorial grid of picture cards
// (wide, narrow, narrow, wide, ...). Cards without a picture show a cream block.
const CARD_SIZES = ['wide', 'narrow', 'narrow', 'wide'];
// Email, LinkedIn and CV as vermilion buttons (home contact section and Contact page).
function contactButtons(contact, rel) {
  return [
    contact.email && `<a class="pill" href="mailto:${esc(contact.email)}">${esc(contact.email)}</a>`,
    contact.linkedin && `<a class="pill" href="${esc(contact.linkedin)}" target="_blank" rel="noopener">Visit my LinkedIn <span aria-hidden="true">↗</span></a>`,
    contact.cv && `<a class="pill" href="${rel}${esc(contact.cv)}" download>Download CV <span aria-hidden="true">↓</span></a>`,
  ].filter(Boolean);
}

// The Contact page: the portrait in colour next to "Let's talk." and the buttons.
function contactPage(site) {
  const { contact } = site;
  const photo = site.about.photo;
  return `
<section class="row cpage">
  <div class="cpage__body">
    <p class="cpage__label">${photo ? `<img class="cpage__photo" src="../${esc(photo.src)}" alt="${plain(photo.alt)}" width="80" height="80">` : ''}Contact</p>
    <h1 class="cpage__title">${t(contact.title).replace(/\.$/, '<span class="accent">.</span>')}</h1>
    <a class="cpage__mail" href="mailto:${esc(contact.email)}"><span>${esc(contact.email)}</span><span class="cpage__arrow" aria-hidden="true">→</span></a>
    <div class="cpage__links">
      ${contact.linkedin ? `<a class="cbtn" href="${esc(contact.linkedin)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z"/></svg>LinkedIn</a>` : ''}
      ${contact.cv ? `<a class="cbtn cbtn--pen" href="../${esc(contact.cv)}" download><span aria-hidden="true">↓</span>Download CV</a>` : ''}
    </div>
    <p class="small mute cpage__where"><svg class="pin" viewBox="0 0 24 30" aria-hidden="true" focusable="false"><path d="M12.4 27.6c-1.2-2.3-7.9-9.1-8.5-14.6C3.3 7.4 7.2 3 12.1 2.6c5.1-.4 8.6 3.6 8.3 8.7-.4 5.8-6.6 12.4-8 16.3z"/><path d="M12.6 7.9c-2.1-.3-3.6 1.5-3.4 3.3.2 1.9 2 3 3.7 2.6 1.6-.4 2.5-2 2.2-3.5-.3-1.4-1.3-2.3-2.5-2.4z"/></svg>${t(site.location)}</p>
  </div>
</section>`;
}

// Projects page: the four areas (site.categories) as folders. Hovering a folder
// lifts small pictures of its projects out of it; clicking opens the folder's page
// (projects/<tag>/), which lists every project tagged with that area.
const branchList = (site) => site.categories.map((c, n) => ({ ...c, n: n + 1, text: (site.services.find((s) => s.tag === c.tag) || {}).text || '' }));
const inBranch = (projects, tag) => projects.filter((p) => p.categories.includes(tag));
const cardPic = (p) => p.card || (p.cover && p.cover.src && !p.cover.sample ? { src: p.cover.src } : null);

function projectCard(p, i, rel) {
  const pic = cardPic(p);
  const year = /\[\[/.test(p.year || '') ? '' : p.year;
  const tag = live(p) ? 'a' : 'div';
  return `<${tag} class="pcard pcard--${CARD_SIZES[i % 4]}${live(p) ? '' : ' is-soon'}"${live(p) ? ` href="${rel}work/${p.slug}/index.html"` : ''}>
      <span class="pcard__media${pic && pic.cutout ? ' pcard__media--cutout' : ''}">${
        pic ? `<img src="${rel}${esc(pic.src)}" alt="" loading="lazy">` : `<span class="pcard__empty">${pad(i + 1)}</span>`
      }</span>
      <span class="pcard__meta"><span class="pcard__title">${esc(p.title)}</span><span class="small mute">${live(p) ? '' : '<span class="soon">Soon</span> · '}${plain(p.what)}${year ? ` · ${esc(year)}` : ''}</span></span>
    </${tag}>`;
}

function projectsPage(site, projects) {
  const folder = (b) => {
    const list = inBranch(projects, b.tag);
    const pics = list.map(cardPic).filter(Boolean).slice(0, 3);
    return `<a class="fold" href="${b.tag}/index.html">
      <span class="fold__box${pics.length ? '' : ' fold__box--empty'}" aria-hidden="true">
        <span class="fold__back"></span>
        ${pics.map((pic, k) => `<img class="fold__peek" src="../${esc(pic.src)}" alt="" loading="lazy" style="--k:${k};--of:${pics.length}">`).join('')}
        <span class="fold__front"><span class="fold__label">${pad(b.n)}</span></span>
      </span>
      <span class="fold__meta"><span class="fold__name">${esc(b.label)}</span><span class="fold__count">(${pad(list.length)})</span></span>
      <span class="small mute fold__text">${t(b.text)}</span>
    </a>`;
  };
  return `
<section class="xp">
  <div class="row xp__head">
    <h1 class="page__title">Projects</h1>
    <p class="xp__intro small mute">Four areas, one way of working. Open a folder to see its projects.</p>
  </div>
  <div class="row folds">
    ${branchList(site).map(folder).join('\n    ')}
  </div>
</section>`;
}

function branchPage(site, projects, b) {
  const list = inBranch(projects, b.tag);
  const all = branchList(site);
  const next = all[b.n % all.length];
  return `
<section class="xp">
  <div class="row xp__head bpage__head">
    <p class="bpage__back"><a href="../index.html" data-scramble>[← All folders]</a></p>
    <h1 class="page__title bpage__title"><span class="bpage__num">${pad(b.n)}</span>${esc(b.label)}</h1>
    <p class="xp__intro small mute">${t(b.text)}</p>
  </div>
  ${list.length ? `<div class="pgrid">
    ${list.map((p, i) => projectCard(p, i, '../../')).join('\n    ')}
  </div>` : `<div class="row bpage__empty"><p class="small mute">Projects on the way.</p></div>`}
  <a class="row next" href="../${next.tag}/index.html">
    <p class="small mute">Next folder</p>
    <p class="next__title">${esc(next.label)}</p>
  </a>
</section>`;
}

function experiencePage(site, projects) {
  return `
<section class="xp">
  <div class="row xp__head">
    <h1 class="page__title">Experience</h1>
    <p class="xp__intro small mute">How I got here, and the projects I made along the way.</p>
  </div>
  ${timeline(site.path, site.pathEnd, projects, '../')}
</section>`;
}

// ---------- build ----------

async function build() {
  const site = await load(join(root, 'content/site.js'));
  draft = site.draft;
  const dir = join(root, 'content/projects');
  const files = (await readdir(dir)).filter((f) => f.endsWith('.js') && !f.startsWith('_'));
  const projects = (await Promise.all(files.map((f) => load(join(dir, f))))).sort((a, b) => a.order - b.order);
  // Look only inside text values: JSON.stringify of nested arrays also contains "[[".
  const hasPlaceholder = (v) => typeof v === 'string' ? v.includes('[[') : v && typeof v === 'object' ? Object.values(v).some(hasPlaceholder) : false;
  for (const p of projects) p.ready = !hasPlaceholder(p);
  for (const p of projects)
    for (const tag of p.categories)
      if (!site.categories.some((c) => c.tag === tag)) throw new Error(`Project "${p.slug}" uses unknown category "${tag}"`);

  await rm(out, { recursive: true, force: true });
  await mkdir(join(out, 'assets'), { recursive: true });
  await cp(join(root, 'public'), out, { recursive: true, filter: (src) => !src.endsWith('README.md') });
  await cp(join(root, 'src/styles.css'), join(out, 'assets/site.css'));

  const write = async (path, html) => {
    await mkdir(dirname(join(out, path)), { recursive: true });
    await writeFile(join(out, path), html);
  };

  await write('index.html', layout({ site, rel: '', title: `${site.name} · ${site.role}`, description: site.hero.statement, body: home(site, projects) }));
  await write('projects/index.html', layout({ site, rel: '../', title: `Projects · ${site.name}`, description: 'Product and packaging, brand and graphic design, campaigns and communication, retail and brand experience: projects by Júlia Betancourt.', page: 'projects', body: projectsPage(site, projects) }));
  for (const b of branchList(site))
    await write(`projects/${b.tag}/index.html`, layout({ site, rel: '../../', title: `${b.label} · Projects · ${site.name}`, description: b.text, page: 'projects', body: branchPage(site, projects, b) }));
  await write('contact/index.html', layout({ site, rel: '../', title: `Contact · ${site.name}`, description: "Let's talk.", page: 'contact', body: contactPage(site) }));
  // Experience now lives inside About; the old address forwards there.
  await write('experience/index.html', `<!doctype html><meta charset="utf-8"><title>Experience · ${esc(site.name)}</title><meta http-equiv="refresh" content="0; url=../about/index.html#experience"><link rel="canonical" href="../about/index.html#experience"><a href="../about/index.html#experience">Experience</a>\n`);
  await write('about/index.html', layout({ site, rel: '../', title: `About · ${site.name}`, description: site.about.tagline, page: 'about', body: cvPage(site, projects) }));
  const pages = projects.filter(live);
  for (const [i, p] of projects.entries()) {
    if (!live(p)) continue;
    const next = pages[(pages.indexOf(p) + 1) % pages.length];
    await write(
      `work/${p.slug}/index.html`,
      layout({ site, rel: '../../', title: `${p.title} · ${site.name}`, description: p.line, page: 'projects', body: project(site, p, i, next) }),
    );
  }

  console.log(`Built ${pages.length + 5} pages into dist/${draft ? '' : ` (${projects.length - pages.length} projects marked Soon, not published yet)`}`);
  if (open.size) console.log(`\n${open.size} placeholders left to fill:\n  - ${[...open].join('\n  - ')}`);
}

build().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
