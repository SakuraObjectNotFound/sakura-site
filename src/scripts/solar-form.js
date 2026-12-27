import {draftKey} from '../data/solar-assignment.js';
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
const unavailable=()=>get('[data-local]').textContent=t('无法保存到本浏览器，请导出后再离开。','Browser storage unavailable. Export before leaving.');
try{
 const d=JSON.parse(localStorage.getItem(draftKey)||'null');
 if(d?.entries){
  for(const field of fields(host))field.value=d.entries[field.name]??'';
  state.plan=d.plan;state.first=d.first;
 }
}catch{unavailable()}
function update(){
 progress.textContent=fields(host).filter(el=>el.value.trim()).length+' / '+fields(host).length+t(' 项已填',' entered');
 phase.hidden=!state.plan;
 get('[data-phase-link]').toggleAttribute('hidden',phase.hidden);
 first.querySelector('button').textContent=state.plan?t('继续核表，保留首次方案 →','Continue with original on file →'):t('提交方案并领表 →','File plan and get meter →');
}
function save(){
 update();
 try{localStorage.setItem(draftKey,JSON.stringify({...state,entries:values(host)}))}catch{unavailable()}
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
 save();
};
first.onsubmit=e=>{
 e.preventDefault();
 const errors=check(first,false);
 if(errors.length){move(errors[0]);return}
 state.plan??=values(first);
 save();
 history.replaceState(null,'','#phase-2');
 move(phase.querySelector('h2'));
};
last.onsubmit=e=>{
 e.preventDefault();
 if(!state.plan)return;
 const incomplete=check(host,false);
 if(incomplete.length){move(incomplete[0]);return}
 state.first??=values(host);
 const errors=check(host,true);
 save();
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
};
get('[data-export]').onclick=()=>{
 const labels=Object.fromEntries(fields(host).map(f=>[f.name,f.closest('label').firstChild.textContent.trim()]));
 const url=URL.createObjectURL(new Blob([JSON.stringify({site:'Jiangwan 2026-08',labels,...state,entries:values(host)},null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='jiangwan-2026-08.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
};
get('[data-reset]').onclick=()=>{
 if(!confirm(t('同时删除本月草稿、首次方案和首次整单记录？','Clear both original submissions and your draft?')))return;
 try{localStorage.removeItem(draftKey)}catch{unavailable()}
 for(const field of fields(host)){
  field.value='';field.removeAttribute('aria-invalid');field.nextElementSibling.textContent='';
 }
 delete state.first;delete state.plan;
 receipt.hidden=true;
 get('#phase-2 [data-notice]').textContent='';
 history.replaceState(null,'','#phase-1');
 update();move(get('#phase-1 h2'));
};
update();
