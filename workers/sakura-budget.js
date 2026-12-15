import { siliconModels } from './sakura-models.js';

// One object for the whole production Worker, including all languages and both model tasks.
// Charge before dispatch. A timeout may still consume the provider's quota, so never refund attempts.
// <=5400 UTF-8 bytes plus template overhead, <=512 output tokens. Reserve 80 Neurons per CF call.
export const limits = Object.freeze({ cloudflare: 90, zai: 30, zhipu: 30, silicon: 20, google: 5 });
export const group = id => id === 'glm' || id === 'gemma' ? 'cloudflare' : Object.hasOwn(siliconModels,id) ? 'silicon' : id;
const modes = ['auto', 'rules', 'glm', 'gemma', 'zai', 'zhipu', ...Object.keys(siliconModels), 'google', 'local', 'off'];

export function transition(previous, input, now) {
  const day = Math.floor(now / 86400000);
  const minute = Math.floor(now / 60000);
  const state = previous?.day === day ? previous : {
    day, mode:previous?.mode ?? 'auto', preferences:previous?.preferences ?? {}, users:{}, usage:{}, metrics:{}, version:previous?.version || 0,
  };
  const {op, id} = input;
  const status = () => ({
    mode:state.mode, version:state.version, preferences:state.preferences ?? {}, usage:state.usage, metrics:state.metrics, limits,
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
  if (op === 'start') {
    if (state.mode === 'off') return deny('off');
    const key = input.user;
    const user = state.users[key] ?? {today:0};
    if (user.minute !== minute) Object.assign(user, {minute, recent:0});
    if (user.recent >= 5 || user.today >= (input.owner ? 60 : 20)) return deny('limit');
    if (state.minute !== minute) Object.assign(state, {minute, recent:0});
    if (state.recent >= 15 || (state.today || 0) >= 400) return deny('limit');
    user.today++; user.recent++; state.users[key] = user;
    state.recent++; state.today = (state.today || 0) + 1;
    return done({ok:true, mode:state.mode, version:state.version, preferences:state.preferences ?? {}});
  }
  const bucket = group(id);
  if (!Object.hasOwn(limits, bucket)) return deny('unknown');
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
  if (m.cooldown > now || (state.usage[bucket] || 0) >= limits[bucket]) return deny('skip');
  m.attempts++;
  state.metrics[id] = m;
  state.usage[bucket] = (state.usage[bucket] || 0) + 1;
  return done({ok:true, day});
}

// Only reachable through the internal Durable Object binding. No text, cookies or credentials stored.
export class SakuraBudget {
  constructor(ctx) { this.storage = ctx.storage; }
  async fetch(request) {
    const input = await request.json();
    const result = await this.storage.transaction(async txn => {
      const {state, result, write} = transition(await txn.get('budget'), input, Date.now());
      if (write) await txn.put('budget', state);
      return result;
    });
    return Response.json(result);
  }
}

export async function budget(env, input) {
  const ns = env.SAKURA_BUDGET;
  const stub = ns.get(ns.idFromName('sakura-v1'));
  const response = await stub.fetch('https://budget.internal/', {method:'POST',body:JSON.stringify(input)});
  if (!response.ok) throw Error('budget unavailable');
  return response.json();
}
