import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequest } from '../workers/community.js';
import { SakuraBudget, limits, transition } from '../workers/sakura-budget.js';
import { generate, providers, prompt, output, maxInputBytes } from '../workers/sakura-models.js';
import { rank, needsFeeds } from '../workers/sakura-search.js';

const site = 'https://example.org';
const owner = {member:9, name:'Owner', moderator:2, invited:0, setup:0};
const member = {member:8, name:'Reader', moderator:0, invited:1, setup:0};
const question = {lang:'zh', question:'孔乙己是谁写的？'};
const entry = {id:42,revision:3,body:'邮箱 user@example.org，能解决加载慢的问题吗？',moderator:0};
const article = {title:'孔乙己',text:'鲁迅 · 咸亨酒店的故事',date:'',href:'/zh/reading/231-kong-yiji/'};

function fixture(account = owner) {
  let state;
  const calls = [], origins = [];
  const ctx = {storage:{transaction:async fn => fn({
    get:async () => structuredClone(state), put:async (_, value) => {state = structuredClone(value);},
  })}};
  const stub = new SakuraBudget(ctx);
  const env = {
    SAKURA_BUDGET:{idFromName:s=>s,get:()=>({ fetch:(url,init)=>stub.fetch(new Request(url,init)) })},
    COMMUNITY_ORIGIN:'https://server.invalid', COMMUNITY_PROXY_KEY:'test-secret',
    AI:{run:async (id, args) => {
      calls.push({id,args});
      const content = JSON.parse(args.messages[1].content).comment ? '建议检查广告内容。' : '作者是鲁迅。[1]';
      return {choices:[{message:{content},finish_reason:'stop'}]};
    }},
    ASSETS:{fetch:async url => Response.json(url.endsWith('catalog.json')
      ? [[article.href,article.title,article.date,article.text]] : [article])},
  };
  const f = {env,calls,origins,account,entry:{...entry},state:()=>state};
  async function fetchOrigin(url, init) {
    assert.equal(init.headers['X-Community-Key'],'test-secret');
    assert.match(init.headers.Cookie,/^__Host-sakura-community=/);
    origins.push(url.pathname);
    if (url.pathname === '/session') return Response.json(f.account);
    if (url.pathname === '/assistant/context') {
      const body = JSON.parse(init.body);
      if (body.mode === 'ask') return Response.json({sources:[]});
      assert.equal(body.id,42);
      return body.revision === f.entry.revision ? Response.json({comment:f.entry.body,lang:'zh'}) : Response.json({}, {status:409});
    }
    assert.equal(url.pathname,'/assistant');
    return Response.json({available:true,answer:'本地',sources:[]});
  }
  f.run = async (data, admin = false, origin = site) => {
    const request = new Request(site + '/api/community/' + (admin ? 'admin/sakura':'assistant'),{
      method:data ? 'POST':'GET', headers:{Cookie:'__Host-sakura-community=' + 'x'.repeat(43),
        Origin:origin,'Content-Type':'application/json'},body:data ? JSON.stringify(data) : undefined,
    });
    const res = await onRequest({request,env,fetchOrigin});
    return {code:res.status,...await res.json()};
  };
  return f;
}

test('Sakura admits owner without invite and invited reader, never forwards credentials or raw excerpts', async () => {
  for (const user of [owner,member]) {
    const f = fixture(user);
    assert.equal((await f.run()).available,true);
    assert.equal(f.calls.length,0);
    const a = await f.run({...question,model:'paid',lang:'en'});
    assert.equal(a.provider,'glm');
    assert.equal(a.answer,'作者是鲁迅。[1]');
    assert.equal(a.sources[0].text,undefined);
    assert.equal(f.calls[0].id,'@cf/zai-org/glm-4.7-flash');
    assert.equal(f.calls[0].args.max_completion_tokens,512);
    assert.doesNotMatch(JSON.stringify(f.calls),/Reader|Owner|test-secret|community=|paid/);
    assert.doesNotMatch(JSON.stringify(f.state()),/孔乙己|鲁迅|Owner|Reader/);
    assert.equal(f.state().usage.cloudflare,1);
  }
});

