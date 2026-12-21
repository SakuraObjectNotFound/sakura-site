import test from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { onRequest } from '../workers/community.js';
import { SakuraBudget, limits, transition } from '../workers/sakura-budget.js';
import { generate, providers, prompt, output, maxInputBytes, tokenReserve, siliconModels } from '../workers/sakura-models.js';
import { classify } from '../workers/sakura-routing.js';
import { directAnswer } from '../workers/sakura-tools.js';
import { activeTool, toolCatalog, tools } from '../workers/sakura-models.js';
import { mediaTask, readAttachment } from '../workers/sakura-specialists.js';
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
      const content = args.messages[1].content.startsWith('{"comment":') ? '建议检查广告内容。' : '作者是鲁迅。[1]';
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
    assert.notEqual(url.pathname,'/assistant/route');
    if (url.pathname === '/assistant/context') {
      const body = JSON.parse(init.body);
      if (body.mode === 'ask') return Response.json({sources:f.sources || []});
      assert.equal(body.id,42);
      return body.revision === f.entry.revision ? Response.json({comment:f.entry.body,lang:'zh'}) : Response.json({}, {status:409});
    }
    assert.equal(url.pathname,'/assistant');
    if (f.localOffline) throw Error('offline');
    return Response.json({available:true,answer:'本地',sources:[]});
  }
  f.run = async (data, admin = false, origin = site, query = "") => {
    const request = new Request(site + '/api/community/' + (admin ? 'admin/sakura':'assistant')+query,{
      method:data ? 'POST':'GET', headers:{Cookie:'__Host-sakura-community=' + 'x'.repeat(43),
        Origin:origin,'Content-Type':'application/json',...(data?.attachment ? {'X-Sakura-Media':'1'} : {})},body:data ? JSON.stringify(data) : undefined,
    });
    const res = await onRequest({request,env,fetchOrigin});
    return {code:res.status,...await res.json()};
  };
  return f;
}

test('story leads stay private even from invited readers and delegated moderators',async()=>{
  for(const user of [member,{...member,moderator:1,delegated:1},owner]){
    const f=fixture(user);
    let reads=0;
    f.env.NEWS_INBOX={get:async()=>{reads++;return {items:['private lead']};}};
    assert.equal((await f.run()).inbox,undefined);
    const result=await f.run(null,true);
    if(user===owner) assert.deepEqual(result.inbox.items,['private lead']);
    else assert.equal(result.code,403);
    assert.equal(reads,user===owner?1:0);
  }
});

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
  const fallback=await f.run(question);
  assert.equal(fallback.provider,'sources');
  assert.equal(fallback.sources[0].title,article.title);
  assert.equal(fallback.sources[0].text,undefined);
  assert.equal(f.state().usage.cloudflare,2);
  assert.equal((await f.run(question)).provider,'sources');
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
  const catalog = {silicon:'Qwen/Qwen3-8B',sfQwen:'Qwen/Qwen2.5-7B-Instruct',sfGlm:'THUDM/GLM-4-9B-0414',
    sfZ1:'THUDM/GLM-Z1-9B-0414',sfR1:'deepseek-ai/DeepSeek-R1-0528-Qwen3-8B',sfQwen35:'Qwen/Qwen3.5-4B'};
  assert.deepEqual(providers(env,'US'),catalog);
  Object.assign(env,{SAKURA_ZAI_FREE_KEY:'international',SAKURA_ZHIPU_FREE:'1',SAKURA_GEMINI_FREE:'1',SAKURA_SILICONFLOW_FREE_MODEL:'paid'});
  assert.deepEqual(providers(env,'CN'),{zai:'glm-4.7-flash',zhipu:'glm-4.7-flash',...catalog});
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
  assert.equal(f.calls.length,0);
  assert.equal((await f.run({...question,question:'为什么树叶通常是绿色的？'})).kind,'general');
  assert.equal(f.calls.length,1);
});

test('general questions allow translation, coding and uncited answers, with the same authorization and quota',async()=>{
  const f=fixture(member);
  let sent;
  f.env.AI.run=async (_,args)=>{sent=args;return {response:'Hello world'};};
  const a=await f.run({...question,question:'把你好世界翻译成英文'});
  assert.equal(a.kind,'general');
  assert.equal(a.answer,'Hello world');
  assert.equal(a.sources.length,0);
  assert.ok(!f.origins.includes('/assistant/context'));
  assert.equal(sent.messages[1].content,'把你好世界翻译成英文');
  assert.equal(f.state().usage.cloudflare,1);
  f.env.AI.run=async()=>({response:'if (x < 3) return x;'});
  assert.equal((await f.run({...question,question:'写代码'+'x'.repeat(980)})).answer,'if (x < 3) return x;');
  assert.equal((await f.run({...question,question:'x'.repeat(1001)})).code,400);
  assert.equal((await f.run({...question,testProvider:'glm'})).code,403);
});

