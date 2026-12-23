// Render the same reference data in every catalogue and product view.
// Amounts are USD cents. "at" is one example order, not a new MOQ.
// Each step starts at the stated quantity and runs up to the next valid lot.
const fs = require('node:fs');
const path = require('node:path');
const prices = require('./wholesale-prices.json');
const qty = n => n.toLocaleString('en-US');
const usd = n => 'US$' + (n / 100).toFixed(2);
const positive = n => Number.isSafeInteger(n) && n > 0;
const terms = 'Freight and customization are extra. Our final quotation confirms the price.';
const foil = prices['n214-166'];

function cartonPrices() {
  const size = 2500;
  if (foil.steps[0][0] !== size || foil.steps.some(([n]) => n % size)) {
    throw new Error('Verify pan pricing against full cartons.');
  }
  const lines = foil.steps.map(([n, c], i) => {
    const next = foil.steps[i+1];
    const range = next ? n/size + '–' + (next[0]/size-1) : n/size + '+';
    return '<span><strong>' + usd(c) + ' / set</strong> for ' + range +
      ' cartons (' + usd(c*size).replace(/\.00$/, '') + ' per carton)</span>';
  });
  return '<div class="pan-prices"><dt>Wholesale reference</dt><dd>' +
    lines.join('') + '<small>' + terms + '</small></dd></div>';
}

function card(key, metal) {
  const row = prices[key];
  if (!row) {
    if (!/^(tin-(150x60x65|145x110x55|185x105x65|120x120x95)mm|clasp-tins|gift-tins|nx-309|nx-310)$/.test(key)) {
      throw new Error('Missing wholesale reference for ' + key);
    }
    return '<div class="sku-price"><strong>Price on request</strong></div>';
  }
  const unit = row.unit || 'set';
  const lot = row.lot || 1;
  let amount, caption;
  if (row.steps) {
    const steps = row.steps;
    const table = steps.map(([min, cents], i) => {
      const next = steps[i+1];
      if (!positive(min) || !positive(cents) || min % lot ||
          (next && (next[0] <= min || next[1] >= cents))) throw new Error('Invalid tier for ' + key);
      const range = !next ? qty(min) + '+' :
        next[0]-lot === min ? qty(min) : qty(min) + '–' + qty(next[0]-lot);
      return '<tr><td>' + range + '</td><td>' + usd(cents) + '</td></tr>';
    });
    amount = usd(steps.at(-1)[1]) + '–' + (steps[0][1]/100).toFixed(2);
    const lots = lot > 1 ? '<small>Prices apply in multiples of ' + qty(lot) +
      ' sets. Ask for a quote for other quantities.</small>' : '';
    const condition = lot > 1 ? qty(lot) + '-set lots' : qty(steps[0][0]) + '+ sets';
    caption = '<details><summary>' + condition + ' · Price tiers</summary>' +
      '<table><thead><tr><th scope="col">Sets</th><th scope="col">Per set</th></tr></thead>' +
      '<tbody>' + table.join('') + '</tbody></table>' + lots + '</details>';
  } else {
    if (!positive(row.cents) || !positive(row.at)) throw new Error('Invalid reference for ' + key);
    amount = usd(row.cents);
    caption = '<span>At ' + qty(row.at) + (unit === 'dish' ? ' dishes' : ' sets') +
      (row.basis === 'EXW' ? ' · Prior EXW price' : '') + '</span>';
  }
  const note = metal ? '<small>Reference prices. ' + terms + '</small>' : '';
  return '<div class="sku-price"><strong>' + amount + '</strong> <span class="price-unit">/ ' +
    unit + '</span>' + caption + note + '</div>';
}

module.exports = root => {
  const pages = ['products', 'wholesale-tiramisu-boxes', 'transparent-plastic-dessert-boxes',
                 'glass-baking-dishes', 'metal-tiramisu-boxes', 'mini-aluminum-loaf-pans-with-lids'];
  for (const page of pages) {
    const file = path.join(root, page + '.html');
    const html = fs.readFileSync(file, 'utf8');
    const keys = new Set();
    const result = html.replace(/<!-- price:([\w-]+) -->[\s\S]*?<!-- \/price -->/g, (_, key) => {
      if (keys.has(key)) throw new Error('Repeated reference in ' + page + ': ' + key);
      keys.add(key);
      const block = key === 'pan-cartons' ? cartonPrices() : card(key, page === 'metal-tiramisu-boxes');
      return '<!-- price:' + key + ' -->' + block + '<!-- /price -->';
    });
    const cards = html.match(/<article class="wholesale-product"/g) || [];
    if (keys.size !== (page === pages.at(-1) ? 1 : cards.length) ||
        (page === 'products' && Object.keys(prices).some(k => !keys.has(k)))) {
      throw new Error('Check price markers in ' + page);
    }
    if (html !== result) fs.writeFileSync(file, result);
  }
};