test('deny guests, uninvited accounts, incomplete profiles, spoofed posts, non-owner controls', async () => {
  for (const u of [{name:null},{...member,invited:0},{...owner,setup:1}]) {
    const f = fixture(u);
    assert.equal((await f.run()).available,false);
    assert.equal((await f.run(question)).code,403);
    assert.equal((await f.run(undefined,true)).code,403);
    assert.equal(f.calls.length,0);
  }
  const f = fixture(member);
  assert.equal((await f.run({mode:'reply',lang:'zh',id:42,revision:3})).code,403);
  assert.equal((await f.run({mode:'off',version:0},true)).code,403);
  assert.equal((await f.run(question,false,'https://other.invalid')).code,403);
  assert.equal((await f.run({question:'a',lang:'en'})).code,400);
  assert.equal(f.calls.length,0);
});

test('admin control is versioned, switchable, and cannot dispatch unauthorized providers',async () => {
  const f = fixture();
  assert.equal((await f.run(undefined,true)).mode,'auto');
  assert.equal((await f.run({mode:'google',version:0},true)).code,400);
  assert.equal((await f.run({mode:'local',version:0},true)).mode,'local');
  assert.equal((await f.run(question)).provider,'local');
  assert.equal((await f.run({mode:'off',version:0},true)).code,409);
  assert.equal((await f.run({mode:'off',version:1},true)).mode,'off');
  assert.equal((await f.run(question)).available,false);
  assert.equal((await f.run()).available,false);
  assert.equal(f.calls.length,0);
  await f.run({mode:'gemma',version:2},true);
  assert.equal((await f.run(question)).provider,'gemma');
  assert.equal((await f.run(undefined,true)).reserved,80);
  f.env.SEARCH_AI='off';
  assert.equal((await f.run()).available,false);
});

test('failed calls remain charged, cooldown skips bad providers, fail closed on budget loss',async()=>{
  const f=fixture();
  f.env.AI.run=async()=>{throw Error('offline')};
  assert.equal((await f.run(question)).provider,'local');
  assert.equal(f.state().usage.cloudflare,2);
  assert.equal((await f.run(question)).provider,'local');
  assert.equal(f.state().usage.cloudflare,2);
  f.env.SAKURA_BUDGET.get=()=>{throw Error('offline')};
  assert.equal((await f.run(question)).available,false);
  assert.equal(f.calls.length,0);
});

test('Cloudflare daily budget is shared across models, survives mode changes, resets at UTC midnight',()=>{
  let state;
  function run(data,time=0) {
    const next=transition(state,data,time);
    if(next.write) state=next.state;
    return next.result;
  }
  for(let i=0;i<limits.cloudflare;i++) assert.ok(run({op:'reserve',id:i%2?'gemma':'glm',version:0}).ok);
  assert.equal(run({op:'status'}).reserved,7200);
  run({op:'mode',mode:'gemma',version:0});
  assert.equal(run({op:'reserve',id:'gemma',version:1},86399999).ok,false);
  assert.equal(run({op:'reserve',id:'gemma',version:1},86400000).ok,true);
  assert.equal(run({op:'status'},86400001).mode,'gemma');
});

test('per-member, global minute and daily limits work independently of provider rotation',()=>{
  let state;
  for(let i=0;i<21;i++) {
    const {state:next,result}=transition(state,{op:'start',user:'x'},Math.floor(i/5)*60000);
    assert.equal(result.ok,i<20);
    state=next;
  }
  state=undefined;
  for(let i=0;i<=15;i++) {
    const {state:next,result}=transition(state,{op:'start',user:'x'+i},0);
    assert.equal(result.ok,i<15);
    state=next;
  }
  assert.equal(transition(state,{op:'start',user:'y'},60000).result.ok,true);
});

