import { api } from './account';
import { sakuraLabels, type SakuraRoute } from './sakura-labels';

type Overview = {
  inbox?: {
    items:Array<{title:string;url:string;date:number;updatedOnly:boolean;source:string;topic:string;reason?:string}>;
    months?:string[];
    sources:Record<string,{status:string;checked:number;ok?:number}>;
  };
  daily?: {day?:string;status?:string;started?:number;last?:{
    date:string;total:number;checkedAt:number;zero:string[];promo:string[];review:string[];
    comparedWith?:string;added:string[];removed:string[];risks:Array<{name:string;status:string}>;
    notes:string[];summary:string;summaryState:string;
  }};
  preferences?: Record<string,string>;
  routes?: Record<string,{choices:string[];next:string[]}>;
  version: number; mode: string; local: boolean; locked: boolean;
  silicon?: Record<string,{requests:number;rpm:number;tokens:number;tpm:number;images?:number;ipd?:number}>;
  limits: Record<string,number>; usage: Record<string,number>; reserved: number;
  tools?: Record<string,string>;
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
  const routing = el<HTMLFieldSetElement>('routing');
  const routes = el('routes');
  const {roles,name,describe,tags,routing:routeNames} = sakuraLabels(zh);
  const byTask = () => ['auto','rules'].includes(mode.value);
  const preference = (key:string,model?:string) => key === 'local' ? t('仅检索','Search only') : name(key,model);
  const changes:Record<string,string> = {};
  mode.onchange = () => { routing.disabled = !byTask(); };
  const keys:Record<string,string> = {zai:'SAKURA_ZAI_FREE_KEY', zhipu:'SAKURA_ZHIPU_FREE_KEY',
    silicon:'SAKURA_SILICONFLOW_KEY',google:'SAKURA_GEMINI_KEY'};
  const issues:Record<string,string> = {
    binding:t('缺少 Workers AI 绑定','Workers AI binding missing'), missing:t('运行版本未读到','Not bound in this version'),
    empty:t('密钥为空','Empty key'), disabled:t('配置开关已关闭','Disabled by configuration'),
    legacy:t('旧密钥缺少启用开关','Legacy key missing opt-in'), region:t('当前地区未开放','Region unavailable'),
    output:t('回答不完整或未通过检查','Incomplete or rejected output'),
    timeout:t('请求超时','Request timed out'), request:t('请求失败','Request failed'),
    evidence:t('请用通用问题测试，例如翻译一句话。','Try testing with a translation.'),
    budget:t('已达限额或正在冷却','Limit reached or cooling down'),
  };
  const explain = (s:string) => issues[s] || s;
  let version = 0, epoch = 0, savedMode = '';
  function displayInbox(data:Overview['inbox']) {
    const out=el('inbox');
    out.replaceChildren();
    el('total').textContent=data ? t(data.items.length+' 条',data.items.length+' links') : '—';
    if(!data) {
      out.textContent=t('选题库暂不可用。','Inbox unavailable.');
      return;
    }
    const topics:Record<string,string>={'研究':'Research','模型':'Models','应用':'Applications','实训':'Practice','编程助手':'Coding assistants'};
    const label=(key:string)=>zh ? key : topics[key] || key;
    const checks=Object.entries(data.sources);
    const errors=checks.filter(([,state])=>state.status==='error').map(([name])=>name);
    const fmt=new Intl.DateTimeFormat(zh?'zh-CN':'en-GB',{dateStyle:'medium',timeStyle:'short'});
    if(checks.length) {
      const status=document.createElement('p');
      status.textContent=t('最近检查 ','Last checked ')+fmt.format(Math.max(...checks.map(([,s])=>s.checked)))+
        ' · '+checks.length+t(' 个订阅源',' feeds')+(errors.length?t(' · 待重试 ',' · Retrying ')+errors.join(', '):'');
      out.append(status);
    }
    const month=document.createElement('select');
    month.setAttribute('aria-label',t('选题记录','Story history'));
    month.add(new Option(t('待选素材','Current leads'),''));
    for(const key of data.months || []) month.add(new Option(t('归档 ','Archive ')+key,key));
    const filter=document.createElement('select');
    filter.setAttribute('aria-label',t('选题分类','Filter by topic'));
    const count=document.createElement('small');
    count.setAttribute('role','status');
    const reasons:Record<string,string>={
      covered:t('已采用','Covered'),expired:t('已过期','Expired'),
      duplicate:t('重复来源','Duplicate'),capacity:t('超出容量','Displaced')
    };
    let items=data.items;
    const list=document.createElement('ol');
    const more=document.createElement('button');
    more.type='button';
    more.textContent=t('再看 15 条','Show 15 more');
    const tools=document.createElement('div');
    tools.className='inbox-tools';
    tools.append(month,filter,count);
    out.append(tools,list,more);
    function draw() {
      const rows=items.filter(i=>!filter.value || i.topic===filter.value);
      count.textContent=t(rows.length+' 条',rows.length+' links');
      const start=list.childElementCount;
      for(const item of rows.slice(start,start+15)) {
        const line=document.createElement('li');
        const meta=document.createElement('small');
        meta.textContent=[...(item.reason?[reasons[item.reason] || item.reason]:[]),label(item.topic),item.source,
          (item.updatedOnly?t('更新 ','Updated '):'')+fmt.format(item.date)].join(' · ');
        const a=document.createElement('a');
        if(/^https:\/\//.test(item.url)) a.href=item.url;
        a.rel='noreferrer';
        a.target='_blank';
        a.textContent=item.title+' ↗';
        line.append(meta,document.createElement('br'),a);
        list.append(line);
      }
      more.hidden=list.childElementCount>=rows.length;
    }
    filter.onchange=()=>{list.replaceChildren();draw();};
    more.onclick=draw;
    function reset() {
      filter.replaceChildren(new Option(t('全部主题','All topics'),''));
      for(const key of new Set(items.map(i=>i.topic))) filter.add(new Option(label(key),key));
      list.replaceChildren();
      draw();
    }
    let serial=0;
    month.onchange=async()=>{
      const token=++serial;
      const value=month.value;
      filter.disabled=more.hidden=true;
      list.replaceChildren();
      count.textContent=t('读取中…','Loading…');
      try {
        const batch=value ? await api<{items:typeof items}>('admin/sakura?archive='+encodeURIComponent(value)) : data;
        if(token!==serial) return;
        items=batch.items;
        reset();
      } catch {
        if(token!==serial) return;
        month.value='';
        items=data.items;
        reset();
        count.textContent=t('归档加载失败，已显示待选素材。','Archive unavailable. Showing current leads.');
      } finally {
        if(token===serial) filter.disabled=false;
      }
    };
    reset();
  }
  function displayDaily(state:Overview['daily']) {
    const out=el('daily');
    out.replaceChildren();
    function line(text:string) {
      const p=document.createElement('p');
      p.textContent=text;
      out.append(p);
    }
    const last=state?.last;
    if (!state?.day) {
      line(t('首次核对已安排，请稍后刷新状态。','First check requested. Refresh shortly.'));
      return;
    }
    if (state.status==='failed' || (state.status==='pending' && Date.now()-(state.started||0)>180000)) {
      line(state.day+t(' 核对未完成。下方如有记录，为上次成功结果。',' Check incomplete. Showing the last successful report if available.'));
    } else if (state.status==='pending') line(t('正在核对公开价格，请稍后刷新。','Checking public prices. Refresh shortly.'));
    if (!last) return;
    line(last.date+' · '+last.total+t(' 款已核对 · ',' checked · ')+last.zero.length+t(' 款零价 · ',' zero-price · ')+
      last.promo.length+t(' 款限时优惠',' promotional'));
    if (Date.now()-last.checkedAt>36*3600000) line(t('价格记录已超过 36 小时，请手动复核。','Snapshot over 36 hours old. Verify current prices.'));
    if (last.risks.length) line(t('优先复核已接入型号 · ','Review configured models · ')+last.risks.map(r=>r.name+' ('+r.status+')').join(', '));
    if (last.summary) line('Qwen3-8B · '+last.summary);
    else line(t('仅展示价格核对结果，未取得模型摘要。','Price check only. No AI summary available.'));
    if (last.comparedWith) {
      line(t('相比 ','Compared with ')+last.comparedWith+t(' · 新增 ',' · Added ')+(last.added.join(', ')||'—')+
        t(' · 移出零价清单 ',' · Removed ')+(last.removed.join(', ')||'—'));
    } else line(t('首次记录，下一次核对开始显示变化。','Baseline recorded. Changes appear after the next check.'));
    const more=document.createElement('details');
    const title=document.createElement('summary');
    title.textContent=t('型号明细与公告摘要','Models and announcements');
    more.append(title);
    const rows=[
      [t('零价','Zero-price'),last.zero],[t('限时优惠','Promotional'),last.promo],
      [t('待核实','Needs review'),last.review],[t('近期公告','Announcements'),last.notes],
    ] as const;
    for (const [label,items] of rows) {
      const p=document.createElement('p');
      p.textContent=label+' · '+(items.join(' · ') || '—');
      more.append(p);
    }
    out.append(more);
  }
  function display(s:Overview) {
    displayInbox(s.inbox);
    displayDaily(s.daily);
    version = s.version;
    for (const key of Object.keys(changes)) delete changes[key];
    const catalog = {...s.models,...s.tools};
    const channel = (id:string) => name(id,catalog[id]);
    const label = (id:string) => preference(id,s.models[id]);
    const optionLabel = (id:string) => [label(id),...(tags[id] ?? [])].join(' · ');
    el('health').textContent = s.locked ? t('已由服务器强制关闭','Disabled by server') :
      t('当前设置 · ','Current setting · ') + label(s.mode) + t('　GCP 检索','　GCP search ') + (s.local ? t('在线','online') : t('未就绪','unavailable'));
    if (s.deployment) el('health').textContent += ' · Worker ' + s.deployment;
    const previous = probe.value;
    probe.replaceChildren(new Option(t('按当前设置','Use current setting'),''));
    const enabled = !s.locked && s.mode !== 'off';
    if (enabled && s.mode !== 'local') for (const id of Object.keys(s.models)) probe.add(new Option(optionLabel(id),id));
    if (enabled && s.local) probe.add(new Option(optionLabel('local'),'local'));
    if (Array.from(probe.options).some(o=>o.value===previous)) probe.value = previous;
    probe.disabled = form.querySelector('button')!.disabled = !enabled;
    mode.replaceChildren();
    for (const key of ['auto','rules', ...Object.keys(s.models), 'local','off']) mode.add(new Option(optionLabel(key),key));
    if (!Array.from(mode.options).some(opt => opt.value === s.mode)) {
      mode.add(new Option(label(s.mode) + t('（暂不可用）',' (unavailable)'),s.mode));
      mode.options[mode.length - 1].disabled = true;
    }
    mode.value = savedMode = s.mode;
    mode.disabled = save.disabled = s.locked;
    routing.disabled = s.locked || !byTask();
    routing.hidden = !s.routes;
    routes.replaceChildren();
    for (const [role,route] of Object.entries(s.routes ?? {})) {
      const row = document.createElement('div');
      const task = document.createElement('label');
      const select = document.createElement('select');
      task.textContent = roles[role];
      task.htmlFor = select.id = 'sakura-route-' + role;
      select.add(new Option(t('自动选择','Automatic'),''));
      for (const key of route.choices) select.add(new Option(optionLabel(key),key));
      const preferred = s.preferences?.[role] ?? '';
      if (preferred && !route.choices.includes(preferred)) {
        const option = new Option(channel(preferred) + t('（暂不可用）',' (unavailable)'),preferred);
        option.disabled = true;
        select.add(option);
      }
      select.value = preferred;
      select.onchange = () => {
        if (select.value === preferred) delete changes[role];
        else changes[role] = select.value;
      };
      const next = document.createElement('span');
      next.textContent = route.next.map(channel).join(' → ') ||
        (s.locked || s.mode === 'off' ? t('已关闭','Off') : t('暂无可用模型','No model available'));
      row.append(task,select,next);
      routes.append(row);
    }
    el('usage').textContent = t('Cloudflare 今日已预留 ','Cloudflare reserved today · ') + s.reserved + ' / 7,200 Neurons';
    const rows = el('models');
    rows.replaceChildren();
    const silicon = Object.keys(catalog).filter(id => id === 'silicon' || id.startsWith('sf'));
    const keysToShow = ['local','glm','gemma','zai','zhipu',...(s.models.silicon ? silicon : ['silicon']),'google'];
    for (const key of keysToShow) {
      const row = document.createElement('div');
      const label = document.createElement('strong');
      label.textContent = channel(key);
      const status = document.createElement('span');
      const group = ['glm','gemma'].includes(key) ? 'cloudflare' : silicon.includes(key) ? 'silicon' : key;
      const m = s.metrics[key];
      const reason = s.issues?.[key] || (keys[key] ? 'missing' : 'binding');
      if (key === 'local') {
        status.textContent = s.local ? t('在线 · SQLite 全文检索，不运行本地模型','Online · SQLite full-text search, no local model') : t('未就绪','Unavailable');
      } else if (!catalog[key]) {
        status.textContent = explain(reason) + (['missing','empty','legacy'].includes(reason) ? ' · ' + keys[key] : '');
      } else {
        const bound = group === 'cloudflare' ? t('共享 ','Shared ') : t('已读到密钥 · ','Key present · ');
        const minute = s.silicon?.[key];
        const usage = group === 'silicon'
          ? (minute ? t('近 60 秒 ','Last 60s ') + minute.requests + ' / ' + minute.rpm
            + (minute.ipd ? t(' 张 · 近 24 小时 ',' images · Last 24h ') + minute.images + ' / ' + minute.ipd
              : t(' 次 · 预留 ',' calls · Reserved ') + minute.tokens.toLocaleString() + ' / ' + minute.tpm.toLocaleString() + ' tokens')
            : t('按分钟限流','Minute limits'))
          : bound + (s.usage[group] || 0) + ' / ' + s.limits[group];
        status.textContent = usage
          + (m ? t(' · 今日尝试 ',' · Attempts today ') + m.attempts + ' · ' + m.latency + ' ms · ' + t('失败 ','Failures ') + m.failures
            + (m.lastError ? ' · ' + explain(m.lastError) : '') + (m.cooldown > Date.now() ? t(' · 冷却中',' · Cooling down') : '')
            : t(' · 今日未调用',' · No calls today'));
      }
      const identity = document.createElement('div');
      identity.append(label);
      if (catalog[key] || key === 'local') for (const tag of tags[key] ?? []) {
        const chip = document.createElement('span');
        chip.className = 'sakura-tag';
        chip.textContent = tag;
        identity.append(chip);
      }
      row.append(identity,status);
      rows.append(row);
    }
  }
  async function load(change = false) {
    if (panel.hidden) return;
    const seq = ++epoch;
    save.disabled = true;
    el('health').textContent = t('正在检查…','Checking…');
    try {
      const custom = byTask() && Object.keys(changes).length ? {changes:{...changes}} : {};
      const s = await api<Overview>('admin/sakura',change ? {mode:mode.value,version,...custom} : undefined,10000);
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
      const a = await api<SakuraRoute & {answer?:string;available:boolean;busy?:boolean;issue?:string;image?:string}>('assistant',
        {lang:zh ? 'zh' : 'en', question:input.value.trim(), ...(probe.value ? {testProvider:probe.value} : {})},49000);
      if (seq !== epoch) return;
      const decision = routeNames[a.routing ?? ''];
      out.textContent = (decision ? decision + ' · ' : '') + (a.provider ? describe(a) + ' · ' : '') + (a.issue ? explain(a.issue) : a.answer || (a.busy ? t('忙碌或已达限额','Busy or limited') :
        a.available ? t('未找到足够资料','Insufficient evidence') : t('服务未就绪','Unavailable')));
      if (a.provider === 'sfDraw' && a.image) {
        const url = new URL(a.image);
        if (url.protocol === 'https:' && !url.username && !url.password) {
          const link = document.createElement('a');
          link.href = url.href;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = t('打开原图 ↗','Open full image ↗');
          out.append(' ',link);
        }
      }
      if (!Object.keys(changes).length && mode.value === savedMode) void load();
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
      for (const id of ['health','models','routes','result','usage','mode','probe','daily','inbox','total']) el(id).replaceChildren();
    }
  };
}
