import type { CatalogueEntry } from '../data/reading';
import { handOffSearch, readSearch, saveSearch } from './search-state';

async function setup(library: HTMLElement) {
  const lang = library.dataset.lang === 'zh' ? 'zh' : 'en';
  const zh = lang === 'zh';
  const search = library.querySelector<HTMLInputElement>('input[type=search]')!;
  const box = library.querySelector<HTMLElement>('[data-search-box]')!;
  const status = box.querySelector('output')!;
  const clear = box.querySelector<HTMLButtonElement>('[data-clear]')!;
  const shelves = library.querySelector<HTMLElement>('[data-shelves]')!;
  const results = library.querySelector<HTMLElement>('[data-search-results]')!;
  const list = results.querySelector('ul')!;
  const more = results.querySelector<HTMLButtonElement>('[data-more]')!;
  const retry = results.querySelector<HTMLButtonElement>('[data-retry]')!;
  const pageSize = 24;
  type Row=CatalogueEntry & {chapters?:import('../data/reader').Chapter[]};
  let data: Promise<Row[]> | undefined;
  let revision = 0;
  let matches: Row[] = [];
  let shown = 0;
  const initial = readSearch();
  handOffSearch('a[data-language-switch]',()=>({query:search.value,limit:shown}));
  function readIndex() {
    if (library.dataset.shelf) {
      data ??= Promise.resolve(Array.from(shelves.querySelectorAll<HTMLAnchorElement>('li a'), a => ({
        chapters:a.dataset.chapters ? JSON.parse(a.dataset.chapters) : undefined,
        alternate: a.dataset.alternate??'', title: a.querySelector('strong')!.textContent!, href: a.href, description: a.querySelector('span')!.textContent!,
        author: a.querySelector('small')!.textContent!, signal: '', action: '', category: library.dataset.shelf as CatalogueEntry['category'],
      })));
    } else {
      data ??= fetch('/reading/catalogue/' + lang + '.json', {signal: AbortSignal.timeout(9000)}).then(async response => {
        if (!response.ok) throw new Error(String(response.status));
        return await response.json() as Row[];
      }).catch(error => { data = undefined; throw error; });
    }
    return data;
  }
  function append(focus = false) {
    const chunk = document.createDocumentFragment();
    let first: HTMLAnchorElement | undefined;
    for (const row of matches.slice(shown, shown + pageSize)) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = row.href;
      for (const [tag, value] of [['strong', row.title], ['span', row.description], ['small', [row.author, row.signal, row.action && row.action + ' →'].filter(Boolean).join(' · ')]]) {
        const node = document.createElement(tag); node.textContent = value; a.append(node);
      }
      first ??= a; li.append(a); chunk.append(li);
    }
    list.append(chunk); shown = list.children.length; more.hidden = shown >= matches.length;
    if(focus)saveSearch({query:search.value,limit:shown});
    if (focus) first?.focus();
  }
  // Save only a catalogue link and its viewport position on this history entry.
  type Place = { href:string; shown:number; top:number };
  list.addEventListener('click',event=>{
    const link=(event.target as Element).closest('a');
    if (!link||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    const readingPlace:Place={href:link.href,shown,top:link.getBoundingClientRect().top};
    history.replaceState({...history.state,readingPlace},'');
    // Send only the destination and a history entry key to the article, never the query.
    try {
      const nav = (window as Window & {navigation?: {currentEntry?: {key:string}}}).navigation;
      sessionStorage.setItem('reading:from-results', JSON.stringify({
        path: link.pathname, key: nav?.currentEntry?.key, time: Date.now()
      }));
    } catch { /* Browser Back still restores the reading place. */ }
  });
  function takePlace():Place|undefined {
    if(!history.state?.readingPlace)return;
    const {readingPlace,...rest}=history.state;
    history.replaceState(rest,'');
    return readingPlace;
  }
  function refocus(place:Place){
    const target=[...list.querySelectorAll('a')].find(a=>a.href===place.href);
    if(!target)return;
    target.focus({preventScroll:true});
    const rect=target.getBoundingClientRect();
    const y=Math.max(90,Math.min(place.top,innerHeight-rect.height-80));
    window.scrollBy({top:rect.top-y,behavior:'instant'});
  }
  async function filter(limit=pageSize) {
    const request = ++revision;
    const place=takePlace();
    const q = search.value.trim();
    saveSearch({query:search.value,limit});
    clear.hidden = !q; retry.hidden = true; more.hidden = true;
    results.hidden = !q; shelves.hidden = false;
    list.replaceChildren(); shown = 0;
    status.value = q ? (zh ? '正在查找…' : 'Searching…') : '';
    if (!q) return;
    try {
      const rows = await readIndex();
      if (request !== revision) return;
      const words = q.toLowerCase().split(/\s+/);
      matches = rows.flatMap(row => {
        const text = [row.title, row.author, row.description, row.signal, row.alternate].join(' ').toLowerCase();
        const hit=row.chapters?.find(chapter=>{
          const names=chapter.join(' ').toLowerCase();
          return words.every(word=>names.includes(word));
        });
        if(hit) return [{...row,href:row.href+'#case-'+hit[0],title:hit[1],description:row.title}];
        return words.every(word => text.includes(word)) ? [row] : [];
      });
      shelves.hidden = true;
      status.value = matches.length
        ? (zh ? `找到 ${matches.length} 篇` : `${matches.length} matching selection${matches.length === 1 ? '' : 's'}`)
        : (zh ? '没有找到，试试作者名或较短的关键词。' : 'No matches. Try an author or a shorter search term.');
      append();
      while(shown<Math.min(limit,matches.length))append();
      if(place && (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming)?.type==='back_forward'){
        while(shown<Math.min(place.shown,matches.length))append();
        requestAnimationFrame(()=>{if(request===revision)refocus(place)});
      }
    } catch {
      if (request !== revision) return;
      status.value = zh ? '搜索索引暂时未能载入。你也可以按下方分类浏览。' : 'The search index could not load. You can browse the shelves below.';
      retry.hidden = false;
    }
  }
  window.addEventListener('pageshow',event=>{
    if(event.persisted){
      const place=takePlace();
      if(place)requestAnimationFrame(()=>refocus(place));
    }
  });
  let composing=search.dataset.earlyEdit==='composing';
  search.addEventListener('compositionstart',()=>{composing=true;revision++;});
  search.addEventListener('compositionend',()=>{composing=false;void filter();});
  search.addEventListener('input', event => {
    if(!composing && !(event as InputEvent).isComposing) void filter();
  });
  more.addEventListener('click', () => append(true));
  retry.addEventListener('click', () => void filter());
  clear.addEventListener('click', () => { search.value = ''; void filter(); search.focus(); });
  const edited=!!search.dataset.earlyEdit || !!search.value;
  if (!edited) search.value=initial.query;
  document.dispatchEvent(new Event('directory-ready'));
  if (!composing) await filter(edited?pageSize:initial.limit);
}

const library = document.querySelector<HTMLElement>('[data-reading-library]');
if (library) void setup(library);
