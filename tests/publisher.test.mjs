import { test } from 'node:test';
import assert from 'node:assert/strict';
import { publisherIdentity } from '../src/data/publisher.mjs';
import { excludedPage, isRecord, comparePosts } from '../src/data/series.mjs';
import { onRequest } from '../workers/community.js';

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
