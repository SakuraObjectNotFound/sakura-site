import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { build } from 'esbuild';
const data=file=>JSON.parse(readFileSync(new URL('../src/data/'+file+'.json',import.meta.url),'utf8'));
const {outputFiles}=await build({
  stdin:{contents:`export * from './src/data/ai-reading-order';
    export * from './src/data/transfer';
    export * from './src/data/code-paths';
    export * from './src/data/practice-hints';`,resolveDir:process.cwd()},
  format:'esm',bundle:true,write:false
});
const {readingOrder,labSteps,transfers,codePaths,codeSteps,practiceHint}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'));
function paired(slug){
  for(const collection of ['blog','blog-zh']){
    const file=new URL('../src/content/'+collection+'/'+slug+'.md',import.meta.url);
    assert.ok(existsSync(file),file.pathname);
  }
}

test('Illustrations point to paired articles and include both languages',()=>{
  const displayed=new Set();
  for(const [type,all] of [['map',data('lesson-maps')],['ai',data('ai-figures')],['energy',data('energy-figures')]]){
    for(const [slug,figure] of Object.entries(all)){
      assert.ok(!displayed.has(slug),slug);
      displayed.add(slug);
      paired(slug);
      if(type==='map'){
        assert.ok(['>','<','Y'].includes(figure[0]));
        assert.equal(figure.length,9);
      }else{
        assert.ok(figure.length>=3 && figure.length<=5);
        assert.ok(figure.every(frame=>frame.length===4));
      }
      assert.ok(figure.flat().every(s=>typeof s==='string'&&s.trim()));
      if(type==='ai'){
        const order=readingOrder(slug);
        assert.ok(order,slug);
        assert.equal(order.slugs[order.index],slug);
        for(const page of order.slugs)paired(page);
      }
    }
  }
});
test('Each path offers alternative inputs, readings and separate solo progress',()=>{
  for(const zh of [false,true])for(const path of codePaths(zh))for(const step of path.steps){
    assert.equal(step.code,undefined);
    assert.ok(step.topic&&step.article);
    paired(step.topic.split('/')[1]);
    const quiz=transfers[path.id+'-'+step.id];
    assert.ok(Number.isFinite(quiz[4]));
    assert.ok(quiz.slice(0,4).every(Boolean));
  }
  for(const id of Object.values(labSteps)){
    assert.ok(transfers[id],id);
    assert.ok(practiceHint(id,true)&&practiceHint(id,false));
  }
  const old=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
  try{
    Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:key=>JSON.stringify([key.endsWith(':solo')?'py:uptime':'java:uptime'])}});
    assert.deepEqual([...codeSteps()],['java:uptime']);
    assert.deepEqual([...codeSteps('sakura:code-steps:v1:solo')],['py:uptime']);
  }finally{
    if(old) Object.defineProperty(globalThis,'localStorage',old);
    else delete globalThis.localStorage;
  }
});
