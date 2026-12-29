import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const format=runInNewContext(readFileSync(new URL('../public/tool/assets/json-source.js',import.meta.url),'utf8')+'\nformatJSONSource');

test('formatting and sorting retain JSON source tokens',()=>{
  const raw=String.raw`{"z":[9007199254740993,1e400,-0,0.0003100,1.2E+004,null,false,true,{},[]],"a":{"y":"he said \"a,b\"","b":"\\","x":"\u0041"}}`;
  const {text,warning}=format(raw,4,false,true);
  assert.equal(warning,'');
  assert.equal(format(text,0,false,false).text,raw);
  const sorted=format(text,2,true,true).text;
  assert.match(sorted,/^\{\n  "a": \{\n    "b"/);
  assert.match(sorted,/9007199254740993,\n    1e400/);
  assert.equal(format('  -0  ',0,false,false).text,'-0');
  assert.equal(format(' [] ',2,true,false).text,'[]');
});

test('duplicate names are scoped by object and compared after decoding',()=>{
  const raw='[{"a":1,\n"\\u0061":2}]';
  for(const zh of [true,false]){
    assert.match(format(raw,2,false,zh).warning,zh?/第 2 行第 1 列/:/line 2, column 1/);
    assert.equal(format(raw,0,false,zh).text,raw.replace('\n',''));
    assert.throws(()=>format(raw,2,true,zh),zh?/停止排序/:/Sorting cancelled/);
    assert.equal(format('[{"a":1},{"a":1}]',2,true,zh).warning,'');
  }
  assert.throws(()=>format('{"broken":}',2,false,false));
});
