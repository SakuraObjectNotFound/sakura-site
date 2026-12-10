document.querySelectorAll<HTMLElement>('[data-article-directory]').forEach((directory) => {
  const search = directory.querySelector<HTMLInputElement>('[data-article-search]');
  const buttons = [...directory.querySelectorAll<HTMLButtonElement>('[data-article-topic]')];
  const articles = [...directory.querySelectorAll<HTMLElement>('.article-result')];
  const count = directory.querySelector<HTMLElement>('[data-article-count]');
  const empty = directory.querySelector<HTMLElement>('[data-article-empty]');
  let topic = '';

  const update = () => {
    const query = (search?.value ?? '').trim().toLocaleLowerCase();
    let visible = 0;
    articles.forEach((article) => {
      const tags: string[] = JSON.parse(article.dataset.topics ?? '[]');
      const matches = (article.dataset.searchText ?? '').includes(query) && (!topic || tags.includes(topic));
      article.hidden = !matches;
      if (matches) visible++;
    });
    if (count) count.textContent = directory.dataset.lang === 'zh' ? `显示 ${visible} 篇` : `${visible} articles shown`;
    if (empty) empty.hidden = visible > 0;
  };
  buttons.forEach((button) => button.addEventListener('click', () => {
    topic = button.dataset.articleTopic ?? '';
    buttons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    update();
  }));
  search?.addEventListener('input', update);
  update();
});
