import { attachAssistant } from './library-assistant';
import { articleHref, loadLibrary, topicName, type ArticleRecord, type Chapter } from '../data/reader';

const search = document.querySelector<HTMLInputElement>('#library-search')!;
const results = document.querySelector<HTMLElement>('#library-results')!;
const summary = results.querySelector('output')!;
const list = results.querySelector('ul')!;
const more = results.querySelector<HTMLButtonElement>('[data-more-results]')!;
const lang = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
const zh = lang === 'zh';
const home = location.pathname===(zh?'/zh/':'/');
const shared = document.documentElement.classList.contains('utility-page');
const updateAssistant = home ? attachAssistant(search, lang) : () => {};
const labels:Record<string,string> = zh ? {tools:'工具箱',games:'游戏厅',problems:'练习',samples:'对比实验'} :
  {tools:'Toolbox',games:'Arcade',problems:'Practice',samples:'Experiments'};
type Extra = [string,string,string,string];
type Data = [ArticleRecord[],Extra[]];
let pending: Promise<Data>|undefined;
function catalogue(){
  if (!pending) {
    const path='/discovery/'+lang;
    const request: Promise<Data> = shared ? import(/* @vite-ignore */ path+'.js').then(m=>m.default) :
      Promise.all([loadLibrary(lang),fetch(path+'.json').then(res=>{
        if(!res.ok) throw Error('catalogue');
        return res.json() as Promise<Extra[]>;
      })]);
    pending=request.catch(e=>{pending=undefined;throw e});
  }
  return pending;
}
let scope='all';
function resource([title,href,kind]:Extra){
  const li=document.createElement('li'),link=document.createElement('a');
  const name=document.createElement('span'),meta=document.createElement('small');
  link.href=(zh?'/zh/':'/')+href;
  name.textContent=title;
  meta.textContent=labels[kind];
  link.append(name,meta);li.append(link);
  return li;
}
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
  if (home && url.href !== location.href) history.replaceState(history.state, '', url);
  results.hidden = !query;
  updateAssistant();
  more.hidden = true;
  list.replaceChildren();
  if (!query) return;
  summary.textContent = zh ? '正在搜索…' : 'Searching…';
  try {
    const [rows,extras] = await catalogue();
    if (seq !== revision) return;
    const needle=normalize(query);
    const words=needle.split(/\s+/);
    const matches=rank(rows,needle).flatMap(({row,score,chapter})=>{
      const group=row.record?'samples':row.id.startsWith('reading:')?'reading':'articles';
      return scope==='all'||scope===group ? [{score,group,create:()=>result(row,chapter)}] : [];
    });
    for(const item of extras){
      const [title,,group,keys]=item;
      if(scope!=='all'&&scope!==group)continue;
      const label=normalize(title);
      const number=group==='problems' && /^\d{1,3}$/.test(needle) && label.startsWith(needle.padStart(3,'0')+' ');
      const fields=normalize([title,keys,labels[group]].join(' '));
      if(number||words.every(w=>fields.includes(w)))matches.push({
        score:number || label===needle || label.replace(/^\d+\s+/,'')===needle?8:label.startsWith(needle)?5:label.includes(needle)?3:1,
        group,create:()=>resource(item)
      });
    }
    matches.sort((a,b)=>Number(a.group==='samples')-Number(b.group==='samples')||b.score-a.score);
    summary.textContent = matches.length
      ? (zh ? '找到 ' + matches.length + ' 项' : matches.length + (matches.length === 1 ? ' result' : ' results'))
      : (zh ? '没有找到结果，换个关键词或选择全部。' : 'No matches. Try a title, author or topic.');
    list.replaceChildren(...matches.slice(0, limit).map(entry=>entry.create()));
    more.hidden = matches.length <= limit;
    more.textContent = zh ? '显示更多' : 'Show more';
  } catch {
    if (seq !== revision) return;
    summary.textContent = zh ? '目录加载失败，仍可浏览下方选文。' : 'Search is unavailable. You can still browse the selections below.';
    more.hidden = false;
    more.textContent = zh ? '重试' : 'Retry';
  }
}

for (const tab of results.querySelectorAll<HTMLButtonElement>('[data-scope]')){
  tab.onclick=()=>{
    scope=tab.dataset.scope!;
    results.querySelectorAll('[data-scope]').forEach(b=>b.setAttribute('aria-pressed',String(b===tab)));
    limit=batch;
    void update();
  };
}
function clear() {
  search.value = '';
  limit = batch;
  void update();
  search.focus();
}
document.querySelector('[data-search-close]')?.addEventListener('click',()=>{
  clear();
  search.blur();
});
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
  if (event.key === 'Escape') { event.preventDefault();clear(); }
  if (event.key === 'ArrowDown' || event.key === 'Enter') {
    event.preventDefault();
    const first=list.querySelector('a');
    if(event.key==='Enter') first?.click();else first?.focus();
  }
});
document.addEventListener('keydown', event => {
  if (event.defaultPrevented || (event.key==='/' && document.getElementById('tool-search-input'))) return;
  if (event.isComposing || event.altKey || (event.ctrlKey || event.metaKey ? event.key.toLowerCase()!=='k' : event.key!=='/')) return;
  if ((event.target as Element).closest('input,textarea,select,[contenteditable]')) return;
  event.preventDefault();
  search.focus();
});
results.addEventListener('keydown',event=>{
  if(event.key==='Escape') {event.preventDefault(); clear();return;}
  const links=[...list.querySelectorAll('a')],i=links.indexOf(document.activeElement as HTMLAnchorElement);
  if(i<0||!['ArrowUp','ArrowDown'].includes(event.key)) return;
  event.preventDefault();
  const next=i+(event.key==='ArrowDown'?1:-1);
  (next<0?search:links[next]??links[i]).focus();
});
if (!home) {
  document.addEventListener('pointerdown',e=>{
    if (!(e.target as Element).closest('.desk-search')) {revision++;results.hidden=true;}
  });
  search.addEventListener('focus',()=>{if(search.value)void update()});
}
if (home && !search.value) search.value = new URLSearchParams(location.search).get('q')?.slice(0, 100) ?? '';
if (location.hash === '#library-search') search.focus();
void update();
