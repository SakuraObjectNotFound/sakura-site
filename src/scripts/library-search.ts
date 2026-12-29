import { practiceLanguage } from '../lab/practice-language';
import { aiQuery, correction, hasTerm, introTerms, isAcronym } from './search-terms';
import { handOffSearch, readSearch, saveSearch, type SearchState } from './search-state';
import { navigation } from '../data/navigation';
import { attachAssistant } from './library-assistant';
import { articleHref, loadLibrary, topicName, type ArticleRecord, type Chapter } from '../data/reader';

const search = document.querySelector<HTMLInputElement>('#library-search')!;
const results = document.querySelector<HTMLElement>('#library-results')!;
const summary = results.querySelector('output')!;
const list = results.querySelector('ul')!;
const more = results.querySelector<HTMLButtonElement>('[data-more-results]')!;
const edit = results.querySelector<HTMLButtonElement>('[data-edit-query]');
const suggest = results.querySelector<HTMLButtonElement>('[data-correct-query]')!;
edit?.addEventListener('click',()=>search.focus());
suggest.onclick=()=>{
  search.value=suggest.dataset.term!;
  schedule();
  search.focus();
};
const lang = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
const zh = lang === 'zh';
const home = location.pathname===(zh?'/zh/':'/');
const shared = !import.meta.env.DEV && document.documentElement.classList.contains('utility-page');
const updateAssistant = home ? attachAssistant(search, lang) : () => {};
const destinations = Object.values(navigation(zh));
const labels:Record<string,string> = zh ? {pages:'直达',tools:'工具箱',games:'游戏厅',problems:'练习',samples:'对比实验'} :
  {pages:'Open page',tools:'Toolbox',games:'Arcade',problems:'Practice',samples:'Experiments'};
type Extra = [string,string,string,string,string?];
const normalize = (s: string) => s.normalize('NFKC').toLowerCase();
const compact = (s:string) => s.replace(/[^\p{Letter}\p{Number}]+/gu,'');
const paths=search.dataset.index?.split(' ');
type Packed = [string,string,string?,string[]?,string?,boolean?,Chapter[]?];
function unpack(rows:Packed[],record:boolean):ArticleRecord[] {
  return rows.map(([id,title,aliases,topics,byline,ai,chapters])=>
    ({id,title,aliases,topics:topics??[],byline,ai,chapters,record,date:'',minutes:0}));
}
function once<T>(read:()=>Promise<T>) {
  let pending:Promise<T>|undefined;
  return ()=>pending??=read().catch(e=>{pending=undefined;throw e});
}
async function read<T>(path:string):Promise<T> {
  if (shared) {
    const module=path.replace(/\.json$/,'.js');
    return (await import(/* @vite-ignore */ module)).default;
  }
  const res=await fetch(path);
  if(!res.ok)throw Error('catalogue');
  return res.json();
}
const original=once(async():Promise<[ArticleRecord[],Extra[]]>=>shared
  ? read('/discovery/'+lang+'.json')
  : Promise.all([loadLibrary(lang),read<Extra[]>('/discovery/'+lang+'.json')]));
