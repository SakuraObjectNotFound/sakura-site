import { communityCopy } from './copy';

export type Member = { moderator?: number; name?: string | null; invited?: number; contributions?: number };
export type Account = Member & { member?: number; username?: string; email?: string | null; setup?: number; renewable?: boolean; activation?: boolean };
export type Copy = (typeof communityCopy)[keyof typeof communityCopy];

export class RequestError extends Error {
  constructor(public code: string) { super(code); }
}

export async function api<T>(path: string, data?: object, timeout = 6500): Promise<T> {
  const response = await fetch('/api/community/' + path, {
    method: data ? 'POST' : 'GET',
    ...(data ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) } : {}),
    cache: 'no-store',
    signal: AbortSignal.timeout(timeout),
  });
  const content = await response.json();
  if (!response.ok) throw new RequestError(content.error);
  return content;
}

export function errorText(error: unknown, text: Copy) {
  if (error instanceof RequestError) {
    switch (error.code) {
      case 'stale': return text.stale;
      case 'forbidden': return text.forbidden;
      case 'closed': return text.closed;
      case 'content_insult': return text.content_insult;
      case 'content_threat': return text.content_threat;
      case 'content_explicit': return text.content_explicit;
      case 'content_piracy': return text.content_piracy;
      case 'invalid': return text.invalid;
      case 'invalid_code': return text.invalid_code;
      case 'invalid_login': return text.invalid_login;
      case 'credentials': return text.credentials;
      case 'username_taken': return text.username_taken;
      case 'name_taken': return text.name_taken;
      case 'email_required': return text.email_required;
      case 'email_invalid': return text.email_invalid;
      case 'email_taken': return text.email_taken;
      case 'code_invalid': return text.code_invalid;
      case 'email_unavailable': return text.email_unavailable;
      case 'email_failed': return text.email_failed;
      case 'invalid_password': return text.invalid_password;
      case 'password_same': return text.password_same;
      case 'rate_limit': return text.rate_limit;
      case 'missing': return text.missing;
      case 'login': return text.loginRequired;
    }
  }
  return text.unavailable;
}

export function element(tag: string, text?: string, classes?: string) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (classes) node.className = classes;
  return node;
}

export function contributionLevel(count: number) {
  return count >= 20 ? 4 : count >= 5 ? 3 : count >= 1 ? 2 : 1;
}

export function memberBadges(member: Member, text: Copy) {
  const level = contributionLevel(member.contributions || 0);
  const badges = element('span', undefined, 'community-badges');
  if (member.moderator === 2) {
    badges.append(element('span', text.superAdmin, 'community-badge community-invited'));
    return badges;
  }
  badges.append(element('span', text.level + ' ' + level + ' · ' + text.levels[level - 1], 'community-badge'));
  if (member.invited) badges.append(element('span', text.invited, 'community-badge community-invited'));
  return badges;
}

const change = new EventTarget();
let account: Account | null = null;
let revision = 0;
let pending: Promise<void> | null = null;

const authEvents = typeof BroadcastChannel === 'function' ? new BroadcastChannel('sakura-account') : null;
authEvents?.addEventListener('message', () => {
  updateAccount(null, false);
  void (pending ?? Promise.resolve()).then(refreshAccount);
});

export function updateAccount(value: Account | null, notifyTabs = true) {
  const previousMember = account?.member;
  revision++;
  account = value?.name ? value : null;
  if (notifyTabs && previousMember !== account?.member) authEvents?.postMessage('session-change');
  change.dispatchEvent(new Event('change'));
}

export function watchAccount(handler: (value: Account | null) => void) {
  change.addEventListener('change', () => handler(account));
  handler(account);
}

export function refreshAccount() {
  if (pending) return pending;
  const previous = revision;
  pending = api<Account>('session').then((member) => {
    if (revision !== previous) return;
    updateAccount(member, false);
    if (member.renewable) void api('session/renew', {}).catch(() => {});
  }).catch(() => {
    if (revision === previous) updateAccount(null);
  }).finally(() => { pending = null; });
  return pending;
}
