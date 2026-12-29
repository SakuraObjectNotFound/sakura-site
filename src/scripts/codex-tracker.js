import snapshot from '../data/codex-snapshot.json';
const root = document.getElementById('quota-radar');
const zh = document.documentElement.lang.startsWith('zh');
const t = (cn, en) => zh ? cn : en;
const el = id => document.getElementById(id);
const day = 86400000;
const key = 'onf:codex:';
const fmt = new Intl.DateTimeFormat(zh ? 'zh-CN' : 'en-GB', {dateStyle:'medium',timeStyle:'short'});
function load(name) {
  try { return JSON.parse(localStorage.getItem(key+name)); } catch { return null; }
}
function save(name, value) {
  try {
    if (value === null) localStorage.removeItem(key+name);
    else localStorage.setItem(key+name,JSON.stringify(value));
    return true;
  } catch { return false; }
}

const labels = {cycle:t('常规重置','Cycle reset'),banked:t('储备重置','Banked reset'),notice:t('储备预告','Banked notice')};
const safeLink = url => typeof url === 'string' && /^https:\/\/(?:x\.com|codex-reset\.com|(?:status\.)?openai\.com)\//.test(url);
const verified = data => data?.source === 'https://codex-reset.com/' && Array.isArray(data.events) &&
  Number.isFinite(data.generated) && data.generated <= Date.now()+300000 &&
  data.events.some(e => e?.kind === 'cycle') && data.events.every(e =>
    e && Object.hasOwn(labels,e.kind) && e.time >= Date.UTC(2024,0,1) && Number.isFinite(e.time) && e.time <= data.generated &&
    safeLink(e.url));
