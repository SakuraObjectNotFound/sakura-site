document.querySelectorAll<HTMLElement>('[data-article-directory]').forEach((directory) => {
  const search = directory.querySelector<HTMLInputElement>('[data-article-search]');
  const buttons = [...directory.querySelectorAll<HTMLButtonElement>('[data-article-topic]')];
  const articles = [...directory.querySelectorAll<HTMLElement>('.article-result')].map(node => {
    const tags: string[] = JSON.parse(node.dataset.topics ?? '[]');
    const text = [node.querySelector('h3')?.textContent, node.querySelector('.post-card-description')?.textContent, ...tags].join(' ').toLowerCase();
    return { node, tags, text };
  });
  const count = directory.querySelector<HTMLElement>('[data-article-count]');
  const empty = directory.querySelector<HTMLElement>('[data-article-empty]');
  const more = directory.querySelector<HTMLButtonElement>('[data-article-topic-more]');
  const lang = directory.dataset.lang === 'zh' ? 'zh' : 'en';
  const extra = buttons.slice(8);
  const params = new URLSearchParams(location.search);
  const savedTopic = params.get('topic');
  let topic = buttons.find(button => button.dataset.articleTopic === savedTopic)?.dataset.articleTopic ?? '';
  let expanded = extra.some(button => button.dataset.articleTopic === topic);
  if (search) search.value = params.get('q') ?? '';
  function markSelected() {
    for (const button of buttons) {
      const active = button.dataset.articleTopic === topic;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    }
  }

  const renderMore = () => {
    if (!more) return;
    more.hidden = buttons.length <= 8;
    more.setAttribute('aria-expanded', String(expanded));
    more.textContent = expanded
      ? lang === 'zh' ? '收起主题 −' : 'Fewer topics −'
      : lang === 'zh' ? '更多主题 +' : 'More topics +';
  };

  const applyTopics = () => {
    extra.forEach((button) => {
      button.hidden = !expanded && button.dataset.articleTopic !== topic;
    });
    renderMore();
  };

  const update = () => {
    const query = (search?.value ?? '').trim().toLocaleLowerCase();
    const words = query.split(/\s+/).filter(Boolean);
    const url = new URL(location.href);
    for (const [key, value] of [['topic', topic], ['q', search?.value.trim() ?? '']]) {
      if (value) url.searchParams.set(key, value); else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history.replaceState(history.state, '', url);
    let visible = 0;
    articles.forEach(({ node, tags, text }) => {
      const matches = words.every(word => text.includes(word)) && (!topic || tags.includes(topic));
      node.hidden = !matches;
      if (matches) visible++;
    });
    if (count) count.textContent = lang === 'zh' ? `显示 ${visible} 篇` : `${visible} articles shown`;
    if (empty) empty.hidden = visible > 0;
  };

  buttons.forEach((button) => button.addEventListener('click', () => {
    topic = button.dataset.articleTopic ?? '';
    markSelected();
    if (topic && extra.some((item) => item.dataset.articleTopic === topic)) expanded = true;
    applyTopics();
    update();
  }));

  more?.addEventListener('click', () => {
    expanded = !expanded;
    applyTopics();
    update();
  });

  search?.addEventListener('input', update);
  markSelected();
  applyTopics();
  update();
});
