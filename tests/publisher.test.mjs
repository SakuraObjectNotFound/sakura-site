import { test } from 'node:test';
import assert from 'node:assert/strict';
import { publisherIdentity, sitePublisher, productionSeller } from '../src/data/publisher.mjs';
import { excludedPage, isRecord, comparePosts } from '../src/data/series.mjs';
import { onRequest } from '../workers/community.js';

test('staff endpoints require the session, allowed method and same-origin writes', async () => {
  const origin = 'https://example.org';
  const env = {COMMUNITY_PROXY_KEY: 'test', COMMUNITY_ORIGIN: 'https://community.invalid'};
  const cookie = '__Host-sakura-community=' + 'x'.repeat(43);
  for (const path of ['users', 'log', 'invites', 'revoke', 'access']) {
    const method = ['revoke', 'access'].includes(path) ? 'POST' : 'GET';
    const send = (method, session = cookie, site = origin) => onRequest({
      env,
      request: new Request(origin + '/api/community/admin/' + path, {
        method, headers: { Cookie: session, Origin:site, 'Content-Type':'application/json' },
        ...(method === 'POST' ? {body:'{}'} : {}),
      }),
      fetchOrigin(url, options) {
        assert.equal(url.pathname, '/admin/' + path);
        assert.equal(options.headers.Cookie, cookie);
        return Response.json({ok:true});
      },
    });
    assert.equal((await send(method, '')).status, 403);
    assert.equal((await send(method === 'GET' ? 'POST' : 'GET')).status, 405);
    if (method === 'POST') assert.equal((await send(method, cookie, 'https://other.invalid')).status, 403);
    const ok = await send(method);
    assert.equal(ok.status, 200);
    assert.equal(ok.headers.get('Cache-Control'), 'no-store');
  }
  assert.equal((await onRequest({request: new Request(origin+'/api/community/admin/unknown'),env})).status,404);
  assert.ok(excludedPage('/admin/') && excludedPage('/zh/admin/'));
  assert.equal(excludedPage('/zh/ai/lab/code/'),false);
});

test('the public seller and verification tag match only on the configured site', () => {
  const site = new URL('https://objectnotfound.top');
  assert.deepEqual(sitePublisher(site), {
    client: 'ca-' + productionSeller,
    seller: 'google.com, ' + productionSeller + ', DIRECT, f08c47fec0942fa0',
  });
  assert.equal(sitePublisher(site, ''), null);
  assert.equal(sitePublisher('https://objectnotfound.top.example.org'), null);
  assert.equal(sitePublisher(undefined), null);
  assert.equal(sitePublisher('https://example.org', productionSeller).client, 'ca-' + productionSeller);
});

test('a blank publisher ID makes no seller claim', () => {
  for (const value of [null, '', '  ', undefined]) assert.equal(publisherIdentity(value), null);
  for (const value of ['ca-', 'pub-1234567890123456', 'pub-0000000000000000',
    'pub-1111', 'ca-pub-9292929292929292\ninjected']) {
    assert.throws(() => publisherIdentity(value));
  }
});

test('one publisher ID produces matching verification and seller values', () => {
  const id = 'pub-' + '83'.repeat(8);
  for (const input of [id, 'ca-' + id]) {
    assert.deepEqual(publisherIdentity(input), {
      client: 'ca-' + id, seller: 'google.com, ' + id + ', DIRECT, f08c47fec0942fa0',
    });
  }
});

test('reference records sort after tutorials and stay out of both sitemaps', () => {
  const sample = 'ai-catalog-2026-02-alibaba-qvq-max';
  assert.ok(isRecord(sample));
  assert.ok(excludedPage('/zh/blog/' + sample + '/'));
  assert.ok(excludedPage('https://example.org/blog/' + sample + '/'));
  assert.equal(excludedPage('/blog/field-notes-ai-catalog/'), false);
  assert.equal(excludedPage('/zh/blog/month/2026-04/'), false);
  assert.ok(comparePosts({id: 'zh/' + sample}, {id: 'zh/field-notes-java-api'}) > 0);
});

test('reports use the community proxy and require a matching browser origin', async () => {
  for (const action of ['report', 'resolve']) {
    const origin = 'https://example.org';
    const request = site => new Request(origin + '/api/community/entry/' + action, {
      method: 'POST', headers: { Origin: site, 'Content-Type': 'application/json' }, body: '{}',
    });
    const env = {COMMUNITY_PROXY_KEY: 'test', COMMUNITY_ORIGIN: 'https://community.invalid'};
    assert.equal((await onRequest({request: request('https://other.invalid'), env})).status, 403);
    assert.equal((await onRequest({request: request(origin), env: {}})).status, 503);
  }
});

test('Sakura requires a session, forwards only the session cookie and ignores query strings', async () => {
  const origin = 'https://example.org';
  const env = {COMMUNITY_PROXY_KEY: 'test', COMMUNITY_ORIGIN: 'https://community.invalid'};
  const request = (site = origin) => new Request(origin + '/api/community/assistant?discard=yes', {
    method: 'POST', body: '{"question":"RAG","lang":"zh"}',
    headers: {Origin: site, 'Content-Type':'application/json', Cookie: '__Host-sakura-community=' + 'x'.repeat(43)},
  });
  let calls = 0;
  const fetchOrigin = async (url, {headers}) => {
    calls++;
    assert.equal(url.href, 'https://community.invalid/assistant');
    assert.equal(headers.Cookie, '__Host-sakura-community=' + 'x'.repeat(43));
    assert.equal(headers['X-Community-Visitor'], undefined);
    return Response.json({available:true}, {headers:{'Set-Cookie':'unwanted=1'}});
  };
  assert.equal((await onRequest({request:request('https://other.invalid'), env, fetchOrigin})).status, 403);
  const guest = request();
  guest.headers.delete('Cookie');
  assert.equal((await onRequest({request:guest,env,fetchOrigin})).status, 403);
  assert.deepEqual(await (await onRequest({request:new Request(guest.url),env,fetchOrigin})).json(), {available:false});
  const off = await onRequest({request:request(), env:{...env,SEARCH_AI:'off'}, fetchOrigin});
  assert.deepEqual(await off.json(), {available:false});
  assert.equal(calls, 0);
  const ok = await onRequest({request:request(), env, fetchOrigin});
  assert.equal(ok.headers.has('Set-Cookie'), false);
  assert.deepEqual(await ok.json(), {available:true});
  const down = await onRequest({request:request(), env, fetchOrigin:async () => {throw Error();}});
  assert.deepEqual(await down.json(), {available:false});
  assert.equal(down.headers.get('Cache-Control'), 'no-store');
});
