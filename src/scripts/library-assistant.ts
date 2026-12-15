import { personalSettings } from './sakura-personal';
import { sakuraLabels, type SakuraRoute } from '../community/sakura-labels';
import { canManage, watchAccount } from '../community/account';

type Source = { title: string; url: string; publisher: string; date: string; checked: string };
type Result = SakuraRoute & { available: boolean; personal?: boolean; media?: boolean; image?: string; busy?: boolean; limited?: boolean; kind?: string; answer?: string; sources?: Source[] };

export function attachAssistant(input: HTMLInputElement, lang: 'zh' | 'en') {
  const box = document.querySelector<HTMLElement>('[data-assistant]')!;
  const intro = document.querySelector<HTMLElement>('[data-sakura-intro]')!;
  const composer = document.querySelector<HTMLElement>('[data-sakura-composer]')!;
  const draft = composer.querySelector('textarea')!;
  const media = composer.querySelector<HTMLElement>('[data-sakura-media]')!;
  const action = media.querySelector('select')!;
  const upload = media.querySelector('input')!;
  const remove = media.querySelector<HTMLButtonElement>('[data-remove-file]')!;
  function clearFile() {
    upload.value = '';
    upload.hidden = action.value === 'draw';
    remove.hidden = true;
  }
  function closeComposer() {
    personal.clear();
    media.hidden=!siteMedia;
    action.value = 'auto';
    upload.accept = '.jpg,.jpeg,.png,.mp3,.wav';
    clearFile();
    composer.hidden = true;
    draft.value = '';
  }
  intro.querySelector('button')!.onclick = () => {
    if (!member || !onlineAtLastCheck) return;
    reset();
    composer.hidden = box.hidden = false;
    intro.hidden = true;
    current = '';
    ask.disabled = true;
    draft.focus();
  };
  composer.querySelector<HTMLButtonElement>('[data-close-sakura]')!.onclick = () => {
    closeComposer();
    reset();
    current = input.value.trim();
    box.hidden = true;
    intro.hidden = !onlineAtLastCheck;
    input.focus();
  };
  function updateDraft() {
    current = draft.value.trim();
    reset();
    const file = upload.files?.[0];
    remove.hidden = !file;
    ask.disabled = !file && current.length < (action.value === 'draw' ? 1 : 2);
  }
  draft.oninput = updateDraft;
  upload.onchange = updateDraft;
  remove.onclick = () => { clearFile(); updateDraft(); };
  action.onchange = () => {
    const picture = action.value === 'ocr' || action.value === 'vision';
    upload.accept = picture ? '.jpg,.jpeg,.png' : action.value === 'transcribe' ? '.mp3,.wav' : '.jpg,.jpeg,.png,.mp3,.wav';
    upload.hidden = action.value === 'draw';
    if (upload.hidden) clearFile();
    updateDraft();
  };
  draft.onkeydown = event => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey) && !event.isComposing) {
      event.preventDefault();
      ask.click();
    }
  };
  const ask = box.querySelector('button')!;
  const message = box.querySelector('p')!;
  const references = box.querySelector('div')!;
  const zh = lang === 'zh';
  const {describe} = sakuraLabels(zh);
  let current = '';
  let member: number | undefined;
  let epoch = 0;
  let checkedAt = 0;
  let onlineAtLastCheck = false;
  let probing = false;
  let active: AbortController | undefined;
  let siteMedia=false;
  const personal=personalSettings(zh,()=>member,()=>{
    media.hidden=!personal.media(siteMedia);
    if (media.hidden) { action.value='auto'; clearFile(); }
    updateDraft();
  });
  window.addEventListener('pagehide',()=>{reset(); closeComposer(); intro.hidden=box.hidden=true; checkedAt=0;});
  window.addEventListener('pageshow',event=>{if (event.persisted) void probe();});

  function selected() {
    return composer.hidden || media.hidden ? undefined : upload.files?.[0];
  }

  async function request(signal: AbortSignal, question?: string): Promise<Result> {
    const post = question !== undefined;
    const file = post ? selected() : undefined;
    const role = media.hidden || composer.hidden ? 'auto' : action.value;
    const invalid = () => ({available:true,provider:'notice',answer:zh
      ? '请为所选任务上传不超过 2 MiB 的 JPG、PNG、MP3 或 WAV 文件。'
      : 'Use a JPG, PNG, MP3 or WAV up to 2 MiB that matches your task.'});
    let attachment;
    if (file) {
      const type = file.type || ({jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',mp3:'audio/mpeg',wav:'audio/wav'} as Record<string,string>)[file.name.split('.').pop()!.toLowerCase()];
      const image = ['image/jpeg','image/png'].includes(type);
      if (!file.size || file.size > 2097152 || (!image && !['audio/mpeg','audio/wav','audio/x-wav'].includes(type)) ||
          (role !== 'auto' && (role === 'transcribe') === image)) return invalid();
      const bytes = new Uint8Array(await file.arrayBuffer());
      let binary = '';
      for (let i=0; i<bytes.length; i+=16384) binary += String.fromCharCode(...bytes.subarray(i,i+16384));
      attachment = {type,content:btoa(binary)};
    }
    if (signal.aborted) throw Error();
    if (question!==undefined && !composer.hidden && personal.personal()) {
      const payload={question,lang,...(role!=='auto' ? {action:role} : {}),attachment};
      return personal.send(payload,signal);
    }
    const response = await fetch('/api/community/assistant', {
      method: post ? 'POST' : 'GET', credentials: 'same-origin', referrerPolicy: 'no-referrer',
      cache: 'no-store', signal,
      ...(post ? {headers:{'Content-Type':'application/json',...(attachment ? {'X-Sakura-Media':'1'} : {})},
        body:JSON.stringify({question,lang,...(role !== 'auto' ? {action:role} : {}),attachment})} : {}),
    });
    if (attachment && response.status === 400) return invalid();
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
    let online = false, tools = false, keys = false;
    try {
      const status = await request(AbortSignal.timeout(6000));
      online = status.available === true;
      tools = status.media === true;
      keys = status.personal === true;
    } catch { /* The library always works independently. */ }
    probing = false;
    if (version !== epoch) { void probe(); return; }
    if (active) return;
    if (personal.personal() && !keys) online=false;
    personal.enable(keys && online);
    siteMedia=tools;
    media.hidden=!personal.media(siteMedia);
    if (media.hidden) { action.value = 'auto'; clearFile(); }
    onlineAtLastCheck = online;
    checkedAt = Date.now();
    if (!online) { closeComposer(); current = input.value.trim(); }
    intro.hidden = !online || !composer.hidden || current.length >= 2;
    box.hidden = !online || (composer.hidden && current.length < 2);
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
    if (!member || box.hidden || ask.disabled || active ||
        (!selected() && current.length < (action.value === 'draw' ? 1 : 2))) return;
    reset();
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), personal.paid() ? 215000 : 49000);
    active = controller;
    ask.disabled = true;
    message.textContent = zh ? 'Sakura 正在处理你的问题…' : 'Sakura is working on your question…';
    try {
      const result = await request(controller.signal, current);
      if (active !== controller) return;
      if (!result.available) throw Error();
      const sources = result.sources ?? [];
      if (result.limited) {
        message.textContent = zh ? '已达到提问频率或当前服务的额度上限。下方站内搜索仍可使用。' : 'Request limit reached. Library search is still available below.';
      } else if (result.busy) {
        message.textContent = zh ? '稍后再试，也可以先看下方搜索结果。' : 'Please try again shortly.';
      } else if (!sources.length && !result.answer) {
        message.textContent = zh ? '现有资料不足以回答这个问题。' : 'No supporting source found.';
      } else {
        message.textContent = result.answer || (zh ? '找到相关原文，暂时无法确认答案。' : 'Check the sources below for details.');
        if (result.provider) {
          const badge = document.createElement('span');
          badge.textContent = describe(result) + (result.kind === 'general'
            ? (zh ? ' · 通用回答，未引用站内资料' : ' · General answer without site sources') : '');
          references.append(badge);
        }
        if (result.image && result.provider === 'sfDraw') {
          const url = new URL(result.image);
          if (url.protocol === 'https:' && !url.username && !url.password) {
            const open = document.createElement('a');
            open.href = url.href;
            open.target = '_blank';
            open.rel = 'noopener noreferrer';
            const picture = document.createElement('img');
            picture.referrerPolicy = 'no-referrer';
            picture.alt = zh ? '生成的图片' : 'Generated image';
            picture.src = url.href;
            open.append(picture,zh ? '打开原图 ↗' : 'Open full image ↗');
            references.append(open);
          }
        }
        showSources(sources);
      }
    } catch {
      if (active === controller) {
        if (!composer.hidden) {
          message.textContent = zh ? '未收到回复，请稍后重试。' : 'No response. Please try again.';
          return;
        }
        onlineAtLastCheck = false;
        checkedAt = Date.now();
        intro.hidden = box.hidden = true;
        reset();
      }
    } finally {
      window.clearTimeout(timeout);
      if (active === controller) {
        active = undefined;
        media.hidden=!personal.media(siteMedia);
        if (selected() && message.textContent) clearFile();
        ask.disabled = current.length < (action.value === 'draw' ? 1 : 2);
      }
    }
  });

  watchAccount(account => {
    const next = account && !account.setup && (account.invited === 1 || canManage(account)) ? account.member : undefined;
    if (member === next) return;
    member = next;
    personal.enable(false);
    closeComposer();
    current = input.value.trim();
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
    if (query === current && composer.hidden) return;
    closeComposer();
    current = query;
    reset();
    intro.hidden = !member || !onlineAtLastCheck || query.length >= 2;
    if (!member || query.length < 2) box.hidden = true;
    else if (Date.now() - checkedAt < 15000) box.hidden = !onlineAtLastCheck;
    void probe();
  };
}
