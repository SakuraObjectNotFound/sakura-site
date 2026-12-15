import { canManage, watchAccount } from '../community/account';

type Source = { title: string; url: string; publisher: string; date: string; checked: string };
type Result = { available: boolean; busy?: boolean; limited?: boolean; provider?: string; answer?: string; sources?: Source[] };

export function attachAssistant(input: HTMLInputElement, lang: 'zh' | 'en') {
  const box = document.querySelector<HTMLElement>('[data-assistant]')!;
  const intro = document.querySelector<HTMLElement>('[data-sakura-intro]')!;
  intro.querySelector('button')!.onclick = () => input.focus();
  const ask = box.querySelector('button')!;
  const message = box.querySelector('p')!;
  const references = box.querySelector('div')!;
  const zh = lang === 'zh';
  let current = '';
  let member: number | undefined;
  let epoch = 0;
  let checkedAt = 0;
  let onlineAtLastCheck = false;
  let probing = false;
  let active: AbortController | undefined;

  async function request(signal: AbortSignal, question?: string): Promise<Result> {
    const response = await fetch('/api/community/assistant', {
      method: question ? 'POST' : 'GET', credentials: 'same-origin', referrerPolicy: 'no-referrer',
      cache: 'no-store', signal,
      ...(question ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question, lang }) } : {}),
    });
    if (!response.ok) throw Error();
    return response.json();
  }

  function reset() {
    active?.abort();
    active = undefined;
    ask.disabled = false;
    message.textContent = '';
    references.replaceChildren();
  }

  async function probe() {
    if (!member || document.hidden || probing || active || Date.now() - checkedAt < 15000) return;
    probing = true;
    const version = epoch;
    let online = false;
    try {
      online = (await request(AbortSignal.timeout(6000))).available === true;
    } catch { /* The library always works independently. */ }
    probing = false;
    if (version !== epoch) { void probe(); return; }
    onlineAtLastCheck = online;
    checkedAt = Date.now();
    intro.hidden = !online || current.length >= 2;
    box.hidden = !online || current.length < 2;
    if (box.hidden) reset();
  }

  function showSources(sources: Source[]) {
    for (const [i, item] of sources.slice(0, 3).entries()) {
      const url = new URL(item.url);
      if (url.protocol !== 'https:') continue;
      const link = document.createElement('a');
      link.href = url.href;
      link.rel = 'noreferrer';
      const meta = document.createElement('span');
      const date = item.date ? ' · ' + item.date : '';
      meta.textContent = (i === 0 ? (zh ? '原文' : 'Source') : (zh ? '相关' : 'Related')) + ' · ' + item.publisher + date;
      link.append(meta, item.title);
      references.append(link);
    }
    const checked = sources[0]?.checked;
    if (checked) {
      const stamp = document.createElement('span');
      stamp.textContent = (zh ? '订阅更新于 ' : 'Feed checked ') + new Date(checked).toLocaleString(lang);
      references.append(stamp);
    }
  }

  ask.addEventListener('click', async () => {
    if (!member || box.hidden || current.length < 2 || active) return;
    reset();
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 36000);
    active = controller;
    ask.disabled = true;
    message.textContent = zh ? '正在查阅站内文章和技术订阅…' : 'Checking articles and technology feeds…';
    try {
      const result = await request(controller.signal, current);
      if (active !== controller) return;
      if (!result.available) throw Error();
      const sources = result.sources ?? [];
      if (result.limited) {
        message.textContent = zh ? '提问已达频率或当日上限。下方站内搜索仍可使用。' : 'Request limit reached. Library search is still available below.';
      } else if (result.busy) {
        message.textContent = zh ? '稍后再试，也可以先看下方搜索结果。' : 'Please try again shortly.';
      } else if (!sources.length) {
        message.textContent = zh ? '现有资料不足以回答这个问题。' : 'No supporting source found.';
      } else {
        message.textContent = result.answer || (zh ? '找到相关原文，暂时无法确认答案。' : 'Check the sources below for details.');
        if (result.provider) {
          const badge = document.createElement('span');
          const names: Record<string,string> = {glm:'Cloudflare · GLM-4.7-Flash', gemma:'Cloudflare · Gemma 4 26B',
            zai:'Z.ai · GLM-4.7-Flash', zhipu:zh ? '智谱 · GLM-4.7-Flash' : 'Zhipu · GLM-4.7-Flash', silicon:'SiliconFlow', google:'Gemini 3.1 Flash-Lite',
            local:zh ? 'GCP 本地服务' : 'GCP local service', sources:zh ? '仅展示资料' : 'Sources only'};
          badge.textContent = names[result.provider] ?? 'Sakura';
          references.append(badge);
        }
        showSources(sources);
      }
    } catch {
      if (active === controller) {
        onlineAtLastCheck = false;
        checkedAt = Date.now();
        intro.hidden = box.hidden = true;
        reset();
      }
    } finally {
      window.clearTimeout(timeout);
      if (active === controller) {
        active = undefined;
        ask.disabled = false;
      }
    }
  });

  watchAccount(account => {
    const next = account && !account.setup && (account.invited === 1 || canManage(account)) ? account.member : undefined;
    if (member === next) return;
    member = next;
    epoch++;
    onlineAtLastCheck = false;
    checkedAt = 0;
    reset();
    intro.hidden = box.hidden = true;
    if (member) void probe();
  });
  document.addEventListener('visibilitychange', probe);
  window.setInterval(probe, 90000);
  return () => {
    const query = input.value.trim();
    if (query === current) return;
    current = query;
    reset();
    intro.hidden = !member || !onlineAtLastCheck || query.length >= 2;
    if (!member || query.length < 2) box.hidden = true;
    else if (Date.now() - checkedAt < 15000) box.hidden = !onlineAtLastCheck;
    void probe();
  };
}
