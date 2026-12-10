import { communityCopy } from './copy';
import { boards, forumHref } from './boards';

type Member = { name?: string | null; invited?: number; contributions?: number };
type Account = Member & { username?: string; moderator?: number; setup?: number; renewable?: boolean };
type Entry = Member & { id: number; key?: string; title?: string; name: string; body?: string; created: number; reply_to?: string; board?: string; thread?: string };
type Listing = { items: Entry[]; before: number | null; topic?: Entry };

class RequestError extends Error {
  constructor(public code: string) { super(code); }
}

async function api<T>(path: string, data?: object): Promise<T> {
  const response = await fetch('/api/community/' + path, {
    method: data ? 'POST' : 'GET',
    ...(data ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) } : {}),
    cache: 'no-store',
    signal: AbortSignal.timeout(6500),
  });
  const content = await response.json();
  if (!response.ok) throw new RequestError(content.error);
  return content;
}

function element(tag: string, text?: string, classes?: string) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (classes) node.className = classes;
  return node;
}

function start(root: HTMLElement) {
  const lang = root.dataset.lang === 'zh' ? 'zh' : 'en';
  const text = communityCopy[lang];
  const locale = lang === 'zh' ? 'zh-CN' : 'en';
  const query = new URLSearchParams(location.search);
  const topicParam = query.get('topic') ?? '';
  const forumTopic = /^[0-9a-f]{32}$/.test(topicParam) ? topicParam : '';
  const board = boards.find((entry) => entry.id === query.get('board'))?.id || '';
  const boardName = (id?: string) => boards.find((entry) => entry.id === id)?.[lang];
  const articleKey = root.dataset.thread;
  const key = articleKey || (forumTopic ? 'forum:' + forumTopic : '');
  const endpoint = key ? 'posts/' + encodeURIComponent(key) : 'topics';
  const draftKey = 'community-draft:' + (key || (board ? 'forum:' + board : 'forum'));
  const find = <T extends HTMLElement>(id: string) => root.querySelector<T>('[data-community-' + id + ']')!;
  const login = find<HTMLFormElement>('login');
  const register = find<HTMLFormElement>('register');
  const guest = find('guest');
  const compose = find<HTMLFormElement>('compose');
  const title = compose.elements.namedItem('title') as HTMLInputElement;
  const body = compose.elements.namedItem('body') as HTMLTextAreaElement;
  const boardSelect = compose.elements.namedItem('board') as HTMLSelectElement;
  const status = find('status');
  const feedback = find('feedback');
  const list = find('list');
  const topic = find('topic');
  const retry = find<HTMLButtonElement>('retry');
  const more = find<HTMLButtonElement>('more');
  const submit = compose.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const loginSubmit = login.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const registerSubmit = register.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const account = find('account');
  const logout = find<HTMLButtonElement>('logout');
  const moderation = root.querySelector<HTMLDetailsElement>('[data-community-moderation]');
  let user: Account | null = null;
  let before: number | null = null;
  let parent: number | undefined;
  let busy = false;
  let loaded = false;
  let sending = false;

  const home = find<HTMLAnchorElement>('home');
  home.hidden = !forumTopic;
  if (!articleKey && board) home.href = forumHref(lang, board);
  find('title').hidden = Boolean(key);
  find('board-field').hidden = Boolean(key);
  boardSelect.disabled = Boolean(key);
  boardSelect.value = board || 'general';
  title.disabled = Boolean(key);
  title.required = !key;
  find('new-topic').hidden = Boolean(key);
  if (!articleKey) {
    document.querySelectorAll<HTMLAnchorElement>('[data-forum-board]').forEach((link) => {
      if (link.dataset.forumBoard === board) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    const switcher = document.querySelector<HTMLAnchorElement>('a[data-language-switch]');
    if (switcher) {
      const target = new URL(switcher.href);
      if (board) target.searchParams.set('board', board);
      if (forumTopic) target.searchParams.set('topic', forumTopic);
      switcher.href = target.href;
    }
  }

  try {
    const draft = JSON.parse(localStorage.getItem(draftKey) || '{}');
    if (typeof draft.title === 'string') title.value = draft.title.slice(0, 100);
    if (typeof draft.body === 'string') body.value = draft.body.slice(0, 3000);
    if (!key && boards.some((item) => item.id === draft.board)) boardSelect.value = draft.board;
  } catch {}

  let submissionId = crypto.randomUUID();
  function saveDraft() {
    submissionId = crypto.randomUUID();
    try {
      if (title.value || body.value) {
        localStorage.setItem(draftKey, JSON.stringify({ title: title.value, body: body.value, board: boardSelect.value }));
      } else {
        localStorage.removeItem(draftKey);
      }
    } catch {}
  }

  function errorText(error: unknown) {
    if (error instanceof RequestError) {
      switch (error.code) {
        case 'invalid': return text.invalid;
        case 'invalid_code': return text.invalid_code;
        case 'invalid_login': return text.invalid_login;
        case 'credentials': return text.credentials;
        case 'username_taken': return text.username_taken;
        case 'name_taken': return text.name_taken;
        case 'rate_limit': return text.rate_limit;
        case 'missing': return text.missing;
        case 'login': return text.loginRequired;
      }
    }
    return text.unavailable;
  }

  function syncActions() {
    submit.disabled = !user || !loaded || sending;
  }

  function memberBadges(member: Member) {
    const count = member.contributions || 0;
    const level = count >= 20 ? 4 : count >= 5 ? 3 : count >= 1 ? 2 : 1;
    const badges = element('span', undefined, 'community-badges');
    badges.append(element('span', text.level + ' ' + level + ' · ' + text.levels[level - 1], 'community-badge'));
    if (member.invited) badges.append(element('span', text.invited, 'community-badge community-invited'));
    return badges;
  }

  function showRegistration(show: boolean) {
    register.hidden = !show;
    login.hidden = show;
    find('login-tab').setAttribute('aria-pressed', String(!show));
    find('register-tab').setAttribute('aria-pressed', String(show));
  }

  function setUser(member: Account | null) {
    user = member?.name ? member : null;
    guest.hidden = Boolean(user);
    account.hidden = !user;
    find('setup').hidden = !user?.setup;
    if (user) {
      showRegistration(false);
      find('user').replaceChildren(text.signedIn + ' ' + user.name, memberBadges(user));
    }
    if (moderation) {
      moderation.hidden = !user?.moderator;
      if (moderation.hidden) {
        moderation.open = false;
        find('review-list').replaceChildren();
        const issued = find('issued');
        issued.hidden = true;
        issued.querySelector('input')!.value = '';
      }
    }
    syncActions();
  }

  function replyTo(entry?: Entry) {
    if (parent !== entry?.id) submissionId = crypto.randomUUID();
    parent = entry?.id;
    find('reply').hidden = !entry;
    find('reply-name').textContent = entry ? text.replying + ' ' + entry.name : '';
    if (entry) body.focus();
  }

  function byline(entry: Entry) {
    const date = new Date(entry.created * 1000);
    const line = element('p', undefined, 'community-byline');
    const time = document.createElement('time');
    time.dateTime = date.toISOString();
    time.textContent = new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(date);
    line.append(entry.name, ' · ', time);
    if (entry.board) line.append(' · ' + boardName(entry.board));
    if (entry.reply_to) line.append(' · ' + text.replying + ' ' + entry.reply_to);
    line.append(memberBadges(entry));
    return line;
  }

  function card(entry: Entry) {
    const item = element('li', undefined, 'community-entry');
    if (entry.key && entry.title) {
      const link = document.createElement('a');
      const params = new URLSearchParams({ topic: entry.key.slice('forum:'.length) });
      if (entry.board) params.set('board', entry.board);
      link.href = '?' + params.toString();
      link.textContent = entry.title;
      item.append(link, byline(entry));
    } else {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = text.reply;
      button.addEventListener('click', () => replyTo(entry));
      item.append(byline(entry), element('p', entry.body, 'community-body'), button);
    }
    return item;
  }

  async function populate(append = false) {
    if (busy) return;
    busy = true;
    retry.hidden = true;
    more.disabled = true;
    status.textContent = text.loading;
    try {
      const params = new URLSearchParams();
      if (!key && board) params.set('board', board);
      if (append && before) params.set('before', String(before));
      const page = await api<Listing>(endpoint + (params.size ? '?' + params : ''));
      if (!append) list.replaceChildren();
      if (page.topic) {
        topic.replaceChildren(element('h2', page.topic.title), byline(page.topic), element('p', page.topic.body, 'community-body'));
        topic.hidden = false;
      }
      list.append(...page.items.map(card));
      before = page.before;
      more.hidden = !before;
      status.textContent = page.items.length || append ? '' : articleKey ? text.noComments : key ? text.noReplies : text.noTopics;
      loaded = true;
    } catch (error) {
      status.textContent = errorText(error);
      retry.hidden = false;
      if (!append) loaded = false;
    } finally {
      busy = false;
      more.disabled = false;
      syncActions();
    }
  }

  async function loadAccount() {
    try {
      const member = await api<Account>('session');
      setUser(member);
      if (member.renewable) void api('session/renew', {}).catch(() => {});
    } catch {
      setUser(null);
    }
  }

  function bindAuth(form: HTMLFormElement, button: HTMLButtonElement, path: 'login' | 'register') {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      button.disabled = true;
      feedback.textContent = '';
      try {
        const session = await api<Account>(path, Object.fromEntries(new FormData(form)));
        setUser(session);
        form.reset();
        if (!loaded) void populate();
        body.focus();
      } catch (error) {
        feedback.textContent = errorText(error);
      } finally {
        button.disabled = false;
      }
    });
  }

  bindAuth(login, loginSubmit, 'login');
  bindAuth(register, registerSubmit, 'register');
  find('login-tab').addEventListener('click', () => showRegistration(false));
  find('register-tab').addEventListener('click', () => showRegistration(true));
  find('setup').addEventListener('click', () => showRegistration(register.hidden));

  logout.addEventListener('click', async () => {
    logout.disabled = true;
    try {
      await api('logout', {});
      setUser(null);
      feedback.textContent = '';
    } catch (error) {
      feedback.textContent = errorText(error);
    } finally {
      logout.disabled = false;
    }
  });

  compose.addEventListener('input', saveDraft);
  compose.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!user || !loaded || sending) return;
    sending = true;
    syncActions();
    feedback.textContent = '';
    const currentId = submissionId;
    try {
      await api(endpoint, { body: body.value, title: title.value, board: boardSelect.value, parent, submission: currentId });
      if (currentId === submissionId) {
        compose.reset();
        boardSelect.value = board || 'general';
        replyTo();
        saveDraft();
      }
      feedback.textContent = text.pending;
    } catch (error) {
      feedback.textContent = errorText(error);
      if (error instanceof RequestError && error.code === 'login') setUser(null);
    } finally {
      sending = false;
      syncActions();
    }
  });

  find('cancel').addEventListener('click', () => replyTo());
  retry.addEventListener('click', () => {
    void populate();
    void loadAccount();
  });
  more.addEventListener('click', () => void populate(true));
  if (moderation) {
    const reviewStatus = find('review-status');
    const reviewList = find('review-list');
    let reviewing = false;

    async function loadQueue() {
      if (!user?.moderator || reviewing) return;
      reviewing = true;
      reviewStatus.textContent = text.loading;
      const session = user;
      try {
        const pending = await api<{ items: Entry[] }>('moderation');
        if (user !== session) return;
        reviewList.replaceChildren(...pending.items.map(reviewCard));
        reviewStatus.textContent = pending.items.length ? '' : text.reviewEmpty;
      } catch (error) {
        reviewStatus.textContent = errorText(error);
      } finally {
        reviewing = false;
      }
    }

    function reviewCard(entry: Entry) {
      const item = element('li', undefined, 'community-entry');
      item.append(element('strong', entry.title || entry.thread), byline(entry), element('p', entry.body, 'community-body'));
      const actions = element('div', undefined, 'community-review-actions');
      for (const approve of [true, false]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = approve ? text.approve : text.reject;
        button.addEventListener('click', async () => {
          actions.querySelectorAll('button').forEach((control) => (control.disabled = true));
          try {
            await api('moderation', { id: entry.id, approve });
            await loadQueue();
            if (approve) void populate();
          } catch (error) {
            reviewStatus.textContent = errorText(error);
          } finally {
            actions.querySelectorAll('button').forEach((control) => (control.disabled = false));
          }
        });
        actions.append(button);
      }
      item.append(actions);
      return item;
    }

    moderation.addEventListener('toggle', () => { if (moderation.open) void loadQueue(); });
    find('queue').addEventListener('click', () => void loadQueue());
    find<HTMLButtonElement>('invite').addEventListener('click', async (event) => {
      const button = event.currentTarget as HTMLButtonElement;
      const session = user;
      button.disabled = true;
      try {
        const { code } = await api<{ code: string }>('invite', {});
        if (user !== session) return;
        const issued = find('issued');
        issued.querySelector('input')!.value = code;
        issued.hidden = false;
      } catch (error) {
        reviewStatus.textContent = errorText(error);
      } finally {
        button.disabled = false;
      }
    });
  }
  void populate();
  void loadAccount();
}

document.querySelectorAll<HTMLElement>('[data-community]').forEach(start);
