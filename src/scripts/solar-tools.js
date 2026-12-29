import {draftKey} from '../data/solar-assignment.js';
import {fields,cabinets} from './solar-month.js';
const sample={
 raw:()=>import('../data/solar/aug-raw.csv?raw'),
 proof:()=>import('../data/solar/aug-evidence.csv?raw'),
 meter:()=>import('../data/solar/aug-meter.csv?raw')
};
const zh=document.documentElement.lang.startsWith('zh');
const t=(a,b)=>zh?a:b;
const el=id=>document.getElementById(id);
const decimals=new Map([1,4,8].map(d=>[d,new Intl.NumberFormat('en-US',{useGrouping:false,maximumFractionDigits:d})]));
const fmt=(n,d=4)=>decimals.get(d).format(Number(n.toFixed(d)));
const money=new Intl.NumberFormat('en-US',{useGrouping:false,minimumFractionDigits:2,maximumFractionDigits:2}).format;
const create=(tag,text='')=>{const node=document.createElement(tag);node.textContent=text;return node};
let input='',data,model,meter,comparison,sequence=0,demo=false;
let worker,fallback,pending,painted=false;
let sourceFile,replaceRequest,runUnit,keepUnit;
const cancel=el('cancel-month');
const submit=document.querySelector('#contract [type="submit"]');
function closeSession(){
 worker?.terminate();
 worker=fallback=undefined;
 pending?.reject(new Error('Cancelled'));
 pending=undefined;
 cancel.hidden=true;
 submit.disabled=false;
}
function compute(key,payload){
 const request={...payload,zh};
 const failure=t('无法启动本地计算，请重新载入月表。','Local processing failed. Reload the month.');
 if(!worker&&!fallback){
   try{worker=new Worker(new URL('./solar-worker.js',import.meta.url),{type:'module'})}
   catch{fallback=import('./solar-session.js').then(m=>m.createSession())}
 }
 if(pending) return Promise.reject(Error(t('请等待当前任务完成。','Wait for the current task.')));
 document.querySelector('[data-status="'+key+'"]').after(cancel);
 cancel.hidden=false;
 submit.disabled=true;
 const task=new Promise((resolve,reject)=>{
   pending={reject};
   if(fallback){fallback.then(run=>run(request)).then(resolve,reject);return}
   worker.onmessage=({data})=>data.error?reject(Error(data.error)):resolve(data.value);
   worker.onerror=()=>reject(Error(failure));
   worker.onmessageerror=()=>reject(Error(failure));
   worker.postMessage(request);
 });
 const current=pending;
 return task.finally(()=>{
   if(pending!==current)return;
   pending=undefined;
   if(worker)worker.onmessage=worker.onerror=worker.onmessageerror=null;
   cancel.hidden=true;
   submit.disabled=false;
 });
}
cancel.onclick=()=>{
 closeSession();
 data=undefined;input='';demo=false;sourceFile=undefined;resetRun();
 el('proof').value=el('source').value='';
 el('clean').disabled=el('proof').disabled=el('repair').disabled=true;
 el('issues').replaceChildren();
 status('flow',t('已清空，可重新选表。','Month cleared. Choose another file.'));
};
async function exportFile(action){
 if(pending||!data)return;
 const id=sequence;
 const ledger=action==='ledger', key=ledger?'run':'flow';
 try{
   const bytes=await compute(key,{action,includeMeter:!!meter,unit:runUnit?.name});
   if(id!==sequence)return false;
   download(data.month+(ledger?'-ledger.csv':'-checked.csv'),bytes);
   return true;
 }catch(e){if(id===sequence)status(key,e.message,true)}
}
function status(key,text,warning=false){
 const n=document.querySelector('[data-status="'+key+'"]');
 n.textContent=text;
 n.classList.toggle('s-warn',warning);
}
function report(target,items,summary){
 const box=el(target);
 box.replaceChildren();
 if(!items.length)return;
 const details=create('details');
 details.append(create('summary',summary));
 const list=create('ul');
 items.slice(0,30).forEach(x=>list.append(create('li',x)));
 details.append(list);
 if(items.length>30)details.append(create('small',t('仅列前 30 项。','First 30 entries shown.')));
 box.append(details);
}
function download(filename,text){
 const url=URL.createObjectURL(new Blob(['\uFEFF',text],{type:'text/csv;charset=utf-8'}));
 const a=create('a');
 a.href=url;a.download=filename;a.click();
 setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function resetMeter(){
 meter=undefined;
 el('meter').value='';
 el('meter-notice').hidden=true;
 el('differences').replaceChildren();
 status('meter',model?t('未核对独立电表。下表为模拟结果。','Meter not checked. The table shows simulated values.'):t('请先推演。','Run dispatch first.'));
}
function tableLinks(){
 for(const link of document.querySelectorAll('section > a.s-return[href="#quality"]')){
   link.textContent=data&&!data.blanks.length?t('查看已载入月表 ↑','Review loaded month ↑'):t('先载入月表 ↑','Load monthly data ↑');
 }
}
function resetRun(){
 tableLinks();
 sequence++;
 model=runUnit=keepUnit=undefined;
 el('unit-review').hidden=true;
 resetMeter();
 for(const id of ['results','bills'])el(id).hidden=true;
 for(const id of ['export','meter','meter-demo'])el(id).disabled=true;
 status('run',data&&!data.blanks.length?t('参数就绪，请重新推演。','Ready. Run again to apply changes.'):t('须先通过月表校验。','Validate a complete month first.'));
}
async function textOf(f) {
 if(typeof f==='function'){
   try{return (await f()).default}
   catch{throw Error(t('示例加载失败，请重试或选择本地文件。','Sample unavailable. Retry or choose a local file.'))}
 }
 if(f.size>1000000)throw Error(t('文件超过 1 MB。','File exceeds 1 MB.'));
 return f.text();
}
async function load(source,isSample,patch=false){
 if(!source)return;
 closeSession();
 data=undefined;resetRun();
 status('flow',t('正在校验月表…','Checking intervals…'));
 const id=sequence;
 if(isSample)el('downloads').before(el('flow-review'));
 else document.querySelector('#quality .s-twin').after(el('flow-review'));
 if(!patch){
   sourceFile=isSample?undefined:source;
   demo=isSample;
   input='';
   if(isSample)el('source').value='';
   el('proof').value='';
 }
 el('issues').replaceChildren();
 el('clean').disabled=el('proof').disabled=el('repair').disabled=true;
 try{
   const text=await textOf(source);
   if(id!==sequence)return;
   if(!patch)input=text;
   const checked=await compute('flow',{action:'flow',source:input,proof:patch?text:''});
   if(id!==sequence)return;
   data=checked;
   tableLinks();
   const {count,month,blanks,patches}=data;
   const n=blanks.length;
   status('flow',month+' · '+count+t(' 点 · 缺测 ',' intervals · Missing ')+n+t(' · 已补 ',' · Restored ')+patches.length+
     (n?t('。缺测期间暂停推演。',' · Replay blocked until complete.'):t(' · 完整',' · Complete')),!!n);
   report('issues',[...blanks.map(x=>x.stamp+' · '+x.key+' —'),...patches.map(x=>x.stamp+' · '+x.key+' = '+x.value+' · '+x.receipt)],
     t('查看缺测与补录记录','Review gaps and receipts'));
   el('repair').disabled=!demo||!n;
   el('proof').disabled=!n;
   el('clean').disabled=!!n;
   rememberStep('quality');
   if(!n)status('run',t('请设置样机和合同参数，逐点推演。','Choose a unit and terms to replay the month.'));
 }catch(e){
   if(id!==sequence)return;
   status('flow',e.message,true);
   if(patch){el('proof').disabled=false;el('repair').disabled=!demo}
 }
}
// Keep the working ledger and selected file intact until the new source validates.
function setSource(file){
 const files=new DataTransfer();
 if(file)files.items.add(file);
 el('source').files=files.files;
}
function requestSource(source,isSample){
 if(!source)return;
 if(!data||!model&&!uploadsBeforeChange())return load(source,isSample);
 if(!isSample)setSource(sourceFile);
 replaceRequest={source,isSample};
 askToLeave();
}
function uploadsBeforeChange(){
 return !!sourceFile||el('proof').files.length>0||el('meter').files.length>0;
}
async function replaceMonth(){
 const candidate=replaceRequest;
 const note=el('save-note');
 const button=el('leave');
 button.disabled=true;
 try{
  const raw=await textOf(candidate.source);
  if(candidate!==replaceRequest)return;
  const {readFlow}=await import('./solar-csv.js');
  readFlow(raw,'',zh);
  if(candidate!==replaceRequest)return;
  replaceRequest=undefined;
  leaveDialog.close();
  if(!candidate.isSample)setSource(candidate.source);
  await load(candidate.source,candidate.isSample);
 }catch(error){
  if(candidate===replaceRequest)note.textContent=error.message+t(' 原月表已保留。',' Previous month retained.');
 }finally{button.disabled=false}
}
el('example').onclick=()=>requestSource(sample.raw,true);
el('repair').onclick=()=>load(sample.proof,true,true);
el('source').onchange=e=>requestSource(e.target.files[0],false);
el('proof').onchange=e=>load(e.target.files[0],false,true);
el('clean').onclick=()=>exportFile('clean');
const form=el('contract');
const project=new URLSearchParams(location.search).get('project');
let edited=false;
function assignmentUnit(){
 let choice;
 try{choice=JSON.parse(localStorage.getItem(draftKey)||'null')?.entries?.cabinet}catch{}
 return cabinets.find(c=>c.name===choice);
}
const unitLabel=u=>u?(u.name==='custom'?t('自定义','Custom'):u.name)+' · '+u.power+' kW / '+u.capacity+' kWh':t('未选','None');
function syncUnit(){
 if(!['plan','bill'].includes(project))return;
 const unit=assignmentUnit();
 if(model){
  const mismatch=unit?.name!==runUnit.name;
  el('unit-review').hidden=!mismatch;
  if(!mismatch)return;
  const kept=keepUnit===(unit?.name??'');
  el('unit-message').textContent=t('本次推演 ','Run ')+unitLabel(runUnit)+t('。当前工单 ',' · Worksheet ')+unitLabel(unit)+(kept?t('。已保留对照。',' · Kept for comparison.'):'');
  el('replay-unit').hidden=!unit;
  el('keep-unit').hidden=kept;
  return;
 }
 if(edited||pending)return;
 el('unit').value=unit?.name??'';
 form.elements.power.value=unit?.power??'';
 form.elements.capacity.value=unit?.capacity??'';
}
syncUnit();
window.addEventListener('storage',e=>{if(e.key===draftKey||e.key===null)syncUnit()});
window.addEventListener('pageshow',syncUnit);
el('keep-unit').onclick=()=>{keepUnit=assignmentUnit()?.name??'';syncUnit()};
el('replay-unit').onclick=()=>{
 const unit=assignmentUnit();
 if(!unit||pending)return;
 el('unit').value=unit.name;
 el('unit').dispatchEvent(new Event('input',{bubbles:true}));
 form.requestSubmit();
};
form.oninput=e=>{
 if(e.target===el('unit')||['power','capacity'].includes(e.target.name))edited=true;
 if(e.target===el('unit')){
   const c=cabinets.find(u=>u.name===e.target.value);
   if(c){form.elements.power.value=c.power;form.elements.capacity.value=c.capacity}
 }else if(['power','capacity'].includes(e.target.name))el('unit').value='custom';
 if(data&&!sameRun())resetRun();
};
function sameRun(){
 return !!model&&runUnit.name===el('unit').value&&fields.every(k=>form.elements[k].valueAsNumber===runUnit.params[k]);
}
form.onsubmit=e=>{e.preventDefault();void run()};
async function run(){
 if(pending)return;
 if(meter&&sameRun()){
   status('run',t('参数未变。已保留本次推演和核表结果。','Same inputs. Previous replay and meter check retained.'));
   return;
 }
 resetRun();
 const id=sequence;
 if(!data||data.blanks.length){
   status('run',t('请返回第一步，载入并补齐月表。','Go to step 1. Load a complete month first.'),true);
   return;
 }
 try{
   const params=Object.fromEntries(fields.map(k=>[k,form.elements[k].valueAsNumber]));
   status('run',t('正在推演三个场景…','Replaying three scenarios…'));
   const next=await compute('run',{action:'dispatch',params});
   if(id!==sequence)return;
   model=next;
   rememberStep('dispatch');
   runUnit={name:el('unit').value,power:params.power,capacity:params.capacity,params};
   syncUnit();
 }catch(e){if(id===sequence)status('run',e.message,true);return}
 resetMeter();
 const chart=document.querySelector('#results .s-chart');
 const current=model;
 el('results').hidden=false;
 chart.hidden=el('bills').hidden=!painted&&!document.hidden;
 el('export').disabled=el('meter').disabled=false;
 el('meter-demo').disabled=!demo;
 const {total:m,days}=model.actual;
 status('run',data.month+' · '+model.actual.series.time.length+t(' 点已推演 · 月峰 ',' intervals replayed · Peak ')+m.at);
 const stats=[[t('停机','Down'),fmt(m.off)+' h'],[t('交流充入','AC charge'),fmt(m.input)+' kWh'],[t('交流放出','AC out'),fmt(m.output)+' kWh'],
   [t('月末 SOC','End SOC'),fmt(m.soc)+'%'],[t('最高购电','Peak import'),fmt(m.peak)+' kW']];
 el('metrics').replaceChildren(...stats.map(([label,v])=>{const n=create('div');n.append(create('small',label),create('strong',v));return n}));
 const scale=Math.max(1,m.peak);
 el('days').replaceChildren(...days.map((d,i)=>{
   const btn=create('button');
   btn.type='button';btn.title=d.date+' · '+fmt(d.peak)+' kW · '+t('停机 ','Down ')+d.off+' h';
   btn.setAttribute('aria-label',btn.title);btn.setAttribute('aria-pressed','false');
   const svg=graphic('svg',{viewBox:'0 0 18 100','aria-hidden':true,preserveAspectRatio:'none'});
   const height=Math.max(1,d.peak/scale*97);
   svg.append(graphic('rect',{x:1,y:100-height,width:16,height,rx:1,fill:d.off?'#d78c45':'#408777'}));
   if(d.off)for(let y=99;y>104-height;y-=7)svg.append(graphic('path',{d:'M1 '+y+'l16 -5',stroke:'#613912','stroke-width':1.5}));
   btn.append(svg,create('small',(i===0||(i+1)%5===0)?String(i+1):''));
   btn.onclick=()=>selectDay(i);
   return btn;
 }));
 el('day').replaceChildren(...days.map((day,i)=>new Option(day.date,String(i))));
 goPeak();
 renderBill();
 // Spread first layout of the totals, day trace and bill across frames.
 // Starting a meter check cancels the scroll but retains this same model.
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(model!==current)return;
   if(sequence===id)el('metrics').scrollIntoView({block:'start'});
   if(!chart.hidden)return;
   chart.hidden=false;
   requestAnimationFrame(()=>{
     if(model!==current)return;
     el('bills').hidden=false;
     painted=true;
   });
 }));
};
function graphic(tag,props){
 const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const [k,v] of Object.entries(props))n.setAttribute(k,v);
 return n;
}
function goPeak(){
 const i=model.actual.series.time.indexOf(model.actual.total.at);
 selectDay(Math.floor(i/96),i%96);
}
function pointAt(i){
 const {series}=model.actual,row={};
 for(const key of Object.keys(series))row[key]=series[key][i];
 return row;
}
function selectDay(day,point){
 el('day').value=String(day);
 el('previous').disabled=day===0;el('next').disabled=day===model.actual.days.length-1;
 [...el('days').children].forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===day)));
 const r=model.actual.days[day];
 const series=Array.from({length:96},(_,i)=>pointAt(day*96+i));
 el('daily').textContent=t('购电 ','Imports ')+fmt(r.imported)+' kWh · '+t('上网 ','Exports ')+fmt(r.exported)+' kWh · '+t('停机 ','Down ')+r.off+' h · '+t('日末 SOC ','End SOC ')+fmt(r.soc)+'%';
 const svg=el('trace');svg.replaceChildren();
 const x=i=>48+6.4*i;
 const top=Math.max(50,50*Math.ceil(Math.max(...series.map(r=>4*Math.max(r.pv,r.load)))/50));
 const y=value=>207-180*value/top;
 function txt(s,X,Y){
   const n=graphic('text',{x:X,y:Y,fill:'currentColor','text-anchor':'middle'});n.textContent=s;svg.append(n);
 }
 for(let i=0;i<=4;i++){
   const a=i*top/4;
   txt(fmt(a,1),20,y(a)+6);
   svg.append(graphic('path',{d:'M48 '+y(a)+'H663',stroke:'currentColor',opacity:.15}));
 }
 for(let i=0;i<=96;i+=16)txt(i/4+'h',x(i)-(i===96?8:0),235);
 series.forEach((r,i)=>{if(!r.active)svg.append(graphic('rect',{x:x(i),width:6.5,y:27,height:180,fill:'#e7a168',opacity:.45}))});
 for(const [k,color,dash] of [['load','currentColor','6 4'],['pv','#cf891c',''],['imported','#2c9587','']]){
   const d=series.map((r,i)=>(i?'V':'M48 ')+y(4*r[k])+'H'+x(i+1)).join('');
   svg.append(graphic('path',{d,fill:'none',stroke:color,'stroke-width':3,'stroke-dasharray':dash}));
 }
 svg.append(graphic('path',{id:'cursor',stroke:'currentColor','stroke-width':2,'stroke-dasharray':'2 2'}));
 el('point').value=point??series.findIndex(v=>v.time===r.at);
 inspect();
}
function inspect(){
 const i=+el('point').value,r=pointAt(+el('day').value*96+i);
 el('cursor').setAttribute('d','M'+(48+6.4*(i+.5))+' 18V209');
 const detail=el('reading');
 detail.replaceChildren(create('strong',r.time+' · '+(r.active?t('可用','Available'):t('停机','Offline'))));
 const lines=[
   t('负荷 / 光伏 / 购电 ','Load / PV / grid ')+[r.load,r.pv,r.imported].map(q=>fmt(4*q)).join(' / ')+' kW',
   t('购电 / 上网单价 ','Buy / sell ')+r.buy+' / '+r.sell+t(' 元/kWh',' yuan/kWh'),
   t('充入 / 放出 ','Charge / discharge ')+fmt(r.input)+' / '+fmt(r.output)+' kWh',
   t('购电 / 上网 ','Imported / exported ')+fmt(r.imported)+' / '+fmt(r.exported)+' kWh',
   t('段末直流 ','End DC ')+fmt(r.dc)+' kWh · SOC '+fmt(r.soc)+'%'
 ];
 for(const line of lines)detail.append(create('span',line));
}
el('point').oninput=inspect;
el('trace').onclick=e=>{
 const bounds=el('trace').getBoundingClientRect();
 el('point').value=Math.max(0,Math.min(95,Math.floor(((e.clientX-bounds.left)*680/bounds.width-48)/6.4)));
 inspect();
};
el('previous').onclick=()=>selectDay(+el('day').value-1);
el('next').onclick=()=>selectDay(+el('day').value+1);
el('peak').onclick=goPeak;
el('day').onchange=()=>selectDay(+el('day').value);
el('export').onclick=()=>exportFile('ledger');

