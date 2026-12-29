import test from 'node:test';
import assert from 'node:assert/strict';
import {mergeWorksheet} from '../src/scripts/solar-draft.js';
import {energySearch} from '../src/scripts/energy-search.js';

test('legacy solar worksheet merges unrelated edits without changing the filed plan',()=>{
 const base={entries:{supply:'135',swing:''}};
 const other={revision:2,entries:{supply:'134',swing:''},plan:{supply:'135'}};
 const merged=mergeWorksheet(base,{supply:'135',swing:'150'},other);
 assert.deepEqual(merged.entries,{supply:'134',swing:'150'});
 assert.deepEqual(merged.conflicts,[]);
 assert.equal(other.plan.supply,'135');
 assert.equal(other.entries.swing,'');
});

test('overlapping edits preserve both values for review and accept only the chosen conflicts',()=>{
 const base={entries:{supply:'135',swing:'150',cause:'limit'}};
 const local={supply:'134',swing:'151',cause:'limit'};
 const other={entries:{supply:'133',swing:'150',cause:'offline'}};
 assert.deepEqual(mergeWorksheet(base,local,other).conflicts,[{key:'supply',local:'134',remote:'133'}]);
 assert.deepEqual(mergeWorksheet(base,local,other,'local').entries,{...local,cause:'offline'});
 assert.deepEqual(mergeWorksheet(base,local,other,'remote').entries,{...other.entries,swing:'151'});
 assert.deepEqual(mergeWorksheet(base,{...local,supply:'133'},other).conflicts,[]);
});

test('a stale tab cannot silently resurrect a cleared worksheet',()=>{
 const base={revision:4,entries:{supply:'135',swing:'150'}};
 const local={supply:'134',swing:'150'};
 assert.equal(mergeWorksheet(base,local,null).conflicts.length,2);
 assert.deepEqual(mergeWorksheet(base,local,null,'remote').entries,{supply:'',swing:''});
 assert.deepEqual(mergeWorksheet(null,local,null).conflicts,[]);
 assert.deepEqual(mergeWorksheet(null,local,{entries:{supply:'130'}}).conflicts,[{key:'supply',local:'134',remote:'130'}]);
});

test('EMS excludes the suffix of systems and supports Chinese aliases',()=>{
 for(const term of ['EMS','ems','能量管理系统','energy management system']){
  const score=energySearch(term);
  assert.equal(score('Meter','BMS','kWh','Storage systems'),-1);
  assert.equal(score('OEMs','a','s','c'),-1);
  assert.ok(score('功率','BMS','比较 EMS、BMS 和 PCS','储能设备')>0);
  assert.ok(score('EMS','kW','power','systems')>score('Power','EMS','power','systems'));
 }
});

test('energy filter keeps multiple words, symbols, and original order on reset',()=>{
 assert.ok(energySearch('电池管理系统 PCS')('BMS','功率','比较 PCS、BMS','设备')>0);
 assert.equal(energySearch('PCS BMS')('BMS','功率','EMS','设备'),-1);
 assert.equal(energySearch('(*')('Power','','',''),-1);
 assert.equal(energySearch('  ')('Power','','',''),0);
 assert.ok(energySearch('需量')('High demand','','','')>0);
 assert.ok(energySearch('demand')('需量电费','','','')>0);
 assert.ok(energySearch('光伏')('PV','','','')>0);
});
