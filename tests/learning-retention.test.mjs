import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const { outputFiles } = await build({
  stdin: {
    contents: `
      export * from './src/lab/code-drafts';
      export * from './src/scripts/mail-progress';
      export * from './src/data/learning-menu';
      export * from './src/scripts/learning-resume';
    `,
    resolveDir: process.cwd()
  },
  bundle: true, format: 'esm', write: false
});
const { diverged, tabKey, tabDrafts, mailProgress, mailKeys, resumeLearning, learningMenu } =
  await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));

function install(t, name, value) {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, {configurable:true, value});
  t.after(() => {
    if (descriptor) Object.defineProperty(globalThis, name, descriptor);
    else delete globalThis[name];
  });
}

test('draft comparison handles concurrent saves, deletions and matching edits', () => {
  assert.equal(diverged(null, 'A', 'B'), true);
  assert.equal(diverged('A', null, 'B'), true);
  assert.equal(diverged(null, 'A', 'A'), false);
  assert.equal(diverged('A', 'A', 'B'), false);
  const key = 'sakura:code:v1:net-change:java';
  assert.equal(tabKey(key + ':solo'), 'sakura:tab-code:v1:net-change:java:solo');
  assert.notEqual(tabKey(key), tabKey(key + ':solo'));
});

test('failed session writes warn before leaving, and discarded drafts stay discarded in memory', t => {
  const events = new EventTarget();
  const draft = {text:'unsaved', base:null};
  const key = 'sakura:code:v1:uptime:java';
  install(t, 'window', events);
  install(t, 'sessionStorage', {
    getItem: () => JSON.stringify(draft),
    setItem() { throw Error('blocked'); },
    removeItem() { throw Error('blocked'); }
  });
  const drafts = tabDrafts();
  assert.deepEqual(drafts.get(key), draft);
  assert.equal(drafts.put(key, {text:'new text', base:null}), false);
  assert.equal(drafts.get(key).text, 'new text');
  const leave = () => events.dispatchEvent(new Event('beforeunload', {cancelable:true}));
  assert.equal(leave(), false);
  assert.equal(drafts.put(key, null), false);
  assert.equal(drafts.get(key), undefined);
  assert.equal(leave(), true);
});

test('mail results target the latest mistake, independently of reading marks', () => {
  function progress(first, second) {
    return mailProgress(key => [first, second][mailKeys.indexOf(key)], false);
  }
  assert.equal(progress(null, 'retry').index, 1);
  assert.equal(progress('retry', 'correct').count, 1);
  assert.equal(progress('correct', 'retry').index, 1);
  assert.equal(progress('correct', 'correct').index, -1);
  const repeat = progress('correct','review');
  assert.equal(repeat.index, 1);
  assert.equal(repeat.count, 2);
  assert.match(repeat.label,/Lab complete.*2\/2.*Review/);
});

test('home resume uses local course progress, ignores solo and drops completed courses', t => {
  const data = new Map();
  install(t, 'localStorage', { getItem:key => data.get(key) ?? null });
  const resume = zh => resumeLearning(learningMenu(zh), zh);
  const java = ['java:net-change', 'java:uptime'];
  data.set('sakura:code-steps:v1:solo', JSON.stringify(java));
  data.set('sakura:last-path:v1', 'java');
  assert.equal(resume(true), undefined);
  data.set('sakura:code-steps:v1', JSON.stringify(java));
  assert.equal(resume(true).href, '/zh/ai/lab/code/?path=java#first-repeat/java');
  assert.equal(resume(false).href, '/ai/lab/code/?path=java#first-repeat/java');
  data.set('sakura:code-steps:v1', JSON.stringify([...java,'java:first-repeat']));
  assert.equal(resume(true), undefined);
  data.set('sakura:steps:v1', '["mail"]');
  assert.equal(resume(true).href, '/zh/blog/ai-context-and-examples/');
});
