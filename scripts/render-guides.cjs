// Run after the site shell is synced, before Resources is split into pages.
// Keep article copy, anchors, citations, SEO fields and dates in their source files.
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const compact = read('partials/inquiry-form-compact.html').trim().replaceAll('{{FORM_ID}}','quoteForm');
const routes = [...read('sitemap.xml').matchAll(/<loc>https:\/\/www\.cleardessertpack\.com(\/[^/<]+)<\/loc>/g)].map(m => m[1]);
const guides = new Map();
for (const route of routes) {
  const file = route.slice(1) + '.html';
  const html = read(file);
  if (!html.includes('<main class="cdp-article"')) continue;
  const title = html.match(/<h1>(.*?)<\/h1>/)[1];
  const photo = html.match(/<figure class="guide-hero-photo">\s*<img [^>]*src="([^"]+)"/)[1];
  const published = html.match(/<time datetime="([^"]+)"/)[1];
  guides.set(route, {route,file,html,title,photo,published});
}
const list = [...guides.values()].sort((a,b) => Date.parse(a.published)-Date.parse(b.published));
const strip = s => s.replace(/<[^>]+>/g,'').replaceAll('&amp;','&');
const attr = s => strip(s).replaceAll('&','&amp;').replaceAll('"','&quot;');
function share(guide) {
  const url = encodeURIComponent('https://www.cleardessertpack.com' + guide.route);
  const media = encodeURIComponent(new URL(guide.photo,'https://www.cleardessertpack.com').href);
  const title = encodeURIComponent(strip(guide.title));
  const links = [
    ['Facebook','https://www.facebook.com/sharer/sharer.php?u='+url,'#1877f2','M22 12a10 10 0 1 0-11.56 9.88v-7H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.19 2.23.19v2.45h-1.25c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.88h-2.33v7A10 10 0 0 0 22 12Z'],
    ['Pinterest','https://www.pinterest.com/pin/create/button/?url='+url+'&amp;media='+media+'&amp;description='+title,'#bd081c','M12 2a10 10 0 0 0-3.65 19.31c-.09-.9-.17-2.25.04-3.22l1.27-5.37s-.33-.65-.33-1.62c0-1.52.88-2.66 1.98-2.66.93 0 1.38.7 1.38 1.53 0 .93-.59 2.34-.9 3.64-.25 1.09.55 1.97 1.62 1.97 1.94 0 3.43-2.05 3.43-5.01 0-2.62-1.88-4.44-4.56-4.44-3.11 0-4.94 2.33-4.94 4.75 0 .94.36 1.95.81 2.5.09.1.1.19.08.31l-.31 1.25c-.05.2-.16.24-.37.14-1.37-.64-2.23-2.64-2.23-4.25 0-3.46 2.52-6.64 7.25-6.64 3.8 0 6.76 2.72 6.76 6.34 0 3.78-2.38 6.82-5.68 6.82-1.11 0-2.15-.58-2.51-1.26l-.68 2.6c-.24.95-.91 2.14-1.36 2.86A10 10 0 1 0 12 2Z'],
    ['WhatsApp','https://api.whatsapp.com/send?text='+title+'%20'+url,'#168854','M12 2a10 10 0 0 0-8.75 14.85L2 22l5.28-1.26A10 10 0 1 0 12 2Zm0 1.8a8.2 8.2 0 1 1-4.46 15.1l-3.06.72.76-3A8.2 8.2 0 0 1 12 3.8Zm-3.6 3c-.4 0-1.7.9-1.7 2.65 0 2.65 3.87 7.1 7.85 7.76 1.34.24 2.86-.63 2.98-1.99.06-.49.02-.64-.32-.8l-2.37-1.15c-.36-.13-.48-.04-.67.22l-.95 1.15c-.19.15-.33.18-.68.01-1.4-.7-2.54-1.7-3.29-3.06-.19-.33-.14-.47.03-.64l.8-1.01c.14-.26.11-.41.02-.63L9.12 7.2c-.13-.34-.31-.4-.72-.4Z']
  ];
  return '<div class="reader-share" role="group" aria-label="Share this guide">Share' +
    links.map(([name,href,color,d]) => `<a href="${href}" target="_blank" rel="noopener noreferrer nofollow" aria-label="Share on ${name}"><svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="${color}"><path fill-rule="evenodd" d="${d}"/></svg></a>`).join('') + '</div>';
}
const author = `<section id="about-lucy" class="reader-author" aria-labelledby="author-title">
  <h2 id="author-title">About the Author</h2>
  <div class="reader-bio"><span class="reader-monogram" aria-hidden="true">L</span>
  <div><h3>Lucy <span class="reader-network"><span aria-hidden="true">in</span> LinkedIn</span></h3>
  <p>Lucy writes Clear Dessert Pack’s buying guides for bakeries, dessert brands and packaging distributors. Her guides cover container sizes, lid fit, sample checks and how to compare wholesale quotes.</p></div></div>
</section>`;
function adjacent(item, direction) {
  if (!item) return '';
  const prev = direction === 'prev';
  return `<a rel="${direction}" href="${item.route}" title="${attr(item.title)}"><span>${prev ? '← Previous post' : 'Next post →'}</span></a>`;
}
for (const [i,guide] of list.entries()) {
  let {html,file,title} = guide;
  if (html.includes('data-guide-layout="reader"')) continue;
  const start = html.indexOf('<header class="guide-header">');
  const end = html.indexOf('</main>', start);
  const main = html.slice(start,end);
  const part = re => {
    const m = main.match(re);
    if (!m) throw new Error(file + ': missing ' + re);
    return m[0];
  };
  const body = part(/<article class="guide-body">[\s\S]*?<\/article>/);
  const intro = part(/<div class="guide-hero-copy">[\s\S]*?<\/div>/);
  const photo = part(/<figure class="guide-hero-photo">[\s\S]*?<\/figure>/);
  const header = part(/<header class="guide-header">[\s\S]*?<\/header>/);
  const dates = [...header.matchAll(/<time [^>]*>.*?<\/time>/g)].map(m=>m[0].replace('>Published ','>'));
  const topic = header.match(/<span class="guide-tag">([^<]+)<\/span>/)[1];
  const contents = [...body.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)]
    .map(([,id,t])=>`<li><a href="#${id}">${t.replace(/^\d+\.\s*/, '')}</a></li>`);
  if (!contents.length) throw new Error(file + ': missing headings');
  const faq = main.match(/<section class="guide-module guide-faq"[\s\S]*?<\/section>/)?.[0] || '';
  if (faq) contents.push('<li><a href="#faq">Frequently asked questions</a></li>');
  const refs = part(/<section class="guide-module guide-references"[\s\S]*?<\/section>/);
  const products = part(/<section class="guide-module guide-products"[\s\S]*?<\/section>/);
  const rfq = part(/<section class="guide-module guide-rfq"[\s\S]*?<\/section>/)
    .replace(/<span id="quoteForm"[^>]*><\/span>/,'');
  const related = part(/<section class="guide-module guide-related"[\s\S]*?<\/section>/)
    .replace(/<article class="guide-card">\s*<div class="guide-card-copy">\s*<h3><a href="([^"]+)">[\s\S]*?<\/a>/g,(match,url)=>{
      const target = guides.get(url);
      if (!target) return match;
      return `<article class="guide-card"><a class="reader-thumb" href="${url}" aria-hidden="true" tabindex="-1"><img src="${target.photo}" alt="" loading="lazy" width="720" height="450" decoding="async"></a><div class="guide-card-copy"><h3><a href="${url}">${target.title}</a>`;
    });
  const form = compact.replace('<div class="cdp-form-grid">',`<input type="hidden" name="application" value="${attr(title)}"><div class="cdp-form-grid">`)
    .replace('Box size, quantity or a product you like','Model or size, quantity and destination');
  const layout = `<div class="reader-grid">
  <div class="reader-column">
    <header class="guide-header">
      <h1>${title}</h1>
      <div class="reader-meta">${dates.join(' <span>·</span> ')} <span>/</span> <span>By <a href="#about-lucy">Lucy</a></span> <span class="guide-tag">${topic}</span></div>
      ${share(guide)}
    </header>
    ${intro}
    <nav class="reader-toc" aria-label="Table of contents"><details open><summary>Table of Contents</summary><ol>${contents.join('')}</ol></details></nav>
    ${photo}
    ${body}
    ${faq.replaceAll('<details>','<details open>')}
    ${refs}
    ${products}
    ${rfq}
  </div>
  <aside class="reader-enquiry" aria-labelledby="reader-quote-title"><h2 id="reader-quote-title">Get a packaging quote</h2>
    ${form}
  </aside>
  <div class="reader-end">
    ${author}
    <nav aria-label="More articles" class="reader-adjacent">${adjacent(list[i-1],'prev')}${adjacent(list[i+1],'next')}</nav>
    ${related}
  </div>
</div></div>`;
  html = (html.slice(0,start) + layout + html.slice(end))
    .replace('<main class="cdp-article"', '<main class="cdp-article" data-guide-layout="reader"')
    .replace('</head>', '  <link rel="stylesheet" href="/assets/css/guide-reader.css">\n</head>');
  fs.writeFileSync(path.join(root,file),html);
}
console.log('Reader layout: ' + list.length + ' guides.');
