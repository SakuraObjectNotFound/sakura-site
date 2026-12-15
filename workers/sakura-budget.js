import { siliconModels, tools, activeTool, isSilicon, tokenReserve } from './sakura-models.js';

// The site object controls traffic and shared usage. Per-member objects isolate personal calls.
// Charge before dispatch. A timeout may still consume the provider's quota, so never refund attempts.
// Cloudflare calls reserve 80 Neurons. SiliconFlow has a separate rolling window per model.
export const limits = Object.freeze({ cloudflare: 90, zai: 30, zhipu: 30, google: 5 });
export const group = id => id === 'glm' || id === 'gemma' ? 'cloudflare' : isSilicon(id) ? 'silicon' : id;
const modes = ['auto', 'rules', 'glm', 'gemma', 'zai', 'zhipu', ...Object.keys(siliconModels), 'google', 'local', 'off'];

// Site limits, not an estimate of the account's remaining provider quota.
const tpm = 48000;
const capacity = id => id === 'sfDraw' ? 2 : 15;
// Retain a rolling day for images across UTC resets. Never refund a timed-out generation.
const images = (state,now) => (state.images || []).filter(t => t > now - 86400000);
function activity(state,id,now) {
  const calls = (state.windows?.[id] ?? []).filter(([at]) => at > now - 60000);
  const tokens = calls.reduce((sum,[,cost]) => sum + cost,0);
  return {calls, tokens};
}

function snapshot(state,id,now) {
  const {calls,tokens} = activity(state,id,now);
  const rpm = capacity(id);
  const count = id === 'sfDraw' ? images(state,now).length : 0;
  return {rpm,tpm,requests:calls.length,tokens,
    ...(id === 'sfDraw' ? {images:count,ipd:400} : {}),
    ready:count < 400 && calls.length < rpm && tokens + tokenReserve(id,[]) <= tpm};
}

export function transition(previous, input, now) {
  const day = Math.floor(now / 86400000);
  const minute = Math.floor(now / 60000);
  const state = previous?.day === day ? previous : {
    day, images:previous?.images ?? [], windows:previous?.windows ?? {}, mode:previous?.mode ?? 'auto', preferences:previous?.preferences ?? {}, users:{}, usage:{}, metrics:{}, version:previous?.version || 0,
  };
  const {op, id} = input;
  const status = () => ({
    mode:state.mode, version:state.version, preferences:state.preferences ?? {}, usage:state.usage, metrics:state.metrics, limits,
    silicon:Object.fromEntries([...Object.keys(siliconModels),...Object.keys(tools).filter(k => activeTool(k,now))].map(key => [key,snapshot(state,key,now)])),
    resetAt:(day + 1) * 86400000, reserved:(state.usage.cloudflare || 0) * 80,
  });
  const done = (result, write = true) => ({ result, state, write });
  if (op === 'status') return done(status(), false);
  if (op === 'mode') {
    if (!modes.includes(input.mode) || input.version !== state.version) return done({error:'stale'}, false);
    state.mode = input.mode;
    state.preferences ??= {};
    for (const [role,preferred] of Object.entries(input.changes ?? {})) {
      if (preferred) state.preferences[role] = preferred;
      else delete state.preferences[role];
    }
    state.version++;
    return done(status());
  }
  const deny = reason => done({ok:false, reason}, false);
  if (op === 'start' || op === 'daily') {
    if (state.mode === 'off' || (input.personal && state.mode === 'local')) return deny('off');
    const user = state.users[input.user] ?? {today:0};
    if (op === 'start') {
      if (user.minute !== minute) Object.assign(user, {minute, recent:0});
      if (state.minute !== minute) Object.assign(state, {minute, recent:0});
      if (user.recent >= 5 || state.recent >= 15) return deny('limit');
      user.recent++;
      state.recent++;
    } else if (state.version !== input.version) return deny('changed');
    // A question served entirely by SiliconFlow costs no daily slot. Charge once
    // if a different service is needed, even if the first attempt failed.
    const defer = op === 'start' && input.silicon === true && state.mode !== 'local';
    if (!defer) {
      if (user.today >= (input.owner ? 60 : 20) || (state.today || 0) >= 400) return deny('limit');
      user.today++;
      state.today = (state.today || 0) + 1;
    }
    state.users[input.user] = user;
    return done({ok:true, mode:state.mode, version:state.version, preferences:state.preferences ?? {},defer});
  }
  const bucket = group(id);
  if (!isSilicon(id) && !Object.hasOwn(limits, bucket)) return deny('unknown');
  const m = state.metrics[id] ?? {attempts:0, failures:0, cooldown:0, latency:0};
  if (op === 'finish') {
    if (input.day !== day || !state.metrics[id]) return deny('expired');
    m.latency = input.latency;
    m.lastError = input.success ? '' : input.reason || 'request';
    if (!input.success) {
      m.failures++;
      m.cooldown = now + 120000;
    }
    return done({ok:true});
  }
  if (op !== 'reserve' || input.version !== state.version || ['off','local'].includes(state.mode)) return deny('changed');
  if (m.cooldown > now) return deny('skip');
  if (isSilicon(id)) {
    const cost = input.tokens;
    if (!Number.isSafeInteger(cost) || cost < tokenReserve(id,[])) return deny('invalid');
    const {calls,tokens} = activity(state,id,now);
    if (Object.hasOwn(tools,id) && !activeTool(id,now)) return deny('skip');
    if (calls.length >= capacity(id) || tokens + cost > tpm) return deny('skip');
    if (id === 'sfDraw') {
      const previous = images(state,now);
      if (previous.length >= 400) return deny('skip');
      state.images = [...previous,now];
    }
    (state.windows ??= {})[id] = [...calls,[now,cost]];
  } else if ((state.usage[bucket] || 0) >= limits[bucket]) return deny('skip');
  // Deduct the daily question only when an eligible non-SiliconFlow call can be made.
  if (input.daily && !isSilicon(id)) {
    const charged = transition(state,{op:'daily',version:input.version,...input.daily},now);
    if (!charged.result.ok) return deny('skip');
  }
  m.attempts++;
  state.metrics[id] = m;
  state.usage[bucket] = (state.usage[bucket] || 0) + 1;
  return done({ok:true, day});
}

