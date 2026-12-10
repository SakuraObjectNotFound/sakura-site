import { listed, visit, write } from './storage.js';

const catalog = document.querySelector('#game-catalog');
const search = document.querySelector('#game-search');
const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...catalog.querySelectorAll('[data-game]')];
const count = document.querySelector('#game-count');
const empty = document.querySelector('#game-empty');
const favorites = new Set(listed('favorites'));
let filter = 'all';

function update() {
  const query = search.value.trim().toLowerCase();
  const recent = listed('recent');
  const ordered = filter === 'recent'
    ? cards.filter((card) => recent.includes(card.dataset.game)).sort((a, b) => recent.indexOf(a.dataset.game) - recent.indexOf(b.dataset.game))
    : cards;
  catalog.append(...ordered);
  let visible = 0;
  for (const card of cards) {
    const { game, category, search: keywords } = card.dataset;
    const matchesFilter = filter === 'all' || filter === category ||
      (filter === 'favorites' && favorites.has(game)) ||
      (filter === 'recent' && recent.includes(game));
    card.hidden = !matchesFilter || !keywords.toLowerCase().includes(query);
    if (!card.hidden) visible++;
    const button = card.querySelector('[data-favorite]');
    button.textContent = favorites.has(game) ? '★' : '☆';
    button.setAttribute('aria-pressed', String(favorites.has(game)));
  }
  count.textContent = `${visible} 款游戏`;
  empty.textContent = filter === 'favorites' && !query ? '点游戏卡片右上角的星星添加收藏。' :
    filter === 'recent' && !query ? '打开一款游戏后，这里会显示游玩记录。' : '试试其他名称、分类或玩法。';
  empty.hidden = visible > 0;
}

catalog.addEventListener('click', (event) => {
  const button = event.target.closest('[data-favorite]');
  if (button) {
    const id = button.dataset.favorite;
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    write('favorites', [...favorites]);
    update();
    if (!button.closest('article').hidden) button.focus({ preventScroll: true });
    return;
  }
  const link = event.target.closest('.tile-link');
  if (link) visit(link.closest('article').dataset.game);
});
for (const button of filters) {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    for (const option of filters) option.setAttribute('aria-pressed', String(option === button));
    update();
  });
}
search.addEventListener('input', update);
update();
