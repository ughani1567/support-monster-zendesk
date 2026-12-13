// Builds every page from src/ into plain HTML. Run: node build.js
// In page content, {{/pricing}} becomes a relative link, so the site works at any base path.
const fs = require('fs');
const path = require('path');

const PROD = 'https://support.monster';
const HOST = 'https://ughani1567.github.io/support-monster-zendesk';
const UPDATED = '2026-12-13';
const BOOK = 'https://calendly.com/maayr/30min';

const pages = ['core', 'whatsapp', 'industries', 'compare', 'integrations']
  .flatMap((f) => require('./src/' + f + '.js'));
const byPath = new Map(pages.map((p) => [p.path, p]));

const esc = (s) => s.replace(/&(?!\w+;|#)/g, '&amp;').replace(/"/g, '&quot;');
const prod = (p) => PROD + (p === '/' ? '/' : p);

function linker(from) {
  const depth = from.split('/').filter(Boolean).length;
  const up = '../'.repeat(depth);
  return (target) => {
    if (target.startsWith('/assets/')) return (up || './') + target.slice(1);
    const [p, hash] = target.split('#');
    if (p && !byPath.has(p)) throw new Error(`${from} links to unknown page ${p}`);
    const tail = hash ? '#' + hash : '';
    if (p === from) return tail || './';
    return ((up + (p === '/' ? '' : p.slice(1) + '/')) || './') + tail;
  };
}

const NAV = [['Engineering', '/engineering'], ['Solutions', '/solutions'], ['How it works', '/how-it-works'], ['Integrations', '/integrations'], ['Pricing', '/pricing']];
const FOOTER = [
  ['Product', [['WhatsApp Chatbot', '/whatsapp-chatbot'], ['WhatsApp Marketing', '/whatsapp-marketing'], ['WhatsApp Calling', '/whatsapp-calling'], ['Pricing', '/pricing']]],
  ['Explore', [['Engineering', '/engineering'], ['Solutions', '/solutions'], ['How it works', '/how-it-works'], ['Integrations', '/integrations'], ['Zendesk', '/integrations/zendesk']]],
  ['Industries', [['Financial services', '/financial-services'], ['Healthcare', '/healthcare'], ['Retail', '/retail'], ['Travel', '/travel']]],
  ['Compare', [['vs Zendesk', '/vs-zendesk'], ['vs Respond.io', '/vs-respond-io'], ['vs WATI', '/vs-wati'], ['vs Interakt', '/vs-interakt'], ['All comparisons', '/compare']]],
];

function schema(p) {
  const url = prod(p.path);
  const org = { '@id': PROD + '/#organization' };
  const graph = [{
    '@type': 'Organization', '@id': org['@id'], name: 'Support.Monster', url: PROD + '/',
    logo: PROD + '/images/brand/logo-horizontal.png',
    description: 'Managed AI customer support operations: engineers who integrate, tune and maintain AI across WhatsApp, voice, telephony and existing helpdesks.',
    parentOrganization: { '@type': 'Organization', name: 'Bykea' },
  }];
  if (p.path === '/') graph.push({ '@type': 'WebSite', '@id': PROD + '/#website', url: PROD + '/', name: 'Support.Monster', publisher: org });
  const web = { '@type': p.collection ? 'CollectionPage' : 'WebPage', '@id': url + '#webpage', url, name: p.name, inLanguage: 'en', dateModified: UPDATED, publisher: org };
  if (p.service) {
    web.about = { '@id': url + '#service' };
    graph.push({ '@type': 'Service', '@id': url + '#service', name: p.service, serviceType: 'Managed AI customer support', description: p.desc, url, provider: org, ...(p.offers ? { offers: p.offers } : {}) });
  }
  if (p.crumbs) {
    web.breadcrumb = { '@id': url + '#breadcrumb' };
    const trail = [['Home', '/'], ...p.crumbs.slice(0, -1), [p.crumbs[p.crumbs.length - 1][0], p.path]];
    graph.push({ '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: trail.map(([name, t], i) => ({ '@type': 'ListItem', position: i + 1, name, item: prod(t) })) });
  }
  graph.push(web);
  graph.push({ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 1).replace(/</g, '\\u003c');
}

function crumbs(p) {
  if (!p.crumbs) return '';
  const items = [['Home', '/'], ...p.crumbs].map(([n, t], i, all) => (i === all.length - 1 ? `<li aria-current="page">${n}</li>` : `<li><a href="{{${t}}}">${n}</a></li>`));
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.join('')}</ol></nav>`;
}

const faq = (p) => `
  <section class="wrap sec narrow" id="faq" aria-labelledby="faq-h">
    <h2 id="faq-h">${p.faqTitle || 'Common questions'}</h2>
    <div class="faq">
${p.faq.map(([q, a], i) => `      <details${i ? '' : ' open'}><summary><h3>${q}</h3></summary><p>${a}</p></details>`).join('\n')}
    </div>${p.sources ? `\n    <p class="sources">${p.sources}</p>` : ''}
  </section>
`;

const cta = (p) => `
  <section class="sec plan-band" id="book" aria-labelledby="plan">
    <div class="wrap cta">
      <div><h2 id="plan">${p.cta[0]}</h2><p class="intro">${p.cta[1]}</p></div>
      <div><a class="btn btn-primary" href="${BOOK}" data-book data-cta="final">Choose a time</a>
        <p class="sub-action">Prefer the phone? <a href="${PROD}/#call-back" data-track="callback_open" data-cta="final">Request a callback</a></p></div>
    </div>
  </section>
`;

const hero = (p) => `
  <section class="hero" aria-labelledby="h1">
    <div class="wrap${p.aside ? ' hero-grid' : ''}">
      <div>
        ${crumbs(p)}
        <h1 id="h1"${p.aside ? '' : ' class="h1-wide"'}>${p.h1}</h1>
        <p class="lead">${p.lead}</p>
        <div class="actions">
          <a class="btn btn-primary" href="${BOOK}" data-book data-cta="hero">Book a 30-minute deployment review</a>
          <a class="btn btn-ghost" href="${PROD}/#live-demo" data-track="start_live_ai_demo" data-cta="hero">Talk to the live AI agent</a>
        </div>
      </div>${p.aside ? '\n      ' + p.aside : ''}
    </div>
  </section>
`;

function render(p) {
  const link = linker(p.path);
  const nav = NAV.map(([n, t]) => `<a href="{{${t}}}"${t === p.path ? ' aria-current="page"' : ''}>${n}</a>`).join('\n      ');
  const image = `${HOST}/assets/${p.og || 'og-site.png'}`;
  const main = p.raw || hero(p) + p.body + faq(p) + cta(p);
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${prod(p.path)}">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
<meta name="theme-color" content="#820076">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Support.Monster">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(p.name)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${prod(p.path)}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.ogAlt || 'AI customer support, run by our engineers. Support.Monster by Bykea.')}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{{/assets/favicon-32.png}}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="{{/assets/apple-touch-icon.png}}">
<link rel="preload" href="{{/assets/plus-jakarta-sans-latin.woff2}}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{{/assets/page.css}}">
<!-- Set data-gtm-id to the real container (GTM-XXXXXXX) at launch. Empty = events queue in dataLayer only. -->
<script src="{{/assets/tracking.js}}" defer data-gtm-id=""></script>
<script src="{{/assets/page.js}}" defer></script>
<script type="application/ld+json">
${schema(p)}
</script>
</head>
<body data-page-category="${p.category}" data-solution="${p.solution}">
<a class="skip" href="#main">Skip to content</a>
<p class="notice">Case study build. Not the official Support.Monster website.</p>

<header class="site-header">
  <div class="wrap bar">
    <a class="logo" href="{{/}}"><img src="{{/assets/logo.webp}}" alt="Support.Monster by Bykea" width="248" height="32"></a>
    <nav class="nav-wide" aria-label="Main">
      ${nav}
      <a class="btn btn-primary btn-sm" href="${BOOK}" data-book data-cta="header">Book a call</a>
    </nav>
    <details class="nav-small">
      <summary>Menu</summary>
      <nav aria-label="Main, mobile">
      ${nav}
      <a href="${BOOK}" data-book data-cta="header_mobile">Book a call</a>
      </nav>
    </details>
  </div>
</header>

<main id="main">
<article>
${main}
</article>
</main>

<footer class="site-footer">
  <div class="wrap">
    <div class="f-grid">
      <div><a href="{{/}}"><img src="{{/assets/logo.webp}}" alt="Support.Monster by Bykea" width="248" height="32" loading="lazy"></a><p>Engineers who run your customer support on AI, across every channel your customers use.</p></div>
${FOOTER.map(([t, l]) => `      <nav aria-label="${t}"><h2>${t}</h2>${l.map(([n, u]) => `<a href="{{${u}}}">${n}</a>`).join('')}</nav>`).join('\n')}
    </div>
    <div class="f-end"><p>Case study build for Support.Monster. Not the official website.</p><p><a href="${PROD}/privacy">Privacy Policy</a> <a href="${PROD}/terms">Terms &amp; Conditions</a> <a href="${PROD}/data-deletion">Data Deletion</a></p></div>
  </div>
</footer>

<div class="sticky" id="sticky"><a class="btn btn-primary" href="${BOOK}" data-book data-cta="sticky_mobile">Book a 30-minute review</a></div>

<dialog id="booking" aria-labelledby="booking-h">
  <div class="d-head"><h2 id="booking-h">Book your deployment review</h2><button type="button" id="booking-close">Close</button></div>
  <div id="booking-frame"></div>
  <p>Calendar not loading? <a href="${BOOK}" target="_blank" rel="noopener">Open it in a new tab</a></p>
</dialog>
</body>
</html>
`;
  return html.replace(/\{\{([^}]+)\}\}/g, (m, t) => link(t));
}

for (const p of pages) {
  for (const k of ['title', 'desc', 'name', 'category', 'solution', 'faq']) if (!p[k]) throw new Error(`${p.path} is missing ${k}`);
  const dir = path.join(__dirname, p.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), render(p));
}

fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<!-- Production URLs. At launch, merge these with the existing support.monster sitemap. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url>\n    <loc>${prod(p.path)}</loc>\n    <lastmod>${UPDATED}</lastmod>\n  </url>`).join('\n')}
</urlset>
`);
console.log(`Built ${pages.length} pages`);
