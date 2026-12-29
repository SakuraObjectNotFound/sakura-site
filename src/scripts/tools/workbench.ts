import { tr, byteCount, UserError } from './input';
import { guardLinks } from '../../toolkit/guard';
import { pdfTools } from './pdf';

const el = <T extends HTMLElement = HTMLElement>(id:string)=>document.getElementById('wb-'+id) as T;
const page = document.querySelector<HTMLElement>('[data-workbench]')!;
const kind = page.dataset.workbench!;
const mode = el<HTMLSelectElement>('mode');
const input = el<HTMLTextAreaElement>('input-0');
const revised = el<HTMLTextAreaElement>('input-1');
const output = el<HTMLTextAreaElement>('output');
const separator = el<HTMLSelectElement>('separator');
const trim = el<HTMLInputElement>('trim');
const changes = el<HTMLInputElement>('changes');
const canvas = el<HTMLCanvasElement>('canvas');
const copy = el<HTMLButtonElement>('copy');
const run = el<HTMLButtonElement>('run');
const maxBytes = kind==='csv'?1_000_000:512_000;
let current = 0;
let copiedText = '';
let png:Blob | undefined;
const urls:string[] = [];

function say(text:string,error=false) {
  el('status').textContent = text;
  if (kind==='diff') el('raw').hidden=!error||mode.value!=='json';
  el('status').classList.toggle('wb-error',error);
}
function busy(working:boolean) {
  page.setAttribute('aria-busy',String(working));
  run.disabled = working;
  page.querySelectorAll<HTMLElement>('.wb-options, #wb-files, #wb-drop').forEach(item=>item.inert=working);
}
function link(blob:Blob,filename:string,label:string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  urls.push(a.href);
  a.download = filename;
  a.textContent = label;
  el('downloads').append(a);
}
function reset() {
  current++;
  urls.splice(0).forEach(url=>URL.revokeObjectURL(url));
  el('downloads').replaceChildren();
  say('');
  copiedText='';
  png=undefined;
  if (copy) copy.disabled=true;
  if (output) output.value='';
  if (canvas) {
    canvas.hidden=true;
    canvas.width=canvas.height=1;
    el('placeholder').hidden=false;
  }
  if (changes) {
    el('lines').replaceChildren();
    el('diff').hidden=true;
  }
}
export type Actions = {say:typeof say;busy:typeof busy;link:typeof link;reset:typeof reset};
const pdf = kind==='pdf' ? pdfTools({say,busy,link,reset}) : null;
if(pdf)guardLinks(()=>!!el('files').children.length,()=>[...el('downloads').querySelectorAll<HTMLAnchorElement>('a[download]')]);
const oversized = () => new UserError(tr('输入超过大小限制，请分批处理。','Input is too large. Try smaller sections.'));
const delim = ()=>separator.value==='tab'?'\t':separator.value;
const star = el('star');
const key = 'sakura-toolbox-favorites';
function updateStar(change=false) {
  try {
    const ids = JSON.parse(localStorage.getItem(key)||'[]');
    const selected = new Set(Array.isArray(ids)?ids.filter(i=>typeof i==='string'):[]);
    if (change) {
      if (selected.has(kind)) selected.delete(kind); else selected.add(kind);
      localStorage.setItem(key,JSON.stringify([...selected]));
    }
    star.setAttribute('aria-pressed',String(selected.has(kind)));
    star.querySelector('span')!.textContent=selected.has(kind)?tr('已收藏','Starred'):tr('收藏工具','Star tool');
  } catch {
    if (change) say(tr('浏览器未允许保存收藏。','Unable to save stars in this browser.'),true);
  }
}
star.onclick=()=>updateStar(true);
window.addEventListener('storage',e=>{if (!e.key || e.key===key) updateStar();});
window.addEventListener('pageshow',()=>updateStar());
updateStar();

