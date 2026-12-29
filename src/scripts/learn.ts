import { practiceHref, practiceLanguage, rememberLanguage } from '../lab/practice-language';
import { mailProgress } from './mail-progress';
import { choosePath, lastPathKey, nextStep } from './learning-resume';
import { readingMarks, saveReadingMark } from './reading-marks';
import { languageLink, passStudyState, takeStudyState } from './study-switch';

const hub=document.querySelector<HTMLElement>('.learning')!;
const paths=[...hub.querySelectorAll<HTMLElement>('[data-path]')];
const choices=[...hub.querySelectorAll<HTMLAnchorElement>('[data-path-choice]')];
const zh=document.documentElement.lang.startsWith('zh');
const t=(a:string,b:string)=>zh?a:b;
const last=()=>lastPathKey(new URLSearchParams(location.search).get('study')==='solo'?':solo':'');
const hint=hub.querySelector('[data-local]')!;
const originalHint=hint.textContent;
const resume=hub.querySelector<HTMLElement>('.learn-resume')!;
const mail=hub.querySelector<HTMLAnchorElement>('[data-mail-progress]')!;
resume.querySelector('button')!.onclick=()=>{
  const active=choices.find(a=>a.hasAttribute('aria-current'))??choices[0];
  active.focus({preventScroll:true});
  hub.querySelector('.learn-picker')!.scrollIntoView({block:'start'});
};
const session=new Map<string,string>();
function storageError(){
  hint.textContent=t('浏览器存储不可用，离开后进度可能丢失。','Storage unavailable. Progress may be lost on leaving this page.');
}
function read(key:string){
  try{return localStorage.getItem(key)}catch{storageError();return session.get(key)}
}
function write(key:string,value:string){
  session.set(key,value);
  try{localStorage.setItem(key,value)}catch{storageError()}
}
function values(key:string){
  try{
    const list=JSON.parse(read(key)||'[]');
    if(Array.isArray(list))return new Set<string>(list.filter(v=>typeof v==='string'));
  }catch{}
  return new Set<string>();
}
const picker=hub.querySelector<HTMLSelectElement>('[data-practice-language]')!;
const savedMode=takeStudyState<string>('practice')??history.state?.practiceMode;
let practiceMode=practiceLanguage();
if(['py','java','js','ts'].includes(savedMode))practiceMode=savedMode;
function rememberMode(){
  history.replaceState({...history.state,practiceMode},'');
}
rememberMode();
document.addEventListener('click',event=>{
  if(languageLink(event))passStudyState('practice',practiceMode);
});
picker.addEventListener('change',()=>{
  practiceMode=picker.value as typeof practiceMode;
  rememberMode();
  rememberLanguage(picker.value);
  sync();
});
const switches=hub.querySelectorAll<HTMLInputElement>('[data-solo]');
for(const toggle of switches) toggle.addEventListener('change',()=>{
  const url=new URL(location.href);
  if(toggle.checked) url.searchParams.set('study','solo');
  else url.searchParams.delete('study');
  history.replaceState(history.state,'',url);
  const active=paths.find(p=>!p.hidden);
  if(active)write(last(),active.id);
  sync();
});
function sync(){
  hint.textContent=originalHint;
  const solo=new URLSearchParams(location.search).get('study')==='solo';
  const suffix=solo?':solo':'';
  for(const toggle of switches) toggle.checked=solo;
  hub.querySelector<HTMLElement>('[data-independent-note]')!.hidden=!solo;
  picker.value=practiceMode;
  hub.querySelector('#practice-checks')!.textContent=practiceMode==='java'||practiceMode==='py'
    ? t('检查示例输出。通过后可再试下方的边界情况。','Checks the sample output. Try the boundary case afterwards.')
    : t('检查示例和另外两组输入。','Checks the sample and two extra inputs.');
  const {done:manual,warning}=readingMarks(zh);
  const experiment=mailProgress(read,zh);
  mail.hidden=false;
  mail.textContent=experiment.label+(experiment.index<0?t(' · 再练一次',' · Repeat'):
    t(' · 回到第'+(experiment.index+1)+'封',' · Open email '+(experiment.index+1)))+' →';
  const code=values(hub.dataset.codeKey!+suffix);
  const ai=values(hub.dataset.aiKey!+suffix);
  for(const [i,section] of paths.entries()){
    const id=section.id;
    const mode=id==='java'?'java':id==='coding'?'py':'';
    for(const a of section.querySelectorAll<HTMLAnchorElement>('.lesson-reading,[data-step] a[href$="#community"]')){
      const url=new URL(a.href);
      if(solo) url.searchParams.set('study','solo');
      else url.searchParams.delete('study');
      a.href=url.pathname+url.search+url.hash;
    }
    const completed=id==='practice'?ai:mode?code:manual;
    const steps=[...section.querySelectorAll<HTMLElement>('[data-step]')];
    let count=0;
    for(const row of steps){
      if (mode||id==='practice') {
        const url=new URL(row.dataset.href!,location.origin);
        if(solo) url.searchParams.set('study','solo');
        else url.searchParams.delete('study');
        row.dataset.href=url.pathname+url.search+url.hash;
        if(id==='practice') row.dataset.href=practiceHref(row.dataset.href,practiceMode);
        row.querySelector<HTMLAnchorElement>('[data-open-step]')!.href=row.dataset.href;
      }
      const done=completed.has((mode?mode+':':'')+row.dataset.step!);
      if(done)count++;
      row.classList.toggle('done',done);
      const box=row.querySelector<HTMLInputElement>('input[type=checkbox]');
      if(box){box.checked=done;box.parentElement!.hidden=false}
      const pass=row.querySelector<HTMLElement>('.passed');
      if(pass)pass.hidden=!done;
    }
    const todo=steps.filter(row=>!row.classList.contains('done'));
    const next=nextStep(id,suffix,todo,row=>row.dataset.step!);
    for(const row of steps){
      const catchUp=row.querySelector<HTMLElement>('[data-catch-up]');
      if(catchUp)catchUp.hidden=!next||!todo.includes(row)||steps.indexOf(row)>=steps.indexOf(next);
    }
    choices[i].querySelector('[data-total]')!.textContent=count+'/'+steps.length;
    section.querySelector('progress')!.value=count;
    section.querySelector('[data-count]')!.textContent=(section.dataset.mark==='graded'?t('已通过 ','Passed '):
      id==='ai'?t('已读 ','Read '):t('已学完 ','Completed '))+count+' / '+steps.length;
    const link=section.querySelector<HTMLAnchorElement>('[data-continue]')!;
    const end=section.querySelector<HTMLAnchorElement>('[data-next]')!;
    if (id==='practice') {
      const destination=new URL(end.href);
      destination.searchParams.set('lang',practiceMode);
      end.href=destination.href;
    }
    const nextPage=new URL(end.href);
    if(nextPage.pathname.endsWith('/learn/')){
      if(solo)nextPage.searchParams.set('study','solo');
      else nextPage.searchParams.delete('study');
      end.href=nextPage.href;
    }
    link.href=next?.dataset.href??end.href;
    link.textContent=next?(count?t('继续 · ','Resume · ')+next.querySelector('strong')!.textContent:t('开始第一步','Start here'))+' →':end.textContent;
  }
  if(warning)hint.textContent=warning;
  updateResume();
}
function inProgress(section:HTMLElement){
  const bar=section.querySelector('progress')!;
  return bar.value>0&&bar.value<bar.max;
}
function updateResume(){
  const active=paths.find(section=>!section.hidden&&inProgress(section));
  resume.hidden=!active;
  if(!active)return;
  const bar=active.querySelector('progress')!;
  const next=active.querySelector<HTMLAnchorElement>('[data-continue]')!;
  const solo=active.dataset.mark==='graded'&&new URLSearchParams(location.search).get('study')==='solo';
  resume.querySelector('[data-resume-title]')!.textContent=choices[paths.indexOf(active)].dataset.name+
    ' · '+bar.value+'/'+bar.max+(solo?t(' · 独立练习',' · Solo'):'');
  const link=resume.querySelector<HTMLAnchorElement>('[data-resume-step]')!;
  link.setAttribute('href',next.getAttribute('href')!);
  link.textContent=next.textContent;
}
function select(focus=false){
  const hash=location.hash.slice(1);
  const target=document.getElementById(hash);
  const selected=target?.closest<HTMLElement>('[data-path]')??choosePath(paths,read(last()),inProgress);
  for(const [i,row] of paths.entries()){
    row.hidden=row!==selected;
    if(!row.hidden)choices[i].setAttribute('aria-current','page');
    else choices[i].removeAttribute('aria-current');
  }
  if(target)write(last(),selected.id);
  updateResume();
  if(target?.matches('.stage-name'))target.scrollIntoView();
  else if(focus){
    selected.querySelector('h2')!.focus({preventScroll:true});
    selected.scrollIntoView({block:'start'});
  }else if(hash===selected.id && window.matchMedia('(min-width:821px)').matches)window.scrollTo(0,0);
}
hub.addEventListener('change',event=>{
  const box=event.target;
  if(!(box instanceof HTMLInputElement)||box.type!=='checkbox'||box.hasAttribute('data-solo'))return;
  const key=box.closest<HTMLElement>('[data-step]')?.dataset.step;
  if(!key)return;
  saveReadingMark(key,box.checked);
  const active=box.closest<HTMLElement>('[data-path]');
  if(active)write(last(),active.id);
  sync();
});
window.addEventListener('storage',sync);
window.addEventListener('pageshow',sync);
window.addEventListener('hashchange',()=>{rememberMode();select(true)});
sync();
select();
export {};