let feed, count = 6;
function historyList() {
  const kind = el('kind').value;
  const entries = (feed?.events || []).filter(e => kind === 'all' || e.kind === kind);
  const list = el('events');
  list.replaceChildren();
  for (const event of entries.slice(0,count)) {
    const li = document.createElement('li');
    const time = document.createElement('time');
    time.dateTime = new Date(event.time).toISOString();
    time.textContent = fmt.format(event.time);
    const badge = document.createElement('strong');
    badge.textContent = labels[event.kind];
    const link = document.createElement('a');
    link.href = event.url;
    link.textContent = t('来源 ↗','Source ↗');
    link.rel = 'noreferrer';
    link.target = '_blank';
    li.append(time,badge,link);
    list.append(li);
  }
  if (!entries.length) list.textContent = t('暂无可显示的记录','No records available');
  el('more').hidden = entries.length <= count;
}
const nextTime = new Intl.DateTimeFormat(zh ? 'zh-CN' : 'en-GB', {
  month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23',
});
const zone = nextTime.resolvedOptions().timeZone;
const by = end => t(nextTime.format(end)+' 前','By '+nextTime.format(end));
const state = el('next-state');
const countdown = el('public-clock');
let target = null, validUntil = 0;
function resetNext(label) {
  target = null;
  el('deadline').hidden = el('remaining').hidden = true;
  el('announcement').removeAttribute('href');
  countdown.textContent = '';
  state.textContent = label;
  state.hidden = false;
}
function clockTick() {
  const now = Date.now();
  if (validUntil && now>validUntil) {
    validUntil = 0;
    el('outlook').hidden = true;
    resetNext(t('等待更新','Waiting for an update'));
  }
  if (!target) return;
  if (target<=now) {
    resetNext(t('预告时间已到，等待确认','Deadline reached · awaiting confirmation'));
    return;
  }
  const seconds = Math.ceil((target-now)/1000);
  countdown.textContent = [Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60]
    .map(n=>String(n).padStart(2,'0')).join(':');
}
function forecast(value, loading=false) {
  validUntil = 0;
  const card = el('outlook');
  card.hidden = true;
  if (!Number.isFinite(value?.at) || value.at > Date.now()+300000 || Date.now()-value.at > 3600000) {
    resetNext(loading ? t('正在核对预告…','Checking announcements…') : t('暂时无法核实','Unable to verify'));
    return;
  }
  validUntil = value.at+3600000;
  if ([value.day,value.twoDays].every(p=>Number.isInteger(p) && p>=0 && p<=100)) {
    el('prediction-values').textContent = '24h '+value.day+'%  ·  48h '+value.twoDays+'%';
    card.hidden = false;
  }
  const end = value.deadline?.end;
  if (!Number.isFinite(end) || end<=0 || end>=8640000000000000 || !safeLink(value.deadline.url)) {
    resetNext(t('时间暂未公布','Time not yet announced'));
    return;
  }
  target = end;
  const time = el('deadline').querySelector('time');
  time.dateTime = new Date(end).toISOString();
  time.textContent = by(end);
  time.title = fmt.format(end);
  el('local-zone').textContent = zh && zone==='Asia/Shanghai' ? '北京时间' : zone;
  el('announcement').href = value.deadline.url;
  state.hidden = true;
  el('remaining').hidden = el('deadline').hidden = false;
  clockTick();
}
function render(data, cached, loading=false) {
  feed = data;
  const cycles = data.events.filter(e=>e.kind === 'cycle');
  const latest = cycles[0];
  const dates = [...new Set(cycles.map(e => Math.floor(e.time/day)))];
  const gaps = dates.slice(1,7).map((v,i)=>dates[i]-v).sort((a,b)=>a-b);
  const mid = Math.floor(gaps.length/2);
  const days = Math.floor((Date.now()-latest.time)/day);
  el('elapsed').textContent = days < 1 ? t('过去 24 小时内','Within 24 hours') : t(days+' 天前',days+(days===1?' day ago':' days ago'));
  el('event-link').textContent = fmt.format(latest.time)+' ↗';
  el('event-link').href = latest.url;
  el('days').textContent = dates.filter(d=>d>Math.floor(Date.now()/day)-30).length;
  el('gap').textContent = gaps.length === 6 ? (gaps[mid-1]+gaps[mid])/2 + t(' 天',' d') : '—';
  const stale = Date.now() - data.generated > 3600000;
  el('feed-state').textContent = (cached ? t('离线记录','Saved copy') : stale ? t('数据可能已过时','Possibly stale') : t('来源更新','Feed updated'))+
    ' · '+fmt.format(data.generated)+' · '+fmt.resolvedOptions().timeZone;
  forecast(cached || stale ? null : data.outlook,loading);
  historyList();
}
async function refresh() {
  const button = el('refresh');
  if (button.disabled) return;
  button.disabled = true;
  try {
    const response = await fetch('/api/codex-reset',{credentials:'omit',signal:AbortSignal.timeout(8500),cache:'no-store'});
    if (!response.ok) throw Error();
    const data = await response.json();
    if (!verified(data) || (feed && feed.generated>data.generated)) throw Error();
    render(data,false);
    save('events-v2',data);
  } catch {
    if (feed) render(feed,true);
    else {
      el('feed-state').textContent = t('数据源暂不可用，个人计时仍可使用。','Feed unavailable. Personal timers still work.');
      historyList();
    }
  } finally { button.disabled = false; }
}
el('refresh').onclick = refresh;
el('kind').onchange = () => { count=6;historyList(); };
el('more').onclick = () => { count+=12;historyList(); };
const cached = load('events-v2');
render(verified(cached) && cached.generated > snapshot.generated ? cached : snapshot,true,true);
refresh();
let lastPoll = Date.now();
function poll() {
  clockTick();
  if (!document.hidden && Date.now()-lastPoll >= 300000) {
    lastPoll=Date.now();refresh();
  }
}
setInterval(()=>{if (!document.hidden) clockTick();},1000);
setInterval(poll,30000);
document.addEventListener('visibilitychange',poll);

