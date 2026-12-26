import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../workers/index.js';
import {feeds,parseIndex,syncEnergy,energyIndex} from '../workers/energy-feeds.js';
const when=Date.UTC(2026,7,21);
const fixture='<a href="./202608/t20260817_14355.html">储能试点</a>';
test('Only known dated public sources are indexed. Foreign URLs, scripts, irrelevant topics and repeated links are dropped',()=>{
  const list=parseIndex(feeds[0],fixture.repeat(2)+fixture.replace('./','https://elsewhere.test/')+fixture.replace('./','javascript:')+
    fixture.replace('储能','餐饮').replace('14355','14555')+fixture.replace('20260817','20260925'),when);
  assert.equal(list.length,1);
  assert.equal(list[0].href,'https://www.ndrc.gov.cn/xxgk/zcfb/tz/202608/t20260817_14355.html');
  assert.equal(list[0].track,'storage');
  assert.equal(list[0].day,'2026-08-17');
  assert.throws(()=>parseIndex(feeds[1],'<html>unavailable</html>',when));
  const nea='<a href="20260813/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa/c.html">关于电力市场的通知</a>';
  assert.equal(parseIndex(feeds[2],nea,when)[0].track,'market');
  const brief='<item><title>Battery storage</title><link>https://www.eia.gov/todayinenergy/detail.php?id=1234</link><pubDate>Thu, 06 Aug 2026 09:00:00 EDT</pubDate></item>';
  assert.equal(parseIndex(feeds[3],brief,when)[0].track,'storage');
  assert.equal(parseIndex(feeds[3],brief.replace('Battery','Natural gas'),when).length,0);
  const atom='<entry><updated>2026-08-16T02:02:02Z</updated><link href="https://github.com/emqx/emqx/releases/tag/v1"/><title>Version 1</title><content>PRIVATE</content></entry>';
  assert.equal(parseIndex(feeds[4],atom,when)[0].track,'cloud');
  assert.throws(()=>parseIndex(feeds[5],atom,when));
});
test('Energy schedule is separate from AI, bounded and retains prior rows across errors. Public readers cannot trigger refreshes',async t=>{
  let saved='',calls=0,puts=0;
  const kv={
    async get(key,type){assert.equal(key,'energy:public:v1');return saved && type==='json'?JSON.parse(saved):saved},
    async put(key,s){assert.equal(key,'energy:public:v1');saved=s;puts++}
  };
  const fetcher=async(url,o)=>{
    calls++;
    assert.ok(feeds.some(([,u])=>url===u));
    assert.equal(o.redirect,'error');
    return new Response(url===feeds[0][1]?fixture:'offline');
  };
  t.mock.method(globalThis,'fetch',fetcher);
  const get=new Request('https://example.org/api/energy?source=arbitrary');
  assert.equal((await (await worker.fetch(get,{NEWS_INBOX:kv},{})).json()).checkedAt,null);
  assert.equal(calls,0);
  await worker.scheduled({cron:'*/15 * * * *',scheduledTime:when},{NEWS_INBOX:kv});
  assert.equal(calls,feeds.length);
  await syncEnergy(kv,when+900000,fetcher);
  assert.equal(puts,1);
  await syncEnergy(kv,when+3600000,async()=>new Response('unavailable',{status:502}));
  const data=await (await energyIndex(get,kv)).json();
  assert.equal(data.items.length,1);
  assert.equal(data.sources[0].ok,false);
  assert.equal(data.sources[0].lastSuccess,when);
  assert.equal((await energyIndex(new Request(get,{method:'POST'}),kv)).status,405);
  assert.equal(await (await energyIndex(new Request(get,{method:'HEAD'}),kv)).text(),'');
});
