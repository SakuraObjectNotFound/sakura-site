import { personalCatalog, personalInput, paidRequest } from './sakura-personal.js';
import { budget } from './sakura-budget.js';
import { directAnswer } from './sakura-tools.js';
import { byTask, planQuestion, orderFor, routeSummary, validChanges } from './sakura-routing.js';
import { toolCatalog, siliconModels, providers, generate, prompt, output, providerIssues, isSilicon, reasoning, tokenReserve } from './sakura-models.js';
import { readAttachment, mediaTask, mediaOrder, mediaResult, classifyText, ranker, reorder } from './sakura-specialists.js';
import { findSources } from './sakura-search.js';

function json(body, status = 200) {
  return Response.json(body, {status, headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
}
const unavailable = () => json({available:false});
const denied = () => json({error:'forbidden'},403);
const staff = a => a.moderator === 2 || (a.moderator === 1 && a.delegated === 1);
const allowed = a => !!(a?.member && !a.setup && (a.invited === 1 || staff(a)));

async function memberHash(secret, member) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(secret + '\nsakura:' + member));
  return Array.from(new Uint8Array(hash,0,12), b => b.toString(16).padStart(2,'0')).join('');
}

function parse(bytes) {
  if (!bytes) return null;
  try { return JSON.parse(new TextDecoder().decode(bytes)); } catch { return null; }
}

function task(input) {
  const {lang,mode = 'ask',id,revision} = input || {};
  if (!['zh','en'].includes(lang)) return null;
  if (mode === 'ask') {
    if (typeof input.question !== 'string') return null;
    const question = input.question.trim();
    if ((question.length < 2 && !input.attachment && (!input.action || input.action === 'auto')) || question.length > 1000) return null;
    const english = /\b(what|how|why|when|who|which|explain|where|describe)\b/i;
    return {mode,question,lang:/[\u3400-\u9fff]/.test(question) ? 'zh' : english.test(question) ? 'en' : lang};
  }
  if (!['review','reply'].includes(mode) || !Number.isSafeInteger(id) || id < 1 || id >= Number.MAX_SAFE_INTEGER ||
      !Number.isSafeInteger(revision) || revision < 0) return null;
  return {mode,lang,id,revision};
}