test('site profile, weather and date answers require authorization, skip AI and obey the off switch',async()=>{
  const f=fixture();
  for(const [q,tag] of [['本网站作者是谁','site'],['Who owns this website?','site'],['今天天气怎么样','notice'],['今天几号','clock']]) {
    const reply=await f.run({...question,question:q});
    assert.equal(reply.provider,tag);
    if(tag==='site') {
      assert.match(reply.answer,/SakuraObjectNotFound/);
      assert.match(reply.sources[0].url,/about\/$/);
    }
    if(tag==='notice') assert.match(reply.answer,/城市/);
  }
  assert.equal(f.calls.length,0);
  assert.equal(f.state().today,4);
  assert.deepEqual(f.state().usage,{});
  await f.run({mode:'off',version:0},true);
  assert.equal((await f.run({...question,question:'深圳天气'})).available,false);
  assert.equal((await directAnswer({...question,question:'把今天天气怎么样翻译成英文'})),undefined);
});

test('production Workers support redirect error for both weather and direct model requests',()=>{
  // Node fetch accepts this option even when workerd would reject before sending.
  const config = JSON.parse(readFileSync(new URL('../wrangler.workers.jsonc',import.meta.url),'utf8'));
  const flags = config.compatibility_flags ?? [];
  assert.ok(!flags.includes('no_fetch_redirect_error'));
  assert.ok(config.compatibility_date >= '2026-12-22' || flags.includes('fetch_redirect_error'));
});

test('weather uses only city and coordinates, rejects stale forecasts and never guesses',async()=>{
  const calls=[];
  const now=new Date().toISOString().slice(0,16);
  const weather={utc_offset_seconds:0,current:{time:now,temperature_2m:20,apparent_temperature:19,weather_code:0},
    daily:{time:[now.slice(0,10),'tomorrow'],temperature_2m_min:[17,16],temperature_2m_max:[23,22],
      precipitation_probability_max:[5,75],weather_code:[0,61]}};
  const send=async(url,init)=>{
    calls.push(new URL(url));
    assert.equal(init.headers,undefined);
    assert.equal(init.redirect,'error');
    assert.equal(init.cf.cacheTtlByStatus['300-599'],-1);
    assert.equal(init.cf.cacheTtlByStatus['200'], calls.at(-1).hostname.startsWith('geocoding-') ? 86400 : 600);
    return Response.json(calls.at(-1).hostname.startsWith('geocoding-') ?
      {results:[{name:'深圳',latitude:22.5,longitude:114.1,country:'中国'}]}:weather);
  };
  const run=q=>directAnswer({...question,question:q},send);
  assert.equal((await run('今天天气怎么样')).provider,'notice');
  assert.equal(calls.length,0);
  assert.match((await run('深圳今天天气怎么样')).answer,/20°C/);
  assert.equal(calls[0].searchParams.get('name'),'深圳');
  assert.equal(calls[1].hostname,'api.open-meteo.com');
  assert.equal(calls[1].searchParams.get('name'),null);
  assert.match((await run('明天深圳会下雨吗')).answer,/75%/);
  assert.match((await directAnswer({lang:'en',question:'Weather in Tokyo today?'},send)).answer,/20°C/);
  assert.equal(calls[4].searchParams.get('name'),'Tokyo');
  assert.match((await run('深圳天气怎么样？')).answer,/深圳.*\n.*20°C/);
  assert.equal(calls[6].searchParams.get('name'),'深圳');
  weather.current.time='2000-01-01T12:00';
  assert.equal((await run('深圳天气')).provider,'notice');
});

test('operator sees only binding status, targeted probe uses the selected provider without silent fallback',async t=>{
  const f=fixture();
  f.env.CF_VERSION_METADATA={id:'abcd1234-5678'};
  const initial=await f.run(undefined,true);
  assert.equal(initial.issues.zai,'missing');
  assert.equal(initial.deployment,'abcd1234');
  f.env.SAKURA_ZAI_FREE_KEY='example-test-key';
  f.env.SAKURA_ZHIPU_FREE_KEY='other-example-key';
  const bound=await f.run(undefined,true);
  assert.equal(bound.issues.zai,null);
  assert.equal(bound.issues.zhipu,null);
  assert.doesNotMatch(JSON.stringify(bound),/example-test-key|other-example-key/);
  t.mock.method(globalThis,'fetch',async ()=>Response.json({error:'secret details'}, {status:401}));
  const result=await f.run({...question,testProvider:'zai'});
  assert.equal(result.issue,'HTTP 401');
  assert.equal(f.calls.length,0);
  assert.equal(f.state().mode,'auto');
  assert.equal(f.state().usage.zai,1);
  assert.equal(f.state().metrics.zai.lastError,'HTTP 401');
  assert.doesNotMatch(JSON.stringify(result),/secret details/);
  await f.run({mode:'local',version:0},true);
  assert.equal((await f.run({...question,testProvider:'zhipu'})).code,403);
  assert.equal((await f.run({...question,testProvider:'local'})).provider,'local');
  assert.equal((await f.run({...question,testProvider:'paid'})).code,400);
});

test('health sends only Worker binding flags to the authenticated backend',async()=>{
  const f=fixture();
  f.env.SAKURA_ZAI_FREE_KEY='example-test-key';
  const request=new Request(site+'/api/community/health',{headers:{'X-Sakura-Bindings':'111'}});
  let sent;
  const res=await onRequest({request,env:f.env,fetchOrigin:async (url,init)=>{
    sent=init.headers;
    return Response.json({ok:true});
  }});
  assert.equal(sent['X-Sakura-Bindings'],'1100');
  assert.doesNotMatch(JSON.stringify(sent),/example-test-key/);
  assert.equal(res.headers.get('X-Sakura-Bindings'),null);
  assert.deepEqual(await res.json(),{ok:true});
});

