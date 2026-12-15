// Builds the whole site from _src/ into the repository root:
//
//   node _src/build.mjs
//
// No dependencies. GitHub Pages runs Jekyll over the repo, but the generated
// pages carry no front matter, so Jekyll copies them as they are, and it never
// publishes _src/ (folders starting with "_" are skipped). Same layout as the
// Vorbi site.
//
// English lives at the root and is the x-default; Russian under ru/, Ukrainian
// under uk/. The root page sends a first-time visitor whose browser asks for
// Russian or Ukrainian to that version; a language picked in the switcher is
// remembered and wins over the browser.
//
// privacy.html is the privacy URL for App Store Connect and support.html the
// support URL: both must keep their paths.

import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '..');

export const SITE = 'https://aldanchenko.github.io/deskhours-site/';

// The App Store page, once Desk Hours is out. Until then the store button is a
// "Coming soon" badge with no link. Set both, rebuild and push on release day.
export const APP_STORE = 'https://apps.apple.com/app/id6832898751';
export const APP_ID = '6832898751';

export const EMAIL = 'alex.d.code@icloud.com';

// The developer's own site, in the page's language (footer "Made by" line).
const MAKER_SITE = { en: 'https://alex-d-code.github.io/', ru: 'https://alex-d-code.github.io/ru/', uk: 'https://alex-d-code.github.io/uk/' };

const LANGS = ['en', 'ru', 'uk'];
const PREFIX = { en: '', ru: 'ru/', uk: 'uk/' };
const OG_LOCALE = { en: 'en_US', ru: 'ru_RU', uk: 'uk_UA' };

const UI = {
  en: {
    name: 'English', short: 'EN',
    features: 'Features', pro: 'Pro', support: 'Support',
    privacy: 'Privacy Policy', terms: 'Terms of Use',
    storeSmall: 'Download on the', soonSmall: 'Coming soon to the', home: 'Home',
    langLabel: 'Language', navLabel: 'Main',
    rights: 'All rights reserved.', madeBy: 'Made by',
    notFound: 'Page not found', notFoundText: 'This page does not exist. Try the home page.',
  },
  ru: {
    name: 'Русский', short: 'RU',
    features: 'Возможности', pro: 'Pro', support: 'Поддержка',
    privacy: 'Политика конфиденциальности', terms: 'Условия использования',
    storeSmall: 'Загрузите в', soonSmall: 'Скоро в', home: 'Главная',
    langLabel: 'Язык', navLabel: 'Меню',
    rights: 'Все права защищены.', madeBy: 'Разработчик:',
    notFound: 'Страница не найдена', notFoundText: 'Такой страницы нет. Попробуйте главную.',
  },
  uk: {
    name: 'Українська', short: 'UK',
    features: 'Можливості', pro: 'Pro', support: 'Підтримка',
    privacy: 'Політика конфіденційності', terms: 'Умови використання',
    storeSmall: 'Завантажте в', soonSmall: 'Незабаром в', home: 'Головна',
    langLabel: 'Мова', navLabel: 'Меню',
    rights: 'Усі права захищені.', madeBy: 'Розробник:',
    notFound: 'Сторінку не знайдено', notFoundText: 'Такої сторінки немає. Спробуйте головну.',
  },
};

export const esc = s => String(s)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const css = readFileSync(path.join(out, 'assets/css/style.css'));
const cssVersion = createHash('sha1').update(css).digest('hex').slice(0, 8);

// Output path → public URL ("ru/index.html" → ".../ru/").
const urlOf = p => SITE + p.replace(/(^|\/)index\.html$/, '$1');
const rootOf = p => '../'.repeat(p.split('/').length - 1);

const APPLE_LOGO = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>';

// Runs in <head> of the root page only, before anything paints.
const LANG_REDIRECT = `<script>(function(){var s;try{s=localStorage.getItem('deskhours-lang')}catch(e){}
if(s){if(s==='ru'||s==='uk')location.replace(s+'/');return}
var l=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''];
for(var i=0;i<l.length;i++){var c=String(l[i]).toLowerCase().slice(0,2);
if(c==='en')return;if(c==='ru'||c==='uk'){location.replace(c+'/');return}}})();</script>`;

