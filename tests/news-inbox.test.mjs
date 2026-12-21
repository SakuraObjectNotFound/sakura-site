import test from 'node:test';
import assert from 'node:assert/strict';
import {feeds,headlines,merge,runCollection,saveInbox,inboxKey} from '../workers/news-inbox.js';
import worker from '../workers/index.js';

const now=Date.parse('2026-12-19T00:05:00Z');
const rss=`<rss><channel><item><title><![CDATA[Java &amp; JDK 29]]></title>
  <description><![CDATA[<p>private prose</p><link>https://untrusted.invalid/</link>]]></description>
  <link>https://openai.com/index/example/?ref=123#x</link>
  <pubDate>Fri, 18 Dec 2026 11:30:00 GMT</pubDate></item></channel></rss>`;
const atom=`<feed><entry><updated>2026-12-18T11:10:11Z</updated>
  <link rel="alternate" href="https://github.com/openai/codex/releases/tag/rust-v0.179.0" />
  <title>0.179.0</title><content type="html">release body</content></entry></feed>`;

test('RSS keeps only attributed metadata and classifies locally',()=>{
  const [item]=headlines(rss,feeds[0],now);
  assert.equal(item.title,'Java & JDK 29');
  assert.equal(item.topic,'Java');
  assert.equal(item.url,'https://openai.com/index/example/');
  assert.equal(item.updatedOnly,false);
  assert.doesNotMatch(JSON.stringify(item),/private prose|untrusted|123#/);
  for(const replacement of ['openai.com.invalid','user@openai.com','github.com'])
    assert.throws(()=>headlines(rss.replace('openai.com',replacement),feeds[0],now));
  assert.throws(()=>headlines('<!DOCTYPE rss>'+rss,feeds[0],now));
  assert.throws(()=>headlines(rss.replace('2026','2036'),feeds[0],now));
});

test('Atom only permits releases of the configured project and labels update dates',()=>{
  const feed=feeds.find(f=>f.name==='Codex');
  const [item]=headlines(atom,feed,now);
  assert.equal(item.updatedOnly,true);
  assert.equal(item.topic,'编程助手');
  assert.throws(()=>headlines(atom.replace('/codex/','/other/'),feed,now));
  assert.deepEqual(headlines(atom.replace('>0.179.0','>0.179.0-alpha.3'),feed,now),[]);
  assert.deepEqual(headlines(atom,feed,now+70*86400000),[]);
});

test('bounded queue deduplicates titles across blogs, preserves distinct project tags and expires',()=>{
  const [item]=headlines(rss,feeds[0],now);
  const items=Array.from({length:61},(_,n)=>({...item,url:item.url+n,title:'topic '+n}));
  assert.equal(merge([],items,now).length,60);
  assert.deepEqual(merge([item],[item,{...item,url:'https://blog.google/example'}],now),[item]);
  assert.deepEqual(merge([item],[],now+61*86400000),[]);
});

test('remove reviewed stories from both prior and fresh items, including alternate publisher URLs',()=>{
  const [item]=headlines(rss,feeds[0],now);
  const prior={...item,url:'https://openai.com/index/human-oversight-of-ai-research/'};
  const mirror={...item,url:'https://deepmind.google/blog/gemini-decision-2-a-frontier-decision-model'};
  assert.deepEqual(merge([prior],[mirror,item],now),[item]);
});

test('cron rotates through all feeds, keeps previous items on failure and never invokes a writer',async()=>{
  let body, writes=0;
  const kv={get:async(key)=>{assert.equal(key,inboxKey);return body && JSON.parse(body);},
    put:async(k,v,opts)=>{assert.equal(k,inboxKey);assert.ok(opts.expirationTtl);body=v;writes++;}};
  const seen=new Set();
  const send=async (url,opts)=>{
    assert.equal(opts.redirect,'error');
    seen.add(url);
    return url===feeds[0].url ? new Response(rss) : new Response('offline',{status:503});
  };
  const prior=globalThis.fetch;
  try {
    globalThis.fetch=send;
    await worker.scheduled({cron:'5,20,35,50 * * * *',scheduledTime:now},{NEWS_INBOX:kv});
    await runCollection(kv,now,send);
    assert.equal(writes,1);
    for(let h=1;h<=12;h++) await runCollection(kv,now+h*900000,async (url,opts)=>{
      if(h===12) throw Error('offline');
      return send(url,opts);
    });
    assert.equal(seen.size,feeds.length);
    const state=JSON.parse(body);
    assert.equal(state.items.length,1);
    assert.equal(state.sources.OpenAI.status,'error');
    assert.equal(state.sources.OpenAI.ok,now);
  } finally { globalThis.fetch=prior; }
});

function testKV(initial) {
  const values=new Map([[inboxKey,initial]]);
  return {values,get:async key=>structuredClone(values.get(key)),
    put:async (key,body)=>{ values.set(key,JSON.parse(body)); }};
}

test('monthly archive keeps used stories, mirrors, expired items and overflow across retries',async()=>{
  const [item]=headlines(rss,feeds[0],now);
  const items=Array.from({length:61},(_,n)=>({...item,url:item.url+n,title:'story '+n}));
  const state={items:[...items,
    {...item,url:'https://openai.com/index/voyager/'},
    {...item,url:'https://deepmind.google/blog/nano-banana-3-brings-precise-creative-control-to-your-images/'},
    {...item,url:item.url+'old',date:now-61*86400000},
    {...item,url:item.url+'other',title:'story 1'}],sources:{}};
  const kv=testKV(state);
  for(let i=0;i<2;i++) await saveInbox(kv,state,[],now);
  const live=kv.values.get(inboxKey);
  assert.equal(live.items.length,60);
  assert.deepEqual(live.months,['2026-12']);
  const history=kv.values.get('archive:v1:2026-12');
  assert.deepEqual(history.items.map(x=>x.reason).sort(),['capacity','covered','covered','duplicate','expired']);
  const next=Date.parse('2026-12-31T16:00:00Z');
  const incoming={...item,date:next,title:'fresh',url:item.url+'new'};
  await saveInbox(kv,live,[incoming],next);
  assert.deepEqual(kv.values.get(inboxKey).months,['2027-01','2026-12']);
  assert.equal(kv.values.get('archive:v1:2027-01').items.length,1);
});

test('archive failure keeps the original queue readable',async()=>{
  const [item]=headlines(rss,feeds[0],now);
  const state={items:[{...item,url:'https://openai.com/index/voyager'}],sources:{}};
  const kv=testKV(state);
  kv.put=async key=>{assert.equal(key,'archive:v1:2026-12');throw Error('archive failure');};
  await assert.rejects(saveInbox(kv,state,[],now),/archive failure/);
  assert.equal(kv.values.get(inboxKey).items.length,1);
});

test('DeepMind redirect lookup only accepts blog.google and reuses results',async()=>{
  const original='https://deepmind.google/blog/new-mirror/';
  const feed=rss.replace('https://openai.com/index/example/',original);
  for (const host of ['blog.google','blog.google.invalid','user@blog.google']) {
    const target='https://'+host+'/some-story/?ref=abc';
    const kv=testKV({items:[{...headlines(rss,feeds[0],now)[0],url:'https://blog.google/some-story',title:'Other headline'}],sources:{}});
    let checks=0;
    const send=async (url,opts)=>{
      if (url===feeds[2].url) return new Response(feed);
      assert.equal(url,original);
      assert.equal(opts.method,'HEAD');
      assert.equal(opts.redirect,'manual');
      checks++;
      return new Response(null,{status:301,headers:{location:target}});
    };
    for(const n of [2,14]) await runCollection(kv,now+n*900000,send);
    assert.equal(checks,1);
    assert.equal(kv.values.get(inboxKey).items.length,host==='blog.google'?1:2);
  }
});

test('distinct published originals stay out of the queue on replay',()=>{
  const [item]=headlines(rss,feeds[0],now);
  const seen=['voyager','gpt-ada-physics','next-generation-game-development'].map(slug=>
    ({...item,url:'https://openai.com/index/'+slug,title:slug}));
  assert.deepEqual(merge([],seen,now),[]);
});
