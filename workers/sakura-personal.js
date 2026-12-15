import { budget } from './sakura-budget.js';
import { maxOutput, output, siliconModels, tools, activeTool } from './sakura-models.js';
import { siliconRates } from './sakura-price-check.js';

// Public data only. Never cache a member, a key, a question, or a confirmation.
async function prices(request, fresh) {
  const cache=globalThis.caches?.default;
  const url=new URL('/sakura-data/personal-rates-v1',request.url).href;
  if (cache && !fresh) {
    const hit=await cache.match(url).catch(()=>null);
    if (hit) {
      const data=await hit.json();
      if (Date.now()-data.checkedAt<180000) return data;
    }
  }
  const data={...await siliconRates(),checkedAt:Date.now()};
  if (cache) await cache.put(url,Response.json(data,{headers:{'Cache-Control':'public, max-age=180'}})).catch(()=>{});
  return data;
}

// Explicit chat integrations only. Never accept a user endpoint or substitute a different provider.
const reviewed=[
  'Qwen/Qwen2.5-14B-Instruct','Qwen/Qwen2.5-32B-Instruct','Qwen/Qwen2.5-72B-Instruct',
  'Qwen/Qwen3-14B','Qwen/Qwen3-32B','Qwen/Qwen3-30B-A3B-Instruct-2507',
  'Qwen/Qwen3-Coder-30B-A3B-Instruct','THUDM/GLM-4-32B-0414','deepseek-ai/DeepSeek-V3',
  'deepseek-ai/DeepSeek-V3.2','deepseek-ai/DeepSeek-V4-Pro','zai-org/GLM-4.5-Air',
];
const endpoints={
  silicon:'https://api.siliconflow.cn/v1/chat/completions',
  deepseek:'https://api.deepseek.com/chat/completions',
};
// https://api-docs.deepseek.com/zh-cn/quick_start/pricing/ (peak, cache miss, RMB/1M).
const deepseek={
  'deepseek-flash':{input:2,output:8,asOf:'2026-12-15'},
  'deepseek-v4-pro':{input:9,output:27,asOf:'2026-12-15'},
};

export async function personalCatalog(request,vendor,fresh=false) {
  if (vendor==='deepseek') return {paid:deepseek,free:{}};
  if (vendor!=='silicon') return null;
  const {rows,paid}=await prices(request,fresh);
  const free=Object.fromEntries(Object.entries({...siliconModels,...tools})
    .filter(([id,model])=>rows[model]==='zero' && (Object.hasOwn(siliconModels,id)||activeTool(id))));
  return {free,paid:Object.fromEntries(reviewed.filter(model=>Object.hasOwn(paid,model)).map(model=>[model,paid[model]]))};
}

export function personalInput(request, input, member) {
  const p=input.personal;
  const key=request.headers.get('Authorization')?.match(/^Bearer ([A-Za-z0-9_.~-]{12,256})$/)?.[1];
  if (!key || p?.member!==member || !['deepseek','silicon'].includes(p.vendor)) return null;
  const {vendor,mode,model,ticket}=p;
  if (mode==='free' && vendor==='silicon' && model===undefined && ticket===undefined) return {key,vendor};
  if (mode!=='paid' || typeof model!=='string' || !model || model.length>140 ||
      (ticket!==undefined && (typeof ticket!=='string' || !/^[0-9a-f-]{36}$/.test(ticket)))) return null;
  return {key,vendor,model,ticket};
}

const encoder=new TextEncoder();
async function fingerprint(secret,fields) {
  const key=await crypto.subtle.importKey('raw',encoder.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  const bytes=await crypto.subtle.sign('HMAC',key,encoder.encode(JSON.stringify(fields)));
  return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
}

// Only this function may dispatch a paid request. Bind the actual prompt (including retrieved
// excerpts), session, member, credentials, price and output cap before the one-time redemption.
export async function paidRequest({env,personal,user,session,version,prices,approval,data,messages,sources,role,stillAllowed,ms}) {
  const {key,vendor,model,ticket}=personal;
  if (!messages || !Object.hasOwn(prices,model) || !Object.hasOwn(endpoints,vendor)) return {error:'model'};
  const rate=prices[model];
  const options=vendor==='deepseek' ? {thinking:{type:'disabled'}} :
    /^Qwen\/Qwen3-(14|32)B$/.test(model) ? {enable_thinking:false} : {};
  const body={model,messages,max_tokens:maxOutput,...options};
  const digest=await fingerprint(env.COMMUNITY_PROXY_KEY,[user,session,version,key,vendor,rate,data,body]);
  if (!ticket) {
    const challenge=await budget(env,{op:'approveOnce',digest},user);
    return {available:true,quote:{...challenge,vendor,model,...rate,maxOutput,sources:sources.length}};
  }
  if (ms<3000 || !await stillAllowed()) return {error:'changed'};
  if (!approval?.ok || approval.expires<=Date.now() || approval.digest!==digest) return {error:'expired'};
  // Do not retry or switch accounts, even if the response was lost after billing.
  try {
    const res=await fetch(endpoints[vendor],{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(Math.min(18000,ms)),
      headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify(body),
    });
    if (!res.ok) return {error:[401,403].includes(res.status) ? 'credential' : res.status===429 ? 'limited' : 'provider'};
    const answer=output(await res.json(),data.lang,sources.length,!sources.length);
    if (!answer || answer.includes(key) || !await stillAllowed()) return {error:'provider'};
    return {available:true,answer,model,sources,role,routing:'manual',provider:vendor,
      kind:sources.length?'sources':'general'};
  } catch { return {error:'provider'}; }
}
