// Counts refer to one compatible revision. All calculations stay in this page.
(() => {
  const tool = document.getElementById('metal-set-tool');
  if (!tool) return;
  const pans = tool.querySelector('#metal-bodies');
  const lids = tool.querySelector('#metal-lids');
  const inserts = tool.querySelector('#metal-inserts');
  const total = tool.querySelector('#metal-spend');
  const output = tool.querySelector('output');
  const summary = tool.querySelector('[data-metal-summary]');
  const remainder = tool.querySelector('[data-metal-spares]');
  const price = tool.querySelector('[data-metal-price]');
  const number = new Intl.NumberFormat('en-US');
  const dollars = new Intl.NumberFormat('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 5});
  const count = (field) => {
    const raw = field.value.trim();
    if (!/^(?:[0-9]{1,9}|[0-9]{1,3}(?:,[0-9]{3}){1,2})$/.test(raw)) return NaN;
    return Number(raw.replaceAll(',', ''));
  };
  function update() {
    const parts = [count(pans), count(lids)];
    if (inserts.value.trim()) parts.push(count(inserts));
    const charge = total.value.trim();
    const validCharge = !charge || /^(?:[0-9]{1,9}|[0-9]{1,3}(?:,[0-9]{3}){1,2})(?:\.[0-9]{1,2})?$/.test(charge);
    summary.textContent = remainder.textContent = price.textContent = '';
    if (!parts.every(Number.isFinite)) {
      summary.textContent = 'Enter whole counts from 0 to 999,999,999. Leave inserts blank only if none are required.';
      return;
    }
    const sets = Math.min(...parts);
    summary.textContent = number.format(sets) + (sets === 1 ? ' complete set' : ' complete sets');
    const names = [['body', 'bodies'], ['lid', 'lids'], ['insert', 'inserts']];
    const spares = parts.map((part, index) => {
      const extra = part - sets;
      return extra ? number.format(extra) + ' ' + names[index][extra === 1 ? 0 : 1] : '';
    }).filter(Boolean);
    remainder.textContent = spares.length ? 'Unmatched parts remaining — ' + spares.join(', ') + '.' : 'No unmatched parts.';
    if (!validCharge) {
      price.textContent = 'Enter a nonnegative USD amount with up to two decimal places, or leave it blank.';
    } else if (!sets) {
      price.textContent = 'No cost per set until at least one complete set is available.';
    } else if (charge) {
      const unit = Number(charge.replaceAll(',', '')) / sets;
      const amount = unit > 0 && unit < 0.00001 ? 'Less than US$0.00001' : 'US$' + dollars.format(unit);
      price.textContent = amount + ' per usable set for this purchase.';
    }
  }
  for (const button of tool.querySelectorAll('[data-metal-example]')) {
    button.addEventListener('click', () => {
      const tin = button.dataset.metalExample === 'tin';
      pans.value = tin ? '500' : '2500';
      lids.value = tin ? '500' : '2500';
      inserts.value = tin ? '480' : '';
      total.value = '';
      update();
    });
  }
  tool.addEventListener('input', update);
  window.addEventListener('pageshow', update);
  output.setAttribute('aria-live', 'polite');
  tool.hidden = false;
  update();
})();
