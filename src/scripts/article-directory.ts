import { handOffSearch, readSearch, saveSearch } from './search-state';
import { searchTerm } from './search-terms';
type Article = { alternate?: string; record?: boolean; href: string; title: string; description: string; tags: string[]; date: string; label: string };
document.querySelectorAll<HTMLElement>('[data-article-directory]').forEach(directory => {
  const search = directory.querySelector<HTMLInputElement>('[data-article-search]')!;
  const topics = [...directory.querySelectorAll<HTMLButtonElement>('[data-article-topic]')];
  const grid = directory.querySelector<HTMLElement>('[data-article-grid]')!;
  const status = directory.querySelector<HTMLElement>('[data-article-count]')!;
  const empty = directory.querySelector<HTMLElement>('[data-article-empty]')!;
  const otherKind = empty.querySelector<HTMLButtonElement>('[data-other-kind]')!;
  const noMatch = empty.querySelector<HTMLElement>('[data-empty-description]')!;
  const expand = directory.querySelector<HTMLButtonElement>('[data-article-topic-more]');
  const next = directory.querySelector<HTMLButtonElement>('[data-article-more]')!;
  const zh = directory.dataset.lang === 'zh';
  const pageSize = 24;
  const total = Number(directory.dataset.total);
  const initialCards = [...grid.children];
  const initial = readSearch();
  const params = new URLSearchParams(location.search);
  const topicList=directory.querySelector<HTMLElement>('[data-topic-list]')!;
  const sizes=new Map<string,[number,number]>(Object.entries(JSON.parse(topicList.dataset.sizes!)));
  const panel=directory.querySelector<HTMLElement>('[data-topic-panel]')!;
  const filter=directory.querySelector<HTMLInputElement>('[data-topic-filter]')!;
  const options=directory.querySelector<HTMLElement>('[data-topic-options]')!;
  const foreign=directory.querySelector<HTMLElement>('[data-foreign-topic]')!;
  const fallback=new Map<string,{tag:string;paths:string[]}>(Object.entries(JSON.parse(topicList.dataset.fallback!)));
  const tag = params.get('topic') ?? '';
  const byID=topics.find(b=>b.dataset.topicId===tag);
  const byLabel=topics.find(b=>b.dataset.articleTopic===tag);
  let topic=byID?.dataset.topicId??byLabel?.dataset.topicId??(fallback.has(tag)?tag:'');
  const kind = directory.querySelector<HTMLSelectElement>('[data-article-kind]')!;
  kind.value = Array.from(kind.options).find(item => item.value === params.get('kind'))?.value ?? 'tutorial';
  const edited=!!search.dataset.earlyEdit || (!initial.query && !!search.value);
  let composing=search.dataset.earlyEdit==='composing';
  if (!edited) search.value = initial.query;
  const visibleTopics = topics.filter(button => !button.hidden).length;
  let expanded = false;
  // Keep the expanded list on this history entry only. New searches start at page one.
  const restored = history.state?.articleList;
  const returning = !edited && restored?.url === location.href && restored.query === search.value;
  let limit = returning ? restored.limit : edited ? pageSize : initial.limit ?? pageSize;
  handOffSearch('a[data-language-switch]',()=>({query:search.value,limit}));
  let resumeAt = returning ? restored.position : null;
  function focusResult(place:{href?:string;index?:number}) {
    if(!place?.href) return;
    const links=[...grid.querySelectorAll('a')];
    const link=links.find(a=>a.href===place.href) ?? links[Math.min(place.index??0,links.length-1)];
    link?.focus({preventScroll:true});
    if(link && (link.getBoundingClientRect().bottom<70 || link.getBoundingClientRect().top>innerHeight-64))
      link.scrollIntoView({block:'center',behavior:'instant'});
  }
  grid.addEventListener('click', event => {
    const link=event.target instanceof Element && event.target.closest('a');
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const articleList={url:location.href,query:search.value,limit,position:window.scrollY,
      href:link.href,index:[...grid.querySelectorAll('a')].indexOf(link)};
    history.replaceState({...history.state, articleList}, '');
  });
  window.addEventListener('pageshow',event=>{
    if(event.persisted && history.state?.articleList) focusResult(history.state.articleList);
  });
  let catalogue: Promise<Article[]> | undefined;
  let revision = 0;
  let searchTimer: number;

  function card(article: Article) {
    const original = initialCards[0].cloneNode(true) as HTMLElement;
    const anchor = original.querySelector('a')!;
    anchor.href = article.href;
    original.querySelector('h3')!.textContent = article.title;
    original.querySelector('.post-card-description')!.textContent = article.description;
    const time = document.createElement('time');
    time.dateTime = article.date;
    time.textContent = article.label;
    original.querySelector('.post-card-date')!.replaceChildren(time);
    original.querySelector('.tag-row')!.replaceChildren(...article.tags.slice(0, 3).map(tag => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tag;
      return span;
    }));
    return original;
  }

  function markTopics() {
    panel.hidden=!expanded;
    const query=expanded?searchTerm(filter.value):'';
    const found:HTMLButtonElement[]=[];
    const source=fallback.get(topic);
    foreign.hidden=!source;
    foreign.textContent=source ? (zh?'保留英文分类 · ':'Keeping Chinese topic · ')+source.tag : '';
    topics.forEach((button, index) => {
      const active = (button.dataset.topicId??'') === topic;
      const name=button.dataset.articleTopic!;
      if(name) {
        const [articles,experiments]=sizes.get(name)??[0,0];
        const count=kind.value==='all'?articles+experiments:kind.value==='experiment'?experiments:articles;
        button.dataset.topicSize=String(count);
        button.setAttribute('aria-label',name+' · '+count);
        const match=query && name.toLowerCase().includes(query);
        if(match) {
          if(name.toLowerCase()===query) found.unshift(button);
          else found.push(button);
        } else if(index<visibleTopics || active) topicList.insertBefore(button,foreign);
        else options.append(button);
        button.hidden=index>=visibleTopics && !active && (!expanded || !!query);
      }
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    for(const button of found){button.hidden=false;options.append(button);}
    if(query) options.scrollTop=0;
    directory.querySelector<HTMLElement>('[data-topic-none]')!.hidden=!!options.querySelector('button:not([hidden])');
    if (expand) {
      expand.setAttribute('aria-expanded', String(expanded));
      expand.textContent = expanded ? (zh ? '收起主题 −' : 'Fewer topics −') : (zh ? '更多主题 +' : 'More topics +');
    }
  }

  function pending() {
    status.textContent = zh ? '正在读取文章目录…' : 'Loading articles…';
    grid.replaceChildren();
    next.hidden=true;
    empty.hidden=true;
  }
  async function update(append=false) {
    const current = ++revision;
    const query = searchTerm(search.value);
    const url = new URL(location.href);
    const local=topics.find(b=>b.dataset.topicId===topic)?.dataset.articleTopic;
    const kept=fallback.get(topic);
    for (const [k, v] of [['topic', topic], ['kind', kind.value === 'tutorial' ? '' : kind.value]]) {
      if (v) url.searchParams.set(k, v); else url.searchParams.delete(k);
    }
    saveSearch({query:search.value,limit},url);
    let matching = total;
    let shown = initialCards.length;
    otherKind.hidden=true;
    noMatch.hidden=false;
    markTopics();
    if (!query && !topic && kind.value === 'tutorial' && limit === pageSize) {
      grid.replaceChildren(...initialCards);
    } else {
      if (!append) pending();
      try {
        catalogue ??= fetch(directory.dataset.catalogue!).then(response => {
          if (!response.ok) throw new Error(String(response.status));
          return response.json() as Promise<Article[]>;
        });
        const all = await catalogue;
        if (current !== revision) return;
        const words = query.toLowerCase().split(/\s+/).filter(Boolean);
        const candidates = all.filter(a =>
          (!topic || (kept ? kept.paths.includes(a.href) : !!local && a.tags.includes(local))) &&
          words.every(word => [a.title, a.description, ...a.tags, a.alternate].join(' ').toLowerCase().includes(word)));
        const results=candidates.filter(a=>kind.value==='all' || (kind.value==='experiment')===Boolean(a.record));
        matching = results.length;
        if(!matching && candidates.length) {
          const count=candidates.length;
          const labs=kind.value==='tutorial';
          otherKind.hidden=false;
          noMatch.hidden=true;
          otherKind.dataset.target=labs?'experiment':'tutorial';
          otherKind.textContent=zh
            ? (labs?'查看 '+count+' 条实验记录':'查看 '+count+' 篇文章')
            : 'Show '+count+(labs?' experiment':' article')+(count===1?'':'s');
        }
        const visible = results.slice(0, limit);
        shown = visible.length;
        grid.replaceChildren(...visible.map(card));
      } catch {
        catalogue = undefined;
        if (current !== revision) return;
        status.textContent = zh ? '目录读取失败。可重试，或使用上方的月份链接。' : 'The catalogue could not load. Retry or use a month link above.';
        grid.replaceChildren();
        limit = pageSize;
        next.dataset.retry = 'true';
        empty.hidden = true;
        next.hidden = false;
        next.textContent = zh ? '重试' : 'Retry';
        return;
      }
    }
    delete next.dataset.retry;
    empty.hidden = matching !== 0;
    status.textContent = zh ? '已显示 ' + shown + ' / ' + matching + ' 条' : 'Showing ' + shown + ' of ' + matching;
    next.hidden = shown >= matching;
    next.textContent = zh ? '显示更多文章' : 'Show more articles';
    if (resumeAt != null) {
      window.scrollTo({top:resumeAt, behavior:'instant'});
      resumeAt = null;
      focusResult(restored);
    }
  }
  topics.forEach(button => button.addEventListener('click', () => {
    window.clearTimeout(searchTimer);
    topic = button.dataset.topicId ?? '';
    const fromPanel=expanded;
    expanded=false;
    filter.value='';
    limit = pageSize;
    void update();
    if(fromPanel) {
      button.focus({preventScroll:true});
      topicList.scrollIntoView({block:'start',behavior:'instant'});
    }
  }));
  kind.addEventListener('change', () => { window.clearTimeout(searchTimer);limit = pageSize; void update(); });
  otherKind.onclick=()=>{
    kind.value=otherKind.dataset.target!;
    kind.dispatchEvent(new Event('change'));
    kind.focus({preventScroll:true});
  };
  filter.oninput=markTopics;
  panel.onkeydown=event=>{
    if(event.key==='Escape') {event.preventDefault();expanded=false;markTopics();expand?.focus();}
  };
  expand?.addEventListener('click', () => {
    expanded=!expanded;
    filter.value='';
    markTopics();
    options.scrollTop=0;
    if(expanded)filter.focus();
  });
  function searchInput() {
    window.clearTimeout(searchTimer);
    resumeAt=null;
    saveSearch({query:search.value,limit:pageSize});
    revision++;
    pending();
    limit = pageSize;
    searchTimer = window.setTimeout(update, 120);
  }
  search.addEventListener('compositionstart',()=>{
    composing=true;
    window.clearTimeout(searchTimer);
    revision++;
  });
  search.addEventListener('compositionend',()=>{composing=false;searchInput();});
  search.addEventListener('input',event=>{
    if(!composing && !(event as InputEvent).isComposing) searchInput();
  });
  directory.querySelector('[data-article-reset]')?.addEventListener('click', () => {
    window.clearTimeout(searchTimer);
    expanded=false;
    topic = search.value = filter.value = '';
    kind.value = 'tutorial';
    limit = pageSize;
    void update();
    search.focus();
  });
  next.addEventListener('click', async event => {
    const start=grid.children.length;
    const append=!next.dataset.retry;
    if (append) limit += pageSize;
    const task=update(append), seq=revision;
    await task;
    if(event.detail===0 && seq===revision) grid.children[start]?.querySelector('a')?.focus();
  });
  document.dispatchEvent(new Event('directory-ready'));
  if(!composing) void update();
});
