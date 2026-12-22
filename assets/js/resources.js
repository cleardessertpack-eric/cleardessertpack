(() => {
  // Shared by the static build and filtered results. Unfiltered pages work without JS.
  const pageSize = 12;
  const pathFor = n => n === 1 ? '/resources' : '/resources/page/' + n;
  function range(n, total) {
    if (!total) return '0 resources';
    return 'Showing ' + ((n - 1) * pageSize + 1) + '–' + Math.min(n * pageSize, total)
      + ' of ' + total + (total === 1 ? ' resource' : ' resources');
  }
  function pager(n, total) {
    const last = Math.ceil(total / pageSize);
    if (last < 2) return '';
    const link = (i, label) => i < 1 || i > last
      ? '<span aria-disabled="true">' + label + '</span>'
      : '<a href="' + pathFor(i) + '">' + label + '</a>';
    const items = [link(n - 1, '‹ Previous')];
    for (let i = 1; i <= last; i++) {
      if (last > 7 && i > 1 && i < last && Math.abs(i - n) > 1) {
        if (i === 2 || i === n + 2) items.push('<span aria-hidden="true">…</span>');
        continue;
      }
      items.push(i === n ? '<span aria-current="page">' + i + '</span>' : link(i, i));
    }
    return items.concat(link(n + 1, 'Next ›')).join('');
  }
  if (typeof document === 'undefined') {
    module.exports = {pageSize, pathFor, range, pager};
    return;
  }

  const root = document.querySelector('.resources-page');
  if (!root) return;
  const search = root.querySelector('#resource-search');
  const topics = [...root.querySelectorAll('.resource-topic-options input')];
  const sortButtons = [...root.querySelectorAll('[data-sort]')];
  const grid = root.querySelector('.resource-grid');
  const count = root.querySelector('#resource-count');
  const empty = root.querySelector('.resource-empty');
  const nav = root.querySelector('.resource-pagination');
  // Use the same SKU, count, spelling and unit conventions for cards and searches.
  function normalize(value) {
    return value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\bn214[\s(-]*166\b\)?/g, 'n214')
      .replace(/\b(\d{1,3}),(\d{3})\b/g, '$1$2')
      .replace(/\b(\d+)\s*(ml|g)\b/g, '$1 $2')
      .replace(/\balumini?um\b/g, 'foil')
      .replace(/\b(tin|clasp|pan|lid|set|carton|insert|sample|sleeve)s\b/g, '$1')
      .replace(/\bboxes\b/g, 'box')
      .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }
  // "Tin" must not match "testing" or "counting". Keep partial search for other words.
  function matchesWord(text, word) {
    return /^(tin|pan|n214|\d+)$/.test(word)
      ? text.includes(' ' + word + ' ') : text.includes(word);
  }
  let index, revision = 0, oldest = false;

  // Fetch the full catalogue only when searching, sorting or restoring a filter.
  async function loadIndex() {
    const response = await fetch(grid.dataset.index);
    if (!response.ok) throw new Error('Resource index unavailable');
    const template = document.createElement('template');
    template.innerHTML = (await response.json()).join('');
    return [...template.content.querySelectorAll('.resource-card')].map(card => ({
      card, date: Date.parse(card.dataset.published),
      topics: card.dataset.topics.split(' '),
      text: ' ' + normalize([
        ...Array.from(card.querySelector('.resource-card-body').children, child => child.textContent),
        card.dataset.search || '',
        card.dataset.topics.split(' ').includes('metal') ? 'metal packaging' : ''
      ].join(' ')) + ' '
    }));
  }
  function syncPage(page, entries) {
    const url = new URL(pathFor(page), document.querySelector('link[rel="canonical"]').href).href;
    const title = document.title.replace(/ – Page \d+$/, '') + (page > 1 ? ' – Page ' + page : '');
    document.title = title;
    document.querySelector('link[rel="canonical"]').href = url;
    document.querySelector('meta[property="og:url"]').content = url;
    document.querySelectorAll('meta[property="og:title"],meta[name="twitter:title"]').forEach(m => m.content = title);
    const crumb = root.querySelector('.resources-breadcrumb');
    crumb.innerHTML = '<a href="/">Home</a><span aria-hidden="true">/</span>' +
      (page === 1 ? '<span aria-current="page">Resources</span>' :
        '<a href="/resources">Resources</a><span aria-hidden="true">/</span><span aria-current="page">Page ' + page + '</span>');
    document.querySelectorAll('script[type="application/ld+json"]').forEach(script => {
      const data = JSON.parse(script.textContent);
      if (data['@type'] === 'BreadcrumbList') {
        data.itemListElement.length = 2;
        if (page > 1) data.itemListElement.push({'@type':'ListItem',position:3,name:'Page '+page,item:url});
      } else if (data['@type'] === 'CollectionPage') {
        data.name = title;
        data.url = url;
        data.mainEntity.itemListElement = entries.slice((page-1)*pageSize, page*pageSize).map(({card}, i) => {
          const a = card.querySelector('h2 a');
          return {'@type':'ListItem',position:i+1,name:a.textContent,url:new URL(a.getAttribute('href'), url).href};
        });
      } else return;
      script.textContent = JSON.stringify(data);
    });
  }
  async function render(page = 1) {
    const current = ++revision;
    let entries;
    try {
      entries = await (index ||= loadIndex());
    } catch {
      if (current !== revision) return;
      index = null;
      count.textContent = 'Search unavailable. Please try again.';
      return;
    }
    if (current !== revision) return;
    const selected = topics.filter(input => input.checked).map(input => input.value);
    const words = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    const matches = entries.filter(entry =>
      (!selected.length || selected.some(t => entry.topics.includes(t))) &&
      words.every(word => matchesWord(entry.text, word)));
    if (oldest) matches.sort((a,b) => a.date - b.date);
    page = Math.min(page, Math.ceil(matches.length / pageSize) || 1);
    grid.replaceChildren(...matches.slice((page - 1) * pageSize, page * pageSize).map(e => e.card));
    count.textContent = range(page, matches.length);
    empty.hidden = matches.length > 0;
    sortButtons.forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.sort === (oldest ? 'oldest' : 'recent')));
    // Keep search state in the fragment so it survives Back without creating crawlable filters.
    const params = new URLSearchParams();
    if (words.length) params.set('q', search.value.trim());
    selected.forEach(t => params.append('topic', t));
    if (oldest) params.set('sort', 'oldest');
    const suffix = params.size ? '#' + params.toString() : '';
    nav.innerHTML = pager(page, matches.length);
    nav.hidden = !nav.childElementCount;
    nav.querySelectorAll('a').forEach(a => a.hash = suffix);
    if (location.pathname !== pathFor(page)) syncPage(page, entries);
    const url = pathFor(page) + location.search + suffix;
    if (url !== location.pathname + location.search + location.hash) history.replaceState(history.state, '', url);
  }
  function restore() {
    const params = new URLSearchParams(location.hash.slice(1));
    search.value = params.get('q') || '';
    topics.forEach(t => t.checked = params.getAll('topic').includes(t.value));
    oldest = params.get('sort') === 'oldest';
    const page = Number(location.pathname.split('/').pop()) || 1;
    if (oldest || search.value || topics.some(t => t.checked) || index) render(page);
  }
  function clear() {
    search.value = '';
    topics.forEach(input => input.checked = false);
    render();
  }
  search.addEventListener('input', () => render());
  topics.forEach(input => input.addEventListener('change', () => render()));
  sortButtons.forEach(btn => btn.addEventListener('click', () => {
    oldest = btn.dataset.sort === 'oldest';
    render();
  }));
  root.querySelector('#clear-resource-filters').addEventListener('click', clear);
  root.querySelector('#reset-resource-search').addEventListener('click', () => { clear(); search.focus(); });
  root.querySelector('.resource-filters').hidden = false;
  root.querySelector('.resource-sort-controls').hidden = false;
  root.querySelector('.resources-layout').classList.add('is-interactive');
  window.addEventListener('hashchange', restore);
  restore();
})();
