import assert from 'node:assert/strict';
import test from 'node:test';
import {checkedJSON} from '../src/toolkit/json-values.mjs';
import {tools} from '../src/toolkit/developer.mjs';

const en=(_cn,text)=>text;
const compare=s=>checkedJSON(s,en,true);
test('duplicate locations are local to a single object and decode escapes',()=>{
  assert.throws(()=>compare('{"amt":105,\n  "\\u0061mt":150}'),/Line 2, column 3 .*Duplicate key "amt"/);
  assert.deepEqual(checkedJSON('[{"amt":1},{"amt":2}]',en),[{amt:1},{amt:2}]);
  assert.throws(()=>checkedJSON('{"n":1e-400}',en),/Line 1, column 6 .*precision/);
});
test('sorted objects keep decimal values exact and preserve array and string semantics',()=>{
  assert.equal(compare('{"b":1e2,"a":[1.0,-0]}'),compare('{"a":[1,0],"b":100}'));
  for(const [a,b] of [['1e-400','0'],['1e400','1e401'],['"1"','1'],['0.1234567890123456789','0.12345678901234568'],['9007199254740993','9007199254740992'],['[1,2]','[2,1]']])
    assert.notEqual(compare(a),compare(b));
  assert.equal(compare('{"x":1e-400}'),compare('{"x":0.1e-399}'));
  assert.throws(()=>compare('1e99999999999999'),/Exponent/);
});
test('JSON extraction and both YAML directions stop instead of rounding',async()=>{
  const kit=tools(false);
  const run=(id,fields)=>kit.find(t=>t.id===id).run(fields);
  for(const n of ['0.1234567890123456789','1e-400']){
    const source='{"n":'+n+'}';
    await assert.rejects(run('json-pointer',{source,pointer:'/n'}),/precision/);
    await assert.rejects(run('yaml-json',{source,direction:'yaml'}),/precision/);
    await assert.rejects(run('yaml-json',{source:'n: '+n,direction:'json'}),/precision/);
  }
});
