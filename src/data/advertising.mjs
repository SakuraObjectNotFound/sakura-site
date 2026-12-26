import { productionSeller, sitePublisher } from './publisher.mjs';

export const productionOrigin = 'https://objectnotfound.top';

// Insert before the named case, never between a case anchor and its heading.
export const placements = Object.freeze({
  'java-chat-history-replay': 'case-java-session-roles',
  'java-decoding-scorecard': 'case-java-ai-workshop-mask-ignore',
  'java-hybrid-search-replay': 'case-java-rag-duplicate-chunks',
  'java-resume-after-crash': 'case-release-lab-agent-checkpoint-restart',
  'java-vector-index-switch': 'case-java-embedding-shard-merge',
});

export function advertising(site, env) {
  if (!site || new URL(site).origin !== productionOrigin) return null;
  const mode = env.PUBLIC_ADSENSE_MODE || 'off';
  if (mode === 'off') return null;
  if (mode !== 'pilot') throw new Error('Expected PUBLIC_ADSENSE_MODE=off or pilot');
  const publisher = sitePublisher(site, env.PUBLIC_ADSENSE_CLIENT);
  const slot = env.PUBLIC_ADSENSE_SLOT;
  const cmp = env.PUBLIC_COOKIEBOT_ID;
  const languages = env.PUBLIC_ADSENSE_LANGUAGES || 'zh';
  if (publisher?.client !== 'ca-' + productionSeller) throw new Error('Verify the seller before enabling ads');
  if (!/^\d{10}$/.test(slot || '') || /^(\d)\1+$/.test(slot)) throw new Error('A display ad slot is required');
  if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(cmp || '') || /^0[-0]+$/.test(cmp))
    throw new Error('A Cookiebot domain group UUID is required');
  if (!['zh', 'en', 'zh,en'].includes(languages)) throw new Error('Select zh, en or zh,en');
  return { client: publisher.client, cmp, slot, languages: languages.split(',') };
}

export function placementFor(config, path) {
  if (!config) return null;
  const match = /^\/(zh\/)?blog\/([a-z0-9-]+)\/$/.exec(path);
  if (!match || !config.languages.includes(match[1] ? 'zh' : 'en')) return null;
  return Object.hasOwn(placements, match[2]) ? placements[match[2]] : null;
}
