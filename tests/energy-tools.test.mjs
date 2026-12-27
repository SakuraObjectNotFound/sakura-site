import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calculate} from '../src/scripts/energy-math.js';
import {energyTools} from '../src/data/energy-tools.js';
import {readFileSync} from 'node:fs';

test('Nine calculators use paired lessons and reproduce their examples in both languages',()=>{
 const keys=Object.keys(JSON.parse(readFileSync('src/data/energy-figures.json','utf8')));
 const expected=['4 h','12 kWh','82%','4 / 7','400 s','29 °C','26','500','600'];
 assert.equal(energyTools.length,expected.length);
 for(const [i,tool] of energyTools.entries()){
  for(const ref of tool.lessons)assert.ok(keys.some(x=>x.startsWith('energy-'+ref+'-')),ref);
  for(const zh of [true,false]){
   const {heading,lines}=calculate(tool.id,tool.fields.map(x=>x[2]),zh);
   assert.ok(heading.includes(expected[i]),tool.id+heading);
   assert.ok(lines.length);
  }
 }
});
test('Reject malformed numbers, incomplete intervals and impossible physical inputs',()=>{
 for(const [key,...values] of [
  ['runtime','100','110','0','90','10','9','1'],['runtime','20','20','30','90','10','9','1'],
  ['integrate','10,20\n0,5'],['integrate','1,,2'],['integrate',''],['tariff','6,'],['cycle','10','5','0'],
  ['samples','3,4,5'],['samples','1,0,0'],['samples','4.5,3,2'],['backlog','-1','5','5','0'],
  ['demand','0','30','20,10'],['deviation','1,-1,150'],['tariff','1,x']
 ])assert.throws(()=>calculate(key,values),key);
});
test('Zero load, time weighting, reversal, stalled backlog and missing readings stay explicit',()=>{
 assert.match(calculate('runtime',['100','90','10','99','10','10','1']).heading,/unavailable/);
 assert.equal(calculate('runtime',['100','50','50','99','20','10','0']).heading,'0 h');
 assert.equal(calculate('integrate',['４５， ７２\n15,-4']).heading,'53 kWh');
 assert.ok(calculate('cycle',['1','2','1']).lines.at(-1).includes('exceeds'));
 assert.match(calculate('backlog',['1','2','30','30']).heading,/will not clear/);
 assert.match(calculate('backlog',['0','0','4','1']).heading,/No pending/);
 assert.equal(calculate('samples',['3,0,\n3,2,-10']).heading,'-10 °C');
 assert.equal(calculate('samples',['6,0']).heading,'No samples');
});
test('MQTT ordinary filters compare levels without trimming or collapsing empty strings',()=>{
 const hit=(filter,topics)=>calculate('topics',[filter,topics]).heading.split(' ')[0]*1;
 assert.equal(hit('demo/B/#','demo/B\ndemo/B/\ndemo/b\nDemo/B\ndemo/B/x'),3);
 assert.equal(hit('+/+','/\na/\n/b\n$SYS/x'),3);
 assert.equal(hit('#','$SYS/broker/a\nother'),1);
 assert.equal(hit('$SYS/#','$SYS/a'),1);
 assert.equal(hit('a ','a\na '),1);
 for(const pair of [['','a'],['#','a/#'],['+a','a'],['a/#/b','a'],['$share/g/a','a']])assert.throws(()=>calculate('topics',pair));
});
test('Keep signed prices, changed peaks and small amounts through the final sum',()=>{
 assert.equal(calculate('tariff',['10,-150\n5,100']).heading,'-1 yuan');
 assert.equal(calculate('deviation',['7,5,-60']).heading,'120 yuan');
 assert.equal(calculate('demand',['15','25','160,140\n150,150']).heading,'Savings 1000 yuan');
 assert.equal(calculate('demand',['15','25','10,20']).heading,'Savings -1000 yuan');
});
