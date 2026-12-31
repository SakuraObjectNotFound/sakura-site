import { api, RequestError } from './account';
import type { Entry } from './entry-actions';

// An old permalink changes the visible window, never the initial point for new replies.
export function threadUpdates(root:HTMLElement, key:string, endpoint:string, enabled:()=>boolean,
  close:(missing:boolean)=>void, render:(entries:Entry[])=>void) {
  const get=<T extends HTMLElement = HTMLElement>(id:string)=>root.querySelector<T>('[data-community-'+id+']')!;
  const zh=root.dataset.lang==='zh';
  const t=(a:string,b:string)=>zh?a:b;
  const area=get('window'), incoming=get('incoming'), writing=get('writing');
  const unread=get<HTMLButtonElement>('new'), mirror=get<HTMLButtonElement>('writing-new');
  const more=get<HTMLButtonElement>('next-update'), resume=get<HTMLButtonElement>('return-update');
  const mute=get<HTMLButtonElement>('mute'), notice=get('notice');
  const body=get('compose').querySelector('textarea')!;
  let scope='', muted=false, cursor:number|undefined, version=0, count=0, busy=false;
  let seen=new Set<number>(), batch:number[]=[];
  const point=()=> 'forum-read:'+scope;
  const mutedKey=()=> 'forum-muted:'+scope;
  function display() {
    const visible=enabled() && !muted;
    mute.setAttribute('aria-pressed',String(muted));
    mute.textContent=muted?t('开启本页提醒','Enable updates'):t('关闭本页提醒','Mute updates');
    unread.hidden=mirror.hidden=!visible || !count;
    unread.textContent=mirror.textContent=zh?count+' 条新回复':count+(count===1?' new reply':' new replies');
    resume.hidden=!visible || area.hidden || count>0;
    writing.hidden=resume.hidden && mirror.hidden;
    const left=Math.max(0,count-batch.filter(id=>id>(cursor??0)).length);
    more.textContent=left?t('本页已读，继续看 '+left+' 条','Mark page read and continue · '+left+' left'):
      t('已读完本页','Mark page read');
  }
  function advance(id:number) {
    cursor=id;
    try { sessionStorage.setItem(point(),String(id)) } catch {}
  }
  function readVisible() {
    for(const id of batch) {
      if(id<=(cursor??0))continue;
      if(!seen.has(id))break;
      advance(id);
      count=Math.max(0,count-1);
    }
    display();
  }
  const observer=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{
    for(const item of entries)if(item.isIntersecting && incoming.contains(item.target) && !document.hidden)
      seen.add(Number((item.target as HTMLElement).dataset.end));
    readVisible();
  },{rootMargin:'-60px 0px 0px 0px'});
  function reset() {
    version++;busy=false;
    observer?.disconnect();seen.clear();batch=[];
    incoming.replaceChildren();area.hidden=true;more.disabled=false;
    display();
  }
  function identity(member?:number) {
    scope=(member||'guest')+':'+key;
    cursor=undefined;count=0;
    try { muted=localStorage.getItem(mutedKey())==='1' }catch{ muted=false }
    reset();
  }
  function ready(latest:number) {
    if(!key)return;
    reset();
    if(cursor===undefined) {
      let saved:string|null=null;
      try { saved=sessionStorage.getItem(point()) } catch {}
      const previous=Number(saved);
      advance(saved!==null && Number.isSafeInteger(previous) && previous>=0 ? previous : latest);
    }
    if(!enabled())return;
    if(latest>(cursor??0))void check();
  }
  async function check() {
    if(!key || !enabled() || cursor===undefined || busy || document.hidden || !navigator.onLine)return;
    const id=version, since=cursor;
    busy=true;
    try {
      const r=await api<{new:number;closed:boolean}>(endpoint+'?after='+since+'&others=1');
      if(id!==version || since!==cursor || !enabled())return;
      if(r.closed){close(false);return}
      count=r.new||0;display();
    }catch(e){
      if(id===version && e instanceof RequestError && e.code==='missing')close(true);
    }finally{ if(id===version)busy=false }
  }
  function locate(){
    const first=batch.find(id=>id>(cursor??0));
    const target=first?incoming.querySelector<HTMLElement>('[data-post-id="'+first+'"]'):area.querySelector('h3');
    target?.focus({preventScroll:true});
    target?.scrollIntoView({block:'start'});
  }
  async function open() {
    if(cursor===undefined || !enabled() || more.disabled)return;
    if(batch.some(id=>id>cursor!)){locate();return}
    if(incoming.querySelector('[data-edit-dirty=true]')){
      notice.textContent=t('请先保存或取消修改。','Save or cancel edits first.');return;
    }
    const generation=++version;
    busy=true;more.disabled=true;
    try{
      const result=await api<{items:Entry[];more:boolean;closed:boolean}>(endpoint+'?after='+cursor+'&batch=1&others=1');
      if(generation!==version || !enabled())return;
      if(result.closed){close(false);return}
      if(!result.items.length){count=0;display();return}
      observer?.disconnect();seen.clear();
      batch=result.items.map(x=>x.id);
      count=result.more?Math.max(count,batch.length+1):batch.length;
      render(result.items);
      area.hidden=false;
      for(const entry of incoming.querySelectorAll<HTMLElement>('[data-post-id]')){
        const end=document.createElement('span');
        end.dataset.end=entry.dataset.postId;
        end.style.display='block';end.style.height='1px';
        entry.append(end);observer?.observe(end);
      }
      display();locate();
    }catch{
      notice.textContent=t('加载新回复失败，未读位置已保留。请重试。','Could not load new replies. Your place is saved. Try again.');
    }finally{if(generation===version){busy=more.disabled=false}}
  }
  unread.onclick=mirror.onclick=()=>void open();
  more.onclick=()=>{
    seen=new Set(batch);readVisible();
    if(count)void open();else get<HTMLButtonElement>('to-editor').focus();
  };
  get('to-editor').onclick=()=>{
    body.focus({preventScroll:true});
    body.scrollIntoView({block:'center'});
  };
  resume.onclick=locate;
  mute.onclick=()=>{
    muted=!muted;
    try { localStorage.setItem(mutedKey(),muted?'1':'0') } catch {}
    display();
    if(!muted)void check();
  };
  identity();
  if(key) {
    document.addEventListener('visibilitychange',()=>void check());
    window.addEventListener('focus',()=>void check());
    window.addEventListener('online',()=>void check());
    window.setInterval(()=>{if(!muted)void check()},60000);
  }
  return {identity,ready,reset};
}