test('moderation uses the actual public revision and rechecks account and revision after generation',async()=>{
  const f=fixture();
  const data={mode:'reply',id:42,lang:'zh',revision:3,comment:'forged'};
  f.env.AI.run=async (id,args)=>{
    assert.doesNotMatch(JSON.stringify(args),/forged|user@example/);
    assert.match(JSON.stringify(args),/加载慢/);
    return {response:'遇到加载慢的时候使用的是什么浏览器？'};
  };
  assert.match((await f.run(data)).suggestion,/浏览器/);
  assert.equal((await f.run({...data,revision:2})).code,409);
  f.env.AI.run=async()=>{f.entry.revision++;return {response:'测试'}};
  assert.equal((await f.run(data)).code,409);
  f.env.AI.run=async()=>{f.account={name:null};return {response:'作者是鲁迅。'}};
  assert.equal((await f.run(question)).code,403);
});

test('external APIs require explicit configuration, never handle comments, Google restricted by country',async()=>{
  const env={SAKURA_ZHIPU_KEY:'z',SAKURA_SILICONFLOW_KEY:'s',SAKURA_GEMINI_KEY:'g'};
  assert.deepEqual(providers(env,'US'),{});
  Object.assign(env,{SAKURA_ZAI_FREE_KEY:'international',SAKURA_ZHIPU_FREE:'1',SAKURA_GEMINI_FREE:'1',SAKURA_SILICONFLOW_FREE_MODEL:'paid'});
  assert.deepEqual(providers(env,'CN'),{zai:'glm-4.7-flash',zhipu:'glm-4.7-flash'});
  env.SAKURA_SILICONFLOW_FREE_MODEL='Qwen/Qwen3-8B';
  assert.deepEqual(providers(env,'US',true),{});
  assert.equal(providers(env,undefined).google,undefined);
  for(const [key,model] of Object.entries(providers(env,'US'))) {
    const res = await generate(env,key,model,[],1000,async(url,init)=>{
      assert.equal(init.redirect,'error');
      assert.ok(url.startsWith('https://'));
      if(key === 'zai') {
        assert.equal(url,'https://api.z.ai/api/paas/v4/chat/completions');
        assert.equal(init.headers.Authorization,'Bearer international');
      }
      assert.equal(JSON.parse(init.body).model,model);
      assert.equal(init.headers.Cookie,undefined);
      return Response.json({response:'ok'});
    });
    assert.equal(res.response,'ok');
  }
});

test('dedicated Zhipu and Z.ai keys use separate endpoints and budgets without extra flags', async t => {
  const f = fixture();
  Object.assign(f.env, {SAKURA_ZHIPU_FREE_KEY:'domestic-test', SAKURA_ZAI_FREE_KEY:'international-test'});
  const requests = [];
  t.mock.method(globalThis,'fetch',async (url,init) => {
    requests.push([url,init.headers.Authorization,JSON.parse(init.body).model]);
    return Response.json({choices:[{message:{content:'鲁迅。[1]'},finish_reason:'stop'}]});
  });
  const overview = await f.run(undefined,true);
  assert.equal(overview.models.zhipu,'glm-4.7-flash');
  assert.equal(overview.models.zai,'glm-4.7-flash');
  assert.doesNotMatch(JSON.stringify(overview),/domestic-test|international-test/);
  assert.deepEqual(providers(f.env,'CN',true),providers({AI:f.env.AI},'CN',true));
  for (const [version,mode] of ['zhipu','zai'].entries()) {
    assert.equal((await f.run({mode,version},true)).mode,mode);
    assert.equal((await f.run(question)).provider,mode);
  }
  assert.deepEqual(requests,[
    ['https://open.bigmodel.cn/api/paas/v4/chat/completions','Bearer domestic-test','glm-4.7-flash'],
    ['https://api.z.ai/api/paas/v4/chat/completions','Bearer international-test','glm-4.7-flash'],
  ]);
  assert.deepEqual(f.state().usage,{zhipu:1,zai:1});
});