function prepare(row:ArticleRecord) {
  const title=normalize(row.title);
  const slug=row.id.split(':')[1];
  const fields=[title,slug,introTerms(slug),row.byline,row.aliases,section(row),
    ...row.topics.map(id=>topicName(id,lang))].join(' ').toLowerCase();
  const chapters=row.chapters?.map(entry=>({entry,names:normalize(entry.join(' ')),exact:entry.map(v=>v&&normalize(v))}));
  return {row,title,fields,chapters};
}
function records(sample:boolean){
  return once(async()=>{
    const rows=paths ? unpack(await read<Packed[]>(paths[Number(sample)]),sample)
      : (await original())[0].filter(r=>!!r.record===sample);
    return rows.map(prepare);
  });
}
const articles=records(false), samples=records(true);
const links=once(async()=>{
  const data=paths ? await read<Extra[]>(paths[2]) : (await original())[1];
  return data.map(item=>({
    item,label:normalize(item[0]),fields:normalize([item[0],item[3],labels[item[2]]].join(' ')),
    tool:item[2]==='tools'?compact(normalize([item[3],item[0],item[4]].join(' '))):''
  }));
});
async function catalogue(scope:string) {
  return Promise.all([
    ['all','articles','reading'].includes(scope)?articles():[],
    ['all','samples'].includes(scope)?samples():[],
    ['all','tools','games','problems','samples'].includes(scope)?links():[]
  ] as const);
}
let scope='all';
// Header search is independent of a directory's own filter and history.
const headerKey='desk:open-article-search';
const detail=!!document.querySelector('article.post,article.reading-article');
function takeHeader():SearchState|undefined {
  if(!detail) return;
  try {
    const pending=JSON.parse(sessionStorage.getItem(headerKey) || 'null');
    sessionStorage.removeItem(headerKey);
    if(pending?.path===location.pathname && Date.now()-pending.time<60000
      && (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming)?.type==='navigate') return pending.state;
  } catch { /* Leave the search closed if temporary storage is unavailable. */ }
}
const initial = home ? readSearch() : takeHeader();
function rememberResults(){
  return {query:search.value.trim(),scope,limit,top:results.scrollTop};
}
if (home) {
  handOffSearch('a[data-language-switch]',rememberResults);
  list.addEventListener('focusin',event=>{
    if(event.target instanceof HTMLAnchorElement){
      saveSearch({...rememberResults(),focus:[...list.querySelectorAll('a')].indexOf(event.target)});
    }
  });
} else if(detail) {
  const language=document.querySelector<HTMLAnchorElement>('.lang-switch[data-language-switch]');
  if(language) {
    const switcher=document.createElement('button');
    switcher.type='button';
    switcher.dataset.switchSearchLanguage='';
    switcher.textContent=zh?'English':'中文';
    switcher.onclick=()=>language.click();
    results.querySelector('.result-summary')?.append(switcher);
  }
  document.addEventListener('click',event=>{
    const link=event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[data-language-switch]');
    if(!link || link.origin!==location.origin || event.defaultPrevented || event.ctrlKey || event.metaKey ||
       event.altKey || event.shiftKey || link.target==='_blank') return;
    try {
      sessionStorage.removeItem(headerKey);
      if(!results.hidden && search.value.trim()) {
        sessionStorage.setItem(headerKey,JSON.stringify({path:link.pathname,state:rememberResults(),time:Date.now()}));
      }
    } catch { /* A query never falls back to the destination URL. */ }
  });
}
const icons:Record<string,string>={tools:'blocks',games:'gamepad-2',problems:'code-xml',samples:'flask-conical'};
function icon(name:string) {
  const ns='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(ns,'svg'),use=document.createElementNS(ns,'use');
  svg.setAttribute('class','ui-icon');
  svg.setAttribute('width','17'); svg.setAttribute('height','17');
  svg.setAttribute('stroke','currentColor'); svg.setAttribute('stroke-width','1.8');
  svg.setAttribute('stroke-linecap','round'); svg.setAttribute('stroke-linejoin','round');
  svg.setAttribute('fill','none');svg.setAttribute('aria-hidden','true');
  use.setAttribute('href','/design/icons.svg#'+name);
  svg.append(use);
  return svg;
}
function resource([title,href,kind,_,action]:Extra, symbol=icons[kind]){
  const li=document.createElement('li'),link=document.createElement('a');
  const name=document.createElement('span'),meta=document.createElement('small');
  if(kind==='problems'){
    const current = document.querySelector<HTMLSelectElement>('#bank-mode, #lab-mode')?.value;
    const mode = current || practiceLanguage(href.endsWith('/py') ? 'py' : 'js');
    href = href.replace(/\/(py|js)$/, '/'+mode);
  }
  if(new URLSearchParams(location.search).get('study')==='solo' && /^ai\/lab\/(code|algorithms)\//.test(href)){
    href = href.replace(/^(ai\/lab\/[^/]+\/)/,'$1?study=solo');
  }
  link.href=(zh?'/zh/':'/')+href;
  name.textContent=title;
  meta.textContent=action || labels[kind];
  if(kind==='pages')link.dataset.direct='';
  link.append(icon(symbol),name,meta);li.append(link);
  return li;
}
// The first batch offers distinct destinations. Later batches keep the full ranking.
function firstPage<T extends {score:number;group:string}>(items:T[]) {
  if (scope!=='all'||items.length<2) return items;
  const chosen=new Set<T>([items[0]]);
  for(const group of ['pages','series','problems','articles','reading','tools','games']) {
    const hit=items.find(entry=>entry.group===group);
    if (hit) chosen.add(hit);
  }
  return [...chosen,...items.filter(item=>!chosen.has(item))];
}
const batch = 8;
let limit = batch;
let revision = 0;

