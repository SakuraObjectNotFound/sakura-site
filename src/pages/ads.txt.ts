import type { APIContext } from 'astro';
import { sitePublisher } from '../data/publisher.mjs';

export function GET({ site }: APIContext) {
  const identity = sitePublisher(site, import.meta.env.PUBLIC_ADSENSE_CLIENT);
  const record = identity?.seller ?? '# objectnotfound currently has no authorized advertising sellers.';
  return new Response(record + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
