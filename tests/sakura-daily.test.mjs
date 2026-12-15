import test from 'node:test';
import assert from 'node:assert/strict';
import {SakuraBudget,budget} from '../workers/sakura-budget.js';
import {chinaDay,collectPrices,parsePrices,pricePage,releasePage} from '../workers/sakura-price-check.js';
import {runDaily} from '../workers/sakura-daily.js';
import worker from '../workers/index.js';

const model='Qwen/Qwen3-8B';
const today=Date.parse('2026-12-15T00:15:00Z');
const day=86400000;
function page(price='0.000000') {
  const models=[model,...Array.from({length:25},(_,i)=>'Vendor/Name'+i)].map((modelName,i)=>({
    modelName,subType:'chat',currency:'¥',status:'normal',operationLabel:i===1?['限免']:[]
  }));
  const pricingApiItems=models.flatMap(({modelName},i)=>['input-tokens','output-tokens']
    .filter(k=>i!==2 || k==='input-tokens').map(componentCode=>({playgroundName:modelName,componentCode,
      realTimePriceCnyUnit:i===0?price:i===3?'0.001':'0'})));
  const text=JSON.stringify({models,pricingApiItems});
  return '<script>self.__next_f.push('+JSON.stringify([1,text])+')</script>';
}
function fixture() {
  const db=new Map();
  const stub=new SakuraBudget({storage:{transaction:fn=>fn({
    get:k=>structuredClone(db.get(k)),put:(k,v)=>db.set(k,structuredClone(v)),
  })}});
  const env={SAKURA_BUDGET:{idFromName:k=>k,get:()=>({fetch:(url,init)=>stub.fetch(new Request(url,init))})},SAKURA_SILICONFLOW_KEY:'test-only'};
  const f={env,db,price:'0',calls:[]};
  f.send=async (url,init)=>{
    if(url===pricePage) return new Response(f.fail?'oops':page(f.price));
    if(url===releasePage) return new Response('2026.12.15 模型下线公告');
    f.calls.push([url,init.body]);
    return Response.json({choices:[{message:{content:'模型价格已核对。'}}]});
  };
  return f;
}
test('only complete regular zero pricing counts, invalid pages fail closed',()=>{
  const rows=parsePrices(page());
  assert.equal(rows[model],'zero');
  assert.equal(rows['Vendor/Name0'],'promo');
  assert.equal(rows['Vendor/Name1'],'review');
  assert.equal(rows['Vendor/Name2'],'paid');
  assert.equal(parsePrices(page(null))[model],'unknown');
  assert.throws(()=>parsePrices('<html>new layout</html>'));
  assert.equal(chinaDay(Date.parse('2026-12-15T16:00:00Z')),'2026-12-16');
});
test('cron deduplicates with bootstrap, budgets one inference and does not pass visitor data',async()=>{
  const f=fixture();
  assert.equal(typeof worker.scheduled,'function');
  await runDaily(f.env,today,f.send);
  assert.equal(await runDaily(f.env,today+10000,f.send),'already_checked');
  assert.equal(f.calls.length,1);
  assert.doesNotMatch(JSON.stringify(f.calls),/test-only|Cookie|visitor/);
  assert.equal(f.db.get('budget').usage.silicon,1);
  const a=await budget(f.env,{op:'priceRead'});
  assert.equal(a.last.summaryState,'ok');
  f.price='0.03';
  await runDaily(f.env,today+day,f.send);
  const b=await budget(f.env,{op:'priceRead'});
  assert.deepEqual(b.last.removed,[model]);
  assert.equal(b.last.summary,'');
  assert.equal(f.calls.length,1);
  f.fail=true;
  await assert.rejects(runDaily(f.env,today+2*day,f.send));
  const c=await budget(f.env,{op:'priceRead'});
  assert.equal(c.status,'failed');
  assert.deepEqual(c.last,b.last);
});
test('off, local, unconfigured and hard-off settings avoid inference',async()=>{
  for(const mode of ['local','off','unconfigured','locked']){
    const f=fixture();
    if(mode==='unconfigured') delete f.env.SAKURA_SILICONFLOW_KEY;
    else if(mode==='locked') f.env.SEARCH_AI='off';
    else await budget(f.env,{op:'mode',version:0,mode});
    assert.equal(await runDaily(f.env,today,f.send),'rules');
    assert.equal(f.calls.length,0);
  }
});
test('public feed failure still permits a verifiable price list and new models do not edit settings',async()=>{
  const data=await collectPrices({now:today,previous:{zero:[],date:'2026-12-14'},
    send:async url=>new Response(url===pricePage?page():'missing')});
  assert.ok(data.added.includes(model));
  assert.deepEqual(data.enabled,['silicon']);
  assert.deepEqual(data.notes,[]);
});