test('bilingual routing distinguishes translation, code, reasoning, writing, and evidence requests',async()=>{
  for(const [q,role] of [
    ['你好，推荐一顿晚饭','chat'],['How do tides work?','chat'],
    ['请把这段代码的注释翻译成英文','translate'],['Translate today’s weather report into Chinese','translate'],
    ['帮我写一封请假邮件','write'],['Rewrite my email in a warmer tone','write'],
    ['Java 里的空指针异常怎么排查？','code'],['Write a Python function to remove duplicates','code'],
    ['比较两种部署方案的利弊','reason'],['Compare SQLite and Postgres','reason'],
    ['总结本站关于 Java 的文章','research'],['Summarize the latest news','research'],
  ]) {
    assert.equal(classify({mode:'ask',question:q}).role,role,q);
  }
  assert.equal(classify({mode:'ask',question:'总结今天的新闻'}).goal,'live');
  const f=fixture();
  const a=await f.run({...question,question:'翻译这段脚本',role:'review',provider:'glm'});
  assert.equal(a.role,'translate');
  assert.equal(a.provider,'gemma');
  assert.match(f.calls[0].args.messages[0].content,/目标语言/);
  const b=await f.run({...question,question:'写一个 Java 函数',role:'chat'});
  assert.equal(b.role,'code');
  assert.match(f.calls[1].args.messages[0].content,/验证方法/);
  assert.equal(f.calls.length,2);
  assert.equal(f.origins.includes('/assistant/context'),false);
  const c=await f.run(question);
  assert.equal(c.role,'research');
  assert.match(f.calls[2].args.messages[0].content,/仅依据/);
  assert.equal((await f.run({...question,question:'总结最新的新闻'})).provider,'local');
  assert.equal(f.calls.length,3);
});

function allChannels(f) {
  Object.assign(f.env,{SAKURA_SILICONFLOW_KEY:' silicon-test ',
    SAKURA_ZHIPU_FREE_KEY:'cn-test',SAKURA_ZAI_FREE_KEY:'intl-test'});
}

test('automatic routing uses one specialized channel at a time and shares status with the owner',async t=>{
  const f=fixture();
  allChannels(f);
  const sent=[];
  t.mock.method(globalThis,'fetch',async(url,init)=>{
    sent.push({url,body:JSON.parse(init.body),auth:init.headers.Authorization});
    return Response.json({response:'测试结果'});
  });
  const status=await f.run(undefined,true);
  assert.deepEqual(status.routes.chat.next,['silicon','glm']);
  assert.deepEqual(status.routes.review.choices,['glm','gemma','local']);
  assert.deepEqual(status.routes.reply.choices,['gemma','glm','local']);
  assert.doesNotMatch(JSON.stringify(status),/silicon-test|intl-test|cn-test/);
  for(const [q,role,id] of [
    ['你好世界','chat','silicon'],['debug a Python error','code','sfR1'],
    ['比较两种方案','reason','sfZ1'],['帮我润色这段话','write','sfGlm'],
  ]) {
    const r=await f.run({...question,question:q});
    assert.deepEqual([r.role,r.provider,r.model],[role,id,status.models[id]]);
  }
  assert.equal(sent[0].auth,'Bearer silicon-test');
  assert.equal(sent[0].body.model,'Qwen/Qwen3-8B');
  assert.equal(sent[0].body.enable_thinking,false);
  assert.ok(sent.every(s => s.url === 'https://api.siliconflow.cn/v1/chat/completions'));
  for (const {body} of sent.slice(1,3)) {
    assert.equal(body.max_tokens,2048);
    assert.equal(body.thinking_budget,1024);
    assert.equal(body.enable_thinking,undefined);
  }
  assert.deepEqual(f.state().usage,{silicon:4});
  assert.equal(sent.length,4);
  assert.equal(f.calls.length,0);
  assert.equal(f.state().today,undefined);
  assert.doesNotMatch(JSON.stringify(f.state()),/世界|方案|润色|debug/);
  const second=fixture();
  allChannels(second);
  assert.equal((await second.run({...question,question:'请翻译成英文：你好'})).provider,'sfQwen');
  assert.equal((await second.run(question)).provider,'sfQwen35');
  assert.equal(sent[5].body.enable_thinking,false);
  assert.deepEqual(new Set(sent.map(x=>x.body.model)),new Set(Object.values(siliconModels)));
});

