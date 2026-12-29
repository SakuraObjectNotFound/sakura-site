import type { ShelfBookmarks } from '../community/reader-panel';
import { downloadDraft, draftHref, removeDraft, withDraftLock } from '../lab/code-drafts';
import { languageLink, passStudyState, takeStudyState } from './study-switch';

// Only index metadata. Read a saved draft on explicit export or deletion.
const zh = document.documentElement.lang.startsWith('zh');
const tr = (cn:string, en:string) => zh ? cn : en;
const root = zh ? '/zh/' : '/';
const count = (kind:string) => document.querySelector<HTMLElement>('[data-device-count="'+kind+'"]')!;
const lab = document.querySelector<HTMLAnchorElement>('[data-device-draft]')!;
const editor = lab.href;
const label = lab.querySelector('small')!;
const initial = label.textContent;
const shelf = document.querySelector<HTMLElement>('[data-shelf]')!;
const query = shelf.querySelector<HTMLInputElement>('[data-shelf-query]')!;
const type = shelf.querySelector<HTMLSelectElement>('[data-shelf-type]')!;
const toggle = shelf.querySelector<HTMLButtonElement>('[data-shelf-toggle]')!;
const results = shelf.querySelector<HTMLElement>('#shelf-results')!;
const status = shelf.querySelector<HTMLElement>('[data-shelf-status]')!;
const list = shelf.querySelector<HTMLElement>('[data-shelf-list]')!;
const clear = shelf.querySelector<HTMLButtonElement>('[data-shelf-clear]')!;
const more = shelf.querySelector<HTMLButtonElement>('[data-shelf-more]')!;
const message = shelf.querySelector<HTMLElement>('[data-shelf-message]')!;
const source = shelf.querySelector<HTMLElement>('[data-shelf-source]')!;
const login = shelf.querySelector<HTMLElement>('[data-shelf-login]')!;
const explore = shelf.querySelector<HTMLAnchorElement>('[data-shelf-explore]')!;
const reader = document.querySelector<HTMLElement>('#reader')!;
const kinds = {
  articles: tr('文章','Article'),
  drafts: tr('草稿','Draft'),
  tools: tr('工具','Tool'),
  games: tr('游戏','Game'),
};
type Kind = keyof typeof kinds;
type DraftRef = {key:string;id:string;mode:string;solo:boolean};
type Entry = { kind:Kind; title:string; href:string; keywords?:string; draft?:DraftRef };
let bookmarks:ShelfBookmarks = {account:false,links:null};
let local:Entry[] = [];
let localNote = '';
const pageSize = 8;
let limit = pageSize;
type ShelfView={type:string;query:string;limit:number;item?:string};
const resume=takeStudyState<ShelfView>('shelf')??history.state?.shelfView;
let anchor:string|undefined;
let removed=false;
let loaded=false;
function restore(view:ShelfView){
  if([...type.options].some(option=>option.value===view.type))type.value=view.type;
  query.value=view.query;
  limit=Math.max(pageSize, Number(view.limit)||pageSize);
  anchor=view.item;
}
function view(item?:string):ShelfView{
  return {type:type.value,query:query.value,limit,item};
}
function remember(item?:string){
  history.replaceState({...history.state,shelfView:results.hidden?null:view(item)},'');
}
if(resume)restore(resume);
list.addEventListener('click',event=>{
  const link=event.target instanceof Element&&event.target.closest('a');
  if(link && !event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.shiftKey)
    remember(link.closest('li')?.dataset.entry);
});
document.addEventListener('click',event=>{
  const link=languageLink(event);
  if(!link || results.hidden)return;
  const visible=[...list.children].find(row=>{
    const rect=row.getBoundingClientRect();
    return rect.top>=60 && rect.top<innerHeight-60;
  }) as HTMLElement|undefined;
  passStudyState('shelf',view(visible?.dataset.entry));
});

function draftControls(row:HTMLElement,ref:DraftRef,title:string) {
  const wrapper=document.createElement('div');
  wrapper.className='shelf-draft-actions';
  const modeName=ref.solo?tr('独立练习','Solo'):tr('普通练习','Standard');
  for(const action of ['export','delete']){
    const button=document.createElement('button');
    button.type='button';
    button.dataset.draftAction=action;
    button.textContent=action==='export'?tr('导出','Export'):tr('删除','Delete');
    button.setAttribute('aria-label',[button.textContent,modeName,title].join(' · '));
    button.onclick=async()=>{
      try{
        const source=localStorage.getItem(ref.key);
        if(source===null){await updateActivity();return}
        if(action==='export'){
          downloadDraft(source,ref.id,ref.mode,ref.solo);
          return;
        }
        if(!confirm(tr('删除这份本机草稿？进度和其他模式不变。','Delete this local draft? Progress and other modes stay unchanged.')+'\n'+modeName+' · '+title))return;
        await withDraftLock(ref.key,()=>{
          if(localStorage.getItem(ref.key)!==source)throw Error('Changed');
          removeDraft(ref.key);
        });
        await updateActivity();
        message.textContent=tr('已删除本机草稿。','Local draft deleted.');
        type.focus({preventScroll:true});
      }catch{message.textContent=tr('草稿已更新或无法访问，请刷新后重试。','Draft changed or unavailable. Refresh and try again.')}
    };
    wrapper.append(button);
  }
  row.append(wrapper);
}