export async function sakura({request, env, origin, headers, fetchOrigin, body, admin}) {
  const post = request.method === 'POST';
  const country = request.cf?.country;
  const start = Date.now();
  const left = () => 43500 - (Date.now() - start);
  async function backend(path, data, timeout = 3500) {
    const res = await fetchOrigin(new URL(path,origin), {
      method: data ? 'POST' : 'GET', redirect:'manual', signal:AbortSignal.timeout(timeout),
      headers: data ? {...headers,'Content-Type':'application/json'} : headers,
      ...(data ? {body:JSON.stringify(data)} : {}),
    });
    if (!res.ok) throw Error('origin');
    return res.json();
  }

  const account = await backend('/session');
  if (!allowed(account)) return admin || post ? denied() : unavailable();
  const owner = account.moderator === 2;
  if (admin) {
    if (!owner) return denied();
    const models = providers(env,country);
    const input = parse(body);
    if (post && (!input || !['auto','rules','local','off',...Object.keys(models)].includes(input.mode) ||
        !validChanges(input.changes,models) || (input.changes !== undefined && !byTask(input.mode)))) {
      return json({error:'invalid'},400);
    }
    const state = await budget(env,post ? {op:'mode',mode:input.mode,version:input.version,changes:input.changes} : {op:'status'});
    if (state.error) return json(state,409);
    const [service,report]=await Promise.all([
      backend('/assistant').catch(()=>null),budget(env,{op:'priceRead'}).catch(()=>null)
    ]);
    const local=service?.available === true;
    const daily=report?.day && typeof report.day==='string' ? report : {};
    const locked = env.SEARCH_AI === 'off';
    return json({...state,daily,models,tools:toolCatalog(env),local,locked,routes:routeSummary(models,state,local,locked),
      issues:providerIssues(env,country),deployment:env.CF_VERSION_METADATA?.id?.slice(0,8)});
  }
  const selected = new URL(request.url).searchParams.get('personal');
  const enabled = env.SAKURA_PERSONAL_KEYS==='1';
  if (!post) {
    const {mode} = await budget(env,{op:'status'});
    if (mode === 'off') return unavailable();
    if (selected!==null) {
      if (!enabled || mode==='local' || request.headers.has('Authorization')) return denied();
      const catalog=await personalCatalog(request,selected).catch(()=>null);
      return catalog ? json({member:account.member,models:Object.keys(catalog.paid)}) : json({error:'prices'},503);
    }
    if (enabled && mode!=='local')
      return json({available:true,personal:true,media:!!env.SAKURA_SILICONFLOW_KEY?.trim()});
    if (mode !== 'local' && Object.keys(providers(env,country)).length)
      return json({available:true,media:!!env.SAKURA_SILICONFLOW_KEY?.trim()});
    return json({available:(await backend('/assistant')).available === true});
  }
  const input = parse(typeof body === 'function' ? await body() : body);
  const data = task(input);
  if (!data) return json({error:'invalid'},400);
  const isStaffTask = data.mode !== 'ask';
  if (isStaffTask && !staff(account)) return denied();
  const probe = input.testProvider;
  let personal;
  if (selected!==null || input.personal!==undefined || request.headers.has('Authorization')) {
    if (!enabled || isStaffTask || probe!==undefined) return denied();
    personal=personalInput(request,input,account.member);
    if (!personal || selected!==personal.vendor) return denied();
  }
  if (probe !== undefined) {
    if (!owner || isStaffTask) return denied();
    if (typeof probe !== 'string' || (probe !== 'local' && !Object.hasOwn(providers(env,country),probe))) return json({error:'invalid'},400);
  }

  const action = input.action ?? 'auto';
  const attachment = input.attachment === undefined ? null : readAttachment(input.attachment);
  if (!['auto','draw','ocr','vision','transcribe'].includes(action) ||
      (input.attachment !== undefined && !attachment) || ((probe || isStaffTask) && (attachment || action !== 'auto')))
    return json({error:'invalid'},400);
  const media = !probe && !isStaffTask && mediaTask(data.question,action,attachment);
  if (attachment && (media === 'draw' || (media === 'transcribe') !== !!attachment.audio)) return json({error:'invalid'},400);
  const accountQuota = {owner,user:await memberHash(env.COMMUNITY_PROXY_KEY,account.member)};
  const paid=!!personal?.model;
  if (paid && (media || attachment || action!=='auto')) return json({error:'text'},400);
  const silicon = !!personal || (!isStaffTask && !!env.SAKURA_SILICONFLOW_KEY?.trim() && (!probe || isSilicon(probe)));
  // A confirmation is a continuation of the same question. Do not count it a second time.
  const permit = personal?.ticket ? await budget(env,{op:'status'}) : await budget(env,{op:'start',...accountQuota,silicon,personal:!!personal});
  if (permit.ok===false) {
    if (permit.reason==='off') return personal ? denied() : unavailable();
    return json({available:true,busy:true,limited:true});
  }
  if (personal && ['local','off'].includes(permit.mode)) return denied();
  let catalog,approval;
  if (personal?.ticket) {
    // Reject replay before any external price lookups or retrieval. Even a changed
    // request consumes its challenge, so a retry always needs a new confirmation.
    approval=await budget(env,{op:'consumeOnce',ticket:personal.ticket},accountQuota.user);
    if (!approval.ok) return json({error:'expired'},409);
  }
  if (personal) {
    catalog=await personalCatalog(request,personal.vendor,!!personal.ticket).catch(()=>null);
    if (!catalog) return json({error:'prices'},503);
    if (paid && !Object.hasOwn(catalog.paid,personal.model)) return json({error:'model'},400);
  }
  const invocationEnv=personal ? {SAKURA_SILICONFLOW_KEY:personal.key} : env;
  const personalId=personal ? accountQuota.user : undefined;
  let daily = !personal && permit.defer ? accountQuota : undefined;
  const limited = {available:true,busy:true,limited:true};
  async function chargeDaily() {
    if (!daily) return true;
    const ok = (await budget(env,{op:'daily',version:permit.version,...daily})).ok;
    if (ok) daily = undefined;
    return ok;
  }
  if (probe && probe !== 'local' && permit.mode === 'local') return denied();
  let attempts = 0, issue = 'budget';
  const tools = personal ? catalog.free : toolCatalog(env);
  const allowTools = !paid && silicon && !probe && permit.mode !== 'local';
  const stillAllowed = async () => {
    const user = await backend('/session');
    return allowed(user) && user.member === account.member &&
      (await budget(env,{op:'status'})).version === permit.version;
  };

  // Classification, ranking, uploads and answers share the same two-attempt ceiling.
  async function invoke(id,cost,run) {
    if (attempts >= 2 || left() < 5000) return null;
    if (personal && (paid || !isSilicon(id) || !Object.hasOwn(catalog.free,id))) return null;
    if (personal && !await stillAllowed()) throw Error('settings changed');
    const slot = await budget(env,{op:'reserve',id,version:personal ? 0 : permit.version,
      ...(isSilicon(id) ? {tokens:cost} : {daily})},personalId);
    if (!slot.ok) {
      if (slot.reason !== 'skip') throw Error('settings changed');
      return null;
    }
    if (!isSilicon(id)) daily = undefined;
    const began = Date.now();
    attempts++;
    let result;
    try {
      result = await run();
      if (personal && JSON.stringify(result ?? '').includes(personal.key)) result=null;
      issue = result ? '' : 'output';
    } catch (error) {
      issue = [400,401,402,403,404,429].includes(error?.status) ? 'HTTP '+error.status :
        error?.name === 'TimeoutError' || error?.message === 'timeout' ? 'timeout' : 'request';
    }
    await budget(env,{op:'finish',day:slot.day,id,success:!!result,reason:issue,latency:Date.now()-began},personalId);
    if (personal && ['HTTP 401','HTTP 402','HTTP 403','HTTP 429'].includes(issue)) attempts=2;
    return result;
  }
  const personalFailure=()=>json({error:['HTTP 401','HTTP 403'].includes(issue) ? 'credential' :
    issue==='HTTP 429' ? 'limited' : attempts ? 'provider' : 'prices'},409);
  if (media) {
    const note = (zh,en) => json({available:true,provider:'notice',answer:data.lang === 'zh' ? zh : en});
    if (!allowTools) return note('当前设置未开启图片和语音工具。','Media tools are disabled.');
    if (media === 'draw' && !data.question) return note('请描述想画的内容。','Describe what to draw.');
    if (media !== 'draw' && !attachment) return media === 'transcribe'
      ? note('请在独立提问框上传 MP3 或 WAV，再发送。','Attach an MP3 or WAV in Ask Sakura and send.')
      : note('请在独立提问框上传 JPG 或 PNG，再发送。','Attach a JPG or PNG in Ask Sakura and send.');
    for (const id of mediaOrder(media,data.question)) {
      const model = tools[id] || (!personal && siliconModels[id]);
      if (!model) continue;
      const result = await invoke(id,attachment?.url ? 16000 : 4096,() =>
        mediaResult(invocationEnv,id,media,data,attachment,Math.min(media === 'draw' ? 34000 : 18000,left()-4000)));
      if (!result) continue;
      if (!await stillAllowed()) return denied();
      return json({available:true,role:media,provider:id,model,routing:'fixed',...result});
    }
    if (personal) return personalFailure();
    return attempts ? note('处理失败，请检查文件或稍后重试。','Processing failed. Check the file or try again later.') : json(limited);
  }
  if (!isStaffTask && !probe) {
    const direct = await directAnswer(data);
    if (direct) return json(await chargeDaily() ? direct : limited);
  }
  const plan = await planQuestion(data,permit,probe,allowTools
    ? question => invoke('silicon',2300,()=>classifyText(invocationEnv,question)) : null);
  const {goal,routing} = plan;
  let role = plan.role;
  async function local() {
    if (personal || isStaffTask) return {available:false};
    if (left() < 1400) return {available:false};
    if (!await chargeDaily()) return limited;
    try {
      const result = await backend('/assistant',data,Math.min(3500,left()));
      return {...result,provider:'local',role,routing};
    } catch { return {available:false}; }
  }
  if (permit.mode === 'local' || probe === 'local') return json(await local());

  // Look up the exact stored public revision. Never accept browser-supplied comment text.
  async function context() {
    return backend('/assistant/context',data).catch(() => null);
  }
  const evidence = goal === 'general' ? null : await context();
  let comment, sources = [];
  if (isStaffTask) {
    if (!evidence?.comment) return json({error:'stale'},409);
    comment = evidence.comment;
    data.lang = evidence.lang;
  } else {
    sources = evidence?.sources || [];
    if (!sources.length && goal !== 'general') sources = await findSources(env.ASSETS,data.lang,data.question).catch(() => []);
    if (!sources.length && (goal === 'site' || goal === 'live' || role === 'research')) {
      if (personal) return json({error:'evidence'},409);
      if (probe) return json({available:true,issue:'evidence'});
      return json(await local());
    }
  }
  const models = personal ? catalog.free : providers(env,country,isStaffTask);
  if (sources.length) role = 'research';
  if (!probe && byTask(permit.mode) && permit.preferences?.[role] === 'local')
    return personal ? denied() : json(await local());
  let helper;
  if (allowTools && byTask(permit.mode) && !attempts && sources.length > 1 &&
      goal !== 'live' && !/最新|最近|最新发布|latest|newest|recent/i.test(data.question)) {
    const id = ranker(data.question);
    const matches = await invoke(id,9000,()=>reorder(invocationEnv,id,data.question,sources.slice(0,6)));
    if (matches) { sources = matches; helper = tools[id]; }
  }
  sources = sources.slice(0,3);
  const safeSources = sources.map(({text,...source}) => source);
  const messages = prompt(data,sources,comment,role);
  const general = !isStaffTask && !sources.length;
  if (paid) {
    const result=await paidRequest({env,personal,user:accountQuota.user,session:headers.Cookie,version:permit.version,
      prices:catalog.paid,approval,data,messages,sources:safeSources,role,stillAllowed,ms:left()-4000});
    return json(result,result.error ? 409 : 200);
  }
  const order = probe ? [probe] : orderFor(role,models,permit);
  for (const id of order) {
    if (!messages || attempts >= 2 || left() < 7000) break;
    const answer = await invoke(id,tokenReserve(id,messages),async () => {
      const raw = await generate(invocationEnv,id,models[id],messages,Math.min(reasoning(id) ? 18000 : 9500,left()-4000));
      return output(raw,data.lang,sources.length,general);
    });
    if (!answer) continue;
    const current = await backend('/session');
    if (!allowed(current) || current.member !== account.member) return denied();
    if (isStaffTask) {
      if (!staff(current)) return denied();
      if ((await context())?.comment !== comment) return json({error:'stale'},409);
    }
    if ((await budget(env,{op:'status'})).version !== permit.version) return unavailable();
    const result = isStaffTask ? {suggestion:answer,excerpt:comment.length > 1100} : {answer,sources:safeSources,kind:general?'general':'sources'};
    return json({available:true,role,routing,provider:id,model:models[id],helper,...result});
  }
  if ((await budget(env,{op:'status'})).version !== permit.version) return unavailable();
  if (personal) return personalFailure();
  if (probe) return json({available:true,provider:probe,model:models[probe],role,routing,issue});
  if (!isStaffTask && sources.length) {
    if (!await stillAllowed()) return denied();
    return json({available:true,answer:'',sources:safeSources,provider:'sources',role,routing,helper});
  }
  return json(await local());
}