test('owner changes apply only to eligible roles and survive mode switches and UTC reset',async()=>{
  const f=fixture();
  allChannels(f);
  const set=(changes,version=0,mode='auto')=>f.run({changes,mode,version},true);
  for (const changes of [null,[],{review:'zai'},{reply:'silicon'},{chat:'google'},{bad:'glm'},{code:'paid'},{constructor:'glm'}]) {
    assert.equal((await set(changes)).code,400);
  }
  assert.equal((await set({chat:'glm'},0,'off')).code,400);
  const update=await set({chat:'gemma',reply:'glm'});
  assert.deepEqual(update.routes.chat.next,['gemma','silicon']);
  assert.deepEqual(update.routes.reply.next,['glm','gemma']);
  assert.equal((await set({chat:''})).code,409);
  const chat={...question,question:'你好世界'};
  assert.equal((await f.run(chat)).provider,'gemma');
  assert.equal((await f.run({mode:'reply',id:42,lang:'zh',revision:3})).provider,'glm');
  assert.equal((await set(undefined,1,'glm')).routes.chat.next[0],'glm');
  assert.equal((await f.run(chat)).provider,'glm');
  assert.equal((await set(undefined,2)).routes.chat.next[0],'gemma');
  const tomorrow=transition(f.state(),{op:'status'},(f.state().day+1)*86400000);
  assert.deepEqual(tomorrow.result.preferences,{chat:'gemma',reply:'glm'});
  assert.deepEqual(tomorrow.result.usage,{});
  const reset=await set({chat:''},3);
  assert.deepEqual(reset.preferences,{reply:'glm'});
  assert.equal(reset.routes.chat.next[0],'silicon');
  delete f.env.SAKURA_SILICONFLOW_KEY;
  assert.deepEqual((await f.run(undefined,true)).routes.chat.next,['glm','gemma']);
  assert.deepEqual((await set(undefined,4,'local')).routes.chat.next,['local']);
  assert.deepEqual((await set(undefined,5,'off')).routes.chat.next,[]);
});

test('failed primary cools down, two attempts maximum, targeted tests never fall through',async t=>{
  const f=fixture();
  allChannels(f);
  const chat={...question,question:'hello'};
  let external=0;
  t.mock.method(globalThis,'fetch',async()=>{ external++; return new Response(null,{status:429}); });
  f.env.AI.run=async()=>{throw Error('unavailable')};
  assert.equal((await f.run(chat)).provider,'local');
  assert.deepEqual(f.state().usage,{silicon:1,cloudflare:1});
  assert.deepEqual((await f.run(undefined,true)).routes.chat.next,['gemma','zhipu']);
  f.state().usage.cloudflare=limits.cloudflare;
  assert.deepEqual((await f.run(undefined,true)).routes.chat.next,['zhipu','zai']);
  const probe=await f.run({...chat,testProvider:'zhipu'});
  assert.equal(probe.provider,'zhipu');
  assert.equal(probe.issue,'HTTP 429');
  assert.equal(external,2);
  assert.deepEqual(f.state().usage,{silicon:1,cloudflare:limits.cloudflare,zhipu:1});
  const data={id:42,lang:'zh',revision:3};
  assert.equal((await f.run({...data,mode:'reply'})).available,false);
  assert.equal(external,2);
  f.env.SEARCH_AI='off';
  assert.deepEqual((await f.run(undefined,true)).routes.chat.next,[]);
});

test('an unconfigured or empty SiliconFlow channel cannot become primary',async()=>{
  const f=fixture();
  allChannels(f);
  f.env.SAKURA_SILICONFLOW_KEY='    ';
  assert.equal((await f.run(undefined,true)).issues.silicon,'empty');
  assert.equal((await f.run({...question,question:'hello'})).provider,'glm');
  await assert.rejects(generate({SAKURA_SILICONFLOW_KEY:'test'},'silicon','paid',[],500,()=>assert.fail()),/provider unavailable/);
});

test('ambiguous tasks use Qwen with a short masked excerpt, never taking a model or role from the client',async t=>{
  const f=fixture(member);
  allChannels(f);
  const sent=[];
  t.mock.method(globalThis,'fetch',async(url,init)=>{
    const body=JSON.parse(init.body);
    sent.push(body);
    return Response.json({choices:[{message:{content:body.max_tokens===4?'C':'Here you go'}}]});
  });
  const q={lang:'en',question:'Make this sound nicer for user@example.org ' + 'Hello '.repeat(90)};
  const reply=await f.run({...q,role:'review',provider:'zai',routing:'manual'});
  assert.deepEqual([reply.role,reply.routing,reply.provider],['write','qwen','sfGlm']);
  assert.equal(f.calls.length,0);
  assert.equal(f.state().usage.silicon,2);
  assert.equal(sent.length,2);
  assert.equal(sent[0].model,siliconModels.silicon);
  assert.equal(sent[0].enable_thinking,false);
  assert.equal(sent[0].messages[1].content.length,240);
  assert.match(sent[0].messages[1].content,/Make this/);
  assert.doesNotMatch(JSON.stringify(sent),/user@example/);
  assert.equal((await f.run({lang:'en',question:'Translate the code comments into Chinese'})).role,'translate');
  assert.equal((await f.run(question)).role,'research');
  assert.equal(sent.length,4);
  assert.equal((await f.run({lang:'zh',question:'最新的本站新闻'})).provider,'local');
  assert.equal(sent.length,4);
});

test('reject invalid classification, do not dispatch privileged tasks and spend at most two attempts',async t=>{
  let response;
  t.mock.method(globalThis,'fetch',async()=>Response.json({choices:[{message:{content:response}}]}));
  for (response of ['review','reply','glm','constructor','A or B','https://bad.test','']) {
    const f=fixture();
    allChannels(f);
    const result=await f.run({lang:'en',question:'I wonder how sunsets work'});
    assert.deepEqual([result.role,result.provider,result.routing],['chat','glm','fallback']);
    assert.deepEqual(f.state().usage,{silicon:1,cloudflare:1});
  }
});