function render() {
  const articles:Entry[] = (bookmarks.links ?? []).map(item => ({...item,kind:'articles'}));
  const all = articles.concat(local);
  const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = type.value !== 'all' || words.length > 0;
  const matches = all.filter(item => {
    if (type.value==='solo'?!item.draft?.solo:type.value !== 'all' && item.kind !== type.value) return false;
    const text = [item.title, kinds[item.kind], item.keywords].join(' ').toLowerCase();
    return words.every(word => text.includes(word));
  });
  clear.hidden = !filtered;
  more.hidden = matches.length <= limit;
  status.textContent = matches.length
    ? tr('共 '+matches.length+' 项','Found '+matches.length+' '+(matches.length===1?'item':'items'))
    : filtered ? tr('没有匹配项，试试其他关键词或类型。','No matches. Try a different keyword or type.')
    : tr('还没有收藏或草稿。','No bookmarks or drafts yet.');
  const entries = document.createDocumentFragment();
  for (const item of matches.slice(0, limit)) {
    const row = document.createElement('li');
    row.dataset.entry=item.draft?.key??item.href.replace(/^\/zh\//,'/');
    const link = document.createElement('a');
    link.href = item.href;
    const title = document.createElement('span');
    const mode = item.draft?.solo ? tr('独立','Solo') : tr('普通','Standard');
    title.textContent = (item.draft ? mode+' · ' : '') + item.title;
    const meta = document.createElement('small');
    const origin = item.kind === 'articles'
      ? bookmarks.account ? tr('账号阅读档案','Account profile') : tr('本机阅读档案','Local reading profile')
      : tr('当前浏览器','This browser');
    meta.textContent = (item.draft?.solo?tr('独立练习草稿','Solo draft'):kinds[item.kind])+' · '+origin;
    link.append(title,meta);
    row.append(link);
    if(item.draft)draftControls(row,item.draft,item.title);
    entries.append(row);
  }
  const focused=list.querySelector<HTMLElement>('li:focus-within')?.dataset.entry;
  list.replaceChildren(entries);
  const target=anchor??focused;
  if(target){
    const row=[...list.children].find(row=>(row as HTMLElement).dataset.entry===target);
    if(row){
      const link=row.querySelector('a')!;
      requestAnimationFrame(()=>{
        if(!link.isConnected||!results.contains(link))return;
        link.focus({preventScroll:true});
        link.scrollIntoView({block:'center'});
        anchor=undefined;
      });
    }else if(anchor?.startsWith('sakura:code:')&&loaded&&!localNote&&!local.some(entry=>entry.draft?.key===anchor)){
      removed=true;
      anchor=undefined;
      remember();
      requestAnimationFrame(()=>shelf.scrollIntoView({block:'start'}));
    }
  }
  message.textContent = localNote || (removed?tr('刚打开的草稿已删除，列表已更新。','The draft you opened was deleted. The list has been updated.'):'');
  source.textContent = !bookmarks.links
    ? tr('阅读档案尚未载入。','Reading profile not loaded yet.')
    : bookmarks.account ? tr('文章来自账号，草稿和星标只在本机。','Bookmarks are from your account. Drafts and stars stay here.')
    : tr('当前显示本机记录。','Showing this browser’s records.');
  login.hidden = bookmarks.account;
  explore.hidden = matches.length > 0;
  const destinations:Record<string,[string,string]> = {
    drafts:['ai/lab/code/',tr('开始练习','Start practising')],
    solo:['learn/?study=solo#java',tr('开始独立练习','Start solo practice')],
    games:['play/',tr('浏览游戏','Browse games')],
    tools:['tool/',tr('浏览工具','Browse tools')],
  };
  const [path,text] = destinations[type.value] ?? ['blog/',tr('浏览文章','Explore articles')];
  explore.href = root+path;
  explore.textContent = text;
}

function expand(open:boolean) {
  results.hidden = !open;
  toggle.setAttribute('aria-expanded',String(open));
  toggle.textContent = open ? tr('收起书架','Collapse shelf') : tr('展开书架','Browse shelf');
  if (open) render();
}
function filter() {
  anchor = undefined;
  removed=false;
  limit = pageSize;
  expand(true);
  if(history.state?.shelfView)remember();
}
query.addEventListener('input',filter);
query.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.isComposing) filter();
});
type.addEventListener('change',filter);
toggle.addEventListener('click',()=>{
  expand(results.hidden);
  if(results.hidden)remember();
});
clear.addEventListener('click',() => {
  query.value = '';
  type.value = 'all';
  filter();
  query.focus();
});
more.addEventListener('click',() => {
  const first = limit;
  limit += pageSize;
  render();
  list.querySelectorAll('a')[first]?.focus();
});
reader.addEventListener('desk-bookmarks', event => {
  bookmarks = (event as CustomEvent<ShelfBookmarks>).detail;
  if (!bookmarks.links) {
    list.replaceChildren();
  }
  if (!results.hidden) render();
});
reader.dispatchEvent(new Event('desk-shelf-ready'));
shelf.hidden = false;