function renderBill(){
 const scenarios=[model.base.total,model.actual.total,model.up.total];
 const rows=[
  ['load','原负荷 kWh','Load kWh'],['pv','光伏 kWh','PV kWh'],
  ['input','交流充入 kWh','Charge kWh'],['output','交流放出 kWh','Discharge kWh'],
  ['imported','购电 kWh','Import kWh'],['exported','上网 kWh','Export kWh'],
  ['purchase','购电费','Purchase'],['credit','上网收入','Export credit'],
  ['peak','月最高 kW','Peak kW'],['at','月峰起点','Peak start'],
  ['demand','需量费','Demand'],['bill','应付账单','Bill'],
  ['spend','放电成本及固定费','Operating cost'],['change','直流余量变化 kWh','DC change kWh'],['net','月净节省','Net savings']
 ];
 comparison=['metric,pv_only,as_logged,no_outages',...['name','power','capacity'].map((k,i)=>[['unit','power_kw','capacity_kwh'][i],'',runUnit[k],runUnit[k]].join(','))];
 el('summary').replaceChildren(...rows.map(([k,cn,en])=>{
   const tr=create('tr');
   tr.dataset.item=k;
   const title=create('th',t(cn,en));title.scope='row';
   tr.append(title);
   const values=scenarios.map((m,i)=>{
     const v=m[k];
     const omit=v===undefined||!i&&k==='change';
     const isCost=['purchase','credit','demand','bill','spend','net'].includes(k);
     tr.append(create('td',omit?'—':k==='at'?v.slice(5):isCost?money(v):fmt(v)));
     return omit?'':k==='at'?v:Number(v.toFixed(8));
   });
   comparison.push([k,...values].join(','));
   return tr;
 }));
 const [b,a,u]=scenarios;
 const unequal=[a,u].some(r=>Math.abs(r.change)>1e-6);
 el('balance').textContent=t('本月模拟净节省 ','Simulated savings ')+
   money(b.purchase-a.purchase)+' − '+money(b.credit-a.credit)+' + '+money(b.demand-a.demand)+' − '+money(a.spend)+' ≈ '+money(a.net)+t(' 元。依次是少买电、少收上网款、少付需量、运维成本。',' yuan. Purchase reduction, forgone exports, demand savings and costs.')+
   (unequal?t(' 注意，至少一个方案的月末电量与月初不同，不可当成等库存收益。',' End inventory differs from the start in at least one case. These cash flows are not inventory-neutral.'):'');
 el('balance').classList.toggle('s-warn',unequal);
 const differences=[
   [t('少付购电费','Purchase reduction'),b.purchase,a.purchase],
   [t('少收上网款','Forgone export credit'),b.credit,a.credit],
   [t('无停机与按记录运行的净节省之差','Savings difference, no outages minus as logged'),u.net,a.net]
 ];
 el('precision').replaceChildren(...differences.map(([label,x,y])=>
   create('p',label+' · '+fmt(x,8)+' − '+fmt(y,8)+' ≈ '+money(x-y)+t(' 元',' yuan'))));
}
el('summary-file').onclick=()=>download(data.month+'-scenarios.csv',comparison.join('\r\n')+'\r\n');
async function audit(file){
 if(!file||!model||pending)return;
 const id=++sequence;
 el('export').disabled=el('meter-demo').disabled=el('meter').disabled=true;
 const notice=el('meter-notice');
 notice.hidden=false;
 notice.textContent=t('正在核表…','Checking meter…');
 try{
   const text=await textOf(file);
   if(sequence!==id)return;
   const r=await compute('meter',{action:'meter',source:text});
   if(id!==sequence)return;
   meter={file:file===sample.meter?null:file};
   rememberStep('bill');
   if(!meter.file)el('meter').value='';
   notice.hidden=true;
   const mismatch=r.errors.length;
   const source=meter.file?.name||t('江湾示例电表','Jiangwan sample meter');
   const reportText=t('表计应付 ','Meter bill ')+money(r.bill)+t(' 元 · 月峰 ',' yuan · Peak ')+fmt(r.peak)+' kW · '+r.at+
     t(' · 台账使用 ',' · Ledger source ')+source;
   status('meter',mismatch?mismatch+t(' 个时段不符，暂不认定实际净节省。',' intervals differ. Actual savings withheld. ')+reportText:
    r.count+t(' 个时段双向一致。',' intervals match both ways. ')+reportText+t(' · 核对后净节省 ',' · Reconciled savings ')+money(r.net)+t(' 元',' yuan'),!!mismatch);
   report('differences',r.errors.map(r=>r.time+' · '+fmt(r.deltaIn,8)+' / '+fmt(r.deltaOut,8)+' kWh'),
     t('电表减推演，购电 / 上网。完整差异见逐点台账。','Meter minus replay, import / export. Export the ledger for all differences.'));
 }catch(e){
   if(sequence!==id)return;
   const previous=new DataTransfer();
   if(meter?.file)previous.items.add(meter.file);
   el('meter').files=previous.files;
   notice.textContent=e.message+(meter?t('。已保留原核表结果与台账。',' Previous meter check and ledger retained.'):'');
 }
 finally{
   if(sequence===id&&model){
     el('export').disabled=el('meter').disabled=false;
     el('meter-demo').disabled=!demo;
   }
 }
}
el('meter-demo').onclick=()=>audit(sample.meter);
el('meter').onchange=e=>audit(e.target.files[0]);

