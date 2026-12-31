import test from 'node:test';
import assert from 'node:assert/strict';
import { publicRead } from '../workers/public-reads.js';
import { onRequest } from '../workers/community.js';

function edge() {
  const map = new Map(), tasks = [];
  const ctx = {waitUntil(p) {tasks.push(p)}};
  const cache = {
    match: key => map.get(key.url)?.clone(),
    put: (key, response) => map.set(key.url, response),
  };
  let calls = 0;
  async function visit(path, options, reply) {
    const request = new Request('https://objectnotfound.top/api/community/' + path, options);
    const res = await publicRead(request, ctx, () => onRequest({
      request, env:{COMMUNITY_ORIGIN:'http://127.0.0.1:8791', COMMUNITY_PROXY_KEY:'test'},
      fetchOrigin: async () => { calls++; return reply ?? Response.json({calls}) }
    }), cache);
    await Promise.all(tasks);
    return res;
  }
  return {map, visit, cache};
}

test('forum search uses a request body, never a cache key or upstream query string', async () => {
  const url = 'https://objectnotfound.top/api/community/topics/search';
  const options = {method:'POST', headers:{Origin:new URL(url).origin,'Content-Type':'application/json'},
    body:JSON.stringify({q:'my terms'})};
  const {map, visit} = edge();
  assert.equal((await visit('topics/search')).status,405);
  assert.equal((await visit('topics/search',options)).status,200);
  assert.equal((await visit('topics?view=mine')).headers.get('X-Cache'),null);
  assert.equal(map.size,0);
  const response = await onRequest({
    request:new Request(url+'?q=ignored',options),
    env:{COMMUNITY_ORIGIN:'http://127.0.0.1:8791',COMMUNITY_PROXY_KEY:'test'},
    fetchOrigin:async (target, init) => Response.json({path:target.pathname+target.search,
      text:new TextDecoder().decode(init.body)})
  });
  assert.deepEqual(await response.json(),{path:'/topics/search',text:options.body});
});

test('cache only successful guest reads, distinct by site path and board, with a hard expiry', async () => {
  const {map, visit} = edge();
  for (const path of ['config','topics','topics?board=general','topics?board=technology','posts/blog%3Afirst','posts/reading:book','posts/forum%3A'+'a'.repeat(32)]) {
    const first = await visit(path);
    assert.equal(first.headers.get('X-Cache'), 'MISS');
    const second = await visit(path);
    assert.equal(second.headers.get('X-Cache'), 'HIT');
    assert.equal(second.headers.get('Cache-Control'), 'no-store');
    assert.deepEqual(await first.json(), await second.json());
    assert.equal([...map.values()].at(-1).headers.get('Cache-Control'),
      'public, max-age=' + (path === 'config' ? 60 : 10) + ', must-revalidate');
  }
  assert.equal(map.size, 7);
});

test('no private data, session, assistant, writes, pagination or unrecognised filters pass through the cache', async () => {
  const {map,visit}=edge();
  await visit('topics');
  for (const params of [
    ['topics',{headers:{Cookie:'other=1; __Host-sakura-community='+'x'.repeat(43)}}],
    ['topics',{headers:{Authorization:'Bearer demo'}}],
    ['topics',{method:'POST'}],['session'],['admin/users'],['assistant'],['reader'],['health'],
    ['topics?board=general&board=technology'],['posts/blog%3Aitem?before=10'],['config?x=1'],
    ['topics?board=private'],['topics?before=19']
  ]) assert.equal((await visit(...params)).headers.get('X-Cache'), null, params[0]);
  assert.equal(map.size,1);
  assert.deepEqual(await (await visit('topics')).json(), {calls:1});
});

test('never cache errors or cookies, and keep serving when cache operations fail', async () => {
  const {map,visit,cache}=edge();
  for(const response of [
    Response.json({}, {headers:{'Set-Cookie':'test=1'}}), Response.json({}, {status:403}),
    Response.json({}, {status:503}), new Response('invalid')
  ]) assert.equal((await visit('config', {}, response)).headers.get('X-Cache'), null);
  cache.match=cache.put=()=>{throw Error('cache unavailable')};
  assert.equal((await visit('config')).status,200);
  assert.equal(map.size,0);
});
