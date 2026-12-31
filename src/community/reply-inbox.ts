import { api, element, RequestError } from './account';
import { forumHref } from './boards';
import { articleHref } from '../data/reader';

type Reply = {
  id:number; key:string; board:string|null; title:string|null;
  created:number; name:string; excerpt:string; direct:number;
};

// Recent public messages only. This list is not a read receipt and leaves no
// copies of other people's messages in browser storage.
export function replyInbox(lang:'zh'|'en', cards:HTMLElement[]) {
  const panel=document.querySelector<HTMLDetailsElement>('[data-forum-inbox]');
  if (!panel) return;
  const t=(a:string,b:string)=>lang==='zh'?a:b;
  const count=panel.querySelector<HTMLElement>('[data-inbox-count]')!;
  const status=panel.querySelector<HTMLElement>('[data-inbox-status]')!;
  const refresh=panel.querySelector<HTMLButtonElement>('[data-inbox-refresh]')!;
  const list=panel.querySelector('ol')!;
  const date=new Intl.DateTimeFormat(lang,{dateStyle:'medium',timeStyle:'short'});
  let owner:number|undefined;
  let generation=0;

  function item(reply:Reply) {
    const pick=cards.find(c=>c.dataset.pickThread===reply.key);
    const topic=reply.key.startsWith('forum:');
    const path=topic ? forumHref(lang,reply.board || '') : pick
      ? forumHref(lang,pick.dataset.board) : articleHref(reply.key,lang);
    const url=new URL(path,location.origin);
    if(topic)url.searchParams.set('topic',reply.key.slice(6));
    if(pick)url.searchParams.set('discuss',pick.dataset.pick!);
    url.searchParams.set('post',String(reply.id));
    url.hash='community';
    const link=document.createElement('a');
    link.href=url.href;
    const title=reply.title || pick?.querySelector('h3')?.textContent || t('文章讨论','Article discussion');
    const reason=reply.direct?t(' 回复了你',' replied to you'):t(' 在你的主题下留言',' commented on your topic');
    link.append(element('small',reply.name+reason+' · '+date.format(reply.created*1000)),
      element('strong',title+' · #'+reply.id), element('span',reply.excerpt));
    const li=document.createElement('li');
    li.append(link);
    return li;
  }
  async function load() {
    if(!owner)return;
    const request=++generation;
    refresh.disabled=true;
    status.textContent=t('正在查找回复…','Checking replies…');
    try {
      const result=await api<{member:number;items:Reply[]}>('topics?view=mine');
      if(generation!==request)return;
      if(result.member!==owner)throw new RequestError('login');
      const items=result.items.map(item);
      list.replaceChildren(...items);
      count.textContent=items.length?t(' · 最近 '+items.length+' 条',' · '+items.length+(items.length===1?' recent reply':' recent replies')):'';
      status.textContent=items.length?t('最多显示最近 20 条公开回复，含已读。','Up to 20 recent public replies, including ones you’ve read.')
        :t('暂时没人回复你或你的主题。','No replies to you or your topics yet.');
    } catch(error) {
      if(generation!==request)return;
      list.replaceChildren();
      count.textContent=t(' · 查看状态',' · Check status');
      status.textContent=error instanceof RequestError && error.code==='login'
        ?t('登录状态已变，请重新登录。','Your session changed. Please sign in again.')
        :t('暂时无法获取回复，请刷新重试。','Could not load replies. Try refreshing.');
    } finally {
      if(generation===request)refresh.disabled=false;
    }
  }
  function identity(member?:number) {
    ++generation;
    owner=member;
    panel!.hidden=!member;
    panel!.open=false;
    count.textContent=status.textContent='';
    list.replaceChildren();
    if(member)void load();
  }
  refresh.onclick=()=>void load();
  window.addEventListener('pagehide',()=>identity());
  return identity;
}