test('Zhipu respects explicit disable, empty values, legacy opt-in and free-model key precedence', async () => {
  const legacy = {SAKURA_ZHIPU_KEY:'old-test'};
  const dedicated = {SAKURA_ZHIPU_FREE_KEY:' new-test '};
  for (const env of [legacy,{SAKURA_ZHIPU_FREE_KEY:'  '},{...dedicated,SAKURA_ZHIPU_FREE:'0'}]) {
    assert.equal(providers(env,'CN').zhipu,undefined);
    await assert.rejects(generate(env,'zhipu','glm-4.7-flash',[],1000,async()=>assert.fail('disabled')),/provider unavailable/);
  }
  for (const [keys,expected] of [[legacy,'old-test'],[{...legacy,...dedicated},'new-test']]) {
    const env = {...keys,SAKURA_ZHIPU_FREE:'1'};
    const model = providers(env,'CN').zhipu;
    assert.equal(model,'glm-4.7-flash');
    await generate(env,'zhipu',model,[],1000,async (url,init) => {
      assert.equal(init.headers.Authorization,'Bearer '+expected);
      return Response.json({});
    });
  }
  await assert.rejects(generate(dedicated,'zhipu','glm-4.7-flashx',[],1000,async()=>assert.fail('paid')),/provider unavailable/);
});

test('Z.ai has its own key, preferred route and daily pool, with fallback to Cloudflare', async t => {
  const f = fixture();
  assert.equal((await f.run({mode:'zai',version:0},true)).code,400);
  f.env.SAKURA_ZAI_FREE_KEY = 'zai-test';
  assert.equal((await f.run({mode:'zai',version:0},true)).mode,'zai');
  const sends = [];
  t.mock.method(globalThis,'fetch',async (url,init) => {
    sends.push({url,init});
    return Response.json({choices:[{message:{content:'鲁迅写的。[1]'},finish_reason:'stop'}]});
  });
  assert.equal((await f.run(question)).provider,'zai');
  assert.equal(sends[0].url,'https://api.z.ai/api/paas/v4/chat/completions');
  assert.equal(JSON.parse(sends[0].init.body).model,'glm-4.7-flash');
  assert.equal(sends[0].init.headers.Authorization,'Bearer zai-test');
  assert.equal(f.state().usage.zai,1);
  assert.equal(f.state().usage.cloudflare,undefined);
  const review = {mode:'review',id:42,lang:'zh',revision:3};
  assert.equal((await f.run(review)).provider,'glm');
  assert.equal(sends.length,1);
  f.state().usage.zai = limits.zai;
  assert.equal((await f.run(question)).provider,'glm');
  assert.equal(sends.length,1);
  assert.equal(f.state().usage.zai,30);
});

test('source selection, byte limit, unsafe outputs, fresh feeds and no-match fallback',async()=>{
  const rows = [[article.href,article.title,'',article.text],['/zh/blog/java/','Java','2026-02-01','语言']];
  assert.deepEqual(rank(rows,'孔乙己是谁写的？'),[0]);
  assert.deepEqual(rank(rows,'What is Java?'),[1]);
  assert.equal(needsFeeds('Spring Boot 最新版本'),true);
  const messages = prompt(question,Array(3).fill({...article,text:'文字'.repeat(1000)}));
  assert.ok(messages && Buffer.byteLength(JSON.stringify(messages))<=maxInputBytes);
  for(const response of ['bad','<img>', '看[2]','链接 https://example.org']) assert.equal(output({response},'zh',1),'');
  const f=fixture();
  assert.equal((await f.run({...question,question:'最近的新闻'})).provider,'local');
  assert.equal((await f.run({...question,question:'zzzzzzzzz'})).provider,'local');
  assert.equal(f.calls.length,0);
});
