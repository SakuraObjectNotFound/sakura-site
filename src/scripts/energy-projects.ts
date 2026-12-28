import '../styles/energy-worksheet.css';
import {worksheet} from './energy-worksheet.js';
import {grade,mismatchPositions} from './energy-project-grade.js';

const root=document.querySelector<HTMLElement>('.projects')!;
const zh=document.documentElement.lang.startsWith('zh');
const t=(a:string,b:string)=>zh?a:b;
const sections=Array.from(root.querySelectorAll<HTMLElement>('[data-project]'));
const links=Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-case-link]'));
const results=new Set<string>();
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
 const noStorage=()=>form.querySelector('[data-save]')!.textContent=t('浏览器禁止存储，请在离开前复制底稿。','Storage blocked. Copy your worksheet before leaving.');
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
   store.commit({v:fields.map(()=>''),steps:[]},true);
   form.querySelectorAll('details').forEach(h=>h.open=false);
   copyStatus.textContent='';
   fields[0].focus();
 };
 form.querySelector<HTMLButtonElement>('[data-copy-sheet]')!.onclick=async()=>{
   const note=[page.querySelector('h2')!.innerText];
   for(const step of groups){
     note.push(step.querySelector('legend')!.innerText);
     for(const el of step.querySelectorAll<Entry>('[data-entry]')){
       const value=el instanceof HTMLSelectElement?(el.value?el.selectedOptions[0]?.text:''):el.value;
       note.push(el.closest('label')!.querySelector('span')!.innerText+'  '+(value||'—'));
     }
   }
   try{await navigator.clipboard.writeText(note.join('\n'));copyStatus.textContent=t('已复制本题底稿','Worksheet copied')}
   catch{copyStatus.textContent=t('未能复制，请检查剪贴板权限。','Check clipboard access and try again.')}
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
showProgress();
