import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { isRecord, familyOf, series, labHref } from '../src/data/series.mjs';
import { redirectSample } from '../workers/redirect-sample.js';

const read = path => readFileSync('dist' + path,'utf8');
const files = new Set();
const assets = {async fetch(req) {
  const pathname = new URL(req.url).pathname;
  return files.has(pathname) ? Response.json({}) : new Response(null,{status:404});
}};
const before = new Map();
for (const lang of ['en','zh']) {
  const prefix = lang === 'zh' ? '/zh' : '';
  const config = JSON.parse(readFileSync('wrangler.workers.jsonc','utf8'));
  for (const family of Object.keys(series)) {
    assert.ok(config.assets.run_worker_first.includes(prefix+'/blog/'+family+'-*'), 'Worker must handle historic links before 404-page');
  }
  const library = JSON.parse(read('/reader-index/'+lang+'.json')).filter(r=>r.record);
  const entries = new Set(library.map(r=>r.id.slice(5)));
  assert.equal(entries.size,library.length);
  const covered = new Set();
  for (const family of Object.keys(series)) {
    const html = read(prefix+'/labs/'+family+'/index.html');
    assert.match(html,/name="robots" content="noindex, follow"/);
    const rows = JSON.parse(html.match(/<script id="lab-index"[^>]*>([\s\S]*?)<\/script>/)[1]);
    for (const row of rows) {
      const {slug} = row;
      assert.ok(entries.has(slug) && isRecord(slug) && !covered.has(slug),slug);
      assert.equal(familyOf(slug),family);
      const file = '/labs/samples/'+lang+'/'+slug+'.json';
      const d = JSON.parse(read(file));
      files.add(file);
      assert.equal(d.slug,slug);
      assert.ok(d.sources.length && d.sources.every(([,href])=>new URL(href).protocol==='https:'),slug);
      if (family==='ai-wheel') assert.ok(d.scope || d.tables.length || d.changes.length,slug);
      if (family==='ai-catalog') assert.equal(d.prices.length,2);
      if (family==='java-xquery' || family==='java-api') assert.ok(d.checks.length,slug);
      const comparable = [d.code,d.prices,d.date,d.sources.map(([,url])=>url)];
      if (lang==='en') before.set(slug,comparable);
      else assert.deepEqual(comparable,before.get(slug),slug);
      const old = new Request('https://example.org'+prefix+'/blog/'+slug+'/');
      const moved = await redirectSample(old,assets);
      assert.equal(moved?.status,301,slug);
      assert.equal(moved.headers.get('Location'),'https://example.org'+labHref(slug,lang));
      covered.add(slug);
    }
  }
  assert.deepEqual(covered,entries);
  assert.equal(covered.size,before.size);
}
console.log('Verified '+before.size+' paired lab samples and '+files.size+' legacy routes.');
