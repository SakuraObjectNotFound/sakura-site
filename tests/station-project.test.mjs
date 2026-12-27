import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {sites,steps} from '../src/data/station-cases.js';
import {worksheet} from '../src/data/station-fields.js';
import {checkField,targets} from '../src/scripts/station-grade.js';

test('Both localized worksheets cover every check and no missing data passes',()=>{
 for(const s of sites){
   const a=targets(s);
   for(const lang of [true,false]){
     const form=worksheet(s,lang);
     assert.equal(form.length,steps.length);
     const all=form.flatMap(row=>row.fields);
     assert.deepEqual(all.map(f=>f.key).sort(),Object.keys(a).sort());
     for(const field of all){
       const expected=a[field.key];
       assert.equal(checkField('',expected),'empty');
       assert.equal(checkField(String(expected),expected),'ok');
       if(field.options)assert.ok(field.options.some(([k])=>k===expected));
       if(Array.isArray(expected))assert.equal(field.count,expected.length);
     }
   }
 }
 assert.equal(checkField('１，２、３ -４',[1,2,3,-4]),'ok');
 assert.equal(checkField('1.2e2',120),'format');
 assert.equal(checkField('1,2,3,4,',[1,2,3,4]),'format');
 assert.equal(checkField('cold/+/pcs/power',sites[0].topic),'miss');
});
test('Outside peak, time-of-use and exact age boundary transfer across sites',()=>{
 const [cold,mill]=sites.map(targets);
 assert.equal(cold.pick,'C');
 assert.equal(cold.status,'stale');
 assert.equal(checkField('2527.20',cold.net),'ok');
 assert.equal(checkField('427.20',cold.alternate),'ok');
 assert.equal(mill.pick,'A');
 assert.deepEqual(mill.powers,[75,75,-63,-45]);
 assert.deepEqual(mill.dc,[25,40,22.5,10]);
 assert.deepEqual(mill.soc,[50,80,45,20]);
 assert.deepEqual(mill.ids,[401,403,404]);
 assert.equal(mill.start,'18:01');
 assert.equal(mill.age,5);
 assert.equal(mill.status,'fresh');
 assert.deepEqual(mill.peaks,[412,400]);
 assert.equal(checkField('313.075,296.8,297.7',mill.fees),'ok');
 assert.equal(checkField('1732.2',mill.net),'ok');
 assert.equal(checkField('94.2',mill.alternate),'ok');
});
test('Six illustrated lessons include fresh bilingual checks',()=>{
 const q=JSON.parse(readFileSync('src/data/station-checks.json'));
 const keys=Object.keys(JSON.parse(readFileSync('src/data/energy-figures.json')));
 for(const [j,n] of [55.2,37.5,106,7,1.6,205].entries()){
   const id='station-0'+(j+1);
   assert.equal(keys.filter(k=>k.startsWith('energy-'+id+'-')).length,1);
   assert.equal(q[id].answer,n);
   for(const key of ['ask','hint','why','unit'])assert.ok(q[id][key].length===2&&q[id][key].every(s=>s.trim()));
 }
});