function section(row: ArticleRecord) {
  if (row.id.startsWith('reading:')) return zh ? '阅读室' : 'Reading Room';
  if (row.id.startsWith('blog:energy-')) return zh?'储能与电力交易':'Energy';
  if (row.record) return zh ? '实验样本' : 'Lab sample';
  if (row.ai) return zh ? 'AI 专栏' : 'AI Desk';
  return zh ? '技术文章' : 'Tech articles';
}

function rank(records: ReturnType<typeof prepare>[], query: string, words:string[]) {
  const matches = [];
  for (const {row,title,fields,chapters} of records) {
    const direct = words.every(word => hasTerm(fields,word));
    let score = title === query ? 6 : hasTerm(title,query) ? (title.startsWith(query)?4:3) :
      words.some(word => hasTerm(title,word)) ? 1 : 0;
    let chapter: Chapter | undefined;
    for (const {entry:section,names,exact:values} of chapters ?? []) {
      if (!words.every(word => hasTerm(fields,word) || hasTerm(names,word))) continue;
      const exact = values.includes(query);
      const weight = exact ? 5 : hasTerm(names,query) ? 2 : 0;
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
  link.append(icon(row.record?'flask-conical':row.id.startsWith('reading:')?'book-open':row.ai?'sparkles':'newspaper'),name,meta);
  li.append(link);
  return li;
}

let timer:number|undefined;
function cancelDelay(){
  if(timer!==undefined)window.cancelAnimationFrame(timer);
  timer=undefined;
}
async function update() {
  cancelDelay();
  const query = search.value.trim();
  if(edit) edit.querySelector('bdi')!.textContent=query;
  suggest.hidden=true;
  const seq = ++revision;
  if (home) saveSearch(rememberResults());
  results.hidden = !query;
  if (limit===batch) results.scrollTop=0;
  updateAssistant();
  more.hidden = true;
  list.replaceChildren();
  if (!query) return;
  summary.textContent = zh ? '正在搜索…' : 'Searching…';
  try {
    const [rows,records,extras] = await catalogue(scope);
    if (seq !== revision) return;
    const needle=aiQuery(query);
    const words=needle.split(/\s+/);
    const matches=rank(rows.concat(records),needle,words).flatMap(({row,score,chapter})=>{
      const group=row.record?'samples':row.id.startsWith('reading:')?'reading':'articles';
      return scope==='all'||scope===group ? [{score,group,create:()=>result(row,chapter)}] : [];
    });
    if(scope==='all'||scope==='pages'){
      for(const {label,href,keys,icon} of destinations){
        const tags=normalize(keys);
        if(needle.length<2 || !words.every(w=>hasTerm(tags,w))) continue;
        const exact=normalize(label)===needle || tags.split(' ').includes(needle);
        matches.push({score:exact?10:2,group:'pages',create:()=>resource([label,href,'pages',keys],icon)});
      }
    }
    const terms=words.some(word=>/[+#]/.test(word)||isAcronym(word)) ? [] : words.map(compact).filter(Boolean);
    for(const {item,label,fields,tool} of extras){
      const group=item[2];
      if(scope!=='all'&&scope!==group)continue;
      const number=group==='problems' && /^\d{1,3}$/.test(needle) && label.startsWith(needle.padStart(3,'0')+' ');
      const toolMatch=tool && terms.length && terms.every(w=>tool.includes(w));
      if(number||toolMatch||words.every(w=>hasTerm(fields,w)))matches.push({
        score:number || label===needle || label.replace(/^\d+\s+/,'')===needle?8:label.startsWith(needle)?5:label.includes(needle)?3:1,
        group:group==='samples'?'series':group,create:()=>resource(item)
      });
    }
    matches.sort((a,b)=>Number(a.group==='samples')-Number(b.group==='samples')||b.score-a.score);
    summary.textContent = matches.length
      ? (zh ? '找到 ' + matches.length + ' 项' : matches.length + (matches.length === 1 ? ' result' : ' results'))
      : scope==='all' ? (zh ? '没有找到结果。试试较短的词，或用空格分开关键词。' : 'No results. Try a shorter phrase or separate the keywords with spaces.')
      : (zh ? '当前分类没有结果，试试「全部」。' : 'No results in this category. Try All.');
    const alternative=!matches.length && correction(needle);
    if (alternative) {
      suggest.dataset.term=alternative;
      suggest.textContent=(zh?'改搜 ':'Try ')+alternative;
      suggest.hidden=false;
    }
    const sorted=words.some(isAcronym)?matches:firstPage(matches);
    list.replaceChildren(...sorted.slice(0, limit).map(entry=>entry.create()));
    more.hidden = matches.length <= limit;
    more.textContent = zh ? '显示更多' : 'Show more';
  } catch {
    if (seq !== revision) return;
    if(scope==='all'||scope==='pages'){
      for(const {label,href,keys,icon} of destinations){
        if(hasTerm(normalize(keys),aiQuery(query)))list.append(resource([label,href,'pages',keys],icon));
      }
    }
    summary.textContent = zh ? '目录加载失败，仍可浏览下方选文。' : 'Search is unavailable. You can still browse the selections below.';
    more.hidden = false;
    more.textContent = zh ? '重试' : 'Retry';
  }
}

for (const tab of results.querySelectorAll<HTMLButtonElement>('[data-scope]')){
  tab.onclick=()=>{
    resetShare();
    scope=tab.dataset.scope!;
    results.querySelectorAll('[data-scope]').forEach(b=>b.setAttribute('aria-pressed',String(b===tab)));
    limit=batch;
    void update();
  };
}
// Only an activated result gets a return point. Never put header queries in another page's URL.
type ReturnPoint = { query:string; scope:string; limit:number; href:string };
function forgetReturn(){
  if(!history.state?.libraryReturn)return;
  const {libraryReturn,...rest}=history.state;
  history.replaceState(rest,'');
}
list.addEventListener('click',event=>{
  const link=(event.target as Element).closest('a');
  if (!link||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const libraryReturn:ReturnPoint={query:search.value.trim(),scope,limit,href:link.href};
  history.replaceState({...history.state,libraryReturn},'');
});
function allScopes(){
  scope='all';
  results.querySelectorAll<HTMLElement>('[data-scope]').forEach(tab=>tab.setAttribute('aria-pressed',String(tab.dataset.scope==='all')));
}
function clear() {
  resetShare();
  forgetReturn();
  allScopes();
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
const share = results.querySelector<HTMLButtonElement>('[data-share-query]');
const shareLabel=share?.textContent??'';
let shareVersion=0;
let shareTimeout:number|undefined;
function resetShare() {
  shareVersion++;
  window.clearTimeout(shareTimeout);
  if(share) share.textContent=shareLabel;
}
window.addEventListener('pagehide',resetShare);
share?.addEventListener('click', async () => {
  if (!search.value.trim()) return;
  resetShare();
  const version=shareVersion;
  const url = new URL(location.pathname, location.origin);
  url.searchParams.set('q', search.value.trim());
  if (scope !== 'all') url.searchParams.set('scope',scope);
  try {
    await navigator.clipboard.writeText(url.href);
    if(version!==shareVersion) return;
    share.textContent = zh ? '已复制' : 'Copied';
    shareTimeout=window.setTimeout(resetShare,1500);
  } catch {
    if(version!==shareVersion) return;
    window.prompt(zh ? '复制含搜索词的链接' : 'Copy link with your search term', url.href);
  }
});
more.addEventListener('click', async () => {
  const before = list.children.length;
  if (before) limit += batch;
  await update();
  list.querySelectorAll('a')[before]?.focus();
});
function schedule(){
  resetShare();
  if(edit) edit.querySelector('bdi')!.textContent=search.value.trim();
  suggest.hidden=true;
  forgetReturn();
  cancelDelay();
  revision++;
  limit=batch;
  if(!search.value.trim()) {allScopes();void update();return;}
  // Never let a click or Enter activate the previous query while input settles.
  if(list.childElementCount)list.replaceChildren();
  more.hidden=true;
  // Batch a short burst without queuing a delayed timer behind layout work.
  const deadline=performance.now()+75;
  function flush(){
    if(performance.now()<deadline)timer=window.requestAnimationFrame(flush);
    else void update();
  }
  timer=window.requestAnimationFrame(flush);
}
search.addEventListener('input', event => {
  if (!(event as InputEvent).isComposing) schedule();
});
search.addEventListener('compositionstart',()=>{resetShare();cancelDelay();revision++});
search.addEventListener('compositionend',schedule);
search.addEventListener('keydown', event => {
  if (event.isComposing || event.keyCode===229) return;
  if (event.key === 'Escape') { event.preventDefault();clear(); }
  if (event.key === 'ArrowDown' || event.key === 'Enter') {
    event.preventDefault();
    const open=()=>{
      const first=list.querySelector('a');
      if(event.key==='Enter') first?.click();else first?.focus();
    };
    if(timer!==undefined || (!list.childElementCount && search.value.trim())){
      const task=update(), seq=revision;
      void task.then(()=>{if(seq===revision && document.activeElement===search)open()});
    } else open();
  }
});
document.addEventListener('keydown', event => {
  if (event.defaultPrevented || (event.key==='/' && document.getElementById('tool-search-input'))) return;
  if (event.isComposing || event.keyCode===229 || event.altKey || (event.ctrlKey || event.metaKey ? event.key.toLowerCase()!=='k' : event.key!=='/')) return;
  if (!(event.target instanceof Element) || event.target.closest('input,textarea,select,[contenteditable],[role="textbox"]')) return;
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
    const target=e.target as Element;
    if (detail && target.closest('a[data-language-switch]')) return;
    if (!target.closest('.desk-search')) {cancelDelay();revision++;results.hidden=true;}
  });
  search.addEventListener('focus',()=>{if(search.value)void update()});
}
async function restoreSearch(){
  const point=history.state?.libraryReturn as ReturnPoint|undefined;
  forgetReturn();
  if(point && (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming)?.type==='back_forward'){
    search.value=point.query.slice(0,100);
    scope=point.scope;
    limit=point.limit;
    results.querySelectorAll<HTMLElement>('[data-scope]').forEach(tab=>tab.setAttribute('aria-pressed',String(tab.dataset.scope===scope)));
    const task=update(),seq=revision;
    await task;
    if(seq!==revision)return;
    const link=[...list.querySelectorAll('a')].find(el=>el.href===point.href);
    if(link){link.focus({preventScroll:true});link.scrollIntoView({block:'nearest'});}
    else search.focus();
    return;
  }
  if(initial?.query){
    search.value=initial.query.slice(0,100);
    const tabs=[...results.querySelectorAll<HTMLElement>('[data-scope]')];
    scope=tabs.find(tab=>tab.dataset.scope===initial.scope)?.dataset.scope??'all';
    tabs.forEach(tab=>tab.setAttribute('aria-pressed',String(tab.dataset.scope===scope)));
    limit=initial.limit??batch;
    const task=update(), seq=revision;
    await task;
    if(seq!==revision)return;
    results.scrollTop=initial.top??0;
    const link=list.querySelectorAll('a')[initial.focus??-1];
    if(link){link.focus({preventScroll:true});link.scrollIntoView({block:'nearest'});}
    return;
  }
  if (location.hash === '#library-search') search.focus();
  void update();
}
window.addEventListener('pageshow',e=>{
  if(e.persisted && history.state?.libraryReturn){
    const link=[...list.querySelectorAll('a')].find(el=>el.href===history.state.libraryReturn.href);
    forgetReturn();
    link?.focus({preventScroll:true});
  }
});
void restoreSearch();
