document.querySelectorAll<HTMLElement>('[data-article-directory]').forEach((directory) => {
  const search = directory.querySelector<HTMLInputElement>('[data-article-search]');
  const buttons = [...directory.querySelectorAll<HTMLButtonElement>('[data-article-topic]')];
  const articles = [...directory.querySelectorAll<HTMLElement>('.article-result')];
  const count = directory.querySelector<HTMLElement>('[data-article-count]');
  const empty = directory.querySelector<HTMLElement>('[data-article-empty]');
  const more = directory.querySelector<HTMLButtonElement>('[data-article-topic-more]');
  const lang = directory.dataset.lang === 'zh' ? 'zh' : 'en';
  const extra = buttons.slice(8);
  let topic = '';
  let expanded = false;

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
      button.hidden = !expanded;
    });
    renderMore();
  };

  const update = () => {
    const query = (search?.value ?? '').trim().toLocaleLowerCase();
    let visible = 0;
    articles.forEach((article) => {
      const tags: string[] = JSON.parse(article.dataset.topics ?? '[]');
      const matches = (article.dataset.searchText ?? '').includes(query) && (!topic || tags.includes(topic));
      article.hidden = !matches;
      if (matches) visible++;
    });
    if (count) count.textContent = lang === 'zh' ? `显示 ${visible} 篇` : `${visible} articles shown`;
    if (empty) empty.hidden = visible > 0;
  };

  buttons.forEach((button) => button.addEventListener('click', () => {
    topic = button.dataset.articleTopic ?? '';
    buttons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    if (topic && extra.some((item) => item.dataset.articleTopic === topic)) expanded = true;
    applyTopics();
    update();
  }));

  more?.addEventListener('click', () => {
    expanded = !expanded;
    if (!expanded && extra.some((button) => button.dataset.articleTopic === topic)) {
      topic = '';
      buttons.forEach((item) => {
        const selected = !item.dataset.articleTopic;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
    }
    applyTopics();
    update();
  });

  search?.addEventListener('input', update);
  applyTopics();
  update();
});
