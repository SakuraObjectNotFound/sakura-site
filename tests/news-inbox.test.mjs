import test from 'node:test';
import assert from 'node:assert/strict';
import {feeds,headlines,merge,runCollection,inboxKey} from '../workers/news-inbox.js';
import worker from '../workers/index.js';

const now=Date.parse('2026-12-19T00:45:00Z');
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
  const items=Array.from({length:60},(_,n)=>({...item,url:item.url+n,title:'topic '+n}));
  assert.equal(merge([],items,now).length,30);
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
    await worker.scheduled({cron:'45 * * * *',scheduledTime:now},{NEWS_INBOX:kv});
    await runCollection(kv,now,send);
    assert.equal(writes,1);
    for(let h=1;h<=12;h++) await runCollection(kv,now+h*3600000,async (url,opts)=>{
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
