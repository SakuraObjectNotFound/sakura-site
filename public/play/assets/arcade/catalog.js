import { listed } from './storage.js';


const zh = document.documentElement.lang.startsWith('zh');

const catalog = document.querySelector('#game-catalog');
const search = document.querySelector('#game-search');
const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...catalog.querySelectorAll('[data-game]')];
const count = document.querySelector('#game-count');
const empty = document.querySelector('#game-empty');
let favorites = new Set(listed('favorites'));
const url = new URL(location.href);
const restored = history.state?.arcade || {};
let filter = filters.find(button => button.dataset.filter === (restored.filter || url.searchParams.get('filter')))?.dataset.filter || 'all';
search.value = url.searchParams.get('q') ?? restored.query ?? '';
let focus = restored.focus;
const selection = () => ({query:search.value, filter, focus});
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
  const current = new URL(location.href);
  current.searchParams.delete('q');
  if (filter === 'all') current.searchParams.delete('filter');
  else current.searchParams.set('filter',filter);
  history.replaceState({...history.state,arcade:selection()},'',current);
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
    filter === 'recent' && !query ? (zh ? '开始游戏后，这里会显示游玩记录。' : "Games you start will appear here.") : (zh ? '试试其他名称、分类或玩法。' : "Try a different name, category or style of play.");
  empty.hidden = visible > 0;
}

const failure = document.getElementById('game-save-error');
const retry = document.getElementById('game-retry');
const favoriteKey = 'sakura-arcade-favorites';
let pending;
function refresh() {
  favorites = new Set(listed('favorites'));
  update();
}
async function setFavorite(button, selected) {
  const save = () => {
    const stored = JSON.parse(localStorage.getItem(favoriteKey) || '[]');
    if (!Array.isArray(stored)) throw new Error('Invalid favorites');
    const next = new Set(stored);
    if (selected) next.add(button.dataset.favorite);
    else next.delete(button.dataset.favorite);
    localStorage.setItem(favoriteKey, JSON.stringify([...next]));
  };
  try {
    if (navigator.locks) await navigator.locks.request(favoriteKey, save);
    else save();
    failure.hidden = true;
    pending = undefined;
    refresh();
    if (button.closest('article').hidden) filters.find(option => option.dataset.filter === filter)?.focus();
    else button.focus({ preventScroll:true });
  } catch {
    pending = {button,selected};
    failure.hidden = false;
    button.closest('article').after(failure);
    retry.focus();
  }
}
retry.onclick = () => { if (pending) void setFavorite(pending.button,pending.selected); };
catalog.addEventListener('click', event => {
  const button = event.target.closest('[data-favorite]');
  if (button) void setFavorite(button,button.getAttribute('aria-pressed')!=='true');
});
document.addEventListener('click',event=>{
  const link=event.target.closest('.tile-link, .spotlight');
  if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  focus=link.closest('article')?.dataset.game || 'spotlight';
  history.replaceState({...history.state,arcade:selection()},'');
});
for (const button of filters) {
  button.disabled = false;
  button.addEventListener('click', () => {
    focus = undefined;
    filter = button.dataset.filter;
    update();
  });
}
search.disabled = false;
for(const star of catalog.querySelectorAll('[data-favorite]')) star.disabled=false;
search.addEventListener('input', () => { focus=undefined; update(); });
window.addEventListener('storage',event=>{
  if (!event.key || event.key===favoriteKey || event.key==='sakura-arcade-recent') refresh();
});
function resume() {
  refresh();
  if (!focus) return;
  const link=focus==='spotlight'?document.querySelector('.spotlight'):
    cards.find(card=>card.dataset.game===focus && !card.hidden)?.querySelector('.tile-link');
  focus=undefined;
  if (!link) return;
  requestAnimationFrame(()=>{
    link.focus({preventScroll:true});
    link.scrollIntoView({block:'center',behavior:'instant'});
  });
}
window.addEventListener('pageshow',event=>{
  if (event.persisted) focus=history.state?.arcade?.focus;
  resume();
});
update();
