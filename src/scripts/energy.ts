import {energySearch} from './energy-search.js';
const hub=document.querySelector<HTMLElement>('[data-energy]')!;
const zh=hub.dataset.lang==='zh';
const t=(a:string,b:string)=>zh?a:b;
const get=<T extends HTMLElement=HTMLElement>(q:string)=>hub.querySelector<T>(q)!;
const power=get<HTMLSelectElement>('[data-mw]');
const time=get<HTMLInputElement>('[data-duration]');
function update(){
  const wanted=Number(power.value)*time.valueAsNumber;
  const amount=Math.min(2,wanted);
  get('[data-hours]').textContent=time.value+' h';
  get('[data-amount]').textContent=t('可供 ','Delivers ')+amount+' MWh';
  get('[data-demand]').textContent=t('计划需要 ','Requested ')+power.value+' MW × '+time.value+' h = '+wanted+' MWh';
  get('[data-balance]').textContent=wanted===2?t('刚好用完','Exactly enough'):
   (wanted>2?t('还缺 ','Short by '):t('还剩 ','Left over '))+Math.abs(2-wanted)+' MWh';
  hub.querySelectorAll('[data-cell]').forEach((cell,i)=>cell.setAttribute('fill',i<amount*4?'#66d3ab':'#315e62'));
}
power.onchange=update;
time.oninput=update;
get('.meter-control').hidden=false;
update();
const query=get<HTMLInputElement>('[data-energy-search]');
const groups=[...hub.querySelectorAll<HTMLElement>('[data-series]')].map(group=>({
  group,list:group.querySelector('ol')!,
  articles:[...group.querySelectorAll('li')].map(li=>({
    li,title:li.querySelector('b')!.textContent,keywords:li.dataset.tags??'',
    summary:li.querySelector('small')!.textContent+' '+(li.dataset.extra??'')
  }))
}));
const reset=()=>{
  query.value='';
  search();
};
function search(){
  const score=energySearch(query.value);
  let count=0;
  for(const {group,articles,list} of groups){
    const ranked=articles.map(({li,title,keywords,summary})=>({
      li,rank:score(title,keywords,summary,group.dataset.category??'')
    })).sort((a,b)=>b.rank-a.rank);
    group.hidden=ranked[0].rank<0;
    ranked.forEach(({li,rank},i)=>{
      li.hidden=rank<0;
      if(rank>=0)count++;
      if(list.children[i]!==li)list.insertBefore(li,list.children[i]);
    });
  }
  get('[data-found]').textContent=count?count+t(' 篇',count===1?' article':' articles'):t('没有匹配，试试换个词。','No matches. Try a shorter term.');
}
get('.energy-find').hidden=false;
query.oninput=search;
window.addEventListener('pageshow',()=>{
  if(location.hash&&document.getElementById(location.hash.slice(1))?.closest('[hidden]'))reset();
});
hub.querySelectorAll('.energy-jumps a:not([href="#updates"])').forEach(a=>a.addEventListener('click',reset));
const transfer='energy:desk:language';
function snapshot(){
 return {mw:power.value,hours:time.value,query:query.value};
}
function apply(data:ReturnType<typeof snapshot>){
 if(data.mw==='0.5'||data.mw==='1')power.value=data.mw;
 if(Number(data.hours)>=1&&Number(data.hours)<=4)time.value=data.hours;
 if(typeof data.query==='string')query.value=data.query;
 update();search();
}
function remember(){
 try{history.replaceState({...history.state,energy:snapshot()},'')}catch{ /* History updates may be rate-limited. */ }
}
hub.addEventListener('input',remember);
document.addEventListener('click',event=>{
 const link=event.target instanceof Element&&event.target.closest<HTMLAnchorElement>('a[data-language-switch]');
 if(!link||event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
 const visible=[...hub.querySelectorAll<HTMLElement>('#energy-filter,[data-series]:not([hidden]) li:not([hidden]),#updates')]
   .find(el=>{const box=el.getBoundingClientRect();return box.bottom>70&&box.top<innerHeight*.65});
 try{
   sessionStorage.setItem(transfer,JSON.stringify({...snapshot(),path:link.pathname,at:Date.now(),target:scrollY>0?visible?.id:''}));
 }catch{ /* Preserve the ordinary language link when storage is unavailable. */ }
});
window.addEventListener('pageshow',()=>{
 let saved;
 try{
   saved=JSON.parse(sessionStorage.getItem(transfer)||'null');
   sessionStorage.removeItem(transfer);
 }catch{}
 if(!saved||saved.path!==location.pathname||Date.now()-saved.at>30000){
   if(history.state?.energy)apply(history.state.energy);
   else{update();search()}
   return;
 }
 apply(saved);
 remember();
 const target=document.getElementById(saved.target);
 if(target&&hub.contains(target))requestAnimationFrame(()=>target.scrollIntoView({block:'center'}));
});
search();

const allowed:Record<string,[string,string]>={
 ndrc:['www.ndrc.gov.cn',t('发改委','NDRC')],rules:['www.ndrc.gov.cn',t('规范性文件','NDRC rules')],
 nea:['www.nea.gov.cn',t('能源局','NEA')],sam:['github.com','SAM'],emqx:['github.com','EMQX'],influx:['github.com','InfluxDB']
};
type IndexItem={track:string;href:string;day:string;source:string;title:string};
const status=get('[data-energy-status]');
async function refresh(){
  const response=await fetch('/api/energy',{signal:AbortSignal.timeout(10000)});
  if(!response.ok)throw new Error();
  const data=await response.json();
  if(!data.checkedAt){
    status.textContent=t('等待首次同步。可先读下方原站。','First sync pending. Browse the publishers below.');
    return;
  }
  const items:IndexItem[]=data.items;
  const latest=new Date(data.checkedAt).toLocaleString(zh?'zh-CN':'en-GB',{dateStyle:'medium',timeStyle:'short'});
  const failed=data.sources.filter((s:{ok:boolean})=>!s.ok).map((s:{id:string})=>allowed[s.id]?.[1]).filter(Boolean);
  status.textContent=t('本地时间最近检查 ','Checked at local time ')+latest+(failed.length?t(' · 暂未更新，保留旧条目 ',' · Older entries retained for ')+failed.join(' / '):'');
  const list=get('[data-energy-list]');
  for(const [track,title] of [['storage',t('储能设备','Storage systems')],['cloud',t('云平台','Cloud software')],['market',t('电力交易','Power markets')]]){
    const group=document.createElement('section');
    const h=document.createElement('h3');
    h.textContent=title;
    group.append(h);
    const rows=items.filter(i=>i.track===track);
    let shown=0;
    for(const item of rows){
      const publisher=allowed[item.source];
      const url=new URL(item.href);
      if(!publisher || url.protocol!=='https:' || url.host!==publisher[0] || url.username || url.password)continue;
      const link=document.createElement('a'),stamp=document.createElement('small');
      stamp.textContent=publisher[1]+' · '+item.day;
      link.href=url.href;
      link.append(stamp,item.title+' ↗');
      link.hidden=++shown>3;
      group.append(link);
    }
    if(shown>3){
      const button=document.createElement('button');
      button.textContent=t('展开全部 ','Show all ')+shown;
      button.addEventListener('click',()=>{
        group.querySelectorAll('a').forEach(a=>a.hidden=false);
        button.remove();
      });
      group.append(button);
    }
    if(shown)list.append(group);
  }
}
refresh().catch(()=>status.textContent=t('暂时读不到更新，可直接查看原站。','Updates unavailable. Visit the publishers below.'));
export {};