// A submitted plan unlocks the meter in either assignment link.
const assignment=['plan','bill'].includes(project);
function syncMeter(){
 let draft;
 try{draft=JSON.parse(localStorage.getItem(draftKey)||'null')}catch{}
 const locked=assignment&&!draft?.plan;
 el('locked').hidden=el('plan-next').hidden=!locked;
 el('meter-controls').hidden=document.querySelector('a[href$="aug-meter.csv"]').hidden=locked;
 el('next-meter').hidden=!assignment||locked;
 el('next-results').hidden=assignment;
 if(!locked)return;
 resetMeter();
 let missing=0;
 for(const item of el('plan-next').querySelectorAll('[data-entry]')){
   item.hidden=!!String(draft?.entries?.[item.dataset.entry]??'').trim();
   if(!item.hidden)missing++;
 }
 const summary=el('remaining');
 summary.textContent=missing?t('还需填写 '+missing+' 项','Remaining fields · '+missing):t('已填齐，回工单核对后提交。','All fields filled. Review and file on the worksheet.');
 summary.parentNode.open=missing>0;
 el('plan-next').querySelector('ul').hidden=!missing;
}
window.addEventListener('storage',event=>{if(event.key===draftKey||event.key===null)syncMeter()});
window.addEventListener('pageshow',syncMeter);
syncMeter();

