import {draftKey} from '../data/solar-assignment.js';
import {mergeWorksheet} from './solar-draft.js';
import {evaluate} from './solar-grade.js';
const zh=document.documentElement.lang.startsWith('zh');
const t=(a,b)=>zh?a:b;
const host=document.querySelector('[data-assignment]');
const get=s=>host.querySelector(s);
const [first,last]=host.querySelectorAll('form');
const sidebar=get('aside');
if(typeof ResizeObserver!=='undefined'){
 new ResizeObserver(()=>sidebar.style.setProperty('--terms-height',sidebar.offsetHeight+'px')).observe(sidebar);
}
const fields=part=>[...part.querySelectorAll('input[name],select[name]')];
const receipt=get('[data-finish]');
const progress=get('[data-progress]');
const phase=get('#phase-2');
const values=part=>Object.fromEntries(fields(part).map(el=>[el.name,el.value]));
const state={};
function unavailable(){
 const message=t('浏览器存储不可用，请导出后再离开。','Browser storage unavailable. Export before leaving.');
 get('[data-local]').textContent=message;
 host.querySelectorAll('[data-notice]').forEach(el=>el.textContent=message);
}
const conflict=get('[data-conflict]');
const versionDialog=get('[data-stale]');
const backupKey=draftKey+':review';
let base=null,review,timer;
const read=()=>JSON.parse(localStorage.getItem(draftKey)||'null');
function serialized(fn){
 try{return navigator.locks?.request?navigator.locks.request(draftKey,fn).catch(unavailable):fn()}
 catch{unavailable()}
}
function keepLocal(entries){
 try{sessionStorage.setItem(backupKey,JSON.stringify({base,entries}))}catch{unavailable()}
}
function populate(entries){
 for(const field of fields(host)){
  const next=entries[field.name]??'';
  if(field.value!==next){
   field.value=next;
   field.removeAttribute('aria-invalid');field.nextElementSibling.textContent='';
   receipt.hidden=true;
  }
 }
}
function restoreOriginals(d){
 state.plan=d?.plan;
 state.first=d?.first;
}
function clearReview(){
 clearTimeout(timer);
 review=undefined;
 get('[data-review]').hidden=true;
 if(conflict.open)conflict.close();
 try{sessionStorage.removeItem(backupKey)}catch{}
}
function compare(){
 if(!review)return;
 const list=get('[data-differences]');
 list.replaceChildren();
 get('[data-conflict-tip]').textContent=review.reset
  ?t('另一个页面清空了工单。采用本页只恢复填写项，原提交记录不会恢复。','Another tab cleared this worksheet. Restoring these fields will not restore past submissions.')
  :t('不同项自动合并。同一项请选用哪一页的值，可先导出两份副本。','Separate changes merge automatically. Choose a tab for overlapping edits, or export both first.');
 for(const {key,local,remote} of review.conflicts){
  const field=fields(host).find(f=>f.name===key);
  const title=document.createElement('h3');
  title.textContent=field.closest('label').querySelector('span').textContent;
  const row=document.createElement('div');
  for(const [label,value] of [[t('本页','This tab'),local],[t('另一页','Other tab'),remote]]){
   const cell=document.createElement('span'),strong=document.createElement('b');
   strong.textContent=field.options?[...field.options].find(o=>o.value===value)?.text||'—':value||'—';
   cell.append(label,strong);row.append(cell);
  }
  list.append(title,row);
 }
 if(!conflict.open)conflict.showModal();
}
function defer(){
 clearTimeout(timer);
 conflict.close();
}
get('[data-defer]').onclick=defer;
get('[data-compare]').onclick=compare;
conflict.oncancel=()=>clearTimeout(timer);
for(const button of conflict.querySelectorAll('[data-choose]')){
 button.onclick=()=>serialized(()=>save(null,button.dataset.choose));
}
try{
 base=read();
 restoreOriginals(base);
 populate(base?.entries??{});
 const saved=JSON.parse(sessionStorage.getItem(backupKey)||'null');
 if(saved?.entries){
  base=saved.base;
  populate(saved.entries);
  serialized(()=>save());
 }
}catch{unavailable()}
function update(){
 checkVersion();
 progress.textContent=fields(host).filter(el=>el.value.trim()).length+' / '+fields(host).length+t(' 项已填',' entered');
 phase.hidden=!state.plan;
 get('[data-phase-link]').toggleAttribute('hidden',phase.hidden);
 first.querySelector('button').textContent=state.plan?t('继续核表，保留首次方案 →','Continue with original on file →'):t('提交方案并领表 →','File plan and get meter →');
}
// Read, merge and write inside the same cross-tab lock. Never mutate another tab's original submissions.
function save(part,choice){
 let latest;
 const local=values(host);
 try{latest=read()}catch{unavailable();return false}
 if(choice&&JSON.stringify(latest)!==JSON.stringify(review?.other))choice=undefined;
 const result=mergeWorksheet(base,local,latest,choice);
 if(result.conflicts.length&&!choice){
  review={...result,other:latest};
  get('[data-review]').hidden=false;
  keepLocal(local);
  clearTimeout(timer);
  if(part||conflict.open)compare();
  else timer=setTimeout(compare,600);
  update();
  return false;
 }
 const merged=result.entries;
 const refreshed=Object.keys(local).some(k=>local[k]!==merged[k]);
 restoreOriginals(latest);
 populate(merged);
 const proceed=part&&!refreshed;
 if(proceed&&part===first)state.plan??=values(first);
 if(proceed&&part===last&&state.plan)state.first??=values(host);
 const next={...latest,...state,revision:(Number(latest?.revision)||0)+1,entries:merged};
 try{
  if(result.reset&&choice==='remote')localStorage.removeItem(draftKey);
  else localStorage.setItem(draftKey,JSON.stringify(next));
  base=result.reset&&choice==='remote'?null:next;
  clearReview();
 }catch{
  unavailable();
  restoreOriginals(latest);
  return false;
 }
 update();
 if(part&&refreshed)part.querySelector('[data-notice]').textContent=t('已合并另一页的改动。请核对后再提交。','Other changes merged. Review these fields before filing again.');
 return !!proceed;
}
function check(part,grade){
 const fails=[];
 for(const field of fields(part)){
  const code=evaluate(field.name,field.value);
  const error=code==='empty'||code==='format'||grade&&code==='miss';
  field.setAttribute('aria-invalid',String(error));
  field.nextElementSibling.textContent=code==='empty'?t('请填写','Required'):code==='format'?t('请只填数字','Enter numbers only'):
   !grade?'':code==='ok'?t('✓ 通过','✓ Correct'):t('待复核','Review');
  if(error)fails.push(field);
 }
 return fails;
}
function move(node){
 node.focus({preventScroll:true});
 node.scrollIntoView({block:'center'});
}
for(const field of fields(host))field.oninput=()=>{
 field.removeAttribute('aria-invalid');field.nextElementSibling.textContent='';
 receipt.hidden=true;
 host.querySelectorAll('[data-notice]').forEach(el=>el.textContent='');
 keepLocal(values(host));
 serialized(()=>save());
};
first.onsubmit=e=>{
 e.preventDefault();
 return serialized(()=>{
 const errors=check(first,false);
 if(errors.length){move(errors[0]);return}
 if(!save(first))return;
 history.replaceState(null,'','#phase-2');
 move(phase.querySelector('h2'));
 });
};
last.onsubmit=e=>{
 e.preventDefault();
 return serialized(()=>{
 if(!state.plan)return;
 const incomplete=check(host,false);
 if(incomplete.length){move(incomplete[0]);return}
 if(!save(last)||!state.plan)return;
 const errors=check(host,true);
 get('#phase-2 [data-notice]').textContent=errors.length?
   errors.length+t(' 项待复核。已保留首次提交。',' entries to review. First submission saved.'):t('整单通过','All entries correct');
 if(errors.length){move(errors[0]);return}
 const v=values(host);
 receipt.replaceChildren();
 function line(tag,text){
   const node=document.createElement(tag);node.textContent=text;receipt.append(node);
 }
 line('h2',t('八月工单已通过','August project complete'));
 line('p',t('最高需量没降。停机时柜子里还有电，厂门口的表却照样走到了 ','Demand did not fall. Energy was still in the offline battery when imports hit ')+v.peak+' kW'+t('。','.'));
 line('p',t('假设不停机，8 月 21 日那一格降到 348 kW。排完整个月，才看到 11 日另有 ','With no outages the August 21 interval falls to 348 kW. Replaying the month reveals another peak on August 11 at ')+v.upPeak+' kW'+t('。两种情景净节省相差 2,819.35 元，按未舍入值相减。','. Savings differ by 2,819.35 yuan using unrounded values.'));
 line('p',t('把放电起价提到 1.32 元后，恰好等于起价的格子仍能放电。12 日晚停机，13 日零点还剩 '+v.shift+'%，不能从月初库存重新起算。','At 1.32 yuan the equal-price windows are still eligible. The outage carries '+v.shift+'% into August 13 without resetting.'));
 line('p',t('这里只算了模拟合同下一个月的经营节省，不能据此推算回本期。','These simulated operating savings cannot establish a payback period.'));
 receipt.hidden=false;
 move(receipt);
 });
};
function checkVersion(){
 let current,warning='';
 try{
   current=read();
   if(JSON.stringify(current)!==JSON.stringify(base)){
     warning=current?t('另一页已更新工单。本页仍显示旧副本。','Another tab updated the worksheet. This tab shows an older copy.'):
       t('另一页已清空工单。本页是旧副本，另存不会恢复共享记录。','Another tab cleared the worksheet. Saving this older copy will not restore it.');
   }
 }catch{warning=t('无法核对版本，只能另存本页副本。','Cannot check the latest version. Save a local copy instead.')}
 host.querySelectorAll('[data-version]').forEach(el=>{
   el.hidden=!warning;
   el.textContent=warning;
 });
 get('[data-latest]').hidden=!current;
 if(!warning&&versionDialog.open)versionDialog.close();
 return {current,warning};
}
window.addEventListener('focus',checkVersion);
window.addEventListener('pageshow',checkVersion);
window.addEventListener('storage',e=>{if(!e.key||e.key===draftKey)checkVersion()});
get('[data-export]').onclick=()=>{
 if(checkVersion().warning){versionDialog.showModal();return}
 exportDraft(false);
};
get('[data-dismiss]').onclick=()=>versionDialog.close();
get('[data-older]').onclick=()=>{exportDraft(false,'older-copy');versionDialog.close()};
get('[data-latest]').onclick=()=>{
 const {current,warning}=checkVersion();
 if(current&&warning){exportDraft(false,'latest',current);versionDialog.close()}
};
get('[data-backup]').onclick=()=>exportDraft(true);
function exportDraft(both,version='',source={...state,entries:values(host)}){
 const labels=Object.fromEntries(fields(host).map(f=>[f.name,f.closest('label').firstChild.textContent.trim()]));
 const url=URL.createObjectURL(new Blob([JSON.stringify({site:'Jiangwan 2026-08',labels,...source,version:version||undefined,other:both?review?.other:undefined},null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;
 a.download='jiangwan-2026-08'+(both?'-copies':version?'-'+version:'')+'.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
};
get('[data-reset]').onclick=()=>{
 if(review){compare();return}
 if(!confirm(t('同时删除本月草稿、首次方案和首次整单记录？','Clear both original submissions and your draft?')))return;
 return serialized(reset);
};
function reset(){
 if(review){compare();return}
 try{
   if(JSON.stringify(read())!==JSON.stringify(base)){
    save();
    if(!review)get('[data-local]').textContent=t('另一页已更新。请核对合并内容后再清空。','Another tab made changes. Review the merged entries before clearing.');
    return;
   }
   localStorage.removeItem(draftKey);
 }catch{unavailable();return}
 for(const field of fields(host)){
  field.value='';field.removeAttribute('aria-invalid');field.nextElementSibling.textContent='';
 }
 delete state.first;delete state.plan;base=null;
 clearReview();
 receipt.hidden=true;
 get('#phase-2 [data-notice]').textContent='';
 history.replaceState(null,'','#phase-1');
 update();move(get('#phase-1 h2'));
}
update();
