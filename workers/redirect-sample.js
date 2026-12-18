import { isRecord, labHref, mergedHref } from '../src/data/series.mjs';

export async function redirectSample(request, assets) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return;
  const url = new URL(request.url);
  const route = /^\/(zh\/)?blog\/([a-z0-9-]+)(?:\/(?:index\.html)?)?$/.exec(url.pathname);
  if (!route) return;
  const lang = route[1] ? 'zh' : 'en';
  const merged = mergedHref(route[2], lang);
  if (merged) return Response.redirect(new URL(merged, url), 301);
  if (!isRecord(route[2])) return;
  // Only move URLs with a real sample. Keep other 404s and full tutorials intact.
  const sample = new URL('/labs/samples/' + lang + '/' + route[2] + '.json', url);
  const hit = await assets.fetch(new Request(sample, {method: 'HEAD'}));
  if (hit.status !== 200 || !hit.headers.get('Content-Type')?.includes('application/json')) return;
  return Response.redirect(new URL(labHref(route[2], lang), url), 301);
}
