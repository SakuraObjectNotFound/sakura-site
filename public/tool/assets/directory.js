const zh = document.documentElement.lang.startsWith('zh');
const page = document.querySelector('[data-tool]')?.dataset.tool;
if (page === 'directory') {
  const cards = [...document.querySelectorAll('[data-tool-card]')];
  const search = document.querySelector('#tool-search-input');
  const count = document.querySelector('#tool-count');
  const empty = document.querySelector('#empty-tools');
  const filters = [...document.querySelectorAll('[data-filter]')];
  const url = new URL(location.href);
  let activeFilter = filters.find(button => button.dataset.filter === url.searchParams.get('filter'))?.dataset.filter || 'all';
  const transition='desk:tool-filter';
  let restore=history.state?.toolSearch;
  try {
    const pending=JSON.parse(sessionStorage.getItem(transition)||'null');
    sessionStorage.removeItem(transition);
    if(!restore&&pending?.path===location.pathname&&Date.now()-pending.time<60000
        &&performance.getEntriesByType('navigation')[0]?.type==='navigate')restore=pending.state;
  } catch { /* Browser Back still works without session storage. */ }
  search.value = url.searchParams.get('q') ?? restore?.query ?? '';
  url.searchParams.delete('q');
  let originalFilter=restore?.originalFilter;
  const currentSearch=()=>({query:search.value,originalFilter});
  document.querySelector('[data-language-switch]')?.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
    try {
      sessionStorage.setItem(transition,JSON.stringify({
        state:currentSearch(),path:event.currentTarget.pathname,time:Date.now()
      }));
    } catch { /* Never put the search term in a navigation URL. */ }
  });
  const compact = value => value.normalize('NFKC').toLowerCase().replace(/[^\p{Letter}\p{Number}]+/gu,'');
  const searchTerms = new Map(cards.map(card => [card, compact(card.dataset.search + ' ' + card.textContent)]));
  let favorites = new Set();
  const storageKey = 'sakura-toolbox-favorites';
  function readStars() {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
      favorites = new Set(Array.isArray(stored) ? stored.filter(id => typeof id === 'string') : []);
    } catch {}
  }
  readStars();
  const recentKey='sakura:recent-tools:v1';
  const clear=document.getElementById('clear-recent');
  const grid=document.getElementById('tool-grid');
  const heading=document.querySelector('[data-heading]');
  const readRecent=()=>{
    try{
      const list=JSON.parse(localStorage.getItem(recentKey)||'[]');
      if(Array.isArray(list))return [...new Set(list.filter(id=>cards.some(c=>c.dataset.id===id)))];
    }catch{}
    return [];
  };
  const matched=document.getElementById('clear-matched');
  const recentError=document.getElementById('recent-error');
  function clearHistory(all) {
    const list=readRecent();
    const visible=new Set(cards.filter(c=>!c.hidden).map(c=>c.dataset.id));
    const keep=all?[]:list.filter(id=>!visible.has(id));
    if(!keep.length&&!confirm(zh?'清空全部 '+list.length+' 项最近使用记录？':'Clear all '+list.length+' recent tools?'))return;
    recentError.hidden=true;
    try{
      if(keep.length)localStorage.setItem(recentKey,JSON.stringify(keep));
      else localStorage.removeItem(recentKey);
      if(!keep.length||keep[0]!==list[0])localStorage.removeItem(recentKey+':last');
    }catch{
      recentError.hidden=false;
      recentError.textContent=zh?'未能清除，请检查浏览器存储权限。':'Could not clear history. Check browser storage permissions.';
    }
    renderDirectory();
    search.focus({preventScroll:true});
  }
  clear.onclick=()=>clearHistory(true);
  matched.onclick=()=>clearHistory(false);

  function renderDirectory() {
    const query = search.value.trim().toLocaleLowerCase();
    const words = query.split(/\s+/).map(compact).filter(Boolean);
    if (activeFilter === 'all') url.searchParams.delete('filter');
    else url.searchParams.set('filter',activeFilter);
    history.replaceState({...history.state,toolSearch:currentSearch()},'',url);
    filters.forEach(item => {
      const selected = item.dataset.filter === activeFilter;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    const recent=readRecent();
    const wordsFor = card => searchTerms.get(card);
    const matches = card => !query || !!words.length && words.every(word=>wordsFor(card).includes(word));
    const q=compact(query);
    const rank=card=>{
      if(activeFilter==='recent')return recent.indexOf(card.dataset.id);
      if(!q)return 1;
      const title=compact(card.dataset.title);
      if(title===q||card.dataset.id===q)return 0;
      if(title.startsWith(q))return 1;
      return title.includes(q)?2:3;
    };
    const ordered=[...cards].sort((a,b)=>rank(a)-rank(b));
    const previous=[...grid.children];
    if(ordered.some((card,i)=>card!==previous[i]))grid.append(...ordered);
    for(const button of filters){
      const {filter}=button.dataset;
      const count=filter==='favorites'?cards.filter(c=>favorites.has(c.dataset.id)).length:filter==='recent'?recent.length:null;
      if(count!==null)button.querySelector('small').textContent=count;
      if(filter===activeFilter)heading.textContent=button.querySelector('span').textContent;
    }
    clear.hidden=activeFilter!=='recent'||!recent.length;
    let visible = 0;
    for (const card of cards) {
      const categoryMatch = activeFilter === 'all'
        || (activeFilter === 'favorites' ? favorites.has(card.dataset.id) : activeFilter==='recent'?recent.includes(card.dataset.id):card.dataset.category.split(' ').includes(activeFilter));
      const searchMatch = matches(card);
      const show = categoryMatch && searchMatch;
      card.hidden = !show;
      if (show) visible += 1;
      const button = card.querySelector('[data-favorite-button]');
      const selected = favorites.has(card.dataset.id);
      button?.setAttribute('aria-pressed', String(selected));
      if (button) {
        button.textContent = selected ? '★' : '☆';
        const title = card.querySelector('h2')?.textContent || (zh ? '工具' : "Tool");
        button.setAttribute('aria-label', (selected ? (zh ? '取消收藏 ' : "Remove from favorites · ") : (zh ? '收藏 ' : "Add to favorites · ")) + title);
      }
    }
    clear.textContent=zh?'清空全部 '+recent.length+' 项':'Clear all ('+recent.length+')';
    matched.hidden=clear.hidden||!query||!visible||visible===recent.length;
    matched.textContent=zh?'清除匹配的 '+visible+' 项':'Clear matches ('+visible+')';
    count.textContent = visible + (zh ? ' 项工具' : visible === 1 ? ' tool' : ' tools');
    empty.hidden = visible > 0;
    const scoped=activeFilter!=='all'&&query;
    empty.querySelector('button').textContent=scoped ? (zh?'搜索全部工具':'Search all tools') :
      query ? (zh?'清空搜索':'Clear search') : (zh?'显示全部工具':'Show all tools');
    empty.querySelector('span').textContent = activeFilter==='favorites'&&query ? (zh?'收藏中没有匹配项。':'No matches in favorites.') :
      activeFilter==='recent'&&!query ? (zh?'打开过的工具会出现在这里。':'Tools you open will appear here.') : activeFilter === 'favorites' && !query
      ? (zh ? '还没有星标。点工具右上角的星星即可收藏。' : 'Star a tool to find it here.')
      : (zh ? '没有符合筛选条件的工具。' : 'No tools match these filters.');
  }
  empty.querySelector('button').onclick = () => {
    if(search.value.trim()&&activeFilter!=='all'){
      originalFilter=activeFilter;
      activeFilter='all';
    }else{
      search.value='';
      activeFilter=originalFilter||'all';
      originalFilter=undefined;
    }
    renderDirectory();
    search.focus();
  };
  window.addEventListener('storage', event => {
    if (!event.key || event.key === storageKey || event.key === recentKey) { readStars(); renderDirectory(); }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) { readStars(); renderDirectory(); }
  });

  filters.forEach((button) => button.addEventListener('click', () => {
    if(button.dataset.filter!=='all')originalFilter=undefined;
    else if(search.value.trim()&&activeFilter!=='all')originalFilter=activeFilter;
    activeFilter = button.dataset.filter;
    renderDirectory();
  }));
  cards.forEach((card) => card.querySelector('[data-favorite-button]')?.addEventListener('click', () => {
    const id = card.dataset.id;
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    try { localStorage.setItem(storageKey, JSON.stringify([...favorites])); }
    catch { document.getElementById('tool-save-error').hidden = false; }
    renderDirectory();
  }));
  search.addEventListener('input',()=>{
    if(!search.value.trim()&&originalFilter){
      activeFilter=originalFilter;
      originalFilter=undefined;
    }
    renderDirectory();
  });
  search.addEventListener('keydown',event=>{
    if(event.isComposing||event.keyCode===229)return;
    if(event.key==='Enter')grid.querySelector('[data-tool-card]:not([hidden]) a')?.click();
  });
  document.addEventListener('keydown', (event) => {
    const target = event.target;
    if (!event.defaultPrevented && !event.isComposing && event.keyCode !== 229
      && event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey
      && target instanceof Element && !target.closest('input,textarea,select,[contenteditable],[role="textbox"]')) {
      event.preventDefault();
      search.focus();
    }
  });
  renderDirectory();
  search.disabled=false;
  filters.forEach(item=>item.disabled=false);
  cards.forEach(card=>{const star=card.querySelector('[data-favorite-button]');if(star)star.disabled=false});
}

