// The origin sees no identity for these routes. Cache only first pages at this PoP.
// Never serve stale discussion text, even if the origin fails after a deletion.
function lifetime(request, url) {
  if (request.method !== 'GET' || request.headers.has('Authorization') ||
      /(?:^|;\s*)__Host-sakura-community=/.test(request.headers.get('Cookie') || '')) return 0;
  const route = url.pathname.slice('/api/community/'.length);
  if (route === 'config' && !url.search) return 60;
  if (route === 'topics' && (!url.search || /^\?board=(general|technology|essays|short-fiction|chinese-fables)$/.test(url.search))) return 10;
  if (!url.search && /^posts\/(?:forum(?::|%3[Aa])[0-9a-f]{32}|(?:blog|reading)(?::|%3[Aa])[a-z0-9-]{1,100})$/.test(route)) return 10;
  return 0;
}

export async function publicRead(request, ctx, upstream, cache = globalThis.caches?.default) {
  if (!cache || !ctx?.waitUntil) return upstream();
  const url = new URL(request.url);
  const ttl = lifetime(request, url);
  if (!ttl) return upstream();
  // Keep cached copies distinct from requests for public URLs and earlier cache formats.
  url.searchParams.set('_sakura_public', '2');
  const key = new Request(url);
  try {
    const hit = await cache.match(key);
    if (hit) {
      const headers = new Headers(hit.headers);
      headers.set('Cache-Control', 'no-store');
      headers.set('X-Cache', 'HIT');
      return new Response(hit.body, { headers });
    }
  } catch { /* The origin also works without the edge cache. */ }
  const result = await upstream();
  if (result.status !== 200 || result.headers.has('Set-Cookie') ||
      !result.headers.get('Content-Type')?.startsWith('application/json')) return result;
  const copy = result.clone();
  const headers = new Headers(copy.headers);
  headers.set('Cache-Control', 'public, max-age=' + ttl + ', must-revalidate');
  ctx.waitUntil(Promise.resolve().then(() => cache.put(key, new Response(copy.body, {headers}))).catch(() => {}));
  result.headers.set('X-Cache', 'MISS');
  return result;
}
