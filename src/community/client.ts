import { staffAssistant } from './staff-assistant';
import { guardInputs, updateWarning } from './leave-guard';
import { reportTools, reviewReport } from './reports';
import { communityCopy } from './copy';
import { entryActions, type Entry } from './entry-actions';
import { boards, forumHref } from './boards';

import { api, canManage, element, errorText, memberBadges, RequestError, refreshAccount, updateAccount, watchAccount, type Account } from './account';
type Listing = { items: Entry[]; before: number | null; topic?: Entry };

export function startCommunity(root: HTMLElement, opened = false) {
  const lang = root.dataset.lang === 'zh' ? 'zh' : 'en';
  const text = communityCopy[lang];
  const locale = lang === 'zh' ? 'zh-CN' : 'en';
  const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'medium' });
  const query = new URLSearchParams(location.search);
  const topicParam = query.get('topic') ?? '';
  const forumTopic = /^[0-9a-f]{32}$/.test(topicParam) ? topicParam : '';
  const articleKey = root.dataset.thread;
  // Read the current edition's rendered selections. Only a known selection can open an article thread.
  const picks = document.querySelector<HTMLElement>('[data-forum-picks]');
  const cards = Array.from(picks?.querySelectorAll<HTMLElement>('[data-pick]') ?? []);
  const pick = !articleKey && !forumTopic ? cards.find(d => d.dataset.pick === query.get('discuss')) : undefined;
  const selected = boards.find(entry => entry.id === (pick?.dataset.board || query.get('board')));
  const board = selected?.id || '';
  const boardName = (id?: string) => boards.find((entry) => entry.id === id)?.[lang];
  const summary = document.querySelector<HTMLElement>('[data-board-summary]');
  if (summary && selected && !forumTopic && !pick) {
    summary.textContent = lang === 'zh' ? selected.zhNote : selected.enNote;
    summary.hidden = false;
  }
  if (picks) {
    picks.hidden = Boolean(forumTopic || pick);
    if (board && !picks.hidden) {
      const matching = cards.filter(card => card.dataset.board === board);
      picks.hidden = !matching.length;
      picks.querySelector('.forum-pick-list')!.replaceChildren(...matching);
      const more = picks.querySelector<HTMLDetailsElement>('[data-forum-more]');
      if (more) more.hidden = true;
    }
  }
  const key = articleKey || pick?.dataset.pickThread || (forumTopic ? 'forum:' + forumTopic : '');
  const endpoint = key ? 'posts/' + encodeURIComponent(key) : 'topics';
  const draftScope = 'community-draft:' + (key || (board ? 'forum:' + board : 'forum'));
  const find = <T extends HTMLElement>(id: string) => root.querySelector<T>('[data-community-' + id + ']')!;
  const compose = find<HTMLFormElement>('compose');
  const title = compose.elements.namedItem('title') as HTMLInputElement;
  const body = compose.elements.namedItem('body') as HTMLTextAreaElement;
  const boardSelect = compose.elements.namedItem('board') as HTMLSelectElement;
  const status = find('status');
  const feedback = find('feedback');
  const list = find('list');
  const topic = find('topic');
  const open = find<HTMLButtonElement>('open');
  const composeBox = root.querySelector<HTMLElement>('.community-compose')!;
  let requested = false;
  function openDiscussion() {
    if (requested) return;
    requested = true;
    open.hidden = true;
    composeBox.hidden = false;
    void populate();
  }
  open.addEventListener('click', openDiscussion);
  const retry = find<HTMLButtonElement>('retry');
  const more = find<HTMLButtonElement>('more');
  const submit = compose.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const moderation = root.querySelector<HTMLDetailsElement>('[data-community-moderation]');
  let user: Account | null = null;
  let before: number | null = null;
  let parent: number | undefined;
  let loadVersion = 0;
  let rows: Entry[] = [];
  let activeTopic: Entry | undefined;
  let refreshManagement: (() => Promise<void>) | undefined;
  let loaded = false;
  let assistantReady = false;
  let assistantEpoch = 0;
  async function checkAssistant() {
    const version = ++assistantEpoch;
    assistantReady = false;
    if (!canManage(user)) return;
    try {
      const health = await api<{ available: boolean }>('assistant', undefined, 3000);
      if (!health.available || version !== assistantEpoch || !canManage(user)) return;
      assistantReady = true;
      root.querySelectorAll<HTMLElement>('[data-sakura-entry]').forEach(slot => { slot.hidden = false; });
    } catch { /* Moderation and posting work without the optional model. */ }
  }
  let sending = false;

  const home = find<HTMLAnchorElement>('home');
  home.hidden = !forumTopic && !pick;
  if (!articleKey && selected) {
    home.href = forumHref(lang, board);
    home.textContent = lang === 'zh' ? '← 返回' + selected[lang] + '板块' : '← Back to ' + selected[lang];
  }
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
      if (pick) target.searchParams.set('discuss', pick.dataset.pick!);
      if (forumTopic) target.searchParams.set('topic', forumTopic);
      if (pick || forumTopic) target.hash = 'community';
      switcher.href = target.href;
    }
  }

  const draftKey = () => draftScope + ':account:' + user?.member;
  const guestNote = find('guest-note');
  const copyStatus = find('copy-status');
  const guestText = () => user?.member ? '' : [title.value,body.value].filter(Boolean).join('\n\n');
  let copied = '';
  const unsaved = () => !!guestText() && guestText() !== copied;
  guardInputs({
    label:lang==='zh'?'访客草稿':'the guest draft',
    changed:unsaved,
    clear:()=>{
      if (user?.member) return;
      title.value=body.value=copied=copyStatus.textContent='';
      guestNote.hidden=true;
    }
  });
  function updateGuestNote() {
    guestNote.hidden = !guestText();
    updateWarning();
  }
  find('copy-draft').addEventListener('click',async () => {
    const draft = guestText();
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft);
      if (guestText() !== draft) return;
      copied = draft;
      copyStatus.textContent = lang==='zh'?'已复制':'Copied';
      updateGuestNote();
    } catch {
      copyStatus.textContent = lang==='zh'?'复制失败，请手动复制。':'Copy failed. Please copy manually.';
    }
  });
  function protectGuest(event: Event) {
    if (!unsaved() || event.defaultPrevented) return;
    if (!window.confirm(lang==='zh'?'继续将丢弃访客草稿。取消可返回复制。':'Discard the guest draft? Cancel to go back and copy it.')) {
      event.preventDefault();
      event.stopImmediatePropagation();
      body.focus();
      return;
    }
  }
  root.addEventListener('submit', event=>{
    if(event.target instanceof Element && event.target.matches('[data-community-login],[data-community-register]'))protectGuest(event);
  },true);
  function restoreDraft() {
    title.value = body.value = '';
    copied = copyStatus.textContent = '';
    updateGuestNote();
    boardSelect.value = board || 'general';
    replyTo();
    submissionId = crypto.randomUUID();
    if (!user?.member) return;
    try {
      if (localStorage.getItem('community-drafts-disabled') === '1') return;
      const draft = JSON.parse(localStorage.getItem(draftKey()) || '{}');
      if (typeof draft.title === 'string') title.value = draft.title.slice(0, 100);
      if (typeof draft.body === 'string') body.value = draft.body.slice(0, 3000);
      if (!key && boards.some(item => item.id === draft.board)) boardSelect.value = draft.board;
    } catch {}
  }

  let submissionId = crypto.randomUUID();
  function saveDraft() {
    submissionId = crypto.randomUUID();
    copied = copyStatus.textContent = '';
    updateGuestNote();
    try {
      if (!user?.member || localStorage.getItem('community-drafts-disabled') === '1') return;
      if (title.value || body.value) {
        localStorage.setItem(draftKey(), JSON.stringify({ title: title.value, body: body.value, board: boardSelect.value }));
      } else {
        localStorage.removeItem(draftKey());
      }
    } catch {}
  }

  function syncActions() {
    submit.disabled = !user || !loaded || sending || Boolean(activeTopic?.deleted);
  }

  function setUser(member: Account | null) {
    const identityChanged = member?.member !== user?.member || member?.moderator !== user?.moderator || member?.delegated !== user?.delegated;
    user = member?.name ? member : null;
    if (identityChanged) { restoreDraft(); void checkAssistant(); }
    if (user) openDiscussion();
    if (!requested) {
      status.textContent = '';
      open.hidden = false;
      composeBox.hidden = true;
    }
    if (identityChanged) render();
    if (moderation) {
      find("reports").hidden = !canManage(user);
      find("queue").hidden = !canManage(user);
      if (identityChanged) {
        find("issued").hidden = true;
        find("issued").querySelector("input")!.value = "";
        find("review-list").replaceChildren();
        find("review-more").hidden = true;
        find("review-status").textContent = "";
        if (moderation.open && canManage(user)) void refreshManagement?.();
      }
      moderation.hidden = !user?.moderator;
      if (!moderation.hidden && location.hash === '#moderation' && !moderation.open) {
        moderation.open = true;
        moderation.scrollIntoView({ block: 'start' });
      }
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
    time.textContent = dateFormat.format(date);
    line.append(entry.name, ' · ', time);
    if (entry.board) line.append(' · ' + boardName(entry.board));
    if (entry.reply_to) line.append(' · ' + text.replying + ' ' + entry.reply_to);
    line.append(memberBadges(entry, text));
    if (entry.id) line.append(' · #' + entry.id);
    return line;
  }

  function actions(entry: Entry, queue = false) {
    if (entry.deleted || !user) return [];
    const removeOnly = user.member !== entry.author_id && user.moderator !== 2;
    if (removeOnly && (!canManage(user) || entry.moderator)) return [reportTools(entry, lang === 'zh', text)];
    const controls = entryActions(entry, text, async (removed) => {
      if (removed && parent === entry.id) replyTo();
      await Promise.all([populate(), moderation?.open ? refreshManagement?.() : undefined]);
      void refreshAccount();
    }, removeOnly);
    if (!canManage(user) || (entry.moderator && user.moderator !== 2)) return [controls];
    const slot = element('div');
    slot.dataset.sakuraEntry = String(entry.id);
    slot.hidden = !assistantReady;
    const fill = queue || activeTopic?.deleted ? undefined : (draft: string) => {
      if (!canManage(user) || !slot.isConnected || sending) return;
      if (body.value.trim() && !confirm(lang === 'zh' ? '替换现有回复草稿？' : 'Replace the current draft?')) return;
      replyTo(entry.is_topic || entry === activeTopic ? undefined : entry);
      body.value = draft;
      saveDraft();
      body.focus();
    };
    slot.append(staffAssistant(entry, lang, fill));
    return [controls, slot];
  }

  function render() {
    if (activeTopic) {
      topic.replaceChildren(element('h2', activeTopic.deleted ? text.removedTopic : activeTopic.title));
      if (activeTopic.deleted) topic.append(element('p', text.closed));
      else topic.append(byline(activeTopic), element('p', activeTopic.body, 'community-body'), ...actions(activeTopic));
      topic.hidden = false;
    } else if (pick) {
      const links = pick.querySelector('.forum-pick-links')!.cloneNode(true) as HTMLElement;
      links.querySelector('.discuss-link')!.remove();
      topic.replaceChildren(
        element('small', (lang === 'zh' ? '站内选题 · ' : 'Editorial topic · ') + pick.querySelector('small')!.textContent, 'community-byline'),
        element('h2', pick.querySelector('h3')!.textContent),
        pick.querySelector('p')!.cloneNode(true),
        links
      );
      topic.hidden = false;
    } else {
      topic.replaceChildren();
      topic.hidden = true;
    }
    list.replaceChildren(...rows.map(card));
  }

  function card(entry: Entry) {
    const item = element('li', undefined, 'community-entry');
    if (entry.key) {
      const link = document.createElement('a');
      const params = new URLSearchParams({ topic: entry.key.slice('forum:'.length) });
      if (entry.board) params.set('board', entry.board);
      link.href = '?' + params.toString();
      link.textContent = entry.deleted ? text.removedTopic : entry.title || '';
      item.append(link);
      if (!entry.deleted) item.append(byline(entry));
    } else {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = text.reply;
      button.addEventListener('click', () => replyTo(entry));
      button.hidden = Boolean(activeTopic?.deleted);
      item.append(byline(entry), element('p', entry.body, 'community-body'), button, ...actions(entry));
    }
    return item;
  }

  async function populate(append = false) {
    const version = ++loadVersion;
    retry.hidden = true;
    more.disabled = true;
    status.textContent = text.loading;
    try {
      const params = new URLSearchParams();
      if (!key && board) params.set('board', board);
      if (append && before) params.set('before', String(before));
      const page = await api<Listing>(endpoint + (params.size ? '?' + params : ''));
      if (version !== loadVersion) return;
      activeTopic = page.topic;
      rows = append ? rows.concat(page.items) : page.items;
      render();
      before = page.before;
      more.hidden = !before;
      status.textContent = page.items.length || append ? '' : articleKey ? text.noComments : key ? text.noReplies : text.noTopics;
      loaded = true;
    } catch (error) {
      if (version !== loadVersion) return;
      if (error instanceof RequestError && error.code === 'missing' && !append) {
        activeTopic = undefined;
        rows = [];
        render();
        more.hidden = true;
      }
      status.textContent = errorText(error, text);
      retry.hidden = false;
      if (!append) loaded = false;
    } finally {
      if (version !== loadVersion) return;
      more.disabled = false;
      syncActions();
    }
  }

  render();
  if (opened || forumTopic || pick || (!articleKey && location.hash === '#community')) openDiscussion();
  document.querySelector<HTMLElement>('[data-view-messages]')?.addEventListener('click', openDiscussion);
  watchAccount(setUser);
  root.addEventListener('community:signed-in', () => {
    openDiscussion();
    body.focus();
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
      feedback.textContent = text.published;
      await populate();
      if (moderation?.open) void refreshManagement?.();
      void refreshAccount();
    } catch (error) {
      feedback.textContent = errorText(error, text);
      if (error instanceof RequestError && error.code === 'login') updateAccount(null);
    } finally {
      sending = false;
      syncActions();
    }
  });

  find('cancel').addEventListener('click', () => replyTo());
  retry.addEventListener('click', () => {
    void populate();
    void refreshAccount();
  });
  more.addEventListener('click', () => void populate(true));
  if (moderation) {
    const reviewStatus = find('review-status');
    const reviewList = find('review-list');
    const next = find<HTMLButtonElement>('review-more');
    const reports = find<HTMLButtonElement>('reports');
    let reportsOnly = false;
    reports.addEventListener('click', () => {
      reportsOnly = !reportsOnly;
      reports.setAttribute('aria-pressed', String(reportsOnly));
      reviewList.replaceChildren();
      void loadMessages();
    });
    let cursor: number | null = null;
    let generation = 0;
    async function loadMessages(append = false) {
      const member = user?.member;
      if (!canManage(user)) return;
      const version = ++generation;
      reviewStatus.textContent = text.loading;
      next.disabled = true;
      try {
        const query = new URLSearchParams();
        if (reportsOnly) query.set('reports', '1');
        if (append && cursor) query.set('before', String(cursor));
        const page = await api<Listing>('moderation' + (query.size ? '?' + query : ''));
        if (version !== generation || user?.member !== member || !canManage(user)) return;
        if (!append) reviewList.replaceChildren();
        for (const entry of page.items) {
          const item = element('li', undefined, 'community-entry');
          const source = document.createElement('a');
          const [section, slug] = (entry.thread || '').split(':');
          source.href = section === 'forum' ? forumHref(lang, entry.board) + '&topic=' + slug + '#community'
            : (lang === 'zh' ? '/zh/' : '/') + section + '/' + slug + '/#community';
          source.textContent = entry.title || (section === 'reading' ? (lang === 'zh' ? '阅读室' : 'Reading Room') : (lang === 'zh' ? '文章' : 'Article')) + ' · ' + slug;
          item.append(source, byline(entry), element('p', entry.body, 'community-body'), ...actions(entry, true));
          if (entry.reasons && (user?.moderator === 2 || !entry.moderator)) item.append(reviewReport(entry, lang === 'zh', text, () => loadMessages()));
          reviewList.append(item);
        }
        cursor = page.before;
        next.hidden = !cursor;
        reviewStatus.textContent = page.items.length || append ? '' : reportsOnly ? (lang === 'zh' ? '没有待处理的举报。' : 'No open reports.') : text.reviewEmpty;
      } catch (error) {
        if (version === generation && user?.member === member) reviewStatus.textContent = errorText(error, text);
      } finally {
        if (version === generation) next.disabled = false;
      }
    }
    refreshManagement = () => loadMessages();
    moderation.addEventListener('toggle', () => { if (moderation.open) void loadMessages(); });
    find('queue').addEventListener('click', () => void loadMessages());
    next.addEventListener('click', () => void loadMessages(true));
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
        reviewStatus.textContent = errorText(error, text);
      } finally {
        button.disabled = false;
      }
    });
  }
}
