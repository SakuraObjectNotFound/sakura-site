import type { sampleOf } from '../data/lab-samples.mjs';

import { readSearch, saveSearch, handOffSearch, type SearchState } from './search-state';
import { allowEstimateReset } from './study-switch';

type Row = ReturnType<typeof sampleOf>['row'];
type Detail = ReturnType<typeof sampleOf>['detail'];
const root = document.querySelector<HTMLElement>('[data-lab]')!;
const find = <T extends HTMLElement = HTMLElement>(q:string) => root.querySelector<T>(q)!;
const rows:Row[] = JSON.parse(find('#lab-index').textContent!);
const lang = root.dataset.lang;
const t = (cn:string, en:string) => lang === 'zh' ? cn : en;
const params = new URLSearchParams(location.search);
type LabState = SearchState & { estimate?:string[]; control?:string };
const initial = readSearch() as LabState;
const filters = new URLSearchParams(initial.filters ?? location.search);
const primary = rows.find(r => r.slug === root.dataset.primary)!;
const secondary = rows.find(r => r.slug === params.get('with') && r.slug !== primary.slug);
const message = find('[data-message]');
const group = find<HTMLSelectElement>('[data-group]');
const month = find<HTMLSelectElement>('[data-month]');
const query = find<HTMLInputElement>('[data-query]');
const list = find('[data-picks]');
const next = find<HTMLButtonElement>('[data-next]');
const selected = secondary ? [primary, secondary] : [primary];
let limit = initial.limit ?? 6;
let control = initial.control;
let estimate = initial.estimate;

function current():LabState {
  const filters = new URLSearchParams();
  if (group.value) filters.set('group', group.value);
  if (month.value) filters.set('month', month.value);
  return {query:query.value, filters:filters.toString(), limit, control, estimate};
}
function remember(){
  const url = new URL(location.href);
  if (url.searchParams.has('month') && !url.searchParams.has('case')) url.searchParams.set('case',primary.slug);
  url.searchParams.delete('group');
  url.searchParams.delete('month');
  saveSearch(current(),url);
}

function el<K extends keyof HTMLElementTagNameMap>(tag:K, text?:string) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}
function link(text:string, href:string) {
  const anchor = el('a',text);
  anchor.href = href;
  return anchor;
}
function detail(title:string, content:string) {
  const node = el('details');
  node.append(el('summary',title),el('pre',content));
  return node;
}
function target(row:Row, compare = false) {
  const url = new URL(location.pathname,location.origin);
  url.searchParams.set('case', compare ? primary.slug : row.slug);
  if (compare) url.searchParams.set('with',row.slug);
  url.hash = 'inspect';
  return url.href;
}
function update(){
  const words = query.value.toLowerCase().trim().split(/\s+/);
  const matches = rows.filter(r => (!group.value || group.value === r.group)
    && (!month.value || r.date.startsWith(month.value))
    && words.every(word => [r.name,r.slug,r.title,r.group,r.value].join(' ').toLowerCase().includes(word)));
  find('[data-count]').textContent = matches.length ?
    t('匹配 '+matches.length+' 个样本。点击名称查看，或与当前样本对比。',matches.length+' matches. Open a sample or compare it with the selected one.') :
    t('没有符合条件的样本，请调整筛选条件。','No matches. Try clearing the filters.');
  list.replaceChildren();
  for(const r of matches.slice(0,limit)) {
    const item = el('div');
    item.className = 'lab-row';
    const anchor = link(r.name,target(r));
    anchor.title = r.title;
    const label = el('div');
    label.append(anchor,el('small',r.group+' · '+r.date));
    item.append(label,el('span',r.value));
    if(r === primary) {
      item.dataset.selected = 'true';
      item.append(el('b',t('当前','Selected')));
    } else {
      const compare = link(t('对比','Compare'),target(r,true));
      compare.setAttribute('aria-label',compare.textContent+' · '+r.name);
      item.append(compare);
    }
    list.append(item);
  }
  next.hidden = matches.length <= limit;
}
for (const name of [...new Set(rows.map(r=>r.group))].sort()) group.add(new Option(name,name));
for (const date of [...new Set(rows.map(r=>r.date.slice(0,7)))].sort().reverse()) month.add(new Option(date,date));
for (const [field,key] of [[month,'month'],[group,'group']] as const) {
  const value = filters.get(key);
  if(value && [...field.options].some(o => o.value === value)) field.value = value;
}
query.value = initial.query;
find('.lab-controls').hidden = false;
const controls = new Map<string,HTMLElement>(Object.entries({query,group,month,next}));
for (const [key,node] of controls) {
  node.onfocus=()=>{control=key;remember()};
  if(node!==next)node.oninput=()=>{control=key;limit=6;update();remember()};
}
list.addEventListener('focusin',event=>{
  if(!(event.target instanceof HTMLAnchorElement))return;
  control=event.target.search;
  remember();
});
find('[data-clear]').onclick=()=>{query.value=group.value=month.value='';limit=6;update();query.focus();remember()};
next.onclick=()=>{control='next';limit+=12;update();remember()};
update();
remember();
handOffSearch('[data-language-switch], .comparison [data-picks] a, .comparison p[data-primary] a, .comparison .lab-action',link=>{
  const state=current();
  if(!link.hasAttribute('data-language-switch')) delete state.control;
  return state;
},()=>allowEstimateReset([...root.querySelectorAll<HTMLInputElement>('[data-cost] input')]));
const targetControl=control && (controls.get(control) || [...list.querySelectorAll('a')].find(link=>link.search===control));
if(targetControl && !targetControl.hidden){
  // A previous comparison may still have an #inspect fragment.
  const restore=()=>requestAnimationFrame(()=>{
    targetControl.focus({preventScroll:true});
    targetControl.scrollIntoView({block:'center'});
  });
  if(document.readyState==='complete')restore();
  else window.addEventListener('pageshow',restore,{once:true});
}
if (params.has('case') && params.get('case') !== primary.slug) {
  message.textContent = t('找不到指定样本，已显示默认项。','Sample not found. Showing the default selection.');
}
find('[data-primary]').textContent = t('以下收藏、阅读时间和评论归入「','Bookmarks, reading time and comments apply to “')+primary.title+t('”。','”.');
if (secondary) find('[data-primary]').append(' ',link(t('结束对比','End comparison'),target(primary)));

