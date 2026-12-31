import { staffAssistant } from './staff-assistant';
import { composerDrafts } from './composer-drafts';
import { backToList, directory, rememberList, type Filters } from './forum-directory';
import { updateWarning } from './leave-guard';
import { reportTools, reviewReport } from './reports';
import { communityCopy } from './copy';
import { entryActions, validatePost, type Entry } from './entry-actions';
import { boards, forumHref } from './boards';

import { api, canManage, element, errorText, memberBadges, RequestError, refreshAccount, updateAccount, watchAccount, type Account } from './account';
type Listing = { items: Entry[]; before: number | null; topic?: Entry; focus?: Entry };

export function startCommunity(root: HTMLElement, opened = false) {
  const lang = root.dataset.lang === 'zh' ? 'zh' : 'en';
  const text = communityCopy[lang];
  const locale = lang === 'zh' ? 'zh-CN' : 'en';
  const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'medium' });
  const query = new URLSearchParams(location.search);
  const topicParam = query.get('topic') ?? '';
  const forumTopic = /^[0-9a-f]{32}$/.test(topicParam) ? topicParam : '';
  const articleKey = root.dataset.thread;
  // Read the current edition's rendered selections. Only a known selection can open an article thread.
  const picks = document.querySelector<HTMLElement>('[data-forum-picks]');
  const cards = Array.from(picks?.querySelectorAll<HTMLElement>('[data-pick]') ?? []);
  const pick = !articleKey && !forumTopic ? cards.find(d => d.dataset.pick === query.get('discuss')) : undefined;
  const selected = boards.find(entry => entry.id === (pick?.dataset.board || query.get('board')));
  const board = selected?.id || '';
  const boardName = (id?: string) => boards.find((entry) => entry.id === id)?.[lang];
  const summary = document.querySelector<HTMLElement>('[data-board-summary]');
  if (summary && selected && !forumTopic && !pick) {
    summary.textContent = lang === 'zh' ? selected.zhNote : selected.enNote;
    summary.hidden = false;
  }
  const invalid = !articleKey && ((query.has('discuss') && !pick) || (query.has('topic') && !forumTopic));
  const key = articleKey || pick?.dataset.pickThread || (forumTopic ? 'forum:' + forumTopic : '');
  const zh = lang==='zh';
  const tr = (a:string,b:string) => zh?a:b;
  const filters: Filters = {
    q: (query.get('q') || '').trim().slice(0,100),
    view: ['active','waiting','solved'].includes(query.get('view') || '') ? query.get('view')! : 'new',
  };
  if(picks) picks.hidden=Boolean(key || invalid);
  const endpoint = key ? 'posts/' + encodeURIComponent(key) : 'topics';
  const draftScope = 'community-draft:' + (key || (board ? 'forum:' + board : 'forum'));
  const find = <T extends HTMLElement>(id: string) => root.querySelector<T>('[data-community-' + id + ']')!;
  const compose = find<HTMLFormElement>('compose');
  const title = compose.elements.namedItem('title') as HTMLInputElement;
  const body = compose.elements.namedItem('body') as HTMLTextAreaElement;
  const boardSelect = compose.elements.namedItem('board') as HTMLSelectElement;
  const status = find('status');
  const feedback = find('feedback');
  const list = find('list');
  const topic = find('topic');
  const open = find<HTMLButtonElement>('open');
  const composeBox = root.querySelector<HTMLElement>('.community-compose')!;
  let requested = false;
  function openDiscussion() {
    if (requested || invalid) return;
    requested = true;
    open.hidden = true;
    composeBox.hidden = false;
    void populate();
  }
  open.addEventListener('click', openDiscussion);
  const retry = find<HTMLButtonElement>('retry');
  const more = find<HTMLButtonElement>('more');
  const submit = compose.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const moderation = root.querySelector<HTMLDetailsElement>('[data-community-moderation]');
  let user: Account | null = null;
  let before: number | null = null;
  let loadVersion = 0;
  let rows: Entry[] = [];
  let activeTopic: Entry | undefined;
  let refreshManagement: (() => Promise<void>) | undefined;
  let loaded = false;
  let assistantReady = false;
  let assistantEpoch = 0;
  async function checkAssistant() {
    const version = ++assistantEpoch;
    assistantReady = false;
    if (!canManage(user)) return;
    try {
      const health = await api<{ available: boolean }>('assistant', undefined, 3000);
      if (!health.available || version !== assistantEpoch || !canManage(user)) return;
      assistantReady = true;
      root.querySelectorAll<HTMLElement>('[data-sakura-entry]').forEach(slot => { slot.hidden = false; });
    } catch { /* Moderation and posting work without the optional model. */ }
  }
  let sending = false;

  const home = find<HTMLAnchorElement>('home');
  home.hidden = !forumTopic && !pick;
  if (!articleKey && selected) {
    home.href = forumHref(lang, board);
    home.textContent = lang === 'zh' ? '← 返回' + selected[lang] + '板块' : '← Back to ' + selected[lang];
  }
  find('title').hidden = Boolean(key);
  find('board-field').hidden = Boolean(key);
  boardSelect.disabled = Boolean(key);
  boardSelect.value = board || 'general';
  title.disabled = Boolean(key);
  title.required = !key;
  find('new-topic').hidden = Boolean(key);
  if (!articleKey) {
    document.querySelectorAll<HTMLAnchorElement>('[data-forum-board]').forEach((link) => {
      if (link.dataset.forumBoard === board) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    const switcher = document.querySelector<HTMLAnchorElement>('a[data-language-switch]');
    if (switcher) {
      const target = new URL(switcher.href);
      if (board) target.searchParams.set('board', board);
      if (pick) target.searchParams.set('discuss', pick.dataset.pick!);
      if (forumTopic) target.searchParams.set('topic', forumTopic);
      for (const name of ['at','origin','shown','view','q','post']) {
        const value=query.get(name);
        if(value)target.searchParams.set(name,value);
      }
      if(invalid)target.search=location.search;
      if (pick || forumTopic) target.hash = 'community';
      switcher.href = target.href;
    }
  }

  const notice=find('notice');
  const updates=find('updates');
  const unread=find<HTMLButtonElement>('new');
  const mute=find<HTMLButtonElement>('mute');
  const latest=find<HTMLButtonElement>('latest');
  const languages=find('languages');
  const header=root.querySelector<HTMLElement>('.community-heading h2')!;
  if(!articleKey && key)header.textContent=tr('讨论','Discussion');
  let focusId = Number(query.get('post'));
  if(!Number.isSafeInteger(focusId)||focusId<1)focusId=0;
  let missingThread=false;
  let closed=false;
  let inspecting=false;
  let newest=0;
  let muted=false;
  const mutedKey=()=> 'forum-muted:'+ (user?.member||'guest')+':'+key;
  const isClosed=()=>closed || invalid || missingThread;
  const drafts=composerDrafts(root,draftScope,endpoint,board||'general',Boolean(key),syncActions,openDiscussion,isClosed);
  if(invalid){
    status.textContent=tr('找不到这个话题，请返回板块或重新搜索。','This topic is unavailable. Return to the board or search again.');
    home.hidden=false;
    open.hidden=composeBox.hidden=true;
    document.querySelector<HTMLElement>('[data-draft-mode=forum]')?.setAttribute('hidden','');
    const fresh=document.createElement('a');
    fresh.href=forumHref(lang,board)+'#community';
    fresh.textContent=tr('查看读者主题','View reader topics');
    notice.append(fresh);
  }
  const topLink = document.querySelector<HTMLAnchorElement>('header [data-view-messages]');
  if(topLink && (invalid || key)){
    topLink.href = backToList(lang,board,query);
    topLink.textContent = tr('返回话题','Back to topics');
    topLink.removeAttribute('data-view-messages');
  }
  if(pick || forumTopic) {
    home.href=backToList(lang,board,query);
    if(query.get('origin')==='all') home.textContent=tr('← 返回全部话题','← Back to all topics');
  }
  function syncActions() {
    submit.disabled=!user || !loaded || sending || isClosed() || !drafts.ready();
    body.readOnly=title.readOnly=isClosed();
    submit.hidden=isClosed();
    compose.hidden=isClosed() && !body.value && !title.value;
    languages.hidden=!requested;
    updates.hidden=!key || !loaded || isClosed();
    find('report-guest').hidden=Boolean(user);
    if(isClosed())drafts.state(text.closed);
  }
  function setUser(member: Account | null) {
    const identityChanged = member?.member !== user?.member || member?.moderator !== user?.moderator || member?.delegated !== user?.delegated;
    const old=user?.member;
    user = member?.name ? member : null;
    if(identityChanged){
      drafts.identity(user);
      void checkAssistant();
      getMute();
      if (old!==user?.member){
        if(activeTopic)activeTopic.reported=false;
        for(const row of rows)row.reported=false;
        if(requested && key && loaded)void populate();
      }
    }
    if (user && !invalid) openDiscussion();
    if (!requested && !invalid) {
      status.textContent = '';
      open.hidden = false;
      composeBox.hidden = true;
    }
    if (identityChanged) render();
    if (moderation) {
      find("reports").hidden = !canManage(user);
      find("queue").hidden = !canManage(user);
      if (identityChanged) {
        find("issued").hidden = true;
        find("issued").querySelector("input")!.value = "";
        find("review-list").replaceChildren();
        find("review-more").hidden = true;
        find("review-status").textContent = "";
        if (moderation.open && canManage(user)) void refreshManagement?.();
      }
      moderation.hidden = !user?.moderator;
      if (!moderation.hidden && location.hash === '#moderation' && !moderation.open) {
        moderation.open = true;
        moderation.scrollIntoView({ block: 'start' });
      }
      if (moderation.hidden) {
        moderation.open = false;
        find('review-list').replaceChildren();
        const issued = find('issued');
        issued.hidden = true;
        issued.querySelector('input')!.value = '';
      }
    }
    syncActions();
  }

  function messageLink(id:number) {
    const path=new URL(location.href);
    path.searchParams.set('post',String(id));
    path.hash='community';
    return path.href;
  }
  function linkTo(id:number,label:string) {
    const link=document.createElement('a');
    link.href=messageLink(id);
    link.textContent=label;
    link.addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      void jump(id);
    });
    return link;
  }

  function byline(entry: Entry) {
    const date = new Date(entry.created * 1000);
    const line = element('p', undefined, 'community-byline');
    const time = document.createElement('time');
    time.dateTime = date.toISOString();
    time.textContent = dateFormat.format(date);
    line.append(entry.name || '', ' · ', time);
    if (entry.board) line.append(' · ' + boardName(entry.board));
    if(entry.parent_removed)line.append(' · '+tr('原留言已删除','Original deleted'));
    else if(entry.parent && entry.reply_to)line.append(' · ',linkTo(entry.parent,text.replying+' '+entry.reply_to+' #'+entry.parent));
    else if(entry.reply_to)line.append(' · '+text.replying+' '+entry.reply_to);
    line.append(memberBadges(entry, text));
    if (entry.id && key && !entry.thread) {
      const link=linkTo(entry.id,'#'+entry.id);
      link.className='post-anchor';
      const copy=document.createElement('button');
      copy.type='button';
      copy.className='message-link';
      copy.textContent=tr('复制链接','Copy link');
      copy.onclick=async()=>{
        try{
          await navigator.clipboard.writeText(link.href);
          copy.textContent=tr('已复制','Copied');
          setTimeout(()=>copy.textContent=tr('复制链接','Copy link'),2200);
        }catch{window.prompt(tr('复制留言链接','Copy message link'),link.href)}
      };
      line.append(' · ',link,copy);
    }
    return line;
  }

  function replaceEntry(entry:Entry, removed:boolean) {
    if(activeTopic?.id===entry.id){
      if(removed){
        closed=true;
        activeTopic={...activeTopic,deleted:1,body:'',title:'',answer:undefined};
        drafts.state(text.closed);
      }
      renderTopic();
      if(removed)for(const r of rows){
        const item=list.querySelector<HTMLElement>('[data-post-id="'+r.id+'"]');
        if(item)item.querySelectorAll<HTMLButtonElement>('[data-reply-to], [data-answer]').forEach(button=>button.hidden=true);
      }
    } else {
      const item=list.querySelector<HTMLElement>('[data-post-id="'+entry.id+'"]');
      const top=item?.getBoundingClientRect().top;
      const neighbor=item?.nextElementSibling || item?.previousElementSibling;
      if(removed) {
        rows=rows.filter(row=>row.id!==entry.id);
        item?.remove();
        if(drafts.snapshot().parent===entry.id)drafts.missing();
        for(const r of rows.filter(r=>r.parent===entry.id)){
          r.parent_removed=1;r.parent=undefined;r.excerpt=undefined;r.reply_to=undefined;
          const row=list.querySelector<HTMLElement>('[data-post-id="'+r.id+'"]');
          row?.querySelector('.community-byline')?.replaceWith(byline(r));
          row?.querySelector('blockquote')?.remove();
        }
        if(neighbor instanceof HTMLElement)neighbor.focus({preventScroll:true});
        if(!rows.length && !before)status.textContent=articleKey?text.noComments:text.noReplies;
      } else {
        for(const r of rows.filter(r=>r.parent===entry.id)){
          const quote=list.querySelector('[data-post-id="'+r.id+'"] blockquote');
          r.excerpt=entry.body?.slice(0,88);
          if(quote)quote.textContent=r.excerpt || '';
        }
        item?.replaceWith(card(entry));
      }
      if(activeTopic?.answer===entry.id){activeTopic.answer=undefined;renderTopic()}
      const replacement=removed?neighbor:list.querySelector('[data-post-id="'+entry.id+'"]');
      if(replacement && top!==undefined)window.scrollBy(0,replacement.getBoundingClientRect().top-top);
    }
    updateWarning();
    syncActions();
  }
  function actions(entry: Entry, queue = false) {
    if (entry.deleted || !user) return [];
    const removeOnly = user.member !== entry.author_id && user.moderator !== 2;
    if (removeOnly && (!canManage(user) || entry.moderator)) return [reportTools(entry, lang === 'zh', text)];
    const controls = entryActions(entry, text, async (removed) => {
      if(!queue) replaceEntry(entry,removed);
      else if(!root.querySelector('[data-edit-dirty=true]'))await populate();
      if(moderation?.open)await refreshManagement?.();
      void refreshAccount();
    }, removeOnly, entry.thread || key, user.member);
    if (!canManage(user) || (entry.moderator && user.moderator !== 2)) return [controls];
    const slot = element('div');
    slot.dataset.sakuraEntry = String(entry.id);
    slot.hidden = !assistantReady;
    const fill = queue || activeTopic?.deleted ? undefined : (draft: string) => {
      if (!canManage(user) || !slot.isConnected || sending) return;
      if (body.value.trim() && !confirm(lang === 'zh' ? '替换现有回复草稿？' : 'Replace the current draft?')) return;
      if(!drafts.reply(!entry.is_topic && entry !== activeTopic ? entry : undefined))return;
      body.value = draft;
      body.dispatchEvent(new Event('input', {bubbles:true}));
      body.focus();
    };
    slot.append(staffAssistant(entry, lang, fill));
    return [controls, slot];
  }

  function renderTopic() {
    if (activeTopic) {
      topic.dataset.postId=String(activeTopic.id);
      topic.replaceChildren(element('h2', activeTopic.deleted ? text.removedTopic : activeTopic.title));
      if (activeTopic.deleted) topic.append(element('p', text.closed));
      else {
        topic.append(byline(activeTopic),element('p',activeTopic.body,'community-body'), ...actions(activeTopic));
        if(activeTopic.answer)topic.append(linkTo(activeTopic.answer,tr('已解决 · 查看答案','Solved · View answer')+' #'+activeTopic.answer));
      }
      topic.hidden = false;
    } else if (pick) {
      const links = pick.querySelector('.forum-pick-links')!.cloneNode(true) as HTMLElement;
      links.querySelector('.discuss-link')!.remove();
      topic.replaceChildren(
        element('small', tr('站内选题 · ','Editorial topic · ') + pick.querySelector('small')!.textContent, 'community-byline'),
        element('h2', pick.querySelector('h3')!.textContent || ''),
        pick.querySelector('p')!.cloneNode(true),
        links
      );
      topic.hidden = false;
    } else {
      topic.replaceChildren();
      topic.hidden = true;
    }
  }

  function render() {
    renderTopic();
    list.replaceChildren(...rows.map(card));
  }

  function topicURL(value:string, id?:string) {
    const url=new URL(forumHref(lang,id),location.origin);
    url.searchParams.set('topic',value.slice('forum:'.length));
    url.hash='community';
    return url;
  }
  function answerLabel(entry:Entry){
    return activeTopic?.answer===entry.id?tr('取消采纳','Unmark answer'):tr('采纳为答案','Mark as answer');
  }
  function answerControl(entry:Entry) {
    const button=document.createElement('button');
    button.type='button';
    button.dataset.answer=String(entry.id);
    button.textContent=answerLabel(entry);
    button.onclick=async()=>{
      const selected=activeTopic?.answer!==entry.id;
      if(!activeTopic || !confirm(selected?tr('将这条回复标为答案？','Mark this reply as the answer?'):tr('取消采纳这条回复？','Unmark this answer?')))return;
      button.disabled=true;
      try {
        await api('entry/answer',{id:entry.id,revision:entry.revision,selected,member:user?.member});
        activeTopic.answer=selected?entry.id:undefined;
        if(!topic.querySelector('form'))renderTopic();
        for (const row of rows) {
          const ctrl=list.querySelector<HTMLButtonElement>('[data-answer="'+row.id+'"]');
          if(ctrl)ctrl.textContent=answerLabel(row);
          list.querySelector('[data-post-id="'+row.id+'"]')?.classList.toggle('accepted-answer',activeTopic.answer===row.id);
        }
      } catch(error){notice.textContent=errorText(error,text)}
      finally {button.disabled=false}
    };
    return button;
  }
  function card(entry: Entry) {
    const item = element('li', undefined, 'community-entry');
    item.dataset.postId=String(entry.id);
    item.tabIndex=-1;
    if (entry.key) {
      const link = document.createElement('a');
      link.href = rememberList(topicURL(entry.key,entry.board),'reader-'+entry.id,board);
      link.textContent = entry.deleted ? text.removedTopic : entry.title || '';
      item.append(link);
      if (!entry.deleted) {
        const total=entry.replies || 0;
        const stats=entry.answer ? tr('已解决','Solved') : !total ? tr('等你回答','No replies yet') : '';
        const activity = new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeStyle:'short'}).format((entry.last_at||entry.created)*1000);
        item.append(byline(entry),element('p',[stats,total+tr(' 条回复',total===1?' reply':' replies'),tr('最近活动 ','Last active ')+activity].filter(Boolean).join(' · '),'community-note'));
      }
    } else {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.replyTo=String(entry.id);
      button.textContent = text.reply;
      button.addEventListener('click', () => drafts.reply(entry));
      button.hidden = Boolean(activeTopic?.deleted);
      item.append(byline(entry));
      if(entry.excerpt)item.append(element('blockquote',entry.excerpt));
      item.append(element('p', entry.body, 'community-body'), button, ...actions(entry));
      if(activeTopic?.answer===entry.id)item.classList.add('accepted-answer');
      if(activeTopic?.board==='technology' && user?.member===activeTopic.author_id && !activeTopic.deleted)
        item.append(answerControl(entry));
    }
    return item;
  }

  function focusMessage(id:number) {
    const element=root.querySelector<HTMLElement>('[data-post-id="'+id+'"]');
    if(!element)return false;
    root.querySelector('.focused-message')?.classList.remove('focused-message');
    element.classList.add('focused-message');
    element.tabIndex=-1;
    element.focus({preventScroll:true});
    element.scrollIntoView({block:'center'});
    return true;
  }

  function setLink(id:number) {
    const url=new URL(location.href);
    if(id)url.searchParams.set('post',String(id));else url.searchParams.delete('post');
    history.replaceState(history.state,'',url);
    document.querySelectorAll<HTMLAnchorElement>('a[data-language-switch]').forEach(link=>{
      const other=new URL(link.href);
      if(id)other.searchParams.set('post',String(id));else other.searchParams.delete('post');
      if(id || key)other.hash='community';
      link.href=other.href;
    });
  }
  async function jump(id:number) {
    if(!focusMessage(id)) {
      if(root.querySelector('[data-edit-dirty=true]')){
        window.open(messageLink(id),'_blank','noopener');return;
      }
      focusId=id;
      await populate();
    }
    setLink(id);
  }

  function getMute(){
    try{muted=localStorage.getItem(mutedKey())==='1'}catch{muted=false}
    mute.setAttribute('aria-pressed',String(muted));
    mute.textContent=muted?tr('开启本页提醒','Enable updates'):tr('关闭本页提醒','Mute updates');
    if(muted)unread.hidden=true;
  }
  mute.onclick=()=>{
    muted=!muted;
    try{localStorage.setItem(mutedKey(), muted?'1':'0')}catch{}
    mute.setAttribute('aria-pressed',String(muted));
    mute.textContent=muted?tr('开启本页提醒','Enable updates'):tr('关闭本页提醒','Mute updates');
    if(muted)unread.hidden=true;
    else void checkNew();
  };
  getMute();
  let checking=false;
  async function checkNew() {
    if (!key || !loaded || checking || isClosed() || document.hidden || !navigator.onLine)return;
    checking=true;
    const version=loadVersion;
    try {
      const r=await api<{new:number;first:number;closed:boolean}>(endpoint+'?after='+newest);
      if(version!==loadVersion)return;
      if(r.closed){
        closed=true;
        if(activeTopic){activeTopic.deleted=1;activeTopic.title=activeTopic.body='';renderTopic()}
        list.querySelectorAll<HTMLElement>('[data-reply-to],[data-answer]').forEach(e=>e.hidden=true);
        syncActions();return;
      }
      unread.hidden=muted || !r.new;
      if (r.new && !muted){
        unread.textContent=zh?r.new+' 条新回复':r.new+(r.new===1?' new reply':' new replies');
        unread.onclick=()=>void jump(r.first);
      }
    }catch(e){
      if(e instanceof RequestError && e.code==='missing' && version===loadVersion){missingThread=true;notice.textContent=text.missing;syncActions()}
    } finally {checking=false}
  }
  if (key) {
    document.addEventListener('visibilitychange',()=>void checkNew());
    window.addEventListener('focus',()=>void checkNew());
    window.addEventListener('online',()=>void checkNew());
    window.setInterval(()=>{if(!muted)void checkNew()},60000);
  }

  async function populate(append=false) {
    if(invalid)return;
    const version=++loadVersion;
    retry.hidden=true;
    more.disabled=true;
    status.textContent=text.loading;
    try {
      const params=new URLSearchParams();
      if(!key){
        if(board)params.set('board',board);
        if(filters.q)params.set('q',filters.q);
        if(filters.view!=='new')params.set('view',filters.view);
      }
      if(append && before)params.set('before',String(before));
      if(!append && focusId && key)params.set('focus',String(focusId));
      const page=await api<Listing>(endpoint+(params.size?'?'+params:''));
      if(version!==loadVersion)return;
      missingThread=false;
      closed=Boolean(page.topic?.deleted);
      if(append){
        const known=new Set(rows.map(r=>r.id));
        const extra=page.items.filter(entry=>!known.has(entry.id));
        rows.push(...extra);
        list.append(...extra.map(card));
      }else{
        activeTopic=page.topic;
        rows=page.items;
        render();
        newest=rows[0]?.id||activeTopic?.id||0;
        unread.hidden=true;
        latest.hidden=!key || !focusId;
        inspecting=Boolean(focusId && key);
        if(inspecting){
          setLink(focusId);
          notice.textContent=page.focus ? '' : tr('这条留言已删除或不可用。','This message was deleted or is unavailable.');
          if(page.focus)requestAnimationFrame(()=>focusMessage(focusId));
        }
        const at=query.get('at');
        if(!key && at?.startsWith('reader-'))requestAnimationFrame(()=>focusMessage(Number(at.slice(7))));
      }
      before=page.before;
      more.hidden=!before;
      status.textContent=rows.length || closed ? '' : articleKey?text.noComments:key?text.noReplies:
        (filters.q || filters.view!=='new') ? tr('没有匹配的读者主题。','No matching reader topics.') :
        tr('这里还没有读者主题。可以在下方发起话题。','No reader topics here yet. Start one below.');
      loaded=true;
    } catch(error) {
      if(version!==loadVersion)return;
      if(error instanceof RequestError && error.code==='missing' && !append){
        missingThread=true;
        activeTopic=undefined;
        rows=[];
        render();
        more.hidden=true;
      }
      status.textContent=errorText(error,text);
      retry.hidden=false;
      if(!append)loaded=false;
    } finally {
      if(version===loadVersion){more.disabled=false;syncActions()}
    }
  }

  function scrollToForm(){
    openDiscussion();
    const input=!key?title:body;
    requestAnimationFrame(()=>{
      input.focus({preventScroll:true});
      input.scrollIntoView({block:'center'});
    });
  }
  function refreshDirectory(){
    if(requested)void populate();
    else openDiscussion();
  }
  if(picks && !key && !invalid)directory(lang,board,picks,cards,filters,refreshDirectory,scrollToForm);
  render();
  if(!invalid && (opened || forumTopic || pick || (!articleKey && (location.hash==='#community'||query.get('at')?.startsWith('reader-')||filters.q||filters.view!=='new'))))openDiscussion();
  document.querySelectorAll<HTMLElement>('[data-view-messages]').forEach(link=>link.addEventListener('click',openDiscussion));
  watchAccount(setUser);
  root.addEventListener('community:signed-in',()=>{
    openDiscussion();
    if(!isClosed())body.focus();
  });

  latest.onclick=()=>{
    if(root.querySelector('[data-edit-dirty=true]')){notice.textContent=tr('请先保存或取消修改。','Save or cancel your edits first.');return}
    focusId=0;setLink(0);notice.textContent='';
    void populate().then(()=>list.scrollIntoView({block:'start'}));
  };
  compose.addEventListener('submit',async event=>{
    event.preventDefault();
    if(!user || !loaded || sending || isClosed() || !drafts.ready())return;
    if(!validatePost(title,body,zh,feedback))return;
    const current=drafts.prepareSubmission();
    const member=user.member;
    sending=true;syncActions();feedback.textContent='';
    try {
      const result=await api<{key?:string;board?:string;id?:number}>(endpoint,{...current,member});
      if(member!==user?.member)return;
      drafts.cleared(current.submission);
      feedback.textContent=drafts.snapshot().body ? tr('上一份已发布，新稿仍在编辑。','Previous message posted. Your new draft is still here.') : text.published;
      if(!key && result.key) {
        const link=document.createElement('a');
        link.href=topicURL(result.key,result.board).href;
        link.textContent=tr('查看新主题','View new topic')+' · '+boardName(result.board)+' →';
        feedback.append(' ',link);
        if(!link.closest('[hidden]'))link.focus({preventScroll:true});
      }
      if(key && result.id){
        const link=linkTo(result.id,tr('查看留言','View message')+' #'+result.id);
        feedback.append(' ',link);
      }
      if(!root.querySelector('[data-edit-dirty=true]')) {
        if(key && (inspecting || before || rows.length>=24) && result.id) {
          const r=await api<Listing>(endpoint+'?focus='+result.id+'&single=1').catch(()=>null);
          if(r?.focus && member===user?.member && !rows.some(i=>i.id===r.focus?.id)){
            rows.unshift(r.focus);
            list.prepend(card(r.focus));
            newest=r.focus.id;
          }
        } else {
          focusId=0;
          await populate();
        }
      }
      if(moderation?.open)void refreshManagement?.();
      void refreshAccount();
    } catch(error){
      if(member!==user?.member)return;
      feedback.textContent=errorText(error,text);
      if(error instanceof RequestError){
        if(error.code==='login'){updateAccount(null);drafts.expired()}
        if(error.code==='closed'){closed=true;drafts.state(text.closed)}
        if(error.code==='missing' && current.parent)drafts.missing();
      } else if(current.submission===drafts.snapshot().submission)drafts.uncertain();
    } finally {sending=false;syncActions()}
  });

  retry.addEventListener('click', () => {
    void populate();
    void refreshAccount();
  });
  more.addEventListener('click', () => void populate(true));
  if (moderation) {
    const reviewStatus = find('review-status');
    const reviewList = find('review-list');
    const next = find<HTMLButtonElement>('review-more');
    const reports = find<HTMLButtonElement>('reports');
    let reportsOnly = false;
    reports.addEventListener('click', () => {
      reportsOnly = !reportsOnly;
      reports.setAttribute('aria-pressed', String(reportsOnly));
      reviewList.replaceChildren();
      void loadMessages();
    });
    let cursor: number | null = null;
    let generation = 0;
    async function loadMessages(append = false) {
      const member = user?.member;
      if (!canManage(user)) return;
      const version = ++generation;
      reviewStatus.textContent = text.loading;
      next.disabled = true;
      try {
        const query = new URLSearchParams();
        if (reportsOnly) query.set('reports', '1');
        if (append && cursor) query.set('before', String(cursor));
        const page = await api<Listing>('moderation' + (query.size ? '?' + query : ''));
        if (version !== generation || user?.member !== member || !canManage(user)) return;
        if (!append) reviewList.replaceChildren();
        for (const entry of page.items) {
          const item = element('li', undefined, 'community-entry');
          const source = document.createElement('a');
          const [section, slug] = (entry.thread || '').split(':');
          source.href = section === 'forum' ? forumHref(lang, entry.board) + '&topic=' + slug + '#community'
            : (lang === 'zh' ? '/zh/' : '/') + section + '/' + slug + '/#community';
          source.textContent = entry.title || (section === 'reading' ? (lang === 'zh' ? '阅读室' : 'Reading Room') : (lang === 'zh' ? '文章' : 'Article')) + ' · ' + slug;
          item.append(source, byline(entry), element('p', entry.body, 'community-body'), ...actions(entry, true));
          if (entry.reasons && (user?.moderator === 2 || !entry.moderator)) item.append(reviewReport(entry, lang === 'zh', text, () => loadMessages()));
          reviewList.append(item);
        }
        cursor = page.before;
        next.hidden = !cursor;
        reviewStatus.textContent = page.items.length || append ? '' : reportsOnly ? (lang === 'zh' ? '没有待处理的举报。' : 'No open reports.') : text.reviewEmpty;
      } catch (error) {
        if (version === generation && user?.member === member) reviewStatus.textContent = errorText(error, text);
      } finally {
        if (version === generation) next.disabled = false;
      }
    }
    refreshManagement = () => loadMessages();
    moderation.addEventListener('toggle', () => { if (moderation.open) void loadMessages(); });
    find('queue').addEventListener('click', () => void loadMessages());
    next.addEventListener('click', () => void loadMessages(true));
    find<HTMLButtonElement>('invite').addEventListener('click', async (event) => {
      const button = event.currentTarget as HTMLButtonElement;
      const session = user;
      button.disabled = true;
      try {
        const { code } = await api<{ code: string }>('invite', {});
        if (user !== session) return;
        const issued = find('issued');
        issued.querySelector('input')!.value = code;
        issued.hidden = false;
      } catch (error) {
        reviewStatus.textContent = errorText(error, text);
      } finally {
        button.disabled = false;
      }
    });
  }
}
