import {test} from 'node:test';
import assert from 'node:assert/strict';
import {tools} from '../src/toolkit/daily.mjs';
const byId = id=>tools(false).find(t=>t.id===id);
function run(id,patch){const app=byId(id);return app.run({...app.sample,...patch})}

test('daily tools run their examples in both languages',async()=>{
  for(const zh of [true,false]){
    const all=tools(zh);
    assert.equal(new Set(all.map(t=>t.id)).size,12);
    for(const t of all){
      const r=await t.run(t.sample);
      assert.ok(r.table?.rows.length||r.text,t.id);
    }
  }
});
test('date ranges, repeated hours, missing hours and overnight shifts',()=>{
  assert.equal(run('date-span',{start:'2024-02-29',end:'2024-03-01',inclusive:true}).table.rows[0][1],2);
  assert.throws(()=>run('date-span',{start:'2025-02-29'}));
  const zone='America/New_York';
  assert.throws(()=>run('time-zones',{zone,when:'2025-03-09T02:15'}));
  assert.equal(run('time-zones',{zone,when:'2025-11-02T01:15'}).table.headers.length,3);
  assert.equal(run('work-hours',{lines:'23:00 02:00 25'}).table.rows[0][3],155);
  assert.throws(()=>run('work-hours',{lines:'16:00 17:00 65'}));
});
test('calendar exports UTC and escapes user text',async()=>{
  const r=run('calendar-event',{name:'Book,club\nBEGIN:EVENT',place:'图'.repeat(60)});
  const content=await r.files[0].blob.text();
  assert.match(content,/DTSTART:20270306T060000Z/);
  assert.ok(content.includes('Book\\,club\\nBEGIN:EVENT'));
  for(const row of content.split('\r\n'))assert.ok(Buffer.byteLength(row)<=75);
});
test('calculator precedence, malformed input, zero divisor and percentages',()=>{
  const expr=lines=>run('calculator',{lines}).table.rows[0][1];
  assert.equal(expr('2^3^2'),512);
  assert.equal(expr('-2^2 + 4 × (3 - 1)'),4);
  assert.equal(expr('0.1+0.2'),.3);
  for(const s of ['1 2','10/0','2**2','2(3)','x','((1','1e399'])assert.throws(()=>expr(s));
  assert.equal(run('percentage',{}).text,'25%');
  assert.throws(()=>run('percentage',{mode:'share',b:0}));
});
test('units, median, aspect ratio and transfers',()=>{
  assert.equal(run('units',{amount:32,unit:'°F'}).table.rows[0][1],0);
  assert.equal(run('units',{amount:1,unit:'GiB'}).table.rows.find(r=>r[0]==='MiB')[1],1024);
  assert.equal(run('statistics',{lines:'1 2 3 4'}).table.rows[5][1],2.5);
  assert.equal(run('image-size',{}).table.rows[0][1],'1280 × 720');
  assert.equal(run('transfer-time',{}).text,'0 h 3 min 20 s');
});
test('settlement handles spare cents and random grouping preserves the roster',()=>{
  const r=run('split-bill',{lines:'Lee 1.00\nChris 0\nKai 0'});
  assert.deepEqual(r.table.rows.map(row=>row[2]),['0.34','0.33','0.33']);
  assert.throws(()=>run('split-bill',{lines:'Lee 1\nLee 2'}));
  const teams=run('random-teams',{lines:'A\nB\nC\nD\nE'});
  assert.deepEqual(teams.table.rows.map(row=>row[1]),[3,2]);
  assert.equal(new Set(teams.table.rows.flatMap(row=>row[2].split(', '))).size,5);
});
