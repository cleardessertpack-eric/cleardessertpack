(() => {
  const el = key => document.getElementById('fit-' + key);
  const tool = el('tool');
  if (!tool) return;
  const fields = ['opening-l', 'opening-w', 'base-l', 'base-w', 'portion-l', 'portion-w', 'lid', 'peak'].map(el);
  const mm = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n) / 100 + ' mm';
  function update() {
    // Use integer hundredths of a millimetre so that equality stays exact.
    const values = fields.map(field => {
      const raw = field.value.trim();
      const valid = /^\d{1,4}(?:\.\d{1,2})?$/.test(raw) && Number(raw) > 0;
      field.setAttribute('aria-invalid', String(Boolean(raw) && !valid));
      return valid ? Math.round(Number(raw) * 100) : null;
    });
    const summary = el('summary'), margins = el('margins'), advice = el('advice');
    if (values.includes(null)) {
      summary.textContent = tool.querySelector('[aria-invalid="true"]')
        ? 'Use 0.01 to 9999.99 mm, with up to two decimal places.'
        : 'Enter all eight measurements to compare the gaps.';
      margins.textContent = advice.textContent = '';
      return;
    }
    const [openingL, openingW, baseL, baseW, length, width, lid, peak] = values;
    const limit = (opening, base) => opening === base ? 'opening and base' : opening < base ? 'opening' : 'base';
    const l = Math.min(openingL, baseL) - length;
    const w = Math.min(openingW, baseW) - width;
    const h = lid - peak;
    const least = Math.min(l, w, h);
    margins.textContent = 'Length ' + mm(l) + ' at the ' + limit(openingL, baseL) +
      ' · Width ' + mm(w) + ' at the ' + limit(openingW, baseW) + ' · Headroom ' + mm(h);
    if (least < 0) {
      summary.textContent = 'The measured outline exceeds the available space.';
      advice.textContent = 'A negative value shows the shortfall. Check the board and slice separately at the limiting point. Recheck any topping above the lid line.';
    } else if (least === 0) {
      summary.textContent = 'At least one gap is zero.';
      advice.textContent = 'There is no allowance for variation at that point. Try a smaller portion or a larger sample before ordering.';
    } else {
      summary.textContent = 'All three gaps are positive.';
      advice.textContent = 'Check the corners, removal and closed lid on a real sample. Length and width gaps are totals across both sides.';
    }
  }
  el('example').addEventListener('click', () => {
    const example = [128, 52, 122, 48, 120, 50, 44, 42];
    fields.forEach((field, index) => { field.value = example[index]; });
    update();
  });
  el('reset').addEventListener('click', () => {
    fields.forEach(field => { field.value = ''; });
    update();
    fields[0].focus();
  });
  tool.addEventListener('input', update);
  window.addEventListener('pageshow', update);
  update();
  tool.hidden = false;
})();
