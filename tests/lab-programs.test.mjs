import {base, runtimes} from '../src/lab/assets.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {buildSync, transformSync} from 'esbuild';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {runInNewContext} from 'node:vm';
import {transform} from 'sucrase';

const {outputFiles} = buildSync({
  stdin: {contents: "export * from './src/lab/problems.ts'; export * from './src/lab/solutions.ts'; export * from './src/lab/exercises.ts'; export * from './src/lab/ports.ts';",resolveDir:process.cwd()},
  format:'esm', bundle:true, write:false
});
const {problems, solution, template, withTests, exercises, port, aiProgressKey, passedExercises} = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));

test('AI exercises pair published readings with four modes and executable references', () => {
  const lessons = exercises(false,false).filter(q=>q.target);
  assert.equal(lessons.length,17);
  assert.equal(new Set(lessons.map(q=>q.article)).size,lessons.length);
  const bank = new Set(problems(false).map(p=>p.id));
  for (const ts of [false,true]) {
    const tasks = exercises(false,ts), translated = exercises(true,ts), answers = exercises(false,ts,true);
    for (const [i,q] of tasks.entries()) {
      assert.ok(!bank.has(q.id));
      if (q.id==='scratch') { assert.equal(q.target,''); continue; }
      const zh = translated[i];
      for (const k of ['id','article','code','target']) assert.equal(q[k],zh[k]);
      for (const k of ['goal','stage','prompt','boundary','hint']) assert.ok(q[k] && zh[k] && q[k]!==zh[k]);
      for (const lang of ['blog','blog-zh']) {
        const post=readFileSync('src/content/'+lang+'/'+q.article+'.md','utf8');
        assert.doesNotMatch(post.split('---')[1],/^draft:\s*true/m);
      }
      for (const mode of ['java','py']) {
        const ref=port(q.id,mode,false,true).code;
        assert.ok(ref && ref!==port(q.id,mode,false).code);
        assert.equal(ref,port(q.id,mode,true,true).code);
      }
      for (const [source, expected] of [[q.code,false],[answers[i].code,true]]) {
        const lines=[];
        runInNewContext(ts ? transform(source,{transforms:['typescript']}).code : source,
          {console:{log:(...args)=>lines.push(args.join(' '))}}, {timeout:1000});
        assert.equal(lines.join('\n')===q.target, expected, q.id);
      }
    }
  }
});

test('AI progress accepts only distinct, known, graded exercise IDs', () => {
  const before=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
  try {
    let value='["cosine","scratch","cosine","unpublished","paired-pass",42]';
    Object.defineProperty(globalThis,'localStorage',{configurable:true,
      value:{getItem(key){assert.equal(key,aiProgressKey); return value;}}});
    assert.deepEqual([...passedExercises()],['cosine','paired-pass']);
    value='{';
    assert.equal(passedExercises().size,0);
    Object.defineProperty(globalThis,'localStorage',{get(){throw Error('storage denied');}});
    assert.equal(passedExercises().size,0);
  } finally {
    if (before) Object.defineProperty(globalThis,'localStorage',before);
    else delete globalThis.localStorage;
  }
});

test('English and Chinese share exercise identities, inputs and return values', () => {
  const bank = problems(false);
  assert.equal(bank.length,316);
  assert.equal(new Set(bank.map(p=>p.id)).size,bank.length);
  assert.equal(new Set(bank.map(p=>p.topic)).size,17);
  assert.equal(bank.filter(p=>p.stage).length,240);
  assert.equal(bank.reduce((n,p)=>n+p.examples.length,0),3102);
  const chinese = problems(true);
  for (const [i,p] of bank.entries()) {
    const zh = chinese[i];
    assert.equal(zh.id, p.id);
    assert.deepEqual(zh.examples,p.examples);
    assert.notEqual(zh.text,p.text);
    assert.ok(p.reason && zh.reason !== p.reason);
    assert.ok(p.space.startsWith('O(') && p.time.startsWith('O('));
    if (p.query) {
      assert.equal(p.examples.length,10);
      assert.ok(new Set(p.examples.map(row=>row[1])).size >= 3);
      assert.equal(p.steps.length, p.stage ? 2 : 1);
      assert.ok(p.steps.every((step,j)=>step && step !== zh.steps[j]));
    }
    assert.notEqual(zh.guide,p.guide);
    assert.ok(p.examples.length >= 6);
    assert.ok(p.examples.some(row=>row[1] !== 0));
    assert.ok(p.examples.every(row=>row.length === p.examples[0].length));
    for (const lang of ['js','ts','py','java']) {
      const starter = template(p,lang);
      assert.notEqual(starter, solution(p,lang));
      assert.equal(starter, template(zh,lang));
      assert.equal(withTests(starter,p,lang), withTests(starter,zh,lang));
    }
  }
});

test('Every JS and TS reference passes the displayed tests in the generated harness', () => {
  for (const p of problems(false)) for (const mode of ['js','ts']) {
    const script = withTests(solution(p,mode),p,mode);
    const lines = [];
    const {code} = transformSync(script, {loader:mode});
    runInNewContext(code,{console:{log:n=>lines.push(n)}},{timeout:1500});
    assert.deepEqual(lines,p.examples.map(row=>row[1]),p.id);
  }
});

test('The lab publishes pinned local runtime archives', () => {
  for (const [file,integrity] of Object.values(runtimes).flat()) {
    const body = readFileSync('public' + base + file + '.bin');
    assert.equal('sha256-' + createHash('sha256').update(body).digest('base64'),integrity,file);
  }
});
