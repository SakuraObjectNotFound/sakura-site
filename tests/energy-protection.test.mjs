import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {mergeEdits} from '../src/scripts/energy-worksheet.js';
import {createSession} from '../src/scripts/solar-session.js';
import {cabinets,terms} from '../src/scripts/solar-month.js';

test('Independent edits preserve original submissions and only invalidate touched groups',()=>{
 const saved={v:['120','150'],first:{original:true},steps:[0,1]};
 const {record,conflicts}=mergeEdits(saved,[[1,{from:'150',value:'160',epoch:0}]],[0,1]);
 assert.deepEqual(conflicts,[]);
 assert.deepEqual(record,{...saved,v:['120','160'],steps:[0]});
 assert.equal(saved.v[1],'150');
});
test('An active input cannot splice a remote digit into a local number',()=>{
 const saved={v:['8'],steps:[]};
 const {record,conflicts}=mergeEdits(saved,[[0,{from:'1',value:'12',epoch:0}]],[0]);
 assert.deepEqual(conflicts,[{index:0,local:'12',remote:'8'}]);
 assert.equal(record.v[0],'8');
});
test('Edits started before a clear cannot silently repopulate the new draft',()=>{
 const saved={v:[''],steps:[],epoch:1};
 const {record,conflicts}=mergeEdits(saved,[[0,{from:'',value:'106',epoch:0}]],[0]);
 assert.deepEqual(record,saved);
 assert.equal(conflicts.length,1);
});
test('Invalid replacement retains the checked ledger and its actual cabinet settings',()=>{
 const csv=file=>readFileSync('src/data/solar/aug-'+file+'.csv','utf8');
 const run=createSession();
 run({action:'flow',source:csv('complete')});
 run({action:'dispatch',params:{...terms,...cabinets[2]}});
 run({action:'meter',source:csv('meter')});
 const ledger=()=>new TextDecoder().decode(run({action:'ledger',unit:'C',includeMeter:true}));
 const original=ledger();
 assert.throws(()=>run({action:'flow',source:csv('meter')}));
 assert.equal(ledger(),original);
 const rows=original.trim().split(/\r?\n/);
 assert.equal(rows.length,2977);
 assert.match(rows[0],/meter_import_kwh.*unit,power_kw,capacity_kwh$/);
 assert.ok(rows.slice(1).every(row=>row.endsWith(',C,100,240')));
});
