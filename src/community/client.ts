import { guardEdits, editBuffer } from './edit-buffer';
import { threadUpdates } from './thread-updates';
import { staffAssistant } from './staff-assistant';
import { composerDrafts } from './composer-drafts';
import { backToList, boardLinks, directory, rememberList, topicPage, normalizeTerm, type Filters } from './forum-directory';
import { handOffSearch, readSearch } from '../scripts/search-state';
import { replyInbox } from './reply-inbox';
import { updateWarning } from './leave-guard';
import { reportTools, reviewReport } from './reports';
import { communityCopy } from './copy';
import { entryActions, validatePost, type Entry } from './entry-actions';
import { boards, forumHref } from './boards';

import { api, canManage, element, errorText, memberBadges, RequestError, refreshAccount, updateAccount, watchAccount, type Account } from './account';
type Listing = { items: Entry[]; before: number | null; topic?: Entry; focus?: Entry; latest?: number };

export function startCommunity(root: HTMLElement, opened = false) {
  const lang = root.dataset.lang === 'zh' ? 'zh' : 'en';
  const text = communityCopy[lang];
  const locale = lang === 'zh' ? 'zh-CN' : 'en';
  const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' });
  const todayFormat = new Intl.DateTimeFormat(locale, { timeStyle: 'short' });
  const fullFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'full', timeStyle:'long' });
  const query = new URLSearchParams(location.search);
  const topicParam = query.get('topic') ?? '';
  const forumTopic = /^[0-9a-f]{32}$/.test(topicParam) ? topicParam : '';
  const articleKey = root.dataset.thread;
  const searchTerm = articleKey ? '' : readSearch().query;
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
    q: searchTerm.trim().slice(0,100),
    view: ['active','waiting','solved'].includes(query.get('view') || '') ? query.get('view')! : 'new',
    scope: query.get('scope')==='topics'?'topics':'all',
  };
  if(picks) picks.hidden=Boolean(key || invalid);
  const endpoint = key ? 'posts/' + encodeURIComponent(key) : 'topics';
  const inbox = articleKey ? undefined : replyInbox(lang,cards);
  const preview = document.querySelector<HTMLElement>('[data-reader-preview]');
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
  let retryAppend = false;
  const clearEditDialog=guardEdits(root,()=>user?.member,zh);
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
    for (const switcher of document.querySelectorAll<HTMLAnchorElement>('a[data-language-switch]')) {
      const target = new URL(switcher.href);
      if (board) target.searchParams.set('board', board);
      if (pick) target.searchParams.set('discuss', pick.dataset.pick!);
      if (forumTopic) target.searchParams.set('topic', forumTopic);
      for (const name of ['at','origin','shown','view','post','scope','depth']) {
        const value=query.get(name);
        if(value)target.searchParams.set(name,value);
      }
      if(invalid)target.search=location.search;
      if (pick || forumTopic) target.hash = 'community';
      switcher.href = target.href;
    }
    handOffSearch('a[data-language-switch], [data-forum-board], [data-pick] h3 a, .discuss-link, .forum-hit, [data-community-list] [data-post-id] > a, [data-reader-preview] a, [data-search-return], [data-wide-search]',
      ()=>({query:filters.q}),
      ()=>!filters.q || window.confirm(tr('浏览器无法传递搜索词。丢弃关键词并继续？','Your browser cannot carry the search. Continue without the keywords?')));
    if(key || invalid)boardLinks(lang,filters);
  }

  const notice=find('notice');
  const updates=find('updates');
  const incoming=find('incoming');
  const latest=find<HTMLButtonElement>('latest');
  const languages=find('languages');
  const header=root.querySelector<HTMLElement>('.community-heading h2')!;
  if(!articleKey && key)header.textContent=tr('讨论','Discussion');
  let focusId = Number(query.get('post'));
  if(!Number.isSafeInteger(focusId)||focusId<1)focusId=0;
  let missingThread=false;
  let closed=false;
  let inspecting=false;
  const dirtyEdit=()=>Boolean(root.querySelector('[data-edit-dirty=true]'));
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
    topLink.setAttribute('data-search-return','');
    topLink.href = backToList(lang,board,query);
    topLink.textContent = tr('返回刚才的列表','Back to list');
    topLink.removeAttribute('data-view-messages');
  }
  if(pick || forumTopic) {
    home.href=forumHref(lang,board);
    home.textContent=board?tr('查看'+boardName(board)+'板块','Browse '+boardName(board)):tr('全部话题','All topics');
    if (topLink && query.get('origin')!=='all' && !filters.q && !query.has('view')) {
      home.href=forumHref(lang);
      home.textContent=tr('查看全部话题','Browse all topics');
      if(!query.has('at'))topLink.textContent=board ? tr('查看'+boardName(board)+'板块','Browse '+boardName(board)) : tr('查看全部话题','All topics');
      if(!board)home.hidden=true;
    }
  }
  function closeDiscussion(missing:boolean) {
    missingThread=missing;
    closed=true;
    if(missing)notice.textContent=text.missing;
    if(activeTopic){activeTopic.deleted=1;activeTopic.title=activeTopic.body='';renderTopic()}
    root.querySelectorAll<HTMLElement>('[data-reply-to],[data-answer],[data-edit-entry]').forEach(e=>e.hidden=true);
    for(const e of root.querySelectorAll<HTMLButtonElement>('.community-entry-actions form button[type=submit]'))e.disabled=true;
    find('writing').hidden=true;
    syncActions();
  }
  const alerts=threadUpdates(root,key,endpoint,()=>loaded && !isClosed(),closeDiscussion,entries=>{
    if(!rows.length && entries.length)status.textContent='';
    const ids=new Set(entries.map(e=>e.id));
    const previous=[...incoming.querySelectorAll<HTMLElement>('[data-post-id]')].reverse();
    list.prepend(...previous);
    rows=[...entries].reverse().concat(rows.filter(r=>!ids.has(r.id)));
    const cards=entries.map(entry=>{
      const existing=list.querySelector<HTMLElement>('[data-post-id="'+entry.id+'"]');
      if(existing?.querySelector('[data-edit-dirty=true]'))return existing;
      existing?.remove();
      return card(entry);
    });
    incoming.replaceChildren(...cards);
  });
  function syncActions() {
    submit.disabled=!user || !loaded || sending || isClosed() || !drafts.ready();
    body.readOnly=title.readOnly=isClosed();
    submit.hidden=isClosed();
    compose.hidden=isClosed() && !body.value && !title.value;
    languages.hidden=!requested;
    updates.hidden=!key || !loaded || isClosed();
    find('report-guest').hidden=Boolean(user);
    find('conditions').hidden=Boolean(user);
    if(isClosed()){
      drafts.state(text.closed);
      find('writing').hidden=true;
    }
  }
  function setUser(member: Account | null) {
    const identityChanged = member?.member !== user?.member || member?.moderator !== user?.moderator || member?.delegated !== user?.delegated;
    const old=user?.member;
    user = member?.name ? member : null;
    if(identityChanged){
      clearEditDialog();
      document.dispatchEvent(new Event('forum:identity'));
      drafts.identity(user);
      inbox?.(user?.member);
      find('posted').replaceChildren();find('posted').hidden=true;
      void checkAssistant();
      if(old!==user?.member) alerts.identity(user?.member);
      if (old!==user?.member){
        if(activeTopic)activeTopic.reported=false;
        for(const row of rows)row.reported=false;
        if(requested && key && loaded)void populate();
      }
    }
    if(old && !user && editBuffer(old).size) {
      notice.textContent=tr('本页有未提交的改稿。请勿刷新，用原账号登录可恢复。','Edits remain on this page. Do not reload. Sign back in to the original account to restore them.');
    } else if (user && !old) notice.textContent='';
    if (user && !invalid) openDiscussion();
    if (!requested && !invalid) {
      status.textContent = '';
      open.hidden = false;
      composeBox.hidden = true;
    }
    if (identityChanged) {
      render();
      find('resume').replaceChildren();find('resume').hidden=true;
    }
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
    const path=new URL(location.pathname,location.origin);
    if (!articleKey) {
      if(board)path.searchParams.set('board',board);
      if(pick)path.searchParams.set('discuss',pick.dataset.pick!);
      if(forumTopic)path.searchParams.set('topic',forumTopic);
    } else {
      // Only the source resolved by the page may select a non-default discussion.
      const slug=articleKey.split(':')[1];
      if(slug && query.get('from')===slug)path.searchParams.set('from',slug);
      if(slug && document.querySelector<HTMLElement>('[data-lab]')?.dataset.primary===slug)
        path.searchParams.set('case',slug);
    }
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
    const stamp=(d:Date)=>d.toDateString()===new Date().toDateString() ? todayFormat.format(d) : dateFormat.format(d);
    time.textContent = stamp(date);
    time.title=fullFormat.format(date);
    line.append(entry.name || '', ' · ');
    if(!entry.revision){
      const stampDetails=document.createElement('details');
      const summary=document.createElement('summary');
      summary.append(time);
      stampDetails.append(summary,element('span',time.title));
      line.append(stampDetails);
    } else line.append(time);
    if(entry.revision>0){
      const history=document.createElement('details');
      const summary=document.createElement('summary');
      summary.textContent=tr('已编辑','Edited')+(entry.edited?' '+stamp(new Date(entry.edited*1000)):'');
      history.append(summary,element('span',tr('发布于 ','Posted ')+time.title));
      if(entry.edited)history.append(element('span',tr('修改于 ','Edited ')+fullFormat.format(entry.edited*1000)));
      line.append(' · ',history);
    }
    if(entry.parent_changed && !entry.parent_removed)line.append(' · '+tr('上文后来有修改','Original edited later'));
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
      if(removed)closeDiscussion(false);
    } else {
      const item=root.querySelector<HTMLElement>('[data-post-id="'+entry.id+'"]');
      const top=item?.getBoundingClientRect().top;
      const neighbor=item?.nextElementSibling || item?.previousElementSibling;
      if(removed) {
        rows=rows.filter(row=>row.id!==entry.id);
        item?.remove();
        if(drafts.snapshot().parent===entry.id)drafts.missing();
        for(const r of rows.filter(r=>r.parent===entry.id)){
          r.parent_removed=1;r.parent=undefined;r.excerpt=undefined;r.reply_to=undefined;
          const row=root.querySelector<HTMLElement>('[data-post-id="'+r.id+'"]');
          row?.querySelector('.community-byline')?.replaceWith(byline(r));
          row?.querySelector('blockquote')?.remove();
        }
        if(neighbor instanceof HTMLElement)neighbor.focus({preventScroll:true});
        if(!rows.length && !before)status.textContent=articleKey?text.noComments:text.noReplies;
      } else {
        if(drafts.snapshot().parent===entry.id)void drafts.restoreParent(entry.id);
        for(const r of rows.filter(r=>r.parent===entry.id)){
          const container=root.querySelector('[data-post-id="'+r.id+'"]');
          const quote=container?.querySelector('blockquote');
          r.excerpt=entry.body?.slice(0,88);
          r.parent_changed=1;
          if(quote)quote.textContent=r.excerpt || '';
          container?.querySelector('.community-byline')?.replaceWith(byline(r));
        }
        item?.replaceWith(card(entry));
      }
      if(activeTopic?.answer===entry.id){activeTopic.answer=undefined;renderTopic()}
      const replacement=removed?neighbor:root.querySelector('[data-post-id="'+entry.id+'"]');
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
    }, removeOnly || !!entry.thread_closed || (!queue && closed), entry.thread || key, user.member);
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
      if (activeTopic.deleted) topic.append(element('p', text.closed+' '+tr('已有回复只读，仍可删除自己的发言或举报。','Existing replies are read-only. You can still delete your own replies or report others.')));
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
      const opener=pick.querySelector('template')?.content.cloneNode(true);
      if(opener) {
        topic.append(opener);
        topic.querySelector<HTMLElement>('[data-join-prompt]')?.addEventListener('click',scrollToForm);
      }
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
      if(!activeTopic || !user)return;
      const current=activeTopic;
      const member=user.member;
      const expected=current.answer??null;
      const preview=current.answer_preview;
      const previous=preview?.post===expected?'#'+expected+' '+preview.name+' · '+preview.excerpt:'#'+expected;
      const next='#'+entry.id+' '+entry.name+' · '+(entry.body||'').slice(0,70);
      const question=!selected?tr('取消采纳以下回复？','Unmark this answer?')+'\n'+next:
        expected?tr('替换已采纳的答案？','Replace the accepted answer?')+'\n'+previous+'\n→ '+next:
        tr('采纳以下回复为答案？','Mark this reply as the answer?')+'\n'+next;
      if(!confirm(question))return;
      button.disabled=true;
      try {
        await api('entry/answer',{id:entry.id,revision:entry.revision,selected,expected,member});
        if(current!==activeTopic || member!==user?.member)return;
        current.answer=selected?entry.id:null;
        current.answer_preview=selected?{post:entry.id,name:entry.name,excerpt:(entry.body||'').slice(0,70)}:undefined;
      } catch(error){
        if(current!==activeTopic || member!==user?.member)return;
        if(!(error instanceof RequestError) || error.code!=='answer_changed'){notice.textContent=errorText(error,text);return}
        notice.textContent=tr('另一窗口已更改答案。请核对后重新选择。','The accepted answer changed in another window. Review it before choosing again.');
        const fresh=await api<Listing>(endpoint+'?single=1&focus='+current.id).catch(()=>null);
        if(current!==activeTopic || !fresh?.topic || member!==user?.member)return;
        current.answer=fresh.topic.answer;
        current.answer_preview=fresh.topic.answer_preview;
      } finally {button.disabled=false}
      if(!topic.querySelector('form'))renderTopic();
      for (const row of rows) {
        const ctrl=root.querySelector<HTMLButtonElement>('[data-answer="'+row.id+'"]');
        if(ctrl)ctrl.textContent=answerLabel(row);
        root.querySelector('[data-post-id="'+row.id+'"]')?.classList.toggle('accepted-answer',current.answer===row.id);
      }
    };
    return button;
  }
  function card(entry: Entry) {
    const item = element('li', undefined, 'community-entry');
    item.dataset.postId=String(entry.id);
    item.tabIndex=-1;
    if (entry.key) {
      const link = document.createElement('a');
      const path=topicURL(entry.key,entry.board);
      if(entry.match)path.searchParams.set('post',String(entry.match.id));
      link.href = rememberList(path,'reader-'+entry.id,board);
      link.textContent = entry.deleted ? text.removedTopic : entry.title || '';
      item.append(link);
      if(entry.match) {
        const direct=document.createElement('a');
        direct.href=link.href;
        direct.className='forum-hit';
        direct.textContent=tr('回复 #','Reply #')+entry.match.id+' · '+entry.match.excerpt;
        item.append(direct);
      }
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
  function jump(id:number) {
    const here=focusMessage(id);
    if(!here && dirtyEdit()){
      window.open(messageLink(id),'_blank','noopener');return;
    }
    focusId=id;
    inspecting=true;
    latest.hidden=false;
    setLink(id);
    // A newer jump supersedes any unfinished lookup, even if already in the DOM.
    if(!here)void populate();
    else if(more.disabled && loaded){
      ++loadVersion;
      more.disabled=false;
      status.textContent='';
    }
  }



  function showReaderTopics() {
    if(!preview || !topLink || key || invalid)return;
    const total=rows.length+(before?'+':'');
    topLink.textContent=tr('读者主题','Reader topics')+' · '+total;
    preview.replaceChildren();
    const first=list.querySelector<HTMLAnchorElement>('[data-post-id] > a');
    preview.hidden=!first;
    if(!first)return;
    const label=filters.q ? tr('匹配的读者主题','Matching reader topic') :
      filters.view==='waiting'?tr('等你回答','No replies yet'):
      filters.view==='solved'?tr('已解决','Solved'):
      filters.view==='active'?tr('读者动态','Reader activity'):tr('读者新帖','Latest topic');
    preview.append(element('strong',label),first.cloneNode(true));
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
        if(filters.scope==='topics')params.set('scope','topics');
        if(filters.view!=='new')params.set('view',filters.view);
      }
      if(append && before)params.set('before',String(before));
      if(!append && focusId && key)params.set('focus',String(focusId));
      const page=await topicPage<Listing>(endpoint,params);
      if(version!==loadVersion)return;
      const at=new URLSearchParams(location.search).get('at');
      const target=!key && at?.startsWith('reader-')?Number(at.slice(7)):0;
      if(!append && target>0) {
        const depth=Math.min(240,Math.max(48,Number(query.get('depth'))||0));
        while(page.before && page.items.length<depth && !page.items.some(e=>e.id===target)) {
          params.set('before',String(page.before));
          const next=await topicPage<Listing>(endpoint,params);
          if(version!==loadVersion)return;
          page.items.push(...next.items);
          page.before=next.before;
          if(!next.items.length)break;
        }
      }
      missingThread=false;
      loaded=true;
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
        if(key)alerts.ready(page.latest ?? rows[0]?.id ?? activeTopic?.id ?? 0);
        latest.hidden=!key || !focusId;
        inspecting=Boolean(focusId && key);
        if(inspecting){
          setLink(focusId);
          notice.textContent=page.focus ? '' : tr('这条留言已删除或不可用。','This message was deleted or is unavailable.');
          const targetId=focusId;
          if(page.focus)requestAnimationFrame(()=>{
            if(version===loadVersion && targetId===focusId)focusMessage(targetId);
          });
        }
        if(target>0)requestAnimationFrame(()=>{
          if(version===loadVersion && !focusMessage(target) && rows.length){
            const neighbor=rows.reduce((a,b)=>Math.abs(a.id-target)<Math.abs(b.id-target)?a:b);
            focusMessage(neighbor.id);
            notice.textContent=tr('原主题不在当前结果中，已定位到附近。','The topic is no longer in these results. Showing a nearby topic.');
          }
        });
      }
      before=page.before;
      more.hidden=!before;
      status.textContent=rows.length || closed ? '' : articleKey?text.noComments:key?text.noReplies:
        (filters.q || filters.view!=='new') ? tr('没有匹配的读者主题。','No matching reader topics.') :
        tr('这里还没有读者主题。可以在下方发起话题。','No reader topics here yet. Start one below.');
      if(!key) {
        for(const link of list.querySelectorAll<HTMLAnchorElement>('[data-post-id] a')) {
          const url=new URL(link.href);
          if(rows.length>24)url.searchParams.set('depth',String(rows.length));
          link.href=url.href;
        }
        showReaderTopics();
      }
      const resume=find('resume');
      resume.replaceChildren();resume.hidden=true;
      if(key && user && !closed)for(const id of editBuffer(user.member!).keys()) {
        if(root.querySelector('[data-post-id="'+id+'"]'))continue;
        resume.hidden=false;
        resume.append(linkTo(id,tr('继续修改 #','Resume editing #')+id),' ');
      }
    } catch(error) {
      if(version!==loadVersion)return;
      const missing=error instanceof RequestError && error.code==='missing';
      if(key && missing && !append){
        missingThread=true;
        activeTopic=undefined;
        rows=[];
        render();
        more.hidden=true;
      }
      status.textContent=missing && !key ? text.unavailable : errorText(error,text);
      retryAppend=append;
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
  function refreshDirectory(pending=false){
    if(pending){
      ++loadVersion;
      before=null;
      rows=[];
      list.replaceChildren();
      more.hidden=retry.hidden=true;
      if(preview)preview.hidden=true;
      if(topLink)topLink.textContent=tr('读者主题','Reader topics');
      status.textContent=text.loading;
      return;
    }
    if(requested)void populate();
    else openDiscussion();
  }
  if(picks && !key && !invalid)directory(lang,board,picks,cards,filters,refreshDirectory,scrollToForm);
  render();
  if(!invalid && (opened || !articleKey))openDiscussion();
  document.querySelectorAll<HTMLElement>('[data-view-messages]').forEach(link=>link.addEventListener('click',openDiscussion));
  watchAccount(setUser);
  if(inbox)window.addEventListener('pageshow',event=>{
    if(event.persisted)void refreshAccount(true).then(()=>inbox(user?.member));
  });
  root.addEventListener('community:signed-in',()=>{
    openDiscussion();
    if(!isClosed())body.focus();
  });

  latest.onclick=()=>{
    if(root.querySelector('[data-edit-dirty=true]')){notice.textContent=tr('请先保存或取消修改。','Save or cancel your edits first.');return}
    focusId=0;setLink(0);notice.textContent='';
    void populate().then(()=>{if(!focusId)list.scrollIntoView({block:'start'})});
  };
  compose.addEventListener('submit',async event=>{
    event.preventDefault();
    if(!user || !loaded || sending || isClosed() || !drafts.ready())return;
    if(!validatePost(title,body,zh,feedback))return;
    const current=drafts.prepareSubmission();
    find('posted').hidden=true;
    const member=user.member;
    sending=true;syncActions();feedback.textContent='';
    try {
      const result=await api<{key?:string;board?:string;id?:number}>(endpoint,{...current,member});
      if(member!==user?.member)return;
      if(!Number.isSafeInteger(result.id) || !result.id || result.id<1 ||
        (!key && !/^forum:[0-9a-f]{32}$/.test(result.key || '')))throw new RequestError('submission_removed');
      drafts.cleared(current.submission);
      feedback.textContent=drafts.snapshot().body ? tr('上一份已发布，新稿仍在编辑。','Previous message posted. Your new draft is still here.') : text.published;
      if(!key && result.key) {
        const link=document.createElement('a');
        link.href=topicURL(result.key,result.board).href;
        link.textContent=tr('查看新主题','View new topic')+' →';
        const posted=find('posted');
        const outside=(board && result.board!==board) || filters.view==='solved' || (filters.q &&
          ![current.title,current.body].some(v=>normalizeTerm(v).includes(normalizeTerm(filters.q))));
        posted.hidden=false;
        posted.replaceChildren(tr('已发到','Posted to ')+(boardName(result.board)||'')+(zh?'。':'. '),link);
        if(outside) {
          const all=document.createElement('a');
          all.href=forumHref(lang,result.board)+'#community';
          all.textContent=tr('清除筛选并查看目标板块','Clear filters and view board');
          const reason=board && board!==result.board?tr('当前在其他板块。','You are viewing another board. '):
            tr('当前筛选不包含新主题。','Your filters exclude this topic. ');
          posted.append(' ',reason,all);
        }
        link.focus({preventScroll:true});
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
            if(!inspecting)latest.hidden=false;
          }
        } else {
          focusId=0;
          await populate();
          if(!key && result.id && !rows.some(r=>r.id===result.id) && loaded && !rows.length) {
            status.textContent=tr('新主题已发布，当前筛选未包含它。','Posted successfully. This view excludes your topic.');
          }
        }
      }
      if(moderation?.open)void refreshManagement?.();
      void refreshAccount();
    } catch(error){
      if(member!==user?.member)return;
      feedback.textContent=errorText(error,text);
      if(error instanceof RequestError){
        if(error.code==='login'){updateAccount(null);drafts.expired()}
        if(error.code==='closed')closeDiscussion(false);
        if(error.code==='parent_changed' && current.parent && drafts.snapshot().parent===current.parent) {
          feedback.textContent=tr('上文已变，尚未发布。请核对后重新发送。','Original changed. Nothing was sent. Review it before posting again.');
          await drafts.restoreParent(current.parent);
        }
        if(error.code==='missing' && current.parent && drafts.snapshot().parent===current.parent)drafts.missing();
        if(error.code==='submission_removed')feedback.textContent=tr('上次提交的发言已删除或无法核实，草稿仍在。请核对后修改再发。','The original post was deleted or could not be verified. Your draft is here. Check it before editing and resending.');
        if(error.code==='submission_changed')feedback.textContent=tr('已发布内容和这次提交不同，草稿仍在。请先核对原帖。','The published version differs from this submission. Check it first. Your draft is still here.');
      }
      if((!(error instanceof RequestError) || error.code==='unavailable') && current.submission===drafts.snapshot().submission){
        feedback.textContent='';
        drafts.uncertain();
      }
    } finally {sending=false;syncActions()}
  });

  retry.addEventListener('click', () => {
    void populate(retryAppend);
    if(!retryAppend)void refreshAccount();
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