const pad = n => String(n).padStart(2,'0');
function calendar(end, hours) {
  const stamp = ms => new Date(ms).toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z');
  const title = t('核对 Codex 额度','Check Codex usage')+' · '+hours+'h';
  const data = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//objectnotfound//Codex//EN',
    'BEGIN:VEVENT','UID:'+hours+'-'+end+'@objectnotfound.top','DTSTAMP:'+stamp(Date.now()),
    'DTSTART:'+stamp(end),'DTEND:'+stamp(end+600000),'SUMMARY:'+title,'BEGIN:VALARM',
    'ACTION:DISPLAY','DESCRIPTION:'+title,'TRIGGER:-PT10M','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data],{type:'text/calendar;charset=utf-8'}));
  a.download = 'codex-'+hours+'h.ics';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
for (const form of root.querySelectorAll('.window')) {
  const hours = Number(form.dataset.hours);
  const span = hours*3600000;
  const [date, usage] = form.querySelectorAll('input');
  const part = name => form.querySelector('[data-'+name+']');
  const bars = form.querySelector('.compare');
  const calendarLabel = part('ics').textContent;
  const storage = 'window:'+hours;
  function latest() {
    const entry = load(storage);
    if (!Number.isFinite(entry?.end) || Math.abs(entry.end)>8640000000000000 || (entry.used!==null &&
        (!Number.isFinite(entry.used) || entry.used<0 || entry.used>100))) return null;
    return entry;
  }
  let baseline = latest(), record = baseline, localOnly = false;
  let dirty = false, conflict = false;
  function fill() {
    dirty = conflict = false;
    date.setCustomValidity('');
    date.value = record ? new Date(record.end-new Date(record.end).getTimezoneOffset()*60000).toISOString().slice(0,16) : '';
    usage.value = record?.used ?? '';
  }
  function draft() {
    const end = new Date(date.value).valueOf();
    if (!Number.isFinite(end) || end<=Date.now() || end>Date.now()+span+60000 || !usage.validity.valid) return null;
    return {end,used:usage.value==='' ? null : usage.valueAsNumber};
  }
  function tick() {
    const preview = dirty && !conflict;
    const shown = preview ? draft() : record;
    const left = shown ? Math.max(0, shown.end-Date.now()) : 0;
    const seconds = Math.ceil(left/1000);
    const clock = [Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(pad).join(':');
    part('clock').textContent = !shown ? '—' : left ? clock : t('时间已到','Time reached');
    part('clear').hidden = !record;
    part('ics').hidden = left<=0 || conflict;
    const label = preview ? t('保存并下载日历','Save and download calendar') : calendarLabel;
    if(part('ics').textContent!==label)part('ics').textContent=label;
    part('reload').hidden = part('change').hidden = !conflict;
    bars.hidden = !left || shown.used===null;
    let message = !shown && preview ? t('请检查恢复时间和用量。','Check the reset time and usage.') :
      !shown ? t('保存后可下载日历提醒。','Save to download a calendar reminder.') :
      !left ? t('请核对账号，再填写新的时间。','Check your account and enter the next time.') :
      t('恢复时间 ','Reset ')+fmt.format(shown.end);
    if (!bars.hidden) {
      const elapsed = Math.max(0,100-left/span*100);
      const delta = Math.round(shown.used-elapsed);
      bars.querySelectorAll('label').forEach((label,i)=>{
        const v = i ? elapsed : shown.used;
        label.querySelector('progress').value = v;
        label.querySelector('span').textContent = Math.round(v)+'%';
      });
      message += ' · '+(delta===0 ? t('进度相当','On pace') :
        t('用量比时间进度'+(delta>0?'快':'慢')+Math.abs(delta)+' 个百分点',
          Math.abs(delta)+' pp '+(delta>0?'ahead of':'behind')+' elapsed time'));
    }
    if (preview) message = t('未保存 · ','Unsaved · ')+message;
    else if (localOnly) message += t(' · 仅本页有效',' · This tab only');
    if (part('advice').textContent!==message) part('advice').textContent=message;
  }
  function reconcile() {
    const recent = latest();
    if (recent?.end===baseline?.end && recent?.used===baseline?.used) return false;
    conflict = dirty || localOnly;
    baseline = record = recent;
    localOnly = false;
    if (conflict) {
      part('change').textContent = recent
        ? t('另一页已更新。输入框保留你的修改，下方显示最新记录。','Another tab updated this window. Your edits are above, the latest record below.')
        : t('另一页已清空。你的输入尚未保存。','Another tab cleared this window. Your edits are not saved.');
    } else fill();
    tick();
    return true;
  }
  function update(next) {
    const changed = reconcile();
    if (changed && !conflict) return;
    if (conflict && !confirm(t('另一页已更改记录。仍要用本次操作替换最新状态？','Another tab changed this window. Replace its latest state?'))) return;
    if (reconcile()) return;
    record = next;
    localOnly = !save(storage,next);
    if (!localOnly) baseline = next;
    fill();tick();
    return !localOnly;
  }
  form.oninput = () => { dirty = true;tick(); };
  date.oninput = () => date.setCustomValidity('');
  function saveInput() {
    if (!form.reportValidity()) return false;
    const next = draft();
    if (!next) {
      date.setCustomValidity(t('请输入窗口内将来的本地时间。','Enter a future local time within this window.'));
      date.reportValidity();return false;
    }
    return update(next);
  }
  form.onsubmit = e => { e.preventDefault();saveInput(); };
  part('start').onclick = () => update({end:Date.now()+span,used:0});
  part('clear').onclick = () => update(null);
  part('reload').onclick = () => { reconcile();fill();tick(); };
  part('ics').onclick = () => {
    if (reconcile() || conflict || (dirty && !saveInput())) return;
    if (record?.end>Date.now()) calendar(record.end,hours);
  };
  window.addEventListener('storage',event=>{
    if (!event.key || event.key===key+storage) reconcile();
  });
  window.addEventListener('pageshow',reconcile);
  fill();tick();setInterval(tick,1000);
}
