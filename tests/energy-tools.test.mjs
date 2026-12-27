import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calculate} from '../src/scripts/energy-math.js';
import {energyTools} from '../src/data/energy-tools.js';
import {readFileSync} from 'node:fs';

test('Energy calculators use paired lessons and reproduce their examples in both languages',()=>{
 const keys=Object.keys(JSON.parse(readFileSync('src/data/energy-figures.json','utf8')));
 const expected=['4 h','12 kWh','82%','4 / 7','400 s','29 °C','26','500','600','7.5 kWh','8 kWh','26.5 °C','16.4','20%','33.6 → 33.9','702'];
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

test('Runtime accepts AC energy without applying a second efficiency or SOC cut',()=>{
 assert.equal(calculate('runtime',['7.6','','','','8.6','8','.6','ac']).heading,'0.883721 h');
 assert.match(calculate('runtime',['7.6','','','','8.6','9','.6','ac']).heading,/unavailable/);
 assert.equal(calculate('runtime',['0','','','','25','4','1','ac']).heading,'0 h');
});
test('Separate meter registers, physical limits and shortfalls in unequal windows',()=>{
 assert.equal(calculate('meters',['412.5,419.5,1\n3,9.5,1']).heading,'13.5 kWh');
 assert.equal(calculate('meters',['230\t235.5\t1\n2,7,1']).heading,'10.5 kWh');
 assert.throws(()=>calculate('meters',['8,4,1']));
 assert.throws(()=>calculate('meters',['2,3,0']));
 for(const s of ['30,4,7','30,2,.2','150,1,2'])assert.throws(()=>calculate('delivery',['1','6','.5',s]));
 const output=calculate('delivery',['12.7','8.8','.8','15,6,6.8\n30,10,8.8\n15,4,4.8\n30,8,8.8']);
 assert.equal(output.heading,'Delivered 10.5 kWh');
 assert.match(output.lines[0],/Scheduled 11.5.*Short 1 kWh/);
 assert.match(output.lines[2],/Remaining 1 kWh/);
 const shifted=calculate('delivery',['12.7','8.8','.8','15,6,6.8\n30,8,8.8\n15,8,8.8\n30,8,8.8']);
 assert.match(shifted.lines[2],/Remaining 0 kWh.*8.8 kW/);
});
test('Retries, late arrivals, whole-key conflicts, withheld samples and exclusive stop',()=>{
 const raw='08:00,21,4\n08:02,23,7\n08:00,21,4\n08:03,24,6\n08:02,23,8\n08:04,25,9\n08:01,22,5';
 const a=calculate('events',['08:00','08:04',raw,'21,22,23,24,26']);
 assert.equal(a.heading,'3 usable · 5 °C');
 assert.match(a.lines.join(' '),/21, 22, 24.*retries 1.*23.*25.*absent from this batch 26.*hold 23/);
 assert.equal(calculate('events',['08:00','08:05',raw]).heading,'4 usable · 6 °C');
 assert.equal(calculate('events',['08:00','08:05',raw.replace('08:02,23,7\n','')]).heading,'5 usable · 6.4 °C');
 assert.equal(calculate('events',['23:59','24:00','23:59:59,35,-3']).heading,'1 usable · -3 °C');
 assert.equal(calculate('events',['10:00','10:01','10:00,1,4\n10:01,1,4']).heading,'0 usable · No mean');
 for(const invalid of [['09:03','09:02',raw],['10:66','11:00',raw],['09:00','10:00','10:00.5,3,24'],['01:00','06:00',raw,'2,2']])
   assert.throws(()=>calculate('events',invalid));
});
test('Adjacent meter corrections alter both rows and preserve total energy when the ends are fixed',()=>{
 const a=calculate('correction',['800','0.4','40,600,850,850\n60,150,900,905\n50,-100,945,945']);
 assert.equal(a.heading,'Revised 66.25 yuan');
 assert.match(a.lines[0],/65 yuan.*1.25 yuan/);
 const b=calculate('correction',['600','.50','20,450,620,620\n28,-200,650,646\n26,700,674,676\n30,300,704,704']);
 assert.equal(b.heading,'Revised 54.6 yuan');
 assert.match(b.lines.join(' '),/50.2 yuan.*4.4 yuan.*104 → 104/);
 assert.equal(b.lines.filter(s=>s.startsWith('◆')).length,3);
 assert.throws(()=>calculate('correction',['300','.4','10,50,310,311\n20,30,332,303']));
});
