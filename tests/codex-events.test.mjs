import test from 'node:test';
import assert from 'node:assert/strict';
import { codexEvents, normalizeFeed } from '../workers/codex-events.js';

const event = { published_at:'2026-12-12T04:09:55Z', confirmation_track:'official',
  type:'public-social-confirmed', credit_kind:'cycle', time_basis:'exact_completion',
  source_url:'https://x.com/example/status/12?tracking=x' };
const data = { generated_at:'2026-12-12T05:00:00Z',events:[event] };
const now = Date.parse('2026-12-13T12:30:00Z');

test('public reset stream separates notices, community reports and actual events', () => {
  const {events} = normalizeFeed({...data,events:[event,event,
    {...event,credit_kind:'banked'},
    {...event,confirmation_track:'community_unconfirmed',type:'community-reported'},
    {...event,time_basis:'announced_deadline',published_at:'2026-12-11T01:00:00Z'},
    {...event,source_url:'https://x.com.example.org/',published_at:'2026-12-11T00:00:00Z'},
    {...event,published_at:'2027-01-01T00:00:00Z'}]},now);
  assert.deepEqual(events.map(e=>e.kind),['cycle','banked','report']);
  assert.equal(events[0].url,'https://x.com/example/status/12');
  assert.throws(()=>normalizeFeed({...data,events:[]},now));
});
test('feed service fetches one fixed source, strips upstream prose and caches across queries', async () => {
  let calls = 0;
  const remote = async (url,opts) => {
    calls++;
    assert.equal(url,'https://codexreset.today/reset-events.json');
    assert.deepEqual(opts.headers,{Accept:'application/json'});
    return Response.json({generated_at:new Date().toISOString(),events:[
      {...event,summary:'untrusted',published_at:new Date(Date.now()-60000).toISOString()}]});
  };
  const entries = new Map();
  const cache = {match:async k=>entries.get(k.url)?.clone(),put:async(k,v)=>entries.set(k.url,v)};
  const ctx = {waitUntil(){}};
  for (const q of ['first','second']) {
    const r=await codexEvents(new Request('https://example.org/api/codex-reset?'+q,{headers:{Cookie:'private'}}),ctx,remote,cache);
    assert.equal(r.status,200);
    assert.ok(!(await r.text()).includes('untrusted'));
  }
  assert.equal(calls,1);
});
test('malformed public data cannot masquerade as a fresh feed',async()=>{
  const req = new Request('https://example.org/api/codex-reset');
  const r=await codexEvents(req,{},async()=>new Response('<html>empty</html>'));
  assert.equal(r.status,503);
  assert.equal(r.headers.get('cache-control'),'no-store');
  assert.equal((await codexEvents(new Request(req,{method:'POST'}),{})).status,405);
});