function rememberStep(step){
 document.dispatchEvent(new CustomEvent('solar-step',{detail:step}));
}

// Only a built-in example can pass parameters to the other language in this tab.
const transferKey='solar:jiangwan:language';
const uploads=()=>['source','proof','meter'].some(k=>el(k).files.length>0);
const leaveDialog=el('leave-month');
let leaving=false,destination;
function sendExample(){
 if(!demo||!data||uploads())return;
 const transfer={
   language:zh?'en':'zh',project:assignment?project:null,
   repaired:!data.blanks.length,
   unit:el('unit').value,
   inputs:fields.map(k=>form.elements[k].value),
   run:!!model,checked:!!meter,
   day:el('day').value,point:el('point').value
 };
 try{sessionStorage.setItem(transferKey,JSON.stringify(transfer))}catch{}
}
async function receiveExample(){
 let transfer;
 try{
  const raw=sessionStorage.getItem(transferKey);
  sessionStorage.removeItem(transferKey);
  transfer=JSON.parse(raw);
 }catch{return}
 if(!transfer||transfer.language!==(zh?'zh':'en')||transfer.project!==(assignment?project:null)||
    !Array.isArray(transfer.inputs)||transfer.inputs.length!==fields.length)return;
 edited=true;
 el('unit').value=transfer.unit;
 fields.forEach((key,i)=>form.elements[key].value=transfer.inputs[i]);
 const start=sequence;
 await load(sample.raw,true);
 if(sequence!==start+1||!data||uploads()||!transfer.repaired)return;
 await load(sample.proof,true,true);
 if(sequence!==start+2||!data||data.blanks.length||uploads()||!transfer.run)return;
 await run();
 if(!model||sequence!==start+3||uploads())return;
 if(model.actual.days[+transfer.day]&&+transfer.point>=0&&+transfer.point<96)selectDay(+transfer.day,+transfer.point);
 if(transfer.checked&&!el('meter-controls').hidden)await audit(sample.meter);
 if(location.hash==='#bill'||location.hash==='#bills'){
   requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
     if(model)el(location.hash.slice(1))?.scrollIntoView({block:'start'});
   })));
 }
}
window.addEventListener('beforeunload',event=>{
 if(!leaving&&uploads()){event.preventDefault();event.returnValue=''}
});
window.addEventListener('pageshow',()=>{leaving=false});
document.addEventListener('click',event=>{
 const link=event.target.closest?.('a[href]');
 if(!link||leaving||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||
   event.shiftKey||event.altKey||link.hasAttribute('download')||link.target==='_blank')return;
 const url=new URL(link.href);
 if(url.origin===location.origin&&url.pathname===location.pathname&&url.search===location.search&&url.hash)return;
 if(!uploads()){
   if(link.hasAttribute('data-language-switch'))sendExample();
   return;
 }
 event.preventDefault();
 event.stopImmediatePropagation();
 destination=link;
 replaceRequest=undefined;
 askToLeave();
},true);
const leaveCopy=['leave-heading','leave','leave-reason'].map(id=>el(id).textContent);
function askToLeave(){
 const copy=replaceRequest?[t('替换当前月表？','Replace this month?'),t('确认替换','Replace month'),t('替换后将清空当前推演和核表结果。','Replacing the month clears this run and the meter check.')]:leaveCopy;
 ['leave-heading','leave','leave-reason'].forEach((id,i)=>el(id).textContent=copy[i]);
 el('leave').disabled=!!replaceRequest&&!!pending;
 const valid=data&&!data.blanks.length;
 el('save-first').disabled=!valid||!!pending;
 el('save-note').textContent=!valid?t('先补齐月表才能下载。','Complete the month to enable download.'):
   pending?t('请等待当前任务结束。','Wait for the current task to finish.'):
   model?t('可下载逐点台账。','Download the interval ledger.'):t('可下载校验后的月表。','Download the checked month.');
 leaveDialog.showModal();
}
leaveDialog.addEventListener('close',()=>{replaceRequest=undefined});
el('stay').onclick=()=>leaveDialog.close();
el('save-first').onclick=async()=>{
 const button=el('save-first');
 button.disabled=true;
 const ok=await exportFile(model?'ledger':'clean');
 el('save-note').textContent=ok?t('已请求下载。请检查文件后再离开。','Download requested. Check the file before leaving.'):t('未能下载，请取消并重试。','Download failed. Cancel and retry.');
 button.disabled=false;
};
el('leave').onclick=()=>{
 if(replaceRequest){void replaceMonth();return}
 leaving=true;
 leaveDialog.close();
 destination.click();
 setTimeout(()=>{leaving=false},1000);
};
receiveExample();
