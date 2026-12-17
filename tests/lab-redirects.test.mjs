import test from 'node:test';
import assert from 'node:assert/strict';
import { redirectSample } from '../workers/redirect-sample.js';
import { excludedPage } from '../src/data/series.mjs';

test('old sample links move to the right language and keep the sample ID', async () => {
  for(const prefix of ['', '/zh']) {
    const slug='ai-catalog-2026-02-alibaba-qvq-max';
    for (const suffix of ['', '/', '/index.html']) {
      const request = new Request('https://objectnotfound.top'+prefix+'/blog/'+slug+suffix+'?case=unrelated');
      const response = await redirectSample(request,{fetch(req) {
        assert.equal(req.method,'HEAD');
        assert.equal(new URL(req.url).pathname,'/labs/samples/'+(prefix?'zh':'en')+'/'+slug+'.json');
        return Response.json({});
      }});
      assert.equal(response.status,301);
      const url = response.headers.get('Location');
      assert.equal(url,'https://objectnotfound.top'+prefix+'/labs/ai-catalog/?case='+slug);
      assert.equal(excludedPage(url),true);
    }
  }
});
test('articles, invalid paths, writes and missing data are never sent to a default case',async()=>{
  for (const path of ['/blog/ai-onnx-flatten-axis1/','/zh/blog/java-prob-lognormal-exceed/','/blog/ai-wheel-unknown/a','/labs/ai-wheel/']) {
    assert.equal(await redirectSample(new Request('https://test.invalid'+path),{}),undefined);
  }
  const url='https://test.invalid/blog/java-api-missing/';
  assert.equal(await redirectSample(new Request(url,{method:'POST'}),{}),undefined);
  for(const response of [new Response(null,{status:404}),new Response('HTML')]) {
    assert.equal(await redirectSample(new Request(url),{fetch:()=>response}),undefined);
  }
});
