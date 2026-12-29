import {save,state,read,pending,refresh,type RecordState} from './energy-progress';
import {decimal} from './energy-answer';
import {inlineState} from './inline-switch';
const zh=document.documentElement.lang.startsWith('zh');
const t=(a:string,b:string)=>zh?a:b;
const cards=[...document.querySelectorAll<HTMLElement>('[data-check]')];
const openHints=inlineState('hints',()=>cards.filter(card=>card.querySelector('details[open]')).map(card=>card.dataset.check!));
// Move only as far as the answer allows when feedback falls behind the phone bar.
function fitAnswer(input:HTMLElement,feedback:HTMLElement){
 const controller=new AbortController();
 const {signal}=controller;
 const stop=()=>controller.abort();
 const adjust=()=>{
   if(signal.aborted||location.hash!=='#energy-check')return;
   const top=(document.querySelector('.site-header')?.getBoundingClientRect().bottom??0)+10;
   const bar=document.querySelector<HTMLElement>('.phone-bar');
   const bottom=(bar?.offsetHeight?bar.getBoundingClientRect().top:innerHeight)-10;
   const shift=Math.min(feedback.getBoundingClientRect().bottom-bottom,input.getBoundingClientRect().top-top);
   if(shift>0)window.scrollBy({top:shift,behavior:'instant'});
 };
 for(const name of ['pointerdown','keydown','wheel','touchmove','pagehide']){
   window.addEventListener(name,stop,{capture:true,passive:true,signal});
 }
 const align=()=>{
   adjust();
   requestAnimationFrame(()=>{adjust();stop()});
 };
 if(document.readyState==='complete')align();
 else window.addEventListener('pageshow',align,{once:true,signal});
}
for(const card of cards){
 const id=card.dataset.check!;
 const get=<T extends HTMLElement=HTMLElement>(sel:string)=>card.querySelector<T>(sel)!;
 const form=get<HTMLFormElement>('form');
 const hint=get<HTMLDetailsElement>('details');
 if(Array.isArray(openHints)&&openHints.includes(id))hint.open=true;
 const submit=get<HTMLButtonElement>('button[type=submit]');
 const reveal=get('[data-reveal]'),retry=get('[data-retry]'),why=get('[data-why]'),status=get('[data-result]');
 const field=get<HTMLInputElement>('input[type=text]');
 const radios=Array.from(card.querySelectorAll<HTMLInputElement>('input[type=radio]'));
 const raw=()=>field?field.value:radios.find(el=>el.checked)?.value??'';
 const clear=get('[data-clear-check]'),here=get('[data-use-here]'),other=get('[data-use-other]');
 const panel=get('[data-save-panel]'),note=get('[data-save-note]'),resave=get('[data-save-again]');
 let base=read(id),row=base,conflict:RecordState|undefined;
 const same=(a:RecordState,b:RecordState)=>JSON.stringify(a)===JSON.stringify(b);
 function describe(value:RecordState){
   if(value.draft==null||value.draft==='')return t('空白','Blank');
   return field?value.draft:radios.find(el=>el.value===value.draft)?.parentElement?.textContent?.trim()||'—';
 }
 function notice(remote?:RecordState){
   conflict=remote;
   panel.hidden=false;
   here.hidden=other.hidden=!remote;
   resave.hidden=!!remote;
   note.textContent=remote?
     t('两页答案不同。本页 ','Different answers. Here ')+describe(row)+t('，另一页 ',' · Other tab ')+describe(remote):
     t('未能保存，已暂存本页。离开前请重试。','Not saved. Kept in this tab. Retry before leaving.');
   pending(id,row);
 }
 function write(value:RecordState,resolve=false){
   row=value;
   const latest=read(id);
   const expected=resolve&&conflict?conflict:base;
   if(!same(expected,latest)||(!resolve&&conflict)){
     notice(latest);
     return;
   }
   if(resolve)base=latest;
   if(!save(id,row)){notice();return}
   base=row;
   conflict=undefined;
   panel.hidden=true;
 }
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
   const value=row.draft??'';
   if(field){if(field.value!==value)field.value=value}
   else radios.forEach(r=>r.checked=r.value===value);
   clear.hidden=!row.passed;
   if(row.passed&&!row.again)show(t('答对了。','Correct.'),true);
   else if(row.seen)show(row.passed?t('已看解法，保留原成绩。','Solution viewed. Earlier credit kept.'):
     t('已看解法，重新做对后计入进度。','Solution viewed. Retry to earn credit.'),true);
   else if(row.incorrect&&value){
     show(field?t('再核对一下单位和计算顺序。可以先看提示。','Check the units and the order of operations. Try the hint.'):t('这项和题设有冲突。再读一遍条件。','That conflicts with the setup. Check the conditions again.'),false,true);
     reveal.hidden=false;
   }
   else show(row.passed?t('重练中，保留原成绩。','Practicing again. Earlier credit kept.'):'');
 }
 function accept(latest:RecordState){
   row=base=latest;
   pending(id);
   conflict=undefined;
   panel.hidden=true;
   restore();refresh();
 }
 function sync(){
   const latest=read(id);
   if(same(latest,row)){if(!panel.hidden)accept(latest);return}
   if(same(latest,base)&&!conflict)return;
   const editing=form.contains(document.activeElement)&&!!raw()&&!submit.disabled;
   if(!panel.hidden||editing&&!latest.resolved&&latest.draft!==row.draft)notice(latest);
   else accept(latest);
 }
 here.onclick=()=>{
   const value={...row,resolved:true};
   if(conflict?.passed&&!value.passed){value.passed=true;value.again=true}
   write(value,true);restore();refresh();
 };
 other.onclick=()=>{
   const latest=read(id);
   if(conflict&&!same(conflict,latest)){notice(latest);return}
   accept(latest);
 };
 resave.onclick=()=>{write(row);restore();refresh()};
 const credit=():RecordState=>row.passed?{passed:true,again:true}:{};
 form.oninput=()=>{
   write({...credit(),draft:raw()});
   show('');refresh();
 };
 form.onsubmit=event=>{
   event.preventDefault();
   if(submit.disabled)return;
   const answer=decimal(raw());
   if(answer===null){
     show(field?t('只填数字，可用小数点。单位已写在框外。','Enter a decimal number without the unit.'):t('先选一项。','Pick one option.'),false,true);
     (field||radios[0]).focus();
   }else if(Math.abs(answer-Number(card.dataset.correct))<1e-8){
     write({draft:raw(),passed:true});
     restore();
     refresh();
   }else{
     write({...credit(),draft:raw(),incorrect:true});
     restore();refresh();
   }
 };
 reveal.onclick=()=>{
   write({...credit(),draft:raw(),seen:true});restore();refresh();
 };
 retry.onclick=()=>{
   write(credit());
   hint.open=false;
   restore();refresh();
   (field||radios[0]).focus();
 };
 clear.onclick=()=>{
   if(!confirm(t('清除此题的答案和通过记录？','Clear this answer and its earned credit?')))return;
   write({});restore();refresh();
 };
 restore();
 if(card.id==='energy-check'&&location.hash==='#energy-check'&&Array.isArray(openHints)){
   const input=field||radios.find(option=>option.checked);
   if(input&&(raw()||hint.open))fitAnswer(input,status.textContent?status:hint.open?hint:input);
 }
 window.addEventListener('pageshow',sync);
 window.addEventListener('storage',event=>{if(event.key===null||event.key==='energy:1:'+id)sync()});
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
