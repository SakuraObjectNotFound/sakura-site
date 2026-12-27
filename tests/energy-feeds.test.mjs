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
  const atom='<entry><updated>2026-08-16T02:02:02Z</updated><link href="https://github.com/emqx/emqx/releases/tag/v1"/><title>Version 1</title><content>PRIVATE</content></entry>';
  assert.equal(parseIndex(feeds[4],atom,when)[0].track,'cloud');
  assert.throws(()=>parseIndex(feeds[5],atom,when));
  const sam=atom.replace('emqx/emqx','NatLabRockies/SAM');
  assert.equal(parseIndex(feeds[3],sam,when)[0].track,'storage');
});
test('Energy schedule is separate from AI, bounded and retains prior rows across errors. Public readers cannot trigger refreshes',async t=>{
  let saved='',calls=0,puts=0;
  const kv={
    async get(key,type){assert.equal(key,'energy:public:v1');return saved && type==='json'?JSON.parse(saved):saved},
    async getWithMetadata(key,type){return {value:await this.get(key,type),metadata:null}},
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

const hour=3600000;
const modified='Thu, 20 Aug 2026 10:00:00 GMT';
function memoryIndex(){
  return {
    value:null,metadata:null,puts:0,
    async get(){return this.value},
    async getWithMetadata(key,type){
      assert.equal(key,'energy:public:v1');
      assert.equal(type,'json');
      return {value:JSON.parse(this.value),metadata:this.metadata};
    },
    async put(key,value,{metadata}){
      assert.equal(key,'energy:public:v1');
      assert.ok(Buffer.byteLength(JSON.stringify(metadata))<=1024);
      this.value=value;
      this.metadata=metadata;
      this.puts++;
    }
  };
}
function sourcePage(url,headers){
  const i=feeds.findIndex(([,href])=>href===url);
  assert.ok(i>=0);
  const body=i<2?fixture:i===2?'<a href="20260813/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa/c.html">关于电力市场的通知</a>':
    '<entry><updated>2026-08-16T02:02:02Z</updated><link href="'+url.replace('.atom','/tag/v1')+'"/><title>Version 1</title></entry>';
  return new Response(body,{headers});
}
test('304 retains the complete public directory, refreshes timestamps and keeps private validators bound to each URL',async()=>{
  const kv=memoryIndex(),tag='W/"private-source"';
  await syncEnergy(kv,when,async(url,{headers})=>{
    assert.equal(headers['If-None-Match'],undefined);
    assert.equal(headers['If-Modified-Since'],undefined);
    return sourcePage(url,{ETag:url===feeds[0][1]?tag:'*','Last-Modified':modified});
  });
  const first=JSON.parse(kv.value);
  assert.equal(first.items.length,feeds.length);
  await syncEnergy(kv,when+6*hour-1,async()=>assert.fail('early'));
  assert.equal(kv.puts,1);
  await syncEnergy(kv,when+6*hour,async(url,{headers,signal,redirect})=>{
    assert.equal(redirect,'error');
    assert.ok(signal instanceof AbortSignal);
    assert.equal(headers['If-None-Match'],url===feeds[0][1]?tag:undefined);
    assert.equal(headers['If-Modified-Since'],url===feeds[0][1]?undefined:modified);
    return new Response(null,{status:304});
  });
  const response=await energyIndex(new Request('https://example.org/api/energy'),kv);
  const data=await response.json();
  assert.deepEqual(data.items,first.items);
  assert.equal(data.checkedAt,when+6*hour);
  assert.ok(data.sources.every(s=>s.ok&&s.lastSuccess===data.checkedAt));
  assert.equal(kv.metadata[feeds[0][1]],tag);
  assert.doesNotMatch(kv.value,/private-source|Thu, 20 Aug|etag|modified/i);
  assert.equal(response.headers.get('etag'),null);
  assert.equal(response.headers.get('last-modified'),null);
  // A successful replacement without validators clears the old metadata.
  await syncEnergy(kv,when+12*hour,async url=>url===feeds[0][1]
    ?new Response(fixture.replace('试点','示范')):new Response(null,{status:304}));
  assert.equal(JSON.parse(kv.value).items.find(item=>item.source==='ndrc').title,'储能示范');
  assert.equal(kv.metadata[feeds[0][1]],undefined);
});
test('Timeout, excessive size, invalid pages and unsolicited 304 keep prior data and one-hour backoff',async()=>{
  const kv=memoryIndex(),tag='W/"'+'x'.repeat(96)+'"';
  await syncEnergy(kv,when,async url=>sourcePage(url,{ETag:tag}));
  const initial=JSON.parse(kv.value);
  assert.equal(Object.keys(kv.metadata).length,feeds.length);
  delete kv.metadata[feeds[4][1]];
  kv.metadata[feeds[5][1]]='*';
  await syncEnergy(kv,when+6*hour,async(url,{headers})=>{
    const i=feeds.findIndex(([,href])=>url===href);
    if(i===0)throw new DOMException('timeout','TimeoutError');
    if(i===1)return new Response(fixture+' '.repeat(512*1024));
    if(i===2)return new Response('offline',{status:502});
    if(i===3)return new Response('invalid',{headers:{ETag:'"unparsed"'}});
    assert.equal(headers['If-None-Match'],undefined);
    return new Response(null,{status:304});
  });
  const stale=JSON.parse(kv.value);
  assert.deepEqual(stale.items,initial.items);
  assert.ok(stale.sources.every(s=>!s.ok&&s.lastSuccess===when));
  assert.equal(kv.metadata[feeds[3][1]],tag);
  await syncEnergy(kv,when+7*hour-1,async()=>assert.fail('early'));
  assert.equal(kv.puts,2);
  await syncEnergy(kv,when+7*hour,async(url,{headers})=>headers['If-None-Match']===tag
    ?new Response(null,{status:304}):sourcePage(url,{}));
  const recovered=JSON.parse(kv.value);
  assert.ok(recovered.sources.every(s=>s.ok&&s.lastSuccess===when+7*hour));
  assert.deepEqual(recovered.items,initial.items);
});