test('skip router on privileged tasks, lookups, probes and manual modes',async()=>{
  const f=fixture();
  allChannels(f);
  const q={lang:'en',question:'hello'};
  await f.run({lang:'en',question:'Who owns this site?'});
  await f.run({lang:'zh',id:42,revision:3,mode:'review'});
  await f.run({...q,testProvider:'gemma'});
  await f.run({mode:'rules',version:0,changes:{chat:'gemma'}},true);
  assert.equal((await f.run(q)).provider,'gemma');
  await f.run({mode:'glm',version:1},true);
  assert.equal((await f.run(q)).provider,'glm');
  assert.equal(f.state().usage.silicon,undefined);
  assert.ok(!f.origins.includes('/assistant/route'));
  const g=fixture();
  await g.run({mode:'local',version:0},true);
  await g.run(q);
  assert.ok(!g.origins.includes('/assistant/route'));
  assert.equal(g.calls.length,0);
});

test('local-only task overrides never spend cloud quota, including on local service failure',async()=>{
  const f=fixture();
  allChannels(f);
  const q={lang:'en',question:'2x+3=17'};
  const state=await f.run({mode:'auto',version:0,changes:{reason:'local',review:'local'}},true);
  assert.deepEqual(state.routes.reason.next,['local']);
  assert.equal((await f.run(q)).provider,'local');
  assert.equal((await f.run({mode:'review',id:42,revision:3,lang:'zh'})).available,false);
  f.localOffline=true;
  assert.equal((await f.run(q)).available,false);
  assert.equal(f.calls.length,0);
  assert.deepEqual(f.state().usage,{});
});

test('SiliconFlow uses one key and ignores legacy daily usage, with separate rolling budgets',async t=>{
  const f=fixture();
  f.env.SAKURA_SILICONFLOW_KEY='silicon-test';
  const sent=[];
  t.mock.method(globalThis,'fetch',async(url,init)=>{
    assert.equal(url,'https://api.siliconflow.cn/v1/chat/completions');
    assert.equal(init.headers.Authorization,'Bearer silicon-test');
    sent.push(JSON.parse(init.body).model);
    return Response.json({response:'回答'});
  });
  for(const [version,id] of ['sfQwen','sfGlm','silicon'].entries()) {
    const state=await f.run({mode:'auto',version,changes:{write:id}},true);
    assert.equal(state.routes.write.next[0],id);
    assert.equal((await f.run({lang:'zh',question:'帮我写个祝福'})).provider,id);
  }
  assert.deepEqual(sent,['Qwen/Qwen2.5-7B-Instruct','THUDM/GLM-4-9B-0414','Qwen/Qwen3-8B']);
  assert.deepEqual(f.state().usage,{silicon:3});
  f.state().usage.silicon=5000;
  assert.deepEqual((await f.run(undefined,true)).routes.write.next,['silicon','sfGlm']);
  assert.equal((await f.run({lang:'zh',question:'帮我写个祝福'})).provider,'silicon');
  assert.equal(sent.length,4);
  await assert.rejects(generate(f.env,'sfQwen','Pro/Qwen/Qwen2.5-7B-Instruct',[],500,()=>assert.fail()),/provider unavailable/);
});

test('local router is never exposed by the public proxy',async()=>{
  const f=fixture();
  const request=new Request(site+'/api/community/assistant/route',{method:'POST',headers:{Origin:site}});
  const r=await onRequest({request,env:f.env,fetchOrigin:()=>assert.fail('private')});
  assert.equal(r.status,404);
});

test('rolling limits are per model, atomic across midnight and independent of daily counters',()=>{
  let state;
  const run=(data,now)=>{
    const next=transition(structuredClone(state),data,now);
    if(next.write) state=next.state;
    return next.result;
  };
  const reserve=(id,tokens,now)=>run({op:'reserve',id,tokens,version:0},now);
  const start=86400000-30000;
  for(let i=0;i<15;i++) assert.equal(reserve('silicon',1200,start).ok,true);
  assert.equal(reserve('silicon',1200,start+59999).reason,'skip');
  assert.equal(reserve('sfR1',8000,start+40000).ok,true);
  for(let i=0;i<5;i++) assert.ok(reserve('sfR1',8000,start+40000).ok);
  const s=run({op:'status'},start+40000);
  assert.equal(s.silicon.sfR1.tokens,48000);
  assert.equal(s.silicon.sfR1.ready,false);
  assert.equal(s.silicon.silicon.requests,15);
  assert.equal(s.silicon.sfZ1.ready,true);
  assert.equal(s.limits.silicon,undefined);
  assert.equal(reserve('sfR1',4200,start+50000).reason,'skip');
  assert.equal(reserve('silicon',1200,start+60000).ok,true);
  assert.ok(reserve('sfR1',4200,start+100000).ok);
  for(const tokens of [undefined,0,-1,1.1]) assert.equal(reserve('sfGlm',tokens,start+100000).ok,false);
  assert.ok(tokenReserve('sfZ1',[]) > tokenReserve('silicon',[]));
});

