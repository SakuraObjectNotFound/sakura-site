import { api, element, guestReadingAvailable, refreshAccount, watchAccount, RequestError } from './account';
import { articleHref, loadLibrary, profileIndex, recommend, topics, topicName, type ArticleRecord, type Language, type ReaderProfile } from '../data/reader';
import { changeGuest, guestProfile, type ReaderChange } from './guest-reader';
import { startReadingClock } from './reading-clock';

export type ShelfBookmarks = {
  account: boolean;
  links: Array<{ title: string; href: string }> | null;
};

export function startReader(root: HTMLElement) {
  const view = root.dataset.view!;
  const lang: Language = root.dataset.lang === 'zh' ? 'zh' : 'en';
  const tr = (cn: string, en: string) => lang === 'zh' ? cn : en;
  const accountHref = (lang === 'zh' ? '/zh' : '') + '/account/#reader';
  const article = root.dataset.article || '';
  const articleTopics: string[] = JSON.parse(root.dataset.topics || '[]');
  const body = root.querySelector<HTMLElement>('[data-reader-body]')!;
  const message = root.querySelector<HTMLElement>('[data-reader-message]')!;
  const login = root.querySelector<HTMLElement>('[data-reader-login]');
  const publicFeed = document.querySelectorAll<HTMLElement>('[data-public-feed]');
  const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel('sakura-reader') : null;
  let member = -1;
  let revision = 0;
  let profile: ReaderProfile | undefined;
  let catalog: ArticleRecord[] = [];
  let index = new Map<string, ArticleRecord>();
  let stopClock: ((save:boolean) => void) | undefined;
  let clockEpoch = -1;
  let mode: 'recommended' | 'latest' = 'recommended';
  let bookmarkLimit = 12;
  let historyLimit = 12;
  let openedLibrary = false;
  let topicsOpen = false;
  let writing = false;
  const removed = new Map<string,{title:string; at:number; timer:number}>();
  function forgetRemoval(id:string) {
    window.clearTimeout(removed.get(id)?.timer);
    removed.delete(id);
  }
  const savedRow=(id:string)=>Array.from(body.querySelectorAll<HTMLElement>('#saved li')).find(li=>li.dataset.bookmark===id);
  const focusSaved=(id:string)=>savedRow(id)?.querySelector('button')?.focus();
  async function toggleSaved(id:string,title:string,restore:boolean) {
    const rows=Array.from(body.querySelectorAll<HTMLElement>('#saved li'));
    const at=rows.findIndex(li=>li.dataset.bookmark===id);
    const ok=await change({action:'bookmark',article:id,enabled:restore},()=>{
      forgetRemoval(id);
      if (restore) return;
      const timer=window.setTimeout(()=>{
        const row=savedRow(id);
        forgetRemoval(id);
        if (!row?.classList.contains('saved-removed')) return;
        if (row.contains(document.activeElement)) {
          const neighbor=row.nextElementSibling??row.previousElementSibling;
          (neighbor?.querySelector('button')??body.querySelector<HTMLElement>('#saved h3'))?.focus();
        }
        row.remove();
      },12000);
      removed.set(id,{title,at,timer});
    });
    if (ok) focusSaved(id);
  }

  const link = (href:string, label:string) => {
    const a = document.createElement('a'); a.href = href; a.textContent = label; return a;
  };
  const button = (label:string, action:() => void, pressed?: boolean) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label;
    if (pressed !== undefined) b.setAttribute('aria-pressed', String(pressed));
    b.addEventListener('click', action);
    return b;
  };
  const actions = () => element('div', undefined, 'reader-actions');
  const duration = (seconds:number) => seconds < 60 ? tr(seconds+' 秒',seconds+' s') : tr(Math.floor(seconds/60)+' 分钟',Math.floor(seconds/60)+' min');
  const quick = view==='home' ? document.querySelectorAll<HTMLButtonElement>('[data-quick-save]') : [];
  function syncBookmarks(p?:ReaderProfile) {
    quick.forEach(b=>{
      const id=b.dataset.quickSave!;
      const saved=!!p?.items.some(i=>i.article===id && i.saved);
      b.hidden=!p;
      b.setAttribute('aria-pressed',String(saved));
      b.title=saved?tr('取消收藏','Remove bookmark'):tr('收藏文章','Save article');
      b.setAttribute('aria-label',b.title);
      b.onclick=()=>void change({action:'bookmark',article:id,enabled:!saved});
    });
  }
  function articleTitle(rec: ArticleRecord, id: string) {
    return rec.chapters?.find(([chapter]) => id.endsWith(':' + chapter))?.[1] ?? rec.title;
  }
  // Share the entire list, independent of pagination. Never expose account IDs or reading history.
  function shareBookmarks(p?: ReaderProfile) {
    if (view !== 'account') return;
    const links = p ? p.items.filter(i => i.saved > 0 && index.has(i.article))
      .sort((a,b) => b.saved - a.saved || a.article.localeCompare(b.article))
      .map(({article}) => ({ title: articleTitle(index.get(article)!, article), href: articleHref(article, lang) })) : null;
    root.dispatchEvent(new CustomEvent<ShelfBookmarks>('desk-bookmarks', { detail: { account: member > 0, links } }));
  }
  if (view === 'account') {
    root.addEventListener('desk-shelf-ready', () => shareBookmarks(root.hidden ? undefined : profile));
  }
  function fallback() {
    shareBookmarks();
    syncBookmarks();
    if(view==='home') document.dispatchEvent(new CustomEvent('desk-reading'));
    body.replaceChildren();
    if (login) login.hidden = !!member;
    root.hidden = view !== 'article';
    if (view === 'home') publicFeed.forEach(s => s.hidden = false);
  }
  function resetClock(save:boolean) { stopClock?.(save); stopClock = undefined; clockEpoch = -1; }
  async function load() {
    const seq = ++revision;
    if (member < 0 || (!member && !guestReadingAvailable())) return;
    let loadingCatalog = false;
    try {
      const p = !member ? await guestProfile(article) : await api<ReaderProfile>('reader' + (article ? '?article='+encodeURIComponent(article) : ''));
      if (seq !== revision) return;
      if (p.member !== member) { fallback(); resetClock(false); void refreshAccount(); return; }
      const interests = p.topics.length || p.items.some(i => i.saved || (p.tracking && i.seconds >= 12));
      if (view === 'home' && !interests) {
        profile = p;
        message.textContent = '';
        fallback();
        root.hidden = false;
        syncBookmarks(p);
        const preferences = link(accountHref, member ? tr('管理阅读兴趣','Manage interests') : tr('本机阅读偏好','Reading preferences on this device'));
        preferences.className = 'reader-device-link';
        body.append(preferences);
        return;
      }
      const needsCatalog = view === 'home' || (view === 'account' && p.items.length > 0);
      if (needsCatalog && !catalog.length) {
        loadingCatalog = true;
        if(view==='account' && ['#saved','#recent'].includes(location.hash)) {
          const saved=location.hash==='#saved';
          const count=p.items.filter(item=>saved?item.saved>0:item.seconds>0).length;
          const section=element('section');
          section.id=saved?'saved':'recent';
          section.append(element('h3',(saved?tr('收藏列表','Saved articles'):tr('最近阅读','Recently read'))+' ('+count+')'));
          body.replaceChildren();
          renderAccountIntro();
          body.append(section);
          message.textContent=tr('正在加载文章标题…','Loading article titles…');
          root.hidden=false;
          if(!openedLibrary) section.scrollIntoView({block:'start'});
          openedLibrary=true;
        }
        const rows = await loadLibrary(lang);
        loadingCatalog = false;
        if (seq !== revision) return;
        catalog = rows; index = profileIndex(rows);
      }
      profile = p;
      if (article && (p.epoch !== clockEpoch || !p.tracking)) {
        resetClock(false);
        if (p.tracking) { clockEpoch=p.epoch; stopClock=startReadingClock(article,p,() => { resetClock(false); void load(); }); }
      }
      message.textContent = '';
      render();
    } catch (error) {
      if (seq !== revision) return;
      profile = undefined; resetClock(false);
      if (!loadingCatalog || view!=='account' || !body.querySelector('#saved,#recent')) fallback();
      if (error instanceof RequestError && error.code === 'login') { void refreshAccount(); return; }
      root.hidden=false;
      const reason = loadingCatalog ? tr('文章目录暂未载入。','The article catalogue could not be loaded.')
        : !member ? tr('本机阅读档案暂不可用，请检查浏览器的站点存储设置。','Local reading data is unavailable. Check your browser’s site storage settings.')
        : tr('阅读档案暂未载入。','Your reading profile could not be loaded.');
      message.replaceChildren(reason, ' ', button(tr('重试','Retry'),() => void load()));
    }
  }
  async function change(update: ReaderChange, committed?:()=>void) {
    if (!profile || writing) return;
    const actor = member;
    writing = true;
    body.querySelectorAll('button').forEach(b => b.disabled = true);
    try {
      if (actor) {
        const { action, ...data } = update;
        await api('reader/'+action,{...data,member:actor});
      } else {
        await changeGuest(update);
      }
      if (actor !== member) return;
      if (update.action === 'clear' || (update.action === 'tracking' && !update.enabled)) {
        try { sessionStorage.removeItem(positionKey); } catch {}
      }
      committed?.();
      channel?.postMessage({member:actor});
      await load();
      return actor===member;
    } catch (error) {
      if (actor !== member) return;
      if (error instanceof RequestError && ['login','account_changed'].includes(error.code)) void refreshAccount();
      message.textContent = tr('更改尚未确认，请重试。','The change could not be confirmed. Please retry.');
    } finally {
      if (actor === member) { writing = false; body.querySelectorAll('button').forEach(b => b.disabled = false); }
    }
  }
  function topicButton(p:ReaderProfile, id:string) {
    const enabled = p.topics.includes(id);
    const name = topicName(id,lang);
    return button(enabled ? tr('已关注 ','Following ')+name : tr('关注 ','Follow ')+name,
      () => void change({action:'topic',topic:id,enabled:!enabled}),enabled);
  }
  // Store only the last reading position in this tab. Respect the timer and
  // keep the position separate from server-side reading statistics.
  const positionKey = 'desk-reading-position';
  const prose = article ? document.querySelector<HTMLElement>('article .prose') : null;
  if (prose) window.addEventListener('pagehide', () => {
    if (!profile?.tracking || member < 0 || document.hidden && !scrollY) return;
    const box = prose.getBoundingClientRect();
    const part = (110 - box.top) / Math.max(1,box.height);
    try {
      if (box.bottom < innerHeight) sessionStorage.removeItem(positionKey);
      else if (part > .025) sessionStorage.setItem(positionKey, JSON.stringify({
        article,member,epoch:profile.epoch,part
      }));
    } catch { /* Optional tab storage */ }
  });
  function readingPosition(p:ReaderProfile) {
    try {
      const pos = JSON.parse(sessionStorage.getItem(positionKey) || 'null');
      return p.tracking && pos?.article === article && pos.member === member && pos.epoch === p.epoch
        && Number.isFinite(pos.part) && pos.part > 0 && pos.part < 1 ? pos.part : 0;
    } catch { return 0; }
  }
  function renderArticle(p:ReaderProfile) {
    const row = p.items.find(i => i.article===article);
    const a=actions();
    const position = readingPosition(p);
    if (prose && position && !location.hash) {
      a.append(button(tr('回到上次位置','Resume here') + ' · ' + Math.round(position*100) + '%', () => {
        const box = prose.getBoundingClientRect();
        window.scrollBy({top:box.top + position * box.height - 110});
      }));
    }
    a.append(button(row?.saved ? tr('已收藏','Saved') : tr('收藏文章','Save article'),
      () => void change({action:'bookmark',article,enabled:!row?.saved}),Boolean(row?.saved)));
    if (articleTopics.length) {
      const follows = document.createElement('details');
      follows.className = 'reader-topics';
      follows.open = topicsOpen;
      follows.addEventListener('toggle', () => { if (follows.isConnected) topicsOpen = follows.open; });
      const followed = articleTopics.filter(id => p.topics.includes(id)).length;
      follows.append(element('summary', tr('关注主题', 'Topics') + (followed ? ' (' + followed + ')' : '')));
      const choices = actions();
      for (const id of articleTopics) choices.append(topicButton(p, id));
      follows.append(choices);
      a.append(follows);
    }
    a.append(link(accountHref,tr('我的阅读','My reading')));
    body.append(a);
    const timer = element('small', p.tracking
      ? (member ? tr('正在记录阅读时长', 'Reading timer on') : tr('阅读时长仅保存在此浏览器', 'Reading time stays in this browser')) + (row?.seconds ? ' · ' + duration(row.seconds) : '')
      : tr('已暂停阅读计时', 'Reading timer paused'));
    timer.append(' ', button(p.tracking ? tr('暂停计时', 'Pause timer') : tr('恢复计时', 'Resume timer'),
      () => void change({action:'tracking', enabled:!p.tracking})));
    body.append(timer);
  }
  function renderHome(p:ReaderProfile) {
    const recommended = mode === 'recommended';
    const matches = recommended ? recommend(catalog,p) : [];
    const heading = recommended ? tr('为你推荐','For you') : tr('最新文章','Latest articles');
    syncBookmarks(p);
    body.append(element('h2',heading));
    const recent = p.items.filter(item => item.seconds > 0 && index.has(item.article))
      .sort((a, b) => b.last_read - a.last_read)[0];
    if (!recent || !p.tracking) document.dispatchEvent(new CustomEvent('desk-reading'));
    if (recent && p.tracking) {
      const resume = link(articleHref(recent.article, lang), tr('接着读 · ', 'Continue reading · ') + index.get(recent.article)!.title);
      resume.className = 'resume-reading';
      document.dispatchEvent(new CustomEvent('desk-reading',{detail:{
        title:index.get(recent.article)!.title,href:resume.href,when:recent.last_read
      }}));
    }
    const switcher=actions();
    switcher.append(button(tr('为你推荐','For you'),() => {mode='recommended';render();},recommended),
      button(tr('按时间','By date'),() => {mode='latest';render();},!recommended),
      link(accountHref,tr('管理阅读兴趣','Manage interests')));
    body.append(switcher);
    if (recommended && !matches.length) {
      const hasInterests = p.topics.length > 0 || p.items.some(item => item.saved || (p.tracking && item.seconds >= 12));
      body.append(element('p', hasInterests
        ? tr('当前没有更多匹配的文章。下面是最近的文章，也可以在个人中心添加关注。','There are no further matches for these interests. Browse the latest articles below or follow another topic.')
        : tr('先看看最近的文章。关注主题或收藏一篇文章后，这里会显示相关选读。','Start with the latest articles. Follow a topic or save an article to see related reading here.')));
    }
    const grid=element('div',undefined,'reader-grid');
    const rows=matches.length ? matches : catalog.filter(item => !item.record).slice(0,6).map(record => ({record,reason:'latest',topic:''}));
    for (const {record,reason,topic} of rows) {
      const card=element('article',undefined,'reader-card');
      const why = reason === 'follow' ? tr('你关注了','You follow') : reason === 'save' ? tr('与你的收藏相关','Related to your saved articles') : tr('根据近期阅读','Based on recent reading');
      card.append(link(articleHref(record.id,lang),record.title),element('small',reason==='latest' ? record.date : why+' · '+topicName(topic,lang)));
      grid.append(card);
    }
    body.append(grid);
    publicFeed.forEach(s => s.hidden = false);
  }
  function renderAccountIntro() {
    body.append(element('h2',member ? tr('我的阅读','My reading') : tr('本机阅读','Reading on this device')));
    if (!member) body.append(element('p',tr('关注、收藏和活跃阅读时长保存在当前浏览器。登录后使用独立的账号档案。','Your follows, bookmarks and active reading time stay in this browser. Signing in opens your separate account profile.')));
  }
  function renderAccount(p:ReaderProfile) {
    renderAccountIntro();
    const followed=element('section');
    followed.id='reader-settings';
    const controls=actions();
    for (const id of Object.keys(topics)) controls.append(topicButton(p,id));
    followed.append(element('h3',tr('关注的主题','Followed topics')),controls);
    const settings=element('section'); const a=actions();
    a.append(button(p.tracking ? tr('阅读计时已开启','Reading timer on') : tr('开启阅读计时','Enable reading timer'),
      () => void change({action:'tracking',enabled:!p.tracking}),p.tracking));
    if (p.items.some(i => i.seconds>0)) a.append(button(tr('清除阅读记录','Clear reading history'),() => {
      if (window.confirm(tr('清除每篇文章的累计阅读时长？收藏和关注会保留。','Clear the recorded reading times for all articles? Your bookmarks and followed topics will be kept.'))) void change({action:'clear'});
    }));
    settings.append(element('h3',tr('阅读记录','Reading activity')),
      element('p',tr('开启后，文章在前台且近期有操作时才计时。首页会参考近期阅读。你可以暂停计时或清除记录。','When enabled, the timer counts time on a focused article while you are recently active. Recent reading helps order your home feed. You can pause the timer or clear your history.')),a);
    for (const saved of [true,false]) {
      const sec=element('section');
      sec.id=saved?'saved':'recent';
      const rows=p.items.filter(i => saved ? i.saved>0 : i.seconds>0)
        .sort((a,b) => (saved ? b.saved-a.saved : b.last_read-a.last_read) || a.article.localeCompare(b.article));
      const heading=element('h3',(saved ? tr('收藏列表','Saved articles') : tr('最近阅读','Recently read'))+' ('+rows.length+')');
      heading.tabIndex=-1;
      sec.append(heading);
      const ul=element('ul');
      const cap=saved ? bookmarkLimit : historyLimit;
      for (const item of rows.slice(0,cap)) {
        const rec=index.get(item.article); const li=element('li'); const details=element('div');
        details.append(rec ? link(articleHref(item.article,lang),articleTitle(rec, item.article)) : element('span',tr('文章已移出目录','Article removed from the catalogue')));
        if (item.seconds) details.append(element('small',tr('累计阅读 ','Active reading · ')+duration(item.seconds)));
        li.append(details);
        if (saved) {
          li.dataset.bookmark=item.article;
          li.append(button(tr('取消收藏','Remove bookmark'),()=>void toggleSaved(item.article,rec?articleTitle(rec,item.article):tr('文章','Article'),false)));
        }
        ul.append(li);
      }
      if (saved) {
        for (const item of rows) forgetRemoval(item.article);
        for (const [id,{title,at}] of [...removed].sort((a,b)=>a[1].at-b[1].at)) {
          const li=element('li',undefined,'saved-removed');
          li.dataset.bookmark=id;
          const undo=button(tr('撤销','Undo'),()=>void toggleSaved(id,title,true));
          undo.setAttribute('aria-label',tr('撤销取消收藏','Undo removal')+' · '+title);
          li.append(element('div',tr('已取消收藏 · ','Removed · ')+title),undo);
          ul.insertBefore(li,ul.children.item(at));
        }
      }
      sec.append(ul);
      if (!rows.length) sec.append(element('p',saved ? tr('在文章页点「收藏文章」，之后可以在这里接着读。','Choose Save article on any article to find it here later.') : tr('已记录的文章和阅读时长会显示在这里。','Articles and their recorded reading times will appear here.')));
      if (rows.length>cap) sec.append(button(tr('显示更多','Show more'),() => {if (saved) bookmarkLimit+=12; else historyLimit+=12;render();}));
      body.append(sec);
    }
    body.append(followed,settings);
    shareBookmarks(p);
  }
  function render() {
    if (!profile) return;
    root.hidden=false;
    const focused=document.activeElement?.closest<HTMLElement>('#saved li')?.dataset.bookmark;
    body.replaceChildren();
    if (login) login.hidden=true;
    if (view==='article') renderArticle(profile);
    else if (view==='home') renderHome(profile);
    else {
      renderAccount(profile);
      if (focused) focusSaved(focused);
      if (!openedLibrary && ['#reader','#recent','#saved','#reader-settings'].includes(location.hash)) {
        (document.getElementById(location.hash.slice(1))??root).scrollIntoView({block:'start'});
      }
      openedLibrary = true;
    }
  }
  watchAccount(account => {
    const next = account?.member || (guestReadingAvailable() ? 0 : -1);
    if (next !== member) {
      for (const id of removed.keys()) forgetRemoval(id);
      resetClock(member === 0); revision++; member=next; profile=undefined; writing=false;
      mode='recommended'; bookmarkLimit=12; historyLimit=12; openedLibrary=false; message.textContent=''; fallback();
    }
    if (next >= 0) void load();
  });
  channel?.addEventListener('message',event => { if (member >= 0 && event.data?.member===member) void load(); });
  window.addEventListener('pagehide', () => {
    revision++;
    for (const id of removed.keys()) forgetRemoval(id);
    resetClock(true);
    profile = undefined;
    message.textContent = '';
    fallback();
  });
  function resume() {
    if (member === 0) void load();
    void refreshAccount();
  }
  window.addEventListener('focus',resume);
  window.addEventListener('pageshow',event => { if (event.persisted) resume(); });
}