// Internal binding. Only counts, settings and a public catalog report, never member text or credentials.
export class SakuraBudget {
  constructor(ctx) { this.storage = ctx.storage; }
  async fetch(request) {
    const input = await request.json();
    const result = await this.storage.transaction(async txn => {
      if (input.op === 'approveOnce' || input.op === 'consumeOnce') {
        // One live confirmation per member. Only store an opaque challenge and a keyed digest.
        const key='confirmation-v1';
        if (input.op==='approveOnce') {
          const ticket=crypto.randomUUID(), expires=Date.now()+120000;
          await txn.put(key,{ticket,expires,digest:input.digest});
          return {ticket,expires};
        }
        const saved=await txn.get(key);
        if (!saved || saved.expires<=Date.now() || saved.ticket!==input.ticket) return {ok:false};
        await txn.delete(key);
        return {ok:true,digest:saved.digest,expires:saved.expires};
      }
      if (input.op === 'priceRead' || input.op === 'priceClaim' || input.op === 'priceSave') {
        const key = 'public-prices-v1';
        const state = (await txn.get(key)) || {};
        if (input.op === 'priceRead') return state;
        if (input.op === 'priceClaim') {
          // A model call may have completed even if the Worker died. Claim once per China day.
          if (state.day && state.day >= input.day) return {ok:false};
          await txn.put(key,{...state,day:input.day,status:'pending',started:Date.now()});
          return {ok:true,previous:state.last};
        }
        if (input.day !== state.day || state.status !== 'pending') return {ok:false};
        if (input.report) state.last = input.report;
        state.status = input.report ? 'done' : 'failed';
        await txn.put(key,state);
        return {ok:true};
      }
      const {state, result, write} = transition(await txn.get('budget'), input, Date.now());
      if (write) await txn.put('budget', state);
      return result;
    });
    return Response.json(result);
  }
}

export async function budget(env, input, personal) {
  const ns = env.SAKURA_BUDGET;
  const stub = ns.get(ns.idFromName(personal ? 'sakura-personal-v1:'+personal : 'sakura-v1'));
  const response = await stub.fetch('https://budget.internal/', {method:'POST',body:JSON.stringify(input)});
  if (!response.ok) throw Error('budget unavailable');
  return response.json();
}
