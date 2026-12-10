import { communityCopy } from './copy';

type Entry = { id: number; key?: string; title?: string; name: string; body?: string; created: number; reply_to?: string };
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
  const query = new URLSearchParams(location.search).get('topic') ?? '';
  const forumTopic = /^[0-9a-f]{32}$/.test(query) ? query : '';
  const articleKey = root.dataset.thread;
  const key = articleKey || (forumTopic ? 'forum:' + forumTopic : '');
  const endpoint = key ? 'posts/' + encodeURIComponent(key) : 'topics';
  const draftKey = 'community-draft:' + (key || 'forum');
  const find = <T extends HTMLElement>(id: string) => root.querySelector<T>('[data-community-' + id + ']')!;
  const login = find<HTMLFormElement>('login');
  const compose = find<HTMLFormElement>('compose');
  const title = compose.elements.namedItem('title') as HTMLInputElement;
  const body = compose.elements.namedItem('body') as HTMLTextAreaElement;
  const status = find('status');
  const feedback = find('feedback');
  const list = find('list');
  const topic = find('topic');
  const retry = find<HTMLButtonElement>('retry');
  const more = find<HTMLButtonElement>('more');
  const submit = compose.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const loginSubmit = login.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const account = find('account');
  const logout = find<HTMLButtonElement>('logout');
  let user: string | null = null;
  let before: number | null = null;
  let parent: number | undefined;
  let busy = false;
  let loaded = false;
  let sending = false;

  find('home').hidden = !forumTopic;
  find('title').hidden = Boolean(key);
  title.disabled = Boolean(key);
  title.required = !key;
  find('new-topic').hidden = Boolean(key);
  if (forumTopic && !articleKey) {
    const switcher = document.querySelector<HTMLAnchorElement>('a[data-language-switch]');
    if (switcher) {
      const target = new URL(switcher.href);
      target.searchParams.set('topic', forumTopic);
      switcher.href = target.href;
    }
  }

  try {
    const draft = JSON.parse(localStorage.getItem(draftKey) || '{}');
    if (typeof draft.title === 'string') title.value = draft.title.slice(0, 100);
    if (typeof draft.body === 'string') body.value = draft.body.slice(0, 3000);
  } catch {}

  let submissionId = crypto.randomUUID();
  function saveDraft() {
    submissionId = crypto.randomUUID();
    try {
      if (title.value || body.value) {
        localStorage.setItem(draftKey, JSON.stringify({ title: title.value, body: body.value }));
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

  function setUser(name: string | null) {
    user = name;
    login.hidden = Boolean(user);
    account.hidden = !user;
    find('user').textContent = user ? text.signedIn + ' ' + user : '';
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
    if (entry.reply_to) line.append(' · ' + text.replying + ' ' + entry.reply_to);
    return line;
  }

  function card(entry: Entry) {
    const item = element('li', undefined, 'community-entry');
    if (entry.key && entry.title) {
      const link = document.createElement('a');
      link.href = '?topic=' + encodeURIComponent(entry.key.slice('forum:'.length));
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
      const page = await api<Listing>(endpoint + (append && before ? '?before=' + before : ''));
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
      const session = await api<{ name: string | null }>('session');
      setUser(session.name);
    } catch {
      setUser(null);
    }
  }

  login.addEventListener('submit', async (event) => {
    event.preventDefault();
    loginSubmit.disabled = true;
    feedback.textContent = '';
    try {
      const code = new FormData(login).get('code')?.toString().trim();
      const session = await api<{ name: string }>('login', { code });
      setUser(session.name);
      login.reset();
      if (!loaded) void populate();
      body.focus();
    } catch (error) {
      feedback.textContent = errorText(error);
    } finally {
      loginSubmit.disabled = false;
    }
  });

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
      await api(endpoint, { body: body.value, title: title.value, parent, submission: currentId });
      if (currentId === submissionId) {
        compose.reset();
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
  void populate();
  void loadAccount();
}

document.querySelectorAll<HTMLElement>('[data-community]').forEach(start);