test('SiliconFlow-only requests can pass 20, 60 and 400 without bypassing minute limits or billing fallbacks twice',()=>{
  let state;
  const run=(data,now)=>{
    const next=transition(structuredClone(state),data,now);
    if(next.write) state=next.state;
    return next.result;
  };
  const start={op:'start',user:'x',owner:false,silicon:true};
  for(let i=0;i<410;i++){
    const now=Math.floor(i/5)*61000;
    assert.ok(run(start,now).ok);
    assert.ok(run({op:'reserve',version:0,id:'sfQwen',tokens:1200},now).ok);
    if(i%5===4) assert.equal(run(start,now).reason,'limit');
  }
  assert.equal(state.usage.silicon,410);
  assert.equal(state.users.x.today,0);
  assert.equal(state.today,undefined);
  const now=5100000;
  const daily={user:'x',owner:false};
  assert.ok(run({op:'reserve',id:'glm',version:0,daily},now).ok);
  assert.equal(state.users.x.today,1);
  state.today=400;
  state.users.x.today=20;
  assert.equal(run({op:'reserve',id:'glm',version:0,daily},now).ok,false);
  assert.equal(state.usage.cloudflare,1);
  assert.ok(run(start,now).ok);
  assert.ok(run({op:'reserve',version:0,id:'sfR1',tokens:4000},now).ok);
  assert.equal(run({op:'daily',version:0,...daily},now).reason,'limit');
  assert.equal(run({...start,silicon:false},now).reason,'limit');
});

test('truncated reasoning and private reasoning never reach users, only actual backup costs one daily slot',async t=>{
  const f=fixture();
  allChannels(f);
  t.mock.method(globalThis,'fetch',async url=>{
    if(url.includes('siliconflow')) return Response.json({choices:[{finish_reason:'length',message:{content:'unfinished',reasoning_content:'private'}}]});
    assert.match(url,/api.z.ai/);
    return Response.json({choices:[{finish_reason:'stop',message:{content:'42',reasoning_content:'private'}}]});
  });
  const reply=await f.run({lang:'en',question:'solve the equation'});
  assert.equal(reply.provider,'zai');
  assert.equal(reply.answer,'42');
  assert.equal(f.state().today,1);
  assert.deepEqual(f.state().usage,{silicon:1,zai:1});
  assert.doesNotMatch(JSON.stringify([reply,f.state()]),/private|unfinished/);
});

test('exhausted non-SiliconFlow budgets skip that backup while preserving SiliconFlow access',async t=>{
  const f=fixture(member);
  allChannels(f);
  const q={lang:'en',question:'solve the equation'};
  t.mock.method(globalThis,'fetch',async url=>{
    assert.match(url,/siliconflow/);
    return Response.json({response:'42'});
  });
  assert.equal((await f.run(q)).provider,'sfZ1');
  f.state().today=400;
  Object.values(f.state().users)[0].today=20;
  f.state().metrics.sfZ1.cooldown=Date.now()+60000;
  assert.equal((await f.run(q)).provider,'sfR1');
  assert.equal(f.state().today,400);
  assert.deepEqual(f.state().usage,{silicon:2});
  assert.equal(f.calls.length,0);
});

const png = {type:'image/png',content: btoa('\x89PNG\r\n\x1a\n'+'x'.repeat(18000))};
const wav = {type:'audio/wav',content: btoa('RIFF1234WAVEdata')};