const guard = el<HTMLDialogElement>('leave');
let dirty = false;
function warn(event:BeforeUnloadEvent) {
  event.preventDefault();
  event.returnValue = true;
}
function protect(active:boolean) {
  dirty = active;
  if (active) window.addEventListener('beforeunload',warn);
  else window.removeEventListener('beforeunload',warn);
}
function confirmChange(label:string, action:()=>void) {
  if (!dirty) {action();return;}
  for (const b of guard.querySelectorAll<HTMLButtonElement>('[data-wb-save]')) {
    const i=Number(b.dataset.wbSave);
    const text=(i?revised:input).value;
    b.hidden=!text;
    b.onclick=()=>{
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
      a.download=kind==='csv'?'input.txt':i?'revised.txt':'original.txt';
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
  }
  const outputLink=el('downloads').querySelector('a');
  el('result').hidden=!outputLink;
  el('result').onclick=()=>outputLink?.click();
  el('confirm').textContent=label;
  el('confirm').onclick=()=>{guard.close();action();};
  guard.showModal();
}
if (guard) {
  protect(Boolean(input.value || revised?.value));
  el('cancel').onclick=()=>guard.close();
  guard.addEventListener('close',()=>{
    if (guard.open) return;
    guard.querySelectorAll('button:not(#wb-cancel)').forEach(b=>(b as HTMLButtonElement).onclick=null);
  });
  page.addEventListener('input',e=>{
    if (e.target instanceof HTMLTextAreaElement) protect(Boolean(input.value || revised?.value));
  });
  window.addEventListener('click',event=>{
    if (!dirty || event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const a=event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href]');
    if (!a || a.target==='_blank' || a.hasAttribute('download') || !/^https?:$/.test(a.protocol)) return;
    if (a.pathname===location.pathname && a.search===location.search && a.hash) return;
    event.preventDefault();
    event.stopPropagation();
    confirmChange(tr('确认离开','Leave this page'),()=>{protect(false);a.click();});
  },true);
}

async function processInput() {
  reset();
  const seq = current;
  try {
    if (pdf) {pdf.run(mode.value);return;}
    if (kind==='diff' ? !input.value && !revised.value : !input.value.trim())
      throw new UserError(tr('请先输入内容，或选择“使用示例”。','Enter content or choose Try sample.'));
    if (byteCount(input.value)>maxBytes || (revised && byteCount(revised.value)>maxBytes)) throw oversized();
    say(tr('正在处理…','Working…'));
    if (kind==='csv') {
      const {convert} = await import('./convert');
      if (seq!==current) return;
      const result = convert(input.value,mode.value,delim());
      copiedText=output.value=result.text;
      const json=mode.value==='csv';
      const ext=json?'json':delim()==='\t'?'tsv':'csv';
      const mime=json?'application/json':ext==='csv'?'text/csv':'text/tab-separated-values';
      link(new Blob([json?'':'\uFEFF',result.text],{type:mime+';charset=utf-8'}),'converted.'+ext,tr('下载 ','Download ')+ext.toUpperCase());
      say(tr(result.rows+' 行数据 · '+result.columns+' 列',result.rows+' records · '+result.columns+' columns')+
        (result.escaped?tr(' · 已为 '+result.escaped+' 个疑似公式的字段加上单引号。',' · Prefixed '+result.escaped+' formula-like fields with an apostrophe.'):''));
    } else if (kind==='diff') {
      const {compare} = await import('./compare');
      if (seq!==current) return;
      const result=compare(input.value,revised.value,mode.value==='json',trim.checked);
      if (!result.added && !result.removed) {say(tr('按当前规则，两份内容相同。','No differences under the current settings.'));return;}
      copiedText=result.text;
      el('lines').replaceChildren(result.lines);
      el('diff').hidden=false;
      link(new Blob([result.text],{type:'text/plain;charset=utf-8'}),'changes.txt',tr('下载对比结果','Download diff'));
      say(tr('新增 '+result.added+' 行 · 删除 '+result.removed+' 行。行号依次为原始版和新版。','Added '+result.added+' · Removed '+result.removed+'. Line numbers show original then revised.'));
    } else {
      const {qrCode} = await import('./qrcode');
      if (seq!==current) return;
      const ecc = el<HTMLSelectElement>('ecc').value as 'medium'|'high'|'quartile';
      const result=qrCode(input.value,Number(el<HTMLSelectElement>('size').value),ecc,canvas);
      const data = await result.png;
      if (seq!==current) return;
      png=data;
      canvas.hidden=false;
      el('placeholder').hidden=true;
      link(data,'qr.png',tr('下载 PNG','Download PNG'));
      link(result.svg,'qr.svg',tr('下载 SVG','Download SVG'));
      say(tr('已生成 · '+result.bytes+' 个 UTF-8 字节。','Ready · '+result.bytes+' UTF-8 bytes.'));
    }
    copy.disabled=false;
  } catch (error) {
    if (seq===current) say(error instanceof UserError?error.message:tr('处理失败，请检查输入并刷新页面后重试。','Could not finish. Check the input and reload to retry.'),true);
  }
}
run.onclick=processInput;
if (kind==='diff') el('raw').onclick=()=>{
  mode.value='text';
  trim.checked=false;
  void processInput();
};
if (copy) copy.onclick=async()=>{
  const seq=current;
  try {
    if (png) await navigator.clipboard.write([new ClipboardItem({'image/png':png})]);
    else await navigator.clipboard.writeText(copiedText);
    if (seq===current) say(tr('已复制到剪贴板。','Copied to clipboard.'));
  } catch {
    if (seq===current) say(tr('浏览器未允许复制，请改用下载。','Clipboard unavailable. Download the result instead.'),true);
  }
};
if (changes) {
  changes.onchange=()=>el('lines').classList.toggle('wb-only',changes.checked);
  el('swap').onclick=()=>{[input.value,revised.value]=[revised.value,input.value];reset();};
}
page.querySelectorAll('textarea:not([readonly]), select, #wb-trim').forEach(item=>item.addEventListener('input',reset));
page.querySelectorAll<HTMLInputElement>('[data-open]').forEach(picker=>{
  const target=picker.dataset.open==='0'?input:revised;
  picker.onchange=async()=>{
    const file=picker.files?.[0];
    if (!file) return;
    picker.value='';
    const seq=++current;
    try {
      if (file.size>maxBytes) throw oversized();
      const text=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer());
      if (seq!==current) return;
      if (text.includes('\u0000')) throw new Error();
      const apply=()=>{
        if (seq!==current) return;
        reset();
        target.value=text;
        protect(Boolean(input.value || revised?.value));
        say(tr('文件已读取。','File opened.'));
      };
      if (target.value || copiedText) confirmChange(tr('替换为文件内容','Use file contents'),apply);
      else apply();
    } catch (error) {
      if (seq===current) say(error instanceof UserError?error.message:tr('请选择 UTF-8 文本文件。','Choose a UTF-8 text file.'),true);
    }
  };
});
el('sample').onclick=()=>confirmChange(tr('替换为示例','Replace with sample'),()=>{
  protect(false);
  if (pdf) {pdf.sample();return;}
  reset();
  if (kind==='qr') input.value='https://example.org/';
  if (kind==='diff') {
    input.value='{\n  "state": "draft",\n  "count": 4\n}';
    revised.value='{\n  "count": 4,\n  "state": "ready"\n}';
  }
  if (kind==='csv') {
    const fields=['id','name','memo'];
    const row=['001',tr('小林','Lin'),tr('上海, 中国','Paris, France')];
    input.value=mode.value==='csv' ? fields.join(delim())+'\n'+row.map(v=>JSON.stringify(v)).join(delim())
      : JSON.stringify([Object.fromEntries(fields.map((key,i)=>[key,row[i]]))],null,2);
  }
  void processInput();
});
function clearAll() {
  protect(false);
  reset();
  pdf?.clear();
  if (input) input.value='';
  if (revised) revised.value='';
}
el('clear').onclick=()=>confirmChange(tr('确认清空','Clear text'),()=>{clearAll();input?.focus();});
window.addEventListener('pagehide',clearAll);
