// This public identifier is also published verbatim in ads.txt. Delivery is controlled separately in advertising.mjs.
export const productionSeller = 'pub-2732386501523887';

export function sitePublisher(site, override) {
  const onPrimary = site && new URL(site).origin === 'https://objectnotfound.top';
  return publisherIdentity(override ?? (onPrimary ? productionSeller : ''));
}

// Publisher verification is independent of ad delivery.
export function publisherIdentity(input) {
  const raw = String(input ?? '').trim();
  if (!raw) return null;
  const id = raw.replace(/^ca-/, '');
  if (!/^pub-\d{16}$/.test(id) || /^pub-(\d)\1{15}$/.test(id) || id === 'pub-1234567890123456') {
    throw new Error('PUBLIC_ADSENSE_CLIENT must be a genuine publisher ID in pub- or ca-pub- format.');
  }
  return { client: 'ca-' + id, seller: 'google.com, ' + id + ', DIRECT, f08c47fec0942fa0' };
}
