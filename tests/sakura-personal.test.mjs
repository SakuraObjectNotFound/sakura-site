import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequest } from '../workers/community.js';
import { SakuraBudget, budget } from '../workers/sakura-budget.js';
import { pricePage } from '../workers/sakura-price-check.js';
import { personalCatalog } from '../workers/sakura-personal.js';

const site='https://example.org', secret='test-personal-key-0001';
const free={vendor:'silicon',mode:'free',member:8};
const paid={...free,mode:'paid',model:'Qwen/Qwen3-14B'};
const deep={...paid,vendor:'deepseek',model:'deepseek-flash'};
const task={lang:'zh',question:'请解释什么是蓝牙'};
function page(f) {
  const models=['Qwen/Qwen3-8B',paid.model,'Qwen/Qwen3-32B','Qwen/Qwen3.5-4B',
    'PaddlePaddle/PaddleOCR-VL-1.5',...Array.from({length:20},(_,i)=>'X/Name'+i)]
    .map((modelName,i)=>({modelName,subType:'chat',currency:'¥',status:'normal',operationLabel:i===3?['限免']:[]}));
  const pricingApiItems=models.flatMap(({modelName},i)=>['input-tokens','output-tokens']
    .map(componentCode=>({playgroundName:modelName,componentCode,unitZhCnName:i===2?'unknown':'K tokens',
      realTimePriceCnyUnit:i===0?f.free:i===1||i===2?f.paid:'0'})));
  return '<script>self.__next_f.push('+JSON.stringify([1,JSON.stringify({models,pricingApiItems})])+')</script>';
}

function fixture(t) {
  const f={account:{member:8,invited:1},free:'0',paid:'0.002',status:200,storage:{},calls:[],prices:[],origin:[],site:[],sources:[]};
  const services=new Map();
  f.env={COMMUNITY_ORIGIN:'https://origin.invalid',COMMUNITY_PROXY_KEY:'fake-test-proxy',
    SAKURA_PERSONAL_KEYS:'1',SAKURA_SILICONFLOW_KEY:'site-placeholder',
    AI:{run:async(...args)=>f.site.push(args)},
    SAKURA_BUDGET:{idFromName:k=>k,get(id){
      if (!services.has(id)) {
        const db=f.storage[id]={};
        let serial=Promise.resolve();
        const object=new SakuraBudget({storage:{transaction(cb){
          // Simulate DO serialization, including concurrent redemptions.
          return serial=serial.then(()=>cb({
            put:(k,v)=>db[k]=structuredClone(v),get:k=>structuredClone(db[k]),delete:k=>delete db[k],
          }));
        }}});
        services.set(id,{fetch:(url,init)=>object.fetch(new Request(url,init))});
      }
      return services.get(id);
    }}};
  const fetchOrigin=async(url,init)=>{
    f.origin.push([url.href,init]);
    if (url.pathname==='/session') return Response.json(f.account);
    if (url.pathname==='/assistant/context') return Response.json({sources:f.sources});
    return Response.json({available:true,answer:'local'});
  };
  const old=globalThis.fetch;
  globalThis.fetch=async(url,init)=>{
    if (url===pricePage) {
      f.prices.push(init);
      return new Response(f.badPage?'offline':page(f));
    }
    f.calls.push({url,...init,body:JSON.parse(init.body)});
    if (f.fail) throw Error(secret);
    if (f.status!==200) return new Response(secret,{status:f.status});
    return Response.json({choices:[{message:{content:'测试答案'}}]});
  };
  t.after(()=>{globalThis.fetch=old;});
  f.ask=async(personal,options={})=>{
    const {key=secret,body=task,session='x',vendor=personal?.vendor,get=false}=options;
    const request=new Request(site+'/api/community/assistant'+(vendor?'?personal='+vendor:''),{
      method:get?'GET':'POST',headers:{Cookie:'__Host-sakura-community='+session.repeat(43),Origin:site,
        'Content-Type':'application/json',...(!get && key ? {Authorization:'Bearer '+key}:{})},
      body:get?undefined:JSON.stringify({...body,personal}),
    });
    const res=await onRequest({request,env:f.env,fetchOrigin});
    return {status:res.status,...await res.json()};
  };
  t.after(()=>{
    assert.deepEqual(f.site,[]);
    assert.ok(!JSON.stringify([f.storage,f.prices,f.origin]).includes(secret));
    assert.ok(!JSON.stringify(f.storage).includes(task.question));
    assert.ok(!JSON.stringify(f.prices).includes('Authorization'));
    for (const c of f.calls) {
      assert.equal(c.headers.Authorization,'Bearer '+secret);
      assert.equal(c.redirect,'error');
      assert.ok(!JSON.stringify(c.body).includes(secret));
    }
  });
  return f;
}

