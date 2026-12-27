import test from 'node:test';
import assert from 'node:assert/strict';
import {projects} from '../src/data/energy-projects.js';
import {energyTools} from '../src/data/energy-tools.js';
import {grade,mismatchPositions,checkEntry,targets} from '../src/scripts/energy-project-grade.js';
import {calculate,topicMatches} from '../src/scripts/energy-math.js';
import {readingBill,analyzeEvents} from '../src/scripts/energy-project-math.js';
test('Six bilingual worksheets keep grading, labels, choices and links aligned',()=>{
 assert.deepEqual(Object.keys(targets),projects.map(p=>p.id));
 assert.equal(projects.length,6);
 for(const p of projects){
  const localized=[p.title,p.intro,...p.facts];
  assert.ok(p.tools.every(id=>energyTools.some(t=>t.id===id)));
  for(const tab of p.tables)for(const lang of tab.head)assert.ok(tab.rows.every(row=>row.length===lang.length));
  const answers=targets[p.id];
  assert.equal(answers.length,p.groups.length);
  const entries=[];
  p.groups.forEach((g,i)=>{
   localized.push(g.hint,g.name);
   assert.equal(g.fields.length,answers[i].length);
   g.fields.forEach((f,j)=>{
    const value=answers[i][j];
    assert.equal(Array.isArray(value),f.unit.endsWith('[]'));
    localized.push(f.name);
    if(f.options){localized.push(...f.options);assert.ok(f.options[value])}
    entries.push(String(value));
   });
  });
  assert.ok(localized.every(a=>a.length===2&&a.every(x=>x.trim())));
  assert.ok(grade(p.id,entries).every(x=>x==='ok'));
  assert.ok(grade(p.id,[]).every(x=>x==='blank'));
 }
});
test('Ordered readings, fullwidth digits, currency and units',()=>{
 assert.equal(checkEntry(' ７１，７２、７３ ',[71,72,73]),'ok');
 assert.equal(checkEntry(' 1 2.50 3 ',[1,2.5,3]),'ok');
 assert.equal(checkEntry('0.50',.5),'ok');
 assert.equal(checkEntry('71 73 72',[71,72,73]),'review');
 assert.deepEqual(mismatchPositions('cloud',4,'71 73 72'),[2,3]);
 assert.deepEqual(mismatchPositions('market-next',0,'20 30 20 30'),[3]);
 assert.equal(checkEntry('1,2',[1,2,3]),'length');
 assert.equal(checkEntry('1,,3',[1,2,3]),'format');
 for(const v of ['0x10','',null,' ',undefined,'7元','1e2'])assert.notEqual(checkEntry(v,0),'ok');
});
test('Recompute both customer ledgers from the cumulative source rows',()=>{
 for(const [id,start,price,updates] of [['market',800,.4,[850,905,945]],['market-next',600,.5,[620,646,676,704]]]){
   const tabs=projects.find(p=>p.id===id).tables;
   const table=tabs[0].rows.map(([,base,dev,n],j)=>[base,dev,n,updates[j]]);
   const bill=readingBill(start,price,table);
   for(const [i,version] of ['before','after'].entries()){
     const charges=bill.rows.map(row=>row[version]);
     const round=n=>Number(n.toFixed(2));
     assert.deepEqual(targets[id][i],[charges.map(x=>x.usage),charges.map(x=>round(x.cost)),bill.totals[i],round(bill.fees[i])]);
   }
 }
});
test('Recover both sensor windows from raw rows before external confirmation',()=>{
 for(const id of ['cloud','cloud-next']){
   const rows=projects.find(p=>p.id===id).tables[0].rows.map(row=>{
     const [time,seq,v]=row.slice(-3);
     return [Number(time.slice(-2)),seq,v];
   });
   for(let j=1;j<=2;j++){
    const stop=(id==='cloud'?2:3)+j;
    const data=analyzeEvents(rows,0,stop);
    assert.deepEqual(targets[id][j],[stop,data.accepted.map(v=>v.id),data.total,data.mean]);
   }
 }
 assert.ok(topicMatches('rink/K/return/temp','rink/K/return/temp'));
 assert.ok(!topicMatches('rink/K/return/temp','rink/L/return/temp'));
});
test('Both delivery worksheets reconcile schedule, gross output and two physical meters',()=>{
 for(const [id,start,limit,aux,meterInput] of [['storage','15.2','8.6','.6','412.5,419.5,1\n3,9.5,1'],['storage-next','12.7','8.8','.8','230,235.5,1\n2,7,1']]){
   const [plan,log]=projects.find(p=>p.id===id).tables;
   const powers=new Map(log.rows.map(([_,at,p])=>[at,p]));
   const raw=plan.rows.map(row=>{
     const [at,duration,requested]=row.slice(-3);
     return [duration,requested,powers.get(at)].join(',');
   }).join('\n');
   const output=calculate('delivery',[start,limit,aux,raw]);
   assert.equal(output.heading,'Delivered '+targets[id][1][2]+' kWh');
   assert.equal(calculate('meters',[meterInput]).heading,targets[id][1][2]+' kWh');
   assert.ok(output.lines[0].includes('Scheduled '+targets[id][0][1]+' kWh'));
   assert.ok(output.lines[1].includes('AC output '+targets[id][0][2]+' kWh'));
 }
});
