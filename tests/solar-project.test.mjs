import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {groups} from '../src/data/solar-assignment.js';
import {evaluate,targets} from '../src/scripts/solar-grade.js';
import {readFlow} from '../src/scripts/solar-csv.js';
import {cabinets,terms,replay} from '../src/scripts/solar-month.js';
test('Jiangwan form covers selection, operation, settlement and threshold transfer',()=>{
 const fields=groups.flatMap(g=>g.items);
 assert.equal(new Set(fields.map(f=>f[0])).size,32);
 assert.deepEqual(fields.map(f=>f[0]).sort(),Object.keys(targets).sort());
 for(const [k,cn,en,,options] of fields){
   assert.ok(cn&&en);
   assert.equal(evaluate(k,''),'empty');
   assert.equal(evaluate(k,String(targets[k])),'ok');
   if(options)assert.ok(options.some(o=>o[0]===targets[k]));
 }
 assert.equal(evaluate('net','2525.82'),'ok');
 assert.equal(evaluate('net','2525.83'),'miss');
 assert.equal(evaluate('count','2975.999'),'miss');
 assert.equal(evaluate('time','１８：１５'),'ok');
 const data=readFlow(readFileSync('src/data/solar/aug-complete.csv','utf8'));
 const model=replay(data,{...terms,...cabinets[2]});
 const alternate=replay(data,{...terms,...cabinets[2],trigger:1.32});
 const shift=alternate.actual.days[11].soc;
 assert.equal(evaluate('shift',String(shift.toFixed(2))),'ok');
 assert.ok(shift>20&&shift<90);
 assert.equal(model.actual.series.filter(r=>r.time===model.actual.total.at&&!r.active&&r.dc>48).length,1);
 assert.equal(evaluate('net',String(model.actual.total.net)),'ok');
 assert.equal(evaluate('upNet',String(model.up.total.net)),'ok');
 assert.equal(targets.demandDelta,model.actual.total.demand-model.up.total.demand);
});
test('Three checkable independent exercises accompany the new articles',()=>{
 const quiz=JSON.parse(readFileSync('src/data/solar-checks.json','utf8'));
 const frames=JSON.parse(readFileSync('src/data/energy-figures.json','utf8'));
 for(const [i,n] of [3,3,59.8].entries()){
   const k='solar-0'+(i+1),q=quiz[k];
   assert.equal(q.answer,n);
   for(const pair of [q.ask,q.hint,q.unit,q.why])assert.ok(pair.length===2&&pair.every(Boolean));
   const ids=Object.keys(frames).filter(id=>id.startsWith('energy-'+k+'-'));
   assert.equal(ids.length,1);
   assert.ok(frames[ids[0]].length===3&&frames[ids[0]].every(f=>f.length===4&&f.every(Boolean)));
 }
});
