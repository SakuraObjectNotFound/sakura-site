import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { transformSync } from 'esbuild';

// Run the site's actual worker, including Sucrase, QuickJS and console capture.
// Only the worker transport and Vite's ?url import need a Node substitute.
const require = createRequire(import.meta.url);
function load(file, self) {
  const {code} = transformSync(readFileSync('src/lab/'+file+'.ts','utf8'), {
    loader:'ts', format:'cjs', target:'node22', supported:{'dynamic-import':false}
  });
  const module = {exports:{}};
  const resolve = id => id.endsWith('?url') ? require.resolve(id.slice(0,-4)) : require(id);
  new Function('require','module','self',code)(resolve,module,self);
  return module.exports;
}

const {exercises,failedCheck} = load('exercises');
async function run(source, typescript, task) {
  const messages = [];
  const worker = {postMessage:m=>messages.push(m)};
  load('runner',worker);
  const verification = task && {target:task.target, calls:task.checks.map(c=>c.call)};
  await worker.onmessage({data:{source,typescript,verification}});
  const result = messages.at(-1);
  assert.ok(result && !result.timeout && !result.truncated);
  return result;
}

for (const zh of [true,false]) for (const ts of [false,true]) {
  test('AI exercise calls in QuickJS · '+(zh?'zh':'en')+' / '+(ts?'TS':'JS'),async ()=>{
    const answers = exercises(zh,ts,true);
    const tasks = exercises(zh,ts).filter(q=>q.target);
    assert.equal(tasks.length,17);
    for (const task of tasks) {
      const {id,checks,target} = task;
      assert.equal(checks.length,2,id);
      assert.equal(new Set(checks.map(c=>c.call)).size,2,id);
      assert.ok(checks.every(c=>c.target && c.target!==target),id);
      assert.ok(task.feedback && task.initial && task.initial!==target,id);
      const starter = await run(task.code,ts,task);
      assert.equal(starter.error,undefined,id+' starter: '+starter.error);
      assert.equal(starter.output,task.initial,id);
      assert.deepEqual(starter.checks,[],id);

      const ref = await run(answers.find(q=>q.id===id).code,ts,task);
      assert.equal(ref.error,undefined,id+' reference: '+ref.error);
      assert.equal(ref.output,target,id);
      assert.deepEqual(ref.checks,checks.map(c=>c.target),id);
      assert.equal(failedCheck(checks,ref.checks),-1,id);

      const constant = await run('function solve(){ console.log('+JSON.stringify(target)+'); }\nsolve();',ts,task);
      assert.equal(constant.output,target,id);
      assert.equal(constant.error,undefined,id);
      assert.equal(failedCheck(checks,constant.checks),0,id);
      const printOnly = await run('console.log('+JSON.stringify(target)+')',ts,task);
      assert.equal(printOnly.output,target,id);
      assert.equal(printOnly.failedCall,1,id);
      assert.match(printOnly.error,/solve/,id);
    }
  });
}

test('Verification accepts alternative functions, catches a fixed denominator, and isolates console lines', async ()=>{
  const recall = exercises(false,false).find(q=>q.id==='recall');
  const alt = 'const solve = (all, ids) => { let n=0; for (const id of ids) if (all.has(id)) n++; console.log((100*n/all.size).toFixed(1)+"%"); };\nsolve(new Set(["A","B","C","D"]),["A","F","D"]);';
  const right = await run(alt,false,recall);
  assert.equal(right.error,undefined);
  assert.equal(right.output,recall.target);
  assert.equal(failedCheck(recall.checks,right.checks),-1);
  const wrong = await run(alt.replace('all.size','4'),false,recall);
  assert.equal(wrong.output,recall.target);
  assert.equal(failedCheck(recall.checks,wrong.checks),1);
  assert.equal(wrong.checks[1],'25.0%');
  const extra = await run(alt+'\nconsole.log("debug");',false,recall);
  assert.notEqual(extra.output,recall.target);
  assert.deepEqual(extra.checks,[]);
  assert.equal(failedCheck(recall.checks,undefined),0);
  const ordinary = await run('console.log(42)',false);
  assert.equal(ordinary.output,'42');
  assert.deepEqual(ordinary.checks,[]);
});
