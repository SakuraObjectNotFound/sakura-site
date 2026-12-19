// https://codex-reset.com/developers/ · public data with attribution.
export const source = 'https://codex-reset.com/';
const agent = 'objectnotfound/1.0 (+https://objectnotfound.top/contact/)';
const minute = 60000;
const ttl = 5 * minute;

function sourceUrl(url) {
  try {
    const link = new URL(url);
    if (!['https://x.com', 'https://openai.com', 'https://status.openai.com', 'https://codex-reset.com'].includes(link.origin)
      || link.protocol !== 'https:' || link.username || link.password) return null;
    return link.origin + link.pathname;
  } catch { return null; }
}

const probability = n => Number.isFinite(n) && n >= 0 && n <= 100 ? Math.round(n) : null;
export function normalizeFeed(data, forecast, now = Date.now()) {
  const generated = Date.parse(data?.updated_at);
  if (!Array.isArray(data?.events) || !Number.isFinite(generated) || generated > now + 5*minute) {
    throw new Error('Unexpected reset data');
  }
  const seen = new Set();
  const events = [];
  for (const item of data.events) {
    const time = Date.parse(item?.announced_at);
    if (!Number.isFinite(time) || time > generated || time < Date.UTC(2024,0,1)) continue;
    let kind;
    if (item.group === 'reset' && item.announcement_state === 'announced') kind = 'cycle';
    else if (item.group === 'credits' && item.banked_state === 'available') kind = 'banked';
    else if (item.group === 'credits' && ['arriving','announced'].includes(item.banked_state)) kind = 'notice';
    else continue;
    const key = kind + '/' + time;
    if (seen.has(key)) continue;
    events.push({kind,time,url:sourceUrl(item.url) || source});
    seen.add(key);
  }
  events.sort((a,b)=>b.time-a.time);
  const latest = events.find(e => e.kind==='cycle');
  if (!latest) throw new Error('No confirmed resets');
  const result = {source,generated,events:events.slice(0,150)};
  // The two published endpoints can come from different batches. Never mix
  // an older forecast with a newer confirmed event, or age a prediction forward.
  const at = Date.parse(forecast?.updated_at);
  if (Math.abs(at-now) <= 60*minute && at <= now + 5*minute &&
      Date.parse(forecast.last_reset_at) === latest.time) {
    const signal = forecast.official_signal;
    const start = Date.parse(signal?.at);
    const end = Date.parse(signal?.window?.target_at);
    const link = sourceUrl(signal?.url);
    const deadline = signal?.window?.target_kind === 'deadline' && start > latest.time &&
      start <= at && end > now && link ? {end,url:link} : null;
    result.outlook = {
      at, day:probability(forecast.probabilities?.rounded_24h),
      twoDays:probability(forecast.probabilities?.rounded_48h), deadline,
    };
  }
  return result;
}

async function getData(path, send, now) {
  const res = await send(source+'api/'+path, {
    redirect:'error', signal:AbortSignal.timeout(5200),
    headers:{Accept:'application/json','User-Agent':agent},
  });
  if (!res.ok) {
    const error = new Error('Feed unavailable');
    const retry = res.headers.get('retry-after');
    if (res.status === 429 && retry) {
      error.retryAt = /^\d+$/.test(retry) ? now + Number(retry)*1000 : Date.parse(retry);
    }
    throw error;
  }
  const text = await res.text();
  if (text.length > 1250000) throw Error('Feed too large');
  return JSON.parse(text);
}

// Only one global Durable Object polls the publisher, even across data centres.
export async function pollResets(storage, send = fetch, now = Date.now()) {
  const prior = await storage.get('signals');
  if (prior?.next > now) return prior.data;
  let next = now + ttl;
  let data = prior?.data ?? null;
  const [timeline,forecast] = await Promise.allSettled([
    getData('timeline',send,now), getData('forecast',send,now),
  ]);
  for (const item of [timeline,forecast]) {
    if (Number.isFinite(item.reason?.retryAt)) next = Math.max(next,item.reason.retryAt);
  }
  try {
    const fresh = normalizeFeed(timeline.value,forecast.value,now);
    if (!data || fresh.generated >= data.generated) data = fresh;
  } catch { /* Keep the dated copy if the publisher is offline. */ }
  await storage.put('signals',{next,data});
  return data;
}

export async function codexEvents(request, ctx, env, cache = globalThis.caches?.default) {
  if (request.method !== 'GET') return new Response(null,{status:405,headers:{Allow:'GET'}});
  const key = new Request(new URL('/api/codex-reset?v=2', request.url));
  const hit = await cache?.match(key).catch(()=>null);
  if (hit) return hit;
  try {
    const ns = env.SAKURA_BUDGET;
    const stub = ns.get(ns.idFromName('reset-timeline-v2'));
    const upstream = await stub.fetch('https://internal/signals');
    const data = await upstream.json();
    if (!data?.events?.length) throw Error('No feed');
    const result = Response.json(data,{headers:{'Cache-Control':'public, max-age=60'}});
    if (cache) ctx.waitUntil(cache.put(key,result.clone()).catch(()=>{}));
    return result;
  } catch {
    return Response.json({error:'feed_unavailable',source},{status:503,headers:{'Cache-Control':'no-store'}});
  }
}
