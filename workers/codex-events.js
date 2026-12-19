// A fixed public feed only. No cookies, account data or input URLs go upstream.
const feed = 'https://codexreset.today/reset-events.json';
const lifetime = 300;
const json = (body, status = 200) => Response.json(body, {
  status, headers: {'Cache-Control': status === 200 ? 'public, max-age=' + lifetime : 'no-store'},
});

export function normalizeFeed(data, now = Date.now()) {
  const generated = Date.parse(data?.generated_at);
  if (!Array.isArray(data?.events) || !Number.isFinite(generated) || generated > now + 300000) {
    throw new Error('Unexpected feed');
  }
  const events = [];
  const seen = new Set();
  for (const item of data.events) {
    const time = Date.parse(item?.published_at);
    if (!Number.isFinite(time) || time > generated || time < Date.UTC(2024,0,1)) continue;
    const kind = item.confirmation_track === 'official' && item.time_basis === 'exact_completion'
      && item.type === 'public-social-confirmed' && ['cycle','banked'].includes(item.credit_kind)
      ? item.credit_kind : item.type === 'community-reported' ? 'report' : null;
    if (!kind) continue;
    let source;
    try { source = new URL(item.source_url); } catch { continue; }
    if (!['https://x.com','https://codex-resets.com','https://www.linkedin.com','https://openai.com'].includes(source.origin)
        || source.username || source.password || source.protocol !== 'https:') continue;
    const key = kind + '/' + time;
    if (seen.has(key)) continue;
    events.push({kind, time, url:source.origin + source.pathname});
    seen.add(key);
  }
  if (!events.some(e => e.kind === 'cycle')) throw new Error('No dated resets');
  return {generated, events:events.sort((a,b) => b.time - a.time).slice(0,150)};
}

export async function codexEvents(request, ctx, upstream = fetch, cache = globalThis.caches?.default) {
  if (request.method !== 'GET') return new Response(null, {status:405,headers:{Allow:'GET'}});
  const key = new Request(new URL('/api/codex-reset', request.url));
  const hit = await cache?.match(key).catch(() => null);
  if (hit) return hit;
  try {
    const response = await upstream(feed, {redirect:'error',signal:AbortSignal.timeout(5200),
      headers:{Accept:'application/json'}, cf:{cacheEverything:true,cacheTtl:lifetime}});
    if (!response.ok) throw new Error('Feed unavailable');
    const payload = await response.text();
    if (payload.length > 750000) throw new Error('Oversize feed');
    const result = json(normalizeFeed(JSON.parse(payload)));
    if (cache) ctx.waitUntil(cache.put(key,result.clone()).catch(() => {}));
    return result;
  } catch {
    return json({error:'feed_unavailable'},503);
  }
}
