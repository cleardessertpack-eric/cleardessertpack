// Trays and lids ordered separately, with one possible freight charge.
(() => {
  const panel = document.getElementById('separate-case-orders');
  if (!panel) return;
  const node = key => panel.querySelector('#case-' + key);
  const quantities = ['target', 'trays', 'lids'].map(node);
  const costs = ['tray-price', 'lid-price', 'freight'].map(node);
  const fields = [...quantities, ...costs];
  const fmt = n => n.toLocaleString('en-US');
  const usd = cents => 'US$' + fmt(cents / 100n) + '.' + String(cents % 100n).padStart(2, '0');
  const quantity = input => {
    const raw = input.value.trim();
    const n = /^(?:\d{1,9}|\d{1,3}(?:,\d{3}){1,2})$/.test(raw) ? Number(raw.replaceAll(',', '')) : 0;
    input.setAttribute('aria-invalid', String(Boolean(raw) && !n));
    return n;
  };
  const amount = input => {
    const raw = input.value.trim();
    const valid = /^(?:\d{1,9}|\d{1,3}(?:,\d{3}){1,2})(?:\.\d{1,2})?$/.test(raw);
    input.setAttribute('aria-invalid', String(Boolean(raw) && !valid));
    if (!valid) return null;
    const [whole, fraction = ''] = raw.replaceAll(',', '').split('.');
    return BigInt(whole + fraction.padEnd(2, '0'));
  };
  const count = (n, noun) => fmt(n) + ' ' + noun + (n === 1 ? '' : 's');
  function update() {
    const [target, trays, lids] = quantities.map(quantity);
    const [trayCost, lidCost, freight] = costs.map(amount);
    const total = node('total');
    total.textContent = node('order').textContent = node('spares').textContent = '';
    if (!target || !trays || !lids) {
      node('sets').textContent = 'Enter whole numbers from 1 to 999,999,999 for the target and both case counts.';
      return;
    }
    const a = Math.ceil(target / trays);
    const b = Math.ceil(target / lids);
    const t = a * trays;
    const l = b * lids;
    const sets = Math.min(t, l);
    node('sets').textContent = count(sets, 'complete set') + (sets === target ? ' · target met' : ' · ' + fmt(sets - target) + ' above target');
    node('order').textContent = count(a, 'tray case') + ' (' + count(t, 'tray') + ') + ' + count(b, 'lid case') + ' (' + count(l, 'lid') + ').';
    node('spares').textContent = t === l ? 'No unmatched parts.' : 'Unmatched parts remaining — ' + count(Math.abs(t - l), t > l ? 'tray' : 'lid') + '.';
    if (!costs.some(input => input.value.trim())) return;
    if (costs.some(input => input.getAttribute('aria-invalid') === 'true')) {
      total.textContent = 'Use USD amounts from 0 to 999,999,999.99 with up to two decimal places.';
      return;
    }
    if (trayCost === null || lidCost === null) {
      total.textContent = 'Enter both case prices to calculate a cost per set.';
      return;
    }
    const spend = BigInt(a) * trayCost + BigInt(b) * lidCost + (freight ?? 0n);
    const unit = Number(spend) / (100 * sets);
    const rate = unit > 0 && unit < 0.00001 ? 'less than US$0.00001' : 'US$' + unit.toLocaleString('en-US', {minimumFractionDigits:2,maximumFractionDigits:5});
    total.textContent = usd(spend) + ' total · ' + rate + ' per complete set' + (freight === null ? ' before freight.' : ' including freight.');
  }
  node('example').addEventListener('click', () => {
    quantities.forEach((input, i) => { input.value = ['1000', '120', '80'][i]; });
    update();
  });
  node('reset').addEventListener('click', () => {
    fields.forEach(input => { input.value = ''; });
    update();
    quantities[0].focus();
  });
  const reveal = () => { if (location.hash === '#' + panel.id) panel.open = true; };
  panel.addEventListener('input', update);
  window.addEventListener('hashchange', reveal);
  window.addEventListener('pageshow', update);
  node('tool').hidden = false;
  update();
  reveal();
})();
