import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calculate} from '../src/scripts/energy-math.js';
import {dispatch} from '../src/scripts/station-math.js';
test('Dual efficiency, all AC limits and DC state at each boundary',()=>{
 const data=[[15,350,100],[15,300,100],[15,540,-90],[15,522,-72]];
 const opts={capacity:80,limit:100,start:10,min:10,max:90,charge:90,discharge:90,ceiling:450};
 const a=dispatch(opts,data);
 assert.equal(a.delta,0);
 assert.deepEqual([a.fill,a.sent],[50,40.5]);
 assert.deepEqual(a.details.map(x=>[x.grid,x.dc,x.soc,x.flags]),[[450,30.5,38.125,[]],[400,53,66.25,[]],[450,28,35,[]],[450,8,10,[]]]);
 const b=dispatch({...opts,limit:80,capacity:50},data.concat([[30,15,-90],[15,451,0]]));
 assert.deepEqual(b.details.map(x=>x.flags),[['power'],['power','soc'],['power'],[],['power','export','soc'],['grid','soc']]);
 assert.throws(()=>calculate('dispatch',['80','100','10','12','90','90','90','450','15,350,100']));
 assert.throws(()=>calculate('dispatch',['80','100','10','10','90','101','90','450','15,350,100']));
});
test('Use arrival order only for the tail, age latest usable sample, exclude all conflicts',()=>{
 const audit=(raw,at)=>calculate('events',['09:00','09:04',raw,'','kW',at,'5']);
 const data='09:00,101,90\n09:02,103,88\n09:00,101,90\n09:03,104,90\n09:02,103,90\n09:01,102,90';
 const r=audit(data,'09:10');
 assert.equal(r.heading,'3 usable · 90 kW');
 assert.match(r.lines.join(' '),/Last arrival 102.*#104.*7 min · Stale/);
 assert.match(audit(data,'09:08').lines.join(' '),/5 min · Fresh/);
 assert.match(audit(data+'\n09:05,105,70','09:10').lines.join(' '),/#105.*5 min · Fresh/);
 assert.match(audit('09:03,104,9\n09:03,104,1','09:10').lines.join(' '),/No usable/);
 assert.throws(()=>audit(data,'09:00'));
});
test('Disjoint scaled meter windows change peak even when total KWh and price do not change',()=>{
 const a=calculate('tou-meter',['15','12000,12112.5,12000,12112.5,0.3\n12112.5,12212.5,12112.5,12212.5,0.3\n18000,18115,18000,18112.5,1.2\n18115,18225,18112.5,18225,1.2']);
 assert.match(a.heading,/333.75 → 333.75/);
 assert.match(a.lines.join(' '),/460 → 450 kW.*437.5 → 437.5 kWh/);
 assert.throws(()=>calculate('tou-meter',['15','10,11,8,7,1']));
});
test('Monthly demand billed once, outside peak and negative outcomes',()=>{
 const data=['20','367.35','333.75','540','450','470','555','30','40.5','0.08','180'];
 const r=calculate('monthly',data);
 assert.equal(r.heading,'Monthly savings 2527.2 yuan');
 assert.match(r.lines.join(' '),/16200 → 14100.*427.2 yuan/);
 data[10]='5000';
 assert.match(calculate('monthly',data,true).heading,/-2292.8/);
 for(const day of ['0','2.5','32'])assert.throws(()=>calculate('monthly',[day,...data.slice(1)]));
});
