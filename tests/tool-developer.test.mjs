import test from 'node:test';
import assert from 'node:assert/strict';
import {transformSync} from 'esbuild';
import {tools} from '../src/toolkit/developer.mjs';

const en = tools(false);
const zh = tools(true);
const run = (id, values, group = en) => group.find(tool=>tool.id === id).run(values);

test('developer tools share bilingual input contracts and runnable examples', async ()=>{
  assert.equal(en.length,12);
  assert.equal(new Set(en.map(tool=>tool.id)).size,12);
  for (const [i,tool] of en.entries()) {
    const translated = zh[i];
    assert.equal(tool.id, translated.id);
    assert.notEqual(tool.title, translated.title);
    assert.deepEqual(tool.fields.map(f=>f.key), translated.fields.map(f=>f.key));
    assert.equal(new Set(tool.fields.map(f=>f.key)).size,tool.fields.length);
    if (tool.id==='xml-json') continue; // Exercised with a real browser DOMParser.
    for (const example of [tool,translated]) {
      const output = await example.run(example.sample);
      assert.ok(output.name && output.text,tool.id);
      assert.ok(output.text.length < 800_000);
      for (const color of output.colors || []) assert.match(color,/^#[A-F0-9]{6}$/);
    }
  }
});

test('YAML conversions preserve scalar types and refuse aliases, duplicate keys and ambiguous documents', async ()=>{
  const obj = {items:[0,1.5,false,null,'true','2026-01-01','007'], title:'茶'};
  const yaml = await run('yaml-json',{source:JSON.stringify(obj),direction:'yaml'});
  const back = await run('yaml-json',{source:yaml.text});
  assert.deepEqual(JSON.parse(back.text),obj);
  for (const source of ['# comment','a: 1\na: 2','x: &x [*x]','x: &v 1\ny: *v','---\na: 1\n---\nb: 2',
    'when: .inf','when: .NaN','a: !other value','data: 9007199254740993']) {
    await assert.rejects(run('yaml-json',{source}));
  }
  const pollution = await run('yaml-json',{source:'__proto__:\n  newFlag: 7'});
  assert.equal(JSON.parse(pollution.text).__proto__.newFlag,7);
  assert.equal({}.newFlag,undefined);
});

test('JSON Pointer distinguishes escaped keys, empty names, nulls and missing fields', async ()=>{
  const source = '{"a/b":{"~key":[false,null,0]},"":"ok","~1":3,"x y":4}';
  for (const [pointer,value] of [['/a~1b/~0key/0','false'],['/a~1b/~0key/1','null'],
    ['/a~1b/~0key/2','0'],['/','"ok"'],['/~01','3'],['#/x%20y','4']]) {
    assert.equal((await run('json-pointer',{source,pointer})).text,value);
  }
  assert.deepEqual(JSON.parse((await run('json-pointer',{source,pointer:''})).text),JSON.parse(source));
  for (const pointer of ['x','/toString','/constructor','/__proto__','/a~1b/~0key/00','/a~1b/~0key/-',
    '/a~1b/~0key/4','/a~1b/~0key/0/length','/~2','#/%zz']) await assert.rejects(run('json-pointer',{source,pointer}));
});

test('JSON input limits reject silently overwritten keys, unsafe integers and excessive nesting', async ()=>{
  for (const source of ['{"a":1,"\\u0061":2}','[1e400]','9007199254740993','['.repeat(40)+'0'+']'.repeat(40),
    JSON.stringify(Array(12_001).fill(0)), 'x'.repeat(100_001)]) {
    await assert.rejects(run('json-pointer',{source}));
  }
  await assert.rejects(run('json-pointer',{source:'{bad'},zh),/无效/);
});

test('TypeScript inference merges shapes across records and handles nested arrays and mixed types', async ()=>{
  const source = JSON.stringify([{id:1,'a-b':null,tags:[]},{id:'a','a-b':'test',cfg:{active:true},tags:[1,null]}]);
  const {text,name} = await run('json-types',{source,typeName:'ItemList'});
  assert.equal(name,'ItemList.ts');
  assert.match(text,/"id": number \| string;/);
  assert.match(text,/"a-b": null \| string;/);
  assert.match(text,/"cfg"\?: \{/);
  assert.match(text,/"tags": Array<number \| null>/);
  assert.doesNotThrow(()=>transformSync(text,{loader:'ts'}));
  assert.match((await run('json-types',{source:'[]'})).text,/Array<unknown>/);
  for(const typeName of ['1bad','Array','Record','A; break'])await assert.rejects(run('json-types',{source,typeName}));
});

test('URL builder preserves duplicates, literal pluses, equals signs and fragments', async ()=>{
  const address='https://example.org/p?a=0#section';
  const result = await run('url-parts',{address,params:'a=1\nq=A+B C\nfoo==\nx='});
  assert.equal(result.text,'https://example.org/p?a=0&a=1&q=A%2BB+C&foo=%3D&x=#section');
  assert.equal((await run('url-parts',{address,params:'q=1',replace:true})).text,'https://example.org/p?q=1#section');
  for(const address of ['javascript:alert(1)','https://user:pw@example.org/','//example.org/path','data:text/plain,hi']) {
    await assert.rejects(run('url-parts',{address}));
  }
  await assert.rejects(run('url-parts',{address,params:'x=1\n'.repeat(200)}));
  await assert.rejects(run('url-parts',{address,params:'=bad'}));
});

test('environment conversions never expand expressions and preserve empty strings and quotes', async ()=>{
  const source = 'export COUNT=007\nEMPTY=\nNAME="a # b" # text\nPATH2=\x27$HOME\x27\nP=foo=3\n__proto__=safe';
  const obj = JSON.parse((await run('env-json',{source})).text);
  assert.equal(obj.COUNT,'007');
  assert.equal(obj.EMPTY,'');
  assert.equal(obj.NAME,'a # b');
  assert.equal(obj.PATH2,'$HOME');
  assert.equal(obj.P,'foo=3');
  assert.equal(obj.__proto__,'safe');
  obj.MULTI='first\nsecond "quoted"';
  const exported=await run('env-json',{source:JSON.stringify(obj),direction:'env'});
  assert.deepEqual(JSON.parse((await run('env-json',{source:exported.text})).text),obj);
  for(const source of ['A=1\nA=2','BAD KEY=one','A="unclosed','X="a"oops'])await assert.rejects(run('env-json',{source}));
  await assert.rejects(run('env-json',{source:'{"n":1}',direction:'env'}));
});

test('XML rejects external references before accessing a parser', async ()=>{
  for (const source of ['<!DOCTYPE doc><doc/>','<!ENTITY bad "test">','<?xml-stylesheet href="x"?><a/>']) {
    await assert.rejects(run('xml-json',{source}),/DOCTYPE/);
  }
});

test('radix conversion is exact beyond Number precision and validates every digit', async ()=>{
  assert.equal((await run('number-base',{source:'0x20000000000001'})).text,'9007199254740993');
  assert.equal((await run('number-base',{source:'-0b11111',from:2,to:36})).text,'-v');
  assert.equal((await run('number-base',{source:'z',from:36,to:16})).text,'23');
  assert.equal((await run('number-base',{source:'-0',from:10,to:2})).text,'0');
  for(const source of ['1.5','0b2','-','0b','1'.repeat(2049)])await assert.rejects(run('number-base',{source,from:2}));
  for(const to of [1,37,2.5,NaN])await assert.rejects(run('number-base',{source:'12',to}));
});

test('entity conversion handles supplementary code points, one layer at a time', async ()=>{
  const source = '<tag title="茶">🍵 & \' </tag>';
  const encoded=await run('html-entities',{source,mode:'ascii'});
  assert.match(encoded.text,/&#x1F375;/);
  assert.equal((await run('html-entities',{source:encoded.text,mode:'decode'})).text,source);
  assert.equal((await run('html-entities',{source:'&amp;lt; &#128512; &unknown;',mode:'decode'})).text,'&lt; 😀 &unknown;');
  for (const code of ['0','xD800','x110000']) await assert.rejects(run('html-entities',{source:'&#'+code+';',mode:'decode'}));
});

test('color formats and WCAG thresholds use unrounded sRGB values', async ()=>{
  for (const [source,hex] of [['#abc','#AABBCC'],['rgb(0 255 0)','#00FF00'],['hsl(-120 100% 50%)','#0000FF'],
    ['hsl(210,75%,40%)','#1A66B3'],['hsl(0,0%,50%)','#808080']]) {
    assert.deepEqual((await run('color-formats',{source})).colors,[hex]);
  }
  for(const source of ['#fff0','rgb(1,2,300)','hsl(5, 2, 3)','hsl(0, -20%, 20%)'])await assert.rejects(run('color-formats',{source}));
  const contrast = await run('color-contrast',{fg:'#000',bg:'#fff'});
  assert.match(contrast.text,/21\.000:1/);
  assert.ok(contrast.table.rows.every(row=>row[2]==='Pass'));
  const gray = await run('color-contrast',{fg:'#777',bg:'#fff'});
  assert.deepEqual(gray.table.rows.map(row=>row[2]),['Fail','Fail','Pass','Fail']);
  assert.deepEqual(gray.preview,{kind:'contrast',fg:'#777777',bg:'#FFFFFF'});
});

test('CSS generators validate bounded lengths and omit unsanitized style values', async ()=>{
  const g=await run('css-gradient',{angle:0,start:'#000',end:'#fff',middle:'#abc',withMiddle:true});
  assert.equal(g.text,'background: linear-gradient(0deg, #000000, #AABBCC, #FFFFFF);');
  assert.deepEqual(g.preview.colors,g.colors);
  const s=await run('css-shadow',{x:-5,y:0,blur:20,spread:3,color:'#abc',opacity:15,inset:true});
  assert.equal(s.text,'box-shadow: inset -5px 0px 20px 3px rgba(170, 187, 204, 0.15);');
  assert.equal(s.preview.alpha,0.15);
  await assert.rejects(run('css-gradient',{start:'#000; background:url(x)'}));
  await assert.rejects(run('css-shadow',{blur:-1}));
  await assert.rejects(run('css-shadow',{opacity:101}));
});
