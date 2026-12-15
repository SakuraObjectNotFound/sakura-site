import { api } from './account';

type Overview = {
  version: number; mode: string; local: boolean; locked: boolean;
  limits: Record<string,number>; usage: Record<string,number>; reserved: number;
  models: Record<string,string>; deployment?:string; issues?:Record<string,string | null>;
  metrics: Record<string,{attempts:number; failures:number; latency:number; cooldown:number; lastError?:string}>;
};

export function setupSakuraAdmin(zh:boolean) {
  const t = (a:string,b:string) => zh ? a : b;
  const el = <T extends HTMLElement = HTMLElement>(id:string) => document.querySelector<T>('#sakura-' + id)!;
  const panel = document.querySelector<HTMLDetailsElement>('#staff-sakura')!;
  const mode = el<HTMLSelectElement>('mode');
  const probe = el<HTMLSelectElement>('probe');
  const save = el<HTMLButtonElement>('save');
  const form = el<HTMLFormElement>('test');
  const input = form.querySelector('input')!;
  const names:Record<string,string> = {
    auto: t('自动','Auto'), glm: 'Cloudflare · GLM-4.7-Flash', gemma:'Cloudflare · Gemma 4 26B',
    zai: 'Z.ai · GLM-4.7-Flash', zhipu: t('智谱 · GLM-4.7-Flash','Zhipu · GLM-4.7-Flash'), silicon:'SiliconFlow', google:'Gemini 3.1 Flash-Lite',
    weather:'Open-Meteo', site:t('本站信息','Site information'), clock:t('时钟','Clock'), notice:t('提示','Note'),
    local: t('仅本地','Local only'), off:t('关闭 Sakura','Turn off Sakura'), sources:t('仅资料','Sources only'),
  };
  const keys:Record<string,string> = {zai:'SAKURA_ZAI_FREE_KEY', zhipu:'SAKURA_ZHIPU_FREE_KEY',
    silicon:'SAKURA_SILICONFLOW_KEY',google:'SAKURA_GEMINI_KEY'};
  const issues:Record<string,string> = {
    binding:t('缺少 Workers AI 绑定','Workers AI binding missing'), missing:t('运行版本未读到','Not bound in this version'),
    empty:t('密钥为空','Empty key'), disabled:t('配置开关已关闭','Disabled by configuration'),
    legacy:t('旧密钥缺少启用开关','Legacy key missing opt-in'), region:t('当前地区未开放','Region unavailable'),
    model:t('未指定允许的免费模型','Free model not selected'), output:t('回答不完整或未通过检查','Incomplete or rejected output'),
    timeout:t('请求超时','Request timed out'), request:t('请求失败','Request failed'),
    evidence:t('请用通用问题测试，例如翻译一句话。','Try testing with a translation.'),
    budget:t('已达限额或正在冷却','Limit reached or cooling down'),
  };
  const explain = (s:string) => issues[s] || s;
  let version = 0, epoch = 0;
  function display(s:Overview) {
    version = s.version;
    el('health').textContent = s.locked ? t('已由服务器强制关闭','Disabled by server') :
      t('当前设置 · ','Current setting · ') + names[s.mode] + '　GCP ' + (s.local ? t('在线','online') : t('未就绪','unavailable'));
    if (s.deployment) el('health').textContent += ' · Worker ' + s.deployment;
    const previous = probe.value;
    probe.replaceChildren(new Option(t('按当前设置','Use current setting'),''));
    const enabled = !s.locked && s.mode !== 'off';
    if (enabled && s.mode !== 'local') for (const id of Object.keys(s.models)) probe.add(new Option(names[id],id));
    if (enabled && s.local) probe.add(new Option(names.local,'local'));
    if (Array.from(probe.options).some(o=>o.value===previous)) probe.value = previous;
    probe.disabled = form.querySelector('button')!.disabled = !enabled;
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
      const reason = s.issues?.[key] || (keys[key] ? 'missing' : 'binding');
      if (!s.models[key]) {
        status.textContent = explain(reason) + (['missing','empty','legacy'].includes(reason) ? ' · ' + keys[key] : '');
      } else {
        const bound = group === 'cloudflare' ? t('共享 ','Shared ') : t('已读到密钥 · ','Key present · ');
        status.textContent = bound + (s.usage[group] || 0) + ' / ' + s.limits[group]
          + (m ? t(' · 本通道 ',' · Attempts ') + m.attempts + ' · ' + m.latency + ' ms · ' + t('失败 ','Failures ') + m.failures
            + (m.lastError ? ' · ' + explain(m.lastError) : '') + (m.cooldown > Date.now() ? t(' · 冷却中',' · Cooling down') : '')
            : t(' · 今日未调用',' · No calls today'));
      }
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
      const a = await api<{answer?:string;available:boolean;provider?:string;busy?:boolean;issue?:string}>('assistant',
        {lang:zh ? 'zh' : 'en', question:input.value.trim(), ...(probe.value ? {testProvider:probe.value} : {})},49000);
      if (seq !== epoch) return;
      out.textContent = (a.provider ? names[a.provider] + ' · ' : '') + (a.issue ? explain(a.issue) : a.answer || (a.busy ? t('忙碌或已达限额','Busy or limited') :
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
      for (const id of ['health','models','result','usage','mode','probe']) el(id).replaceChildren();
    }
  };
}