const REMEMBER_LANG = `<script>document.querySelectorAll('[data-lang]').forEach(function(a){a.addEventListener('click',function(){try{localStorage.setItem('deskhours-lang',a.dataset.lang)}catch(e){}})});</script>`;

function ctxFor(lang, file, { absolute = false } = {}) {
  const root = absolute ? SITE : rootOf(file);
  const home = root + PREFIX[lang];
  const ui = UI[lang];
  return {
    lang, ui, root, home,
    email: `<a href="mailto:${EMAIL}">${EMAIL}</a>`,
    support: home + 'support.html',
    privacy: home + 'privacy.html',
    terms: root + 'terms.html',
    released: Boolean(APP_STORE),
    store: (extra = '') => APP_STORE
      ? `<a class="btn-store${extra ? ' ' + extra : ''}" href="${APP_STORE}">${APPLE_LOGO}<span><small>${ui.storeSmall}</small><strong>App Store</strong></span></a>`
      : `<span class="btn-store btn-store--soon${extra ? ' ' + extra : ''}">${APPLE_LOGO}<span><small>${ui.soonSmall}</small><strong>App Store</strong></span></span>`,
    // Full-height iPhone captures from tool/screenshot_tour.sh, 1206×2622,
    // scaled to 540 wide.
    shot: (n, alt, cls = '') => `<img class="shot${cls ? ' ' + cls : ''}" src="${root}assets/img/shots/${lang}/${n}.webp" width="540" height="1174" alt="${esc(alt)}" loading="${cls.includes('hero') ? 'eager' : 'lazy'}" decoding="async">`,
  };
}

function layout(c, { file, title, description, body, alternates = {}, jsonld = [], redirect = false, noindex = false }) {
  const url = urlOf(file);
  const { lang, ui, root, home } = c;
  const alts = Object.entries(alternates);
  const hreflang = alts.length > 1
    ? alts.map(([l, f]) => `<link rel="alternate" hreflang="${l}" href="${urlOf(f)}">`).join('\n') +
      (alternates.en ? `\n<link rel="alternate" hreflang="x-default" href="${urlOf(alternates.en)}">` : '')
    : '';
  const switcher = LANGS.map(l => {
    const target = alternates[l] ? root + alternates[l].replace(/index\.html$/, '') : root + PREFIX[l];
    const current = l === lang ? ' aria-current="page"' : '';
    return `<a href="${target || './'}" hreflang="${l}" lang="${l}" data-lang="${l}" title="${UI[l].name}"${current}>${UI[l].short}</a>`;
  }).join('');
  const ld = jsonld.map(o => `<script type="application/ld+json">${JSON.stringify(o).replaceAll('</', '<\\/')}</script>`).join('\n');
  const ogAlt = LANGS.filter(l => l !== lang && alternates[l]).map(l => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}">`).join('\n');

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
${hreflang}
${APP_ID ? `<meta name="apple-itunes-app" content="app-id=${APP_ID}">` : ''}
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0e1117" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Desk Hours">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}assets/img/og-${lang}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${OG_LOCALE[lang]}">
${ogAlt}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}favicon.ico" sizes="any">
<link rel="icon" type="image/png" href="${root}favicon.png">
<link rel="apple-touch-icon" href="${root}assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${root}assets/css/style.css?v=${cssVersion}">
${redirect ? LANG_REDIRECT : ''}
${ld}
</head>
<body>

<header class="nav">
  <div class="container nav__inner">
    <a href="${home}" class="nav__logo"><img src="${root}assets/img/icon-128.png" width="32" height="32" alt=""><span>Desk Hours</span></a>
    <nav class="nav__links" aria-label="${ui.navLabel}">
      <a href="${home}#features">${ui.features}</a>
      <a href="${home}#pricing">${ui.pro}</a>
      <a href="${c.support}">${ui.support}</a>
    </nav>
    <div class="lang-switch" role="group" aria-label="${ui.langLabel}">${switcher}</div>
  </div>
</header>

<main>
${body.trim()}
</main>

