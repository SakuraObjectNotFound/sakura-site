import { attachAssistant } from './library-assistant';
import { articleHref, loadLibrary, topicName, type ArticleRecord, type Chapter } from '../data/reader';

const search = document.querySelector<HTMLInputElement>('#library-search')!;
const results = document.querySelector<HTMLElement>('#library-results')!;
const summary = results.querySelector('output')!;
const list = results.querySelector('ul')!;
const more = results.querySelector<HTMLButtonElement>('[data-more-results]')!;
const lang = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
const zh = lang === 'zh';
const updateAssistant = attachAssistant(search, lang);
const batch = 8;
let limit = batch;
let revision = 0;

function section(row: ArticleRecord) {
  if (row.id.startsWith('reading:')) return zh ? '阅读室' : 'Reading Room';
  if (row.record) return zh ? '实验样本' : 'Lab sample';
  if (row.ai) return zh ? 'AI 专栏' : 'AI Desk';
  return zh ? '技术文章' : 'Tech articles';
}

const normalize = (s: string) => s.normalize('NFKC').toLowerCase();
function rank(records: ArticleRecord[], query: string) {
  const words = query.split(/\s+/);
  const matches = [];
  for (const row of records) {
    const title = normalize(row.title);
    const fields = [title, row.id.split(':')[1], row.byline, section(row),
      ...row.topics.map(id => topicName(id, lang))].join(' ').toLowerCase();
    const direct = words.every(word => fields.includes(word));
    let score = title === query ? 6 : title.startsWith(query) ? 4 : title.includes(query) ? 3 :
      words.some(word => title.includes(word)) ? 1 : 0;
    let chapter: Chapter | undefined;
    for (const section of row.chapters ?? []) {
      const names = normalize(section.join(' '));
      if (!words.every(word => fields.includes(word) || names.includes(word))) continue;
      const exact = section.some(value => value && normalize(value) === query);
      const weight = exact ? 5 : names.includes(query) ? 2 : 0;
      if (direct && score >= weight) continue;
      if (!chapter || weight > score) {
        chapter = section;
        score = weight;
      }
    }
    if (direct || chapter) matches.push({ row, score, chapter });
  }
  return matches.sort((a, b) => b.score - a.score || Number(!!a.row.record) - Number(!!b.row.record));
}

function result(row: ArticleRecord, chapter?: Chapter) {
  const li = document.createElement('li');
  const link = document.createElement('a');
  link.href = articleHref(row.id, lang) + (chapter ? '#case-' + chapter[0] : '');
  const name = document.createElement('span');
  name.textContent = row.title;
  const meta = document.createElement('small');
  meta.textContent = chapter ? section(row) + ' · ' + chapter[1] : row.byline || section(row);
  link.append(name, meta);
  li.append(link);
  return li;
}

async function update() {
  const query = search.value.trim();
  const seq = ++revision;
  const url = new URL(location.href);
  if (query) url.searchParams.set('q', query);
  else url.searchParams.delete('q');
  if (url.href !== location.href) history.replaceState(history.state, '', url);
  results.hidden = !query;
  updateAssistant();
  more.hidden = true;
  list.replaceChildren();
  if (!query) return;
  summary.textContent = zh ? '正在搜索…' : 'Searching…';
  try {
    const rows = await loadLibrary(lang);
    if (seq !== revision) return;
    const matches = rank(rows, normalize(query));
    summary.textContent = matches.length
      ? (zh ? '找到 ' + matches.length + ' 篇' : matches.length + (matches.length === 1 ? ' result' : ' results'))
      : (zh ? '没有找到文章，试试篇名、作者或主题。' : 'No matches. Try a title, author or topic.');
    list.replaceChildren(...matches.slice(0, limit).map(({ row, chapter }) => result(row, chapter)));
    more.hidden = matches.length <= limit;
    more.textContent = zh ? '显示更多' : 'Show more';
  } catch {
    if (seq !== revision) return;
    summary.textContent = zh ? '目录加载失败，仍可浏览下方选文。' : 'Search is unavailable. You can still browse the selections below.';
    more.hidden = false;
    more.textContent = zh ? '重试' : 'Retry';
  }
}

function clear() {
  search.value = '';
  limit = batch;
  void update();
  search.focus();
}
results.querySelector('[data-clear-query]')!.addEventListener('click', clear);
more.addEventListener('click', async () => {
  const before = list.children.length;
  if (before) limit += batch;
  await update();
  list.querySelectorAll('a')[before]?.focus();
});
search.addEventListener('input', event => {
  if ((event as InputEvent).isComposing) return;
  limit = batch;
  void update();
});
search.addEventListener('compositionend', () => { limit = batch; void update(); });
search.addEventListener('keydown', event => {
  if (event.isComposing) return;
  if (event.key === 'Escape') clear();
  if (event.key === 'ArrowDown' || event.key === 'Enter') {
    event.preventDefault();
    list.querySelector('a')?.focus();
  }
});
document.addEventListener('keydown', event => {
  if (event.key !== '/' || event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
  if ((event.target as Element).closest('input,textarea,select,[contenteditable]')) return;
  event.preventDefault();
  search.focus();
});
if (!search.value) search.value = new URLSearchParams(location.search).get('q')?.slice(0, 100) ?? '';
if (location.hash === '#library-search') search.focus();
void update();