// Only process the sample after the user asks.
const detector = document.querySelector('.detect-tool');
if (detector) {
  const sample = detector.querySelector('textarea');
  const result = detector.querySelector('output');
  const preview = detector.querySelector('pre');
  const link = detector.querySelector('a');
  detector.hidden = false;
  const reset = () => {
    result.textContent = preview.textContent = '';
    link.hidden = preview.hidden = true;
    link.removeAttribute('href');
  };
  sample.addEventListener('input',reset);
  detector.querySelector('[data-clean]').onclick = () => {
    sample.value = '';
    reset();
    sample.focus();
  };
  detector.querySelector('[data-detect]').onclick = () => {
    reset();
    const value = sample.value.trim();
    if (!value) {
      result.textContent = zh ? '请先输入示例。' : 'Enter a sample first.';
      return;
    }
    if (/^(?:\d{10}|\d{13})$/.test(value)) {
      result.textContent = zh ? '可能是 Unix 时间戳（UTC）' : 'Possible Unix timestamp (UTC)';
      preview.textContent = new Date(Number(value)*(value.length===10?1000:1)).toISOString();
      link.href = 'lab/#timestamp';
      link.textContent = zh ? '打开时间转换工具 →' : 'Open time converter →';
    } else {
      try {
        const formatted = formatJSONSource(value, 2, false, zh);
        preview.textContent = formatted.text;
        result.textContent = formatted.warning || (zh ? 'JSON 格式有效' : 'Valid JSON');
        link.href = 'json/';
        link.textContent = zh ? '打开 JSON 工作台 →' : 'Open JSON formatter →';
      } catch {
        result.textContent = zh ? '未识别。检查 JSON 语法，或提供 10 位或 13 位时间戳。' : 'Check the JSON syntax or enter a 10 or 13 digit timestamp.';
        return;
      }
    }
    link.hidden = preview.hidden = false;
  };
}
