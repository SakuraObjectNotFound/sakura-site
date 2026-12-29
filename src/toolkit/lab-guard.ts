import {ask,guardLinks,type Backup} from './guard';

const lab=document.querySelector<HTMLElement>('[data-tool=lab]')!;
const zh=document.documentElement.lang.startsWith('zh');
const edits=new Set<HTMLElement>();
const panel=(el:EventTarget|null)=>el instanceof HTMLElement?el.closest<HTMLElement>('[data-lab-panel]'):null;
lab.addEventListener('input',e=>{
  const page=panel(e.target);
  if(page)edits.add(page);
});
// Keep generated passwords out of recovery files.
function files(pages:Iterable<HTMLElement>) {
  const result:Backup[]=[];
  for(const page of pages) {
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