test('feature is off by default and private to eligible members with a valid personal request',async t=>{
  const f=fixture(t);
  delete f.env.SAKURA_PERSONAL_KEYS;
  assert.equal((await f.ask(free)).status,403);
  assert.equal((await f.ask(undefined,{get:true})).personal,undefined);
  f.env.SAKURA_PERSONAL_KEYS='1';
  f.account.invited=0;
  assert.equal((await f.ask(paid,{get:true})).available,false);
  assert.equal((await f.ask(paid)).status,403);
  f.account.invited=1;
  assert.equal((await f.ask(undefined,{get:true})).personal,true);
  for (const p of [{...free,member:7},{...free,model:paid.model},{...free,vendor:'deepseek'},{...free,vendor:'https://bad.example'}])
    assert.equal((await f.ask(p)).status,403);
  for (const options of [{key:''},{vendor:'deepseek'},{body:{...task,testProvider:'silicon'}},
      {body:{lang:'zh',id:7,mode:'review',revision:1}}]) assert.equal((await f.ask(free,options)).status,403);
  assert.equal((await f.ask(undefined)).status,403);
  assert.equal(f.prices.length,0);
  assert.equal(f.calls.length,0);
});

test('personal free auto uses own zero-price routes only, independent of site quota and cooldown',async t=>{
  const f=fixture(t);
  const a=await f.ask(free);
  assert.equal(a.model,'Qwen/Qwen3-8B');
  assert.equal(a.answer,'测试答案');
  assert.equal(a.quote,undefined);
  assert.equal(f.calls.length,1);
  const status=await budget(f.env,{op:'status'});
  assert.deepEqual(status.metrics,{});
  assert.deepEqual(status.usage,{});
  f.status=401;
  assert.equal((await f.ask(free)).error,'credential');
  assert.equal(f.calls.length,2);
  assert.equal((await budget(f.env,{op:'status'})).silicon.silicon.ready,true);
  f.account.member=9; f.status=200;
  assert.equal((await f.ask({...free,member:9})).answer,'测试答案');
  assert.equal(f.calls.length,3);
  assert.ok(f.calls.every(c=>c.url==='https://api.siliconflow.cn/v1/chat/completions' && c.body.model===a.model));
});

test('zero-price gate blocks promotions, unverified tools, changed rates and paid injection',async t=>{
  const f=fixture(t);
  const catalog=await personalCatalog(new Request(site),'silicon');
  assert.deepEqual(Object.keys(catalog.free),['silicon','sfOCR']);
  assert.deepEqual(catalog.paid,{[paid.model]:{input:2,output:2}});
  assert.deepEqual((await f.ask(paid,{get:true})).models,[paid.model]);
  f.free='1';
  await f.ask(free);
  await f.ask(free,{body:{...task,action:'draw'}});
  assert.equal((await f.ask({...paid,model:'constructor'})).error,'model');
  assert.equal((await f.ask({...deep,model:paid.model})).error,'model');
  f.badPage=true;
  assert.equal((await f.ask(paid)).error,'prices');
  assert.equal(f.calls.length,0);
});

test('free OCR uses a personal credential without exposing files or credentials to the origin',async t=>{
  const f=fixture(t);
  const attachment={type:'image/png',content:btoa('\x89PNG\r\n\x1a\n'+'x'.repeat(28))};
  const body={...task,question:'识别文字',action:'ocr',attachment};
  const answer=await f.ask(free,{body});
  assert.equal(answer.provider,'sfOCR');
  assert.equal(answer.quote,undefined);
  assert.equal(f.calls.length,1);
  assert.equal(f.calls[0].body.model,'PaddlePaddle/PaddleOCR-VL-1.5');
  assert.ok(!JSON.stringify([f.origin,f.storage]).includes(attachment.content));
  assert.equal((await f.ask(paid,{body})).error,'text');
  assert.equal(f.calls.length,1);
});

