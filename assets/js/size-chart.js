document.addEventListener('DOMContentLoaded', () => {
  const input = document.querySelector('[data-size-search]');
  const rows = [...document.querySelectorAll('[data-size-row]')];
  const count = document.querySelector('[data-size-count]');
  const empty = document.querySelector('[data-size-empty]');
  const reset = document.querySelector('[data-size-reset]');
  if (!input || !rows.length) return;

  // Treat SSM 028, SSM-028 and SSM028 alike, and allow 550ml or 13x8.5x6.2.
  const tokens = value => value.toLowerCase()
    .replace(/\b(ssm|sm|hk|e)[\s–‑-]*(?=\d)/g, '$1')
    .replace(/(\d)\s*[×x*]\s*(?=\d)/g, '$1x')
    .replace(/(\d)\s+(ml|cm|sets?)\b/g, '$1$2')
    .split(/[\s/]+/).filter(Boolean);
  const index = rows.map(row => {
    const fields = row.querySelectorAll('.size-model, .size-model-name, td:not(:last-child)');
    // Keep adjacent cells and the two lines of a carton entry separate.
    const values = [...fields].flatMap(cell => [...cell.childNodes].map(n => n.textContent));
    return { row, words: tokens(values.join(' ')) };
  });
  const update = () => {
    const terms = tokens(input.value);
    let visible = 0;
    index.forEach(({ row, words }) => {
      const match = terms.every(term => words.some(word => {
        // A search for 500 ml must not include 4500 ml, or 12 sets include 112 sets.
        if (/^\d+(ml|sets?)$/.test(term)) return word === term || word === term + 's';
        return word.includes(term);
      }));
      row.hidden = !match;
      if (match) visible++;
    });
    count.textContent = visible + (visible === 1 ? ' model' : ' models');
    empty.hidden = visible !== 0;
  };

  input.addEventListener('input', update);
  reset?.addEventListener('click', () => { input.value = ''; update(); input.focus(); });
  update();
});
