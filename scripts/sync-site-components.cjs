/* Edit partials and site-components.css/js to update every public page. */
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const templates = Object.fromEntries(['site-header', 'site-footer', 'inquiry-form', 'inquiry-form-compact', 'inquiry-form-contact'].map(name => [name, read(`partials/${name}.html`).trim()]));
const pages = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
// These articles use one compact quotation action, with context passed to Contact.
const compactArticleRoutes = new Set(["/cake-slice-containers-for-tiramisu", "/tamper-evident-labels-for-dessert-boxes", "/mini-loaf-pan-lid-compatibility", "/cake-box-size-for-cake-boards", "/wedding-tiramisu-bowl-portions", "/oval-glass-dish-replacement-lid", "/tiramisu-container-size-guide", "/tiramisu-container-wholesale-buying-guide", "/glass-vs-plastic-tiramisu-containers", "/tiramisu-containers-refrigerated-display", "/tiramisu-container-lid-not-closing", "/stacking-filled-tiramisu-containers", "/tiramisu-containers-for-delivery", "/tiramisu-container-cost-per-set", "/filling-tiramisu-containers-clean-layers", "/tiramisu-containers-250g-500g", "/single-serve-vs-family-tiramisu-containers", "/storing-empty-tiramisu-containers", "/tiramisu-container-inventory-reorder", "/tiramisu-packaging-distributor-starter-range"]);
const activeSection = route => {
  if (/^\/metal-tiramisu-box-\d+x\d+x\d+mm$/.test(route)) return '/products';
  if (['/clear-dessert-box-sizes', '/packaging-kits', '/wholesale-tiramisu-boxes', '/transparent-plastic-dessert-boxes', '/glass-baking-dishes', '/metal-tiramisu-boxes', '/mini-aluminum-loaf-pans-with-lids'].includes(route)) return '/products';
  if (route === '/applications') return '/factory';
  if (compactArticleRoutes.has(route) || route.startsWith('/how-to-') || ['/tiramisu-container-size-guide', '/tiramisu-container-wholesale-buying-guide'].includes(route) || route === '/custom-dessert-packaging-guide' || route === '/eco-friendly-dessert-containers-bulk') return '/resources';
  return route;
};
function replaceComponent(html, name, legacy, replacement) {
  const marked = new RegExp(`<!-- shared:${name}:start -->[\\s\\S]*?<!-- shared:${name}:end -->`);
  const pattern = marked.test(html) ? marked : legacy;
  if (!pattern.test(html)) throw new Error(`Missing ${name}`);
  return html.replace(pattern, `<!-- shared:${name}:start -->\n${replacement}\n<!-- shared:${name}:end -->`);
}
let forms = 0;
for (const route of pages) {
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  let html = read(file);
  const form = html.match(/<form\b[^>]*\bdata-inquiry-form[^>]*>[\s\S]*?<\/form>/);
  const formId = form ? (form[0].match(/\bid="([^"]+)"/)?.[1] || 'quoteForm') : null;
  if (form && !html.includes('data-guide-layout="reader"')) {
    let markup = templates[route === '/' ? 'inquiry-form-compact' : route === '/contact' ? 'inquiry-form-contact' : 'inquiry-form'].replaceAll('{{FORM_ID}}', formId);
    // Keep the branding page's set and dish options in the shared form shell.
    if (route === '/custom-branding') {
      const quantity = /<select\b[^>]*\bname="quantity"[^>]*>[\s\S]*?<\/select>/;
      const choices = form[0].match(quantity)?.[0];
      if (!choices || !quantity.test(markup)) throw new Error('Missing branding quantity field');
      markup = markup.replace(quantity, () => choices);
    }
    html = replaceComponent(html, 'inquiry-form', /<form\b[^>]*\bdata-inquiry-form[^>]*>[\s\S]*?<\/form>/, markup);
    forms++;
  }
  const quoteHref = html.includes('<main class="cdp-article"') || compactArticleRoutes.has(route) ? '#quoteForm' : formId ? `#${formId}` : '/contact#contact-inquiry-form';
  const metalQuote = html.match(/<a\b[^>]*\bdata-metal-quote\b[^>]*\bhref="(\/contact\?product=[^"]+#contact-inquiry-form)"/)?.[1];
  const headerQuote = route === '/metal-tiramisu-boxes'
    ? '/contact?product=Metal%20tiramisu%20boxes#contact-inquiry-form'
    : metalQuote || quoteHref;
  let header = templates['site-header'].replaceAll('{{QUOTE_HREF}}', headerQuote);
  // The homepage has its own payment terms. Keep all navigation shared.
  if (route === '/') {
    const notice = /<div class="cdp-topbar cdp-payment-notice">[\s\S]*?<\/div>/;
    const homeNotice = html.match(notice)?.[0];
    if (homeNotice) header = header.replace(notice, () => homeNotice);
  }
  header = header.replace(`<a href="${activeSection(route)}">`, `<a href="${activeSection(route)}" class="cdp-active" aria-current="${route === activeSection(route) ? 'page' : 'true'}">`);
  html = replaceComponent(html, 'site-header', /<div class="topbar">[\s\S]*?<\/header>/, header);
  html = replaceComponent(html, 'site-footer', /<footer\b[\s\S]*?<\/footer>/, templates['site-footer']);
  // A legacy empty grid child pushed the size-page form into the wrong column.
  html = html.replace(/<div id="inquiry-form-anchor" style="padding-top: 10px;"><\/div>\s*/, '');
  if (file === 'clear-dessert-box-sizes.html') {
    html = html.replace('<input type="hidden" name="item_no"', '<span id="inquiry-form-anchor" class="cdp-inquiry-anchor"></span>\n          <input type="hidden" name="item_no"');
  }
  if (!html.includes('href="/assets/css/site-components.css"')) html = html.replace('</head>', '  <link rel="stylesheet" href="/assets/css/site-components.css" />\n</head>');
  if (!html.includes('src="/assets/js/site-components.js"')) html = html.replace('</body>', '  <script src="/assets/js/site-components.js" defer></script>\n</body>');
  // Load the interior theme last so page-specific layouts keep their own structure.
  if (route !== '/' && !html.includes('href="/assets/css/inner-pages.css"')) {
    html = html.replace('</head>', '  <link rel="stylesheet" href="/assets/css/inner-pages.css" />\n</head>');
  }
  if (html.includes('{{')) throw new Error(`Unresolved placeholder in ${file}`);
  fs.writeFileSync(path.join(root, file), html);
}
console.log(`Shared header/footer: ${pages.length} pages; homepage inquiry form: ${forms} pages.`);