<footer class="footer">
  <div class="container footer__inner">
    <a href="${home}" class="footer__brand"><img src="${root}assets/img/icon-128.png" width="28" height="28" alt=""><span>Desk Hours</span></a>
    <nav class="footer__links">
      <a href="${c.support}">${ui.support}</a>
      <a href="${c.privacy}">${ui.privacy}</a>
      <a href="${c.terms}">${ui.terms}</a>
    </nav>
    <p class="footer__langs">${LANGS.map(l => `<a href="${root}${PREFIX[l]}" hreflang="${l}" lang="${l}" data-lang="${l}">${UI[l].name}</a>`).join(' · ')}</p>
    <p class="footer__copy"><a href="mailto:${EMAIL}">${EMAIL}</a> · &copy; 2026 Desk Hours. ${ui.rights}</p>
    <p class="footer__copy">${ui.madeBy} <a href="${MAKER_SITE[lang]}">alex.d.code</a></p>
  </div>
</footer>
${REMEMBER_LANG}
</body>
</html>
`;
}

const pages = [];
const sitemap = []; // { file, alternates, lastmod }

function emit(file, html) {
  const dest = path.join(out, file);
  mkdirSync(path.dirname(dest), { recursive: true });
  writeFileSync(dest, html);
  pages.push(file);
}

const load = async p => (await import(pathToFileURL(path.join(here, p)).href)).default;

function warnLengths(file, title, description) {
  if (title.length > 65) console.warn(`  ! ${file}: title ${title.length} chars`);
  if (description.length > 165) console.warn(`  ! ${file}: description ${description.length} chars`);
}

// ── Home and support, translated ───────────────────────────────────────────
// _src/content/<page>.<lang>.mjs default-exports c => ({ title, description, body, faq?, lastmod })

for (const [page, fileOf] of [['home', l => `${PREFIX[l]}index.html`], ['support', l => `${PREFIX[l]}support.html`]]) {
  const alternates = Object.fromEntries(LANGS.map(l => [l, fileOf(l)]));
  for (const lang of LANGS) {
    const file = fileOf(lang);
    const c = ctxFor(lang, file);
    const p = (await load(`content/${page}.${lang}.mjs`))(c);
    const jsonld = [];
    if (page === 'home') {
      jsonld.push({
        '@context': 'https://schema.org', '@type': 'SoftwareApplication',
        name: 'Desk Hours', alternateName: p.appName, url: urlOf(file),
        description: p.description, inLanguage: LANGS,
        operatingSystem: 'iOS, iPadOS', applicationCategory: 'BusinessApplication',
        ...(APP_STORE ? { downloadUrl: APP_STORE, installUrl: APP_STORE } : {}),
        image: `${SITE}assets/img/apple-touch-icon.png`, screenshot: `${SITE}assets/img/og-${lang}.png`,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      });
    }
    if (p.faq?.length) {
      jsonld.push({
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })),
      });
    }
    warnLengths(file, p.title, p.description);
    emit(file, layout(c, { file, title: p.title, description: p.description, body: p.body, alternates, jsonld, redirect: file === 'index.html' }));
    sitemap.push({ file, alternates, lastmod: p.lastmod });
  }
}

// ── Privacy, from the app repo's docs/privacy-policy{,.ru,.uk}.md ─────────
// _src/content/privacy.<lang>.md are copies of those files: change both
// together. A small Markdown subset: "# " title, "## " headings, paragraphs,
// [links](url), "- " lists. The line under the title is "Last updated: …".

// The policy's "Last updated" date, as in the app (PrivacyScreen.updated).
const PRIVACY_LASTMOD = '2026-12-02';

const DESCRIPTIONS = {
  en: 'How Desk Hours handles your data: no accounts, no analytics, no ads. Your hours stay on your device and in your own iCloud.',
  ru: 'Как Desk Hours обращается с вашими данными: без аккаунтов, аналитики и рекламы. Ваши часы остаются на устройстве и в вашем iCloud.',
  uk: 'Як Desk Hours поводиться з вашими даними: без акаунтів, аналітики й реклами. Ваші години лишаються на пристрої та у вашому iCloud.',
};

const inline = s => esc(s).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, href) => `<a href="${href}" rel="noopener">${text}</a>`);

function markdownPage(md) {
  const lines = md.split('\n');
  const title = lines.find(l => l.startsWith('# '))?.slice(2).replace(/^Desk Hours — /, '') ?? '';
  const updated = lines.find(l => /^\S.*\d{4}/.test(l) && !l.startsWith('#')) ?? '';
  const html = [];
  let para = [];
  let list = [];
  const flush = () => {
    if (para.length) html.push(`<p>${inline(para.join(' '))}</p>`);
    if (list.length) html.push(`<ul>${list.map(i => `<li>${inline(i)}</li>`).join('')}</ul>`);
    para = []; list = [];
  };
  for (const line of lines) {
    if (line.startsWith('# ') || line === updated) continue;
    if (line.startsWith('## ')) { flush(); html.push(`<h2>${inline(line.slice(3))}</h2>`); continue; }
    if (line.startsWith('- ')) { if (para.length) flush(); list.push(line.slice(2)); continue; }
    if (!line.trim()) { flush(); continue; }
    para.push(line.trim());
  }
  flush();
  return { title, updated, html: html.join('\n') };
}

{
  const alternates = Object.fromEntries(LANGS.map(l => [l, `${PREFIX[l]}privacy.html`]));
  for (const lang of LANGS) {
    const file = alternates[lang];
    const c = ctxFor(lang, file);
    const md = readFileSync(path.join(here, `content/privacy.${lang}.md`), 'utf8');
    const p = markdownPage(md);
    const body = `
