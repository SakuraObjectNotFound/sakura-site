import { api } from './account';
import { forumHref } from './boards';

type Activity = { replies: number; last_at: number; readers?: number; returning_readers?:number; first_reply?:number };
type Match = { id:number; excerpt:string };
export type Filters = { q: string; view: string; scope:'all'|'topics' };

export function backToList(lang: 'zh'|'en', board: string, params: URLSearchParams) {
  const path = new URL(forumHref(lang, params.get('origin') === 'all' ? '' : board), location.origin);
  for (const name of ['q','view','shown','at','scope','depth']) {
    const value = params.get(name);
    if (value) path.searchParams.set(name, value);
  }
  return path.pathname + path.search;
}

export function rememberList(url: URL, anchor: string, board: string) {
  const params = new URLSearchParams(location.search);
  for (const name of ['q','view','shown','scope']) {
    const value = params.get(name);
    if (value) url.searchParams.set(name, value);
    else url.searchParams.delete(name);
  }
  if (!board) url.searchParams.set('origin', 'all');
  url.searchParams.set('at', anchor);
  return url.pathname + url.search + url.hash;
}

export function directory(lang: 'zh'|'en', board: string, picks: HTMLElement, cards: HTMLElement[],
  filters: Filters, refresh: () => void, write: () => void) {
  const zh = lang === 'zh';
  const tools = document.querySelector<HTMLElement>('[data-forum-search]')!;
  const query = tools.querySelector<HTMLInputElement>('input[type=search]')!;
  const scope=tools.querySelector<HTMLElement>('[data-forum-scope]')!;
  const include=scope.querySelector('input')!;
  const feedback=picks.querySelector<HTMLElement>('[data-forum-counts]')!;
  const retry=picks.querySelector<HTMLButtonElement>('[data-forum-retry]')!;
  const heading=picks.querySelector<HTMLElement>('[data-pick-heading]')!;
  const summary=document.querySelector<HTMLElement>('[data-board-summary]')!;
  const about=document.querySelector<HTMLButtonElement>('[data-board-toggle]')!;
  if(board) {
    about.hidden=false;
    about.onclick=()=>{
      const open=summary.classList.toggle('expanded');
      about.setAttribute('aria-expanded',String(open));
    };
    const selected=document.querySelector<HTMLElement>('[data-forum-board][aria-current]');
    const keepBoardVisible=()=>{
      if(!selected)return;
      const strip=selected.parentElement!;
      const rect=selected.getBoundingClientRect();
      const bounds=strip.getBoundingClientRect();
      if(rect.right>bounds.right || rect.left<bounds.left)
        strip.scrollLeft+=rect.left-bounds.left-(bounds.width-rect.width)/2;
    };
    keepBoardVisible();
    window.addEventListener('resize',keepBoardVisible);
  }
  const view = tools.querySelector('select')!;
  if (board && board!=='technology') {
    view.querySelector('option[value=solved]')?.remove();
    if(filters.view==='solved')filters.view='new';
  }
  include.checked=filters.scope==='all';
  const reset = tools.querySelector<HTMLButtonElement>('[data-forum-reset]')!;
  const list = picks.querySelector<HTMLElement>('.forum-pick-list')!;
  const batches = picks.querySelector<HTMLElement>('.forum-batches')!;
  const next = batches.querySelector<HTMLButtonElement>('[data-forum-next]')!;
  const less = batches.querySelector<HTMLButtonElement>('[data-forum-less]')!;
  const status = picks.querySelector<HTMLElement>('[data-pick-status]')!;
  const params = new URLSearchParams(location.search);
  const anchor = params.get('at');
  const batch = 5;
  let shown = Math.max(batch, Math.min(cards.length, Number(params.get('shown')) || batch));
  let activity: Record<string, Activity> | undefined;
  const matching = cards.filter(card => !board || card.dataset.board === board);
  let matches:Record<string,Match>={};
  let generation=0;
  const normalize=(s:string)=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
  const names = new Map(matching.map(c => [c, {
    primary:normalize([c.querySelector('h3')?.textContent,c.querySelector('p')?.textContent,
      c.querySelector('[data-pick-source]')?.textContent].join(' ')),
    other:normalize([c.dataset.altTitle,c.dataset.altDetail,c.dataset.altSource].join(' ')),
  }]));
  const info = (el: HTMLElement) => activity?.[el.dataset.pickThread!];
  const switches = document.querySelectorAll<HTMLAnchorElement>('a[data-language-switch]');
  const date = new Intl.DateTimeFormat(lang, {month:'short',day:'numeric'});
  tools.hidden = false;
  query.value = filters.q;
  view.value = filters.view;
  // All questions are available without JS. Enhance the list with small batches.
  list.replaceChildren(...matching);
  picks.querySelector('[data-forum-more]')?.remove();
  tools.querySelector('[data-forum-post]')!.addEventListener('click', write);

  function draw() {
    const search=normalize(filters.q);
    const countUnknown=!activity && (filters.view==='waiting'||filters.view==='active');
    const visible = matching.filter(card => {
      const name=names.get(card)!;
      const own=name.primary.includes(search);
      const alternate=name.other.includes(search);
      card.querySelector<HTMLElement>('[data-language-hit]')!.hidden=own || !alternate;
      const hit=matches[card.dataset.pickThread!];
      if(!own && !alternate && !hit)return false;
      if(filters.view==='waiting' && activity && info(card)?.replies)return false;
      if(filters.view==='active' && activity && !info(card)?.replies)return false;
      return filters.view!=='solved';
    });
    if (filters.view === 'active') visible.sort((a,b) => (info(b)?.last_at || 0) - (info(a)?.last_at || 0));
    scope.hidden=!search;
    const mode=countUnknown?'new':filters.view;
    heading.textContent=mode==='active'?(zh?'最近有回复的选题':'Recently discussed'):
      mode==='waiting'?(zh?'还没人接话':'Awaiting a first reply'):
      mode==='solved'?(zh?'已解决的技术求助':'Solved questions'):
      search?(zh?'匹配的选题':'Matching picks'):(zh?'编辑精选':'Editor’s picks');
    const reader=document.querySelector<HTMLElement>('.community-heading h2');
    if(reader)reader.textContent=(zh?'读者主题':'Reader topics')+' · '+
      (filters.view==='new'?(zh?'最新发布':'Newest'):view.selectedOptions[0].textContent);
    const visibleSet = new Set(visible.slice(0, shown));
    const filtered = Boolean(filters.q || filters.view !== 'new');
    const current = new URL(location.href);
    for (const [key,value] of Object.entries({ q:filters.q, view:filters.view==='new'?'':filters.view, scope:filters.scope==='topics' && filters.q?'topics':'', shown:shown>batch?String(shown):'' })) {
      if (value) current.searchParams.set(key,value);
      else current.searchParams.delete(key);
    }
    history.replaceState(history.state,'',current);
    for (const toggle of switches) {
      const url = new URL(toggle.href);
      url.search = current.search;
      toggle.href = url.href;
    }
    document.querySelectorAll<HTMLAnchorElement>('[data-forum-board]').forEach(link => {
      const url = new URL(forumHref(lang, link.dataset.forumBoard),location.origin);
      if (filters.q) url.searchParams.set('q', filters.q);
      if (filters.q && filters.scope==='topics') url.searchParams.set('scope','topics');
      if (filters.view!=='new') url.searchParams.set('view', filters.view);
      link.href = url.href;
    });
    for (const card of matching) {
      card.hidden = !visibleSet.has(card);
      const stats = info(card);
      const label = card.querySelector<HTMLElement>('[data-pick-activity]')!;
      label.hidden = !activity;
      label.textContent = stats ? (zh ? stats.replies+' 条回复 · ' : stats.replies+(stats.replies===1?' reply · ':' replies · '))+
        date.format(stats.last_at*1000) : (zh?'还没有读者发言':'No reader replies yet');
      if(stats && stats.readers!==undefined) {
        label.textContent += stats.readers
          ? (zh?' · '+stats.readers+' 位读者':' · '+stats.readers+(stats.readers===1?' reader':' readers'))
          : (zh?' · 等待读者接话':' · Awaiting a reader');
        if(stats.returning_readers)label.textContent+=zh?' · '+stats.returning_readers+' 人跨日回复':' · '+stats.returning_readers+' returned another day';
        if(stats.first_reply)label.title=(zh?'首条读者回复 · ':'First reader reply · ')+date.format(stats.first_reply*1000);
      }
      const hit=matches[card.dataset.pickThread!];
      const direct=card.querySelector<HTMLAnchorElement>('[data-pick-hit]')!;
      direct.hidden=!hit;
      direct.textContent='';
      if(hit) {
        const path=new URL(card.querySelector<HTMLAnchorElement>('h3 a')!.href);
        path.searchParams.set('post',String(hit.id));
        direct.href=rememberList(path,card.id,board);
        direct.textContent=(zh?'回复 #':'Reply #')+hit.id+' · '+hit.excerpt;
      }
      for (const link of card.querySelectorAll<HTMLAnchorElement>('h3 a, .discuss-link')) {
        link.href = rememberList(new URL(link.href), card.id, board);
      }
    }
    const order = [...visible, ...matching.filter(card => !visible.includes(card))];
    if (order.some((el,i) => list.children[i]!==el)) list.replaceChildren(...order);
    reset.hidden = !filtered;
    status.hidden=!filtered || countUnknown;
    status.textContent = filters.view==='solved'
      ? (zh?'已解决的技术求助列在下方。':'Solved technical questions are listed below.')
      : filters.view==='active' && !visible.length
        ? (zh?'暂无符合条件的选题回复。可切换到编辑精选参与讨论。':'No recent replies here. Try the editor’s picks.')
        : (zh?'匹配 '+visible.length+' 个选题，读者主题见下方。':visible.length+' matching picks. Reader topics are below.');
    next.hidden = visible.length <= shown;
    less.hidden = shown <= batch;
    batches.hidden = next.hidden && less.hidden;
    const count=Math.max(0,Math.min(batch,visible.length-shown));
    next.textContent = zh ? '再看 '+count+' 个话题' : 'Show '+count+' more';
    picks.querySelector<HTMLElement>('.forum-note')!.hidden=filtered && !visible.length;
  }

  let timer = 0;
  function change(immediate: boolean) {
    clearTimeout(timer);
    filters.q = query.value.trim();
    filters.view = view.value;
    filters.scope=include.checked?'all':'topics';
    matches={};
    generation++;
    if(!filters.q){include.checked=true;filters.scope='all'}
    shown = batch;
    const url = new URL(location.href);
    url.searchParams.delete('at');
    history.replaceState(history.state,'',url);
    draw();
    const run=()=>{refresh();void loadStats()};
    if (immediate) run();
    else timer = window.setTimeout(run, 300);
  }
  query.addEventListener('input', () => change(false));
  query.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)change(true)});
  view.addEventListener('change', () => change(true));
  include.addEventListener('change',()=>change(true));
  reset.addEventListener('click',()=>{ query.value='';view.value='new';change(true);query.focus() });
  next.addEventListener('click',()=>{
    const previous = new Set(matching.filter(c => !c.hidden));
    shown += batch;
    draw();
    const first = [...list.querySelectorAll<HTMLElement>('[data-pick]:not([hidden])')].find(c=>!previous.has(c));
    first?.querySelector('a')?.focus({preventScroll:true});
    first?.scrollIntoView({block:'start'});
  });
  less.addEventListener('click',()=>{shown=batch;draw();picks.scrollIntoView({block:'start'})});
  draw();
  const locate = () => {
    if (!anchor || !anchor.startsWith('pick-') || !new URLSearchParams(location.search).has('at')) return;
    const el = document.getElementById(anchor);
    if (el && !el.hidden) el.scrollIntoView({block:'center'});
  };
  if (filters.view !== 'active' && filters.view !== 'waiting') requestAnimationFrame(locate);
  const keys = matching.map(c=>c.dataset.pickThread).join(',');
  async function loadStats() {
    const current=++generation;
    retry.hidden=true;
    const searching=filters.q && filters.scope==='all';
    const url='topics?threads='+encodeURIComponent(keys)+(searching?'&q='+encodeURIComponent(filters.q):'');
    feedback.hidden=Boolean(activity && !searching);
    feedback.textContent=searching?(zh?'正在检索公开回复…':'Searching public replies…'):
      (zh?'正在核对回复数…':'Checking reply counts…');
    try {
      const result=await api<{counts:Record<string,Activity>;matches?:Record<string,Match>}>(url);
      if(current!==generation)return;
      if(!result.counts)throw new Error('counts');
      activity=result.counts;
      view.querySelectorAll<HTMLOptionElement>('option[value=waiting],option[value=active]').forEach(o=>o.disabled=false);
      matches=result.matches||{};
      feedback.hidden=true;
      draw();
      if (filters.view==='active'||filters.view==='waiting'||filters.q) locate();
    }catch{
      if(current!==generation)return;
      activity=undefined;matches={};
      view.querySelectorAll<HTMLOptionElement>('option[value=waiting],option[value=active]').forEach(o=>o.disabled=true);
      feedback.hidden=retry.hidden=false;
      feedback.textContent=zh?'暂时无法核对回复数，选题按普通列表展示，回复检索暂停。':'Reply counts are unavailable. Showing regular picks without reply search.';
      draw();
    }
  }
  retry.onclick=()=>void loadStats();
  void loadStats();
}
