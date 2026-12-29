import '../styles/energy-worksheet.css';
import {guardLinks,type Backup} from '../toolkit/guard';
import {worksheet} from './energy-worksheet.js';
import {grade,mismatchPositions} from './energy-project-grade.js';

const root=document.querySelector<HTMLElement>('.projects')!;
const zh=document.documentElement.lang.startsWith('zh');
const t=(a:string,b:string)=>zh?a:b;
const sections=Array.from(root.querySelectorAll<HTMLElement>('[data-project]'));
const links=Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-case-link]'));
const results=new Set<string>();
const pending:Array<()=>Backup|null>=[];
const prefix='energy:project:v1:';
function showProgress(){
 root.querySelector('[data-progress]')!.textContent=t('已完成 ','Completed ')+results.size+' / '+sections.length;
 for(const a of links){
   const done=results.has(a.dataset.caseLink!);
   a.querySelector('span')!.textContent=done?'✓':'';
   const track=a.parentElement?.querySelector('b')?.textContent;
   a.setAttribute('aria-label',track+' · '+a.textContent?.replace('✓','').trim()+(done?t(' 已完成',' completed'):''));
 }
}
const choose=(move=false)=>{
 const active=sections.find(el=>'#'+el.dataset.project===location.hash)??sections[0];
 for(const page of sections)page.hidden=page!==active;
 for(const a of links){
   if(a.dataset.caseLink===active.dataset.project)a.setAttribute('aria-current','page');
   else a.removeAttribute('aria-current');
 }
 if(move){
   active.querySelector('h2')!.focus({preventScroll:true});
   root.querySelector('.project-index')!.scrollIntoView({block:'start'});
 }
};
window.addEventListener('hashchange',()=>choose(true));
choose();
const messages:Record<string,string>={
 ok:t('✓ 相符','✓ Matches'),
 blank:t('还没填','Still blank'),
 format:t('请用数字，单位留在框外。','Use numbers without units.'),
 length:t('个数不对，每项之间用逗号。','Check the item count and commas.'),
 review:t('这里需要再核对','Check this entry')
};
type Entry=HTMLInputElement|HTMLSelectElement;
for(const page of sections){
 const id=page.dataset.project!;
 const key=prefix+id;
 const form=page.querySelector('form')!;
 const fields=[...form.querySelectorAll<Entry>('[data-entry]')];
 const groups=[...form.querySelectorAll<HTMLElement>('[data-step]')];
 const feedback=form.querySelector('[data-verdict]')!;
 const copyStatus=form.querySelector('[data-copy-status]')!;
 const values=()=>fields.map(el=>el.value);
 const checked=new Set<number>();
 const saveLabel=form.querySelector('[data-save]')!;
 const noStorage=()=>saveLabel.textContent=t('未能保存，请先下载底稿。','Not saved. Download your worksheet before leaving.');
 let copied='';
 let generation=0;
 const save=()=>store.commit({v:values(),steps:[...checked]});
 function mark(el:Entry,code:string){
   const note=document.getElementById('msg-'+el.id)!;
   const problems=code==='review'?mismatchPositions(id,fields.indexOf(el),el.value):[];
   const indexes=problems.join(t('、',', '));
   note.textContent=problems.length?t('再核对第 '+indexes+' 项','Recheck position '+indexes):messages[code]||'';
   el.setAttribute('aria-invalid',String(!!code&&code!=='ok'));
   note.classList.toggle('success',code==='ok');
 }
 function paint(move=false){
   const grades=grade(id,values());
   let complete=0;
   let firstBad:Entry|undefined;
   groups.forEach((g,i)=>{
     const entries=[...g.querySelectorAll<Entry>('[data-entry]')];
     let issues=0;
     for(const el of entries){
       const code=checked.has(i)?grades[fields.indexOf(el)]:'';
       mark(el,code);
       if(code&&code!=='ok'){issues++;firstBad??=el}
     }
     const ok=checked.has(i)&&!issues;
     if(ok)complete++;
     g.classList.toggle('complete',ok);
     g.querySelector('[data-feedback]')!.textContent=!checked.has(i)?'':ok?t('这一步核对通过。','Step verified.'):
       t('有 '+issues+' 处待核对，可展开提示。',issues+' to revisit. See the hint.');
   });
   const done=complete===groups.length;
   if(done)results.add(id);
   else results.delete(id);
   feedback.textContent=done?t('整份底稿核对通过。','Worksheet verified.'):t('已核对 ','Verified ')+complete+' / '+groups.length;
   showProgress();
   if(firstBad&&move){
     firstBad.focus({preventScroll:true});
     firstBad.scrollIntoView({block:'center'});
   }
 }
 const store=worksheet({
   key,fields,unavailable:noStorage,
   groups:fields.map(el=>groups.indexOf(el.closest<HTMLElement>('[data-step]')!)),
   decode:(saved:any)=>({
    v:fields.map((_,i)=>typeof saved?.v?.[i]==='string'?saved.v[i].slice(0,80):''),
    steps:Array.isArray(saved?.steps)?saved.steps:[],epoch:saved?.epoch??0
   }),
   encode:(record:any)=>record,
   render:({steps}:any)=>{
    if(copied&&copied!==JSON.stringify(values())){
      generation++;
      copied='';
      copyStatus.textContent=t('另一页已修改或清空，请重新复制。','Worksheet changed in another tab. Copy again.');
    }
    checked.clear();
    groups.forEach((_,i)=>{if(steps.includes(i))checked.add(i)});
    paint();
   }
 });
 groups.forEach((g,i)=>{
   const verify=g.querySelector<HTMLButtonElement>('[data-verify]')!;
   verify.disabled=false;
   verify.onclick=()=>{checked.add(i);paint();save()};
   g.oninput=()=>{
     checked.delete(i);
     copied='';generation++;
     copyStatus.textContent='';
     paint();
   };
 });
 form.querySelector<HTMLButtonElement>('[type=submit]')!.disabled=false;
 form.onsubmit=e=>{
   e.preventDefault();
   groups.forEach((_,i)=>checked.add(i));
   paint(true);save();
 };
 form.querySelector<HTMLButtonElement>('[data-clear]')!.onclick=()=>{
   if(!window.confirm(t('只清空本题的填写和进度，确定重做吗？','Clear only this worksheet and its progress?')))return;
   copied='';generation++;
   store.commit({v:fields.map(()=>''),steps:[]},true);
   form.querySelectorAll('details').forEach(h=>h.open=false);
   copyStatus.textContent='';
   fields[0].focus();
 };
 function worksheetText(){
   const note=[page.querySelector('h2')!.innerText];
   for(const step of groups){
     note.push(step.querySelector('legend')!.innerText);
     for(const el of step.querySelectorAll<Entry>('[data-entry]')){
       const value=el instanceof HTMLSelectElement?(el.value?el.selectedOptions[0]?.text:''):el.value;
       note.push(el.closest('label')!.querySelector('span')!.innerText+'  '+(value||'—'));
     }
   }
   return note.join('\n');
 }
 const backup=()=>({name:id+'-worksheet.txt',text:worksheetText(),label:page.querySelector('h2')!.textContent||id});
 pending.push(()=>store.dirty()?backup():null);
 form.querySelector<HTMLButtonElement>('[data-download-sheet]')!.onclick=()=>{
   if(store.prepareExport()==='conflict')return;
   const {name,text}=backup();
   const a=document.createElement('a');
   a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
   a.download=name;a.click();
   setTimeout(()=>URL.revokeObjectURL(a.href),1000);
 };
 form.querySelector<HTMLButtonElement>('[data-copy-sheet]')!.onclick=async()=>{
   const state=store.prepareExport();
   if(state==='conflict')return;
   const version=++generation;
   copied=JSON.stringify(values());
   try{
     await navigator.clipboard.writeText(worksheetText());
     if(version===generation)copyStatus.textContent=t('已复制本题底稿','Worksheet copied');
   }catch{
     if(version!==generation)return;
     copied='';
     copyStatus.textContent=t('未能复制，请下载底稿。','Copy failed. Download your worksheet.');
   }
 };
 page.querySelectorAll<HTMLButtonElement>('[data-jump]').forEach(btn=>{
   btn.onclick=()=>{
     const target=page.querySelector<HTMLElement>(btn.dataset.jump==='sheet'?'.project-sheet h3':'.source-log h3')!;
     target.focus({preventScroll:true});
     target.scrollIntoView({block:'start'});
   };
 });
 store.sync();
}
guardLinks(()=>pending.some(get=>get()!==null),()=>pending.flatMap(get=>get()??[]));
showProgress();