<section class="page-header">
  <div class="container">
    <h1>${esc(p.title)}</h1>
    <p>${esc(p.updated)}</p>
  </div>
</section>
<div class="page-content prose">
${p.html}
<h2>${lang === 'en' ? 'Contact' : lang === 'ru' ? 'Связь' : 'Звʼязок'}</h2>
<p>${c.email}</p>
</div>`;
    const title = `${p.title} — Desk Hours`;
    warnLengths(file, title, DESCRIPTIONS[lang]);
    emit(file, layout(c, { file, title, description: DESCRIPTIONS[lang], body, alternates }));
    sitemap.push({ file, alternates, lastmod: PRIVACY_LASTMOD });
  }
}

// ── Terms, English only ────────────────────────────────────────────────────
{
  const file = 'terms.html';
  const c = ctxFor('en', file);
  const p = (await load('content/terms.en.mjs'))(c);
  emit(file, layout(c, { file, title: p.title, description: p.description, body: p.body, alternates: { en: file } }));
  sitemap.push({ file, alternates: {}, lastmod: p.lastmod });
}

// ── 404 (served at any depth, so every link is absolute) ───────────────────
{
  const c = ctxFor('en', '404.html', { absolute: true });
  const body = `
<section class="page-header page-header--tall">
  <div class="container">
    <h1>${LANGS.map(l => `<span lang="${l}">${UI[l].notFound}</span>`).join('<br>')}</h1>
    <p>${UI.en.notFoundText}</p>
    <p class="page-header__links">${LANGS.map(l => `<a href="${SITE}${PREFIX[l]}" lang="${l}">${UI[l].name}</a>`).join(' · ')}</p>
  </div>
</section>`;
  emit('404.html', layout(c, { file: '404.html', title: 'Page not found — Desk Hours', description: UI.en.notFoundText, body, noindex: true }));
}

// ── sitemap.xml ────────────────────────────────────────────────────────────
{
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemap.map(s => `  <url>
    <loc>${urlOf(s.file)}</loc>${s.lastmod ? `\n    <lastmod>${s.lastmod}</lastmod>` : ''}
${Object.keys(s.alternates).length > 1 ? Object.entries(s.alternates).map(([l, f]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${urlOf(f)}"/>`).join('\n') + (s.alternates.en ? `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${urlOf(s.alternates.en)}"/>` : '') + '\n' : ''}  </url>`).join('\n')}
</urlset>
`;
  writeFileSync(path.join(out, 'sitemap.xml'), xml.replace(/\n\n/g, '\n'));
}

console.log(`${pages.length} pages + sitemap.xml (${sitemap.length} URLs)${APP_STORE ? '' : ' — not in the App Store yet: "Coming soon" badges'}`);
