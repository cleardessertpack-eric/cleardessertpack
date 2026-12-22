/* Only full enquiry forms with a metal product selector use these order units. */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('option[data-metal-unit]')?.form;
  if (!form) return;
  const {product, quantity, message} = form.elements;
  const originals = [...quantity.options];
  const hint = message.placeholder;
  const units = {
    tin: ['Reference size, plain tin sets, insert needs, paper sleeve quantities by design and destination',
          'Sample enquiry', 'Plain tin sets', 'Tin sets + paper sleeves'],
    pan: ['N214(166) foil pan colour, cartons of 2,500 pan and clear PET lid sets, and destination postcode',
          'Sample enquiry', '1 carton (2,500 sets)', '2 cartons (5,000 sets)', 'Other carton quantity'],
    bowl: ['NX-309 or NX-310, number of bowls, event date and destination postcode',
           'Sample enquiry', 'Bowls by model']
  };
  let previous = '';
  function refresh() {
    const next = product.selectedOptions[0]?.dataset.metalUnit || '';
    if (next !== previous) {
      if (next) {
        const choices = units[next].slice(1).map(t => new Option(t, t));
        quantity.replaceChildren(new Option('Not confirmed yet', '', true, true), ...choices);
      } else {
        quantity.replaceChildren(...originals);
      }
      quantity.value = '';
      previous = next;
    }
    if (next) message.placeholder = units[next][0];
    else if (!originals.some(o => o.dataset.glass)) message.placeholder = hint;
  }
  refresh();
  product.addEventListener('change', refresh);
  form.addEventListener('reset', () => queueMicrotask(refresh));
  window.addEventListener('pageshow', refresh);
});
