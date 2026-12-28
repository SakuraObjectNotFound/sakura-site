// Only display an existing reading record, an explicitly saved draft, or a pinned
// tool. Never place code, queries, visited URLs or tool input into a history log.
import { resumeLearning } from './learning-resume';
import { draftHref } from '../lab/code-drafts';
const zh=document.documentElement.lang.startsWith('zh');
const t=(a:string,b:string)=>zh?a:b;
const list=document.querySelector<HTMLElement>('[data-recent-list]')!;
const slim=document.querySelector<HTMLElement>('[data-recent-work]')!;
const menu=JSON.parse(slim.dataset.learningMenu!);
const quick=document.querySelector<HTMLElement>('[data-quick-list]')!;
const heading=document.querySelector<HTMLElement>('[data-quick-title]')!;
const root=zh?'/zh/':'/';
type Item={title:string;hint:string;href:string;when:number};
let reading:Item|undefined,extra:Item[]=[];
function draw(){
  list.replaceChildren();
  slim.replaceChildren();
  const course = new URLSearchParams(location.search).get('study')==='solo' ? undefined : resumeLearning(menu,zh);
  slim.toggleAttribute('data-learning',Boolean(course));
  if(course){
    const link=document.createElement('a');
    link.href=course.href;
    link.textContent=t('继续','Resume ')+course.name+' · '+course.count+'/'+course.total+'　'+course.title+' →';
    slim.append(link);
    const paths=document.createElement('a');
    paths.href=root+'learn/#'+course.id;
    paths.textContent=t('切换路线','All paths');
    slim.append(paths);
  }
  const rows=(reading?[reading,...extra]:[...extra]).sort((a,b)=>b.when-a.when);
  heading.textContent=rows.length?t('接着上次','Pick up where you left off'):t('快速开始','Quick start');
  for(const [i,item] of rows.slice(0,3).entries()){
    const a=quick.querySelectorAll('a')[i].cloneNode(true) as HTMLAnchorElement;
    // Previous renders can hide the fallback shortcut used as this template.
    a.hidden=false;
    a.href=item.href;
    a.querySelector('b')!.textContent=item.title;
    a.querySelector('small')!.textContent=item.hint;
    a.querySelector('use')!.setAttribute('href','/design/icons.svg#'+(item===reading?'book-open':item.href.includes('/tool/')?'blocks':'code-xml'));
    list.append(a);
    if(i===0 && !course){
      const top=document.createElement('a');
      top.href=item.href;
      top.textContent=heading.textContent+' · '+item.title+' →';
      slim.append(top);
    }
  }
  Array.from(quick.children).forEach((el,i)=>{(el as HTMLElement).hidden=i>=3-rows.length});
}
document.addEventListener('desk-reading',e=>{
  const entry=(e as CustomEvent).detail;
  reading=entry?{...entry,hint:t('继续阅读','Continue reading')}:undefined;
  draw();
});
async function restore(){
  try{
    const draft=JSON.parse(localStorage.getItem('desk-last-draft')||'null');
    const tools=JSON.parse(localStorage.getItem('sakura-toolbox-favorites')||'[]');
    extra=[];
    draw();
    if(!draft&&!tools?.length)return;
    const res=await fetch('/discovery/'+(zh?'zh':'en')+'.json');
    if(!res.ok)return;
    const data=await res.json() as string[][];
    if(draft && ['py','js','ts','java'].includes(draft.mode)&&localStorage.getItem('sakura:code:v1:'+draft.id+':'+draft.mode)!==null){
      const id=draft.id;
      const name=id==='scratch'?t('自由编程','Scratchpad'):data.find(([,url])=>url.startsWith('ai/lab/code/#'+id+'/'))?.[0];
      if(name)extra.push({title:name,hint:t('本机草稿','Local draft')+' · '+draft.mode,href:draftHref(root,id,draft.mode),when:draft.when});
    }
    const pinned=data.find(([,url,kind])=>kind==='tools'&&url.startsWith('tool/')&&tools?.includes(url.split('#')[1]||url.split('/')[1]));
    if(pinned)extra.push({title:pinned[0],hint:t('已收藏工具','Saved tool'),href:root+pinned[1],when:0});
    draw();
  }catch{ /* Storage and connectivity are optional. */ }
}
window.addEventListener('pageshow',()=>void restore());
window.addEventListener('storage',e=>{
  if(['desk-last-draft','sakura-toolbox-favorites',null].includes(e.key))void restore();
  else if(e.key?.startsWith('sakura:'))draw();
});
