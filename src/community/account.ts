import { communityCopy } from './copy';

export type Member = { moderator?: number; delegated?: number; name?: string | null; invited?: number; contributions?: number };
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
      case 'suspended': return text.suspended;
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

export function canManage(member?: Member | null) {
  return member?.moderator === 2 || (member?.moderator === 1 && member.delegated === 1);
}

export function memberBadges(member: Member, text: Copy) {
  const level = contributionLevel(member.contributions || 0);
  const badges = element('span', undefined, 'community-badges');
  if (canManage(member)) {
    badges.append(element('span', member.moderator === 2 ? text.superAdmin : text.moderator, 'community-badge community-invited'));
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

const sessionHint = 'sakura-session-hint-v1';
let memoryHint: string | null = null;
function hint() {
  try { return localStorage.getItem(sessionHint) ?? memoryHint; } catch { return memoryHint; }
}

// The hint only controls when to check the HttpOnly session.
export function guestReadingAvailable() {
  return !account && hint() !== 'member';
}

function invalidateAccount() {
  revision++;
  account = null;
  change.dispatchEvent(new Event('change'));
}

const authEvents = typeof BroadcastChannel === 'function' ? new BroadcastChannel('sakura-account') : null;
function sessionChanged() {
  invalidateAccount();
  void (pending ?? Promise.resolve()).then(() => refreshAccount(true));
}
authEvents?.addEventListener('message', sessionChanged);
if (!authEvents) window.addEventListener('storage', event => {
  if (event.key === sessionHint && (event.oldValue === 'member' || event.newValue === 'member')) sessionChanged();
});

export function updateAccount(value: Account | null, notifyTabs = true) {
  const previousMember = account?.member;
  revision++;
  account = value?.name ? value : null;
  memoryHint = account ? 'member' : String(Date.now());
  try { localStorage.setItem(sessionHint, memoryHint); } catch {}
  if (notifyTabs && previousMember !== account?.member) authEvents?.postMessage('session-change');
  change.dispatchEvent(new Event('change'));
}

export function watchAccount(handler: (value: Account | null) => void) {
  change.addEventListener('change', () => handler(account));
  handler(account);
}

export function refreshAccount(force = false) {
  if (pending) return pending;
  const age = Date.now() - Number(hint());
  if (!force && !account && age >= 0 && age < 600000) return Promise.resolve();
  const previous = revision;
  pending = api<Account>('session').then((member) => {
    if (revision !== previous) return;
    updateAccount(member, false);
    if (member.renewable) void api('session/renew', {}).catch(() => {});
  }).catch(() => {
    if (revision === previous) invalidateAccount();
  }).finally(() => { pending = null; });
  return pending;
}
