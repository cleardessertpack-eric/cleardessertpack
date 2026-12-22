(() => {
  const el = id => document.getElementById('tin-' + id);
  const tool = el('tool');
  if (!tool) return;
  const counts = ['a', 'b', 'plain-min', 'plain-step', 'split-min', 'split-step', 'sleeve-min', 'sleeve-step'].map(el);
  const totals = ['plain-spend', 'split-spend'].map(el);
  const fmt = n => n.toLocaleString('en-US');
  const count = (n, noun) => fmt(n) + ' ' + noun + (n === 1 ? '' : 's');
  const order = (needed, min, step) => needed === 0 ? 0 : Math.ceil(Math.max(needed, min) / step) * step;
  const quantity = /^(?:\d{1,9}|\d{1,3}(?:,\d{3}){1,2})$/;
  const dollars = /^(?:\d{1,9}|\d{1,3}(?:,\d{3}){1,2})(?:\.\d{1,2})?$/;
  function read(field, pattern, lower) {
    const raw = field.value.trim();
    const n = Number(raw.replace(/,/g, ''));
    const valid = pattern.test(raw) && n >= lower;
    field.setAttribute('aria-invalid', String(Boolean(raw) && !valid));
    return valid ? n : null;
  }
  function cost(sum, demand) {
    const value = sum / demand;
    return value > 0 && value < 0.0001 ? 'less than US$0.0001' :
      'US$' + value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 });
  }
  function update() {
    const values = counts.map((input, i) => read(input, quantity, i < 2 ? 0 : 1));
    const spend = totals.map(input => read(input, dollars, 0));
    const [a, b, plainMin, plainStep, splitMin, splitStep, sleeveMin, sleeveStep] = values;
    const summary = el('summary');
    for (const id of ['plain', 'split', 'sleeves', 'cost']) el(id).textContent = '';
    if (a === 0 && b === 0) {
      summary.textContent = 'No gifts needed. Order no tins or sleeves.';
      return;
    }
    if (values.includes(null)) {
      summary.textContent = counts.some(input => input.getAttribute('aria-invalid') === 'true')
        ? 'Use whole numbers up to 999,999,999. Only gift quantities can be zero.'
        : 'Enter the gift quantities, minimums and order multiples.';
      return;
    }
    const need = a + b;
    const shared = order(need, plainMin, plainStep);
    const splitA = order(a, splitMin, splitStep), splitB = order(b, splitMin, splitStep);
    const sleeveA = order(a, sleeveMin, sleeveStep), sleeveB = order(b, sleeveMin, sleeveStep);
    const parts = (x, y, noun) => count(x + y, noun) + ' (' + fmt(x) + ' A + ' + fmt(y) + ' B). ' +
      (x === a && y === b ? 'None left over.' : 'Left over — ' + fmt(x - a) + ' A and ' + fmt(y - b) + ' B.');
    summary.textContent = count(need, 'gift') + ' required';
    el('plain').textContent = 'Same tin · ' + count(shared, 'set') + ' to order. ' + fmt(shared - need) + ' left over.';
    el('split').textContent = 'Different tins · ' + parts(splitA, splitB, 'set');
    el('sleeves').textContent = 'Sleeves for either option · ' + parts(sleeveA, sleeveB, 'sleeve');
    if (totals.some(input => input.getAttribute('aria-invalid') === 'true')) {
      el('cost').textContent = 'Use USD totals from 0 to 999,999,999.99 with up to two decimal places.';
    } else if (spend.some(n => n !== null)) {
      const rates = [];
      if (spend[0] !== null) rates.push('Same tin ' + cost(spend[0], need));
      if (spend[1] !== null) rates.push('Different tins ' + cost(spend[1], need));
      el('cost').textContent = 'First order cost per gift required · ' + rates.join(' · ');
    }
  }
  function load(values) {
    counts.forEach((input, i) => { input.value = values[i] ?? ''; });
    totals.forEach(input => { input.value = ''; });
    update();
  }
  el('example').addEventListener('click', () => load([800, 200, 1000, 100, 500, 100, 100, 100]));
  el('reset').addEventListener('click', () => {
    load([]);
    counts[0].focus();
  });
  tool.addEventListener('input', update);
  window.addEventListener('pageshow', update);
  update();
  tool.hidden = false;
})();