test('personal questions never silently borrow the site key or auto-upgrade after a 429',async t=>{
  const f=fixture(t);
  f.status=429;
  assert.equal((await f.ask(free)).error,'limited');
  assert.equal(f.calls.length,1);
  assert.equal(f.calls[0].body.model,'Qwen/Qwen3-8B');
  assert.equal((await f.ask(deep,{body:{...task,question:'现在几点'}})).provider,'clock');
  assert.equal(f.calls.length,1);
  assert.equal(f.origin.some(([url])=>url.endsWith('/assistant')),false);
});

test('paid quote makes zero inference calls, changed question, key, session, member or price fails',async t=>{
  const f=fixture(t);
  const {quote}=await f.ask(paid);
  assert.equal(quote.input,2);
  assert.equal(quote.maxOutput,512);
  assert.ok(quote.expires>Date.now());
  const next=async()=>({...paid,ticket:(await f.ask(paid)).quote.ticket});
  assert.equal((await f.ask({...paid,ticket:quote.ticket},{key:'test-personal-key-0002'})).error,'expired');
  assert.equal((await f.ask(await next(),{body:{...task,question:'请解释什么是天空'}})).error,'expired');
  assert.equal((await f.ask(await next(),{session:'y'})).error,'expired');
  const approved=await next();
  f.account.member=9;
  assert.equal((await f.ask(approved)).status,403);
  assert.equal((await f.ask({...approved,member:9})).error,'expired');
  f.account.member=8;
  f.paid='0.003';
  assert.equal((await f.ask(approved)).error,'expired');
  assert.equal(f.calls.length,0);
  assert.equal(f.origin.some(([url])=>url.endsWith('/assistant')),false);
});

test('a change to retrieved text invalidates a previously quoted prompt',async t=>{
  const f=fixture(t);
  f.sources=[{title:'测试',text:'这是文章一',url:'https://example.org/a'}];
  const body={...task,question:'本站有哪些技术文章？'};
  const {quote}=await f.ask(deep,{body});
  assert.equal(quote.sources,1);
  f.sources[0].text='另一篇内容';
  assert.equal((await f.ask({...deep,ticket:quote.ticket},{body})).error,'expired');
  assert.equal(f.calls.length,0);
});

test('only one simultaneous paid confirmation wins and replay never dispatches twice',async t=>{
  const f=fixture(t);
  const {quote}=await f.ask(paid);
  const send=()=>f.ask({...paid,ticket:quote.ticket});
  const answers=await Promise.all([send(),send()]);
  assert.deepEqual(answers.map(a=>a.status).sort(),[200,409]);
  assert.equal((await send()).error,'expired');
  assert.equal(f.prices.length,2);
  assert.equal(f.calls.length,1);
  assert.equal(f.calls[0].body.model,paid.model);
  assert.equal(f.calls[0].body.max_tokens,quote.maxOutput);
  assert.equal(f.calls[0].url,'https://api.siliconflow.cn/v1/chat/completions');
});

test('DeepSeek paid timeout consumes the approval and never retries or discloses provider errors',async t=>{
  const f=fixture(t);
  const {quote}=await f.ask(deep);
  assert.equal(quote.input,2);
  assert.equal(f.calls.length,0);
  f.fail=true;
  const approved={...deep,ticket:quote.ticket};
  const answer=await f.ask(approved);
  assert.equal(answer.error,'provider');
  assert.ok(!JSON.stringify(answer).includes(secret));
  assert.equal((await f.ask(approved)).error,'expired');
  assert.equal(f.calls.length,1);
  assert.equal(f.calls[0].url,'https://api.deepseek.com/chat/completions');
  assert.equal(f.prices.length,0);
});

test('paid models reject media, expired or superseded confirmations and global opt-out',async t=>{
  const f=fixture(t);
  assert.equal((await f.ask(deep,{body:{...task,action:'draw'}})).error,'text');
  const old=await f.ask(deep);
  const {quote}=await f.ask(deep);
  assert.equal((await f.ask({...deep,ticket:old.quote.ticket})).error,'expired');
  const db=Object.entries(f.storage).find(([k])=>k.startsWith('sakura-personal-'))[1];
  db['confirmation-v1'].expires=Date.now()-1;
  assert.equal((await f.ask({...deep,ticket:quote.ticket})).error,'expired');
  const fresh=await f.ask(deep);
  await budget(f.env,{op:'mode',mode:'local',version:0});
  assert.equal((await f.ask({...deep,ticket:fresh.quote.ticket})).status,403);
  assert.equal((await f.ask(free)).status,403);
  assert.equal(f.calls.length,0);
});
