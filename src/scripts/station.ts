import '../styles/energy-worksheet.css';
import {worksheet as protect} from './energy-worksheet.js';
import {sites,steps} from '../data/station-cases.js';
import {worksheet} from '../data/station-fields.js';
import {checkField,targets} from './station-grade.js';

const host=document.querySelector<HTMLElement>('[data-station]')!;
const zh=document.documentElement.lang.startsWith('zh');
const t=(cn:string,en:string)=>zh?cn:en;
const one=<E extends HTMLElement=HTMLElement>(s:string,root:ParentNode=host)=>root.querySelector<E>(s)!;
const picker=one<HTMLSelectElement>('[data-switch]');
const tabs=Array.from(host.querySelectorAll<HTMLAnchorElement>('.st-steps a'));
type Entries=Record<string,string>;
type Draft={page:number;entries:Entries;first?:Entries;submitted?:Entries;checked:number[]};
const fresh=():Draft=>({page:0,entries:{},checked:[]});
const stores=new Map<string,ReturnType<typeof protect>>();
const stepKey=(id:string)=>'station:step:'+id;
const key=(id:string)=>'station:1:'+id;
function unavailable(){
 one('[data-storage]').textContent=t('浏览器未能保存，请离开前导出。','Storage unavailable. Export before leaving.');
}
function load(id:string){

 try{
   const saved:Draft=JSON.parse(localStorage.getItem(key(id))||'null');
   if(saved&&saved.entries&&Array.isArray(saved.checked)&&Number.isInteger(saved.page)&&steps[saved.page]){
     const page=Number(localStorage.getItem(stepKey(id))??saved.page);
     if(steps[page])saved.page=page;
     return saved;
   }
 }catch{unavailable()}
 return fresh();
}
try{picker.value=sites.find(s=>s.id===localStorage.getItem('station:last'))?.id||sites[0].id}catch{unavailable()}
const requestedSite=new URL(location.href).searchParams.get('site');
if(sites.some(site=>site.id===requestedSite))picker.value=requestedSite!;
function rememberSite(){
 const url=new URL(location.href);
 url.searchParams.set('site',picker.value);
 history.replaceState(history.state,'',url);
}
document.addEventListener('click',event=>{
 if(event.target instanceof Element&&event.target.closest('a[data-language-switch]'))rememberSite();
},true);
const current=()=>sites.find(s=>s.id===picker.value)!;
const active=()=>one('[data-site="'+picker.value+'"]');
const receipt=()=>one('[data-receipt]',active());
let draft=load(picker.value);
function rememberStep(edited=false){
 try{
   localStorage.setItem(stepKey(picker.value),String(draft.page));
   if(edited)localStorage.setItem('station:last',picker.value);
 }catch{unavailable()}
}
function save(reset=false){
 rememberStep();
 const v=controls(active()).map(el=>reset?'':el.value);
 const {page,checked,first,submitted}=draft;
 stores.get(picker.value)!.commit({v,steps:[...checked],page,first,submitted},reset);
}
const pages=()=>Array.from(active().querySelectorAll<HTMLElement>('[data-step]'));
type Control=HTMLInputElement|HTMLSelectElement;
const controls=(p:HTMLElement)=>Array.from(p.querySelectorAll<Control>('[name]'));
function prior(page:HTMLElement,i:number){
 const box=page.querySelector('[data-prior]');
 if(!box)return;
 box.replaceChildren();
 for(const earlier of pages().slice(0,i)){
   for(const el of controls(earlier)){
     const row=document.createElement('p');
     const title=one('span',el.parentElement!).textContent;
     const value=el instanceof HTMLSelectElement&&el.value?el.selectedOptions[0].text:el.value;
     row.textContent=title+' · '+(value||'—');
     box.append(row);
   }
 }
}
function progress(){
 const total=draft.checked.length;
 tabs.forEach((a,i)=>{
   a.querySelector('span')!.textContent=draft.checked.includes(i)?'✓':'0'+(i+1);
   a.toggleAttribute('data-done',draft.checked.includes(i));
   if(draft.page===i)a.setAttribute('aria-current','step');
   else a.removeAttribute('aria-current');
 });
 one('[data-meter]').textContent=t('已核对通过 ','Checked ')+total+' / 6'+(draft.first?t(' · 已领表',' · Meter unlocked'):'');
}
function show(i:number,focus=true){
 draft.page=i;
 const locked=i>=4&&!draft.first;
 const gate=one('[data-gate]');
 gate.hidden=!locked;
 receipt().hidden=true;
 pages().forEach((page,n)=>page.hidden=locked||n!==i);
 if(!locked)prior(pages()[i],i);
 progress();
 if(focus){
   const head=locked?one('button',gate):one('h2',pages()[i]);
   head.focus({preventScroll:true});
   one('.st-steps').scrollIntoView({block:'start'});
 }
}
function move(i:number){
 history.replaceState(null,'','#step-'+(i+1));
 show(i);
 rememberStep();
}
function restore(fromHash=true){
 draft=load(picker.value);
 host.querySelectorAll<HTMLElement>('[data-site]').forEach(el=>el.hidden=el!==active());
 for(const page of pages()){
   one('[data-note]',page).textContent='';
   controls(page).forEach(el=>{
     el.value=draft.entries[el.name]??'';
     el.removeAttribute('aria-invalid');
     one('[data-mark]',el.parentElement!).textContent='';
   });
 }
 const target=tabs.findIndex(a=>a.hash===location.hash);
 show(fromHash&&target>=0?target:draft.page,false);
}
function assess(i:number,onlyFormat=false){
 const page=pages()[i],answer=targets(current()) as Record<string,unknown>;
 const fields=controls(page);
 let first:Control|undefined;
 for(const el of fields){
   const code=checkField(el.value,answer[el.name]);
   const invalid=code==='empty'||code==='format'||(!onlyFormat&&code==='miss');
   el.setAttribute('aria-invalid',String(invalid));
   one('[data-mark]',el.parentElement!).textContent=
    code==='empty'?t('请填写','Required'):code==='format'?t('检查数字格式和个数','Check numeric format and count'):
    onlyFormat?'':code==='ok'?t('✓ 通过','✓ Correct'):t('请再核对','Check again');
   if(invalid&&!first)first=el;
 }
 if(!onlyFormat&&!first&&!draft.checked.includes(i))draft.checked.push(i);
 one('[data-note]',page).textContent=first?(onlyFormat?t('补齐标记项后再领表。','Complete the marked fields to unlock the meter.'):t('请看标记项，可查提示或课文。','Review marked fields using the hint or lesson.')):onlyFormat?'':t('本步通过。','Step passed.');
 return first;
}
function filePlan(){
 if(!draft.first){
   for(let i=0;i<4;i++){
     const error=assess(i,true);
     if(error){move(i);error.focus();return}
   }
   draft.first={...draft.entries};
   save();
 }
 move(4);
}
function finish(){
 if(!draft.submitted&&Object.keys(draft.entries).length===controls(active()).length&&Object.values(draft.entries).every(v=>v.trim()))draft.submitted={...draft.entries};
 for(let i=0;i<6;i++){
   const error=assess(i);
   if(error){save();move(i);error.focus();return}
 }
 save();progress();
 const result=receipt(),e=draft.entries;
 result.replaceChildren();
 const heading=document.createElement('h2');
 heading.textContent=current().name[zh?0:1]+t(' · 通过验收',' · Project complete');
 result.append(heading);
 for(const line of [
   t('选型 ','Unit ')+e.pick+' · '+t('窗口峰值（首版 → 更正）','Peak (initial → revised) ')+e.peaks.normalize('NFKC').trim().split(/[\s,、;]+/).join(' → ')+' kW',
   t('最新序号 ','Latest ID ')+e.latest+' · '+e.age+t(' 分钟 · 结算取厂门总表',' min · Settle from the site meter'),
   t('月净节省 ','Monthly savings ')+e.net+t(' 元，改变其余峰值后 ',' yuan, alternate peak ')+e.alternate+t(' 元',' yuan'),
   t('这里有四格达标的证据。要判断能否长期运行，还得补齐全月曲线、设备限制和投资成本。','These four windows meet the target. A longer-term assessment needs the full load profile, operating limits and capital costs.')
 ]){
   const p=document.createElement('p');p.textContent=line;result.append(p);
 }
 // Show constraints alongside the learner's own values only after all checks pass.
 const site=current(),schedule=targets(site);
 const wrap=document.createElement('ul');
 const rating=Math.max(...schedule.powers.map(Math.abs));
 site.choices.forEach(([limit,capacity],j)=>{
   const row=document.createElement('li');
   const usable=capacity*(site.high-site.low)/100;
   const reason=limit<rating?t('双向交流功率不够','AC power is insufficient'):
    usable<schedule.swing?t('直流可用窗口太窄','Not enough usable DC energy'):t('本题条件下可行','Feasible in this model');
   row.textContent='ABC'[j]+' · '+limit+' kW · '+Number(usable.toFixed(4))+' kWh '+t('可用','usable')+' · '+reason;
   wrap.append(row);
 });
 result.append(wrap);
 const risk=document.createElement('p');
 risk.textContent=site.id==='cold'?
   t('第一格充电已经用满功率和总表余量。改掉同价区间的中点，峰值变了，电能费没变。','The first charge uses all power and grid headroom. Revising the midpoint between equal rates changes the peak but leaves energy cost unchanged.'):
   t('第二格充电刚好碰线。中点两边电价不同，总电量相同也会改钱。过期规则写的是严格超过，恰好五分钟还没亮灯。','The second charge hits the ceiling. Rates differ across the revised boundary, so equal total usage can cost more. Five minutes exactly is still fresh under this rule.');
 result.append(risk);
 const next=document.createElement('button');
 const other=sites.find(s=>s.id!==picker.value)!;
 next.textContent=t('换到 ','Try ')+other.name[zh?0:1]+' →';
 next.onclick=()=>{picker.value=other.id;changeSite()};
 result.append(next);
 result.hidden=false;result.focus();
}
for(const page of host.querySelectorAll<HTMLElement>('[data-step]')){
 const i=Number(page.dataset.step);
 one('[data-records]',page).onclick=()=>{
   const record=one('.st-records',page);
   record.tabIndex=-1;record.focus({preventScroll:true});
   record.scrollIntoView({block:'start'});
 };
 one('form',page).onsubmit=e=>{
   e.preventDefault();const error=assess(i);save();progress();error?.focus();
 };
 page.querySelector('[data-next]')?.addEventListener('click',()=>i===3?filePlan():move(i+1));
 page.querySelector('[data-finish]')?.addEventListener('click',finish);
 for(const el of controls(page))el.oninput=()=>{
   draft.entries[el.name]=el.value;
   draft.checked=draft.checked.filter(n=>n!==i);
   el.removeAttribute('aria-invalid');
   one('[data-mark]',el.parentElement!).textContent='';
   one('[data-note]',page).textContent='';
   receipt().hidden=true;
   rememberStep(true);progress();
 };
}
function changeSite(){
 rememberSite();
 restore(false);
 stores.get(picker.value)?.sync();
 move(draft.page);
}
picker.onchange=changeSite;
one('[data-file]').onclick=filePlan;
host.querySelectorAll<HTMLAnchorElement>('a[href^="#step-"]').forEach(a=>a.onclick=e=>{
 e.preventDefault();move(Number(a.hash.slice(6))-1);
});
window.addEventListener('hashchange',()=>{const i=tabs.findIndex(a=>a.hash===location.hash);if(i>=0)move(i)});
one('[data-export]').onclick=()=>{
 const state=stores.get(picker.value)!.prepareExport();
 if(state==='conflict')return;
 if(state==='offline'&&!confirm(t('无法核对最新记录，是否另存当前页副本？','Cannot confirm the latest entries. Save a copy of this page?')))return;
 const labels=worksheet(current(),zh).flatMap(step=>step.fields.map(f=>[f.key,f.label+' '+f.unit]));
 const file={site:current().id,labels:Object.fromEntries(labels),...draft};
 const url=URL.createObjectURL(new Blob([JSON.stringify(file,null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download=picker.value+(state==='offline'?'-worksheet-local-copy.json':'-worksheet.json');a.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
};
one('[data-clear]').onclick=()=>{
 if(!confirm(t('清空本厂的草稿、首次方案和进度？','Clear drafts, the original plan and progress for this site?')))return;
 stores.get(picker.value)!.commit({v:controls(active()).map(()=>''),steps:[],page:0},true);
};
for(const site of sites){
 const root=one('[data-site="'+site.id+'"]');
 const fields=controls(root);
 const groups=fields.map(el=>Number(el.closest<HTMLElement>('[data-step]')!.dataset.step));
 stores.set(site.id,protect({
  key:key(site.id),fields,groups,unavailable,
  decode:(source:any)=>{
   const row=source??fresh();
   return {v:fields.map(el=>row.entries[el.name]??''),steps:row.checked,page:row.page,first:row.first,submitted:row.submitted,epoch:row.epoch??0};
  },
  encode:({v,steps,...other}:any)=>({...other,checked:steps,entries:Object.fromEntries(fields.flatMap((el,i)=>v[i]?[[el.name,v[i]]]:[]))}),
  render:(record:any,reset:boolean,changed:number[])=>{
   if(picker.value!==site.id)return;
   const {v,steps:checked,first,submitted}=record;
   draft={entries:Object.fromEntries(fields.flatMap((el,i)=>v[i]?[[el.name,v[i]]]:[])),page:reset?0:draft.page,checked:[...checked],first,submitted};
   if(reset){
    one('[data-storage]').textContent=t('本厂记录已清空。','Site records cleared.');
    fields.forEach(el=>{el.removeAttribute('aria-invalid');one('[data-mark]',el.parentElement!).textContent=''});
    root.querySelectorAll('[data-note]').forEach(el=>el.textContent='');
    move(0);
   }else{
    for(const i of new Set(changed.map(index=>groups[index]))){
     const page=pages()[i];
     for(const el of controls(page)){
      el.removeAttribute('aria-invalid');
      one('[data-mark]',el.parentElement!).textContent='';
     }
     one('[data-note]',page).textContent=checked.includes(i)?
      t('另一页已更新并核对。','Updated and verified in another tab.'):
      t('另一页已修改，请重新核对本步。','Another tab changed this step. Check it again.');
    }
    show(draft.page,false);
   }
  }
 }));
}
restore();
// Do not let restoring an old draft overwrite a first keystroke on a slow load.
picker.disabled=false;
host.querySelectorAll<Control|HTMLButtonElement>('[data-step] [name], [data-step] [type=submit]')
 .forEach(control=>{control.disabled=false});
