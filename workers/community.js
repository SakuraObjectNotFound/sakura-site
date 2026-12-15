import { providers } from './sakura-models.js';
import { sakura } from './sakura.js';

const json = (status, error) => Response.json({ error }, {
  status,
  headers: { 'Cache-Control': 'no-store' },
});

const route = /^(?:assistant|health|config|session(?:\/renew)?|login|register|activate|logout|topics|moderation|entry\/(?:edit|delete|report|resolve)|invite|email\/(?:code|bind)|account\/(?:name|password)|posts\/(?:forum:[0-9a-f]{32}|(?:blog|reading):[a-z0-9-]{1,100}))$/;

async function readBody(request, limit = 16384) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const chunks = [];
  let size = 0;

  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }

  const result = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return result;
}

export async function onRequest({ request, env, fetchOrigin = fetch }) {
  if (!['GET', 'POST'].includes(request.method)) return json(405, 'method');

  const url = new URL(request.url);
  let path;
  try {
    path = decodeURIComponent(url.pathname).slice('/api/community/'.length);
  } catch {
    return json(400, 'invalid');
  }
  const assistantAdmin = path === 'admin/sakura';
  const assistant = path === 'assistant';
  const offline = () => Response.json({ available: false }, { headers: { 'Cache-Control': 'no-store' } });
  if (assistant && env.SEARCH_AI === 'off') return offline();
  // Never forward a personal request to the legacy origin when the Worker is disabled.
  const personal = url.searchParams.has('personal') || request.headers.has('Authorization');
  if (personal && (assistantAdmin || (assistant && (!env.SAKURA_BUDGET || env.SAKURA_PERSONAL_KEYS!=='1'))))
    return json(403,'forbidden');
  const adminRead = /^admin\/(?:users|invites|log)$/.test(path);
  const adminWrite = /^admin\/(?:access|revoke)$/.test(path);
  if ((adminRead && request.method !== 'GET') || (adminWrite && request.method !== 'POST')) return json(405, 'method');
  const readerRoute = /^reader(?:\/(?:topic|bookmark|tracking|clear|time))?$/.test(path);
  if (!assistantAdmin && !route.test(path) && !readerRoute && !adminRead && !adminWrite) return json(404, 'missing');
  if (readerRoute && ((path === 'reader') !== (request.method === 'GET'))) return json(405, 'method');

  if (request.method === 'POST' && request.headers.get('Origin') !== url.origin) {
    return json(403, 'forbidden');
  }
  const session = request.headers.get('Cookie')?.match(/(?:^|;\s*)(__Host-sakura-community=[A-Za-z0-9_-]{43})(?:;|$)/);
  if (assistant && !session) return request.method === 'GET' ? offline() : json(403, 'forbidden');
  if ((assistantAdmin || adminRead || adminWrite || path === 'invite') && !session) return json(403, 'forbidden');
  if (readerRoute && !session) return json(401, 'login');
  if (path === 'session' && request.method === 'GET' && !session) {
    return Response.json({ name: null }, {
      headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
    });
  }
  if (!env.COMMUNITY_PROXY_KEY || !env.COMMUNITY_ORIGIN) return assistant ? offline() : json(503, 'unavailable');

  try {
    const origin = new URL(env.COMMUNITY_ORIGIN);
    if (origin.protocol !== 'https:' && origin.hostname !== '127.0.0.1') {
      return json(503, 'unavailable');
    }
    const headers = { 'X-Community-Key': env.COMMUNITY_PROXY_KEY };
    if (session) headers.Cookie = session[1];
    if (path === 'health' && request.method === 'GET') {
      // Private diagnostics only. Ignore client-supplied headers, send four flags, never keys.
      const configured = providers(env);
      headers['X-Sakura-Bindings'] = ['glm','zai','zhipu','silicon'].map(id => configured[id] ? '1' : '0').join('');
    }

    let body;
    if (request.method === 'POST') {
      if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json') return json(400, 'invalid');
      // Read large uploads only after the member check. Never pass one to the GCP proxy.
      if (assistant && request.headers.get('X-Sakura-Media') === '1') {
        if (!env.SAKURA_BUDGET) return offline();
        body = () => readBody(request, 2800000 + 16384);
      } else {
        body = await readBody(request);
        if (!body) return json(400, 'invalid');
      }
      headers['Content-Type'] = 'application/json';
    }
    if (assistantAdmin || (assistant && env.SAKURA_BUDGET)) {
      if (!env.SAKURA_BUDGET) return json(503, 'unavailable');
      return await sakura({request, env, origin, headers, fetchOrigin, body, admin: assistantAdmin});
    }
    if (path === 'login' || path === 'register' || path === 'activate' || path === 'email/code') {
      const client = request.headers.get('CF-Connecting-IP') || 'unknown';
      const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(env.COMMUNITY_PROXY_KEY + '\n' + client));
      headers['X-Community-Visitor'] = Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, '0')).join('');
    }

    const upstream = await fetchOrigin(new URL('/' + path + (assistant ? '' : url.search), origin), {
      method: request.method,
      headers,
      body,
      redirect: 'manual',
      signal: AbortSignal.timeout(assistant ? (request.method === 'GET' ? 1800 : 38500) : path === 'email/code' ? 15000 : 4000),
    });
    if (upstream.status >= 500 || !upstream.headers.get('Content-Type')?.startsWith('application/json')) {
      return assistant ? offline() : json(503, 'unavailable');
    }
    const response = Response.json(await upstream.json(), {
      status: upstream.status,
      headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
    });
    const cookie = upstream.headers.get('Set-Cookie');
    if (cookie && !assistant) response.headers.set('Set-Cookie', cookie);
    return response;
  } catch {
    return assistant ? offline() : json(503, 'unavailable');
  }
}
