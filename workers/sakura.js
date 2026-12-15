import { budget } from './sakura-budget.js';
import { providers, generate, prompt, output } from './sakura-models.js';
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
    if (question.length < 2 || question.length > 100) return null;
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
  const left = () => 30000 - (Date.now() - start);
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
    if (post && (!input || !['auto','local','off',...Object.keys(models)].includes(input.mode))) {
      return json({error:'invalid'},400);
    }
    const state = await budget(env,post ? {op:'mode',mode:input.mode,version:input.version} : {op:'status'});
    if (state.error) return json(state,409);
    const local = await backend('/assistant').catch(() => null);
    return json({...state,models,local:local?.available === true,locked:env.SEARCH_AI === 'off'});
  }
  if (!post) {
    const {mode} = await budget(env,{op:'status'});
    if (mode === 'off') return unavailable();
    if (mode !== 'local' && Object.keys(providers(env,country)).length) return json({available:true});
    return json({available:(await backend('/assistant')).available === true});
  }
  const data = task(parse(body));
  if (!data) return json({error:'invalid'},400);
  const isStaffTask = data.mode !== 'ask';
  if (isStaffTask && !staff(account)) return denied();

  const permit = await budget(env,{op:'start',owner,user:await memberHash(env.COMMUNITY_PROXY_KEY,account.member)});
  if (!permit.ok) return permit.reason === 'off' ? unavailable() : json({available:true,busy:true,limited:true});
  async function local() {
    if (left() < 1400) return {available:false};
    try {
      const result = await backend('/assistant',data,Math.min(21000,left()));
      return {...result,provider:'local'};
    } catch { return {available:false}; }
  }
  if (permit.mode === 'local') return json(await local());

  // Look up the exact stored public revision. Never accept browser-supplied comment text.
  async function context() {
    return backend('/assistant/context',data).catch(() => null);
  }
  const evidence = await context();
  let comment, sources = [];
  if (isStaffTask) {
    if (!evidence?.comment) return json({error:'stale'},409);
    comment = evidence.comment;
    data.lang = evidence.lang;
  } else {
    sources = evidence?.sources || [];
    if (!sources.length) sources = await findSources(env.ASSETS,data.lang,data.question).catch(() => []);
    if (!sources.length) return json(await local());
  }
  const safeSources = sources.map(({text,...source}) => source);
  const models = providers(env,country,isStaffTask);
  const messages = prompt(data,sources,comment);
  const order = Object.keys(models);
  if (models[permit.mode]) order.unshift(...order.splice(order.indexOf(permit.mode),1));
  let attempts = 0;
  for (const id of order) {
    if (!messages || attempts >= 2 || left() < 7000) break;
    const slot = await budget(env,{op:'reserve',id,version:permit.version});
    if (!slot.ok) {
      if (slot.reason === 'skip') continue;
      return unavailable();
    }
    const began = Date.now();
    attempts++;
    let answer = '';
    try {
      const raw = await generate(env,id,models[id],messages,Math.min(9500,left()-4000));
      answer = output(raw,data.lang,sources.length);
    } catch { /* No model responses or secrets in logs. The reservation remains charged. */ }
    await budget(env,{op:'finish',day:slot.day,id,success:!!answer,latency:Date.now()-began});
    if (!answer) continue;
    const current = await backend('/session');
    if (!allowed(current) || current.member !== account.member) return denied();
    if (isStaffTask) {
      if (!staff(current)) return denied();
      if ((await context())?.comment !== comment) return json({error:'stale'},409);
    }
    if ((await budget(env,{op:'status'})).version !== permit.version) return unavailable();
    const result = isStaffTask ? {suggestion:answer,excerpt:comment.length > 1100} : {answer,sources:safeSources};
    return json({available:true,provider:id,...result});
  }
  if ((await budget(env,{op:'status'})).version !== permit.version) return unavailable();
  const fallback = await local();
  if (!isStaffTask && !fallback.answer && !fallback.busy) {
    return json({available:true,answer:'',sources:safeSources,provider:'sources'});
  }
  return json(fallback);
}
