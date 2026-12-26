import {base, runtimes} from '../src/lab/assets.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {buildSync, transformSync} from 'esbuild';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {runInNewContext} from 'node:vm';

const {outputFiles} = buildSync({
  stdin: {contents: "export * from './src/lab/problems.ts'; export * from './src/lab/solutions.ts';",resolveDir:process.cwd()},
  format:'esm', bundle:true, write:false
});
const {problems, solution, template, withTests} = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));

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
