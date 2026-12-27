import {dispatch,month} from './station-math.js';
import {analyzeEvents} from './energy-project-math.js';
import {decimal} from './energy-answer.js';
import {clock} from '../data/station-cases.js';

// Derive the checks from the worksheet, including both revised meter intervals.
export function targets(s){
 const release=s.load.slice(2).map(x=>Math.max(0,x-s.target));
 const delivered=(release[0]+release[1])/4;
 const swing=delivered*100/s.outEff;
 const refill=swing*100/s.inEff;
 const powers=[refill*2,refill*2,...release.map(n=>-n)];
 const results=s.choices.map(([limit,capacity])=>dispatch({limit,capacity,charge:s.inEff,discharge:s.outEff,
   min:s.low,max:s.high,start:s.low,ceiling:s.target},s.load.map((v,i)=>[15,v,powers[i]])));
 const index=results.findIndex(r=>r.details.every(d=>!d.flags.length));
 const {details}=results[index];
 const {accepted,conflicts,repeats,mean}=analyzeEvents(s.log,0,4);
 const latest=accepted.at(-1);
 const age=s.review-latest.time;
 const diff=([a,b,c])=>[b-a,c-b];
 const meter=m=>[...diff(s.night),...diff(m)];
 const orig=meter(s.peak),now=meter([s.peak[0],s.revision,s.peak[2]]);
 const cost=kwh=>kwh.reduce((fee,q,i)=>fee+q*s.prices[i],0);
 const before=cost(s.load.map(p=>p/4)),after=cost(now);
 const bill=other=>month(s.days,before,after,Math.max(...s.load),Math.max(...now)*4,other,s.rate,delivered,s.unitCost,s.fixed);
 const current=bill(s.otherPeak);
 return {pick:'ABC'[index],delivered,swing,refill,powers,grid:details.map(d=>d.grid),dc:details.map(d=>d.dc),soc:details.map(d=>d.soc),
   topic:s.topic,start:clock(s.utc+8,s.log[0][0]),ids:accepted.map(e=>e.id),repeats,conflicts,tail:s.log.at(-1)[1],latest:latest.id,mean,age,
   status:age>s.threshold?'stale':'fresh',evidence:'meter',
   original:orig,corrected:now,peaks:[Math.max(...orig)*4,Math.max(...now)*4],fees:[before,cost(orig),after],saving:before-after,
   demand:[current.old,current.revised],variable:current.cost,net:current.net,alternate:bill(s.alternate).net,investment:'unknown'};
}
export function checkField(raw,goal){
 if(typeof raw!=='string'||!raw.trim())return 'empty';
 if(typeof goal==='string')return raw.trim()===goal?'ok':'miss';
 const expected=Array.isArray(goal)?goal:[goal];
 const numbers=raw.normalize('NFKC').trim().split(/(?:\s*[,、;]\s*|\s+)/).map(decimal);
 if(numbers.length!==expected.length||numbers.some(n=>n===null))return 'format';
 return numbers.every((v,i)=>Math.abs(v-expected[i])<1e-6)?'ok':'miss';
}
