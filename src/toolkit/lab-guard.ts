import {ask,guardLinks,type Backup} from './guard';

const lab=document.querySelector<HTMLElement>('[data-tool=lab]')!;
const zh=document.documentElement.lang.startsWith('zh');
const edits=new Set<HTMLElement>();
const panel=(el:EventTarget|null)=>el instanceof HTMLElement?el.closest<HTMLElement>('[data-lab-panel]'):null;
lab.addEventListener('input',e=>{
  const page=panel(e.target);
  if(page)edits.add(page);
});
const text=lab.querySelector<HTMLTextAreaElement>('#text-input')!;
const undo=lab.querySelector<HTMLButtonElement>('#undo-text')!;
const actions=lab.querySelector<HTMLElement>('#text-backups')!;
let before:string|undefined,original:string|undefined;
const forget=()=>{before=original=undefined;actions.hidden=true};
text.addEventListener('input',()=>{
  before=undefined;undo.disabled=true;
  if(original===text.value)forget();
});
let candidate='';
lab.addEventListener('click',event=>{
  if(event.target instanceof Element&&event.target.closest('[data-text-action]'))candidate=text.value;
},true);
lab.addEventListener('click',event=>{
  if(!(event.target instanceof Element)||!event.target.closest('[data-text-action]'))return;
  const value=candidate;
  candidate='';
  if(value===text.value)return;
  original??=value;
  before=value;
  undo.disabled=actions.hidden=false;
});
lab.querySelector('#clear-text')!.addEventListener('click',forget);
function restore(){
  if(before===undefined)return;
  text.value=before;
  text.dispatchEvent(new Event('input',{bubbles:true}));
  text.focus();
  lab.querySelector('#text-status')!.textContent=zh?'已撤销上一步。':'Last change undone.';
}
undo.onclick=restore;
text.addEventListener('keydown',e=>{
  if(before!==undefined&&e.key.toLowerCase()==='z'&&!e.shiftKey&&(e.ctrlKey||e.metaKey)){e.preventDefault();restore()}
});
for(const name of ['original','current']){
  lab.querySelector<HTMLButtonElement>('#'+name+'-text')!.onclick=()=>{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([name==='original'?original??'':text.value],{type:'text/plain;charset=utf-8'}));
    a.download=name+'.txt';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  };
}
// Keep generated passwords out of recovery files.
function files(pages:Iterable<HTMLElement>) {
  const result:Backup[]=[];
  for(const page of pages) {
    if(page.dataset.labPanel==='text'){
      if(original!==undefined)result.push({name:'original.txt',text:original,label:zh?'原文':'Original'});
      if(text.value)result.push({name:'current.txt',text:text.value,label:zh?'当前文本':'Current text'});
      continue;
    }
    const values=[...page.querySelectorAll<HTMLInputElement>('textarea,input[type=text],input[type=datetime-local],input[type=number],select')]
      .filter(el=>el.value&&!el.id.includes('password'))
      .map(el=>el.id+'\n'+el.value);
    if(page.dataset.labPanel==='regex'&&!page.querySelector('#regex-result')?.hasAttribute('hidden'))
      values.push(page.querySelector('#regex-result')!.textContent||'');
    if(values.length)result.push({
      name:page.dataset.labPanel+'.txt',text:values.join('\n\n'),
      label:document.getElementById('tab-'+page.dataset.labPanel)?.textContent||page.dataset.labPanel
    });
    result.push(...page.querySelectorAll<HTMLAnchorElement>('a[download][href]:not([hidden])'));
  }
  return result;
}
guardLinks(()=>edits.size>0,()=>files(edits));
lab.addEventListener('click',event=>{
  const button=event.target instanceof Element&&event.target.closest<HTMLButtonElement>('button[id^=clear-]');
  const page=panel(event.target);
  if(!button||!page||!edits.has(page))return;
  event.preventDefault();event.stopImmediatePropagation();
  ask(zh?'确认清空':'Clear tool',files([page]),()=>{edits.delete(page);button.click()});
},true);