function render(d:Detail) {
  const panel = el('section');
  if (secondary) panel.append(el('b', d.slug === primary.slug ? 'A · ' : 'B · '));
  panel.append(el('small',d.date),el('h3',d.title));
  for (const text of [d.parameters,d.formula,d.attributes,d.scope,...d.changes]) if(text) panel.append(el('pre',text));
  for(const [tableIndex, rows] of d.tables.entries()) {
    const table = el('table');
    if (d.prices.length && tableIndex) {
      table.append(el('caption', t('原始样本，计算器调整不会改动此表','Original request, independent of the calculator')));
    }
    for(const [i,row] of rows.entries()) {
      const tr = el('tr');
      for(const cell of row) tr.append(el(i===0?'th':'td',cell));
      table.append(tr);
    }
    panel.append(table);
  }
  for(const [input,output] of d.checks) panel.append(detail(input,output));
  for(const [language,code] of d.code) {
    if(language==='text') panel.append(el('pre',code));
    else {
      const block = detail(language === 'java' ? 'Demo.java' : language,code);
      block.open = language==='python';
      panel.append(block);
    }
  }
  const links = el('footer');
  for (const [title,href] of d.sources) {
    if (href.startsWith('https://')) links.append(link(title+' ↗',href));
  }
  panel.append(links);
  return panel;
}

// Only compare a single, unambiguous literal or Boolean constant. Preserve the
// exact Java spelling (including whitespace inside strings) and printed result.
function literalOutputs(sample:Detail, row:Row) {
  const outputs = new Map<string, string | null>();
  const prefix = row.name + '(';
  for (const [call, result] of sample.checks) {
    if (!call.startsWith(prefix) || !call.endsWith(')')) continue;
    const input = call.slice(prefix.length, -1).trim();
    if (!/^(?:null|true|false|Boolean\.(?:TRUE|FALSE)|-?(?:0|[1-9]\d*)|"(?:[^"\\]|\\.)*")$/.test(input)) continue;
    // Duplicates are ambiguous even if one run happens to give the same output.
    outputs.set(input, outputs.has(input) ? null : result);
  }
  return outputs;
}

