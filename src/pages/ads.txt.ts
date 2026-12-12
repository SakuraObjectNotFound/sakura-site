import { publisherIdentity } from '../data/publisher.mjs';

export function GET() {
  const identity = publisherIdentity(import.meta.env.PUBLIC_ADSENSE_CLIENT);
  const record = identity?.seller ?? '# objectnotfound currently has no authorized advertising sellers.';
  return new Response(record + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
