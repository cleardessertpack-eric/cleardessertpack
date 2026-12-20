// Keep adding cards to resources.html in source. Run after the shared header/footer sync.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const {pageSize, pathFor, range, pager} = require('../assets/js/resources.js');
const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const write = (file, text) => fs.writeFileSync(path.join(root, file), text);
const origin = 'https://www.cleardessertpack.com';
const source = read('resources.html');
const gridStart = source.indexOf('<div class="resource-grid"');
const gridEnd = source.indexOf('<div class="resource-empty"', gridStart);
if (gridStart < 0 || gridEnd < 0) throw new Error('Resources grid missing');
const grid = source.slice(gridStart, gridEnd);
const getCards = s => s.match(/<article class="resource-card"[^>]*>[\s\S]*?<\/article>/g) || [];
const cards = getCards(grid);
// A second local build starts with the previous output. Recover its remaining cards.
const previousPages = Number(grid.match(/data-pages="(\d+)"/)?.[1] || 1);
for (let i = 2; i <= previousPages; i++) cards.push(...getCards(read('resources/page/' + i + '.html')));
const clean = s => s.replaceAll('&amp;', '&').replaceAll('&#39;', "'").replaceAll('&quot;', '"');
const seen = new Set();
const entries = cards.map(html => {
  const [,url,name] = html.match(/<h2><a href="(\/[^"]+)">([^<]+)<\/a>/) || [];
  const date = Date.parse(html.match(/data-published="([^"]+)"/)?.[1]);
  if (!url || seen.has(url) || !Number.isFinite(date)) throw new Error('Invalid or duplicate resource ' + url);
  seen.add(url);
  return {html, date, name: clean(name), url: origin + url};
}).sort((a,b) => b.date - a.date);
const total = entries.length;
if (!total) throw new Error('No resources found');
const pages = Math.ceil(total / pageSize);
const index = JSON.stringify(entries.map(e => e.html));
const version = createHash('sha256').update(index).digest('hex').slice(0,12);
write('assets/js/resource-cards.json', index);
fs.mkdirSync(path.join(root, 'resources/page'), {recursive:true});
const schema = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
for (let n = 1; n <= pages; n++) {
  const list = entries.slice((n-1)*pageSize, n*pageSize);
  const url = origin + pathFor(n);
  const suffix = n === 1 ? '' : ' – Page ' + n;
  const markup = '<div class="resource-grid" data-pages="' + pages + '" data-index="/assets/js/resource-cards.json?v=' + version + '">'
    + list.map(e => e.html).join('\n') + '</div>\n    '
    + '<nav class="resource-pagination" aria-label="Resource pages"' + (pages < 2 ? ' hidden' : '') + '>'
    + pager(n,total) + '</nav>\n    ';
  let html = source.slice(0,gridStart) + markup + source.slice(gridEnd);
  html = html.replace(/(<span id="resource-count"[^>]*>)[^<]*/, (_,start) => start + range(n,total))
    .replace(schema, (tag, json) => {
      const data = JSON.parse(json);
      if (data['@type'] === 'CollectionPage') {
        data.name += suffix;
        data.url = url;
        data.mainEntity.itemListElement = list.map((item,i) => ({
          '@type':'ListItem', position:i+1, name:item.name, url:item.url
        }));
      } else if (data['@type'] === 'BreadcrumbList' && n > 1) {
        data.itemListElement.push({'@type':'ListItem',position:3,name:'Page '+n,item:url});
      } else return tag;
      return '<script type="application/ld+json">' + JSON.stringify(data,null,2).replaceAll('<','\\u003c') + '</script>';
    });
  if (n > 1) {
    html = html.replace(/(<title>|<meta (?:property="og:title"|name="twitter:title") content=")([^"<]+)/g,
      (_, start, title) => start + title + suffix)
      .replaceAll('"' + origin + '/resources">', '"' + url + '">')
      .replace('<span aria-current="page">Resources</span>',
        '<a href="/resources">Resources</a><span aria-hidden="true">/</span><span aria-current="page">Page ' + n + '</span>')
      .replace('href="/resources" class="cdp-active" aria-current="page"', 'href="/resources" class="cdp-active" aria-current="true"');
  }
  write(pathFor(n).slice(1) + '.html', html);
}
for (let i = pages+1; i <= previousPages; i++) fs.unlinkSync(path.join(root,'resources/page/'+i+'.html'));
const sitemap = read('sitemap.xml').replace(/^ *<url><loc>https:\/\/www\.cleardessertpack\.com\/resources\/page\/\d+<\/loc>.*<\/url>\r?\n/gm, '');
const extra = Array.from({length:pages-1}, (_,i) => '  <url><loc>' + origin + pathFor(i+2) + '</loc></url>\n').join('');
write('sitemap.xml', sitemap.replace('</urlset>',extra + '</urlset>'));
console.log('Resources: ' + total + ' cards across ' + pages + ' pages.');
