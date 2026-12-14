import { listed, visit, write } from './storage.js';

const zh = document.documentElement.lang.startsWith('zh');

const catalog = document.querySelector('#game-catalog');
const search = document.querySelector('#game-search');
const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...catalog.querySelectorAll('[data-game]')];
const count = document.querySelector('#game-count');
const empty = document.querySelector('#game-empty');
const favorites = new Set(listed('favorites'));
const url = new URL(location.href);
let filter = filters.find(button => button.dataset.filter === url.searchParams.get('filter'))?.dataset.filter || 'all';
search.value = url.searchParams.get('q') || '';
let previousOrder = '';

function update() {
  const query = search.value.trim().toLowerCase();
  const recent = filter === 'recent' ? listed('recent') : [];
  const order = filter === 'recent' ? 'recent:' + recent.join(',') : 'catalog';
  if (order !== previousOrder) {
    if (filter === 'recent') {
      const byId = new Map(cards.map(card => [card.dataset.game, card]));
      catalog.prepend(...recent.map(id => byId.get(id)).filter(Boolean));
    } else if (previousOrder) {
      catalog.append(...cards);
    }
    previousOrder = order;
  }
  for (const [key, value] of [['q', search.value.trim()], ['filter', filter === 'all' ? '' : filter]]) {
    if (value) url.searchParams.set(key, value); else url.searchParams.delete(key);
  }
  if (url.href !== location.href) history.replaceState(history.state, '', url);
  for (const option of filters) option.setAttribute('aria-pressed', String(option.dataset.filter === filter));
  let visible = 0;
  for (const card of cards) {
    const { game, category, search: keywords } = card.dataset;
    const matchesFilter = filter === 'all' || filter === category ||
      (filter === 'favorites' && favorites.has(game)) ||
      (filter === 'recent' && recent.includes(game));
    card.hidden = !matchesFilter || !keywords.toLowerCase().includes(query);
    if (!card.hidden) visible++;
    const button = card.querySelector('[data-favorite]');
    const selected = favorites.has(game);
    if (button.getAttribute('aria-pressed') !== String(selected)) {
      button.textContent = selected ? '★' : '☆';
      button.setAttribute('aria-pressed', String(selected));
      button.setAttribute('aria-label', (selected ? (zh ? '取消收藏 ' : "Remove from favorites · ") : (zh ? '收藏 ' : "Add to favorites · ")) + card.querySelector('strong').textContent);
    }
  }
  count.textContent = (zh ? `${visible} 款游戏` : visible === 1 ? '1 game' : `${visible} games`);
  empty.textContent = filter === 'favorites' && !query ? (zh ? '点游戏卡片右上角的星星添加收藏。' : "Select the star on a game card to save it here.") :
    filter === 'recent' && !query ? (zh ? '打开一款游戏后，这里会显示游玩记录。' : "Games you open will appear here.") : (zh ? '试试其他名称、分类或玩法。' : "Try a different name, category or style of play.");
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
    if (button.closest('article').hidden) filters.find(option => option.dataset.filter === filter)?.focus();
    else button.focus({ preventScroll: true });
    return;
  }
  const link = event.target.closest('.tile-link');
  if (link) visit(link.closest('article').dataset.game);
});
for (const button of filters) {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    update();
  });
}
search.addEventListener('input', update);
update();
