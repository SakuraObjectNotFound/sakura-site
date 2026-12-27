import {save,state,refresh} from './energy-progress';
import {decimal} from './energy-answer';
const zh=document.documentElement.lang.startsWith('zh');
const t=(a:string,b:string)=>zh?a:b;
for(const card of document.querySelectorAll<HTMLElement>('[data-check]')){
 const id=card.dataset.check!;
 const get=<T extends HTMLElement=HTMLElement>(sel:string)=>card.querySelector<T>(sel)!;
 const form=get<HTMLFormElement>('form');
 const submit=get<HTMLButtonElement>('button[type=submit]');
 const reveal=get('[data-reveal]'),retry=get('[data-retry]'),why=get('[data-why]'),status=get('[data-result]');
 const field=get<HTMLInputElement>('input[type=text]');
 const radios=Array.from(card.querySelectorAll<HTMLInputElement>('input[type=radio]'));
 const raw=()=>field?field.value:radios.find(el=>el.checked)?.value??'';
 function show(message:string,detail=false,miss=false){
   status.textContent=message;
   status.classList.toggle('miss',miss);
   why.hidden=!detail;
   retry.hidden=!detail;
   submit.disabled=detail;
   get<HTMLFieldSetElement>('fieldset').disabled=detail;
   reveal.hidden=true;
 }
 function restore(){
   const row=state(id);
   const value=row.draft??'';
   if(field)field.value=value;
   else radios.forEach(r=>r.checked=r.value===value);
   if(row.passed)show(t('答对了。','Correct.'),true);
   else if(row.seen)show(t('已看解法，重新做对后计入进度。','Solution viewed. Retry to earn credit.'),true);
   else show('');
 }
 form.oninput=()=>{
   save(id,{draft:raw()});
   show('');
 };
 form.onsubmit=event=>{
   event.preventDefault();
   if(submit.disabled)return;
   const answer=decimal(raw());
   if(answer===null){
     show(field?t('只填数字，可用小数点。单位已写在框外。','Enter a decimal number without the unit.'):t('先选一项。','Pick one option.'),false,true);
     (field||radios[0]).focus();
   }else if(Math.abs(answer-Number(card.dataset.correct))<1e-8){
     save(id,{draft:raw(),passed:true});
     show(t('答对了。','Correct.'),true);
     refresh();
   }else{
     show(field?t('再核对一下单位和计算顺序。可以先看提示。','Check the units and the order of operations. Try the hint.'):t('这项和题设有冲突。再读一遍条件。','That conflicts with the setup. Check the conditions again.'),false,true);
     reveal.hidden=false;
   }
 };
 reveal.onclick=()=>{
   save(id,{seen:true});restore();refresh();
 };
 retry.onclick=()=>{
   save(id,{});
   get<HTMLDetailsElement>('details').open=false;
   restore();refresh();
   (field||radios[0]).focus();
 };
 restore();
 window.addEventListener('pageshow',restore);
 window.addEventListener('storage',event=>{if(event.key?.endsWith(':'+id))restore()});
}
const room=document.querySelector<HTMLElement>('[data-room]');
if(room){
 const menu=room.querySelector<HTMLSelectElement>('select')!;
 const pages=[...room.querySelectorAll<HTMLElement>('[data-page]')];
 function switchPage(){
   const current=pages.find(x=>'#'+x.dataset.page===location.hash)??pages.find(x=>!state(x.dataset.page!).passed)??pages[0];
   pages.forEach(page=>page.hidden=page!==current);
   menu.value=current.dataset.page!;
   if(location.hash!=='#'+menu.value)history.replaceState(null,'','#'+menu.value);
   if(room!.getBoundingClientRect().top<0)room!.scrollIntoView();
   refresh();
 }
 menu.onchange=()=>location.hash=menu.value;
 window.addEventListener('hashchange',switchPage);
 switchPage();
}