const keys = ['sakura:algorithms:v1','sakura-toolbox-favorites','sakura-arcade-favorites','desk-last-draft'];
const draftPrefix = 'sakura:code:v1:';
const languages = {js:'JavaScript', ts:'TypeScript', java:'Java', py:'Python'};
function readIds(key:string):Set<string> {
  try {
    const ids = JSON.parse(localStorage.getItem(key) || '[]');
    return new Set(Array.isArray(ids) ? ids : []);
  } catch { return new Set(); }
}
let version = 0;
let directory:string[][] | undefined;
async function updateActivity() {
  const current = ++version;
  loaded=false;
  lab.href = editor;
  label.textContent = initial;
  local = [];
  localNote = '';
  try {
    // Only inspect key names. Match each task and language to the public directory.
    const draftKeys = new Set<string>();
    for (let i=0; i<localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(draftPrefix)) draftKeys.add(key);
    }
    const [done,tools,games] = keys.slice(0,3).map(readIds);
    let last:string | undefined;
    try {
      const metadata = JSON.parse(localStorage.getItem('desk-last-draft') || 'null');
      if (metadata) last = draftPrefix+metadata.id+':'+metadata.mode;
    } catch { /* The shortcut is optional. */ }
    if (!directory && (draftKeys.size || done.size || tools.size || games.size)) {
      const response = await fetch('/discovery/' + (zh?'zh':'en') + '.json');
      if (!response.ok) throw new Error('catalogue');
      const rows = await response.json();
      if (current !== version) return;
      directory = rows;
    }
    let passed = 0;
    const rows=directory?.slice()??[];
    rows.push([tr('自由编程','Scratchpad'),'ai/lab/code/#scratch','problems','scratch']);
    for (const [title,href,kind,keywords] of rows) {
      if (kind === 'problems' && href.startsWith('ai/lab/code/#')) {
        const id = href.split('#')[1].split('/')[0];
        if (href.endsWith('/py') && done.has(id)) passed++;
        if (!draftKeys.size) continue;
        for (const [mode,language] of Object.entries(languages)) for(const solo of [false,true]){
          const key = draftPrefix+id+':'+mode+(solo?':solo':'');
          if (!draftKeys.delete(key)) continue;
          const row:Entry = {kind:'drafts', title:title+' · '+language, href:draftHref(root,id,mode,solo),
            keywords:[keywords,id,mode,solo?'独立练习 solo':'普通练习 standard'].join(' '),draft:{id,mode,key,solo}};
          if (last === key) {
            lab.href = row.href;
            label.textContent = tr('草稿 · ','Draft · ') + title + ' · ' + mode;
            local.unshift(row);
          } else local.push(row);
        }
      } else if ((kind === 'tools' && href.startsWith('tool/')) || (kind === 'games' && href.startsWith('play/'))) {
        const ids = kind === 'tools' ? tools : games;
        if (ids.has(href.split('#')[1] || href.split('/')[1])) {
          local.push({kind,title,href:root+href,keywords});
        }
      }
    }
    count('problems').textContent = passed + ' / ' + count('problems').dataset.total + tr(' 已通过',' solved');
    for (const kind of ['tools','games']) {
      count(kind).textContent = local.filter(row => row.kind === kind).length + tr(' 项收藏',' starred');
    }
  } catch {
    if (current !== version) return;
    localNote = tr('本机存储或目录暂不可用，请通过下方入口访问。','Local storage or the catalogue is unavailable. Use the shortcuts below.');
  }
  loaded=true;
  if (!results.hidden) render();
}
window.addEventListener('pageshow',()=>{
  if(history.state?.shelfView)restore(history.state.shelfView);
  void updateActivity();
});
window.addEventListener('storage', event => {
  if (!event.key || keys.includes(event.key) || event.key.startsWith(draftPrefix)||event.key.startsWith('sakura:draft-path:v1:')) void updateActivity();
});

if(resume)expand(true);
function showLinkedShelf(){
  if(location.hash==='#shelf'){
    if(results.hidden) toggle.click();
    if(!anchor)requestAnimationFrame(()=>shelf.scrollIntoView({block:'start'}));
  }
}
window.addEventListener('hashchange',showLinkedShelf);
window.addEventListener('pageshow',showLinkedShelf);
