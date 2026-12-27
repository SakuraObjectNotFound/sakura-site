import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {decimal} from '../src/scripts/energy-answer.js';
const file=name=>JSON.parse(readFileSync('src/data/energy-'+name+'.json','utf8'));
const questions=file('checks'),figures=file('figures');
const answers={
 storage:[1+(1800-600)/400,3*2*5*12*3.2*50/1000,320*.95-290,75-6*.4/120*100,2,(60*20+42*10)/30/120,(96+27)/150*100,(80-8)*.75-4*.25,0,Math.min(60*.9,80*.6,100*.65)/16,1,400/320,(5-1.5-.5)*60,8-1-5,6*3/.75/8,(6*20+18*50+6*30)/60,6*2+7*3],
 cloud:[2,3,90-65,4,20-9,40*1.5+12,4*3,1,3600/(54-24),22,3,6+2,9+6-13,(24*3+32*5)/8,1,30*2*2+8*.5,0],
 market:[(4260-3610)*480/1000,510-260,58-36-7,450-1.5*200,13*410,63-35,7*300+(-2)*(-60),3+5+3,6*.75*24,9*390-12*240,Math.min(70+45+10,70+30+20),((88+92+90)/3-72)/2,Math.min(80,90-18,76)*7,6*360+500+4*(310-340),(7+6.5)*200,(8*250+32*750)/1000,(160-150)*4*25]
};
test('Energy routes have paired primers, 17 fresh questions and final projects',()=>{
 assert.equal(Object.keys(questions).length,51);
 for(const [track,expected] of Object.entries(answers)){
  for(const part of ['basics',...expected.map((_,i)=>String(i+1).padStart(2,'0')),'workshop']){
   const id=track+'-'+part;
   const hits=Object.keys(figures).filter(k=>k.startsWith('energy-'+id+'-'));
   assert.equal(hits.length,1,id);
   for(const locale of ['blog','blog-zh'])assert.ok(readdirSync('src/content/'+locale).includes(hits[0]+'.md'));
   if(!Number(part))continue;
   const q=questions[id];
   for(const pair of [q.ask,q.hint,q.why,...(q.choices??[q.unit])]){
    assert.equal(pair.length,2,id);
    assert.ok(pair.every(s=>s.trim()),id);
   }
   assert.ok(Math.abs(q.answer-expected[Number(part)-1])<1e-8,id);
   if(q.choices)assert.ok(q.choices[q.answer]);
  }
 }
});
test('Decimal answers accept full-width input and reject empty, unit or expression strings',()=>{
 for(const s of ['','  ','1e3','0x10','4h','4/1','2,1','Infinity','--6'])assert.equal(decimal(s),null);
 assert.equal(decimal('−０．５'),-.5);
 assert.equal(decimal(' .45 '),.45);
});