function align(samples:Detail[]) {
  const section = find('[data-alignment]');
  if (!section || !secondary || primary.group !== secondary.group) return;
  const left = literalOutputs(samples[0], primary);
  const right = literalOutputs(samples[1], secondary);
  const body = section.querySelector('tbody')!;
  const toggle = find<HTMLInputElement>('[data-differences]');
  const count = find('[data-alignment-count]');
  let differences = 0;
  for (const [input, a] of left) {
    const b = right.get(input);
    if (a == null || b == null) continue;
    const tr = el('tr');
    const key = el('th', input);
    key.scope = 'row';
    if (a !== b) {
      differences++;
      tr.dataset.different = 'true';
      key.append(el('small', t('不同','Different')));
    }
    tr.append(key,el('td',a),el('td',b));
    body.append(tr);
  }
  const total = body.rows.length;
  if (!total) return;
  find('[data-method-a]').textContent = 'A · ' + primary.name;
  find('[data-method-b]').textContent = 'B · ' + secondary.name;
  const partial = samples.some(s => total !== s.checks.length);
  function filter() {
    for (const tr of body.rows) tr.hidden = toggle.checked && !tr.dataset.different;
    count.textContent = (toggle.checked && !differences
      ? t('共同输入的输出全部相同。','All shared inputs produced matching output.')
      : t('共同输入 '+total+' 个 · 输出不同 '+differences+' 个',total+' shared · '+differences+' different')) +
      (partial ? t(' · 其余调用见下方原始样本',' · Other calls are in the original samples below') : '');
    find('table#lab-aligned-rows').hidden = toggle.checked && !differences;
  }
  toggle.onchange = filter;
  filter();
  section.hidden = false;
}

function calculator(samples:Detail[]) {
  const form = find<HTMLFormElement>('[data-cost]');
  if (!form) return;
  const inputs = [...form.querySelectorAll('input')];
  const output = form.querySelector('output')!;
  const first = samples[0].prices;
  inputs[0].defaultValue = String(first[0][0]);
  inputs[1].defaultValue = String(first[1][0]);
  const previous=estimate;
  if(previous?.length===inputs.length) inputs.forEach((field,i)=>field.value=previous[i]);
  const money = (amount:number) => 'USD '+amount.toLocaleString('en-US',{maximumSignificantDigits:10});
  function compute(){
    estimate=inputs.map(i=>i.value);
    if (!inputs.every(i => i.validity.valid)) {
      output.value=t('请检查数量','Check the counts');
      return;
    }
    const [prompt,completion,calls] = inputs.map(i => i.valueAsNumber);
    const costs = samples.map(s => (prompt*s.prices[0][1]+completion*s.prices[1][1])*calls/1e6);
    const tooLarge = samples.some(s => {
      const limits = s.tables[0].slice(3).map(row => Number(row.at(-1)?.replaceAll(',','')));
      return (limits[0]>0 && prompt+completion>limits[0]) || (limits[1]>0 && completion>limits[1]);
    });
    output.value = (secondary ? calls+t(' 次请求 · ',calls===1?' request · ':' requests · ') : '')+'≈ '+costs.map((cost,i) => (secondary ? (i ? 'B ' : 'A ') : '')+money(cost)).join(' / ') +
      (costs.length>1 ? t(' · 相差 ',' · difference ')+money(Math.abs(costs[0]-costs[1])) : '') +
      (tooLarge ? t(' · 超出快照上限，请核对输入与输出',' · Check the snapshot limits before using this estimate') : '');
  }
  function recalculate(){
    control=undefined;
    compute();
    remember();
  }
  form.oninput = recalculate;
  form.onreset = ()=>setTimeout(recalculate,0);
  form.onsubmit = event=>event.preventDefault();
  form.hidden=false;
  compute();
}

async function display(){
  const results = find('[data-results]');
  results.replaceChildren(el('p',t('正在读取样本…','Loading samples…')));
  try {
    const samples = await Promise.all(selected.map(async r=>{
      const res=await fetch('/labs/samples/'+lang+'/'+r.slug+'.json',{signal:AbortSignal.timeout(12000)});
      if(!res.ok) throw Error('Unavailable');
      const data:Detail=await res.json();
      if(data.slug!==r.slug) throw Error('Wrong sample');
      return data;
    }));
    results.replaceChildren(...samples.map(render));
    align(samples);
    calculator(samples);
  } catch {
    const retry=el('button',t('未能读取样本，点击重试','Sample unavailable. Retry'));
    retry.onclick=display;
    results.replaceChildren(retry);
  }
}
void display();
if (params.has('case') && !location.hash && !scrollY) find('#inspect').scrollIntoView();