test('task-only catalog has expiry, one key, and cannot be used for chat, probes or moderation',async()=>{
  const f=fixture();
  assert.deepEqual((await f.run(undefined,true)).tools,{});
  allChannels(f);
  const s=await f.run(undefined,true);
  assert.deepEqual(s.tools,toolCatalog(f.env));
  const deadline=Date.parse('2026-12-24T16:00:00Z');
  assert.equal(activeTool('sfGsr',deadline-1),true);
  assert.equal(activeTool('sfGsr',deadline),false);
  assert.equal(toolCatalog(f.env,deadline).sfGsr,undefined);
  assert.equal(transition(null,{op:'reserve',id:'sfGsr',version:0,tokens:2000},deadline).result.reason,'skip');
  assert.equal((await f.run({mode:'sfDraw',version:0},true)).code,400);
  assert.equal((await f.run({mode:'auto',changes:{review:'sfOCR'},version:0},true)).code,400);
  assert.equal((await f.run({...question,testProvider:'sfDraw'})).code,400);
  assert.equal(s.models.sfDraw,undefined);
  assert.doesNotMatch(JSON.stringify(s),/DeepSeek-OCR|Hunyuan-MT|Xing4\.1|Pro\//);
});

test('only deliberate media actions trigger tools, no weather lookup inside translation',async()=>{
  for (const q of ['介绍一下生成图片的模型','如何画一张海报','什么是 OCR','解释语音转文字','Explain image generation','用 Python 画一张图','把画一幅画翻译成英语','Draw a diagram using code'])
    assert.equal(mediaTask(q,'auto'),'',q);
  for (const q of ['帮我画一只猫','请画一幅山水画','生成一张图，内容是夏天','生成一张樱花壁纸','Please draw a cat','Create an image of a forest'])
    assert.equal(mediaTask(q,'auto'),'draw',q);
  for (const q of ['把“深圳今天天气怎么样”用英文说一遍','Find the guide about Docker in this blog']) {
    assert.equal(await directAnswer({question:q,lang:'zh'},()=>assert.fail()),undefined);
  }
  assert.equal(mediaTask('帮我提取表格并分析','auto',{url:'ok'}),'vision');
  assert.equal(classify({mode:'ask',question:'什么是机器翻译？'}).role,'chat');
  assert.equal(classify({mode:'ask',question:'写一篇关于程序员的短篇小说'}).role,'write');
  assert.equal(classify({mode:'ask',question:'Why does this print false in JavaScript: 0.1 + 0.2 === 0.3?'}).role,'code');
});

test('reference-led drawing requests go to the image endpoint before text classification',async t=>{
  const f=fixture(member);
  allChannels(f);
  const sent=[];
  t.mock.method(globalThis,'fetch',async(url,init)=>{
    sent.push({url,body:JSON.parse(init.body)});
    return Response.json({images:[{url:'https://cdn.example.org/art.png'}]});
  });
  const question='帮我参考《星河》的小雪生成一张红发少女的图片，场景是春日花园，头顶黄色小鸭';
  const result=await f.run({lang:'zh',question});
  assert.equal(result.role,'draw');
  assert.equal(result.provider,'sfDraw');
  assert.equal(result.image,'https://cdn.example.org/art.png');
  assert.deepEqual(sent,[{url:'https://api.siliconflow.cn/v1/images/generations',
    body:{prompt:question,image_size:'1024x1024',model:tools.sfDraw}}]);
  assert.equal(f.calls.length,0);
  assert.deepEqual(Object.keys(f.state().metrics),['sfDraw']);
});

test('style references preserve text requests, manual actions and attached image priority',()=>{
  for (const q of [
    '请根据下面的文字，帮我画一只蓝色狐狸','参考油画风格，生成一张海边日落的海报',
    '按照水墨的风格绘制一幅江南插画','帮我参考这段文字\n画一张猫的头像',
    '以春天为主题，设计一张活动海报','请参照这幅图生成一张'+ '树林和湖水'.repeat(18)+'的图片',
    'Based on the story, draw a fox','Please use the sea as inspiration and create a wallpaper',
  ]) assert.equal(mediaTask(q,'auto'),'draw',q);
  for (const q of [
    '参考插画风格生成一张图片的提示词','参考这个例子解释生成图片的原理',
    '根据描述生成图片需要多少时间','参考官网介绍生成图片的模型',
    '参考这个故事，不要画一张图，只写描述','请参考这段话翻译“生成一张图”',
    '用什么软件生成一张海报？','帮我写一篇关于生成图片的文章','根据需求生成流程图',
    'Based on this scene, write a prompt to draw a fox','Using Python, generate a picture of a dog',
    'Based on this text, do not draw a poster','Using this example, explain how to create an image',
  ]) assert.equal(mediaTask(q,'auto'),'',q);
  const q='请参考油画风格画一张海报';
  assert.equal(mediaTask(q,'auto',{url:'image'}),'vision');
  assert.equal(mediaTask(q,'auto',{audio:{}}),'transcribe');
  assert.equal(mediaTask(q,'ocr'),'ocr');
  assert.equal(mediaTask('原理示意图','draw'),'draw');
});

test('large media requires invitation, enabled cloud, known file content and matching task',async t=>{
  const f=fixture(member);
  allChannels(f);
  t.mock.method(globalThis,'fetch',async()=>{throw Error('unexpected')});
  const data={lang:'zh',question:'',attachment:png};
  assert.equal((await f.run()).media,true);
  assert.equal((await f.run({...data,action:'transcribe'})).code,400);
  assert.equal((await f.run({...data,action:'draw'})).code,400);
  assert.equal((await f.run({...data,action:'other'})).code,400);
  assert.equal((await f.run({...data,mode:'review',id:42,revision:3})).code,403);
  assert.equal((await f.run({...data,attachment:{type:'image/png',content:'https://evil.test'}})).code,400);
  assert.equal((await f.run({...data,attachment:{type:'image/svg+xml',content:png.content}})).code,400);
  assert.equal(readAttachment({...png,content:'A'.repeat(2796208)}),null);
  assert.equal((await f.run({...data,attachment:{...png,content:'A'.repeat(2850000)}})).code,400);
  assert.equal((await f.run({lang:'zh',question:'帮我提取图片文字'})).provider,'notice');
  f.account={...member,invited:0};
  assert.equal((await f.run(data)).code,403);
  f.account=owner;
  await f.run({mode:'local',version:0},true);
  assert.ok(!(await f.run()).media);
  assert.equal((await f.run(data)).provider,'notice');
  assert.equal((await f.run({lang:'zh',question:'画一只猫'})).provider,'notice');
  await f.run({mode:'off',version:1},true);
  assert.equal((await f.run(data)).available,false);
  assert.equal(globalThis.fetch.mock.callCount(),0);
});

test('OCR, image questions, transcription and drawing send only allowed payloads, never file names or sessions',async t=>{
  const f=fixture(member);
  allChannels(f);
  const sent=[];
  t.mock.method(globalThis,'fetch',async(url,init)=>{
    const body=init.body instanceof FormData ? Object.fromEntries(init.body) : JSON.parse(init.body);
    sent.push({url,body,headers:init.headers});
    if(url.endsWith('transcriptions')) return Response.json({text:'a clean transcript'});
    if(url.endsWith('generations')) return Response.json({images:[{url:'https://cdn.example.org/signed.png'}]});
    return Response.json({choices:[{message:{content:'<b>plain text</b>'}}]});
  });
  const ask=(q,file)=>f.run({lang:'zh',question:q,attachment:file,model:'paid',url:'https://bad.test'});
  assert.equal((await ask('',png)).provider,'sfOCR');
  assert.equal((await ask('提取表格',png)).provider,'sfOCR');
  assert.equal((await ask('画面里有几只小猫？',png)).provider,'sfQwen35');
  assert.equal((await ask('',{...wav,name:'secret.wav'})).answer,'a clean transcript');
  const draw=await ask('帮我画一只猫');
  assert.equal(draw.image,'https://cdn.example.org/signed.png');
  assert.deepEqual(sent.map(v=>v.body.model),[tools.sfOCR,tools.sfOCR,siliconModels.sfQwen35,tools.sfSpeech,tools.sfDraw]);
  assert.equal(sent[0].body.messages[0].content[1].text,'OCR:');
  assert.equal(sent[1].body.messages[0].content[1].text,'Table Recognition:');
  assert.ok(sent[2].body.messages[0].content[0].image_url.url.startsWith('data:image/png;base64,'));
  assert.equal(sent[3].body.file.name,'clip.wav');
  assert.equal(sent[4].body.batch_size,undefined);
  assert.equal(sent[4].body.image_size,'1024x1024');
  for (const item of sent) {
    assert.ok(item.url.startsWith('https://api.siliconflow.cn/v1/'));
    assert.equal(item.headers.Authorization,'Bearer silicon-test');
    assert.doesNotMatch(JSON.stringify(item),/secret.wav|Cookie|paid|bad.test|test-secret/);
  }
  assert.ok(f.origins.every(x=>x==='/session'));
  assert.equal(f.state().today,undefined);
  assert.equal(f.state().usage.silicon,5);
  assert.doesNotMatch(JSON.stringify(f.state()),/iVBOR|WAVE|signed|plain text/);
});

test('recheck user before releasing media and reject arbitrary output protocols',async t=>{
  const f=fixture(member);
  allChannels(f);
  let output='javascript:alert(1)';
  t.mock.method(globalThis,'fetch',async()=>{
    if(output.startsWith('https:')) f.account=owner;
    return Response.json({images:[{url:output}]});
  });
  const q={lang:'en',question:'Draw a forest'};
  assert.equal((await f.run(q)).provider,'notice');
  f.state().metrics.sfDraw.cooldown=0;
  output='https://cdn.example.org/secret';
  const res=await f.run(q);
  assert.equal(res.code,403);
  assert.doesNotMatch(JSON.stringify(res),/cdn.example/);
});

test('Kolors reserves two images per minute and 400 per rolling day across resets',()=>{
  let state;
  const reserve=at=>{
    const next=transition(state,{op:'reserve',id:'sfDraw',version:0,tokens:4096},at);
    if (next.write) state=next.state;
    return next.result;
  };
  const start=86400000-20000;
  for(let i=0;i<200;i++) {
    const t=start+i*60000;
    assert.ok(reserve(t).ok);
    assert.ok(reserve(t).ok);
    assert.equal(reserve(t+59999).reason,'skip');
  }
  assert.equal(reserve(start+200*60000).reason,'skip');
  assert.equal(reserve(start+86400000-1).reason,'skip');
  assert.ok(reserve(start+86400000).ok);
});

test('only reorder retrieved sources, select one bilingual specialist and cite the resulting three',async t=>{
  let invalid=false;
  const sent=[];
  t.mock.method(globalThis,'fetch',async(url,init)=>{
    const body=JSON.parse(init.body);
    sent.push(body.model);
    if (url.endsWith('/rerank')) return Response.json({results:[{index:invalid?50:3},{index:1},{index:2}]});
    if (url.endsWith('/embeddings')) return Response.json({data:body.input.map((_,index)=>({
      index,embedding:[index===0||index===4 ? 5:0,1]})).reverse()});
    return Response.json({response:'找到资料。[1]'});
  });
  for (const [q,id] of [['本站有哪些文章','sfRank'],['本站语义搜索相似文章','sfZh'],
    ['Find similar articles on this site','sfEn'],['本站关于 Java 的文章','sfMulti'],['本站相关文章列表','sfZh']]) {
    const f=fixture(member);
    allChannels(f);
    f.sources=[0,1,2,3].map(i=>({...article,title:'结果'+i,url:site+'/'+i}));
    const response=await f.run({lang:'zh',question:q});
    assert.equal(response.helper,tools[id]);
    assert.equal(response.sources.length,3);
    assert.equal(response.sources[0].url,site+'/3');
    assert.equal(response.sources[0].text,undefined);
    assert.deepEqual(sent.splice(0),[tools[id],siliconModels.sfQwen35]);
    assert.equal(f.state().usage.silicon,2);
  }
  invalid=true;
  const f=fixture(member);
  allChannels(f);
  f.sources=[0,1,2,3].map(i=>({...article,title:'结果'+i,url:site+'/'+i}));
  const fallback=await f.run({lang:'zh',question:'本站有哪些文章'});
  assert.equal(fallback.helper,undefined);
  assert.equal(fallback.sources[0].url,site+'/0');
  assert.equal(f.state().usage.silicon,2);
});

test('only the owner can read a validated month in the story archive',async()=>{
  for(const user of [member,{...member,moderator:1},owner]) {
    const f=fixture(user);
    const reads=[];
    f.env.NEWS_INBOX={get:async key=>{reads.push(key);return {items:['private history']};}};
    const get=month=>f.run(null,true,site,'?archive='+encodeURIComponent(month));
    assert.equal((await get('2026-13')).code,user===owner?400:403);
    assert.equal((await get('../inbox:v1')).code,user===owner?400:403);
    assert.equal((await get('2026-12')).code,user===owner?200:403);
    assert.deepEqual(reads,user===owner?['archive:v1:2026-12']:[]);
  }
});
