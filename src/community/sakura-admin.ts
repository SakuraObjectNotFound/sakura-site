import { api } from './account';

type Overview = {
  version: number; mode: string; local: boolean; locked: boolean;
  limits: Record<string,number>; usage: Record<string,number>; reserved: number;
  models: Record<string,string>;
  metrics: Record<string,{attempts:number; failures:number; latency:number; cooldown:number}>;
};

export function setupSakuraAdmin(zh:boolean) {
  const t = (a:string,b:string) => zh ? a : b;
  const el = <T extends HTMLElement = HTMLElement>(id:string) => document.querySelector<T>('#sakura-' + id)!;
  const panel = document.querySelector<HTMLDetailsElement>('#staff-sakura')!;
  const mode = el<HTMLSelectElement>('mode');
  const save = el<HTMLButtonElement>('save');
  const form = el<HTMLFormElement>('test');
  const input = form.querySelector('input')!;
  const names:Record<string,string> = {
    auto: t('自动','Auto'), glm: 'Cloudflare · GLM-4.7-Flash', gemma:'Cloudflare · Gemma 4 26B',
    zai: 'Z.ai · GLM-4.7-Flash', zhipu: t('智谱 · GLM-4.7-Flash','Zhipu · GLM-4.7-Flash'), silicon:'SiliconFlow', google:'Gemini 3.1 Flash-Lite',
    local: t('仅本地','Local only'), off:t('关闭 Sakura','Turn off Sakura'), sources:t('仅资料','Sources only'),
  };
  let version = 0, epoch = 0;
  function display(s:Overview) {
    version = s.version;
    el('health').textContent = s.locked ? t('已由服务器强制关闭','Disabled by server') :
      t('当前设置 · ','Current setting · ') + names[s.mode] + '　GCP ' + (s.local ? t('在线','online') : t('未就绪','unavailable'));
    mode.replaceChildren();
    for (const key of ['auto', ...Object.keys(s.models), 'local','off']) mode.add(new Option(names[key],key));
    if (!Array.from(mode.options).some(opt => opt.value === s.mode)) {
      mode.add(new Option(names[s.mode] + t('（暂不可用）',' (unavailable)'),s.mode));
      mode.options[mode.length - 1].disabled = true;
    }
    mode.value = s.mode;
    mode.disabled = save.disabled = s.locked;
    el('usage').textContent = t('Cloudflare 今日已预留 ','Cloudflare reserved today · ') + s.reserved + ' / 7,200 Neurons';
    const rows = el('models');
    rows.replaceChildren();
    for (const key of ['glm','gemma','zai','zhipu','silicon','google']) {
      const row = document.createElement('div');
      const label = document.createElement('strong');
      label.textContent = key === 'silicon' && s.models[key] ? 'SiliconFlow · ' + s.models[key] : names[key];
      const status = document.createElement('span');
      const group = ['glm','gemma'].includes(key) ? 'cloudflare' : key;
      const m = s.metrics[key];
      status.textContent = !s.models[key] ? t('未配置或地区不可用','Unconfigured or region unavailable')
        : (group === 'cloudflare' ? t('共享 ','Shared ') : '') + (s.usage[group] || 0) + ' / ' + s.limits[group]
        + (m ? ' · ' + m.latency + ' ms · ' + t('失败 ','Failures ') + m.failures + (m.cooldown > Date.now() ? t(' · 暂停重试',' · Cooling down') : '') : '');
      row.append(label,status);
      rows.append(row);
    }
  }
  async function load(change = false) {
    if (panel.hidden) return;
    const seq = ++epoch;
    save.disabled = true;
    el('health').textContent = t('正在检查…','Checking…');
    try {
      const s = await api<Overview>('admin/sakura',change ? {mode:mode.value,version} : undefined,10000);
      if (seq === epoch) display(s);
    } catch {
      if (seq === epoch) el('health').textContent = t('无法同步，请刷新状态。','Could not sync. Refresh to try again.');
    }
  }
  panel.ontoggle = () => { if (panel.open) void load(); };
  save.onclick = () => void load(true);
  el('refresh').onclick = () => void load();
  form.onsubmit = async event => {
    event.preventDefault();
    if (panel.hidden) return;
    const btn = form.querySelector('button')!;
    const seq = epoch;
    btn.disabled = true;
    const out = el('result');
    out.textContent = t('正在测试…','Testing…');
    try {
      const a = await api<{answer?:string;available:boolean;provider?:string;busy?:boolean}>('assistant',
        {lang:zh ? 'zh' : 'en', question:input.value.trim()},36000);
      if (seq !== epoch) return;
      out.textContent = (a.provider ? names[a.provider] + ' · ' : '') + (a.answer || (a.busy ? t('忙碌或已达限额','Busy or limited') :
        a.available ? t('未找到足够资料','Insufficient evidence') : t('服务未就绪','Unavailable')));
      void load();
    } catch {
      if (seq === epoch) out.textContent = t('测试失败，请稍后重试。','Test failed. Try again later.');
    } finally { btn.disabled = false; }
  };
  return (isOwner:boolean) => {
    panel.hidden = !isOwner;
    if (isOwner && location.hash === '#staff-sakura') panel.open = true;
    if (!isOwner) {
      epoch++;
      panel.open = false;
      input.value = '';
      for (const id of ['health','models','result','usage','mode']) el(id).replaceChildren();
    }
  };
}
