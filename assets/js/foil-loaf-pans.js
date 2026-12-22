(() => {
  const buttons = document.querySelectorAll('[data-pan-color]');
  document.querySelector(".pan-colors").hidden = false;
  const productQuote = document.querySelector('[data-metal-quote]');
  const base = new URL(productQuote.href);
  const product = base.searchParams.get('product');
  const quotes = [productQuote, document.querySelector('header .cdp-primary')];
  let selected = '';
  function chooseColor(color) {
    selected = selected === color ? '' : color;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.panColor === selected));
    }
    const item = selected ? product + ' - ' + selected : product;
    const url = new URL(base);
    url.searchParams.set('product', item);
    for (const quote of quotes) quote.href = url.href;
    for (const link of document.querySelectorAll('a[href^="https://wa.me/8619032003411"]')) {
      const target = new URL(link.href);
      const text = target.searchParams.get('text');
      if (!text || !text.includes(product)) continue;
      if (!link.dataset.originalMessage) link.dataset.originalMessage = text;
      target.searchParams.set('text', link.dataset.originalMessage.replace(product, item));
      link.href = target.href;
    }
  }
  for (const button of buttons) {
    button.addEventListener('click', () => chooseColor(button.dataset.panColor));
  }

  const counts = document.querySelector('.set-inputs');
  const [pans, lids] = counts.querySelectorAll('input');
  const output = counts.querySelector('output');
  const format = number => number.toLocaleString('en-US');
  function displayCount() {
    if (![pans, lids].every(input => input.validity.valid)) {
      output.value = 'Enter whole numbers from 0 to 999,999,999.';
      return;
    }
    const a = pans.valueAsNumber;
    const b = lids.valueAsNumber;
    const sets = Math.min(a, b);
    const extra = Math.abs(a - b);
    const unit = a > b ? 'pan' : 'lid';
    const surplus = extra ? format(extra) + ' spare ' + unit + (extra === 1 ? '' : 's') : 'no spare parts';
    output.value = format(sets) + (sets === 1 ? ' complete set' : ' complete sets') + ' · ' + surplus;
  }
  counts.addEventListener('input', displayCount);
  window.addEventListener('pageshow', displayCount);
  displayCount();
  counts.hidden = false;
})();
