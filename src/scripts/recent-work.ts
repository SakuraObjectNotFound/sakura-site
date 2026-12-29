// Only tool IDs and the latest visit time are stored.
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
type Item={title:string;hint:string;href:string;when:number;shortcut?:string};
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
  heading.textContent=rows[0]?.shortcut ?? (rows.length?t('接着上次','Pick up where you left off'):t('快速开始','Quick start'));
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
const recentKey='sakura:recent-tools:v1';
let request=0;
async function restore(){
  const version=++request;
  try{
    const draft=JSON.parse(localStorage.getItem('desk-last-draft')||'null');
    const tools=JSON.parse(localStorage.getItem('sakura-toolbox-favorites')||'[]');
    const recent=JSON.parse(localStorage.getItem(recentKey)||'[]');
    extra=[];
    draw();
    if(!draft&&!tools?.length&&!recent?.length)return;
    const res=await fetch('/discovery/'+(zh?'zh':'en')+'.json');
    if(!res.ok)return;
    const data=await res.json() as string[][];
    if(version!==request)return;
    if(draft && ['py','js','ts','java'].includes(draft.mode)&&localStorage.getItem('sakura:code:v1:'+draft.id+':'+draft.mode)!==null){
      const id=draft.id;
      const name=id==='scratch'?t('自由编程','Scratchpad'):data.find(([,url])=>url.startsWith('ai/lab/code/#'+id+'/'))?.[0];
      if(name)extra.push({title:name,hint:t('本机草稿','Local draft')+' · '+draft.mode,href:draftHref(root,id,draft.mode),when:draft.when});
    }
    const directory=new Map<string,string[]>();
    for(const row of data){
      const [,url,kind]=row;
      if(kind!=='tools'||!url.startsWith('tool/'))continue;
      const [path,part]=url.split('#');
      const prefix=path==='tool/energy/'?'energy-':path==='tool/energy/month/'?'solar-':'';
      directory.set(part?prefix+part:path.split('/')[1],row);
    }
    const first=(ids:unknown)=>Array.isArray(ids)?directory.get(ids.find(id=>directory.has(id))):undefined;
    const used=first(recent);
    const tool=used??first(tools);
    if(tool){
      const shortcut=used?t('重新打开工具','Reopen tool'):t('收藏快捷入口','Favorite shortcut');
      let when=0;
      try{
        const last=JSON.parse(localStorage.getItem(recentKey+':last')||'null');
        if(used && last?.id===recent[0] && Number.isFinite(last?.when))when=last.when;
      }catch{ /* Older visits lack a timestamp. */ }
      extra.push({title:tool[0],hint:shortcut,href:root+tool[1],when,shortcut});
    }
    draw();
  }catch{ /* Storage and connectivity are optional. */ }
}
window.addEventListener('pageshow',()=>void restore());
window.addEventListener('storage',e=>{
  if(['desk-last-draft','sakura-toolbox-favorites',recentKey,recentKey+':last',null].includes(e.key))void restore();
  else if(e.key?.startsWith('sakura:'))draw();
});
