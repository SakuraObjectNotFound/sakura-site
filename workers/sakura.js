import { budget } from './sakura-budget.js';
import { directAnswer } from './sakura-tools.js';
import { byTask, planQuestion, orderFor, routeSummary, validChanges } from './sakura-routing.js';
import { providers, generate, prompt, output, providerIssues, isSilicon, reasoning, tokenReserve } from './sakura-models.js';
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
    if (question.length < 2 || question.length > 1000) return null;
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
    const local = (await backend('/assistant').catch(() => null))?.available === true;
    const locked = env.SEARCH_AI === 'off';
    return json({...state,models,local,locked,routes:routeSummary(models,state,local,locked),
      issues:providerIssues(env,country),deployment:env.CF_VERSION_METADATA?.id?.slice(0,8)});
  }
  if (!post) {
    const {mode} = await budget(env,{op:'status'});
    if (mode === 'off') return unavailable();
    if (mode !== 'local' && Object.keys(providers(env,country)).length) return json({available:true});
    return json({available:(await backend('/assistant')).available === true});
  }
  const input = parse(body);
  const data = task(input);
  if (!data) return json({error:'invalid'},400);
  const isStaffTask = data.mode !== 'ask';
  if (isStaffTask && !staff(account)) return denied();
  const probe = input.testProvider;
  if (probe !== undefined) {
    if (!owner || isStaffTask) return denied();
    if (typeof probe !== 'string' || (probe !== 'local' && !Object.hasOwn(providers(env,country),probe))) return json({error:'invalid'},400);
  }

  const accountQuota = {owner,user:await memberHash(env.COMMUNITY_PROXY_KEY,account.member)};
  const silicon = !isStaffTask && !!env.SAKURA_SILICONFLOW_KEY?.trim() && (!probe || isSilicon(probe));
  const permit = await budget(env,{op:'start',...accountQuota,silicon});
  if (!permit.ok) return permit.reason === 'off' ? unavailable() : json({available:true,busy:true,limited:true});
  let daily = permit.defer ? accountQuota : undefined;
  const limited = {available:true,busy:true,limited:true};
  async function chargeDaily() {
    if (!daily) return true;
    const ok = (await budget(env,{op:'daily',version:permit.version,...daily})).ok;
    if (ok) daily = undefined;
    return ok;
  }
  if (probe && probe !== 'local' && permit.mode === 'local') return denied();
  if (!isStaffTask && !probe) {
    const direct = await directAnswer(data);
    if (direct) return json(await chargeDaily() ? direct : limited);
  }
  const plan = await planQuestion(data,permit,probe,backend);
  const {goal,routing} = plan;
  let role = plan.role;
  async function local() {
    if (left() < 1400) return {available:false};
    if (!await chargeDaily()) return limited;
    try {
      const result = await backend('/assistant',data,Math.min(37500,left()));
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
      if (probe) return json({available:true,issue:'evidence'});
      return json(await local());
    }
  }
  const safeSources = sources.map(({text,...source}) => source);
  const models = providers(env,country,isStaffTask);
  if (sources.length) role = 'research';
  if (!probe && byTask(permit.mode) && permit.preferences?.[role] === 'local') return json(await local());
  const messages = prompt(data,sources,comment,role);
  const general = !isStaffTask && !sources.length;
  const order = probe ? [probe] : orderFor(role,models,permit);
  let attempts = 0, issue = 'budget';
  for (const id of order) {
    if (!messages || attempts >= 2 || left() < 7000) break;
    const slot = await budget(env,{op:'reserve',id,version:permit.version,
      ...(isSilicon(id) ? {tokens:tokenReserve(id,messages)} : {daily})});
    if (!slot.ok) {
      if (slot.reason === 'skip') continue;
      return unavailable();
    }
    if (!isSilicon(id)) daily = undefined;
    const began = Date.now();
    attempts++;
    let answer = '';
    try {
      const raw = await generate(env,id,models[id],messages,Math.min(reasoning(id) ? 18000 : 9500,left()-4000));
      answer = output(raw,data.lang,sources.length,general);
      issue = answer ? '' : 'output';
    } catch (error) {
      issue = [400,401,402,403,404,429].includes(error?.status) ? 'HTTP '+error.status :
        error?.name === 'TimeoutError' || error?.message === 'timeout' ? 'timeout' : 'request';
    }
    await budget(env,{op:'finish',day:slot.day,id,success:!!answer,reason:issue,latency:Date.now()-began});
    if (!answer) continue;
    const current = await backend('/session');
    if (!allowed(current) || current.member !== account.member) return denied();
    if (isStaffTask) {
      if (!staff(current)) return denied();
      if ((await context())?.comment !== comment) return json({error:'stale'},409);
    }
    if ((await budget(env,{op:'status'})).version !== permit.version) return unavailable();
    const result = isStaffTask ? {suggestion:answer,excerpt:comment.length > 1100} : {answer,sources:safeSources,kind:general?'general':'sources'};
    return json({available:true,role,routing,provider:id,model:models[id],...result});
  }
  if ((await budget(env,{op:'status'})).version !== permit.version) return unavailable();
  if (probe) return json({available:true,provider:probe,model:models[probe],role,routing,issue});
  const fallback = await local();
  if (!isStaffTask && sources.length && !fallback.answer && !fallback.busy) {
    return json({available:true,answer:'',sources:safeSources,provider:'sources',role,routing});
  }
  return json(fallback);
}
