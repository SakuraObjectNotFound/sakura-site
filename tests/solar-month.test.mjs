import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readFlow,readMeter,cleanCSV} from '../src/scripts/solar-csv.js';
import {replay,terms,cabinets,ledgerCSV,reconcile} from '../src/scripts/solar-month.js';
import {createSession} from '../src/scripts/solar-session.js';
const csv=k=>readFileSync('src/data/solar/aug-'+k+'.csv','utf8');
const raw=csv('raw'),proof=csv('evidence'),complete=csv('complete');
const data=readFlow(raw,proof),params={...terms,...cabinets[2]};
const result=replay(data,params);
const meter=readMeter(csv('meter'),data.month);
const close=(x,y)=>assert.ok(Math.abs(x-y)<0.000001,x+' != '+y);
test('Transferring chart columns preserves every reading and leaves the full ledger in the worker',()=>{
 const run=createSession();
 run({action:'flow',source:raw,proof});
 const view=run({action:'dispatch',params});
 const transfer=Object.values(view.actual.series).filter(ArrayBuffer.isView).map(column=>column.buffer);
 const {actual}=structuredClone(view,{transfer});
 assert.equal(view.actual.series.load.byteLength,0);
 assert.deepEqual(actual.days,result.actual.days);
 assert.deepEqual(actual.total,result.actual.total);
 const keys=['time','active','load','pv','imported','exported','input','output','dc','soc','buy','sell'];
 for(const key of keys){
  const values=result.actual.series.map(r=>key==='active'?Number(r[key]):r[key]);
  assert.deepEqual(Array.from(actual.series[key]),values);
 }
 run({action:'meter',source:csv('meter')});
 const ledger=run({action:'ledger',includeMeter:true});
 assert.equal(new TextDecoder().decode(ledger),ledgerCSV(result,meter));
 assert.throws(()=>run({action:'meter',source:'bad,header\n3,7'}));
 assert.deepEqual(run({action:'ledger',includeMeter:true}),ledger);
});
test('One August, 31 continuous days, explicit receipts and actual zeros',()=>{
 const gaps=readFlow('\uFEFF'+raw);
 assert.equal(gaps.blanks.length,9);
 assert.equal(data.patches.length,9);
 assert.throws(()=>replay(gaps,params));
 assert.equal(data.blanks.length,0);
 assert.deepEqual(data.rows,readFlow(complete).rows);
 assert.deepEqual(readFlow(cleanCSV(data)).rows,data.rows);
 assert.equal(data.rows.length,2976);
 assert.equal(data.rows.filter(r=>!r.online).length,49);
 assert.equal(data.rows[0].pv,0);
 assert.throws(()=>readFlow(complete,proof),/overwrite/);
 assert.throws(()=>readFlow(raw,proof.replace('LOAD-1001','')),/receipt/);
 assert.throws(()=>readFlow(raw,proof.replace('82,LOAD','-82,LOAD')));
 assert.throws(()=>readFlow(raw.replace('08-01 00:15','08-01 00:00')),/Duplicate/);
 assert.throws(()=>readFlow(raw.replace('08-01 00:15','08-01 00:30')),/order/);
 assert.throws(()=>readFlow(raw.slice(0,raw.lastIndexOf('2026-08-31 23:45'))));
 assert.throws(()=>readMeter(csv('meter'),'2026-09'));
 assert.throws(()=>readMeter(csv('meter').replace('2026-08-01 00:00','2026-08-01 00:07'),data.month));
});
test('All 2,976 rows conserve power and inventory through both month boundaries, including midnight shutdown',()=>{
 for(const key of ['base','actual','up']){
  let dc=48;
  for(const r of result[key].series){
   close(r.load+r.input+r.exported,r.pv+r.output+r.imported);
   close(r.dc,dc+r.input*.9-r.output/.9);
   assert.ok(r.soc>=20-1e-7&&r.soc<=90+1e-7);
   assert.ok(!r.input||!r.output);
   assert.ok(r.input<=25&&r.output<=25);
   if(!r.active||key==='base')close(r.input+r.output,0);
   if(r.input)assert.ok(r.pv>r.load);
   if(r.output)assert.ok(r.buy>=1&&r.load>r.pv);
   dc=r.dc;
  }
  close(dc,48);
 }
 // A higher price gate delays discharge until 18:00, leaving a nonzero carry across this outage.
 const a=replay(data,{...params,trigger:1.32}).actual.series;
 assert.ok(a[12*96-1].dc>48);
 close(a[12*96-1].dc,a[12*96].dc);
});
test('Compare both meter directions and a full replay without outages against an independent decimal calculation',()=>{
 const {base,actual,up}=result;
 close(base.total.imported,58120);close(base.total.exported,15685.25);
 close(base.total.bill,59745.1825);
 close(actual.total.input,4842.33333333333);close(actual.total.output,3922.29);
 close(actual.total.imported,54197.71);close(actual.total.exported,10842.91666666);
 close(actual.total.off,12.25);
 close(actual.total.bill,56266.35203335);close(actual.total.net,2525.82436665);
 assert.equal(actual.total.at,'2026-08-21 18:15');
 assert.equal(actual.total.peak,448);assert.equal(up.total.peak,361);
 assert.equal(up.total.at,'2026-08-11 18:45');close(up.total.net,5345.17525);
 const match=reconcile(result,meter);
 assert.equal(match.errors.length,0);
 close(match.net,actual.total.net);
 const altered=structuredClone(meter);
 altered[5].exported+=.5;altered[7].imported+=.5;
 assert.equal(reconcile(result,altered).errors.length,2);
 assert.equal(reconcile(result,altered).net,null);
 assert.equal(ledgerCSV(result,altered).trim().split('\n').length,2977);
 for(const c of cabinets.slice(0,2))assert.ok(reconcile(replay(data,{...terms,...c}),meter).errors.length>0);
});
test('Leap day, PV spill, custom terms, no inventory reset and equality at the tariff trigger',()=>{
 const rows=Array.from({length:29*96},(_,i)=>new Date(Date.UTC(2024,1,1,0,i*15)).toISOString().slice(0,16).replace('T',' ')+','+(i===0?'0,200':i===1?'200,0':'0,0')+',1,0,1');
 const leap=readFlow('time,load_kw,pv_kw,buy,sell,online\n'+rows.join('\n'));
 const {series,total}=replay(leap,params).actual;
 assert.equal(series[0].input,25);assert.equal(series[0].exported,25);
 close(series[1].output,20.25);close(total.soc,20);
 for(const bad of [{charge:0},{discharge:101},{capacity:0},{start:91},{min:92},{rate:-.2},{fixed:NaN}])
  assert.throws(()=>replay(data,{...params,...bad}));
});
