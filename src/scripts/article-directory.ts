import { handOffSearch, readSearch, saveSearch } from './search-state';
type Article = { alternate?: string; record?: boolean; href: string; title: string; description: string; tags: string[]; date: string; label: string };
document.querySelectorAll<HTMLElement>('[data-article-directory]').forEach(directory => {
  const search = directory.querySelector<HTMLInputElement>('[data-article-search]')!;
  const topics = [...directory.querySelectorAll<HTMLButtonElement>('[data-article-topic]')];
  const grid = directory.querySelector<HTMLElement>('[data-article-grid]')!;
  const status = directory.querySelector<HTMLElement>('[data-article-count]')!;
  const empty = directory.querySelector<HTMLElement>('[data-article-empty]')!;
  const expand = directory.querySelector<HTMLButtonElement>('[data-article-topic-more]');
  const next = directory.querySelector<HTMLButtonElement>('[data-article-more]')!;
  const zh = directory.dataset.lang === 'zh';
  const pageSize = 24;
  const total = Number(directory.dataset.total);
  const initialCards = [...grid.children];
  const initial = readSearch();
  const params = new URLSearchParams(location.search);
  const pairs = [['科普','Explainers'], ['技术长文','Deep dives']];
  const tag = params.get('topic') ?? '';
  const local = pairs.find(pair=>pair.includes(tag))?.[zh ? 0 : 1] ?? tag;
  let topic = topics.some(b => b.dataset.articleTopic === local) ? local : '';
  const kind = directory.querySelector<HTMLSelectElement>('[data-article-kind]')!;
  kind.value = Array.from(kind.options).find(item => item.value === params.get('kind'))?.value ?? 'tutorial';
  search.value = initial.query;
  const visibleTopics = topics.filter(button => !button.hidden).length;
  let expanded = topics.slice(visibleTopics).some(b => b.dataset.articleTopic === topic);
  // Keep the expanded list on this history entry only. New searches start at page one.
  const restored = history.state?.articleList;
  const returning = restored?.url === location.href && restored.query === search.value;
  let limit = returning ? restored.limit : initial.limit ?? pageSize;
  handOffSearch('a[data-language-switch]',()=>({query:search.value,limit}));
  let resumeAt = returning ? restored.position : null;
  grid.addEventListener('click', event => {
    if (!(event.target instanceof Element) || !event.target.closest('a')) return;
    history.replaceState({...history.state, articleList:{url:location.href,query:search.value,limit,position:window.scrollY}}, '');
  });
  let catalogue: Promise<Article[]> | undefined;
  let revision = 0;
  let searchTimer: number;

  function card(article: Article) {
    const original = initialCards[0].cloneNode(true) as HTMLElement;
    const anchor = original.querySelector('a')!;
    anchor.href = article.href;
    original.querySelector('h3')!.textContent = article.title;
    original.querySelector('.post-card-description')!.textContent = article.description;
    const time = document.createElement('time');
    time.dateTime = article.date;
    time.textContent = article.label;
    original.querySelector('.post-card-date')!.replaceChildren(time);
    original.querySelector('.tag-row')!.replaceChildren(...article.tags.slice(0, 3).map(tag => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tag;
      return span;
    }));
    return original;
  }

  function markTopics() {
    topics.forEach((button, index) => {
      const active = button.dataset.articleTopic === topic;
      button.hidden = index >= visibleTopics && !expanded && !active;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (expand) {
      expand.setAttribute('aria-expanded', String(expanded));
      expand.textContent = expanded ? (zh ? '收起主题 −' : 'Fewer topics −') : (zh ? '更多主题 +' : 'More topics +');
    }
  }

  async function update() {
    const current = ++revision;
    const query = search.value.trim();
    const url = new URL(location.href);
    const tag = pairs.find(pair=>pair.includes(topic))?.[1] ?? topic;
    for (const [k, v] of [['topic', tag], ['kind', kind.value === 'tutorial' ? '' : kind.value]]) {
      if (v) url.searchParams.set(k, v); else url.searchParams.delete(k);
    }
    saveSearch({query:search.value,limit},url);
    let matching = total;
    let shown = initialCards.length;
    markTopics();
    if (!query && !topic && kind.value === 'tutorial' && limit === pageSize) {
      grid.replaceChildren(...initialCards);
    } else {
      status.textContent = zh ? '正在读取文章目录…' : 'Loading articles…';
      try {
        catalogue ??= fetch(directory.dataset.catalogue!).then(response => {
          if (!response.ok) throw new Error(String(response.status));
          return response.json() as Promise<Article[]>;
        });
        const all = await catalogue;
        if (current !== revision) return;
        const words = query.toLowerCase().split(/\s+/).filter(Boolean);
        const results = all.filter(a =>
          (kind.value === 'all' || (kind.value === 'experiment') === Boolean(a.record)) &&
          (!topic || a.tags.includes(topic)) &&
          words.every(word => [a.title, a.description, ...a.tags, a.alternate].join(' ').toLowerCase().includes(word)));
        matching = results.length;
        const visible = results.slice(0, limit);
        shown = visible.length;
        grid.replaceChildren(...visible.map(card));
      } catch {
        catalogue = undefined;
        if (current !== revision) return;
        status.textContent = zh ? '目录读取失败。可重试，或使用上方的月份链接。' : 'The catalogue could not load. Retry or use a month link above.';
        grid.replaceChildren();
        limit = pageSize;
        next.dataset.retry = 'true';
        empty.hidden = true;
        next.hidden = false;
        next.textContent = zh ? '重试' : 'Retry';
        return;
      }
    }
    if (resumeAt != null) {
      window.scrollTo({top:resumeAt, behavior:'instant'});
      resumeAt = null;
    }
    delete next.dataset.retry;
    empty.hidden = matching !== 0;
    status.textContent = zh ? '已显示 ' + shown + ' / ' + matching + ' 条' : 'Showing ' + shown + ' of ' + matching;
    next.hidden = shown >= matching;
    next.textContent = zh ? '显示更多文章' : 'Show more articles';
  }
  topics.forEach(button => button.addEventListener('click', () => {
    topic = button.dataset.articleTopic ?? '';
    limit = pageSize;
    void update();
  }));
  kind.addEventListener('change', () => { limit = pageSize; void update(); });
  expand?.addEventListener('click', () => { expanded = !expanded; markTopics(); });
  search.addEventListener('input', () => {
    window.clearTimeout(searchTimer);
    saveSearch({query:search.value,limit:pageSize});
    revision++;
    limit = pageSize;
    searchTimer = window.setTimeout(update, 120);
  });
  directory.querySelector('[data-article-reset]')?.addEventListener('click', () => {
    window.clearTimeout(searchTimer);
    topic = search.value = '';
    kind.value = 'tutorial';
    limit = pageSize;
    void update();
    search.focus();
  });
  next.addEventListener('click', () => {
    if (!next.dataset.retry) limit += pageSize;
    void update();
  });
  void update();
});
