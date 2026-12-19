import test from 'node:test';
import assert from 'node:assert/strict';
import { codexEvents, normalizeFeed, pollResets, source } from '../workers/codex-events.js';

const event = {announced_at:'2026-12-12T04:00:02Z', group:'reset', announcement_state:'announced',
  url:'https://x.com/example/status/12?tracking=x', summary:'untrusted'};
const data = {updated_at:'2026-12-12T05:00:00Z',events:[event]};
const now = Date.parse(data.updated_at);
const forecast = {updated_at:data.updated_at, last_reset_at:event.announced_at,
  probabilities:{rounded_24h:0,rounded_48h:32}, official_signal:{
    at:'2026-12-12T04:30:00Z',url:event.url,window:{target_kind:'deadline',target_at:'2026-12-12T05:30:00Z'}
  }};

test('confirmed resets, banked credits and notices stay separate', () => {
  const {events} = normalizeFeed({...data,events:[event,event,
    {...event,group:'credits',banked_state:'available'},
    {...event,group:'credits',banked_state:'arriving',url:'https://x.com.example.org/'},
    {...event,announcement_state:'none',announced_at:'2026-12-11T01:00:00Z'},
    {...event,group:'boost'}, {...event,announced_at:'2027-01-01T00:00:00Z'}]},null,now);
  assert.deepEqual(events.map(e=>e.kind),['cycle','banked','notice']);
  assert.equal(events[0].url,'https://x.com/example/status/12');
  assert.equal(events[2].url,source);
  assert.throws(()=>normalizeFeed({...data,events:[]},null,now));
});

test('estimates must be fresh, match the timeline and never count as completed resets',()=>{
  const out=normalizeFeed(data,forecast,now);
  assert.equal(out.events.length,1);
  assert.equal(out.outlook.day,0);
  assert.equal(out.outlook.twoDays,32);
  assert.equal(out.outlook.deadline.end,now+1800000);
  assert.equal(normalizeFeed(data,forecast,now+1900000).outlook.deadline,null);
  assert.equal(normalizeFeed(data,forecast,now+3900000).outlook,undefined);
  assert.equal(normalizeFeed(data,{...forecast,last_reset_at:data.updated_at},now).outlook,undefined);
});

test('global poll identifies the project, honours backoff and retains dated history', async()=>{
  let saved;
  const store={get:async()=>saved,put:async(k,v)=>{saved=v;}};
  const calls=[];
  const remote=async (url,opts)=>{
    calls.push(url);
    assert.match(opts.headers['User-Agent'],/objectnotfound\.top/);
    assert.equal(opts.redirect,'error');
    return Response.json(url.endsWith('timeline')?data:forecast);
  };
  const first=await pollResets(store,remote,now);
  assert.ok(first.outlook);
  assert.doesNotMatch(JSON.stringify(first),/untrusted|tracking/);
  await pollResets(store,remote,now+299999);
  assert.deepEqual(calls,[source+'api/timeline',source+'api/forecast']);
  const rateLimit=async()=>new Response('busy',{status:429,headers:{'Retry-After':'900'}});
  assert.deepEqual(await pollResets(store,rateLimit,now+300000),first);
  assert.equal(saved.next,now+1200000);
  await pollResets(store,remote,now+1199999);
  assert.equal(calls.length,2);
});

test('public cache ignores queries and cookies, rejects writes and fails closed',async()=>{
  let calls=0;
  const entries = new Map();
  const cache = {match:async k=>entries.get(k.url)?.clone(),put:async(k,v)=>entries.set(k.url,v)};
  const env = {SAKURA_BUDGET:{idFromName:s=>s,get:()=>({fetch:async (...args)=>{
    assert.deepEqual(args,['https://internal/signals']);calls++;
    return Response.json(normalizeFeed(data,forecast,now));
  }})}};
  for(const q of ['first','second']){
    const req=new Request('https://example.org/api/codex-reset?'+q,{headers:{Cookie:'private'}});
    const r=await codexEvents(req,{waitUntil(){}},env,cache);
    assert.equal((await r.json()).source,'https://codex-reset.com/');
  }
  assert.equal(calls,1);
  const req=new Request('https://example.org/api/codex-reset');
  const r=await codexEvents(req,{},{});
  assert.equal(r.status,503);
  assert.equal(r.headers.get('cache-control'),'no-store');
  assert.equal((await codexEvents(new Request(req,{method:'POST'}),{},env)).status,405);
});
