document.addEventListener('DOMContentLoaded', function () {
  const buttons = Array.from(document.querySelectorAll('[data-material-filter]'));
  const groups = Array.from(document.querySelectorAll('.product-index-group'));
  const sort = document.getElementById('product-index-sort');
  const count = document.getElementById('product-index-count');
  const views = Array.from(document.querySelectorAll('.product-index-toolbar [data-view]'));
  const originals = new Map(groups.map(group => [group, Array.from(group.querySelectorAll('.wholesale-product'))]));
  if (!buttons.length || !groups.length || !sort || !count) return;
  function filter(material) {
    let shown = 0;
    groups.forEach(group => {
      const visible = material === 'all' || group.dataset.group === material;
      group.hidden = !visible;
      if (visible) shown += originals.get(group).length;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.materialFilter === material)));
    count.textContent = shown + (shown === 1 ? ' option' : ' options');
    // Offer volume sorting only when the visible selection has a listed capacity.
    const hasCapacity = groups.some(group => !group.hidden &&
      originals.get(group).some(card => Number(card.dataset.capacity) > 0));
    for (const option of sort.options) {
      if (option.value.startsWith('capacity-')) option.disabled = !hasCapacity;
    }
    if (!hasCapacity && sort.value.startsWith('capacity-')) {
      sort.value = 'featured';
      sortCards('featured');
    }
  }
  function sortCards(value) {
    groups.forEach(group => {
      const original = originals.get(group);
      const cards = original.map((card, order) => ({ card, order }));
      if (value === 'capacity-asc') cards.sort((a, b) => (Number(a.card.dataset.capacity) || Number.POSITIVE_INFINITY) - (Number(b.card.dataset.capacity) || Number.POSITIVE_INFINITY) || a.order - b.order);
      if (value === 'capacity-desc') cards.sort((a, b) => (Number(b.card.dataset.capacity) || -1) - (Number(a.card.dataset.capacity) || -1) || a.order - b.order);
      if (value === 'name') cards.sort((a, b) => a.card.dataset.name.localeCompare(b.card.dataset.name));
      const grid = group.querySelector('.wholesale-grid');
      cards.forEach(item => grid.appendChild(item.card));
    });
  }
  buttons.forEach(button => button.addEventListener('click', () => filter(button.dataset.materialFilter)));
  // A link to a previously filtered-out group or card must reveal its destination.
  function revealTarget() {
    const target = document.getElementById(location.hash.slice(1));
    const group = target?.closest('.product-index-group');
    if (group?.hidden) {
      filter(group.dataset.group);
      target.scrollIntoView({ block: 'start' });
    }
  }
  window.addEventListener('hashchange', revealTarget);
  document.querySelectorAll('.category-buying-content a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      const group = document.getElementById(link.hash.slice(1))?.closest('.product-index-group');
      if (group?.hidden) filter(group.dataset.group);
    });
  });
  sort.addEventListener('change', () => sortCards(sort.value));
  views.forEach(button => button.addEventListener('click', () => {
    const mode = button.dataset.view;
    groups.forEach(group => group.querySelector('.wholesale-grid').dataset.view = mode);
    views.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }));
});
