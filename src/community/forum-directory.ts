import { api } from './account';
import { forumHref } from './boards';

type Activity = { replies: number; last_at: number };
export type Filters = { q: string; view: string };

export function backToList(lang: 'zh'|'en', board: string, params: URLSearchParams) {
  const path = new URL(forumHref(lang, params.get('origin') === 'all' ? '' : board), location.origin);
  for (const name of ['q','view','shown','at']) {
    const value = params.get(name);
    if (value) path.searchParams.set(name, value);
  }
  return path.pathname + path.search;
}

export function rememberList(url: URL, anchor: string, board: string) {
  const params = new URLSearchParams(location.search);
  for (const name of ['q','view','shown']) {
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
  const query = tools.querySelector('input')!;
  const view = tools.querySelector('select')!;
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
  const names = new Map(matching.map(c => [c, [c.dataset.altTitle, c.querySelector('h3')?.textContent,
    c.querySelector('p')?.textContent, c.querySelector('[data-pick-source]')?.textContent].join(' ').toLowerCase()]));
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
    const visible = matching.filter(card => names.get(card)!.includes(filters.q.toLowerCase()) &&
      (filters.view !== 'waiting' || !info(card)?.replies) && filters.view !== 'solved');
    if (filters.view === 'active') visible.sort((a,b) => (info(b)?.last_at || 0) - (info(a)?.last_at || 0));
    const visibleSet = new Set(visible.slice(0, shown));
    const filtered = Boolean(filters.q || filters.view !== 'new');
    const current = new URL(location.href);
    for (const [key,value] of Object.entries({ q:filters.q, view:filters.view==='new'?'':filters.view, shown:shown>batch?String(shown):'' })) {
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
      if (filters.view!=='new') url.searchParams.set('view', filters.view);
      link.href = url.href;
    });
    for (const card of matching) {
      card.hidden = !visibleSet.has(card);
      const stats = info(card);
      const label = card.querySelector<HTMLElement>('[data-pick-activity]')!;
      label.hidden = !activity;
      label.textContent = stats ? (zh ? stats.replies+' 条回复 · ' : stats.replies+(stats.replies===1?' reply · ':' replies · '))+
        date.format(stats.last_at*1000) : (zh?'等你回答':'Be the first to reply');
      for (const link of card.querySelectorAll<HTMLAnchorElement>('h3 a, .discuss-link')) {
        link.href = rememberList(new URL(link.href), card.id, board);
      }
    }
    const order = [...visible, ...matching.filter(card => !visible.includes(card))];
    if (order.some((el,i) => list.children[i]!==el)) list.replaceChildren(...order);
    reset.hidden = !filtered;
    status.hidden = !filtered;
    status.textContent = filters.view==='solved'
      ? (zh?'请在下方查看已解决的技术求助。':'See solved technical questions below.')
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
    shown = batch;
    const url = new URL(location.href);
    url.searchParams.delete('at');
    history.replaceState(history.state,'',url);
    draw();
    if (immediate) refresh();
    else timer = window.setTimeout(refresh, 300);
  }
  query.addEventListener('input', () => change(false));
  query.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)change(true)});
  view.addEventListener('change', () => change(true));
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
  void api<{counts:Record<string,Activity>}>('topics?threads='+encodeURIComponent(keys)).then(result=>{
    if (!result.counts) return;
    activity = result.counts;
    draw();
    if (filters.view==='active'||filters.view==='waiting') locate();
  }).catch(()=>{ /* Offline reading still offers all editorial picks. */ });
}
