/* Move only the selected reference size and whole counts to an editable enquiry in this tab. */
(() => {
  const item = 'Metal tiramisu gift tin with custom printed sleeve';
  const key = 'cdp.giftBrief.v1';
  const sizes = ['150x60x65mm', '145x110x55mm', '185x105x65mm', '120x120x95mm'];
  const label = size => size.slice(0, -2).replaceAll('x', ' × ') + ' mm';
  const params = new URLSearchParams(location.search);
  const count = value => {
    const n = String(value).trim();
    return !n ? '' : /^(?:[1-9]\d{0,8}|[1-9]\d{0,2}(?:,\d{3}){1,2})$/.test(n) ? n.replaceAll(',', '') : null;
  };
  function init() {
    const box = document.getElementById('gift-details');
    if (box) {
      const size = document.getElementById('gift-size');
      const a = document.getElementById('gift-a');
      const b = document.getElementById('gift-b');
      const link = document.getElementById('gift-next');
      const url = new URL(link.href);
      if (sizes.includes(params.get('size'))) size.value = params.get('size');
      box.hidden = false;
      for (const input of [a, b]) input.addEventListener('input', () => {
        a.setCustomValidity('');
        b.setCustomValidity('');
      });
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const first = count(a.value), second = count(b.value);
        const invalid = first === null || (!first && second) ? a : second === null ? b : null;
        if (invalid) {
          event.preventDefault();
          invalid.setCustomValidity('Enter a whole number from 1 to 999,999,999. Start with design A.');
          invalid.reportValidity();
          return;
        }
        if (!size.value && !first) return;
        try {
          sessionStorage.setItem(key, JSON.stringify({size: size.value, first, second, time: Date.now()}));
          url.searchParams.set('brief','gift');
          event.preventDefault();
          location.assign(url.href);
        } catch {
          // The ordinary product link still works with browser storage disabled.
        }
      });
      return;
    }
    if (params.get('brief') !== 'gift' || params.get('product') !== item || ['guide','sku','kit'].some(k => params.has(k))) return;
    const form = document.getElementById('contact-inquiry-form');
    if (!form) return;
    let data;
    try {
      data = JSON.parse(sessionStorage.getItem(key));
      sessionStorage.removeItem(key);
    } catch { return; }
    const {product, message} = form.elements;
    if (!data || message.value || product.value !== item || !Number.isFinite(data.time) ||
        Date.now() - data.time > 60000 || Date.now() < data.time ||
        (data.size !== '' && !sizes.includes(data.size)) ||
        ![data.first, data.second].every(n => typeof n === 'string' && count(n) === n) ||
        (!data.first && data.second)) return;
    const {size, first, second} = data;
    const lines = [
      'Please quote the plain clasp tin with matching lid and the printed paper sleeves separately.',
      size ? 'Tin reference size: ' + label(size) + '.' : 'Tin size to confirm.',
      first ? 'Gifts needed: ' + (Number(first) + Number(second)).toLocaleString('en-US') + ' in total. One sleeve per gift.' : '',
      first ? 'Design A: ' + first + ' gifts.' : '',
      second ? 'Design B: ' + second + ' gifts. Can both designs share one order of the same plain tin?' : '',
      'Please confirm minimums, order multiples, sleeve setup costs per design and sample timing.'
    ];
    const draft = lines.filter(Boolean).join('\n');
    message.value = draft;
    // Keep the selected dimensions and quantities visible for review on a phone.
    const expand = () => {
      if (message.value === draft) message.style.height = Math.min(message.scrollHeight + 4, 460) + 'px';
    };
    requestAnimationFrame(expand);
    form.addEventListener('reset', () => message.style.removeProperty('height'));
    // Discard a generated draft when switching products, preserving any edits.
    const removeDraft = () => {
      if (product.value !== item && message.value === draft) {
        message.value = '';
        message.style.removeProperty('height');
      }
    };
    product.addEventListener('input', removeDraft);
    product.addEventListener('change', removeDraft);
  }
  document.addEventListener('DOMContentLoaded', init);
})();
