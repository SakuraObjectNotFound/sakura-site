const zh = document.documentElement.lang.startsWith('zh');
const page = document.querySelector('[data-tool]')?.dataset.tool;
if (page === 'directory') {
  const cards = [...document.querySelectorAll('[data-tool-card]')];
  const search = document.querySelector('#tool-search-input');
  const count = document.querySelector('#tool-count');
  const empty = document.querySelector('#empty-tools');
  const filters = [...document.querySelectorAll('[data-filter]')];
  const url = new URL(location.href);
  let activeFilter = filters.find(button => button.dataset.filter === url.searchParams.get('filter'))?.dataset.filter || 'all';
  search.value = url.searchParams.get('q') || '';
  const searchTerms = new Map(cards.map(card => [card, (card.dataset.search + ' ' + card.textContent).toLocaleLowerCase()]));
  let favorites = new Set();
  try {
    const stored = JSON.parse(localStorage.getItem('sakura-toolbox-favorites') || '[]');
    if (Array.isArray(stored)) favorites = new Set(stored.filter((id) => typeof id === 'string'));
  } catch {}

  function renderDirectory() {
    const query = search.value.trim().toLocaleLowerCase();
    for (const [key, value] of [['q', search.value.trim()], ['filter', activeFilter === 'all' ? '' : activeFilter]]) {
      if (value) url.searchParams.set(key, value); else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history.replaceState(history.state, '', url);
    filters.forEach(item => {
      const selected = item.dataset.filter === activeFilter;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    let visible = 0;
    for (const card of cards) {
      const categoryMatch = activeFilter === 'all'
        || (activeFilter === 'favorites' ? favorites.has(card.dataset.id) : card.dataset.category.split(' ').includes(activeFilter));
      const searchMatch = !query || searchTerms.get(card).includes(query);
      const show = categoryMatch && searchMatch;
      card.hidden = !show;
      if (show) visible += 1;
      const button = card.querySelector('[data-favorite-button]');
      const selected = favorites.has(card.dataset.id);
      button?.setAttribute('aria-pressed', String(selected));
      if (button) {
        button.textContent = selected ? '★' : '☆';
        const title = card.querySelector('h2')?.textContent || (zh ? '工具' : "Tool");
        button.setAttribute('aria-label', (selected ? (zh ? '取消收藏 ' : "Remove from favorites · ") : (zh ? '收藏 ' : "Add to favorites · ")) + title);
      }
    }
    count.textContent = visible + (zh ? ' 项工具' : visible === 1 ? ' tool' : ' tools');
    empty.hidden = visible > 0;
  }

  filters.forEach((button) => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    renderDirectory();
  }));
  cards.forEach((card) => card.querySelector('[data-favorite-button]')?.addEventListener('click', () => {
    const id = card.dataset.id;
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    try { localStorage.setItem('sakura-toolbox-favorites', JSON.stringify([...favorites])); } catch {}
    renderDirectory();
  }));
  search.addEventListener('input', renderDirectory);
  document.addEventListener('keydown', (event) => {
    const target = event.target;
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey
      && !(target instanceof HTMLInputElement) && !(target instanceof HTMLTextAreaElement)) {
      event.preventDefault();
      search.focus();
    }
  });
  renderDirectory();
}
